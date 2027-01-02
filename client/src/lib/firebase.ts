// Firebase 初始化設定
import { initializeApp, FirebaseApp } from 'firebase/app';
import { createAppCheckReadiness } from './appCheckReadiness';
import { waitForRecaptcha } from './recaptchaLoader';
import { userInteractionReady } from './userInteraction';
import {
  initializeFirestore,
  memoryLocalCache,
  persistentLocalCache,
  persistentSingleTabManager,
  Firestore,
} from 'firebase/firestore';
import {
  initializeAuth,
  indexedDBLocalPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  inMemoryPersistence,
  Auth,
} from 'firebase/auth';
import { isBrowserStorageAvailable } from './browserStorage';
import { getFirestoreCacheMode } from './firestoreCacheLease';
import { isInAppBrowser } from './browserDetection';

// 從環境變數讀取 Firebase 設定
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || '',
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || '',
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || '',
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: import.meta.env.VITE_FIREBASE_APP_ID || '',
};

// 檢查是否有有效的 Firebase 設定
const hasValidConfig = firebaseConfig.apiKey && firebaseConfig.projectId;
const appCheckSiteKey = import.meta.env.VITE_FIREBASE_APPCHECK_SITE_KEY || '';
// 2027-01-02 節費調整：reCAPTCHA Enterprise 每月超過 10,000 次即固定收費 US$8/月（~NT$264），
// 預設停用 App Check（僅顯式設定 VITE_FIREBASE_APPCHECK_ENABLED=true 才啟用），後端改由 Auth + UID/IP 限流 + 冪等去重防護。
const appCheckEnabled = import.meta.env.VITE_FIREBASE_APPCHECK_ENABLED === 'true';

let app: FirebaseApp | null = null;
let db: Firestore | null = null;
let auth: Auth | null = null;

// 沒有合法驗證時回傳 false，不能把「初始化結束」當成「驗證通過」。
let checkAppCheckReadiness: (maxWaitMs?: number) => Promise<boolean> = async () => false;

if (hasValidConfig) {
  try {
    // 初始化 Firebase
    app = initializeApp(firebaseConfig);

    // 本機 / CI E2E（localhost）略過受保護統計，避免開發測試污染正式數據
    const isLocalhost = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(window.location.hostname);
    if (isLocalhost) {
      console.info('Firebase 統計送出：本機網址略過');
    } else if (appCheckEnabled && appCheckSiteKey) {
      const firebaseApp = app;
      checkAppCheckReadiness = createAppCheckReadiness(async () => {
        const { initializeAppCheck, ReCaptchaEnterpriseProvider, getToken } = await import('firebase/app-check');
        // reCAPTCHA 不可用時不啟用 App Check，否則 Auth 與 Firestore 會跟著無限期等待（見 recaptchaLoader.ts）
        await waitForRecaptcha();
        const appCheck = initializeAppCheck(firebaseApp, {
          provider: new ReCaptchaEnterpriseProvider(appCheckSiteKey),
          isTokenAutoRefreshEnabled: true,
        });
        return async () => (await getToken(appCheck)).token;
      }, userInteractionReady);
    } else {
      // 預設不呼叫 reCAPTCHA Enterprise，仍延後到首次使用者互動後才允許送出公開統計
      checkAppCheckReadiness = async () => {
        await userInteractionReady;
        return true;
      };
    }

    // 瀏覽器擋掉本機儲存（Safari「阻擋所有 Cookie」等）時，離線快取一啟動就丟 SecurityError，
    // 整個 Firestore 掛掉；改用只放記憶體的快取，讀寫照常，只是不能離線（JAVASCRIPT-REACT-31）
    const storageAvailable = isBrowserStorageAvailable();
    if (!storageAvailable) console.info('瀏覽器不允許本機儲存，Firestore 改用記憶體快取、登入只記這一次');

    // 使用單分頁離線快取（forceOwnership: false），不啟用多分頁同步：
    // Firebase Web SDK（firebase/firebase-js-sdk#10558，12.8.0 至最新 main 皆未修）在多分頁模式下，
    // 若次分頁查詢被後端拒絕（如匿名登入跨分頁同步延遲），主分頁 removeAndCleanupTarget 讀不到
    // queriesByTarget.get(targetId) 會丟 TypeError，接著整個 AsyncQueue 鎖死 b815 直到重新整理
    // （2026-11-30 JAVASCRIPT-REACT-3M～3P，iPhone Safari）。
    // 新版分頁先用 Web Locks 協調：只有持鎖分頁啟用 IndexedDB，其餘分頁直接使用記憶體。
    // 不支援 Web Locks 時維持原有 Firebase 單分頁行為，避免清除或接管既有離線資料。
    // 臉書、LINE 等 App 內建瀏覽器的 IndexedDB 常中途出錯，待送出的寫入紀錄一不見，整個 Firestore 就鎖死
    // （2026-12-22 JAVASCRIPT-REACT-4V：iPhone 臉書，b7de batchId 1 → b815）；停留時間短，用不到離線快取
    db = initializeFirestore(app, {
      localCache: storageAvailable && !isInAppBrowser() && getFirestoreCacheMode() === 'persistent'
        ? persistentLocalCache({ tabManager: persistentSingleTabManager({ forceOwnership: false }) })
        : memoryLocalCache(),
    });

    // 初始化 Authentication
    // 不用 getAuth()：它預設掛上 browserPopupRedirectResolver，每頁都會載入 ~93KB 的
    // __/auth/iframe.js。一般訪客只需要匿名登入，彈窗 resolver 改在 signInWithGoogle 才帶入。
    // persistence 與 getAuth() 預設相同。
    auth = initializeAuth(app, {
      persistence: storageAvailable
        ? [indexedDBLocalPersistence, browserLocalPersistence, browserSessionPersistence]
        : inMemoryPersistence,
    });

    console.log('Firebase 初始化成功（含離線快取）');
  } catch (error) {
    console.error('Firebase 初始化失敗:', error);
  }
} else {
  console.warn('Firebase 設定未完成，使用本地模式。請確認環境變數已設定。');
}

// 導出 - 可能為 null 如果設定無效
export { db, auth };
export default app;

/**
 * 首次操作後才初始化驗證；取得有效 token 才回傳 true。
 * 驗證失敗或操作後等待逾時回傳 false，呼叫端不得送受保護請求。
 */
export function waitForAppCheck(maxWaitMs = 10_000): Promise<boolean> {
  return checkAppCheckReadiness(maxWaitMs);
}

// 輔助函式：檢查 Firebase 是否可用
export function isFirebaseAvailable(): boolean {
  return db !== null;
}

// 輔助函式：檢查 Auth 是否可用
export function isAuthAvailable(): boolean {
  return auth !== null;
}
