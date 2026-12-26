/**
 * 工具上架流水線守門（P1-6，2026-07-28）
 *
 * 背景：#122 上架時，`audienceFit.departments` 陷阱是靠人工實測 6 個 profile 才抓到的；
 * 同一天 #80 補資料時又踩一次，這次沒人測，直接上線。「靠人記得」已被證明會失敗。
 *
 * 這支腳本把「新增工具時必須做到的事」變成 build 會擋下來的硬條件：
 *   1. 卡片主圖 previewUrl 與社群圖 ogPreviewUrl 都有填，而且檔案真的存在
 *   2. 每個工具都有合法的 addedAt
 *   3. 每個工具都有對應的手寫長文 POST_N（toolIds[0] === 工具 id），或列入豁免清單
 *   4. 全 repo 不得把學校名寫成「\u65b0\u660e」（正確是石門國小／桃園市龍潭區石門國民小學）
 *   5. #149 起檢查工具與文章的搜尋摘要、實用內容及入口，文案用語另列編輯提醒
 *
 * 「能不能被推薦引擎撈到」由 validate-audience-fit.ts 負責，兩支都掛在 prebuild。
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import { POSTS } from '../client/src/blog/posts';
import type { EducationalTool } from '../client/src/lib/data';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const TOOLS_SERVER = resolve(ROOT, 'server', 'data', 'tools.json');
const PUBLIC_DIR = resolve(ROOT, 'client', 'public');

/**
 * 允許沒有手寫長文的工具。加進來之前請先確認「這個工具真的不需要長文」，
 * 而不是「這次先跳過」—— 迷你 blog stub 不算數。
 */
const BLOG_EXEMPT_IDS: ReadonlySet<number> = new Set<number>();

/** 掃「\u65b0\u660e」時要看的目錄（跳過 node_modules、dist、快取等） */
const SCHOOL_NAME_SCAN_DIRS = ['client/src', 'client/public', 'server', 'scripts', 'functions/src'];
const SCHOOL_NAME_SCAN_EXTS = ['.ts', '.tsx', '.js', '.mjs', '.cjs', '.json', '.md', '.html', '.txt', '.xml'];
const SCHOOL_NAME_SKIP_DIRS = new Set(['node_modules', 'dist', '.git', 'cache', 'previews', 'assets']);
/** 這支守門腳本自己就寫滿了「\u65b0\u660e」當作反例，掃描時要跳過自己 */
const SCHOOL_NAME_SKIP_FILES = new Set(['validate-tool-pipeline.ts']);

/**
 * 「\u65b0\u660e」的合法出現：都是刻意寫來提醒「不要寫成\u65b0\u660e」的對照文字。
 * 只要該行含有這些字樣就放行；其餘一律視為誤植。
 */
const SCHOOL_NAME_ALLOW_MARKERS = ['不是\u65b0\u660e', '誤寫成', '≠ \u65b0\u660e', '≠\u65b0\u660e', '已修正'];

const errors: string[] = [];

function loadTools(): EducationalTool[] {
  const data: unknown = JSON.parse(readFileSync(TOOLS_SERVER, 'utf8'));
  if (!Array.isArray(data)) throw new Error('server/data/tools.json 根節點不是陣列');
  return data as EducationalTool[];
}

