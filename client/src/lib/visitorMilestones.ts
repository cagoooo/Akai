/**
 * 訪客里程碑 SSOT（P0-4，2026-07-28）
 *
 * 過去 `BulletinVisitorCounter` 與 `VisitorCounter` 各自維護一份 MILESTONES 且內容不同
 * （前者有 2000／100000，後者沒有），同一個網站會算出不同的「下個里程碑」。這裡統一。
 *
 * 級距設計：讓「下一個里程碑」永遠在看得到的距離內。
 * 舊版 10000 → 50000 是一次跳 5 倍，訪客會在「11% → 12%」這種幾乎不動的區間卡好幾個月，
 * 進度條又會變回「看起來沒在動」——正是 v3.6.99 要解決的體感問題。
 * 因此在 10000 之後補上 20000／30000，讓每一段大致落在可預期的成長區間。
 */
export const VISITOR_MILESTONES: readonly number[] = [
  100, 500, 1000, 2000, 5000, 10000, 20000, 30000, 50000, 100000,
];

const LAST_MILESTONE = VISITOR_MILESTONES[VISITOR_MILESTONES.length - 1];

export interface MilestoneProgress {
  /** 下一個要衝的里程碑（已達成最後一關時等於最後一關） */
  nextMilestone: number;
  /** 已達成的上一個里程碑（尚未達成任何一關時為 0） */
  prevMilestone: number;
  /** 對 nextMilestone 的絕對比例 0–100（不是上一關到下一關的區間比例） */
  progress: number;
  /** 顯示用整數百分比：沒真的達標就不會顯示 100 */
  progressLabel: number;
  /** 還差幾人 */
  remaining: number;
  /** 已達成最後一個里程碑 */
  achievedAll: boolean;
  /** 已達成的里程碑在軌道上的位置（0–100）；沒有或已達成全部時為 null */
  prevMarkerPercent: number | null;
}

/**
 * 算出訪客數對應的里程碑進度。
 *
 * ⚠️ 用「對下個里程碑的絕對比例」而不是「上一關到下一關的區間比例」：
 * 舊版 5,448 人朝 10,000 邁進只顯示 8%（因為算的是 448/5000），
 * 但進度條兩端標的是 5,000 與 10,000，訪客讀到的是「快到一半了」，兩者對不起來。
 */
export function getMilestoneProgress(totalVisits: number): MilestoneProgress {
  const visits = Number.isFinite(totalVisits) && totalVisits > 0 ? totalVisits : 0;
  const achievedAll = visits >= LAST_MILESTONE;
  const nextMilestone = VISITOR_MILESTONES.find((m) => m > visits) ?? LAST_MILESTONE;
  const prevMilestone = [...VISITOR_MILESTONES].reverse().find((m) => m <= visits) ?? 0;

  const progress = achievedAll ? 100 : Math.min(100, Math.max(0, (visits / nextMilestone) * 100));

  return {
    nextMilestone,
    prevMilestone,
    progress,
    progressLabel: achievedAll ? 100 : Math.min(99, Math.round(progress)),
    remaining: Math.max(0, nextMilestone - visits),
    achievedAll,
    prevMarkerPercent:
      !achievedAll && prevMilestone > 0 ? (prevMilestone / nextMilestone) * 100 : null,
  };
}

/** 從這一關起才在首頁放慶祝貼紙與倒數（與後端 NOTIFY_VISITOR_MILESTONES 對齊） */
export const CELEBRATE_FROM_MILESTONE = 10000;
/** 距離大關卡還差多少人以內，提前切換為衝刺倒數模式 */
export const COUNTDOWN_LEAD_VISITS = 500;
/** 慶祝貼紙與暖金賀幅顯示幾天 */
export const CELEBRATION_DAYS = 14;
/** 後端沒記到達成時間時的備援：超過里程碑還不到這麼多人，視為剛達成 */
const CELEBRATION_FALLBACK_VISITS = 300;
const DAY_MS = 24 * 60 * 60 * 1000;

export interface MilestoneCountdown {
  targetMilestone: number;
  remaining: number;
  progress: number;
}

