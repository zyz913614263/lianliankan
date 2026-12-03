package api

import (
	"encoding/json"
	"errors"
	"net/http"
	"strings"

	"xiaochuwu/leaderboard/internal/leaderboard"
)

// 统一响应结构，与小游戏客户端约定：code=0 表示成功。
type response struct {
	Code      int    `json:"code"`
	Message   string `json:"message"`
	Data      any    `json:"data,omitempty"`
	RequestID string `json:"requestId,omitempty"`
}

// 业务错误码。
const (
	codeOK            = 0
	codeBadRequest    = 40000
	codeUnauthorized  = 40100
	codeNotFound      = 40400
	codeRateLimited   = 42900
	codeInternalError = 50000
)

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json; charset=utf-8")
	w.Header().Set("Cache-Control", "no-store")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

func (s *Server) ok(w http.ResponseWriter, r *http.Request, data any) {
	writeJSON(w, http.StatusOK, response{Code: codeOK, Message: "ok", Data: data, RequestID: requestID(r.Context())})
}

func (s *Server) fail(w http.ResponseWriter, r *http.Request, status, code int, msg string) {
	writeJSON(w, status, response{Code: code, Message: msg, RequestID: requestID(r.Context())})
}

// failErr 把业务错误映射为 HTTP 响应。
func (s *Server) failErr(w http.ResponseWriter, r *http.Request, err error) {
	switch {
	case errors.Is(err, leaderboard.ErrInvalidInput):
		s.fail(w, r, http.StatusBadRequest, codeBadRequest, err.Error())
	case errors.Is(err, leaderboard.ErrBoardNotFound):
		s.fail(w, r, http.StatusNotFound, codeNotFound, err.Error())
	case errors.Is(err, leaderboard.ErrStore):
		s.log.Error("存储错误", "err", err, "requestId", requestID(r.Context()))
		s.fail(w, r, http.StatusInternalServerError, codeInternalError, "服务暂时不可用")
	default:
		s.log.Error("未处理错误", "err", err, "requestId", requestID(r.Context()))
		s.fail(w, r, http.StatusInternalServerError, codeInternalError, "服务内部错误")
	}
}

func decodeJSON(w http.ResponseWriter, r *http.Request, maxBytes int64, dst any) error {
	if !isJSON(r.Header.Get("Content-Type")) {
		return errors.New("Content-Type 需为 application/json")
	}
	r.Body = http.MaxBytesReader(w, r.Body, maxBytes)
	dec := json.NewDecoder(r.Body)
	if err := dec.Decode(dst); err != nil {
		return errors.New("请求体不是合法 JSON: " + err.Error())
	}
	return nil
}

func isJSON(ct string) bool {
	media, _, _ := strings.Cut(ct, ";")
	return strings.EqualFold(strings.TrimSpace(media), "application/json")
}
