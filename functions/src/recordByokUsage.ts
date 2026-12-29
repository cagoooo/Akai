/**
 * 老師自備金鑰（BYOK）工具的匿名使用統計。
 *
 * - recordByokUsage：公開 HTTP 入口，外部工具用 navigator.sendBeacon 送次數（不含任何個資）
 * - getByokUsage：管理員讀取每日彙整，給 /admin 面板用
 *
 * 存放：byokUsage/{tool}_{YYYY-MM-DD}，只有 Admin SDK 能讀寫（Firestore Rules 預設拒絕）
 */
import { onCall, onRequest, HttpsError } from 'firebase-functions/v2/https';
import { getFirestore, FieldPath, FieldValue } from 'firebase-admin/firestore';
import { defineSecret } from 'firebase-functions/params';
import * as logger from 'firebase-functions/logger';
import { addTotals, alertsFor, buildByokAlertMessage, toTotals } from './byokAlertPolicy';
import { pushToGoogleChat } from './lib/googleChatNotify';
import { BYOK_TOOLS, buildDayIncrements, MemoryRateLimiter, parseByokReport } from './byokUsagePolicy';

const COUNSELING_CHAT_WEBHOOK_URL = defineSecret('COUNSELING_CHAT_WEBHOOK_URL');
const REGION = 'asia-east1';
const COLLECTION = 'byokUsage';
const ALLOWED_ORIGINS = ['https://cagoooo.github.io', 'https://photopoet-ha364.web.app'];
const limiter = new MemoryRateLimiter();

function dateKey(offsetDays = 0): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(new Date(Date.now() + offsetDays * 86_400_000));
}

const increments = (map: Record<string, number>) =>
  Object.fromEntries(Object.entries(map).map(([key, n]) => [key, FieldValue.increment(n)]));

export const recordByokUsage = onRequest(
  { region: REGION, memory: '256MiB', maxInstances: 5, invoker: 'public', cors: ALLOWED_ORIGINS, secrets: [COUNSELING_CHAT_WEBHOOK_URL] },
  async (req, res) => {
    if (req.method !== 'POST') {
      res.status(405).send('POST only');
      return;
    }
    const origin = req.get('origin') || '';
    if (!ALLOWED_ORIGINS.includes(origin)) {
      res.status(403).send('origin not allowed');
      return;
    }
    if (!limiter.allow(req.ip || 'unknown', Date.now())) {
      res.status(429).send('too many requests');
      return;
    }
    const report = parseByokReport(req.body);
    if (!report) {
      res.status(400).send('invalid report');
      return;
    }
    const date = dateKey();
    const ref = getFirestore().collection(COLLECTION).doc(`${report.tool}_${date}`);
    try {
      const { alerts, codes } = await getFirestore().runTransaction(async (tx) => {
        const cur = (await tx.get(ref)).data();
        const inc = buildDayIncrements(report, cur);
        tx.set(ref, {
          tool: report.tool,
          date,
          ...Object.fromEntries(
            Object.entries(inc).map(([key, map]) => [key, increments(map)]),
          ),
          updatedAt: FieldValue.serverTimestamp(),
        }, { merge: true });
        // 用交易內的前後數字判斷有沒有跨過門檻，同時多筆回報也只會通知一次
        const before = toTotals(cur);
        const after = addTotals(before, inc);
        return { alerts: alertsFor(before, after), codes: after.codes };
      });
      if (alerts.length) {
        const { text, cards } = buildByokAlertMessage(report.tool, alerts, { version: report.version, device: report.device, codes });
        // 內部會吞掉送出失敗，不影響統計；要等它送完，回應後主機可能就停止執行
        await pushToGoogleChat(COUNSELING_CHAT_WEBHOOK_URL.value(), text, cards, 'ByokAlert');
      }
      res.status(204).send();
    } catch (err) {
      logger.error('recordByokUsage failed', err);
      res.status(500).send('internal error');
    }
  },
);

export const getByokUsage = onCall(
  { region: REGION, memory: '256MiB', maxInstances: 3 },
  async (request) => {
    if (request.auth?.token?.admin !== true) throw new HttpsError('permission-denied', 'admin only');
    const tool = String(request.data?.tool || 'counseling');
    const days = Number(request.data?.days ?? 14);
    if (!(BYOK_TOOLS as readonly string[]).includes(tool)) throw new HttpsError('invalid-argument', 'unknown tool');
    if (!Number.isInteger(days) || days < 1 || days > 90) throw new HttpsError('invalid-argument', 'days must be 1-90');
    const from = dateKey(1 - days);
    const snap = await getFirestore()
      .collection(COLLECTION)
      .orderBy(FieldPath.documentId())
      .startAt(`${tool}_${from}`)
      .endAt(`${tool}_${dateKey()}`)
      .get();
    return {
      tool,
      from,
      to: dateKey(),
      days: snap.docs.map((doc) => {
        const d = doc.data();
        return {
          date: String(d.date), counts: d.counts || {}, codes: d.codes || {},
          devices: d.devices || {}, sources: d.sources || {}, versions: d.versions || {},
        };
      }),
    };
  },
);
