/**
 * 部落格文章左下角「複製 AI 開發提示詞」的內容。
 *
 * 讀者把提示詞貼給自己的 AI 助手（ChatGPT、Claude、Gemini、Codex 等），
 * 以文章介紹的工具為參考，規劃並開發適合自己情境的版本。
 * 工具放在 cagoooo.github.io/<repo>/ 的，原始碼就在 github.com/cagoooo/<repo>（2026-10-22 核對 91 個皆為公開 repo）；
 * 其他平台（Google Sites、學校主機等）的工具沒有獨立 repo，改請 Agent 以線上試用畫面推敲。
 */

export const SITE_URL = 'https://cagoooo.github.io/Akai';
export const AKAI_REPO_URL = 'https://github.com/cagoooo/Akai';

export interface PromptPost {
  slug: string;
  title: string;
  toolIds: number[];
}

export interface PromptTool {
  id: number;
  title: string;
  description: string;
  url: string;
  tags?: string[];
}

/**
 * 內含師生照片或影片、不開放下載改作的作品（#158 聖誕節成果網站）：
 * 不放原始碼連結，也不請讀者的 Agent 下載整包，只參考線上的做法。
 */
const MEDIA_PROTECTED = /^https:\/\/cagoooo\.github\.io\/smes-christmas-2026(?:[/?#]|$)/;

/** 工具網址對應的 GitHub repo；支援 cagoooo.github.io/<repo> 與直接指向 github.com/cagoooo/<repo> 的開源專案。 */
export function toolRepoUrl(toolUrl: string): string | null {
  if (MEDIA_PROTECTED.test(toolUrl)) return null;
  // 放在本站 repo 子資料夾的作品，直接連到該資料夾，不要只連到整個 Akai
  if (/^https:\/\/cagoooo\.github\.io\/Akai\/chshs-exchange-2026(?:[/?#]|$)/.test(toolUrl)) {
    return `${AKAI_REPO_URL}/tree/main/client/public/chshs-exchange-2026`;
  }
  const pagesMatch = toolUrl.match(/^https:\/\/cagoooo\.github\.io\/([A-Za-z0-9._-]+)(?:[/?#]|$)/);
  if (pagesMatch) return `https://github.com/cagoooo/${pagesMatch[1]}`;
  const repoMatch = toolUrl.match(/^https:\/\/github\.com\/cagoooo\/([A-Za-z0-9._-]+)(?:[/?#]|$)/);
  return repoMatch ? `https://github.com/cagoooo/${repoMatch[1]}` : null;
}

/** 站內工具（例如 /Akai/tool/100）補成完整網址，方便讀者在別處點開。 */
function absoluteToolUrl(toolUrl: string): string {
  if (/^https?:\/\//.test(toolUrl)) return toolUrl;
  return `https://cagoooo.github.io${toolUrl.startsWith('/') ? '' : '/'}${toolUrl}`;
}

function toolBlock(tool: PromptTool): string {
  const repo = toolRepoUrl(tool.url);
  const lines = [
    `- 工具：#${tool.id} ${tool.title}`,
    `- 線上試用：${absoluteToolUrl(tool.url)}`,
    repo
      ? `- 原始碼（開源）：${repo}`
      : MEDIA_PROTECTED.test(tool.url)
        ? '- 原始碼：網站裡有師生的照片與影片，不開放下載改作；請只參考線上的功能與版面'
        : '- 原始碼：這個工具沒有獨立的 GitHub repo，請以線上試用畫面推敲功能',
    `- 工具介紹頁：${SITE_URL}/tool/${tool.id}/`,
    `- 它在做什麼：${tool.description}`,
  ];
  if (tool.tags?.length) lines.push(`- 關鍵字：${tool.tags.slice(0, 8).join('、')}`);
  return lines.join('\n');
}

interface DeployContext {
  post: PromptPost;
  tool: PromptTool;
  repo: string;
  articleUrl: string;
  creditUrl: string;
}

/**
 * 「直接套用成自己學校版本」的工具：原作品已整理成開源範本，別校只要改設定就能用。
 * 這類工具用通用的「參考後重新開發」提示詞，Agent 會從零重寫、提出改良方向，反而做不出來（2026-11-27 使用者要求檢查 #141）。
 */
const DEPLOY_GUIDES: Record<number, (ctx: DeployContext) => string> = {
  // #157 兩校交流 3D 簡報：原始碼是 Akai repo 裡的一個資料夾，通用提示詞會叫 AI 下載整個專區
  157: ({ post, tool, repo, articleUrl, creditUrl }) => `# 請幫我把開源的「兩校交流 3D 互動簡報」改成我自己的版本

我讀了阿凱老師（桃園市龍潭區石門國小）的文章〈${post.title}〉，想把 MIT 開源的「#${tool.id} ${tool.title}」改成我們學校的交流或研習簡報。

**請沿用原本的程式來改，不要從零重寫。先換文字，確認能用，再動 3D 場景。**

## 參考作品

${toolBlock(tool)}
- 改造說明（請優先閱讀）：${repo}/README.md
- 介紹文章：${articleUrl}

## 我的簡報資料（請先填好；不確定的留空）

- 主題與場合（例：兩校交流、校內研習、社群分享）：
- 日期與時間：
- 兩邊的學校或單位名稱、要顯示的稱呼（公開前先徵得本人同意）：
- 想討論的問題（原版是 4 個）：
- 想介紹的工具或成果與連結（原版是 13 個）：
- 想放進 3D 場景的在地特色：
- 我的電腦（Windows／Mac）、GitHub 帳號與程式經驗：

## 請你這樣協助我

用白話說明，一次只做一步，下指令前先說用途，我確認後才往下。

### 第 1 步：只下載這個資料夾
原始碼在 Akai 專案的子資料夾，不要下載整個專案：
\`git clone --depth 1 --filter=blob:none --sparse ${AKAI_REPO_URL}.git akai-src\`
\`git -C akai-src sparse-checkout set client/public/chshs-exchange-2026\`
再把 \`akai-src/client/public/chshs-exchange-2026\` 複製到我的新資料夾，連同 \`akai-src/LICENSE\` 一起，然後重新 \`git init\`。

### 第 2 步：在本機打開
用本機伺服器預覽（例如 \`python -m http.server\`）。直接點兩下開檔案，3D 模型會載不進來，只看得到簡化版場景。

### 第 3 步：換掉文字與清單（\`index.html\`）
- 六頁投影片：\`<article class="slide">\`。
- \`Q\` 是討論問題（橘色光球）、\`T\` 是工具清單（方塊）、\`B\` 是工具連結的共同開頭。
- 頁數有增減時，\`shots\`（每頁鏡頭）要一樣多，並檢查所有用 \`cur===\` 判斷頁碼的地方，以及點光球會跳到的頁碼。

### 第 4 步：換掉 3D 場景的招牌
搜尋「石門國小」「中和高中」「石門水庫」「活魚」「天文台」「游泳池」「四十張山」，逐筆換成我們的。
要改模型本身，再用 Blender 匯入 \`scene.glb\`；\`TPL_block\`、\`TPL_orb\`、\`TPL_fish\`、\`TWB_star\` 這幾個物件名稱程式會用到，不要改名。

### 第 5 步：換掉網址、分享圖與 QR code
\`<head>\` 的標題、描述、\`canonical\`、\`og:\` 網址，\`manifest.webmanifest\`、\`og-image.png\` 與圖示。
最後一頁的 QR code 是寫死的圖形，要用我的正式網址重新產生，並請我用手機實際掃一次。

### 第 6 步：版本號
\`index.html\` 的 \`APP_VERSION\` 和 \`sw.js\` 的 \`VERSION\` 改成同一個值，\`sw.js\` 的 \`PREFIX\` 換成自己的名稱。之後每次更新都要一起改。

### 第 7 步：上線與驗收
推到我自己的 GitHub repo、開啟 GitHub Pages，請我用電腦和手機各開一次，確認換頁、轉動、縮放、全螢幕、方塊連結和 QR code 都正常。
最後全資料夾搜尋原學校名稱與老師稱呼，確認沒有留下來。

## 授權與致謝

1. 程式碼與 3D 模型採 **MIT 授權**，請保留 \`LICENSE\` 裡的原作者版權標示。
2. 學校名稱、校徽造型與老師稱呼不在授權範圍內，一定要換掉。
3. 歡迎在頁尾註明「參考自 阿凱老師 #${tool.id} ${tool.title}」並附上連結：
   - 工具介紹頁：${creditUrl}
   - 原始碼：${repo}
`,

  // #117 線上調代課：通用提示詞會叫 AI 改做純前端小工具，建不出試算表＋Apps Script 後端（2026-12-08）
  117: ({ post, tool, repo, articleUrl, creditUrl }) => `# 請幫我把開源的「線上調代課系統」建置成我們學校的版本

我讀了阿凱老師（桃園市龍潭區石門國小）的文章〈${post.title}〉，想把「#${tool.id} ${tool.title}」建置成我們學校自己的版本。
系統原創為新北市中和高中教學組 詩穎老師的公開模板。

## 參考作品

${toolBlock(tool)}
- 介紹文章：${articleUrl}

**請先照原系統建起來、確認能用，之後再客製化。不要從零重寫。**

## 架構（請不要更換）

GitHub Pages（\`docs/\` 靜態前端＋Google 登入）→ Google Apps Script 網頁應用程式（\`gas/\`）→ Google 試算表（資料庫）。
指令碼是「綁定在試算表上」的（程式使用 \`getActiveSpreadsheet()\`），不能建立獨立指令碼。

## 我們學校的資料（請先填好；不確定的留空）

- 學校全名、簡稱：
- 老師登入用的 Google 帳號網域（例：xxx.tyc.edu.tw）：
- 系統管理員姓名與信箱（教學組長、資訊組長）：
- 我的 GitHub 帳號（沒有就寫「沒有」）：
- 我的電腦（Windows／Mac）與程式經驗：
- 學校用什麼排課軟體、能不能匯出班級課表 PDF：
- 每天幾節、代課鐘點費單價、開學日與週數：

⚠️ 密碼、Webhook 網址不要貼在對話裡。

## 請你這樣協助我

用白話說明，一次只做一步，下指令前先說用途，我確認後才往下。指令名稱以目前版本的 \`--help\` 與官方畫面為準。

### 第 0 步：準備電腦與帳號
安裝並確認版本：Git、Node.js LTS、clasp（\`npm install -g @google/clasp\`）、GitHub CLI（選用）。
需要：GitHub 帳號、建置用的學校 Google 帳號。到 https://script.google.com/home/usersettings 開啟「Google Apps Script API」。

### 第 1 步：複製原始碼（先不要上傳）
\`git clone --depth 1 https://github.com/cagoooo/smes-substitute.git\`，刪掉裡面的 \`.git\` 後重新 \`git init\`，讓它成為我們自己的專案。

### 第 2 步：換掉原學校的連線與帳號設定（最重要，完成前不可部署）
- \`docs/index.html\`：\`API_URL\`、\`OAUTH_CLIENT_ID\` 是原學校的，先清空，第 6～8 步填我們自己的。
- 帳號設定：把 \`gas/School.local.example.js\` 複製成 \`gas/School.local.js\`，填我們的管理員；\`extraRoster\` 沒有需要就保持空陣列。這個檔案已列入 \`.gitignore\`，不可提交。
- 全專案搜尋 \`@mail2.smes\`、\`@gmail.com\`、\`AKfycb\`、\`googleusercontent\`、\`EXTRA_ROSTER\`，逐筆給我看。如果程式裡還有寫死的別人帳號（舊版原始碼），一律移除或換成我們的。

### 第 3 步：換成我們學校的名稱
全專案搜尋 \`石門\`、\`龍潭\`、\`smes\`、\`cagoooo.github.io/smes-substitute\`，包含：
\`gas/code.js\` 的 \`SCHOOL_NAME\`、\`SCHOOL_SHORT\`、兩處 \`FRONTEND_URL\` 預設值、網域錯誤訊息；\`docs/index.html\` 的標題、分享標籤、登入說明、\`EXPORT_CONFIG\`；\`docs/manifest.webmanifest\`、\`docs/guide.html\`、\`docs/checklist.html\`；\`gas/SetupTemplate.js\` 的說明文字與 \`SEMESTER_START\`、\`WEEK_COUNT\`；\`scripts/generate-og.mjs\`（改完重新產生分享圖）。
**保留**：\`LICENSE\` 版權標示、詩穎老師原創連結、阿凱老師署名與連結（可加註「某某國小改作」）。

### 第 4 步：建立試算表與指令碼
\`clasp login\`（由我自己按授權）。先把 \`gas/appsscript.json\` 另存一份備份，再到 \`gas/\` 執行 \`clasp create-script --type sheets --title "<校名>調代課系統" --rootDir .\`。
這個指令會覆蓋 \`appsscript.json\`，請用備份蓋回去（時區 Asia/Taipei、webapp 設定），再 \`clasp push -f\`。用 \`clasp status\` 確認 \`School.local.js\` 有在推送清單。
\`gas/.clasp.json\` 不可提交到公開 repo。

### 第 5 步：初始化試算表
打開新試算表並重新整理，選「📅 系統出單功能 → 🧰 初始化…空白模板」（授權畫面由我自己按）。
注意：這個動作會清空全部工作表，之後有真實資料就不要再按。

### 第 6 步：Google 登入設定
先確認 GitHub Pages 網址是 \`https://<帳號>.github.io/<專案>/\`。
到 Google Cloud Console 建專案 → 設定 OAuth 同意畫面 → 建立「網頁應用程式」用戶端 ID，
「已授權的 JavaScript 來源」填 \`https://<帳號>.github.io\`。學校網域若限制第三方應用程式，請網域管理員放行。

### 第 7 步：指令碼屬性與部署後端
Apps Script「專案設定 → 指令碼屬性」新增：
- \`OAUTH_CLIENT_ID\`（**必填**：沒填的話後端不會檢查登入權杖是不是發給本系統的）
- \`FRONTEND_URL\`（我們的 Pages 網址）
- \`ALLOWED_DOMAINS\`（我們的網域，逗號分隔）
- \`SUB_FEE_PER_PERIOD\`（鐘點費單價）
- 選用：\`GOOGLE_CHAT_WEBHOOK\`、\`TEACHER_CHAT_WEBHOOK\`
- \`APP_TOKEN\` 由初始化自動產生，確認存在即可
部署 → 新增部署 → 網頁應用程式：執行身分「我」、存取權「所有人」。拿到 \`/exec\` 網址。

### 第 8 步：上線前端
把 \`/exec\` 網址與用戶端 ID 填入 \`docs/index.html\`。
提交前確認 \`git status\` 沒有 \`School.local.js\`、\`.clasp.json\`。分支用 \`main\`，建立 GitHub repo 並推送；Settings → Pages → Source 選 **GitHub Actions**（已附 \`.github/workflows/deploy.yml\`）。
用手機和電腦各開一次正式網址。

### 第 9 步：放入學校資料
1. \`Email對照表\`：姓名、信箱、身分（管理員／行政／教師）。姓名必須和課表完全一致。
2. \`週次對照表\`：依行事曆調整，假日留空。
3. \`系統設定\`：各代課類別單價。
4. \`教學節數\`：依職務名冊。

### 第 10 步：匯入課表（最可能需要改程式）
內建的 PDF 解析器是照石門國小排課軟體的版面寫的（固定座標、字級、「X年X班」標題），**其他學校很可能解析失敗**。
先在管理畫面用「預覽」測一個年級，不要直接匯入。失敗時二選一：
(a) 依 \`gas/ScheduleImport.js\` 與初始化範例的欄位格式，直接整理進「排課資料庫」和「教師課表」；
(b) 用姓名換成假名的樣本，修改 \`docs/index.html\` 的 \`parseImportPage\`。
真實課表與名單不可放進公開 repo。

### 第 11 步：驗收（用兩個測試帳號，全部通過才算完成）
- 名單內可登入、名單外與外網域被擋
- 代課申請 → 受邀人收到信 → 同意／拒絕 → 狀態正確
- 調課申請流程同上
- 試算表列印代課單、調課單三聯，抬頭是我們的校名
- 鐘點結算金額正確
- \`Email對照表\` 裡沒有任何不認識的帳號

### 第 12 步：之後更新後端（網址不變）
\`clasp push -f\` → \`clasp create-version "說明"\` → \`clasp update-deployment <deploymentId> -V <版本號>\`。

完成後再討論客製化，每次只改一項並重新驗收。

## 授權與致謝

- 原始碼是 MIT 授權：保留 \`LICENSE\` 的版權標示與詩穎老師原創連結。
- 頁尾保留阿凱老師署名連結，可加註「某某國小改作・參考自 阿凱老師 #${tool.id}」。
- 工具介紹頁：${creditUrl}
- 原始碼：${repo}
`,
  141: ({ post, tool, repo, articleUrl, creditUrl }) => `# 請幫我把開源的「iPad 電量監控站」套用成我們學校的版本

我讀了阿凱老師（桃園市龍潭區石門國小）的文章〈${post.title}〉，想把「#${tool.id} ${tool.title}」套用到我們學校：設定 Google Apps Script 鬧鐘後約每 30 分鐘從 Jamf Pro 讀取全校 iPad 上次回報的電量，找出充電線可能有問題的平板，整理成網頁，必要時推播到 Google Chat。
點任何一台平板，詳情窗有「🔧 到 Jamf 排查這台」按鈕，會另開分頁直接跳到這台在 Jamf 的資產頁（網址用 Jamf 裡每台平板的裝置 ID 組成，例：\`https://xxxx.jamfcloud.com/mobileDevices.html?id=95&o=r\`），登入仍由網管自己輸入帳密，公開網頁不存帳密；自動讀取用的帳密放在 GitHub Secrets；這個功能沿用 Secret \`JAMF_URL\`，不用另外設定。
超過 3 天沒更新電量的平板分成「失聯」（也沒跟 Jamf 聯絡）和「有連線但電量沒更新」兩區；超過 30 天標橘色、超過 60 天標紅色，超過 30 天沒連線的另列「優先聯繫」。這兩區的清單、以及充電車總覽裡要留意的格子，也都有直接開 Jamf 的按鈕。
電量紀錄保留 14 天（最近 48 小時全部保留，更舊的每 3 小時一筆）；選用主動回報時預設每 30 分鐘送出一次清查要求。

這個作品已經整理成給別校套用的開源範本（MIT 授權）。**請照原作品的設定方式套用，不要重寫程式，也不要先提改良方向**；想調整功能，等我們學校的版本上線、用過一陣子再說。

## 參考作品

${toolBlock(tool)}
- 給別校的完整設定說明：${repo}#給其他學校改成自己的版本
- 介紹文章：${articleUrl}

## 我們學校的情況（請先填好再送出；不確定的留空，AI 會再問）

- 學校簡稱、全名、負責處室（例：石門國小／桃園市龍潭區石門國民小學／資訊組）：
- Jamf Pro 網址（例：https://xxxx.jamfcloud.com）：
- 是否有可讀取行動裝置的 Jamf 管理帳號：
- 平板的裝置名稱或使用者名稱，請舉 3～5 個實際例子（例：STU3-12、SMES-ENG1-05）：
- 有哪幾台充電車、每台車在網頁上要叫什麼（例：STU3 是 3 年級車）：
- 哪些是老師機（只顯示，不列入待檢查與推播）：
- 要不要推播到 Google Chat 聊天室：
- 我的 GitHub 帳號（還沒有就寫「沒有」）：
- 我的電腦（Windows／Mac／Chromebook）與程式經驗：

⚠️ Jamf 密碼、GitHub 金鑰、Webhook 網址都不要寫在這裡，也不要貼到對話裡。

## 請你這樣協助我

我可能是第一次用 AI 助手做這種事，請用白話說明每一步；下指令前先說這個指令在做什麼。一次只做一步，我確認了再往下。

1. **先讀設定說明**：
讀原作品 README 的「給其他學校：改成自己的版本」和 \`config.json\`，用 5～8 行告訴我你理解的套用步驟。讀不到就直接說，請我貼上內容，不要憑空猜。只讀，不要修改原作者的 repo。

2. **先檢查平板名稱（隱私）**：
GitHub 免費帳號的網頁是公開的，網頁會顯示 Jamf 的裝置名稱和使用者名稱。請先看我舉的名稱例子：如果含學生姓名或學號，請停下來，先請我在 Jamf 改成編號再繼續。

3. **複製成我們學校的專案**：
用原作品的「Use this template」建立新的 Public repo（名稱可沿用 \`ipad-battery-monitor\`），不要用 Fork，也不要修改原作者的 repo。能在我的電腦執行指令的話，可以用 \`gh repo create <我的帳號>/ipad-battery-monitor --template cagoooo/ipad-battery-monitor --public --clone\`。剛建立時如果自動跑了一次失敗，是因為還沒放帳密，先不用處理。

4. **準備學校的 Jamf 帳號**：
使用學校現有的 Jamf 管理帳號和密碼，不需要另外申請 API 用戶端。帳號需要能讀取行動裝置；若要定期請平板回報，也需要能傳送清查要求。

5. **把機密放進 GitHub 保險箱（Secrets）**：
需要的名稱：\`JAMF_URL\`、\`JAMF_USER\`、\`JAMF_PASSWORD\`，推播再加 \`GCHAT_WEBHOOK\`。
**請不要叫我把密碼貼到對話裡**：請我自己到 repo 的 Settings → Secrets and variables → Actions 貼上，或在我自己的終端機執行 \`gh secret set JAMF_PASSWORD\`，等它提示時由我輸入。
要「每 30 分鐘請平板回報（選用）」的話，在同一頁的 Variables 新增 \`JAMF_SEND_UPDATE_INVENTORY\`，值填 \`1\`。

6. **改 config.json（唯一要改的設定檔）**：
- \`school\` 換成我們的校名和處室，網頁標題和頁尾會自動跟著換。
- \`carts\` 依我給的平板名稱設計：\`prefix\` 是名稱裡的代號，要在名稱開頭，或前後有 \`-\`、\`_\`；名稱最後一段數字會當成車上的格號；\`kind\` 填 \`student\` 會列入待檢查與推播，填 \`teacher\` 只顯示。
- 改之前，先把我給的每個名稱例子對照規則，列成表給我看「這台會分到哪一車、第幾格」，我確認後再改。
- \`thresholds\`、\`night\`、\`utcOffsetHours\`（台灣是 8）先不要動。
- 不要改 \`scripts/\`、\`site/\`、\`.github/\` 裡的程式。

7. **開網頁發布、第一次執行**：
Settings → Pages → Source 選 **GitHub Actions**。接著到 Actions 分頁執行「iPad 電量監控（每 30 分鐘）」→ Run workflow，首次架站且尚無資料檔時，勾選 \`initialize_history\` 建立空白紀錄（或 \`gh workflow run monitor.yml -f initialize_history=true\`）。只有資料檔回應 404 才會建立空白紀錄；其他讀取失敗會停止更新以保護既有資料。變紅色叉叉時，用 \`gh run view <編號> --log-failed\` 看原因，用白話告訴我是哪一步、怎麼修；最常見的是 Jamf 網址或帳密打錯、Pages 沒開。

8. **一起檢查分車結果**：
打開 \`https://<我的帳號>.github.io/<專案名稱>/\`，請我確認：平板總數跟 Jamf 差不多、每台車都分對、「其他」裡沒有應該分到車上的平板。分錯就回到第 6 步調整 \`config.json\`，推上去會自動重新產生。
再請我點任一台平板、按「🔧 到 Jamf 排查這台」：另開的分頁登入 Jamf 後，應該正好是那一台的資產頁（裝置名稱相同）。按鈕沒出現，通常是 \`JAMF_URL\` 不是 \`https://\` 開頭或多了路徑；Jamf 後台網址跟抓資料用的不同時，可在 \`config.json\` 加選填欄位 \`jamfConsoleUrl\`。

9. **（選用）Google Chat 推播**：
在 Google Chat 建聊天室 → 應用程式與整合 → Webhook → 新增，網址由我自己存成 Secret \`GCHAT_WEBHOOK\`。之後學生機出現「電量危險、半夜沒充飽、連續低電量」才會推播，同一個問題不會因定期回報而重複通知。

10. **（建議）用 Google Apps Script 當鬧鐘**：
未設定鬧鐘時只有約每 6 小時的 GitHub 備援排程，且可能延遲；若要約每 30 分鐘更新，照 README 步驟 8 設定：建 Fine-grained token（只選這個 repo，Actions 設 Read and write）；新增 Apps Script，貼上 \`gas/Code.gs\`，找到 \`var REPO = ...\` 那一行，將引號內的值改成「我的帳號/專案名稱」；token 由我自己存進「指令碼屬性」\`GITHUB_TOKEN\`；執行 \`setup\`，授權畫面由我自己按允許。

11. **確認真的在自動跑**：
設定 Apps Script 鬧鐘後，請我看 Actions 是否大約每 30 分鐘有一次綠色勾勾、網頁上的「資料更新於」時間有沒有跟著變，都正常才算完成。

## 授權與致謝

1. 原作品是 MIT 授權：請保留 \`LICENSE\` 裡原作者的版權標示。
2. 網頁頁尾原本的「Made with ❤️ by 阿凱老師」連結請保留；這是唯一可以改 \`site/\` 的地方：想標示我們學校的話，可以把那一行改成「我們學校名稱・參考自 阿凱老師 iPad 電量監控站」，連結維持不變。
3. 原作品資訊，讓開源分享延續下去：
- 工具介紹頁：${creditUrl}
- 原始碼：${repo}
`,
  // #156 公文自動填入小幫手：讓全台各縣市學校組長帶自己的 AI Agent 讀懂改造手冊並改裝成在地縣市學校版本（2026-12-21）
  156: ({ post, tool, repo, articleUrl, creditUrl }) => `# 請幫我把開源的「公文自動填入小幫手」改造成我們縣市學校的版本

我讀了阿凱老師（桃園市龍潭區石門國小）的文章〈${post.title}〉，想把 MIT 開源的「#${tool.id} ${tool.title}」改造成適合我們縣市公文系統與學校校網的 Chrome 擴充功能版本。

**核心原則：不要從零重寫！**原專案超過 60% 的核心引擎（台灣公文 PDF 解析、WCAG 2.2 無障礙 HTML 轉換、附件標題辨識、純本機 Email 轉寄、Google 日曆連結、設定頁與 LibreOffice 本機轉 PDF）全台各縣市都能直接沿用，只要依序對接我們縣市的網域與網頁介面即可。

## 參考作品與必讀說明檔

${toolBlock(tool)}
- 外縣市改造實戰手冊（**請優先閱讀**）：${repo}/blob/main/docs/ADAPTATION-GUIDE.md
- 專案總覽 README（含「各縣市版本」清單）：${repo}/blob/main/README.md
- 資安與隱私底線：${repo}/blob/main/SECURITY.md
- 5 步驟桃園實戰教學影片（了解原流程用）：https://youtu.be/HjLUcOu5ylQ
- 介紹文章：${articleUrl}

## 我們縣市與學校的基本資料（請先填好；不確定的留空，AI 會引導你查）

- 縣市與學校簡稱（例：新北市○○國小、臺中市○○國中）：
- 我的職務與處室（例：資訊組長、教學組長、教務主任）：
- 我們縣市的公文系統名稱與登入後清單頁網域（例：https://odis.xxx.gov.tw）：
- 公文製作／簽辦編輯器網域（若跟清單頁不同）：
- 學校校網系統類型與新增公告網址（例：XOOPS、NSS、WordPress、教育局共構平台、或其他 CMS）：
- 我最想先完成的功能（可複選）：
  - [ ] 路線 A（最快速 MVP）：公文 PDF 解析 → 無障礙校網公告／複製無障礙 HTML ＋ 純本機轉寄 Email ＋ 加入 Google 日曆
  - [ ] 路線 B（完整流程）：加上主辦公文一鍵簽辦、受會會辦、決行一鍵／批次歸檔
  - [ ] 選用：Word／Excel 附件自動轉 PDF（本機 LibreOffice）
- 我的電腦（Windows／Mac）與程式經驗：

⚠️ **嚴格個資與資安提醒**：請**絕不要**把真實公文 PDF、承辦人／主管／教師／學生真實姓名、電話、登入密碼、自然人憑證 PIN 碼貼到對話裡！要給 AI 看頁面 HTML 時，先把人名換成「王小明」、文號換成 \`1159900001\`、主旨換成示範字句。

## 四條不可妥協的安全底線（請你全程遵守）

1. **100% 本機運行、零外部 AI**：所有 PDF 解析、關鍵字範本推薦、無障礙 HTML 與轉寄草稿都在本機瀏覽器執行，不可把公文內容傳送到任何第三方伺服器或外部 AI API。
2. **絕不碰自然人憑證 PIN 碼**：永遠不可讀取、儲存、傳輸或代填自然人憑證 PIN 碼與任何系統密碼。
3. **保留人工把關防線**：校網公告填入後**絕不自動按儲存發布**；批次歸檔核對開窗**預設全部不勾選**（提供全選／取消全選），收到系統回報歸檔成功才算完成，沒收到結果就列為待確認、不自動重送；公文「退回」永遠不可自動送出；簽辦與歸檔工作須做「文號相符＋3 分鐘逾期作廢」檢查。
4. **最小權限與去識別化**：不隨意新增 \`manifest.json\` 權限；所有測試、範例與改造文件不可包含任何真實姓名。

## 請你這樣帶我一步一步改裝

我可能是第一次用 AI Agent 改 Chrome 擴充功能，請用白話說明每一步，下指令前先說明用途，**一次只做一步，我確認後才往下**。

### 第 0 步：先讀完原專案三份說明檔並產出改裝藍圖
請先讀取 \`README.md\`、\`docs/ADAPTATION-GUIDE.md\` 與 \`SECURITY.md\`（若你的環境無法直接讀網頁或執行指令，請直接告訴我，讓我把檔案內容貼給你，**不要憑空猜測**）。
**先查 README 的「各縣市版本」**：如果我們縣市已經有人做好，請先告訴我連結與維護者，讓我決定直接用那個版本還是一起改進，不要重做一份。
沒有現成版本的話，再用 6～10 行白話整理你理解的架構分工，列出「哪些檔案完全不動」「我們縣市需要改哪幾個檔案」，確認路線 A（快速 MVP）或路線 B（完整流程）後再進入下一步。

### 第 1 步：確認電腦環境與建立我們自己的專案副本
確認我的電腦已安裝 Git、Node.js 24（或 20.19+、22.13+）與 Python 3.10+（要跑真實瀏覽器測試再加裝 Playwright）。
把原專案下載到新資料夾（\`git clone --depth 1 ${repo}.git\`），移除原本的 \`.git\` 後重新 \`git init\`（或在我的 GitHub Fork 成我們自己的 repo，**不要修改原作者的 repo**）。
先執行 \`npm install\`，再用 \`python test/run-all.py\` 一次跑完既有測試（裝了 Playwright 可加 \`--all\`），確認原始基線全部通過；之後每改完一段都再跑一次。

### 第 2 步：用瀏覽器 DevTools 採集我們縣市系統的「去識別化」結構
引導我登入我們縣市公文系統後，在公文清單「主旨」文字上按**右鍵 → 檢查（Inspect）**（避開外層 frameset 殼，直接進到內層 iframe），一步步幫我記下：
1. 清單各分頁（主辦／受會／決行／會核等）的真實網址路徑與啟用分頁 CSS class
2. 各分頁表格的表頭欄位名稱（例：文號、來文機關、主辦單位、主旨、限辦日期、結案方式等）與巢狀表格結構
3. 下載公文本文／附件 PDF 的按鈕選取器或 \`onclick\` 函式名稱
4. （若走路線 B）公文製作編輯器的框架網址、前端元件類型（ASP.NET Telerik、CKEditor 4/5、jQuery UI、一般表單等）與送出確認窗結構
5. （若要自動填校網）校網「新增公告」頁的標題、編輯器、發布者、分類、下架時間與附檔 \`<input type="file">\` 欄位名稱

每收到我貼來的 HTML 片段前，請先幫我檢查有沒有漏遮真實姓名或機密文字，若有請立刻提醒我先移除。

### 第 3 步：建立我們縣市專屬的「改造對應規格文件（\`docs/COUNTY-ADAPTATION.md\`）」
在動手改任何程式碼之前，先幫我在專案裡整理一份 \`docs/COUNTY-ADAPTATION.md\`，清楚記錄：
- 桃園版原設定 vs 我們縣市／學校新設定的欄位與選擇器對照表
- 本次預計修改的檔案清單（原則上只動 \`manifest.json\`、\`edition.js\`、清單腳本 \`odis.js\`、視需求動 \`panel.js\`／\`nss.js\` 與 \`edms.js\`／\`edms-main.js\`；\`parser.js\` 與 \`options.*\` 盡量原樣保留）
- 預計驗收的測試項目清單

**等我看過這份規格檔並點頭確認後，再開始改程式。**

### 第 4 步：更新網域權限與預設範例（\`manifest.json\` ＋ \`edition.js\`）
- 把 \`extension/manifest.json\` 的 \`name\`、\`short_name\`、\`description\`、\`host_permissions\` 與 \`content_scripts.matches\` 換成我們縣市的公文與校網網域。
- 檢查 \`extension/edition.js\` 與 \`extension/sign-templates.js\`，把職稱預設範例、檔號格式、擬辦詞庫調成符合我們縣市習慣（人名一律保持去識別化佔位字）。

### 第 5 步：對接我們縣市公文清單頁（\`extension/odis.js\`）
- 調整分頁偵測（記得監聽 \`class\` 屬性變化）、欄位索引（限定同表格直屬標題列與最內層資料列，防止巢狀表格誤抓日期或把單位／長官誤判為批示）與 PDF 抓取邏輯。
- 若我們縣市不是 XOOPS 或 NSS 校網，保留「\`</>\` 複製無障礙 HTML」「📋 複製內文」「✉ 純本機轉寄 Email」「📅 加入 Google 日曆」即可馬上派上用場。

### 第 6 步：對接校網表單（\`extension/panel.js\`、\`extension/nss.js\`，選做）
- 若為同類 XOOPS 模組，檢查欄位與處室自動偵測規則；若為 NSS（New SiteServer）校網，沿用 \`nss.js\` 並檢查分類清單與公告頁網址；若為其他校網 CMS，幫我對接標題／內文／附檔 \`DataTransfer\` 注入，並保持**不自動按儲存發布**。

### 第 7 步：對接公文製作編輯器（\`extension/edms.js\` ＋ \`edms-main.js\`，走路線 B 時再做）
- 區分隔離世界（\`chrome.*\`）與頁面世界（\`"world": "MAIN"\`，操作 \`$find\`、\`CKEDITOR\` 等網頁物件）。
- 若我們縣市的簽章送出按鈕也需要瀏覽器真人點擊（避免 P11 錯誤），沿用原專案的 \`chrome.debugger\` 單次點擊＋立刻 \`detach\`＋失敗框紅退回人工機制，**絕不碰憑證 PIN 碼**。

### 第 8 步：本機未封裝載入、安全驗收與更新說明文件
1. 先跑過自動化單元測試，再帶我在 \`chrome://extensions\` 開啟「開發人員模式 → 載入未封裝項目」選 \`extension/\` 資料夾。
2. **先做唯讀功能驗收**（PDF 解析、無障礙預覽、複製 HTML、轉寄草稿、Google 日曆連結），確認完全正確後，若要測簽辦或歸檔，**一次只拿 1 筆已確認無風險的公文逐步人工把關**，未經我同意絕不批次送出。
3. 確認運作順暢後，幫我把 \`README.md\` 與 \`docs/COUNTY-ADAPTATION.md\` 更新成我們縣市學校的完整安裝與維護手冊（附全專案去識別化掃描），方便分享給同縣市其他組長一起用！

## 授權與致謝

1. 原作品採用 **MIT 授權**：請保留 \`LICENSE\` 裡的原作者版權標示。
2. 歡迎在我們縣市改作版的 \`README.md\` 與設定頁頁尾保留致謝與連結，讓全台灣校園行政開源文化延續下去：
   - 工具介紹頁：${creditUrl}
   - 原版開源程式碼：${repo}
   - 歡迎把我們縣市的改裝心得（去識別化後）回饋到原專案 [GitHub Issues](${repo}/issues)
`,
  // #159 國語字音字形訓練平台（國小・國中語文競賽）：支援多組別題庫、教育部辭典自動驗證與 GAS 試算表後端改造（2026-12-27）
  159: ({ post, tool, repo, articleUrl, creditUrl }) => `# 請幫我把開源的「國語字音字形訓練平台」改造成我們學校或特定語別／組別的版本

我讀了阿凱老師（桃園市龍潭區石門國小）的文章〈${post.title}〉，想以「#${tool.id} ${tool.title}」的開源架構為基礎，改造成適合我們學校或特定競賽組別的版本（例如：自建本校校本題庫、擴充高中組／社會組、或改造成客語／台語字音字形訓練平台）。

**請沿用原本的架構來改，不要從零重寫。先看懂現有的雙組別（國小組 796 題＋國中組 400 題）與教育部辭典自動把關測試，再決定要擴充哪一塊。**

## 參考作品

${toolBlock(tool)}
- 國中組直達入口：https://cagoooo.github.io/Phonics/?level=junior
- 介紹文章：${articleUrl}

## 我的需求與情境（請先填好；不確定的留空，AI 會再問）

- 我的身分與對象（例：國小高年級指導老師、國中語文競賽老師、客語／台語指導老師、高中語文老師）：
- 我想改造的方向（可複選）：
  - [ ] 路線 A（純前端先上線）：換成我們學校名稱與專屬題庫（或新增高中組／特定年段／校本考古題），不接雲端試算表，學生本機直接練＋印 200 題模擬卷
  - [ ] 路線 B（含免費雲端同步與教師戰情室）：另建我們自己的 Google 試算表＋Apps Script 後端（\`gas/Code.gs\`），支援班級連結、選手跨裝置同步與全隊共同錯字 Top 20
  - [ ] 路線 C（跨語別改裝）：改為臺灣客語（註明腔調，如四縣／海陸）或臺灣台語字音字形（15 分鐘 200 題、拼音與漢字對照）
- 學校簡稱與全名（要放進紙本考卷抬頭與頁尾）：
- 我手邊有沒有現成的歷屆題庫、詞表或 CSV（沒有就寫「沒有，請依官方辭典整理」）：
- 我的電腦（Windows／Mac）與 GitHub 帳號：

⚠️ 密碼、Gemini API 金鑰、GAS 部署網址、真實學生全名都不要貼進對話裡；公開榮譽牆一律使用去識別暱稱（例：王O明）。

## 四條不可妥協的品質與安全紅線（請你全程遵守）

1. **每題必查官方辭典，禁止 AI 憑記憶亂編讀音或字形**：
   - 國語版沿用 \`src/data/moeEvidence.ts\` 與 \`src/lib/__tests__/moeAlignment.test.ts\`：每一題都必須核對教育部《國語辭典簡編本》《重編國語辭典修訂本》《成語典》與《國語一字多音審訂表》，避開兩部辭典讀音不一致的爭議詞，字形題的干擾選項不可剛好是教育部辭典也收錄的寫法，也不可出現題幹直接洩漏答案字的疊字題。
   - 若改裝成客語或台語版，改以教育部《臺灣客語辭典》或《臺灣台語常用詞辭典》官方資料逐詞核對。
2. **絕不沿用原作者的後端與試算表**：
   - 不可把學生資料送到原作者的 \`VITE_GAS_URL\`；要雲端同步時，必須在我們自己的 Google 帳號新建試算表與 Apps Script 部署，並把自己的 \`VITE_GAS_URL\` 放進 GitHub Repository Variables。
3. **保留原生紙本列印排版（\`window.print()\` + \`@media print\`）**：
   - 200 題橫書／直書正式模擬卷與解答卷（\`src/components/PrintableReport.tsx\`）使用瀏覽器原生列印＋標楷體，請不要換成容易切字跑版的 \`html2canvas\` 或 \`jsPDF\`。
4. **題號規則與無個資設計**：
   - 新增題庫時，字音題編號維持 \`S\` 開頭（例：國小 \`S001\`、國中 \`SJ001\`、高中可用 \`SH001\`），字形題維持 \`F\` 開頭（例：\`F001\`、\`FJ001\`、\`FH001\`），才能與既有統計與後端自動相容；公開榮譽榜只存去識別暱稱。

## 請你這樣帶我一步一步做

我可能是第一次用 AI 助手改造開源專案，請用白話說明每一步，下指令前先說用途，**一次只做一步，我確認後才往下**。

### 第 0 步：先讀懂原專案架構與確認需求
先讀 \`README.md\`、\`src/types/index.ts\`、\`src/lib/level.ts\`、\`src/data/questions.ts\`、\`src/lib/__tests__/moeAlignment.test.ts\` 與 \`gas/Code.gs\`（讀不到就請我貼給你，不要猜）。
用 6～8 行白話整理你理解的結構，並確認我走路線 A、B 還是 C，以及是否需要保留既有國小組 796 題與國中組 400 題。

### 第 1 步：建立我們自己的專案與跑通基線測試
把原始碼下載到新資料夾（\`git clone --depth 1 ${repo}.git\`），刪掉原本的 \`.git\` 後重新 \`git init\`（**不要修改原作者的 repo**）。
確認電腦已裝 Node.js（建議 20+/24）與 Git，執行 \`npm install\`、\`npm test\`、\`npm run check\` 與 \`npm run build\`，確認原始測試全數綠燈後再開始改動。

### 第 2 步：換掉學校名稱、網域與分享圖
全專案搜尋 \`石門\`、\`cagoooo.github.io/Phonics\`，將 \`index.html\`、\`public/manifest.webmanifest\`、\`src/components/PrintableReport.tsx\`、\`src/components/SiteFooter.tsx\`、\`scripts/generate_assets.py\` 換成我們學校／團隊名稱與網址（頁尾保留致謝連結）；若不需要學校固定後端，將 \`VITE_GAS_URL\` 留空即可先純本機使用。

### 第 3 步：整理並用官方辭典驗證我們的新題庫
- **擴充組別或題庫**：比照 \`src/data/juniorSoundQuestions.ts\`、\`src/data/juniorShapeQuestions.ts\`、\`src/data/juniorPolyphonePairs.ts\` 的格式新增題目，並在 \`src/lib/level.ts\` 與 \`src/components/LevelSwitcher.tsx\` 加入新組別切換與 \`?level=...\` 網址參數。
- **同步補齊辭典佐證**：每一題都對照官方辭典補上 \`src/data/moeEvidence.ts\`，並跑 \`npm test\` 確認 \`moeAlignment.test.ts\` 與 \`juniorLevel.test.ts\` 全數通過；有調整時間或題數規則（例如客語／台語改 15 分鐘）時，同步調整 \`MOCK_LIMIT_SEC\` 與對應測試。

### 第 4 步：（路線 B 才做）建置我們自己的 Google 試算表與 GAS 後端
在我們自己的 Google 帳號新建一份試算表，透過 \`clasp\`（或 Apps Script 編輯器）把 \`gas/Code.gs\` 貼進去並發布為網頁應用程式（執行身分「我」、存取權「所有人」），把產生的 \`/exec\` 網址存進我們 GitHub repo 的 Actions Variables（\`VITE_GAS_URL\`），絕不把管理密碼寫進程式碼。

### 第 5 步：重新產圖、跑測試與推上 GitHub Pages
執行 \`npm run gen:assets\` 更新社群分享圖與雜湊，再跑 \`npm test\`、\`npm run check\`、\`npm run build\` 全部通過；推到我自己的 GitHub repo，Settings → Pages → Source 選 **GitHub Actions**（沿用 \`.github/workflows/deploy.yml\`）。

### 第 6 步：線上實測驗收
上線後帶我實際打開正式網址逐項確認：
1. \`version.json\` 版本號正確，無主控台錯誤或資源 404
2. 頁內組別切換、\`?level=...\` 直達連結、自由短測、破音雙胞胎與九宮格疊紅字正常
3. 「紙本模擬卷」橫書／直書列印預覽字體清楚不切字，學生卷與紅字解答卷題號完全對應
4. 若有啟用雲端試算表，用測試座號確認登入、同步與教師戰情室正常，且正式名單無外洩個資

## 授權與致謝

1. 先確認原專案 \`LICENSE\` 或 \`README.md\` 的授權條款，並保留原作者版權標示。
2. 歡迎在頁尾註明「參考自 阿凱老師 #${tool.id} ${tool.title}」並附上連結，讓開源教學工具持續擴散：
   - 工具介紹頁：${creditUrl}
   - 原始碼：${repo}
`,

  // #160 Chrome 商店上架避雷 Skill：開源 AI Agent 工作流，直接安裝並先與開發者對齊外掛現況再規劃上架，不要重寫官網或重寫 Skill
  160: ({ post, tool, repo, articleUrl, creditUrl }) => `# 請先安裝「Chrome 商店上架避雷 Skill」，跟我對齊現況後再帶我把 Chrome 外掛順利送上商店

我讀了阿凱老師（桃園市龍潭區石門國小）的文章〈${post.title}〉，想直接套用 MIT 開源的「#${tool.id} ${tool.title}」，請你擔任我的 Chrome 商店上架顧問，帶我把「我自己的 Chrome 擴充功能」安全通過 Google 審核。

**請直接安裝並依循這套 Skill 裡的工作流與自動化工具執行，不要從零重寫這套 Skill 或重做介紹網站。而且動手修改程式碼、撰寫文案或打包之前，務必先跟我把需求與現況對齊清楚！**

## 參考工具與技能來源

${toolBlock(tool)}
- Skill 本體路徑（下載後可直接安裝）：\`${repo}\` 內的 \`skills/chrome-webstore-publish/\`
- 一鍵匯入封裝檔：${repo}/raw/main/dist/chrome-webstore-publish.skill
- 介紹文章：${articleUrl}

## 我的外掛與上架現況（請先填寫已知項目，不確定的留空）

- 外掛資料夾路徑（或專案網址）：
- 目前處於哪一階段（首次從零上架／已上架要改版更新／收到 Google 退件通知／不公開要切換成公開）：
- 外掛類型（AI 自備金鑰出題型／側邊欄伴讀型／學校行政網頁自動化型／其他）：
- 是否已用**個人 Gmail 帳號**完成 Chrome 開發者帳號註冊（一次性 5 美元＋兩步驟驗證）：
- 首次上架想先選「不公開（Unlisted）」小範圍試跑，還是直接「公開（Public）」：
- 電腦環境與正在使用的 AI 工具（Windows／Mac；Antigravity／Claude Code／Codex／Cursor）：

## 請你這樣協助我（先對齊、再規劃、一步一確認）

用白話說明每一步，下指令前先說用途，我點頭同意後才往下走。

### 第 0 步：先讀懂我的專案，並協助安裝這套 Skill
1. 先檢查我電腦是否已安裝 Python 3.9+ 與 \`chrome-webstore-publish\` Skill；還沒裝就帶我從 ${repo} 把 \`skills/chrome-webstore-publish\` 安裝到我目前使用的 AI 工具全域技能目錄。
2. **先自己讀取我外掛資料夾裡的 \`manifest.json\` 與檔案結構**（你查得到的事實不要反問我），再進入下一步對齊。

### 第 1 步：先跟我對齊規格與上架計畫（未確認前不要改檔或打包）
像面談一樣把還沒定案的決策問清楚（如果我的現況有留白，每次只聚焦關鍵題目，不要自己猜）：
- 確認目標對象（校內老師、單一縣市或全國公開）與最小權限範圍（能用 \`activeTab\` 或 \`optional_host_permissions\` 就不申請全域權限）。
- 確認外掛內有沒有單校寫死網址、真實老師／學生姓名、API 金鑰或本機路徑要先去識別化。
- 確認公開隱私權政策頁要放在哪裡（例如 GitHub Pages），以及這次要不要連同商店長說明或能見度一起調整。
- 對齊完成後，請先用 **5～8 行整理出「我的 Chrome 商店上架執行計畫」** 給我看，**等我確認同意再開始修改程式碼、產出文案或打包**。

### 第 2 步：送審前 8 大自動體檢與權限鎖定
執行 Skill 內建的 \`scripts/preflight_check.py\`（不熟終端機的 Windows 老師也可使用 \`launchers/run-preflight.bat\`）：
- 攔截 Manifest V3 欄位與字數上限（\`name <= 75\`、\`description <= 132\`）、不含 \`update_url\`、不誤加未封裝 \`key\`。
- 掃描兩大真實退件雷區：**\`Blue Argon\`**（外部 script、\`eval\`、網路字串進 \`innerHTML\`）與 **\`Yellow Argon\`**（名稱 \`｜\` 分隔線堆疊、長說明 4 項以上連續斜線或 5 項以上連續頓號）。
- 掃描硬編碼金鑰與敏感檔，並建立 \`store-baseline.json\` 權限基線鎖定（避免日後改版多加權限造成 Chrome 自動停用已安裝老師的外掛）。

### 第 3 步：套用脫敏範本產出合規文案、隱私頁與安全截圖
- 套用 \`assets/templates/privacy-policy.html\` 產出公開免登入的隱私權政策頁（正文不要寫死小版號）。
- 套用 \`assets/templates/store-listing.md\` 撰寫 600～950 字自然白話長說明、單一用途、逐條權限理由與審核員測試步驟（官網、支援頁與隱私頁填後台專欄，正文不堆網址）。
- 若需要製作商店截圖（1280×800）與小宣傳圖（440×280），請一律使用 100% 虛構示範資料並產出 24 位元無透明底 PNG（可用內附 \`store-screenshot-frame.html\` 離線製作）。

### 第 4 步：POSIX 正斜線安全打包與首次上架
- 執行 \`scripts/cws_release.py --dry-run\` 產出並驗證「根目錄直接是 \`manifest.json\`、全正斜線路徑」的商店版 ZIP（切勿用 Windows \`Compress-Archive\`）。
- 首次上架引導我到開發人員資訊主頁上傳，建議先選「不公開（Unlisted）」小範圍實測穩定後，再走「不公開 → 公開」兩段確認送審。

### 第 5 步：後續改版自動化（Chrome Web Store API v2）
- 協助我把 OAuth 憑證或服務帳戶金鑰與發布者編號放在專案外的 \`~/.config/chrome-webstore/\`（絕不提交至 Git，避免發布者 UUID 被 GitHub Secret scanning 誤報成 OpenVSX 金鑰外洩）。
- 之後改版用 \`cws_release.py\` 保留原換行安全升版、上傳草稿與送審；若前版還在待審查，使用 \`--cancel-pending\` 走 API 撤審，避免在後台誤按緊鄰的「取消發布」把正式版下架。

### 第 6 步：過審查核與退件救援
- 用 \`scripts/check_store_status.py\` 直接查詢公開商店頁版本號與更新日期確認上線。
- 若收到退件通知，先帶我逐字讀完退件原文與違規代碼，再依 \`references/05-rejection-rescue.md\` 精準修補並重送。

## 授權與致謝

1. 本 Skill 與自動化腳本採 **MIT 授權**，歡迎全國教師、行政組長與縣市團隊自由使用、分享與改良。
2. 歡迎在開源專案說明或分享文章註明「參考自 阿凱老師 #${tool.id} ${tool.title}」並附上連結：
   - 工具介紹頁：${creditUrl}
   - 開源儲存庫：${repo}
`,

  // #161 臺灣客語字音字形訓練平台（國小・國中語文競賽）：五大腔調 2,000 題與教育部客語辭典自動把關改造指南（2026-12-29）
  161: ({ post, tool, repo, articleUrl, creditUrl }) => `# 請幫我把開源的「臺灣客語字音字形訓練平台」改造成我們學校或本土語文的版本

我讀了阿凱老師（桃園市龍潭區石門國小）的文章〈${post.title}〉，想以「#${tool.id} ${tool.title}」的開源架構為基礎，改造成適合我們學校或本土語文團隊的版本（例如：匯入本校／本縣市 1500 建議詞彙與歷屆客語考古題、擴充南四縣腔或高中組，或沿用同架構改造成臺灣台語／原住民族語字音字形訓練平台）。

**請沿用原本的五大腔調架構、動態拼音鍵盤與教育部客語辭典自動驗證測試來改，不要從零重寫。**

## 參考作品

${toolBlock(tool)}
- 五大腔調直達入口：四縣（\`?dialect=sixian\`）、海陸（\`?dialect=hailu\`）、大埔（\`?dialect=dapu\`）、饒平（\`?dialect=raoping\`）、詔安（\`?dialect=zhaoan\`）
- 介紹文章：${articleUrl}

## 我的需求與情境（請先填好；不確定的留空，AI 會再問）

- 我的身分與對象（例：國小／國中客語指導老師、本土語文教學支援老師、台語／族語指導老師）：
- 我想改造的方向（可複選）：
  - [ ] 路線 A（校本客語題庫強化）：保留五大腔調引擎，換成我們學校名稱，並匯入本校或本縣市 1500 建議詞彙與歷屆考古題
  - [ ] 路線 B（擴充腔調或組別）：在既有五大腔調之外新增「南四縣腔」或「高中組／社會組」
  - [ ] 路線 C（改裝為其他本土語文）：沿用 15 分鐘 200 題、動態拼音鍵盤、九宮格盲寫與紙本模擬卷，改為臺灣台語（台羅拼音）或原住民族語字音字形
- 學校簡稱與全名（要放進紙本考卷抬頭與頁尾）：
- 我手邊有沒有現成的詞彙表、歷屆原卷或 CSV（沒有就寫「沒有，請依教育部官方辭典整理」）：
- 我的電腦（Windows／Mac）與 GitHub 帳號：

⚠️ 任何學生真實姓名、個人憑證或金鑰都不要貼進對話裡。

## 四條不可妥協的品質與授權紅線（請你全程遵守）

1. **每題必查教育部官方辭典，禁止 AI 憑記憶編造客語調型或本字**：
   - 沿用 \`src/data/moeHakkaEvidence.ts\` 與 \`src/lib/__tests__/moeHakkaAlignment.test.ts\`：每一題的詞目、本調調型與序號都必須對應教育部《臺灣客語辭典》官方資料，並通過 \`isValidHakkaSyllable\` 檢查（尤其不可把鼻音尾 \`-ng\` 誤判為入聲尾 \`-g\`）。
2. **嚴格遵守教育部辭典 CC BY-ND 3.0 TW 授權**：
   - 保留官典原始釋義文字與原始 MP3 發音網址（\`https://hakkadict.moe.edu.tw/static/audio/<檔名>.mp3\`），不可重錄變造或轉碼再散布原音檔，並於頁尾與資源頁清楚標示出處。
   - 字音題作答前維持隱藏發音鈕防止破題，揭曉詳解與字形題才可點播。
3. **保留五大腔調動態鍵盤與原生紙本列印（\`window.print()\` + \`@media print\`）**：
   - 動態鍵盤（\`src/lib/hakkaPinyin.ts\` 與 \`src/components/PracticeTab.tsx\`）須依腔調嚴格隔離合法聲母、韻母與調號（例如大埔 \`+\`／\`ˆ\`、詔安 \`bb\`／\`ee\`／\`oo\`／\`nn\`）。
   - 200 題橫書／直書模擬卷（\`src/components/PrintableReport.tsx\`）維持原生標楷體列印，不要換成容易切字跑版的 \`html2canvas\` 或 \`jsPDF\`。
4. **獨立 Service Worker 快取前綴與本機隱私**：
   - 上線到自己的 GitHub Pages 時，維持專屬 SW 快取前綴（不影響同網域其他網站），不收學生真實姓名，純本機 \`localStorage\` 運作即可。

## 請你這樣帶我一步一步做

請用白話說明每一步，下指令前先說用途，**一次只做一步，我確認後才往下**。

### 第 0 步：先讀懂原專案架構與確認改造計畫
請先讀取 \`README.md\`、\`src/types/index.ts\`、\`src/lib/hakkaPinyin.ts\`、\`src/data/questions.ts\` 與 \`src/lib/__tests__/moeHakkaAlignment.test.ts\`（讀不到就請我貼給你，不要猜），用 6～8 行白話整理架構並確認我走路線 A、B 還是 C，等我確認再動手。

### 第 1 步：下載到新資料夾並跑通基線驗證
執行 \`git clone --depth 1 ${repo}.git\` 到新資料夾，移除原 \`.git\` 後重新 \`git init\`（**不要修改原作者的 repo**），跑 \`npm install\`、\`npm test\`、\`npm run check\` 與 \`npm run build\`，確認 2,400 筆官典查驗與 16 項測試全數通過。

### 第 2 步：換掉學校名稱、網址與社群預覽圖
全專案搜尋 \`石門\` 與 \`cagoooo.github.io/HakkaPhonics\`，換成我們學校／團隊名稱與網址（頁尾保留致謝連結與教育部辭典授權聲明），修改 \`scripts/generate_assets.py\` 後執行 \`npm run gen:assets\` 重新產生 OG 分享圖並核對圖片清晰無重疊。

### 第 3 步：擴充題庫、腔調或語別並同步補測試
- 路線 A：可用「題庫管理」CSV 匯入驗證格式，或將校本題目編入對應腔調的 \`src/data/*Questions.ts\` 並補上 \`moeHakkaEvidence.ts\`。
- 路線 B／C：擴充 \`HakkaDialect\`、\`DIALECT_META\`、合法聲韻調表與雙胞胎題組，並補齊 \`hakkaPinyin.test.ts\` 與 \`moeHakkaAlignment.test.ts\`。

### 第 4 步：建置、推上 GitHub Pages 並線上實測
執行 \`npm test\`、\`npm run check\`、\`npm run build\` 全綠後推到自己的 GitHub repo，Settings → Pages → Source 選 **GitHub Actions**，上線後實測：
1. \`version.json\`、\`sw.js\` 與新版 \`og-preview.png\` 正確載入、零主控台錯誤
2. 各腔調切換、\`?dialect=...\` 直達網址、動態拼音鍵盤與九宮格盲寫正常
3. 「紙本模擬卷」15 分鐘 200 題學生卷與教師紅字解答卷題號完全對應且列印預覽不切字

## 授權與致謝

1. 請先確認原專案 \`README.md\` 與 \`LICENSE\` 授權條款，並保留教育部《臺灣客語辭典》CC BY-ND 3.0 TW 出處標示。
2. 歡迎在頁尾註明「參考自 阿凱老師 #${tool.id} ${tool.title}」並附上連結：
   - 工具介紹頁：${creditUrl}
   - 原始碼：${repo}
`,
};

/** 這篇文章的主角工具若有「直接套用」的專屬提示詞，回傳它；沒有就回傳 null。 */
function deployGuidePrompt(post: PromptPost, main: PromptTool | undefined): string | null {
  if (!main) return null;
  const guide = DEPLOY_GUIDES[main.id];
  const repo = toolRepoUrl(main.url);
  if (!guide || !repo) return null;
  return guide({
    post,
    tool: main,
    repo,
    articleUrl: `${SITE_URL}/blog/${post.slug}/`,
    creditUrl: `${SITE_URL}/tool/${main.id}/`,
  });
}

export function buildAgentPrompt(post: PromptPost, tools: readonly PromptTool[]): string {
  const byId = new Map(tools.map((tool) => [tool.id, tool]));
  const related = post.toolIds.map((id) => byId.get(id)).filter((tool): tool is PromptTool => !!tool);
  // 只放文章主角一個工具：多列相關工具會讓 Agent 同時研究好幾個作品，開發方向發散（2026-11-11 使用者回饋）
  const [main] = related;
  const deploy = deployGuidePrompt(post, main);
  if (deploy) return deploy;
  const articleUrl = `${SITE_URL}/blog/${post.slug}/`;
  const mainName = main ? `#${main.id} ${main.title}` : `文章介紹的 #${post.toolIds[0] ?? ''} 工具`;
  const mainRepo = main ? toolRepoUrl(main.url) : null;
  const mediaProtected = !!main && MEDIA_PROTECTED.test(main.url);
  const readSource = mediaProtected
    ? '原作品裡有師生的照片與影片，請只看線上畫面推敲功能與版面，不要下載裡面的照片、影片、聲音或原始碼；照片與影片一律換成我自己的素材。請'
    : `如果你能在我的電腦執行指令，請把原始碼${mainRepo ? `（${mainRepo}）` : ''}下載到一個新的資料夾閱讀（例如 git clone），只讀不改，不要動到原作者的 repo；不能執行指令時再讀網頁上的檔案。${mainRepo ? '先看 README 與主要程式檔，' : '這個工具沒有獨立原始碼，請以線上試用畫面推敲，'}`;
  // 致謝連結指向站內工具介紹頁：別人改造後的作品連回本站，同時能從介紹頁找到線上版與原始碼
  const creditUrl = `${SITE_URL}/tool/${main ? main.id : post.toolIds[0] ?? ''}/`;

  const reference = main
    ? toolBlock(main)
    : `- 工具編號：${post.toolIds.map((id) => `#${id}`).join('、')}（詳細資料請到 ${SITE_URL}/tool/${post.toolIds[0] ?? ''}/ 查看）`;

  return `# 請幫我參考一個${mediaProtected ? '' : '開源'}教育小工具，規劃並開發我自己的版本

我讀了阿凱老師（桃園市龍潭區石門國小）的文章〈${post.title}〉，想以文章介紹的「${mainName}」為參考，做一個適合我自己教學或工作情境的小工具。
這次只以這一個作品為參考，請不要另外去研究其他工具，讓開發方向保持聚焦。

## 參考作品

${reference}
- 介紹文章：${articleUrl}

## 我的情境（請先填好再送出）

- 我的身分與對象（例：國小五年級導師、科任、行政、家長）：
- 我想解決的問題：
- 我想和原作品不一樣的地方：
- 可用的環境與限制（例：學生用 Chromebook、不能安裝軟體、要用 Google 帳號登入、經費 0 元）：
- 我的程式經驗（例：完全沒寫過、會改一點網頁）：

## 請你這樣協助我

我可能是第一次用 AI 助手開發，請用白話說明每一步，下指令前先說這個指令在做什麼。

1. **先確認我的電腦準備好了**：
問我用的是 Windows、Mac 還是 Chromebook，再檢查需要的工具，例如 Git、GitHub 帳號、可以在本機打開網頁預覽的方法；原作品需要 Node.js 或 Python 才檢查這兩項。缺什麼就一步一步教我安裝，裝好再往下。

2. **讀懂原作品**：
${readSource}用白話說明：畫面有哪些功能、資料存在哪裡（只在這台電腦，還是雲端資料庫）、要不要登入、用了哪些外部服務或金鑰。讀不到就直接告訴我，讓我貼上關鍵檔案內容，不要憑空猜測。

3. **先跟我對齊概念，再談做法**（像面談一樣，問清楚才動手）：
- 一次只問一題，依我的回答決定下一題；「我的情境」有空白或寫得含糊時，舉例追問，不要自己假設。
- 至少問清楚這些：誰會用（老師自己、投影給全班看，還是學生自己操作）、在什麼裝置上用、資料要存在這台電腦還是雲端、需不需要登入、會不會用到學生姓名或成績、做到什麼程度就算成功。
- 如果我想把原作品的功能全部做出來，請反問我最常用的是哪一兩個，幫我把範圍縮小。
- 問完後用 5～8 行寫出「我理解的需求」，請我確認或修正；我確認之前，不要提方案，也不要寫程式。

4. **提出 2～3 個改良方向**：
依照確認過的需求，各列出優點、缺點與大約工作量，讓我選一個。原作品功能很多時，請建議先做「最小可用版本」：只挑 1～2 個核心功能，做出來、上線、實際用過，再慢慢加。

5. **我選定後給開發計畫**：
檔案結構、要新增或修改的功能、需要哪些帳號或 API 金鑰，以及每一步怎麼確認做對了。

6. **做成我自己的作品**：
在我的 GitHub 建立新的 repo（不要直接修改原作者的 repo）；優先採用純前端靜態網頁加免費部署（例如 GitHub Pages）；畫面要同時適合手機與電腦。

7. **雲端資料庫與登入要換成我自己的**：
原作品若用了 Firebase 之類的雲端資料庫或 Google 登入，原始碼裡的設定是原作者的專案或只是佔位文字，不能沿用。真的需要時，帶我建立自己的專案並設定好安全規則；不需要的話，先做資料只存在這台電腦（localStorage）的版本。

8. **保護金鑰**：
第一次把檔案存進 Git 之前，先建立 .gitignore 並排除 .env；API 金鑰、密碼一律放在 .env 或部署平台的祕密設定，不要寫進程式碼，也不要上傳到公開 repo。

9. **保護學生個資**：
如果會處理學生姓名、成績等個人資料，提醒我哪些資料不該上傳或公開，並建議去識別化的做法（例如只用座號）。

10. **一步一確認**：
每完成一個步驟，就請我在瀏覽器實際操作確認，再進行下一步。

11. **帶我上線**：
把作品推到我的 GitHub、開啟 GitHub Pages、給我正式網址，請我用手機和電腦各開一次確認都正常，才算完成。

## 授權與致謝

1. **先確認授權**：
看原始 repo 的 LICENSE 檔，也看 README 或 package.json 的 license 欄位。

2. **找不到明確授權時**：
請直接告訴我，改用「參考功能構想與畫面設計、自己重新撰寫程式」的方式進行，不要整段複製原始碼；我也可以先聯絡原作者確認。

3. **在頁尾致謝**：
若沿用原始碼或設計，請在我的作品頁尾註明「參考自 阿凱老師 ${mainName}」，並附上下列連結，讓開源分享延續下去：
- 工具介紹頁：${creditUrl}${mainRepo ? `
- 原始碼：${mainRepo}` : ''}
`;
}

/** 文章主角工具（toolIds[0]）的資料是否已在手上；沒有時提示詞只會寫「文章介紹的 #N 工具」。 */
export function hasMainTool(post: Pick<PromptPost, 'toolIds'>, tools: readonly PromptTool[]): boolean {
  const mainId = post.toolIds[0];
  return mainId !== undefined && tools.some((tool) => tool.id === mainId);
}

/**
 * 確保組提示詞時拿得到主角工具的資料（v3.6.216）。
 * 文章頁剛打開時工具目錄可能還在下載，這時先等目錄載入（最多 timeoutMs），
 * 載入失敗或逾時就退回手上的資料，按鈕仍能複製。
 */
export async function ensurePromptTools(
  post: Pick<PromptPost, 'toolIds'>,
  tools: readonly PromptTool[],
  loadAll: () => Promise<readonly PromptTool[]>,
  timeoutMs = 5000,
): Promise<readonly PromptTool[]> {
  if (hasMainTool(post, tools)) return tools;
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const all = await Promise.race([
      loadAll(),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error('timeout')), timeoutMs);
      }),
    ]);
    const related = all.filter((tool) => post.toolIds.includes(tool.id));
    return related.length ? related : tools;
  } catch {
    return tools;
  } finally {
    if (timer !== undefined) clearTimeout(timer);
  }
}
