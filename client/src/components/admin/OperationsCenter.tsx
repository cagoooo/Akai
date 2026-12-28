import { useMemo, useState } from 'react';
import { Activity, ArrowUpRight, CheckCircle2, Clock3, RefreshCw } from 'lucide-react';
import { POSTS_INDEX } from '@/blog/postsIndex';
import { SOURCE_LABELS, taipeiDay } from '@/lib/visitAttribution';
import type { DateRange } from './DateRangePicker';
import {
  AI_SOURCES,
  count,
  rankTools,
  summarize,
  windows,
  type DataWindow,
  type Summary,
} from './operationsSummary';
import { useOperationsData } from './useOperationsData';

interface Props {
  dateRange: DateRange;
  toolDailyClicks: Map<number, Record<string, number>>;
  toolTitles: Map<number, string>;
  toolStatsLoading: boolean;
  toolStatsError: boolean;
}

const articles = new Map(POSTS_INDEX.map((p) => [p.slug, p.title]));
const area = 'min-w-0 rounded-2xl border border-stone-300 bg-[#fffef9] p-4 shadow-sm sm:p-6';
const caption = 'text-sm leading-relaxed text-stone-600';
const heading = 'text-lg font-black tracking-tight text-stone-900';
const fmt = (n: number) => n.toLocaleString('zh-TW');
const rate = (n: number, total: number) => (total ? ((n * 100) / total).toFixed(1) + '%' : '—');
const sortDesc = (r: Record<string, number>) => Object.entries(r).sort((a, b) => b[1] - a[1]);
const period = (dates: string[]) =>
  dates.length === 1 ? dates[0] : dates[0] + ' 至 ' + dates[dates.length - 1];
const source = (key: string) =>
  Object.hasOwn(SOURCE_LABELS, key) ? (SOURCE_LABELS as Record<string, string>)[key] : '其他來源';
const tab = (on: boolean) =>
  'rounded-lg px-3 py-2 text-sm font-bold ' +
  (on ? 'bg-[#174a43] text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200');
const pages: Record<string, string> = {
  home: '專區首頁',
  blog: '教學文章目錄',
  year: '教師全年工具箱',
  'term-end': '教師期末工具箱',
  geo: '情境導覽',
  other: '其他頁面',
  admin: '管理後台',
};

function landing(key: string, titles: Props['toolTitles']) {
  if (key.startsWith('blog:')) return articles.get(key.slice(5)) || '其他文章';
  if (/^tool:\d+$/.test(key)) return titles.get(Number(key.slice(5))) || '其他工具';
  return Object.hasOwn(pages, key) ? pages[key] : '其他頁面';
}

function delta(n: number, prev: number, comparable: boolean) {
  if (!comparable) return '兩期記錄不齊，暫不比較';
  if (!prev) return '前期 0 次';
  const diff = ((n - prev) * 100) / prev;
  return '前期 ' + fmt(prev) + ' 次 · ' + (diff > 0 ? '+' : '') + diff.toFixed(1) + '%';
}

