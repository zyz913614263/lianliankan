#!/usr/bin/env bash
# 排行榜服务冒烟测试：启动二进制 → 上报 → 查询 → 结算 → 校验。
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
"$BIN" -addr ":${PORT}" -data "$TMP_DATA" -log error &
PID=$!

for _ in $(seq 1 60); do
  if curl -fsS "$BASE/healthz" >/dev/null 2>&1; then break; fi
  sleep 0.1
done

expect() { # expect <python 表达式>，从 stdin 读 JSON
  local body
  body=$(cat)
  python3 -c '
import json, sys
expr = sys.argv[1]
payload = json.load(sys.stdin)
data = payload["data"]
assert eval(expr), data
' "$1" <<<"$body" || {
    echo "✗ 断言失败: $1" >&2
    echo "  响应: $body" >&2
    return 1
  }
}

post_score() {
  curl -fsS -X POST "$BASE/api/v1/scores" -H 'Content-Type: application/json' -d "$1"
}

echo "▶ 1/6 健康检查"
curl -fsS "$BASE/healthz" | expect 'data["status"] == "ok"'
echo "   ok"

echo "▶ 2/6 上报 6 名玩家成绩"
post_score '{"gameId":"demo","playerId":"p1001","nickname":"无名剑客","score":8800,"extras":{"level":"12"}}' >/dev/null
post_score '{"gameId":"demo","playerId":"p1002","nickname":"青衫客","score":9900}' >/dev/null
post_score '{"gameId":"demo","playerId":"p1003","nickname":"南山","score":7600}' >/dev/null
post_score '{"gameId":"demo","playerId":"p1004","nickname":"月半月","score":9900}' >/dev/null
post_score '{"gameId":"demo","playerId":"p1005","nickname":"小满","score":1200}' >/dev/null
post_score '{"gameId":"demo","playerId":"p1006","nickname":"风起","score":5400}' >/dev/null
echo "   ok"

echo "▶ 3/6 查询日榜前 10"
curl -fsS "$BASE/api/v1/leaderboard?gameId=demo&board=daily&limit=10" |
  expect 'data["total"] == 6 and data["items"][0]["rank"] == 1 and data["items"][0]["score"] == 9900'
echo "   ok（第一梯队：$(curl -fsS "$BASE/api/v1/leaderboard?gameId=demo&limit=3" | python3 -c '
import json, sys
d = json.load(sys.stdin)["data"]
print(" / ".join("#%d %s %s" % (i["rank"], i["nickname"], i["score"]) for i in d["items"]))
')）"

echo "▶ 4/6 查询我的排名（p1003，附近 1 名）"
curl -fsS "$BASE/api/v1/leaderboard/me?gameId=demo&playerId=p1003&radius=1" |
  expect 'data["rank"] == 4 and data["total"] == 6 and len(data["neighbors"]) == 3'
echo "   ok"

echo "▶ 5/6 提交一手更低分（应被 best 策略拒绝）"
post_score '{"gameId":"demo","playerId":"p1002","nickname":"青衫客","score":100}' |
  expect 'data["result"]["accepted"] is False and data["result"]["best"] == 9900'
echo "   ok"

echo "▶ 6/6 结算快照 + 读取快照索引"
SNAP_ID=$(curl -fsS -X POST "$BASE/api/v1/leaderboard/settle" -H 'Content-Type: application/json' \
  -d '{"gameId":"demo","board":"daily","topN":5,"note":"smoke"}' |
  python3 -c 'import json,sys; d=json.load(sys.stdin)["data"]; assert d["total"] == 6 and len(d["top"]) == 5; print(d["id"])')
curl -fsS "$BASE/api/v1/snapshots?gameId=demo" | expect 'data["total"] >= 1'
curl -fsS "$BASE/api/v1/snapshots/$SNAP_ID" | expect 'data["id"] and data["top"][0]["rank"] == 1'
echo "   ok（快照 $SNAP_ID）"

echo
echo "✅ 冒烟测试全部通过"
