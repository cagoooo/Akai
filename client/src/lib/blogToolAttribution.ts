/** 僅追蹤本文關聯的工具詳情、直接連至該工具的網址或其子頁 */
export function matchesRelatedTool(
  href: string,
  origin: string,
  ids: number[],
  tools: { id: number; url: string }[],
): boolean {
  try {
    const link = new URL(href, origin);
    if (!['https:', 'http:'].includes(link.protocol)) return false;
    if (link.origin === origin) {
      const match = /^\/(?:Akai\/)?tool\/([1-9]\d*)\/?$/.exec(link.pathname);
      if (match && ids.includes(Number(match[1]))) return true;
    }
    return tools.some((tool) => {
      if (!ids.includes(tool.id) || !tool.url) return false;
      try {
        const target = new URL(tool.url, origin);
        if (target.origin !== link.origin) return false;
        const path = target.pathname.replace(/\/$/, '');
        if (link.pathname.replace(/\/$/, '') === path) return true;
        return !!path && link.pathname.startsWith(path + '/');
      } catch { return false; }
    });
  } catch { return false; }
}
