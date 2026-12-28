import { useEffect, useState } from 'react';
import { taipeiDay } from '@/lib/visitAttribution';
import type { DataWindow, Day } from './operationsSummary';

type Health = { message: string; ok: boolean };
type Check = { check: Health; backup: Health };
type Result<T> = { id: string; data?: T; failed?: boolean };
const missing = (message: string): Health => ({ message, ok: false });

function latestHealth(row: Record<string, unknown> | undefined, today: string): Health {
  if (
    !row ||
    typeof row.checkedAt !== 'string' ||
    !Number.isFinite(Date.parse(row.checkedAt)) ||
    taipeiDay(new Date(row.checkedAt)) !== today
  )
    return missing('今日尚無健檢紀錄');
  for (const n of [row.totalDocs, row.errorCount, row.warnCount]) {
    if (typeof n !== 'number' || !Number.isSafeInteger(n) || n < 0) return missing('健檢欄位待查');
  }
  if (!row.totalDocs) return missing('健檢未讀到工具');
  return {
    message:
      row.totalDocs + ' 筆工具統計 · ' + row.errorCount + ' 錯誤 · ' + row.warnCount + ' 警告',
    ok: row.errorCount === 0 && row.warnCount === 0,
  };
}

async function database() {
  const [{ db, isFirebaseAvailable }, f] = await Promise.all([
    import('@/lib/firebase'),
    import('firebase/firestore'),
  ]);
  if (!db || !isFirebaseAvailable()) throw new Error('unavailable');
  return { db, f };
}

export function useOperationsData(range: DataWindow | null, today: string, refresh: number) {
  const start = range?.previous[0];
  const end = range?.current[range.current.length - 1];
  const reportId = [start, end, refresh].join('/');
  const healthId = today + '/' + refresh;
  const [report, setReport] = useState<Result<Day[]>>();
  const [health, setHealth] = useState<Result<Check>>();

  useEffect(() => {
    if (!start || !end) return;
    let dead = false;
    let unsubscribe: (() => void) | undefined;
    const fail = () => {
      if (!dead) setReport({ id: reportId, failed: true });
    };
    const timeout = window.setTimeout(fail, 20000);
    void database()
      .then(({ db, f }) => {
        if (dead) return;
        const q = f.query(
          f.collection(db, 'analytics', 'operations', 'daily'),
          f.orderBy(f.documentId()),
          f.startAt(start),
          f.endAt(end),
        );
        unsubscribe = f.onSnapshot(
          q,
          { includeMetadataChanges: true },
          (snapshot) => {
            if (dead) return;
            if (snapshot.metadata.fromCache) {
              // 不把本機暫存當作當前伺服器回覆
              if (!navigator.onLine) fail();
              return;
            }
            window.clearTimeout(timeout);
            setReport({
              id: reportId,
              data: snapshot.docs.map((doc) => ({ ...doc.data(), date: doc.id })),
            });
          },
          fail,
        );
      })
      .catch(fail);
    return () => {
      dead = true;
      window.clearTimeout(timeout);
      unsubscribe?.();
    };
  }, [start, end, reportId]);

  useEffect(() => {
    let dead = false;
    void database()
      .then(async ({ db, f }) => {
        if (dead) return;
        const [check, backup] = await Promise.all([
          f
            .getDocsFromServer(
              f.query(
                f.collection(db, 'healthCheckRuns'),
                f.orderBy('checkedAtTimestamp', 'desc'),
                f.limit(1),
              ),
            )
            .then((snap) => latestHealth(snap.docs[0]?.data(), today))
            .catch(() => missing('無法讀取健檢')),
          // 只取檔數，不下載備份正文
          f
            .getCountFromServer(
              f.query(f.collection(db, 'analyticsSnapshots'), f.where(f.documentId(), '==', today)),
            )
            .then((snap) =>
              snap.data().count === 1
                ? { message: '今日快照已建立', ok: true }
                : missing('今日尚無快照'),
            )
            .catch(() => missing('無法確認快照')),
        ]);
        if (!dead) setHealth({ id: healthId, data: { check, backup } });
      })
      .catch(() => {
        if (!dead) setHealth({ id: healthId, failed: true });
      });
    return () => {
      dead = true;
    };
  }, [today, healthId]);

  return {
    report: report?.id === reportId ? report : undefined,
    health: health?.id === healthId ? health : undefined,
  };
}
