/**
 * 訪客數備援讀取（不經 Firestore SDK 的長連線）
 *
 * 為什麼需要：iOS Safari / 郵件內建瀏覽器偶爾會卡在「開啟本機資料庫（IndexedDB）」，
 * Firestore 的 onSnapshot 既不回資料也不報錯，計數器就永遠停在「—」。
 * visitorStats/global 規則本來就是公開可讀（allow read: if true），
 * 所以逾時後直接用 REST 抓一次，不依賴 SDK 的離線快取與串流。
 */

export interface VisitorStatsSnapshot {
  totalVisits: number;
  dailyVisits?: Record<string, number>;
  milestonesReachedAt?: Record<string, unknown>;
}

type RestValue = {
  integerValue?: string;
  doubleValue?: number;
  timestampValue?: string;
  stringValue?: string;
  mapValue?: { fields?: Record<string, RestValue> };
};

function toNumber(value: RestValue | undefined): number | null {
  if (!value) return null;
  if (typeof value.integerValue === 'string') {
    const n = Number(value.integerValue);
    return Number.isFinite(n) ? n : null;
  }
  if (typeof value.doubleValue === 'number' && Number.isFinite(value.doubleValue)) return value.doubleValue;
  return null;
}

/** 把 Firestore REST 回傳的欄位格式轉成元件要用的簡單物件；格式不符回傳 null */
export function parseVisitorStatsRest(payload: unknown): VisitorStatsSnapshot | null {
  const fields = (payload as { fields?: Record<string, RestValue> } | null)?.fields;
  if (!fields) return null;

  const total = toNumber(fields.totalVisits);
  if (total === null || total < 0) return null;

  const result: VisitorStatsSnapshot = { totalVisits: total };

  const dailyFields = fields.dailyVisits?.mapValue?.fields;
  if (dailyFields) {
    const daily: Record<string, number> = {};
    for (const [day, value] of Object.entries(dailyFields)) {
      const n = toNumber(value);
      if (n !== null) daily[day] = n;
    }
    result.dailyVisits = daily;
  }

  const reachedFields = fields.milestonesReachedAt?.mapValue?.fields;
  if (reachedFields) {
    const reached: Record<string, unknown> = {};
    for (const [milestone, value] of Object.entries(reachedFields)) {
      reached[milestone] = value.timestampValue ?? value.stringValue ?? null;
    }
    result.milestonesReachedAt = reached;
  }

  return result;
}

/** 用 REST 抓一次 visitorStats/global；任何失敗都回傳 null（由呼叫端決定怎麼降級） */
export async function fetchVisitorStatsViaRest(timeoutMs = 8000): Promise<VisitorStatsSnapshot | null> {
  const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID;
  const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
  if (!projectId || !apiKey) return null;

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const url =
      `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(projectId)}` +
      `/databases/(default)/documents/visitorStats/global?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(url, { signal: controller?.signal });
    if (!response.ok) return null;
    return parseVisitorStatsRest(await response.json());
  } catch {
    return null;
  } finally {
    if (timer) clearTimeout(timer);
  }
}
