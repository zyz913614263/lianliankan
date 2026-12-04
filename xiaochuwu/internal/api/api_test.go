package api

import (
	"bytes"
	"encoding/json"
	"io"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"xiaochuwu/leaderboard/internal/config"
	"xiaochuwu/leaderboard/internal/leaderboard"
	"xiaochuwu/leaderboard/internal/store"
)

func newTestServer(t *testing.T, cfg config.Config) (*httptest.Server, *leaderboard.Service) {
	t.Helper()
	st, err := store.NewFileStore(t.TempDir())
	if err != nil {
		t.Fatalf("store: %v", err)
	}
	svc := leaderboard.New(st, leaderboard.Options{
		Logger: slog.New(slog.NewTextHandler(io.Discard, &slog.HandlerOptions{Level: slog.LevelError})),
	})
	apiSrv := New(svc, cfg, slog.New(slog.NewTextHandler(io.Discard, nil)))
	ts := httptest.NewServer(apiSrv.Handler())
	t.Cleanup(ts.Close)
	return ts, svc
}

func testConfig() config.Config {
	cfg := config.Default()
	cfg.RateLimit = 0 // 默认测试不限流
	cfg.MaxBodyBytes = 64 << 10
	cfg.TokenSecret = "test-token-secret"
	cfg.WxSecret = "test-token-secret"
	return cfg
}

func bearer(t *testing.T, openID string) map[string]string {
	t.Helper()
	raw, err := NewTokenSigner(testConfig().TokenSecret).Sign(openID, openID, "")
	if err != nil {
		t.Fatal(err)
	}
	return map[string]string{"Authorization": "Bearer " + raw}
}

type apiResp struct {
	Code    int             `json:"code"`
	Message string          `json:"message"`
	Data    json.RawMessage `json:"data"`
}

func call(t *testing.T, ts *httptest.Server, method, path, body string, headers map[string]string) (int, apiResp) {
	t.Helper()
	var rdr io.Reader
	if body != "" {
		rdr = strings.NewReader(body)
	}
	req, err := http.NewRequest(method, ts.URL+path, rdr)
	if err != nil {
		t.Fatalf("构造请求: %v", err)
	}
	if body != "" {
		req.Header.Set("Content-Type", "application/json")
	}
	for k, v := range headers {
		req.Header.Set(k, v)
	}
	resp, err := ts.Client().Do(req)
	if err != nil {
		t.Fatalf("请求失败: %v", err)
	}
	defer resp.Body.Close()

	var out apiResp
	_ = json.NewDecoder(resp.Body).Decode(&out)
	return resp.StatusCode, out
}

func TestSubmitAndQueryFlow(t *testing.T) {
	ts, _ := newTestServer(t, testConfig())

	body := `{"gameId":"demo","playerId":"p1001","nickname":"剑客","score":8800,"board":"daily"}`
	status, resp := call(t, ts, http.MethodPost, "/api/v1/scores", body, bearer(t, "p1001"))
	if status != http.StatusOK || resp.Code != 0 {
		t.Fatalf("上报失败: %d %+v", status, resp)
	}

	// 再上报第二名
	body2 := `{"gameId":"demo","playerId":"p1002","nickname":"法师","score":9900,"board":"daily"}`
	if status, resp := call(t, ts, http.MethodPost, "/api/v1/scores", body2, bearer(t, "p1002")); status != http.StatusOK {
		t.Fatalf("第二次上报: %d %+v", status, resp)
	}

	status, resp = call(t, ts, http.MethodGet, "/api/v1/leaderboard?gameId=demo&board=daily&limit=10", "", bearer(t, "p1001"))
	if status != http.StatusOK || resp.Code != 0 {
		t.Fatalf("查询失败: %d %+v", status, resp)
	}
	var lb struct {
		Total int `json:"total"`
		Items []struct {
			Rank      int    `json:"rank"`
			PlayerID  string `json:"playerId"`
			Nickname  string `json:"nickname"`
			Score     int64  `json:"score"`
			UpdatedAt string `json:"updatedAt"`
		} `json:"items"`
		Period string `json:"period"`
	}
	if err := json.Unmarshal(resp.Data, &lb); err != nil {
		t.Fatalf("解析: %v", err)
	}
	if lb.Total != 2 || lb.Items[0].PlayerID != "p1002" || lb.Items[0].Rank != 1 {
		t.Fatalf("榜单结果错误: %+v", lb)
	}
	if lb.Period == "" {
		t.Fatalf("缺少周期信息")
	}

	// 我的排名
	status, resp = call(t, ts, http.MethodGet, "/api/v1/leaderboard/me?gameId=demo&playerId=p1001&radius=1", "", bearer(t, "p1001"))
	if status != http.StatusOK {
		t.Fatalf("我的排名: %d %+v", status, resp)
	}
	var my struct {
		Rank       int     `json:"rank"`
		Percentile float64 `json:"percentile"`
		Neighbors  []struct {
			PlayerID string `json:"playerId"`
		} `json:"neighbors"`
	}
	if err := json.Unmarshal(resp.Data, &my); err != nil {
		t.Fatalf("解析: %v", err)
	}
	if my.Rank != 2 || len(my.Neighbors) != 2 {
		t.Fatalf("我的排名错误: %+v", my)
	}
}

