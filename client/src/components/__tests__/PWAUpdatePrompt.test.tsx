import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const state = vi.hoisted(() => ({ idle: true }));
const updateApp = vi.hoisted(() => vi.fn());

vi.mock('@/hooks/usePWAUpdate', () => ({
  usePWAUpdate: () => ({
    isUpdateAvailable: false, isOffline: false, isInstallable: false, isUpdating: false, updateError: null,
    updateApp, installApp: vi.fn(), dismissUpdate: vi.fn(), activateWaitingSilently: vi.fn(),
  }),
}));
vi.mock('@/hooks/useVersionCheck', () => ({
  useVersionCheck: () => ({
    hasNewVersion: true,
    latestVersion: { version: '9.9.9', cacheVersion: 'new' },
    localVersion: { version: '9.9.8', cacheVersion: 'old' },
  }),
}));
vi.mock('@/hooks/useUserIdle', () => ({ useUserIdle: () => state.idle }));

import { PWAUpdatePrompt } from '@/components/PWAUpdatePrompt';

/** 模擬瀏覽器翻譯：每段文字整個換成 <font> */
function translate(root: HTMLElement) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  while (walker.nextNode()) texts.push(walker.currentNode as Text);
  texts.filter((text) => text.data.trim()).forEach((text) => {
    const font = document.createElement('font');
    font.textContent = `EN ${text.data}`;
    text.replaceWith(font);
  });
}

// 2027-01-02 JAVASCRIPT-REACT-5A：倒數中碰螢幕，React 抽不掉被翻譯換掉的文字，整個網站當掉重建
describe('更新通知：頁面被瀏覽器翻譯過也不會當機', () => {
  beforeEach(() => { vi.useFakeTimers(); state.idle = true; });
  afterEach(() => { vi.useRealTimers(); });

  it('倒數中 → 訪客又開始操作 → 再次倒數，文字都正確換掉', () => {
    const { rerender, container } = render(<PWAUpdatePrompt />);
    const status = () => screen.getByRole('status').textContent ?? '';
    expect(status()).toContain('8 秒後自動套用');

    translate(container);
    act(() => { vi.advanceTimersByTime(1000); });
    state.idle = false;
    expect(() => rerender(<PWAUpdatePrompt />)).not.toThrow();
    expect(status()).toBe('等你忙完會自動更新，不會打斷正在做的事');

    translate(container);
    state.idle = true;
    expect(() => rerender(<PWAUpdatePrompt />)).not.toThrow();
    expect(status()).toBe('8 秒後自動套用最新功能與修復');
    expect(updateApp).not.toHaveBeenCalled();
  });
});
