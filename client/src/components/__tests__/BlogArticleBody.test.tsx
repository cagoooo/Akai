import { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BlogArticleBody } from '@/components/blog/BlogArticleBody';
import BulletinToolMarkdown from '@/components/bulletin/BulletinToolMarkdown';

const MD = '## 第一段\n\n前面文字 [工具頁](/tool/6) 後面文字\n\n| 甲 | 乙 |\n| --- | --- |\n| 1 | 2 |\n';

function Page({ body }: { body: string }) {
  const [progress, setProgress] = useState(0);
  return (
    <>
      <button onClick={() => setProgress((p) => p + 1)}>捲動 {progress}</button>
      <div data-testid="blog"><BlogArticleBody body={body} /></div>
      <div data-testid="tool"><BulletinToolMarkdown description={body} /></div>
    </>
  );
}

/** 模擬瀏覽器外掛、翻譯把文字換成 <font> */
function wrapTexts(root: HTMLElement) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const texts: Text[] = [];
  while (walker.nextNode()) texts.push(walker.currentNode as Text);
  texts.filter((t) => t.data.trim()).forEach((t) => {
    const font = document.createElement('font');
    font.textContent = t.data;
    t.replaceWith(font);
  });
}

describe.each(['blog', 'tool'])('%s 內文：頁面其他地方更新時不重建（JAVASCRIPT-REACT-4R／4S）', (id) => {
  it('捲動更新進度後，標題、連結、表格還是原本的節點', () => {
    render(<Page body={MD} />);
    const before = Array.from(screen.getByTestId(id).querySelectorAll('h2, a, table'));
    expect(before.length).toBeGreaterThanOrEqual(2);
    fireEvent.click(screen.getByRole('button'));
    expect(before.every((el) => el.isConnected)).toBe(true);
  });

  it('外掛改過文字後再更新頁面，不會丟 insertBefore 錯誤', () => {
    render(<Page body={MD} />);
    wrapTexts(screen.getByTestId(id));
    expect(() => fireEvent.click(screen.getByRole('button'))).not.toThrow();
    expect(screen.getByTestId(id).textContent).toContain('後面文字');
  });
});

it('換一篇文章時內文會跟著更新', () => {
  const { rerender } = render(<BlogArticleBody body="## 舊文章" />);
  rerender(<BlogArticleBody body="## 新文章" />);
  expect(screen.getByRole('heading').textContent).toContain('新文章');
});
