export const METRICS = ['LCP', 'INP', 'CLS', 'FCP', 'TTFB'] as const;
export type MetricName = typeof METRICS[number];

export const THRESHOLDS: Record<MetricName, { good: number; poor: number; unit: string }> = {
  LCP: { good: 2500, poor: 4000, unit: 'ms' },
  INP: { good: 200, poor: 500, unit: 'ms' },
  CLS: { good: 0.1, poor: 0.25, unit: '' },
  FCP: { good: 1800, poor: 3000, unit: 'ms' },
  TTFB: { good: 800, poor: 1800, unit: 'ms' },
};

export const devices = ['手機', '平板', '電腦', '未辨識'] as const;
export type Device = typeof devices[number];

export function deviceType(userAgent: unknown): Device {
  if (typeof userAgent !== 'string' || /bot\b|spider|crawler/i.test(userAgent)) return '未辨識';
  if (/iPad|Tablet|Kindle|Silk\/|PlayBook|Macintosh.*Mobile/i.test(userAgent)) return '平板';
  if (/Mobile|iPhone|iPod|Windows Phone/i.test(userAgent)) return '手機';
  if (/Android/i.test(userAgent)) return '平板';
  if (/Windows NT|Macintosh|X11|CrOS|Linux (?:x86|i\d86)/i.test(userAgent)) return '電腦';
  return '未辨識';
}

export type MetricValues = Partial<Record<MetricName, number[]>>;
export type DaySamples = { date: string; byDevice: Record<Device, MetricValues>; invalid: number };

export function emptyDay(date: string): DaySamples {
  return { date, byDevice: { 手機: {}, 平板: {}, 電腦: {}, 未辨識: {} }, invalid: 0 };
}

export function addSample(day: DaySamples, row: Record<string, unknown>) {
  const name = row.name as MetricName;
  const value = row.value;
  if (!METRICS.includes(name) || typeof value !== 'number' || !Number.isFinite(value) || value < 0 || value > 120000) {
    day.invalid++;
    return;
  }
  const group = day.byDevice[deviceType(row.ua)];
  (group[name] ??= []).push(value);
}

export function valuesFor(samples: DaySamples[], metric: MetricName, device?: Device) {
  return samples.flatMap(day => device
    ? day.byDevice[device][metric] ?? []
    : devices.flatMap(d => day.byDevice[d][metric] ?? []));
}

// 依指標合併所有樣本後再取第 75 百分位，無樣本回傳 null
export function percentile75(values: number[]) {
  if (!values.length) return null;
  return [...values].sort((a, b) => a - b)[Math.ceil(values.length * 0.75) - 1];
}

export function summarize(samples: DaySamples[]) {
  return METRICS.map(metric => {
    const threshold = THRESHOLDS[metric];
    const values = valuesFor(samples, metric).sort((a,b) => a-b);
    const total = values.length;
    const mid = Math.floor(total / 2);
    const good = values.filter(n => n <= threshold.good).length;
    const poor = values.filter(n => n > threshold.poor).length;
    return {
      metric, threshold, total, good, poor, ni: total - good - poor,
      goodPct: total ? Math.round(100 * good / total) : 0,
      median: !total ? 0 : total % 2 ? values[mid] : (values[mid - 1] + values[mid]) / 2,
      p75: total ? values[Math.ceil(total * .75) - 1] : 0,
    };
  });
}

export async function collectPages<T>(
  load: (cursor: T | undefined, size: number) => Promise<T[]>,
  consume: (entry: T) => void,
  cancelled: () => boolean,
  size = 500,
) {
  let cursor: T | undefined;
  while (!cancelled()) {
    const page = await load(cursor, size);
    if (cancelled()) return;
    page.forEach(consume);
    if (page.length < size) return;
    cursor = page[page.length - 1];
  }
}
