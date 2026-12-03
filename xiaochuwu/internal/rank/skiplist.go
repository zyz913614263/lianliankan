// Package rank 提供基于跳表的有序集合，支持按名次区间读取，用于排行榜排名计算。
// 跳表插入/删除/查排名均为 O(log n)，TopN 读取为 O(log n + k)。
package rank

import (
	"math/rand/v2"

	"xiaochuwu/leaderboard/internal/model"
)

const (
	maxLevel = 32   // 最大层数，可支撑 4^32 量级节点
	pFactor  = 0.25 // 层数提升概率
)

// node 跳表节点。
type node struct {
	entry   model.Entry
	forward []*node // 各层后继指针
	span    []int   // 各层到后继节点跨越的节点数（含后继本身）
}

func newNode(entry model.Entry, level int) *node {
	return &node{
		entry:   entry,
		forward: make([]*node, level),
		span:    make([]int, level),
	}
}

// SkipList 按成绩降序排列的有序集合。
//
// 排序规则：
//  1. 分数高者在前；
//  2. 同分时提交时间早者在前（先到先得）；
//  3. 仍相同时按 PlayerID 字典序，保证全序、结果可复现。
//
// SkipList 自身不加锁，由调用方（Board）负责并发保护。
type SkipList struct {
	head   *node
	level  int
	length int
}

// New 创建一个空跳表。
func New() *SkipList {
	return &SkipList{
		head:  newNode(model.Entry{}, maxLevel),
		level: 1,
	}
}

// Len 返回元素个数。
func (s *SkipList) Len() int { return s.length }

// compare 返回 a 在 b 之前时为 -1，之后为 1，同键为 0。
func compare(a, b model.Entry) int {
	if a.Score != b.Score {
		if a.Score > b.Score {
			return -1
		}
		return 1
	}
	if !a.UpdatedAt.Equal(b.UpdatedAt) {
		if a.UpdatedAt.Before(b.UpdatedAt) {
			return -1
		}
		return 1
	}
	switch {
	case a.PlayerID < b.PlayerID:
		return -1
	case a.PlayerID > b.PlayerID:
		return 1
	}
	return 0
}

func randomLevel() int {
	level := 1
	for level < maxLevel && rand.Uint64()%4 == 0 {
		level++
	}
	return level
}

// Insert 插入一条记录。调用方需保证 PlayerID 不重复（Board 会先删除旧记录）。
func (s *SkipList) Insert(entry model.Entry) {
	var update [maxLevel]*node
	var rankArr [maxLevel]int // 路径上累积跨越的节点数

	x := s.head
	for i := s.level - 1; i >= 0; i-- {
		if i == s.level-1 {
			rankArr[i] = 0
		} else {
			rankArr[i] = rankArr[i+1]
		}
		for x.forward[i] != nil && compare(x.forward[i].entry, entry) < 0 {
			rankArr[i] += x.span[i]
			x = x.forward[i]
		}
		update[i] = x
	}

	lvl := randomLevel()
	if lvl > s.level {
		for i := s.level; i < lvl; i++ {
			rankArr[i] = 0
			update[i] = s.head
			update[i].span[i] = s.length // head 在该层跨越全部已有节点
		}
		s.level = lvl
	}

	n := newNode(entry, lvl)
	for i := 0; i < lvl; i++ {
		n.forward[i] = update[i].forward[i]
		update[i].forward[i] = n
		n.span[i] = update[i].span[i] - (rankArr[0] - rankArr[i])
		update[i].span[i] = rankArr[0] - rankArr[i] + 1
	}
	// 新节点未覆盖的高层，跨越节点数 +1
	for i := lvl; i < s.level; i++ {
		update[i].span[i]++
	}

	s.length++
}

// Delete 删除指定记录，不存在时返回 false。
func (s *SkipList) Delete(entry model.Entry) bool {
	var update [maxLevel]*node
	x := s.head
	for i := s.level - 1; i >= 0; i-- {
		for x.forward[i] != nil && compare(x.forward[i].entry, entry) < 0 {
			x = x.forward[i]
		}
		update[i] = x
	}
	target := update[0].forward[0]
	if target == nil || compare(target.entry, entry) != 0 {
		return false
	}

	for i := 0; i < s.level; i++ {
		if update[i].forward[i] == target {
			update[i].span[i] += target.span[i] - 1
			update[i].forward[i] = target.forward[i]
		} else {
			update[i].span[i]--
		}
	}
	// 收缩空层
	for s.level > 1 && s.head.forward[s.level-1] == nil {
		s.level--
	}
	s.length--
	return true
}

// Rank 返回记录的 0 起始名次，未找到返回 -1。
func (s *SkipList) Rank(target model.Entry) int {
	x := s.head
	rank := 0
	for i := s.level - 1; i >= 0; i-- {
		for x.forward[i] != nil && compare(x.forward[i].entry, target) < 0 {
			rank += x.span[i]
			x = x.forward[i]
		}
	}
	if x.forward[0] != nil && compare(x.forward[0].entry, target) == 0 {
		return rank
	}
	return -1
}

// RangeByRank 返回 [start, stop]（0 起始、闭区间、按名次升序）的记录。
func (s *SkipList) RangeByRank(start, stop int) []model.Entry {
	if s.length == 0 {
		return nil
	}
	if start < 0 {
		start = 0
	}
	if stop >= s.length {
		stop = s.length - 1
	}
	if start > stop {
		return nil
	}

	x := s.head
	rank := 0
	for i := s.level - 1; i >= 0; i-- {
		for x.forward[i] != nil && rank+x.span[i] <= start {
			rank += x.span[i]
			x = x.forward[i]
		}
	}
	x = x.forward[0]

	result := make([]model.Entry, 0, stop-start+1)
	for i := start; i <= stop && x != nil; i++ {
		result = append(result, x.entry)
		x = x.forward[0]
	}
	return result
}

// EntryAt 返回指定名次（0 起始）的记录。
func (s *SkipList) EntryAt(index int) (model.Entry, bool) {
	if index < 0 || index >= s.length {
		return model.Entry{}, false
	}
	r := s.RangeByRank(index, index)
	if len(r) == 0 {
		return model.Entry{}, false
	}
	return r[0], true
}
