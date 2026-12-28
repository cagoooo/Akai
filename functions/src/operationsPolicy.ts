import { OPERATIONS_SLUGS } from './operationsSlugs';

const SOURCE_GROUPS: Record<string, string> = {
  chatgpt: 'ai', claude: 'ai', gemini: 'ai', perplexity: 'ai', copilot: 'ai',
  google: 'search', bing: 'search', other_search: 'search',
  facebook: 'social', threads: 'social', line: 'social', other_social: 'social',
  school: 'external', email: 'email', external: 'external', direct: 'direct', internal: 'direct',
};

export function publishedSlug(slug: string): string {
  return OPERATIONS_SLUGS.has(slug) ? slug : 'other';
}

function landingKey(key: string) {
  if (['home', 'blog', 'admin', 'geo', 'term-end', 'year', 'other'].includes(key)) return key;
  const match = /^tool:([1-9]\d{0,2})$/.exec(key);
  if (match && Number(match[1]) <= 200) return key;
  if (key.startsWith('blog:') && OPERATIONS_SLUGS.has(key.slice(5))) return key;
  return 'other';
}

/** 只從固定分類及公開文章建立每日欄位，拒絕任意來源字串 */
export function normalizeVisit(raw: unknown) {
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
  const { source, device, landing } = raw as Record<string, unknown>;
  if (typeof source !== 'string' || !Object.prototype.hasOwnProperty.call(SOURCE_GROUPS, source)) return null;
  if (typeof device !== 'string' || !['desktop', 'mobile', 'tablet'].includes(device)) return null;
  if (typeof landing !== 'string') return null;
  return { source, device, landing: landingKey(landing), group: SOURCE_GROUPS[source] };
}
