BIN := bin/leaderboard
GO ?= go
PKG := ./...

.PHONY: all build run test race bench vet fmt smoke tidy clean

all: test build

## build: 编译为单文件可执行程序（前后端页面已内嵌）
build:
	$(GO) build -trimpath -ldflags "-s -w" -o $(BIN) .

## run: 本地启动，监听 :8080，数据写入 ./data
run:
	$(GO) run . -addr :8080 -data ./data

## test: 单元测试
test:
	$(GO) test $(PKG) -count=1

## race: 数据竞争检测
race:
	$(GO) test -race $(PKG) -count=1

## bench: 跳表写入/读取基准
bench:
	$(GO) test ./internal/rank -run=^$$ -bench=. -benchmem

## vet: 静态检查
vet:
	$(GO) vet $(PKG)

## fmt: 格式化
fmt:
	$(GO) fmt $(PKG)

## smoke: 启动服务跑端到端冒烟
smoke: build
	./scripts/smoke.sh

## tidy: 整理依赖（本项目仅用标准库，通常无需执行）
tidy:
	$(GO) mod tidy

clean:
	rm -rf bin data
