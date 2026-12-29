import { describe, expect, it } from 'vitest';
import { describeCode, summarizeByok, type ByokDay } from '../byokUsageSummary';

const day = (date: string, over: Partial<ByokDay>): ByokDay => ({
  date, counts: {}, codes: {}, devices: {}, sources: {}, versions: {}, ...over,
});

describe('自備金鑰工具使用狀況彙整', () => {
  it('跨日加總、算成功率、錯誤由多到少，日期新的在前', () => {
    const s = summarizeByok({
      tool: 'counseling', from: '2026-12-25', to: '2026-12-26',
      days: [
        day('2026-12-25', { counts: { dayOpen: 3, genOk: 5, batchOk: 1, genFail: 2 }, codes: { network: 1, '429:DAILY': 1 }, sources: { threads: 3 } }),
        day('2026-12-26', { counts: { dayOpen: 2, rewriteOk: 2, batchFail: 0, stuck: 1 }, codes: { '429:DAILY': 2 }, sources: { line: 1 } }),
      ],
    });
    expect([s.ok, s.fail, s.successRate]).toEqual([8, 2, 80]);
    expect(s.codes.map((c) => [c.code, c.n])).toEqual([['429:DAILY', 3], ['network', 1]]);
    expect(s.sources[0]).toEqual(['threads', 3]);
    expect(s.daily.map((d) => d.date)).toEqual(['2026-12-26', '2026-12-25']);
  });

  it('還沒有人產生過時，成功率不顯示 0%', () => {
    expect(summarizeByok({ tool: 'counseling', from: '', to: '', days: [] }).successRate).toBeNull();
  });

  it('錯誤代碼分得出是老師的金鑰問題，還是我們要修', () => {
    expect(describeCode('400:API_KEY_INVALID').who).toBe('老師');
    expect(describeCode('js:TypeError:app:120')).toEqual({ text: '網站程式出錯：app.js 第 120 行（TypeError）', who: '我們' });
    expect(describeCode('503:UNAVAILABLE').who).toBe('等一下');
    expect(describeCode('404:NOT_FOUND').who).toBe('我們');
    expect(describeCode('billing-depleted').who).toBe('我們');
    expect(describeCode('file-unsupported').who).toBe('老師');
  });

  it('領域共備GO 的照片描述與會議摘要計入 AI 成功率', () => {
    const s = summarizeByok({
      tool: 'report', from: '2026-12-26', to: '2026-12-26',
      days: [day('2026-12-26', { counts: { dayOpen: 4, photoOk: 8, summaryOk: 2, photoFail: 0, summaryFail: 0 } })],
    });
    expect([s.ok, s.fail, s.successRate]).toEqual([10, 0, 100]);
  });

  it('點亮詩意 Pro 的賦詩成功與失敗計入 AI 成功率', () => {
    const s = summarizeByok({
      tool: 'photopoet', from: '2026-12-29', to: '2026-12-29',
      days: [day('2026-12-29', { counts: { dayOpen: 5, poemOk: 8, poemFail: 2 } })],
    });
    expect([s.ok, s.fail, s.successRate]).toEqual([8, 2, 80]);
  });
});
