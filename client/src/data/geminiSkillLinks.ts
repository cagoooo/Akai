/**
 * Google Gemini 官方「一鍵分享超連結」技能單一來源清單
 *
 * 規範依據：gemini-skill-share-link-ux
 * - 主流程採 Gemini 官方分享超連結，點一下自動跳轉加入（免下載 ZIP／SKILL.md、免上傳）
 * - 所有分享連結一律透過 safeGeminiSkillUrl() 白名單把關
 */

export const GEMINI_SKILL_SHARE_PREFIX = 'https://gemini.google.com/customize/skills/';

export interface GeminiSkillEntry {
  key: string;
  name: string;
  shortLabel: string;
  shareUrl: string;
  primaryToolId: number;
  companionToolIds: readonly number[];
  siteUrl: string;
  summary: string;
  triggerHint: string;
}

export function safeGeminiSkillUrl(url: string): string | null {
  if (typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed.startsWith(GEMINI_SKILL_SHARE_PREFIX)) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' || parsed.hostname !== 'gemini.google.com') return null;
    if (!parsed.pathname.startsWith('/customize/skills/')) return null;
    return parsed.href;
  } catch {
    return null;
  }
}

export const GEMINI_SKILLS: readonly GeminiSkillEntry[] = [
  {
    key: 'pagamo-gemini',
    name: 'PaGamO 閱讀題組 Gemini 技能',
    shortLabel: 'PaGamO 閱讀題組',
    shareUrl: 'https://gemini.google.com/customize/skills/d/13No5p6IcUo7m-9SW-Bw-U5rS6SoT0Z9b?usp=sharing',
    primaryToolId: 137,
    companionToolIds: [87],
    siteUrl: 'https://cagoooo.github.io/pagamo-gemini/',
    summary: '貼文章或課文照片產出 PIRLS 四層次閱讀題組與引導式解說，再貼進 #137 下載器一鍵轉 PaGamO 官方 Excel',
    triggerHint: '開新對話（勿開 Canvas）輸入 @ 呼叫技能並貼上文章',
  },
  {
    key: 'domain-meeting-go-skill',
    name: '領域共備GO Gemini 技能',
    shortLabel: '領域共備GO',
    shareUrl: 'https://gemini.google.com/customize/skills/d/1beXe1gDOwFzQVwGt4nx9jDYjpQWHrpWJ?usp=sharing',
    primaryToolId: 151,
    companionToolIds: [84],
    siteUrl: 'https://cagoooo.github.io/domain-meeting-go-skill/',
    summary: '依 6 種會議類別與 1～4 張照片產出專業描述與共備摘要，再貼到免費排版器匯出含簽到表的 Word／PDF',
    triggerHint: '開新對話輸入 @ 呼叫技能，附上共備照片與會議資訊',
  },
  {
    key: 'message-skill',
    name: '教師回覆小幫手 Gemini 技能',
    shortLabel: '教師回覆小幫手',
    shareUrl: 'https://gemini.google.com/customize/skills/d/1Oervgz90YsvHy4nuzpU2fdTIiMcVkmxD?usp=sharing',
    primaryToolId: 149,
    companionToolIds: [89],
    siteUrl: 'https://cagoooo.github.io/message-skill/',
    summary: '支援 12 種親師溝通情境、3 種長度 × 5 級語氣與 LINE 對話截圖辨識，並提供 4 鍵快捷微調草稿',
    triggerHint: '先遮蔽學生姓名與聯絡方式，開新對話輸入 @ 呼叫技能',
  },
  {
    key: 'photopoet-skill',
    name: '點亮詩意 Gemini 技能',
    shortLabel: '點亮詩意',
    shareUrl: 'https://gemini.google.com/customize/skills/d/1DblYo0hlMeVpPdi70m_J8qhm5FPMb_8L?usp=sharing',
    primaryToolId: 148,
    companionToolIds: [14, 91],
    siteUrl: 'https://cagoooo.github.io/photopoet-skill/',
    summary: '丟照片寫出 6 種詩風與早安長輩問候語，再搭配免費 7 版型本機圖卡排版器產出不寫錯字的精美圖卡',
    triggerHint: '開新對話輸入 @ 呼叫技能並附上照片，說「早安」直接寫問候語',
  },
  {
    key: 'prepare-skills',
    name: '教師備課技能包（十二年國教教案）',
    shortLabel: '教師備課技能包',
    shareUrl: 'https://gemini.google.com/customize/skills/d/1Thcg9oDOAMZp59oLLB5-q8fKVDT5A5Lj?usp=sharing',
    primaryToolId: 150,
    companionToolIds: [58],
    siteUrl: 'https://cagoooo.github.io/prepare-skills/',
    summary: '依年級、科目、單元與班級需求，在 Gemini 規劃含十二項架構、三階段時間分配、差異化與評量的教案草案',
    triggerHint: '開新對話輸入 @ 呼叫技能，告訴 Gemini 年級、科目、單元與節數',
  },
  {
    key: 'picture-master',
    name: '試卷出題配圖生成大師 Gemini 技能',
    shortLabel: '試卷出題配圖生成大師',
    shareUrl: 'https://gemini.google.com/customize/skills/d/1Y6RMi3jWTyYHw7pWmR7FhSbVfiLcJ39B?usp=sharing',
    primaryToolId: 99,
    companionToolIds: [],
    siteUrl: 'https://cagoooo.github.io/picture-master/',
    summary: '用自己 Gemini 帳號產出油印不糊黑的考卷純黑白線稿插圖，兼作低年級著色頁，省墨又清楚',
    triggerHint: '開新對話輸入 @ 呼叫技能，描述考題角色、場景與對話框文字',
  },
  {
    key: 'TieTu',
    name: 'TieTu 3D Q 版貼圖 Gemini 技能',
    shortLabel: 'TieTu 3D Q 版貼圖',
    shareUrl: 'https://gemini.google.com/customize/skills/d/1efhQCd4mo61olZifZQ-u3CBRZelpkeqX?usp=sharing',
    primaryToolId: 86,
    companionToolIds: [],
    siteUrl: 'https://cagoooo.github.io/TieTu/',
    summary: '用自己 Gemini 帳號免費畫出 4×6 共 24 張同人 Q 版貼圖表，再回 TieTu 本機自動切割、一鍵去背與打包 LINE 格式',
    triggerHint: '開新對話輸入 @ 呼叫技能或說「幫我做 LINE 貼圖」並附清晰正面照片',
  },
] as const;

export const GEMINI_SKILL_STEPS = [
  '點下方「一鍵加入 Gemini 技能」自動跳轉（免下載 ZIP／SKILL.md、免手動上傳）',
  '確認右上角 Google 帳號無誤後，按「加入／複製到我的技能」（想換帳號可改點複製連結貼到目標分頁）',
  '開啟 Gemini 新對話（請勿開啟 Canvas）並輸入 @ 呼叫技能即可開始使用',
] as const;

export function getGeminiSkillByToolId(toolId: number): GeminiSkillEntry | undefined {
  return GEMINI_SKILLS.find(
    (entry) => entry.primaryToolId === toolId || entry.companionToolIds.includes(toolId),
  );
}
