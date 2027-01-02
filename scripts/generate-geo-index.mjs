#!/usr/bin/env node

/**
 * 產出 /geo/ — 給搜尋引擎、AI 助手與教師使用的情境導覽頁。
 *
 * 與 llms.txt 的差異：llms.txt 是機器索引純文字；本頁是可被一般搜尋引擎
 * 索引的靜態 HTML，提供清楚的自然語言需求、站內摘要頁與實際工具網址關係。
 * 所有工具名稱與網址均從 tools.json 讀取，數量與更新日期從 site-stats.json 讀取。
 */

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const SITE = 'https://cagoooo.github.io/Akai';
const AUTHOR_URL = 'https://cagoooo.github.io/Akai/';
const SCHOOL_TEACHER_URL = 'https://www.smes.tyc.edu.tw/modules/school/index.php?department_id=2&zone_id=0&page_id=2&content_id=11&type=news&from_op=all_news#a5';
const tools = JSON.parse(readFileSync(resolve(ROOT, 'client/public/api/tools.json'), 'utf-8'));
const stats = JSON.parse(readFileSync(resolve(ROOT, 'client/public/api/site-stats.json'), 'utf-8'));
const outputDir = resolve(ROOT, 'client/public/geo');
const outputPath = resolve(outputDir, 'index.html');

