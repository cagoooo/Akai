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

/** YYYY-MM-DD → 12/25（五） */
export function dayLabel(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  return `${m}/${d}（${'日一二三四五六'[new Date(Date.UTC(y, m - 1, d)).getUTCDay()]}）`;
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
