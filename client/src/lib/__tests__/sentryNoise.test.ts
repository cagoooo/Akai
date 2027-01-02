import { describe, expect, it } from 'vitest';
import {
  createAppCheckLockClassifier,
  createAppCheckRecaptchaErrorClassifier,
  createAppCheckRetryFailingClassifier,
  createBrowserStorageLostClassifier,
  createTranslatedDomDesyncClassifier,
  isPageTranslated,
  createFirestoreStreamAbortClassifier,
  createUnhandledFetchAbortClassifier,
  createUnreliableNetworkTracker,
  isAbortedRequestError,
  isAppCheckRejection,
  isAppCheckShortRetry,
  isAutomatedBrowser,
  isFrozenErrorSandbox,
  isInAppBrowserInjectedError,
  createFirestoreAssertionClassifier,
  isEarlyInAppBrowserInjectedError,
  isBrowserStorageLost,
  isCefSharpBridgeRejection,
  isEmptyRejectionReason,
  isRecaptchaScriptTimeout,
  isInjectedUserScriptError,
  isRecoverableClientNoise,
  isThirdPartyFetchWrapperLog,
  isUnhandledNetworkRejection,
} from '../sentry';

const consoleEvent = (message: string) => ({ logger: 'console', level: 'error' as const, message });
const exceptionEvent = (type: string, value: string) => ({ level: 'error' as const, exception: { values: [{ type, value }] } });

describe('可自行復原的前端雜訊不送進 Sentry', () => {
  it('部署換版後舊分頁的動態模組載入失敗', () => {
    const inputs = [
      exceptionEvent('TypeError', 'Failed to fetch dynamically imported module: https://cagoooo.github.io/Akai/assets/BulletinToolFamilyTree--0v0B49-.js'),
      exceptionEvent('TypeError', 'error loading dynamically imported module: https://cagoooo.github.io/Akai/assets/ReviewList-CLSmCqYZ.js'),
      exceptionEvent('TypeError', 'Importing a module script failed.'),
      exceptionEvent('Error', 'Unable to preload CSS for /Akai/assets/index-abc123.css'),
      exceptionEvent('ChunkLoadError', 'Loading chunk 42 failed.'),
    ];
    for (const input of inputs) expect(isRecoverableClientNoise(input)).toBe(true);
  });

  it('裝置離線或頁面重新載入造成的 Firebase 連線中斷', () => {
    const inputs = [
      exceptionEvent('FirebaseError', 'Firebase: Error (auth/network-request-failed).'),
      consoleEvent("[2026-10-05T14:21:54.478Z]  @firebase/firestore: Firestore (12.8.0): Could not reach Cloud Firestore backend. Connection failed 1 times. Most recent error: FirebaseError: [code=unavailable]: The operation could not be completed\nThis typically indicates that your device does not have a healthy Internet connection at the moment."),
      { ...consoleEvent("[2026-10-05T14:21:54.472Z]  @firebase/firestore: Firestore (12.8.0): WebChannelConnection RPC 'Listen' stream 0x3e6446ae transport errored. Name: undefined Message: undefined"), level: 'warning' as const },
      // 2026-10-06 告警：Firestore 10 秒內連不上，讀取評分統計失敗
      exceptionEvent('FirebaseError', 'Failed to get document because the client is offline.'),
      // 2026-10-06 告警：電腦睡眠 38 分鐘後喚醒，App Check 換發 token 時網路尚未恢復
      { ...consoleEvent('[2026-10-06T05:24:17.552Z]  @firebase/auth: Auth (12.8.0): Error while retrieving App Check token: FirebaseError: AppCheck: Fetch failed to connect to a network. Check Internet connection. Original error: Failed to fetch (content-firebaseappcheck.googleapis.com). (appCheck/fetch-network-error).'), level: 'warning' as const },
      // 2026-11-30 JAVASCRIPT-REACT-3M～3P 改單分頁離線快取後，第 2 個分頁預期降級為記憶體快取的正常提醒
      {
        ...consoleEvent('[2026-11-30T06:00:00.000Z]  @firebase/firestore: Firestore (12.8.0): Error using user provided cache. Falling back to memory cache: FirebaseError: [code=failed-precondition]: Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.'),
        level: 'warning' as const,
      },
    ];
    for (const input of inputs) expect(isRecoverableClientNoise(input)).toBe(true);
  });

  it('其他 Firebase 錯誤與一般例外照常回報', () => {
    const inputs = [
      exceptionEvent('FirebaseError', 'Missing or insufficient permissions.'),
      exceptionEvent('FirebaseError', 'Firebase: Error (auth/internal-error).'),
      exceptionEvent('TypeError', "Cannot read properties of undefined (reading 'map')"),
      consoleEvent('[2026-10-05T14:21:54.478Z]  @firebase/firestore: Firestore (12.8.0): The query requires an index.'),
      consoleEvent('[2026-10-05T14:21:54.478Z]  @firebase/firestore: Firestore (12.8.0): INTERNAL ASSERTION FAILED: Unexpected state'),
      exceptionEvent('Error', 'FIRESTORE (12.8.0) INTERNAL ASSERTION FAILED: Unexpected state (ID: b815) CONTEXT: {"Pc":"undefined is not an object"}'),
      consoleEvent('[2026-11-30T06:00:00.000Z]  @firebase/firestore: Firestore (12.8.0): Error using user provided cache. Falling back to memory cache: FirebaseError: [code=internal]: QuotaExceededError: The quota has been exceeded.'),
      consoleEvent('[2026-11-30T06:00:00.000Z]  @firebase/firestore: Firestore (12.8.0): Error using user provided cache. Falling back to memory cache: FirebaseError: [code=failed-precondition]: The client has already been terminated.'),
      consoleEvent('Could not reach Cloud Firestore backend.'),
      exceptionEvent('FirebaseError', 'Failed to get document from server. (However, this document does exist in the local cache.)'),
      consoleEvent('@firebase/auth: Auth (12.8.0): Error while retrieving App Check token: FirebaseError: AppCheck: Requests throttled due to 403 error. Attempts allowed again after 01d:00m:00s (appCheck/throttled).'),
      consoleEvent('@firebase/auth: Auth (12.8.0): Error while retrieving App Check token: FirebaseError: AppCheck: Fetch server returned an HTTP error status. HTTP status: 403. (appCheck/fetch-status-error).'),
      { level: 'error' as const },
    ];
    for (const input of inputs) expect(isRecoverableClientNoise(input)).toBe(false);
  });
});

describe('自動化瀏覽器被 App Check 擋下不送進 Sentry', () => {
  const chromeUA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36';

  it('辨識 Playwright 與無頭 Chrome；一般 Chrome 不算', () => {
    expect(isAutomatedBrowser({ webdriver: true, userAgent: chromeUA })).toBe(true);
    expect(isAutomatedBrowser({ webdriver: false, userAgent: chromeUA.replace('Chrome/', 'HeadlessChrome/') })).toBe(true);
    expect(isAutomatedBrowser({ webdriver: false, userAgent: chromeUA })).toBe(false);
  });

  it('App Check 403、節流與改用本機計數', () => {
    // 2026-10-07 告警：無頭 Chrome 截取正式站畫面，reCAPTCHA 判為機器人
    const inputs = [
      { ...consoleEvent('[2026-10-07T00:02:45.817Z]  @firebase/app-check: AppCheck: 403 error. Attempts allowed again after 01d:00m:00s (appCheck/initial-throttle).'), level: 'warning' as const },
      { ...consoleEvent('[2026-10-07T00:02:47.152Z]  @firebase/app-check: AppCheck: Requests throttled due to previous 403 error. Attempts allowed again after 23h:59m:59s (appCheck/throttled).'), level: 'warning' as const },
      { ...consoleEvent('[2026-10-07T00:02:31.436Z]  @firebase/auth: Auth (12.8.0): Error while retrieving App Check token: FirebaseError: AppCheck: 403 error. Attempts allowed again after 01d:00m:00s (appCheck/initial-throttle).'), level: 'warning' as const },
      consoleEvent('@firebase/auth: Auth (12.8.0): Error while retrieving App Check token: FirebaseError: AppCheck: Fetch server returned an HTTP error status. HTTP status: 403. (appCheck/fetch-status-error).'),
      exceptionEvent('Error', 'App Check 尚未通過，使用本機工具計數'),
    ];
    for (const input of inputs) expect(isAppCheckRejection(input)).toBe(true);
  });

  it('其他錯誤不算', () => {
    const inputs = [
      consoleEvent('@firebase/app-check: AppCheck: ReCAPTCHA error. (appCheck/recaptcha-error).'),
      exceptionEvent('FirebaseError', 'Missing or insufficient permissions.'),
      exceptionEvent('TypeError', "Cannot read properties of undefined (reading 'map')"),
      { level: 'error' as const },
    ];
    for (const input of inputs) expect(isAppCheckRejection(input)).toBe(false);
  });
});

