import { describe, expect, it } from 'vitest';
import { parseVisitorStatsRest } from '../visitorStatsRest';

describe('parseVisitorStatsRest', () => {
  it('把 Firestore REST 格式轉成簡單物件', () => {
    const result = parseVisitorStatsRest({
      fields: {
        totalVisits: { integerValue: '17437' },
        dailyVisits: {
          mapValue: { fields: { '2026-12-11': { integerValue: '120' }, '2026-12-12': { integerValue: '88' } } },
        },
        milestonesReachedAt: { mapValue: { fields: { '10000': { timestampValue: '2026-11-21T05:18:59.698Z' } } } },
      },
    });
    expect(result).toEqual({
      totalVisits: 17437,
      dailyVisits: { '2026-12-11': 120, '2026-12-12': 88 },
      milestonesReachedAt: { '10000': '2026-11-21T05:18:59.698Z' },
    });
  });

  it('只有 totalVisits 也能解析', () => {
    expect(parseVisitorStatsRest({ fields: { totalVisits: { integerValue: '5' } } })).toEqual({ totalVisits: 5 });
  });

  it('格式不符或沒有人次時回傳 null，不顯示假的 0', () => {
    expect(parseVisitorStatsRest(null)).toBeNull();
    expect(parseVisitorStatsRest({})).toBeNull();
    expect(parseVisitorStatsRest({ fields: {} })).toBeNull();
    expect(parseVisitorStatsRest({ fields: { totalVisits: { stringValue: 'x' } } })).toBeNull();
    expect(parseVisitorStatsRest({ fields: { totalVisits: { integerValue: '-3' } } })).toBeNull();
  });
});
