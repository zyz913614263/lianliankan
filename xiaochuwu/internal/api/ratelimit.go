package api

import (
	"sync"
	"time"
)

// tokenBucket 令牌桶。
type tokenBucket struct {
	tokens float64
	last   time.Time
}

// Limiter 按 key（玩家/IP）限流的令牌桶集合。
type Limiter struct {
	mu      sync.Mutex
	buckets map[string]*tokenBucket
	rate    float64 // 每秒补充的令牌
	burst   float64 // 桶容量
	maxKeys int
	ttl     time.Duration
}

// NewLimiter 创建限流器。rate<=0 表示不限流。
func NewLimiter(rate float64, burst int) *Limiter {
	if rate <= 0 {
		return nil
	}
	if burst <= 0 {
		burst = int(rate) + 1
	}
	return &Limiter{
		buckets: make(map[string]*tokenBucket),
		rate:    rate,
		burst:   float64(burst),
		maxKeys: 1 << 16,
		ttl:     10 * time.Minute,
	}
}

// Allow 判断 key 当前是否还能放行。
func (l *Limiter) Allow(key string, now time.Time) bool {
	if l == nil {
		return true
	}

	l.mu.Lock()
	defer l.mu.Unlock()

	b, ok := l.buckets[key]
	if !ok {
		if len(l.buckets) >= l.maxKeys {
			l.cleanupLocked(now)
		}
		b = &tokenBucket{tokens: l.burst, last: now}
		l.buckets[key] = b
	}

	elapsed := now.Sub(b.last).Seconds()
	if elapsed > 0 {
		b.tokens += elapsed * l.rate
		if b.tokens > l.burst {
			b.tokens = l.burst
		}
		b.last = now
	}

	if b.tokens < 1 {
		return false
	}
	b.tokens--
	return true
}

func (l *Limiter) cleanupLocked(now time.Time) {
	for k, b := range l.buckets {
		if now.Sub(b.last) > l.ttl {
			delete(l.buckets, k)
		}
	}
}