function checkPreviewAssets(tools: readonly EducationalTool[]): void {
  for (const tool of tools) {
    if (tool.isInternal) continue;
    for (const [field, value] of [
      ['previewUrl', tool.previewUrl],
      ['ogPreviewUrl', tool.ogPreviewUrl],
    ] as const) {
      if (typeof value !== 'string' || value.trim() === '') {
        errors.push(`#${tool.id} ${tool.title}: 缺少 ${field}`);
        continue;
      }
      if (value.startsWith('http')) continue; // 外部圖不檢查檔案
      const assetPath = resolve(PUBLIC_DIR, value.replace(/^\//, ''));
      if (!existsSync(assetPath)) {
        errors.push(`#${tool.id} ${tool.title}: ${field} 指向的檔案不存在 → ${value}`);
      }
    }
  }
}

/**
 * addedAt 是好幾個功能的共同輸入：推薦引擎的 freshness 加分（45 天窗）、
 * 卡片的「🆕 上架 N 天」徽章、推薦理由體檢的「距上次複查幾天」。
 * 缺這個欄位不會報錯，只會讓那些功能對該工具靜默失效 —— 2026-07-28 回填了 97 個，
 * 這道守門是為了不讓洞再被打開。
 */
function checkAddedAt(tools: readonly EducationalTool[]): void {
  for (const tool of tools) {
    if (tool.isInternal) continue;
    const addedAt = tool.addedAt;
    if (typeof addedAt !== 'string' || Number.isNaN(Date.parse(addedAt))) {
      errors.push(
        `#${tool.id} ${tool.title}: 缺少合法的 addedAt（freshness 加分、🆕 徽章、理由複查天數都靠它）`,
      );
    }
  }
}

function checkHandwrittenBlog(tools: readonly EducationalTool[]): void {
  const primaryToolIds = new Set(
    POSTS.map((post) => post.toolIds[0]).filter((id): id is number => typeof id === 'number'),
  );
  for (const tool of tools) {
    if (tool.isInternal || BLOG_EXEMPT_IDS.has(tool.id)) continue;
    if (!primaryToolIds.has(tool.id)) {
      errors.push(
        `#${tool.id} ${tool.title}: 沒有手寫長文（需要一篇 toolIds[0] === ${tool.id} 的 POST_${tool.id}；迷你 blog stub 不算）`,
      );
    }
  }
}

// 只比對文案，忽略全半形、大小寫與排版符號
const compact = (s: string) => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const audienceHint = /老師|教師|行政|教務|親師|學校|國小|國中|高中|年級|學生|學童|家長|孩子|親子|同學|導師|承辦人/;
const usageHint = /協助|整理|製作|產生|規劃|下載|回覆|備課|撰寫|匯出|紀錄|練習|派題|閱讀|闖關|學習|研習|教學|填入|簽辦|改造|分享|查找|找到|觀看|搜尋|查詢|播放|列印|建立|改成/;

function checkSearchContent(tools: readonly EducationalTool[]): void {
  const warnings: string[] = [];
  const recent = tools.filter(tool => !tool.isInternal && tool.id >= 149);
  for (const tool of recent) {
    const post = POSTS.find(p => p.toolIds[0] === tool.id);
    if (!post) continue; // 缺文已由 checkHandwrittenBlog 處理
    const label = `#${tool.id} ${tool.title}`;
    const cardTitle = tool.seoTitle || tool.title;
    const fields = {
      工具名稱: tool.title, 搜尋標題: cardTitle, 卡片摘要: tool.description,
      工具說明: tool.detailedDescription, 文章標題: post.title, 文章摘要: post.excerpt, 正文: post.body,
    };
    const missing = Object.entries(fields).filter(([, text]) => !text?.trim()).map(([key]) => key);
    if (missing.length) {
      errors.push(`${label} 缺少${missing.join('、')}`);
      continue;
    }
    // 接受直達工具或站內卡片，避免把相似編號、圖片和純文字網址誤當入口
    const links = [...post.body.matchAll(/(?<!!)\[[^\]]+\]\(([^\s)]+)\)/g)].map(m => m[1].replace(/\/$/, ''));
    const card = `/tool/${tool.id}`;
    const url = tool.url?.trim().replace(/\/$/, '');
    if (!url || ![url, card, '/Akai' + card, 'https://cagoooo.github.io/Akai' + card].some(href => links.includes(href))) {
      errors.push(`${label} 請確認工具網址並在文內連到工具或 ${card}/`);
    }
    if (tool.id === 155) {
      if (![cardTitle, post.title].every(title => /\bMuse\b/i.test(title))) {
        errors.push('#155 卡片搜尋標題與文章標題都要保留 Muse');
      }
      if (!links.includes(url) || !links.includes(url + '/builder') ||
          !links.some(href => /^https:\/\/(?:www\.youtube\.com\/watch\?v=|youtu\.be\/)BM9z1edWZiE(?:[?&#]|$)/.test(href))) {
        errors.push('#155 文章需連到研習簡報、指令組合器與研習影片');
      }
    }

    // 工具可能有簡稱，語意線索也不一定使用固定詞彙，只列出需人工確認的項目
    const name = tool.id === 155 ? 'Muse' : tool.title.match(/「([^」]+)」/)?.[1] || tool.title.split(/[｜|]/)[0];
    const terms = (tool.tags ?? []).map(compact).filter(term => term.length >= 2 && term !== compact(name));
    const hints: string[] = [];
    for (const [source, title, summary] of [
      ['卡片', cardTitle, tool.description], ['文章', post.title, post.excerpt],
    ]) {
      const text = title + ' ' + summary;
      if (tool.id !== 155 && !compact(title).includes(compact(name))) hints.push(`${source}標題核對工具名「${name}」`);
      if (!audienceHint.test(text)) hints.push(`${source}說明適用對象`);
      if (!usageHint.test(summary)) hints.push(`${source}摘要交代具體用途`);
      const normalized = compact(text);
      if (!terms.some(term => normalized.includes(term))) hints.push(`${source}標題或摘要核對工具標籤中的搜尋詞`);
    }
    if (!/範例|舉例|例如|實例|實作|步驟|怎麼|如何|？/.test(post.body)) hints.push('文章補上實例、步驟或常見問答');
    if (hints.length) warnings.push(`${label} → ${hints.join('、')}`);
  }
  console.log(`SEO／GEO 內容檢查涵蓋 ${recent.length} 張新工具卡及配套文章`);
  if (warnings.length) console.warn('請人工確認搜尋文案（不阻擋建置）\n' + warnings.join('\n'));
}

function* walkFiles(dir: string): Generator<string> {
  let entries: string[];
  try {
    entries = readdirSync(dir);
  } catch {
    return;
  }
  for (const entry of entries) {
    if (SCHOOL_NAME_SKIP_DIRS.has(entry)) continue;
    const full = join(dir, entry);
    let stats;
    try {
      stats = statSync(full);
    } catch {
      continue;
    }
    if (stats.isDirectory()) {
      yield* walkFiles(full);
      continue;
    }
    if (SCHOOL_NAME_SKIP_FILES.has(entry)) continue;
    if (SCHOOL_NAME_SCAN_EXTS.some((ext) => entry.endsWith(ext))) yield full;
  }
}

function checkSchoolName(): void {
  for (const dir of SCHOOL_NAME_SCAN_DIRS) {
    for (const file of walkFiles(resolve(ROOT, dir))) {
      let content: string;
      try {
        content = readFileSync(file, 'utf8');
      } catch {
        continue;
      }
      if (!content.includes('\u65b0\u660e')) continue;
      content.split('\n').forEach((line, index) => {
        if (!line.includes('\u65b0\u660e')) return;
        if (SCHOOL_NAME_ALLOW_MARKERS.some((marker) => line.includes(marker))) return;
        errors.push(
          `${file.slice(ROOT.length + 1)}:${index + 1}: 出現「\u65b0\u660e」——學校名應為「石門國小」或「桃園市龍潭區石門國民小學」`,
        );
      });
    }
  }
}

function run(): void {
  const tools = loadTools();
  checkPreviewAssets(tools);
  checkAddedAt(tools);
  checkHandwrittenBlog(tools);
  checkSearchContent(tools);
  checkSchoolName();

  if (errors.length > 0) {
    console.error(errors.join('\n'));
    console.error(`\n工具上架守門失敗：${errors.length} 個問題。`);
    process.exitCode = 1;
    return;
  }

  const external = tools.filter((tool) => !tool.isInternal);
  console.log(
    `工具上架守門通過：${external.length} 個外部工具的預覽圖／社群圖／addedAt／手寫長文齊全，學校名稱無誤植。`,
  );
}

try {
  run();
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`工具上架守門執行失敗：${message}`);
  process.exitCode = 1;
}
