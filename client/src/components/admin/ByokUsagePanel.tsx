/**
 * ByokUsagePanel — 老師自備金鑰工具的匿名使用狀況（admin only）
 *
 * 串接 getByokUsage callable。資料只有次數與錯誤代碼，看不到是哪位老師、寫了什麼。
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  DEVICE_LABEL,
  SOURCE_LABEL,
  summarizeByok,
  type ByokUsage,
} from '@/components/admin/byokUsageSummary';

const cell = { padding: '6px 10px', borderBottom: '1px solid #e5e7eb' } as const;
const num = { ...cell, textAlign: 'right', fontVariantNumeric: 'tabular-nums' } as const;
const share = (rows: [string, number][], labels: Record<string, string>) =>
  rows.map(([key, n]) => `${labels[key] || key} ${n}`).join('、') || '還沒有資料';

type PanelTool = 'counseling' | 'report' | 'photopoet';

const PANEL_TOOLS: { id: PanelTool; label: string; title: string; desc: string }[] = [
  {
    id: 'counseling',
    label: '🔑 輔導紀錄小幫手',
    title: '🔑 輔導紀錄小幫手：老師使用狀況（匿名）',
    desc: '老師用自己的金鑰，這裡只收得到次數與錯誤代碼，看不到是誰、也看不到輔導內容。「卡住」是當天失敗 3 次以上、一次都還沒成功。2026-12-25 起開始累積，還沒更新網頁的老師不會列入。',
  },
  {
    id: 'report',
    label: '📰 領域共備GO',
    title: '📰 領域共備GO：老師使用狀況（匿名）',
    desc: '只收集匿名次數、漏斗步驟與錯誤代碼，看不到老師姓名、Email、照片或會議內容。「卡住」是當天失敗 3 次以上、一次都還沒成功。2026-12-26 起（v0.9.0）開始累積，關閉統計的裝置不會列入。',
  },
  {
    id: 'photopoet',
    label: '🌙 點亮詩意 Pro',
    title: '🌙 點亮詩意 Pro：老師使用狀況（匿名）',
    desc: '只收集匿名次數、選圖與產出流程漏斗與錯誤代碼，看不到老師姓名、Email、照片或詩句內容。「卡住」是當天失敗 3 次以上、一次都還沒成功。2026-12-29 起（v1.1.0）開始累積，關閉統計的裝置不會列入。',
  },
];

export function ByokUsagePanel() {
  const [tool, setTool] = useState<PanelTool>('counseling');
  const [days, setDays] = useState(14);
  const [data, setData] = useState<ByokUsage | null>(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const load = useCallback(async (targetTool: PanelTool, range: number) => {
    setLoading(true);
    setError('');
    try {
      const { getFunctions, httpsCallable } = await import('firebase/functions');
      const call = httpsCallable<{ tool: string; days: number }, ByokUsage>(
        getFunctions(undefined, 'asia-east1'),
        'getByokUsage',
      );
      setData((await call({ tool: targetTool, days: range })).data);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load(tool, days);
  }, [tool, days, load]);

  const currentMeta = PANEL_TOOLS.find((t) => t.id === tool) || PANEL_TOOLS[0];
  const s = useMemo(() => (data ? summarizeByok(data) : null), [data]);
  const tiles: [string, string][] = s
    ? tool === 'report'
      ? [
          ['使用裝置（每日合計）', String(s.counts.dayOpen || 0)],
          ['第一次來的裝置', String(s.counts.firstOpen || 0)],
          ['登入成功', String(s.counts.loginOk || 0)],
          ['範例體驗', String(s.counts.demo || 0)],
          ['照片描述成功', String(s.counts.photoOk || 0)],
          ['會議摘要成功', String(s.counts.summaryOk || 0)],
          ['AI 成功率', s.successRate === null ? '—' : `${s.successRate}%`],
          ['匯出 Word／PDF', `${s.counts.exportWord || 0} ／ ${s.counts.exportPdf || 0}`],
          ['額度用完／點技能版', `${s.counts.quotaOut || 0} ／ ${s.counts.skillClick || 0}`],
          ['上傳被擋（HEIC／大檔）', String(s.counts.photoReject || 0)],
        ]
      : tool === 'photopoet'
        ? [
            ['使用裝置（每日合計）', String(s.counts.dayOpen || 0)],
            ['第一次來的裝置', String(s.counts.firstOpen || 0)],
            ['登入成功', String(s.counts.loginOk || 0)],
            ['選擇／載入照片', String((s.counts.photoAdd || 0) + (s.counts.urlFetchOk || 0))],
            ['賦詩成功（含重寫）', `${s.counts.poemOk || 0}（重寫 ${s.counts.poemRegen || 0}）`],
            ['AI 成功率', s.successRate === null ? '—' : `${s.successRate}%`],
            ['下載圖卡／複製詩句', `${s.counts.downloadImg || 0} ／ ${s.counts.copyPoem || 0}`],
            ['列印／分享／公開詩牆', `${s.counts.printPoem || 0} ／ ${s.counts.sharePoem || 0} ／ ${s.counts.publishWall || 0}`],
            ['額度用完／點技能版', `${s.counts.quotaOut || 0} ／ ${s.counts.skillClick || 0}`],
            ['卡住的裝置', String(s.counts.stuck || 0)],
          ]
      : [
          ['使用裝置（每日合計）', String(s.counts.dayOpen || 0)],
          ['第一次來的裝置', String(s.counts.firstOpen || 0)],
          ['AI 成功次數', String(s.ok)],
          ['AI 成功率', s.successRate === null ? '—' : `${s.successRate}%`],
          ['卡住的裝置', String(s.counts.stuck || 0)],
          ['改用複製提示詞', String(s.counts.copyPrompt || 0)],
          ['把網址傳到電腦', String(s.counts.sendPc || 0)],
          ['打開金鑰引導', String(s.counts.keyGuide || 0)],
          ['打開金鑰申請頁', String(s.counts.keyPage || 0)],
          ['金鑰貼錯格式', String(s.counts.keyFormat || 0)],
        ]
    : [];

  return (
    <Card style={{ marginTop: 16 }}>
      <CardHeader>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
          {PANEL_TOOLS.map((t) => (
            <Button key={t.id} size="sm" variant={t.id === tool ? 'default' : 'outline'} onClick={() => setTool(t.id)}>
              {t.label}
            </Button>
          ))}
        </div>
        <CardTitle>{currentMeta.title}</CardTitle>
        <CardDescription>{currentMeta.desc}</CardDescription>
      </CardHeader>
      <CardContent>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
          {[7, 14, 30, 90].map((n) => (
            <Button key={n} size="sm" variant={n === days ? 'default' : 'outline'} onClick={() => setDays(n)}>
              最近 {n} 天
            </Button>
          ))}
          <Button size="sm" variant="outline" disabled={loading} onClick={() => void load(tool, days)}>
            {loading ? '讀取中…' : '重新整理'}
          </Button>
        </div>
        {error && (
          <p role="alert" style={{ color: '#b91c1c', marginBottom: 12 }}>
            讀取失敗：{error}
          </p>
        )}
        {s && data && data.days.length === 0 && <p>這段期間還沒有資料</p>}
        {s && data && data.days.length > 0 && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 10 }}>
              {tiles.map(([label, value]) => (
                <div key={label} style={{ border: '1px solid #e5e7eb', borderRadius: 8, padding: 12 }}>
                  <div style={{ fontSize: 26, fontWeight: 800 }}>{value}</div>
                  <div style={{ fontSize: 14, color: '#4b5563' }}>{label}</div>
                </div>
              ))}
            </div>
            <p style={{ margin: '14px 0 4px' }}>從哪裡來：{share(s.sources, SOURCE_LABEL)}</p>
            <p style={{ margin: '0 0 14px' }}>用什麼開：{share(s.devices, DEVICE_LABEL)}</p>

            <h4 style={{ fontWeight: 700, margin: '8px 0' }}>錯誤排行</h4>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 15 }}>
                <thead>
                  <tr>
                    <th style={{ ...cell, textAlign: 'left' }}>發生什麼事</th>
                    <th style={{ ...cell, textAlign: 'left' }}>誰處理</th>
                    <th style={{ ...cell, textAlign: 'left' }}>代碼</th>
                    <th style={num}>次數</th>
                  </tr>
                </thead>
                <tbody>
                  {s.codes.length === 0 && (
                    <tr>
                      <td style={cell} colSpan={4}>沒有錯誤 🎉</td>
                    </tr>
                  )}
                  {s.codes.slice(0, 15).map((row) => (
                    <tr key={row.code}>
                      <td style={cell}>{row.text}</td>
                      <td style={cell}>{row.who === '我們' ? '🔧 我們要修' : row.who === '老師' ? '老師' : '等一下就好'}</td>
                      <td style={{ ...cell, fontFamily: 'monospace' }}>{row.code}</td>
                      <td style={num}>{row.n}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h4 style={{ fontWeight: 700, margin: '16px 0 8px' }}>每天</h4>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 15 }}>
                <thead>
                  <tr>
                    <th style={{ ...cell, textAlign: 'left' }}>日期</th>
                    {['使用裝置', '第一次來', '成功', '失敗', '卡住'].map((h) => (
                      <th key={h} style={num}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {s.daily.map((d) => (
                    <tr key={d.date}>
                      <td style={cell}>{d.date}</td>
                      {[d.devices, d.first, d.ok, d.fail, d.stuck].map((n, i) => (
                        <td key={i} style={num}>{n}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
