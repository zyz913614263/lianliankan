#!/usr/bin/env bash
# 正式环境冒烟：服务必须拒绝没有登录令牌的请求。
# 用法： ./scripts/smoke.sh   或   make smoke
set -euo pipefail

cd "$(dirname "$0")/.."

BIN=${BIN:-./bin/leaderboard}
PORT=${PORT:-18888}
BASE="http://127.0.0.1:${PORT}"
TMP_DATA=$(mktemp -d)
PID=""

cleanup() {
  [[ -n "$PID" ]] && kill "$PID" 2>/dev/null || true
  rm -rf "$TMP_DATA"
}
trap cleanup EXIT

if [[ ! -x "$BIN" ]]; then
  echo "未找到可执行文件 $BIN，请先 make build" >&2
  exit 1
fi

echo "▶ 启动服务（数据目录 $TMP_DATA）"
"$BIN" -addr ":${PORT}" -data "$TMP_DATA" -wx-secret smoke-secret -log error &
PID=$!

for _ in $(seq 1 60); do
  if curl -fsS "$BASE/healthz" >/dev/null 2>&1; then break; fi
  sleep 0.1
done

echo "▶ 健康检查保持公开"
curl -fsS "$BASE/healthz" >/dev/null
echo "   ok"

expect_status() {
  local want="$1"
  shift
  local got
  got=$(curl -s -o /dev/null -w '%{http_code}' "$@")
  if [[ "$got" != "$want" ]]; then
    echo "✗ 期望 HTTP $want，实际 $got" >&2
    exit 1
  fi
}

echo "▶ 未带令牌的上报、查询、结算都必须拒绝"
expect_status 401 -X POST "$BASE/api/v1/scores" -H 'Content-Type: application/json' -d '{"gameId":"demo","playerId":"p1001","score":1}'
expect_status 401 "$BASE/api/v1/leaderboard?gameId=demo"
expect_status 401 -X POST "$BASE/api/v1/leaderboard/settle" -H 'Content-Type: application/json' -d '{"gameId":"demo","board":"daily"}'
expect_status 401 -H 'X-Api-Key: secret' "$BASE/api/v1/leaderboard?gameId=demo"
echo "   ok"

echo
echo "✅ 正式环境鉴权检查通过"
