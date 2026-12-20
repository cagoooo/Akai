import { afterEach, describe, expect, it, vi } from 'vitest';
import { shareSiteInvite } from '../shareInvite';

describe('shareSiteInvite', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('行動裝置支援 navigator.share 時優先叫出原生分享選單', async () => {
    const share = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'share', { value: share, configurable: true });
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: true }));

    const result = await shareSiteInvite({
      title: '阿凱老師',
      text: '一起衝兩萬',
      url: 'https://cagoooo.github.io/Akai/',
    });

    expect(result).toBe('shared');
    expect(share).toHaveBeenCalledTimes(1);
    delete (navigator as { share?: unknown }).share;
    vi.unstubAllGlobals();
  });

  it('使用者取消原生分享（AbortError）時回傳 cancelled，不誤報失敗', async () => {
    const abortErr = new Error('cancelled');
    abortErr.name = 'AbortError';
    const share = vi.fn().mockRejectedValue(abortErr);
    Object.defineProperty(navigator, 'share', { value: share, configurable: true });
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: true }));

    const result = await shareSiteInvite({
      title: '阿凱老師',
      text: '一起衝兩萬',
      url: 'https://cagoooo.github.io/Akai/',
    });

    expect(result).toBe('cancelled');
    delete (navigator as { share?: unknown }).share;
    vi.unstubAllGlobals();
  });

  it('桌機模式使用 clipboard.writeText 複製連結', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', { value: { writeText }, configurable: true });
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));

    const result = await shareSiteInvite({
      title: '阿凱老師',
      text: '一起衝兩萬',
      url: 'https://cagoooo.github.io/Akai/',
    });

    expect(result).toBe('copied');
    expect(writeText).toHaveBeenCalledWith('https://cagoooo.github.io/Akai/');
    vi.unstubAllGlobals();
  });

  it('clipboard 失敗時退回 execCommand("copy") 保底（相容部分 LINE／FB 內建瀏覽器）', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: vi.fn().mockRejectedValue(new Error('denied')) },
      configurable: true,
    });
    const execCopy = vi.fn().mockReturnValue(true);
    Object.defineProperty(document, 'execCommand', { value: execCopy, configurable: true });
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));

    const result = await shareSiteInvite({
      title: '阿凱老師',
      text: '一起衝兩萬',
      url: 'https://cagoooo.github.io/Akai/',
    });

    expect(result).toBe('copied');
    expect(execCopy).toHaveBeenCalledWith('copy');
    vi.unstubAllGlobals();
  });

  it('原生分享、clipboard 與 execCommand 皆失敗時回傳 fallback', async () => {
    Object.defineProperty(navigator, 'clipboard', { value: undefined, configurable: true });
    Object.defineProperty(document, 'execCommand', {
      value: vi.fn().mockReturnValue(false),
      configurable: true,
    });
    vi.stubGlobal('matchMedia', vi.fn().mockReturnValue({ matches: false }));

    const result = await shareSiteInvite({
      title: '阿凱老師',
      text: '一起衝兩萬',
      url: 'https://cagoooo.github.io/Akai/',
    });

    expect(result).toBe('fallback');
    vi.unstubAllGlobals();
  });
});
