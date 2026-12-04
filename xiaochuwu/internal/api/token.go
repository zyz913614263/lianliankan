package api

import (
	"crypto/hmac"
	"crypto/sha256"
	"encoding/base64"
	"encoding/json"
	"errors"
	"strings"
	"time"
)

const tokenTTL = 7 * 24 * time.Hour

// TokenClaims 是玩家登录令牌里的身份。playerId 只来自这里，不接受客户端自报。
type TokenClaims struct {
	OpenID   string `json:"sub"`
	Nickname string `json:"name,omitempty"`
	Avatar   string `json:"avatar,omitempty"`
	Exp      int64  `json:"exp"`
}

// TokenSigner 用 HMAC 签发和校验玩家令牌。
type TokenSigner struct {
	secret []byte
	now    func() time.Time
}

func NewTokenSigner(secret string) *TokenSigner {
	return &TokenSigner{secret: []byte(secret), now: time.Now}
}

func (s *TokenSigner) Sign(openID, nickname, avatar string) (string, error) {
	if s == nil || len(s.secret) == 0 {
		return "", errors.New("未配置令牌密钥")
	}
	openID = strings.TrimSpace(openID)
	if openID == "" {
		return "", errors.New("缺少玩家身份")
	}
	payload, err := json.Marshal(TokenClaims{
		OpenID:   openID,
		Nickname: nickname,
		Avatar:   avatar,
		Exp:      s.now().Add(tokenTTL).Unix(),
	})
	if err != nil {
		return "", err
	}
	body := base64.RawURLEncoding.EncodeToString(payload)
	return body + "." + s.mac(body), nil
}

func (s *TokenSigner) Verify(raw string) (TokenClaims, error) {
	if s == nil || len(s.secret) == 0 {
		return TokenClaims{}, errors.New("未配置令牌密钥")
	}
	body, sig, ok := strings.Cut(strings.TrimSpace(raw), ".")
	if !ok || body == "" || sig == "" || !hmac.Equal([]byte(sig), []byte(s.mac(body))) {
		return TokenClaims{}, errors.New("登录令牌无效")
	}
	decoded, err := base64.RawURLEncoding.DecodeString(body)
	if err != nil {
		return TokenClaims{}, errors.New("登录令牌无效")
	}
	var claims TokenClaims
	if err := json.Unmarshal(decoded, &claims); err != nil || strings.TrimSpace(claims.OpenID) == "" {
		return TokenClaims{}, errors.New("登录令牌无效")
	}
	if claims.Exp <= s.now().Unix() {
		return TokenClaims{}, errors.New("登录令牌已过期")
	}
	return claims, nil
}

func (s *TokenSigner) mac(body string) string {
	h := hmac.New(sha256.New, s.secret)
	_, _ = h.Write([]byte(body))
	return base64.RawURLEncoding.EncodeToString(h.Sum(nil))
}

func bearerToken(rHeader string) string {
	const prefix = "Bearer "
	value := strings.TrimSpace(rHeader)
	if len(value) <= len(prefix) || !strings.EqualFold(value[:len(prefix)], prefix) {
		return ""
	}
	return strings.TrimSpace(value[len(prefix):])
}
