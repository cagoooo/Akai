import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from './App';
import "./index.css";
import "./styles/tokens.css";
import "./styles/keyframes.css";
import "./styles/loading-progress.css";
import "./styles/sticky-search.css";
import "./styles/blog-article.css";
import { registerServiceWorker } from "./serviceWorkerRegistration"; // Added import
import { initSentry, captureException, isAbortedRequestError, isCefSharpBridgeRejection, isEmptyRejectionReason, isInjectedUserScriptError, isRecaptchaScriptTimeout } from "./lib/sentry";
import { createErrorLogWriter, shouldReportErrorToFirestore } from './lib/errorReporting';
import { isChunkLoadError } from './lib/chunkRecovery';

// 最早初始化 Sentry（必須在 createRoot 前）
initSentry();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

const writeErrorLog = createErrorLogWriter();

// 全域非同步錯誤攔截（Sentry 已自動接 + Firestore 記錄保留作為備援）
window.addEventListener('unhandledrejection', async (event) => {
    // chunk 載入失敗已由上方 self-heal 接手（不是 bug），不再記成錯誤、寫進 errorLogs
    if (isChunkLoadError(event.reason?.message || String(event.reason || ''))) return;
    // 連線中斷（例如預先下載程式分塊時斷線，iOS 是 "Load failed (主機名)"）：對使用者沒有影響，
    // 真正載入分塊失敗時由 chunkRecovery 接手；印成 info 不送 Sentry，也不寫 errorLogs（JAVASCRIPT-REACT-2G）
    if (isAbortedRequestError(event.reason)) {
        console.info('[network] 背景請求連線中斷，已略過:', event.reason?.message);
        return;
    }
    // iPhone App 自己塞進網頁的腳本出錯（堆疊全是 user-script:N）：站方修不到，不送 Sentry、不寫 errorLogs（JAVASCRIPT-REACT-2R）
    if (isInjectedUserScriptError(event.reason)) {
        console.info('[in-app] App 注入腳本出錯，已略過:', event.reason?.message);
        return;
    }
    // Google reCAPTCHA 腳本自己連不上伺服器而逾時：站方修不到，不送 Sentry、不寫 errorLogs（JAVASCRIPT-REACT-3S）
    if (isRecaptchaScriptTimeout(event.reason)) {
        console.info('[recaptcha] Google 驗證腳本連線逾時，已略過:', event.reason?.message);
        return;
    }
    // 沒帶任何原因的拒絕（undefined／null）：無從追查，和 Sentry 內建攔截一樣忽略；不送 Sentry、不寫 errorLogs（JAVASCRIPT-REACT-2Y）
    if (isEmptyRejectionReason(event.reason)) {
        console.info('[unhandledrejection] 沒有附帶原因的 Promise 拒絕，已略過');
        return;
    }
    // 包著 Chrome 的 Windows 軟體（CefSharp，多半是信件連結掃描機器人）自己的橋接出錯：站方修不到，不送 Sentry、不寫 errorLogs
    if (isCefSharpBridgeRejection(event.reason)) {
        console.info('[cefsharp] 外部軟體的橋接物件已消失，已略過:', event.reason?.message ?? event.reason);
        return;
    }
    console.error('Unhandled promise rejection:', event.reason);
    captureException(event.reason, { source: 'unhandledrejection' });
    // 本機開發（含 vite HMR 的 WebSocket 斷線）不寫進正式 errorLogs，
    // 否則會誤觸 Google Chat 告警。console.error 上面已經印過了。
    if (!shouldReportErrorToFirestore()) return;
    // 請求被中止（例如 Firestore 即時連線被關閉）：後端告警本來就當雜訊不推播，
    // 連線一直被切斷時每次重連都會再來一筆，不寫進 errorLogs 以免灌爆寫入量
    if (event.reason?.name === 'AbortError') return;
    // 寫入失敗會自動暫停一段時間，避免儲存壞掉時「寫入失敗 → 新錯誤 → 再寫入」的迴圈
    await writeErrorLog(async () => {
        const { db, isFirebaseAvailable } = await import('./lib/firebase');
        if (!isFirebaseAvailable() || !db) return;
        const { ensureSignedIn } = await import('./lib/authService');
        if (!await ensureSignedIn()) return;
        const { collection, addDoc } = await import('firebase/firestore');
        await addDoc(collection(db, 'errorLogs'), {
            message: event.reason?.message || String(event.reason),
            name: event.reason?.name ?? null, // event.reason 不一定是 Error 物件，Firestore 不接受 undefined
            stack: event.reason?.stack?.substring(0, 2000),
            url: window.location.href,
            userAgent: navigator.userAgent,
            timestamp: new Date().toISOString(),
            level: 'unhandledrejection',
            // P1-4：告警卡片要顯示「這是哪一版壞的」；走既有的 metadata 欄位，不必動 firestore.rules
            metadata: { appVersion: import.meta.env.VITE_APP_VERSION ?? 'unknown' },
        });
    });
});

// 延遲 Service Worker 註冊，確保不影響首屏 TBT
// 2026-12-12：若執行到這裡時頁面已經載完（load 事件早就發生過），之後掛的 load 監聽器永遠等不到，
// Service Worker 就永遠不會註冊（E2E「全新訪客第一次造訪」連續逾時即為此因）。所以已載完就直接執行。
function onPageLoaded() {
  registerServiceWorker();
  // 真實使用者效能監控（RUM）— 上報 LCP / INP / CLS / FCP / TTFB
  // 同時送 GA (全量) + Firestore (25% 取樣)，不影響首屏 TBT
  import('./lib/analytics').then((m) => m.initWebVitals()).catch(() => { /* noop */ });
}
if (document.readyState === 'complete') {
  onPageLoaded();
} else {
  window.addEventListener('load', onPageLoaded, { once: true });
}
