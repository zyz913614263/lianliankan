package leaderboard

import (
	"context"
	"fmt"
	"io"
	"log/slog"
	"sync"
	"testing"
	"time"

	"xiaochuwu/leaderboard/internal/model"
	"xiaochuwu/leaderboard/internal/store"
)

func discardLogger() *slog.Logger {
	return slog.New(slog.NewTextHandler(io.Discard, &slog.HandlerOptions{Level: slog.LevelError}))
}

func testLoc() *time.Location { return time.FixedZone("CST", 8*3600) }

func newTestService(t *testing.T, opts Options) (*Service, store.Store) {
	t.Helper()
	st, err := store.NewFileStore(t.TempDir())
	if err != nil {
		t.Fatalf("创建 store: %v", err)
	}
	if opts.Location == nil {
		opts.Location = testLoc()
	}
	if opts.Logger == nil {
		opts.Logger = discardLogger()
	}
	return New(st, opts), st
}

func submit(t *testing.T, svc *Service, pid, nick string, score int64, board string) SubmitResult {
	t.Helper()
	res, _, _, err := svc.Submit(model.SubmitRequest{
		GameID: "g1", PlayerID: pid, Nickname: nick, Score: score, Board: model.BoardKind(board),
	})
	if err != nil {
		t.Fatalf("提交失败: %v", err)
	}
	return res
}

func TestSubmitRankingAndBestMode(t *testing.T) {
	svc, _ := newTestService(t, Options{})

	submit(t, svc, "p1", "甲", 100, "daily")
	submit(t, svc, "p2", "乙", 200, "daily")
	submit(t, svc, "p3", "丙", 200, "daily")

	lb, err := svc.Top("g1", "daily", "", 10, 0)
	if err != nil {
		t.Fatalf("查询失败: %v", err)
	}
	if lb.Total != 3 {
		t.Fatalf("total = %d, want 3", lb.Total)
	}
	want := []string{"p2", "p3", "p1"} // 同分先到先得，p2 先提交
	for i, w := range want {
		if lb.Items[i].PlayerID != w {
			t.Fatalf("第 %d 名 = %s, want %s（全部: %+v）", i+1, lb.Items[i].PlayerID, w, lb.Items)
		}
	}
	if lb.Items[0].Rank != 1 || lb.Items[2].Rank != 3 {
		t.Fatalf("名次不符: %+v", lb.Items)
	}

	// best 模式：更低分不覆盖
	res := submit(t, svc, "p2", "乙", 150, "daily")
	if res.Accepted {
		t.Fatalf("best 模式不应接受更低分")
	}
	if res.Best != 200 || res.Rank != 1 {
		t.Fatalf("当前成绩/名次错误: %+v", res)
	}

	// 更高分：覆盖并前移
	res = submit(t, svc, "p1", "甲", 300, "daily")
	if !res.Accepted || res.PrevBest != 100 || res.Best != 300 {
		t.Fatalf("高分覆盖异常: %+v", res)
	}
	if res.Rank != 1 || res.PrevRank != 3 {
		t.Fatalf("名次变化错误: %+v", res)
	}

	lb, _ = svc.Top("g1", "daily", "", 10, 0)
	if lb.Items[0].PlayerID != "p1" || lb.Items[0].Score != 300 {
		t.Fatalf("覆盖后排名错误: %+v", lb.Items)
	}
}

func TestLatestMode(t *testing.T) {
	svc, _ := newTestService(t, Options{Mode: ScoreModeLatest})
	submit(t, svc, "p1", "甲", 100, "daily")
	res := submit(t, svc, "p1", "甲", 50, "daily")
	if !res.Accepted || res.Best != 50 {
		t.Fatalf("latest 模式应接受更低分: %+v", res)
	}
	lb, _ := svc.Top("g1", "daily", "", 10, 0)
	if lb.Items[0].Score != 50 {
		t.Fatalf("latest 模式未覆盖: %+v", lb.Items)
	}
}

