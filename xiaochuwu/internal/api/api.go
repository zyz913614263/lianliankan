// Package api 提供排行榜的 HTTP 接口与内嵌管理页面。
package api

import (
	"embed"
	"log/slog"
	"net/http"
	"time"

	"xiaochuwu/leaderboard/internal/config"
	"xiaochuwu/leaderboard/internal/leaderboard"
)

//go:embed web
var webFS embed.FS

// Server 聚合服务依赖与 HTTP 行为。
type Server struct {
	svc      *leaderboard.Service
	cfg      config.Config
	log      *slog.Logger
	limiter  *Limiter
	started  time.Time
	sessions SessionExchanger
	tokens   *TokenSigner
}

// New 创建 HTTP 服务。
func New(svc *leaderboard.Service, cfg config.Config, log *slog.Logger) *Server {
	if log == nil {
		log = slog.Default()
	}
	s := &Server{
		svc:     svc,
		cfg:     cfg,
		log:     log,
		limiter: NewLimiter(cfg.RateLimit, cfg.RateBurst),
		started: time.Now(),
	}
	if cfg.TokenSecret != "" {
		s.tokens = NewTokenSigner(cfg.TokenSecret)
	}
	if cfg.WxAppID != "" && cfg.WxSecret != "" {
		s.sessions = newWechatClient(cfg.WxAppID, cfg.WxSecret)
	}
	return s
}

// Handler 返回挂好中间件的路由。
func (s *Server) Handler() http.Handler {
	mux := http.NewServeMux()

	// 页面与运维
	mux.HandleFunc("GET /", s.handleIndex)
	mux.HandleFunc("GET /healthz", s.handleHealth)

	// 榜单业务
	mux.HandleFunc("POST /api/v1/session", s.handleSession)
	mux.HandleFunc("POST /api/v1/scores", s.handleSubmit)
	mux.HandleFunc("GET /api/v1/leaderboard", s.handleTop)
	mux.HandleFunc("GET /api/v1/leaderboard/me", s.handleMy)
	mux.HandleFunc("GET /api/v1/leaderboard/meta", s.handleMeta)
	mux.HandleFunc("POST /api/v1/leaderboard/settle", s.handleSettle)

	// 结算快照
	mux.HandleFunc("GET /api/v1/snapshots", s.handleSnapshots)
	mux.HandleFunc("GET /api/v1/snapshots/{id}", s.handleSnapshot)

	var h http.Handler = mux
	h = s.withAuth(h)
	h = s.withCORS(h)
	h = s.withCommon(h)
	return h
}
