// Package model 定义排行榜领域内的核心数据结构。
package model

import (
	"time"
)

// BoardKind 排行榜类型。
type BoardKind string

const (
	KindDaily BoardKind = "daily" // 日榜，按自然日切分
	KindWeek  BoardKind = "week"  // 周榜，按 ISO 周切分
	KindAll   BoardKind = "all"   // 总榜，永久累计
)

// Period 一个排行榜的时间周期。
//   - daily: "20261203"
//   - week:  "2026W49"
//   - all:   "all-time"
type Period string

// Entry 一条玩家成绩记录。
type Entry struct {
	PlayerID  string            `json:"playerId"`
	Nickname  string            `json:"nickname"`
	Score     int64             `json:"score"`
	UpdatedAt time.Time         `json:"updatedAt"`
	Extras    map[string]string `json:"extras,omitempty"` // 关卡、头像、服务器等业务扩展字段
}

// Item 排行榜中的一行，用于接口输出。
type Item struct {
	Rank      int               `json:"rank"`
	PlayerID  string            `json:"playerId"`
	Nickname  string            `json:"nickname"`
	Score     int64             `json:"score"`
	UpdatedAt time.Time         `json:"updatedAt"`
	Extras    map[string]string `json:"extras,omitempty"`
}

// MyRank 查询"我的排名"时的结果。
type MyRank struct {
	Board      BoardKind `json:"board"`
	Period     Period    `json:"period"`
	Rank       int       `json:"rank"`       // 1 起始，0 表示未上榜
	Total      int       `json:"total"`      // 榜单总人数
	Percentile float64   `json:"percentile"` // 百分位，99.5 表示好于 99.5% 的玩家
	Score      int64     `json:"score"`
	Self       *Item     `json:"self,omitempty"`
	Neighbors  []Item    `json:"neighbors"` // 自己上下的邻居
}

// Snapshot 一次榜单结算的结果，落盘后可被后台系统消费。
type Snapshot struct {
	ID         string            `json:"id"`
	GameID     string            `json:"gameId"`
	Board      BoardKind         `json:"board"`
	Period     Period            `json:"period"`
	CreatedAt  time.Time         `json:"createdAt"`
	Total      int               `json:"total"`
	Checksum   string            `json:"checksum"` // 参与排名的数据指纹，便于对账
	Top        []Item            `json:"top"`
	Calculator string            `json:"calculator"` // 结算策略说明，如 "best-score"
	Extra      map[string]string `json:"extra,omitempty"`
}

// BoardMeta 榜单元信息，用于前端切换/展示。
type BoardMeta struct {
	GameID    string    `json:"gameId"`
	Board     BoardKind `json:"board"`
	Period    Period    `json:"period"`
	Total     int       `json:"total"`
	UpdatedAt time.Time `json:"updatedAt"`
}

// SubmitRequest 成绩上报请求。
type SubmitRequest struct {
	GameID   string            `json:"gameId"`
	PlayerID string            `json:"playerId"`
	Nickname string            `json:"nickname"`
	Score    int64             `json:"score"`
	Board    BoardKind         `json:"board"`  // 缺省 daily
	Period   Period            `json:"period"` // 缺省为当前周期
	Extras   map[string]string `json:"extras"` // 可选业务字段：关卡、头像、区服
}

// Leaderboard 榜单查询结果。
type Leaderboard struct {
	GameID    string    `json:"gameId"`
	Board     BoardKind `json:"board"`
	Period    Period    `json:"period"`
	Total     int       `json:"total"`
	Offset    int       `json:"offset"`
	Limit     int       `json:"limit"`
	UpdatedAt time.Time `json:"updatedAt"`
	Items     []Item    `json:"items"`
}
