/** 初始化失敗後至少隔這麼久才再試，與 App Check SDK 自動重試的最短間隔相同。 */
export const INITIALIZATION_RETRY_MS = 30_000;

/**
 * 初始化共享；每次請求仍驗證目前 token（SDK 會重用未過期快取）。
 * 初始化本身失敗（例如斷線時載不到程式檔或 reCAPTCHA）不能永久沿用，退避後由下一次請求重試；
 * 已初始化後的 403／節流由 SDK 自行退避，這裡不另外重試。
 */
export function createAppCheckReadiness(
  bootstrap: () => Promise<() => Promise<string>>,
  engagement: Promise<void>,
) {
  let initialization: ReturnType<typeof bootstrap> | null = null;
  let retryAt = 0;
  let reportedFailure = false;
  const initialize = () => {
    if (initialization) return initialization;
    if (Date.now() < retryAt) return Promise.reject(new Error('App Check 初始化退避中'));
    const attempt = Promise.resolve().then(bootstrap);
    initialization = attempt;
    attempt.catch(() => {
      initialization = null;
      retryAt = Date.now() + INITIALIZATION_RETRY_MS;
    });
    return attempt;
  };
  return async (maxWaitMs = 10000): Promise<boolean> => {
    await engagement;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const tokenReady = initialize().then(getToken => getToken()).then(token => Boolean(token)).catch(() => {
      if (!reportedFailure) {
        reportedFailure = true;
        console.info('[App Check] 尚未取得有效驗證，暫不傳送受保護的統計。');
      }
      return false;
    });
    try {
      return await Promise.race([tokenReady, new Promise<boolean>(resolve => {
        timer = setTimeout(() => resolve(false), maxWaitMs);
      })]);
    } finally {
      if (timer !== undefined) clearTimeout(timer);
    }
  };
}