describe('App Check 幾秒內就會自動重試的短暫失敗不送進 Sentry', () => {
  it('401 等非 403／404 錯誤、1 分鐘內重試（2026-10-14 JAVASCRIPT-REACT-14／15 原文）', () => {
    const inputs = [
      consoleEvent('[2026-10-14T12:15:38.144Z]  @firebase/app-check: AppCheck: 401 error. Attempts allowed again after 00m:01s (appCheck/initial-throttle).'),
      consoleEvent('[2026-10-14T12:15:38.170Z]  @firebase/auth: Auth (12.8.0): Error while retrieving App Check token: FirebaseError: AppCheck: 401 error. Attempts allowed again after 00m:01s (appCheck/initial-throttle).'),
      consoleEvent('@firebase/app-check: AppCheck: Requests throttled due to previous 503 error. Attempts allowed again after 00m:32s (appCheck/throttled).'),
      exceptionEvent('FirebaseError', 'AppCheck: 401 error. Attempts allowed again after 00m:04s (appCheck/initial-throttle).'),
    ];
    for (const input of inputs) expect(isAppCheckShortRetry(input)).toBe(true);
  });

  it('403／404（鎖一天）、退避超過 1 分鐘與其他 App Check 錯誤照常回報', () => {
    const inputs = [
      consoleEvent('[2026-10-07T00:02:31.430Z]  @firebase/app-check: AppCheck: 403 error. Attempts allowed again after 01d:00m:00s (appCheck/initial-throttle).'),
      consoleEvent('@firebase/app-check: AppCheck: Requests throttled due to previous 403 error. Attempts allowed again after 23h:59m:59s (appCheck/throttled).'),
      consoleEvent('@firebase/app-check: AppCheck: 403 error. Attempts allowed again after 00m:05s (appCheck/initial-throttle).'),
      consoleEvent('@firebase/app-check: AppCheck: 401 error. Attempts allowed again after 01m:04s (appCheck/initial-throttle).'),
      consoleEvent('@firebase/app-check: AppCheck: Requests throttled due to previous 401 error. Attempts allowed again after 02h:00m:00s (appCheck/throttled).'),
      consoleEvent('@firebase/app-check: AppCheck: ReCAPTCHA error. (appCheck/recaptcha-error).'),
      consoleEvent('App Check 尚未通過，無法回填統計'),
    ];
    for (const input of inputs) expect(isAppCheckShortRetry(input)).toBe(false);
  });
});

const firebaseError = (code: string, message: string) =>Object.assign(new Error(message), { name: 'FirebaseError', code });

function trackerHarness(online = true) {
  const target = new EventTarget();
  // visibilitychange 掛在 document 上，不是 window
  const documentTarget = new EventTarget();
  let time = 1_000_000;
  let tick: () => void = () => {};
  const state = { online, hidden: false };
  const isNetworkUnreliable = createUnreliableNetworkTracker(target, {
    now: () => time,
    isOnline: () => state.online,
    isHidden: () => state.hidden,
    visibilityTarget: documentTarget,
    every: (callback) => { tick = callback; },
  });
  return {
    target,
    documentTarget,
    state,
    isNetworkUnreliable,
    advance: (ms: number) => { time += ms; },
    tick: () => tick(),
  };
}

describe('網路不可靠時被中止的請求不送進 Sentry', () => {
  it('pagehide 之後視為卸載；從 back/forward cache 還原後恢復', () => {
    const { target, isNetworkUnreliable } = trackerHarness();
    expect(isNetworkUnreliable()).toBe(false);
    target.dispatchEvent(new Event('pagehide'));
    expect(isNetworkUnreliable()).toBe(true);
    target.dispatchEvent(new Event('pageshow'));
    expect(isNetworkUnreliable()).toBe(false);
  });

  it('離線時，以及恢復連線後 15 秒內', () => {
    const { target, state, isNetworkUnreliable, advance } = trackerHarness(false);
    expect(isNetworkUnreliable()).toBe(true);
    state.online = true;
    target.dispatchEvent(new Event('online'));
    advance(14_000);
    expect(isNetworkUnreliable()).toBe(true);
    advance(2_000);
    expect(isNetworkUnreliable()).toBe(false);
  });

  it('分頁在背景，以及回到前景後 15 秒內', () => {
    // 2026-10-10 告警：iPhone Safari 按「立即使用」開新分頁，原分頁被切到背景，計數的 callable 被中斷
    const { documentTarget, state, isNetworkUnreliable, advance } = trackerHarness();
    expect(isNetworkUnreliable()).toBe(false);
    state.hidden = true;
    documentTarget.dispatchEvent(new Event('visibilitychange'));
    advance(5 * 60_000);
    expect(isNetworkUnreliable()).toBe(true);
    // 回到前景：背景期間被凍結的請求，失敗結果常在這時才浮現
    state.hidden = false;
    documentTarget.dispatchEvent(new Event('visibilitychange'));
    advance(14_000);
    expect(isNetworkUnreliable()).toBe(true);
    advance(2_000);
    expect(isNetworkUnreliable()).toBe(false);
  });

  it('切到背景的瞬間不會誤把「之後才發生」的前景錯誤算進去', () => {
    const { documentTarget, state, isNetworkUnreliable, advance } = trackerHarness();
    state.hidden = true;
    documentTarget.dispatchEvent(new Event('visibilitychange'));
    state.hidden = false;
    documentTarget.dispatchEvent(new Event('visibilitychange'));
    advance(20_000);
    expect(isNetworkUnreliable()).toBe(false);
  });

  it('計時器停擺超過兩分鐘視為剛從睡眠喚醒；背景分頁約每分鐘一次的節流不算', () => {
    const { isNetworkUnreliable, advance, tick } = trackerHarness();
    advance(70_000);
    tick();
    expect(isNetworkUnreliable()).toBe(false);
    // 2026-10-06 告警：電腦睡眠 38 分鐘後喚醒
    advance(38 * 60_000);
    tick();
    expect(isNetworkUnreliable()).toBe(true);
    advance(15_000);
    expect(isNetworkUnreliable()).toBe(false);
  });

  it('辨識 callable 與 fetch 被中止的錯誤', () => {
    // 2026-10-06 告警：按下 PWA「更新」後重新整理，recordPublicAnalytics 請求被中止
    expect(isAbortedRequestError(firebaseError('functions/internal', 'internal'))).toBe(true);
    expect(isAbortedRequestError(firebaseError('analytics/token-unavailable', '連線中斷，暫時取不到登入權杖'))).toBe(true);
    expect(isAbortedRequestError(firebaseError('functions/unauthenticated', 'authentication required'))).toBe(false);
    // 2026-11-16：SDK 計時器到點（2E）、回應沒收完整（2F）；後端自己回的訊息不算
    expect(isAbortedRequestError(firebaseError('functions/deadline-exceeded', 'deadline-exceeded'))).toBe(true);
    expect(isAbortedRequestError(firebaseError('functions/internal', 'Response is not valid JSON object.'))).toBe(true);
    expect(isAbortedRequestError(firebaseError('functions/internal', 'INTERNAL'))).toBe(false);
    expect(isAbortedRequestError(firebaseError('functions/deadline-exceeded', 'Function execution took too long'))).toBe(false);
    expect(isAbortedRequestError(new TypeError('Failed to fetch'))).toBe(true);
    expect(isAbortedRequestError(new TypeError('Load failed'))).toBe(true);
    expect(isAbortedRequestError(new TypeError('NetworkError when attempting to fetch resource.'))).toBe(true);
    // 2026-11-17 JAVASCRIPT-REACT-2G：Safari 在訊息後加主機名
    expect(isAbortedRequestError(new TypeError('Load failed (cagoooo.github.io)'))).toBe(true);
    expect(isAbortedRequestError(new TypeError('Failed to fetch (firestore.googleapis.com)'))).toBe(true);
    expect(isAbortedRequestError(new TypeError('Load failed because of a bug'))).toBe(false);
    // 2026-10-09 告警：靜態檔與備援 API 都沒成功回應（離線時 Service Worker 回合成的 503），首頁丟出此錯誤
    expect(isAbortedRequestError(new Error('無法獲取工具數據'))).toBe(true);
  });

  it('後端回應的錯誤與一般例外照常回報', () => {
    const inputs = [
      firebaseError('functions/internal', 'INTERNAL'),
      firebaseError('functions/unavailable', 'unavailable'),
      firebaseError('functions/resource-exhausted', 'analytics rate limit exceeded'),
      firebaseError('permission-denied', 'Missing or insufficient permissions.'),
      new TypeError("Cannot read properties of undefined (reading 'map')"),
      new Error('工具資料格式錯誤'),
      '無法獲取工具數據',
      'Failed to fetch',
      undefined,
    ];
    for (const input of inputs) expect(isAbortedRequestError(input)).toBe(false);
  });
});

