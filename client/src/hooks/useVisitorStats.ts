/**
 * useVisitorStats — 首頁共用的訪客數即時訂閱 Store
 *
 * 讓 BulletinVisitorCounter 與 BulletinVisitorCelebrationBanner 共用同一條
 * Firestore onSnapshot 連線與 REST 備援，不重複消耗讀取配額，數字與撒花按鈕也 100% 同步。
 */
import { useEffect, useState } from 'react';
import {
  getPreviewVisitorSnapshot,
  parsePreviewMilestoneMode,
  serializeReachedAt,
} from '@/lib/visitorMilestones';

export interface VisitorStatsState {
  totalVisits: number;
  dailyVisits: Record<string, number> | undefined;
  milestonesReachedAt: Record<string, unknown> | undefined;
  loading: boolean;
  hasValue: boolean;
  justUpdated: boolean;
  confettiTick: number;
  isPreview: boolean;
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

function readPreviewMode() {
  if (typeof window === 'undefined') return null;
  return parsePreviewMilestoneMode(window.location.search);
}

function createInitialState(): VisitorStatsState {
  const preview = readPreviewMode();
  if (preview) {
    const mock = getPreviewVisitorSnapshot(preview);
    return {
      totalVisits: mock.totalVisits,
      dailyVisits: undefined,
      milestonesReachedAt: mock.milestonesReachedAt,
      loading: false,
      hasValue: true,
      justUpdated: false,
      confettiTick: 0,
      isPreview: true,
    };
  }
  const cached = readCachedStats();
  return {
    totalVisits: cached.totalVisits,
    dailyVisits: undefined,
    milestonesReachedAt: cached.milestonesReachedAt,
    loading: true,
    hasValue: cached.hasValue,
    justUpdated: false,
    confettiTick: 0,
    isPreview: false,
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

  // 網址列帶有 ?previewMilestone=countdown 或 ?previewMilestone=20000 時，
  // 純前端顯示模擬資料，不連 Firestore、不寫 localStorage，也不影響正式訪客
  const preview = readPreviewMode();
  if (preview) {
    const mock = getPreviewVisitorSnapshot(preview);
    state = {
      totalVisits: mock.totalVisits,
      dailyVisits: undefined,
      milestonesReachedAt: mock.milestonesReachedAt,
      loading: false,
      hasValue: true,
      justUpdated: false,
      confettiTick: 0,
      isPreview: true,
    };
    emit();
    return;
  }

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
    isPreview: false,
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
  // 最後一個訂閱者離開後清空記憶體狀態，避免切換網址（例如預覽參數）或測試案例間殘留舊值
  state = {
    totalVisits: 0,
    dailyVisits: undefined,
    milestonesReachedAt: undefined,
    loading: true,
    hasValue: false,
    justUpdated: false,
    confettiTick: 0,
    isPreview: false,
  };
}

export function fireVisitorConfetti() {
  patchState({ confettiTick: state.confettiTick + 1 });
}

export function useVisitorStats() {
  const [, forceUpdate] = useState(0);

  useEffect(() => {
    const listener = () => forceUpdate((n) => n + 1);
    listeners.add(listener);
    if (!started) {
      startSubscription();
    } else {
      // 另一元件可能已在同一批次掛載並完成同步 emit：補觸發一次避免本元件停留在舊快照
      listener();
    }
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
