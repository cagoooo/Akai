/** 自備金鑰工具的每日使用摘要（純函式）：把一天的匿名次數整理成一張 Google Chat 卡片 */
import { escapeChatCardText } from './lib/googleChatCardSafety';

export type DigestDay = {
  counts: Record<string, number>;
  codes: Record<string, number>;
  devices: Record<string, number>;
  sources: Record<string, number>;
};

const SOURCE: Record<string, string> = {
  direct: '直接開啟', akai: '教育科技創新專區', threads: 'Threads', facebook: 'Facebook',
  instagram: 'Instagram', line: 'LINE', google: 'Google', school: '學校網站', other: '其他',
};
const DEVICE: Record<string, string> = { mobile: '手機', tablet: '平板', desktop: '電腦', unknown: '不明' };
const TOOL_URL = 'https://cagoooo.github.io/counseling/';
const ADMIN_URL = 'https://cagoooo.github.io/Akai/admin';

/** 錯誤代碼的白話說明；要和後台面板 byokUsageSummary.ts 的 describeCode 一致（有測試比對） */
export function codeText(code: string): string {
  if (code.startsWith('js:')) {
    const [, type, file, line] = code.split(':');
    return `網站程式出錯：${file}.js 第 ${line} 行（${type}）`;
  }
  if (/API_KEY_INVALID/.test(code)) return '金鑰貼錯、沒貼完整或已刪除';
  if (/REFERRER_BLOCKED/.test(code)) return '金鑰設了網域限制';
  if (/SERVICE_BLOCKED|SERVICE_DISABLED/.test(code)) return '金鑰的專案沒有開啟 Gemini';
  if (/FAILED_PRECONDITION/.test(code)) return '帳號或地區不能用免費額度';
  if (/KEY_LEAKED/.test(code)) return '金鑰曾外流，被 Google 停用';
  if (/PROJECT_DENIED/.test(code)) return 'Google 不讓這個帳號的專案使用 Gemini';
  if (code === '429:DAILY') return '今天的免費額度用完了';
  if (code.startsWith('429')) return '每分鐘額度用完，用得太密集';
  if (code.startsWith('401') || code.startsWith('403')) return '金鑰沒有權限或已停用';
  if (code.startsWith('404')) return 'AI 模型停用，而且沒有其他模型可以換';
  if (code.startsWith('400')) return '送給 Google 的格式有問題';
  if (code.startsWith('5')) return 'Google 伺服器忙碌';
  const plain: Record<string, string> = {
    network: '網路中斷，或學校網路擋住 Google',
    timeout: '等了 60 秒 Google 沒有回應',
    incomplete: 'AI 回覆不完整',
    blocked: 'AI 拒絕產生內容',
    nomodel: '這把金鑰沒有可用的模型',
    unauthenticated: '尚未登入或登入已過期',
    appcheck: '人機驗證或憑證簽發失敗',
    turnstile: '人機驗證（Turnstile）載入或驗證失敗',
    'quota-daily': '今日使用次數已達上限',
    'quota-hourly': '每小時使用次數已達上限',
    'billing-depleted': 'Gemini API 預付額度已耗盡',
    'safety-blocked': '照片觸發隱私或安全機制',
    'empty-output': 'AI 回傳空白內容',
    internal: '後端 AI 處理失敗',
    'popup-blocked': '瀏覽器擋下 Google 登入視窗',
    'file-unsupported': '上傳了不支援的照片格式（如 HEIC）',
    'file-too-large': '照片檔案超過 20MB 上限',
    'url-fetch-fail': '從網址讀取圖片失敗',
    'image-compress-fail': '照片壓縮或讀取失敗',
    'download-fail': '長輩圖／詩卡下載失敗',
    'share-fail': '手機原生分享圖片失敗',
    'save-fail': '儲存或公開詩作失敗',
    'auth-fail': 'Google 登入流程異常',
  };
  return plain[code] || '其他錯誤';
}

const numbers = (value: unknown): Record<string, number> =>
  Object.fromEntries(
    Object.entries(typeof value === 'object' && value !== null ? value : {}).filter(
      (entry): entry is [string, number] => typeof entry[1] === 'number',
    ),
  );

export function toDigestDay(data: Record<string, unknown> | undefined): DigestDay {
  return {
    counts: numbers(data?.counts), codes: numbers(data?.codes),
    devices: numbers(data?.devices), sources: numbers(data?.sources),
  };
}

