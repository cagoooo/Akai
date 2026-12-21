// 新增 #156 公文自動填入小幫手（台灣學校公文自動化 Chrome 擴充功能・MIT 開源；單一來源：server/data/tools.json）
import { readFileSync, writeFileSync } from 'node:fs';

const tool = {
  id: 156,
  title: '公文自動填入小幫手｜學校公文自動化外掛',
  description:
    'MIT 開源 Chrome 擴充功能（桃園市實戰版）：一鍵簽辦、受會會核、決行批次歸檔、無障礙送校網、純本機轉寄 Email 與加入日曆；附外縣市四步改造手冊。',
  detailedDescription:
    '「公文自動填入小幫手」是專為台灣國中小學行政夥伴（各組組長、六處室主任與幹事）打造的開源 Chrome 擴充功能，目前以桃園市公文整合資訊系統（ODIS / EDMS）與各校 XOOPS 校網模組為完整實戰版本，並以 MIT 授權公開原始碼與外縣市改造手冊，讓全台各縣市學校都能自由改裝成自己的版本。\n\n## 核心功能\n\n- **主辦公文一鍵簽辦與受會快速會辦**：內建 5 位組長（資訊、教學、生教、事務、輔導）與 6 位處室主任去識別化範例，支援設定檔匯出匯入與本機關鍵字推薦範本；遇「306 分類號未立案」自動互試案次號 `01 ↔ 1` 並提示一鍵存回設定；受會／會核分頁提供快速會辦選單，核稿預設自動傳送、決行採選配開關、`退回` 永遠禁止自動送出。\n- **決行存查一鍵歸檔與批次核對**：單筆決行存查自動切換藍色「一鍵歸檔」；清單「批次歸檔核對」開窗預設全部不勾選，提供即時搜尋、全選、取消全選、顯示決行時間，逐件送出並在遇憑證視窗時自動暫停。\n- **一鍵送校網與 WCAG 2.2 無障礙轉檔**：免手動下載 PDF，自動解析一般函文、寬字距主旨、開會通知單與附件 QR Code 網址；自動辨識 PDF 附件第 1～2 頁標題避開「附件1／附件2」語意命名；非 XOOPS 校網可直接用「`</>` 複製無障礙 HTML」貼到任意系統，且絕不自動按儲存發布。\n- **純本機轉寄 Email、Google 日曆與小工具**：記憶體直抓附件不塞下載夾、自動略過干擾檔並標示速別、常用轉寄群組（匯出預設去除信箱）、零 API 一鍵加入 Google 日曆、限辦日期紅橘黃到期提醒、窄螢幕精簡模式、純本機本月省時統計，另附選用的 PowerShell + LibreOffice 本機 Office 轉 PDF 元件。\n\n## 快速資源\n\n- [桃園各校直接安裝（Chrome 線上應用程式商店）](https://chromewebstore.google.com/detail/mgngigfchifffeiajgekeeadcoglcfbe)\n- [5 步驟完整使用教學影片（YouTube）](https://youtu.be/HjLUcOu5ylQ)\n- [外縣市公文系統改造實戰手冊（ADAPTATION-GUIDE.md）](https://github.com/cagoooo/tw-school-gongwen-autofill/blob/main/docs/ADAPTATION-GUIDE.md)\n- [新縣市適配討論與問題回報（GitHub Issues）](https://github.com/cagoooo/tw-school-gongwen-autofill/issues)\n\n## 資安與使用前確認\n\n- **100% 本機運行、不呼叫任何外部 AI 模型**：所有 PDF 解析、關鍵字範本推薦、無障礙 HTML 轉換、Email 草稿與設定都只在自己的 Chrome 瀏覽器內執行，不傳送至任何第三方伺服器。\n- **絕不碰自然人憑證 PIN 碼**：本擴充功能永遠不讀取、不儲存、不代填任何憑證 PIN 碼或登入密碼。\n- **跨縣市說明**：桃園市各校可從 Chrome 商店直接安裝運用；其他縣市行政夥伴可照開源專案內 `docs/ADAPTATION-GUIDE.md` 與文章左下角「複製 AI 開發提示詞」，保留 60% 以上全台通用的 PDF 解析與無障礙引擎，只對接貴縣市的公文網域與表單欄位。',
  url: 'https://github.com/cagoooo/tw-school-gongwen-autofill',
  icon: 'Rocket',
  category: 'utilities',
  previewUrl: '/previews/tool_156.webp',
  ogPreviewUrl: '/previews/og/tool_156.webp',
  tags: [
    '公文系統',
    'Chrome 擴充功能',
    '行政減量',
    '無障礙公告',
    'WCAG',
    'PDF 解析',
    'MIT 開源',
    '一鍵簽辦',
    '批次歸檔',
    '跨縣市改造',
    'XOOPS 校網',
  ],
  audienceFit: {
    audiences: ['teacher'],
    teacherRoles: ['admin'],
    painPoints: ['administration', 'teacher-workload', 'accessibility', 'it-support', 'communication'],
    priority: 84,
    reasons: {
      teacher:
        '每天處理研習、競賽與開會通知單來文時，可把擬便簽、決行歸檔、無障礙校網公告與轉寄老師串成一鍵流程，全程在本機瀏覽器運行不外傳公文。',
      admin:
        '內建 5 位組長與 6 位處室主任一鍵範例，從主辦簽辦、受會會辦、決行批次歸檔到送校網與轉寄 Email 全涵蓋；外縣市組長也能直接 Fork 並照改造手冊改裝成在地公文系統版本。',
      academic:
        '教務處教學組與資訊組公文量最大：開會通知單與研習來文免下載即可直轉無障礙校網公告，附檔自動語意命名降低 AA 無障礙退件，也能一鍵加入 Google 日曆。',
      'student-affairs':
        '學務處宣導、比賽與活動公文常需同時送校網並轉寄導師，內建生教組長與學務主任範例，加上常用轉寄群組與限辦日期紅黃燈提醒，不怕漏辦。',
      'general-affairs':
        '總務處採購、工程與庶務公文多且附件常為 Word／Excel，內建事務組長與總務主任範例，搭配選用本機 LibreOffice 轉 PDF 元件與批次存查歸檔更省工。',
      counseling:
        '輔導室宣導與個案相關行政來文可在不經過外部 AI 與第三方伺服器的前提下，於本機完成擬辦範本套用、決行歸檔與校網宣導貼文整理。',
      other:
        '人事、會計主任與各處室幹事皆內建專屬範例（含會辦與核稿流程、決行選配開關與退回不自動送出防線），也能匯出設定檔分享給同校同事一鍵套用。',
    },
  },
  addedAt: new Date().toISOString(),
};

