import { describe, expect, it, beforeEach } from 'vitest';
import {
  VISITOR_MILESTONES,
  COUNTDOWN_LEAD_VISITS,
  dismissCelebrationBanner,
  estimateTimeToMilestone,
  formatMilestoneDate,
  getMilestoneCelebration,
  getMilestoneCountdown,
  getMilestonePhase,
  getMilestoneProgress,
  getPreviewVisitorSnapshot,
  hasAutoFiredCelebration,
  isCelebrationBannerDismissed,
  markAutoFiredCelebration,
  parsePreviewMilestoneMode,
} from '../visitorMilestones';

describe('getMilestoneProgress', () => {
  it('用「對下個里程碑的絕對比例」，不是上一關到下一關的區間比例', () => {
    // 舊版會算成 (5448-5000)/5000 = 8%，與進度條兩端標示的 5,000／10,000 對不起來
    const result = getMilestoneProgress(5448);
    expect(result.nextMilestone).toBe(10000);
    expect(result.prevMilestone).toBe(5000);
    expect(result.progressLabel).toBe(54);
    expect(result.remaining).toBe(4552);
    expect(result.prevMarkerPercent).toBe(50);
  });

  it('沒真的達標就不會顯示 100%', () => {
    const result = getMilestoneProgress(9999);
    expect(result.achievedAll).toBe(false);
    expect(result.progressLabel).toBe(99);
    expect(result.remaining).toBe(1);
  });

  it('達成最後一個里程碑後顯示 100% 且不再有下一關', () => {
    const last = VISITOR_MILESTONES[VISITOR_MILESTONES.length - 1];
    const result = getMilestoneProgress(last + 5000);
    expect(result.achievedAll).toBe(true);
    expect(result.progress).toBe(100);
    expect(result.progressLabel).toBe(100);
    expect(result.remaining).toBe(0);
    expect(result.prevMarkerPercent).toBeNull();
  });

  it('尚未達成任何里程碑時不畫刻度', () => {
    const result = getMilestoneProgress(37);
    expect(result.nextMilestone).toBe(100);
    expect(result.prevMilestone).toBe(0);
    expect(result.prevMarkerPercent).toBeNull();
  });

  it.each([0, -5, Number.NaN])('異常訪客數 %s 視為 0，不會爆掉', (input) => {
    const result = getMilestoneProgress(input);
    expect(result.progress).toBe(0);
    expect(result.nextMilestone).toBe(100);
  });

  it('里程碑級距沒有一次跳超過 3 倍的斷層（P0-4）', () => {
    // 舊版 10000 → 50000 是 5 倍，訪客會卡在幾乎不動的區間好幾個月
    for (let i = 1; i < VISITOR_MILESTONES.length; i += 1) {
      const ratio = VISITOR_MILESTONES[i] / VISITOR_MILESTONES[i - 1];
      expect(ratio).toBeLessThanOrEqual(5);
      expect(VISITOR_MILESTONES[i]).toBeGreaterThan(VISITOR_MILESTONES[i - 1]);
    }
    expect(VISITOR_MILESTONES).toContain(20000);
    expect(VISITOR_MILESTONES).toContain(30000);
  });
});

describe('estimateTimeToMilestone', () => {
  it.each([
    [50, 60, '快到了'],
    [400, 60, '約 7 天'],
    [1800, 60, '約 4 週'],
    [4552, 60, '約 3 個月'],
    [100000, 60, '還要一陣子'],
  ])('還差 %s 人、每天 %s 人 → %s', (remaining, perDay, expected) => {
    expect(estimateTimeToMilestone(remaining, perDay)).toBe(expected);
  });

  it.each([
    [0, 60],
    [4552, 0],
    [4552, Number.NaN],
  ])('資料不足以估算時回傳 null（remaining=%s, perDay=%s）', (remaining, perDay) => {
    expect(estimateTimeToMilestone(remaining, perDay)).toBeNull();
  });
});

describe('破萬慶祝貼紙', () => {
  const DAY = 24 * 60 * 60 * 1000;
  const now = Date.UTC(2026, 11, 1);
  it('還沒破萬不顯示', () => {
    expect(getMilestoneCelebration(9999, {}, now)).toBeNull();
    expect(getMilestoneCelebration(9074, undefined, now)).toBeNull();
  });
  it('依後端達成時間顯示 14 天', () => {
    expect(getMilestoneCelebration(10120, { '10000': now - 3 * DAY }, now)).toBe(10000);
    expect(getMilestoneCelebration(10900, { '10000': { toMillis: () => now - 13 * DAY } }, now)).toBe(10000);
    expect(getMilestoneCelebration(11500, { '10000': now - 15 * DAY }, now)).toBeNull();
  });
  it('後端沒記到時間：剛超過 300 人內仍顯示', () => {
    expect(getMilestoneCelebration(10000, undefined, now)).toBe(10000);
    expect(getMilestoneCelebration(10299, {}, now)).toBe(10000);
    expect(getMilestoneCelebration(10300, {}, now)).toBeNull();
  });
  it('支援 REST 備援回傳的 ISO 時間字串', () => {
    const recentIso = new Date(now - 2 * DAY).toISOString();
    const expiredIso = new Date(now - 15 * DAY).toISOString();
    expect(getMilestoneCelebration(20150, { '20000': recentIso }, now)).toBe(20000);
    expect(getMilestoneCelebration(20150, { '20000': expiredIso }, now)).toBeNull();
    expect(getMilestoneCelebration(20500, { '20000': 'invalid-date' }, now)).toBeNull();
  });
});

