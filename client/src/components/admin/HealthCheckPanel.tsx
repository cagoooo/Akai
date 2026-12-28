/**
 * 🛡️ HealthCheckPanel — admin only
 *
 * 主動觸發 `healthCheckToolUsageStats` Cloud Function，
 * 顯示 schema 健檢結果（總文件數、純數字編號、異常清單）。
 *
 * 為什麼存在：
 *   v3.6.69 雙寫 doc 漂移事件後（學生點 90 次系統只收到 5 次），
 *   加這個 panel 讓你隨時主動驗證 schema 正確性 —— 配合 v3.6.70 的
 *   monitorToolStatsSchema onWrite trigger（被動 LINE 告警），形成主被動雙保險。
 */
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useMaintenanceRange, shiftDate } from './MaintenanceRange';
import { collectPages } from './vitalStats';
import type { QueryDocumentSnapshot } from 'firebase/firestore';
import { Button } from '@/components/ui/button';

interface HealthCheckIssue {
  docId: string;
  issue: string;
  severity: 'error' | 'warn';
}

interface HealthCheckResult {
  summary: {
    totalDocs: number;
    numericDocCount: number;
    totalClicks: number;
    issueCount: number;
    errorCount: number;
    warnCount: number;
    checkedAt: string;
  };
  issues: HealthCheckIssue[];
}

interface HealthCheckRun {
  id: string;
  errorCount: number;
  warnCount: number;
  totalDocs: number;
  checkedAt: string;
  triggeredBy: string;
}

