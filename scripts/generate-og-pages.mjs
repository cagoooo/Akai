/**
 * OG 頁面預渲染腳本
 * 為每個工具頁面生成獨立的 HTML 檔案，包含正確的 Open Graph 標籤
 * 讓社群平台爬蟲可以正確讀取分享預覽資訊
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 網站基礎 URL
const SITE_URL = 'https://cagoooo.github.io/Akai';
const AUTHOR_NAME = '阿凱老師';
const AUTHOR_URL = 'https://www.smes.tyc.edu.tw/modules/school/index.php?department_id=2&zone_id=0&page_id=2&content_id=11&type=news&from_op=all_news#a5';
const AKAI_REPO_URL = 'https://github.com/cagoooo/Akai';

// 搜尋引擎、社群預覽與 AI 爬蟲白名單：命中者不執行 SPA 重導，直接讀取靜態全文與結構化資料
const BOT_UA_PATTERN = 'facebookexternalhit|Facebot|Twitterbot|LinkedInBot|WhatsApp|TelegramBot|Slackbot|Discordbot|Pinterest|Googlebot|bingbot|YandexBot|DuckDuckBot|LineBot|Line-Networking|GPTBot|OAI-SearchBot|ChatGPT-User|ClaudeBot|Claude-Web|anthropic-ai|PerplexityBot|Perplexity-User|Google-Extended|Applebot|Applebot-Extended|CCBot|Bytespider';

const CATEGORY_LABELS = {
  communication: '親師溝通',
  teaching: '教學設計',
  language: '語言學習',
  reading: '閱讀理解',
  utilities: '實用工具',
  games: '趣味遊戲',
  interactive: '即時互動',
};

/**
 * 六大專題工具箱（Hub-and-Spoke 雙向內連）
 * 讓 161 個工具靜態頁與 100+ 篇部落格長文都把站內權重回傳給最對應的主題專頁與 /geo/。
 */
const TOPIC_HUBS = [
  {
    slug: 'school-admin',
    path: '/Akai/school-admin/',
    emoji: '🏫',
    title: '台灣學校行政減量與開學工具箱',
    summary: '公文自動填入、教育雲更新、名單校對、本土語配對、段考篩選、動支單、報修、課程計畫預審與校網無障礙 AA',
    toolIds: new Set([2, 15, 24, 40, 46, 48, 51, 53, 72, 73, 78, 80, 82, 83, 84, 88, 95, 104, 107, 109, 113, 114, 116, 117, 123, 129, 134, 135, 141, 144, 156, 157]),
    categories: [],
    keywords: /公文|行政|教育雲|OpenID|名單校對|本土語|期中考|動支|黏存單|報修|課程計畫|無障礙|校網|盤點|調代課|預約|會議紀錄/i,
  },
  {
    slug: 'classroom-management',
    path: '/Akai/classroom-management/',
    emoji: '📚',
    title: '國小班級經營與親師溝通工具箱',
    summary: '班級小管家、32合1教室小幫手、親師回覆 Pro、AI 評語、兒童照片打碼、肖像同意書、輔導紀錄與 QR 即時投票',
    toolIds: new Set([1, 3, 7, 10, 11, 16, 17, 18, 23, 42, 45, 47, 54, 59, 62, 74, 89, 93, 96, 98, 128, 132, 138, 149]),
    categories: ['communication', 'interactive'],
    keywords: /班級|導師|親師|家長|評語|肖像|打碼|臉部|輔導|投票|抽籤|聯絡簿|文字雲|教室小幫手/i,
  },
  {
    slug: 'math-science',
    path: '/Akai/math-science/',
    emoji: '🔬',
    title: '國小數學心算、自然閱讀與跨領域遊戲專區',
    summary: '撈金魚九九乘法、萌獸數學道館、走讀魚鄉 3D、能源知識王、SDGs 永續、海洋小偵探、字戰星河與簡譜節奏',
    toolIds: new Set([6, 26, 29, 44, 64, 101, 102, 108, 112, 115, 118, 119, 120, 121, 126, 139, 143, 145, 152, 153, 154]),
    categories: ['games'],
    keywords: /數學|九九乘法|加減|心算|能源|SDGs|海洋|走讀|紙雕|Minecraft|簡譜|節奏|字戰星河|太陽系|3D/i,
  },
  {
    slug: 'language-contest',
    path: '/Akai/language-contest/',
    emoji: '📝',
    title: '語文競賽免費練習工具箱',
    summary: '國語・客語五大腔調・台語字音字形三部曲、國語演說 Pro、生字筆順田字格練習卷與成語填空',
    toolIds: new Set([25, 43, 67, 71, 77, 79, 122, 146, 147, 159, 161, 162]),
    categories: ['language'],
    keywords: /字音字形|語文競賽|客語|台語|臺羅|國語演說|生字|筆順|田字格|成語|作文|英語單字/i,
  },
  {
    slug: 'ai-skills',
    path: '/Akai/ai-skills/',
    emoji: '🤖',
    title: '教師 AI 備課與 Gemini Skills 懶人包',
    summary: 'Meta Muse 80 情境指令組合器與 7 套官方一鍵分享加入的 Gemini 技能（PaGamO、教案、親師回覆、領域共備、試卷配圖、點亮詩意、3D Q 版貼圖）',
    toolIds: new Set([4, 8, 12, 13, 14, 58, 65, 66, 84, 86, 87, 89, 90, 91, 92, 99, 103, 105, 124, 127, 133, 136, 137, 142, 146, 148, 149, 150, 151, 155, 160]),
    categories: ['teaching', 'reading'],
    keywords: /Gemini|Skill|技能包|Muse|提示詞|教案|PIRLS|PaGamO|AI 備課|共備|試卷生圖|TieTu|Chrome 商店/i,
  },
  {
    slug: 'typing-games',
    path: '/Akai/typing-games/',
    emoji: '⌨️',
    title: '國小免費中打、英打與注音練習遊戲總整理',
    summary: 'ㄅㄆㄇ 注音大挑戰、英打指法互動遊戲、中文注音打字 Pro、成語填空與資訊科技教學駕駛艙',
    toolIds: new Set([20, 21, 22, 55, 61, 70, 71, 81]),
    categories: [],
    keywords: /打字|中打|英打|ㄅㄆㄇ|注音|指法|駕駛艙/i,
  },
];

function resolveTopicHubs(tools = [], extraText = '') {
  const matched = [];
  const seen = new Set();
  const addHub = (hub) => {
    if (!hub || seen.has(hub.slug)) return;
    seen.add(hub.slug);
    matched.push(hub);
  };

  for (const tool of tools) {
    for (const hub of TOPIC_HUBS) {
      if (hub.toolIds.has(tool.id)) addHub(hub);
    }
  }

  if (!matched.length && extraText) {
    for (const hub of TOPIC_HUBS) {
      if (hub.keywords.test(extraText)) addHub(hub);
    }
  }

  if (!matched.length) {
    for (const tool of tools) {
      for (const hub of TOPIC_HUBS) {
        if (hub.categories.includes(tool.category)) addHub(hub);
      }
    }
  }

  if (!matched.length) {
    addHub(TOPIC_HUBS[0]);
    addHub(TOPIC_HUBS[1]);
  }

  return matched.slice(0, 3);
}

function renderTopicHubSection(tools = [], extraText = '') {
  const hubs = resolveTopicHubs(tools, extraText);
  const items = hubs.map(
    (hub) =>
      `<li><a href="${hub.path}"><strong>${hub.emoji} ${escapeHtml(hub.title)}</strong></a>：${escapeHtml(hub.summary)}</li>`
  ).join('\n      ');
  return `<section class="topic-hubs">
    <h2>🧭 所屬專題工具箱與延伸閱讀</h2>
    <ul>
      ${items}
      <li><a href="/Akai/year/"><strong>📅 教師全年工具箱</strong></a> · <a href="/Akai/term-end/"><strong>🗂️ 教師期末工作箱</strong></a> · <a href="/Akai/geo/"><strong>🗺️ 教師情境總導覽</strong></a></li>
    </ul>
  </section>`;
}

function renderAllTopicHubsNav() {
  const items = TOPIC_HUBS.map(
    (hub) => `<li><a href="${hub.path}"><strong>${hub.emoji} ${escapeHtml(hub.title)}</strong></a>：${escapeHtml(hub.summary)}</li>`
  ).join('\n      ');
  return `<section class="topic-hubs">
    <h2>🧰 六大專題工具箱</h2>
    <ul>
      ${items}
    </ul>
  </section>`;
}

function getHomeOgImageUrl() {
  try {
    const statsPath = path.resolve(__dirname, '../client/public/api/site-stats.json');
    if (fs.existsSync(statsPath)) {
      const s = JSON.parse(fs.readFileSync(statsPath, 'utf-8'));
      if (s.ogImageAbsolute) return s.ogImageAbsolute;
    }
  } catch { /* fallback */ }
  return `${SITE_URL}/apple-touch-icon.png`;
}

function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function loadToolFaqs() {
  try {
    const p = path.resolve(__dirname, '../client/src/data/toolFaqs.json');
    if (fs.existsSync(p)) return JSON.parse(fs.readFileSync(p, 'utf-8'));
  } catch { /* fallback */ }
  return {};
}

const TOOL_FAQS = loadToolFaqs();

/** 工具對應的官方教學／研習影片（產出 VideoObject Schema，供工具頁與對應部落格長文共用） */
const SMES_PUBLISHER = {
  '@type': 'EducationalOrganization',
  name: '桃園市龍潭區石門國民小學',
  url: 'https://www.smes.tyc.edu.tw/',
};

const PIRLS_EXTENSION_VIDEO = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: 'PIRLS 閱讀題組小幫手｜Chrome 擴充套件完整教學：好文章一鍵變題組、送進 PaGamO 題庫',
  description:
    '示範如何安裝並使用 PIRLS 閱讀題組小幫手 Chrome 擴充功能，從網頁截圖、全文或反白文字產出 PIRLS 四層次閱讀理解題組，老師審題後一鍵匯入 PaGamO 教師後台。',
  thumbnailUrl: 'https://i.ytimg.com/vi/Pn3XxfHRySw/maxresdefault.jpg',
  uploadDate: '2026-11-10T22:38:48+08:00',
  duration: 'PT4M44S',
  inLanguage: 'zh-TW',
  contentUrl: 'https://www.youtube.com/watch?v=Pn3XxfHRySw',
  embedUrl: 'https://www.youtube.com/embed/Pn3XxfHRySw',
  publisher: SMES_PUBLISHER,
  hasPart: [
    {
      '@type': 'Clip',
      name: '從 Chrome 商店安裝並設定 Gemini 金鑰',
      startOffset: 26,
      endOffset: 102,
      url: 'https://www.youtube.com/watch?v=Pn3XxfHRySw&t=26s',
    },
    {
      '@type': 'Clip',
      name: '帶入文章、出題檢查與一鍵送進 PaGamO 題庫',
      startOffset: 102,
      endOffset: 247,
      url: 'https://www.youtube.com/watch?v=Pn3XxfHRySw&t=102s',
    },
  ],
};

