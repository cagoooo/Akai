/**
 * 老師自備金鑰（BYOK）工具的匿名使用統計：輸入檢查與彙整規則（純函式，方便測試）。
 *
 * 只收「次數、錯誤代碼、裝置類型、來源類型、版本」。名稱不在白名單的一律丟掉，
 * 就算前端寫錯，也不可能把姓名、輔導內容或金鑰存進資料庫。
 */

// selftest：部署後驗證用，不會混進正式工具的數字
export const BYOK_TOOLS = ['counseling', 'report', 'photopoet', 'selftest'] as const;
export type ByokTool = (typeof BYOK_TOOLS)[number];
/** 納入每日合併摘要與後台切換的正式工具清單 */
export const DIGEST_TOOLS = ['counseling', 'report', 'photopoet'] as const;

const COUNT_KEYS = new Set([
  'open', 'dayOpen', 'firstOpen',
  // 輔導紀錄小幫手（BYOK）
  'genOk', 'genFail', 'batchOk', 'batchFail', 'rewriteOk', 'rewriteFail',
  'keyOk', 'keyFail', 'copyPrompt', 'demo', 'sendPc', 'keyGuide', 'keyPage', 'keyFormat',
  'stuck', 'nameWarn', 'modelSwitch', 'saveFail', 'jsError',
  // 領域共備GO（登入與流程漏斗）
  'loginClick', 'loginOk', 'loginFail',
  'photoAdd', 'photoReject', 'photoOk', 'photoFail',
  'summaryOk', 'summaryFail',
  'exportWord', 'exportPdf', 'quotaOut', 'skillClick',
  // 點亮詩意 Pro（流程漏斗與產出互動）
  'urlFetchOk', 'urlFetchFail',
  'poemOk', 'poemFail', 'poemRegen', 'publishWall',
  'downloadImg', 'copyPoem', 'printPoem', 'sharePoem', 'ttsPlay',
  'turnstileFail',
]);
const DEVICES = new Set(['mobile', 'tablet', 'desktop']);
const SOURCES = new Set([
  'direct', 'akai', 'threads', 'facebook', 'instagram', 'line', 'google', 'school', 'other',
]);
const CODE_RX =
  /^(?:[45]\d{2}(?::[A-Z_]{1,40})?|network|timeout|incomplete|blocked|nomodel|other|unauthenticated|appcheck|turnstile|quota-daily|quota-hourly|billing-depleted|safety-blocked|empty-output|internal|popup-blocked|file-unsupported|file-too-large|url-fetch-fail|image-compress-fail|download-fail|share-fail|save-fail|auth-fail|js:(?:TypeError|ReferenceError|RangeError|SyntaxError|QuotaExceededError|InvalidStateError|NotAllowedError|Error):(?:app|sw-register):\d{1,5})$/;
const VERSION_RX = /^(?:\d{4}\.\d{2}\.\d{2}-\d{1,3}|v?\d+\.\d+\.\d+)$/;

const MAX_COUNT_PER_KEY = 50;
const MAX_CODES_PER_REPORT = 10;
/** 同一天同一類最多幾種不同的鍵，避免有人亂灌把文件撐大 */
export const MAX_DISTINCT_KEYS = 60;

export interface ByokReport {
  tool: ByokTool;
  version: string;
  device: string;
  source: string;
  counts: Record<string, number>;
  codes: Record<string, number>;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function cleanCounts(value: unknown, allowed: (key: string) => boolean): Record<string, number> {
  if (!isRecord(value)) return {};
  const out: Record<string, number> = {};
  for (const [key, raw] of Object.entries(value).slice(0, 40)) {
    if (!allowed(key) || typeof raw !== 'number' || !Number.isInteger(raw) || raw < 1) continue;
    out[key] = Math.min(raw, MAX_COUNT_PER_KEY);
  }
  return out;
}

/** 檢查並清理一筆回報；不合格回傳 null */
export function parseByokReport(input: unknown): ByokReport | null {
  let data: unknown = input;
  if (typeof input === 'string') {
    if (input.length > 4000) return null;
    try {
      data = JSON.parse(input);
    } catch {
      return null;
    }
  }
  if (!isRecord(data) || !(BYOK_TOOLS as readonly unknown[]).includes(data.tool)) return null;
  const counts = cleanCounts(data.counts, (key) => COUNT_KEYS.has(key));
  if (!Object.keys(counts).length) return null;
  const codes = Object.fromEntries(
    Object.entries(cleanCounts(data.codes, (key) => CODE_RX.test(key))).slice(0, MAX_CODES_PER_REPORT),
  );
  return {
    tool: data.tool as ByokTool,
    version: typeof data.version === 'string' && VERSION_RX.test(data.version) ? data.version : 'unknown',
    device: typeof data.device === 'string' && DEVICES.has(data.device) ? data.device : 'unknown',
    source: typeof data.source === 'string' && SOURCES.has(data.source) ? data.source : 'other',
    counts,
    codes,
  };
}

/** 新的鍵超過上限時併到 other；已經有的鍵照常累加 */
export function capKeys(
  incoming: Record<string, number>,
  existing: Record<string, unknown> | undefined,
): Record<string, number> {
  const known = new Set(Object.keys(existing || {}));
  const out: Record<string, number> = {};
  for (const [key, n] of Object.entries(incoming)) {
    const target = known.has(key) || known.size < MAX_DISTINCT_KEYS ? key : 'other';
    known.add(target);
    out[target] = (out[target] || 0) + n;
  }
  return out;
}

/**
 * 這筆回報要累加到當日文件的哪些欄位。
 * 空的欄位一定要省略：Firestore 用 merge 寫入空的 map，會把當天已累積的內容清空。
 */
export function buildDayIncrements(
  report: ByokReport,
  existing: Record<string, unknown> | undefined,
): Record<string, Record<string, number>> {
  const map = (key: string) => {
    const value = existing?.[key];
    return isRecord(value) ? value : undefined;
  };
  // 裝置與來源只在「開啟」時計一次，避免同一個人操作越多次占比越高
  const opens = report.counts.open || 0;
  const all = {
    counts: report.counts,
    codes: capKeys(report.codes, map('codes')),
    versions: capKeys({ [report.version]: 1 }, map('versions')),
    devices: opens ? { [report.device]: opens } : {},
    sources: opens ? { [report.source]: opens } : {},
  };
  return Object.fromEntries(Object.entries(all).filter(([, value]) => Object.keys(value).length > 0));
}

/**
 * 每個來源 IP 每分鐘的上限。只放在記憶體，不寫進資料庫；
 * 全校常共用同一個對外 IP，所以額度放寬。
 */
export class MemoryRateLimiter {
  private hits = new Map<string, { count: number; startedAt: number }>();

  constructor(private readonly limit = 240, private readonly windowMs = 60_000) {}

  allow(key: string, now: number): boolean {
    if (this.hits.size > 5000) this.hits.clear();
    const cur = this.hits.get(key);
    if (!cur || now - cur.startedAt >= this.windowMs) {
      this.hits.set(key, { count: 1, startedAt: now });
      return true;
    }
    cur.count += 1;
    return cur.count <= this.limit;
  }
}
