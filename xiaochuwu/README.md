# 小游戏排行榜服务（leaderboard）

一个可直接部署的小游戏排行榜后端：玩家上报成绩、实时查询名次、按日/周/赛季生成榜单，并在周期结束时结算快照。纯 Go 标准库实现，零第三方依赖，编译后是单个二进制（前端页面已内嵌）。

```
┌────────────┐   POST /api/v1/scores    ┌────────────────────────────────────┐
│  小游戏客户端 │ ───────────────────────▶ │  API 层（net/http）                 │
│  Laya/Egret │   GET  /api/v1/leaderboard│  鉴权 · 限流 · 统一响应 · CORS        │
└────────────┘                           └──────────────┬─────────────────────┘
                                                        ▼
                                          ┌────────────────────────────────┐
                                          │  Service（多游戏 / 日榜 / 周榜 / 总榜） │
                                          │  懒加载 · 自动结算 · 内存淘汰         │
                                          └──────────────┬─────────────────┘
                                                         ▼
                              ┌──────────────────────────────────────────┐
                              │  Board（并发安全）                          │
                              │  ├── SkipList（O(log n) 插入 / 查排名）       │
                              │  └── map[playerId]Entry（玩家当前成绩）      │
                              └──────────────┬───────────────────────────┘
                                             ▼
                              ┌──────────────────────────────────────────┐
                              │  Store（接口化：FileStore 默认实现）        │
                              │  data/boards/*.json  data/snapshots/*.json │
                              └──────────────────────────────────────────┘
```

## 特性

- **O(log n) 排名**：自研跳表（带 span 跨度计数），插入、更新、删除、查第 k 名、按名次区间读取都不需要全量排序；万人榜和百万人榜查询延迟一致。
- **同分规则确定**：分数降序 → 提交时间早者优先（先到先得）→ playerId 字典序，保证任何时刻排名稳定可复现。
- **多游戏 / 多周期**：`gameId` 维度隔离；`daily`（自然日）、`week`（ISO 周）、`all`（总榜）三类榜单，按配置时区切分（默认北京时间）。
- **两种计分策略**：`best`（只留历史最高分，默认）与 `latest`（以最后一次上报为准）。
- **自动结算**：后台循环在跨日后自动结算上一日榜、跨周后结算上一周榜，幂等；同时支持手动结算接口，产出带 checksum 的快照，便于发放奖励和对账。
- **持久化 + 重启恢复**：脏榜定时落盘（原子 rename），启动时按需懒加载；过期榜单只从内存淘汰，磁盘数据保留。
- **工程化细节**：写接口 `X-Api-Key` 鉴权、按玩家令牌桶限流、请求体大小限制、请求 ID 贯穿日志、panic 恢复、CORS、优雅关闭。
- **自带可视化页面**：`/` 打开即用，日/周/总榜切换、领奖台、我的排名、调试上报面板。

## 快速开始

要求 Go ≥ 1.24（使用 `net/http` 的方法路由与路径参数）。

```bash
# 直接运行（监听 :8080，数据写入 ./data）
go run . -addr :8080 -data ./data

# 或者编译单文件
make build          # 产物 bin/leaderboard
./bin/leaderboard -addr :8080 -data ./data
```

打开 <http://localhost:8080/> 即可看到榜单页面；点开页面底部「调试：上报一条成绩」可以直接造数据。

一键验证全链路（编译 + 启动 + 上报 + 查询 + 结算 + 断言）：

```bash
make smoke
```

## 配置

命令行参数优先，其次环境变量，最后默认值。

| 参数 | 环境变量 | 默认值 | 说明 |
|---|---|---|---|
| `-addr` | `LB_ADDR` | `:8080` | 监听地址 |
| `-data` | `LB_DATA_DIR` | `./data` | 数据目录（榜单与快照） |
| `-write-key` | `LB_WRITE_KEY` | 空 | 写接口 API Key，空表示不校验 |
| `-read-key` | `LB_READ_KEY` | 空 | 读接口 API Key，空表示公开 |
| `-cors` | `LB_CORS` | `*` | 允许的跨域来源，逗号分隔 |
| `-rate` | `LB_RATE` | `5` | 单玩家每秒上报次数上限，`0` 关闭限流 |
| `-burst` | `LB_BURST` | `10` | 允许的突发次数 |
| `-mode` | `LB_SCORE_MODE` | `best` | 默认计分策略：`best` / `latest` |
| `-tz` | `LB_TIMEZONE` | `Asia/Shanghai` | 日榜/周榜切分时区（二进制内置 tzdata） |
| `-log` | `LB_LOG_LEVEL` | `info` | `debug` / `info` / `warn` / `error` |

## API

所有响应统一为：

```json
{ "code": 0, "message": "ok", "data": { ... }, "requestId": "8aa7d47d691e" }
```

`code=0` 成功；非 0 时 `message` 为可展示的错误原因，HTTP 状态码同步返回（400 / 401 / 404 / 429 / 500）。写接口（上报、结算）在配置了 `LB_WRITE_KEY` 时需携带 `X-Api-Key` 请求头。

### 1. 上报成绩

`POST /api/v1/scores`

```bash
curl -X POST http://localhost:8080/api/v1/scores \
  -H 'Content-Type: application/json' \
  -d '{
        "gameId": "demo",
        "playerId": "p1001",
        "nickname": "无名剑客",
        "score": 8800,
        "board": "daily",
        "extras": { "level": "12", "avatar": "https://cdn/avatar/1.png" }
      }'
```