const CURRICULUM_REVIEW_VIDEO = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: '課程計畫智慧審查工具｜使用及管理手冊導讀（桃園市115年度AI好幫手入選作品）',
  description:
    '完整導讀桃園市 115 年度 AI 好幫手入選作品「課程計畫智慧審查工具」，示範 Gemini 金鑰設定、產生合規課程計畫草稿、上傳 PDF 審查與各校自行部署維護。',
  thumbnailUrl: 'https://i.ytimg.com/vi/O7UB2RW_0I8/maxresdefault.jpg',
  uploadDate: '2026-12-19T07:01:16+08:00',
  duration: 'PT7M50S',
  inLanguage: 'zh-TW',
  contentUrl: 'https://www.youtube.com/watch?v=O7UB2RW_0I8',
  embedUrl: 'https://www.youtube.com/embed/O7UB2RW_0I8',
  publisher: SMES_PUBLISHER,
};

const TOOL_VIDEO_SCHEMAS = {
  10: {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: '班級小管家 5 分鐘上手教學｜加扣分、班級寵物、抽籤分組、聯絡簿、雲端同步｜石門國小',
    description:
      '5 分鐘完整示範阿凱老師「班級小管家」所有核心功能：建立學生名單、課堂加扣分、30 種班級寵物與金幣商店、抽籤分組、大時鐘計時器、聯絡簿作業檢查、安靜挑戰與 Google 雲端同步。',
    thumbnailUrl: 'https://i.ytimg.com/vi/_e-KferUFns/maxresdefault.jpg',
    uploadDate: '2026-11-08T11:15:19+08:00',
    duration: 'PT4M12S',
    inLanguage: 'zh-TW',
    contentUrl: 'https://www.youtube.com/watch?v=_e-KferUFns',
    embedUrl: 'https://www.youtube.com/embed/_e-KferUFns',
    publisher: SMES_PUBLISHER,
    hasPart: [
      {
        '@type': 'Clip',
        name: '建立名單、加扣分與班級寵物商店',
        startOffset: 44,
        endOffset: 117,
        url: 'https://www.youtube.com/watch?v=_e-KferUFns&t=44s',
      },
      {
        '@type': 'Clip',
        name: '抽籤分組、計時器、聯絡簿與雲端同步',
        startOffset: 117,
        endOffset: 233,
        url: 'https://www.youtube.com/watch?v=_e-KferUFns&t=117s',
      },
    ],
  },
  78: CURRICULUM_REVIEW_VIDEO,
  87: PIRLS_EXTENSION_VIDEO,
  88: CURRICULUM_REVIEW_VIDEO,
  128: [
    {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: '地震來了第一步？石門・心晴校園新任務：地震防災＋雨天青蛙｜石門國小',
      description:
        '介紹石門・心晴校園 3D 網頁遊戲新增的「地震防災小尖兵」與「雨天青蛙小觀察員」兩項生命教育與防災闖關任務。',
      thumbnailUrl: 'https://i.ytimg.com/vi/fru2VhpihMI/maxresdefault.jpg',
      uploadDate: '2026-11-27T17:03:30+08:00',
      duration: 'PT1M49S',
      inLanguage: 'zh-TW',
      contentUrl: 'https://www.youtube.com/watch?v=fru2VhpihMI',
      embedUrl: 'https://www.youtube.com/embed/fru2VhpihMI',
      publisher: SMES_PUBLISHER,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: '晚上的石門長什麼樣子？石門・心晴校園 3D 校園遊戲 #Shorts',
      description:
        '42 秒帶看方塊版石門國小 3D 校園遊戲，體驗 SEL 社會情緒學習任務、MBTI 性格卡與隨台灣時間變化的星空夜晚校園。',
      thumbnailUrl: 'https://i.ytimg.com/vi/mtRFLc7sz5s/hqdefault.jpg',
      uploadDate: '2026-11-05T12:31:55+08:00',
      duration: 'PT42S',
      inLanguage: 'zh-TW',
      contentUrl: 'https://www.youtube.com/watch?v=mtRFLc7sz5s',
      embedUrl: 'https://www.youtube.com/embed/mtRFLc7sz5s',
      publisher: SMES_PUBLISHER,
    },
  ],
  136: PIRLS_EXTENSION_VIDEO,
  137: {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: 'PaGamO 題組下載器完整教學｜Gemini 出題，一鍵變成 PaGamO 題組 Excel',
    description:
      '一步一步示範如何安裝 Gemini 技能、貼上文章自動產出閱讀題組，並在瀏覽器純本機轉換成 PaGamO 官方匯入 Excel 檔。',
    thumbnailUrl: 'https://i.ytimg.com/vi/VPUuUjXlqLw/maxresdefault.jpg',
    uploadDate: '2026-11-20T18:06:23+08:00',
    duration: 'PT2M57S',
    inLanguage: 'zh-TW',
    contentUrl: 'https://www.youtube.com/watch?v=VPUuUjXlqLw',
    embedUrl: 'https://www.youtube.com/embed/VPUuUjXlqLw',
    publisher: SMES_PUBLISHER,
  },
  155: {
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: 'Muse 入門實作研習｜讓 AI 助理幫老師跑腿｜石門國小教師研習紀錄',
    description:
      '2026 年 12 月 16 日桃園市龍潭區石門國民小學教師研習完整紀錄：認識 Meta Muse AI 助理、下載註冊與兌換邀請碼、目標／範圍／格式／限制下指令公式、46:24 實作指令組合器、Chrome 擴充外掛與安全界線。',
    thumbnailUrl: 'https://i.ytimg.com/vi/BM9z1edWZiE/maxresdefault.jpg',
    uploadDate: '2026-12-16T13:32:22+08:00',
    duration: 'PT1H27M45S',
    inLanguage: 'zh-TW',
    contentUrl: 'https://www.youtube.com/watch?v=BM9z1edWZiE',
    embedUrl: 'https://www.youtube.com/embed/BM9z1edWZiE',
    publisher: {
      '@type': 'EducationalOrganization',
      name: '桃園市龍潭區石門國民小學',
      url: 'https://www.smes.tyc.edu.tw/',
    },
    hasPart: [
      {
        '@type': 'Clip',
        name: '下指令公式：目標、範圍、格式、限制',
        startOffset: 2657,
        endOffset: 2784,
        url: 'https://www.youtube.com/watch?v=BM9z1edWZiE&t=2657s',
      },
      {
        '@type': 'Clip',
        name: '實作：用指令組合器拼出提示詞',
        startOffset: 2784,
        endOffset: 3048,
        url: 'https://www.youtube.com/watch?v=BM9z1edWZiE&t=2784s',
      },
      {
        '@type': 'Clip',
        name: '安全界線：關掉 AI 模型訓練',
        startOffset: 5032,
        endOffset: 5217,
        url: 'https://www.youtube.com/watch?v=BM9z1edWZiE&t=5032s',
      },
    ],
  },
  156: [
    {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: '公文自動填入小幫手｜桃園各校通用・5 步驟完整使用教學（一鍵簽辦／歸檔／送校網）',
      description:
        '帶桃園市各校行政組長從安裝到上手「公文自動填入小幫手」Chrome 擴充功能，示範一鍵簽辦、決行存查歸檔與無障礙送校網公告。',
      thumbnailUrl: 'https://i.ytimg.com/vi/HjLUcOu5ylQ/maxresdefault.jpg',
      uploadDate: '2026-12-18T12:41:39+08:00',
      duration: 'PT4M37S',
      inLanguage: 'zh-TW',
      contentUrl: 'https://www.youtube.com/watch?v=HjLUcOu5ylQ',
      embedUrl: 'https://www.youtube.com/embed/HjLUcOu5ylQ',
      publisher: {
        '@type': 'EducationalOrganization',
        name: '桃園市龍潭區石門國民小學',
        url: 'https://www.smes.tyc.edu.tw/',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: '公文小幫手第二彈｜六個更省時的新功能（批次歸檔・主任會辦・一鍵轉寄・到期提醒）',
      description:
        '介紹公文自動填入小幫手六個省時新功能：決行批次歸檔核對、處室主任會辦與核稿意見、純本機一鍵轉寄附件與限辦日期提醒。',
      thumbnailUrl: 'https://i.ytimg.com/vi/OOhAHfDaQBc/maxresdefault.jpg',
      uploadDate: '2026-12-25T10:12:23+08:00',
      duration: 'PT4M13S',
      inLanguage: 'zh-TW',
      contentUrl: 'https://www.youtube.com/watch?v=OOhAHfDaQBc',
      embedUrl: 'https://www.youtube.com/embed/OOhAHfDaQBc',
      publisher: {
        '@type': 'EducationalOrganization',
        name: '桃園市龍潭區石門國民小學',
        url: 'https://www.smes.tyc.edu.tw/',
      },
    },
  ],
};

function renderVideoSchemas(schemaOrList) {
  if (!schemaOrList) return '';
  const list = Array.isArray(schemaOrList) ? schemaOrList : [schemaOrList];
  return list
    .map((item) => `<script type="application/ld+json">\n  ${JSON.stringify(item)}\n  </script>`)
    .join('\n  ');
}

function stripInlineMarkdown(text) {
  return String(text || '')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** 從文章可見的「## ...常見問題」段落擷取 ### 問答，確保 FAQPage 與頁面內文 1:1 對齊 */
function extractMarkdownFaqs(body) {
  if (!body) return [];
  const lines = String(body).replace(/\r\n/g, '\n').split('\n');
  let inFaq = false;
  let currentQ = null;
  let answerLines = [];
  const items = [];
  const flush = () => {
    if (!currentQ) return;
    const ans = stripInlineMarkdown(answerLines.join(' '));
    if (ans) items.push({ question: stripInlineMarkdown(currentQ), answer: ans });
    currentQ = null;
    answerLines = [];
  };
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (/^##\s+/.test(line)) {
      flush();
      inFaq = /常見問題|FAQ/i.test(line);
      continue;
    }
    if (!inFaq) continue;
    const h3 = line.match(/^###\s+(.+)$/);
    if (h3) {
      flush();
      currentQ = h3[1].replace(/^Q[：:]\s*/i, '').trim();
      continue;
    }
    if (currentQ && line && !/^---+$/.test(line)) {
      answerLines.push(line.replace(/^[-*]\s+/, ''));
    }
  }
  flush();
  return items;
}

function faqPageSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

function renderFaqSection(items) {
  if (!items?.length) return '';
  return `<section class="faq">
    <h2>💬 老師常見問題（FAQ）</h2>
    ${items.map((item) => `<details open><summary><strong>Q：${escapeHtml(item.question)}</strong></summary><p>${escapeHtml(item.answer)}</p></details>`).join('\n    ')}
  </section>`;
}

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/** 工具網址對應的 GitHub repo（與 client/src/blog/agentPrompt.ts 的 toolRepoUrl 相同規則）。 */
function toolRepoUrl(toolUrl) {
  // 內含師生照片與影片，不開放下載改作（#158）
  if (/^https:\/\/cagoooo\.github\.io\/smes-christmas-2026(?:[/?#]|$)/.test(String(toolUrl || ''))) return null;
  if (/^https:\/\/cagoooo\.github\.io\/Akai\/chshs-exchange-2026(?:[/?#]|$)/.test(String(toolUrl || ''))) {
    return 'https://github.com/cagoooo/Akai/tree/main/client/public/chshs-exchange-2026';
  }
  const match = String(toolUrl || '').match(/^https:\/\/cagoooo\.github\.io\/([A-Za-z0-9._-]+)(?:[/?#]|$)/);
  return match ? `https://github.com/cagoooo/${match[1]}` : null;
}

/** 站內工具（例如 /Akai/tool/100）補成完整網址。 */
function absoluteUrl(url) {
  const abs = /^https?:\/\//.test(url) ? url : `https://cagoooo.github.io${url.startsWith('/') ? '' : '/'}${url}`;
  // #100 這類站內工具的網址就是工具介紹頁，同樣補結尾斜線
  return abs.replace(/^(https:\/\/cagoooo\.github\.io\/Akai\/tool\/\d+)(?=$|[?#])/, '$1/');
}

/** 站內相對路徑（/tool/6、/blog/xxx/）補上 /Akai，否則會指到 cagoooo.github.io/tool/6。 */
function withBase(href) {
  if (href && /^https:\/\/cagoooo\.github\.io\/Akai\/tool\/\d+(?=$|[?#])/.test(href)) return absoluteUrl(href);
  if (!href || !href.startsWith('/') || href.startsWith('//')) return href;
  const based = href.startsWith('/Akai/') ? href : `/Akai${href}`;
  // 工具介紹頁一律用結尾斜線，與 sitemap、canonical 一致；
  // 少了斜線 GitHub Pages 會先 301 轉址，搜尋引擎也會把它當成另一個網址來檢索。
  return based.replace(/^(\/Akai\/tool\/\d+)(?=$|[?#])/, '$1/');
}

/**
 * Markdown → 靜態 HTML，用與網站相同的 react-markdown + remark-gfm + rehype-raw，
 * 讓搜尋引擎與 AI 爬蟲讀到的內文與讀者在網站上看到的一致。
 */
function renderMarkdown(markdown) {
  if (!markdown) return '';
  return renderToStaticMarkup(createElement(ReactMarkdown, {
    remarkPlugins: [remarkGfm],
    rehypePlugins: [rehypeRaw],
    components: {
      a: ({ href, children, node, ...rest }) => createElement('a', { ...rest, href: withBase(href) }, children),
      img: ({ src, node, ...rest }) => createElement('img', { ...rest, src: withBase(src), loading: 'lazy' }),
    },
  }, markdown));
}

/** 爬蟲版頁面共用的閱讀樣式（公佈欄色系，手機與電腦都好讀）。 */
const READABLE_PAGE_CSS = `body{font-family:'Noto Sans TC','PingFang TC','Microsoft JhengHei',-apple-system,sans-serif;margin:0;background:#c99a6c;color:#1a1a1a;line-height:1.8}
main{max-width:820px;margin:24px auto;padding:28px 32px;background:#fffdf5;border:2.5px solid #1a1a1a;border-radius:8px;box-shadow:6px 6px 0 rgba(0,0,0,.22)}
h1{font-size:28px;line-height:1.4;margin:0 0 12px;font-weight:900}h2{font-size:22px;margin:32px 0 10px;border-bottom:2px solid #ea8a3e;padding-bottom:4px}h3{font-size:18px;margin:24px 0 8px}
a{color:#b4520f}img{max-width:100%;height:auto}table{border-collapse:collapse;width:100%;display:block;overflow-x:auto}th,td{border:1px solid #c9b48f;padding:6px 10px;text-align:left}
pre{background:#1f2430;color:#f5f5f5;padding:14px;border-radius:6px;overflow-x:auto}code{font-family:Consolas,monospace}
.meta{color:#5a4a30;font-size:14px}.lead{font-size:17px;color:#4a3a20}.actions a{display:inline-block;margin:6px 8px 6px 0;padding:10px 18px;background:#ea8a3e;color:#fff;text-decoration:none;border:2.5px solid #1a1a1a;border-radius:10px;font-weight:900;box-shadow:3px 3px 0 rgba(0,0,0,.35)}
.actions a.secondary{background:#fff27a;color:#1a1a1a}.source{margin-top:36px;padding:16px 20px;background:#fff8d6;border:2px dashed #b4520f;border-radius:8px}
.topic-hubs{margin-top:28px;padding:16px 20px;background:#eef6ff;border:2px solid #2b6cb0;border-radius:10px}.topic-hubs h2{margin-top:0;color:#1e3a8a}.topic-hubs ul{margin:8px 0 0;padding-left:20px}.topic-hubs li{margin:6px 0}
footer{max-width:820px;margin:0 auto 32px;padding:0 16px;text-align:center;font-size:13px;color:#1a1a1a}
@media (max-width:600px){main{margin:12px;padding:18px 16px}h1{font-size:23px}}`;

/** 「開源原始碼與改造」區塊：工具介紹頁、線上使用、原始碼連結（爬蟲與讀者都看得到）。 */
function openSourceSection(tools) {
  if (!tools.length) return '';
  const items = tools.map((tool) => {
    const repo = toolRepoUrl(tool.url);
    return `<li><strong>#${tool.id} ${escapeHtml(tool.title)}</strong>：<a href="/Akai/tool/${tool.id}/">工具介紹頁</a> · <a href="${escapeHtml(absoluteUrl(tool.url))}" rel="noopener">線上使用</a> · ${repo
      ? `<a href="${repo}" rel="noopener">開源原始碼（GitHub）</a>`
      : `沒有獨立的原始碼庫，可參考<a href="${AKAI_REPO_URL}" rel="noopener">工具集總 repo</a>`}</li>`;
  }).join('\n      ');
  return `<section class="source">
    <h2>開源原始碼：參考這個工具做出你的版本</h2>
    <p>阿凱老師大部分的教育工具都在 GitHub 公開原始碼，歡迎老師、學生與開發者參考改造成適合自己情境的版本。文章頁左下角的「複製 AI 開發提示詞」可把工具資料與原始碼連結一次交給 ChatGPT、Claude、Gemini 等 AI 助手。</p>
    <ul>
      ${items}
    </ul>
  </section>`;
}

/** SoftwareSourceCode 結構化資料（codeRepository 讓搜尋引擎知道原始碼在哪）。 */
function sourceCodeSchema(tool) {
  const repo = toolRepoUrl(tool.url);
  if (!repo) return null;
  return {
    '@type': 'SoftwareSourceCode',
    '@id': `${repo}#code`,
    name: `${tool.title} 原始碼`,
    codeRepository: repo,
    url: repo,
    author: { '@id': `${SITE_URL}/#akai` },
    targetProduct: { '@id': `${SITE_URL}/tool/${tool.id}/#software` },
  };
}

// 從 tools.json 提取工具資料
function extractToolsFromJson() {
  const dataPath = path.resolve(__dirname, '../client/public/api/tools.json');
  try {
    const content = fs.readFileSync(dataPath, 'utf-8');
    const tools = JSON.parse(content);
    return tools;
  } catch (error) {
    console.error('讀取 tools.json 發生錯誤:', error);
    return [];
  }
}

/**
 * 生成工具頁面 HTML
 */
function generateToolPageHtml(tool, relatedPosts = []) {
  const pageUrl = `${SITE_URL}/tool/${tool.id}/`;
  const repo = toolRepoUrl(tool.url);
  const codeSchema = sourceCodeSchema(tool);
  const faqs = TOOL_FAQS[String(tool.id)] || [];

  // 優先用 ogPreviewUrl（1200×630 設計過的社群分享圖）
  // 沒有才 fallback 到 previewUrl（1024×1024 卡片預覽截圖）
  // 都沒有才用 apple-touch-icon.png
  const ogPath = tool.ogPreviewUrl || tool.previewUrl;
  const imageUrl = ogPath
    ? `${SITE_URL}${ogPath.startsWith('/') ? '' : '/'}${ogPath}`
    : `${SITE_URL}/apple-touch-icon.png`;
  const isUnifiedOg = !!tool.ogPreviewUrl;
  const imgWidth = isUnifiedOg ? 1200 : 1024;
  const imgHeight = isUnifiedOg ? 630 : 1024;

  const fullTitle = `${tool.seoTitle || tool.title} - 阿凱老師教育工具`;

  return `<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  
  <!-- Primary Meta Tags -->
  <title>${fullTitle}</title>
  <meta name="title" content="${fullTitle}">
  <meta name="description" content="${tool.description}">
  <meta name="author" content="${AUTHOR_NAME}">
  <meta name="keywords" content="教育工具,${tool.title},阿凱老師,教育科技">
  
  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website">
  <meta property="og:url" content="${pageUrl}">
  <meta property="og:title" content="${fullTitle}">
  <meta property="og:description" content="${tool.description}">
  <meta property="og:image" content="${imageUrl}">
  <meta property="og:image:width" content="${imgWidth}">
  <meta property="og:image:height" content="${imgHeight}">
  <meta property="og:site_name" content="教育科技創新專區">
  <meta property="og:locale" content="zh_TW">
  
  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:url" content="${pageUrl}">
  <meta name="twitter:title" content="${fullTitle}">
  <meta name="twitter:description" content="${tool.description}">
  <meta name="twitter:image" content="${imageUrl}">
  <meta name="twitter:image:alt" content="${tool.title} 預覽圖">
  
  <!-- LINE -->
  <meta property="og:image:secure_url" content="${imageUrl}">

  <!-- Robots：v3.6.89 起，本頁不只是社群 OG landing，也作為搜尋引擎與 AI 爬蟲
       可索引的站內工具摘要頁。一般使用者仍會被 JS redirect 到 SPA 體驗；
       Googlebot / Bingbot / 社群爬蟲會停留讀取 meta 與 JSON-LD。-->
  <meta name="robots" content="index, follow">

  <!-- Canonical & Hreflang -->
  <link rel="canonical" href="${pageUrl}">
  <link rel="alternate" hreflang="zh-TW" href="${pageUrl}">

  <!-- Schema.org SoftwareApplication — Google rich snippets / 富片段 -->
  <script type="application/ld+json">
  ${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    '@id': `${pageUrl}#software`,
    name: tool.title,
    description: tool.description,
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web Browser',
    url: pageUrl,
    sameAs: tool.url,
    image: imageUrl,
    educationalUse: ['teaching', 'classroom activity', 'elementary education'],
    audience: {
      '@type': 'EducationalAudience',
      educationalRole: 'teacher',
    },
    author: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#akai`,
      name: AUTHOR_NAME,
      url: AUTHOR_URL,
      affiliation: {
        '@type': 'EducationalOrganization',
        name: '桃園市龍潭區石門國民小學',
        alternateName: 'Shih Men Elementary School',
        url: 'https://www.smes.tyc.edu.tw/',
      },
    },
    keywords: ['教育工具', tool.title, '阿凱老師', '石門國小', ...(tool.tags || [])].join(','),
    inLanguage: 'zh-TW',
    ...(codeSchema ? { subjectOf: { '@id': codeSchema['@id'] } } : {}),
  })}
  </script>
  ${codeSchema ? `<script type="application/ld+json">
  ${JSON.stringify({ '@context': 'https://schema.org', ...codeSchema })}
  </script>` : ''}
  <script type="application/ld+json">
  ${JSON.stringify(breadcrumbSchema([
    { name: '科技教育創新專區', url: `${SITE_URL}/` },
    { name: CATEGORY_LABELS[tool.category] || tool.category || '教育工具', url: `${SITE_URL}/?category=${encodeURIComponent(tool.category || '')}` },
    { name: tool.title, url: pageUrl },
  ]))}
  </script>
  ${faqs.length ? `<script type="application/ld+json">
  ${JSON.stringify(faqPageSchema(faqs))}
  </script>` : ''}
  ${renderVideoSchemas(TOOL_VIDEO_SCHEMAS[tool.id])}

  <!-- Redirect to SPA -->
  <script>
    // 重定向到 SPA 主頁面，保留路徑
    (function() {
      var ua = navigator.userAgent || '';
      var path = window.location.pathname;
      
      // 檢測是否為社群平台、搜尋引擎或 AI 爬蟲（用於抓取 OG 與全文）
      // 注意：LINE 內建瀏覽器用戶 (Line/xxx) 不是爬蟲，應該正常載入應用
      // LineBot 或 Line-Networking 才是爬蟲
      var isSocialBot = /${BOT_UA_PATTERN}/i.test(ua);
      
      // 如果不是爬蟲，重定向到主應用
      if (!isSocialBot) {
        // 使用 history API 保持路徑
        window.location.replace('/Akai/' + '?redirect=' + encodeURIComponent(path));
      }
    })();
  </script>
  
  <!-- 爬蟲讀到的內容與網站工具頁相同：標題、完整介紹、標籤、相關文章、原始碼連結 -->
  <style>${READABLE_PAGE_CSS}</style>
</head>
<body>
  <main>
    <p class="meta"><a href="/Akai/">科技教育創新專區</a> › 工具 #${tool.id}</p>
    <h1>${escapeHtml(tool.title)}</h1>
    <p class="lead">${escapeHtml(tool.description)}</p>
    <p class="actions">
      <a href="${escapeHtml(absoluteUrl(tool.url))}" rel="noopener">⚡ 立即使用</a>
      ${repo ? `<a class="secondary" href="${repo}" rel="noopener">💻 開源原始碼（GitHub）</a>` : ''}
    </p>
    ${tool.detailedDescription ? `<article>${renderMarkdown(tool.detailedDescription)}</article>` : ''}
    ${renderFaqSection(faqs)}
    ${tool.tags?.length ? `<p class="meta">標籤：${tool.tags.map((tag) => `#${escapeHtml(tag)}`).join('　')}</p>` : ''}
    ${relatedPosts.length ? `<h2>相關教學情境文章</h2>
    <ul>
      ${relatedPosts.map((post) => `<li><a href="/Akai/blog/${post.slug}/">${escapeHtml(post.title)}</a></li>`).join('\n      ')}
    </ul>` : ''}
    ${renderTopicHubSection([tool], `${tool.title} ${(tool.tags || []).join(' ')}`)}
    ${openSourceSection([tool])}
  </main>
  <footer>Made with ❤️ by <a href="${AUTHOR_URL}" rel="noopener">阿凱老師</a> · 桃園市龍潭區石門國民小學</footer>
</body>
</html>`;
}

/**
 * 生成許願池專屬 OG 頁面（/wish/index.html）
 * 社群爬蟲抓到這頁會看到許願池專屬的 meta 標籤和預覽圖
 * 一般使用者訪問會被 JS 自動重導至 /Akai/?wish=1 觸發對話框
 */
function generateWishPageHtml() {
  const pageUrl = `${SITE_URL}/wish/`;

  // 從 version.json 讀 cacheVersion，讓 og:image URL 每次部署都變
  // → 避免 FB/LINE/Twitter 因自己的 CDN 快取仍顯示舊圖
  let imgVer = Date.now().toString(36);
  try {
    const versionPath = path.resolve(__dirname, '../client/public/version.json');
    if (fs.existsSync(versionPath)) {
      const v = JSON.parse(fs.readFileSync(versionPath, 'utf-8'));
      imgVer = v.cacheVersion || v.version || imgVer;
    }
  } catch { /* fallback to timestamp */ }

  const imageUrl = `${SITE_URL}/wish-preview.png?v=${encodeURIComponent(imgVer)}`;
  const title = '阿凱老師的許願池｜教育工具許願、使用回饋';
  const description = '想到什麼教學工具點子？給阿凱老師一點鼓勵或建議？歡迎在許願池投下你的便利貼 ✨';

  return `<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <!-- Primary Meta Tags -->
  <title>${title}</title>
  <meta name="title" content="${title}">
  <meta name="description" content="${description}">
  <meta name="author" content="${AUTHOR_NAME}">
  <meta name="keywords" content="許願池,教育工具許願,使用回饋,阿凱老師,教育科技創新,石門國小">
  <meta name="theme-color" content="#ea8a3e">

  <!-- 動態注入 favicon（支援 /wish/ 子路徑） -->
  <link rel="icon" href="${SITE_URL}/favicon.ico" type="image/x-icon">
  <link rel="icon" href="${SITE_URL}/favicon-32x32.png" type="image/png" sizes="32x32">
  <link rel="icon" href="${SITE_URL}/favicon-16x16.png" type="image/png" sizes="16x16">
  <link rel="apple-touch-icon" href="${SITE_URL}/apple-touch-icon.png" sizes="180x180">

  <!-- Open Graph / Facebook / LINE -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="教育科技創新專區">
  <meta property="og:url" content="${pageUrl}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${imageUrl}">
  <meta property="og:image:secure_url" content="${imageUrl}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:alt" content="阿凱老師的許願池 · cork 公佈欄風格預覽圖">
  <meta property="og:locale" content="zh_TW">

  <!-- Twitter -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:url" content="${pageUrl}">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${imageUrl}">
  <meta name="twitter:image:alt" content="阿凱老師的許願池預覽圖">

  <!-- Robots：許願池 OG landing 純導引用，加 noindex 避免 Search Console 報「重新導向」-->
  <meta name="robots" content="noindex, follow">
  <link rel="canonical" href="${pageUrl}">

  <!-- 自動重導至主 SPA（爬蟲不會執行 JS，只會讀 meta 標籤） -->
  <script>
    (function() {
      var ua = navigator.userAgent || '';
      var isSocialBot = /${BOT_UA_PATTERN}/i.test(ua);
      if (!isSocialBot) {
        // 使用 sessionStorage 傳遞「請開啟許願池對話框」的信號，
        // 避免用 ?wish=1 query string 需要載入後再清除（會造成三次 URL 變動）
        try { sessionStorage.setItem('openWishOnLoad', '1'); } catch (e) {}
        window.location.replace('/Akai/');
      }
    })();
  </script>

  <style>
    body {
      font-family: 'Noto Sans TC', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      display: flex; align-items: center; justify-content: center;
      min-height: 100vh; margin: 0;
      background: #c99a6c;
      background-image:
        radial-gradient(circle at 20% 30%, rgba(110,80,50,.35) 1px, transparent 2px),
        radial-gradient(circle at 70% 60%, rgba(140,95,55,.30) 1.5px, transparent 2.5px);
      background-size: 60px 60px, 80px 80px;
      color: #1a1a1a;
    }
    .wish-card {
      background: #fff27a;
      padding: 36px 40px;
      border-radius: 4px;
      box-shadow: 0 4px 8px rgba(0,0,0,.15), 6px 6px 0 rgba(0,0,0,.22);
      transform: rotate(-1.5deg);
      max-width: 460px;
      text-align: center;
    }
    h1 { margin: 0 0 12px; font-size: 32px; font-weight: 900; }
    p { font-size: 15px; color: #4a3a20; line-height: 1.65; }
    a {
      display: inline-block; margin-top: 20px; padding: 12px 26px;
      background: #ea8a3e; color: #fff; text-decoration: none;
      border: 2.5px solid #1a1a1a; border-radius: 10px;
      font-weight: 900; box-shadow: 4px 4px 0 rgba(0,0,0,.4);
    }
  </style>
</head>
<body>
  <div class="wish-card">
    <h1>🪄 阿凱老師的許願池</h1>
    <p>${description}</p>
    <a href="/Akai/?wish=1">📮 前往投入許願池</a>
  </div>
</body>
</html>`;
}

/**
 * 生成 heatmap OG 變體 landing page（/share/heatmap.html）
 * - 社群爬蟲抓 → 拿到 heatmap 拼貼 OG 圖（含前 4 熱門工具拍立得）
 * - 一般使用者 → JS redirect 到主頁
 *
 * 用途：當使用者想呈現「實際工具長相」而非單純數字時，分享這個 URL
 */
function generateHeatmapPageHtml() {
  const pageUrl = `${SITE_URL}/share/heatmap.html`;

  // 從 site-stats.json 讀 ogImageHeatmap（由 generate-home-og-heatmap.mjs 寫入）
  let heatmapImageUrl = getHomeOgImageUrl();
  let toolCount = 90;
  try {
    const statsPath = path.resolve(__dirname, '../client/public/api/site-stats.json');
    if (fs.existsSync(statsPath)) {
      const s = JSON.parse(fs.readFileSync(statsPath, 'utf-8'));
      if (s.ogImageHeatmapAbsolute) heatmapImageUrl = s.ogImageHeatmapAbsolute;
      if (s.toolCount) toolCount = s.toolCount;
    }
  } catch { /* fallback */ }

  const displayCount = toolCount >= 100 ? `${Math.floor(toolCount / 10) * 10}+` : `${toolCount}`;
  const title = `科技教育創新專區 · 阿凱老師｜${displayCount} 款國小教育工具熱門精選`;
  const description = `來看阿凱老師親手打造的熱門 4 大教育工具拼貼預覽：MBTI 校園奇遇記、點亮詩意、PIRLS 閱讀理解生成站、教師回覆小幫手⋯⋯共 ${toolCount} 款免費教育工具，免註冊一鍵分享給學生。`;

  return `<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>${title}</title>
  <meta name="title" content="${title}">
  <meta name="description" content="${description}">
  <meta name="author" content="${AUTHOR_NAME}">
  <meta name="keywords" content="教育科技,熱門教育工具,精選教育工具,國小教育,阿凱老師,石門國小,${toolCount} 款教育工具">

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="website">
  <meta property="og:url" content="${pageUrl}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${heatmapImageUrl}">
  <meta property="og:image:secure_url" content="${heatmapImageUrl}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="阿凱老師熱門教育工具拼貼預覽">
  <meta property="og:site_name" content="科技教育創新專區">
  <meta property="og:locale" content="zh_TW">

  <!-- Twitter / LINE -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:url" content="${pageUrl}">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${heatmapImageUrl}">

  <!-- Robots：heatmap 是首頁的 OG 變體（canonical 也指首頁），加 noindex 避免 Search Console
       報「替代頁面（有適當的標準標記）」。社群爬蟲不理會 noindex。-->
  <meta name="robots" content="noindex, follow">
  <link rel="canonical" href="${SITE_URL}/">

  <script>
    (function() {
      var ua = navigator.userAgent || '';
      var isSocialBot = /${BOT_UA_PATTERN}/i.test(ua);
      if (!isSocialBot) {
        // 一般使用者 → 主頁
        window.location.replace('/Akai/');
      }
    })();
  </script>

  <style>
    body {
      font-family: 'Noto Sans TC', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
      display: flex; align-items: center; justify-content: center;
      min-height: 100vh; margin: 0;
      background: #c99a6c;
      background-image:
        radial-gradient(circle at 20% 30%, rgba(110,80,50,.35) 1px, transparent 2px),
        radial-gradient(circle at 70% 60%, rgba(140,95,55,.30) 1.5px, transparent 2.5px);
      background-size: 60px 60px, 80px 80px;
      color: #1a1a1a;
    }
    .heatmap-card {
      background: #fff27a;
      padding: 36px 40px;
      border-radius: 6px;
      box-shadow: 0 4px 8px rgba(0,0,0,.15), 6px 6px 0 rgba(0,0,0,.22);
      transform: rotate(-1.2deg);
      max-width: 520px;
      text-align: center;
    }
    h1 { margin: 0 0 12px; font-size: 28px; font-weight: 900; }
    p { font-size: 15px; color: #4a3a20; line-height: 1.65; }
    a {
      display: inline-block; margin-top: 20px; padding: 12px 26px;
      background: #ea8a3e; color: #fff; text-decoration: none;
      border: 2.5px solid #1a1a1a; border-radius: 10px;
      font-weight: 900; box-shadow: 4px 4px 0 rgba(0,0,0,.4);
    }
  </style>
</head>
<body>
  <div class="heatmap-card">
    <h1>🔥 ${displayCount} 款熱門教育工具</h1>
    <p>${description}</p>
    <a href="/Akai/">📚 前往主頁探索全部工具</a>
  </div>
</body>
</html>`;
}

/**
 * 生成 100 工具達成紀念 landing page（/share/100.html）
 * - 社群爬蟲抓 → 拿到 celebration OG 圖（金色拼貼 + 達成日期）
 * - 一般使用者 → JS redirect 到主頁（讓 BulletinMilestone100 撒花特效接手）
 *
 * 用於：紀念分享圖 LINE / FB 廣播、blog 紀念長文 CTA、後續廣播素材
 */
function generateCelebration100PageHtml() {
  const pageUrl = `${SITE_URL}/share/100.html`;

  // 新版 OG 圖：share/celebration100/og-1200x630.png（影片頁特製，含 5:32 + ▶ 暗示）
  // 由 scripts/generate-share-100-assets.mjs 產出
  const ogCacheBust = '20260526';
  const imageUrl = `${SITE_URL}/share/celebration100/og-1200x630.png?v=${ogCacheBust}`;

  let achievedDate = '';
  try {
    const statsPath = path.resolve(__dirname, '../client/public/api/site-stats.json');
    if (fs.existsSync(statsPath)) {
      const s = JSON.parse(fs.readFileSync(statsPath, 'utf-8'));
      if (s.milestones?.tool100) {
        const d = new Date(s.milestones.tool100);
        if (!Number.isNaN(d.getTime())) {
          achievedDate = `${d.getFullYear()} 年 ${d.getMonth() + 1} 月 ${d.getDate()} 日`;
        }
      }
    }
  } catch { /* fallback */ }

  const title = `🎉 100 工具達成！· 阿凱老師教育工具集${achievedDate ? `（${achievedDate}）` : ''}`;
  const description = `從 2024 第一個工具到 2026 年 5 月 24 日的第 100 個 — 阿凱老師親手打造的 100 款國小教育工具，由教學駕駛艙、場地預約、即時投票、工具索引神器領銜。下一個 100，從你的許願開始。`;

  return `<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>${title}</title>
  <meta name="title" content="${title}">
  <meta name="description" content="${description}">
  <meta name="author" content="${AUTHOR_NAME}">
  <meta name="keywords" content="100 工具達成,阿凱老師,石門國小,科技教育創新專區,教育工具達成,100 milestone,教學工具集,免費教育工具">

  <!-- Favicon 套組（紀念頁專屬：深 navy 圓底 + 金色「100」） -->
  <!-- 由 scripts/generate-share-100-assets.mjs 產出於 client/public/share/celebration100/ -->
  <link rel="icon" type="image/svg+xml" href="./celebration100/favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="./celebration100/favicon-32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="./celebration100/favicon-16.png">
  <link rel="apple-touch-icon" sizes="180x180" href="./celebration100/apple-touch-icon.png">
  <link rel="shortcut icon" href="./celebration100/favicon.ico">

  <!-- Open Graph / Facebook -->
  <meta property="og:type" content="video.other">
  <meta property="og:url" content="${pageUrl}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${imageUrl}">
  <meta property="og:image:secure_url" content="${imageUrl}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="100 工具達成 — 阿凱老師 5:32 宣傳影片紀念頁">
  <meta property="og:site_name" content="科技教育創新專區">
  <meta property="og:locale" content="zh_TW">

  <!-- Twitter / LINE -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:url" content="${pageUrl}">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${imageUrl}">
  <meta name="twitter:image:alt" content="100 工具達成 — 阿凱老師 5:32 宣傳影片紀念頁">

  <link rel="canonical" href="${SITE_URL}/share/100.html">

  <!-- Schema.org: VideoObject → Google 搜尋結果可能顯示影片縮圖卡片 -->
  <script type="application/ld+json">
  ${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: '阿凱老師 100 工具達成宣傳影片',
    description: '5 分 32 秒的紀錄片風格宣傳影片：一位桃園市石門國小老師，兩年內獨立完成 100 款免費教育工具的歷程。含 zh-TW-YunJheNeural 男聲旁白與 word-level 同步字幕。',
    thumbnailUrl: `${SITE_URL}/celebration100/cover.png`,
    uploadDate: '2026-05-25T00:00:00+08:00',
    duration: 'PT5M32S',
    contentUrl: `${SITE_URL}/share/akai-promo-v3.mp4`,
    embedUrl: `${SITE_URL}/share/100.html`,
    inLanguage: 'zh-TW',
    isFamilyFriendly: true,
    author: { '@type': 'Person', name: AUTHOR_NAME, url: AUTHOR_URL },
    publisher: {
      '@type': 'EducationalOrganization',
      name: '科技教育創新專區',
      url: `${SITE_URL}/`,
    },
    keywords: '100 工具達成,阿凱老師,石門國小,教育科技,Remotion,Edge TTS,word-level subtitle',
  }, null, 2)}
  </script>

  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --bg: #111827; --card: #1f2937; --border: #374151;
      --orange: #ff8c42; --gold: #fbbf24; --text: #f9fafb; --muted: #9ca3af;
      --font: 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif;
    }
    body { background: var(--bg); color: var(--text); font-family: var(--font); min-height: 100dvh; display: flex; flex-direction: column; align-items: center; }
    .header { width: 100%; max-width: 1100px; padding: 32px 24px 0; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
    .back-link { display: inline-flex; align-items: center; gap: 8px; color: var(--muted); text-decoration: none; font-size: 14px; font-weight: 600; letter-spacing: .03em; transition: color .15s; }
    .back-link:hover { color: var(--orange); }
    .badge { background: linear-gradient(135deg, var(--orange), var(--gold)); color: #111; font-size: 12px; font-weight: 900; padding: 4px 12px; border-radius: 999px; letter-spacing: .05em; }
    .title-block { width: 100%; max-width: 1100px; padding: 28px 24px 16px; text-align: center; }
    .title-main { font-size: clamp(28px, 5vw, 52px); font-weight: 900; line-height: 1.2; letter-spacing: .02em; }
    .title-main .num { background: linear-gradient(90deg, var(--orange), var(--gold)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    .title-sub { margin-top: 10px; font-size: 16px; color: var(--muted); letter-spacing: .04em; }
    .video-wrap { width: 100%; max-width: 1100px; padding: 0 16px; }
    .video-container { position: relative; width: 100%; aspect-ratio: 16/9; background: #000; border-radius: 16px; overflow: hidden; box-shadow: 0 0 0 1px var(--border), 0 32px 80px rgba(0,0,0,.6), 0 0 80px rgba(255,140,66,.08); }
    video { width: 100%; height: 100%; object-fit: contain; display: block; }
    .stats { width: 100%; max-width: 1100px; padding: 20px 24px; display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; }
    .stat-chip { background: var(--card); border: 1px solid var(--border); border-radius: 10px; padding: 8px 18px; font-size: 13px; font-weight: 700; color: var(--muted); display: flex; align-items: center; gap: 6px; }
    .stat-chip .val { color: var(--text); }
    .cta-row { width: 100%; max-width: 1100px; padding: 8px 24px 48px; display: flex; gap: 14px; flex-wrap: wrap; justify-content: center; }
    .btn-primary { display: inline-flex; align-items: center; gap: 8px; background: var(--orange); color: #fff; font-weight: 900; font-size: 15px; padding: 12px 28px; border-radius: 10px; text-decoration: none; letter-spacing: .03em; transition: opacity .15s, transform .1s; }
    .btn-primary:hover { opacity: .88; transform: translateY(-1px); }
    .btn-secondary { display: inline-flex; align-items: center; gap: 8px; background: transparent; color: var(--muted); font-weight: 700; font-size: 15px; padding: 12px 28px; border-radius: 10px; border: 1.5px solid var(--border); text-decoration: none; letter-spacing: .03em; transition: color .15s, border-color .15s; }
    .btn-secondary:hover { color: var(--text); border-color: var(--muted); }
    .footer { width: 100%; padding: 20px 24px; text-align: center; font-size: 13px; color: var(--muted); border-top: 1px solid var(--border); margin-top: auto; }
    .footer a { color: var(--orange); text-decoration: none; }
    .footer a:hover { text-decoration: underline; }
    @media (max-width: 600px) { .header { flex-direction: column; align-items: flex-start; } }
  </style>
</head>
<body>

  <header class="header">
    <a class="back-link" href="../">
      <span>←</span>
      <span>回到阿凱老師科技教育創新專區</span>
    </a>
    <span class="badge">v3.6.59 · 2026-05-25</span>
  </header>

  <div class="title-block">
    <h1 class="title-main">
      <span class="num">100</span> 個工具達成 🎉
    </h1>
    <p class="title-sub">一位國小老師，一個人，兩年做出一百款免費教育工具</p>
  </div>

  <div class="video-wrap">
    <div class="video-container">
      <video
        controls
        preload="metadata"
        poster="${SITE_URL}/celebration100/cover.png"
        aria-label="阿凱老師科技教育創新專區 100 工具達成宣傳影片"
      >
        <source src="./akai-promo-v3.mp4" type="video/mp4" />
        <p>您的瀏覽器不支援 HTML5 影片。<a href="./akai-promo-v3.mp4">點此下載</a></p>
      </video>
    </div>
  </div>

  <div class="stats">
    <div class="stat-chip">🎬 <span class="val">5:32</span> 宣傳影片</div>
    <div class="stat-chip">🛠️ <span class="val">100</span> 款工具</div>
    <div class="stat-chip">📝 <span class="val">104</span> 篇手寫長文</div>
    <div class="stat-chip">🏫 <span class="val">桃園市石門國小</span></div>
    <div class="stat-chip">📜 <span class="val">MIT 開源</span> 永久免費</div>
  </div>

  <div class="cta-row">
    <a class="btn-primary" href="../">
      🛫 立刻探索全部工具
    </a>
    <a class="btn-secondary" href="https://github.com/cagoooo/Akai" target="_blank" rel="noopener noreferrer">
      ⭐ GitHub 開源碼
    </a>
    <a class="btn-secondary" href="./akai-promo-v3.mp4" download>
      ⬇ 下載影片
    </a>
  </div>

  <footer class="footer">
    Made with ❤ by <a href="../">阿凱老師</a> ·
    <a href="${AUTHOR_URL}" target="_blank" rel="noopener noreferrer">桃園市龍潭區石門國民小學</a>
    · MIT License · 影片音樂 CC BY
  </footer>

</body>
</html>`;
}

/**
 * 生成 100 工具達成「Kiki & Gordon 雙人對談特輯」影片頁（/share/100-dialog.html）
 * 與 100.html 並列：100.html = 5:32 旁白短宣傳；100-dialog.html = 7:02 雙人對談深度版
 *
 * 製作技術棧：
 *  - NotebookLM Pro deep_dive + short → 7:02 雙人對談 podcast
 *  - OpenAI gpt-image-1 → Kiki + Gordon 拍立得插畫
 *  - whisperx + pyannote diarization → 真實 speaker labels
 *  - OpenCC s2twp → 繁中字幕
 *  - Remotion 5 場景 → cork 公佈欄風視覺
 */
function generateCelebration100DialogPageHtml() {
  const pageUrl = `${SITE_URL}/share/100-dialog.html`;
  const ogCacheBust = '20260526';
  const imageUrl = `${SITE_URL}/share/celebration100/og-1200x630.png?v=${ogCacheBust}`;

  const title = '🎙️ 100 工具達成 · Kiki & Gordon 對談特輯 7 分鐘';
  const description = 'NotebookLM AI 兩位主持人 Kiki & Gordon 用 7 分鐘對談式深度解析阿凱老師 100 工具達成的故事 — 從 5 個里程碑工具到 3 個讓工程師朋友尖叫的技術決定。';

  return `<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">

  <title>${title}</title>
  <meta name="title" content="${title}">
  <meta name="description" content="${description}">
  <meta name="author" content="${AUTHOR_NAME}">
  <meta name="keywords" content="100 工具達成,NotebookLM,Kiki,Gordon,雙人對談,podcast,阿凱老師,石門國小,AI 教育工具,深度解析">

  <link rel="icon" type="image/svg+xml" href="./celebration100/favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="./celebration100/favicon-32.png">
  <link rel="icon" type="image/png" sizes="16x16" href="./celebration100/favicon-16.png">
  <link rel="apple-touch-icon" sizes="180x180" href="./celebration100/apple-touch-icon.png">

  <meta property="og:type" content="video.other">
  <meta property="og:url" content="${pageUrl}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${imageUrl}">
  <meta property="og:image:secure_url" content="${imageUrl}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Kiki & Gordon 雙人對談特輯預覽圖">
  <meta property="og:site_name" content="科技教育創新專區">
  <meta property="og:locale" content="zh_TW">

  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${imageUrl}">

  <link rel="canonical" href="${pageUrl}">

  <!-- Schema.org: VideoObject — Kiki & Gordon 雙人對談 -->
  <script type="application/ld+json">
  ${JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'VideoObject',
    name: '100 工具達成 · Kiki & Gordon 對談特輯',
    description: '7 分 2 秒 NotebookLM AI 雙人對談視覺化長片 — 深度解析阿凱老師兩年內獨立完成 100 個教育工具的故事與技術決定。Kiki（女主持人 / 引導發問）與 Gordon（男主持人 / 內容解答）對談形式。',
    thumbnailUrl: imageUrl,
    uploadDate: '2026-05-26T00:00:00+08:00',
    duration: 'PT7M02S',
    contentUrl: `${SITE_URL}/share/celebration-100-dialog.mp4`,
    embedUrl: 'https://www.youtube.com/embed/5ZvBbiC521E',
    inLanguage: 'zh-TW',
    isFamilyFriendly: true,
    actor: [
      { '@type': 'Person', name: 'Kiki', description: 'AI 女主持人 · 引導發問者' },
      { '@type': 'Person', name: 'Gordon', description: 'AI 男主持人 · 內容解答者' },
    ],
    author: { '@type': 'Person', name: AUTHOR_NAME, url: AUTHOR_URL },
    publisher: {
      '@type': 'EducationalOrganization',
      name: '科技教育創新專區',
      url: `${SITE_URL}/`,
    },
    keywords: '100 工具達成,Kiki,Gordon,NotebookLM,雙人對談,podcast,深度解析,阿凱老師,Remotion,whisperx',
  }, null, 2)}
  </script>

  <style>
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    :root {
      --bg: #1a1611; --card: #2a1f15; --border: #4a3a20;
      --cork: #c99a6c; --cork-dark: #a87850;
      --kiki: #00e5ff; --gordon: #ffb300;
      --paper: #fefdfa; --ink: #1a1a1a;
      --orange: #ff8c42; --gold: #fbbf24; --text: #f9fafb; --muted: #c8a980;
      --font: 'Noto Sans TC', 'PingFang TC', 'Microsoft JhengHei', system-ui, sans-serif;
    }
    body { background: var(--bg); color: var(--text); font-family: var(--font); min-height: 100dvh; display: flex; flex-direction: column; align-items: center; }
    .header { width: 100%; max-width: 1100px; padding: 32px 24px 0; display: flex; align-items: center; justify-content: space-between; gap: 16px; }
    .back-link { display: inline-flex; align-items: center; gap: 8px; color: var(--muted); text-decoration: none; font-size: 14px; font-weight: 600; letter-spacing: .03em; transition: color .15s; }
    .back-link:hover { color: var(--orange); }
    .badge { background: linear-gradient(135deg, var(--kiki), var(--gordon)); color: #111; font-size: 12px; font-weight: 900; padding: 4px 12px; border-radius: 999px; letter-spacing: .05em; }
    .title-block { width: 100%; max-width: 1100px; padding: 28px 24px 16px; text-align: center; }
    .title-main { font-size: clamp(28px, 5vw, 48px); font-weight: 900; line-height: 1.2; letter-spacing: .02em; }
    .title-main .num { background: linear-gradient(90deg, var(--kiki), var(--gordon)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
    .title-sub { margin-top: 10px; font-size: 16px; color: var(--muted); letter-spacing: .04em; }

    /* Hosts intro row */
    .hosts-intro { display: flex; gap: 24px; justify-content: center; align-items: center; padding: 16px 24px 8px; flex-wrap: wrap; }
    .host-chip { display: flex; align-items: center; gap: 10px; background: var(--card); border: 1.5px solid var(--border); border-radius: 24px; padding: 8px 16px; }
    .host-chip .dot { width: 12px; height: 12px; border-radius: 50%; box-shadow: 0 0 12px currentColor; }
    .host-chip .name { font-size: 14px; font-weight: 900; color: var(--text); }
    .host-chip .role { font-size: 12px; color: var(--muted); }
    .host-chip.kiki { border-color: var(--kiki); } .host-chip.kiki .dot { background: var(--kiki); color: var(--kiki); }
    .host-chip.gordon { border-color: var(--gordon); } .host-chip.gordon .dot { background: var(--gordon); color: var(--gordon); }

    .video-wrap { width: 100%; max-width: 1100px; padding: 0 16px; }
    .video-container { position: relative; width: 100%; aspect-ratio: 16/9; background: #000; border-radius: 16px; overflow: hidden; box-shadow: 0 0 0 1px var(--border), 0 32px 80px rgba(0,0,0,.7), 0 0 60px rgba(0,229,255,.1), 0 0 60px rgba(255,179,0,.1); }
    video { width: 100%; height: 100%; object-fit: contain; display: block; }
    .stats { width: 100%; max-width: 1100px; padding: 20px 24px; display: flex; gap: 12px; flex-wrap: wrap; justify-content: center; }
    .stat-chip { background: var(--card); border: 1px solid var(--border); border-radius: 10px; padding: 8px 18px; font-size: 13px; font-weight: 700; color: var(--muted); display: flex; align-items: center; gap: 6px; }
    .stat-chip .val { color: var(--text); }
    .tech-section { width: 100%; max-width: 900px; padding: 24px; }
    .tech-title { font-size: 14px; font-weight: 800; color: var(--muted); letter-spacing: 0.1em; margin-bottom: 12px; text-align: center; }
    .tech-stack { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; }
    .tech-pill { background: var(--card); border: 1px solid var(--border); padding: 4px 10px; border-radius: 6px; font-size: 11px; color: var(--muted); font-family: 'Consolas', monospace; }
    .cta-row { width: 100%; max-width: 1100px; padding: 8px 24px 48px; display: flex; gap: 14px; flex-wrap: wrap; justify-content: center; }
    .btn-primary { display: inline-flex; align-items: center; gap: 8px; background: var(--orange); color: #fff; font-weight: 900; font-size: 15px; padding: 12px 28px; border-radius: 10px; text-decoration: none; letter-spacing: .03em; transition: opacity .15s, transform .1s; }
    .btn-primary:hover { opacity: .88; transform: translateY(-1px); }
    .btn-secondary { display: inline-flex; align-items: center; gap: 8px; background: transparent; color: var(--muted); font-weight: 700; font-size: 15px; padding: 12px 28px; border-radius: 10px; border: 1.5px solid var(--border); text-decoration: none; letter-spacing: .03em; transition: color .15s, border-color .15s; }
    .btn-secondary:hover { color: var(--text); border-color: var(--muted); }
    .footer { width: 100%; padding: 20px 24px; text-align: center; font-size: 13px; color: var(--muted); border-top: 1px solid var(--border); margin-top: auto; }
    .footer a { color: var(--orange); text-decoration: none; }
    .footer a:hover { text-decoration: underline; }
    @media (max-width: 600px) { .header { flex-direction: column; align-items: flex-start; } .hosts-intro { gap: 12px; } }
  </style>
</head>
<body>

  <header class="header">
    <a class="back-link" href="./100.html">
      <span>←</span>
      <span>回 5:32 旁白短宣傳版</span>
    </a>
    <span class="badge">v3.6.63 · 雙人對談特輯</span>
  </header>

  <div class="title-block">
    <h1 class="title-main">
      🎙️ <span class="num">Kiki &amp; Gordon</span> 對談特輯
    </h1>
    <p class="title-sub">7 分鐘深度解析 · 100 工具達成的 5 個故事 · NotebookLM AI 雙人對談</p>
  </div>

  <div class="hosts-intro">
    <div class="host-chip kiki">
      <span class="dot"></span>
      <div>
        <div class="name">🌸 Kiki</div>
        <div class="role">引導發問者 · 女主持人</div>
      </div>
    </div>
    <div style="font-size: 14px; color: var(--muted);">×</div>
    <div class="host-chip gordon">
      <span class="dot"></span>
      <div>
        <div class="name">🎙️ Gordon</div>
        <div class="role">內容解答者 · 男主持人</div>
      </div>
    </div>
  </div>

  <div class="video-wrap">
    <div class="video-container">
      <!-- 本地 mp4 = v5 繁中字幕完美版（GPT 12-18 字斷句 + speaker 邊界 split） -->
      <!-- YouTube 上的是 v4 舊字幕版（5ZvBbiC521E），待明天 quota 重置後重新上傳 v5 -->
      <video
        controls
        preload="metadata"
        poster="${SITE_URL}/celebration100/cover.png"
        aria-label="Kiki & Gordon 雙人對談特輯 — 100 工具達成深度解析"
        style="width:100%;height:100%;"
      >
        <source src="./celebration-100-dialog.mp4" type="video/mp4" />
        <p>您的瀏覽器不支援 HTML5 影片。<a href="./celebration-100-dialog.mp4">點此下載</a></p>
      </video>
    </div>
  </div>

  <div class="stats">
    <div class="stat-chip">🎙️ <span class="val">7:02</span> 雙人對談</div>
    <div class="stat-chip">🌸 Kiki · <span class="val">女聲</span></div>
    <div class="stat-chip">🎙️ Gordon · <span class="val">男聲</span></div>
    <div class="stat-chip">🤖 <span class="val">NotebookLM</span> AI 生成</div>
    <div class="stat-chip">🇹🇼 <span class="val">繁中字幕</span></div>
  </div>

  <div class="tech-section">
    <div class="tech-title">⚙️ 製作技術棧</div>
    <div class="tech-stack">
      <span class="tech-pill">NotebookLM deep_dive</span>
      <span class="tech-pill">OpenAI gpt-image-1</span>
      <span class="tech-pill">whisperx + pyannote diarization</span>
      <span class="tech-pill">librosa pitch verification</span>
      <span class="tech-pill">OpenCC s2twp</span>
      <span class="tech-pill">Remotion 5 場景</span>
    </div>
  </div>

  <div class="cta-row">
    <a class="btn-primary" href="../">
      🛫 立刻探索全部 100 款工具
    </a>
    <a class="btn-secondary" href="./100.html">
      🎬 看 5:32 旁白短版
    </a>
    <a class="btn-secondary" href="https://www.youtube.com/watch?v=5ZvBbiC521E" target="_blank" rel="noopener noreferrer">
      ↗ 在 YouTube 開啟
    </a>
    <a class="btn-secondary" href="./celebration-100-dialog.mp4" download>
      ⬇ 下載 720p
    </a>
  </div>

  <footer class="footer">
    Made with ❤ by <a href="../">阿凱老師</a> ·
    <a href="${AUTHOR_URL}" target="_blank" rel="noopener noreferrer">桃園市龍潭區石門國民小學</a>
    · MIT License · Kiki &amp; Gordon by NotebookLM AI
  </footer>

</body>
</html>`;
}

/**
 * 為每篇 blog post 產 static OG landing page（/blog/{slug}/index.html）
 * 與 /blog 列表頁（/blog/index.html）
 *
 * - 社群爬蟲抓 → 拿到 blog 專屬 OG meta（含文章標題、摘要、相關工具）
 * - 一般使用者 → JS redirect 回 SPA `/Akai/blog` 或 `/Akai/blog/{slug}`
 *
 * 為何要這樣做：GH Pages 是純靜態，SPA route /blog/* 一律走 404.html
 * → 爬蟲讀不到對的 OG。產對應 index.html 在 dist/public/blog/{slug}/ 內，
 * 爬蟲訪問時直接命中、拿到正確 meta。
 */
function generateBlogIndexHtml(posts) {
  const pageUrl = `${SITE_URL}/blog/`;
  const title = '📖 教學情境部落格 · 阿凱老師教育工具集';
  const description = `阿凱老師親手撰寫的工具使用情境長文 — ${posts.length} 篇文章，每篇講一個熱門工具如何解決真實教學現場的問題，含實測數字、學生回饋、配對推薦。`;

  // 用首頁最新帶 hash 的 OG 圖作為部落格列表分享圖
  const imageUrl = getHomeOgImageUrl();

  return `<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="${pageUrl}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${imageUrl}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:site_name" content="科技教育創新專區">
  <meta property="og:locale" content="zh_TW">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${imageUrl}">
  <link rel="canonical" href="${pageUrl}">
  <link rel="alternate" hreflang="zh-TW" href="${pageUrl}">
  <script type="application/ld+json">
  ${JSON.stringify(breadcrumbSchema([
    { name: '科技教育創新專區', url: `${SITE_URL}/` },
    { name: '教學情境部落格', url: pageUrl },
  ]))}
  </script>
  <script>
    (function() {
      var ua = navigator.userAgent || '';
      var isBot = /${BOT_UA_PATTERN}/i.test(ua);
      // 不能直接 replace('/Akai/blog') — GH Pages 看到沒 trailing slash 的目錄會 301 加 /，
      // 又載入同個 landing 造成無限循環。改走 /Akai/?redirect=... 讓主頁的 SPA 接管。
      if (!isBot) {
        window.location.replace('/Akai/?redirect=' + encodeURIComponent('/Akai/blog'));
      }
    })();
  </script>
  <style>${READABLE_PAGE_CSS}</style>
</head>
<body>
  <main>
    <p class="meta"><a href="/Akai/">科技教育創新專區</a> › 部落格</p>
    <h1>📖 教學情境部落格</h1>
    <p class="lead">${description}</p>
    ${renderAllTopicHubsNav()}
    <ul>
      ${posts.map((post) => `<li><a href="/Akai/blog/${post.slug}/">${escapeHtml(post.title)}</a></li>`).join('\n      ')}
    </ul>
    <p>所有工具原始碼公開於 <a href="${AKAI_REPO_URL}" rel="noopener">GitHub cagoooo/Akai</a>。</p>
  </main>
  <footer>Made with ❤️ by <a href="${AUTHOR_URL}" rel="noopener">阿凱老師</a> · 桃園市龍潭區石門國民小學</footer>
</body>
</html>`;
}

function generateBlogPostHtml(post, toolsById = new Map()) {
  const pageUrl = `${SITE_URL}/blog/${post.slug}/`;
  const relatedTools = (post.toolIds || []).map((id) => toolsById.get(id)).filter(Boolean);
  const codeSchemas = relatedTools.map(sourceCodeSchema).filter(Boolean);
  const title = `${post.title} · 阿凱老師教學情境長文`;
  const description = post.excerpt;
  // OG 圖 — 用第一個相關工具的 ogPreviewUrl，fallback 用最新首頁 OG 圖
  let imageUrl = getHomeOgImageUrl();
  if (post.toolIds && post.toolIds.length > 0) {
    imageUrl = `${SITE_URL}/previews/og/tool_${post.toolIds[0]}.webp`;
  }
  const keywords = ['教學情境', '阿凱老師', '教育工具', ...(post.tags || [])].join(',');

  // 閱讀時間估算（中文 ~ 350 字/分鐘）
  const bodyLength = (post.body || '').replace(/<[^>]+>/g, '').length;
  const readingMin = Math.max(1, Math.round(bodyLength / 350));

  // BlogPosting Schema.org structured data — 給 Google rich snippets + AI 爬蟲建構知識圖譜
  const blogPostingSchema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: imageUrl,
    datePublished: post.publishedAt,
    url: pageUrl,
    author: {
      '@type': 'Person',
      '@id': `${SITE_URL}/#akai`,
      name: AUTHOR_NAME,
      url: AUTHOR_URL,
    },
    publisher: {
      '@type': 'EducationalOrganization',
      name: '科技教育創新專區',
      url: `${SITE_URL}/`,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon-512.png` },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
    inLanguage: 'zh-TW',
    keywords: keywords,
    wordCount: bodyLength,
    timeRequired: `PT${readingMin}M`,
    // 連結到此篇對應的工具（給 AI 建構工具與文章的關聯）
    about: (post.toolIds || []).map(id => {
      const tool = toolsById.get(id);
      return {
        '@type': 'SoftwareApplication',
        '@id': `${SITE_URL}/tool/${id}/#software`,
        name: tool ? tool.title : `阿凱老師工具 #${id}`,
        url: `${SITE_URL}/tool/${id}/`,
        ...(tool ? { sameAs: absoluteUrl(tool.url) } : {}),
      };
    }),
    // 文章介紹的工具原始碼（給搜尋引擎與 AI 知道可以去哪裡參考改造）
    ...(codeSchemas.length ? { mentions: codeSchemas } : {}),
  };

  const primaryToolId = post.toolIds?.[0];
  const blogFaqs = extractMarkdownFaqs(post.body);
  const blogVideoSchema = primaryToolId ? TOOL_VIDEO_SCHEMAS[primaryToolId] : null;

  return `<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <meta name="description" content="${description}">
  <meta name="keywords" content="${keywords}">
  <meta name="author" content="${AUTHOR_NAME}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="${pageUrl}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${description}">
  <meta property="og:image" content="${imageUrl}">
  <meta property="og:image:alt" content="${post.title} — 阿凱老師教學情境長文封面">
  <meta property="og:image:secure_url" content="${imageUrl}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:site_name" content="科技教育創新專區">
  <meta property="og:locale" content="zh_TW">
  <meta property="article:author" content="${AUTHOR_NAME}">
  <meta property="article:published_time" content="${post.publishedAt}">
  <meta property="article:section" content="教學情境深度長文">
  ${(post.tags || []).map(t => `<meta property="article:tag" content="${t}">`).join('\n  ')}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${description}">
  <meta name="twitter:image" content="${imageUrl}">
  <meta name="twitter:image:alt" content="${post.title} 封面圖">
  <link rel="canonical" href="${pageUrl}">
  <link rel="alternate" hreflang="zh-TW" href="${pageUrl}">

  <!-- Schema.org: BlogPosting — Google rich snippets + AI 知識圖譜 -->
  <script type="application/ld+json">
  ${JSON.stringify(blogPostingSchema, null, 2)}
  </script>
  <script type="application/ld+json">
  ${JSON.stringify(breadcrumbSchema([
    { name: '科技教育創新專區', url: `${SITE_URL}/` },
    { name: '教學情境部落格', url: `${SITE_URL}/blog/` },
    { name: post.title, url: pageUrl },
  ]))}
  </script>
  ${blogFaqs.length ? `<script type="application/ld+json">
  ${JSON.stringify(faqPageSchema(blogFaqs))}
  </script>` : ''}
  ${renderVideoSchemas(blogVideoSchema)}
  <script>
    (function() {
      var ua = navigator.userAgent || '';
      var isBot = /${BOT_UA_PATTERN}/i.test(ua);
      // 同 blog 列表的修法：不能直接 replace 沒 trailing slash 的目錄路徑（無限循環）
      if (!isBot) {
        window.location.replace('/Akai/?redirect=' + encodeURIComponent('/Akai/blog/${post.slug}'));
      }
    })();
  </script>
  <!-- 爬蟲讀到的是與網站相同的完整文章（以前只有標題與摘要，搜尋引擎讀不到內文） -->
  <style>${READABLE_PAGE_CSS}</style>
</head>
<body>
  <main>
    <p class="meta"><a href="/Akai/">科技教育創新專區</a> › <a href="/Akai/blog/">部落格</a></p>
    <article>
      <h1>${post.coverEmoji} ${escapeHtml(post.title)}</h1>
      <p class="meta">${escapeHtml(AUTHOR_NAME)} · 桃園市龍潭區石門國民小學${post.publishedAt ? ` · ${escapeHtml(post.publishedAt)}` : ''}</p>
      <p class="lead">${escapeHtml(description)}</p>
      ${post.body ? renderMarkdown(post.body) : ''}
    </article>
    ${renderTopicHubSection(relatedTools, `${post.title} ${(post.tags || []).join(' ')}`)}
    ${openSourceSection(relatedTools)}
  </main>
  <footer>Made with ❤️ by <a href="${AUTHOR_URL}" rel="noopener">阿凱老師</a> · 桃園市龍潭區石門國民小學</footer>
</body>
</html>`;
}

/**
 * 從 client/src/blog/posts.ts 解析 POSTS 陣列
 * 用簡單 regex（避免 import TS 在 Node ESM 不易）
 */
function extractBlogPosts() {
  const postsPath = path.resolve(__dirname, '../client/src/blog/posts.ts');
  if (!fs.existsSync(postsPath)) return [];
  const src = fs.readFileSync(postsPath, 'utf-8');
  // 抓所有 BlogPost 物件 — 用 slug / title / excerpt / publishedAt / toolIds / coverEmoji / tags
  const posts = [];
  const blockRegex = /const\s+POST_[A-Z0-9_]+:\s*BlogPost\s*=\s*\{([\s\S]*?)\n\};/g;
  let m;
  while ((m = blockRegex.exec(src)) !== null) {
    const body = m[1];
    const slug = body.match(/slug:\s*'([^']+)'/)?.[1];
    const title = body.match(/title:\s*'([^']+)'/)?.[1]
      ?? body.match(/title:\s*\n?\s*'([^']+)'/)?.[1];
    const excerpt = body.match(/excerpt:\s*\n?\s*'([^']+)'/)?.[1]
      ?? body.match(/excerpt:\s*'([^']+)'/)?.[1];
    const publishedAt = body.match(/publishedAt:\s*'([^']+)'/)?.[1];
    const toolIdsMatch = body.match(/toolIds:\s*\[([\d,\s]+)\]/);
    const toolIds = toolIdsMatch ? toolIdsMatch[1].split(',').map((s) => parseInt(s.trim(), 10)).filter(Number.isFinite) : [];
    const coverEmoji = body.match(/coverEmoji:\s*'([^']+)'/)?.[1] || '📖';
    const tagsMatch = body.match(/tags:\s*\[([^\]]+)\]/);
    const tags = tagsMatch ? tagsMatch[1].split(',').map((s) => s.trim().replace(/^'|'$/g, '')).filter(Boolean) : [];

    // 正文（markdown）讀 blog/bodies/<slug>.ts：由 gen-posts-index.ts 從 posts.ts 產生、內容是 JSON 字串，
    // 比用 regex 從 posts.ts 抓 template literal 可靠（正文裡有跳脫的反引號）
    let postBody = '';
    const bodyPath = slug ? path.resolve(__dirname, `../client/src/blog/bodies/${slug}.ts`) : '';
    if (bodyPath && fs.existsSync(bodyPath)) {
      const bodySrc = fs.readFileSync(bodyPath, 'utf-8');
      const literal = bodySrc.slice(bodySrc.indexOf('export default ') + 'export default '.length).trim().replace(/;$/, '');
      try {
        postBody = JSON.parse(literal);
      } catch (error) {
        console.warn(`  ⚠️ blog/bodies/${slug}.ts 解析失敗，這篇爬蟲版只放摘要:`, error.message);
      }
    }

    if (slug && title) {
      posts.push({ slug, title, excerpt: excerpt || '', publishedAt: publishedAt || '', toolIds, coverEmoji, tags, body: postBody });
    }
  }
  return posts;
}

/**
 * 主函式
 */
async function main() {
  console.log('🚀 開始生成 OG 預覽頁面...');

  // 取得工具資料
  const tools = extractToolsFromJson();
  console.log(`📦 找到 ${tools.length} 個工具`);
  const toolsById = new Map(tools.map((tool) => [tool.id, tool]));
  const handwrittenPosts = extractBlogPosts();
  console.log(`📝 找到 ${handwrittenPosts.length} 篇手寫長文（含全文）`);

  // 輸出目錄
  const outputDir = path.resolve(__dirname, '../dist/public/tool');

  // 生成每個工具的頁面
  let successCount = 0;
  let errorCount = 0;

  for (const tool of tools) {
    try {
      const toolDir = path.join(outputDir, String(tool.id));

      // 建立目錄
      if (!fs.existsSync(toolDir)) {
        fs.mkdirSync(toolDir, { recursive: true });
      }

      // 生成 HTML
      const html = generateToolPageHtml(tool, handwrittenPosts.filter((post) => post.toolIds.includes(tool.id)));
      const htmlPath = path.join(toolDir, 'index.html');

      fs.writeFileSync(htmlPath, html, 'utf-8');
      console.log(`  ✅ tool / ${tool.id}/index.html - ${tool.title}`);
      successCount++;
    } catch (error) {
      console.error(`  ❌ tool/${tool.id} 失敗:`, error.message);
      errorCount++;
    }
  }

  // 生成許願池專屬 OG 頁面
  try {
    const wishDir = path.resolve(__dirname, '../dist/public/wish');
    if (!fs.existsSync(wishDir)) {
      fs.mkdirSync(wishDir, { recursive: true });
    }
    fs.writeFileSync(path.join(wishDir, 'index.html'), generateWishPageHtml(), 'utf-8');
    console.log('  ✅ wish/index.html - 許願池專屬 OG 頁面');
  } catch (error) {
    console.error('  ❌ wish/index.html 失敗:', error.message);
    errorCount++;
  }

  // 生成熱門工具拼貼 OG 變體頁面（/share/heatmap.html）
  try {
    const shareDir = path.resolve(__dirname, '../dist/public/share');
    if (!fs.existsSync(shareDir)) {
      fs.mkdirSync(shareDir, { recursive: true });
    }
    fs.writeFileSync(path.join(shareDir, 'heatmap.html'), generateHeatmapPageHtml(), 'utf-8');
    console.log('  ✅ share/heatmap.html - 熱門工具拼貼 OG 變體頁面');
  } catch (error) {
    console.error('  ❌ share/heatmap.html 失敗:', error.message);
    errorCount++;
  }

  // 生成 100 工具達成紀念 landing page（/share/100.html）
  try {
    const shareDir = path.resolve(__dirname, '../dist/public/share');
    if (!fs.existsSync(shareDir)) {
      fs.mkdirSync(shareDir, { recursive: true });
    }
    fs.writeFileSync(path.join(shareDir, '100.html'), generateCelebration100PageHtml(), 'utf-8');
    console.log('  ✅ share/100.html - 100 工具達成紀念 OG landing');
  } catch (error) {
    console.error('  ❌ share/100.html 失敗:', error.message);
    errorCount++;
  }

  // 生成 100 工具達成「Kiki & Gordon 雙人對談特輯」影片頁（/share/100-dialog.html）
  try {
    const shareDir = path.resolve(__dirname, '../dist/public/share');
    if (!fs.existsSync(shareDir)) {
      fs.mkdirSync(shareDir, { recursive: true });
    }
    fs.writeFileSync(path.join(shareDir, '100-dialog.html'), generateCelebration100DialogPageHtml(), 'utf-8');
    console.log('  ✅ share/100-dialog.html - Kiki & Gordon 雙人對談特輯 7:02');
  } catch (error) {
    console.error('  ❌ share/100-dialog.html 失敗:', error.message);
    errorCount++;
  }

  // 生成 blog 爬蟲版頁面（手寫長文，含全文）
  try {
    const posts = handwrittenPosts;
    const blogDir = path.resolve(__dirname, '../dist/public/blog');
    if (!fs.existsSync(blogDir)) fs.mkdirSync(blogDir, { recursive: true });
    fs.writeFileSync(path.join(blogDir, 'index.html'), generateBlogIndexHtml(posts), 'utf-8');
    console.log(`  ✅ blog/index.html - 部落格列表 OG landing`);
    for (const post of posts) {
      const postDir = path.join(blogDir, post.slug);
      if (!fs.existsSync(postDir)) fs.mkdirSync(postDir, { recursive: true });
      fs.writeFileSync(path.join(postDir, 'index.html'), generateBlogPostHtml(post, toolsById), 'utf-8');
      console.log(`  ✅ blog/${post.slug}/index.html - ${post.title.slice(0, 30)}...`);
    }
  } catch (error) {
    console.error(`  ❌ blog/* 失敗:`, error.message);
    errorCount++;
  }

  // 生成迷你 blog OG landing pages（每工具一篇 SEO landing）
  try {
    // 從 posts.ts 自動 derive 有手寫長文的 toolIds 集合（取代之前硬編 99 個 ID）
    const SKIP_IDS = new Set(handwrittenPosts.flatMap((p) => p.toolIds));
    const blogDir = path.resolve(__dirname, '../dist/public/blog');
    let miniGenerated = 0;
    for (const tool of tools) {
      if (tool.isInternal || SKIP_IDS.has(tool.id)) continue;
      // 純 ASCII slug — 與 miniPosts.ts 一致（避免中文 URL encode 問題）
      const slug = `tool-${tool.id}`;
      const miniPost = {
        slug,
        title: `【30 秒看完】#${tool.id} ${tool.title}：適合誰用？怎麼開始？`,
        excerpt: (tool.description || '').slice(0, 100),
        publishedAt: tool.addedAt || '2024-06-01',
        toolIds: [tool.id],
        coverEmoji: '🔖',
        tags: tool.tags || [],
      };
      const postDir = path.join(blogDir, slug);
      if (!fs.existsSync(postDir)) fs.mkdirSync(postDir, { recursive: true });
      fs.writeFileSync(path.join(postDir, 'index.html'), generateBlogPostHtml(miniPost, toolsById), 'utf-8');
      miniGenerated++;
    }
    console.log(`  ✅ 迷你 blog OG landing: ${miniGenerated} 篇`);
  } catch (error) {
    console.error(`  ❌ 迷你 blog landing 失敗:`, error.message);
    errorCount++;
  }

  console.log('');
  console.log(`📊 生成結果: ${successCount} 成功, ${errorCount} 失敗`);
  console.log('✨ OG 預覽頁面生成完成！');
}

main().catch(console.error);
