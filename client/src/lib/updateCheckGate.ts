/**
 * 更新檢查（version.json 與 sw.js）共用的節流與退避。
 *
 * 2026-12-30 JAVASCRIPT-REACT-55：GitHub Pages 對更新檢查回 429（流量限制）。當時切回分頁一次，
 * 工具頁會送 4 筆、首頁 6 筆 version.json，被限流後也照原本節奏繼續問，還多送 HEAD 探測。
 * 更新檢查晚幾分鐘沒有影響，所以被限流時先停下來，讓正常瀏覽的請求優先。
 */
const MINUTE = 60_000;
/** 成功檢查後這段時間內的重複觸發（visibilitychange 與 focus 會同時發生）沿用同一結果 */
const MIN_CHECK_GAP_MS = 30_000;
const BACKOFF_BASE_MS = 5 * MINUTE;
const BACKOFF_MAX_MS = 30 * MINUTE;
const RETRY_AFTER_MAX_MS = 60 * MINUTE;
/** 連續幾輪都被限流才值得回報（單次限流會自己恢復，網站照常可用） */
const REPORT_AFTER_ROUNDS = 3;

// 用 performance.now()：不受電腦自動對時往回調影響
let pausedUntil = 0;
let limitedRounds = 0;
let reported = false;

export function isUpdateCheckPaused(): boolean {
  return performance.now() < pausedUntil;
}

/** Retry-After 可能是秒數或日期；看不懂就回 0，改用預設退避 */
function parseRetryAfterMs(value: string | null | undefined): number {
  if (!value) return 0;
  const seconds = Number(value);
  const ms = Number.isFinite(seconds) ? seconds * 1000 : Date.parse(value) - Date.now();
  return Number.isFinite(ms) ? Math.min(Math.max(ms, 0), RETRY_AFTER_MAX_MS) : 0;
}

/** 伺服器回 429：暫停後續檢查。同一輪 version.json 與 sw.js 都被限流只算一次。 */
export function noteUpdateCheckLimited(retryAfter?: string | null): void {
  if (isUpdateCheckPaused()) return;
  limitedRounds += 1;
  const backoff = Math.min(BACKOFF_BASE_MS * 2 ** (limitedRounds - 1), BACKOFF_MAX_MS);
  // 加一點隨機量，避免同一個網路下的多台裝置在同一秒一起重試
  const jitter = (crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32) * MINUTE;
  pausedUntil = performance.now() + Math.max(backoff, parseRetryAfterMs(retryAfter)) + jitter;
}

/** 是否該把「持續被限流」回報出去；同一頁只回報一次 */
export function takePersistentLimitReport(): boolean {
  if (reported || limitedRounds < REPORT_AFTER_ROUNDS) return false;
  reported = true;
  return true;
}

/**
 * 把一種檢查包成「共用」版本：進行中的直接共用、剛成功的沿用結果、被限流時不送。
 * run 回傳 null 代表這次沒拿到結果；一般斷線不會被沿用，網路恢復後可以馬上再檢查。
 */
export function shareCheck<T>(run: () => Promise<T | null>): () => Promise<T | null> {
  let inFlight: Promise<T | null> | null = null;
  let last: { at: number; value: T } | null = null;
  return () => {
    if (inFlight) return inFlight;
    if (last && performance.now() - last.at < MIN_CHECK_GAP_MS) return Promise.resolve(last.value);
    if (isUpdateCheckPaused()) return Promise.resolve(null);
    inFlight = run()
      .then((value) => {
        last = value === null ? null : { at: performance.now(), value };
        // 同一輪另一種檢查若剛被限流，保留它設下的等待時間
        if (value !== null && !isUpdateCheckPaused()) limitedRounds = 0;
        return value;
      })
      .finally(() => { inFlight = null; });
    return inFlight;
  };
}

export function resetUpdateCheckGateForTests(): void {
  pausedUntil = 0;
  limitedRounds = 0;
  reported = false;
}
