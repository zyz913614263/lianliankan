package leaderboard

import (
	"context"
	"errors"
	"fmt"
	"log/slog"
	"regexp"
	"sort"
	"strings"
	"sync"
	"time"

	"xiaochuwu/leaderboard/internal/model"
	"xiaochuwu/leaderboard/internal/store"
)

// 业务错误，API 层据此映射 HTTP 状态码。
var (
	ErrInvalidInput  = errors.New("leaderboard: invalid input")
	ErrBoardNotFound = errors.New("leaderboard: board not found")
	ErrStore         = errors.New("leaderboard: storage error")
)

const (
	// DefaultGameID 未指定 gameId 时使用。
	DefaultGameID = "default"
	// AllPeriod 总榜的固定周期标识。
	AllPeriod = "all-time"
)

var (
	gameIDRe   = regexp.MustCompile(`^[A-Za-z0-9_-]{1,32}$`)
	playerIDRe = regexp.MustCompile(`^[A-Za-z0-9_.@:-]{1,64}$`)
	dailyRe    = regexp.MustCompile(`^\d{8}$`)
	weekRe     = regexp.MustCompile(`^\d{4}W\d{2}$`)
	safeIDRe   = regexp.MustCompile(`^[A-Za-z0-9_.-]{1,140}$`)
	controlRe  = regexp.MustCompile(`\p{Cc}`)
)

// Options 服务配置。
type Options struct {
	Location      *time.Location
	Mode          ScoreMode // 新榜单默认取值策略
	DefaultTopN   int
	MaxTopN       int
	SnapshotTopN  int // 结算快照保留前多少名
	RetainDaily   int // 日榜内存保留天数
	RetainWeek    int // 周榜内存保留周数
	FlushInterval time.Duration
	Logger        *slog.Logger
	Now           func() time.Time
}

// DefaultOptions 返回一份可直接使用的默认配置（北京时间、best 模式）。
func DefaultOptions() Options {
	return Options{
		Location:      time.FixedZone("CST", 8*3600),
		Mode:          ScoreModeBest,
		DefaultTopN:   100,
		MaxTopN:       500,
		SnapshotTopN:  100,
		RetainDaily:   2,
		RetainWeek:    26,
		FlushInterval: 10 * time.Second,
		Logger:        slog.Default(),
		Now:           func() time.Time { return time.Now() },
	}
}

// Service 排行榜业务入口：管理所有榜单、上报、查询与结算。
type Service struct {
	store store.Store
	opts  Options
	log   *slog.Logger

	mu      sync.RWMutex
	boards  map[string]*Board // boardKey -> Board
	snaps   []model.Snapshot  // 快照索引（按创建时间倒序）
	settled map[string]bool   // game|kind|period 已结算标记
}

// New 创建服务并从磁盘恢复快照索引。榜单数据按需懒加载。
func New(st store.Store, opts Options) *Service {
	defaults := DefaultOptions()
	if opts.Location == nil {
		opts.Location = defaults.Location
	}
	if opts.Mode == "" {
		opts.Mode = defaults.Mode
	}
	if opts.DefaultTopN <= 0 {
		opts.DefaultTopN = defaults.DefaultTopN
	}
	if opts.MaxTopN <= 0 {
		opts.MaxTopN = defaults.MaxTopN
	}
	if opts.SnapshotTopN <= 0 {
		opts.SnapshotTopN = defaults.SnapshotTopN
	}
	if opts.RetainDaily <= 0 {
		opts.RetainDaily = defaults.RetainDaily
	}
	if opts.RetainWeek <= 0 {
		opts.RetainWeek = defaults.RetainWeek
	}
	if opts.FlushInterval <= 0 {
		opts.FlushInterval = defaults.FlushInterval
	}
	if opts.Logger == nil {
		opts.Logger = defaults.Logger
	}
	if opts.Now == nil {
		opts.Now = defaults.Now
	}

	s := &Service{
		store:   st,
		opts:    opts,
		log:     opts.Logger,
		boards:  make(map[string]*Board),
		settled: make(map[string]bool),
	}
	s.loadIndex()
	return s
}

func (s *Service) loadIndex() {
	snaps, err := s.store.ListSnapshots()
	if err != nil {
		s.log.Warn("加载快照索引失败", "err", err)
		return
	}
	s.snaps = snaps
	for _, sn := range snaps {
		s.settled[settleKey(sn.GameID, sn.Board, sn.Period)] = true
	}
}

func (s *Service) now() time.Time { return s.opts.Now() }

func boardKey(gameID string, kind model.BoardKind, period model.Period) string {
	return string(gameID) + "_" + string(kind) + "_" + string(period)
}