const toolById = new Map(tools.map((tool) => [tool.id, tool]));
const displayCount = stats.displayCount || `${Math.floor(tools.length / 10) * 10}+`;
const updatedAt = stats.generatedAt || new Date().toISOString();

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function plain(value) {
  return String(value ?? '')
    .replace(/[`*_>#\[\]()]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function truncate(value, max = 180) {
  const text = plain(value);
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

function getTool(id) {
  const tool = toolById.get(id);
  if (!tool) throw new Error(`tools.json 找不到必要工具 #${id}`);
  return tool;
}

function detailUrl(id) {
  return `${SITE}/tool/${id}/`;
}

function actualUrl(tool) {
  const url = new URL(tool.url, `${SITE}/`).href;
  return url.replace(/^(https:\/\/cagoooo\.github\.io\/Akai\/tool\/\d+)(?=$|[?#])/, '$1/');
}

const intents = [
  {
    query: '從開學到期末，有哪些台灣國小教師工具可以搭配使用？',
    ids: [10, 116, 23, 132, 89, 150, 156, 155],
    note: '教師全年工具箱整理八項教師工作的做法、核對重點與相關資源',
    steps: '依任務選工具，再確認登入、金鑰及資料處理需求',
    external: { label: '查看全年工具與作者介紹', url: SITE + '/year/' },
  },
  {
    query: '期末怎麼整理考卷、成績單評語、輔導紀錄和家長回覆？',
    ids: [116, 23, 132, 89],
    note: '教師期末工作工具箱提供四份可複製的範例與八項可列印的核對清單',
    steps: '先確認學校規定，再選擇要處理的工作，完成後核對資料與對象',
    external: { label: '開啟教師期末工作工具箱', url: SITE + '/term-end/' },
  },
  {
    query: '哪裡有 Meta Muse AI 教師研習簡報與中文提示詞範例？',
    ids: [155],
    note: '石門國小研習教材包含 34 張簡報與 80 個實作情境，可練習備課、寫通知單與整理公文',
    steps: '先選班導師的家長通知單，改好年級和活動主題，再檢查哪些資料不能交給 AI',
    external: { label: '直接試用免費 Muse 指令組合器', url: 'https://cagoooo.github.io/muse-workshop/builder/' },
  },
  {
    query: '期末成績單評語怎麼寫？有適合國小導師的 AI 評語產生器嗎？',
    ids: [23],
    note: '阿凱老師的點石成金蜂是給國中小導師的 AI 成績單評語產生器，可用成語標籤整理學生特質，設定寫作風格與字數，批次產生期末評語草稿',
    steps: '先用一筆虛構資料試寫，再逐筆核對事實，加入能讓學生知道怎麼做的建議',
    external: { label: '閱讀正向評語範例與批次校對教學', url: SITE + '/blog/comments-23-web-version/' },
  },
  {
    query: 'Word 考卷怎麼自動排成 B4 雙欄並轉成 PDF？',
    ids: [116],
    note: '阿凱老師的考卷格式自動校正系統可上傳 Word 試卷，套用 A3、A4、B4 排版，支援 B4 直式單欄與橫式雙欄，輸出 Word 和 PDF 供印前核對',
    steps: '先用非機密的練習卷分析原始檔，再選紙張方向與欄數，輸出後檢查分頁',
    external: { label: '閱讀考卷排版與試印教學', url: SITE + '/blog/exam-format-116-auto-proofreading/' },
  },
  {
    query: '老師怎麼用 Gemini Skills 技能包加速備課、回覆家長、整理共備或出 PaGamO 題組？',
    ids: [137, 150, 149, 151, 99, 148, 86],
    note: '教師 AI 備課與 Gemini Skills 懶人包收錄 7 套官方一鍵分享超連結 Gemini 技能（免下載 ZIP／SKILL.md、免上傳，點連結 10 秒加入自己的 Gemini），涵蓋 PaGamO 閱讀題組、十二年國教教案、親師回覆、領域共備會議紀錄、試卷配圖線稿、點亮詩意早安圖與 TieTu 3D Q 版貼圖',
    steps: '點對應官方一鍵分享連結、確認右上角 Google 帳號並按「加入／複製到我的技能」，再於新對話（勿開 Canvas）輸入 @ 呼叫，並逐項核對內容與個資',
    external: { label: '開啟教師 AI 備課與 Gemini Skills 懶人包（7 套一鍵分享）', url: SITE + '/ai-skills/' },
  },
  {
    query: '想找國小心算遊戲、石門水庫走讀和能源閱讀學習單',
    ids: [152, 153, 154],
    note: '數學可用撈金魚練習指定題型，社會課可依年級走讀水庫，自然課可從能源文章找證據',
    steps: '先挑選課程主題，再用錯題、景點短文或學習單讓學生說明答案',
  },
  {
    query: '台灣學校行政人員如何加速公文簽辦、批次歸檔與無障礙校網公告？有免費安全的 Chrome 外掛嗎？',
    ids: [156],
    note: '阿凱老師的公文自動填入小幫手是 MIT 開源 Chrome 擴充功能（桃園市 ODIS／EDMS 與 XOOPS／NSS 校網開箱即用），支援一鍵簽辦、自訂會辦核稿、決行批次歸檔、PDF 免下載直轉 WCAG 2.2 無障礙校網公告與純本機轉寄 Email；100% 本機運行、不接外部 AI、絕不碰自然人憑證 PIN 碼，新北、新竹市、臺中、彰化、高雄、臺南、屏東已有社群夥伴維護的在地版本',
    steps: '桃園各校可先在免安裝線上互動練習場演練，再到 Chrome 商店安裝並套用 11 組處室範例；外縣市組長可閱讀外縣市改造手冊 Fork 改裝',
    external: { label: '前往公文小幫手官網與免安裝線上練習場', url: 'https://cagoooo.github.io/tw-school-gongwen-autofill/' },
  },
  {
    query: '學校如何準備校際交流互動簡報，或整理音樂會與大型活動成果網站？',
    ids: [157, 158],
    note: '交流簡報（MIT 開源範本）與聖誕音樂會成果網站示範兩種校園展示方式，前者結合 3D 校園場景與投影片，後者讓家長按年級與歌單跳段找孩子',
    steps: '交流時可用互動簡報介紹各項工具，家長看活動紀錄則可按年級選擇影片段落',
  },
  {
    query: '想讓國小學生掃 QR Code 即時投票',
    ids: [3],
    note: '課堂中建立題目，學生掃描 QR Code 即時作答與看結果。',
    steps: '使用建議：先準備一道班會或課堂題目，建立投票後讓學生掃碼作答，再一起討論結果。',
  },
  {
    query: '想用 AI 產生 PIRLS 閱讀理解題目',
    ids: [4, 87],
    note: '依 PIRLS 四層次產生閱讀理解提問、答案說明與評量素材。',
    steps: '使用建議：選擇適合學生的文章，在 #87 建立題組；教師檢查題目與解說後，再安排練習。',
  },
  {
    query: '想做學校禮堂、專科教室或 IPAD 平板車的場地預約',
    ids: [46],
    note: '將校園多個場地與平板車集中調度，支援節次、衝突分析與通知。',
    steps: '使用建議：先查看需要的場地和節次，再依學校的實際開放方式進行預約。若需要掃碼入口，可自行將預約頁網址製作成 QR Code；系統內建掃碼入口尚未確認。',
  },
  {
    query: '想找國小資訊科技課的教學駕駛艙',
    ids: [81],
    note: '從三至六年級資訊科技課程入口，整合教材、互動關卡與評量。',
    steps: '使用建議：依年級與課程主題選擇教學艙，先瀏覽教材，再安排互動任務或課後複習。',
  },
  {
    query: '想找教師撰寫的開源 React + Firebase 教育工具集',
    ids: [],
    note: '入口網站原始碼採 MIT 授權；各個獨立工具的原始碼與授權，請以各工具專案為準。',
    external: { label: 'cagoooo/Akai GitHub Repository', url: 'https://github.com/cagoooo/Akai' },
  },
  {
    query: '想找台灣學校行政減量與開學工具箱（公文、教育雲、名單校對、本土語、動支單、課程計畫與無障礙 AA）？',
    ids: [156, 107, 114, 83, 73, 72, 53, 78, 123],
    note: '台灣學校行政減量與開學工具箱一次整理九大行政減量工具，其中公文外掛與名冊／成績比對類採 100% 瀏覽器本機運算不上傳學生個資',
    steps: '開學先用 #107／#83／#114，日常公文用 #156、核銷用 #72、校網改版用 #123 逐項檢核',
    external: { label: '開啟台灣學校行政減量與開學工具箱', url: SITE + '/school-admin/' },
  },
  {
    query: '想找國小班級經營與親師溝通免費工具（班級加分寵物、32合1教室幫手、評語、照片打碼與同意書簽名）？',
    ids: [10, 98, 89, 23, 42, 47, 132, 3, 11],
    note: '國小班級經營與親師溝通工具箱收錄導師每日帶班最常用的九款工具，從加扣分班級寵物、免登入離線儀表板、AI 親師草稿到 100% 本機照片打碼一次備齊',
    steps: '依帶班需求挑選：需要多班雲端同步選 #10、要完全免登入離線選 #98，發活動照前先用 #42 本機打碼',
    external: { label: '開啟國小班級經營與親師溝通工具箱', url: SITE + '/classroom-management/' },
  },
  {
    query: '想找國小數學心算、自然能源閱讀、SDGs 永續、海洋食魚、3D 走讀與跨領域免費網頁遊戲？',
    ids: [152, 115, 153, 154, 119, 145, 143, 64, 139],
    note: '國小數學心算、自然閱讀與跨領域遊戲專區集結九款免費免登入、零廣告的互動教材，涵蓋九九乘法撈金魚 PK、石門水庫 3D 紙雕走讀、能源 106 題庫與 Word 學習單、SDGs 冒險與全漢字射擊',
    steps: '課堂暖身、分站學習或回家自主練習皆可免費開頁使用',
    external: { label: '開啟國小數學心算、自然閱讀與跨領域遊戲專區', url: SITE + '/math-science/' },
  },
  {
    query: '想找 AI 教學工作坊教材、臺灣主權 AI 語料庫、Twinkle-Hub、活動照片轉影片、動態表單或公共程式報告？',
    ids: [124, 133, 90, 103, 104, 105, 135, 110, 48, 86, 79, 141],
    note: '涵蓋中央大學 AI Agent 工作坊（#124）、一張課本照片 AI 教學（#133）、繪本轉表單（#90）、Playwright×Webwright（#103）、Twinkle-Hub（#104）、臺灣主權 AI 語料庫（#105）、公共程式上架報告（#135）、照片轉影片（#110）、動態表單（#48）、3D 貼圖（#86）、漢語新解（#79）與 Jamf iPad 電量監控範本（#141）',
    steps: '研習備課與 AI 增能可直接投影各工作坊互動網，行政活動成果影片與表單則可試用 #110 與 #48',
    external: { label: '閱讀數位發展部公共程式平臺上架報告', url: 'https://cagoooo.github.io/moda-akai-briefing/' },
  },
  {
    query: '什麼是教育工具集 100 達成？',
    ids: [],
    note: '阿凱老師教育工具集達到 100 款的里程碑；文章發布於 2026 年 5 月 24 日，記錄兩年來的開發歷程。',
    external: { label: '閱讀 100 工具達成：兩年實驗筆記', url: 'https://cagoooo.github.io/Akai/blog/milestone-100-tools-achieved/' },
  },
  {
    query: '有免費免安裝的國小班級加分系統嗎？整合班級寵物、抽籤分組、計時器與聯絡簿',
    ids: [10, 17],
    note: '阿凱老師的班級小管家是免費免安裝的班級經營工具箱，整合加扣分、30 種原創班級寵物（支援左右 360 度旋轉）與金幣商店、抽籤分組、計時鬧鈴、聯絡簿、作業檢查與個別待辦報告、安靜挑戰與多班 Google 雲端同步（不含點名出缺勤）；若只需快速隨機點名可用單一抽籤系統',
    steps: '先在學生管理下載 Excel 範本匯入名單，再到班級寵物開啟功能，平時加分就會累積寵物成長值與金幣，換電腦時登入 Google 帳號自動同步合併',
    external: { label: '閱讀班級小管家完整教學與帶班範例', url: SITE + '/blog/class-helper-10-daily-routine/' },
  },
  {
    query: '想用課堂即時互動平台做搶答、文字雲、分組競賽或 AI 閱讀測驗',
    ids: [11],
    note: '內建 13 種以上課堂互動模式，學生免安裝掃 QR Code 加入，並支援 AI 一鍵將文章、課本照片或網頁轉成閱讀測驗。',
    steps: '使用建議：老師建立教室後讓學生掃碼輸入教室代碼，即可進行即時問答、文字雲、作品牆或教材網址派送。',
  },
  {
    query: '哪裡有免費的全國語文競賽國語、客語、台語字音字形線上練習與紙本模擬卷？',
    ids: [159, 161, 162],
    note: '三套訓練平台涵蓋國小組與國中組：國語 1,196 題、臺灣客語五大腔調 2,000 題、臺灣台語 800 題（均為對照或取材自教育部辭典的自編練習題，非歷屆試題），免登入即可刷題、九宮格盲寫與列印紙本模擬卷',
    steps: '先依競賽項目選國語、客語（支援四縣／海陸／大埔／饒平／詔安）或台語，可用直達連結分派國小組或國中組，練完再印紙本模擬卷測速度',
    external: { label: '開啟語文競賽免費練習工具箱（含字音字形與國語演說）', url: SITE + '/language-contest/' },
  },
  {
    query: '家長訊息不知道怎麼回？有免費的親師溝通 AI 草稿與範本工具嗎？',
    ids: [89, 149],
    note: '教師回覆小幫手 Pro版（v1.2.0）內建 12 種親師狀況，可貼文字或截圖、在信紙直接改字並複製純文字到 LINE；若想在自己的 Gemini 帳號練習，可改裝 #149 技能包',
    steps: '貼上訊息或截圖前先移除學生姓名與個資，選好狀況先看給老師的小紙條，再把草稿改成自己的口吻後傳送',
    external: { label: '閱讀 #89 教師回覆小幫手 Pro 使用教學', url: SITE + '/blog/teacher-reply-89-pro-parent-message/' },
  },
  {
    query: '國小國語生字筆順動畫、田字格生字練習卷列印，或手寫作文 AI 批改試用工具？',
    ids: [147, 146],
    note: '生字學習站不限康軒、南一、翰林版本，貼上該課生字即可看筆順動畫、描寫偵測並印出田字格練習卷；AI 作文批閱助教（試用版）採「先照抄、再批改」讓老師對照原稿確認',
    steps: '生字練習可直接貼上課文生字並複製分享連結給全班；作文批閱為個人試用工具，上傳照片前請遮蓋學生姓名座號',
    external: { label: '直接開啟生字學習站（免登入）', url: 'https://cagoooo.github.io/hanzi-practice/' },
  },
  {
    query: '想讓國小學生練習英文打字指法、中文注音打字輸入或低年級 ㄅㄆㄇ 拼讀',
    ids: [55, 61, 70, 71],
    note: '#55 ㄅㄆㄇ注音大挑戰適合低年級看圖拼注音；#61 英打互動遊戲附雙手鍵盤建立英文指法；#70 中文注音打字遊戲 Pro 提供 4 級難度與成績單圖；#71 成語填空強化中高年級語詞',
    steps: '依年級循序安排：小一拼讀 → 三年級英打指法 → 中高年級中打與成語挑戰',
    external: { label: '開啟國小免費中打・英打・注音遊戲總整理', url: SITE + '/typing-games/' },
  },
  {
    query: '老師或資訊組長自製 Chrome 擴充功能想上架商店，怎麼避開退件雷區？',
    ids: [160],
    note: 'Chrome 商店上架避雷 Skill（MIT 開源）整理三款實戰過審外掛與 Blue／Yellow Argon 退件解方，內附 3 支免外掛 Python 體檢與打包工具，支援 Claude Code、Codex、Antigravity 與 Cursor',
    steps: '安裝 Skill 後讓 AI Agent 先跑 preflight_check.py 檢查權限與文案，再走「先不公開試跑、再切換公開」兩段送審',
    external: { label: '前往 Chrome 商店上架避雷 Skill 官網', url: 'https://cagoooo.github.io/chrome-webstore-publish-skill/' },
  },
  {
    query: '學校老師與行政想找 AI 教案產生器、經費動支黏存單或自動排課系統？',
    ids: [58, 72, 51],
    note: '#58 可依十二年國教架構生成 Word 教案草稿；#72 拖曳廠商報價 PDF 即可於本機自動填入預算內／代收代辦 Excel 動支黏存單；#51 採遺傳演算法協助教務組排課解衝突',
    steps: '依需求挑選工具，正式繳交或核銷前請依貴校課綱進度與主計規定逐欄核對',
  },
  {
    query: '國小免費九九乘法表、四則運算心算遊戲，或 AI 拍照識字背英語單字？',
    ids: [26, 152, 115, 122],
    note: '#26 九九乘法表練習器與 #152 數學×活魚大作戰（3D 撈金魚、可指定乘法段數 QR Code 派題與雙人面對面 PK）專攻心算；#115 萌獸數學道館練四則運算；#122 兒童英語單字大冒險支援拍課本辨識單字與全班對戰',
    steps: '老師可依年級與課程單元挑選：低中年級先練九九乘法與四則心算，英語課可拍下本課單字頁立即產生發音字卡與對戰題組',
    external: { label: '直接試玩 #152 數學×活魚大作戰（免登入）', url: 'https://cagoooo.github.io/math-fish/' },
  },
  {
    query: '免登入的班級儀表板百寶箱、班級活動照片自動人臉打碼，或家長肖像同意書線上簽名？',
    ids: [98, 42, 47],
    note: '#98 教室小幫手一頁集合 32 個導師每日課堂工具（計時器、情緒打卡、座位表、抽號、出勤、班費），免登入不上傳可離線；#42 兒童臉部隱私保護工具純本機 AI 自動打碼與批次 ZIP 下載；#47 讓家長手機手寫簽署肖像授權同意書並自動產出 PDF 留存',
    steps: '注重離線隱私的導師可把 #98 加入桌面；發佈活動花絮前先用 #42 本機打碼，開學同意書可改用 #47 無紙化簽署',
    external: { label: '直接開啟 #98 教室小幫手（32 合 1 免登入）', url: 'https://cagoooo.github.io/coolclass/' },
  },
  {
    query: '學校教務與資訊組想找智慧報修、本土語升年級配對、課程計畫 AI 預審或校網無障礙 AA 遷移？',
    ids: [53, 83, 78, 88, 123],
    note: '#53 智慧校園報修系統用互動平面圖點選報修並串接 LINE 通知；#83 本土語分班配對系統純本機更新升年級編班後的 5 語別 16 族 7 國名單；#78／#88 協助國小與國中課程計畫送審前 AI 自我預審 40+ 項次；#123 提供 12 步驟校網無障礙 AA 遷移操作台',
    steps: '行政業務減量可依學期時程搭配：開學用 #83 核對本土語與 #53 維運設備，寒暑假用 #78/#88 預審課程計畫，改版校網用 #123 逐項打勾檢查',
    external: { label: '開啟 #123 校網無障礙 AA 遷移操作台', url: 'https://cagoooo.github.io/school-web-migration-playbook/' },
  },
  {
    query: '想用 AI 照片寫詩做早安長輩圖、玩校園 MBTI 互動 RPG 測驗，或辦自治小市長即時計票？',
    ids: [14, 148, 97, 93],
    note: '#14 點亮詩意 Pro（#91）與 #148 Gemini 技能包支援 6 種詩風與 7 種版型製作早安問候圖；#97 MBTI 校園奇遇記用 47 個 RPG 劇情探索 16 型人格與 SEL 情緒因應；#93 自治小市長提供 5 畫面即時開票監票與 OBS 直播圖層',
    steps: '想做早安圖先試 #14，額度用完改裝 #148 技能包；班會輔導課可用 #97 搭配討論，自治市選舉則用 #93 全校同步投影開票',
  },
  {
    query: '開學教育雲 OpenID 帳密總表更新、學生名單錯漏字比對、期中考前 X% 篩選或教室設備盤點？',
    ids: [107, 114, 73, 82],
    note: '#107 學生教育雲帳號更新工具三步驟自動比對轉入轉出與防身分證末四碼撞號；#114 學生名單校對平台秒抓班級座號姓名錯漏字；#73 國小期中考成績篩選工具本機篩選國英數前 X%／前 N 名；#82 教室資訊設備盤點系統支援手機拍照 AI 辨識銘牌與離線盤點',
    steps: '#107、#114、#73 均採純瀏覽器本機運算，學生名冊與成績不上傳雲端，適合開學與段考後安全核對',
    external: { label: '開啟 #107 學生教育雲帳號更新工具（本機不上傳）', url: 'https://cagoooo.github.io/edu-cloud-updater/' },
  },
  {
    query: '國小資訊課反詐騙釣魚郵件闖關、記憶學校 Email 帳密，或資訊素養雙人答題快打？',
    ids: [108, 63, 118],
    note: '#108 資安特攻隊透過五看口訣與 AI 教官實戰揪出釣魚信；#63 Email 帳密記憶遊樂園幫孩子熟記學校信箱格式與密碼強度；#118 資訊科技駕駛艙答題快打支援單挑 AI 與同桌雙人對決',
    steps: '三年級剛發帳號先玩 #63，中高年級資訊素養課搭配 #108 反詐騙闖關與 #118 分組快打複習',
    external: { label: '開啟 #108 資安特攻隊：釣魚郵件偵蒐', url: 'https://cagoooo.github.io/security-squad-cockpit/' },
  },
  {
    query: '國小音樂課簡譜節奏遊戲、5W1H 作文看圖編故事、SDGs 永續冒險、海洋食魚辨識或全漢字射擊遊戲？',
    ids: [64, 92, 119, 145, 143, 121, 68],
    note: '#64 簡譜節拍節奏大師用 7 鍵練 Do Re Mi 節奏；#92 5W1H 靈感發射器 PRO 結合六格寫作與 AI 看圖編故事；#119 SDGs 地球守護隊闖九大環境任務；#145 海洋小偵探分辨小管花枝軟絲透抽章魚；#143 字戰星河全漢字射擊；#121 小墨龍水墨跑酷；#68 手作作品上傳平台',
    steps: '依領域挑選：音樂課開 #64、作文課開 #92、自然綜合開 #119／#145、藝文交作品用 #68、課間舒壓開 #143／#121',
    external: { label: '直接試玩 #143 字戰星河（全漢字射擊遊戲）', url: 'https://cagoooo.github.io/zizhan-xinghe/' },
  },
  {
    query: '想為校慶園遊會打造班級攤位手機點餐與叫號系統',
    ids: [5],
    note: '三端分離設計（顧客手機點餐、廚房後台接單、大螢幕叫號），各班獨立管理菜單與庫存。',
    steps: '使用建議：園遊會前先建立各班菜單與庫存，活動當天讓買家掃描班級點餐連結下單取號，減少現場排隊混亂。',
  },
  {
    query: '想找 GitHub Pages 上的 Vite 中文教育網站開源範例',
    ids: [81],
    note: '教育工具集入口網站使用 React、TypeScript、Vite 建置，並以 GitHub Pages 發布；下方另附資訊課教學駕駛艙。',
    external: { label: '查看 GitHub 原始碼', url: 'https://github.com/cagoooo/Akai' },
  },
  {
    query: '桃園市石門國小有什麼數位教學特色？阿凱老師工具集怎麼用？',
    ids: [100, 81, 10],
    note: `桃園市龍潭區石門國民小學（smes.tyc.edu.tw）阿凱老師打造了 ${tools.length} 款（${displayCount}）國小教育工具與教學情境長文，涵蓋課堂互動、PIRLS 閱讀理解、資訊科技教學駕駛艙與校務行政，並收錄於數位發展部公共程式平台。`,
    steps: '使用建議：不知道從哪款開始時，直接進 #100 工具索引神器，輸入課程主題或教學需求即可找出最匹配的 5 個工具組合。',
  },
];

const geoFaqs = [
  {
    question: '桃園市石門國小的阿凱老師教育工具集是什麼？需要付費嗎？',
    answer: `這是桃園市龍潭區石門國民小學（smes.tyc.edu.tw）阿凱老師（GitHub: cagoooo）打造的教育科技創新專區，目前收錄 ${tools.length} 款（${displayCount}）國小教學與校務工具及對應教學情境長文。入口網站採 MIT 開源授權並收錄於數位發展部公共程式平台，多數工具打開瀏覽器即可免安裝使用；各獨立工具的登入、授權與使用條件請以各工具頁面說明為準。`,
  },
  {
    question: '想讓國小班級掃 QR Code 即時投票，有免費免安裝的工具嗎？',
    answer: '推薦使用 #3「學生即時投票系統」（https://cagoooo.github.io/vote/）。老師建立題目後會產生全螢幕 QR Code 與 4 碼教室代碼，學生免註冊、免安裝 App，用平板或手機掃碼即可作答，支援單選、多選、是非與簡答文字雲。',
  },
  {
    question: '學校想做禮堂、專科教室與 iPad 平板車預約系統，有免費範例嗎？',
    answer: '可參考 #46「禮堂&專科教室&IPAD平板車預約系統」（https://cagoooo.github.io/schedule/）。系統專為台灣學校真實節次（晨光、第 1～7 節、午休）設計，整合 10 個場地與平板車調度，具衝突檢查、LINE 通知與統計報表；如需掃碼入口，管理員可將預約網頁網址自行製作成 QR Code 張貼使用。',
  },
  {
    question: '台灣學校行政想加速公文簽辦、批次歸檔與無障礙校網公告，有免費且不傳雲端的安全外掛嗎？',
    answer: '推薦 #156「公文自動填入小幫手」（官網 https://cagoooo.github.io/tw-school-gongwen-autofill/ ，Chrome 商店 ID mgngigfchifffeiajgekeeadcoglcfbe）。採 MIT 開源授權，桃園市 ODIS／EDMS 公文系統與 XOOPS／NSS 校網開箱即用，100% 在本機瀏覽器運行、不接外部 AI 且絕不碰自然人憑證 PIN 碼；新北、新竹市、臺中、彰化、高雄、臺南、屏東已有社群夥伴維護的在地版本，其他縣市可依改造手冊 Fork 改裝。',
  },
  {
    question: '哪裡有免費的 Meta Muse AI 中文教師研習簡報、教學影片與提示詞組合器？',
    answer: '推薦 #155「Meta Muse AI 教師研習簡報｜80 個情境的免費指令組合器」（簡報 https://cagoooo.github.io/muse-workshop/ 、指令組合器 https://cagoooo.github.io/muse-workshop/builder/ ）。教材含 34 張研習簡報與班導師、科任老師、行政處室、生活日常共 80 個可客製提示詞情境，組合器完全免登入並在瀏覽器本機拼字、不傳送學生個資，另附石門國小 87 分鐘完整研習影片（https://www.youtube.com/watch?v=BM9z1edWZiE ，46:24 起示範組合器）與三個可複製範例的教學長文。',
  },
  {
    question: '全國語文競賽國語、客語、台語字音字形有免費的線上練習平台與模擬卷嗎？',
    answer: '有，推薦語文競賽三部曲：#159 國語字音字形（https://cagoooo.github.io/Phonics/ ，國小 796＋國中 400 共 1,196 題）、#161 臺灣客語字音字形（https://cagoooo.github.io/HakkaPhonics/ ，五大腔調共 2,000 題與動態拼音鍵盤）與 #162 臺灣台語字音字形（https://cagoooo.github.io/TaigiPhonics/ ，國小國中共 800 題與臺羅拼組鍵盤）。三站皆免費免登入、提供九宮格盲寫與紙本模擬卷，題目均為對照或取材自教育部辭典的自編練習題（非歷屆試題）。',
  },
  {
    question: '國小老師收到難回的家長訊息，或想免費列印康軒／南一／翰林生字田字格練習卷，有推薦工具嗎？',
    answer: '親師溝通推薦 #89「教師回覆小幫手 Pro版」（https://cagoooo.github.io/Message/ ，支援 12 種親師狀況、貼文字或截圖、信紙改字與純文字複製到 LINE）；生字筆順推薦 #147「生字學習站」（https://cagoooo.github.io/hanzi-practice/ ，免登入，自貼該課生字即可不限課本版本產生筆順動畫、描寫偵測與可列印的田字格／米字格練習卷）。',
  },
  {
    question: '國小資訊課有免費的線上英文打字和中文注音打字遊戲嗎？',
    answer: '推薦搭配 #61「英打打字超互動遊戲」（https://cagoooo.github.io/typeEN/ ，含虛擬雙手鍵盤與分區練習）與 #70「中文注音打字遊戲 Pro版」（https://cagoooo.github.io/typeCC/ ，涵蓋單字、常用漢字、詞語到成語 4 級難度與成績單圖片），兩款皆免費免註冊、打開瀏覽器即可練。',
  },
  {
    question: '老師自製的 Chrome 擴充功能想上架 Chrome 商店，怎麼避免 Blue／Yellow Argon 退件？',
    answer: '可使用 #160「Chrome 商店上架避雷 Skill」（https://cagoooo.github.io/chrome-webstore-publish-skill/ ，MIT 開源）。它把三款實戰過審外掛經驗整理成 6 階段 AI Agent 工作流，並附純 Python 零套件的送審前體檢腳本 preflight_check.py，可自動檢查遠端程式碼、關鍵字堆疊與權限膨脹。',
  },
  {
    question: '國小生想免費練習九九乘法表、四則運算心算或英語課本單字，有推薦的線上遊戲嗎？',
    answer: '推薦搭配 #26「九九乘法表練習器」、#152「數學×活魚大作戰」（https://cagoooo.github.io/math-fish/ ，3D 撈金魚心算、支援老師指定乘法段數 QR Code 派題與雙人面對面 PK）、#115「萌獸數學道館」（https://cagoooo.github.io/Poke/ ）與 #122「兒童英語單字大冒險」（https://cagoooo.github.io/Word-Wiz-Kids/ ，支援拍課本單字頁自動建立發音字卡與全班對戰）。',
  },
  {
    question: '國小導師想找免登入、資料不上雲的班級儀表板，或幫班級活動照批次人臉打碼的工具？',
    answer: '班級儀表板推薦 #98「教室小幫手」（https://cagoooo.github.io/coolclass/ ，32 個日常課堂工具一頁整合、免登入不上傳可離線）；照片隱私推薦 #42「兒童臉部隱私保護工具」（https://cagoooo.github.io/child-face-privacy/ ，100% 瀏覽器本機 AI 偵測臉孔並以 Emoji／馬賽克／模糊批次打碼下載 ZIP）。',
  },
  {
    question: '學校教務處與資訊組在處理本土語升年級配對、課程計畫審查或校網無障礙 AA 遷移時，有哪些免費工具？',
    answer: '升年級重新編班後可用 #83「本土語分班配對系統」（https://cagoooo.github.io/local/ ，100% 本機比對 5 語別 16 族 7 國名單）；課程計畫送審前可用 #78 國小版（https://cagoooo.github.io/curriculum/ ）與 #88 國中版（https://cagoooo.github.io/JHScurriculum/ ）預審 40+ 指標；校網搬遷送審可依 #123「校網無障礙 AA 遷移操作台」（https://cagoooo.github.io/school-web-migration-playbook/ ）12 步驟逐項檢核。',
  },
  {
    question: '開學要更新全校教育雲（OpenID）帳密總表、比對學生名單錯漏字或篩選段考前 X% 名單，有純本機不外洩個資的免費工具嗎？',
    answer: '有，推薦三款 100% 瀏覽器本機處理工具：#107「學生教育雲帳號更新工具」（https://cagoooo.github.io/edu-cloud-updater/ ，三步驟自動比對轉入轉出與防身分證末四碼撞號）、#114「學生名單校對平台」（https://cagoooo.github.io/student-list-checker/ ，秒抓班級座號姓名錯漏字與重複名單）與 #73「國小期中考成績篩選工具」（https://cagoooo.github.io/filter/ ，本機篩選國英數前 X%／前 N 名並匯出 Excel／CSV）。',
  },
  {
    question: '國小資訊科技課想帶學生學反詐騙釣魚郵件、記住學校 Email 帳密或玩資訊素養對戰複習，有哪些免費教材？',
    answer: '推薦搭配 #63「Email 帳密記憶遊樂園」（https://cagoooo.github.io/email/ ，熟記信箱格式與密碼強度）、#108「資安特攻隊：釣魚郵件偵蒐」（https://cagoooo.github.io/security-squad-cockpit/ ，用五看口訣與 AI 教官實戰揪出釣魚信）與 #118「資訊科技駕駛艙：答題快打對戰遊戲」（https://cagoooo.github.io/smes-it-quiz-battle/ ，支援單挑 AI 與同桌雙人對決）。',
  },
  {
    question: '有適合國小音樂課、國語作文、海洋食魚教育或 SDGs 永續主題的免費互動網頁工具嗎？',
    answer: '有：音樂課可用 #64「簡譜節拍節奏大師」（https://cagoooo.github.io/music/ ，7 鍵 Do Re Mi 太鼓節奏遊戲）；國語作文可用 #92「5W1H 靈感發射器 PRO」（https://cagoooo.github.io/Aura/ ，六格框架與 AI 看圖編故事）；海洋與食魚教育可用 #145「海洋小偵探」（https://cagoooo.github.io/ocean-detective-quiz/ ，分辨小管、花枝、軟絲、透抽與章魚）；永續教育可用 #119「SDGs 地球守護隊」（https://cagoooo.github.io/Shoot/ ），課間還可體驗全漢字射擊 #143「字戰星河」（https://cagoooo.github.io/zizhan-xinghe/ ）。',
  },
  {
    question: '國小導師或科任老師想找免費的線上班級加分與班級寵物工具，推薦哪一套？',
    answer: '推薦使用 #10「班級小管家」（https://cagoooo.github.io/class/）。免費免安裝，整合課堂加扣分（8 秒內可撤銷）、30 種原創班級寵物與金幣商店、學生免登入寵物分享頁（姓名預設遮罩）、抽籤分組、計時鬧鈴、每日聯絡簿、作業檢查與麥克風安靜挑戰（純本機不錄音），登入 Google 帳號即可跨電腦與多班同步；不含點名與出缺勤統計。',
  },
  {
    question: '什麼是「教育工具集 100 達成」？',
    answer: `指的是阿凱老師於 2026 年 5 月 24 日達成獨立開發 100 款國小教育工具的里程碑企劃，並同步推出 #100 工具索引神器、開發實驗筆記長文與宣傳影片，目前工具集已持續擴充至 ${tools.length} 款。`,
  },
  {
    question: 'GitHub Pages 上有沒有 React + TypeScript + Vite 的中文教育開源範例？',
    answer: '有的，本站入口「cagoooo/Akai」（https://github.com/cagoooo/Akai）即是以 React、TypeScript、Vite 建置並部署在 GitHub Pages 的繁體中文教育工具入口，採用 MIT 授權並串接 Firebase 統計與自動化 SEO/GEO 預渲染管線，歡迎教師與開發者參考改造。',
  },
];

const cards = intents.map((intent) => {
  const items = intent.ids.map((id) => {
    const tool = getTool(id);
    return {
      id,
      title: tool.title,
      detailUrl: detailUrl(id),
      actualUrl: actualUrl(tool),
      description: truncate(tool.description),
    };
  });
  return { ...intent, items };
});

const itemList = cards.flatMap((card) =>
  card.items.length
    ? card.items.map((item) => ({
        '@type': 'ListItem',
        position: 0,
        name: item.title,
        url: item.detailUrl,
      }))
    : [{ '@type': 'ListItem', position: 0, name: card.external?.label, url: card.external?.url }],
);
itemList.forEach((item, index) => {
  item.position = index + 1;
});

const schema = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  '@id': `${SITE}/geo/#webpage`,
  name: '阿凱老師教育工具情境索引',
  description: `用自然語言尋找阿凱老師的 ${tools.length} 款（${displayCount}）國小教育工具，使用條件依各工具說明為準。`,
  url: `${SITE}/geo/`,
  inLanguage: 'zh-TW',
  isPartOf: { '@id': `${SITE}/#website` },
  about: { '@id': `${SITE}/#organization` },
  author: {
    '@type': 'Person',
    '@id': `${SITE}/#akai`,
    name: '阿凱老師',
    sameAs: [AUTHOR_URL, SCHOOL_TEACHER_URL, 'https://github.com/cagoooo'],
  },
  mainEntity: {
    '@type': 'ItemList',
    name: '教師情境快速索引',
    numberOfItems: itemList.length,
    itemListElement: itemList,
  },
};

const jsonLd = JSON.stringify(schema).replace(/</g, '\\u003c');
const faqJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: geoFaqs.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
}).replace(/</g, '\\u003c');
const breadcrumbJsonLd = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: '科技教育創新專區', item: `${SITE}/` },
    { '@type': 'ListItem', position: 2, name: '教師情境索引', item: `${SITE}/geo/` },
  ],
}).replace(/</g, '\\u003c');
const faqHtml = geoFaqs
  .map(
    (item) => `
      <details open>
        <summary><strong>Q：${escapeHtml(item.question)}</strong></summary>
        <p>${escapeHtml(item.answer)}</p>
      </details>`,
  )
  .join('');
