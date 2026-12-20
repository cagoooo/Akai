/**
 * useVisitorStats — 首頁共用的訪客數即時訂閱 Store
 *
 * 讓 BulletinVisitorCounter 與 BulletinVisitorCelebrationBanner 共用同一條
 * Firestore onSnapshot 連線與 REST 備援，不重複消耗讀取配額，數字與撒花按鈕也 100% 同步。
 */
import { useEffect, useState } from 'react';
import { serializeReachedAt } from '@/lib/visitorMilestones';

export interface VisitorStatsState {
  totalVisits: number;
  dailyVisits: Record<string, number> | undefined;
  milestonesReachedAt: Record<string, unknown> | undefined;
  loading: boolean;
  hasValue: boolean;
  justUpdated: boolean;
  confettiTick: number;
}

const REACHED_CACHE_KEY = 'visitorMilestonesReachedAt';

function readCachedStats(): Pick<VisitorStatsState, 'totalVisits' | 'milestonesReachedAt' | 'hasValue'> {
  let totalVisits = 0;
  let milestonesReachedAt: Record<string, unknown> | undefined;
  try {
    const rawTotal = parseInt(localStorage.getItem('totalVisits') || '0', 10);
    if (Number.isFinite(rawTotal) && rawTotal > 0) totalVisits = rawTotal;
  } catch { /* ignore */ }
  try {
    const rawReached = localStorage.getItem(REACHED_CACHE_KEY);
    if (rawReached) {
      const parsed = JSON.parse(rawReached) as Record<string, unknown>;
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        milestonesReachedAt = parsed;
      }
    }
  } catch { /* ignore */ }
  return { totalVisits, milestonesReachedAt, hasValue: totalVisits > 0 };
}

function createInitialState(): VisitorStatsState {
  const cached = readCachedStats();
  return {
    totalVisits: cached.totalVisits,
    dailyVisits: undefined,
    milestonesReachedAt: cached.milestonesReachedAt,
    loading: true,
    hasValue: cached.hasValue,
    justUpdated: false,
    confettiTick: 0,
  };
}

let state: VisitorStatsState = createInitialState();
let started = false;
let activeRunId = 0;
let gotLiveSnapshot = false;
let unsubscribe: (() => void) | undefined;
let timers: ReturnType<typeof setTimeout>[] = [];
let updatedResetTimer: ReturnType<typeof setTimeout> | undefined;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function patchState(next: Partial<VisitorStatsState>) {
  state = { ...state, ...next };
  emit();
}

function applyStats(data: {
  totalVisits: number;
  dailyVisits?: Record<string, number>;
  milestonesReachedAt?: Record<string, unknown>;
}) {
  const changed = state.totalVisits !== 0 && state.totalVisits !== data.totalVisits;
  if (changed) {
    if (updatedResetTimer) clearTimeout(updatedResetTimer);
    updatedResetTimer = setTimeout(() => {
      patchState({ justUpdated: false });
    }, 1800);
  }

  try {
    localStorage.setItem('totalVisits', String(data.totalVisits));
    if (data.milestonesReachedAt) {
      localStorage.setItem(REACHED_CACHE_KEY, JSON.stringify(serializeReachedAt(data.milestonesReachedAt)));
    }
  } catch { /* ignore */ }

  patchState({
    totalVisits: data.totalVisits,
    dailyVisits: data.dailyVisits,
    milestonesReachedAt: data.milestonesReachedAt,
    hasValue: true,
    loading: false,
    justUpdated: changed ? true : state.justUpdated,
  });
}

function startSubscription() {
  if (started) return;
  started = true;
  const runId = ++activeRunId;
  gotLiveSnapshot = false;
  // 每次啟動重新讀取快取，讓頁面切回或單元測試環境都能拿到當下的 localStorage
  const cached = readCachedStats();
  state = {
    totalVisits: cached.totalVisits,
    dailyVisits: undefined,
    milestonesReachedAt: cached.milestonesReachedAt,
    loading: true,
    hasValue: cached.hasValue,
    justUpdated: false,
    confettiTick: 0,
  };
  emit();

  const isStale = () => !started || runId !== activeRunId;

  const finishWithCache = () => {
    if (isStale()) return;
    const latestCache = readCachedStats();
    patchState({
      totalVisits: state.totalVisits > 0 ? state.totalVisits : latestCache.totalVisits,
      milestonesReachedAt: state.milestonesReachedAt ?? latestCache.milestonesReachedAt,
      hasValue: state.hasValue || latestCache.hasValue,
      loading: false,
    });
  };

  const loadViaRest = async () => {
    if (isStale() || gotLiveSnapshot) return;
    const { fetchVisitorStatsViaRest } = await import('@/lib/visitorStatsRest');
    const data = await fetchVisitorStatsViaRest();
    if (isStale() || gotLiveSnapshot) return;
    if (!data) {
      patchState({ loading: false });
      return;
    }
    applyStats(data);
  };

  timers.push(setTimeout(() => void loadViaRest(), 4000));
  timers.push(setTimeout(() => void loadViaRest(), 20000));

  (async () => {
    try {
      const { db, isFirebaseAvailable } = await import('@/lib/firebase');
      const { doc, onSnapshot } = await import('firebase/firestore');
      if (isStale()) return;

      if (isFirebaseAvailable() && db) {
        unsubscribe = onSnapshot(
          doc(db, 'visitorStats', 'global'),
          (snapshot) => {
            if (isStale()) return;
            if (snapshot.exists()) {
              gotLiveSnapshot = true;
              applyStats(snapshot.data() as {
                totalVisits: number;
                dailyVisits?: Record<string, number>;
                milestonesReachedAt?: Record<string, unknown>;
              });
            }
          },
          (err) => {
            if (isStale()) return;
            console.warn('[useVisitorStats] onSnapshot 失敗:', err);
            finishWithCache();
            void loadViaRest();
          },
        );
      } else {
        finishWithCache();
        void loadViaRest();
      }
    } catch (err) {
      if (isStale()) return;
      console.warn('[useVisitorStats] 初始化失敗:', err);
      finishWithCache();
      void loadViaRest();
    }
  })();
}

function stopSubscription() {
  started = false;
  activeRunId += 1;
  gotLiveSnapshot = false;
  timers.forEach(clearTimeout);
  timers = [];
  if (updatedResetTimer) {
    clearTimeout(updatedResetTimer);
    updatedResetTimer = undefined;
  }
  if (unsubscribe) {
    unsubscribe();
    unsubscribe = undefined;
  }
}

export function fireVisitorConfetti() {
  patchState({ confettiTick: state.confettiTick + 1 });
}

export function useVisitorStats() {
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    const listener = () => forceUpdate((n) => n + 1);
    listeners.add(listener);
    startSubscription();
    return () => {
      listeners.delete(listener);
      if (listeners.size === 0) {
        stopSubscription();
      }
    };
  }, []);

  return {
    ...state,
    fireConfetti: fireVisitorConfetti,
  };
}
