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
import * as logger from 'firebase-functions/logger';
import { BYOK_TOOLS, capKeys, MemoryRateLimiter, parseByokReport } from './byokUsagePolicy';

const REGION = 'asia-east1';
const COLLECTION = 'byokUsage';
const ALLOWED_ORIGIN = 'https://cagoooo.github.io';
const limiter = new MemoryRateLimiter();

function dateKey(offsetDays = 0): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(new Date(Date.now() + offsetDays * 86_400_000));
}

const increments = (map: Record<string, number>) =>
  Object.fromEntries(Object.entries(map).map(([key, n]) => [key, FieldValue.increment(n)]));

export const recordByokUsage = onRequest(
  { region: REGION, memory: '256MiB', maxInstances: 5, invoker: 'public', cors: [ALLOWED_ORIGIN] },
  async (req, res) => {
    if (req.method !== 'POST') {
      res.status(405).send('POST only');
      return;
    }
    if (req.get('origin') !== ALLOWED_ORIGIN) {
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
      await getFirestore().runTransaction(async (tx) => {
        const cur = (await tx.get(ref)).data();
        const opens = report.counts.open || 0;
        tx.set(ref, {
          tool: report.tool,
          date,
          counts: increments(report.counts),
          codes: increments(capKeys(report.codes, cur?.codes)),
          versions: increments(capKeys({ [report.version]: 1 }, cur?.versions)),
          // 裝置與來源只在「開啟」時計一次，避免同一個人操作越多次占比越高
          ...(opens ? { devices: increments({ [report.device]: opens }), sources: increments({ [report.source]: opens }) } : {}),
          updatedAt: FieldValue.serverTimestamp(),
        }, { merge: true });
      });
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
