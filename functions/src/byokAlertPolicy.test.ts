import { describe, expect, it } from 'vitest';
import { addTotals, alertsFor, buildByokAlertMessage, toTotals, type DayTotals } from './byokAlertPolicy';

const day = (counts: Record<string, number> = {}, codes: Record<string, number> = {}): DayTotals => ({ counts, codes });
const keys = (before: DayTotals, after: DayTotals) => alertsFor(before, after).map((a) => a.key);

describe('自備金鑰工具錯誤通知', () => {
  it('我們要修的錯誤：第 1 次和每滿 10 次才通知，25 次總共 3 則', () => {
    let sent = 0;
    for (let n = 0; n < 25; n += 1) {
      sent += alertsFor(day({}, n ? { 'js:TypeError:app:12': n } : {}), day({}, { 'js:TypeError:app:12': n + 1 })).length;
    }
    expect(sent).toBe(3);
    expect(keys(day({}, { incomplete: 8 }), day({}, { incomplete: 12 }))).toEqual(['incomplete']);
  });

  it('老師自己能處理的不逐筆通知：金鑰貼錯、額度、網路、逾時、Google 忙碌', () => {
    for (const code of ['400:API_KEY_INVALID', '400:FAILED_PRECONDITION', '403:PERMISSION_DENIED', '429:DAILY', '429:RESOURCE_EXHAUSTED', '503:UNAVAILABLE', 'network', 'timeout', 'nomodel']) {
      expect(keys(day(), day({ genFail: 1 }, { [code]: 1 }))).toEqual([]);
    }
  });

  it('卡住的裝置滿 3 台、失敗偏多各通知一次', () => {
    expect(keys(day({ stuck: 1 }), day({ stuck: 2 }))).toEqual([]);
    expect(keys(day({ stuck: 2 }), day({ stuck: 3 }))).toEqual(['stuck']);
    expect(keys(day({ stuck: 3 }), day({ stuck: 4 }))).toEqual([]);
    expect(keys(day({ genFail: 19, genOk: 5 }), day({ genFail: 20, genOk: 5 }))).toEqual(['mass']);
    expect(keys(day({ genFail: 20, genOk: 5 }), day({ genFail: 21, genOk: 5 }))).toEqual([]);
    expect(keys(day({ genFail: 19, genOk: 90 }), day({ genFail: 20, genOk: 90 }))).toEqual([]);
  });

  it('一天最多為 8 種代碼通知，被亂灌也不會洗版；一般使用不通知', () => {
    const many = Object.fromEntries(Array.from({ length: 50 }, (_, i) => [`js:Error:app:${i}`, 1]));
    expect(alertsFor(day(), day({}, many))).toHaveLength(8);
    expect(alertsFor(day({}, many), day({}, { ...many, 'js:Error:app:99': 1 }))).toEqual([]);
    expect(alertsFor(day({ open: 5 }), day({ open: 6, genOk: 3 }))).toEqual([]);
  });

  it('累加與讀取：舊文件缺欄位也能算', () => {
    expect(addTotals(toTotals(undefined), { counts: { genFail: 1 }, codes: { blocked: 1 } })).toEqual(day({ genFail: 1 }, { blocked: 1 }));
    expect(toTotals({ counts: { open: 2, bad: 'x' }, codes: null })).toEqual(day({ open: 2 }));
  });

  it('卡片第一行看得出是哪個工具、什麼錯誤', () => {
    const { text, cards } = buildByokAlertMessage('counseling', alertsFor(day(), day({}, { 'js:TypeError:app:12': 1 })), {
      version: '2026.12.25-3', device: 'mobile', codes: { 'js:TypeError:app:12': 1 },
    });
    expect(text).toBe('🚨 【輔導紀錄小幫手】有錯誤要修：網站程式出錯：app.js 第 12 行（TypeError）（今天第 1 次）');
    expect(JSON.stringify(cards)).toContain('版本 2026.12.25-3・手機');
  });

  it('領域共備GO 卡片連回 domain-meeting-go；預付額度耗盡要即時通知、不支援檔案格式不逐筆推', () => {
    expect(keys(day(), day({ photoReject: 1 }, { 'file-unsupported': 1, 'quota-daily': 1 }))).toEqual([]);
    const repAlerts = alertsFor(day(), day({ photoFail: 1 }, { 'billing-depleted': 1 }));
    expect(repAlerts.map((a) => a.key)).toEqual(['billing-depleted']);
    const { text, cards } = buildByokAlertMessage('report', repAlerts, {
      version: 'v0.9.0', device: 'desktop', codes: { 'billing-depleted': 1 },
    });
    expect(text).toContain('【領域共備GO】');
    expect(JSON.stringify(cards)).toContain('https://cagoooo.github.io/domain-meeting-go/');
  });

  it('點亮詩意 Pro 卡片連回 PhotoPoet；下載失敗與人機驗證失敗要即時通知', () => {
    const ppAlerts = alertsFor(day(), day({ poemFail: 1 }, { 'download-fail': 1, turnstile: 1 }));
    expect(ppAlerts.map((a) => a.key).sort()).toEqual(['download-fail', 'turnstile']);
    const { text, cards } = buildByokAlertMessage('photopoet', ppAlerts, {
      version: 'v1.1.0', device: 'mobile', codes: { 'download-fail': 1, turnstile: 1 },
    });
    expect(text).toContain('【點亮詩意 Pro】');
    expect(JSON.stringify(cards)).toContain('https://cagoooo.github.io/PhotoPoet/');
  });
});
