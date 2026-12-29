import { afterEach, describe, expect, it, vi } from 'vitest';
import { createErrorLogWriter, ERROR_LOG_RETRY_MS, shouldReportErrorToFirestore } from '../errorReporting';

function setHostname(hostname: string) {
  vi.stubGlobal('location', { ...window.location, hostname });
}

describe('shouldReportErrorToFirestore', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.unstubAllEnvs();
  });

  it('vite dev 模式一律不寫進正式 errorLogs', () => {
    vi.stubEnv('DEV', true);
    setHostname('cagoooo.github.io');
    expect(shouldReportErrorToFirestore()).toBe(false);
  });

  it.each(['localhost', '127.0.0.1', '::1', '0.0.0.0', 'akai.local', 'app.localhost'])(
    '本機 hostname %s 不寫進正式 errorLogs',
    (hostname) => {
      vi.stubEnv('DEV', false);
      setHostname(hostname);
      expect(shouldReportErrorToFirestore()).toBe(false);
    },
  );

  it('正式站照常回報', () => {
    vi.stubEnv('DEV', false);
    setHostname('cagoooo.github.io');
    expect(shouldReportErrorToFirestore()).toBe(true);
  });
});

describe('createErrorLogWriter', () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it('寫入失敗又引發新錯誤時不會無限重寫', async () => {
    const writeErrorLog = createErrorLogWriter();
    let attempts = 0;
    // 模擬本機資料庫壞掉：每次寫入失敗，SDK 都再丟一個未處理錯誤，攔截器又來寫一次
    const onUnhandledRejection = (): Promise<void> =>
      writeErrorLog(async () => {
        attempts += 1;
        if (attempts < 50) setTimeout(() => void onUnhandledRejection(), 0);
        throw new Error("IndexedDB transaction 'createOrUpgrade' failed: AbortError");
      });
    await onUnhandledRejection();
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(attempts).toBe(1);
  });

  it('暫停時間過後恢復寫入，寫入成功時不暫停', async () => {
    vi.useFakeTimers();
    const writeErrorLog = createErrorLogWriter();
    const write = vi.fn<() => Promise<unknown>>().mockRejectedValueOnce(new Error('儲存失敗')).mockResolvedValue(undefined);
    await expect(writeErrorLog(write)).resolves.toBeUndefined();
    await writeErrorLog(write);
    expect(write).toHaveBeenCalledTimes(1);

    vi.advanceTimersByTime(ERROR_LOG_RETRY_MS);
    await writeErrorLog(write);
    await writeErrorLog(write);
    expect(write).toHaveBeenCalledTimes(3);
  });
});
