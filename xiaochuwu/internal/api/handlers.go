package api

import (
	"net/http"
	"strconv"
	"strings"
	"time"

	"xiaochuwu/leaderboard/internal/leaderboard"
	"xiaochuwu/leaderboard/internal/model"
)

// handleIndex 首页：内嵌的排行榜可视化页面。
func (s *Server) handleIndex(w http.ResponseWriter, r *http.Request) {
	if r.URL.Path != "/" {
		s.fail(w, r, http.StatusNotFound, codeNotFound, "接口不存在")
		return
	}
	data, err := webFS.ReadFile("web/index.html")
	if err != nil {
		s.fail(w, r, http.StatusInternalServerError, codeInternalError, "页面缺失")
		return
	}
	w.Header().Set("Content-Type", "text/html; charset=utf-8")
	w.Header().Set("Cache-Control", "no-cache")
	_, _ = w.Write(data)
}

// handleHealth 健康检查，供 K8s / 负载均衡探活。
func (s *Server) handleHealth(w http.ResponseWriter, r *http.Request) {
	st := s.svc.Stats()
	s.ok(w, r, map[string]any{
		"status":     "ok",
		"uptimeSec":  int64(time.Since(s.started).Seconds()),
		"serverTime": time.Now().UTC(),
		"boards":     st.Boards,
		"entries":    st.Entries,
		"snapshots":  st.Snapshots,
	})
}

type sessionRequest struct {
	Code      string `json:"code"`
	Nickname  string `json:"nickname"`
	AvatarURL string `json:"avatarUrl"`
}

// handleSession 用微信登录 code 换玩家令牌。成绩上报必须带这个令牌。
func (s *Server) handleSession(w http.ResponseWriter, r *http.Request) {
	if s.sessions == nil || s.tokens == nil {
		s.fail(w, r, http.StatusServiceUnavailable, codeInternalError, "未配置微信登录")
		return
	}
	var req sessionRequest
	if err := decodeJSON(w, r, s.cfg.MaxBodyBytes, &req); err != nil {
		s.fail(w, r, http.StatusBadRequest, codeBadRequest, err.Error())
		return
	}
	if !s.limiter.Allow("session:"+clientIP(r), time.Now()) {
		s.fail(w, r, http.StatusTooManyRequests, codeRateLimited, "登录过于频繁，请稍后再试")
		return
	}
	openID, err := s.sessions.Code2Session(r.Context(), req.Code)
	if err != nil {
		s.fail(w, r, http.StatusUnauthorized, codeUnauthorized, err.Error())
		return
	}
	nickname := trimRunes(req.Nickname, 32)
	avatar := strings.TrimSpace(req.AvatarURL)
	if len(avatar) > 512 || (avatar != "" && !strings.HasPrefix(avatar, "https://")) {
		avatar = ""
	}
	token, err := s.tokens.Sign(openID, nickname, avatar)
	if err != nil {
		s.fail(w, r, http.StatusInternalServerError, codeInternalError, "签发令牌失败")
		return
	}
	s.ok(w, r, map[string]any{
		"token":     token,
		"playerId":  openID,
		"nickname":  nickname,
		"avatarUrl": avatar,
	})
}

// handleSubmit 上报成绩。
func (s *Server) handleSubmit(w http.ResponseWriter, r *http.Request) {
	claims, ok := s.authorizeSubmit(w, r)
	if !ok {
		return
	}
	var req model.SubmitRequest
	if err := decodeJSON(w, r, s.cfg.MaxBodyBytes, &req); err != nil {
		s.fail(w, r, http.StatusBadRequest, codeBadRequest, err.Error())
		return
	}
	if claims.OpenID != "" {
		req.PlayerID = claims.OpenID
		if strings.TrimSpace(req.Nickname) == "" {
			req.Nickname = claims.Nickname
		}
		if claims.Avatar != "" {
			if req.Extras == nil {
				req.Extras = map[string]string{}
			}
			if strings.TrimSpace(req.Extras["avatar"]) == "" {
				req.Extras["avatar"] = claims.Avatar
			}
		}
	}

	gameID := strings.TrimSpace(req.GameID)
	if gameID == "" {
		gameID = leaderboard.DefaultGameID
	}
	limitKey := "submit:" + gameID + ":" + strings.TrimSpace(req.PlayerID)
	if !s.limiter.Allow(limitKey, time.Now()) {
		s.fail(w, r, http.StatusTooManyRequests, codeRateLimited, "上报过于频繁，请稍后再试")
		return
	}

	res, kind, period, err := s.svc.Submit(req)
	if err != nil {
		s.failErr(w, r, err)
		return
	}
	s.ok(w, r, map[string]any{
		"result": res,
		"board":  kind,
		"period": period,
	})
}

// handleTop 查询排行榜（分页）。
func (s *Server) handleTop(w http.ResponseWriter, r *http.Request) {
	if !s.checkReadKey(w, r) {
		return
	}
	limit, err := intQuery(r, "limit", 0, 0, 500)
	if err != nil {
		s.fail(w, r, http.StatusBadRequest, codeBadRequest, err.Error())
		return
	}
	offset, err := intQuery(r, "offset", 0, 0, 100000)
	if err != nil {
		s.fail(w, r, http.StatusBadRequest, codeBadRequest, err.Error())
		return
	}

	lb, err := s.svc.Top(q(r, "gameId"), q(r, "board"), q(r, "period"), limit, offset)
	if err != nil {
		s.failErr(w, r, err)
		return
	}
	s.ok(w, r, lb)
}

