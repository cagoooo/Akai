// 新增 #160 Chrome 商店上架避雷 Skill（單一來源：server/data/tools.json）
import { readFileSync, writeFileSync } from 'node:fs';

const SITE_URL = 'https://cagoooo.github.io/chrome-webstore-publish-skill/';
const REPO_URL = 'https://github.com/cagoooo/chrome-webstore-publish-skill';
const SKILL_DL = 'https://github.com/cagoooo/chrome-webstore-publish-skill/raw/main/dist/chrome-webstore-publish.skill';

const tool = {
  id: 160,
  title: 'Chrome 商店上架避雷 Skill｜讓 AI Agent 帶老師從零過審',
  seoTitle: 'Chrome 商店上架避雷 Skill｜從零上架 Chrome 擴充功能與退件救援開源工作流',
  description:
    '協助教師與學校行政組長把自製 Chrome 擴充功能安全送上商店的 MIT 開源 Skill，內建跨平台自動體檢、防 Blue／Yellow Argon 退件、安全打包與 API v2 自動送審。',
  detailedDescription: `這套 MIT 開源的「Chrome 商店上架避雷 Skill」（\`chrome-webstore-publish\`），把三款實際通過 Chrome 線上應用程式商店審核並持續改版的教學與行政外掛經驗完整去識別化後，做成一套讓 Claude Code、Codex、Antigravity（Gemini）與 Cursor 都能直接照著走的 6 階段標準化工作流。

## 核心內容

- **6 階段標準工作流與 6 份避雷手冊**：從個人 Gmail 開發者帳號準備、最小權限與 \`optional_host_permissions\` 規劃、隱私權政策與單一用途撰寫、先不公開試跑再切公開兩段送審，到 \`Blue Argon\`（遠端代管程式碼）與 \`Yellow Argon\`（關鍵字堆疊）兩大真實退件的完整修法一次收齊。
- **3 支跨平台純 Python 3.9+ 工具（零外部套件）**：
  - \`preflight_check.py\`：送審前 8 大自動體檢，攔截 MV3 欄位上限、遠端 script 與 \`eval\`、動態 \`innerHTML\` 提醒、名稱與說明關鍵字堆疊、權限基線擴張（避免升級時 Chrome 自動停用老師外掛）以及金鑰／敏感檔殘留。
  - \`cws_release.py\`：保留原始換行的安全升版、強制 POSIX 正斜線 ZIP 打包（避開 Windows \`Compress-Archive\` 反斜線地雷），並支援 Chrome Web Store API v2 自動上傳草稿、輪詢 \`IN_PROGRESS\`／\`SUCCEEDED\`、送審與 \`--cancel-pending\` 撤回待審。
  - \`check_store_status.py\`：免開商店網頁直接查詢目前正式上架版本號與更新日期。
- **即套即用脫敏範本與 3 類過審範例**：內附淺色優先 RWD 隱私權政策頁、合規自然語氣商店說明草稿、免開開發人員模式的 Chrome 原生一鍵更新程式碼、純本機 1280×800 截圖與 440×280 無透明底宣傳圖產生器，以及「AI 自備金鑰型」「側邊欄伴讀型」「學校行政自動化型」三套脫敏實戰範例。
- **Windows 雙擊啟動器與互動式介紹官網**：官網提供三步驟安裝切換、4 組一鍵複製給 AI Agent 的啟動咒語與 8 項送審前互動檢查清單；不熟終端機的 Windows 老師也可雙擊 \`launchers/run-preflight.bat\` 拖曳資料夾跑中文體檢報告。

## 相關資源

- [中文介紹官網與互動檢查清單](${SITE_URL})
- [GitHub 開源原始碼（MIT 授權）](${REPO_URL})
- [下載 .skill 一鍵封裝檔](${SKILL_DL})

## 使用前提醒

- 介紹官網與 Skill 檔案本身**不呼叫任何 AI 模型**，也不收集個人資料；需要搭配使用者自己的 AI Agent（如 Antigravity、Claude Code、Codex 或 Cursor）使用。
- 首次註冊 Chrome Web Store 開發者帳號須自行以個人 Gmail 繳交一次性 5 美元費用並開啟兩步驟驗證；所有 API 憑證與發布者編號一律放專案外，不可提交進公開儲存庫。
- 全專案 16 項自動化單元測試與去識別化守門掃描已通過，並已實測三款已上架外掛體檢與公開商店查版；尚未於實機 macOS 環境測試，也未以本範本對真實商店發送線上實單上傳。`,
  url: SITE_URL,
  icon: 'Rocket',
  category: 'utilities',
  previewUrl: '/previews/tool_160.webp',
  ogPreviewUrl: '/previews/og/tool_160.webp',
  tags: [
    'Chrome 商店',
    'Chrome 擴充功能',
    'SKILLS',
    'AI Agent',
    '過審避雷',
    'Blue Argon',
    'Yellow Argon',
    '隱私權政策',
    '自動化打包',
    '學校行政',
    '教師開發',
    'MIT 開源',
  ],
  audienceFit: {
    audiences: ['teacher'],
    teacherRoles: ['homeroom', 'subject', 'admin'],
    painPoints: [
      'it-support',
      'administration',
      'teacher-workload',
      'professional-learning',
      'digital-literacy',
    ],
    priority: 82,
    reasons: {
      teacher:
        '寫好專屬教學或行政 Chrome 擴充功能後，把這套開源 Skill 裝進自己的 AI Agent，就能一步步完成送審前體檢、隱私權頁、安全打包與退件排查，免去反覆摸索 Google 審查規則。',
      homeroom:
        '導師與學年團隊若用 AI 做出了課堂小外掛，想安全分享給同校或全國老師一鍵安裝、免去「載入未封裝項目」的麻煩，照 6 階段流程先不公開試跑再切公開就能穩穩上架。',
      subject:
        '資訊科技或各領域科任老師帶社群共備或製作側邊欄、出題輔助外掛時，可直接套用內附的 AI 自備金鑰型與側邊欄型脫敏範例，避開遠端程式碼退件與權限過大問題。',
      admin:
        '學校行政組長把公文、校網或報表外掛開放給跨校使用前，可用內建的權限基線鎖定與 Yellow Argon 關鍵字檢查把關，改版不會害同事外掛被 Chrome 自動停用。',
      academic:
        '教務處資訊組與教學組最常維護校內外掛工具，內附跨平台 API v2 自動升版送審與撤回待審指令，省去重複手動打包與誤點取消發布的風險。',
      'student-affairs':
        '學務處同仁若自製活動報名、宣導公告或表單整理外掛，可直接套用去識別化隱私權政策範本與虛構資料截圖產生器，避免截圖露出個資被退件。',
      'general-affairs':
        '總務處開發採購、財產或表單自動化外掛給同仁使用時，能用內建 8 大體檢掃描憑證與私鑰外洩風險，並依單一用途與權限理由範本一次寫齊審核表單。',
      counseling:
        '輔導室與特教團隊若製作閱讀輔助或紀錄整理小工具，隱私權範本已內建不傳開發者伺服器與兒童學生個資保護提醒，協助安心合規送審。',
      other:
        '人事、會計與各處室幹事想把現有開源外掛改裝成自家縣市版本並上架商店時，可搭配公文小幫手改造手冊與本 Skill 的 8 項檢查清單快速過審。',
    },
  },
  addedAt: new Date().toISOString(),
};

