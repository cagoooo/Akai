import { datesBetween, previewDiff, shiftDate, snapshotPage, snapshotWindow, taipeiDate, useMaintenanceRange, type RestoreCounts } from './MaintenanceRange';
import { useEffect, useMemo, useState } from "react";

// ────────────────────────────────────────────────────────────
export function BackfillLocalAnalyticsBar() {
  const [done, setDone] = useState<boolean>(() => localStorage.getItem('analyticsBackfilled') === 'v1');
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  // 統計本地有多少筆可上傳
  const localPreview = useMemo(() => {
    const sumMap = (key: string) => {
      try {
        const data = JSON.parse(localStorage.getItem(key) || '{}') as Record<string, number>;
        return Object.values(data).reduce((s, v) => s + (typeof v === 'number' ? v : 0), 0);
      } catch { return 0; }
    };
    return {
      device: sumMap('visitorDeviceStats'),
      referrer: sumMap('visitorReferrerStats'),
      geo: sumMap('visitorGeoStats'),
    };
  }, []);

  const totalLocal = localPreview.device + localPreview.referrer + localPreview.geo;

  const handleBackfill = async (force = false) => {
    if (running) return;
    setRunning(true);
    setResult(null);
    try {
      const { backfillLocalAnalytics } = await import('@/lib/visitorTracker');
      const r = await backfillLocalAnalytics({ force });
      if (!r.ok) {
        setResult(`⚠️ ${r.reason}`);
      } else {
        setResult(
          `✅ 已上傳 ${r.totalAdded} 筆（geo ${r.geoEntries} / device ${r.deviceEntries} / referrer ${r.referrerEntries}）— 重整後台即可看到`
        );
        setDone(true);
      }
    } catch (err) {
      setResult(`❌ 失敗：${(err as Error).message || String(err)}`);
    } finally {
      setRunning(false);
    }
  };

  // 沒有任何本地資料時不顯示
  if (totalLocal === 0 && !result) return null;

  return (
    <div
      style={{
        background: done ? 'rgba(212,244,199,0.7)' : 'rgba(255,242,122,0.55)',
        border: '2px dashed #1a1a1a',
        borderRadius: 10,
        padding: '10px 14px',
        boxShadow: '2px 2px 0 rgba(0,0,0,.15)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: 12,
        fontFamily: "'Noto Sans TC', sans-serif",
      }}
    >
      <span style={{ fontSize: 13, fontWeight: 800, color: '#1a1a1a' }}>
        {done ? '✅ 本地歷史已回填' : '🗃️ 偵測到本地歷史尚未上傳'}
      </span>
      {!done && (
        <span style={{ fontSize: 11, color: '#4a3a20' }}>
          這台瀏覽器 localStorage 還有 <b>{totalLocal}</b> 筆 context（geo {localPreview.geo} / device {localPreview.device} / referrer {localPreview.referrer}）。
          按下方按鈕一次性合併到 Firestore，後台就能反映回來。
          <br />
          <span style={{ color: '#7a8c3a', fontSize: 10 }}>
            ⚠️ 註：v3.6.4 之前其他訪客的 context 沒寫過 server，這次只能救「你這台瀏覽器」累積的部分。
          </span>
        </span>
      )}
      <div style={{ marginLeft: 'auto', display: 'flex', gap: 6 }}>
        {!done && (
          <button
            onClick={() => handleBackfill(false)}
            disabled={running}
            style={{
              background: '#ea8a3e',
              color: '#fff',
              border: '2px solid #1a1a1a',
              borderRadius: 8,
              padding: '6px 14px',
              fontSize: 12,
              fontWeight: 800,
              cursor: running ? 'wait' : 'pointer',
              boxShadow: '2px 2px 0 rgba(0,0,0,.25)',
            }}
          >
            {running ? '上傳中…' : '📥 上傳本地歷史到 Firestore'}
          </button>
        )}
        {done && (
          <button
            onClick={() => {
              if (confirm('確定要強制再跑一次回填嗎？這會把本地數字「再加一次」到 Firestore，可能造成重複計算。')) {
                handleBackfill(true);
              }
            }}
            disabled={running}
            style={{
              background: '#fff',
              color: '#1a1a1a',
              border: '1.5px dashed #1a1a1a',
              borderRadius: 8,
              padding: '4px 10px',
              fontSize: 11,
              fontWeight: 700,
              cursor: running ? 'wait' : 'pointer',
            }}
          >
            🔁 強制重跑
          </button>
        )}
      </div>
      {result && (
        <div style={{ width: '100%', fontSize: 11, color: '#4a3a20', marginTop: 4 }}>
          {result}
        </div>
      )}
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// 📦 核心頂層資料快照／合併還原面板（admin 才看得到）
// 由 dailySnapshot Cloud Function 每天 03:00 自動建立
// ────────────────────────────────────────────────────────────
type SnapshotRow = {
  id: string;
  sizes: Record<string, number>;
  capturedAt: string;
};
const labels = {
  visitorStats: '訪客', analytics: '分析', toolUsageStats: '工具', toolRatings: '評分',
};
const collections = Object.keys(labels) as (keyof typeof labels)[];
interface RestoreReport {
  ok: boolean;
  date: string;
  dryRun: boolean;
  restored: Record<keyof typeof labels, RestoreCounts>;
}
type Preview = { date: string; rows: { name:string; created:number; overwritten:number; kept:number }[] };

export function SnapshotManagementPanel() {
  const { from, to } = useMaintenanceRange(30);
  return <SnapshotBrowser key={from + to} from={from} to={to} />;
}

function SnapshotBrowser({ from, to }: { from:string; to:string }) {
  const [single, setSingle] = useState('');
  const [all, setAll] = useState(false);
  const [page, setPage] = useState(0);
  const [retry, setRetry] = useState(0);
  const [view, setView] = useState<{
    snapshots: Map<string, SnapshotRow>;
    total: number;
    count: number;
    missing: number;
  }>();
  const [failed, setFailed] = useState(false);
  const [restoring, setRestoring] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [preview, setPreview] = useState<Preview>();
  const { earliest, latest } = snapshotWindow();
  const today = taipeiDate();
  const start = single || (all ? earliest : from);
  const end = single || (all ? today : to);
  const pages = Math.ceil(datesBetween(start, end).length / 7);
  const dates = useMemo(() => snapshotPage(start, end, page), [start, end, page]);

  useEffect(() => {
    let cancelled = false;
    let stop: (() => void) | undefined;
    let sequence = 0;
    setView(undefined);
    setMessage(null);
    setFailed(false);
    setPreview(undefined);
    (async () => {
      const { db, isFirebaseAvailable } = await import('@/lib/firebase');
      if (!isFirebaseAvailable() || !db || !dates.length) throw new Error('查詢範圍無效');
      const { collection, query, documentId, where, onSnapshot, getCountFromServer, limit } = await import('firebase/firestore');
      if (cancelled) return;
      const ref = collection(db, 'analyticsSnapshots');
      const period = (a:string,b:string) => query(ref, where(documentId(), '>=', a), where(documentId(), '<=', b));
      const first = dates[dates.length-1];
      const last = dates[0];
      // 只接收本頁的七天與前一天，利用伺服器計數核對整段期間
      const slice = query(ref, where(documentId(), 'in', [...dates, shiftDate(first,-1)]), limit(8));
      stop = onSnapshot(slice, { includeMetadataChanges: true }, snap => {
        if(cancelled) return;
        const id = ++sequence;
        if (snap.metadata.fromCache || snap.metadata.hasPendingWrites) {
          setView(undefined);
          setPreview(undefined);
          setFailed(!navigator.onLine);
          return;
        }
        const snapshots = new Map<string,SnapshotRow>();
        snap.forEach(d => {
          const value = d.data();
          snapshots.set(d.id, {
            id:d.id, sizes:value.sizes || {},
            capturedAt: value.capturedAt?.toDate?.()?.toLocaleString('zh-TW',{ timeZone:'Asia/Taipei' }) || '時間待確認',
          });
        });
        const expectedStart = start < earliest ? earliest : start;
        const expectedEnd = end > latest ? latest : end;
        const expected = datesBetween(expectedStart, expectedEnd).length;
        const countRange = async (a:string,b:string) => {
          if (a > b) return 0;
          if (a >= first && b <= last) return dates.filter(day=>day >= a && day <= b && snapshots.has(day)).length;
          return (await getCountFromServer(period(a,b))).data().count;
        };
        const count = countRange(start,end);
        Promise.all([getCountFromServer(ref),count,
          expectedStart === start && expectedEnd === end ? count : countRange(expectedStart,expectedEnd)
        ]).then(([total, periodCount, completed])=>{
          if (cancelled || sequence!==id) return;
          setFailed(false);
          setView({snapshots, total:total.data().count, count:periodCount, missing:Math.max(0,expected-completed)});
        }).catch(()=>{ if (!cancelled && sequence===id) setFailed(true); });
      }, () => {
        sequence++;
        if(!cancelled) setFailed(true);
      });
    })().catch(()=>{if(!cancelled) setFailed(true)});
    return () => { cancelled = true; stop?.(); };
  }, [dates,start,end,earliest,latest,retry]);

  const handleRestore = async (date:string,dryRun:boolean) => {
    if (restoring || failed || !view?.snapshots.has(date)) return;
    if (!dryRun && (preview?.date !== date || !confirm(
      '確定從 ' + date + ' 合併還原？將覆寫相同編號並新增缺少的頂層文件，保留快照以外的文件與子集合，預演後若有異動，實際筆數可能不同'
    ))) return;
    setRestoring(true);
    setMessage(null);
    setPreview(undefined);
    try {
      const { httpsCallable, getFunctions } = await import('firebase/functions');
      const app = (await import('@/lib/firebase')).default;
      if (!app) throw new Error('資料服務尚未啟動');
      const fn = httpsCallable<{date:string;dryRun:boolean},RestoreReport>(getFunctions(app),'restoreFromSnapshot');
      const {data} = await fn({date,dryRun});
      if (!data?.ok || data.date !== date || data.dryRun !== dryRun) throw new Error('回應無法核對');
      if (dryRun) {
        const rows = collections.map(k => ({name:labels[k], ...previewDiff(data.restored[k])}));
        setPreview({date,rows});
      } else {
        setMessage('已從 ' + date + ' 合併還原，請再次核對資料');
      }
    } catch {
      setMessage(dryRun ? '預演失敗或資料不完整，請重試' : '無法確認還原結果，請先檢查現有資料，避免重複操作');
    } finally {
      setRestoring(false);
    }
  };

  return (
    <section className="rounded-xl border-2 border-slate-900 bg-white p-4 text-sm min-w-0">
      <h2 className="font-bold text-base mb-1">核心資料每日快照</h2>
      <p>每天 03:00（台灣時間）備份四個集合的頂層文件，保留當日和前 90 天</p>
      <p className="text-xs mt-1 text-slate-600">還原會覆寫同編號的頂層文件，保留其他文件，效能樣本等子集合不在備份範圍</p>
      <fieldset disabled={restoring} className="flex flex-wrap gap-2 my-3 items-center min-w-0">
        <label>查詢日期 <input type="date" value={single} max={today} className="border rounded p-1" onChange={e=>{setSingle(e.target.value);setPage(0)}} /></label>
        <button type="button" className="underline p-1" onClick={()=>{setSingle('');setAll(false);setPage(0)}}>套用上方期間</button>
        <button type="button" className="underline p-1" onClick={()=>{setSingle('');setAll(true);setPage(0)}}>全部保留日期</button>
        <button type="button" className="underline p-1" onClick={()=>setRetry(n=>n+1)}>重新讀取</button>
      </fieldset>
      {failed ? <p role="alert" className="text-red-800">快照讀取失敗，請檢查連線及管理員權限，再重新讀取</p>
        : !view ? <p role="status">讀取每日快照中…</p>
        : <>
          <p className="font-semibold">現存 {view.total} 份 · {start} 至 {end} 有 {view.count} 份</p>
          {start < earliest && <p>早於 {earliest} 的日期超出保留期限，不計入缺漏</p>}
          {view.missing > 0 && <p className="text-amber-900 font-bold">期間內有 {view.missing} 天未見快照，請核對排程或備份啟用日</p>}
          <div className="overflow-auto mt-3">
            <table className="w-full text-right text-sm whitespace-nowrap">
              <thead><tr><th className="text-left p-1">日期</th>
              {collections.map(k=><th key={k} className="px-2">{labels[k]}</th>)}
              <th className="text-center">操作</th></tr></thead>
              <tbody>{dates.map(date=>{
                const row = view.snapshots.get(date);
                const previous = view.snapshots.get(shiftDate(date,-1));
                return <tr key={date} className="border-t">
                  <th scope="row" className="text-left p-1" title={row?.capturedAt}>{date}</th>
                  {!row ? <td colSpan={5} className="text-left py-2 px-4">{date < earliest ? '超出保留期限' : date > latest ? '今日排程待確認' : '未見快照'}</td>
                    : <>
                      {collections.map(k=>{
                        const value=row.sizes[k], old=previous?.sizes[k];
                        const delta=Number.isFinite(old) && Number.isFinite(value) ? value-(old as number) : null;
                        return <td key={k} className="p-2">{value ?? '—'}{delta!==null && delta!==0 && <small className="ml-1 text-slate-600">({delta>0?'+':''}{delta})</small>}</td>;
                      })}
                      <td className="text-center">
                        <button type="button" disabled={restoring} className="border rounded px-2 py-1 font-bold" onClick={()=>handleRestore(date,true)}>預演差異</button>
                      </td>
                    </>}
                </tr>
              })}</tbody>
            </table>
          </div>
          <p className="text-xs text-slate-600 mt-2">括號是與前一天相比的文件增減，無變化或缺少對照日則不顯示</p>
          {pages > 1 && <div className="flex flex-wrap gap-3 items-center justify-center mt-3">
            <button type="button" disabled={restoring || page===0} className="disabled:opacity-40 underline p-1" onClick={()=>setPage(n=>n-1)}>較新日期</button>
            <span>第 {page+1} / {pages} 頁</span>
            <button type="button" disabled={restoring || page+1>=pages} className="disabled:opacity-40 underline p-1" onClick={()=>setPage(n=>n+1)}>較早日期</button>
          </div>}
          {preview && <div className="rounded-lg border p-3 mt-3 bg-amber-50">
            <p className="font-semibold">{preview.date} 合併還原預演 · 未寫入資料</p>
            <p className="text-xs">比對文件編號，同編號即使內容相同也列入覆寫</p>
            <table className="mt-2 w-full text-right">
              <thead><tr><th className="text-left">資料</th><th>新增</th><th>覆寫</th><th>保留</th></tr></thead>
              <tbody>{preview.rows.map(row=><tr key={row.name}><th scope="row" className="text-left">{row.name}</th><td>{row.created}</td><td>{row.overwritten}</td><td>{row.kept}</td></tr>)}</tbody>
            </table>
            <button type="button" disabled={restoring} className="mt-3 rounded border border-red-700 text-red-800 px-3 py-2 font-bold" onClick={()=>handleRestore(preview.date,false)}>合併還原 {preview.date}</button>
          </div>}
        </>}
      {restoring && <p role="status">正在核對快照，請稍候…</p>}
      {message && <p role="status" className="font-semibold mt-3">{message}</p>}
    </section>
  );
}
