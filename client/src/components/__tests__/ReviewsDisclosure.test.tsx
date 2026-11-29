import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ReviewsDisclosure, getReviewSummary } from '../ReviewsDisclosure';
import { ReviewList } from '../ReviewList';
import type { ToolRating } from '../../lib/reviewService';

const mocks = vi.hoisted(() => ({ getReviews: vi.fn(), getToolRating: vi.fn(), subscribeToolRating: vi.fn() }));
vi.mock('@/lib/reviewService', () => mocks);
vi.mock('../ReviewItem', () => ({ ReviewItem: () => null }));
vi.mock('../ReviewForm', () => ({ ReviewForm: () => <h3>✍️ 撰寫評論</h3> }));
vi.mock('@/hooks/useReviewSort', () => ({
  useReviewSort: () => ({ sortOption: 'newest', setSortOption: () => {}, sortReviews: (reviews: unknown[]) => reviews }),
  reviewSortOptions: [],
}));

function rating(totalReviews: number, averageRating: number): ToolRating {
  return { toolId: 74, totalReviews, averageRating, ratingCounts: { 1: 0, 2: 0, 3: 0, 4: 0, 5: totalReviews } };
}
function setup() {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: 0, staleTime: Infinity } } });
  render(
    <ReviewsDisclosure toolId={74}>
      <ReviewList toolId={74} toolTitle="測試工具" />
    </ReviewsDisclosure>,
    { wrapper: ({ children }) => <QueryClientProvider client={client}>{children}</QueryClientProvider> },
  );
}

beforeEach(() => {
  vi.clearAllMocks();
  mocks.getReviews.mockResolvedValue([]);
  mocks.getToolRating.mockResolvedValue(rating(1, 5));
  mocks.subscribeToolRating.mockReturnValue(() => {});
});

describe('工具頁評論區預設收合', () => {
  it('預設收合：只顯示平均與則數，不載入評論列表與撰寫表單', async () => {
    setup();
    const toggle = await screen.findByRole('button', { name: '評論與評分：平均 5.0 顆星，共 1 則評論' });
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveTextContent('★ 5.0');
    expect(toggle).toHaveTextContent('（1）');
    const panel = document.getElementById(toggle.getAttribute('aria-controls')!);
    expect(panel).not.toBeNull();
    expect(panel).not.toBeVisible();
    expect(screen.queryByText('✍️ 撰寫評論')).toBeNull();
    expect(mocks.getReviews).not.toHaveBeenCalled();
    expect(mocks.subscribeToolRating).not.toHaveBeenCalled();
  });

  it('點擊展開後看得到撰寫評論，評分沿用快取不重抓；再點一次收合', async () => {
    const user = userEvent.setup();
    setup();
    const toggle = await screen.findByRole('button', { name: /平均 5\.0 顆星/ });
    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(await screen.findByText('✍️ 撰寫評論')).toBeVisible();
    await waitFor(() => expect(mocks.getReviews).toHaveBeenCalledOnce());
    expect(mocks.getToolRating).toHaveBeenCalledOnce();

    await user.click(toggle);
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByText('✍️ 撰寫評論')).toBeNull();
  });

  it('鍵盤 Enter／Space 都能開關', async () => {
    const user = userEvent.setup();
    setup();
    const toggle = await screen.findByRole('button', { name: /評論與評分/ });
    toggle.focus();
    await user.keyboard('{Enter}');
    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    await user.keyboard(' ');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  it('沒有評論時邀請寫第一則', () => {
    expect(getReviewSummary(null, false).text).toBe('尚無評論，寫第一則');
    expect(getReviewSummary(rating(0, 0), false).text).toBe('尚無評論，寫第一則');
    expect(getReviewSummary(undefined, true).text).toBe('評論與評分');
    expect(getReviewSummary(rating(3, 4.333), false).stars).toBe('★ 4.3');
  });
});
