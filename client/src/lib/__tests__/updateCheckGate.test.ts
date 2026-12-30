import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  isUpdateCheckPaused, noteUpdateCheckLimited, resetUpdateCheckGateForTests, shareCheck, takePersistentLimitReport,
} from '../updateCheckGate';

const MINUTE = 60_000;

/**
 * 2026-12-30 JAVASCRIPT-REACT-55：GitHub Pages 對更新檢查回 429。
 * 當時同一頁切回前景會在幾毫秒內送出 4 筆 version.json，被限流後也照原本的節奏繼續問。
 */
describe('更新檢查的合併、節流與退避', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(crypto, 'getRandomValues').mockImplementation((bytes) => bytes); // 全為 0：不加隨機等待
    resetUpdateCheckGateForTests();
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    resetUpdateCheckGateForTests();
  });

  it('同時觸發只送一次；成功後 30 秒內沿用結果，之後才再問', async () => {
    const run = vi.fn(async () => 'v1');
    const check = shareCheck(run);
    expect(await Promise.all([check(), check(), check(), check()])).toEqual(['v1', 'v1', 'v1', 'v1']);
    expect(run).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(29_000);
    expect(await check()).toBe('v1');
    expect(run).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(2_000);
    await check();
    expect(run).toHaveBeenCalledTimes(2);
  });

  it('一般斷線不沿用、不退避：網路恢復後可以馬上再檢查', async () => {
    const run = vi.fn<() => Promise<string | null>>().mockResolvedValueOnce(null).mockResolvedValueOnce('v2');
    const check = shareCheck(run);
    expect(await check()).toBeNull();
    expect(await check()).toBe('v2');
  });

  it('被限流後先停 5 分鐘，連續被限流依序加長到 10、20、最多 30 分鐘', () => {
    for (const minutes of [5, 10, 20, 30, 30]) {
      noteUpdateCheckLimited();
      vi.advanceTimersByTime(minutes * MINUTE - 1_000);
      expect(isUpdateCheckPaused()).toBe(true);
      vi.advanceTimersByTime(2_000);
      expect(isUpdateCheckPaused()).toBe(false);
    }
  });

  it('同一輪 version.json 與 sw.js 都被限流只算一次，不會把等待時間加倍', () => {
    noteUpdateCheckLimited();
    noteUpdateCheckLimited();
    vi.advanceTimersByTime(5 * MINUTE + 1_000);
    expect(isUpdateCheckPaused()).toBe(false);
  });

  it('伺服器有給 Retry-After（秒數或日期）就照它等，但最多 60 分鐘', () => {
    noteUpdateCheckLimited('900');
    vi.advanceTimersByTime(14 * MINUTE);
    expect(isUpdateCheckPaused()).toBe(true);
    vi.advanceTimersByTime(2 * MINUTE);
    expect(isUpdateCheckPaused()).toBe(false);

    resetUpdateCheckGateForTests();
    noteUpdateCheckLimited(new Date(Date.now() + 12 * MINUTE).toUTCString());
    vi.advanceTimersByTime(11 * MINUTE);
    expect(isUpdateCheckPaused()).toBe(true);

    resetUpdateCheckGateForTests();
    noteUpdateCheckLimited('999999');
    vi.advanceTimersByTime(61 * MINUTE);
    expect(isUpdateCheckPaused()).toBe(false);
  });

  it('等待期間不送請求；時間到且成功後恢復原本節奏', async () => {
    const run = vi.fn(async () => 'ok');
    const check = shareCheck(run);
    noteUpdateCheckLimited();
    expect(await check()).toBeNull();
    expect(run).not.toHaveBeenCalled();
    vi.advanceTimersByTime(5 * MINUTE + 1_000);
    expect(await check()).toBe('ok');
    // 成功後重新計算：下一次被限流又從 5 分鐘開始
    noteUpdateCheckLimited();
    vi.advanceTimersByTime(5 * MINUTE + 1_000);
    expect(isUpdateCheckPaused()).toBe(false);
  });

  it('連續 3 輪都被限流才需要回報，而且同一頁只報一次', () => {
    for (const expected of [false, false, true, false]) {
      noteUpdateCheckLimited();
      expect(takePersistentLimitReport()).toBe(expected);
      vi.advanceTimersByTime(61 * MINUTE);
    }
  });
});
