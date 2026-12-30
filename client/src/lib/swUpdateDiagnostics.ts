import { safeDiagnostic } from '@/lib/safeDiagnostic';
import { noteUpdateCheckLimited, takePersistentLimitReport } from '@/lib/updateCheckGate';

/**
 * Chrome 在「更新檢查／第一次註冊抓不到 sw.js」時丟的訊息：404、5xx、或不明的網路錯誤。
 * 第一次註冊（register）與更新檢查（update）的措辭只差 register／update
 * （2026-11-21 JAVASCRIPT-REACT-2Z：Android App 內建瀏覽器註冊時拿到 503，伺服器隨後正常）。
 * 腳本執行失敗、MIME 錯誤等代表程式本身有問題的訊息不在此列，照常回報。
 */
const SW_SCRIPT_FETCH_FAILURE = new RegExp(
  '^Failed to (?:update|register) a ServiceWorker for scope .+: (?:Not found'
  + '|A bad HTTP response code \\(\\d{3}\\) was received when fetching the script\\.'
  + '|An unknown error occurred when fetching the script\\.)$',
  's',
);

/**
 * Safari／iOS（含 iOS 版 Chrome，底層同為 WebKit）抓不到 sw.js 時丟的是 SecurityError「Script … load failed」
 * （2026-10-17 JAVASCRIPT-REACT-16）。DOMException 在部分環境不繼承 Error，只看 name 與 message。
 */
const WEBKIT_SW_SCRIPT_LOAD_FAILURE = /^Script \S+\/sw\.js load failed$/;

/**
 * Safari／iOS 在連不上網路時（例如分頁閒置 20 多分鐘後切回、網路還沒恢復），update() 丟的是只有
 * 「Internal error」的 TypeError（2026-11-17 JAVASCRIPT-REACT-2H：iPhone Safari，同一刻 6 筆 version.json 也全部失敗）。
 * 訊息沒有線索，交給下面的 HEAD 探測判斷：連不上或伺服器正常都不回報，伺服器真的回錯才回報。
 */
const WEBKIT_SW_UPDATE_INTERNAL_ERROR = 'Internal error';

export function isServiceWorkerScriptFetchFailure(error: unknown): boolean {
  if (error instanceof Error && SW_SCRIPT_FETCH_FAILURE.test(error.message)) return true;
  const { name, message } = (error ?? {}) as { name?: unknown; message?: unknown };
  if (name === 'TypeError' && message === WEBKIT_SW_UPDATE_INTERNAL_ERROR) return true;
  // 同一句話有的版本丟 SecurityError、有的丟 TypeError（2026-12-09 JAVASCRIPT-REACT-1X，之後伺服器正常）
  return (name === 'SecurityError' || name === 'TypeError')
    && typeof message === 'string' && WEBKIT_SW_SCRIPT_LOAD_FAILURE.test(message);
}

/** Chrome 會把狀態碼寫在訊息裡；429 是伺服器的流量限制，不是 sw.js 壞掉（2026-12-30 JAVASCRIPT-REACT-55） */
export function isServiceWorkerRateLimited(error: unknown): boolean {
  return error instanceof Error && SW_SCRIPT_FETCH_FAILURE.test(error.message)
    && error.message.includes('HTTP response code (429)');
}

interface ReportOptions {
  /** 回報時的前置文字（更新檢查與第一次註冊共用同一套判斷） */
  label?: string;
  swUrl?: string;
  fetchImpl?: typeof fetch;
  report?: typeof safeDiagnostic;
}

/**
 * 背景更新檢查失敗時的回報：先確認伺服器上的 sw.js 是否真的有問題。
 * 訪客網路中斷、換版瞬間或 CDN 暫時失靈都會讓單次檢查抓不到 sw.js，3 分鐘後的下一次檢查會自己恢復，不需要告警；
 * 只有伺服器明確回應非 2xx（可能真的少了 sw.js）才回報。
 * SW 只攔截 GET，HEAD 探測直接走網路，不會被 Service Worker 自己的快取蓋過。
 */
export async function reportServiceWorkerUpdateFailure(error: unknown, options: ReportOptions = {}): Promise<void> {
  const {
    label = '[PWA] 更新檢查失敗：',
    swUrl = `${import.meta.env.BASE_URL}sw.js`,
    fetchImpl = (input, init) => fetch(input, init),
    report = safeDiagnostic,
  } = options;

  // Safari：這個註冊目前沒有任何 worker（剛安裝失敗、被清掉網站資料或正在換手），update() 會丟 InvalidStateError。
  // 網站本身沒問題，下次檢查或重新整理後會重新註冊，不需要告警（2026-10-13 iPhone Safari 告警）
  // DOMException 在部分環境不繼承 Error，只看 name
  if ((error as { name?: unknown } | null)?.name === 'InvalidStateError') {
    console.info('[PWA] 更新檢查略過：目前沒有可更新的 Service Worker，稍後自動重試');
    return;
  }

  // 已經知道是 429：不再送 HEAD 探測，那只會讓限流更久
  let limited = isServiceWorkerRateLimited(error);
  let retryAfter: string | null = null;

  if (!limited && isServiceWorkerScriptFetchFailure(error)) {
    try {
      const response = await fetchImpl(swUrl, { method: 'HEAD', cache: 'no-store' });
      if (response.ok) {
        console.info('[PWA] 更新檢查暫時抓不到 sw.js，重新確認伺服器正常，下次檢查會自動重試');
        return;
      }
      if (response.status === 429) {
        limited = true;
        retryAfter = response.headers.get('Retry-After');
      }
    } catch {
      // 連伺服器都連不上＝訪客的網路問題，不是網站的錯
      console.info('[PWA] 更新檢查失敗：目前連不上伺服器，稍後自動重試');
      return;
    }
  }

  if (limited) {
    noteUpdateCheckLimited(retryAfter);
    // 單次限流會自己恢復；連續好幾輪都被限流才回報，讓我們知道狀況沒有緩解
    if (!takePersistentLimitReport()) {
      console.info('[PWA] 伺服器暫時限制流量（429），更新檢查先暫停幾分鐘，網站可照常使用');
      return;
    }
  }

  report(label, error, 'warn');
}

/**
 * 第一次註冊 Service Worker 失敗：和更新檢查同一套判斷——抓不到 sw.js 時先問伺服器，
 * 伺服器正常或連不上都不回報（網站照常運作，只是這次沒裝上離線功能，下次開頁會再註冊）。
 */
export function reportServiceWorkerRegistrationFailure(error: unknown, options: Omit<ReportOptions, 'label'> = {}): Promise<void> {
  return reportServiceWorkerUpdateFailure(error, { ...options, label: 'Service Worker 註冊失敗：' });
}
