import { describe, expect, it } from 'vitest';
import { describeCode } from '../../client/src/components/admin/byokUsageSummary';
import { buildDigestMessage, codeText, dayLabel, toDigestDay } from './byokDigestPolicy';
import { parseByokReport } from './byokUsagePolicy';

const empty = toDigestDay(undefined);

describe('自備金鑰工具每日摘要', () => {
  it('摘要第一行有工具名、日期、裝置數、成功與失敗', () => {
    const day = toDigestDay({
      counts: { dayOpen: 111, genOk: 36, batchOk: 19, genFail: 5, keyGuide: 20, keyPage: 12, keyOk: 6, keyFormat: 2 },
      codes: { '400:API_KEY_INVALID': 3, network: 2 }, devices: { mobile: 116, desktop: 13 }, sources: { threads: 76, direct: 43 },
    });
    const { text, cards } = buildDigestMessage('2026-12-25', day, empty);
    expect(text).toBe('📒 【輔導紀錄小幫手】昨天 12/25（五）：111 台裝置打開，AI 成功 55 次、失敗 5 次');
    const card = JSON.stringify(cards);
    for (const s of ['成功率 92%', '打開引導 20 次 → 打開申請頁 12 次 → 設定成功 6 次', '金鑰貼錯、沒貼完整或已刪除 3 次', '手機 116 次', 'Threads 76 次']) expect(card).toContain(s);
    expect(card).not.toContain('前一天');
  });

  it('有前一天才比較；沒有錯誤、沒有人用都講清楚', () => {
    const day = toDigestDay({ counts: { dayOpen: 5, genOk: 2 } });
    expect(JSON.stringify(buildDigestMessage('2026-12-27', day, toDigestDay({ counts: { dayOpen: 9, genOk: 4 } })).cards)).toContain('前一天 9 台、成功 4 次');
    expect(JSON.stringify(buildDigestMessage('2026-12-27', day, empty).cards)).toContain('沒有錯誤');
    expect(buildDigestMessage('2027-01-01', empty, day).text).toContain('1/1（五）：沒有使用紀錄');
  });

  it('日期星期正確；錯誤說明和後台面板一致', () => {
    expect(dayLabel('2026-12-26')).toBe('12/26（六）');
    for (const code of ['js:TypeError:app:12', '400:API_KEY_INVALID', '403:API_KEY_HTTP_REFERRER_BLOCKED', '403:SERVICE_DISABLED', '400:FAILED_PRECONDITION', '429:DAILY', '429:RESOURCE_EXHAUSTED', '403:PERMISSION_DENIED', '404:NOT_FOUND', '400:INVALID_ARGUMENT', '503:UNAVAILABLE', 'network', 'timeout', 'incomplete', 'blocked', 'nomodel', 'other']) {
      expect(codeText(code)).toBe(describeCode(code).text);
    }
  });

  it('金鑰引導的三種次數收得進來', () => {
    const report = parseByokReport({ tool: 'counseling', counts: { keyGuide: 1, keyPage: 1, keyFormat: 2, keyText: 1 } });
    expect(report?.counts).toEqual({ keyGuide: 1, keyPage: 1, keyFormat: 2 });
  });
});
