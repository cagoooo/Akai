import { describe, expect, it, vi, beforeEach } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';

let snapshotData: Record<string, unknown> = {};

vi.mock('@/lib/firebase', () => ({ db: {}, isFirebaseAvailable: () => true }));
vi.mock('@/lib/firestoreService', () => ({
  incrementVisitorCount: vi.fn().mockResolvedValue({ totalVisits: 0, dailyVisits: {}, lastVisitAt: null }),
  getVisitorStats: vi.fn().mockResolvedValue({ totalVisits: 0, dailyVisits: {}, lastVisitAt: null }),
}));
vi.mock('firebase/firestore', () => ({
  doc: () => ({}),
  onSnapshot: (_ref: unknown, onNext: (s: unknown) => void) => {
    onNext({ exists: () => true, data: () => snapshotData });
    return () => {};
  },
}));

import { VisitorCounter } from '../VisitorCounter';

describe('傳統版首頁訪客計數器雙胞胎對齊', () => {
  beforeEach(() => {
    snapshotData = {};
    localStorage.clear();
    sessionStorage.setItem('sessionVisited', 'true');
    localStorage.setItem('lastVisitTimestamp', String(Date.now()));
    localStorage.setItem('lastVisitDate', new Date().toISOString().split('T')[0]);
  });

  it('距離 20,000 還差 500 人內顯示倒數預告與分享按鈕', async () => {
    snapshotData = { totalVisits: 19620, dailyVisits: {} };
    render(<VisitorCounter />);
    await waitFor(() => expect(screen.getByText(/倒數最後 380 人/)).toBeTruthy());
    expect(screen.getByRole('button', { name: /邀同事一起衝/ })).toBeInTheDocument();
  });

  it('突破 20,000 人次顯示祝賀貼紙、再撒一次與許願按鈕', async () => {
    const onWishClick = vi.fn();
    snapshotData = {
      totalVisits: 20020,
      dailyVisits: {},
      milestonesReachedAt: { '20000': Date.now() - 60_000 },
    };
    render(<VisitorCounter onWishClick={onWishClick} />);
    await waitFor(() => expect(screen.getByText(/突破 20,000 人次！謝謝老師們/)).toBeTruthy());
    expect(screen.getByRole('button', { name: /再撒一次/ })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /許願下一個工具/ }));
    expect(onWishClick).toHaveBeenCalledTimes(1);
  });

  it('?previewMilestone=20000 在傳統版顯示預覽慶祝且不污染 localStorage', async () => {
    window.history.replaceState(null, '', '/classic?previewMilestone=20000');
    snapshotData = { totalVisits: 19208, dailyVisits: {} };
    render(<VisitorCounter />);
    await waitFor(() => expect(screen.getByText(/突破 20,000 人次！謝謝老師們/)).toBeTruthy());
    expect(screen.getByText(/預覽模式/)).toBeInTheDocument();
    expect(localStorage.getItem('totalVisits')).toBeNull();
    window.history.replaceState(null, '', '/');
  });
});