describe('App Check 被拒鎖一天：同一頁只回報一次', () => {
  // 2026-10-23 JAVASCRIPT-REACT-18～1A：同一位訪客 1 筆 403 後又記 4 筆 throttled，每筆各開一個 issue
  const locked403 = { ...consoleEvent('[2026-10-23T15:12:16.932Z]  @firebase/app-check: AppCheck: 403 error. Attempts allowed again after 01d:00m:00s (appCheck/initial-throttle).'), level: 'warning' as const };
  const throttled = (ts: string, left: string) => ({ ...consoleEvent(`[${ts}]  @firebase/app-check: AppCheck: Requests throttled due to previous 403 error. Attempts allowed again after ${left} (appCheck/throttled).`), level: 'warning' as const });

  it('第一筆回報並歸到固定 issue，之後的 throttled 略過', () => {
    const classify = createAppCheckLockClassifier();
    const first = classify(locked403);
    expect(first?.fingerprint).toEqual(['app-check-locked']);
    expect(first?.tags?.appCheckLock).toBe('initial-throttle');
    expect(classify(throttled('2026-10-23T15:13:48.743Z', '23h:58m:28s'))).toBeNull();
    expect(classify(throttled('2026-10-23T15:19:50.739Z', '23h:52m:26s'))).toBeNull();
    expect(classify(consoleEvent('@firebase/auth: Auth (12.8.0): Error while retrieving App Check token: FirebaseError: AppCheck: Requests throttled due to previous 403 error. Attempts allowed again after 23h:59m:59s (appCheck/throttled).'))).toBeNull();
  });

  it('頁面一開始就在鎖定中：第一筆 throttled 照樣回報', () => {
    const classify = createAppCheckLockClassifier();
    expect(classify(throttled('2026-10-23T15:12:47.743Z', '23h:59m:29s'))?.fingerprint).toEqual(['app-check-locked']);
  });

  it('其他錯誤不受影響', () => {
    const classify = createAppCheckLockClassifier();
    classify(locked403);
    const others = [
      consoleEvent('@firebase/app-check: AppCheck: ReCAPTCHA error. (appCheck/recaptcha-error).'),
      consoleEvent('@firebase/app-check: AppCheck: Requests throttled due to previous 401 error. Attempts allowed again after 02h:00m:00s (appCheck/throttled).'),
      exceptionEvent('FirebaseError', 'Missing or insufficient permissions.'),
    ];
    for (const input of others) expect(classify(input)).toBe(input);
  });
});

describe('App Check 持續換權杖失敗：同一頁只回報一次', () => {
  // 2026-11-04 JAVASCRIPT-REACT-1J～1M：同一台 Mac Safari 每 16 分鐘一筆 401，每筆各開一個 issue
  const retry401 = (ts: string, left: string) => ({ ...consoleEvent(`[${ts}]  @firebase/app-check: AppCheck: 401 error. Attempts allowed again after ${left} (appCheck/initial-throttle).`), level: 'warning' as const });

  it('第一筆回報並依狀態碼歸到固定 issue，之後的重試略過', () => {
    const classify = createAppCheckRetryFailingClassifier();
    const first = classify(retry401('2026-11-04T06:25:54.591Z', '01m:06s'));
    expect(first?.fingerprint).toEqual(['app-check-retry-failing', '401']);
    expect(first?.tags?.appCheckRetryStatus).toBe('401');
    expect(classify(retry401('2026-11-04T06:41:54.816Z', '02m:31s'))).toBeNull();
    expect(classify(retry401('2026-11-04T06:57:55.266Z', '04m:13s'))).toBeNull();
    // JAVASCRIPT-REACT-1N／1O：同一頁接著出現的 throttled 與 Auth 轉述
    expect(classify(consoleEvent('[2026-11-04T07:16:06.872Z]  @firebase/app-check: AppCheck: Requests throttled due to previous 401 error. Attempts allowed again after 04m:33s (appCheck/throttled).'))).toBeNull();
    expect(classify(consoleEvent('[2026-11-04T07:16:06.879Z]  @firebase/auth: Auth (12.8.0): Error while retrieving App Check token: FirebaseError: AppCheck: Requests throttled due to previous 401 error. Attempts allowed again after 04m:33s (appCheck/throttled).'))).toBeNull();
    expect(classify(consoleEvent('@firebase/app-check: AppCheck: Requests throttled due to previous 503 error. Attempts allowed again after 08m:00s (appCheck/throttled).'))).toBeNull();
  });

  it('403／404 鎖定與其他錯誤不受影響', () => {
    const classify = createAppCheckRetryFailingClassifier();
    classify(retry401('2026-11-04T06:25:54.591Z', '01m:06s'));
    const others = [
      consoleEvent('[2026-10-23T15:12:16.932Z]  @firebase/app-check: AppCheck: 403 error. Attempts allowed again after 01d:00m:00s (appCheck/initial-throttle).'),
      consoleEvent('@firebase/app-check: AppCheck: ReCAPTCHA error. (appCheck/recaptcha-error).'),
      exceptionEvent('FirebaseError', 'Missing or insufficient permissions.'),
    ];
    for (const input of others) expect(classify(input)).toBe(input);
  });
});

describe('App Check 的 reCAPTCHA 驗證失敗：同一頁只回報一次', () => {
  // 2026-12-31 JAVASCRIPT-REACT-W：同一位訪客的背景分頁每 2 分鐘記一筆，兩個半小時累積 89 筆
  const viaAuth = (time: string) => consoleEvent(`[${time}]  @firebase/auth: Auth (12.8.0): Error while retrieving App Check token: FirebaseError: AppCheck: ReCAPTCHA error. (appCheck/recaptcha-error).`);

  it('第一筆照常回報、分組與等級不變，之後略過', () => {
    const classify = createAppCheckRecaptchaErrorClassifier();
    const first = viaAuth('2026-12-31T00:34:24.989Z');
    expect(classify(first)).toBe(first);
    expect(first).toEqual(viaAuth('2026-12-31T00:34:24.989Z'));
    expect(classify(viaAuth('2026-12-31T00:36:24.984Z'))).toBeNull();
    expect(classify(consoleEvent('@firebase/app-check: AppCheck: ReCAPTCHA error. (appCheck/recaptcha-error).'))).toBeNull();
    expect(classify(exceptionEvent('FirebaseError', 'AppCheck: ReCAPTCHA error. (appCheck/recaptcha-error).'))).toBeNull();
  });

  it('重新開頁會再回報一次', () => {
    createAppCheckRecaptchaErrorClassifier()(viaAuth('2026-12-31T00:34:24.989Z'));
    const next = viaAuth('2026-12-31T00:40:00.000Z');
    expect(createAppCheckRecaptchaErrorClassifier()(next)).toBe(next);
  });

  it('403、401 與其他錯誤不受影響', () => {
    const classify = createAppCheckRecaptchaErrorClassifier();
    classify(viaAuth('2026-12-31T00:34:24.989Z'));
    const others = [
      consoleEvent('@firebase/app-check: AppCheck: 403 error. Attempts allowed again after 01d:00m:00s (appCheck/initial-throttle).'),
      consoleEvent('@firebase/app-check: AppCheck: Requests throttled due to previous 401 error. Attempts allowed again after 04m:33s (appCheck/throttled).'),
      exceptionEvent('Error', 'reCAPTCHA Timeout (b)'),
      exceptionEvent('FirebaseError', 'Missing or insufficient permissions.'),
    ];
    for (const input of others) expect(classify(input)).toBe(input);
  });
});

