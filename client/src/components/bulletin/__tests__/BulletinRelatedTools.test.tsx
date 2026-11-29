import React from 'react';
import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { BulletinRelatedTools } from '../BulletinRelatedTools';
import type { EducationalTool } from '@/lib/data';

function tool(id: number, category: string, title: string, tags: string[] = []): EducationalTool {
  return { id, category, title, tags, description: '', url: `https://example.com/${id}` } as unknown as EducationalTool;
}

describe('相似工具推薦', () => {
  it('模糊比對配不到時，依同分類→其他分類補滿，推薦區不會消失', () => {
    const current = tool(74, 'communication', '2026 親職日場地配置圖', ['2026', '親職日', '場地配置']);
    const all = [
      current,
      tool(1, 'games', 'ㄅㄆㄇ注音大冒險'),
      tool(2, 'communication', 'ㄈㄉㄊ聯絡簿'),
      tool(3, 'reading', 'ㄋㄌㄍ繪本'),
      tool(100, 'communication', 'ㄎㄏㄐ索引', []),
    ];
    (all[4] as EducationalTool & { isInternal?: boolean }).isInternal = true;
    render(<BulletinRelatedTools current={current} allTools={all} limit={3} />);
    const list = screen.getByRole('region', { name: '相似工具推薦' });
    const links = within(list).getAllByRole('link');
    expect(links).toHaveLength(3);
    expect(links[0]).toHaveTextContent('ㄈㄉㄊ聯絡簿');
    expect(list).not.toHaveTextContent('ㄎㄏㄐ索引');
    expect(list).not.toHaveTextContent('親職日場地配置圖');
  });
});
