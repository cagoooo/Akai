/**
 * 自備金鑰工具的錯誤通知規則（純函式）：哪些錯誤要推 Google Chat、什麼時候推、卡片長怎樣。
 *
 * - 我們要修的（程式出錯、模型全停用、送出格式有問題…）：每種錯誤每天第 1 次、之後每滿 10 次各通知一次
 * - 老師自己能處理的（金鑰貼錯、額度用完、網路斷線）：不逐筆通知；
 *   只有「今天卡住的裝置」達 3 台，或失敗偏多時才通知，代表可能不是個別老師的問題
 */
import { escapeChatCardText } from './lib/googleChatCardSafety';

const REPEAT_EVERY = 10;
/** 一天最多為幾種不同的錯誤代碼發通知，避免有人亂灌把空間洗版 */
const MAX_ALERT_CODES = 8;
const STUCK_FIRST = 3;
const MASS_FAIL_MIN = 20;

export type DayTotals = { counts: Record<string, number>; codes: Record<string, number> };
export type ByokAlert = { key: string; title: string; detail: string; todo: string; times: string };

/** 只回傳「我們要修」的錯誤說明；老師能自己處理的回傳 null */
export function ourProblem(code: string): { detail: string; todo: string } | null {
  if (code.startsWith('js:')) {
    const [, type, file, line] = code.split(':');
    return { detail: `網站程式出錯：${file}.js 第 ${line} 行（${type}）`, todo: '請 Claude 依版本和行數修正' };
  }
  if (code.startsWith('404')) return { detail: 'AI 模型停用，而且沒有其他模型可以換', todo: '更新可用的模型名單' };
  if (/^400(:INVALID_ARGUMENT)?$/.test(code)) return { detail: '送給 Google 的內容格式有問題', todo: '檢查送出的格式' };
  if (code === 'incomplete') return { detail: 'AI 連續兩次回覆不完整', todo: '檢查提示詞或輸出長度' };
  if (code === 'blocked') return { detail: 'AI 拒絕產生內容', todo: '檢查提示詞是否誤觸安全過濾' };
  if (code === 'billing-depleted') return { detail: 'Gemini API 預付額度已耗盡', todo: '請至 Google AI Studio 檢查專案帳務' };
  if (code === 'appcheck') return { detail: '人機驗證或 App Check 憑證簽發失敗', todo: '檢查 Cloudflare Turnstile 與 issueAppCheckToken' };
  if (code === 'turnstile') return { detail: '人機驗證（Turnstile）載入或驗證失敗', todo: '檢查 Cloudflare Turnstile 網域設定與前端驗證元件' };
  if (code === 'download-fail') return { detail: '長輩圖／詩卡產出或下載失敗', todo: '檢查瀏覽器 Canvas 匯出流程與字型載入' };
  if (code === 'save-fail') return { detail: '雲端儲存或公開詩作失敗', todo: '查閱 Cloud Functions 錯誤日誌與 Firestore 寫入狀態' };
  if (code === 'internal') return { detail: '後端 AI 服務發生內部錯誤', todo: '查閱 Cloud Functions 錯誤日誌' };
  if (code === 'empty-output') return { detail: 'AI 回傳空白內容', todo: '檢查提示詞與安全設定' };
  if (code === 'other') return { detail: '沒有歸類的錯誤', todo: '檢查是哪一種新錯誤，補進分類' };
  return null;
}

export function toTotals(data: Record<string, unknown> | undefined): DayTotals {
  const pick = (value: unknown) =>
    Object.fromEntries(
      Object.entries(typeof value === 'object' && value !== null ? value : {}).filter(
        (entry): entry is [string, number] => typeof entry[1] === 'number',
      ),
    );
  return { counts: pick(data?.counts), codes: pick(data?.codes) };
}

export function addTotals(before: DayTotals, inc: Record<string, Record<string, number>>): DayTotals {
  const add = (a: Record<string, number>, b: Record<string, number> = {}) => {
    const out = { ...a };
    for (const [key, n] of Object.entries(b)) out[key] = (out[key] || 0) + n;
    return out;
  };
  return { counts: add(before.counts, inc.counts), codes: add(before.codes, inc.codes) };
}

const crossed = (before = 0, after = 0, first = 1) =>
  (before < first && after >= first) || Math.floor(after / REPEAT_EVERY) > Math.floor(before / REPEAT_EVERY);

