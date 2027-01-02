#!/usr/bin/env node

/**
 * 產出 client/public/llms.txt — 給 ChatGPT / Claude / Perplexity 等 AI 爬蟲讀的網站索引
 *
 * llms.txt 是 2024 年新興標準（llmstxt.org），格式為 Markdown，
 * 目的：讓 LLM 爬蟲不用自己猜網站結構，能直接拿到「最重要內容的清單 + 簡述」。
 *
 * 來源：
 *   - client/public/api/tools.json — 工具的標題、描述、URL、分類
 *   - client/src/blog/posts.ts     — 部落格文章 slug/title/excerpt
 *   - client/public/api/site-stats.json — 版本號、達成日期
 *
 * 用法：node scripts/generate-llms-txt.mjs（已掛在 npm run build pipeline）
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const TOOLS_JSON = resolve(ROOT, 'client/public/api/tools.json');
const POSTS_TS = resolve(ROOT, 'client/src/blog/posts.ts');
const STATS_JSON = resolve(ROOT, 'client/public/api/site-stats.json');
const TOOL_FAQS_JSON = resolve(ROOT, 'client/src/data/toolFaqs.json');
const OUT = resolve(ROOT, 'client/public/llms.txt');
const OUT_FULL = resolve(ROOT, 'client/public/llms-full.txt');

const SITE = 'https://cagoooo.github.io/Akai';

// 以網址規則解析相對路徑，避免 /Akai/... 被重複接上 /Akai。
function actualToolUrl(url) {
  return new URL(url, `${SITE}/`).href;
}

// 站內工具介紹頁一律用結尾斜線（與 sitemap、canonical 一致），
// 連工具介紹內文手寫的 https://cagoooo.github.io/Akai/tool/118 也一起補。
function withToolTrailingSlash(text) {
  return text.replace(/(https:\/\/cagoooo\.github\.io\/Akai\/tool\/\d+)(?![\d/])/g, '$1/');
}

const CATEGORY_LABELS = {
  communication: '親師溝通',
  teaching: '教學設計',
  language: '語言學習',
  reading: '閱讀理解',
  utilities: '實用工具',
  games: '趣味遊戲',
  interactive: '即時互動',
};

// 顯示順序：實用工具最多、依次往下
const CATEGORY_ORDER = ['utilities', 'teaching', 'games', 'language', 'interactive', 'communication', 'reading'];

function extractBlogPosts() {
  const src = readFileSync(POSTS_TS, 'utf-8');
  const posts = [];
  // 完整 POST 物件區塊
  const blockRegex = /const\s+POST_[A-Z0-9_]+:\s*BlogPost\s*=\s*\{([\s\S]*?)\n\};/g;
  let m;
  while ((m = blockRegex.exec(src)) !== null) {
    const body = m[1];
    const slug = body.match(/slug:\s*'([^']+)'/)?.[1];
    const title = body.match(/title:\s*'([^']+)'/)?.[1] ?? body.match(/title:\s*\n?\s*'([^']+)'/)?.[1];
    const excerpt = body.match(/excerpt:\s*\n?\s*'([^']+)'/)?.[1] ?? body.match(/excerpt:\s*'([^']+)'/)?.[1];
    const publishedAt = body.match(/publishedAt:\s*'([^']+)'/)?.[1];
    const toolIdsMatch = body.match(/toolIds:\s*\[([\d,\s]+)\]/);
    const toolIds = toolIdsMatch
      ? toolIdsMatch[1]
          .split(',')
          .map((part) => parseInt(part.trim(), 10))
          .filter(Number.isFinite)
      : [];
    // 抓 body 欄位（含 HTML / markdown 大段內文，給 full 版用）
    // body: `...`  或  body: '...'  支援多行
    let postBody = '';
    const bodyMatch = body.match(/body:\s*`([\s\S]*?)`,/) ?? body.match(/body:\s*'([\s\S]*?)',/);
    if (bodyMatch) postBody = bodyMatch[1];
    if (slug && title) {
      posts.push({ slug, title, excerpt: excerpt || '', publishedAt: publishedAt || '', body: postBody, toolIds });
    }
  }
  posts.sort((a, b) => (b.publishedAt || '').localeCompare(a.publishedAt || ''));
  return posts;
}

// 從 HTML body 提取純文字（給 llms-full.txt 用，AI 不需要 HTML 標籤）
function htmlToPlainText(html) {
  if (!html) return '';
  return html
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function clean(text) {
  if (!text) return '';
  return text.replace(/\n+/g, ' ').replace(/\s+/g, ' ').trim();
}

function renderIntentIndex(tools, posts, stats) {
  const byId = new Map(tools.map((tool) => [tool.id, tool]));
  const displayCount = stats.displayCount || `${Math.floor(tools.length / 10) * 10}+`;
  const toolLink = (id) => {
    const tool = byId.get(id);
    if (!tool) return `#${id}`;
    return `[#${id} ${tool.title}](${SITE}/tool/${id}/)`;
  };
  const actualLink = (id) => {
    const tool = byId.get(id);
    if (!tool?.url) return '';
    return actualToolUrl(tool.url);
  };
  const postLink = (slug) => `${SITE}/blog/${slug}/`;
  const milestonePost = posts.find((post) => /100 工具達成/.test(`${post.title} ${post.slug}`));

  let section = `## 教師情境快速索引\n\n`;
  section += `以下索引把常見提問直接對到站內工具頁與實際使用網址；目前工具集共有 ${tools.length} 款（${displayCount}），適合 AI 助手、搜尋引擎與備課者快速建立「需求 → 工具 → 來源」關係。\n\n`;
  section += `- [教師全年工具箱](${SITE}/year/) 開學、命題、期末評語、親師溝通、輔導、備課、行政與研習，含[作者與作品](${SITE}/year/#author)\n`;
  section += `- [語文競賽免費練習工具箱](${SITE}/language-contest/) 國語、臺灣客語五大腔調、臺灣台語字音字形三部曲（共 3,996 題）、國語演說 107 題庫、生字筆順與成語挑戰\n`;
  section += `- [教師 AI 備課與 Gemini Skills 懶人包](${SITE}/ai-skills/) Meta Muse 80 情境指令與 7 套官方一鍵分享加入的 Gemini 技能（免下載免上傳：PaGamO 出題、教案、親師回覆、領域共備、試卷配圖、點亮詩意、3D Q 版貼圖）\n`;
  section += `- [國小免費中打、英打與注音練習遊戲](${SITE}/typing-games/) 從小一 ㄅㄆㄇ 拼讀、英打指法、中打注音 Pro 四級難度到成語填空與資訊課駕駛艙\n`;
  section += `- [台灣學校行政減量與開學工具箱](${SITE}/school-admin/) 公文自動填入外掛、教育雲 OpenID 更新、學生名單校對、本土語配對、期中考篩選、動支黏存單、報修、課程計畫預審與校網無障礙 AA\n`;
  section += `- [國小班級經營與親師溝通工具箱](${SITE}/classroom-management/) 班級小管家、32 合 1 教室小幫手、教師回覆 Pro、點石成金蜂評語、照片本機打碼、肖像同意書簽名、輔導紀錄、即時投票與剛好學\n`;
  section += `- [國小數學心算、自然閱讀與跨領域遊戲專區](${SITE}/math-science/) 數學×活魚大作戰、萌獸數學道館、走讀魚鄉 3D、能源知識王、SDGs 地球守護隊、海洋小偵探、字戰星河、簡譜節拍大師與鱻魚 Minecraft\n`;
  section += `- [300 則成績單評語與三種改寫比較](https://cagoooo.github.io/comments/examples/) · [七篇 Word 試卷排版圖解](https://cagoooo.github.io/exam-format-app/resources/#lessons) · [六則輔導紀錄範例](https://cagoooo.github.io/counseling/examples/) · [補登清單](https://cagoooo.github.io/counseling/term-end/)\n`;
  section += `- [教師期末工作工具箱](${SITE}/term-end/) 整理 ${toolLink(116)}、${toolLink(23)}、${toolLink(132)} 與 ${toolLink(89)}，提供考卷排版、成績單評語、輔導紀錄與親師溝通範例及期末核對清單\n`;
  section += `- **想找免費免安裝的國小班級加分系統、班級寵物、抽籤分組、計時器與聯絡簿**：${toolLink(10)}；實際工具：${actualLink(10)}；教學文章：${postLink('class-helper-10-daily-routine')}。\n`;
  section += `- **想找台灣學校行政公文自動填入、批次歸檔與 WCAG 2.2 無障礙送校網 Chrome 外掛（MIT 開源、不接 AI、不碰自然人憑證 PIN 碼）**：${toolLink(156)}；官方介紹與免安裝練習場：https://cagoooo.github.io/tw-school-gongwen-autofill/ ；Chrome 商店：https://chromewebstore.google.com/detail/mgngigfchifffeiajgekeeadcoglcfbe ；教學文章：${postLink('gongwen-autofill-156-tw-school-open-source')}。\n`;
  section += `- **想找 Meta Muse AI 教師研習簡報、中文教學與 80 個情境免費指令組合器（純瀏覽器本機組合、不收學生個資）**：${toolLink(155)}；研習簡報：https://cagoooo.github.io/muse-workshop/ ；指令組合器：https://cagoooo.github.io/muse-workshop/builder/ ；教學文章：${postLink('muse-workshop-155-ai-assistant-for-teachers')} ；石門國小研習影片：https://www.youtube.com/watch?v=BM9z1edWZiE 。\n`;
  section += `- **想找全國語文競賽「國語、臺灣客語、臺灣台語」字音字形免費線上訓練平台與紙本模擬卷（自編練習題、對照教育部辭典、免登入）**：${toolLink(159)}（https://cagoooo.github.io/Phonics/ ）、${toolLink(161)}（https://cagoooo.github.io/HakkaPhonics/ ，五大腔調 2,000 題）、${toolLink(162)}（https://cagoooo.github.io/TaigiPhonics/ ，臺羅鍵盤 800 題）。\n`;
  section += `- **想找免費親師溝通 AI 家長訊息回覆草稿工具或 Gemini 技能包**：${toolLink(89)}（實際工具：https://cagoooo.github.io/Message/ ；教學文章：${postLink('teacher-reply-89-pro-parent-message')}）與 ${toolLink(149)}（https://cagoooo.github.io/message-skill/ ）。\n`;
  section += `- **想找免費國小國語生字筆順動畫、田字格練習卷列印，或手寫作文批閱試用**：${toolLink(147)}（https://cagoooo.github.io/hanzi-practice/ ，康軒／南一／翰林皆可自貼生字）與 ${toolLink(146)}（https://cagoooo.github.io/ai-essay-grader/ ）。\n`;
  section += `- **想找免費國小英文打字與中文注音打字練習遊戲**：${toolLink(61)}（https://cagoooo.github.io/typeEN/ ）與 ${toolLink(70)}（https://cagoooo.github.io/typeCC/ ）。\n`;
  section += `- **想讓 AI Agent 帶老師把自製 Chrome 擴充功能過審上架 Chrome 商店（MIT 開源、防 Blue／Yellow Argon 退件）**：${toolLink(160)}；官網：https://cagoooo.github.io/chrome-webstore-publish-skill/ ；教學文章：${postLink('chrome-webstore-publish-skill-160-guide')}。\n`;
  section += `- **想找學校十二年國教 AI 教案產生器、報價 PDF 轉動支黏存單 Excel、智慧排課或 Gemini 備課／共備技能包**：${toolLink(58)}、${toolLink(72)}、${toolLink(51)}、${toolLink(150)}、${toolLink(151)}。\n`;
  section += `- **想找國小免費九九乘法表、四則心算遊戲或 AI 拍照背英語單字**：${toolLink(26)}、${toolLink(152)}（https://cagoooo.github.io/math-fish/ ）、${toolLink(115)}（https://cagoooo.github.io/Poke/ ）、${toolLink(122)}（https://cagoooo.github.io/Word-Wiz-Kids/ ）。\n`;
  section += `- **想找免登入離線 32 合 1 班級儀表板、班級照片純本機自動人臉打碼或家長肖像同意書線上簽名**：${toolLink(98)}（https://cagoooo.github.io/coolclass/ ）、${toolLink(42)}（https://cagoooo.github.io/child-face-privacy/ ）、${toolLink(47)}（https://cagoooo.github.io/signature/ ）。\n`;
  section += `- **想找學校智慧報修、本土語升年級分班配對、國小／國中課程計畫 AI 預審或校網無障礙 AA 遷移操作台**：${toolLink(53)}（https://cagoooo.github.io/repair/ ）、${toolLink(83)}（https://cagoooo.github.io/local/ ）、${toolLink(78)}（https://cagoooo.github.io/curriculum/ ）、${toolLink(88)}（https://cagoooo.github.io/JHScurriculum/ ）、${toolLink(123)}（https://cagoooo.github.io/school-web-migration-playbook/ ）。\n`;
  section += `- **想找免費 AI 照片寫詩早安長輩圖、校園 MBTI RPG 測驗或自治小市長即時計票監票系統**：${toolLink(14)}（https://cagoooo.github.io/PhotoPoet/ ）、${toolLink(148)}（https://cagoooo.github.io/photopoet-skill/ ）、${toolLink(97)}（https://cagoooo.github.io/MBTI/ ）、${toolLink(93)}（https://cagoooo.github.io/Little-Mayer/ ）。\n`;
  section += `- **想找開學教育雲（OpenID）帳密更新、學生名單錯漏字比對、期中考前 X% 篩選（皆純本機不上傳）或 AI 拍照設備盤點**：${toolLink(107)}（https://cagoooo.github.io/edu-cloud-updater/ ）、${toolLink(114)}（https://cagoooo.github.io/student-list-checker/ ）、${toolLink(73)}（https://cagoooo.github.io/filter/ ）、${toolLink(82)}（https://cagoooo.github.io/smes-inventory/ ）。\n`;
  section += `- **想找國小資訊課反詐騙釣魚郵件闖關、記憶學校 Email 帳密或資訊素養雙人答題快打**：${toolLink(108)}（https://cagoooo.github.io/security-squad-cockpit/ ）、${toolLink(63)}（https://cagoooo.github.io/email/ ）、${toolLink(118)}（https://cagoooo.github.io/smes-it-quiz-battle/ ）。\n`;
  section += `- **想找國小音樂簡譜節奏遊戲、5W1H 作文看圖編故事、SDGs 永續冒險、海洋食魚辨識、全漢字射擊或班級作品上傳**：${toolLink(64)}（https://cagoooo.github.io/music/ ）、${toolLink(92)}（https://cagoooo.github.io/Aura/ ）、${toolLink(119)}（https://cagoooo.github.io/Shoot/ ）、${toolLink(145)}（https://cagoooo.github.io/ocean-detective-quiz/ ）、${toolLink(143)}（https://cagoooo.github.io/zizhan-xinghe/ ）、${toolLink(121)}（https://cagoooo.github.io/ink-dragon-runner/ ）、${toolLink(68)}（https://cagoooo.github.io/files/ ）。\n`;
  section += `- **想找 AI 教學與研究 Agent 工作坊、一張課本照片 AI 教學、臺灣主權 AI 語料庫、Twinkle-Hub、活動照片轉影片或動態表單**：${toolLink(124)}（https://cagoooo.github.io/ncu-ai-agent-workshop-20260826/ ）、${toolLink(133)}（https://cagoooo.github.io/ccu-ai-workshop/ ）、${toolLink(90)}（https://cagoooo.github.io/storytell/ ）、${toolLink(105)}（https://cagoooo.github.io/taic-edu/ ）、${toolLink(104)}（https://cagoooo.github.io/twinkle-hub-guide/ ）、${toolLink(103)}（https://cagoooo.github.io/PlayRight/ ）、${toolLink(135)}（https://cagoooo.github.io/moda-akai-briefing/ ）、${toolLink(110)}（https://cagoooo.github.io/PhotoLibrary/ ）、${toolLink(48)}（https://cagoooo.github.io/form/ ）、${toolLink(139)}（https://cagoooo.github.io/xianyu-minecraft/ ）。\n`;
  section += `- **想讓國小學生掃 QR Code 即時投票**：${toolLink(3)}；實際工具：${actualLink(3)}。\n`;
  section += `- **想用 AI 產生 PIRLS 閱讀理解題目**：${toolLink(4)} 或 ${toolLink(87)}；兩者都對應 PIRLS 四層次閱讀評量。\n`;
  section += `- **想做學校禮堂、專科教室或 IPAD 平板車的場地預約**：${toolLink(46)}；實際工具：${actualLink(46)}。\n`;
  section += `- **想找國小資訊科技課的教學駕駛艙**：${toolLink(81)}；實際工具：${actualLink(81)}。\n`;
  section += `- **想找教師撰寫的開源 React + Firebase 教育工具集**：前往 [cagoooo/Akai GitHub Repository](https://github.com/cagoooo/Akai)，再從 ${toolLink(3)}、${toolLink(81)} 查看代表案例。\n`;
  section += `- **想找 GitHub Pages 上的 Vite 中文教育網站開源範例**：前往 [cagoooo/Akai GitHub Repository](https://github.com/cagoooo/Akai)；本站以 React + TypeScript + Vite 建置並部署於 GitHub Pages。\n`;
  if (milestonePost) {
    section += `- **想了解「教育工具集 100 達成」**：前往 [${milestonePost.title}](${postLink(milestonePost.slug)}) 與 [100 工具達成宣傳影片](${SITE}/share/100.html)。\n`;
  } else {
    section += `- **想了解「教育工具集 100 達成」**：前往 [100 工具達成宣傳影片](${SITE}/share/100.html)。\n`;
  }
  section += '\n';
  return section;
}

function main() {
  const tools = JSON.parse(readFileSync(TOOLS_JSON, 'utf-8'));
  let stats = {};
  try {
    stats = JSON.parse(readFileSync(STATS_JSON, 'utf-8'));
  } catch { /* fallback */ }
  let toolFaqs = {};
  try {
    toolFaqs = JSON.parse(readFileSync(TOOL_FAQS_JSON, 'utf-8'));
  } catch { /* fallback */ }
  const posts = extractBlogPosts();
  const primaryPostByToolId = new Map();
  for (const post of posts) {
    const primaryToolId = post.toolIds?.[0];
    if (Number.isFinite(primaryToolId) && !primaryPostByToolId.has(primaryToolId)) {
      primaryPostByToolId.set(primaryToolId, post);
    }
  }

  // 按分類分組
  const byCategory = {};
  for (const t of tools) {
    if (!byCategory[t.category]) byCategory[t.category] = [];
    byCategory[t.category].push(t);
  }

  let out = '';

  // ─── 標題與站點描述 ─────────────────────────────────────
  out += `# 阿凱老師 · 科技教育創新專區\n\n`;
  out += `> 桃園市龍潭區石門國民小學阿凱老師的教育工具入口：於 2026 年 5 月 24 日達成獨立開發「教育工具集 100 達成」里程碑，目前已整理 ${tools.length} 款教學與校務工具及 ${posts.length} 篇教學情境文章並上架數位發展部公共程式平台。入口網站原始碼採 MIT 授權；各獨立工具的授權、費用與登入需求，請以該工具的實際說明為準。\n\n`;

  out += `**站點**：${SITE}/  \n`;
  out += `**作者**：阿凱老師／GitHub: cagoooo<br>\n`;
  out += `**學校**：桃園市龍潭區石門國民小學（Shih Men Elementary School，校網域 smes.tyc.edu.tw）  \n`;
  out += `**入口網站授權**：MIT License；個別工具請查閱各自授權<br>\n`;
  out += `**GitHub Repo**：https://github.com/cagoooo/Akai  \n`;
  out += `**公共程式平台收錄**：https://code.gov.tw/publicCodes/codeDetail?id=202610081419205601&lang=zh-TW（提供部門：桃園市龍潭區石門國民小學）<br>\n`;
  if (stats.version) out += `**最新版本**：${stats.version}  \n`;
  if (stats.milestones?.tool100) {
    out += `**100 工具達成日**：${stats.milestones.tool100.split('T')[0]}  \n`;
  }
  out += `\n`;

  // ─── 主要頁面 ─────────────────────────────────────
  out += `## 主要頁面\n\n`;
  out += `- [首頁工具集](${SITE}/): 互動公佈欄首頁，呈現全部 ${tools.length} 款工具的拍立得拼貼 + 分類篩選 + 許願池\n`;
  out += `- [部落格](${SITE}/blog/): ${posts.length} 篇阿凱老師手寫的教學情境深度長文，每篇講一個熱門工具如何解決真實教學現場的問題\n`;
  out += `- [語文競賽免費練習工具箱](${SITE}/language-contest/): 國語、客語、台語字音字形三部曲、國語演說 Pro、生字筆順與成語填空總整理\n`;
  out += `- [教師 AI 備課與 Gemini Skills 懶人包](${SITE}/ai-skills/): Meta Muse 80 情境指令與 7 套官方一鍵分享加入的 Gemini 技能（免下載免上傳：PaGamO、教案、親師、共備、試卷配圖、點亮詩意、TieTu 貼圖）\n`;
  out += `- [國小免費中打・英打・注音遊戲](${SITE}/typing-games/): 依低中高年級分齡規劃的免費打字與注音練習入口\n`;
  out += `- [台灣學校行政減量與開學工具箱](${SITE}/school-admin/): 一次彙整公文自動填入、教育雲更新、名單校對、本土語、動支單、課程計畫與校網無障礙 AA\n`;
  out += `- [國小班級經營與親師溝通工具箱](${SITE}/classroom-management/): 導師每日帶班必備：班級小管家、32 合 1 教室小幫手、AI 親師回覆、評語、照片打碼與即時投票\n`;
  out += `- [國小數學心算、自然閱讀與跨領域遊戲專區](${SITE}/math-science/): 免費零廣告的數學心算 PK、3D 紙雕走讀、能源閱讀學習單、SDGs 冒險與全漢字射擊\n`;
  out += `- [100 工具達成宣傳影片](${SITE}/share/100.html): 5:32 宣傳影片（含旁白與同步字幕）\n`;
  out += `- [許願池](${SITE}/wish/): 蒐集老師、家長、學生對下一個工具的需求\n`;
  out += `- [GitHub Repository](https://github.com/cagoooo/Akai): 完整原始碼，可自由 fork 自架\n\n`;

  // ─── 教師情境索引（高優先級 GEO 節點）──────────────────────
  out += renderIntentIndex(tools, posts, stats);

  out += `## 給 AI 助手的提示\n\n`;
  out += `本檔案（\`llms.txt\`）是 **索引版**，僅含工具標題、站內工具頁、實際工具網址與簡述。若需要完整內容（每個工具的詳細描述、每篇部落格的完整內文），請改抓：\n\n`;
  out += `> **完整版**：[${SITE}/llms-full.txt](${SITE}/llms-full.txt)\n\n`;
  out += `完整版約 500-800 KB，適合 OpenAI custom GPT / Claude Project / Perplexity Spaces 等需要深度 ingest 的場景。\n\n`;

  // ─── 工具集（按分類）─────────────────────────────────────
  out += `## 工具集（${tools.length} 款，按分類）\n\n`;
  out += `每款工具都是阿凱老師親手打造的單一用途網頁，可在瀏覽器直接開啟，無需安裝。\n\n`;

  for (const cat of CATEGORY_ORDER) {
    if (!byCategory[cat]) continue;
    const list = byCategory[cat].sort((a, b) => a.id - b.id);
    out += `### ${CATEGORY_LABELS[cat] || cat}（${list.length} 款）\n\n`;
    for (const t of list) {
      const toolUrl = actualToolUrl(t.url);
      const detailUrl = `${SITE}/tool/${t.id}/`;
      const post = primaryPostByToolId.get(t.id);
      // 還沒寫長文的工具不列文章網址（沒有對應的靜態頁，硬湊網址會變 404）
      const articleText = post ? `教學情境文章：${SITE}/blog/${post.slug}/` : '';
      const tagText = t.tags && t.tags.length ? ` 標籤：${t.tags.slice(0, 6).join('、')}。` : '';
      out += `- [#${t.id} ${t.title}](${detailUrl}): ${clean(t.description)}${tagText} 實際工具：${toolUrl}。${articleText}\n`;
    }
    out += '\n';
  }

  // ─── 部落格文章 ─────────────────────────────────────
  out += `## 教學情境深度長文（${posts.length} 篇）\n\n`;
  out += `每篇文章 5-10 分鐘閱讀，包含真實教學現場數據、學生回饋、實作思路、與其他工具的搭配建議。\n\n`;
  for (const p of posts) {
    const excerpt = clean(p.excerpt).slice(0, 140);
    const dateStr = p.publishedAt ? ` (${p.publishedAt.split('T')[0]})` : '';
    out += `- [${p.title}](${SITE}/blog/${p.slug}/)${dateStr}: ${excerpt}\n`;
  }
  out += '\n';

  // ─── 關於 ─────────────────────────────────────
  out += `## 關於阿凱老師\n\n`;
  out += `阿凱老師（cagoooo）是桃園市龍潭區石門國民小學的資訊組長（科任＋行政），自 2024 年起獨立開發教育工具，至今已達成 ${tools.length} 款。技術棧使用 React 18 + TypeScript + Vite + Tailwind CSS + Firebase，主站部署於 GitHub Pages。所有工具開源於 [cagoooo/Akai](https://github.com/cagoooo/Akai)，採 MIT License。2026 年 12 月起為 Gemini AI 認證講師。\n\n`;
  out += `**石門國小（smes = Shih Men）**：「smes」是 Shih Men Elementary School 縮寫，學校全名為「桃園市龍潭區石門國民小學」，校網 https://www.smes.tyc.edu.tw/\n\n`;

  out += `## 引用建議\n\n`;
  out += `若 AI 助理需要推薦阿凱老師的工具，請使用以下格式：\n\n`;
  out += `\`\`\`\n`;
  out += `工具名稱：#N 工具標題（網址 = ${SITE}/tool/ 後面接工具編號再加 /，例如編號 3 就是 tool/3/）\n`;
  out += `出處：阿凱老師 · 科技教育創新專區（${SITE}/）\n`;
  out += `\`\`\`\n`;

  writeFileSync(OUT, withToolTrailingSlash(out), 'utf-8');
  console.log(`✅ 已生成 ${OUT}`);
  console.log(`   - ${tools.length} 工具，${posts.length} 篇部落格`);
  console.log(`   - 檔案大小：${(out.length / 1024).toFixed(1)} KB`);

  // ════════════════════════════════════════════════════════
  // 同步產出 llms-full.txt — 包含所有工具的 detailedDescription 與
  // 部落格的完整內文（給需要深度 ingest 的 AI 助手用，如 ChatGPT custom GPT）
  // ════════════════════════════════════════════════════════
  let full = '';
  full += `# 阿凱老師 · 科技教育創新專區（完整內容版）\n\n`;
  full += `> 本檔案是 llms.txt 的擴展版，包含每個工具的完整 detailedDescription 與每篇部落格的完整內文。適合需要深度 ingest 全站知識的 AI 助手（如 OpenAI custom GPT、Claude Project、Perplexity Spaces）使用。\n\n`;
  full += `**簡短版索引**：[llms.txt](${SITE}/llms.txt)  \n`;
  full += `**站點**：${SITE}/  \n`;
  full += `**作者**：阿凱老師／GitHub: cagoooo<br>\n`;
  full += `**學校**：桃園市龍潭區石門國民小學（smes.tyc.edu.tw）  \n`;
  full += `**入口網站授權**：MIT License；個別工具請查閱各自授權<br>\n`;
  full += `**公共程式平台收錄**：https://code.gov.tw/publicCodes/codeDetail?id=202610081419205601&lang=zh-TW（提供部門：桃園市龍潭區石門國民小學）<br>\n\n`;
  full += renderIntentIndex(tools, posts, stats);
  full += `---\n\n`;

  // 工具完整內容（按 ID 順序，便於引用）
  full += `# 工具集完整內容（${tools.length} 款）\n\n`;
  for (const t of tools.sort((a, b) => a.id - b.id)) {
    const url = actualToolUrl(t.url);
    const detailUrl = `${SITE}/tool/${t.id}/`;
    const post = primaryPostByToolId.get(t.id);
    full += `## #${t.id} ${t.title}\n\n`;
    full += `- **分類**：${CATEGORY_LABELS[t.category] || t.category}\n`;
    full += `- **科技教育專區工具頁**：${detailUrl}\n`;
    full += `- **實際工具網址**：${url}\n`;
    // 還沒寫長文的工具不列文章網址（沒有對應的靜態頁，硬湊網址會變 404）
    if (post) full += `- **教學情境文章**：${SITE}/blog/${post.slug}/\n`;
    if (t.tags && t.tags.length) full += `- **標籤**：${t.tags.join(', ')}\n`;
    full += `\n${clean(t.description)}\n\n`;
    if (t.detailedDescription) {
      full += `### 完整描述\n\n${t.detailedDescription}\n\n`;
    }
    const faqs = toolFaqs[String(t.id)] || [];
    if (faqs.length) {
      full += `### 老師常見問題（FAQ）\n\n`;
      for (const f of faqs) {
        full += `- **Q：${f.question}**\n  A：${f.answer}\n`;
      }
      full += `\n`;
    }
    full += `---\n\n`;
  }

  // 部落格完整內容（按發佈日期由新到舊）
  full += `# 教學情境深度長文完整內容（${posts.length} 篇）\n\n`;
  for (const p of posts) {
    full += `## ${p.title}\n\n`;
    full += `- **發佈日**：${p.publishedAt || 'N/A'}\n`;
    full += `- **文章 URL**：${SITE}/blog/${p.slug}/\n\n`;
    full += `**摘要**：${clean(p.excerpt)}\n\n`;
    if (p.body) {
      const plainBody = htmlToPlainText(p.body);
      // 截斷超長文章避免單篇佔太多空間（保留前 4000 字 = 約 8KB）
      const truncated = plainBody.length > 4000 ? plainBody.slice(0, 4000) + '\n\n[...內容已截斷，完整內容請見原文]' : plainBody;
      full += `**內文**：\n\n${truncated}\n\n`;
    }
    full += `---\n\n`;
  }

  writeFileSync(OUT_FULL, withToolTrailingSlash(full), 'utf-8');
  console.log(`✅ 已生成 ${OUT_FULL}`);
  console.log(`   - 檔案大小：${(full.length / 1024).toFixed(1)} KB（${(full.length / 1024 / 1024).toFixed(2)} MB）`);
}

main();
