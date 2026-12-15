// 新增 #155 Muse 研習簡報＋指令組合器（單一來源：server/data/tools.json）
import { readFileSync, writeFileSync } from 'node:fs';

const tool = {
  id: 155,
  title: 'Muse 研習簡報｜讓 AI 助理幫老師跑腿',
  description:
    '給老師的 Muse 入門研習簡報：註冊步驟、目標／範圍／格式／限制指令公式、日常情境與安全界線。另附指令組合器，選身分、挑情境就能拼出一句指令並複製。',
  detailedDescription:
    '《讓 AI 助理幫老師跑腿》是阿凱老師為石門國小老師準備的 Muse 入門實作研習簡報。Muse 是 Meta 推出的 AI 助理，可以把一件事交給它分步驟完成；這個網站教老師怎麼把話說清楚，以及哪些事不要交出去。\n\n## 研習簡報（34 張）\n\n- **一起註冊**：下載或開網頁、登入、兌換邀請碼、關掉模型訓練，每一步附常見卡關的處理方式。\n- **指令公式**：把目標、範圍、格式、限制四塊拼成一句話，附練習題。\n- **老師日常情境**：整理要回的信、每週行事曆、公文抓重點、用 Chrome 外掛查資料、比價做表格。\n- **安全與界線**：只限 18 歲以上、不放學生個資、數字自己核對、寄出或購買前先確認、不用的連接要撤銷。\n- 手機和平板自動切成閱讀版；電腦按 R 可切換，F 全螢幕，N 看講者備註。\n\n## 指令組合器\n\n- 四種身分：班導師、科任老師、行政・處室、生活日常，共 80 個情境。\n- 點情境後四塊積木自動填好，改幾個字就能複製；可加上定時執行、把常用指令存起來。\n- 範本以國小情境寫成，其他學段的老師改年級與內容即可使用。\n- [開啟指令組合器](https://cagoooo.github.io/muse-workshop/builder/)\n\n## 使用前看一下\n\n簡報和組合器本身**不呼叫任何 AI 模型**：組合器只在你的瀏覽器裡把文字拼起來，再由你貼到 Muse。Muse 需要自行註冊；簡報裡的功能與費用說明整理自公開報導和影片，簡報備註已註明數字未獨立查證，請以 Muse 官方畫面為準。',
  url: 'https://cagoooo.github.io/muse-workshop/',
  icon: 'Bot',
  category: 'teaching',
  previewUrl: '/previews/tool_155.webp',
  ogPreviewUrl: '/previews/og/tool_155.webp',
  tags: ['Muse', 'AI 助理', 'AI Agent', '教師研習', '研習簡報', '指令組合器', '提示詞', '定期任務', '個資安全', '班級經營', '行政減量'],
  audienceFit: {
    audiences: ['teacher'],
    teacherRoles: ['homeroom', 'subject', 'admin'],
    painPoints: ['teacher-workload', 'professional-learning', 'digital-literacy', 'administration', 'communication'],
    priority: 76,
    reasons: {
      teacher: '第一次把雜事交給 AI 助理、不知道指令怎麼下時，照目標、範圍、格式、限制四塊拼一句；簡報同時列出哪些資料不能給、哪些動作要先看過再同意。',
      homeroom: '家長通知單、回覆家長訊息、班會活動這類常做的事，在組合器點情境就有預先寫好的指令，限制欄已提醒不放學生姓名。',
      subject: '找閱讀素材、比較教學影片或準備單元活動時，可以換上自己的年級與主題；回來的網址和數字要再點開確認。',
      admin: '整理公文重點、信件與行事曆有現成情境；要辦校內 AI 助理研習的承辦人，也能參考 90 分鐘的時程與卡關處理。',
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
const eol = raw.includes('\r\n') ? '\r\n' : '\n';
let next = JSON.stringify(tools, null, 2).replace(/\n/g, eol);
if (raw.endsWith('\n')) next += eol;
writeFileSync(toolsPath, next);

const post = `const POST_155: BlogPost = {
  slug: 'muse-workshop-155-ai-assistant-for-teachers',
  title: '#155 讓 AI 助理幫老師跑腿：先把那一句話說清楚',
  excerpt:
    '交代 AI 助理做事，差別常在那一句指令。這份 Muse 研習簡報加指令組合器，用目標、範圍、格式、限制四塊積木，陪老師從第一次註冊走到第一件做完的事。',
  publishedAt: '2026-12-16',
  readingMinutes: 5,
  tags: ['AI 助理', '教師研習', '提示詞', '行政減量', '個資安全'],
  toolIds: [155, 149, 150],
  coverEmoji: '🤖',
  coverColor: 'orange',
  body: \`## 雜事不大，可是很多

下週要找三篇閱讀素材、要寫一張校外教學通知、信箱裡有幾封還沒回、公文附件有十幾頁。每一件都不難，難的是一直切換、一直盯著。

聊天型的 AI 是你問一句、它答一句，接下來還是自己做。Muse 這類 AI 助理的用法不一樣：你交代目標，它分步驟去查、去整理。問題也跟著來了：話沒說清楚，它就照自己的意思做；該停下來的地方沒先講好，就讓人不放心。

這份研習簡報和指令組合器，處理的就是這兩件事。

## 四塊積木拼成一句指令

- **目標**：要它完成什麼。
- **範圍**：年級、時間、資料從哪裡來。
- **格式**：表格、條列，還是三行重點。
- **限制**：哪些事它不能自己決定。

四塊裡最重要的是「限制」。「只讀信，不要寄出」「只查資料，不要下載或付費」這種話寫進指令，比事後補救省事。

## 指令組合器怎麼用

打開 [Muse 指令組合器](https://cagoooo.github.io/muse-workshop/builder/)，先選身分：班導師、科任老師、行政・處室，或生活日常。接著挑情境，一共 80 個。

例如班導師點「家長通知單」，四塊積木就填好了：分成標題、說明、注意事項、回條四段，先給草稿、不要直接寄出，不要出現學生姓名。畫面上用白底紅字標出【主題】和【年級】，換成自己的內容，按「複製指令」貼到 Muse。

常用的指令可以「存起來」，只留在這台裝置的瀏覽器。需要每週固定做的事，例如週一早上整理行事曆，可以加上定時執行。

## 簡報走一遍會碰到什麼

34 張投影片照研習的順序排：先看示範，一起註冊（含關掉模型訓練），練指令公式，再做五個日常情境：整理要回的信、每週行事曆、公文重點、用 Chrome 外掛查資料、比價做表格。最後是安全界線和實作分享。

投影用投影片版，老師自己拿手機看會自動切成閱讀版。電腦上按 R 切換版面，N 打開講者備註。

## 給想自己辦研習的人（情境示例，不是已發生的研習紀錄）

- **只有一節課**：只帶指令公式和組合器，每人挑一個自己下週真的要做的事，拼出一句指令，兩兩互看「限制」有沒有漏。
- **有 90 分鐘**：照簡報議程走，註冊和動手做的段落不要壓縮，安全那段也不要砍。
- **沒辦法現場註冊**：先用組合器練習把需求寫清楚，產出的句子也能改貼到學校平常用的其他 AI。

## 用之前先記住

- Muse 只限 18 歲以上使用，學生不能用。
- 姓名、成績、輔導紀錄都不要貼給它。
- 日期、金額、網址要自己點開核對。
- 寄出、刪除、購買之前看清楚再同意；不用的連接就關掉。
- 簡報裡的功能與費用整理自公開報導和影片，以 Muse 官方畫面為準。
- 簡報和組合器本身不呼叫任何 AI 模型。

## 配對工具推薦

- [#149 教師回覆小幫手技能包](/tool/149)：回覆家長訊息想固定一套語氣時。
- [#150 教師備課技能包](/tool/150)：要規劃一整份教案時。
- [#155 Muse 研習簡報](/tool/155)：本篇主角。

## 想試試？

→ [前往 #155 Muse 研習簡報](/tool/155)

先別急著連帳號。挑一件不用登入的事，把四塊積木填滿，看看它做得如何。
\`,
};

`;

const postsPath = 'client/src/blog/posts.ts';
const src = readFileSync(postsPath, 'utf-8');
const postsEol = src.includes('\r\n') ? '\r\n' : '\n';
const marker = 'export const POSTS: BlogPost[] = [';
if (!src.includes(marker) || src.includes('const POST_155')) throw new Error('posts.ts 狀態不符');
writeFileSync(postsPath, src.replace(marker, post.replace(/\n/g, postsEol) + marker + 'POST_155, '));
