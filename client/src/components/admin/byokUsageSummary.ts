/** 老師自備金鑰工具的匿名統計：把每日彙整算成面板要看的數字（純函式） */

export type ByokDay = {
  date: string;
  counts: Record<string, number>;
  codes: Record<string, number>;
  devices: Record<string, number>;
  sources: Record<string, number>;
  versions: Record<string, number>;
};

export type ByokUsage = { tool: string; from: string; to: string; days: ByokDay[] };

export const SOURCE_LABEL: Record<string, string> = {
  direct: '直接開啟', akai: '教育科技創新專區', threads: 'Threads', facebook: 'Facebook',
  instagram: 'Instagram', line: 'LINE', google: 'Google', school: '學校網站', other: '其他',
};
export const DEVICE_LABEL: Record<string, string> = {
  mobile: '手機', tablet: '平板', desktop: '電腦', unknown: '不明',
};

/** 錯誤代碼 → 白話說明；who 表示該由誰處理 */
export function describeCode(code: string): { text: string; who: '老師' | '我們' | '等一下' } {
  if (code.startsWith('js:')) {
    const [, type, file, line] = code.split(':');
    return { text: `網站程式出錯：${file}.js 第 ${line} 行（${type}）`, who: '我們' };
  }
  if (/API_KEY_INVALID/.test(code)) return { text: '金鑰貼錯、沒貼完整或已刪除', who: '老師' };
  if (/REFERRER_BLOCKED/.test(code)) return { text: '金鑰設了網域限制', who: '老師' };
  if (/SERVICE_BLOCKED|SERVICE_DISABLED/.test(code)) return { text: '金鑰的專案沒有開啟 Gemini', who: '老師' };
  if (/FAILED_PRECONDITION/.test(code)) return { text: '帳號或地區不能用免費額度', who: '老師' };
  if (/KEY_LEAKED/.test(code)) return { text: '金鑰曾外流，被 Google 停用', who: '老師' };
  if (/PROJECT_DENIED/.test(code)) return { text: 'Google 不讓這個帳號的專案使用 Gemini', who: '老師' };
  if (code === '429:DAILY') return { text: '今天的免費額度用完了', who: '等一下' };
  if (code.startsWith('429')) return { text: '每分鐘額度用完，用得太密集', who: '等一下' };
  if (code.startsWith('401') || code.startsWith('403')) return { text: '金鑰沒有權限或已停用', who: '老師' };
  if (code.startsWith('404')) return { text: 'AI 模型停用，而且沒有其他模型可以換', who: '我們' };
  if (code.startsWith('400')) return { text: '送給 Google 的格式有問題', who: '我們' };
  if (code.startsWith('5')) return { text: 'Google 伺服器忙碌', who: '等一下' };
  const plain: Record<string, { text: string; who: '老師' | '我們' | '等一下' }> = {
    network: { text: '網路中斷，或學校網路擋住 Google', who: '老師' },
    timeout: { text: '等了 60 秒 Google 沒有回應', who: '等一下' },
    incomplete: { text: 'AI 回覆不完整', who: '我們' },
    blocked: { text: 'AI 拒絕產生內容', who: '我們' },
    nomodel: { text: '這把金鑰沒有可用的模型', who: '老師' },
    unauthenticated: { text: '尚未登入或登入已過期', who: '老師' },
    appcheck: { text: '人機驗證或憑證簽發失敗', who: '我們' },
    turnstile: { text: '人機驗證（Turnstile）載入或驗證失敗', who: '我們' },
    'quota-daily': { text: '今日使用次數已達上限', who: '等一下' },
    'quota-hourly': { text: '每小時使用次數已達上限', who: '等一下' },
    'billing-depleted': { text: 'Gemini API 預付額度已耗盡', who: '我們' },
    'safety-blocked': { text: '照片觸發隱私或安全機制', who: '老師' },
    'empty-output': { text: 'AI 回傳空白內容', who: '我們' },
    internal: { text: '後端 AI 處理失敗', who: '我們' },
    'popup-blocked': { text: '瀏覽器擋下 Google 登入視窗', who: '老師' },
    'file-unsupported': { text: '上傳了不支援的照片格式（如 HEIC）', who: '老師' },
    'file-too-large': { text: '照片檔案超過 20MB 上限', who: '老師' },
    'url-fetch-fail': { text: '從網址讀取圖片失敗', who: '老師' },
    'image-compress-fail': { text: '照片壓縮或讀取失敗', who: '老師' },
    'download-fail': { text: '長輩圖／詩卡下載失敗', who: '我們' },
    'share-fail': { text: '手機原生分享圖片失敗', who: '老師' },
    'save-fail': { text: '儲存或公開詩作失敗', who: '我們' },
    'auth-fail': { text: 'Google 登入流程異常', who: '老師' },
  };
  return plain[code] || { text: '其他錯誤', who: '我們' };
}

const sumMaps = (maps: Record<string, number>[]) => {
  const out: Record<string, number> = {};
  for (const map of maps) for (const [k, n] of Object.entries(map || {})) out[k] = (out[k] || 0) + Number(n || 0);
  return out;
};
const ranked = (map: Record<string, number>) => Object.entries(map).sort((a, b) => b[1] - a[1]);

export function summarizeByok(usage: ByokUsage) {
  const counts = sumMaps(usage.days.map((d) => d.counts));
  const c = (key: string) => counts[key] || 0;
  const ok = c('genOk') + c('batchOk') + c('rewriteOk') + c('photoOk') + c('summaryOk') + c('poemOk');
  const fail = c('genFail') + c('batchFail') + c('rewriteFail') + c('photoFail') + c('summaryFail') + c('poemFail');
  return {
    counts,
    ok,
    fail,
    successRate: ok + fail ? Math.round((ok / (ok + fail)) * 100) : null,
    codes: ranked(sumMaps(usage.days.map((d) => d.codes))).map(([code, n]) => ({ code, n, ...describeCode(code) })),
    sources: ranked(sumMaps(usage.days.map((d) => d.sources))),
    devices: ranked(sumMaps(usage.days.map((d) => d.devices))),
    daily: [...usage.days].sort((a, b) => b.date.localeCompare(a.date)).map((d) => ({
      date: d.date,
      devices: d.counts.dayOpen || 0,
      first: d.counts.firstOpen || 0,
      ok: (d.counts.genOk || 0) + (d.counts.batchOk || 0) + (d.counts.rewriteOk || 0) + (d.counts.photoOk || 0) + (d.counts.summaryOk || 0) + (d.counts.poemOk || 0),
      fail: (d.counts.genFail || 0) + (d.counts.batchFail || 0) + (d.counts.rewriteFail || 0) + (d.counts.photoFail || 0) + (d.counts.summaryFail || 0) + (d.counts.poemFail || 0),
      stuck: d.counts.stuck || 0,
    })),
  };
}