describe('Firestore 即時連線被中止：同一頁只回報一次', () => {
  // 2026-10-25 JAVASCRIPT-REACT-1B／1C：同一位訪客在首頁 17 分鐘記了 1000 筆
  const frames = (filename: string) => ({ frames: [{ filename, function: 'r.abort' }] });
  const abort = (filename = 'https://cagoooo.github.io/Akai/assets/vendor-firebase-X71Uj1rx.js') => ({
    level: 'error' as const,
    exception: { values: [{ type: 'AbortError', value: 'signal is aborted without reason', stacktrace: frames(filename) }] },
  });

  it('第一筆降為 warning 並歸到固定 issue，之後略過', () => {
    const classify = createFirestoreStreamAbortClassifier();
    const first = classify(abort());
    expect(first?.level).toBe('warning');
    expect(first?.fingerprint).toEqual(['firestore-stream-abort']);
    expect(classify(abort())).toBeNull();
  });

  it('不是 Firebase 套件丟出的中止，或其他錯誤，照常回報', () => {
    const classify = createFirestoreStreamAbortClassifier();
    classify(abort());
    const others = [
      abort('https://cagoooo.github.io/Akai/assets/index-abc.js'),
      exceptionEvent('AbortError', 'The user aborted a request.'),
      exceptionEvent('FirebaseError', 'Missing or insufficient permissions.'),
    ];
    for (const input of others) expect(classify(input)).toBe(input);
  });
});

describe('沒有堆疊、沒人接住的請求中止：同一頁只回報一次', () => {
  // Chrome 151 以前，讀到一半的回應被中止時丟的是沒有堆疊的 DOMException，Sentry SDK 會改寫成 type "Error"
  const abort = (overrides: object = {}) => ({
    level: 'error' as const,
    exception: { values: [{ type: 'Error', value: 'AbortError: The user aborted a request.' }] },
    ...overrides,
  });
  const fromConsole = () => abort({ logger: 'console', extra: { arguments: ['Unhandled promise rejection:', { name: 'AbortError' }] } });
  const fromHandler = () => abort({ extra: { source: 'unhandledrejection' } });

  it('2026-12-30 JAVASCRIPT-REACT-54：第一筆降為 warning 並固定歸類，之後略過', () => {
    for (const make of [fromConsole, fromHandler]) {
      const classify = createUnhandledFetchAbortClassifier();
      const first = classify(make());
      expect(first?.level).toBe('warning');
      expect(first?.fingerprint).toEqual(['unhandled-fetch-abort']);
      expect(classify(fromConsole())).toBeNull();
      expect(classify(fromHandler())).toBeNull();
    }
  });

  it('保留名稱的 AbortError 也認得', () => {
    const event = { ...fromHandler(), exception: { values: [{ type: 'AbortError', value: 'The user aborted a request.' }] } };
    expect(createUnhandledFetchAbortClassifier()(event)?.fingerprint).toEqual(['unhandled-fetch-abort']);
  });

  it('查得到堆疊、操作自己回報的失敗，或其他錯誤，照常回報', () => {
    const classify = createUnhandledFetchAbortClassifier();
    classify(fromHandler());
    const value = 'The user aborted a request.';
    const others = [
      // 有堆疊＝查得到是哪支程式丟的
      { ...fromHandler(), exception: { values: [{ type: 'AbortError', value, stacktrace: { frames: [{ filename: 'https://cagoooo.github.io/Akai/assets/index-abc.js' }] } }] } },
      // 站方程式自己接住後印出來的操作失敗
      abort({ logger: 'console', extra: { arguments: ['取得評分統計失敗:', { name: 'AbortError' }] } }),
      abort({ extra: { source: 'ErrorBoundary' } }),
      abort(),
      // 其他沒人接住的錯誤
      { ...fromHandler(), exception: { values: [{ type: 'Error', value: 'TimeoutError: signal timed out' }] } },
      { ...fromHandler(), exception: { values: [{ type: 'Error', value: 'AbortError: BodyStreamBuffer was aborted' }] } },
      { ...fromHandler(), exception: { values: [{ type: 'TypeError', value: "Cannot read properties of undefined (reading 'map')" }] } },
      { ...fromHandler(), exception: { values: [] } },
    ];
    for (const input of others) {
      const before = structuredClone(input);
      expect(classify(input)).toBe(input);
      expect(input).toEqual(before);
    }
  });
});