func TestSettleAndSnapshots(t *testing.T) {
	ts, _ := newTestServer(t, testConfig())
	body := `{"gameId":"demo","playerId":"p1","nickname":"甲","score":123}`
	auth := bearer(t, "p1")
	if status, _ := call(t, ts, http.MethodPost, "/api/v1/scores", body, auth); status != 200 {
		t.Fatalf("上报失败: %d", status)
	}

	status, resp := call(t, ts, http.MethodPost, "/api/v1/leaderboard/settle", `{"gameId":"demo","board":"daily","note":"e2e"}`, auth)
	if status != http.StatusOK || resp.Code != 0 {
		t.Fatalf("结算失败: %d %+v", status, resp)
	}
	var snap struct {
		ID       string `json:"id"`
		Total    int    `json:"total"`
		Checksum string `json:"checksum"`
		Top      []struct {
			PlayerID string `json:"playerId"`
		} `json:"top"`
	}
	if err := json.Unmarshal(resp.Data, &snap); err != nil {
		t.Fatalf("解析: %v", err)
	}
	if snap.ID == "" || snap.Total != 1 || len(snap.Top) != 1 {
		t.Fatalf("快照内容错误: %+v", snap)
	}

	// 列表
	status, resp = call(t, ts, http.MethodGet, "/api/v1/snapshots?gameId=demo", "", auth)
	if status != 200 {
		t.Fatalf("快照列表: %d %+v", status, resp)
	}
	var list struct {
		Total int `json:"total"`
	}
	_ = json.Unmarshal(resp.Data, &list)
	if list.Total != 1 {
		t.Fatalf("快照列表数量 %d", list.Total)
	}

	// 单个快照
	status, resp = call(t, ts, http.MethodGet, "/api/v1/snapshots/"+snap.ID, "", auth)
	if status != 200 {
		t.Fatalf("读取快照: %d %+v", status, resp)
	}

	// 不存在的快照
	status, _ = call(t, ts, http.MethodGet, "/api/v1/snapshots/not-exist", "", auth)
	if status != http.StatusNotFound {
		t.Fatalf("不存在快照应返回 404, got %d", status)
	}
}

func TestBadRequests(t *testing.T) {
	ts, _ := newTestServer(t, testConfig())

	auth := bearer(t, "p")
	if status, _ := call(t, ts, http.MethodPost, "/api/v1/scores", `{"gameId":`, nil); status != http.StatusUnauthorized {
		t.Fatalf("未带令牌应 401, got %d", status)
	}
	cases := []struct {
		name, body string
		wantStatus int
	}{
		{"坏 JSON", `{"gameId":`, http.StatusBadRequest},
		{"非法榜单", `{"playerId":"p","score":10,"board":"monthly"}`, http.StatusBadRequest},
		{"负数分数越界", `{"playerId":"p","score":-9007199254740993}`, http.StatusBadRequest},
	}
	for _, c := range cases {
		status, resp := call(t, ts, http.MethodPost, "/api/v1/scores", c.body, auth)
		if status != c.wantStatus {
			t.Fatalf("%s: status=%d(%s), want %d", c.name, status, resp.Message, c.wantStatus)
		}
	}

	if status, _ := call(t, ts, http.MethodGet, "/api/v1/notfound", "", nil); status != http.StatusUnauthorized {
		t.Fatalf("未授权的未知路径 status=%d", status)
	}
	if status, _ := call(t, ts, http.MethodGet, "/api/v1/notfound", "", auth); status != http.StatusNotFound {
		t.Fatalf("未知路径 status=%d", status)
	}
	if status, _ := call(t, ts, http.MethodDelete, "/api/v1/scores", "", auth); status != http.StatusMethodNotAllowed {
		t.Fatalf("错误方法 status=%d", status)
	}
}