func settleKey(gameID string, kind model.BoardKind, period model.Period) string {
	return string(gameID) + "|" + string(kind) + "|" + string(period)
}

// PeriodFor 计算某一时刻对应的周期标识。
func PeriodFor(kind model.BoardKind, t time.Time, loc *time.Location) model.Period {
	t = t.In(loc)
	switch kind {
	case model.KindDaily:
		return model.Period(t.Format("20060102"))
	case model.KindWeek:
		year, week := t.ISOWeek()
		return model.Period(fmt.Sprintf("%dW%02d", year, week))
	default:
		return model.Period(AllPeriod)
	}
}

// PrevPeriodFor 计算上一周期。
func PrevPeriodFor(kind model.BoardKind, t time.Time, loc *time.Location) model.Period {
	switch kind {
	case model.KindDaily:
		return PeriodFor(kind, t.In(loc).AddDate(0, 0, -1), loc)
	case model.KindWeek:
		return PeriodFor(kind, t.In(loc).AddDate(0, 0, -7), loc)
	default:
		return model.Period(AllPeriod)
	}
}

func parseKind(v string) (model.BoardKind, error) {
	switch strings.ToLower(strings.TrimSpace(v)) {
	case "", string(model.KindDaily):
		return model.KindDaily, nil
	case string(model.KindWeek):
		return model.KindWeek, nil
	case string(model.KindAll), "total", "alltime":
		return model.KindAll, nil
	default:
		return "", fmt.Errorf("%w: 不支持的榜单类型 %q（可选 daily/week/all）", ErrInvalidInput, v)
	}
}

func validatePeriod(kind model.BoardKind, p model.Period) error {
	if p == "" {
		return nil
	}
	switch kind {
	case model.KindDaily:
		if !dailyRe.MatchString(string(p)) {
			return fmt.Errorf("%w: 日榜周期格式应为 YYYYMMDD", ErrInvalidInput)
		}
	case model.KindWeek:
		if !weekRe.MatchString(string(p)) {
			return fmt.Errorf("%w: 周榜周期格式应为 YYYYWww", ErrInvalidInput)
		}
	case model.KindAll:
		if p != AllPeriod {
			return fmt.Errorf("%w: 总榜周期固定为 %s", ErrInvalidInput, AllPeriod)
		}
	}
	return nil
}

// normalize 归一化 gameId / 榜单类型 / 周期。
func (s *Service) normalize(gameID string, kindStr, period string) (string, model.BoardKind, model.Period, error) {
	gameID = strings.TrimSpace(gameID)
	if gameID == "" {
		gameID = DefaultGameID
	}
	if !gameIDRe.MatchString(gameID) {
		return "", "", "", fmt.Errorf("%w: gameId 只能包含字母、数字、下划线、短横线，长度 1-32", ErrInvalidInput)
	}
	kind, err := parseKind(kindStr)
	if err != nil {
		return "", "", "", err
	}
	p := model.Period(strings.TrimSpace(period))
	if err := validatePeriod(kind, p); err != nil {
		return "", "", "", err
	}
	if p == "" {
		p = PeriodFor(kind, s.now(), s.opts.Location)
	}
	return gameID, kind, p, nil
}

// ensureBoard 取榜单，内存没有则尝试从磁盘恢复；create 为 true 时不存在就新建。
func (s *Service) ensureBoard(gameID string, kind model.BoardKind, period model.Period, create bool) (*Board, error) {
	key := boardKey(gameID, kind, period)

	s.mu.RLock()
	b := s.boards[key]
	s.mu.RUnlock()
	if b != nil {
		return b, nil
	}

	var loadedEntries []model.Entry
	mode := s.opts.Mode
	bf, err := s.store.LoadBoard(key)
	switch {
	case err == nil:
		loadedEntries = bf.Entries
		if bf.Mode != "" {
			mode = ScoreMode(bf.Mode)
		}
	case store.IsNotExist(err):
	default:
		s.log.Warn("读取榜单失败", "key", key, "err", err)
	}

	if !create && bf == nil {
		return nil, ErrBoardNotFound
	}

	nb := NewBoard(gameID, kind, period, mode)
	if len(loadedEntries) > 0 {
		nb.Load(loadedEntries)
	}

	s.mu.Lock()
	if exist := s.boards[key]; exist != nil {
		s.mu.Unlock()
		return exist, nil
	}
	s.boards[key] = nb
	s.mu.Unlock()
	return nb, nil
}