describe('瀏覽器 IndexedDB 連線斷掉：同一頁只回報一次', () => {
  // 2026-11-06／07 三則告警：Safari 睡眠喚醒、App Check 寫權杖、Chrome 關閉中的資料庫連線
  const inputs = [
    exceptionEvent('UnknownError', 'Connection to Indexed Database server lost. Refresh the page to try again'),
    consoleEvent('[2026-11-06T08:10:50.822Z]  @firebase/app-check: Failed to write token to IndexedDB. Error: FirebaseError: AppCheck: Error thrown when writing to storage. Original error: Attempt to get a record from database without an in-progress transaction (appCheck/storage-set).'),
    consoleEvent("[2026-11-07T03:07:32.900Z]  @firebase/app-check: Failed to write token to IndexedDB. Error: InvalidStateError: Failed to execute 'transaction' on 'IDBDatabase': The database connection is closing."),
    // 2026-11-17 JAVASCRIPT-REACT-2J：Firestore 開啟離線快取資料庫被 iPhone 瀏覽器中止
    exceptionEvent('IndexedDbTransactionError', "IndexedDB transaction 'createOrUpgrade' failed: AbortError: The operation was aborted."),
    // 2026-11-21 JAVASCRIPT-REACT-2P：iPhone App 內建瀏覽器在網頁開著時刪掉網站資料庫（先印讀取失敗，再丟未處理的 UnknownError）
    consoleEvent('[2026-11-21T02:11:59.236Z]  @firebase/app: Firebase: Error thrown when reading from IndexedDB. Original error: Database deleted by request of the user. (app/idb-get).'),
    exceptionEvent('Error', 'UnknownError: Database deleted by request of the user'),
    // 2026-11-21 JAVASCRIPT-REACT-2S／2T／2V／2W：背景 34 分鐘後切回，資料表不見了（交易名稱有空白）
    consoleEvent("[2026-11-21T03:00:28.325Z]  @firebase/firestore: Firestore (12.8.0): AsyncQueue Failed to persist write: IndexedDbTransactionError: [code=unavailable]: IndexedDB transaction 'Locally write mutations' failed: NotFoundError: Failed to execute 'transaction' on 'IDBDatabase': One of the specified object stores was not found."),
    exceptionEvent('FirebaseError', "Initialization of query 'Query(target=Target(userFavorites/abc, orderBy: [__name__ (asc)]); limitType=F)' failed: IndexedDbTransactionError: [code=unavailable]: IndexedDB transaction 'Allocate target' failed: NotFoundError: Failed to execute 'transaction' on 'IDBDatabase': One of the specified object stores was not found."),
    // 交易名稱有空白的 AbortError 也要認得
    exceptionEvent('IndexedDbTransactionError', "IndexedDB transaction 'Get last remote snapshot version' failed: AbortError: The operation was aborted."),
    // 2026-11-21 JAVASCRIPT-REACT-30：WebKit 說法（未處理的 InvalidStateError）
    exceptionEvent('Error', 'InvalidStateError: Object store cannot be found in the database'),
    // 2026-11-25 JAVASCRIPT-REACT-3E：Android 4.3 沒有可用的 IndexedDB，Firestore 自己改用記憶體快取
    consoleEvent('[2026-11-24T17:01:00.426Z]  @firebase/firestore: Firestore (12.8.0): Error using user provided cache. Falling back to memory cache: FirebaseError: [code=unimplemented]: This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.'),
    // 2026-11-25 JAVASCRIPT-REACT-3F：Windows Chrome 打不開磁碟上的資料庫檔案（未處理的 UnknownError）
    exceptionEvent('Error', 'UnknownError: Internal error opening backing store for indexedDB.open.'),
    // 2026-11-26 JAVASCRIPT-REACT-3G：iPhone WKWebView 開頁時 WebKit 交易已結束（未處理的 IndexedDbTransactionError）
    exceptionEvent('IndexedDbTransactionError', "IndexedDB transaction 'createOrUpgrade' failed: UnknownError: Attempt to get records from database without an in-progress transaction"),
    // 2026-12-11 JAVASCRIPT-REACT-45～4A：iPhone Google App，清資料時交易已結束，接著 b815
    consoleEvent('[2026-12-10T22:14:04.618Z]  @firebase/firestore: Firestore (12.8.0): INTERNAL UNHANDLED ERROR:  Attempt to delete range from database without an in-progress transaction'),
    exceptionEvent('Error', 'FIRESTORE (12.8.0) INTERNAL ASSERTION FAILED: Unexpected state (ID: b815) CONTEXT: {"Pc":"Attempt to delete range from database without an in-progress transaction"}'),
    // 2026-12-17 JAVASCRIPT-REACT-4B／4D：Windows Chrome 硬碟滿了，開不了資料庫（Firestore 寫入失敗 26 筆＋未處理的 QuotaExceededError）
    consoleEvent("[2026-12-17T00:46:53.786Z]  @firebase/firestore: Firestore (12.8.0): AsyncQueue Failed to persist write: IndexedDbTransactionError: [code=unavailable]: IndexedDB transaction 'Locally write mutations' failed: QuotaExceededError: Encountered full disk while opening backing store for indexedDB.open."),
    exceptionEvent('QuotaExceededError', 'Encountered full disk while opening backing store for indexedDB.open.'),
    // 2026-12-31 JAVASCRIPT-REACT-58：iPhone 臉書內建瀏覽器中止 @firebase/app 寫入使用紀錄
    consoleEvent('[2026-12-31T14:54:46.050Z]  @firebase/app: Firebase: Error thrown when writing to IndexedDB. Original error: AbortError. (app/idb-set).'),
  ];

  it('第一筆降為 warning 並歸到固定 issue，之後同一頁略過', () => {
    const classify = createBrowserStorageLostClassifier();
    const first = classify(inputs[0]);
    expect(first?.level).toBe('warning');
    expect(first?.fingerprint).toEqual(['browser-indexeddb-lost']);
    expect(first?.tags?.browserStorage).toBe('indexeddb-lost');
    expect(classify(inputs[1])).toBeNull();
    expect(classify(inputs[2])).toBeNull();
    expect(classify(inputs[3])).toBeNull();
    expect(classify(inputs[4])).toBeNull();
    expect(classify(inputs[5])).toBeNull();
    for (const input of inputs.slice(6)) expect(classify(input)).toBeNull();
  });

  it('每一種訊息單獨出現時都會回報第一筆', () => {
    for (const input of inputs) {
      const classify = createBrowserStorageLostClassifier();
      expect(classify({ ...input })?.fingerprint).toEqual(['browser-indexeddb-lost']);
    }
  });

  it('瀏覽器擋掉本機儲存時，「The operation is insecure」也歸到同一類；沒擋時照常回報（JAVASCRIPT-REACT-31）', () => {
    const insecure = exceptionEvent('SecurityError', 'The operation is insecure.');
    const assertion = exceptionEvent('Error', 'FIRESTORE (12.8.0) INTERNAL ASSERTION FAILED: Unexpected state (ID: b815) CONTEXT: {"Pc":"The operation is insecure."}');
    expect(isBrowserStorageLost(insecure, true)).toBe(true);
    expect(isBrowserStorageLost(assertion, true)).toBe(true);
    expect(isBrowserStorageLost(insecure, false)).toBe(false);
    expect(isBrowserStorageLost(exceptionEvent('SecurityError', 'Blocked a frame with origin from accessing a cross-origin frame.'), true)).toBe(false);
  });

  it('其他錯誤不受影響，照常回報', () => {
    const classify = createBrowserStorageLostClassifier();
    classify(inputs[0]);
    const others = [
      exceptionEvent('FirebaseError', 'Missing or insufficient permissions.'),
      exceptionEvent('TypeError', "Cannot read properties of undefined (reading 'id')"),
      consoleEvent('@firebase/app-check: AppCheck: ReCAPTCHA error. (appCheck/recaptcha-error).'),
      // 不是被中止的交易（例如空間不足）照常回報
      exceptionEvent('IndexedDbTransactionError', "IndexedDB transaction 'createOrUpgrade' failed: QuotaExceededError: The quota has been exceeded."),
      // 同樣是讀取 IndexedDB 失敗，但原因不是資料庫被刪掉，照常回報
      consoleEvent('@firebase/app: Firebase: Error thrown when reading from IndexedDB. Original error: QuotaExceededError: The quota has been exceeded. (app/idb-get).'),
      // 同樣是寫入 IndexedDB 失敗，但原因是空間不足，照常回報
      consoleEvent('@firebase/app: Firebase: Error thrown when writing to IndexedDB. Original error: QuotaExceededError: The quota has been exceeded. (app/idb-set).'),
      // NotFoundError 但不是「資料表不見」（例如找不到文件）照常回報
      exceptionEvent('IndexedDbTransactionError', "IndexedDB transaction 'Allocate target' failed: NotFoundError: The object can not be found here."),
      // 同樣退回記憶體快取，但原因不是「瀏覽器沒有 IndexedDB」（例如空間不足）照常回報
      consoleEvent('@firebase/firestore: Firestore (12.8.0): Error using user provided cache. Falling back to memory cache: FirebaseError: [code=internal]: QuotaExceededError: The quota has been exceeded.'),
      // 同樣是 UnknownError，但不是打不開資料庫檔案，照常回報
      exceptionEvent('Error', 'UnknownError: An unknown error occurred within Indexed Database.'),
    ];
    for (const input of others) expect(classify(input)).toBe(input);
  });
});

describe('Google reCAPTCHA 腳本連線逾時（JAVASCRIPT-REACT-3S）', () => {
  const withStack = (message: string, stack: string) => Object.assign(new Error(message), { stack: `Error: ${message}\n${stack}` });
  const RECAPTCHA = 'at https://www.gstatic.com/recaptcha/releases/DqDoLJqJmjhqr0vRwNZ2MCHA/recaptcha__zh_tw.js:1499:176';
  const WRAPPER = 'at r (https://cagoooo.github.io/Akai/assets/sentryClient-l-MXlPvf.js:15:7047)';

  it('堆疊只有 reCAPTCHA 腳本（加上 Sentry 轉手層）時略過', () => {
    expect(isRecaptchaScriptTimeout(withStack('reCAPTCHA Timeout (b)', `${RECAPTCHA}\n${WRAPPER}`))).toBe(true);
    expect(isRecaptchaScriptTimeout(withStack('reCAPTCHA Timeout', RECAPTCHA))).toBe(true);
  });

  it('經過站方程式、訊息不同或不是 Error 物件時照常回報', () => {
    expect(isRecaptchaScriptTimeout(withStack('reCAPTCHA Timeout (b)', `${RECAPTCHA}\nat load (https://cagoooo.github.io/Akai/assets/index-abc.js:2:100)`))).toBe(false);
    expect(isRecaptchaScriptTimeout(withStack('reCAPTCHA Timeout (b)', WRAPPER))).toBe(false);
    expect(isRecaptchaScriptTimeout(withStack('reCAPTCHA error', RECAPTCHA))).toBe(false);
    expect(isRecaptchaScriptTimeout('reCAPTCHA Timeout (b)')).toBe(false);
    expect(isRecaptchaScriptTimeout(null)).toBe(false);
  });
});

describe('CefSharp 外部軟體的橋接出錯（2026-12-22 Sentry 7911993489／7911993490）', () => {
  const message = 'Object Not Found Matching Id:3, MethodName:update, ParamCount:4';

  it('純文字或 Error 物件都略過，編號與方法名不同也算', () => {
    expect(isCefSharpBridgeRejection(message)).toBe(true);
    expect(isCefSharpBridgeRejection(new Error(message))).toBe(true);
    expect(isCefSharpBridgeRejection('Object Not Found Matching Id:12, MethodName:simulateEvent, ParamCount:1')).toBe(true);
  });

  it('只像一部分、或其他錯誤照常回報', () => {
    for (const reason of ['Object Not Found', `${message} in saveTool`, new Error('Tool Not Found Matching Id:3'), new TypeError('x.update is not a function'), undefined, null, {}, 0]) {
      expect(isCefSharpBridgeRejection(reason)).toBe(false);
    }
  });
});

describe('沒帶原因的 Promise 拒絕（JAVASCRIPT-REACT-2Y：Error: undefined）', () => {
  it('undefined／null 略過', () => {
    expect(isEmptyRejectionReason(undefined)).toBe(true);
    expect(isEmptyRejectionReason(null)).toBe(true);
  });
  it('帶了任何東西都照常回報（錯誤物件、字串、空字串、0、物件）', () => {
    for (const reason of [new Error('boom'), 'boom', '', 0, false, {}]) expect(isEmptyRejectionReason(reason)).toBe(false);
  });
});

