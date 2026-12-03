package api

import (
	"net/http"
	"net/http/httptest"
	"testing"
	"time"
)

func TestAllowOrigin(t *testing.T) {
	cases := []struct {
		origin  string
		allowed []string
		want    bool
	}{
		{"", []string{"*"}, true},
		{"https://a.com", []string{"*"}, true},
		{"https://a.com", []string{"https://b.com"}, false},
		{"https://b.com", []string{"https://b.com", "https://c.com"}, true},
	}
	for i, c := range cases {
		if got := allowOrigin(c.origin, c.allowed); got != c.want {
			t.Fatalf("用例 %d: got %v want %v", i, got, c.want)
		}
	}
}

func TestClientIP(t *testing.T) {
	r := httptest.NewRequest(http.MethodGet, "/", nil)
	r.RemoteAddr = "10.0.0.8:5678"
	if got := clientIP(r); got != "10.0.0.8" {
		t.Fatalf("RemoteAddr 解析错误: %q", got)
	}
	r.Header.Set("X-Forwarded-For", "203.0.113.7, 10.0.0.1")
	if got := clientIP(r); got != "203.0.113.7" {
		t.Fatalf("XFF 解析错误: %q", got)
	}
}

func TestLimiter(t *testing.T) {
	lim := NewLimiter(1, 2)
	now := time.Now()

	if !lim.Allow("k", now) || !lim.Allow("k", now) {
		t.Fatalf("突发额度 2 次内应放行")
	}
	if lim.Allow("k", now) {
		t.Fatalf("超出突发额度应拒绝")
	}
	// 1 秒后补充 1 个令牌
	now = now.Add(time.Second)
	if !lim.Allow("k", now) {
		t.Fatalf("补充令牌后应放行")
	}
	if lim.Allow("k", now) {
		t.Fatalf("只补充 1 个令牌")
	}
	// 不同 key 互不影响
	if !lim.Allow("other", now) {
		t.Fatalf("不同 key 应独立计数")
	}
}

func TestNilLimiterAllows(t *testing.T) {
	var lim *Limiter // rate<=0 时 NewLimiter 返回 nil
	if !lim.Allow("k", time.Now()) {
		t.Fatalf("nil limiter 应全部放行")
	}
}
