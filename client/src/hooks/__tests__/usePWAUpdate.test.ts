import { act, cleanup, renderHook, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { resetUpdateCheckGateForTests } from '@/lib/updateCheckGate';
import { usePWAUpdate } from '../usePWAUpdate';

describe('usePWAUpdate', () => {
  const originalServiceWorker = Object.getOwnPropertyDescriptor(navigator, 'serviceWorker');

  afterEach(() => {
    cleanup();
    if (originalServiceWorker) {
      Object.defineProperty(navigator, 'serviceWorker', originalServiceWorker);
    } else {
      Reflect.deleteProperty(navigator, 'serviceWorker');
    }
    vi.useRealTimers();
    vi.restoreAllMocks();
    resetUpdateCheckGateForTests();
  });

  it('先顯示 waiting 更新，直到 updateApp 才送出 SKIP_WAITING', async () => {
    const waitingWorker = { postMessage: vi.fn() } as unknown as ServiceWorker;
    const registration = {
      waiting: waitingWorker,
      installing: null,
      update: vi.fn().mockResolvedValue(undefined),
    } as unknown as ServiceWorkerRegistration;
    const listeners = new Map<string, EventListener>();
    Object.defineProperty(navigator, 'serviceWorker', {
      configurable: true,
      value: {
        controller: {},
        ready: Promise.resolve(registration),
        getRegistration: vi.fn().mockResolvedValue(registration),
        addEventListener: vi.fn((type: string, listener: EventListener) => listeners.set(type, listener)),
        removeEventListener: vi.fn((type: string) => listeners.delete(type)),
      },
    });

    const { result } = renderHook(() => usePWAUpdate());

    await waitFor(() => expect(result.current.isUpdateAvailable).toBe(true));
    expect(waitingWorker.postMessage).not.toHaveBeenCalled();

    await act(async () => {
      await result.current.updateApp();
    });
    expect(waitingWorker.postMessage).toHaveBeenCalledWith({ type: 'SKIP_WAITING' });
    expect(result.current.isUpdating).toBe(true);
  });

  function mockRegistration(registration: object) {
    Object.defineProperty(navigator, 'serviceWorker', {
      configurable: true,
      value: {
        ready: Promise.resolve(registration),
        getRegistration: vi.fn().mockResolvedValue(registration),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
      },
    });
  }

  it('立即顯示更新中並阻止重複提交；逾時恢復重試', async () => {
    vi.useFakeTimers();
    const postMessage = vi.fn();
    mockRegistration({ waiting: { postMessage }, installing: null });
    const { result } = renderHook(() => usePWAUpdate());
    await act(async () => {});
    let update!: Promise<void>;
    act(() => { update = result.current.updateApp(); });
    expect(result.current.isUpdating).toBe(true);
    expect(postMessage).not.toHaveBeenCalled();
    await act(async () => {
      await result.current.updateApp();
      await vi.advanceTimersByTimeAsync(40);
      await update;
    });
    expect(postMessage).toHaveBeenCalledTimes(1);
    await act(async () => { await vi.advanceTimersByTimeAsync(45000); });
    expect(result.current.isUpdating).toBe(false);
    expect(result.current.updateError).toContain('重試');
    act(() => { update = result.current.updateApp(); });
    expect(result.current.updateError).toBeNull();
    await act(async () => { await vi.advanceTimersByTimeAsync(40); await update; });
    expect(postMessage).toHaveBeenCalledTimes(2);
  });

  it('送出 SKIP_WAITING 後 10 秒仍未換手：連線中就直接重新整理，不再卡在更新中', async () => {
    vi.useFakeTimers();
    const reload = vi.fn();
    const originalLocation = window.location;
    Object.defineProperty(window, 'location', { configurable: true, value: { ...originalLocation, reload } });
    try {
      mockRegistration({ waiting: { postMessage: vi.fn() }, installing: null });
      const { result } = renderHook(() => usePWAUpdate());
      await act(async () => {});
      await act(async () => { const update = result.current.updateApp(); await vi.advanceTimersByTimeAsync(40); await update; });
      expect(reload).not.toHaveBeenCalled();
      await act(async () => { await vi.advanceTimersByTimeAsync(10000); });
      expect(reload).toHaveBeenCalledTimes(1);
    } finally {
      Object.defineProperty(window, 'location', { configurable: true, value: originalLocation });
    }
  });

  it('網頁已是最新版時，背景讓排隊的 Service Worker 接手，不顯示更新提示', async () => {
    const postMessage = vi.fn();
    mockRegistration({ waiting: { postMessage }, installing: null });
    const { result } = renderHook(() => usePWAUpdate());
    await waitFor(() => expect(result.current.isUpdateAvailable).toBe(true));
    act(() => result.current.activateWaitingSilently());
    expect(postMessage).toHaveBeenCalledWith({ type: 'SKIP_WAITING' });
    expect(result.current.isUpdateAvailable).toBe(false);
    expect(result.current.isUpdating).toBe(false);
  });

  it('檢查更新失敗會顯示重試，且不會繼續自動更新', async () => {
    const update = vi.fn().mockRejectedValue(new Error('offline'));
    mockRegistration({ waiting: null, installing: null, update });
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { result } = renderHook(() => usePWAUpdate());
    await act(async () => { await result.current.updateApp(); });
    expect(result.current.isUpdating).toBe(false);
    expect(result.current.updateError).toContain('網路連線');
    expect(update).toHaveBeenCalledTimes(1);
  });

  it('按「立即更新」遇到 429：說明伺服器忙碌、頁面仍可使用，不要求檢查網路', async () => {
    const update = vi.fn().mockRejectedValue(new TypeError(
      "Failed to update a ServiceWorker for scope ('https://cagoooo.github.io/Akai/') with script ('https://cagoooo.github.io/Akai/sw.js'): A bad HTTP response code (429) was received when fetching the script.",
    ));
    mockRegistration({ waiting: null, installing: null, update });
    vi.spyOn(console, 'warn').mockImplementation(() => {});
    const { result } = renderHook(() => usePWAUpdate());
    await act(async () => { await result.current.updateApp(); });
    expect(result.current.isUpdating).toBe(false);
    expect(result.current.updateError).toContain('過幾分鐘再試');
    // 使用者自己按重試不受背景暫停限制
    await act(async () => { await result.current.updateApp(); });
    expect(update).toHaveBeenCalledTimes(2);
  });

  it('切回分頁遇到 429：同時觸發的檢查只送一次，暫停期間不再送、不留警告', async () => {
    const update = vi.fn().mockRejectedValue(new TypeError(
      "Failed to update a ServiceWorker for scope ('https://cagoooo.github.io/Akai/') with script ('https://cagoooo.github.io/Akai/sw.js'): A bad HTTP response code (429) was received when fetching the script.",
    ));
    mockRegistration({ waiting: null, installing: null, update });
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.spyOn(console, 'info').mockImplementation(() => {});
    renderHook(() => usePWAUpdate());
    await act(async () => {});
    for (let i = 0; i < 3; i += 1) {
      await act(async () => {
        document.dispatchEvent(new Event('visibilitychange'));
        window.dispatchEvent(new Event('focus'));
      });
    }
    expect(update).toHaveBeenCalledTimes(1);
    expect(warn).not.toHaveBeenCalled();
  });

  describe('背景更新檢查（回到分頁時）抓不到 sw.js', () => {
    const notFound = () => new TypeError(
      "Failed to update a ServiceWorker for scope ('https://cagoooo.github.io/Akai/') with script ('https://cagoooo.github.io/Akai/sw.js'): Not found",
    );

    async function focusWithUpdateFailure(headOk: boolean) {
      const update = vi.fn().mockRejectedValue(notFound());
      mockRegistration({ waiting: null, installing: null, update });
      const fetchMock = vi.fn().mockResolvedValue({ ok: headOk } as Response);
      vi.stubGlobal('fetch', fetchMock);
      const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
      const info = vi.spyOn(console, 'info').mockImplementation(() => {});
      renderHook(() => usePWAUpdate());
      await act(async () => {}); // 等 serviceWorker.ready 把 registration 放進 ref
      await act(async () => { window.dispatchEvent(new Event('focus')); });
      await waitFor(() => expect(update).toHaveBeenCalled());
      await waitFor(() => expect(fetchMock).toHaveBeenCalled());
      return { warn, info, fetchMock };
    }

    afterEach(() => vi.unstubAllGlobals());

    it('伺服器的 sw.js 正常：視為暫時失敗，不留下警告', async () => {
      const { warn, info, fetchMock } = await focusWithUpdateFailure(true);
      expect(fetchMock).toHaveBeenCalledWith(expect.stringMatching(/sw\.js$/), { method: 'HEAD', cache: 'no-store' });
      await waitFor(() => expect(info).toHaveBeenCalled());
      expect(warn).not.toHaveBeenCalledWith('[PWA] 更新檢查失敗：', expect.anything());
    });

    it('伺服器確實回 404：照常留下警告', async () => {
      const { warn } = await focusWithUpdateFailure(false);
      await waitFor(() => expect(warn).toHaveBeenCalledWith('[PWA] 更新檢查失敗：', expect.anything()));
    });
  });

  it('逾時後忽略遲到的更新結果，卸載時清除計時器', async () => {
    vi.useFakeTimers();
    let resolve!: () => void;
    const postMessage = vi.fn();
    const registration = { waiting: null as null | { postMessage: typeof postMessage }, installing: null,
      update: () => new Promise<void>((done) => { resolve = done; }) };
    mockRegistration(registration);
    const { result, unmount } = renderHook(() => usePWAUpdate());
    await act(async () => {});
    let update!: Promise<void>;
    act(() => { update = result.current.updateApp(); });
    await act(async () => { await vi.advanceTimersByTimeAsync(45001); });
    registration.waiting = { postMessage };
    await act(async () => { resolve(); await update; });
    expect(postMessage).not.toHaveBeenCalled();
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
});
