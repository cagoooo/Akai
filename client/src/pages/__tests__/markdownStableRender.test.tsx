import { readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

vi.mock('@/hooks/useAuth', () => ({ useAuth: () => ({ isAdmin: true, loading: false }) }));
vi.mock('@/components/bulletin/BulletinHeader', () => ({ BulletinHeader: () => null }));
vi.mock('@/components/bulletin/BulletinFooter', () => ({ BulletinFooter: () => null }));

import { BlogDraftPreview } from '@/pages/BlogDraftPreview';

afterEach(() => {
  vi.useRealTimers();
  localStorage.clear();
});

describe('Markdown 內文不可因頁面其他地方更新而整批重建', () => {
  it('草稿預覽：自動存檔更新草稿列後，標題與連結還是原本的節點；改內容仍會更新預覽', () => {
    vi.useFakeTimers();
    const { container } = render(<BlogDraftPreview />);
    const before = Array.from(container.querySelectorAll('.bp-article h2, .bp-article a'));
    expect(before.length).toBeGreaterThanOrEqual(2);
    const buttons = screen.getAllByRole('button').length;
    act(() => { vi.advanceTimersByTime(900); });
    expect(screen.getAllByRole('button').length).toBeGreaterThan(buttons); // 草稿列真的重畫過
    expect(before.every((el) => el.isConnected)).toBe(true);

    fireEvent.change(container.querySelector('textarea')!, { target: { value: '## 改過的標題' } });
    expect(container.querySelector('.bp-article')!.textContent).toContain('改過的標題');
  });

  it('使用 ReactMarkdown 的檔案，不可把 components 直接寫在會重畫的元件裡', () => {
    const src = resolve(process.cwd().endsWith('client') ? process.cwd() : join(process.cwd(), 'client'), 'src');
    // 整個元件已用 memo 包住，文字沒變就不會重畫
    const wrappedInMemo = ['BulletinToolMarkdown.tsx'];
    const files = (readdirSync(src, { recursive: true }) as string[]).filter((f) => f.endsWith('.tsx') && !f.includes('__tests__'));
    const usingMarkdown = files.filter((f) => /from 'react-markdown'/.test(readFileSync(join(src, f), 'utf8')));
    expect(usingMarkdown.length).toBeGreaterThanOrEqual(5); // 確認真的有掃到檔案
    const offenders = usingMarkdown
      .filter((f) => !wrappedInMemo.some((name) => f.endsWith(name)))
      .filter((f) => /components=\{\{/.test(readFileSync(join(src, f), 'utf8')));
    expect(offenders).toEqual([]);
  });
});