const sum = (counts: Record<string, number>, keys: string[]) => keys.reduce((n, key) => n + (counts[key] || 0), 0);
const failRate = ({ counts }: DayTotals) => {
  const fail = sum(counts, ['genFail', 'batchFail', 'rewriteFail', 'photoFail', 'summaryFail', 'poemFail']);
  const ok = sum(counts, ['genOk', 'batchOk', 'rewriteOk', 'photoOk', 'summaryOk', 'poemOk']);
  return { fail, ok, mass: fail >= MASS_FAIL_MIN && fail > ok };
};

/** 比較累加前後的數字，只在「剛跨過門檻」時回傳，所以同一件事不會重複通知 */
export function alertsFor(before: DayTotals, after: DayTotals): ByokAlert[] {
  const alerts: ByokAlert[] = [];
  const ours = Object.keys(before.codes).filter((code) => ourProblem(code));
  for (const [code, n] of Object.entries(after.codes)) {
    const problem = ourProblem(code);
    if (!problem || !crossed(before.codes[code], n)) continue;
    if (!before.codes[code]) {
      if (ours.length >= MAX_ALERT_CODES) continue;
      ours.push(code);
    }
    alerts.push({ key: code, title: '有錯誤要修', ...problem, times: `今天第 ${n} 次` });
  }
  if (crossed(before.counts.saveFail, after.counts.saveFail)) {
    alerts.push({
      key: 'saveFail', title: '有老師存不進紀錄本', detail: '瀏覽器空間滿了或不允許儲存，畫面已提醒老師先複製內容',
      todo: '次數變多時，檢查是不是新版造成的', times: `今天第 ${after.counts.saveFail} 次`,
    });
  }
  if (crossed(before.counts.stuck, after.counts.stuck, STUCK_FIRST)) {
    alerts.push({
      key: 'stuck', title: '好幾位老師卡住了', detail: '今天失敗 3 次以上、一次都還沒成功的裝置變多了',
      todo: '看錯誤排行，是金鑰說明不清楚，還是額度用完', times: `今天 ${after.counts.stuck} 台`,
    });
  }
  const rate = failRate(after);
  if (rate.mass && !failRate(before).mass) {
    alerts.push({
      key: 'mass', title: '失敗比成功還多', detail: '可能是 Google 服務異常或新版有問題，不像個別老師的狀況',
      todo: '先看錯誤排行第一名', times: `今天失敗 ${rate.fail} 次、成功 ${rate.ok} 次`,
    });
  }
  return alerts;
}

const TOOL_NAME: Record<string, string> = {
  counseling: '輔導紀錄小幫手',
  report: '領域共備GO',
  photopoet: '點亮詩意 Pro',
  selftest: '小工具匿名統計・測試',
};
const TOOL_URL: Record<string, string> = {
  counseling: 'https://cagoooo.github.io/counseling/',
  report: 'https://cagoooo.github.io/domain-meeting-go/',
  photopoet: 'https://cagoooo.github.io/PhotoPoet/',
  selftest: 'https://cagoooo.github.io/counseling/',
};
const ADMIN_URL = 'https://cagoooo.github.io/Akai/admin';

export function buildByokAlertMessage(
  tool: string,
  alerts: ByokAlert[],
  info: { version: string; device: string; codes: Record<string, number> },
): { text: string; cards: object[] } {
  const name = TOOL_NAME[tool] || tool;
  const toolUrl = TOOL_URL[tool] || ADMIN_URL;
  const device = { mobile: '手機', tablet: '平板', desktop: '電腦' }[info.device] || '不明';
  const top = Object.entries(info.codes).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([code, n]) => `${code}（${n}）`).join('、');
  const row = (topLabel: string, text: string) => ({ decoratedText: { topLabel, text: escapeChatCardText(text), wrapText: true } });
  return {
    text: `🚨 【${name}】${alerts[0].title}：${alerts[0].detail}（${alerts[0].times}）`,
    cards: [{
      cardId: `byok-alert-${Date.now()}`,
      card: {
        header: { title: `🚨 ${name}：${alerts[0].title}`, subtitle: `版本 ${info.version}・${device}` },
        sections: [
          ...alerts.map((alert) => ({
            widgets: [row('發生什麼事', alert.detail), row('次數', alert.times), row('建議處理', alert.todo), row('錯誤代碼', alert.key)],
          })),
          {
            widgets: [
              row('今天錯誤排行', top || '沒有其他錯誤'),
              row('通知頻率', '每種錯誤每天第 1 次、之後每滿 10 次通知；不含姓名與內容'),
              { buttonList: { buttons: [
                { text: '看使用狀況', onClick: { openLink: { url: ADMIN_URL } } },
                { text: '開啟工具', onClick: { openLink: { url: toolUrl } } },
              ] } },
            ],
          },
        ],
      },
    }],
  };
}
