// Package store 定义榜单持久化接口与本地文件实现。
package store

import (
	"errors"
	"io/fs"
	"time"

	"xiaochuwu/leaderboard/internal/model"
)

// ErrNotFound 目标不存在。
var ErrNotFound = errors.New("store: not found")

// BoardFile 一个榜单的内存快照，落盘后用于重启恢复。
type BoardFile struct {
	Version  int           `json:"version"`
	Key      string        `json:"key"`
	GameID   string        `json:"gameId"`
	Kind     string        `json:"kind"`
	Period   string        `json:"period"`
	Mode     string        `json:"mode"`
	SavedAt  time.Time     `json:"savedAt"`
	Entries  []model.Entry `json:"entries"`
	Checksum string        `json:"checksum"`
}

// Store 持久化抽象，可替换为 Redis / MySQL / OSS 实现。
type Store interface {
	SaveBoard(f *BoardFile) error
	LoadBoard(key string) (*BoardFile, error)
	ListBoardKeys() ([]string, error)
	SaveSnapshot(s *model.Snapshot) error
	GetSnapshot(id string) (*model.Snapshot, error)
	ListSnapshots() ([]model.Snapshot, error)
}

// IsNotExist 判断是否为文件不存在。
func IsNotExist(err error) bool {
	return errors.Is(err, fs.ErrNotExist) || errors.Is(err, ErrNotFound)
}
