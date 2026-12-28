/** 僅上報分類及已公布的入口代號，不儲存完整來源網址、查詢參數或瀏覽器識別字串 */
const KNOWN_SOURCES = {
  chatgpt: 'ChatGPT', gemini: 'Gemini', claude: 'Claude', perplexity: 'Perplexity', copilot: 'Microsoft Copilot',
  google: 'Google 搜尋', bing: 'Bing 搜尋', other_search: '其他搜尋',
  facebook: 'Facebook', threads: 'Threads', line: 'LINE', other_social: '其他社群',
  school: '學校教育網站', email: '電子郵件', external: '其他外部網站', direct: '直接或未知', internal: '站內連結',
};
export const SOURCE_LABELS: Record<string, string> = { ...KNOWN_SOURCES, unknown: '舊版未分類' };
export type VisitSource = keyof typeof KNOWN_SOURCES;
export type VisitAttribution = {
  source: VisitSource;
  device: 'desktop' | 'mobile' | 'tablet';
  landing: string;
};

const DOMAINS: [VisitSource, string[]][] = [
  ['chatgpt', ['chatgpt.com', 'chat.openai.com']],
  ['gemini', ['gemini.google.com', 'bard.google.com']],
  ['claude', ['claude.ai']],
  ['perplexity', ['perplexity.ai']],
  ['copilot', ['copilot.microsoft.com', 'copilot.cloud.microsoft', 'm365.cloud.microsoft']],
  ['email', ['mail.google.com', 'gmail.com', 'mail.yahoo.com', 'outlook.com', 'outlook.office.com', 'outlook.live.com']],
  ['google', ['google.com', 'google.com.tw', 'google.co.jp', 'google.com.hk', 'google.co.uk', 'google.com.sg']],
  ['bing', ['bing.com']],
  ['other_search', ['search.yahoo.com', 'yahoo.com.tw', 'duckduckgo.com', 'baidu.com', 'ecosia.org', 'search.brave.com']],
  ['facebook', ['facebook.com', 'fb.com', 'fb.me']],
  ['threads', ['threads.net', 'threads.com']],
  ['line', ['line.me', 'liff.line.me', 'line-apps.com']],
  ['other_social', ['instagram.com', 'twitter.com', 't.co', 'x.com', 'youtube.com', 'youtu.be', 'linkedin.com']],
  ['school', ['edu.tw']],
];

function domainSource(host: string): VisitSource | undefined {
  return DOMAINS.find(([, domains]) =>
    domains.some((domain) => host === domain || host.endsWith('.' + domain)),
  )?.[0];
}

export function classifySource(referrer: string, ownHost: string, campaign?: string | null): VisitSource {
  let host = '';
  if (referrer) {
    try {
      const ref = new URL(referrer);
      if (ref.protocol === 'https:' || ref.protocol === 'http:') host = ref.hostname.toLowerCase().replace(/\.$/, '');
    } catch { /* 無效來源歸為未知 */ }
  }
  if (host && host !== ownHost) return domainSource(host) || 'external';
  // 部分外開瀏覽器省略 Referrer，僅辨識固定標記，不傳送原始 utm_source
  const tag = campaign?.trim().toLowerCase();
  if (tag) {
    const fromDomain = domainSource(tag);
    if (fromDomain) return fromDomain;
    if (['chatgpt', 'gemini', 'claude', 'perplexity', 'copilot', 'google', 'bing', 'facebook', 'threads', 'line', 'email'].includes(tag)) {
      return tag as VisitSource;
    }
  }
  return host ? 'internal' : 'direct';
}

export function legacyCategory(source: VisitSource) {
  if (['chatgpt', 'gemini', 'claude', 'perplexity', 'copilot'].includes(source)) return 'ai';
  if (['google', 'bing', 'other_search'].includes(source)) return 'search';
  if (['facebook', 'threads', 'line', 'other_social'].includes(source)) return 'social';
  if (source === 'school') return 'external';
  return source === 'internal' ? 'direct' : source;
}

export function taipeiDay(date = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit',
  }).format(date);
}

export function deviceClass(ua: string, touchPoints: number): VisitAttribution['device'] {
  if (/iPad|Tablet/i.test(ua) || (/Macintosh/i.test(ua) && touchPoints > 1) ||
      (/Android/i.test(ua) && !/Mobile/i.test(ua))) return 'tablet';
  return /Android|Mobile|iPhone|iPod|BlackBerry|Opera Mini/i.test(ua) ? 'mobile' : 'desktop';
}

export async function landingKey(path: string): Promise<string> {
  const route = path.replace(/^\/Akai(?=\/|$)/, '').replace(/^\/|\/$/g, '');
  if (!route || route === 'index.html') return 'home';
  if (['blog', 'geo', 'term-end', 'year', 'admin'].includes(route)) return route;
  const tool = /^tool\/([1-9]\d{0,2})$/.exec(route);
  if (tool && Number(tool[1]) <= 200) return 'tool:' + tool[1];
  const post = /^blog\/([a-z0-9-]{1,120})$/.exec(route);
  if (post) {
    const { POSTS_INDEX } = await import('@/blog/postsIndex');
    if (POSTS_INDEX.some(({ slug }) => slug === post[1])) return 'blog:' + post[1];
  }
  return 'other';
}

function redirectedEntry(entry: URL) {
  const redirect = entry.searchParams.get('redirect');
  return redirect?.startsWith('/Akai/') ? new URL(redirect, entry.origin) : entry;
}

export function isPrivateEntry(entry: URL) {
  return /^\/(?:Akai\/)?admin(?:\/|$)/i.test(redirectedEntry(entry).pathname);
}

/** 首次互動可能已變更 SPA 路由，優先採原始載入位置 */
export async function visitAttribution(): Promise<VisitAttribution> {
  let entry = redirectedEntry(new URL(window.location.href));
  try {
    const name = window.performance.getEntriesByType('navigation')[0]?.name;
    if (name && !isPrivateEntry(new URL(name))) entry = redirectedEntry(new URL(name));
  } catch { /* 舊裝置使用目前頁面 */ }
  return {
    source: classifySource(document.referrer, window.location.hostname, entry.searchParams.get('utm_source')),
    device: deviceClass(navigator.userAgent, navigator.maxTouchPoints),
    landing: await landingKey(entry.pathname).catch(() => 'other'),
  };
}
