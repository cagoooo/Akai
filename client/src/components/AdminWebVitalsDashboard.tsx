/** 僅保留分組後的數字，不保留原始瀏覽器字串或網址 */
import { useEffect, useMemo, useRef, useState } from 'react';
import { collection, query, getDocsFromServer, documentId, orderBy, startAfter, limit, type QueryDocumentSnapshot } from 'firebase/firestore';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { db } from '@/lib/firebase';
import { tokens } from '@/design/tokens';
import { datesBetween, useMaintenanceRange } from './admin/MaintenanceRange';
import { addSample, collectPages, devices, emptyDay, METRICS, percentile75, summarize, valuesFor, type DaySamples } from './admin/vitalStats';

export function AdminWebVitalsDashboard() {
  const { from, to } = useMaintenanceRange(7);
  const cache = useRef(new Map<string, DaySamples>());
  const key = from + '/' + to;
  const [request, setRequest] = useState('');
  const [version, setVersion] = useState(0);
  const [progress, setProgress] = useState(0);
  const [daily, setDaily] = useState<DaySamples[]>([]);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState<string[]>([]);
  const dates = useMemo(() => datesBetween(from, to), [from, to]);
  const ready = dates.length <= 7 || request === key;

  useEffect(() => {
    let cancelled = false;
    setDaily([]);
    setFailed([]);
    setProgress(0);
    setLoading(ready);
    if (!ready) return;
    const firestore = db;
    const loaded: DaySamples[] = [];
    const missing: string[] = [];
    let next = 0;
    const worker = async () => {
      while (!cancelled && next < dates.length) {
        const date = dates[next++];
        try {
          if (!firestore) throw new Error('效能資料庫未連線');
          const cached = cache.current.get(date);
          if (cached) {
            loaded.push(cached);
          } else {
            const day = emptyDay(date);
            const ref = collection(firestore, 'analytics', 'webVitals', date);
            await collectPages<QueryDocumentSnapshot>(async (cursor, size) => {
              const page = query(ref, orderBy(documentId()), ...(cursor ? [startAfter(cursor)] : []), limit(size));
              return (await getDocsFromServer(page)).docs;
            }, doc => addSample(day, doc.data()), () => cancelled);
            if (cancelled) return;
            cache.current.set(date, day);
            loaded.push(day);
          }
        } catch {
          missing.push(date);
        }
        if (!cancelled) setProgress(loaded.length + missing.length);
      }
    };
    void Promise.all([worker(), worker(), worker()]).then(() => {
      if (cancelled) return;
      setFailed(missing.sort());
      setDaily(loaded.sort((a, b) => a.date.localeCompare(b.date)));
      setLoading(false);
    });
    return () => { cancelled = true; };
  }, [dates, ready, version]);

  const summary = useMemo(() => summarize(daily), [daily]);
  const comparison = useMemo(() => devices.map(device => {
    let count = 0;
    const fields = METRICS.map(metric => {
      const values = valuesFor(daily, metric, device);
      count += values.length;
      return { metric, p75: percentile75(values), n: values.length };
    });
    return { device, count, fields };
  }), [daily]);
  const dailyLcp = useMemo(() => daily.map(day => ({
    date: day.date.slice(5),
    LCP: percentile75(valuesFor([day], 'LCP')),
    INP: percentile75(valuesFor([day], 'INP')),
    FCP: percentile75(valuesFor([day], 'FCP')),
  })), [daily]);

  const totalSamples = summary.reduce((n, row) => n + row.total, 0);
  const invalid = daily.reduce((n, row) => n + row.invalid, 0);
  const noData = daily.filter(day => devices.every(d => Object.keys(day.byDevice[d]).length === 0)).map(day => day.date);

  return (
    <section
      data-testid="web-vitals-dashboard"
      style={{minWidth:0,marginTop:20,background:'#fff',border:'2px solid '+tokens.ink,borderRadius:12,padding:'clamp(12px, 2vw, 24px)',boxShadow:'4px 5px 0 rgba(0,0,0,.15)',fontFamily:tokens.font.tc}}
    >
      <header className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div>
          <h2 className="text-lg font-black">真實使用者效能</h2>
          <p className="text-xs mt-1">{from} 至 {to} · 共 {dates.length} 天</p>
        </div>
        {!loading && <button type="button" className="border border-current px-3 py-2 text-sm rounded-md font-bold" onClick={() => {
          if (ready && !failed.length) cache.current.clear();
          setRequest(key);
          setVersion(v => v + 1);
        }}>{!ready ? '分析所選期間' : failed.length ? '重試失敗日期' : '重新讀取'}</button>}
      </header>
      {!ready && <p className="text-sm">超過 7 天的樣本較多，請按「分析所選期間」再開始讀取，或將上方日期改為最近 7 天自動分析</p>}
      {loading && <p role="status">正在逐日讀取樣本，已處理 {progress} / {dates.length} 天</p>}
      {ready && !loading && failed.length > 0 && <p className="text-sm text-red-800" role="alert">
        {failed.join('、')} 讀取失敗，{daily.length ? '以下僅統計成功載入的日期' : '無法判定是否有資料'}
      </p>}
      {ready && !loading && daily.length > 0 && <div className="mb-4 text-sm">
        <p>成功讀取 {daily.length} / {dates.length} 天，有效指標樣本 <strong>{totalSamples.toLocaleString('zh-TW')}</strong> 筆{invalid ? '，排除格式異常 ' + invalid + ' 筆' : ''}</p>
        {noData.length > 0 && <details><summary>沒有有效樣本的日期（{noData.length} 天）</summary>{noData.join('、')}</details>}
        {!totalSamples && <p>這段期間未收到可分析的樣本，請選其他日期再查</p>}
      </div>}
      {ready && !loading && totalSamples > 0 && (
        <>
          {/* 五個指標 summary cards */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
              gap: 12,
              marginBottom: 24,
            }}
          >
            {summary.map((s) => {
              if (s.total === 0) return null;
              const ratingColor =
                s.p75 <= s.threshold.good ? '#166534' :
                s.p75 <= s.threshold.poor ? '#92400e' : '#b91c1c';
              return (
                <div
                  key={s.metric}
                  style={{
                    padding: '12px 14px',
                    background: '#fafafa',
                    border: `2px solid ${tokens.ink}`,
                    borderRadius: 8,
                    boxShadow: '2px 2px 0 rgba(0,0,0,.12)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
                    <span style={{ fontSize: 14, fontWeight: 900, color: tokens.ink, fontFamily: tokens.font.en }}>
                      {s.metric}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        color: '#fff',
                        background: ratingColor,
                        padding: '1px 6px',
                        borderRadius: 999,
                        fontWeight: 800,
                      }}
                    >
                      {s.goodPct}% 良好
                    </span>
                  </div>
                  <div style={{ marginTop: 6, fontSize: 22, fontWeight: 900, color: tokens.ink, fontFamily: tokens.font.en }}>
                    {s.metric === 'CLS' ? s.p75.toFixed(3) : Math.round(s.p75)}
                    <span style={{ fontSize: 11, color: tokens.muted2, marginLeft: 4, fontWeight: 700 }}>
                      {s.threshold.unit}
                    </span>
                  </div>
                  <div style={{ fontSize: 10, color: tokens.muted2, marginTop: 4 }}>
                    第 75 百分位 · {s.total} 筆 · 中位數 {s.metric === 'CLS' ? s.median.toFixed(3) : Math.round(s.median)}
                  </div>
                  <div style={{ marginTop: 6, display: 'flex', gap: 2, height: 6 }}>
                    <div title={`good ${s.good}`} style={{ flex: s.good, background: '#16a34a', borderRadius: '2px 0 0 2px' }} />
                    <div title={`needs-improvement ${s.ni}`} style={{ flex: s.ni, background: '#eab308' }} />
                    <div title={`poor ${s.poor}`} style={{ flex: s.poor, background: '#dc2626', borderRadius: '0 2px 2px 0' }} />
                  </div>
                  <div style={{ fontSize: 10, color: tokens.muted2, marginTop: 4 }}>
                    良好 ≤ {s.threshold.good}{s.threshold.unit} · 待改善 &gt; {s.threshold.poor}{s.threshold.unit}
                  </div>
                </div>
              );
            })}
          </div>

          <h3 className="font-bold mb-2">裝置比較 · 第 75 百分位</h3>
          <div className="overflow-x-auto mb-2">
            <table className="w-full text-right text-sm whitespace-nowrap">
              <thead><tr><th className="text-left py-2">裝置</th>{METRICS.map(m => <th key={m} className="px-2">{m}</th>)}</tr></thead>
              <tbody>{comparison.filter(row => row.count > 0).map(row =>
                <tr key={row.device} className="border-t">
                  <th scope="row" className="text-left pr-2">{row.device}</th>
                  {row.fields.map(({metric, p75, n}) => <td key={metric} className="p-2">
                    {p75 === null ? '—' : metric === 'CLS' ? p75.toFixed(3) : Math.round(p75) + ' ms'}
                    <div className="text-xs text-slate-600">{n} 筆</div>
                  </td>)}
                </tr>
              )}</tbody>
            </table>
          </div>
          <p className="mb-4 text-xs text-slate-600">依瀏覽器提供的裝置資訊推估，平板開啟電腦版時可能被歸入電腦，樣本少時請保守判讀</p>
          <h3 className="text-base font-bold">每日效能趨勢 · 第 75 百分位（毫秒）</h3>
          <div style={{ width: '100%', height: 240 }}>
            <ResponsiveContainer>
              <BarChart data={dailyLcp} margin={{ top: 5, right: 18, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: tokens.muted2 }} />
                <YAxis tick={{ fontSize: 11, fill: tokens.muted2 }} />
                <Tooltip
                  contentStyle={{
                    background: '#fefdfa',
                    border: `2px solid ${tokens.ink}`,
                    borderRadius: 6,
                    fontSize: 12,
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="LCP" fill="#3b82f6" />
                <Bar dataKey="INP" fill="#8b5cf6" />
                <Bar dataKey="FCP" fill="#06b6d4" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <p style={{ fontSize: 12, color: tokens.muted2, marginTop: 12, lineHeight: 1.5 }}>
            第 75 百分位代表約四分之三的樣本不超過這個值，數值越低越好<br/>
            每次瀏覽有 25% 機會採樣，可能回報多種指標，樣本數不能直接換算為人數或瀏覽次數
          </p>
        </>
      )}
    </section>
  );
}
