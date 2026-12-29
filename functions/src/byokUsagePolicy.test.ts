import { describe, expect, it } from 'vitest';
import { buildDayIncrements, capKeys, MAX_DISTINCT_KEYS, MemoryRateLimiter, parseByokReport } from './byokUsagePolicy';

const base = {
  tool: 'counseling', version: '2026.12.25-1', device: 'mobile', source: 'threads',
  counts: { open: 1, genFail: 2 }, codes: { '400:API_KEY_INVALID': 2 },
};

describe('自備金鑰工具匿名統計', () => {
  it('接受正常回報，字串（sendBeacon）與物件都可以', () => {
    expect(parseByokReport(base)).toEqual(base);
    expect(parseByokReport(JSON.stringify(base))).toEqual(base);
  });

  it('白名單以外的欄位、次數名稱與代碼一律丟掉，姓名或內容存不進來', () => {
    const r = parseByokReport({
      ...base,
      studentName: '王小明',
      counts: { open: 1, 王小明: 1 },
      codes: { '王小明推人': 1, 'AIzaFakeKey': 1, '429:DAILY': 1, 'js:TypeError:app:120': 1, 'js:王小明:app:1': 1 },
      device: '王小明的手機', source: 'https://example.com/王小明', version: '王小明',
    });
    expect(r).toEqual({
      tool: 'counseling', version: 'unknown', device: 'unknown', source: 'other',
      counts: { open: 1 }, codes: { '429:DAILY': 1, 'js:TypeError:app:120': 1 },
    });
    expect(JSON.stringify(r)).not.toMatch(/王小明|AIza/);
  });

  it('拒絕不認識的工具、空回報、壞掉或過大的內容', () => {
    expect(parseByokReport({ ...base, tool: 'x' })).toBeNull();
    expect(parseByokReport({ ...base, counts: {} })).toBeNull();
    expect(parseByokReport({ ...base, counts: { open: -1, genOk: 1.5, demo: '3' } })).toBeNull();
    expect(parseByokReport('{')).toBeNull();
    expect(parseByokReport('x'.repeat(5000))).toBeNull();
    expect(parseByokReport(null)).toBeNull();
  });

  it('單次灌大量次數會被壓到上限', () => {
    expect(parseByokReport({ ...base, counts: { open: 99999 } })?.counts.open).toBe(50);
  });

  it('不同代碼太多時併到 other，既有的照常累加', () => {
    const existing = Object.fromEntries(Array.from({ length: MAX_DISTINCT_KEYS }, (_, i) => [`k${i}`, 1]));
    expect(capKeys({ k0: 2, new1: 1, new2: 3 }, existing)).toEqual({ k0: 2, other: 4 });
    expect(capKeys({ a: 1 }, undefined)).toEqual({ a: 1 });
  });

  it('沒有錯誤或不是開啟的回報，要省略空欄位，避免清掉當天已累積的內容', () => {
    const report = parseByokReport({ ...base, counts: { genOk: 1 }, codes: {} });
    expect(report && buildDayIncrements(report, { codes: { network: 3 } })).toEqual({
      counts: { genOk: 1 }, versions: { '2026.12.25-1': 1 },
    });
    const opened = parseByokReport(base);
    expect(opened && Object.keys(buildDayIncrements(opened, undefined)).sort()).toEqual(['codes', 'counts', 'devices', 'sources', 'versions']);
  });

  it('同一來源超過每分鐘上限就擋，過了一分鐘恢復', () => {
    const l = new MemoryRateLimiter(2, 1000);
    expect([l.allow('a', 0), l.allow('a', 1), l.allow('a', 2), l.allow('b', 2), l.allow('a', 1000)]).toEqual([true, true, false, true, true]);
  });

  it('接受領域共備GO（report）與 semver 版本號、流程次數與新錯誤代碼', () => {
    const r = parseByokReport({
      tool: 'report',
      version: 'v0.9.0',
      device: 'desktop',
      source: 'akai',
      counts: { open: 1, dayOpen: 1, loginOk: 1, photoAdd: 2, photoOk: 2, summaryOk: 1, exportWord: 1, demo: 1, photoReject: 1 },
      codes: { 'file-unsupported': 1, 'billing-depleted': 1, 'quota-daily': 1 },
    });
    expect(r).toEqual({
      tool: 'report',
      version: 'v0.9.0',
      device: 'desktop',
      source: 'akai',
      counts: { open: 1, dayOpen: 1, loginOk: 1, photoAdd: 2, photoOk: 2, summaryOk: 1, exportWord: 1, demo: 1, photoReject: 1 },
      codes: { 'file-unsupported': 1, 'billing-depleted': 1, 'quota-daily': 1 },
    });
  });

  it('接受點亮詩意 Pro（photopoet）流程次數與錯誤短碼', () => {
    const r = parseByokReport({
      tool: 'photopoet',
      version: 'v1.1.0',
      device: 'mobile',
      source: 'line',
      counts: { open: 1, dayOpen: 1, loginOk: 1, photoAdd: 1, poemOk: 2, poemRegen: 1, downloadImg: 1, publishWall: 1 },
      codes: { turnstile: 1, 'download-fail': 1, 'save-fail': 1 },
    });
    expect(r).toEqual({
      tool: 'photopoet',
      version: 'v1.1.0',
      device: 'mobile',
      source: 'line',
      counts: { open: 1, dayOpen: 1, loginOk: 1, photoAdd: 1, poemOk: 2, poemRegen: 1, downloadImg: 1, publishWall: 1 },
      codes: { turnstile: 1, 'download-fail': 1, 'save-fail': 1 },
    });
  });
});
