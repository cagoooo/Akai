import { describe, expect, it } from 'vitest';
import { normalizeVisit, publishedSlug } from './operationsPolicy';
import { OPERATIONS_SLUGS } from './operationsSlugs';
import { SOURCE_LABELS, legacyCategory, type VisitSource } from '../../client/src/lib/visitAttribution';

describe('營運指標欄位', () => {
  it('公開來源與全期分類前後端一致', () => {
    for (const source of Object.keys(SOURCE_LABELS).filter(k => k !== 'unknown')) {
      expect(normalizeVisit({ source, device: 'mobile', landing: 'tool:116' })).toEqual({
        source, group: legacyCategory(source as VisitSource), device: 'mobile', landing: 'tool:116',
      });
    }
  });

  it('僅計入已發布的文章和固定入口', () => {
    const sample = [...OPERATIONS_SLUGS][0];
    expect(publishedSlug(sample)).toBe(sample);
    expect(publishedSlug('unpublished')).toBe('other');
    const visit = (landing: string) => normalizeVisit({ source: 'chatgpt', device: 'desktop', landing });
    expect(visit('blog:' + sample)?.landing).toBe('blog:' + sample);
    for (const landing of ['tool:0', 'tool:201', 'blog:private', 'a.b', 'https://example.org/?s=abc']) {
      expect(visit(landing)?.landing).toBe('other');
    }
  });

  it('不接受外部任意識別字與無效裝置', () => {
    for (const source of ['constructor', '__proto__', 'secret.example', 9, null]) {
      expect(normalizeVisit({ source, device: 'tablet', landing: 'home' })).toBeNull();
    }
    expect(normalizeVisit({ source: 'chatgpt', device: 'unknown', landing: 'home' })).toBeNull();
  });
});