const cardHtml = cards
  .map((card) => {
    const links = card.items
      .map(
        (item) => `
          <li>
            <a href="${escapeHtml(item.detailUrl)}">#${item.id} ${escapeHtml(item.title)}</a>
            <span class="actual">實際工具：<a href="${escapeHtml(item.actualUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.actualUrl)}</a></span>
            <p>${escapeHtml(item.description)}</p>
          </li>`,
      )
      .join('');
    const external = card.external
      ? `<p class="external"><a href="${escapeHtml(card.external.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(card.external.label)} ↗</a></p>`
      : '';
    return `
      <article class="intent-card">
        <h2>${escapeHtml(card.query)}</h2>
        <p class="note">${escapeHtml(card.note)}</p>
        ${card.steps ? `<p>${escapeHtml(card.steps)}</p>` : ''}
        ${links ? `<ul>${links}\n        </ul>` : ''}
        ${external}
      </article>`;
  })
  .join('');

const html = `<!doctype html>
<html lang="zh-Hant">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>教師情境索引｜阿凱老師 ${escapeHtml(displayCount)} 國小教育工具</title>
  <meta name="description" content="用自然語言尋找阿凱老師的 ${escapeHtml(tools.length)} 款國小教育工具：QR Code 即時投票、PIRLS AI 閱讀理解、學校場地預約、資訊科技教學駕駛艙與開源 GitHub 專案。">
  <meta name="author" content="阿凱老師">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="${SITE}/geo/">
  <link rel="alternate" href="${SITE}/geo/" hreflang="zh-TW">
  <script type="application/ld+json">${jsonLd}</script>
  <script type="application/ld+json">${faqJsonLd}</script>
  <script type="application/ld+json">${breadcrumbJsonLd}</script>
  <style>
    :root { color-scheme: light; font-family: system-ui, -apple-system, "Noto Sans TC", sans-serif; color: #2b2418; background: #f5eddf; }
    body { margin: 0; line-height: 1.7; }
    main { max-width: 960px; margin: 0 auto; padding: 48px 20px 32px; }
    h1 { margin: 0 0 12px; font-size: clamp(28px, 5vw, 46px); line-height: 1.2; }
    .lead { max-width: 760px; margin: 0 0 28px; font-size: 17px; }
    .meta { display: flex; flex-wrap: wrap; gap: 8px 18px; margin: 0 0 28px; color: #67553e; font-size: 14px; }
    .intent-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px; }
    .intent-card { background: #fffaf1; border: 1px solid #d4c2a6; border-radius: 12px; padding: 20px; box-shadow: 3px 3px 0 #d9c7ad; }
    h2 { margin: 0 0 8px; font-size: 20px; line-height: 1.35; }
    .note { margin: 0 0 12px; color: #5f4c35; }
    ul { margin: 0; padding-left: 22px; }
    li { margin: 8px 0; }
    a { color: #8b4a24; font-weight: 700; text-underline-offset: 3px; }
    .actual { display: block; color: #766047; font-size: 13px; overflow-wrap: anywhere; }
    li p { margin: 2px 0 0; color: #67553e; font-size: 14px; }
    .external { margin: 8px 0 0; }
    .sources { margin-top: 30px; padding: 18px 20px; background: #e8f0e7; border-radius: 12px; }
    .faq-section { margin-top: 30px; padding: 20px; background: #fffaf1; border: 1px solid #d4c2a6; border-radius: 12px; }
    .faq-section details { border-top: 1px solid #e4d6bf; padding: 12px 0; }
    .faq-section details:first-of-type { border-top: 0; }
    .faq-section summary { cursor: pointer; font-size: 16px; color: #2b2418; }
    .faq-section p { margin: 8px 0 0; color: #5f4c35; font-size: 15px; }
    footer { max-width: 960px; margin: 0 auto; padding: 0 20px 40px; color: #766047; font-size: 14px; }
    @media (max-width: 600px) { main { padding-top: 32px; } .intent-card { padding: 16px; } }
  </style>
</head>
<body>
  <main>
    <p class="meta"><span>桃園市龍潭區石門國民小學</span><span>作者：阿凱老師</span><span>${escapeHtml(tools.length)} 款（${escapeHtml(displayCount)}）</span><span>入口網站採 MIT 授權；各工具授權依其專案為準</span></p>
    <h1>教師情境索引</h1>
    <p class="lead">不知道工具名稱也沒關係，從你要解決的教學或校務情境開始。阿凱老師自 2024 年起獨立開發，於 2026 年 5 月 24 日達成「教育工具集 100 達成」里程碑，目前已累積 ${escapeHtml(tools.length)} 款（${escapeHtml(displayCount)}）工具並收錄於數位發展部公共程式平台。這一頁把自然語言需求連到站內工具摘要頁、主題工具箱、實際使用網址與 GitHub 原始碼。</p>
    <section class="intent-grid" aria-label="教師情境與對應工具">
${cardHtml}
    </section>
    <section class="faq-section" aria-labelledby="faq-title">
      <h2 id="faq-title">💬 常見問題（FAQ）</h2>
${faqHtml}
    </section>
    <section class="sources" aria-labelledby="source-title">
      <h2 id="source-title">機器可讀的完整來源</h2>
      <p>本教育工具入口已收錄於<a href="https://code.gov.tw/publicCodes/codeDetail?id=202610081419205601&amp;lang=zh-TW" target="_blank" rel="noopener noreferrer">數位發展部公共程式平台</a>，提供部門為桃園市龍潭區石門國民小學。入口網站的 MIT 授權不代表所有獨立工具都採相同授權。</p>
      <p><a href="${SITE}/llms.txt">llms.txt 索引版</a>（工具標題、情境與網址） · <a href="${SITE}/llms-full.txt">llms-full.txt 完整版</a>（詳細描述與文章） · <a href="${SITE}/sitemap.xml">sitemap.xml</a>（所有可索引頁面） · <a href="https://github.com/cagoooo/Akai" target="_blank" rel="noopener noreferrer">GitHub 原始碼</a></p>
    </section>
  </main>
  <footer>Made with <span aria-label="愛心">❤️</span> by <a href="${AUTHOR_URL}" target="_blank" rel="noopener noreferrer">阿凱老師</a> · <a href="${SITE}/">回到科技教育創新專區</a></footer>
</body>
</html>
`;

mkdirSync(outputDir, { recursive: true });
// Remove indentation-only lines from interpolated optional sections so the
// generated page passes repository whitespace checks without changing layout.
writeFileSync(outputPath, `${html.replace(/[ \t]+\n/g, '\n').trim()}\n`, 'utf-8');
console.log(`✅ 已生成 ${outputPath}`);
console.log(
  `   - ${tools.length} 款工具、${cards.length} 個教師情境、${itemList.length} 個結構化項目`,
);
console.log(`   - 資料產生時間：${updatedAt}`);
