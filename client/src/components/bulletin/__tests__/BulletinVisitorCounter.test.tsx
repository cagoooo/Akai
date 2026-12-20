import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';

let snapshotData: Record<string, unknown> = {};

vi.mock('@/lib/firebase', () => ({ db: {}, isFirebaseAvailable: () => true }));
vi.mock('firebase/firestore', () => ({
  doc: () => ({}),
  onSnapshot: (_ref: unknown, onNext: (s: unknown) => void) => {
    onNext({ exists: () => true, data: () => snapshotData });
    return () => {};
  },
}));

import { BulletinVisitorCounter } from '../BulletinVisitorCounter';
import { BulletinVisitorCelebrationBanner } from '../BulletinVisitorCelebrationBanner';

describe('首頁訪客計數器與兩萬人慶祝儀式', () => {
  beforeEach(() => {
    snapshotData = {};
    localStorage.clear();
    window.history.replaceState(null, '', '/');
  });

  afterEach(() => {
    window.history.replaceState(null, '', '/');
    vi.unstubAllGlobals();
  });

  it('剛破萬（後端記了達成時間）顯示貼紙', async () => {
    snapshotData = { totalVisits: 10050, dailyVisits: {}, milestonesReachedAt: { '10000': Date.now() - 60_000 } };
    render(<BulletinVisitorCounter />);
    await waitFor(() => expect(screen.getByText(/突破 10,000 人次！謝謝老師們/)).toBeTruthy());
  });

  it('還沒破萬且超過倒數門檻時不顯示慶祝或倒數貼紙', async () => {
    snapshotData = { totalVisits: 9074, dailyVisits: {} };
    render(<BulletinVisitorCounter />);
    await waitFor(() => expect(screen.getByText(/還差 926 人/)).toBeTruthy());
    expect(screen.queryByText(/突破 10,000/)).toBeNull();
    expect(screen.queryByText(/派對準備中/)).toBeNull();
  });

  it('距離 20,000 還差 500 人內顯示倒數預告與分享按鈕', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });
    snapshotData = { totalVisits: 19750, dailyVisits: {} };
    render(<BulletinVisitorCounter />);
    await waitFor(() => expect(screen.getByText(/倒數最後 250 人/)).toBeTruthy());
    const shareBtn = screen.getByRole('button', { name: /邀同事一起衝/ });
    await act(async () => {
      fireEvent.click(shareBtn);
    });
    expect(writeText).toHaveBeenCalledWith('https://cagoooo.github.io/Akai/');
    await waitFor(() => expect(screen.getByText(/已複製/)).toBeTruthy());
  });

  it('突破 20,000 人次顯示派對帽貼紙、再撒一次按鈕，與可收合暖金賀幅', async () => {
    const onWishClick = vi.fn();
    snapshotData = {
      totalVisits: 20012,
      dailyVisits: {},
      milestonesReachedAt: { '20000': Date.now() - 30_000 },
    };
    render(
      <>
        <BulletinVisitorCelebrationBanner onWishClick={onWishClick} />
        <BulletinVisitorCounter />
      </>,
    );
    await waitFor(() => expect(screen.getByText(/突破 20,000 人次！謝謝老師們/)).toBeTruthy());
    expect(screen.getByTestId('visitor-party-hat')).toBeInTheDocument();
    expect(screen.getByTestId('visitor-celebration-banner')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /許願下一個工具/ }));
    expect(onWishClick).toHaveBeenCalledTimes(1);

    fireEvent.click(screen.getByRole('button', { name: '收合慶祝賀幅' }));
    expect(screen.queryByTestId('visitor-celebration-banner')).not.toBeInTheDocument();
    expect(localStorage.getItem('akai_visitor_banner_dismissed_20000')).toBe('1');
  });

  it('賀幅載入 site-stats.json 後提供 20,000 紀念圖下載連結', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({ ogImageCelebration20000: '/og-preview-celebration-20000-abc.png' }),
          { status: 200 },
        ),
      ),
    );
    snapshotData = {
      totalVisits: 20012,
      dailyVisits: {},
      milestonesReachedAt: { '20000': Date.now() - 30_000 },
    };
    render(<BulletinVisitorCelebrationBanner />);
    const link = await screen.findByRole('link', { name: /存紀念圖/ });
    expect(link.getAttribute('href')).toContain('og-preview-celebration-20000-abc.png');
  });

  it('?previewMilestone=countdown 顯示預覽倒數且不寫入 localStorage', async () => {
    window.history.replaceState(null, '', '/?previewMilestone=countdown');
    snapshotData = { totalVisits: 19208, dailyVisits: {} };
    render(<BulletinVisitorCounter />);
    await waitFor(() => expect(screen.getByText(/倒數最後 112 人/)).toBeTruthy());
    expect(screen.getByText(/預覽模式/)).toBeInTheDocument();
    expect(localStorage.getItem('totalVisits')).toBeNull();
  });

  it('?previewMilestone=20000 顯示預覽賀幅與派對帽，按 × 不寫入 localStorage', async () => {
    window.history.replaceState(null, '', '/?previewMilestone=20000');
    snapshotData = { totalVisits: 19208, dailyVisits: {} };
    render(
      <>
        <BulletinVisitorCelebrationBanner />
        <BulletinVisitorCounter />
      </>,
    );
    await waitFor(() => expect(screen.getByText(/突破 20,000 人次！謝謝老師們/)).toBeTruthy());
    expect(screen.getByTestId('visitor-party-hat')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: '收合慶祝賀幅' }));
    expect(screen.queryByTestId('visitor-celebration-banner')).not.toBeInTheDocument();
    expect(localStorage.getItem('akai_visitor_banner_dismissed_20000')).toBeNull();
    expect(localStorage.getItem('totalVisits')).toBeNull();
  });
});