const top = (map: Record<string, number>, label: (key: string) => string, unit: string) =>
  Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([key, n]) => `${label(key)} ${n} ${unit}`).join('、');

/** 純文字摘要也要看得出為什麼失敗：卡片送不出去時，只剩這一行 */
function failText(day: DigestDay, fail: number): string {
  const [first] = Object.entries(day.codes).sort((a, b) => b[1] - a[1]);
  const stuck = day.counts.stuck || 0;
  return `失敗 ${fail}${fail && first ? `，主要是「${codeText(first[0])}」${first[1]} 次` : ''}${stuck ? `，${stuck} 台一直沒成功` : ''}`;
}

/** YYYY-MM-DD → 12/25（五） */
export function dayLabel(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  return `${m}/${d}（${'日一二三四五六'[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]}）`;
}

export type DigestEntry = {
  tool: 'counseling' | 'report' | 'photopoet';
  day: DigestDay;
  previous: DigestDay;
};

const TOOL_META: Record<DigestEntry['tool'], { icon: string; name: string; url: string }> = {
  counseling: { icon: '📒', name: '輔導紀錄小幫手', url: 'https://cagoooo.github.io/counseling/' },
  report: { icon: '📰', name: '領域共備GO', url: 'https://cagoooo.github.io/domain-meeting-go/' },
  photopoet: { icon: '🌙', name: '點亮詩意 Pro', url: 'https://cagoooo.github.io/PhotoPoet/' },
};

function toolMetrics(tool: DigestEntry['tool'], d: DigestDay) {
  const c = (key: string) => d.counts[key] || 0;
  if (tool === 'report') {
    const ok = c('photoOk') + c('summaryOk');
    const fail = c('photoFail') + c('summaryFail');
    return { used: c('dayOpen'), ok, fail };
  }
  if (tool === 'photopoet') {
    return { used: c('dayOpen'), ok: c('poemOk'), fail: c('poemFail') };
  }
  const ok = c('genOk') + c('batchOk') + c('rewriteOk');
  const fail = c('genFail') + c('batchFail') + c('rewriteFail');
  return { used: c('dayOpen'), ok, fail };
}

