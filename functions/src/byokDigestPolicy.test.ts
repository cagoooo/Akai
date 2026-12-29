import { describe, expect, it } from 'vitest';
import { describeCode } from '../../client/src/components/admin/byokUsageSummary';
import { buildCombinedDigestMessage, buildDigestMessage, codeText, dayLabel, toDigestDay } from './byokDigestPolicy';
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
    for (const code of ['js:TypeError:app:12', '400:API_KEY_INVALID', '403:API_KEY_HTTP_REFERRER_BLOCKED', '403:SERVICE_DISABLED', '400:FAILED_PRECONDITION', '429:DAILY', '429:RESOURCE_EXHAUSTED', '403:PERMISSION_DENIED', '403:KEY_LEAKED', '403:PROJECT_DENIED', '404:NOT_FOUND', '400:INVALID_ARGUMENT', '503:UNAVAILABLE', 'network', 'timeout', 'incomplete', 'blocked', 'nomodel', 'unauthenticated', 'appcheck', 'turnstile', 'quota-daily', 'quota-hourly', 'billing-depleted', 'safety-blocked', 'empty-output', 'internal', 'popup-blocked', 'file-unsupported', 'file-too-large', 'url-fetch-fail', 'image-compress-fail', 'download-fail', 'share-fail', 'save-fail', 'auth-fail', 'other']) {
      expect(codeText(code)).toBe(describeCode(code).text);
    }
  });

  it('多工具每日摘要合併成同一張卡片，包含輔導紀錄小幫手與領域共備GO', () => {
    const counseling = toDigestDay({ counts: { dayOpen: 10, genOk: 8, genFail: 1 }, devices: { mobile: 8 } });
    const report = toDigestDay({
      counts: { dayOpen: 6, loginOk: 3, photoAdd: 8, photoOk: 8, summaryOk: 2, exportWord: 2, exportPdf: 1, demo: 2, photoReject: 1 },
      codes: { 'file-unsupported': 1 },
      devices: { desktop: 6 },
      sources: { akai: 5 },
    });
    const photopoet = toDigestDay({
      counts: { dayOpen: 5, loginOk: 4, photoAdd: 6, poemOk: 9, poemRegen: 2, downloadImg: 5, copyPoem: 2, publishWall: 1 },
      devices: { mobile: 4, desktop: 1 },
      sources: { line: 3, akai: 2 },
    });
    const { text, cards } = buildCombinedDigestMessage('2026-12-26', [
      { tool: 'counseling', day: counseling, previous: empty },
      { tool: 'report', day: report, previous: empty },
      { tool: 'photopoet', day: photopoet, previous: empty },
    ]);
    expect(text).toContain('【小工具每日摘要】');
    expect(text).toContain('輔導紀錄小幫手 10 台');
    expect(text).toContain('領域共備GO 6 台（摘要 2、匯出 3、失敗 0）');
    expect(text).toContain('點亮詩意 Pro 5 台（賦詩 9、下載／分享 7、失敗 0）');
    expect(cards).toHaveLength(1);
    const json = JSON.stringify(cards);
    expect(json).toContain('登入成功 3 次 → 傳照片 8 張 → 照片描述 8 次 → 會議摘要 2 份');
    expect(json).toContain('登入成功 4 次 → 選照片 6 次 → 賦詩 9 首（再寫 2 次）');
    expect(json).toContain('上傳了不支援的照片格式（如 HEIC） 1 次');
    expect(json).toContain('https://cagoooo.github.io/domain-meeting-go/');
    expect(json).toContain('https://cagoooo.github.io/PhotoPoet/');
  });

  it('純文字摘要寫得出失敗原因與卡住台數（2026-12-28 實際數字）', () => {
    const day = toDigestDay({ counts: { dayOpen: 162, genOk: 57, rewriteOk: 12, genFail: 12, stuck: 1 }, codes: { '403:PERMISSION_DENIED': 12 } });
    const { text } = buildCombinedDigestMessage('2026-12-28', [{ tool: 'counseling', day, previous: empty }]);
    expect(text).toContain('輔導紀錄小幫手 162 台（成功 69、失敗 12，主要是「金鑰沒有權限或已停用」12 次，1 台一直沒成功）');
  });

  it('前端新分出來的拒絕代碼收得進來', () => {
    const report = parseByokReport({ tool: 'counseling', counts: { genFail: 2 }, codes: { '403:PROJECT_DENIED': 1, '403:KEY_LEAKED': 1 } });
    expect(report?.codes).toEqual({ '403:PROJECT_DENIED': 1, '403:KEY_LEAKED': 1 });
  });

  it('金鑰引導的三種次數收得進來', () => {
    const report = parseByokReport({ tool: 'counseling', counts: { keyGuide: 1, keyPage: 1, keyFormat: 2, keyText: 1 } });
    expect(report?.counts).toEqual({ keyGuide: 1, keyPage: 1, keyFormat: 2 });
  });
});
