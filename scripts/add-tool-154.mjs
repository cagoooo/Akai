// 新增 #154 能源知識王（單一來源：server/data/tools.json），並把手寫長文 POST_154 插進 posts.ts
import { readFileSync, writeFileSync } from 'node:fs';

const tool = {
  id: 154,
  title: '能源知識王｜能源競賽活動網站＋閱讀理解',
  description:
    '把能源教育競賽做成一個網站：過關步驟、上傳準備清單、QR Code 與活動海報一頁看完，另有六年級能源閱讀理解文章，可線上閱讀、放大字體、列印或下載 Word 學習單。',
  detailedDescription:
    '《能源知識王》是桃園市龍潭國民小學辦理能源教育線上競賽時使用的活動網站。競賽已於 115 年 12 月 7 日結束，網站保留供參考：想辦類似的闖關活動，可以看它怎麼安排頁面；閱讀文章則平時就能拿來上課。\n\n## 活動頁\n\n- **過關步驟**：作答、合照、送出前截圖、上傳，四步驟分格說明，並特別提醒最容易漏掉的一步。\n- **上傳準備清單**：三張截圖準備好一張就打勾，勾選只存在自己的裝置。\n- **QR Code 與海報**：可投影讓學生掃描，海報可點開放大。\n- **新版本提示**：網站更新時畫面下方出現「立即更新」按鈕。\n\n## 能源閱讀理解\n\n- 《給發燙地球的退燒處方》：依經濟部能源署「節約能源 闖關遊戲」題庫改寫的故事體長文，段落有編號，附選擇題與問答題。\n- 可放大縮小字體、直接列印，或下載 Word 學習單與含題庫 106 題的完整版（含解答）。\n\n## 使用前看一下\n\n截圖上傳表單限原辦理學校的帳號登入；能源題庫在能源署網站上作答。本站不呼叫任何 AI 模型。能源政策可能調整，授課時請以政府最新公告為準。',
  url: 'https://cagoooo.github.io/energy-knowledge-king/',
  icon: 'Lightbulb',
  category: 'reading',
  previewUrl: '/previews/tool_154.webp',
  ogPreviewUrl: '/previews/og/tool_154.webp',
  tags: ['能源教育', '節能減碳', '閱讀理解', '學習單', '再生能源', '競賽活動網站', 'QR Code', '可列印', 'Word 下載', '國小高年級'],
  audienceFit: {
    audiences: ['teacher', 'student'],
    schoolLevels: ['elementary'],
    teacherRoles: ['homeroom', 'subject', 'admin'],
    painPoints: ['reading-literacy', 'lesson-planning', 'event-management'],
    priority: 72,
    reasons: {
      teacher: '要上能源教育又想兼顧閱讀理解時，直接投影文章、放大字體就能帶讀，也能下載 Word 學習單印給學生。',
      student: '跟著小安和阿公當能源偵探，讀完回答問題，順便知道冷氣、冰箱和上學方式怎麼做比較省能源。',
      homeroom: '晨讀或彈性課可以讀一篇、討論幾題，最後請學生說出願意在家做的兩件節能行動。',
      subject: '自然、社會或國語課談能源與環境議題時，有現成的長文與比較、推論題可用。',
      admin: '要辦校內能源教育闖關活動的承辦人，可以參考它把步驟、注意事項、QR Code 與海報整理在同一頁的做法。',
    },
  },
  addedAt: new Date().toISOString(),
};

const toolsPath = 'server/data/tools.json';
const raw = readFileSync(toolsPath, 'utf-8');
const tools = JSON.parse(raw);
if (tools.some((t) => t.id === tool.id)) throw new Error('編號已被使用');
const at = tools.findIndex((t) => t.id > tool.id);
tools.splice(at === -1 ? tools.length : at, 0, tool);
let out = JSON.stringify(tools, null, 2) + (raw.endsWith('\n') ? '\n' : '');
if (raw.includes('\r\n')) out = out.replace(/\n/g, '\r\n');
writeFileSync(toolsPath, out);

const body = `## 一份題庫，能不能讀成一個故事

能源教育常見的做法是上網闖關：選一個答案、按下一題。孩子很快就記住哪個選項是對的，卻不一定說得出為什麼。

《能源知識王》原本是一個能源教育線上競賽的活動網站。競賽結束後，我們把能源署「節約能源 闖關遊戲」題庫裡的知識，改寫成一篇可以慢慢讀、可以討論的文章。

## 閱讀頁有什麼

**一篇故事體長文。** 《給發燙地球的退燒處方》從小安把冷氣開到最強說起，阿公帶著小安一路追查：地球為什麼變熱、能源有哪些、臺灣的能源從哪裡來、家裡怎麼省電、自己能做什麼。

**不只找答案的題目。** 除了擷取訊息，還有推論、整合應用和問答題，例如「淨零排放和完全不排放有什麼不同」。參考答案預設收合。

**上課用得到的小功能。** 投影時可以放大字體，也能直接列印，或下載 Word 學習單；另有含 106 題與解答的完整版。

## 活動頁有什麼

四步驟過關說明、三張截圖的準備清單、可投影的 QR Code 和活動海報放在同一頁。想辦類似活動的老師，可以參考這樣的安排。競賽已於 115 年 12 月 7 日結束，上傳表單限原辦理學校的帳號。

## 課堂可以這樣排（情境示例，不是已發生的課堂紀錄）

- **第一段**：投影文章，一人讀一段，遇到「碳足跡」「淨零排放」停下來用自己的話說一次。
- **第二段**：兩人一組做選擇題，答案不同時回文章找段落編號當證據。
- **回家**：和家人看一次電費單，挑兩件做得到的節能行動，下次回來分享。

## 使用前看一下

- 參考答案和 Word 檔是公開的，要拿同樣的題目當評量時請另行出題。
- 能源政策可能調整，請以政府最新公告為準。
- 本站不呼叫任何 AI 模型。

## 配對工具推薦

- [#136 好文章一鍵變題組](/tool/136)
- [#12 PIRLS閱讀理解網](/tool/12)
- [#154 能源知識王](/tool/154)

## 想試試？

→ [前往 #154 能源知識王](/tool/154)

先投影第一段，問孩子一句：「地球又不是人，怎麼會發燒？」
`;
if (body.includes('\`')) throw new Error('內文不可含反引號');

const postsPath = 'client/src/blog/posts.ts';
let posts = readFileSync(postsPath, 'utf-8');
const nl = posts.includes('\r\n') ? '\r\n' : '\n';
const post = `const POST_154: BlogPost = {
  slug: 'energy-knowledge-king-154-reading-comprehension',
  title: '#154 能源知識王：把闖關題庫讀成一個故事',
  excerpt:
    '能源教育不只選答案：把題庫知識改寫成小安和阿公的能源偵探故事，可投影、列印、下載學習單，並保留能源競賽活動頁供辦理活動參考。',
  publishedAt: '2026-12-10',
  readingMinutes: 4,
  tags: ['能源教育', '閱讀理解', '節能減碳', '學習單', '活動網站'],
  toolIds: [154, 136, 12],
  coverEmoji: '💡',
  coverColor: 'green',
  body: \`${body}\`,
};
`.replace(/\r?\n/g, nl);
const marker = 'export const POSTS: BlogPost[] = [';
if (!posts.includes(marker)) throw new Error('找不到 POSTS');
posts = posts.replace(marker, () => `${post}${nl}${marker}POST_154, `);
writeFileSync(postsPath, posts);
console.log('ok');
