import { beforeEach, describe, expect, it, vi } from 'vitest';

const invokeMock = vi.fn();

vi.mock('@/lib/publicAnalyticsService', () => ({
  TOKEN_UNAVAILABLE_CODE: 'analytics/token-unavailable',
  invokePublicAnalytics: (...args: unknown[]) => invokeMock(...args),
}));

import {
  normalizeBlogPostStats,
  recordBlogPromptCopy,
  recordBlogView,
} from '@/lib/blogStatsService';

describe('blogStatsService', () => {
  beforeEach(() => {
    invokeMock.mockReset();
    window.sessionStorage.clear();
  });

  it('正規化統計數值時會排除無效或負數欄位', () => {
    expect(normalizeBlogPostStats(undefined)).toEqual({ views: 0, promptCopies: 0 });
    expect(normalizeBlogPostStats({ views: 12.8, promptCopies: -3 })).toEqual({
      views: 12,
      promptCopies: 0,
    });
    expect(normalizeBlogPostStats({ views: '25', promptCopies: '7' })).toEqual({
      views: 25,
      promptCopies: 7,
    });
  });

  it('同一 session 內每篇文章只上報一次點閱與一次 AI 提示詞複製', async () => {
    invokeMock.mockResolvedValue(true);

    expect(await recordBlogView('hanzi-147-practice')).toBe(true);
    expect(await recordBlogView('hanzi-147-practice')).toBe(false);
    expect(invokeMock).toHaveBeenCalledTimes(1);
    expect(invokeMock).toHaveBeenCalledWith({
      kind: 'blogEngagement',
      action: 'view',
      slug: 'hanzi-147-practice',
    });

    expect(await recordBlogPromptCopy('hanzi-147-practice')).toBe(true);
    expect(await recordBlogPromptCopy('hanzi-147-practice')).toBe(false);
    expect(invokeMock).toHaveBeenCalledTimes(2);
    expect(invokeMock).toHaveBeenLastCalledWith({
      kind: 'blogEngagement',
      action: 'prompt_copy',
      slug: 'hanzi-147-practice',
    });
  });

  it('上報失敗時不寫入去重標記並安全回傳 false', async () => {
    invokeMock.mockRejectedValueOnce(new Error('network down'));
    expect(await recordBlogView('essay-146-grader')).toBe(false);

    invokeMock.mockResolvedValueOnce(true);
    expect(await recordBlogView('essay-146-grader')).toBe(true);
  });
});
