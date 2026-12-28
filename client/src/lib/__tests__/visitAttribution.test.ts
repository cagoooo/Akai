import { describe, expect, it } from 'vitest';
import { classifySource, deviceClass, isPrivateEntry, landingKey, taipeiDay } from '../visitAttribution';
import { matchesRelatedTool } from '../blogToolAttribution';

describe('訪客來源', () => {
  it.each([
    ['chatgpt.com', 'chatgpt'], ['chat.openai.com', 'chatgpt'], ['Gemini.Google.com', 'gemini'],
    ['mail.google.com', 'email'], ['mail.yahoo.com', 'email'], ['www.google.com.tw', 'google'],
    ['t.co', 'other_social'], ['m.facebook.com', 'facebook'], ['threads.com', 'threads'],
    ['liff.line.me', 'line'], ['www.bing.com', 'bing'], ['www.perplexity.ai', 'perplexity'],
    ['claude.ai', 'claude'], ['copilot.microsoft.com', 'copilot'], ['notgoogle.com', 'external'],
    ['chatgpt.com.example.org', 'external'], ['not.co', 'external'], ['ours.example', 'internal'],
    ['www.smes.tyc.edu.tw', 'school'], ['edu.tw.example.org', 'external'], ['edu.tw', 'school'],
  ])('%s 應歸類為 %s', (domain, source) => {
    expect(classifySource('https://' + domain + '/?tracking=abc', 'ours.example')).toBe(source);
  });
  it('僅在來源缺失或站內轉址時採用識別出的固定標記', () => {
    expect(classifySource('', 'ours.example', 'chatgpt.com')).toBe('chatgpt');
    expect(classifySource('', 'ours.example', 'free text')).toBe('direct');
    expect(classifySource('https://bing.com', 'ours.example', 'chatgpt')).toBe('bing');
  });
  it('台灣跨日與 iPad 裝置辨識', () => {
    expect(taipeiDay(new Date('2026-12-27T16:01:00Z'))).toBe('2026-12-28');
    expect(deviceClass('iPad Mobile', 1)).toBe('tablet');
    expect(deviceClass('Macintosh Safari', 5)).toBe('tablet');
    expect(deviceClass('Android Mobile', 5)).toBe('mobile');
  });
  it('只記錄公開路徑', async () => {
    expect(isPrivateEntry(new URL('https://example.org/Akai/admin/'))).toBe(true);
    expect(isPrivateEntry(new URL('https://example.org/Akai/?redirect=%2FAkai%2Fadmin'))).toBe(true);
    expect(isPrivateEntry(new URL('https://example.org/Akai/'))).toBe(false);
    expect(await landingKey('/Akai/tool/116/')).toBe('tool:116');
    expect(await landingKey('/Akai/blog/comments-23-web-version/')).toBe('blog:comments-23-web-version');
    expect(await landingKey('/Akai/blog/not-a-published-post/')).toBe('other');
    expect(await landingKey('/Akai/custom/private')).toBe('other');
  });
  it('關聯工具卡和其獨立站可列入，其他文章、無關站點及相似前綴不可列入', () => {
    const isTool = (url: string) => matchesRelatedTool(url, 'https://cagoooo.github.io', [23], [{ id: 23, url: 'https://cagoooo.github.io/comments/' }]);
    expect(isTool('/Akai/tool/23/')).toBe(true);
    expect(isTool('/comments/examples/')).toBe(true);
    expect(isTool('/comments-more/')).toBe(false);
    expect(isTool('/Akai/tool/230')).toBe(false);
    expect(isTool('https://example.org/Akai/tool/23')).toBe(false);
  });
});