function Trend({ data }: { data: Summary }) {
  const [channel, setChannel] = useState('ai');
  const daily = data.daily.map((d) => ({
    ...d,
    value:
      channel === 'ai'
        ? d.ai
        : channel === 'all'
          ? d.all
          : channel === 'search'
            ? d.search
            : count(d.from[channel]),
  }));
  const max = Math.max(1, ...daily.map((d) => d.value));
  return (
    <section className={area}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className={heading}>每日來源趨勢</h3>
        <select
          aria-label="選擇每日來源"
          className="min-w-0 max-w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm font-bold"
          value={channel}
          onChange={(e) => setChannel(e.target.value)}
        >
          <option value="ai">所有 AI 來源</option>
          <option value="search">所有搜尋引擎</option>
          <option value="all">所有來源</option>
          {Object.keys(SOURCE_LABELS).map((key) => (
            <option key={key} value={key}>
              {source(key)}
            </option>
          ))}
        </select>
      </div>
      <p className={caption}>灰色虛線代表沒有來源記錄，短橫代表當日此來源為零</p>
      <div
        className="mt-4 overflow-x-auto"
        role="region"
        aria-label="每日訪問次數圖表"
        tabIndex={0}
      >
        <div
          className="flex h-40 items-end gap-1 border-b border-stone-300 bg-[linear-gradient(to_top,#e7e5e4_1px,transparent_1px)] bg-[length:100%_25%]"
          style={{ minWidth: daily.length * 17 }}
        >
          {daily.map((d) => (
            <div
              key={d.date}
              className="flex h-full min-w-0 flex-1 flex-col items-center justify-end"
              title={d.date + ' · ' + (d.all ? d.value + ' 次' : '沒有記錄')}
            >
              {daily.length <= 14 && d.all > 0 && (
                <span className="text-xs font-bold tabular-nums">{fmt(d.value)}</span>
              )}
              <div
                className={
                  'w-full max-w-12 rounded-t ' +
                  (!d.all
                    ? 'border-x border-dashed border-stone-400 bg-stone-100'
                    : d.value
                      ? 'bg-teal-700'
                      : 'bg-stone-500')
                }
                style={{ height: d.all ? Math.max(2, (d.value / max) * 132) : 132 }}
              />
            </div>
          ))}
        </div>
        <div
          className="flex gap-1 pt-1 text-center text-xs text-stone-600"
          style={{ minWidth: daily.length * 17 }}
        >
          {daily.map((d, i) => (
            <div key={d.date} className="min-w-0 flex-1">
              {daily.length <= 7
                ? d.date.slice(5).replace('-', '/')
                : i % 2 === 0
                  ? d.date.slice(-2)
                  : ''}
            </div>
          ))}
        </div>
      </div>
      <details className="mt-4 text-sm">
        <summary className="cursor-pointer font-bold text-teal-900">每日明細與各來源次數</summary>
        <div className="mt-2 max-h-72 overflow-y-auto">
          {daily
            .slice()
            .reverse()
            .map((d) => (
              <div key={d.date} className="border-t border-stone-200 py-2">
                <div className="flex justify-between gap-1 font-semibold">
                  <span>{d.date}</span>
                  <span>
                    {d.all ? '選取 ' + fmt(d.value) + ' / 全部 ' + fmt(d.all) : '無來源記錄'}
                  </span>
                </div>
                <div className={caption}>
                  {sortDesc(d.from)
                    .map(([key, n]) => source(key) + ' ' + fmt(n))
                    .join('　')}
                </div>
              </div>
            ))}
        </div>
      </details>
    </section>
  );
}

function Channels({ current, before }: { current: Summary; before: Summary }) {
  const [aiOnly, setAiOnly] = useState(false);
  const channels = aiOnly ? AI_SOURCES : Object.keys(SOURCE_LABELS);
  const comparable = current.full && before.full;
  return (
    <section className={area}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className={heading}>訪問從哪裡來？</h3>
        <div className="flex gap-1">
          <button
            type="button"
            aria-pressed={!aiOnly}
            onClick={() => setAiOnly(false)}
            className={tab(!aiOnly)}
          >
            全部
          </button>
          <button
            type="button"
            aria-pressed={aiOnly}
            onClick={() => setAiOnly(true)}
            className={tab(aiOnly)}
          >
            只看 AI
          </button>
        </div>
      </div>
      <p className={caption}>占比以本期所有來源為分母，短橫表示缺少記錄</p>
      <div className="mt-3 max-h-72 overflow-auto pr-1 text-right text-sm tabular-nums">
        <div className="sticky top-0 grid grid-cols-[minmax(0,1fr)_3.2rem_3.2rem_3.2rem] gap-1 bg-[#fffef9] py-1 font-bold text-stone-600">
          <span className="text-left">來源</span>
          <span>本期</span>
          <span>占比</span>
          <span>前期</span>
        </div>
        {[...channels]
          .sort((a, b) => count(current.sources[b]) - count(current.sources[a]))
          .map((key) => {
            const n = count(current.sources[key]);
            return (
              <div
                key={key}
                className="grid grid-cols-[minmax(0,1fr)_3.2rem_3.2rem_3.2rem] items-center gap-1 border-t border-stone-100 py-2"
              >
                <span className="break-words text-left font-bold">{source(key)}</span>
                <span>{current.all ? fmt(n) : '—'}</span>
                <span>{rate(n, current.all)}</span>
                <span className="text-stone-600">
                  {comparable ? fmt(count(before.sources[key])) : '—'}
                </span>
                <span
                  aria-hidden="true"
                  className="col-span-full h-1 overflow-hidden rounded bg-stone-100"
                >
                  <span
                    className="block h-full bg-teal-700"
                    style={{ width: current.all ? rate(n, current.all) : '0%' }}
                  />
                </span>
              </div>
            );
          })}
      </div>
    </section>
  );
}

