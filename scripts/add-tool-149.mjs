// 新增工具 #149：把「教師回覆小幫手」SKILLS 技能包裝進 Gemini（2026-12-04）
// 只寫 server/data/tools.json（單一來源），client 由 sync-tools-json 產生
import { readFileSync, writeFileSync } from 'node:fs';

const p = 'server/data/tools.json';
const tools = JSON.parse(readFileSync(p, 'utf-8'));

const tool = {
  id: 149,
  title: '把「教師回覆小幫手」SKILLS 技能包裝進 Gemini｜親師溝通・家長回覆',
  description:
    '下載「教師回覆小幫手」的 Gemini 技能檔並自動跳轉安裝頁，用自己 Gemini 免費額度草擬親師回覆；完整保留 12 種情境、5 級語氣、3 種長度、LINE 截圖與 4 鍵微調，另附含個資遮蔽的免額度指令組裝器。',
  detailedDescription:
    '「教師回覆小幫手 Pro版」原網站為兼顧共用 API 額度，每位登入者每天限用 3 次。這個網站把整套親師溝通回覆流程改寫成 Gemini 技能（SKILL.md），讓老師裝進自己的 Gemini 帳號，改用自己的免費額度繼續草擬與微調家長回覆，不受每日 3 次限制。\n\n' +
    '## 技能包裡有什麼\n\n' +
    '- **12 種親師溝通情境**：孩童受傷、嚴重衝突、回應不理性訊息、學業問題、行為問題、家長正面回饋、家長要求會面、缺交作業、活動詢問、健康問題、一般詢問與其他，對應各自溝通策略與避雷重點。\n' +
    '- **3 種長度 × 5 級語氣**：簡短（1–2 句、≤60 字）、標準（120–250 字）、完整（300–500 字），搭配極正式到非常親切五段語氣。\n' +
    '- **現場老師本人視角與署名鐵律**：有填老師姓名時自動以「○○老師 敬上」署名；未填則省略署名，不自稱「教師助理」或「AI 助手」。\n' +
    '- **LINE 截圖辨識＋4 鍵微調**：可直接上傳對話截圖省去重打字；每次產出後附上「再溫和一點／再正式一點／縮短／加更多細節」快捷選項，直接針對原稿修改。\n' +
    '- **3 份參考檔**：12 種情境策略、長度語氣與微調守則、個資保護與校安界線，與 `SKILL.md` 一起打包在壓縮檔中。\n\n' +
    '## 三步驟安裝\n\n' +
    '1. 按網站上的「下載技能檔並開啟 Gemini 技能頁」，下載 `message-skill.zip`（不用解壓縮），同時自動開啟新分頁直達 `gemini.google.com/customize/skills`。\n' +
    '2. 用電腦在 Gemini 技能頁點 Create（建立）→ Upload（上傳）→ 選擇 `message-skill.zip` → Upload → Create。\n' +
    '3. 在對話框輸入 `/`（新版為 `@`）選擇 `teacher-parent-reply-pro`，貼上家長訊息或 LINE 截圖即可開始。\n\n' +
    '## 免額度指令組裝器（含個資遮蔽）\n\n' +
    '習慣原網站的表單介面，或想先清掉敏感資料？網站內建純瀏覽器本地執行的指令組裝器：點選 12 情境、長度、語氣滑桿與進階設定（學校、老師署名、年級、備註，可存於本機瀏覽器），貼上訊息時即時偵測身分證字號、手機號碼、信用卡號與 Email，提供「一鍵自動遮蔽」再複製到 Gemini。\n\n' +
    '## 帳號限制與替代方案\n\n' +
    '依 Google 官方說明，Gemini 技能目前只開放給 18 歲以上的個人 Google 帳號（@gmail.com），學校帳號尚未開放，且上傳技能需在電腦網頁版操作（裝好後手機可用）。若帳號尚無技能選單，網站提供「複製完整指令（免裝技能直接貼）」與「一鍵複製整份技能說明」，貼在 Gemini 新對話開頭就能獲得相同效果。\n\n' +
    '## 隱私與費用\n\n' +
    '網站本身是純前端靜態頁面，不呼叫任何 AI、不需登入、不收集家長訊息；個資檢查在瀏覽器本地完成，實際產生回覆於使用者自己的 Gemini 帳號進行，不消耗原網站 API 額度。',
  url: 'https://cagoooo.github.io/message-skill/',
  icon: 'MessageSquare',
  category: 'communication',
  previewUrl: '/previews/tool_149.webp',
  ogPreviewUrl: '/previews/og/tool_149.webp',
  tags: [
    'Gemini 技能',
    'SKILLS',
    'SKILL.md',
    '教師回覆小幫手',
    '親師溝通',
    '家長訊息',
    'LINE 截圖',
    '個資遮蔽',
    '語氣微調',
    '指令組裝器',
    '免登入',
    '純前端',
  ],
  audienceFit: {
    audiences: ['teacher'],
    teacherRoles: ['homeroom', 'subject', 'admin'],
    painPoints: [
      'communication',
      'teacher-workload',
      'classroom-management',
      'administration',
      'content-creation',
    ],
    priority: 72,
    reasons: {
      teacher:
        '「教師回覆小幫手 Pro版」每天 3 次額度用完時，把技能檔裝進自己的 Gemini 就能繼續草擬專業家長回覆，完整保留 12 種情境、5 級語氣、3 種長度與 4 鍵微調；網站附的指令組裝器免登入、內建個資遮蔽檢查。',
      homeroom:
        '導師每天處理班級聯絡簿與家長 LINE 訊息時，可直接貼文字或截圖，設定老師署名與年級口吻，並在同串對話連續微調成更溫和或更正式的版本。',
      subject:
        '科任老師跨班回覆作業缺交、學業瓶頸或課堂行為狀況時，可用指令組裝器記住常用署名與備註，快速產出立場一致且語氣客氣的親師溝通草稿。',
      admin:
        '學務、輔導與教務處室協助處理活動詢問、校園衝突或高張力家長來訊時，可選用正式或極正式語氣起草回覆，並先用內建個資檢查遮蔽電話與身分證再貼給 AI。',
    },
  },
  addedAt: new Date().toISOString(),
};

if (tools.some((t) => t.id === tool.id)) throw new Error(`#${tool.id} 已存在`);
const insertIdx = tools.findIndex((t) => t.id > tool.id);
if (insertIdx === -1) tools.push(tool);
else tools.splice(insertIdx, 0, tool);
writeFileSync(p, JSON.stringify(tools, null, 2) + '\n');
console.log(`已新增 #${tool.id} ${tool.title}`);
