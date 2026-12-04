package api

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
	"strings"
	"time"
)

// SessionExchanger 用微信登录 code 换 openid。
type SessionExchanger interface {
	Code2Session(ctx context.Context, code string) (string, error)
}

type wechatClient struct {
	appID    string
	secret   string
	endpoint string
	http     *http.Client
}

func newWechatClient(appID, secret string) *wechatClient {
	return &wechatClient{
		appID:    appID,
		secret:   secret,
		endpoint: "https://api.weixin.qq.com/sns/jscode2session",
		http:     &http.Client{Timeout: 5 * time.Second},
	}
}

func (c *wechatClient) Code2Session(ctx context.Context, code string) (string, error) {
	if c == nil || c.appID == "" || c.secret == "" {
		return "", fmt.Errorf("未配置微信登录")
	}
	code = strings.TrimSpace(code)
	if code == "" {
		return "", fmt.Errorf("缺少登录 code")
	}
	query := url.Values{}
	query.Set("appid", c.appID)
	query.Set("secret", c.secret)
	query.Set("js_code", code)
	query.Set("grant_type", "authorization_code")
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, c.endpoint+"?"+query.Encode(), nil)
	if err != nil {
		return "", err
	}
	resp, err := c.http.Do(req)
	if err != nil {
		return "", fmt.Errorf("微信登录失败")
	}
	defer resp.Body.Close()
	body, err := io.ReadAll(io.LimitReader(resp.Body, 1<<16))
	if err != nil {
		return "", fmt.Errorf("微信登录失败")
	}
	var parsed struct {
		OpenID  string `json:"openid"`
		ErrCode int    `json:"errcode"`
		ErrMsg  string `json:"errmsg"`
	}
	if err := json.Unmarshal(body, &parsed); err != nil {
		return "", fmt.Errorf("微信登录失败")
	}
	if parsed.ErrCode != 0 || parsed.OpenID == "" {
		if parsed.ErrMsg == "" {
			parsed.ErrMsg = "微信登录失败"
		}
		return "", fmt.Errorf("%s", parsed.ErrMsg)
	}
	return parsed.OpenID, nil
}