const toolsPath = 'server/data/tools.json';
const raw = readFileSync(toolsPath, 'utf-8');
const tools = JSON.parse(raw);
if (tools.some((t) => t.id === tool.id)) throw new Error('編號 156 已被使用');
const at = tools.findIndex((t) => t.id > tool.id);
tools.splice(at === -1 ? tools.length : at, 0, tool);
const eol = raw.includes('\r\n') ? '\r\n' : '\n';
let next = JSON.stringify(tools, null, 2).replace(/\n/g, eol);
if (raw.endsWith('\n')) next += eol;
writeFileSync(toolsPath, next);

const post = `const POST_156: BlogPost = {
  slug: 'gongwen-autofill-156-tw-school-open-source',
  title: '#156 把公文自動填入小幫手 MIT 開源：桃園開箱即用，全台各縣市四步改裝',
  excerpt:
    '每天在公文系統重複擬便簽、找檔號、存查歸檔、改無障礙公告貼校網？這套 MIT 開源 Chrome 擴充功能讓桃園各校一鍵開工，更整理了超過 60% 全台通用的核心與外縣市四步改造手冊。',
  publishedAt: '2026-12-21',
  readingMinutes: 6,
  tags: ['公文系統', 'Chrome 擴充功能', '行政減量', '無障礙公告', 'MIT 開源'],
  toolIds: [156, 123, 72],
  coverEmoji: '🚀',
  coverColor: 'green',
  body: \`## 每天點十幾次的事，其實都在重複同一套動作

早上打開學校公文系統，研習、比賽、開會通知單一字排開。同一份公文，往往要先點開來文看時間地點、開公文製作填檔號與擬辦送陳核、過幾天決行回來再點進去做存查歸檔；遇到要公告給老師或家長的來文，還得下載 PDF 本文和好幾個流水號附件，一段一段貼回校網編輯器，小心翼翼把「附件1、附件2」改成有意義的中文檔名，才不會被無障礙 AA 檢測擋下來。

這些動作本身都不難，但每件都做一遍，一天下來最耗神的往往不是決定怎麼辦，而是把同一批文字和檔案在不同視窗間搬來搬去。

「公文自動填入小幫手」最初是為了處理桃園市公文整合資訊系統（ODIS / EDMS）與校網公告而逐步磨出來的 Chrome 擴充功能，現在已正式整理成乾淨去識別化的 MIT 開源專案，分享給全台灣各縣市的學校行政夥伴一起運用與改裝。

> 60% 以上的核心引擎（台灣公文 PDF 解析、WCAG 2.2 無障礙 HTML 轉換、附件標題辨識、純本機 Email 轉寄與 Google 日曆連結）都依照行政院文書格式撰寫，跨縣市幾乎不用重寫。

## #156 幫行政組長與主任省下哪五件事？

**功能一：主辦公文一鍵簽辦與受會快速會辦** — 設定頁內建 5 位組長（資訊、教學、生教、事務、輔導）與 6 位處室主任一鍵範例，並可依主旨關鍵字在本機自動推薦擬辦範本。進入公文製作後自動填便簽、檔號、決行層級與平行會辦；遇到「306 分類號未立案」會自動互試案次號 \\\`01\\\` 與 \\\`1\\\`，檔號視窗也附一鍵存入設定按鈕。受會／會核分頁另提供快速會辦選單，核稿預設可自動傳送、決行採選配開關（預設關閉）、\\\`退回\\\` 永遠禁止自動送出。

**功能二：決行存查一鍵歸檔＋批次歸檔核對** — 單筆存查公文進入決行模式會自動切換成藍色「一鍵歸檔」；清單上方另提供「批次歸檔核對」視窗，開窗**預設全部不勾選**，可即時搜尋主旨或決行時間，支援「全選（只勾篩選可見列）」「取消全選」與遇憑證視窗自動暫停續送。

**功能三：一鍵送校網＋WCAG 2.2 AA / AAA 無障礙轉檔** — 在公文清單點「送校網」，直接在記憶體讀取本文與附件開啟貴校新增公告頁，免塞滿下載資料夾。可解析寬字距「主　旨：」、開會通知單完整欄位與附件 PDF 裡的報名 QR Code 網址；附件會從公文附件欄與 PDF 第 1～2 頁辨識真實標題，避開「附件1／附件2」語意命名地雷。不是 XOOPS 校網的學校，也能免改程式直接使用「\\\`</>\\\` 複製無障礙 HTML」貼到任意校網編輯器，且擴充功能絕不自動按下儲存發布。

**功能四：純本機轉寄 Email、Google 日曆與限辦提醒** — 清單與編輯頁（\\\`Alt+Shift+E\\\`）都能在記憶體整理好信件草稿與附件、過濾操作手冊干擾檔並標示速別；支援常用轉寄群組（匯出設定檔時預設自動移除信箱），也能零 API 一鍵把活動時間地點帶入 Google 日曆。清單另會以紅橘黃標示「限辦日期」並避開巢狀表格誤抓「收創日期」，搭配窄螢幕精簡模式、一鍵複製本頁清單與純本機省時統計。

**功能五：選用本機 Office 轉 PDF 元件** — 隨附純 PowerShell 搭配 LibreOffice 的 Native Messaging 元件（\\\`extension/native/\\\`），校網拒收 \\\`.docx\\\`／\\\`.xlsx\\\` 時可在本機自動轉成 PDF 上傳。

## 真實技術棧與資安邊界

- **架構**：Chrome Manifest V3、原生 JavaScript（ISOLATED + MAIN world 雙世界分工）、PDF.js 離線解析、選用 PowerShell + LibreOffice Native Messaging。
- **100% 本機運行、零外部 AI**：所有解析、關鍵字推薦與轉檔都在自己的瀏覽器本機完成，**不呼叫任何外部 AI 模型，也不將公文上傳至第三方伺服器**。
- **絕不碰自然人憑證 PIN 碼**：擴充功能永遠不讀取、不儲存、不代填任何憑證 PIN 碼或登入密碼；\\\`debugger\\\` 權限僅於送出最後一步對「確定」按鈕送出單次滑鼠點擊（避免瀏覽器擋下 HiPKI 彈窗觸發 P11 錯誤），點完立即中斷附加。
- **桃園各校直接安裝**：[Chrome 線上應用程式商店](https://chromewebstore.google.com/detail/mgngigfchifffeiajgekeeadcoglcfbe) ｜ [5 步驟完整教學影片（YouTube）](https://youtu.be/HjLUcOu5ylQ)

## 外縣市行政組長怎麼改裝成自己縣市的版本？

開源專案刻意把「全台通用引擎」與「縣市網頁轉接層」分開，並附上完整的 [外縣市改造實戰手冊（ADAPTATION-GUIDE.md）](https://github.com/cagoooo/tw-school-gongwen-autofill/blob/main/docs/ADAPTATION-GUIDE.md)：

1. **直接沿用超過 60% 核心**：\\\`parser.js\\\`（PDF 與無障礙 HTML）、\\\`options.html/js\\\`、\\\`sign-templates.js\\\` 與 \\\`native/\\\` 幾乎不必重寫。
2. **只對接 3 個縣市接點**：改 \\\`manifest.json\\\` 網域權限、用 F12 查貴縣市公文清單表頭對齊 \\\`odis.js\\\`，再視需求決定是否對接公文編輯器 \\\`edms.js\\\`。
3. **直接按左下角「🤖 複製 AI 開發提示詞」**：這篇文章左下角已經內建專屬的「外縣市公文系統改造流程提示詞」，貼給自己的 AI 助手（Claude、ChatGPT、Gemini、Codex 等）並填入貴縣市系統資訊，它就會一步步帶你檢查環境、遮罩取樣、走最小可用版本（MVP）並產出貴縣市專屬的改造紀錄說明檔。

## 跨縣市改裝情境示例（情境示例，非他校實際上線紀錄）

- **情境一：只想先解決無障礙校網公告與轉寄 Email** — 不必一開始就碰公文編輯器與憑證送出。只要換上貴縣市公文網域、讓清單頁抓得到本文與附件 PDF，就能立刻啟用無障礙 HTML 複製、附檔語意命名、純本機轉寄 Email 與 Google 日曆，把最花時間的文書搬運先省下來。
- **情境二：桃園各校校內跨處室推廣** — 資訊組長先從 Chrome 商店安裝並填好貴校首頁網址與通用範本，匯出設定檔（預設自動去除個人轉寄信箱）傳給教學、生教、事務、輔導組長與各處室主任一鍵匯入，再搭配設定頁紅底「▶ 教學影片」按鈕，不用逐台電腦重頭設定。

## 配對工具推薦

- [#123 校網無障礙 AA 遷移操作平台](https://cagoooo.github.io/school-web-migration-playbook/)：同步檢查全校校網配色、區塊與無障礙送審清單。
- [#72 動支及黏存單自動產生系統](https://cagoooo.github.io/budget/)：同為 PDF.js 本機解析公文與報價單、自動填入行政表單的省工工具。
- [#156 公文自動填入小幫手](https://github.com/cagoooo/tw-school-gongwen-autofill)：本篇主角（MIT 開源倉與改造手冊）。

## 適用對象

- 桃園市各級學校資訊組長、教學／生教／事務／輔導組長與六處室主任（Chrome 商店直接安裝）
- 台北、新北、台中、台南、高雄等其他縣市想自製公文自動化工具的學校資訊組長與行政夥伴（Fork 並搭配左下角 AI 改造提示詞）

## 想試試或改裝成貴縣市版本？

→ [前往 #156 公文自動填入小幫手（GitHub MIT 開源倉）](https://github.com/cagoooo/tw-school-gongwen-autofill)

桃園各校可以直接從專案頁點進 Chrome 商店安裝並看 5 步驟教學影片；外縣市組長歡迎點左下角「🤖 複製 AI 開發提示詞」，把這套工具帶回自己的縣市一起進化，也歡迎到 [GitHub Issues](https://github.com/cagoooo/tw-school-gongwen-autofill/issues) 分享貴縣市公文系統的改裝心得！
\`,
};

`;

const postsPath = 'client/src/blog/posts.ts';
const src = readFileSync(postsPath, 'utf-8');
const postsEol = src.includes('\r\n') ? '\r\n' : '\n';
const marker = 'export const POSTS: BlogPost[] = [';
if (!src.includes(marker) || src.includes('const POST_156')) throw new Error('posts.ts 狀態不符');
writeFileSync(postsPath, src.replace(marker, post.replace(/\n/g, postsEol) + marker + 'POST_156, '));
console.log('✓ 已寫入 #156 工具資料與手寫長文 POST_156');
