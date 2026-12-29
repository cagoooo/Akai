import { afterEach, describe, expect, it, vi } from 'vitest';
import { createAppCheckReadiness, INITIALIZATION_RETRY_MS } from '../appCheckReadiness';

afterEach(() => vi.useRealTimers());
describe('App Check 就緒條件', () => {
  it('首次互動前不啟動驗證，初始化共享但每次會確認有效 token', async () => {
    let engage!: () => void;
    const interaction = new Promise<void>(resolve => { engage = resolve; });
    const token = vi.fn().mockResolvedValue('valid-token');
    const bootstrap = vi.fn().mockResolvedValue(token);
    const ready = createAppCheckReadiness(bootstrap, interaction);
    const first = ready();
    expect(bootstrap).not.toHaveBeenCalled();
    engage();
    expect(await first).toBe(true);
    expect(await ready()).toBe(true);
    expect(bootstrap).toHaveBeenCalledTimes(1);
    expect(token).toHaveBeenCalledTimes(2);
    token.mockRejectedValue(new Error('expired token'));
    expect(await ready()).toBe(false);
  });
  it('初始化失敗或空 token 都不能當成已通過', async () => {
    const failed = createAppCheckReadiness(async () => { throw new Error('blocked'); }, Promise.resolve());
    expect(await failed()).toBe(false);
    const empty = createAppCheckReadiness(async () => async () => '', Promise.resolve());
    expect(await empty()).toBe(false);
  });
  it('等待逾時回傳未就緒，成功時清除 timeout', async () => {
    vi.useFakeTimers();
    const ready = createAppCheckReadiness(async () => async () => new Promise<string>(() => {}), Promise.resolve());
    const result = ready(100);
    await vi.advanceTimersByTimeAsync(100);
    expect(await result).toBe(false);
    const immediate = createAppCheckReadiness(async () => async () => 'valid', Promise.resolve());
    expect(await immediate()).toBe(true);
    expect(vi.getTimerCount()).toBe(0);
  });
  it('初始化失敗不永久沿用：退避期間不重試，之後可恢復且不重複初始化', async () => {
    vi.useFakeTimers();
    const bootstrap = vi.fn<() => Promise<() => Promise<string>>>()
      .mockRejectedValueOnce(new Error('暫時斷線')).mockResolvedValue(async () => 'valid');
    const ready = createAppCheckReadiness(bootstrap, Promise.resolve());
    expect(await Promise.all([ready(), ready()])).toEqual([false, false]);
    expect(await ready()).toBe(false);
    await vi.advanceTimersByTimeAsync(INITIALIZATION_RETRY_MS - 1);
    expect(await ready()).toBe(false);
    expect(bootstrap).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(1);
    expect(await Promise.all([ready(), ready()])).toEqual([true, true]);
    expect(await ready()).toBe(true);
    expect(bootstrap).toHaveBeenCalledTimes(2);
  });
  it('已初始化後被拒或節流：交給 SDK 退避，不重新初始化', async () => {
    const token = vi.fn().mockRejectedValue(new Error('appCheck/throttled'));
    const bootstrap = vi.fn().mockResolvedValue(token);
    const ready = createAppCheckReadiness(bootstrap, Promise.resolve());
    expect(await ready()).toBe(false);
    expect(await ready()).toBe(false);
    token.mockResolvedValue('valid');
    expect(await ready()).toBe(true);
    expect(bootstrap).toHaveBeenCalledTimes(1);
  });
});