// Submit 上报一条成绩。
func (s *Service) Submit(req model.SubmitRequest) (SubmitResult, model.BoardKind, model.Period, error) {
	gameID, kind, period, err := s.normalize(req.GameID, string(req.Board), string(req.Period))
	if err != nil {
		return SubmitResult{}, kind, period, err
	}

	playerID := strings.TrimSpace(req.PlayerID)
	if !playerIDRe.MatchString(playerID) {
		return SubmitResult{}, kind, period, fmt.Errorf("%w: playerId 只能包含字母、数字及 _ . @ : -，长度 1-64", ErrInvalidInput)
	}
	if req.Score > maxScore || req.Score < minScore {
		return SubmitResult{}, kind, period, fmt.Errorf("%w: score 超出可表示范围", ErrInvalidInput)
	}

	nickname := sanitizeNickname(req.Nickname, playerID)
	extras, err := sanitizeExtras(req.Extras)
	if err != nil {
		return SubmitResult{}, kind, period, err
	}

	b, err := s.ensureBoard(gameID, kind, period, true)
	if err != nil {
		return SubmitResult{}, kind, period, err
	}

	res := b.Submit(model.Entry{
		PlayerID:  playerID,
		Nickname:  nickname,
		Score:     req.Score,
		UpdatedAt: s.now().UTC(),
		Extras:    extras,
	})
	return res, kind, period, nil
}

// Top 查询榜单前 N 名，支持分页。
func (s *Service) Top(gameID, board, period string, limit, offset int) (model.Leaderboard, error) {
	gid, kind, p, err := s.normalize(gameID, board, period)
	if err != nil {
		return model.Leaderboard{}, err
	}
	if limit <= 0 {
		limit = s.opts.DefaultTopN
	}
	if limit > s.opts.MaxTopN {
		limit = s.opts.MaxTopN
	}
	if offset < 0 {
		offset = 0
	}
	if offset > 100000 {
		return model.Leaderboard{}, fmt.Errorf("%w: offset 过大", ErrInvalidInput)
	}

	res := model.Leaderboard{
		GameID: gid, Board: kind, Period: p, Offset: offset, Limit: limit,
		Items: []model.Item{},
	}

	b, err := s.ensureBoard(gid, kind, p, false)
	if err != nil {
		if errors.Is(err, ErrBoardNotFound) {
			res.UpdatedAt = s.now().UTC()
			return res, nil
		}
		return res, err
	}

	res.Total = b.Total()
	res.UpdatedAt = b.UpdatedAt()
	res.Items = b.TopRange(offset, limit)
	return res, nil
}

// My 查询某个玩家的名次、百分位和附近玩家。
func (s *Service) My(gameID, board, period, playerID string, radius int) (model.MyRank, error) {
	gid, kind, p, err := s.normalize(gameID, board, period)
	if err != nil {
		return model.MyRank{}, err
	}
	playerID = strings.TrimSpace(playerID)
	if !playerIDRe.MatchString(playerID) {
		return model.MyRank{}, fmt.Errorf("%w: playerId 不合法", ErrInvalidInput)
	}
	if radius <= 0 {
		radius = 3
	}

	empty := model.MyRank{Board: kind, Period: p, Neighbors: []model.Item{}}
	b, err := s.ensureBoard(gid, kind, p, false)
	if err != nil {
		if errors.Is(err, ErrBoardNotFound) {
			return empty, nil
		}
		return empty, err
	}
	return b.MyRank(playerID, radius), nil
}

// Meta 返回某个游戏已加载的榜单元信息。
func (s *Service) Meta(gameID string) ([]model.BoardMeta, error) {
	gid, _, _, err := s.normalize(gameID, "", "")
	if err != nil {
		return nil, err
	}

	s.mu.RLock()
	boards := make([]*Board, 0, len(s.boards))
	for _, b := range s.boards {
		if b.GameID() == gid {
			boards = append(boards, b)
		}
	}
	s.mu.RUnlock()

	out := make([]model.BoardMeta, 0, len(boards))
	for _, b := range boards {
		out = append(out, model.BoardMeta{
			GameID: gid, Board: b.Kind(), Period: b.Period(),
			Total: b.Total(), UpdatedAt: b.UpdatedAt(),
		})
	}
	sort.Slice(out, func(i, j int) bool {
		if out[i].Board != out[j].Board {
			return out[i].Board < out[j].Board
		}
		return out[i].Period > out[j].Period
	})
	return out, nil
}

