import { inclusiveCalendarDays } from '@/lib/adminStats';
import { toDateStr, type DateRange } from './DateRangePicker';

type Counts = Record<string, number>;
export interface Day {
  date: string;
  sources?: Counts;
  devices?: Counts;
  landings?: Counts;
  blogViews?: Counts;
  blogToolClicks?: Counts;
}

export const AI_SOURCES = ['chatgpt', 'gemini', 'claude', 'perplexity', 'copilot'];
export const SEARCH_SOURCES = ['google', 'bing', 'other_search'];

function shift(day: Date, days: number) {
  const d = new Date(day);
  d.setDate(d.getDate() + days);
  return toDateStr(d);
}

export function windows(range: Pick<DateRange, 'from' | 'to'>, today: string) {
  const { from, to } = range;
  const n = inclusiveCalendarDays(from, to);
  if (!Number.isFinite(n) || n > 366 || from > to || toDateStr(to) > today) return null;
  const dates = (base: number) => Array.from({ length: n }, (_, i) => shift(from, i + base));
  return { current: dates(0), previous: dates(-n) };
}

export function count(value: unknown) {
  return typeof value === 'number' && Number.isSafeInteger(value) && value > 0 ? value : 0;
}

export function total(record: Counts, keys = Object.keys(record)) {
  return keys.reduce((sum, key) => sum + count(record[key]), 0);
}

function add(dst: Counts, src: unknown) {
  if (!src || Array.isArray(src) || typeof src !== 'object') return;
  for (const [key, value] of Object.entries(src)) {
    if (count(value)) dst[key] = count(dst[key]) + count(value);
  }
}

export function summarize(dates: string[], docs: Day[]) {
  const byDate = new Map(docs.map((d) => [d.date, d]));
  const sources: Counts = Object.create(null);
  const landings: Counts = Object.create(null);
  const devices: Counts = Object.create(null);
  const views: Counts = Object.create(null);
  const clicks: Counts = Object.create(null);
  const daily = dates.map((date) => {
    const d = byDate.get(date);
    const from: Counts = Object.create(null);
    add(from, d?.sources);
    add(sources, from);
    add(landings, d?.landings);
    add(devices, d?.devices);
    add(views, d?.blogViews);
    add(clicks, d?.blogToolClicks);
    return {
      date,
      from,
      all: total(from),
      ai: total(from, AI_SOURCES),
      search: total(from, SEARCH_SOURCES),
    };
  });
  const withSource = daily.filter((d) => d.all > 0).length;
  const articles = Array.from(new Set([...Object.keys(views), ...Object.keys(clicks)]))
    .map((slug) => {
      const n = count(views[slug]);
      const k = count(clicks[slug]);
      return { slug, views: n, clicks: k, rate: n > 0 && n >= k ? (k / n) * 100 : null };
    })
    .sort((a, b) => b.views - a.views || b.clicks - a.clicks || a.slug.localeCompare(b.slug));
  const blogViews = total(views);
  const blogClicks = total(clicks);
  return {
    daily,
    sources,
    landings,
    devices,
    articles,
    blogViews,
    blogClicks,
    rate:
      blogViews && articles.every((a) => a.rate != null) ? (100 * blogClicks) / blogViews : null,
    withSource,
    full: withSource > 0 && withSource === dates.length,
    all: total(sources),
    ai: total(sources, AI_SOURCES),
    search: total(sources, SEARCH_SOURCES),
  };
}

export type DataWindow = NonNullable<ReturnType<typeof windows>>;
export type Summary = ReturnType<typeof summarize>;

// 正式排程只保留近期點擊，缺少整天記錄時不把該日假定為零
export function rankTools(
  range: DataWindow,
  clicks: ReadonlyMap<number, Counts>,
  titles: ReadonlyMap<number, string>,
) {
  const recorded = new Set<string>();
  for (const day of Array.from(clicks.values())) {
    for (const [date, n] of Object.entries(day)) if (count(n)) recorded.add(date);
  }
  const hasCurrent = range.current.some((d) => recorded.has(d));
  const full = range.current.every((d) => recorded.has(d));
  const compare = full && range.previous.every((d) => recorded.has(d));
  const ids = new Set(Array.from(titles.keys()).concat(Array.from(clicks.keys())));
  const rows = Array.from(ids).map((id) => {
    const stats = clicks.get(id) || {};
    const current = total(stats, range.current);
    const previous = total(stats, range.previous);
    return {
      id,
      name: titles.get(id) || '工具 #' + id,
      current,
      previous,
      change: current - previous,
    };
  });
  return {
    hasCurrent,
    full,
    compare,
    active: rows.filter((r) => r.current > 0).sort((a, b) => b.current - a.current || a.id - b.id),
    inactive: full
      ? rows.filter((r) => titles.has(r.id) && !r.current).sort((a, b) => a.id - b.id)
      : [],
    rising: compare
      ? rows.filter((r) => r.change > 0).sort((a, b) => b.change - a.change || a.id - b.id)
      : [],
    falling: compare
      ? rows.filter((r) => r.change < 0).sort((a, b) => a.change - b.change || a.id - b.id)
      : [],
  };
}
