import { createContext, useContext } from 'react';
import { toDateStr, type DateRange } from './DateRangePicker';

export const MaintenanceRangeContext = createContext<DateRange | null>(null);

export function taipeiDate(now = new Date()) {
  return new Date(now.getTime() + 8 * 3600_000).toISOString().slice(0, 10);
}

export function shiftDate(date: string, offset: number) {
  const d = new Date(date + 'T00:00:00Z');
  d.setUTCDate(d.getUTCDate() + offset);
  return d.toISOString().slice(0, 10);
}

export function useMaintenanceRange(defaultDays: number) {
  const range = useContext(MaintenanceRangeContext);
  const to = range ? toDateStr(range.to) : taipeiDate();
  const from = range ? toDateStr(range.from) : shiftDate(to, 1 - defaultDays);
  return { from, to };
}

export function datesBetween(from: string, to: string) {
  const days = Math.round((Date.parse(to) - Date.parse(from)) / 86400_000) + 1;
  return Array.from({ length: Math.max(0, days) }, (_, i) => shiftDate(from, i));
}

// 等到排程時間過後再預留一小時，避免把執行中的快照列為缺漏
export function snapshotWindow(now = new Date()) {
  const today = taipeiDate(now);
  const hour = (now.getUTCHours() + 8) % 24;
  return { earliest: shiftDate(today, -90), latest: hour < 4 ? shiftDate(today, -1) : today };
}

export function snapshotPage(from: string, to: string, page: number, size = 7) {
  const end = shiftDate(to, -size * page);
  const start = shiftDate(end, 1 - size);
  return datesBetween(start < from ? from : start, end).reverse();
}

export interface RestoreCounts {
  snapshotDocs: number;
  existingDocs: number;
  extraDocsKept: number;
}

export function previewDiff(row: RestoreCounts) {
  const { snapshotDocs, existingDocs, extraDocsKept } = row;
  const overwritten = existingDocs - extraDocsKept;
  const created = snapshotDocs - overwritten;
  if (![snapshotDocs, existingDocs, extraDocsKept, overwritten, created].every(n => Number.isSafeInteger(n) && n >= 0)) {
    throw new Error('預演數量無法核對，請重新取得快照');
  }
  return { created, overwritten, kept: extraDocsKept };
}