// Settle 手动结算一个榜单，生成快照并落盘。
func (s *Service) Settle(gameID, board, period string, topN int, note string) (*model.Snapshot, error) {
	gid, kind, p, err := s.normalize(gameID, board, period)
	if err != nil {
		return nil, err
	}
	if topN <= 0 || topN > s.opts.MaxTopN {
		topN = s.opts.SnapshotTopN
	}

	b, err := s.ensureBoard(gid, kind, p, false)
	if err != nil {
		return nil, err
	}
	if b.Total() == 0 {
		return nil, fmt.Errorf("%w: 榜单 %s/%s/%s 暂无数据", ErrBoardNotFound, gid, kind, p)
	}

	snap := b.Snapshot(topN, note)
	snap.GameID = gid
	snap.ID = fmt.Sprintf("%s-%s-%s-%s", gid, kind, p, snap.CreatedAt.Format("150405"))

	if err := s.store.SaveSnapshot(&snap); err != nil {
		s.log.Error("快照落盘失败", "id", snap.ID, "err", err)
		return nil, fmt.Errorf("%w: %v", ErrStore, err)
	}

	s.mu.Lock()
	s.snaps = append([]model.Snapshot{snap}, s.snaps...)
	s.settled[settleKey(gid, kind, p)] = true
	s.mu.Unlock()

	s.log.Info("榜单已结算", "id", snap.ID, "total", snap.Total, "topN", len(snap.Top))
	return &snap, nil
}

// GetSnapshot 按 ID 读取完整快照。
func (s *Service) GetSnapshot(id string) (*model.Snapshot, error) {
	id = strings.TrimSpace(id)
	if !safeIDRe.MatchString(id) {
		return nil, fmt.Errorf("%w: snapshot id 不合法", ErrInvalidInput)
	}
	sn, err := s.store.GetSnapshot(id)
	if err != nil {
		if store.IsNotExist(err) {
			return nil, ErrBoardNotFound
		}
		return nil, fmt.Errorf("%w: %v", ErrStore, err)
	}
	return sn, nil
}

// Stats 服务运行态概览。
type Stats struct {
	Boards    int `json:"boards"`
	Entries   int `json:"entries"`
	Snapshots int `json:"snapshots"`
}

// Stats 返回当前内存中的榜单与记录数量。
func (s *Service) Stats() Stats {
	s.mu.RLock()
	defer s.mu.RUnlock()
	st := Stats{Boards: len(s.boards), Snapshots: len(s.snaps)}
	for _, b := range s.boards {
		st.Entries += b.Total()
	}
	return st
}

// ListSnapshots 返回快照索引，可按 gameId/board/period 过滤。
func (s *Service) ListSnapshots(gameID, board, period string, limit int) ([]model.Snapshot, error) {
	var gid string
	var kind model.BoardKind
	filterKind := board != ""
	if filterKind {
		k, err := parseKind(board)
		if err != nil {
			return nil, err
		}
		kind = k
	}
	if gameID != "" {
		if !gameIDRe.MatchString(gameID) {
			return nil, fmt.Errorf("%w: gameId 不合法", ErrInvalidInput)
		}
		gid = gameID
	}
	filterPeriod := model.Period(period)

	s.mu.RLock()
	defer s.mu.RUnlock()

	out := make([]model.Snapshot, 0, len(s.snaps))
	for _, sn := range s.snaps {
		if gid != "" && sn.GameID != gid {
			continue
		}
		if filterKind && sn.Board != kind {
			continue
		}
		if filterPeriod != "" && sn.Period != filterPeriod {
			continue
		}
		out = append(out, sn)
		if limit > 0 && len(out) >= limit {
			break
		}
	}
	return out, nil
}

// ---------- 后台任务：持久化、结算、清理 ----------

// Run 启动后台循环，直到 ctx 取消。退出前会做一次落盘。
func (s *Service) Run(ctx context.Context) {
	interval := s.opts.FlushInterval
	ticker := time.NewTicker(interval)
	defer ticker.Stop()

	s.Flush(ctx)
	var lastSettleCheck time.Time
	for {
		select {
		case <-ctx.Done():
			s.Flush(context.Background())
			s.log.Info("排行榜后台任务退出")
			return
		case now := <-ticker.C:
			if now.Sub(lastSettleCheck) >= time.Minute {
				lastSettleCheck = now
				s.SettleDue(now)
				s.Evict(now)
			}
			s.Flush(ctx)
		}
	}
}

