// 新增工具 #151：領域共備GO Gemini 技能（只寫 server/data/tools.json；client 由 sync-tools-json 產生）
import {readFileSync, writeFileSync} from 'node:fs';

const p = 'server/data/tools.json';
const tools = JSON.parse(readFileSync(p, 'utf-8'));
const tool = {
  id: 151,
  title: '把「領域共備GO」SKILLS 技能包裝進 Gemini｜社群會議紀錄・Word／PDF 報告',
  description:
    '下載「領域共備GO」的 Gemini 技能檔，上傳會議照片就能寫照片描述與 600～1000 字會議總結；再用免費排版工具匯出和原網站同款的 Word／PDF 報告。',
  detailedDescription:
    '「領域共備GO（會議記錄自動產出平台 Pro版）」每個帳號每天可產生 3 份會議摘要。這個網站把同一套產出流程改寫成 Gemini 技能（SKILL.md），讓老師用自己 Gemini 帳號的額度繼續寫，不受網站每天 3 份的限制。\n\n' +
    '## 技能包裡有什麼\n\n' +
    '- **收齊會議資訊**：教學領域、會議類別、主題、日期、社群成員與 1～4 張照片，缺的項目一次問完。\n' +
    '- **6 種會議類別**：備課會議、觀課紀錄、議課總整理、講座研討報告、社群會議紀錄、其他，總結重點各不相同，寫法要求和原網站的提示詞一致。\n' +
    '- **照片專業描述**：每張 60～100 字，聚焦教學活動與互動，一律用「老師」「學生們」等通用稱呼，不描述長相。\n' +
    '- **報告資料包**：Gemini 最後會把所有內容放進一個固定格式的區塊，按「複製」就能帶到排版工具。\n' +
    '- **3 份參考檔**：各會議類別的建議段落與常見錯誤、照片描述範例、報告與資料包格式。\n\n' +
    '## 三步驟安裝\n\n' +
    '1. 在網站下載 `domain-meeting-report.zip`，不用解壓縮。\n' +
    '2. 按網站上的「打開 Gemini 技能頁」直接開啟 Gemini 的技能頁（需先登入），點 Create（建立）→ Upload（上傳），選這個 zip。\n' +
    '3. 在對話框輸入 `/`（新版為 `@`）選用技能，上傳會議照片並說明會議資訊。\n\n' +
    '## 免費報告排版工具\n\n' +
    '貼上 Gemini 給的報告資料包，欄位會自動填好，再依序放入同樣的照片，就能下載 Word（基本資訊表、與會人員簽到表、2×2 照片紀錄、會議總結）或 PDF（期刊雙欄總結版面）。版面沿用原網站的匯出程式，全部在瀏覽器裡完成，照片不會上傳，也不花任何額度；文字欄位會暫存在本機，重新整理不會不見。\n\n' +
    '## 帳號限制要先知道\n\n' +
    '依 Google 官方說明，Gemini 技能目前只開放給 18 歲以上的個人 Google 帳號，學校帳號尚未開放；上傳技能要用電腦。帳號還不能用技能時，網站提供「複製技能說明」按鈕，把整份說明貼進 Gemini 對話開頭（或貼進 Gem 的指示欄）即可。\n\n' +
    '## 隱私與費用\n\n' +
    '網站本身不呼叫任何 AI、不需登入、不收集資料；照片描述與總結在使用者自己的 Gemini 進行，用的是使用者自己的 Gemini 額度。原網站額度用完時，也會跳出提醒卡引導到這裡。',
  url: 'https://cagoooo.github.io/domain-meeting-go-skill/',
  icon: 'Wand2',
  category: 'utilities',
  previewUrl: '/previews/tool_151.webp',
  ogPreviewUrl: '/previews/og/tool_151.webp',
  tags: [
    'Gemini 技能',
    'SKILLS',
    'SKILL.md',
    '領域共備GO',
    '會議紀錄',
    '社群共備',
    '備課觀課議課',
    '照片描述',
    'Word 匯出',
    'PDF 報告',
    '簽到表',
    '免登入',
  ],
  audienceFit: {
    audiences: ['teacher'],
    teacherRoles: ['homeroom', 'subject', 'admin'],
    painPoints: ['meeting-productivity', 'teacher-workload', 'administration', 'professional-learning', 'lesson-planning'],
    priority: 72,
    reasons: {
      teacher:
        '「領域共備GO」每天 3 份會議摘要用完時，把技能裝進自己的 Gemini 就能繼續寫照片描述與會議總結；排版工具不用登入、不花額度，匯出的 Word／PDF 和原網站同款。',
      homeroom:
        '學年會議、班群共備或親師座談後，上傳現場照片、列出成員，就能得到含簽到表與照片紀錄的正式紀錄，不必從空白文件開始排版。',
      subject:
        '領域備課、公開觀課與議課後，依會議類別寫出「教學目標」「學生學習反應」「改善建議」等不同重點的總結，適合整理成社群成果或公開授課紀錄。',
      admin:
        '教務處彙整各領域社群成果、研習或講座的書面紀錄時，可以請各社群用同一套技能與排版工具產出，格式一致；講座研討報告類別也能用在處室辦理的研習。',
    },
  },
  addedAt: new Date().toISOString(),
};

if (tools.some((t) => t.id === tool.id)) throw new Error(`#${tool.id} 已存在`);
const i = tools.findIndex((t) => t.id > tool.id);
if (i === -1) tools.push(tool);
else tools.splice(i, 0, tool);
writeFileSync(p, JSON.stringify(tools, null, 2) + '\n', 'utf-8');
console.log(`已新增 #${tool.id}：${tool.title}`);
