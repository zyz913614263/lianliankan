package leaderboard

import (
	"crypto/sha256"
	"encoding/hex"
	"fmt"
	"sort"
	"strings"
	"sync"
	"time"

	"xiaochuwu/leaderboard/internal/model"
	"xiaochuwu/leaderboard/internal/rank"
)

// ScoreMode 同一玩家多次上报时的取值策略。
type ScoreMode string

const (
	// ScoreModeBest 只保留历史最高分（默认，赛季内最公平）。
	ScoreModeBest ScoreMode = "best"
	// ScoreModeLatest 以最后一次上报为准（适合"闯关进度"类榜单）。
	ScoreModeLatest ScoreMode = "latest"
)

// SubmitResult 一次上报的结果。
type SubmitResult struct {
	Accepted bool  `json:"accepted"` // 是否写入榜单
	Best     int64 `json:"best"`     // 该玩家当前在榜成绩
	PrevBest int64 `json:"prevBest"` // 本次上报前的成绩
	Rank     int   `json:"rank"`     // 当前名次，1 起始
	PrevRank int   `json:"prevRank"` // 上报前名次，0 表示此前未上榜
	Total    int   `json:"total"`    // 榜单人数
}

// Board 单个排行榜（一个类型 + 一个周期）。并发安全。
type Board struct {
	mu sync.RWMutex

	gameID string
	kind   model.BoardKind
	period model.Period
	mode   ScoreMode

	list    *rank.SkipList
	players map[string]model.Entry // PlayerID -> 当前在榜记录

	updatedAt time.Time
	dirty     bool
}

// NewBoard 创建一个空榜单。
func NewBoard(gameID string, kind model.BoardKind, period model.Period, mode ScoreMode) *Board {
	if mode == "" {
		mode = ScoreModeBest
	}
	return &Board{
		gameID:    gameID,
		kind:      kind,
		period:    period,
		mode:      mode,
		list:      rank.New(),
		players:   make(map[string]model.Entry),
		updatedAt: time.Now().UTC(),
	}
}

func (b *Board) GameID() string        { return b.gameID }
func (b *Board) Kind() model.BoardKind { return b.kind }
func (b *Board) Period() model.Period  { return b.period }
func (b *Board) Mode() ScoreMode       { return b.mode }
func (b *Board) Total() int {
	b.mu.RLock()
	defer b.mu.RUnlock()
	return b.list.Len()
}

func (b *Board) UpdatedAt() time.Time {
	b.mu.RLock()
	defer b.mu.RUnlock()
	return b.updatedAt
}

// Dirty 表示内存数据与磁盘快照不一致，需要落盘。
func (b *Board) Dirty() bool {
	b.mu.RLock()
	defer b.mu.RUnlock()
	return b.dirty
}

// MarkClean 持久化成功后调用。
func (b *Board) MarkClean() {
	b.mu.Lock()
	b.dirty = false
	b.mu.Unlock()
}

// Submit 提交一条成绩。同一玩家按榜单策略决定是否替换旧记录。
func (b *Board) Submit(e model.Entry) SubmitResult {
	e.Score = clampScore(e.Score)
	e.UpdatedAt = e.UpdatedAt.UTC().Truncate(time.Microsecond)
	if e.UpdatedAt.IsZero() {
		e.UpdatedAt = time.Now().UTC()
	}
	e.PlayerID = strings.TrimSpace(e.PlayerID)
	if len(e.Nickname) > 64 {
		e.Nickname = truncateRunes(e.Nickname, 64)
	}

	b.mu.Lock()
	defer b.mu.Unlock()

	old, exists := b.players[e.PlayerID]
	prevBest := int64(0)
	prevRank := 0
	if exists {
		prevBest = old.Score
		prevRank = b.list.Rank(old) + 1
	}

	if exists {
		// best 模式：同分或更低分不写入，避免玩家反复提交刷新时间戳
		if b.mode == ScoreModeBest && e.Score <= old.Score {
			return SubmitResult{
				Accepted: false, Best: old.Score, PrevBest: prevBest,
				Rank: prevRank, PrevRank: prevRank, Total: b.list.Len(),
			}
		}
		b.list.Delete(old)
	}

	b.list.Insert(e)
	b.players[e.PlayerID] = e
	b.updatedAt = time.Now().UTC()
	b.dirty = true

	return SubmitResult{
		Accepted: true,
		Best:     e.Score,
		PrevBest: prevBest,
		Rank:     b.list.Rank(e) + 1,
		PrevRank: prevRank,
		Total:    b.list.Len(),
	}
}

