package store

import (
	"encoding/json"
	"fmt"
	"os"
	"path/filepath"
	"regexp"
	"sort"
	"strings"
	"sync"
	"time"

	"xiaochuwu/leaderboard/internal/model"
)

var safeName = regexp.MustCompile(`^[A-Za-z0-9_.\-]{1,140}$`)

// FileStore 基于本地目录的 JSON 持久化实现。
// 写入采用 "临时文件 + rename"，保证单个文件不会出现半截内容。
type FileStore struct {
	root string
	mu   sync.Mutex // 保护同目录下的并发写
}

// NewFileStore 创建目录并返回实现。
func NewFileStore(root string) (*FileStore, error) {
	for _, d := range []string{"boards", "snapshots"} {
		if err := os.MkdirAll(filepath.Join(root, d), 0o755); err != nil {
			return nil, fmt.Errorf("create dir %s: %w", d, err)
		}
	}
	return &FileStore{root: root}, nil
}

func (f *FileStore) boardPath(key string) (string, error) {
	if !safeName.MatchString(key) {
		return "", fmt.Errorf("invalid board key %q", key)
	}
	return filepath.Join(f.root, "boards", key+".json"), nil
}

func (f *FileStore) snapshotPath(id string) (string, error) {
	if !safeName.MatchString(id) {
		return "", fmt.Errorf("invalid snapshot id %q", id)
	}
	return filepath.Join(f.root, "snapshots", id+".json"), nil
}

func (f *FileStore) writeJSON(path string, v any) error {
	data, err := json.MarshalIndent(v, "", "  ")
	if err != nil {
		return err
	}
	f.mu.Lock()
	defer f.mu.Unlock()

	tmp := fmt.Sprintf("%s.tmp.%d", path, time.Now().UnixNano())
	if err := os.WriteFile(tmp, data, 0o644); err != nil {
		_ = os.Remove(tmp)
		return err
	}
	if err := os.Rename(tmp, path); err != nil {
		_ = os.Remove(tmp)
		return err
	}
	return nil
}

// SaveBoard 保存榜单全量数据。
func (f *FileStore) SaveBoard(b *BoardFile) error {
	p, err := f.boardPath(b.Key)
	if err != nil {
		return err
	}
	b.Version = 1
	return f.writeJSON(p, b)
}

// LoadBoard 读取榜单数据。
func (f *FileStore) LoadBoard(key string) (*BoardFile, error) {
	p, err := f.boardPath(key)
	if err != nil {
		return nil, err
	}
	data, err := os.ReadFile(p)
	if err != nil {
		if os.IsNotExist(err) {
			return nil, ErrNotFound
		}
		return nil, err
	}
	var bf BoardFile
	if err := json.Unmarshal(data, &bf); err != nil {
		return nil, fmt.Errorf("decode board %s: %w", key, err)
	}
	return &bf, nil
}

// ListBoardKeys 列出所有已落盘的榜单 key。
func (f *FileStore) ListBoardKeys() ([]string, error) {
	entries, err := os.ReadDir(filepath.Join(f.root, "boards"))
	if err != nil {
		if os.IsNotExist(err) {
			return nil, nil
		}
		return nil, err
	}
	keys := make([]string, 0, len(entries))
	for _, e := range entries {
		name := e.Name()
		if e.IsDir() || !strings.HasSuffix(name, ".json") || strings.Contains(name, ".tmp.") {
			continue
		}
		keys = append(keys, strings.TrimSuffix(name, ".json"))
	}
	sort.Strings(keys)
	return keys, nil
}

// SaveSnapshot 保存结算快照。
func (f *FileStore) SaveSnapshot(s *model.Snapshot) error {
	p, err := f.snapshotPath(s.ID)
	if err != nil {
		return err
	}
	return f.writeJSON(p, s)
}

// GetSnapshot 读取完整快照。
func (f *FileStore) GetSnapshot(id string) (*model.Snapshot, error) {
	p, err := f.snapshotPath(id)
	if err != nil {
		return nil, err
	}
	data, err := os.ReadFile(p)
	if err != nil {
		if os.IsNotExist(err) {
			return nil, ErrNotFound
		}
		return nil, err
	}
	var s model.Snapshot
	if err := json.Unmarshal(data, &s); err != nil {
		return nil, fmt.Errorf("decode snapshot %s: %w", id, err)
	}
	return &s, nil
}

// ListSnapshots 列出快照索引（Top 截断到前 10 名，完整数据用 GetSnapshot）。
func (f *FileStore) ListSnapshots() ([]model.Snapshot, error) {
	entries, err := os.ReadDir(filepath.Join(f.root, "snapshots"))
	if err != nil {
		if os.IsNotExist(err) {
			return nil, nil
		}
		return nil, err
	}
	out := make([]model.Snapshot, 0, len(entries))
	for _, e := range entries {
		if e.IsDir() || !strings.HasSuffix(e.Name(), ".json") {
			continue
		}
		s, err := f.GetSnapshot(strings.TrimSuffix(e.Name(), ".json"))
		if err != nil || s == nil {
			continue
		}
		if len(s.Top) > 10 {
			s.Top = s.Top[:10]
		}
		out = append(out, *s)
	}
	sort.Slice(out, func(i, j int) bool { return out[i].CreatedAt.After(out[j].CreatedAt) })
	return out, nil
}
