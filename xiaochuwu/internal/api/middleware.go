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

// checkWriteKey 校验写接口鉴权。未配置 key 时放行。
func (s *Server) checkWriteKey(w http.ResponseWriter, r *http.Request) bool {
	if s.cfg.WriteKey == "" {
		return true
	}
	if subtleEqual(r.Header.Get("X-Api-Key"), s.cfg.WriteKey) {
		return true
	}
	s.fail(w, r, http.StatusUnauthorized, codeUnauthorized, "无效的 X-Api-Key")
	return false
}

// checkReadKey 校验读接口鉴权。未配置 key 时公开。
func (s *Server) checkReadKey(w http.ResponseWriter, r *http.Request) bool {
	if s.cfg.ReadKey == "" {
		return true
	}
	if subtleEqual(r.Header.Get("X-Api-Key"), s.cfg.ReadKey) {
		return true
	}
	s.fail(w, r, http.StatusUnauthorized, codeUnauthorized, "无效的 X-Api-Key")
	return false
}

// subtleEqual 定长比较，避免时序侧信道。
func subtleEqual(a, b string) bool {
	if len(a) != len(b) {
		return false
	}
	var diff byte
	for i := 0; i < len(a); i++ {
		diff |= a[i] ^ b[i]
	}
	return diff == 0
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
