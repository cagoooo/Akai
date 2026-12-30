import { afterEach, describe, expect, it, vi } from 'vitest';
import { isServiceWorkerScriptFetchFailure, reportServiceWorkerRegistrationFailure, reportServiceWorkerUpdateFailure } from '../swUpdateDiagnostics';
import { isUpdateCheckPaused, resetUpdateCheckGateForTests } from '../updateCheckGate';

const SCOPE = "('https://cagoooo.github.io/Akai/') with script ('https://cagoooo.github.io/Akai/sw.js')";
const swError = (reason: string) => new TypeError(`Failed to update a ServiceWorker for scope ${SCOPE}: ${reason}`);
const response = (ok: boolean) => ({ ok } as Response);

describe('Service Worker 更新檢查失敗的回報', () => {
  afterEach(() => { vi.restoreAllMocks(); resetUpdateCheckGateForTests(); });

  it('第一次註冊抓不到 sw.js（503）：先探測伺服器，正常就不回報（2026-11-21 JAVASCRIPT-REACT-2Z）', async () => {
    const register = new TypeError(`Failed to register a ServiceWorker for scope ${SCOPE}: A bad HTTP response code (503) was received when fetching the script.`);
    expect(isServiceWorkerScriptFetchFailure(register)).toBe(true);
    // 註冊時腳本本身有問題（MIME 錯誤）照常視為真錯誤
    expect(isServiceWorkerScriptFetchFailure(new TypeError(`Failed to register a ServiceWorker for scope ${SCOPE}: The script has an unsupported MIME type ('text/html').`))).toBe(false);

    const report = vi.fn();
    vi.spyOn(console, 'info').mockImplementation(() => {});
    await reportServiceWorkerRegistrationFailure(register, { fetchImpl: vi.fn().mockResolvedValue(response(true)), report });
    await reportServiceWorkerRegistrationFailure(register, { fetchImpl: vi.fn().mockRejectedValue(new TypeError('Failed to fetch')), report });
    expect(report).not.toHaveBeenCalled();
    // 伺服器真的回錯 → 用「註冊失敗」的字樣回報
    await reportServiceWorkerRegistrationFailure(register, { fetchImpl: vi.fn().mockResolvedValue(response(false)), report });
    expect(report).toHaveBeenCalledWith('Service Worker 註冊失敗：', register, 'warn');
  });

  it('只辨識「抓不到 sw.js」類的失敗，腳本本身有問題的照常視為真錯誤', () => {
    // 2026-10-12 告警：高雄的 Chrome 單次更新檢查回 Not found，之後伺服器正常
    expect(isServiceWorkerScriptFetchFailure(swError('Not found'))).toBe(true);
    expect(isServiceWorkerScriptFetchFailure(swError('A bad HTTP response code (503) was received when fetching the script.'))).toBe(true);
    expect(isServiceWorkerScriptFetchFailure(swError('An unknown error occurred when fetching the script.'))).toBe(true);

    expect(isServiceWorkerScriptFetchFailure(swError('ServiceWorker script evaluation failed'))).toBe(false);
    expect(isServiceWorkerScriptFetchFailure(swError('The script has an unsupported MIME type (\'text/html\').'))).toBe(false);
    expect(isServiceWorkerScriptFetchFailure(new TypeError('Failed to fetch'))).toBe(false);
    expect(isServiceWorkerScriptFetchFailure(new Error('offline'))).toBe(false);
    expect(isServiceWorkerScriptFetchFailure('Not found')).toBe(false);
  });

  it('同一句話以 TypeError 丟出也先探測伺服器（2026-12-09 JAVASCRIPT-REACT-1X）', async () => {
    const failure = new TypeError('Script https://cagoooo.github.io/Akai/sw.js load failed');
    expect(isServiceWorkerScriptFetchFailure(failure)).toBe(true);
    expect(isServiceWorkerScriptFetchFailure(new TypeError('Script https://evil.example/other.js load failed'))).toBe(false);

    const report = vi.fn();
    vi.spyOn(console, 'info').mockImplementation(() => {});
    await reportServiceWorkerUpdateFailure(failure, { fetchImpl: vi.fn().mockResolvedValue(response(true)), report });
    expect(report).not.toHaveBeenCalled();
    await reportServiceWorkerUpdateFailure(failure, { fetchImpl: vi.fn().mockResolvedValue(response(false)), report });
    expect(report).toHaveBeenCalledWith('[PWA] 更新檢查失敗：', failure, 'warn');
  });

  it('Safari／iOS 抓不到 sw.js 的 SecurityError 也先探測伺服器（2026-10-17 JAVASCRIPT-REACT-16）', async () => {
    const webkit = new DOMException('Script https://cagoooo.github.io/Akai/sw.js load failed', 'SecurityError');
    expect(isServiceWorkerScriptFetchFailure(webkit)).toBe(true);
    expect(isServiceWorkerScriptFetchFailure(new DOMException('Script https://evil.example/other.js load failed', 'SecurityError'))).toBe(false);
    expect(isServiceWorkerScriptFetchFailure(new DOMException('The operation is insecure.', 'SecurityError'))).toBe(false);

    const report = vi.fn();
    vi.spyOn(console, 'info').mockImplementation(() => {});
    await reportServiceWorkerUpdateFailure(webkit, { fetchImpl: vi.fn().mockResolvedValue(response(true)), report });
    expect(report).not.toHaveBeenCalled();
    await reportServiceWorkerUpdateFailure(webkit, { fetchImpl: vi.fn().mockResolvedValue(response(false)), report });
    expect(report).toHaveBeenCalledWith('[PWA] 更新檢查失敗：', webkit, 'warn');
  });

  it('Safari 連不上網路時的「Internal error」也先探測伺服器（2026-11-17 JAVASCRIPT-REACT-2H）', async () => {
    const webkit = new TypeError('Internal error');
    expect(isServiceWorkerScriptFetchFailure(webkit)).toBe(true);
    expect(isServiceWorkerScriptFetchFailure(new TypeError('Internal error: something else'))).toBe(false);
    expect(isServiceWorkerScriptFetchFailure(new Error('Internal error'))).toBe(false);

    const report = vi.fn();
    vi.spyOn(console, 'info').mockImplementation(() => {});
    // 當下連不上（2H 實際情況）→ 不回報
    await reportServiceWorkerUpdateFailure(webkit, { fetchImpl: vi.fn().mockRejectedValue(new TypeError('Load failed')), report });
    // 伺服器正常 → 不回報
    await reportServiceWorkerUpdateFailure(webkit, { fetchImpl: vi.fn().mockResolvedValue(response(true)), report });
    expect(report).not.toHaveBeenCalled();
    // 伺服器真的回錯 → 照常回報
    await reportServiceWorkerUpdateFailure(webkit, { fetchImpl: vi.fn().mockResolvedValue(response(false)), report });
    expect(report).toHaveBeenCalledWith('[PWA] 更新檢查失敗：', webkit, 'warn');
  });

  it('伺服器上的 sw.js 正常：視為暫時失敗，不回報', async () => {
    const report = vi.fn();
    const fetchImpl = vi.fn().mockResolvedValue(response(true));
    const info = vi.spyOn(console, 'info').mockImplementation(() => {});

    await reportServiceWorkerUpdateFailure(swError('Not found'), { swUrl: '/Akai/sw.js', fetchImpl, report });

    expect(fetchImpl).toHaveBeenCalledWith('/Akai/sw.js', { method: 'HEAD', cache: 'no-store' });
    expect(report).not.toHaveBeenCalled();
    expect(info).toHaveBeenCalledTimes(1);
  });

  it('連不上伺服器：是訪客的網路問題，不回報', async () => {
    const report = vi.fn();
    const fetchImpl = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));
    vi.spyOn(console, 'info').mockImplementation(() => {});

    await reportServiceWorkerUpdateFailure(swError('An unknown error occurred when fetching the script.'), { fetchImpl, report });

    expect(report).not.toHaveBeenCalled();
  });

  it('伺服器確實回 404 或 5xx：sw.js 可能真的不見了，照常回報', async () => {
    const error = swError('Not found');
    const report = vi.fn();
    const fetchImpl = vi.fn().mockResolvedValue(response(false));

    await reportServiceWorkerUpdateFailure(error, { fetchImpl, report });

    expect(report).toHaveBeenCalledWith('[PWA] 更新檢查失敗：', error, 'warn');
  });

  it('其他錯誤不探測、直接照常回報', async () => {
    const report = vi.fn();
    const fetchImpl = vi.fn();
    const error = swError('ServiceWorker script evaluation failed');

    await reportServiceWorkerUpdateFailure(error, { fetchImpl, report });

    expect(fetchImpl).not.toHaveBeenCalled();
    expect(report).toHaveBeenCalledWith('[PWA] 更新檢查失敗：', error, 'warn');
  });

  it('Safari 註冊裡沒有 worker（newestWorker is null）：不探測、不回報', async () => {
    // 2026-10-13 告警：iPhone Safari 的 registration.update() 丟 InvalidStateError
    const report = vi.fn();
    const fetchImpl = vi.fn();
    const info = vi.spyOn(console, 'info').mockImplementation(() => {});

    await reportServiceWorkerUpdateFailure(new DOMException('newestWorker is null', 'InvalidStateError'), { fetchImpl, report });

    expect(fetchImpl).not.toHaveBeenCalled();
    expect(report).not.toHaveBeenCalled();
    expect(info).toHaveBeenCalledTimes(1);
  });

  it('伺服器回 429（流量限制）：不再多送 HEAD、不當成網站故障，並暫停後續檢查（2026-12-30 JAVASCRIPT-REACT-55）', async () => {
    const report = vi.fn();
    const fetchImpl = vi.fn();
    const info = vi.spyOn(console, 'info').mockImplementation(() => {});
    await reportServiceWorkerUpdateFailure(swError('A bad HTTP response code (429) was received when fetching the script.'), { fetchImpl, report });
    expect(fetchImpl).not.toHaveBeenCalled();
    expect(report).not.toHaveBeenCalled();
    expect(info).toHaveBeenCalledTimes(1);
    expect(isUpdateCheckPaused()).toBe(true);
  });

  it('Safari 的訊息沒有狀態碼：HEAD 探測得到 429 也照限流處理', async () => {
    const report = vi.fn();
    vi.spyOn(console, 'info').mockImplementation(() => {});
    const limited = { ok: false, status: 429, headers: new Headers({ 'Retry-After': '600' }) } as Response;
    await reportServiceWorkerUpdateFailure(new DOMException('Script https://cagoooo.github.io/Akai/sw.js load failed', 'SecurityError'), { fetchImpl: vi.fn().mockResolvedValue(limited), report });
    expect(report).not.toHaveBeenCalled();
    expect(isUpdateCheckPaused()).toBe(true);
  });
});
