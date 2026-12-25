/** 每天 07:30（台灣時間）把輔導紀錄小幫手「昨天一整天」的匿名使用摘要送到 Google Chat */
import { getFirestore, FieldValue } from 'firebase-admin/firestore';
import { onSchedule } from 'firebase-functions/v2/scheduler';
import { defineSecret } from 'firebase-functions/params';
import * as logger from 'firebase-functions/logger';
import { buildDigestMessage, toDigestDay } from './byokDigestPolicy';
import { pushToGoogleChat } from './lib/googleChatNotify';

const COUNSELING_CHAT_WEBHOOK_URL = defineSecret('COUNSELING_CHAT_WEBHOOK_URL');

const taipeiDate = (offsetDays: number) =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(new Date(Date.now() + offsetDays * 86_400_000));

export const byokDailyDigest = onSchedule(
  {
    schedule: '30 7 * * *', timeZone: 'Asia/Taipei', region: 'asia-east1',
    memory: '256MiB', maxInstances: 1, secrets: [COUNSELING_CHAT_WEBHOOK_URL],
  },
  async () => {
    const db = getFirestore();
    const days = db.collection('byokUsage');
    const date = taipeiDate(-1);
    // 先記錄再送出：排程偶爾會重複觸發，同一天只送一次
    const state = days.doc('digest_counseling');
    const first = await db.runTransaction(async (tx) => {
      if ((await tx.get(state)).get('lastDate') === date) return false;
      tx.set(state, { lastDate: date, sentAt: FieldValue.serverTimestamp() });
      return true;
    });
    if (!first) {
      logger.info('[ByokDigest] 這一天已經送過', { date });
      return;
    }
    const [day, previous] = await Promise.all(
      [date, taipeiDate(-2)].map(async (key) => toDigestDay((await days.doc(`counseling_${key}`).get()).data())),
    );
    const { text, cards } = buildDigestMessage(date, day, previous);
    await pushToGoogleChat(COUNSELING_CHAT_WEBHOOK_URL.value(), text, cards, 'ByokDigest');
  },
);