function buildToolSection(entry: DigestEntry): { summary: string; section: object } {
  const { tool, day, previous } = entry;
  const meta = TOOL_META[tool];
  const c = (key: string, from = day) => from.counts[key] || 0;
  const cur = toolMetrics(tool, day);
  const prev = toolMetrics(tool, previous);
  const row = (topLabel: string, value: string) => ({
    decoratedText: { topLabel, text: escapeChatCardText(value), wrapText: true },
  });
  const diff = prev.used ? `（前一天 ${prev.used} 台、成功 ${prev.ok} 次）` : '';

  if (tool === 'report') {
    const expTotal = c('exportWord') + c('exportPdf');
    const summary = cur.used
      ? `${meta.name} ${cur.used} 台（摘要 ${c('summaryOk')}、匯出 ${expTotal}、${failText(day, cur.fail)}）`
      : `${meta.name} 沒有紀錄`;
    const widgets: object[] = cur.used
      ? [
        row('打開過的裝置', `${cur.used} 台${diff}`),
        row('使用流程', `登入成功 ${c('loginOk')} 次 → 傳照片 ${c('photoAdd')} 張 → 照片描述 ${c('photoOk')} 次 → 會議摘要 ${c('summaryOk')} 份`),
        row('匯出與體驗', `Word ${c('exportWord')} 次、PDF ${c('exportPdf')} 次、範例體驗 ${c('demo')} 次${c('quotaOut') || c('skillClick') ? `（額度用完 ${c('quotaOut')}、點技能版 ${c('skillClick')}）` : ''}`),
        row('AI 成功／失敗', `成功 ${cur.ok} 次、失敗 ${cur.fail} 次${cur.ok + cur.fail ? `，成功率 ${Math.round((cur.ok / (cur.ok + cur.fail)) * 100)}%` : ''}`),
        row('錯誤前三名', top(day.codes, codeText, '次') || '沒有錯誤 🎉'),
        row('用什麼開', top(day.devices, (key) => DEVICE[key] || key, '次') || '沒有資料'),
        row('從哪裡來', top(day.sources, (key) => SOURCE[key] || key, '次') || '沒有資料'),
        ...(c('photoReject') ? [row('上傳被擋（HEIC／大檔）', `${c('photoReject')} 次`)] : []),
        ...(c('stuck') ? [row('一直失敗的裝置', `${c('stuck')} 台`)] : []),
      ]
      : [row('使用狀況', '沒有人打開，或老師關閉了匿名統計')];
    return { summary, section: { header: `${meta.icon} ${meta.name}`, widgets } };
  }

  if (tool === 'photopoet') {
    const outputTotal = c('downloadImg') + c('copyPoem') + c('printPoem') + c('sharePoem');
    const summary = cur.used
      ? `${meta.name} ${cur.used} 台（賦詩 ${c('poemOk')}、下載／分享 ${outputTotal}、${failText(day, cur.fail)}）`
      : `${meta.name} 沒有紀錄`;
    const widgets: object[] = cur.used
      ? [
        row('打開過的裝置', `${cur.used} 台${diff}`),
        row('使用流程', `登入成功 ${c('loginOk')} 次 → 選照片 ${c('photoAdd') + c('urlFetchOk')} 次 → 賦詩 ${c('poemOk')} 首（再寫 ${c('poemRegen')} 次）`),
        row('產出互動', `下載圖卡 ${c('downloadImg')}、複製 ${c('copyPoem')}、列印 ${c('printPoem')}、分享 ${c('sharePoem')}、公開詩牆 ${c('publishWall')}${c('quotaOut') || c('skillClick') ? `（額度用完 ${c('quotaOut')}、點技能版 ${c('skillClick')}）` : ''}`),
        row('AI 成功／失敗', `成功 ${cur.ok} 次、失敗 ${cur.fail} 次${cur.ok + cur.fail ? `，成功率 ${Math.round((cur.ok / (cur.ok + cur.fail)) * 100)}%` : ''}`),
        row('錯誤前三名', top(day.codes, codeText, '次') || '沒有錯誤 🎉'),
        row('用什麼開', top(day.devices, (key) => DEVICE[key] || key, '次') || '沒有資料'),
        row('從哪裡來', top(day.sources, (key) => SOURCE[key] || key, '次') || '沒有資料'),
        ...(c('photoReject') ? [row('照片讀取失敗（HEIC／壞檔）', `${c('photoReject')} 次`)] : []),
        ...(c('stuck') ? [row('一直失敗的裝置', `${c('stuck')} 台`)] : []),
      ]
      : [row('使用狀況', '沒有人打開，或老師關閉了匿名統計')];
    return { summary, section: { header: `${meta.icon} ${meta.name}`, widgets } };
  }

  const summary = cur.used
    ? `${meta.name} ${cur.used} 台（成功 ${cur.ok}、${failText(day, cur.fail)}）`
    : `${meta.name} 沒有紀錄`;
  const widgets: object[] = cur.used
    ? [
      row('打開過的裝置', `${cur.used} 台${diff}`),
      row('AI 產生', `成功 ${cur.ok} 次、失敗 ${cur.fail} 次${cur.ok + cur.fail ? `，成功率 ${Math.round((cur.ok / (cur.ok + cur.fail)) * 100)}%` : ''}`),
      row('金鑰設定', `打開引導 ${c('keyGuide')} 次 → 打開申請頁 ${c('keyPage')} 次 → 設定成功 ${c('keyOk')} 次（貼錯格式 ${c('keyFormat')} 次、Google 不接受 ${c('keyFail')} 次）`),
      row('錯誤前三名', top(day.codes, codeText, '次') || '沒有錯誤 🎉'),
      row('用什麼開', top(day.devices, (key) => DEVICE[key] || key, '次') || '沒有資料'),
      row('從哪裡來', top(day.sources, (key) => SOURCE[key] || key, '次') || '沒有資料'),
      ...(c('stuck') ? [row('一直失敗的裝置', `${c('stuck')} 台`)] : []),
      ...(c('saveFail') ? [row('存不進紀錄本', `${c('saveFail')} 次`)] : []),
    ]
    : [row('使用狀況', '沒有人打開，或老師關閉了匿名統計')];
  return { summary, section: { header: `${meta.icon} ${meta.name}`, widgets } };
}