describe('iPhone App 用 WKUserScript 塞進網頁的腳本出錯（堆疊是 user-script:N）', () => {
  // 2026-11-21 JAVASCRIPT-REACT-2R：iOS 18.7 WKWebView，App 的整頁存檔功能丟「Stylesheet append timeout」
  const err = (stack?: string) => Object.assign(new Error('Stylesheet append timeout'), { stack });

  it('每一層都在 user-script：略過', () => {
    // 2026-11-21 JAVASCRIPT-REACT-2X：App 的腳本透過 Sentry 包過的計時器出錯，多一層 sentryClient
    expect(isInjectedUserScriptError(err('@user-script:17:2:256382\nr@https://cagoooo.github.io/Akai/assets/sentryClient-l-MXlPvf.js:15:7052'))).toBe(true);
    expect(isInjectedUserScriptError(err('@user-script:5:2:256382'))).toBe(true);
    expect(isInjectedUserScriptError(err('appendSheet@user-script:5:2:1200\n@user-script:5:2:256382'))).toBe(true);
  });

  it('只要有一層是站方檔案、或沒有堆疊、或不是錯誤物件：照常回報', () => {
    expect(isInjectedUserScriptError(err('@user-script:5:2:1\nload@https://cagoooo.github.io/Akai/assets/index-abc.js:2:100'))).toBe(false);
    expect(isInjectedUserScriptError(err('load@https://cagoooo.github.io/Akai/assets/index-abc.js:2:100'))).toBe(false);
    expect(isInjectedUserScriptError(err(''))).toBe(false);
    // 只有 Sentry 那一層、沒有 user-script：不算（不能把 Sentry 自己的錯誤藏起來）
    expect(isInjectedUserScriptError(err('r@https://cagoooo.github.io/Akai/assets/sentryClient-l-MXlPvf.js:15:7052'))).toBe(false);
    // user-script＋Sentry 那一層＋站方檔案：站方程式有參與，照常回報
    expect(isInjectedUserScriptError(err('@user-script:17:2:1\nr@https://cagoooo.github.io/Akai/assets/sentryClient-l-MXlPvf.js:15:7052\nload@https://cagoooo.github.io/Akai/assets/index-abc.js:2:100'))).toBe(false);
    expect(isInjectedUserScriptError('Stylesheet append timeout')).toBe(false);
    expect(isInjectedUserScriptError(null)).toBe(false);
  });

  it('SDK 已解析出 user-script 堆疊時，isInAppBrowserInjectedError 也認得', () => {
    const event = { level: 'error' as const, exception: { values: [{ type: 'Error', value: 'Stylesheet append timeout', stacktrace: { frames: [{ filename: 'user-script:5', lineno: 2 }] } }] } };
    expect(isInAppBrowserInjectedError(event)).toBe(true);
  });
});

describe('App 內建瀏覽器自己注入的腳本出錯不送進 Sentry', () => {
  // 2026-11-07 JAVASCRIPT-REACT-21：Facebook 585 Android 離開部落格文章時
  const withFrames = (...filenames: string[]) => ({
    level: 'error' as const,
    exception: { values: [{ type: 'Error', value: 'Error invoking postMessage: Java object is gone', stacktrace: { frames: filenames.map((filename) => ({ filename })) } }] },
  });

  it('每一層堆疊都來自 iabjs:// 時略過', () => {
    expect(isInAppBrowserInjectedError(withFrames(
      'iabjs://navigation_performance_logger_android',
      'iabjs://navigation_performance_logger_android',
    ))).toBe(true);
  });

  it('只要有一層是站方檔案、沒有堆疊或不是例外，照常回報', () => {
    expect(isInAppBrowserInjectedError(withFrames(
      'iabjs://navigation_performance_logger_android',
      'https://cagoooo.github.io/Akai/assets/index-abc.js',
    ))).toBe(false);
    expect(isInAppBrowserInjectedError(withFrames())).toBe(false);
    expect(isInAppBrowserInjectedError(consoleEvent('Error invoking postMessage: Java object is gone'))).toBe(false);
  });

  // 2026-11-12 JAVASCRIPT-REACT-2B：iOS 26.6.2 WKWebView，堆疊檔名是頁面網址（Sentry 由舊到新排列）
  const iosInjected = (...frames: Array<{ filename: string; function?: string; lineno?: number }>) => ({
    level: 'error' as const,
    exception: { values: [{ type: 'TypeError', value: "undefined is not an object (evaluating 'window.webkit.messageHandlers')", stacktrace: { frames } }] },
  });

  it('iPhone 版：丟錯的是注入函式、堆疊沒有站方 /assets/ 檔案時略過', () => {
    expect(isInAppBrowserInjectedError(iosInjected(
      { filename: '/Akai/', function: undefined },
      { filename: '/Akai/', function: 'sendPageHideMessage' },
      { filename: '/Akai/', function: 'sendDataToNative' },
    ))).toBe(true);
  });

  it('iPhone 版：堆疊經過站方打包程式，或丟錯的不是注入函式，照常回報', () => {
    expect(isInAppBrowserInjectedError(iosInjected(
      { filename: 'https://cagoooo.github.io/Akai/assets/index-abc.js', function: 'onClick' },
      { filename: '/Akai/', function: 'sendDataToNative' },
    ))).toBe(false);
    expect(isInAppBrowserInjectedError(iosInjected(
      { filename: '/Akai/', function: 'sendDataToNative' },
      { filename: '/Akai/', function: 'renderTool' },
    ))).toBe(false);
  });

  // 2026-11-17 JAVASCRIPT-REACT-2K：iOS 26.5.2 WKWebView，注入腳本是壓縮過的（函式名 T、M），全部記在頁面第 1 行
  const iosMinified = iosInjected;

  it('iPhone 版壓縮過的注入腳本：每一層都在頁面本身第 1 行時略過', () => {
    expect(isInAppBrowserInjectedError(iosMinified(
      { filename: 'https://cagoooo.github.io/Akai/', lineno: 1 },
      { filename: 'https://cagoooo.github.io/Akai/', function: 'M', lineno: 1 },
      { filename: 'https://cagoooo.github.io/Akai/', function: 'T', lineno: 1 },
    ))).toBe(true);
    expect(isInAppBrowserInjectedError(iosMinified(
      { filename: 'https://cagoooo.github.io/Akai/tool/10/', function: 'T', lineno: 1 },
    ))).toBe(true);
  });

  // 2027-01-01 JAVASCRIPT-REACT-2K 再現：iOS 26.5.2 WKWebView 開 #156 文章，站內連結開的頁面網址結尾沒有斜線
  it('iPhone 版壓縮過的注入腳本：頁面網址結尾沒有斜線也略過', () => {
    const article = 'https://cagoooo.github.io/Akai/blog/gongwen-autofill-156-tw-school-open-source';
    expect(isInAppBrowserInjectedError(iosMinified(
      { filename: article, lineno: 1 },
      { filename: article, function: 'M', lineno: 1 },
      { filename: article, function: 'T', lineno: 1 },
    ))).toBe(true);
    expect(isInAppBrowserInjectedError(iosMinified(
      { filename: '/Akai/tool/146', function: 'T', lineno: 1 },
    ))).toBe(true);
  });

  it('結尾沒有斜線的頁面：其他行、經過站方打包程式、或站內腳本檔，照常回報', () => {
    const article = 'https://cagoooo.github.io/Akai/blog/gongwen-autofill-156-tw-school-open-source';
    expect(isInAppBrowserInjectedError(iosMinified({ filename: article, function: 'T', lineno: 42 }))).toBe(false);
    expect(isInAppBrowserInjectedError(iosMinified(
      { filename: 'https://cagoooo.github.io/Akai/assets/BlogPost-abc.js', function: 'handlePrint', lineno: 1 },
      { filename: article, function: 'T', lineno: 1 },
    ))).toBe(false);
    for (const filename of [
      'https://cagoooo.github.io/Akai/sw.js',
      'https://cagoooo.github.io/Akai/assets/index-abc',
      'https://example.com/Akai/blog/some-post',
      'https://www.googletagmanager.com/gtag/js?id=G-X',
    ]) {
      expect(isInAppBrowserInjectedError(iosMinified({ filename, function: 'T', lineno: 1 }))).toBe(false);
    }
  });

  it('頁面其他行（站方內嵌程式）、.js 檔第 1 行、或經過站方打包程式，照常回報', () => {
    expect(isInAppBrowserInjectedError(iosMinified(
      { filename: 'https://cagoooo.github.io/Akai/', function: 'T', lineno: 42 },
    ))).toBe(false);
    expect(isInAppBrowserInjectedError(iosMinified(
      { filename: 'https://www.googletagmanager.com/gtag/js?id=G-X', function: 'T', lineno: 1 },
    ))).toBe(false);
    expect(isInAppBrowserInjectedError(iosMinified(
      { filename: 'https://cagoooo.github.io/Akai/assets/index-abc.js', function: 'onClick', lineno: 1 },
      { filename: 'https://cagoooo.github.io/Akai/', function: 'T', lineno: 1 },
    ))).toBe(false);
    expect(isInAppBrowserInjectedError(iosMinified(
      { filename: 'https://cagoooo.github.io/Akai/', function: 'T' },
    ))).toBe(false);
  });

  // 2026-12-05 JAVASCRIPT-REACT-40：iOS 16.7 WKWebView，Sentry 載入前就出錯，ErrorEvent 只有訊息字串、沒有堆疊
  const earlyEvent = (overrides: Partial<Pick<ErrorEvent, 'error' | 'message' | 'filename' | 'lineno'>>) => ({
    error: null, message: '', filename: '', lineno: 0, ...overrides,
  });
  const webkitMessage = "TypeError: undefined is not an object (evaluating 'window.webkit.messageHandlers')";

  it('Sentry 載入前：沒有錯誤物件、只剩 messageHandlers 訊息，或記在頁面第 1 行，略過', () => {
    expect(isEarlyInAppBrowserInjectedError(earlyEvent({ message: webkitMessage }))).toBe(true);
    expect(isEarlyInAppBrowserInjectedError(earlyEvent({
      message: 'TypeError: T is not a function', filename: 'https://cagoooo.github.io/Akai/', lineno: 1,
    }))).toBe(true);
    expect(isEarlyInAppBrowserInjectedError(earlyEvent({
      error: new TypeError('x'), message: 'TypeError: x', filename: 'https://cagoooo.github.io/Akai/tool/10/', lineno: 1,
    }))).toBe(true);
  });

  it('Sentry 載入前：站方檔案出錯、頁面其他行、或帶錯誤物件的一般錯誤，照常回報', () => {
    expect(isEarlyInAppBrowserInjectedError(earlyEvent({
      error: new TypeError('boom'), message: 'TypeError: boom', filename: 'https://cagoooo.github.io/Akai/assets/index-abc.js', lineno: 1,
    }))).toBe(false);
    expect(isEarlyInAppBrowserInjectedError(earlyEvent({
      message: 'ReferenceError: foo is not defined', filename: 'https://cagoooo.github.io/Akai/', lineno: 42,
    }))).toBe(false);
    expect(isEarlyInAppBrowserInjectedError(earlyEvent({
      error: new TypeError(webkitMessage), message: webkitMessage, filename: 'https://cagoooo.github.io/Akai/assets/index-abc.js', lineno: 3,
    }))).toBe(false);
    expect(isEarlyInAppBrowserInjectedError(earlyEvent({ message: 'Script error.' }))).toBe(false);
  });
});

