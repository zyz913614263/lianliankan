package api

import (
	"context"
	"crypto/rand"
	"encoding/hex"
	"log/slog"
	"net/http"
	"runtime/debug"
	"time"
)

type ctxKey int

const (
	ctxRequestID ctxKey = iota
	ctxClaims
)

func requestID(ctx context.Context) string {
	if v, ok := ctx.Value(ctxRequestID).(string); ok {
		return v
	}
	return ""
}

func newRequestID() string {
	b := make([]byte, 6)
	if _, err := rand.Read(b); err != nil {
		return "req-unknown"
	}
	return hex.EncodeToString(b)
}

// statusRecorder 记录响应状态码与字节数。
type statusRecorder struct {
	http.ResponseWriter
	status int
	bytes  int
}

func (r *statusRecorder) WriteHeader(code int) {
	r.status = code
	r.ResponseWriter.WriteHeader(code)
}

func (r *statusRecorder) Write(p []byte) (int, error) {
	if r.status == 0 {
		r.status = http.StatusOK
	}
	n, err := r.ResponseWriter.Write(p)
	r.bytes += n
	return n, err
}

// withCommon 组合请求 ID、访问日志、异常恢复。
func (s *Server) withCommon(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		rid := r.Header.Get("X-Request-Id")
		if rid == "" || len(rid) > 64 {
			rid = newRequestID()
		}
		ctx := context.WithValue(r.Context(), ctxRequestID, rid)
		r = r.WithContext(ctx)
		w.Header().Set("X-Request-Id", rid)

		rec := &statusRecorder{ResponseWriter: w}
		start := time.Now()
		defer func() {
			if v := recover(); v != nil {
				s.log.Error("请求处理 panic", "panic", v, "stack", string(debug.Stack()), "requestId", rid)
				if rec.status == 0 {
					s.fail(rec, r, http.StatusInternalServerError, codeInternalError, "服务内部错误")
				}
			}
			s.log.Info("http",
				"method", r.Method,
				"path", r.URL.Path,
				"status", rec.status,
				"bytes", rec.bytes,
				"durationMs", time.Since(start).Milliseconds(),
				"ip", clientIP(r),
				"requestId", rid,
			)
		}()
		next.ServeHTTP(rec, r)
	})
}

// withCORS 处理跨域，小游戏 H5 / 管理后台常与服务端不同源。
func (s *Server) withCORS(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		origin := r.Header.Get("Origin")
		if allowOrigin(origin, s.cfg.CORSOrigins) {
			if origin != "" {
				w.Header().Set("Access-Control-Allow-Origin", origin)
				w.Header().Add("Vary", "Origin")
			} else {
				w.Header().Set("Access-Control-Allow-Origin", "*")
			}
			w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
			w.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Api-Key, X-Request-Id")
			w.Header().Set("Access-Control-Max-Age", "86400")
		}
		if r.Method == http.MethodOptions {
			w.WriteHeader(http.StatusNoContent)
			return
		}
		next.ServeHTTP(w, r)
	})
}

func allowOrigin(origin string, allowed []string) bool {
	if origin == "" {
		return true
	}
	for _, a := range allowed {
		if a == "*" || a == origin {
			return true
		}
	}
	return false
}

// withAuth 校验玩家令牌。登录和健康检查不带令牌，其余请求都必须通过。
func (s *Server) withAuth(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if authExempt(r) {
			next.ServeHTTP(w, r)
			return
		}
		claims, ok := s.authorize(w, r)
		if !ok {
			return
		}
		ctx := context.WithValue(r.Context(), ctxClaims, claims)
		next.ServeHTTP(w, r.WithContext(ctx))
	})
}

func authExempt(r *http.Request) bool {
	switch r.URL.Path {
	case "/", "/healthz":
		return true
	case "/api/v1/session":
		return r.Method == http.MethodPost
	default:
		return false
	}
}

func (s *Server) authorize(w http.ResponseWriter, r *http.Request) (TokenClaims, bool) {
	if s.tokens == nil {
		s.fail(w, r, http.StatusServiceUnavailable, codeInternalError, "未配置令牌密钥")
		return TokenClaims{}, false
	}
	raw := bearerToken(r.Header.Get("Authorization"))
	if raw == "" {
		s.fail(w, r, http.StatusUnauthorized, codeUnauthorized, "需要登录令牌")
		return TokenClaims{}, false
	}
	claims, err := s.tokens.Verify(raw)
	if err != nil {
		s.fail(w, r, http.StatusUnauthorized, codeUnauthorized, err.Error())
		return TokenClaims{}, false
	}
	return claims, true
}

func claimsFrom(r *http.Request) TokenClaims {
	claims, _ := r.Context().Value(ctxClaims).(TokenClaims)
	return claims
}

func clientIP(r *http.Request) string {
	if xff := r.Header.Get("X-Forwarded-For"); xff != "" {
		for i := 0; i < len(xff); i++ {
			if xff[i] == ',' {
				return trimSpace(xff[:i])
			}
		}
		return trimSpace(xff)
	}
	if rip := r.Header.Get("X-Real-Ip"); rip != "" {
		return trimSpace(rip)
	}
	host := r.RemoteAddr
	for i := len(host) - 1; i >= 0; i-- {
		if host[i] == ':' {
			return host[:i]
		}
	}
	return host
}

func trimSpace(s string) string {
	start, end := 0, len(s)
	for start < end && (s[start] == ' ' || s[start] == '\t') {
		start++
	}
	for end > start && (s[end-1] == ' ' || s[end-1] == '\t') {
		end--
	}
	return s[start:end]
}

var _ = slog.New
