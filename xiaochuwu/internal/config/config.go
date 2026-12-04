// Package config 读取服务配置。优先命令行参数，其次环境变量，最后默认值。
package config

import (
	"flag"
	"fmt"
	"os"
	"strconv"
	"strings"
	"time"
)

// Config 服务运行配置。
type Config struct {
	Addr          string
	DataDir       string
	WriteKey      string   // 上报/结算接口鉴权，为空表示不校验
	ReadKey       string   // 查询接口鉴权，为空表示公开
	CORSOrigins   []string // 允许的跨域来源，"*" 表示全部
	RateLimit     float64  // 每个玩家每秒允许的上报次数
	RateBurst     int      // 允许的瞬时突发次数
	FlushInterval time.Duration
	RetainDaily   int
	RetainWeek    int
	ScoreMode     string
	Timezone      string
	LogLevel      string
	MaxBodyBytes  int64
	WxAppID       string // 微信小游戏 AppID，用于 code 换 openid
	WxSecret      string // 微信小游戏 AppSecret，只放在服务端
	TokenSecret   string // 签发玩家令牌的密钥；为空时回退到 WxSecret
}

// Default 返回默认配置。
func Default() Config {
	return Config{
		Addr:          ":8888",
		DataDir:       "./data",
		CORSOrigins:   []string{"*"},
		RateLimit:     5,
		RateBurst:     10,
		FlushInterval: 10 * time.Second,
		RetainDaily:   2,
		RetainWeek:    26,
		ScoreMode:     "best",
		Timezone:      "Asia/Shanghai",
		LogLevel:      "info",
		MaxBodyBytes:  64 << 10,
	}
}

// Load 解析命令行参数与环境变量。
func Load() (Config, error) {
	cfg := Default()

	addr := flag.String("addr", env("LB_ADDR", cfg.Addr), "监听地址，如 :8888")
	dir := flag.String("data", env("LB_DATA_DIR", cfg.DataDir), "数据目录")
	writeKey := flag.String("write-key", env("LB_WRITE_KEY", ""), "写入接口 API Key（留空不校验）")
	readKey := flag.String("read-key", env("LB_READ_KEY", ""), "读取接口 API Key（留空公开）")
	cors := flag.String("cors", env("LB_CORS", "*"), "允许跨域来源，逗号分隔")
	rate := flag.Float64("rate", envFloat("LB_RATE", cfg.RateLimit), "每玩家每秒上报次数上限")
	burst := flag.Int("burst", envInt("LB_BURST", cfg.RateBurst), "上报突发额度")
	mode := flag.String("mode", env("LB_SCORE_MODE", cfg.ScoreMode), "默认计分策略 best|latest")
	tz := flag.String("tz", env("LB_TIMEZONE", cfg.Timezone), "榜单切分时区")
	logLevel := flag.String("log", env("LB_LOG_LEVEL", cfg.LogLevel), "日志级别 debug|info|warn|error")
	wxAppID := flag.String("wx-appid", env("LB_WX_APPID", "wxd41abc57ea7b8d68"), "微信小游戏 AppID")
	wxSecret := flag.String("wx-secret", env("LB_WX_SECRET", ""), "微信小游戏 AppSecret")
	tokenSecret := flag.String("token-secret", env("LB_TOKEN_SECRET", ""), "玩家令牌签名密钥，为空时使用 AppSecret")
	flag.Parse()

	cfg.Addr = *addr
	cfg.DataDir = *dir
	cfg.WriteKey = *writeKey
	cfg.ReadKey = *readKey
	cfg.ScoreMode = *mode
	cfg.Timezone = *tz
	cfg.LogLevel = *logLevel
	cfg.WxAppID = strings.TrimSpace(*wxAppID)
	cfg.WxSecret = strings.TrimSpace(*wxSecret)
	if cfg.WxSecret == "" {
		if raw, err := os.ReadFile("wx.secret"); err == nil {
			cfg.WxSecret = strings.TrimSpace(string(raw))
		}
	}
	cfg.TokenSecret = strings.TrimSpace(*tokenSecret)
	if cfg.TokenSecret == "" {
		cfg.TokenSecret = cfg.WxSecret
	}
	cfg.RateLimit = *rate
	cfg.RateBurst = *burst
	cfg.CORSOrigins = splitList(*cors)

	if cfg.ScoreMode != "best" && cfg.ScoreMode != "latest" {
		return cfg, fmt.Errorf("mode 只支持 best 或 latest，当前 %q", cfg.ScoreMode)
	}
	if cfg.RateBurst <= 0 {
		cfg.RateBurst = int(cfg.RateLimit) * 2
	}
	return cfg, nil
}

func env(key, fallback string) string {
	if v, ok := os.LookupEnv(key); ok {
		return v
	}
	return fallback
}

func envInt(key string, fallback int) int {
	if v, ok := os.LookupEnv(key); ok {
		if n, err := strconv.Atoi(strings.TrimSpace(v)); err == nil {
			return n
		}
	}
	return fallback
}

func envFloat(key string, fallback float64) float64 {
	if v, ok := os.LookupEnv(key); ok {
		if n, err := strconv.ParseFloat(strings.TrimSpace(v), 64); err == nil {
			return n
		}
	}
	return fallback
}

func splitList(s string) []string {
	parts := strings.Split(s, ",")
	out := make([]string, 0, len(parts))
	for _, p := range parts {
		if p = strings.TrimSpace(p); p != "" {
			out = append(out, p)
		}
	}
	if len(out) == 0 {
		out = []string{"*"}
	}
	return out
}