func TestMyRank(t *testing.T) {
	svc, _ := newTestService(t, Options{})
	for i := 1; i <= 11; i++ {
		submit(t, svc, fmt.Sprintf("p%02d", i), fmt.Sprintf("玩家%d", i), int64(100-i*5), "daily")
	}
	my, err := svc.My("g1", "daily", "", "p06", 2)
	if err != nil {
		t.Fatalf("查询我的排名: %v", err)
	}
	if my.Rank != 6 || my.Total != 11 {
		t.Fatalf("rank/total = %d/%d, want 6/11", my.Rank, my.Total)
	}
	if my.Self == nil || my.Self.PlayerID != "p06" {
		t.Fatalf("self 缺失: %+v", my.Self)
	}
	if len(my.Neighbors) != 5 {
		t.Fatalf("邻居数量 %d, want 5", len(my.Neighbors))
	}
	if my.Percentile <= 0 || my.Percentile >= 100 {
		t.Fatalf("百分位异常: %v", my.Percentile)
	}

	// 未上榜玩家
	my, _ = svc.My("g1", "daily", "", "nobody", 2)
	if my.Rank != 0 || len(my.Neighbors) != 0 {
		t.Fatalf("未上榜玩家应返回空结果: %+v", my)
	}
}

func TestSettleAndRestore(t *testing.T) {
	svc, st := newTestService(t, Options{})
	for i := 1; i <= 20; i++ {
		submit(t, svc, fmt.Sprintf("p%02d", i), fmt.Sprintf("玩家%d", i), int64(i*10), "daily")
	}

	snap, err := svc.Settle("g1", "daily", "", 10, "测试结算")
	if err != nil {
		t.Fatalf("结算失败: %v", err)
	}
	if snap.Total != 20 || len(snap.Top) != 10 {
		t.Fatalf("快照内容错误: total=%d top=%d", snap.Total, len(snap.Top))
	}
	if snap.Top[0].PlayerID != "p20" {
		t.Fatalf("快照第一名错误: %+v", snap.Top[0])
	}
	if snap.Checksum == "" {
		t.Fatalf("缺少校验和")
	}

	// 快照已落盘
	saved, err := st.GetSnapshot(snap.ID)
	if err != nil {
		t.Fatalf("读取快照: %v", err)
	}
	if saved.Checksum != snap.Checksum || saved.GameID != "g1" {
		t.Fatalf("落盘快照不一致: %+v", saved)
	}

	// 榜单落盘后，新实例应能恢复数据与快照索引
	svc.Flush(context.Background())
	svc2 := New(st, Options{Location: testLoc(), Logger: discardLogger()})

	lb, err := svc2.Top("g1", "daily", string(snap.Period), 100, 0)
	if err != nil {
		t.Fatalf("恢复后查询: %v", err)
	}
	if lb.Total != 20 || lb.Items[0].PlayerID != "p20" {
		t.Fatalf("恢复数据错误: total=%d", lb.Total)
	}
	snaps, err := svc2.ListSnapshots("g1", "daily", "", 10)
	if err != nil {
		t.Fatalf("列快照: %v", err)
	}
	if len(snaps) != 1 {
		t.Fatalf("快照索引未恢复: %d", len(snaps))
	}
}

func TestAutoSettleIdempotent(t *testing.T) {
	svc, _ := newTestService(t, Options{})
	submit(t, svc, "p1", "甲", 500, "daily")

	next := time.Now().In(svc.opts.Location).AddDate(0, 0, 1)
	svc.SettleDue(next)

	snaps, err := svc.ListSnapshots("g1", "daily", "", 10)
	if err != nil {
		t.Fatalf("列快照: %v", err)
	}
	if len(snaps) != 1 {
		t.Fatalf("自动结算快照数 %d, want 1", len(snaps))
	}
	svc.SettleDue(next) // 幂等
	snaps, _ = svc.ListSnapshots("g1", "daily", "", 10)
	if len(snaps) != 1 {
		t.Fatalf("重复结算产生了多条快照: %d", len(snaps))
	}
}