describe('里程碑倒數與慶祝階段', () => {
  const DAY = 24 * 60 * 60 * 1000;
  const now = Date.UTC(2026, 11, 20);

  beforeEach(() => {
    localStorage.clear();
  });

  it(`距離大關卡 ${COUNTDOWN_LEAD_VISITS} 人內啟動倒數，超過或達標不倒數`, () => {
    expect(getMilestoneCountdown(19499)).toBeNull();
    expect(getMilestoneCountdown(19500)).toEqual({
      targetMilestone: 20000,
      remaining: 500,
      progress: 19500 / 20000 * 100,
    });
    expect(getMilestoneCountdown(19999)?.remaining).toBe(1);
    expect(getMilestoneCountdown(20000)).toBeNull();
    // 小關卡（如 5000）不啟用大關卡倒數
    expect(getMilestoneCountdown(4800)).toBeNull();
  });

  it('getMilestonePhase 優先判斷慶祝期，再判斷倒數期，其餘為一般狀態', () => {
    expect(getMilestonePhase(19800, {}, now)).toEqual({
      phase: 'countdown',
      milestone: 20000,
      remaining: 200,
    });
    expect(getMilestonePhase(20010, { '20000': now - 2 * DAY }, now)).toEqual({
      phase: 'celebrating',
      milestone: 20000,
      daysSince: 2,
    });
    expect(getMilestonePhase(20010, undefined, now)).toEqual({
      phase: 'celebrating',
      milestone: 20000,
      daysSince: null,
    });
    expect(getMilestonePhase(20800, { '20000': now - 20 * DAY }, now)).toEqual({
      phase: 'normal',
      milestone: 30000,
      remaining: 9200,
    });
  });

  it('formatMilestoneDate 正確轉換數字、Timestamp、ISO 字串', () => {
    const sample = Date.UTC(2026, 11, 20, 4, 0, 0);
    expect(formatMilestoneDate({ '20000': sample }, 20000)).toMatch(/^2026\/12\/20$/);
    expect(formatMilestoneDate({ '20000': { toMillis: () => sample } }, 20000)).toMatch(/^2026\/12\/20$/);
    expect(formatMilestoneDate({ '20000': new Date(sample).toISOString() }, 20000)).toMatch(/^2026\/12\/20$/);
    expect(formatMilestoneDate({}, 20000)).toBeNull();
  });

  it('自動撒花與賀幅收合狀態會依里程碑分開記憶', () => {
    expect(hasAutoFiredCelebration(20000)).toBe(false);
    markAutoFiredCelebration(20000);
    expect(hasAutoFiredCelebration(20000)).toBe(true);
    expect(hasAutoFiredCelebration(30000)).toBe(false);

    expect(isCelebrationBannerDismissed(20000)).toBe(false);
    dismissCelebrationBanner(20000);
    expect(isCelebrationBannerDismissed(20000)).toBe(true);
    expect(isCelebrationBannerDismissed(30000)).toBe(false);
  });

  it('parsePreviewMilestoneMode 正確辨識倒數與大關卡預覽，拒絕無效參數', () => {
    expect(parsePreviewMilestoneMode('?previewMilestone=countdown')).toEqual({
      kind: 'countdown',
      target: 20000,
    });
    expect(parsePreviewMilestoneMode('?previewMilestone=20000')).toEqual({
      kind: 'celebrating',
      milestone: 20000,
    });
    expect(parsePreviewMilestoneMode('?previewMilestone=30000')).toEqual({
      kind: 'celebrating',
      milestone: 30000,
    });
    expect(parsePreviewMilestoneMode('?previewMilestone=5000')).toBeNull();
    expect(parsePreviewMilestoneMode('?previewMilestone=999999')).toBeNull();
    expect(parsePreviewMilestoneMode('?previewMilestone=abc')).toBeNull();
    expect(parsePreviewMilestoneMode('')).toBeNull();

    expect(getPreviewVisitorSnapshot({ kind: 'countdown', target: 20000 }, now)).toEqual({
      totalVisits: 19888,
      milestonesReachedAt: {},
    });
    expect(getPreviewVisitorSnapshot({ kind: 'celebrating', milestone: 20000 }, now)).toEqual({
      totalVisits: 20018,
      milestonesReachedAt: { '20000': now },
    });
  });
});