function Readers({ data, titles }: { data: Summary; titles: Props['toolTitles'] }) {
  const [byClicks, setByClicks] = useState(false);
  const items = byClicks ? [...data.articles].sort((a, b) => b.clicks - a.clicks) : data.articles;
  return (
    <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
      <section className={area}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className={heading}>熱門文章與工具點擊</h3>
          <select
            aria-label="熱門文章排序"
            className="max-w-full rounded-lg border bg-white px-3 py-2 text-sm"
            value={byClicks ? 'clicks' : 'views'}
            onChange={(e) => setByClicks(e.target.value === 'clicks')}
          >
            <option value="views">按瀏覽排序</option>
            <option value="clicks">按工具點擊排序</option>
          </select>
        </div>
        <p className={'mt-2 ' + caption}>
          同一分頁每篇每天各計一次，轉換率為點擊主工具入口的次數除以文章瀏覽次數
        </p>
        {!items.length ? (
          <p className="py-6 font-bold">本期尚無文章轉換記錄</p>
        ) : (
          <>
            <p className="my-3 font-bold text-teal-900">
              {fmt(data.blogViews)} 次瀏覽　→　{fmt(data.blogClicks)} 次工具點擊　
              {data.rate == null ? '待核對' : data.rate.toFixed(1) + '%'}
            </p>
            <div className="max-h-80 overflow-auto pr-1">
              {items.map((item) => (
                <div key={item.slug} className="border-t border-stone-200 py-3 text-sm">
                  {articles.has(item.slug) ? (
                    <a
                      href={import.meta.env.BASE_URL + 'blog/' + item.slug + '/'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold hover:underline"
                    >
                      {articles.get(item.slug)} <ArrowUpRight size={15} className="inline" />
                    </a>
                  ) : (
                    <span>其他文章</span>
                  )}
                  <p className={caption}>
                    {fmt(item.views)} 次瀏覽 · {fmt(item.clicks)} 次點擊 ·{' '}
                    {item.rate == null ? '待核對' : item.rate.toFixed(1) + '%'}
                  </p>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
      <section className={area}>
        <h3 className={heading}>進站第一頁</h3>
        <p className={caption}>僅列有記錄的入口頁與裝置，未按來源拆分</p>
        <ol className="mt-3 max-h-64 overflow-y-auto">
          {sortDesc(data.landings).map(([key, n]) => (
            <li
              key={key}
              className="flex items-baseline justify-between gap-3 border-t border-stone-200 py-2 text-sm"
            >
              <span className="min-w-0 break-words">{landing(key, titles)}</span>
              <b>{fmt(n)}</b>
            </li>
          ))}
        </ol>
        {!Object.keys(data.landings).length && <p className="py-4 text-sm">本期尚無入口頁資料</p>}
        <div className="mt-2 flex flex-wrap gap-2">
          {Object.entries({
            mobile: '手機',
            tablet: '平板',
            desktop: '電腦',
            unknown: '未分類',
          }).map(([key, label]) => (
            <span key={key} className="rounded-lg bg-amber-100 px-2 py-1 text-sm">
              {label} {totalDevice(data, key)}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}

function totalDevice(data: Summary, key: string) {
  return Object.keys(data.devices).length ? fmt(count(data.devices[key])) : '—';
}

function Tools({
  range,
  toolDailyClicks,
  toolTitles,
  toolStatsError,
  toolStatsLoading,
}: Props & { range: DataWindow }) {
  const [mode, setMode] = useState<'active' | 'rising' | 'falling' | 'inactive'>('active');
  const [search, setSearch] = useState('');
  const ranked = useMemo(
    () => rankTools(range, toolDailyClicks, toolTitles),
    [range, toolDailyClicks, toolTitles],
  );
  const blocked = (mode === 'rising' || mode === 'falling') && !ranked.compare;
  const rows = ranked[mode].filter((r) =>
    (r.name + ' #' + r.id).toLowerCase().includes(search.trim().toLowerCase()),
  );
  const ready = ranked.hasCurrent && !toolStatsError && !toolStatsLoading;
  return (
    <section className={area}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h3 className={heading}>工具人氣變化</h3>
        <input
          className="w-full rounded-lg border bg-white px-3 py-2 text-sm sm:w-64"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          type="search"
          aria-label="篩選工具名稱或編號"
          placeholder="找工具名稱或編號"
        />
      </div>
      <p className={'mt-1 ' + caption}>
        以工具每日點擊計算次數差，與文章轉換分開統計，沒有點擊不代表沒有人使用
      </p>
      <div className="my-3 flex flex-wrap gap-2">
        {(['active', 'rising', 'falling', 'inactive'] as const).map((key) => (
          <button
            type="button"
            key={key}
            aria-pressed={mode === key}
            className={tab(mode === key)}
            onClick={() => setMode(key)}
          >
            {{ active: '熱門', rising: '上升', falling: '下降', inactive: '未記錄點擊' }[key]}
            {ready &&
            (key === 'active' ||
              (key === 'inactive' ? ranked.full && toolTitles.size : ranked.compare))
              ? ' ' + ranked[key].length
              : ''}
          </button>
        ))}
      </div>
      {!ready ? (
        <p className={caption}>
          {toolStatsError
            ? '無法取得全站工具點擊，未混用本機記錄'
            : toolStatsLoading
              ? '正在取得工具資料'
              : '本期尚無每日工具點擊資料'}
        </p>
      ) : blocked || (!ranked.full && mode === 'inactive') ? (
        <p className={caption}>比較所需的每日點擊記錄不全，請縮短期間，歷史明細約保留 90 天</p>
      ) : mode === 'inactive' && !toolTitles.size ? (
        <p>尚未取得工具目錄</p>
      ) : (
        <>
          {!ranked.full && <p className={caption}>部分日期沒有工具統計，目前只加總有記錄的日期</p>}
          {!rows.length && <p className={caption}>目前沒有符合條件的工具</p>}
          <ol className="max-h-96 overflow-y-auto pr-2">
            {rows.map((row) => (
              <li
                key={row.id}
                className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 border-t border-stone-200 py-3 text-sm"
              >
                <a
                  href={import.meta.env.BASE_URL + 'tool/' + row.id + '/'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-0 flex-1 basis-56 break-words font-bold hover:underline"
                >
                  #{row.id}　{row.name} <ArrowUpRight size={15} className="inline" />
                </a>
                <div className="flex flex-wrap gap-3 tabular-nums">
                  <b>本期 {fmt(row.current)}</b>
                  {ranked.compare && (
                    <>
                      <span>前期 {fmt(row.previous)}</span>
                      <strong className={row.change < 0 ? 'text-orange-800' : 'text-teal-800'}>
                        {row.change > 0 ? '+' : ''}
                        {fmt(row.change)}
                      </strong>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </>
      )}
    </section>
  );
}

export function OperationsCenter(props: Props) {
  const [refresh, setRefresh] = useState(0);
  const today = taipeiDay(new Date());
  const range = useMemo(() => windows(props.dateRange, today), [props.dateRange, today]);
  const { report, health } = useOperationsData(range, today, refresh);
  if (!range) return <p className={area}>請選擇今天或更早的日期，營運比較一次最多查詢 366 天</p>;
  const data = summarize(range.current, report?.data || []);
  const before = summarize(range.previous, report?.data || []);
  const comparable = data.full && before.full;
  return (
    <div className="min-w-0 space-y-4 text-stone-900">
      <section className="rounded-2xl bg-[#153b36] p-4 text-white sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="flex items-center gap-2 text-xl font-black">
            <Activity aria-hidden="true" />
            今日運作狀態
          </h2>
          <button
            type="button"
            onClick={() => setRefresh((r) => r + 1)}
            className="flex items-center gap-2 rounded-lg border border-teal-200 px-3 py-2 text-sm font-bold hover:bg-teal-800"
          >
            <RefreshCw size={15} />
            重新讀取
          </button>
        </div>
        <p className="mt-1 text-sm text-teal-100">
          {today} 台灣時間 · 每日 02:00 健檢，03:00 建立快照
        </p>
        <div className="mt-3 flex flex-wrap gap-3" role="status">
          {health?.data
            ? [health.data.check, health.data.backup].map((item) => {
                const Icon = item.ok ? CheckCircle2 : Clock3;
                return (
                  <span
                    key={item.message}
                    className={
                      'flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-bold ' +
                      (item.ok ? 'bg-teal-100 text-teal-950' : 'bg-amber-100 text-amber-950')
                    }
                  >
                    <Icon size={17} />
                    {item.message}
                  </span>
                );
              })
            : health?.failed
              ? '無法取得健檢與快照，請確認後台權限'
              : '正在讀取今日健檢與快照'}
        </div>
      </section>
      <section className={area}>
        <h2 className={heading}>AI 與搜尋來源</h2>
        <div className={'mt-1 flex flex-wrap gap-x-6 ' + caption}>
          <span>本期 {period(range.current)}</span>
          <span>前期 {period(range.previous)}</span>
        </div>
        {range.current.includes(today) && (
          <p className={caption}>包含尚未結束的今天，與前期完整日比較時請留意</p>
        )}
        {report?.failed ? (
          <p className="mt-4 text-orange-900" role="alert">
            來源和文章資料讀取失敗，請確認連線與管理員權限後重新讀取
          </p>
        ) : !report?.data ? (
          <p className="mt-4" role="status">
            正在查詢期間記錄
          </p>
        ) : (
          <>
            <div className="my-4 grid gap-3 sm:grid-cols-3">
              {(
                [
                  ['來源記錄', data.all, before.all],
                  ['AI 導流', data.ai, before.ai],
                  ['搜尋引擎', data.search, before.search],
                ] as const
              ).map(([title, n, prev]) => (
                <div key={title} className="rounded-xl bg-[#f1efe5] p-4">
                  <p className={caption}>{title}</p>
                  <p className="my-1 text-3xl font-black tabular-nums text-teal-950">
                    {data.all ? fmt(n) : '—'}
                  </p>
                  <p className={caption}>{delta(n, prev, comparable)}</p>
                </div>
              ))}
            </div>
            <p className={caption}>
              有來源記錄的天數　
              <strong>
                {data.withSource} / {range.current.length}
              </strong>
              　前期{' '}
              <strong>
                {before.withSource} / {range.previous.length}
              </strong>
            </p>
            <p className={caption}>
              新版啟用後才按日分類，未回推舊資料，未傳送來源的訪問歸為直接或未知，AI
              導流只計可辨識的進站記錄，無法代表推薦總次數
            </p>
          </>
        )}
      </section>
      {report?.data && (
        <div className="grid gap-4 xl:grid-cols-2">
          {data.all ? (
            <Trend data={data} />
          ) : (
            <section className={area}>
              <h3 className={heading}>每日來源趨勢</h3>
              <p className="mt-4 font-bold">本期尚無來源記錄</p>
              <p className={'mt-2 ' + caption}>
                取得進站記錄後，可以按日查看 ChatGPT、Gemini、Claude、Perplexity 和 Copilot
                的導流次數，並和搜尋引擎、社群或其他來源比較
              </p>
            </section>
          )}
          <Channels current={data} before={before} />
        </div>
      )}
      <Tools {...props} range={range} />
      {report?.data && <Readers data={data} titles={props.toolTitles} />}
    </div>
  );
}
