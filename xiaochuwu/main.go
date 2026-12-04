// 小游戏排行榜服务入口。
//
// 用法：
//
//	go run . -addr :8888 -data ./data
//	go build -o bin/leaderboard .
package main

import (
	"context"
	"errors"
	"fmt"
	"log/slog"
	"net/http"
	"os"
	"os/signal"
	"strings"
	"syscall"
	"time"
	_ "time/tzdata" // 内置时区库，容器环境无需安装 tzdata

	"xiaochuwu/leaderboard/internal/api"
	"xiaochuwu/leaderboard/internal/config"
	"xiaochuwu/leaderboard/internal/leaderboard"
	"xiaochuwu/leaderboard/internal/store"
)

func main() {
	if err := run(); err != nil {
		slog.Error("服务退出", "err", err)
		os.Exit(1)
	}
}

func run() error {
	cfg, err := config.Load()
	if err != nil {
		return err
	}

	logger := slog.New(slog.NewTextHandler(os.Stdout, &slog.HandlerOptions{
		Level:     parseLevel(cfg.LogLevel),
		AddSource: false,
	}))
	slog.SetDefault(logger)

	loc, err := time.LoadLocation(cfg.Timezone)
	if err != nil {
		logger.Warn("时区加载失败，回退到 UTC+8", "tz", cfg.Timezone, "err", err)
		loc = time.FixedZone("CST", 8*3600)
	}

	st, err := store.NewFileStore(cfg.DataDir)
	if err != nil {
		return fmt.Errorf("初始化数据目录: %w", err)
	}

	svc := leaderboard.New(st, leaderboard.Options{
		Location:      loc,
		Mode:          leaderboard.ScoreMode(cfg.ScoreMode),
		FlushInterval: cfg.FlushInterval,
		RetainDaily:   cfg.RetainDaily,
		RetainWeek:    cfg.RetainWeek,
		Logger:        logger,
	})

	srv := api.New(svc, cfg, logger)
	httpServer := &http.Server{
		Addr:              cfg.Addr,
		Handler:           srv.Handler(),
		ReadHeaderTimeout: 5 * time.Second,
		ReadTimeout:       15 * time.Second,
		WriteTimeout:      30 * time.Second,
		IdleTimeout:       60 * time.Second,
		MaxHeaderBytes:    1 << 20,
		ErrorLog:          slog.NewLogLogger(logger.Handler(), slog.LevelError),
	}

	ctx, stop := signal.NotifyContext(context.Background(), syscall.SIGINT, syscall.SIGTERM)
	defer stop()

	go svc.Run(ctx)

	go func() {
		<-ctx.Done()
		logger.Info("收到退出信号，开始优雅关闭")
		shutdownCtx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
		defer cancel()
		if err := httpServer.Shutdown(shutdownCtx); err != nil {
			logger.Warn("HTTP 关闭超时", "err", err)
		}
	}()

	if cfg.WxSecret == "" || cfg.TokenSecret == "" {
		return fmt.Errorf("正式环境必须配置微信 AppSecret，所有接口都要校验登录令牌")
	}

	logger.Info("排行榜服务启动",
		"addr", cfg.Addr,
		"dataDir", cfg.DataDir,
		"timezone", loc.String(),
		"mode", cfg.ScoreMode,
		"tokenAuth", true,
	)

	if err := httpServer.ListenAndServe(); err != nil && !errors.Is(err, http.ErrServerClosed) {
		return err
	}
	logger.Info("排行榜服务已停止")
	return nil
}

func parseLevel(s string) slog.Level {
	switch strings.ToLower(strings.TrimSpace(s)) {
	case "debug":
		return slog.LevelDebug
	case "warn", "warning":
		return slog.LevelWarn
	case "error":
		return slog.LevelError
	default:
		return slog.LevelInfo
	}
}
