import { describe, expect, it, vi, afterEach } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { OperationsCenter } from '../OperationsCenter';
import { rankTools, summarize, windows } from '../operationsSummary';
import { useOperationsData } from '../useOperationsData';

vi.mock('../useOperationsData', () => ({ useOperationsData: vi.fn() }));
afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});

const range = {
  from: new Date(2024, 2, 1),
  to: new Date(2024, 2, 2, 23, 59, 59),
  preset: 'custom' as const,
  label: '兩天',
};
const periods = windows(range, '2024-03-02')!;
const names = new Map([
  [1, '範例甲'],
  [2, '範例乙'],
  [3, '範例丙'],
  [4, '範例丁'],
]);
const clicks = new Map([
  [1, { '2024-02-28': 9, '2024-03-01': 3, '2024-03-02': 3 }],
  [2, { '2024-02-29': 4, '2024-03-02': 13 }],
  [3, { '2024-02-28': 2, '2024-02-29': 3 }],
] as [number, Record<string, number>][]);
const props = {
  dateRange: range,
  toolTitles: names,
  toolDailyClicks: clicks,
  toolStatsError: false,
  toolStatsLoading: false,
};

describe('期間與營運統計', () => {
  it('比較前一期相同日數，含跨月閏日，不接受未來或錯置區間', () => {
    expect(periods).toEqual({
      previous: ['2024-02-28', '2024-02-29'],
      current: ['2024-03-01', '2024-03-02'],
    });
    expect(windows(range, '2024-03-01')).toBeNull();
    expect(windows({ from: range.to, to: range.from }, '2024-03-02')).toBeNull();
  });
  it('不混用舊期、AI、搜尋與未辨識來源，忽略非正整數', () => {
    const d = summarize(periods.current, [
      { date: '2024-02-29', sources: { chatgpt: 999 } },
      {
        date: '2024-03-01',
        sources: {
          chatgpt: 2,
          gemini: 3,
          claude: 1,
          copilot: 5,
          perplexity: 1,
          google: 7,
          bing: 2,
          other_search: 1,
          unknown: 4,
          facebook: -1,
          line: 0.4,
          threads: NaN,
        },
      },
      { date: '2024-03-02', blogViews: { story: 2 }, blogToolClicks: { story: 1 } },
    ]);
    expect([d.withSource, d.full, d.all, d.ai, d.search]).toEqual([1, false, 26, 12, 10]);
    expect([d.rate, d.articles[0].rate]).toEqual([50, 50]);
    expect(d.daily[1].all).toBe(0);
  });
  it('缺分母或點擊數大於瀏覽數時顯示待核對，不補零', () => {
    expect(summarize(periods.current, []).rate).toBeNull();
    const d = summarize(periods.current, [
      { date: '2024-03-01', blogToolClicks: { story: 4 }, blogViews: { story: 1, other: 6 } },
    ]);
    expect(d.rate).toBeNull();
    expect(d.articles[0].slug).toBe('other');
    expect(d.articles[1].rate).toBeNull();
  });
  it('以次數差排序升降，無點擊清單同時涵蓋無紀錄的目錄工具', () => {
    const ranked = rankTools(periods, clicks, names);
    expect(ranked.active.map((x) => x.id)).toEqual([2, 1]);
    expect(ranked.rising.map((x) => x.change)).toEqual([9]);
    expect(ranked.falling.map((x) => x.change)).toEqual([-5, -3]);
    expect(ranked.inactive.map((x) => x.id)).toEqual([3, 4]);
  });
  it('點擊歷史不全時，不顯示假成長、假下降與無人使用', () => {
    const ranked = rankTools(periods, new Map([[1, { '2024-03-01': 100 }]]), names);
    expect([ranked.full, ranked.compare, ranked.rising, ranked.falling, ranked.inactive]).toEqual([
      false,
      false,
      [],
      [],
      [],
    ]);
  });
});

describe('營運中心互動', () => {
  it('空白來源與未來第一天區分，能獨立篩選升降和工具編號', () => {
    vi.mocked(useOperationsData).mockReturnValue({
      report: { id: 'ok', data: [] },
      health: undefined,
    });
    render(<OperationsCenter {...props} />);
    expect(screen.getByText('本期尚無來源記錄')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /下降/ }));
    expect(screen.getByText('#3 範例丙')).toBeInTheDocument();
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: '#1' } });
    expect(screen.queryByText('#3 範例丙')).toBeNull();
    expect(screen.getByText('#1 範例甲')).toBeInTheDocument();
  });
  it('切換來源與明細，文章只有合法公開網址可連結', () => {
    vi.mocked(useOperationsData).mockReturnValue({
      report: {
        id: 'ok',
        data: [
          {
            date: '2024-03-01',
            sources: { chatgpt: 5, google: 3 },
            blogViews: { 'comments-23-web-version': 4, other: 1 },
            blogToolClicks: { 'comments-23-web-version': 2 },
          },
          { date: '2024-03-02', sources: { gemini: 2 }, landings: { 'tool:1': 2 } },
        ],
      },
      health: undefined,
    });
    render(<OperationsCenter {...props} />);
    fireEvent.click(screen.getByRole('button', { name: '只看 AI' }));
    expect(screen.getByRole('button', { name: '只看 AI' })).toHaveAttribute('aria-pressed', 'true');
    fireEvent.change(screen.getByRole('combobox', { name: '選擇每日來源' }), {
      target: { value: 'google' },
    });
    fireEvent.click(screen.getByText('每日明細與各來源次數'));
    expect(screen.getByText('選取 3 / 全部 8')).toBeInTheDocument();
    expect(screen.getByText('其他文章').closest('a')).toBeNull();
    expect(screen.getByText(/5 次瀏覽/)).toHaveTextContent('40.0%');
  });
  it('後台連線中斷不回退至本地數字', () => {
    vi.mocked(useOperationsData).mockReturnValue({
      report: { id: 'failed', failed: true },
      health: { id: 'failed', failed: true },
    });
    render(<OperationsCenter {...props} toolStatsError />);
    expect(screen.getByRole('alert')).toHaveTextContent('讀取失敗');
    expect(screen.getByText(/未混用本機記錄/)).toBeInTheDocument();
    expect(screen.queryByText('#1 範例甲')).toBeNull();
  });
});
