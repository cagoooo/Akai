// 新增工具 #148：把「點亮詩意」SKILLS 技能包裝進 Gemini（2026-12-04）
// 只寫 server/data/tools.json（單一來源），client 由 sync-tools-json 產生
import {readFileSync, writeFileSync} from 'node:fs';

const p = 'server/data/tools.json';
const tools = JSON.parse(readFileSync(p, 'utf-8'));

const tool = {
  id: 148,
  title: '把「點亮詩意」SKILLS 技能包裝進 Gemini｜照片寫詩・早安長輩圖',
  description:
    '下載「點亮詩意」的 Gemini 技能檔，上傳到自己的 Gemini，丟一張照片就能寫詩、做早安長輩圖；另附免費圖卡排版工具，7 種版型和原網站一樣。',
  detailedDescription:
    '「點亮詩意」網站每人每天可寫 3 首詩。這個網站把同一套寫詩流程改寫成 Gemini 技能（SKILL.md），讓老師用自己 Gemini 帳號的額度繼續寫，不受網站每天 3 首的限制。\n\n' +
    '## 技能包裡有什麼\n\n' +
    '- **6 種詩風**：現代詩、七言絕句、五言絕句、俳句、台語白話、早安問候語，寫法要求和原網站一致；說「早安」「長輩圖」會直接用早安問候語。\n' +
    '- **換一首**：同一張照片換一個角度重寫，避免和前一首重複。\n' +
    '- **做成圖卡**：可以請 Gemini 以你的照片為底直接畫成圖卡，或用網站附的排版工具做出字一定正確的圖卡。\n' +
    '- **3 份參考檔**：各詩風的範例與常見錯誤、夜空／月白兩種配色的圖卡設計規則、早安長輩圖的提示詞範本。\n\n' +
    '## 三步驟安裝\n\n' +
    '1. 在網站下載 `photopoet-skill.zip`，不用解壓縮。\n' +
    '2. 用電腦打開 Gemini 網頁版，依序點 Customize（自訂）→ Skills（技能）→ Create（建立）→ Upload（上傳），選這個 zip。\n' +
    '3. 在對話框輸入 `/`（新版為 `@`）選用技能，再上傳照片。\n\n' +
    '## 免費圖卡排版工具\n\n' +
    '網站內建和「點亮詩意」同一套畫圖卡的程式：選照片、貼上詩、選版型（原圖烙印、圖左詩右、IG 限時動態、桌布、IG 方形、LINE 分享方塊、明信片）與配色（月白、夜空），按下載就好。排版全部在瀏覽器裡完成，照片不會上傳，也不花任何額度。\n\n' +
    '## 帳號限制要先知道\n\n' +
    '依 Google 官方說明，Gemini 技能目前只開放給 18 歲以上的個人 Google 帳號，學校帳號尚未開放；上傳技能只能在電腦網頁版或 Mac 版。帳號還不能用技能時，網站提供「複製技能說明」按鈕，把整份說明貼進 Gemini 對話開頭，再上傳照片即可（每個新對話要貼一次）。\n\n' +
    '## 隱私與費用\n\n' +
    '網站本身不呼叫任何 AI、不需登入、不收集資料；寫詩與畫圖在使用者自己的 Gemini 進行，用的是使用者自己的 Gemini 額度。',
  url: 'https://cagoooo.github.io/photopoet-skill/',
  icon: 'Wand2',
  category: 'language',
  previewUrl: '/previews/tool_148.webp',
  ogPreviewUrl: '/previews/og/tool_148.webp',
  tags: [
    'Gemini 技能',
    'SKILLS',
    'SKILL.md',
    '點亮詩意',
    '早安長輩圖',
    '照片寫詩',
    '詩詞創作',
    '圖卡排版',
    'LINE 分享',
    '台語白話',
    '免登入',
    '純前端',
  ],
  audienceFit: {
    audiences: ['teacher'],
    teacherRoles: ['homeroom', 'subject', 'admin'],
    painPoints: ['content-creation', 'media-production', 'creative-learning', 'communication', 'language-learning'],
    priority: 66,
    reasons: {
      teacher:
        '「點亮詩意」每天 3 首用完時，把技能裝進自己的 Gemini 就能繼續用照片寫詩、做早安長輩圖；網站附的圖卡排版工具不用登入、不花額度，7 種版型和原網站一樣。',
      homeroom:
        '導師可以把校外教學、運動會或班級花圃的照片寫成短詩或早安問候，排成 LINE 分享方塊傳到家長群組；分享前記得確認照片裡學生的肖像同意。',
      subject:
        '國語文與藝術老師備課時，可以先用自己的 Gemini 試寫七言、五言、俳句或台語白話的範例，當看圖寫詩課的示範；要印出來就用明信片版型。',
      admin:
        '學務或教務處做節慶問候、活動宣傳圖卡時，可以用同一張活動照片配上祝福語，用排版工具做出字一定正確的圖卡；推廣研習時也能直接分享這個安裝教學頁。',
    },
  },
  addedAt: new Date().toISOString(),
};

if (tools.some(t => t.id === tool.id)) throw new Error(`#${tool.id} 已存在`);
const insertIdx = tools.findIndex(t => t.id > tool.id);
if (insertIdx === -1) tools.push(tool);
else tools.splice(insertIdx, 0, tool);
writeFileSync(p, JSON.stringify(tools, null, 2) + '\n');
console.log(`已新增 #${tool.id} ${tool.title}`);