export type MilestonePhase =
  | { phase: 'celebrating'; milestone: number; daysSince: number | null }
  | { phase: 'countdown'; milestone: number; remaining: number }
  | { phase: 'normal'; milestone: number; remaining: number };

/** 統一解析後端達成時間（相容毫秒數、Firestore Timestamp、以及 REST 備援的 ISO 字串） */
export function parseMilestoneTimestamp(raw: unknown): number | null {
  if (typeof raw === 'number' && Number.isFinite(raw)) return raw;
  if (typeof raw === 'string') {
    const parsed = Date.parse(raw);
    return Number.isFinite(parsed) ? parsed : null;
  }
  if (raw && typeof (raw as { toMillis?: unknown }).toMillis === 'function') {
    const ms = (raw as { toMillis: () => number }).toMillis();
    return typeof ms === 'number' && Number.isFinite(ms) ? ms : null;
  }
  return null;
}

/** 將 milestonesReachedAt 壓平成可存進 localStorage 的毫秒數字典 */
export function serializeReachedAt(
  reachedAt: Record<string, unknown> | undefined,
): Record<string, number> {
  const out: Record<string, number> = {};
  if (!reachedAt) return out;
  for (const [key, value] of Object.entries(reachedAt)) {
    const ms = parseMilestoneTimestamp(value);
    if (ms !== null) out[key] = ms;
  }
  return out;
}

/**
 * 首頁要不要顯示「突破 N 人次」慶祝貼紙；要的話回傳該里程碑。
 *
 * @param reachedAt 後端記錄的 milestonesReachedAt（值是 Firestore Timestamp、毫秒數或 ISO 字串）
 */
export function getMilestoneCelebration(
  totalVisits: number,
  reachedAt: Record<string, unknown> | undefined,
  nowMs: number = Date.now(),
): number | null {
  const { prevMilestone } = getMilestoneProgress(totalVisits);
  if (prevMilestone < CELEBRATE_FROM_MILESTONE) return null;

  const reachedMs = parseMilestoneTimestamp(reachedAt?.[String(prevMilestone)]);
  if (reachedMs !== null) {
    return nowMs - reachedMs < CELEBRATION_DAYS * DAY_MS ? prevMilestone : null;
  }
  return totalVisits - prevMilestone < CELEBRATION_FALLBACK_VISITS ? prevMilestone : null;
}

/** 距離大關卡 ≤ COUNTDOWN_LEAD_VISITS 人以內時，回傳倒數資訊；否則回傳 null */
export function getMilestoneCountdown(totalVisits: number): MilestoneCountdown | null {
  const { nextMilestone, remaining, progress, achievedAll } = getMilestoneProgress(totalVisits);
  if (achievedAll || nextMilestone < CELEBRATE_FROM_MILESTONE) return null;
  if (remaining <= 0 || remaining > COUNTDOWN_LEAD_VISITS) return null;
  return {
    targetMilestone: nextMilestone,
    remaining,
    progress,
  };
}

/** 判斷目前首頁應處於「慶祝期」「倒數衝刺期」或「一般狀態」 */
export function getMilestonePhase(
  totalVisits: number,
  reachedAt: Record<string, unknown> | undefined,
  nowMs: number = Date.now(),
): MilestonePhase {
  const celebrating = getMilestoneCelebration(totalVisits, reachedAt, nowMs);
  if (celebrating !== null) {
    const reachedMs = parseMilestoneTimestamp(reachedAt?.[String(celebrating)]);
    const daysSince = reachedMs !== null ? Math.max(0, Math.floor((nowMs - reachedMs) / DAY_MS)) : null;
    return { phase: 'celebrating', milestone: celebrating, daysSince };
  }
  const countdown = getMilestoneCountdown(totalVisits);
  if (countdown !== null) {
    return { phase: 'countdown', milestone: countdown.targetMilestone, remaining: countdown.remaining };
  }
  const { nextMilestone, remaining } = getMilestoneProgress(totalVisits);
  return { phase: 'normal', milestone: nextMilestone, remaining };
}

