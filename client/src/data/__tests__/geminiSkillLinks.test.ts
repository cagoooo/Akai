import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  GEMINI_SKILLS,
  getGeminiSkillByToolId,
  safeGeminiSkillUrl,
} from '../geminiSkillLinks';

const ROOT = process.cwd();

const EXPECTED_SHARE_URLS: Record<string, { toolId: number; url: string }> = {
  'pagamo-gemini': {
    toolId: 137,
    url: 'https://gemini.google.com/customize/skills/d/13No5p6IcUo7m-9SW-Bw-U5rS6SoT0Z9b?usp=sharing',
  },
  'domain-meeting-go-skill': {
    toolId: 151,
    url: 'https://gemini.google.com/customize/skills/d/1beXe1gDOwFzQVwGt4nx9jDYjpQWHrpWJ?usp=sharing',
  },
  'message-skill': {
    toolId: 149,
    url: 'https://gemini.google.com/customize/skills/d/1Oervgz90YsvHy4nuzpU2fdTIiMcVkmxD?usp=sharing',
  },
  'photopoet-skill': {
    toolId: 148,
    url: 'https://gemini.google.com/customize/skills/d/1DblYo0hlMeVpPdi70m_J8qhm5FPMb_8L?usp=sharing',
  },
  'prepare-skills': {
    toolId: 150,
    url: 'https://gemini.google.com/customize/skills/d/1Thcg9oDOAMZp59oLLB5-q8fKVDT5A5Lj?usp=sharing',
  },
  'picture-master': {
    toolId: 99,
    url: 'https://gemini.google.com/customize/skills/d/1Y6RMi3jWTyYHw7pWmR7FhSbVfiLcJ39B?usp=sharing',
  },
  TieTu: {
    toolId: 86,
    url: 'https://gemini.google.com/customize/skills/d/1efhQCd4mo61olZifZQ-u3CBRZelpkeqX?usp=sharing',
  },
};

describe('Gemini 官方一鍵分享超連結單一來源與回歸鎖定', () => {
  it('完整鎖定 7 套官方分享超連結且逐字一致', () => {
    expect(GEMINI_SKILLS).toHaveLength(7);
    for (const [key, expected] of Object.entries(EXPECTED_SHARE_URLS)) {
      const entry = GEMINI_SKILLS.find((item) => item.key === key);
      expect(entry, `缺少技能 ${key}`).toBeDefined();
      expect(entry?.primaryToolId).toBe(expected.toolId);
      expect(entry?.shareUrl).toBe(expected.url);
      expect(safeGeminiSkillUrl(entry!.shareUrl)).toBe(expected.url);
      expect(getGeminiSkillByToolId(expected.toolId)?.shareUrl).toBe(expected.url);
    }
  });

  it('safeGeminiSkillUrl 只允許官方 gemini.google.com/customize/skills/ 網址', () => {
    expect(safeGeminiSkillUrl('javascript:alert(1)')).toBeNull();
    expect(safeGeminiSkillUrl('https://evil.example/customize/skills/d/abc')).toBeNull();
    expect(safeGeminiSkillUrl('http://gemini.google.com/customize/skills/d/abc')).toBeNull();
    expect(safeGeminiSkillUrl('https://gemini.google.com/app')).toBeNull();
  });

  it('雙胞胎工具詳情頁皆接入 GeminiSkillShareCard 並採原生超連結', () => {
    const bulletinSource = readFileSync(
      resolve(ROOT, 'client/src/pages/BulletinToolDetail.tsx'),
      'utf8',
    );
    const classicSource = readFileSync(
      resolve(ROOT, 'client/src/pages/ToolDetail.tsx'),
      'utf8',
    );
    const cardSource = readFileSync(
      resolve(ROOT, 'client/src/components/GeminiSkillShareCard.tsx'),
      'utf8',
    );

    expect(bulletinSource).toContain('<GeminiSkillShareCard toolId={tool.id} variant="bulletin" />');
    expect(classicSource).toContain('<GeminiSkillShareCard toolId={tool.id} variant="classic" />');
    expect(cardSource).toContain('target="_blank"');
    expect(cardSource).toContain('rel="noopener noreferrer"');
    expect(cardSource).not.toContain('window.open(');
    expect(cardSource).not.toContain('download=');
  });

  it('/ai-skills/ 專頁包含全部 7 條官方分享連結且移除舊下載上傳流程', () => {
    const html = readFileSync(resolve(ROOT, 'client/public/ai-skills/index.html'), 'utf8');
    for (const { url } of Object.values(EXPECTED_SHARE_URLS)) {
      expect(html).toContain(`href="${url}"`);
      expect(html).toContain(`data-copy="${url}"`);
    }
    expect(html).not.toMatch(/download="[^"]*(?:SKILL|\.zip)/i);
    expect(html).not.toContain('可下載的技能指令檔');
    expect(html).not.toContain('下載後貼進');
    expect(html).not.toContain('下載 #150');
    expect(html).not.toContain('下載 PaGamO 出題');
    expect(html).not.toContain('\u65b0\u660e');
  });

  it('tools.json 與對應教學長文均切換為官方一鍵分享超連結且無殘留舊下載上傳指引', () => {
    const tools = JSON.parse(
      readFileSync(resolve(ROOT, 'server/data/tools.json'), 'utf8'),
    ) as Array<{ id: number; description: string; detailedDescription?: string }>;

    for (const { toolId, url } of Object.values(EXPECTED_SHARE_URLS)) {
      const tool = tools.find((item) => item.id === toolId);
      expect(tool, `tools.json 找不到 #${toolId}`).toBeDefined();
      const combined = `${tool!.description}\n${tool!.detailedDescription ?? ''}`;
      expect(combined, `#${toolId} 缺少官方分享超連結`).toContain(url);
      expect(combined).not.toMatch(/photopoet-skill\.zip|message-skill\.zip|domain-meeting-report\.zip/i);
      expect(combined).not.toContain('Create（建立）→ Upload（上傳）');
      expect(combined).not.toContain('在網站下載 SKILL.md');
    }

    const blogBodyMap: Array<{ slug: string; url: string }> = [
      { slug: 'pagamo-gemini-skill-137-question-set-downloader', url: EXPECTED_SHARE_URLS['pagamo-gemini'].url },
      { slug: 'domain-meeting-go-gemini-skill-151-meeting-report', url: EXPECTED_SHARE_URLS['domain-meeting-go-skill'].url },
      { slug: 'message-gemini-skill-149-parent-reply', url: EXPECTED_SHARE_URLS['message-skill'].url },
      { slug: 'photopoet-gemini-skill-148-poem-card', url: EXPECTED_SHARE_URLS['photopoet-skill'].url },
      { slug: 'lesson-plan-gemini-skill-150', url: EXPECTED_SHARE_URLS['prepare-skills'].url },
      { slug: 'exam-illustration-99-ai-line-art-studio', url: EXPECTED_SHARE_URLS['picture-master'].url },
      { slug: 'tietu-86-chibi-sticker', url: EXPECTED_SHARE_URLS.TieTu.url },
    ];

    for (const { slug, url } of blogBodyMap) {
      const body = readFileSync(resolve(ROOT, `client/src/blog/bodies/${slug}.ts`), 'utf8');
      expect(body, `文章 ${slug} 缺少官方分享超連結`).toContain(url);
      expect(body).not.toMatch(/photopoet-skill\.zip|message-skill\.zip|domain-meeting-report\.zip/i);
      expect(body).not.toContain('Create（建立）→ Upload（上傳）');
      expect(body).not.toContain('按「下載技能檔 SKILL.md」');
    }
  });
});
