import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { toDateStr, type DateRange } from './DateRangePicker';

type Period = {
  site: string;
  from: string;
  to: string;
  clicks: number;
  impressions: number;
  ctr: number | null;
  position: number | null;
  keywords: { term: string; clicks: number; impressions: number }[];
};
type Report = {
  version: number;
  updatedAt: string;
  search: {
    date: string;
    periods: Period[];
    sitemaps: { site: string; status: string }[];
    inspected: { date: string; path: string; status: string }[];
    geo: { date: string; topic: string; chatgpt: string; gemini: string }[];
  };
  links: { at: string; rows: { id: number; state: string; code: number | null; ms: number }[] };
  queue: { path: string; status: string }[];
  logs: { faults: number | null; badGets: number | null; postErrors: number | null };
};
const labels: Record<string, string> = {
  Akai: '阿凱老師專區',
  comments: '成績單評語',
  'exam-format-app': '考卷校正',
  counseling: '輔導紀錄',
  'muse-workshop': 'Muse 研習',
};
const card = 'min-w-0 rounded-2xl border border-stone-300 bg-[#fffef9] p-4 sm:p-6 shadow-sm';
const muted = 'text-sm text-stone-600 leading-6';
const head = 'text-lg font-black text-stone-900 mb-2';
const btn =
  'rounded-lg border border-stone-300 bg-white text-sm font-bold px-3 py-2 hover:bg-amber-50';
const table =
  'w-full text-left text-sm [&_th]:py-3 [&_td]:py-3 [&_tr]:border-b [&_tr]:border-stone-200 [&_td]:pr-2 [&_th]:pr-2 [&_td]:break-words';
const root = 'https://cagoooo.github.io/';
const stamp = (s: string) =>
  new Date(s).toLocaleString('zh-TW', { timeZone: 'Asia/Taipei', hour12: false });
const linkClass = 'text-teal-900 underline underline-offset-4 font-bold';
const count = (v: number | null) => (v === null ? '未取得' : v >= 501 ? '500+' : v);
const queued = (s: string) =>
  s.startsWith('QUEUED') ? '已受理' : s.startsWith('QUOTA') ? '配額受限' : '待送';
const delta = (now: number, before: number | undefined) =>
  before == null
    ? '缺前期資料'
    : before === 0
      ? '前期為零'
      : (now - before >= 0 ? '+' : '') + (((now - before) / before) * 100).toFixed(1) + '%';
function useReport() {
  return useQuery<Report>({
    queryKey: ['admin-operations-report'],
    queryFn: async () => {
      const [{ db }, { getDocFromServer, doc }] = await Promise.all([
        import('@/lib/firebase'),
        import('firebase/firestore'),
      ]);
      if (!db) throw Error('資料庫尚未連線');
      const s = await getDocFromServer(doc(db, 'analytics', 'operations', 'reports', 'status'));
      const report = JSON.parse(s.data()?.report ?? 'null');
      if (
        report?.version !== 1 ||
        !report?.links?.rows ||
        !report?.search?.periods ||
        !report?.logs
      )
        throw Error('無有效報表');
      return report;
    },
    retry: 1,
    staleTime: 120000,
    gcTime: 0,
  });
}
export function OperationsSignals() {
  const { data: r, isError } = useReport();
  if (!r)
    return (
      <p role="status" className={muted}>
        {isError ? '營運快照讀取失敗，請在搜尋頁重試' : '讀取營運快照…'}
      </p>
    );
  const pass = r.links.rows.filter((l) => l.state === 'ok').length;
  const accepted = r.queue.filter((q) => queued(q.status) === '已受理').length;
  const stale = Date.now() - Date.parse(r.updatedAt) > 36 * 3600000;
  return (
    <section className="rounded-2xl bg-[#143f3b] text-white p-4 sm:p-6">
      <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
        <h2 className="font-bold text-lg">服務與搜尋快照</h2>
        <span className="text-xs text-teal-50">
          {stale ? '資料待更新 · ' : ''}
          {stamp(r.updatedAt)} 更新
        </span>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          [
            '工具連結正常',
            pass + ' / ' + r.links.rows.length,
            r.links.rows.length - pass + ' 筆需複核',
          ],
          ['近七天服務錯誤', count(r.logs.faults), 'Cloud Run · 5xx'],
          ['近七天統計寫入異常', count(r.logs.postErrors), 'POST 回應 4xx 或 5xx'],
          ['Google 送件已受理', accepted + ' / ' + r.queue.length, '五站清單，非收錄率'],
        ].map(([label, v, n]) => (
          <div key={label}>
            <div className="text-sm">{label}</div>
            <div className="text-2xl font-bold text-amber-200 tabular-nums py-1">{v}</div>
            <div className="text-xs text-teal-50">{n}</div>
          </div>
        ))}
      </div>
      <p className="text-sm text-teal-50 mt-4">
        另外有 {count(r.logs.badGets)} 筆無效 GET
        請求被拒絕，與統計寫入異常分列，詳細結果請看「搜尋」
      </p>
    </section>
  );
}