// Top 返回前 n 名。
func (b *Board) Top(n int) []model.Item {
	b.mu.RLock()
	defer b.mu.RUnlock()
	if n <= 0 {
		return []model.Item{}
	}
	entries := b.list.RangeByRank(0, n-1)
	items := make([]model.Item, 0, len(entries))
	for i, e := range entries {
		items = append(items, toItem(e, i+1))
	}
	return items
}

// TopRange 返回从 offset 开始的 limit 条记录（offset 0 起始），用于分页。
func (b *Board) TopRange(offset, limit int) []model.Item {
	b.mu.RLock()
	defer b.mu.RUnlock()
	if limit <= 0 || offset < 0 || offset >= b.list.Len() {
		return []model.Item{}
	}
	entries := b.list.RangeByRank(offset, offset+limit-1)
	items := make([]model.Item, 0, len(entries))
	for i, e := range entries {
		items = append(items, toItem(e, offset+i+1))
	}
	return items
}

// Get 返回玩家在榜记录（不含名次）。
func (b *Board) Get(playerID string) (model.Entry, bool) {
	b.mu.RLock()
	defer b.mu.RUnlock()
	e, ok := b.players[playerID]
	return e, ok
}

// MyRank 返回玩家名次以及其附近的邻居（前后各 radius 名）。
func (b *Board) MyRank(playerID string, radius int) model.MyRank {
	b.mu.RLock()
	defer b.mu.RUnlock()

	res := model.MyRank{Board: b.kind, Period: b.period, Neighbors: []model.Item{}}
	total := b.list.Len()
	res.Total = total
	e, ok := b.players[playerID]
	if !ok {
		return res
	}
	r := b.list.Rank(e)
	if r < 0 {
		return res
	}
	res.Rank = r + 1
	res.Score = e.Score
	if total > 0 {
		res.Percentile = float64(total-res.Rank) / float64(total) * 100
	}
	if radius < 0 {
		radius = 0
	}
	if radius > 50 {
		radius = 50
	}
	start := r - radius
	if start < 0 {
		start = 0
	}
	stop := r + radius
	if stop > total-1 {
		stop = total - 1
	}
	entries := b.list.RangeByRank(start, stop)
	for i, it := range entries {
		item := toItem(it, start+i+1)
		res.Neighbors = append(res.Neighbors, item)
		if start+i == r {
			self := item
			res.Self = &self
		}
	}
	return res
}

// Snapshot 生成一份结算快照（取前 topN 名）。调用方负责落盘。
func (b *Board) Snapshot(topN int, note string) model.Snapshot {
	b.mu.RLock()
	defer b.mu.RUnlock()

	if topN <= 0 || topN > 500 {
		topN = 100
	}
	total := b.list.Len()
	entries := b.list.RangeByRank(0, topN-1)

	snap := model.Snapshot{
		ID:         fmt.Sprintf("%s-%s-%s", b.kind, b.period, time.Now().UTC().Format("20060102T150405")),
		Board:      b.kind,
		Period:     b.period,
		CreatedAt:  time.Now().UTC(),
		Total:      total,
		Calculator: string(b.mode) + "-score",
		Top:        make([]model.Item, 0, len(entries)),
		Extra:      map[string]string{"note": note},
	}
	for i, e := range entries {
		snap.Top = append(snap.Top, toItem(e, i+1))
	}
	snap.Checksum = b.checksum()
	return snap
}