| 字段 | 必填 | 说明 |
|---|---|---|
| `gameId` | 否 | 游戏标识，缺省 `default`；`[A-Za-z0-9_-]{1,32}` |
| `playerId` | 是 | 玩家唯一 ID（如微信 openid），`[A-Za-z0-9_.@:-]{1,64}` |
| `nickname` | 否 | 昵称，为空时自动生成「玩家+ID 后 6 位」，最长 32 字符 |
| `score` | 是 | 成绩，限制在 ±2^53 内（避免前端 JS 精度丢失） |
| `board` | 否 | `daily`（默认）/ `week` / `all` |
| `period` | 否 | 指定周期，缺省为当前周期（如 `20261203`、`2026W49`） |
| `extras` | 否 | 最多 8 个业务扩展字段，如关卡、头像、区服 |

响应：

```json
{
  "code": 0,
  "data": {
    "result": { "accepted": true, "best": 8800, "prevBest": 0, "rank": 1, "prevRank": 0, "total": 1 },
    "board": "daily",
    "period": "20261203"
  }
}
```

`best` 模式下低于历史最高分的上报返回 `accepted: false`，不会覆盖榜上成绩（客户端可据此提示「未刷新纪录」）。

### 2. 查询榜单

`GET /api/v1/leaderboard`

| 参数 | 默认 | 说明 |
|---|---|---|
| `gameId` | `default` | 游戏标识 |
| `board` | `daily` | 榜单类型 |
| `period` | 当前周期 | 指定历史周期，如 `20261202` |
| `limit` | 100 | 条数，上限 500 |
| `offset` | 0 | 偏移，支持翻页 |

```bash
curl 'http://localhost:8080/api/v1/leaderboard?gameId=demo&board=daily&limit=3'
```

```json
{
  "code": 0,
  "data": {
    "gameId": "demo", "board": "daily", "period": "20261203",
    "total": 6, "offset": 0, "limit": 3,
    "updatedAt": "2026-12-03T05:11:07Z",
    "items": [
      { "rank": 1, "playerId": "p1002", "nickname": "青衫客", "score": 9900, "updatedAt": "..." }
    ]
  }
}
```

### 3. 查询我的排名

`GET /api/v1/leaderboard/me?playerId=p1003&gameId=demo&board=daily&radius=2`

```json
{
  "code": 0,
  "data": {
    "board": "daily", "period": "20261203",
    "rank": 4, "total": 6, "percentile": 33.33, "score": 7600,
    "self": { "rank": 4, "playerId": "p1003", "nickname": "南山", "score": 7600 },
    "neighbors": [ ...前后各 radius 名，含自己... ]
  }
}
```

未上榜返回 `rank: 0` 和空 `neighbors`。

### 4. 结算榜单（生成快照）

`POST /api/v1/leaderboard/settle`（写接口，需鉴权）

```bash
curl -X POST http://localhost:8080/api/v1/leaderboard/settle \
  -H 'Content-Type: application/json' \
  -d '{"gameId":"demo","board":"daily","period":"20261203","topN":100,"note":"每日奖励"}'
```

返回快照：`id`、`total`、`checksum`（全量数据 SHA-256 前 16 位）、`top`（前 topN 名）、`calculator`（结算策略）。可用于发奖与对账。

> 服务每天会**自动**结算上一日榜与上一周榜，幂等，无需人工触发；手动接口用于补结算或指定周期。

### 5. 快照列表与详情

```bash
curl 'http://localhost:8080/api/v1/snapshots?gameId=demo&board=daily&limit=20'
curl 'http://localhost:8080/api/v1/snapshots/demo-daily-20261203-051107'
```

### 6. 其他

| 接口 | 说明 |
|---|---|
| `GET /api/v1/leaderboard/meta?gameId=demo` | 内存中各榜单的人数、更新时间，供前端生成切换项 |
| `GET /healthz` | 健康检查：运行时长、榜单数、记录数、快照数 |

## 目录结构

```
.
├── main.go                       # 启动、配置装配、优雅关闭
├── internal/
│   ├── config/                   # 命令行 + 环境变量配置
│   ├── model/                    # 领域模型（Entry/Item/Snapshot/...）
│   ├── rank/skiplist.go          # 跳表：排序、按名次区间读取、span 维护
│   ├── leaderboard/
│   │   ├── board.go              # 单榜单：提交策略、TopN、我的排名、快照
│   │   └── service.go            # 多榜单调度、懒加载、定时结算、淘汰
│   ├── store/                    # Store 接口 + FileStore（原子写）
│   └── api/                      # 路由、handler、鉴权、限流、CORS、内嵌页面
├── scripts/smoke.sh              # 端到端冒烟脚本
├── Makefile
└── data/                         # 运行时生成
```

## 数据与容量

- 内存占用约为 `玩家数 × (Entry + 跳表节点)`，单条约 200B 量级；100 万玩家约 200MB。
- 榜单按需懒加载，过期日榜（默认保留 2 天）、周榜（26 周）自动从内存剔除，磁盘仍可查询。
- 跳表随机层数上限 32，`p=0.25`，可支撑 4^32 量级节点。

跑基准：

```bash
make bench
# BenchmarkInsert-8   ~ 200ns/op 量级（视机器而定）
```

## 换成 Redis / MySQL

`internal/store.Store` 是唯一持久化抽象，实现 6 个方法即可替换（`SaveBoard / LoadBoard / ListBoardKeys / SaveSnapshot / GetSnapshot / ListSnapshots`）。若要做多实例共享，更推荐直接用 Redis ZSET 替换 `rank.SkipList` 这一层：`Board` 只依赖「插入、删除、查排名、按名次区间读取」四个能力，接口边界清晰。

## 部署

```bash
docker build -t leaderboard:latest .
docker run -p 8080:8080 -v $(pwd)/data:/app/data leaderboard:latest
```

生产建议：`-write-key` 必配（防止刷分），前置 Nginx/负载均衡透传 `X-Forwarded-For`，数据目录挂载到持久卷。