describe('錯誤物件被凍結的沙箱瀏覽器（爬蟲）不送進 Sentry', () => {
  const withTimezone = <T extends object>(event: T, timezone: string) => ({ ...event, contexts: { culture: { timezone } } });

  it('時區 Etc/Unknown 且是不可擴充錯誤：2026-11-11 JAVASCRIPT-REACT-24～29', () => {
    const inputs = [
      exceptionEvent('TypeError', 'Cannot add property code, object is not extensible'),
      exceptionEvent('TypeError', 'Cannot add property name, object is not extensible'),
      consoleEvent('[2026-11-11T06:50:50.619Z]  @firebase/firestore: Firestore (12.8.0): INTERNAL UNHANDLED ERROR:  TypeError: Cannot add property code, object is not extensible'),
      exceptionEvent('Error', 'FIRESTORE (12.8.0) INTERNAL ASSERTION FAILED: Unexpected state (ID: b815) CONTEXT: {"Pc":"TypeError: Cannot add property code, object is not extensible\\n    at new mr (https://cagoooo.github.io/Akai/assets/vendor-firebase-X71Uj1rx.js:150:89)"}'),
    ];
    for (const input of inputs) expect(isFrozenErrorSandbox(withTimezone(input, 'Etc/Unknown'))).toBe(true);
  });

  it('時區 Etc/Unknown 且 Error 的 stack 是唯讀：2026-12-30 JAVASCRIPT-REACT-56', () => {
    const readOnlyStack = exceptionEvent('TypeError', "Cannot assign to read only property 'stack' of object ''");
    expect(isFrozenErrorSandbox(withTimezone(readOnlyStack, 'Etc/Unknown'))).toBe(true);
    // 真人的瀏覽器遇到同樣錯誤會看不到文章，照常回報
    expect(isFrozenErrorSandbox(withTimezone(readOnlyStack, 'Asia/Taipei'))).toBe(false);
    expect(isFrozenErrorSandbox(readOnlyStack)).toBe(false);
    // 不是 stack 的唯讀錯誤可能是站方程式改到不該改的物件
    expect(isFrozenErrorSandbox(withTimezone(exceptionEvent('TypeError', "Cannot assign to read only property 'title' of object '#<Object>'"), 'Etc/Unknown'))).toBe(false);
  });

  it('真人時區的同樣錯誤、或 Etc/Unknown 的其他錯誤，照常回報', () => {
    expect(isFrozenErrorSandbox(withTimezone(exceptionEvent('TypeError', 'Cannot add property code, object is not extensible'), 'Asia/Taipei'))).toBe(false);
    expect(isFrozenErrorSandbox(exceptionEvent('TypeError', 'Cannot add property code, object is not extensible'))).toBe(false);
    expect(isFrozenErrorSandbox(withTimezone(exceptionEvent('TypeError', "Cannot read properties of undefined (reading 'map')"), 'Etc/Unknown'))).toBe(false);
  });

  it('Firestore 的 iOS 12.2 提醒：2026-11-11 JAVASCRIPT-REACT-23', () => {
    expect(isRecoverableClientNoise(consoleEvent('[2026-11-11T06:50:46.510Z]  @firebase/firestore: Firestore (12.8.0): Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.'))).toBe(true);
  });

  it('訪客瀏覽器另有程式包住 fetch 印的中止／逾時：2026-12-21 JAVASCRIPT-REACT-4G', () => {
    const wrapped = (prefix: string, type: string, value: string) => ({
      logger: 'console',
      level: 'error' as const,
      extra: { arguments: [prefix, { message: value, name: type }] },
      exception: { values: [{ type, value }] },
    });
    expect(isThirdPartyFetchWrapperLog(wrapped('Fetch request failed:', 'TimeoutError', 'signal timed out'))).toBe(true);
    expect(isThirdPartyFetchWrapperLog(wrapped('Error processing response text:', 'AbortError', 'signal is aborted without reason'))).toBe(true);
    // 2026-12-21 JAVASCRIPT-REACT-4H：同一句配上純斷線
    expect(isThirdPartyFetchWrapperLog(wrapped('Error processing response text:', 'TypeError', 'Failed to fetch'))).toBe(true);
    expect(isThirdPartyFetchWrapperLog(wrapped('Fetch request failed:', 'TypeError', 'Load failed (cagoooo.github.io)'))).toBe(true);
    // 2026-12-26 JAVASCRIPT-REACT-54：Chrome 150 的 DOMException 沒有 stack 屬性，
    // Sentry SDK 會把 type 設成 "Error"、把原本名稱拼進 value（"AbortError: ..."／"TimeoutError: ..."）
    expect(isThirdPartyFetchWrapperLog(wrapped('Error processing response text:', 'Error', 'AbortError: The user aborted a request.'))).toBe(true);
    expect(isThirdPartyFetchWrapperLog(wrapped('Fetch request failed:', 'Error', 'TimeoutError: signal timed out'))).toBe(true);
    expect(isThirdPartyFetchWrapperLog(wrapped('Error processing response text:', 'Error', 'AbortError'))).toBe(true);
    // 同樣開頭但是真的錯誤照常回報
    expect(isThirdPartyFetchWrapperLog(wrapped('Fetch request failed:', 'TypeError', "Cannot read properties of undefined (reading 'json')"))).toBe(false);
    expect(isThirdPartyFetchWrapperLog(wrapped('Fetch request failed:', 'TypeError', 'Failed to fetch dynamically imported module: x.js'))).toBe(false);
    expect(isThirdPartyFetchWrapperLog(wrapped('Error processing response text:', 'Error', 'SecurityError: The operation is insecure.'))).toBe(false);
    expect(isThirdPartyFetchWrapperLog(wrapped('Error processing response text:', 'Error', 'AbortErrorCustom: unexpected failure'))).toBe(false);
    expect(isThirdPartyFetchWrapperLog(wrapped('Error processing response text:', 'Error', 'Unexpected token < in JSON'))).toBe(false);
    // 站方自己的逾時（沒有這兩句開頭）照常走其他規則
    expect(isThirdPartyFetchWrapperLog(wrapped('[trackPageVisit] 地理定位失敗:', 'TimeoutError', 'signal timed out'))).toBe(false);
    // 不是 console 來的（例如未處理 Promise）不算
    expect(isThirdPartyFetchWrapperLog({ ...wrapped('Fetch request failed:', 'TimeoutError', 'signal timed out'), logger: undefined })).toBe(false);
    expect(isThirdPartyFetchWrapperLog(exceptionEvent('TimeoutError', 'signal timed out'))).toBe(false);
  });

  it('MetaMask 擴充功能的警告：2026-11-26 JAVASCRIPT-REACT-3J', () => {
    expect(isRecoverableClientNoise(consoleEvent('ObjectMultiplex - orphaned data for stream "metamask-multichain-provider"'))).toBe(true);
    expect(isRecoverableClientNoise(consoleEvent('ObjectMultiplex - orphaned data for stream "metamask-provider"'))).toBe(true);
    // 站方訊息提到 metamask 字樣不算
    expect(isRecoverableClientNoise(consoleEvent('[tool] 讀取 metamask-provider 設定失敗'))).toBe(false);
  });
});

