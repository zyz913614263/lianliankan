package api

import (
	"context"
	"encoding/json"
	"io"
	"log/slog"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"

	"xiaochuwu/leaderboard/internal/leaderboard"
	"xiaochuwu/leaderboard/internal/store"
)

type stubSession struct {
	openID string
	err    error
}

func (s stubSession) Code2Session(context.Context, string) (string, error) {
	return s.openID, s.err
}

func TestTokenRoundTrip(t *testing.T) {
	signer := NewTokenSigner("token-secret")
	raw, err := signer.Sign("openid_1", "阿青", "https://cdn.example/a.png")
	if err != nil {
		t.Fatal(err)
	}
	claims, err := signer.Verify(raw)
	if err != nil {
		t.Fatal(err)
	}
	if claims.OpenID != "openid_1" || claims.Nickname != "阿青" {
		t.Fatalf("claims = %+v", claims)
	}
	if _, err := signer.Verify(raw + "x"); err == nil {
		t.Fatal("篡改后的令牌应拒绝")
	}
	signer.now = func() time.Time { return time.Now().Add(8 * 24 * time.Hour) }
	if _, err := signer.Verify(raw); err == nil {
		t.Fatal("过期令牌应拒绝")
	}
}

func TestSessionBindsScoreToOpenID(t *testing.T) {
	cfg := testConfig()
	cfg.WxAppID = "wxd41abc57ea7b8d68"
	cfg.WxSecret = "wx-secret"
	cfg.TokenSecret = "token-secret"
	st, err := store.NewFileStore(t.TempDir())
	if err != nil {
		t.Fatal(err)
	}
	svc := leaderboard.New(st, leaderboard.Options{
		Logger: slog.New(slog.NewTextHandler(io.Discard, &slog.HandlerOptions{Level: slog.LevelError})),
	})
	apiSrv := New(svc, cfg, slog.New(slog.NewTextHandler(io.Discard, nil)))
	apiSrv.sessions = stubSession{openID: "openid_real"}
	ts := httptest.NewServer(apiSrv.Handler())
	t.Cleanup(ts.Close)

	status, resp := call(t, ts, http.MethodPost, "/api/v1/session",
		`{"code":"login-code","nickname":"阿青","avatarUrl":"https://cdn.example/a.png"}`, nil)
	if status != http.StatusOK || resp.Code != 0 {
		t.Fatalf("登录失败: %d %+v", status, resp)
	}
	var session struct {
		Token    string `json:"token"`
		PlayerID string `json:"playerId"`
	}
	if err := json.Unmarshal(resp.Data, &session); err != nil {
		t.Fatal(err)
	}
	if session.PlayerID != "openid_real" || session.Token == "" {
		t.Fatalf("session = %+v", session)
	}

	if status, resp := call(t, ts, http.MethodPost, "/api/v1/scores",
		`{"gameId":"xiaochuwu","playerId":"forged","nickname":"冒充","score":10,"board":"all"}`, nil); status != http.StatusUnauthorized {
		t.Fatalf("未带令牌应拒绝: %d %+v", status, resp)
	}

	status, resp = call(t, ts, http.MethodPost, "/api/v1/scores",
		`{"gameId":"xiaochuwu","playerId":"forged","nickname":"阿青","score":50,"board":"all","extras":{"round":"3","points":"50"}}`,
		map[string]string{"Authorization": "Bearer " + session.Token})
	if status != http.StatusOK {
		t.Fatalf("上报失败: %d %+v", status, resp)
	}

	status, resp = call(t, ts, http.MethodGet, "/api/v1/leaderboard?gameId=xiaochuwu&board=all&limit=10", "",
		map[string]string{"Authorization": "Bearer " + session.Token})
	if status != http.StatusOK {
		t.Fatalf("查询失败: %d %+v", status, resp)
	}
	var lb struct {
		Items []struct {
			PlayerID string            `json:"playerId"`
			Nickname string            `json:"nickname"`
			Extras   map[string]string `json:"extras"`
		} `json:"items"`
	}
	if err := json.Unmarshal(resp.Data, &lb); err != nil {
		t.Fatal(err)
	}
	if len(lb.Items) != 1 || lb.Items[0].PlayerID != "openid_real" || lb.Items[0].Nickname != "阿青" {
		t.Fatalf("榜单身份错误: %+v", lb.Items)
	}
	if lb.Items[0].Extras["avatar"] != "https://cdn.example/a.png" {
		t.Fatalf("头像未写入: %+v", lb.Items[0].Extras)
	}
}

func TestCode2Session(t *testing.T) {
	wx := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		if r.URL.Query().Get("js_code") != "good" {
			_ = json.NewEncoder(w).Encode(map[string]any{"errcode": 40029, "errmsg": "invalid code"})
			return
		}
		_ = json.NewEncoder(w).Encode(map[string]string{"openid": "oid", "session_key": "hidden"})
	}))
	t.Cleanup(wx.Close)
	client := newWechatClient("app", "secret")
	client.endpoint = wx.URL
	client.http = wx.Client()

	openID, err := client.Code2Session(context.Background(), "good")
	if err != nil || openID != "oid" {
		t.Fatalf("openid=%q err=%v", openID, err)
	}
	if _, err := client.Code2Session(context.Background(), "bad"); err == nil {
		t.Fatal("无效 code 应失败")
	}
}
