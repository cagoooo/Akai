/**
 * 版本檢查 Hook
 *
 * 透過輪詢 /version.json 檢測網站是否有新版本釋出。
 * 相比單純依賴 Service Worker 的 `updatefound` 事件：
 * - 更主動（自訂輪詢間隔，不必等 SW 檢查）
 * - 更可靠（即使 SW 本身沒變，也能偵測 API/資料更新）
 * - 跨分頁通知（所有開著網站的分頁都會同時收到提示）
 *
 * 設計參考：.claude/skills/pwa-cache-bust
 */

import { useEffect, useState, useRef } from 'react';
import { isAbortedRequestError } from '@/lib/sentry';
import { noteUpdateCheckLimited, shareCheck } from '@/lib/updateCheckGate';

export interface VersionInfo {
  version: string;
  cacheVersion: string;
  gitHash: string;
  buildTime: string;
  buildTimestamp: number;
}

export function getBundledVersionInfo(): VersionInfo | null {
  const buildTimestamp = Number(import.meta.env.VITE_APP_BUILD_TIMESTAMP || 0);
  const cacheVersion = String(import.meta.env.VITE_APP_CACHE_VERSION || '');
  if (!Number.isFinite(buildTimestamp) || buildTimestamp <= 0 || !cacheVersion) return null;

  return {
    version: String(import.meta.env.VITE_APP_VERSION || ''),
    cacheVersion,
    gitHash: String(import.meta.env.VITE_APP_GIT_HASH || ''),
    buildTime: String(import.meta.env.VITE_APP_BUILD_TIME || ''),
    buildTimestamp,
  };
}

interface UseVersionCheckOptions {
  /** 輪詢間隔（毫秒），預設 15 分鐘 */
  intervalMs?: number;
  /** 是否在分頁可見時啟動輪詢，預設 true（背景分頁不浪費請求） */
  onlyWhenVisible?: boolean;
}

interface UseVersionCheckReturn {
  /** 目前網站的建置版本（第一次 fetch 到就固定，用來做新舊比對） */
  localVersion: VersionInfo | null;
  /** 最新偵測到的版本 */
  latestVersion: VersionInfo | null;
  /** 是否偵測到新版（latestVersion.buildTimestamp > localVersion.buildTimestamp） */
  hasNewVersion: boolean;
  /** 手動觸發一次檢查 */
  checkNow: () => Promise<void>;
}

async function fetchVersion(): Promise<VersionInfo | null> {
  try {
    // 強制 no-store 避免瀏覽器或 SW 快取 version.json
    const url = `${import.meta.env.BASE_URL}version.json?t=${Date.now()}`;
    const res = await fetch(url, { cache: 'no-store' });
    if (res.status === 429) noteUpdateCheckLimited(res.headers.get('Retry-After'));
    if (!res.ok) return null;
    return (await res.json()) as VersionInfo;
  } catch (err) {
    // 手機切 App、收訊不穩時單次請求會被中止（iOS 是 "Load failed"），下一輪檢查會自己恢復，不需要告警
    if (isAbortedRequestError(err)) {
      console.info('[useVersionCheck] 暫時連不上網路，稍後自動重試');
      return null;
    }
    console.warn('[useVersionCheck] 無法取得 version.json:', err);
    return null;
  }
}

// 首頁有三處、工具頁有兩處同時使用這個 hook：全站共用同一份檢查，不各自詢問伺服器
let sharedFetchVersion = shareCheck(fetchVersion);

export function resetSharedVersionCheckForTests(): void {
  sharedFetchVersion = shareCheck(fetchVersion);
}

export function useVersionCheck(options: UseVersionCheckOptions = {}): UseVersionCheckReturn {
  const { intervalMs = 3 * 60 * 1000, onlyWhenVisible = true } = options;

  const [localVersion, setLocalVersion] = useState<VersionInfo | null>(() => getBundledVersionInfo());
  const [latestVersion, setLatestVersion] = useState<VersionInfo | null>(null);
  const [hasNewVersion, setHasNewVersion] = useState(false);

  const localVersionRef = useRef<VersionInfo | null>(null);
  localVersionRef.current = localVersion;

  const check = async () => {
    const data = await sharedFetchVersion();
    if (!data) return;

    // 第一次取得 → 記錄為 local baseline
    if (!localVersionRef.current) {
      setLocalVersion(data);
      setLatestVersion(data);
      return;
    }

    setLatestVersion(data);

    // 比對 buildTimestamp（數值比對最可靠，避免 semver 字串比對邊界）
    if (data.buildTimestamp > localVersionRef.current.buildTimestamp) {
      setHasNewVersion(true);
      console.log(
        '[useVersionCheck] 🆕 偵測到新版本！',
        `本地 ${localVersionRef.current.cacheVersion} → 線上 ${data.cacheVersion}`
      );
    }
  };

  useEffect(() => {
    // Mount 時先拿一次當 baseline
    check();

    let intervalId: number | undefined;

    const startPolling = () => {
      if (intervalId !== undefined) return;
      intervalId = window.setInterval(check, intervalMs);
    };

    const stopPolling = () => {
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
        intervalId = undefined;
      }
    };

    const handleFocus = () => {
      if (!document.hidden) check();
    };
    window.addEventListener('focus', handleFocus);

    if (onlyWhenVisible) {
      // 只有分頁可見時才輪詢，節省資源
      const handleVisibilityChange = () => {
        if (document.hidden) {
          stopPolling();
        } else {
          // 回到前台立即檢查一次，再啟動週期輪詢
          check();
          startPolling();
        }
      };
      document.addEventListener('visibilitychange', handleVisibilityChange);
      if (!document.hidden) startPolling();

      return () => {
        window.removeEventListener('focus', handleFocus);
        document.removeEventListener('visibilitychange', handleVisibilityChange);
        stopPolling();
      };
    }

    startPolling();
    return () => {
      window.removeEventListener('focus', handleFocus);
      stopPolling();
    };
  }, [intervalMs, onlyWhenVisible]);

  return { localVersion, latestVersion, hasNewVersion, checkNow: check };
}