const toolsPath = 'server/data/tools.json';
const raw = readFileSync(toolsPath, 'utf-8');
const tools = JSON.parse(raw);
if (tools.some((t) => t.id === tool.id)) throw new Error('編號 160 已被使用');
const at = tools.findIndex((t) => t.id > tool.id);
tools.splice(at === -1 ? tools.length : at, 0, tool);
const eol = raw.includes('\r\n') ? '\r\n' : '\n';
writeFileSync(toolsPath, JSON.stringify(tools, null, 2).replace(/\n/g, eol) + (/\n$/.test(raw) ? eol : ''));
console.log('已寫入 server/data/tools.json：#160');

const post = `const POST_160: BlogPost = {
  slug: 'chrome-webstore-publish-skill-160-guide',
  title: '#160 Chrome 商店上架避雷 Skill：把三次過審與兩次退件經驗，做成讓 AI Agent 帶老師走的開源工作流',
  excerpt:
    '自己用 AI 寫好 Chrome 擴充功能，卻卡在 Google 審核、隱私權政策與退件代碼嗎？這套 MIT 開源 Skill 整合三款已上架教學與行政外掛的實戰經驗，協助全國老師與行政組長請 AI Agent 完成體檢、打包與過審。',
  publishedAt: '2026-12-28',
  readingMinutes: 6,
  tags: ['Chrome 商店', 'Chrome 擴充功能', 'SKILLS', 'AI Agent', '過審避雷'],
  toolIds: [160, 156, 87, 11],
  coverEmoji: '🚀',
  coverColor: 'green',
  body: \`## 寫出好用的外掛只是上半場，卡關的往往是「上架商店」

這一年越來越多老師和行政組長開始搭配 AI Agent 自己寫 Chrome 擴充功能：有人做網頁截圖出題，有人做側邊欄伴讀，也有人把公文與校網的重複點擊做成一鍵輔助。

但程式寫完後，要分享給同校或全國夥伴時，大家幾乎都會撞上同一面牆：叫同事下載壓縮檔、打開開發人員模式「載入未封裝項目」，不只門檻高，資料夾一搬家或重開瀏覽器還會整個不見；真的鼓起勇氣想送 Chrome 線上應用程式商店，又被開發者帳號、隱私權網址、單一用途、逐項權限理由、還有莫名其妙的英文退件代碼搞到頭大。

過去幾個月，我陸續把三款不同類型的外掛都成功送上 Chrome 商店，一路上踩過的坑非常扎實——所以乾脆把整套從無到有的過審工作流、避雷手冊與自動化腳本徹底去識別化，打包成開源的 [Chrome 商店上架避雷 Skill](${SITE_URL})，讓全國老師直接裝進自己的 AI Agent 照著走！

## 這套 Skill 背後的三種真實過審經驗

這份開源技能不是紙上談兵，而是從三個已經正式通過 Google 審核、持續改版中的作品沉澱出來，剛好涵蓋教學現場最常見的三種外掛型態：

- **AI 自備金鑰出題型**（參考 [PIRLS 閱讀理解生成站 PRO](https://cagoooo.github.io/pirls-questioncraft/) 擴充套件）：截圖、讀全文、YouTube 影片出題，親身經歷過 \\\`Blue Argon\\\` 遠端代管程式碼退件並於修正隔天過審。
- **側邊欄伴讀互動型**（參考 [剛好學：課堂互動so easy](https://cagoooo.github.io/Akailao/) 擴充套件）：示範如何用 \\\`sidePanel\\\` 搭配 \\\`optional_host_permissions\\\` 做到最小權限過審，以及關閉側邊欄草稿保存。
- **學校行政網頁自動化型**（參考 [公文自動填入小幫手](https://github.com/cagoooo/tw-school-gongwen-autofill)）：包含高敏感權限的安全邊界寫法、權限基線鎖定、親身遇過 \\\`Yellow Argon\\\` 關鍵字堆疊退件，以及「不公開試跑 → 公開發布」兩段確認送審。

我們把所有個人信箱、發布者編號、本機路徑與特定學校內部資料全部清乾淨，並寫進自動化測試守門，抽離出三份可直接套用的脫敏範例。

## 親身踩過、現在幫大家自動攔截的五大雷區

1. **退件 \\\`Blue Argon\\\`（遠端代管程式碼）**：不只外部 CDN 腳本與 \\\`eval()\\\` 會被退，連把網路抓回來的版本檢查 JSON 直接拼進 \\\`innerHTML\\\` 或塞進超連結網址，都可能在第 5 次改版時突然被抓。改用 \\\`document.createElement\\\` 搭配 \\\`textContent\\\`、連結寫死常數就能根治。
2. **退件 \\\`Yellow Argon\\\`（關鍵字堆疊）**：把外掛名稱寫成「工具名｜功能A、功能B、功能C」，或在長說明裡連續用斜線列舉四個以上職稱、用頓號堆疊五個以上關鍵詞，從「不公開」切「公開」時很容易立刻被擋。商店長說明應寫成 600～950 字自然段落，完整對照表與 FAQ 交給獨立官網承載。
3. **改版不小心多加權限，害老師外掛被 Chrome 自動停用**：只要比已上架版本多出一條權限或網域，Chrome 就會停用舊使用者的外掛要求重新同意。Skill 內建 \\\`store-baseline.json\\\` 權限基線鎖定，多出一條就在打包前立刻停住提醒。
4. **Windows 打包反斜線與後台誤按「取消發布」**：Windows 的 \\\`Compress-Archive\\\` 會寫出反斜線路徑；而後台想抽回審核中版本改送新版時，「取消審查」緊鄰著會把正式版下架的「取消發布」。改用純 Python 正斜線打包並透過 Chrome Web Store API v2 的 \\\`--cancel-pending\\\` 撤審，安全又省事。
5. **把發布者編號寫進公開專案被誤報金鑰外洩**：Chrome 商店的發布者編號是 UUID 格式，跟 OpenVSX 權杖長得一模一樣，寫在公開腳本裡會被 GitHub Secret scanning 標記成外洩，放進專案外設定檔就徹底清淨。

## Skill 裡附了哪些即開即用的小工具？

所有腳本都用 **Python 3.9+ 標準函式庫**寫成，Windows 與 macOS 都不用額外裝套件：

- **\\\`preflight_check.py\\\`（送審前 8 大體檢）**：一次掃描 MV3 規格與字數上限、\\\`Blue Argon\\\` 與 \\\`Yellow Argon\\\` 風險、權限基線擴張、API Key 與敏感檔殘留；不熟終端機的 Windows 老師也可以直接雙擊 \\\`launchers/run-preflight.bat\\\` 把外掛資料夾拖進去跑報告。
- **\\\`cws_release.py\\\`（安全打包與 API v2 發布）**：保留原本換行格式安全升版、產出全正斜線 ZIP 並回讀驗證，也支援自動上傳草稿、狀態輪詢（相容 API v2 的 \\\`IN_PROGRESS\\\`／\\\`SUCCEEDED\\\`）、撤回待審與送審。
- **\\\`check_store_status.py\\\`（免開商店查版）**：不用開容易被擋的商店頁面，直接抓公開頁確認新版號與更新日期是不是已經正式上架。
- **脫敏範本組**：包含淺色優先 RWD 隱私權政策 HTML（刻意不寫死小版號）、合規商店說明草稿、免開開發人員模式的 Chrome 原生一鍵更新程式碼，以及在瀏覽器本機就能產出 24 位元無透明底 1280×800 截圖與 440×280 宣傳圖的 HTML 小工具。

## 情境示例：全國老師怎麼在 3 分鐘內開始用？（此為操作情境示範）

想像各縣市有一位資訊組長剛靠 AI 寫好一套校網無障礙輔助外掛，準備分享給全縣市同仁：

1. 到 [Chrome 商店上架避雷 Skill 官網](${SITE_URL}) 切換自己常用的 AI 工具分頁（Antigravity、Claude Code、Codex 或手動下載 \\\`.skill\\\` 檔），複製兩行指令把 Skill 裝進全域技能區。
2. 複製官網上的情境啟動咒語，直接告訴自己的 AI Agent：「請使用 chrome-webstore-publish 技能，先幫我跑送審前體檢、補齊隱私權頁與合規說明，再打包安全 ZIP。」
3. 首次先選「不公開（Unlisted）」拿到商店連結，請校內幾位同事試用一兩週確認權限與流程都穩了，再用官網上的 8 項互動檢查清單核對完，切換「公開（Public）」讓全縣市老師都能一鍵安裝並自動更新。

## 使用前先看清楚這幾點

- 本專案官網與 Skill 檔案本身**不呼叫任何 AI 模型**，也無需註冊本站帳號；需在自己的開發環境搭配 AI Agent 使用。
- 首次申請 Chrome Web Store 開發者帳號時，建議用**個人 Gmail**（避開學校網域政策限制），需自行繳交 Google 一次性 5 美元註冊費並開啟兩步驟驗證。
- 本技能已在 Windows 完成 16 項自動化單元測試與去識別化守門測試，並實機對三款已上架外掛跑過唯讀體檢與公開查版；跨平台 Python 腳本尚未在實機 macOS 環境驗證，也尚未以本範本對線上商店執行真實送單。

## 配對工具推薦

- [#156 公文自動填入小幫手](https://github.com/cagoooo/tw-school-gongwen-autofill)：外縣市改裝完成後，直接搭配本 Skill 送上 Chrome 商店。
- [#87 PIRLS 閱讀理解生成站 PRO](https://cagoooo.github.io/pirls-questioncraft/)：AI 自備金鑰型擴充功能的代表實例。
- [#11 剛好學：課堂互動so easy](https://cagoooo.github.io/Akailao/)：側邊欄搭配選用主機權限的最小權限過審範例。
- [#160 Chrome 商店上架避雷 Skill](/tool/160)：本篇主角，原始碼採 MIT 授權開源於 [GitHub](${REPO_URL})。

## 想試試？

→ [前往 #160 Chrome 商店上架避雷 Skill](/tool/160)

把好用的教學與行政外掛從「只有自己電腦跑得動」，變成「全國老師按一下就能安心安裝」，從裝好這套開源工作流開始吧！
\`,
};

`;

const postsPath = 'client/src/blog/posts.ts';
const src = readFileSync(postsPath, 'utf-8');
const postsEol = src.includes('\r\n') ? '\r\n' : '\n';
const marker = 'export const POSTS: BlogPost[] = [';
if (!src.includes(marker) || src.includes('const POST_160')) throw new Error('posts.ts 狀態不符');
writeFileSync(postsPath, src.replace(marker, () => post.replace(/\n/g, postsEol) + marker + 'POST_160, '));
console.log('已寫入 client/src/blog/posts.ts：POST_160');