func TestAuthAndLimit(t *testing.T) {
	ts, _ := newTestServer(t, testConfig())

	body := `{"gameId":"g","playerId":"p1","score":10}`
	if status, _ := call(t, ts, http.MethodPost, "/api/v1/scores", body, nil); status != http.StatusUnauthorized {
		t.Fatalf("缺令牌应 401, got %d", status)
	}
	if status, _ := call(t, ts, http.MethodPost, "/api/v1/scores", body,
		map[string]string{"Authorization": "Bearer not-a-token", "X-Api-Key": "secret"}); status != http.StatusUnauthorized {
		t.Fatalf("无效令牌应 401, got %d", status)
	}
	if status, _ := call(t, ts, http.MethodGet, "/api/v1/leaderboard?gameId=g", "", nil); status != http.StatusUnauthorized {
		t.Fatalf("读接口未带令牌应 401, got %d", status)
	}
	auth := bearer(t, "p1")
	status, resp := call(t, ts, http.MethodPost, "/api/v1/scores", body, auth)
	if status != http.StatusOK {
		t.Fatalf("合法令牌应放行: %d %+v", status, resp)
	}
	if status, _ := call(t, ts, http.MethodGet, "/api/v1/leaderboard?gameId=g", "", auth); status != http.StatusOK {
		t.Fatalf("带令牌的读接口应放行: %d", status)
	}

	cfg2 := testConfig()
	cfg2.RateLimit = 1
	cfg2.RateBurst = 1
	ts2, _ := newTestServer(t, cfg2)
	body2 := `{"gameId":"g","playerId":"p1","score":10}`
	limited := bearer(t, "p1")
	if status, _ := call(t, ts2, http.MethodPost, "/api/v1/scores", body2, limited); status != http.StatusOK {
		t.Fatalf("首次上报: %d", status)
	}
	if status, resp := call(t, ts2, http.MethodPost, "/api/v1/scores", body2, limited); status != http.StatusTooManyRequests {
		t.Fatalf("超频应 429, got %d %+v", status, resp)
	}
	time.Sleep(1100 * time.Millisecond)
	if status, _ := call(t, ts2, http.MethodPost, "/api/v1/scores", body2, limited); status != http.StatusOK {
		t.Fatalf("令牌补充后应放行: %d", status)
	}
}

func TestIndexPageAndHealth(t *testing.T) {
	ts, _ := newTestServer(t, testConfig())

	resp, err := ts.Client().Get(ts.URL + "/")
	if err != nil {
		t.Fatalf("首页: %v", err)
	}
	defer resp.Body.Close()
	if resp.StatusCode != 200 {
		t.Fatalf("首页 status=%d", resp.StatusCode)
	}
	raw, _ := io.ReadAll(resp.Body)
	if !bytes.Contains(raw, []byte("排行榜")) || bytes.Contains(raw, []byte("调试：上报一条成绩")) {
		t.Fatalf("首页内容异常")
	}

	status, out := call(t, ts, http.MethodGet, "/healthz", "", nil)
	if status != 200 || out.Code != 0 {
		t.Fatalf("健康检查: %d %+v", status, out)
	}
	if status, _ := call(t, ts, http.MethodGet, "/nothing", "", nil); status != http.StatusUnauthorized {
		t.Fatalf("未知路径未带令牌应 401, got %d", status)
	}
}

func TestCORSPreflight(t *testing.T) {
	ts, _ := newTestServer(t, testConfig())
	req, _ := http.NewRequest(http.MethodOptions, ts.URL+"/api/v1/scores", nil)
	req.Header.Set("Origin", "https://game.example.com")
	resp, err := ts.Client().Do(req)
	if err != nil {
		t.Fatalf("预检: %v", err)
	}
	defer resp.Body.Close()
	if resp.StatusCode != http.StatusNoContent {
		t.Fatalf("预检 status=%d", resp.StatusCode)
	}
	if got := resp.Header.Get("Access-Control-Allow-Origin"); got != "https://game.example.com" {
		t.Fatalf("Allow-Origin=%q", got)
	}
}