// handleMy 查询指定玩家的名次与附近玩家。
func (s *Server) handleMy(w http.ResponseWriter, r *http.Request) {
	if !s.checkReadKey(w, r) {
		return
	}
	playerID := q(r, "playerId")
	if playerID == "" {
		s.fail(w, r, http.StatusBadRequest, codeBadRequest, "缺少 playerId")
		return
	}
	radius, err := intQuery(r, "radius", 3, 0, 50)
	if err != nil {
		s.fail(w, r, http.StatusBadRequest, codeBadRequest, err.Error())
		return
	}

	my, err := s.svc.My(q(r, "gameId"), q(r, "board"), q(r, "period"), playerID, radius)
	if err != nil {
		s.failErr(w, r, err)
		return
	}
	s.ok(w, r, my)
}

// handleMeta 返回榜单概览，供前端渲染榜单切换。
func (s *Server) handleMeta(w http.ResponseWriter, r *http.Request) {
	if !s.checkReadKey(w, r) {
		return
	}
	metas, err := s.svc.Meta(q(r, "gameId"))
	if err != nil {
		s.failErr(w, r, err)
		return
	}
	s.ok(w, r, map[string]any{"items": metas, "serverTime": time.Now().UTC()})
}

type settleRequest struct {
	GameID string `json:"gameId"`
	Board  string `json:"board"`
	Period string `json:"period"`
	TopN   int    `json:"topN"`
	Note   string `json:"note"`
}

// handleSettle 手动结算榜单并生成快照。
func (s *Server) handleSettle(w http.ResponseWriter, r *http.Request) {
	if !s.checkWriteKey(w, r) {
		return
	}
	var req settleRequest
	if err := decodeJSON(w, r, s.cfg.MaxBodyBytes, &req); err != nil {
		s.fail(w, r, http.StatusBadRequest, codeBadRequest, err.Error())
		return
	}
	if len([]rune(req.Note)) > 200 {
		req.Note = string([]rune(req.Note)[:200])
	}
	snap, err := s.svc.Settle(req.GameID, req.Board, req.Period, req.TopN, req.Note)
	if err != nil {
		s.failErr(w, r, err)
		return
	}
	s.ok(w, r, snap)
}

// handleSnapshots 列出结算快照。
func (s *Server) handleSnapshots(w http.ResponseWriter, r *http.Request) {
	if !s.checkReadKey(w, r) {
		return
	}
	limit, err := intQuery(r, "limit", 20, 0, 100)
	if err != nil {
		s.fail(w, r, http.StatusBadRequest, codeBadRequest, err.Error())
		return
	}
	snaps, err := s.svc.ListSnapshots(q(r, "gameId"), q(r, "board"), q(r, "period"), limit)
	if err != nil {
		s.failErr(w, r, err)
		return
	}
	s.ok(w, r, map[string]any{"items": snaps, "total": len(snaps)})
}

// handleSnapshot 读取单个快照。
func (s *Server) handleSnapshot(w http.ResponseWriter, r *http.Request) {
	if !s.checkReadKey(w, r) {
		return
	}
	snap, err := s.svc.GetSnapshot(r.PathValue("id"))
	if err != nil {
		s.failErr(w, r, err)
		return
	}
	s.ok(w, r, snap)
}

func q(r *http.Request, key string) string {
	return strings.TrimSpace(r.URL.Query().Get(key))
}

func intQuery(r *http.Request, key string, def, min, max int) (int, error) {
	raw := q(r, key)
	if raw == "" {
		return def, nil
	}
	n, err := strconv.Atoi(raw)
	if err != nil {
		return 0, &inputError{"参数 " + key + " 需为整数"}
	}
	if n < min || n > max {
		return 0, &inputError{"参数 " + key + " 超出范围 [" + strconv.Itoa(min) + ", " + strconv.Itoa(max) + "]"}
	}
	return n, nil
}

type inputError struct{ msg string }

func (e *inputError) Error() string { return e.msg }

// authorizeSubmit 校验成绩上报身份。
// 玩家请求必须带登录令牌；管理端仍可使用 X-Api-Key。
// 两者都没配置时保持原有的开放上报，方便本地冒烟。
func (s *Server) authorizeSubmit(w http.ResponseWriter, r *http.Request) (TokenClaims, bool) {
	if raw := bearerToken(r.Header.Get("Authorization")); raw != "" {
		claims, err := s.tokens.Verify(raw)
		if err != nil {
			s.fail(w, r, http.StatusUnauthorized, codeUnauthorized, err.Error())
			return TokenClaims{}, false
		}
		return claims, true
	}
	if s.cfg.WxSecret != "" && s.cfg.WriteKey == "" {
		s.fail(w, r, http.StatusUnauthorized, codeUnauthorized, "需要登录令牌")
		return TokenClaims{}, false
	}
	if !s.checkWriteKey(w, r) {
		return TokenClaims{}, false
	}
	return TokenClaims{}, true
}

func trimRunes(value string, limit int) string {
	value = strings.TrimSpace(value)
	runes := []rune(value)
	if len(runes) > limit {
		return string(runes[:limit])
	}
	return value
}
