package api

import (
	"net/http"
	"strings"
	"testing"
)

// 请求 ID 契约：透传合法值、生成缺失值、拒绝超长值。
func TestRequestIDPropagation(t *testing.T) {
	ts, _ := newTestServer(t, testConfig())

	get := func(header string) string {
		req, err := http.NewRequest(http.MethodGet, ts.URL+"/healthz", nil)
		if err != nil {
			t.Fatalf("构造请求: %v", err)
		}
		if header != "" {
			req.Header.Set("X-Request-Id", header)
		}
		resp, err := ts.Client().Do(req)
		if err != nil {
			t.Fatalf("请求: %v", err)
		}
		defer resp.Body.Close()
		return resp.Header.Get("X-Request-Id")
	}

	if got := get("trace-abc-123"); got != "trace-abc-123" {
		t.Fatalf("合法 requestId 应透传, got %q", got)
	}
	if got := get(""); len(got) != 12 {
		t.Fatalf("缺失时生成的 requestId 长度应为 12, got %q", got)
	}
	if got := get(strings.Repeat("x", 100)); len(got) != 12 {
		t.Fatalf("超长 requestId 应被替换, got %q", got)
	}
}