/** 格式化指定里程碑的達成日期（YYYY/MM/DD）；資料缺漏時回傳 null */
export function formatMilestoneDate(
  reachedAt: Record<string, unknown> | undefined,
  milestone: number,
): string | null {
  const ms = parseMilestoneTimestamp(reachedAt?.[String(milestone)]);
  if (ms === null) return null;
  const d = new Date(ms);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}/${month}/${day}`;
}

const CONFETTI_FIRED_KEY_PREFIX = 'akai_visitor_confetti_fired_';
const BANNER_DISMISSED_KEY_PREFIX = 'akai_visitor_banner_dismissed_';

export function hasAutoFiredCelebration(milestone: number): boolean {
  try {
    return localStorage.getItem(`${CONFETTI_FIRED_KEY_PREFIX}${milestone}`) === '1';
  } catch {
    return false;
  }
}

export function markAutoFiredCelebration(milestone: number): void {
  try {
    localStorage.setItem(`${CONFETTI_FIRED_KEY_PREFIX}${milestone}`, '1');
  } catch { /* 私密模式等情況下略過 */ }
}

export function isCelebrationBannerDismissed(milestone: number): boolean {
  try {
    return localStorage.getItem(`${BANNER_DISMISSED_KEY_PREFIX}${milestone}`) === '1';
  } catch {
    return false;
  }
}

export function dismissCelebrationBanner(milestone: number): void {
  try {
    localStorage.setItem(`${BANNER_DISMISSED_KEY_PREFIX}${milestone}`, '1');
  } catch { /* 私密模式等情況下略過 */ }
}

export type PreviewMilestoneMode =
  | { kind: 'countdown'; target: number }
  | { kind: 'celebrating'; milestone: number };

/**
 * 解析網址列的純前端預覽參數 `?previewMilestone=countdown` 或 `?previewMilestone=20000`。
 * 僅允許已知大關卡（≥ 10,000），避免無效參數破壞版面；預覽模式不會寫入資料庫或 localStorage。
 */
export function parsePreviewMilestoneMode(search: string): PreviewMilestoneMode | null {
  if (!search) return null;
  try {
    const raw = new URLSearchParams(search).get('previewMilestone')?.trim();
    if (!raw) return null;
    if (raw === 'countdown') return { kind: 'countdown', target: 20000 };
    if (/^\d+$/.test(raw)) {
      const value = Number(raw);
      if (value >= CELEBRATE_FROM_MILESTONE && VISITOR_MILESTONES.includes(value)) {
        return { kind: 'celebrating', milestone: value };
      }
    }
    return null;
  } catch {
    return null;
  }
}

/** 依預覽模式產生純前端模擬訪客資料 */
export function getPreviewVisitorSnapshot(
  mode: PreviewMilestoneMode,
  nowMs: number = Date.now(),
): { totalVisits: number; milestonesReachedAt: Record<string, number> } {
  if (mode.kind === 'countdown') {
    return {
      totalVisits: Math.max(0, mode.target - 112),
      milestonesReachedAt: {},
    };
  }
  return {
    totalVisits: mode.milestone + 18,
    milestonesReachedAt: { [String(mode.milestone)]: nowMs },
  };
}

/**
 * 依最近的成長速度估算還要多久達成下一個里程碑。
 * 把「還差 4,552 人」這種靜態數字變成「大約 2 個月」這種有盼頭的敘事。
 *
 * @param remaining 還差幾人
 * @param visitsPerDay 最近的每日平均訪客數
 * @returns 可直接顯示的字串；資料不足以估算時回傳 null
 */
export function estimateTimeToMilestone(remaining: number, visitsPerDay: number): string | null {
  if (remaining <= 0) return null;
  if (!Number.isFinite(visitsPerDay) || visitsPerDay <= 0) return null;

  const days = Math.ceil(remaining / visitsPerDay);
  if (days <= 1) return '快到了';
  if (days < 14) return `約 ${days} 天`;
  if (days < 60) return `約 ${Math.round(days / 7)} 週`;
  if (days < 365) return `約 ${Math.round(days / 30)} 個月`;
  return '還要一陣子';
}