// All 返回全量记录（按名次升序），用于持久化。
func (b *Board) All() []model.Entry {
	b.mu.RLock()
	defer b.mu.RUnlock()
	if b.list.Len() == 0 {
		return []model.Entry{}
	}
	entries := b.list.RangeByRank(0, b.list.Len()-1)
	out := make([]model.Entry, 0, len(entries))
	for _, e := range entries {
		cp := e
		out = append(out, cp)
	}
	return out
}

// DrainForSave 在锁内取走全量数据、计算指纹并清除 dirty 标记。
// 后续若再有写入会重新置脏，不会丢失更新。
func (b *Board) DrainForSave() ([]model.Entry, string) {
	b.mu.Lock()
	defer b.mu.Unlock()
	b.dirty = false
	if b.list.Len() == 0 {
		return []model.Entry{}, b.checksum()
	}
	entries := b.list.RangeByRank(0, b.list.Len()-1)
	out := make([]model.Entry, 0, len(entries))
	for _, e := range entries {
		cp := e
		out = append(out, cp)
	}
	return out, b.checksum()
}

// Checksum 返回当前全量数据指纹。
func (b *Board) Checksum() string {
	b.mu.RLock()
	defer b.mu.RUnlock()
	return b.checksum()
}

// Load 用持久化数据恢复榜单（重建跳表，按提交顺序回放以便排序规则保持一致）。
func (b *Board) Load(entries []model.Entry) {
	b.mu.Lock()
	defer b.mu.Unlock()

	// 按 (updatedAt, playerID) 升序回放，跳表内部再按分数排序。
	ordered := append([]model.Entry(nil), entries...)
	sort.SliceStable(ordered, func(i, j int) bool {
		if ordered[i].UpdatedAt.Equal(ordered[j].UpdatedAt) {
			return ordered[i].PlayerID < ordered[j].PlayerID
		}
		return ordered[i].UpdatedAt.Before(ordered[j].UpdatedAt)
	})
	for _, e := range ordered {
		if e.PlayerID == "" {
			continue
		}
		e.Score = clampScore(e.Score)
		if old, ok := b.players[e.PlayerID]; ok {
			if b.mode == ScoreModeBest && e.Score <= old.Score {
				continue
			}
			b.list.Delete(old)
		}
		b.list.Insert(e)
		b.players[e.PlayerID] = e
	}
	b.dirty = false
}

// SetMode 切换取值策略，只影响之后的上报。
func (b *Board) SetMode(mode ScoreMode) {
	b.mu.Lock()
	b.mode = mode
	b.mu.Unlock()
}

// checksum 对榜单全量数据做指纹，便于与外部系统对账。
func (b *Board) checksum() string {
	h := sha256.New()
	total := b.list.Len()
	entries := b.list.RangeByRank(0, total-1)
	for _, e := range entries {
		fmt.Fprintf(h, "%s|%d|%d\n", e.PlayerID, e.Score, e.UpdatedAt.UnixMicro())
	}
	return hex.EncodeToString(h.Sum(nil))[:16]
}

func toItem(e model.Entry, rank int) model.Item {
	return model.Item{
		Rank:      rank,
		PlayerID:  e.PlayerID,
		Nickname:  e.Nickname,
		Score:     e.Score,
		UpdatedAt: e.UpdatedAt,
		Extras:    e.Extras,
	}
}

const (
	maxScore = int64(1) << 53 // 防止前端 JavaScript 精度丢失
	minScore = int64(-1) << 53
)

func clampScore(s int64) int64 {
	if s > maxScore {
		return maxScore
	}
	if s < minScore {
		return minScore
	}
	return s
}

func truncateRunes(s string, n int) string {
	r := []rune(s)
	if len(r) <= n {
		return s
	}
	return string(r[:n])
}
