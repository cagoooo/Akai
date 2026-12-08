import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as randomId from '../randomId';
const mocks = vi.hoisted(() => ({ ready: vi.fn(), auth: vi.fn(), signedOut: vi.fn(() => false), lastSignInError: vi.fn((): unknown => null), callable: vi.fn(), httpsCallable: vi.fn() }));
vi.mock('../userInteraction', () => ({ userInteractionReady: Promise.resolve() }));
vi.mock('@/lib/firebase', () => ({ default: {}, auth: { currentUser: { uid: 'test' } }, waitForAppCheck: mocks.ready }));
vi.mock('@/lib/authService', () => ({ ensureSignedIn: mocks.auth, isSignedOutThisSession: mocks.signedOut, getLastAnonymousSignInError: mocks.lastSignInError }));
vi.mock('firebase/functions', () => ({ getFunctions: vi.fn(() => ({})), httpsCallable: mocks.httpsCallable }));
import { invokePublicAnalytics, TOKEN_UNAVAILABLE_CODE } from '../publicAnalyticsService';
afterEach(() => vi.restoreAllMocks());

describe('統計送出前的驗證', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mocks.ready.mockResolvedValue(true);
    mocks.auth.mockResolvedValue({ uid: 'test' });
    mocks.callable.mockResolvedValue({ data: { ok: true } });
    mocks.httpsCallable.mockReturnValue(mocks.callable);
  });
  it('驗證未通過就不傳送 callable 或建立統計身份', async () => {
    mocks.ready.mockResolvedValue(false);
    expect(await invokePublicAnalytics({ kind: 'visitorCount' })).toBe(false);
    expect(mocks.auth).not.toHaveBeenCalled();
    expect(mocks.httpsCallable).not.toHaveBeenCalled();
  });
  it('有效 token 與身份齊備才送事件，保留去重識別', async () => {
    expect(await invokePublicAnalytics({ kind: 'visitorCount' })).toBe(true);
    expect(mocks.callable).toHaveBeenCalledWith(expect.objectContaining({ kind: 'visitorCount', eventId: expect.any(String) }));
  });
  it('沒有身份仍拒絕送出，不放寬後端認證', async () => {
    mocks.auth.mockResolvedValue(null);
    await expect(invokePublicAnalytics({ kind: 'visitorCount' })).rejects.toThrow('認證尚未就緒');
    expect(mocks.callable).not.toHaveBeenCalled();
  });
  it('匿名登入因為連不上網路才失敗：改丟連線中斷代碼（JAVASCRIPT-REACT-1F 回歸，Mac Safari 點連結離開頁面）', async () => {
    mocks.auth.mockResolvedValue(null);
    mocks.lastSignInError.mockReturnValueOnce(Object.assign(new Error('Firebase: Error (auth/network-request-failed).'), { code: 'auth/network-request-failed' }));
    await expect(invokePublicAnalytics({ kind: 'visitorCount' })).rejects.toMatchObject({ code: TOKEN_UNAVAILABLE_CODE });
    expect(mocks.callable).not.toHaveBeenCalled();
  });
  it('匿名登入因為其他原因失敗（例如匿名登入被關掉）：照常回報認證尚未就緒', async () => {
    mocks.auth.mockResolvedValue(null);
    mocks.lastSignInError.mockReturnValueOnce(Object.assign(new Error('Firebase: Error (auth/operation-not-allowed).'), { code: 'auth/operation-not-allowed' }));
    await expect(invokePublicAnalytics({ kind: 'visitorCount' })).rejects.toThrow('認證尚未就緒');
  });
  it('訪客本次主動登出時略過統計、不當成錯誤', async () => {
    mocks.auth.mockResolvedValue(null);
    mocks.signedOut.mockReturnValueOnce(true);
    expect(await invokePublicAnalytics({ kind: 'visitorCount' })).toBe(false);
    expect(mocks.callable).not.toHaveBeenCalled();
  });
  it('無系統亂數時明確停止送出，不使用可預測去重ID', async () => {
    vi.spyOn(randomId, 'createSecureRandomId').mockReturnValue(null);
    const warning = vi.spyOn(console, 'warn').mockImplementation(() => {});
    expect(await invokePublicAnalytics({ kind: 'visitorCount' })).toBe(false);
    expect(mocks.callable).not.toHaveBeenCalled();
    expect(warning).toHaveBeenCalledWith('無法產生安全事件識別碼，本次雲端統計未送出。');
  });
  const unauthenticated = () => Object.assign(new Error('authentication required'), { code: 'functions/unauthenticated' });
  it('網路剛恢復、換不到登入權杖而被後端當成未登入：改丟連線中斷代碼（JAVASCRIPT-REACT-2C）', async () => {
    mocks.auth.mockResolvedValue({ uid: 'test', getIdToken: vi.fn().mockRejectedValue(new Error('network-request-failed')) });
    mocks.callable.mockRejectedValue(unauthenticated());
    await expect(invokePublicAnalytics({ kind: 'visitorCount' })).rejects.toMatchObject({ code: TOKEN_UNAVAILABLE_CODE });
  });
  it('被拒後刷新權杖並以同一事件識別碼重試一次', async () => {
    const refresh = vi.fn().mockResolvedValue('token');
    mocks.auth.mockResolvedValue({ uid: 'test', getIdToken: refresh });
    mocks.callable.mockRejectedValueOnce(unauthenticated()).mockResolvedValueOnce({ data: { ok: true } });
    await expect(invokePublicAnalytics({ kind: 'visitorCount' })).resolves.toBe(true);
    expect(refresh).toHaveBeenCalledWith(true);
    expect(mocks.callable).toHaveBeenCalledTimes(2);
    expect(mocks.callable.mock.calls[0][0]).toEqual(mocks.callable.mock.calls[1][0]);
  });
  it('拿得到權杖卻仍被當成未登入：照原錯誤回報，不掩蓋真問題', async () => {
    mocks.auth.mockResolvedValue({ uid: 'test', getIdToken: vi.fn().mockResolvedValue('token') });
    mocks.callable.mockRejectedValue(unauthenticated());
    await expect(invokePublicAnalytics({ kind: 'visitorCount' })).rejects.toMatchObject({ code: 'functions/unauthenticated' });
    expect(mocks.callable).toHaveBeenCalledTimes(2);
  });
  it('刷新期間身分改變：不重送、安靜略過（JAVASCRIPT-REACT-42）', async () => {
    mocks.auth.mockResolvedValue({ uid: 'other-user', getIdToken: vi.fn().mockResolvedValue('token') });
    mocks.callable.mockRejectedValue(unauthenticated());
    const info = vi.spyOn(console, 'info').mockImplementation(() => {});
    await expect(invokePublicAnalytics({ kind: 'visitorCount' })).resolves.toBe(false);
    expect(mocks.callable).toHaveBeenCalledTimes(1);
    expect(info).toHaveBeenCalledWith('登入身分已改變，本次雲端統計未送出。');
  });
  it('刷新期間主動登出時不重送、安靜略過', async () => {
    mocks.auth.mockResolvedValue({ uid: 'test', getIdToken: vi.fn().mockResolvedValue('token') });
    mocks.signedOut.mockReturnValue(true);
    mocks.callable.mockRejectedValue(unauthenticated());
    vi.spyOn(console, 'info').mockImplementation(() => {});
    await expect(invokePublicAnalytics({ kind: 'visitorCount' })).resolves.toBe(false);
    expect(mocks.callable).toHaveBeenCalledTimes(1);
    mocks.signedOut.mockReturnValue(false);
  });
});
