# 构建阶段
FROM golang:1.24-alpine AS builder

WORKDIR /src
COPY go.mod ./
COPY . .
RUN CGO_ENABLED=0 go build -trimpath -ldflags "-s -w" -o /out/leaderboard .

# 运行阶段
FROM alpine:3.20

RUN adduser -D -u 10001 app && mkdir -p /app/data && chown -R app /app
WORKDIR /app
COPY --from=builder /out/leaderboard /app/leaderboard

USER app
EXPOSE 8080
ENV LB_DATA_DIR=/app/data

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget -qO- http://127.0.0.1:8080/healthz >/dev/null || exit 1

ENTRYPOINT ["/app/leaderboard"]