/** 多個小工具合併成一則每日摘要卡片，避免一個工具發一則洗版 */
export function buildCombinedDigestMessage(
  date: string,
  entries: DigestEntry[],
): { text: string; cards: object[] } {
  const label = dayLabel(date);
  const built = entries.map(buildToolSection);
  const anyUsed = entries.some((e) => (e.day.counts.dayOpen || 0) > 0);
  const text = anyUsed
    ? `📊 【小工具每日摘要】昨天 ${label}：${built.map((b) => b.summary).join('｜')}`
    : `📊 【小工具每日摘要】昨天 ${label}：各工具皆沒有使用紀錄`;

  return {
    text,
    cards: [{
      cardId: `byok-digest-${date}`,
      card: {
        header: { title: '📊 小工具每日使用摘要', subtitle: `${label} 全天` },
        sections: [
          ...built.map((b) => b.section),
          {
            widgets: [
              { buttonList: { buttons: [
                { text: '看後台詳細狀況', onClick: { openLink: { url: ADMIN_URL } } },
                { text: '輔導紀錄小幫手', onClick: { openLink: { url: TOOL_META.counseling.url } } },
                { text: '領域共備GO', onClick: { openLink: { url: TOOL_META.report.url } } },
                { text: '點亮詩意 Pro', onClick: { openLink: { url: TOOL_META.photopoet.url } } },
              ] } },
            ],
          },
        ],
      },
    }],
  };
}

export function buildDigestMessage(
  date: string,
  day: DigestDay,
  previous: DigestDay,
): { text: string; cards: object[] } {
  const c = (key: string, from = day) => from.counts[key] || 0;
  const okOf = (from: DigestDay) => c('genOk', from) + c('batchOk', from) + c('rewriteOk', from);
  const used = c('dayOpen');
  const ok = okOf(day);
  const fail = c('genFail') + c('batchFail') + c('rewriteFail');
  const label = dayLabel(date);
  const head = '📒 【輔導紀錄小幫手】';
  const text = used
    ? `${head}昨天 ${label}：${used} 台裝置打開，AI 成功 ${ok} 次、失敗 ${fail} 次`
    : `${head}昨天 ${label}：沒有使用紀錄`;

  const row = (topLabel: string, value: string) => ({
    decoratedText: { topLabel, text: escapeChatCardText(value), wrapText: true },
  });
  // 前一天沒有資料時不比較，避免看起來像暴增
  const diff = c('dayOpen', previous) ? `（前一天 ${c('dayOpen', previous)} 台、成功 ${okOf(previous)} 次）` : '';
  const widgets: object[] = used
    ? [
      row('打開過的裝置', `${used} 台${diff}`),
      row('AI 產生', `成功 ${ok} 次、失敗 ${fail} 次${ok + fail ? `，成功率 ${Math.round((ok / (ok + fail)) * 100)}%` : ''}`),
      row('金鑰設定', `打開引導 ${c('keyGuide')} 次 → 打開申請頁 ${c('keyPage')} 次 → 設定成功 ${c('keyOk')} 次（貼錯格式 ${c('keyFormat')} 次、Google 不接受 ${c('keyFail')} 次）`),
      row('錯誤前三名', top(day.codes, codeText, '次') || '沒有錯誤 🎉'),
      row('用什麼開', top(day.devices, (key) => DEVICE[key] || key, '次') || '沒有資料'),
      row('從哪裡來', top(day.sources, (key) => SOURCE[key] || key, '次') || '沒有資料'),
      ...(c('stuck') ? [row('一直失敗的裝置', `${c('stuck')} 台`)] : []),
      ...(c('saveFail') ? [row('存不進紀錄本', `${c('saveFail')} 次`)] : []),
    ]
    : [row('使用狀況', '沒有人打開，或老師關閉了匿名統計')];

  return {
    text,
    cards: [{
      cardId: `byok-digest-${date}`,
      card: {
        header: { title: '📒 輔導紀錄小幫手：每日使用摘要', subtitle: `${label} 全天` },
        sections: [{
          widgets: [
            ...widgets,
            { buttonList: { buttons: [
              { text: '看詳細狀況', onClick: { openLink: { url: ADMIN_URL } } },
              { text: '開啟工具', onClick: { openLink: { url: TOOL_URL } } },
            ] } },
          ],
        }],
      },
    }],
  };
}