export function HealthCheckPanel() {
  const [result, setResult] = useState<HealthCheckResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<HealthCheckRun[]>([]);
  const { from, to } = useMaintenanceRange(30);
  const [historyState, setHistoryState] = useState<'loading' | 'failed' | 'ready'>('loading');
  const [historyVersion, setHistoryVersion] = useState(0); // 跑完後 +1 觸發 re-fetch

  useEffect(() => {
    let cancelled = false;
    setHistoryState('loading');
    setHistory([]);
    (async () => {
      try {
        const { db, isFirebaseAvailable } = await import('@/lib/firebase');
        if (!isFirebaseAvailable() || !db) throw new Error('資料庫未連線');
        const { collection, query, orderBy, limit, getDocsFromServer, startAfter, where } = await import('firebase/firestore');
        if (cancelled) return;
        const ref = collection(db, 'healthCheckRuns');
        const runs: HealthCheckRun[] = [];
        await collectPages<QueryDocumentSnapshot>(async (cursor, size) => {
          const q = query(ref,
            where('checkedAtTimestamp', '>=', new Date(from + 'T00:00:00+08:00')),
            where('checkedAtTimestamp', '<', new Date(shiftDate(to, 1) + 'T00:00:00+08:00')),
            orderBy('checkedAtTimestamp', 'desc'),
            ...(cursor ? [startAfter(cursor)] : []), limit(size));
          return (await getDocsFromServer(q)).docs;
        }, d => {
          const data = d.data();
          if (![data.errorCount, data.warnCount, data.totalDocs].every(n => Number.isSafeInteger(n) && n >= 0)) {
            throw new Error('健檢欄位不完整');
          }
          runs.push({
            id: d.id,
            errorCount: data.errorCount,
            warnCount: data.warnCount,
            totalDocs: data.totalDocs,
            checkedAt: data.checkedAtTimestamp.toDate().toISOString(),
            triggeredBy: data.triggeredBy === 'daily-cron' ? '每日排程' : '手動或其他',
          });
        }, () => cancelled);
        if (!cancelled) {
          setHistory(runs.reverse());
          setHistoryState('ready');
        }
      } catch {
        if (!cancelled) setHistoryState('failed');
      }
    })();
    return () => { cancelled = true; };
  }, [historyVersion, from, to]);

  const run = async () => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const { httpsCallable, getFunctions } = await import('firebase/functions');
      const fn = httpsCallable(getFunctions(undefined, 'asia-east1'), 'healthCheckToolUsageStats');
      const r = await fn({});
      setResult(r.data as HealthCheckResult);
      setHistoryVersion((v) => v + 1); // 觸發歷史 re-fetch
    } catch (e: any) {
      setError(e?.message || String(e));
    } finally {
      setLoading(false);
    }
  };

  const allGreen = result && result.summary.totalDocs > 0 && result.summary.issueCount === 0;
  const last = history[history.length - 1];

  return (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          🛡️ 工具統計健檢
          {result && (
            <span
              style={{
                fontSize: 11,
                padding: '2px 8px',
                borderRadius: 10,
                fontWeight: 700,
                color: '#fff',
                background: allGreen ? '#16a34a' : '#dc2626',
              }}
            >
              {!result.summary.totalDocs ? '沒有工具資料' : allGreen ? '✅ 健康' : `⚠️ ${result.summary.issueCount} 個問題`}
            </span>
          )}
        </CardTitle>
        <CardDescription>
          檢查工具編號、總點擊數和每日統計格式，手動健檢會檢查目前全部資料並留下紀錄
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
          <Button onClick={run} disabled={loading} variant={result ? 'outline' : 'default'}>
            {loading ? '🔍 檢查中...' : result ? '🔄 重新檢查' : '▶️ 跑健檢'}
          </Button>
          <span style={{ fontSize: 11, color: '#6b7280' }}>
            每天 02:00（台灣時間）自動檢查，發現錯誤時發出通知
          </span>
        </div>

        <p className="mt-3 text-sm font-bold">健檢歷史 · {from} 至 {to}</p>
        {historyState === 'loading' && <p role="status">正在讀取健檢歷史…</p>}
        {historyState === 'failed' && <p role="alert" className="text-red-800">
          健檢歷史讀取失敗或欄位不完整
          <button type="button" className="ml-3 underline" onClick={() => setHistoryVersion(v => v + 1)}>重新讀取</button>
        </p>}
        {historyState === 'ready' && (!last
          ? <p className="text-sm">所選期間沒有健檢紀錄</p>
          : <p className="text-sm">期間最後一次檢查 {new Date(last.checkedAt).toLocaleString('zh-TW', { timeZone: 'Asia/Taipei' })} · {last.triggeredBy} · {last.totalDocs} 筆工具統計 · {last.errorCount} 個錯誤 · {last.warnCount} 個警告</p>)}
        {history.length >= 2 && <HistoryChart runs={history} />}

        {error && (
          <div
            style={{
              color: '#dc2626',
              marginTop: 12,
              padding: 10,
              background: '#fee2e2',
              borderRadius: 6,
              fontSize: 13,
            }}
          >
            ❌ {error}
          </div>
        )}

        {result && (
          <div style={{ marginTop: 16, fontSize: 13 }}>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 150px), 1fr))',
                gap: 8,
                marginBottom: 12,
              }}
            >
              <StatBox label="總 doc 數" value={result.summary.totalDocs} />
              <StatBox label="純數字 docId" value={result.summary.numericDocCount} />
              <StatBox label="總 clicks" value={result.summary.totalClicks.toLocaleString()} />
              <StatBox
                label="❌ 錯誤"
                value={result.summary.errorCount}
                accent={result.summary.errorCount > 0 ? '#dc2626' : '#16a34a'}
              />
              <StatBox
                label="⚠️ 警告"
                value={result.summary.warnCount}
                accent={result.summary.warnCount > 0 ? '#f59e0b' : '#16a34a'}
              />
            </div>

            {result.issues.length === 0 ? (
              <div
                style={{
                  padding: 12,
                  background: '#dcfce7',
                  borderRadius: 6,
                  color: '#15803d',
                  fontWeight: 600,
                  textAlign: 'center',
                }}
              >
                {result.summary.totalDocs ? '✅ 工具統計格式正常' : '沒有工具統計可檢查'}
              </div>
            ) : (
              <div
                style={{
                  maxHeight: 240,
                  overflowY: 'auto',
                  border: '1px solid #e5e7eb',
                  borderRadius: 6,
                  background: '#fafafa',
                }}
              >
                {result.issues.map((i, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '8px 12px',
                      borderBottom: idx === result.issues.length - 1 ? 'none' : '1px solid #e5e7eb',
                      fontSize: 12,
                      display: 'flex',
                      gap: 8,
                    }}
                  >
                    <span style={{ color: i.severity === 'error' ? '#dc2626' : '#f59e0b' }}>
                      {i.severity === 'error' ? '❌' : '⚠️'}
                    </span>
                    <strong style={{ color: '#1f2937' }}>{i.docId}</strong>
                    <span style={{ color: '#4b5563', flex: 1 }}>{i.issue}</span>
                  </div>
                ))}
              </div>
            )}

            <div
              style={{
                fontSize: 11,
                color: '#9ca3af',
                marginTop: 8,
                textAlign: 'right',
              }}
            >
              檢查時間：{new Date(result.summary.checkedAt).toLocaleString('zh-TW')}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// v3.6.71 HistoryChart：所選期間健檢 errorCount / warnCount 走勢（inline SVG）
