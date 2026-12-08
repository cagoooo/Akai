/** 公開分析事件統一走受控 callable，client 不直接寫統計集合。 */
import { createSecureRandomId } from './randomId';
import { userInteractionReady } from './userInteraction';

/**
 * 網路剛斷又恢復時，Auth 換新權杖會失敗，callable 就不帶權杖送出、後端回 unauthenticated
 * （2026-11-14 JAVASCRIPT-REACT-2C：離線約 30 秒，「Error getting token result」後 recordPublicAnalytics 回 401）。
 * 此時改丟這個代碼，呼叫端歸為「連線中斷」；如能刷新權杖，同一身份可重試一次。
 */
export const TOKEN_UNAVAILABLE_CODE = 'analytics/token-unavailable';

export async function invokePublicAnalytics(payload: Record<string, unknown>): Promise<boolean> {
  await userInteractionReady;
  const firebaseModule = await import('@/lib/firebase');
  if (!await firebaseModule.waitForAppCheck()) return false;
  const { ensureSignedIn, isSignedOutThisSession, getLastAnonymousSignInError } = await import('@/lib/authService');
  const user = await ensureSignedIn();
  // 訪客主動登出後本次不再自動匿名登入，統計照設計略過，不當成錯誤回報
  // （2026-11-03 JAVASCRIPT-REACT-1F：登出後切頁，裝置／來源／地區統計各報一次「認證尚未就緒」）
  if (!user && isSignedOutThisSession()) return false;
  if (!user) {
    // 匿名登入是因為連不上網路才失敗（訪客點連結離開頁面、Safari 中斷進行中的請求、斷網），
    // 改丟連線中斷代碼，呼叫端歸為「這次沒送出」；其他原因（例如匿名登入被關掉）照常回報
    // （2026-11-20 JAVASCRIPT-REACT-1F 回歸：Mac Safari 點搜尋列連結後 20 毫秒內所有請求都沒有回應）
    const signInError = getLastAnonymousSignInError() as { code?: unknown } | null;
    if (signInError?.code === 'auth/network-request-failed') {
      throw Object.assign(new Error('連線中斷，匿名登入沒完成'), { code: TOKEN_UNAVAILABLE_CODE });
    }
    throw new Error('Firebase 認證尚未就緒');
  }

  const { getFunctions, httpsCallable } = await import('firebase/functions');
  const firebaseApp = firebaseModule.default;
  if (!firebaseApp) throw new Error('Firebase 尚未初始化');
  const functions = getFunctions(firebaseApp, 'asia-east1');
  const callable = httpsCallable<Record<string, unknown>, { ok: boolean }>(
    functions,
    'recordPublicAnalytics',
  );
  const eventId = createSecureRandomId();
  if (!eventId) {
    console.warn('無法產生安全事件識別碼，本次雲端統計未送出。');
    return false;
  }
  try {
    await callable({ ...payload, eventId });
  } catch (err) {
    if ((err as { code?: unknown } | null)?.code === 'functions/unauthenticated') {
      const tokenAvailable = await user.getIdToken(true).then(() => true, () => false);
      if (!tokenAvailable) {
        throw Object.assign(new Error('連線中斷，暫時取不到登入權杖'), { code: TOKEN_UNAVAILABLE_CODE });
      }
      // 登出或切換帳號後不可把舊使用者的事件送到新身份；這次照設計略過，不當成錯誤回報
      // （2026-12-08 JAVASCRIPT-REACT-42：iPhone 開頁 3 秒後 IndexedDB 被關閉，請求沒帶身分回 401，身分已變所以沒重送）
      if (isSignedOutThisSession() || firebaseModule.auth?.currentUser?.uid !== user.uid) {
        console.info('登入身分已改變，本次雲端統計未送出。');
        return false;
      }
      // 保留同一 eventId，後端去重；再次失敗時照實向呼叫端回報。
      await callable({ ...payload, eventId });
      return true;
    }
    throw err;
  }
  return true;
}
