import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { resetUpdateCheckGateForTests } from '@/lib/updateCheckGate';
import { getBundledVersionInfo, resetSharedVersionCheckForTests, useVersionCheck } from '../useVersionCheck';

describe('useVersionCheck', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    resetSharedVersionCheckForTests();
    resetUpdateCheckGateForTests();
  });

  it('以目前 bundle 版本為基準，線上時間戳較新時立即標記更新', async () => {
    const bundled = getBundledVersionInfo();
    expect(bundled).not.toBeNull();

    const latest = {
      ...bundled!,
      cacheVersion: `${bundled!.cacheVersion}-new`,
      buildTimestamp: bundled!.buildTimestamp + 1_000,
    };
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: vi.fn().mockResolvedValue(latest),
    });
    vi.stubGlobal('fetch', fetchMock);

    const { result, unmount } = renderHook(() => useVersionCheck({ intervalMs: 60_000 }));

    await waitFor(() => expect(result.current.hasNewVersion).toBe(true));
    expect(result.current.localVersion?.cacheVersion).toBe(bundled!.cacheVersion);
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('version.json?t='),
      { cache: 'no-store' },
    );
    unmount();
  });

  it('網路暫時中斷（iOS Load failed）只記 info，不送 warn 告警', async () => {
    // 2026-10-13 告警：iPhone Chrome 單次抓 version.json 失敗
    const fetchMock = vi.fn().mockRejectedValue(new TypeError('Load failed'));
    vi.stubGlobal('fetch', fetchMock);
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const info = vi.spyOn(console, 'info').mockImplementation(() => {});

    const { unmount } = renderHook(() => useVersionCheck({ intervalMs: 60_000 }));

    await waitFor(() => expect(info).toHaveBeenCalledWith('[useVersionCheck] 暫時連不上網路，稍後自動重試'));
    expect(warn).not.toHaveBeenCalledWith('[useVersionCheck] 無法取得 version.json:', expect.anything());
    unmount();
  });

  // 2026-12-30 JAVASCRIPT-REACT-55：工具頁有兩處、首頁有三處使用這個 hook，切回分頁時各自重複詢問
  function returnToTab() {
    document.dispatchEvent(new Event('visibilitychange'));
    window.dispatchEvent(new Event('focus'));
  }

  it('同一頁多處使用、切回分頁同時觸發多個事件，只送出一筆請求', async () => {
    const bundled = getBundledVersionInfo()!;
    const fetchMock = vi.fn().mockImplementation(async () => ({ ok: true, status: 200, json: async () => bundled }));
    vi.stubGlobal('fetch', fetchMock);
    const first = renderHook(() => useVersionCheck({ intervalMs: 180_000 }));
    const second = renderHook(() => useVersionCheck({ intervalMs: 3_600_000 }));
    await waitFor(() => expect(first.result.current.latestVersion).not.toBeNull());
    await waitFor(() => expect(second.result.current.latestVersion).not.toBeNull());
    await act(async () => { returnToTab(); });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    first.unmount();
    second.unmount();
  });

  it('伺服器回 429 後，切回分頁不再送請求，也不誤報有新版', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: false, status: 429, headers: new Headers() });
    vi.stubGlobal('fetch', fetchMock);
    const { result, unmount } = renderHook(() => useVersionCheck({ intervalMs: 180_000 }));
    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));
    await act(async () => {});
    await act(async () => { returnToTab(); });
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(result.current.hasNewVersion).toBe(false);
    expect(result.current.localVersion).not.toBeNull();
    unmount();
  });
});