function HistoryChart({ runs }: { runs: HealthCheckRun[] }) {
  const W = 360;
  const H = 90;
  const P = 18;
  const innerW = W - P * 2;
  const innerH = H - P * 2;
  const maxY = Math.max(...runs.map((r) => Math.max(r.errorCount, r.warnCount)), 3);
  const xStep = runs.length > 1 ? innerW / (runs.length - 1) : 0;

  const polyline = (key: 'errorCount' | 'warnCount') =>
    runs
      .map((r, i) => {
        const x = P + i * xStep;
        const y = H - P - (r[key] / maxY) * innerH;
        return `${x},${y}`;
      })
      .join(' ');

  return (
    <div
      style={{
        marginTop: 12,
        padding: 12,
        background: '#fafafa',
        border: '1px solid #e5e7eb',
        borderRadius: 6,
      }}
    >
      <div style={{ fontSize: 12, color: '#6b7280', marginBottom: 6, display: 'flex', flexWrap: 'wrap', gap: 12 }}>
        <span>📈 期間共 {runs.length} 次健檢趨勢</span>
        <span style={{ color: '#dc2626' }}>━ 錯誤</span>
        <span style={{ color: '#f59e0b' }}>━ 警告</span>
      </div>
      <svg viewBox="0 0 360 90" width="100%" height={H} style={{ display: 'block' }}>
        {/* 0 線 */}
        <line
          x1={P}
          y1={H - P}
          x2={W - P}
          y2={H - P}
          stroke="#e5e7eb"
          strokeWidth={1}
          strokeDasharray="3,3"
        />
        {/* warns 線 */}
        <polyline
          points={polyline('warnCount')}
          stroke="#f59e0b"
          strokeWidth={1.5}
          fill="none"
          opacity={0.7}
        />
        {/* errors 線 */}
        <polyline points={polyline('errorCount')} stroke="#dc2626" strokeWidth={2} fill="none" />
        {/* 點 */}
        {runs.map((r, i) => {
          const x = P + i * xStep;
          const ey = H - P - (r.errorCount / maxY) * innerH;
          return (
            <circle
              key={r.id}
              cx={x}
              cy={ey}
              r={3}
              fill={r.errorCount > 0 ? '#dc2626' : '#16a34a'}
            >
              <title>
                {new Date(r.checkedAt).toLocaleString('zh-TW', {timeZone:'Asia/Taipei'})} · 錯誤 {r.errorCount} · 警告 {r.warnCount} · {r.triggeredBy}
              </title>
            </circle>
          );
        })}
        {/* y 軸標籤 */}
        <text x={4} y={P + 4} fontSize={9} fill="#9ca3af">
          {maxY}
        </text>
        <text x={4} y={H - P + 3} fontSize={9} fill="#9ca3af">
          0
        </text>
      </svg>
      <div style={{ fontSize: 10, color: '#9ca3af', marginTop: 4, textAlign: 'right' }}>
        將游標移到圓點查看詳情
      </div>
    </div>
  );
}

function StatBox({ label, value, accent }: { label: string; value: number | string; accent?: string }) {
  return (
    <div
      style={{
        padding: '8px 12px',
        background: '#f9fafb',
        borderRadius: 6,
        border: '1px solid #e5e7eb',
      }}
    >
      <div style={{ fontSize: 11, color: '#6b7280', marginBottom: 2 }}>{label}</div>
      <div style={{ fontSize: 18, fontWeight: 700, color: accent || '#1f2937' }}>{value}</div>
    </div>
  );
}
