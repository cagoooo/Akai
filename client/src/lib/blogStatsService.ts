/**
 * 部落格文章點閱數與 AI 開發提示詞複製次數統計服務。
 *
 * - 讀取：直接讀 Firestore `blogStats/{slug}`（firestore.rules 公開可讀、禁止 client 直寫）。
 * - 寫入：統一走 `recordPublicAnalytics` callable（kind: 'blogEngagement'），
 *         由後端 Admin SDK 驗證 slug、限流、去重並原子遞增。
 */
import { invokePublicAnalytics, TOKEN_UNAVAILABLE_CODE } from '@/lib/publicAnalyticsService';
import { taipeiDay } from './visitAttribution';

export interface BlogPostStats {
  views: number;
  promptCopies: number;
}

export const EMPTY_BLOG_POST_STATS: BlogPostStats = { views: 0, promptCopies: 0 };
export const BLOG_STATS_QUERY_KEY = ['blog-stats'] as const;
export const blogPostStatsQueryKey = (slug: string) => ['blog-stats', slug] as const;

const VIEW_DEDUP_PREFIX = 'akai_blog_view_v1:';
const PROMPT_COPY_DEDUP_PREFIX = 'akai_blog_prompt_copy_v1:';
const TOOL_CLICK_DEDUP_PREFIX = 'akai_blog_tool_click_v1:';
const pending = new Map<string, Promise<boolean>>();

function toNonNegativeInt(value: unknown): number {
  const num = Number(value);
  if (!Number.isFinite(num) || num < 0) return 0;
  return Math.floor(num);
}

export function normalizeBlogPostStats(raw: Record<string, unknown> | undefined): BlogPostStats {
  if (!raw) return { ...EMPTY_BLOG_POST_STATS };
  return {
    views: toNonNegativeInt(raw.views),
    promptCopies: toNonNegativeInt(raw.promptCopies),
  };
}

function hasSessionMarker(key: string): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.sessionStorage.getItem(key) === '1';
  } catch {
    return false;
  }
}

function setSessionMarker(key: string): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(key, '1');
  } catch {
    /* ignore */
  }
}

export async function fetchBlogPostStats(slug: string): Promise<BlogPostStats> {
  if (!slug) return { ...EMPTY_BLOG_POST_STATS };
  try {
    const [{ db }, { doc, getDoc }] = await Promise.all([
      import('@/lib/firebase'),
      import('firebase/firestore'),
    ]);
    if (!db) return { ...EMPTY_BLOG_POST_STATS };
    const snap = await getDoc(doc(db, 'blogStats', slug));
    if (!snap.exists()) return { ...EMPTY_BLOG_POST_STATS };
    return normalizeBlogPostStats(snap.data() as Record<string, unknown>);
  } catch {
    return { ...EMPTY_BLOG_POST_STATS };
  }
}

export async function fetchAllBlogStats(): Promise<Record<string, BlogPostStats>> {
  try {
    const [{ db }, { collection, getDocs }] = await Promise.all([
      import('@/lib/firebase'),
      import('firebase/firestore'),
    ]);
    if (!db) return {};
    const snap = await getDocs(collection(db, 'blogStats'));
    const map: Record<string, BlogPostStats> = {};
    snap.forEach((item) => {
      map[item.id] = normalizeBlogPostStats(item.data() as Record<string, unknown>);
    });
    return map;
  } catch {
    return {};
  }
}

async function sendEngagement(
  slug: string,
  action: 'view' | 'prompt_copy' | 'tool_click',
  dedupKey: string,
): Promise<boolean> {
  try {
    const recorded = await invokePublicAnalytics({
      kind: 'blogEngagement',
      action,
      slug,
    });
    if (recorded) {
      setSessionMarker(dedupKey);
    }
    return recorded;
  } catch (err) {
    if ((err as { code?: unknown } | null)?.code === TOKEN_UNAVAILABLE_CODE) {
      return false;
    }
    return false;
  }
}

async function recordBlogEngagement(
  slug: string,
  action: 'view' | 'prompt_copy' | 'tool_click',
  prefix: string,
): Promise<boolean> {
  const key = prefix + slug;
  if (!slug || hasSessionMarker(key) || pending.has(key)) return false;
  const request = sendEngagement(slug, action, key);
  pending.set(key, request);
  try {
    return await request;
  } finally {
    pending.delete(key);
  }
}

export function recordBlogView(slug: string): Promise<boolean> {
  return recordBlogEngagement(slug, 'view', VIEW_DEDUP_PREFIX + taipeiDay() + ':');
}

/** 同一分頁同日每篇最多計一次導流，快速點擊先等既有瀏覽成功 */
export async function recordBlogToolClick(slug: string): Promise<boolean> {
  const day = taipeiDay() + ':';
  const view = VIEW_DEDUP_PREFIX + day + slug;
  if (!hasSessionMarker(view)) {
    const ok = await (pending.get(view) ?? recordBlogView(slug));
    if (!ok) return false;
  }
  return recordBlogEngagement(slug, 'tool_click', TOOL_CLICK_DEDUP_PREFIX + day);
}

export function recordBlogPromptCopy(slug: string): Promise<boolean> {
  return recordBlogEngagement(slug, 'prompt_copy', PROMPT_COPY_DEDUP_PREFIX);
}