describe('沒人接住的連線中斷（Vite 預先下載分塊失敗）不送 Sentry', () => {
  const rejectionEvent = (type: string) => ({
    level: 'error' as const,
    exception: { values: [{ type: 'TypeError', value: 'Load failed (cagoooo.github.io)', mechanism: { type, handled: false } }] },
  });

  it('未處理 Promise 的網路中斷 → 略過（JAVASCRIPT-REACT-2G）', () => {
    const err = new TypeError('Load failed (cagoooo.github.io)');
    expect(isUnhandledNetworkRejection(rejectionEvent('auto.browser.global_handlers.onunhandledrejection'), err)).toBe(true);
  });

  it('其他來源、或不是網路中斷的未處理錯誤照常回報', () => {
    const err = new TypeError('Load failed (cagoooo.github.io)');
    expect(isUnhandledNetworkRejection(rejectionEvent('auto.browser.global_handlers.onerror'), err)).toBe(false);
    expect(isUnhandledNetworkRejection(rejectionEvent('generic'), err)).toBe(false);
    const bug = new TypeError("Cannot read properties of undefined (reading 'map')");
    expect(isUnhandledNetworkRejection(rejectionEvent('auto.browser.global_handlers.onunhandledrejection'), bug)).toBe(false);
  });
});

describe('瀏覽器翻譯造成的 DOM 脫節：確定翻譯過才歸類', () => {
  const message = "Failed to execute 'removeChild' on 'Node': The node to be removed is not a child of this node.";

  it('翻譯過的頁面只回報第一筆、降為 warning', () => {
    const classify = createTranslatedDomDesyncClassifier(() => true);
    const first = classify(exceptionEvent('NotFoundError', message));
    expect(first?.level).toBe('warning');
    expect(first?.fingerprint).toEqual(['dom-desync-translation']);
    expect(classify(consoleEvent(`[ErrorBoundary] 偵測到 DOM 脫節錯誤，自動重試恢復渲染... ${message}`))).toBeNull();
  });

  // 2027-01-02 JAVASCRIPT-REACT-5A／59：iPad Chrome（WebKit）的說法
  it('iPhone／iPad 的說法也認得，兩則合成一則；資料庫的同一句話不算', () => {
    const webkit = 'The object can not be found here.';
    const classify = createTranslatedDomDesyncClassifier(() => true);
    expect(classify(exceptionEvent('NotFoundError', webkit))?.fingerprint).toEqual(['dom-desync-translation']);
    expect(classify(consoleEvent(`[ErrorBoundary] 偵測到 DOM 脫節錯誤，自動重試恢復渲染... ${webkit}`))).toBeNull();
    const database = exceptionEvent('IndexedDbTransactionError', `IndexedDB transaction 'Allocate target' failed: NotFoundError: ${webkit}`);
    expect(createTranslatedDomDesyncClassifier(() => true)(database)).toBe(database);
    expect(database.fingerprint).toBeUndefined();
    const notTranslated = exceptionEvent('NotFoundError', webkit);
    expect(createTranslatedDomDesyncClassifier(() => false)(notTranslated)).toBe(notTranslated);
    expect(notTranslated.fingerprint).toBeUndefined();
  });

  it('沒翻譯的頁面、或其他錯誤照常回報', () => {
    const untouched = exceptionEvent('NotFoundError', message);
    expect(createTranslatedDomDesyncClassifier(() => false)(untouched)).toBe(untouched);
    expect(untouched.fingerprint).toBeUndefined();
    const other = exceptionEvent('TypeError', 'x is not a function');
    expect(createTranslatedDomDesyncClassifier(() => true)(other)).toBe(other);
  });

  it('認得出 Edge、Chrome 翻譯過的頁面', () => {
    const page = (html: string) => new DOMParser().parseFromString(html, 'text/html');
    expect(isPageTranslated(page('<html lang="zh-TW"><body><p>石門</p></body></html>'))).toBe(false);
    expect(isPageTranslated(page('<html lang="zh-Hans"><body></body></html>'))).toBe(true);
    expect(isPageTranslated(page('<html lang="zh-TW" class="translated-ltr"><body></body></html>'))).toBe(true);
    expect(isPageTranslated(page('<html lang="zh-TW"><body><p _msttexthash="1">石门</p></body></html>'))).toBe(true);
  });
});

// 2026-12-22 JAVASCRIPT-REACT-4V／4T／48／4W：同一次當機開了 4 個 issue、寄了好幾則告警
describe('Firestore 內部斷言連鎖：一次當機只回報一筆', () => {
  const nested = 'FIRESTORE (12.8.0) INTERNAL ASSERTION FAILED: Unexpected state (ID: b815) CONTEXT: {"Pc":"FIRESTORE (12.8.0) INTERNAL ASSERTION FAILED: Unexpected state (ID: b7de) CONTEXT: {\\"batchId\\":1}"}';
  const root = 'FIRESTORE (12.8.0) INTERNAL ASSERTION FAILED: Unexpected state (ID: b7de) CONTEXT: {"batchId":1}';
  const assertion = (value: string): Parameters<ReturnType<typeof createFirestoreAssertionClassifier>>[0] => ({
    exception: { values: [{ type: 'Error', value }] },
  });

  it('同一頁只回報第一筆，依最源頭的斷言編號歸到固定 issue', () => {
    const classify = createFirestoreAssertionClassifier();
    expect(classify(assertion(root))?.fingerprint).toEqual(['firestore-assertion', 'b7de']);
    expect(classify(assertion(nested))).toBeNull();
    expect(classify({ message: `@firebase/firestore: Firestore (12.8.0): ${nested}` })).toBeNull();
  });

  it('只看到外層訊息時，仍歸到最源頭的編號', () => {
    expect(createFirestoreAssertionClassifier()(assertion(nested))?.fingerprint).toEqual(['firestore-assertion', 'b7de']);
  });

  it('其他錯誤，以及已經歸好類的事件，維持原樣', () => {
    const classify = createFirestoreAssertionClassifier();
    const other = assertion('TypeError: Cannot read properties of undefined');
    expect(classify(other)).toBe(other);
    expect(other.fingerprint).toBeUndefined();
    const storage = { ...assertion(nested), fingerprint: ['browser-indexeddb-lost'] };
    expect(classify(storage)?.fingerprint).toEqual(['browser-indexeddb-lost']);
  });
});
