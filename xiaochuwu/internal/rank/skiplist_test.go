package rank

import (
	"fmt"
	"math/rand/v2"
	"sort"
	"testing"
	"time"

	"xiaochuwu/leaderboard/internal/model"
)

func makeEntry(id string, score int64, ts time.Time) model.Entry {
	return model.Entry{PlayerID: id, Nickname: "玩家" + id, Score: score, UpdatedAt: ts}
}

// 参照实现：直接用切片排序，用于比对跳表结果。
func referenceSort(entries []model.Entry) []model.Entry {
	out := append([]model.Entry(nil), entries...)
	sort.SliceStable(out, func(i, j int) bool { return compare(out[i], out[j]) < 0 })
	return out
}

func TestInsertAndOrder(t *testing.T) {
	sl := New()
	base := time.Date(2026, 12, 3, 12, 0, 0, 0, time.UTC)
	var all []model.Entry
	for i := 0; i < 200; i++ {
		e := makeEntry(fmt.Sprintf("p%03d", i), int64(i%37), base.Add(time.Duration(i)*time.Second))
		all = append(all, e)
		sl.Insert(e)
	}
	if sl.Len() != 200 {
		t.Fatalf("len = %d, want 200", sl.Len())
	}

	want := referenceSort(all)
	got := sl.RangeByRank(0, sl.Len()-1)
	for i := range want {
		if got[i].PlayerID != want[i].PlayerID || got[i].Score != want[i].Score {
			t.Fatalf("第 %d 名不符: got %s/%d, want %s/%d",
				i+1, got[i].PlayerID, got[i].Score, want[i].PlayerID, want[i].Score)
		}
	}

	for i, e := range want {
		if r := sl.Rank(e); r != i {
			t.Fatalf("%s 排名 %d, want %d", e.PlayerID, r, i)
		}
	}
}

func TestDeleteAndRank(t *testing.T) {
	sl := New()
	base := time.Date(2026, 12, 3, 12, 0, 0, 0, time.UTC)
	var entries []model.Entry
	for i := 0; i < 50; i++ {
		e := makeEntry(fmt.Sprintf("p%02d", i), int64(100-i), base.Add(time.Duration(i)*time.Second))
		entries = append(entries, e)
		sl.Insert(e)
	}

	// 删除第 10 名
	victim := entries[10]
	if !sl.Delete(victim) {
		t.Fatalf("删除失败: %s", victim.PlayerID)
	}
	if sl.Len() != 49 {
		t.Fatalf("len = %d, want 49", sl.Len())
	}
	if sl.Rank(victim) != -1 {
		t.Fatalf("已删除记录仍能查到排名")
	}
	// 后续名次整体前移
	if r := sl.Rank(entries[11]); r != 10 {
		t.Fatalf("删除后名次未前移: got %d", r)
	}
	if !sl.Delete(victim) {
		// 第二次删除应失败
	} else {
		t.Fatalf("重复删除返回了成功")
	}
}

func TestRangeBoundary(t *testing.T) {
	sl := New()
	base := time.Date(2026, 12, 3, 12, 0, 0, 0, time.UTC)
	for i := 0; i < 20; i++ {
		sl.Insert(makeEntry(fmt.Sprintf("p%02d", i), int64(20-i), base.Add(time.Duration(i)*time.Second)))
	}
	cases := []struct{ start, stop, want int }{
		{0, 9, 10},
		{5, 5, 1},
		{15, 100, 5},
		{25, 30, 0},
		{-3, 2, 3},
	}
	for _, c := range cases {
		got := sl.RangeByRank(c.start, c.stop)
		if len(got) != c.want {
			t.Fatalf("RangeByRank(%d,%d) 长度 %d, want %d", c.start, c.stop, len(got), c.want)
		}
	}
	if r := sl.RangeByRank(0, 0); len(r) != 1 || r[0].Score != 20 {
		t.Fatalf("第 1 名错误: %+v", r)
	}
}

// 随机操作后逐项核对，重点验证 span 维护是否正确。
func TestRandomizedAgainstReference(t *testing.T) {
	rnd := rand.New(rand.NewPCG(20261203, 49))
	sl := New()
	alive := map[string]model.Entry{}
	base := time.Date(2026, 12, 1, 0, 0, 0, 0, time.UTC)

	for step := 0; step < 4000; step++ {
		switch rnd.IntN(3) {
		case 0, 1: // 插入或更新
			id := fmt.Sprintf("p%03d", rnd.IntN(300))
			e := makeEntry(id, int64(rnd.IntN(1000)), base.Add(time.Duration(rnd.IntN(100000))*time.Second))
			if old, ok := alive[id]; ok {
				if !sl.Delete(old) {
					t.Fatalf("step %d: 删除旧记录失败 %s", step, id)
				}
			}
			sl.Insert(e)
			alive[id] = e
		case 2: // 删除
			id := fmt.Sprintf("p%03d", rnd.IntN(300))
			if old, ok := alive[id]; ok {
				if !sl.Delete(old) {
					t.Fatalf("step %d: 删除失败 %s", step, id)
				}
				delete(alive, id)
			}
		}
	}

	if sl.Len() != len(alive) {
		t.Fatalf("len = %d, want %d", sl.Len(), len(alive))
	}
	var all []model.Entry
	for _, e := range alive {
		all = append(all, e)
	}
	want := referenceSort(all)
	got := sl.RangeByRank(0, len(want)-1)
	if len(got) != len(want) {
		t.Fatalf("读取数量 %d, want %d", len(got), len(want))
	}
	for i := range want {
		if got[i].PlayerID != want[i].PlayerID || got[i].Score != want[i].Score ||
			!got[i].UpdatedAt.Equal(want[i].UpdatedAt) {
			t.Fatalf("第 %d 名不符: got %+v, want %+v", i+1, got[i], want[i])
		}
	}
	for i, e := range want {
		if r := sl.Rank(e); r != i {
			t.Fatalf("%s 排名 %d, want %d", e.PlayerID, r, i)
		}
	}
	// 抽查随机名次
	for k := 0; k < 100; k++ {
		idx := rnd.IntN(len(want))
		e, ok := sl.EntryAt(idx)
		if !ok || e.PlayerID != want[idx].PlayerID {
			t.Fatalf("EntryAt(%d) = %+v/%v, want %s", idx, e, ok, want[idx].PlayerID)
		}
	}
}

func BenchmarkInsert(b *testing.B) {
	sl := New()
	base := time.Date(2026, 12, 3, 12, 0, 0, 0, time.UTC)
	entries := make([]model.Entry, 0, b.N)
	for i := 0; i < b.N; i++ {
		entries = append(entries, makeEntry(fmt.Sprintf("p%06d", i), int64(i), base.Add(time.Duration(i)*time.Second)))
	}
	b.ResetTimer()
	for i := 0; i < b.N; i++ {
		sl.Insert(entries[i])
	}
}