// Flush 把脏榜单写入磁盘。
func (s *Service) Flush(context.Context) {
	s.mu.RLock()
	boards := make([]*Board, 0, len(s.boards))
	for _, b := range s.boards {
		if b.Dirty() {
			boards = append(boards, b)
		}
	}
	s.mu.RUnlock()

	for _, b := range boards {
		entries, checksum := b.DrainForSave()
		bf := &store.BoardFile{
			Key:      boardKey(b.GameID(), b.Kind(), b.Period()),
			GameID:   b.GameID(),
			Kind:     string(b.Kind()),
			Period:   string(b.Period()),
			Mode:     string(b.Mode()),
			SavedAt:  s.now().UTC(),
			Entries:  entries,
			Checksum: checksum,
		}
		if err := s.store.SaveBoard(bf); err != nil {
			s.log.Error("榜单落盘失败", "key", bf.Key, "err", err)
			continue
		}
	}
}

// SettleDue 自动结算上一日/上一周的榜单，幂等。
func (s *Service) SettleDue(now time.Time) {
	loc := s.opts.Location
	pairs := []struct {
		kind   model.BoardKind
		period model.Period
	}{
		{model.KindDaily, PrevPeriodFor(model.KindDaily, now, loc)},
		{model.KindWeek, PrevPeriodFor(model.KindWeek, now, loc)},
	}

	s.mu.RLock()
	games := make(map[string]struct{}, len(s.boards))
	for _, b := range s.boards {
		games[b.GameID()] = struct{}{}
	}
	s.mu.RUnlock()

	for gid := range games {
		for _, pr := range pairs {
			if s.isSettled(gid, pr.kind, pr.period) {
				continue
			}
			b, err := s.ensureBoard(gid, pr.kind, pr.period, false)
			if err != nil || b.Total() == 0 {
				continue
			}
			if _, err := s.Settle(gid, string(pr.kind), string(pr.period), 0, "auto"); err != nil {
				if !errors.Is(err, ErrBoardNotFound) {
					s.log.Warn("自动结算失败", "game", gid, "board", pr.kind, "period", pr.period, "err", err)
				}
			}
		}
	}
}

func (s *Service) isSettled(gameID string, kind model.BoardKind, period model.Period) bool {
	s.mu.RLock()
	defer s.mu.RUnlock()
	return s.settled[settleKey(gameID, kind, period)]
}

// Evict 把超出保留期的榜单元数据从内存剔除（磁盘数据保留，可按需懒加载）。
func (s *Service) Evict(now time.Time) {
	loc := s.opts.Location
	now = now.In(loc)

	s.mu.Lock()
	defer s.mu.Unlock()

	for key, b := range s.boards {
		switch b.Kind() {
		case model.KindDaily:
			t, err := time.ParseInLocation("20060102", string(b.Period()), loc)
			if err == nil && now.Sub(t.AddDate(0, 0, s.opts.RetainDaily)) > 0 {
				delete(s.boards, key)
			}
		case model.KindWeek:
			if weekAge(b.Period(), now) > s.opts.RetainWeek {
				delete(s.boards, key)
			}
		}
	}
}

// weekAge 返回值相对当前周过去的周数。
func weekAge(period model.Period, now time.Time) int {
	var year, week int
	if _, err := fmt.Sscanf(string(period), "%dW%d", &year, &week); err != nil {
		return 0
	}
	// 比较 ISO 周序号：以年为单位近似换算，足够判断保留期
	curYear, curWeek := now.ISOWeek()
	return (curYear-year)*52 + (curWeek - week)
}

// ---------- 输入清洗 ----------

func sanitizeNickname(v, playerID string) string {
	v = strings.TrimSpace(controlRe.ReplaceAllString(v, ""))
	if v == "" {
		short := playerID
		if len([]rune(short)) > 6 {
			r := []rune(short)
			short = string(r[len(r)-6:])
		}
		v = "玩家" + short
	}
	if len([]rune(v)) > 32 {
		v = string([]rune(v)[:32])
	}
	return v
}

const (
	maxExtras      = 8
	maxExtraKeyLen = 32
	maxExtraValLen = 128
)

func sanitizeExtras(in map[string]string) (map[string]string, error) {
	if len(in) == 0 {
		return nil, nil
	}
	if len(in) > maxExtras {
		return nil, fmt.Errorf("%w: extras 最多 %d 个字段", ErrInvalidInput, maxExtras)
	}
	out := make(map[string]string, len(in))
	for k, v := range in {
		if !gameIDRe.MatchString(k) || len(k) > maxExtraKeyLen {
			return nil, fmt.Errorf("%w: extras 字段名 %q 不合法", ErrInvalidInput, k)
		}
		if len([]rune(v)) > maxExtraValLen {
			v = string([]rune(v)[:maxExtraValLen])
		}
		out[k] = controlRe.ReplaceAllString(v, "")
	}
	return out, nil
}