export function SearchHealthPanel({
  dateRange,
  toolTitles,
}: {
  dateRange: DateRange;
  toolTitles: Map<number, string>;
}) {
  const { data: r, isError, refetch, isFetching } = useReport();
  const [site, setSite] = useState('Akai');
  const [pattern, setPattern] = useState('');
  const [filter, setFilter] = useState('全部');
  const [onlyIssues, setOnlyIssues] = useState(true);
  const [term, setTerm] = useState('');
  const [showAll, setShowAll] = useState(false);
  useEffect(() => setShowAll(false), [dateRange]);
  const refresh = (
    <button type="button" className={btn} disabled={isFetching} onClick={() => void refetch()}>
      {isFetching ? '讀取中…' : '重新讀取報表'}
    </button>
  );
  if (!r)
    return (
      <div className={card} role="status">
        {isError ? '無法讀取管理報表，請確認登入與網路狀態' : '載入搜尋報表…'} {refresh}
      </div>
    );
  const { search, queue, links } = r;
  const from = toDateStr(dateRange.from),
    to = toDateStr(dateRange.to);
  const within = (d: string) => showAll || (d >= from && d <= to);
  const geo = search.geo.filter((g) => within(g.date));
  const periods = search.periods
    .filter((p) => p.site === site)
    .sort((a, b) => b.to.localeCompare(a.to));
  const cur = periods.find((p) => within(p.from) && within(p.to));
  const prev =
    cur &&
    periods.find(
      (p) =>
        Date.parse(p.to) + 86400000 === Date.parse(cur.from) &&
        Date.parse(p.to) - Date.parse(p.from) === Date.parse(cur.to) - Date.parse(cur.from),
    );
  const pages = queue.filter(
    (q) =>
      q.path.startsWith(site + '/') &&
      q.path.toLowerCase().includes(pattern.toLowerCase()) &&
      (filter === '全部' || filter === queued(q.status)),
  );
  const tools = links.rows.filter(
    (l) =>
      (!onlyIssues || l.state !== 'ok') &&
      (l.id + ' ' + toolTitles.get(l.id)).toLowerCase().includes(term.toLowerCase()),
  );
  const resource = encodeURIComponent(root + site + '/');
  return (
    <div className="space-y-4">
      <section className={card}>
        <div className="flex items-center justify-between flex-wrap gap-3">
          <h2 className={head}>Google 搜尋成效</h2>
          {refresh}
        </div>
        <p className={muted}>
          學校帳號查核日 {search.date} ·
          依所選日期顯示可用的完整報表區間，各站分開計算，僅比較緊接前一期的等長區間
        </p>
        <div className="flex gap-2 flex-wrap my-4">
          {Object.entries(labels).map(([key, label]) => (
            <button
              type="button"
              key={key}
              aria-pressed={key === site}
              onClick={() => {
                setSite(key);
                setPattern('');
                setFilter('全部');
              }}
              className={
                btn +
                ' aria-pressed:bg-teal-900 aria-pressed:text-white aria-pressed:hover:bg-teal-800'
              }
            >
              {label}
            </button>
          ))}
        </div>
        <label className={muted}>
          <input type="checkbox" checked={showAll} onChange={(e) => setShowAll(e.target.checked)} />{' '}
          忽略日期限制，查看最近一份搜尋報表及所有 AI 抽查
        </label>
        {cur ? (
          <>
            <h3 className="mt-4 font-bold">
              {labels[site]}　{cur.from} 至 {cur.to}
            </h3>
            <p className={muted}>
              {prev ? '對照 ' + prev.from + ' 至 ' + prev.to : '尚未取得相鄰等長區間'} ·{' '}
              <a
                className={linkClass}
                target="_blank"
                rel="noreferrer"
                href={
                  'https://search.google.com/search-console/performance/search-analytics?resource_id=' +
                  resource
                }
              >
                開啟 Search Console ↗
              </a>
            </p>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 my-4">
              {[
                ['點擊', cur.clicks, delta(cur.clicks, prev?.clicks)],
                ['曝光', cur.impressions, delta(cur.impressions, prev?.impressions)],
                [
                  '點閱率',
                  cur.ctr == null ? '—' : cur.ctr + '%',
                  prev?.ctr != null ? '前期 ' + prev.ctr + '%' : '',
                ],
                [
                  '平均排名',
                  cur.position ?? '—',
                  prev?.position != null ? '前期 ' + prev.position : '',
                ],
              ].map(([k, v, x]) => (
                <div className="bg-stone-100 rounded-xl p-3" key={k}>
                  <span className={muted}>{k}</span>
                  <b className="block text-2xl tabular-nums">{v}</b>
                  <small>{x}</small>
                </div>
              ))}
            </div>
            {cur.keywords.length > 0 ? (
              <table className={table}>
                <thead>
                  <tr>
                    <th>熱門查詢</th>
                    <th>點擊</th>
                    <th>曝光</th>
                    <th>點擊增減</th>
                  </tr>
                </thead>
                <tbody>
                  {cur.keywords.map((k) => {
                    const before = prev?.keywords.find((b) => b.term === k.term)?.clicks;
                    return (
                      <tr key={k.term}>
                        <td>{k.term}</td>
                        <td>{k.clicks}</td>
                        <td>{k.impressions}</td>
                        <td>
                          {before == null
                            ? '—'
                            : (k.clicks > before ? '+' : '') + (k.clicks - before)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <p className={muted}>這份報表尚無查詢明細</p>
            )}
            <p className={muted}>未出現在前期熱門清單的詞以短橫顯示，不視為零點擊</p>
          </>
        ) : (
          <p className="p-4">這段期間沒有完整搜尋報表，請調整日期或查看最近一份</p>
        )}
      </section>
      <section className={card}>
        <h2 className={head}>AI 推薦抽查</h2>
        <p className={muted}>
          在兩個平台開新對話，不提示本站名稱，每題各測一次，實際進站次數另見「營運」
        </p>
        {geo.length ? (
          <table className={table + ' table-fixed'}>
            <thead>
              <tr>
                <th>主題</th>
                <th>ChatGPT</th>
                <th>Gemini</th>
              </tr>
            </thead>
            <tbody>
              {geo.map((g) => (
                <tr key={g.date + g.topic}>
                  <td>
                    {g.topic}
                    <small className="block">{g.date}</small>
                  </td>
                  <td>{g.chatgpt}</td>
                  <td>{g.gemini}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p>選定期間沒有抽查紀錄</p>
        )}
      </section>
      <section className={card}>
        <h2 className={head}>網站地圖與收錄 · {labels[site]}</h2>
        <p className={muted}>
          {search.date} 網站地圖報表　
          <strong>{search.sitemaps.find((x) => x.site === site)?.status ?? '未查'}</strong>　
          <a
            className={linkClass}
            href={'https://search.google.com/search-console/sitemaps?resource_id=' + resource}
            target="_blank"
            rel="noreferrer"
          >
            查看 Google 報表 ↗
          </a>
        </p>
        <p className={muted}>清單反映最新送件狀態，不受日期限制，受理不代表已收錄，抽查結果另列</p>
        <div className="flex flex-wrap gap-2 my-3">
          <input
            className={btn + ' min-w-0 max-w-full'}
            type="search"
            value={pattern}
            placeholder="篩選網址"
            aria-label="篩選網址"
            onChange={(e) => setPattern(e.target.value)}
          />
          <select
            className={btn}
            value={filter}
            aria-label="送件狀態"
            onChange={(e) => setFilter(e.target.value)}
          >
            {['全部', '已受理', '待送', '配額受限'].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
        </div>
        <div className="max-h-96 overflow-auto">
          <table className={table + ' table-fixed'}>
            <thead>
              <tr>
                <th className="w-2/5">網址 · {pages.length}</th>
                <th>送件</th>
                <th>Google 抽查</th>
              </tr>
            </thead>
            <tbody>
              {pages.map((q) => {
                const hit = search.inspected.find((x) => x.path === q.path);
                return (
                  <tr key={q.path}>
                    <td>
                      <a
                        className={linkClass + ' break-all'}
                        href={root + q.path}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {q.path}
                      </a>
                    </td>
                    <td>
                      {queued(q.status)}
                      <small className="block">{q.status.split('_')[1]}</small>
                    </td>
                    <td>
                      {hit?.status ?? '未抽查'}
                      <small className="block">{hit?.date}</small>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
      <section className={card}>
        <h2 className={head}>工具連結 · {links.rows.length} 個入口</h2>
        <p className={muted}>
          {stamp(links.at)} 自動檢查 · 僅驗證網址回應，403 或逾時需要人工複核，無法據此判定工具失效
        </p>
        <div className="flex gap-3 flex-wrap items-center my-3">
          <label>
            <input
              type="checkbox"
              checked={onlyIssues}
              onChange={(e) => setOnlyIssues(e.target.checked)}
            />{' '}
            只看需複核
          </label>
          <input
            type="search"
            className={btn + ' min-w-0 max-w-full'}
            aria-label="搜尋工具名稱或編號"
            placeholder="搜尋工具名稱或編號"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
          />
        </div>
        <div className="max-h-96 overflow-auto">
          <table className={table + ' table-fixed'}>
            <thead>
              <tr>
                <th className="w-1/2">工具 · {tools.length}</th>
                <th>回應</th>
                <th>耗時</th>
              </tr>
            </thead>
            <tbody>
              {tools.map((t) => (
                <tr key={t.id}>
                  <td>
                    <a
                      className={linkClass}
                      href={root + 'Akai/tool/' + t.id + '/'}
                      target="_blank"
                      rel="noreferrer"
                    >
                      #{t.id} {toolTitles.get(t.id)}
                    </a>
                  </td>
                  <td>
                    {t.code ?? (t.state === 'timeout' ? '逾時' : '連線失敗')}{' '}
                    {t.state === 'ok' ? '正常' : '需複核'}
                    {t.id === 40 && t.state !== 'ok' && links.at.startsWith('2026-12-28') && (
                      <small className="block">12/28 瀏覽器可開啟</small>
                    )}
                  </td>
                  <td>{t.ms} ms</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