func TestPeriodCalculation(t *testing.T) {
	loc := testLoc()
	mk := func(s string) time.Time {
		tm, err := time.ParseInLocation("2006-01-02 15:04", s, loc)
		if err != nil {
			t.Fatal(err)
		}
		return tm
	}

	if got := PeriodFor(model.KindDaily, mk("2026-12-03 23:59"), loc); got != "20261203" {
		t.Fatalf("日榜周期 = %s", got)
	}
	if got := PeriodFor(model.KindDaily, mk("2026-12-04 00:01"), loc); got != "20261204" {
		t.Fatalf("跨日切分错误: %s", got)
	}
	if got := PrevPeriodFor(model.KindDaily, mk("2026-12-04 00:01"), loc); got != "20261203" {
		t.Fatalf("昨日周期错误: %s", got)
	}
	if got := PeriodFor(model.KindWeek, mk("2026-12-03 12:00"), loc); got != "2026W49" {
		t.Fatalf("周榜周期 = %s, want 2026W49", got)
	}
	if got := PrevPeriodFor(model.KindWeek, mk("2026-12-03 12:00"), loc); got != "2026W48" {
		t.Fatalf("上周周期 = %s, want 2026W48", got)
	}
	if got := PeriodFor(model.KindAll, mk("2026-12-03 12:00"), loc); got != AllPeriod {
		t.Fatalf("总榜周期 = %s", got)
	}
}

func TestConcurrentSubmit(t *testing.T) {
	svc, _ := newTestService(t, Options{})
	var wg sync.WaitGroup
	for w := 0; w < 8; w++ {
		wg.Add(1)
		go func(w int) {
			defer wg.Done()
			for i := 0; i < 50; i++ {
				pid := fmt.Sprintf("w%d-p%d", w, i)
				if _, _, _, err := svc.Submit(model.SubmitRequest{
					GameID: "g1", PlayerID: pid, Nickname: pid, Score: int64((w + 1) * (i + 1)),
				}); err != nil {
					t.Errorf("并发提交失败: %v", err)
				}
				// 并发读写混合
				_, _ = svc.Top("g1", "daily", "", 20, 0)
			}
		}(w)
	}
	wg.Wait()

	lb, err := svc.Top("g1", "daily", "", 500, 0)
	if err != nil {
		t.Fatalf("查询: %v", err)
	}
	if lb.Total != 400 {
		t.Fatalf("并发后总数 %d, want 400", lb.Total)
	}
	if lb.Items[0].Rank != 1 || lb.Items[len(lb.Items)-1].Rank != 400 {
		t.Fatalf("并发后名次错乱: first=%d last=%d", lb.Items[0].Rank, lb.Items[len(lb.Items)-1].Rank)
	}
}

func TestValidation(t *testing.T) {
	svc, _ := newTestService(t, Options{})
	cases := []model.SubmitRequest{
		{GameID: "g1", PlayerID: "", Score: 10},
		{GameID: "g1", PlayerID: "bad id!", Score: 10},
		{GameID: "bad id", PlayerID: "p1", Score: 10},
		{GameID: "g1", PlayerID: "p1", Score: 1 << 60},
		{GameID: "g1", PlayerID: "p1", Score: 10, Board: "monthly"},
		{GameID: "g1", PlayerID: "p1", Score: 10, Board: "daily", Period: "2026-12-03"},
	}
	for i, c := range cases {
		if _, _, _, err := svc.Submit(c); err == nil {
			t.Fatalf("用例 %d 应返回校验错误: %+v", i, c)
		}
	}
}

func TestNicknameFallbackAndExtras(t *testing.T) {
	svc, _ := newTestService(t, Options{})
	submit(t, svc, "player_abcdef", "", 10, "daily")
	lb, _ := svc.Top("g1", "daily", "", 10, 0)
	if lb.Items[0].Nickname == "" {
		t.Fatalf("昵称兜底失败")
	}

	_, _, _, err := svc.Submit(model.SubmitRequest{
		GameID: "g1", PlayerID: "p1", Score: 1,
		Extras: map[string]string{"bad key": "x"},
	})
	if err == nil {
		t.Fatalf("非法 extras 字段名应被拒绝")
	}
}

func TestEvict(t *testing.T) {
	svc, _ := newTestService(t, Options{})
	submit(t, svc, "p1", "甲", 10, "daily")

	day := svc.opts.Location
	svc.Evict(svc.now().In(day).AddDate(0, 0, 10))
	if svc.Stats().Boards != 0 {
		t.Fatalf("过期日榜未被清理: %d", svc.Stats().Boards)
	}
}
