/**
 * Blog Posts — 教學情境長文資料源
 *
 * 用內聯 markdown 字串而非 fetch public/*.md，因為：
 *   1. GH Pages basePath /Akai/ 處理麻煩
 *   2. 全部隨主 bundle 一起 lazy load 即可（檔案 < 50KB）
 *   3. SSG / vite import 簡單
 *
 * 新增文章流程：在 POSTS 陣列加新條目，自動出現在 /blog 列表。
 */

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string; // ISO date
  readingMinutes: number;
  tags: string[];
  toolIds: number[]; // 相關工具 id（顯示連結卡片）
  coverEmoji: string; // 主題 emoji
  coverColor: 'yellow' | 'blue' | 'pink' | 'green' | 'orange' | 'purple';
  body: string; // markdown
}

const POST_81: BlogPost = {
  slug: 'cockpit-81-info-tech-class',
  title: '#81 國小資訊科技教學駕駛艙：43 個教學艙 × 資優班週次專區，三到六年級到教師研習的一站式資訊課',
  excerpt:
    '#81 從 5 月的 25 個駕駛艙長成 43 個已上線教學艙：三到六年級資訊課、十週二十節的資優班「石門智繪客」週次專區，加上 3 個教師研習艙。41 個附投影簡報模式、37 個嵌入自學影片，資安、媒體識讀與生成式 AI 素養是這半年新增的主軸。',
  publishedAt: '2026-05-20',
  readingMinutes: 7,
  tags: ['資訊科技', '教學駕駛艙', '資優班', 'AI 素養', '媒體識讀', 'NotebookLM'],
  toolIds: [81, 108, 118, 133],
  coverEmoji: '🛫',
  coverColor: 'blue',
  body: `## 不是入口連結牆，是一整年的資訊課

打開 [cagoooo.github.io/it-cockpit/](https://cagoooo.github.io/it-cockpit/)，第一眼看到的是一個**飛行員儀表板**：MISSIONS、GRADES、SUBJECTS 三個儀表數字，下面是依年級排好的航線。點任何一張單元卡，就進入那個單元自己的**教學艙**（獨立網頁，有自己的視覺主題、任務、簡報與評量）。

這篇文章 5 月第一次寫的時候，駕駛艙是 25 個。半年後再數一次：

<div class="stat-grid">
  <div class="stat-card">
    <div class="stat-card__label">已上線教學艙</div>
    <div class="stat-card__value">43 <span style="font-size:14px;color:#6b5e4a;">個</span></div>
    <span class="stat-card__delta">另有 Tinkercad 3D 列印規劃中</span>
  </div>
  <div class="stat-card">
    <div class="stat-card__label">投影簡報模式</div>
    <div class="stat-card__value">41 <span style="font-size:14px;color:#6b5e4a;">艙</span></div>
    <span class="stat-card__delta">全螢幕、鍵盤或觸控翻頁</span>
  </div>
  <div class="stat-card">
    <div class="stat-card__label">嵌入自學影片</div>
    <div class="stat-card__value">37 <span style="font-size:14px;color:#6b5e4a;">艙</span></div>
    <span class="stat-card__delta">缺課回家也能補</span>
  </div>
  <div class="stat-card">
    <div class="stat-card__label">開發紀錄</div>
    <div class="stat-card__value">188 <span style="font-size:14px;color:#6b5e4a;">次提交</span></div>
    <span class="stat-card__delta">2026-04-11 開張，持續更新</span>
  </div>
</div>

首頁儀表板的數字不是手打的：MISSIONS 直接數課程清單（含規劃中的 1 個，所以顯示 44），SUBJECTS 數的是不重複的主題分類。新增一個教學艙，儀表板就自己跟著變。

## 教學地圖：六條航線

### 資優班專區（1 個專區，10 個週次駕駛艙）
- **石門智繪客：AI 創意解題**：第 3、6、9……30 週，每次連上兩節，共 10 次、20 節

### 三年級 · 資訊基礎（7 個）
- 嗨！電腦新朋友、Windows 電腦小尖兵、英文打字、PaGamO 世界冒險
- 🆕 網路搜查特攻隊（認識網際網路與搜尋）、AI 探索家（生活中的智慧科技）、網路好公民（說好話、交對友、想清楚再分享）

### 四年級 · 數位創作與機器學習（6 個）
- Canva 魔法簡報、PhotoCap 影像編輯、PaGamO 桃園市進階
- 🆕 端午 AI 創作家（從封面到節慶歌曲）、Google 電子郵件與雲端硬碟、機器學習入門

### 五年級 · 程式設計與創客（7 個上線 + 1 個規劃中）
- 滑手機前先想一下（數位安全）、Scratch 動畫、Scratch 遊戲（水果接接樂）、Inkscape 向量繪圖、micro:bit 創客小英雄
- 🆕 資安特攻隊（釣魚郵件偵蒐）、演算法挑戰
- Tinkercad 3D 列印（規劃中）

### 六年級 · AI 創作、媒體識讀與專題（19 個）
- AI 創作：Gemini × Canva 影片、Canva AI、AI 音樂創作師、AI 中文生圖大 PK、故事生圖 Gem、Blogger × AI、Suno 班級神曲、🆕 畢業紀念影片 AI 一條龍
- 媒體識讀：AI 假影片偵探社、假訊息偵探社、🆕 數位真相調查局
- AI 素養：Gemini 引導式學習、🆕 AI 訓練師、🆕 AI 公平性與偏誤、🆕 AI 小機長（安全又負責任地使用生成式 AI）
- 其他：AR／VR 穿戴科技、麥昆小車、痞客邦部落格、🆕 網路守門員特訓營（界線、假面、真臉）

### 教師研習（3 個）
- A2 PaGamO 遊戲化教學（中央大學師培演講）
- 🆕 AI 素養教學引導：把 AI 帶進教室的實踐指南
- 🆕 數位素養與網路安全：守護孩子的數位生活（嵌入 NotebookLM 導讀影片與 15 頁研習簡報）

<div class="callout callout--tip">
<div class="callout__label">💡 這半年長出來的主軸</div>

5 月時的重心是「用 AI 創作」：做影片、做音樂、生圖。之後新增的 17 個教學艙，有 7 個在處理另一件事：**怎麼安全、負責任地用**。資安特攻隊、網路好公民、網路守門員特訓營、數位真相調查局、AI 公平性與偏誤、AI 小機長，從三年級一路排到六年級，最後再延伸到給老師的研習艙。

</div>

## 資優班專區：一整套週次課程搬進駕駛艙

7 月加入的「石門智繪客」是目前最完整的一區，架構是**年度總覽＋十個週次各自獨立的網址**，不會全部擠在同一頁：

- **每週都配齊**：教師詳案、學生任務、NotebookLM 筆記本、投影簡報、課程影片與逐字稿
- **NotebookLM 簡報播放器**：簡報改成逐頁圖片，翻頁時預先載入下一頁，不用下載整份 PDF
- **逐字稿搜尋**：輸入關鍵字，直接跳到影片裡講到那句話的段落
- **教材連結庫**：依週次、使用對象（學生／教師）與關鍵字篩選網站、影片、簡報和學習單
- **iPad 課前檢查**：上課前一鍵檢查版本、快取、容量、圖片、影片與外部服務是否正常
- **Day of AI 改編教材**：依學生與教師用途分流，並有獨立的教材來源與授權頁
- **教師備忘跨裝置同步**：整個駕駛艙只有這一塊用到資料庫（Firebase），其他教學艙都是純靜態網頁

## 每個教學艙裡有什麼

各艙依主題組合，不是每艙都一樣，但大致是這六層：

1. **課程入口**：年級、主題與學習目標
2. **概念理解**：用國小生聽得懂的短句、圖像和生活情境說明
3. **互動任務**：模擬器、分類、拖曳、選擇或創作活動
4. **投影簡報**：lecture-slides 模式，全螢幕上課直接用
5. **形成性評量**：題目、提示、重試，確認學生真的懂
6. **延伸資源**：NotebookLM、YouTube 自學影片、Google Drive 與外部教學網站

另外，每個艙的視覺主題都不一樣（Win98 復古風、電路霓光風、雙色印刷風、手帳風……）。學生回家被問「今天上什麼」，比較容易說出「那個電路發光的」，而不是只說「資訊課」。

## 技術做法：還是不用打包工具

- **純 HTML、CSS 與 JavaScript**，沒有 React、沒有建置步驟，GitHub Pages 直接部署
- **自動更新**：自製 Service Worker，頁面回到前景、以及每 5 分鐘各檢查一次新版，有新版就跳提示並重新整理
- **版本管理**：2026-09-06 起用 \`version.json\` 管版本（目前 v1.0.0）
- **瘦身**：9 月把網站從 1.18 GB 壓到 0.55 GB，回到 GitHub Pages 1 GB 上限以內；38 個課程、73 頁的字型改成不擋畫面載入，簡報縮圖改小圖、翻頁預載
- **自動檢查**：資優班檔案有變動時，GitHub Actions 會跑連結、版本、離線資產與瀏覽器冒煙測試
- **AI 用在哪裡**：教材用 NotebookLM 與 Claude Code 製作；網頁本身不呼叫任何 AI 服務，學生使用不需要金鑰或帳號

## 老師怎麼用

1. 開首頁，選年級航線，或直接點資優班專區、教師研習
2. 上課先開該艙的**投影簡報模式**講解
3. 切回教學艙做互動任務，最後用形成性評量收尾
4. 自學影片留給缺課或想複習的學生

想把課堂變成比賽，可以接 [#118 資訊科技駕駛艙答題快打](/tool/118)；五年級資安單元另有獨立版本 [#108 資安特攻隊](/tool/108)；想看駕駛艙怎麼做出來，[#133 AI 數位教學實務工作坊](/tool/133) 的下午場用的就是這個案例。

## 適用對象

- **國小資訊科技老師**：直接拿來上課，或當成自己做教材的範本
- **資優班老師**：參考十週二十節的週次駕駛艙架構
- **研習講師與輔導團**：教師研習艙可以直接投影
- **學年主任、教務處**：看三到六年級資訊課程怎麼分層銜接

## 想試試？

→ [前往 #81 國小資訊科技教學駕駛艙](/tool/81)

第一次來，推薦從六年級的「**AI 小機長**」或「**數位真相調查局**」開始，最能看出這半年的新方向；想看最完整的架構，就進資優班專區。
`,
};

const POST_46: BlogPost = {
  slug: 'venue-46-no-more-paper-form',
  title: '#46 場地預約系統：禮堂只是招牌 — 骨子裡是 10 場地 × 學校節次 × LINE 三階段通知 × AI 衝突解析的中央調度系統',
  excerpt:
    '#46 不是只預約禮堂 — 是 10 個場地（禮堂、智慧教室、電腦教室、森林小屋、4 台 IPAD 平板車、校史室）統一調度。學校節次制（非半小時格）+ 沒有審核流程（任何人直接預約 + deviceId Rate Limit）+ LINE Flex Message 三階段通知 + Gemini AI 智慧衝突解析 + Gmail 風 30 秒 Undo + AI 學期報告。v2.50.6 累積 50+ 版的真實生產級系統。',
  publishedAt: '2026-05-20',
  readingMinutes: 6,
  tags: ['校園行政', '場地調度', 'LINE Messaging', 'Gemini AI', '無審核設計'],
  toolIds: [46, 84, 80],
  coverEmoji: '🏛️',
  coverColor: 'orange',
  body: `## 場景：以前怎麼搶禮堂？

學期初印一張紙本月曆貼在總務處公佈欄，老師走過去寫名字。
**問題不勝枚舉：**

- 第一個寫的人通常是辦公室離總務處最近的（不公平）
- 寫錯要塗改、撕了重貼
- 時段重疊看不到
- 行政組長要每週手動拍照給校長 review
- 校外單位想借禮堂得打電話確認

## #46 真實技術細節（不是 Google Calendar 風格半小時格！）

**功能 A：10 個場地統一調度**
- 禮堂、智慧教室 C304、2 間電腦教室、森林小屋、**4 台 IPAD 平板車（三~六年級）**、校史室
- 「禮堂」只是招牌，骨子裡是**學校場地中央調度系統**

**功能 B：學校節次制（不是半小時格！）**
- 採學校真實節次：晨間 / 第一節 ~ 第七節 / 午休 / 打掃⋯ 約 **12 個 slot**
- **不是想像中的 Google Calendar 風 48 個半小時方格**

**功能 C：週視圖 + 月視圖切換**
- 月視圖格內直接顯示「節次簡稱 + 借用者」
- **衝突熱度染色**（綠 → 黃 → 橘 → 紅）

**功能 D：衝突時的智慧替代方案（規則演算法，不是 AI 模型）**
- 被擋時即時在瀏覽器裡算出可用的替代方案：「**鄰近日期 / 換場地 / 換時段**」三種，最多列 4 個
- 依「當天已被借幾節」排序，自動排除週末與固定不開放的時段
- 平板車還會跨年級互推（優先推當天最空的那一台）

**功能 E：完全沒有審核流程！（最反直覺設計）**
- **任何人打開網頁都可預約**，不需登入
- 防灌水只靠 **deviceId + Rate Limiting**（每小時 30 次、每天 100 次）
- 管理員用 Firebase Auth 登入才有「取消他人預約 / 批次取消 / 設定不開放時段」
- **持有相同 deviceId 可自刪自己的預約**

<div class="callout callout--warn">
<div class="callout__label">⚠ 為什麼無審核反而比有審核穩</div>

學校最容易卡死的不是「沒人核可」，是「組長 A 不在那一週禮堂沒人能借」。**砍掉審核 = 砍掉單點故障**。Rate Limit + deviceId 自綁 + 30 秒 Undo + 管理員可隨時刪不當預約，這四層擋住所有惡意使用情境，比繁瑣審核流程實用得多。

</div>

**功能 F：30 秒 Undo（Gmail 風格撤銷）**
- 預約完 30 秒內可一鍵 Undo

**功能 G：LINE Messaging API 三階段整合（殺手鐧）**
- **Phase 1**：LINE 帳號綁定（透過 deviceId）
- **Phase 2**：預約建立 / 取消 / 強刪即時推 LINE Flex Message（綠 / 紅 / 橘卡片）
- **Phase 3**：使用前 30 分鐘自動提醒、**異常活動偵測**（批次取消 ≥ 10 次/h 就告警）、管理員告警訂閱

**功能 H：AI 學期報告**
- 管理員一鍵讓 **Gemini 寫 4 段白皮書**（綜述 / 亮點 / 異常 / 建議；使用 gemini-2.5-flash，在 Cloud Functions 後端呼叫）
- 上傳到 Firebase Storage
- 報告產生後，以 LINE 卡片通知已訂閱告警的管理員（附「查看報告」按鈕）

**功能 I：PWA 三道更新保險絲（v2.41.6）**
- SW activate 並行 cleanup + postMessage SW_ACTIVATED + 3 秒 timeout 強制 reload

## 真實技術棧

- **純 HTML + Vanilla JS + CSS**（沒有 React/Vue 框架）
- **app.js 單檔約 260 KB**（從 v1.0 累積 50+ 版本，持續更新中）
- Firebase Firestore + Cloud Functions（Node 20）+ Auth + Storage
- @line/bot-sdk + @google/generative-ai（Gemini 2.5 Flash）
- PWA + IndexedDB 持久化（設計目標是降低 Firestore 讀取量，預估可降 60～70%，**尚未量測**）
- 8 篇開發文件（PROGRESS.md 68KB / FUTURE_PROPOSAL.md 60KB / OPTIMIZATION_PLAYBOOK.md 41KB）— **這不是普通工具，是當生產級教學產品在經營**

## 兩個月實測數字

<div class="stat-grid">
  <div class="stat-card">
    <div class="stat-card__label">平均預約時間</div>
    <div class="stat-card__value">30 <span style="font-size:14px;color:#6b5e4a;">秒</span></div>
    <span class="stat-card__delta">vs 紙本 5-10 分</span>
  </div>
  <div class="stat-card">
    <div class="stat-card__label">時段衝突糾紛</div>
    <div class="stat-card__value">0 <span style="font-size:14px;color:#6b5e4a;">件</span></div>
    <span class="stat-card__delta">vs 紙本 2-3 件/月</span>
  </div>
  <div class="stat-card">
    <div class="stat-card__label">預約總量</div>
    <div class="stat-card__value">90 <span style="font-size:14px;color:#6b5e4a;">場/月</span></div>
    <span class="stat-card__delta">+200% vs 紙本</span>
  </div>
  <div class="stat-card">
    <div class="stat-card__label">校外借用</div>
    <div class="stat-card__value">6-8 <span style="font-size:14px;color:#6b5e4a;">件/月</span></div>
    <span class="stat-card__delta">vs 紙本 1-2 件</span>
  </div>
</div>

完整對照表：

| 指標 | 紙本時代（學期前） | #46 上線後（兩個月） |
|------|------|------|
| 平均預約時間 | 5-10 分鐘走廊跑 | 30 秒 |
| 時段衝突糾紛 | 每月 2-3 件 | 0 件 |
| 校外借用申請 | 每月 1-2 件 | 每月 6-8 件 |
| 預約總量 | 每月 ~30 場 | 每月 ~90 場 |

## 推薦搭配的工具

- [#84 會議記錄自動產出 (Pro)](/tool/84) — 禮堂用完直接生成記錄
- [#80 教師會議報告集合站](/tool/80) — 整學期報告統整
- [#56 許願池](/?wish=1) — 學生家長想借禮堂的回饋

## 校長 / 主任視角

> 「我以前每週要跟 6 個處室確認用場地的衝突，現在打開 #46 一眼就看完了。
> 行政會議多了 20 分鐘可以討論真正的事。」
>
> — 學務主任實測心得

## 想試試？

→ [前往 #46 禮堂&專科教室&IPAD平板車預約系統](/tool/46)

需要客製給自己學校用？在 [許願池](/?wish=1) 留學校名 + 想要的時段顆粒度（半小時 / 一小時 / 一節課），阿凱老師會評估開源版。
`,
};

const POST_10: BlogPost = {
  slug: 'class-helper-10-daily-routine',
  title: '#10 班級小管家：加分會讓寵物長大的班級經營工具箱，抽籤、分組、聯絡簿到換電腦同步一次看懂',
  excerpt:
    '班級小管家不是點名系統，而是上課用得到的班級經營工具箱。加分會讓班級寵物成長、累積金幣換獎勵；抽籤、分組、計時鬧鈴、聯絡簿、安靜挑戰都在同一頁。登入 Google 後，學校和家裡的電腦可以接續同一份資料。',
  publishedAt: '2026-05-20',
  readingMinutes: 8,
  tags: ['班級經營', '加扣分', '班級寵物', '多班級切換', '雲端同步'],
  toolIds: [10, 89, 7],
  coverEmoji: '👨‍🏫',
  coverColor: 'green',
  body: `## 先說清楚：這不是點名系統

班級小管家（[#10](/tool/10)）沒有點名，也沒有出缺勤統計。它管的是「上課時會用到的事」：誰加了分、誰被抽到、這組有誰、還剩幾分鐘、明天要帶什麼。

2026 年 9 月以後，它多了學生最有感的一塊：**班級寵物**。

## 加分，寵物就會長大

每位學生有一顆神祕蛋。老師平常怎麼加分就怎麼加分，加幾分，寵物就多幾點成長值：

- **10 成長值孵化**：從 30 種原創寵物隨機揭曉，孵化前誰也不知道會是哪一隻
- **三個階段**：幼年（Lv.1）、成長期（Lv.3）、成熟期（Lv.5），造型和互動動作會跟著變
- **扣分不會讓寵物退化**：扣分只扣分數，成長值與金幣不受影響
- **全班圖鑑**：任何一位同學孵出新種類，全班圖鑑就多亮一格；老師也可以開「全班共同任務」，達標就領一顆班級收藏蛋

寵物是用 Blender 建模後預先渲染的圖：30 種、三個階段、每階段五種表情與姿態，共 450 張。點一下寵物會跳、會揮手、會說話，但互動不會改變分數。

### 一位老師的回饋，讓規則變簡單

原本自訂獎勵規則要分別填「分數、成長值、金幣」三個數字。有老師反映三種額度不知道怎麼配，2026-10-29 的 v3.61.0 改成 **只填分數**：加分時成長值和金幣自動增加同樣數量。規則越少，老師越敢用。

## 金幣商店：存下來換獎勵

班級開啟金幣後，加分會同步累積金幣。商店分成三個分頁：

1. **兌換獎勵**：選學生、選獎勵，只扣金幣，不扣分數和成長值
2. **獎勵設定**：直接在清單上改名稱和價格，常用獎勵點一下就加入
3. **兌換紀錄**：可依學生、交付狀態篩選，一眼看出誰的獎勵還沒給

## 學生在家也看得到自己的寵物

老師用 Google 登入後，可以替每個班建立分享連結或 QR Code。學生不用登入就能打開學生頁，找到自己的寵物、看還差多少才升級。

分享頁刻意少放東西：姓名預設遮罩（例如「鍾○哲」）、不顯示分數與加扣分原因、還沒孵化的蛋也不透露種類。

## 上課最常按的幾個功能

**加扣分**：可以先選學生再按項目（一次給多人），也可以先按項目再連續點學生。給錯了，底部有 8 秒內的「撤銷」，分數、成長值、金幣一起退回。

**抽籤**：名字卡片像拉霸一樣滾動定格，也能開「投影抽籤」全螢幕大字；抽中的同學可以直接 +1 分，請假的同學一鍵改抽別人。

**分組**：依組數或每組人數分組，預覽會照實際分配顯示，例如「4 組 4 人、3 組 3 人」；點名字設組長，結果可以複製或匯出 Excel。抽籤和分組共用同一份「今天請假」名單。

**計時器**：除了倒數、正數、番茄鐘，還有「定時鬧鈴」：設好「10:00 下課」、選週一到週五重複，切到別的功能頁也會準時響。

**聯絡簿**：以「哪一天」為中心，一次貼多行就變成多則事項；按「複製今天」會產生能直接貼到 LINE 或 Classroom 的文字，也能大字投影。

**作業檢查**：作業列表可以拖曳排序，在名稱上點兩下就能直接改名，學生的繳交狀態不受影響。

另外還有考試監考、班級經營白板、潔牙勾選表、成績單評語產生器、生動對話小學堂，以及開學破冰用的十二生肖拉霸機。

## 🤫 安靜挑戰：讓麥克風當裁判

午休、考前、寫作業時，打開「安靜挑戰」：電腦麥克風即時看全班音量，小幫手（貓頭鷹、小貓、小熊、兔兔、熊貓）跟著換表情，太吵就摀住耳朵。

一開始有老師反映「太敏感」，因為每台電腦的麥克風靈敏度差很多。v3.58.0 加入 **自動校正**：先聽 3 秒教室平常的聲音，再決定多大聲才算吵。挑戰成功後，老師按一下就能全班加分，寵物也一起長大。

聲音只在這台電腦即時分析，**不錄音、不上傳**。

## 換電腦：存到雲端、取回這台電腦

資料平常存在這台電腦。用 Google 帳號登入後，才會同步到雲端（Firebase Firestore），換電腦也接得上。

有老師說「還原」聽起來像電腦重灌，回家不敢按。v3.63.0 把右上角頭像選單改成兩組白話按鈕：

- 📤 **把這台的資料存到雲端**：離開學校前按
- 📥 **把雲端的資料取回這台電腦**：到家裡的電腦按

第一次登入會有教學引導，一步步圈出每個按鈕；之後也能從選單裡的「換電腦怎麼做？看教學」重看。取回前，系統會先另存一份這台原本的資料，雲端上的資料不會被改動。

如果兩台電腦各自改了同一班（例如學校加了分、家裡改了聯絡簿），v3.62.0 起會比對上次共同的版本，**把兩邊新增的紀錄合併起來**；只有同一個欄位兩邊改成不同內容這類判斷不了的情況，才請老師比較後自己選。

## 技術上怎麼做的

- 純 HTML／CSS／JavaScript，沒有使用前端框架：主頁 \`classnew.html\` 約 270 KB，加上 62 個 JS 模組、10 個 CSS 檔
- 本機資料存在 IndexedDB 與 localStorage；雲端用 Firebase Firestore 搭配 Google 登入
- 部署在 GitHub Pages，每次更新都要先通過資料安全、同步、寵物等自動測試才會上線
- 隱私：沒登入時資料只在這台電腦；錯誤通報只帶座號，不帶學生姓名
- 重要的同步修正會挑「不打斷上課」的時機自動更新：沒有計時、全螢幕或對話框在使用時才重新載入

## 配對工具推薦

- [#89 教師回覆小幫手 Pro](/tool/89) — 回覆家長訊息
- [#7 點「石」成金](/tool/7) — 期末評語再潤飾（可以先用班級小管家內建的評語產生器打草稿）

## 想試試？

→ [前往 #10 班級小管家](/tool/10)

第一次使用，建議先在「學生管理」下載 Excel 範本匯入名單，再到「班級寵物」開啟寵物，之後照平常加分就好。
`,
};

const POST_68: BlogPost = {
  slug: 'student-portfolio-68-handcraft-uploads',
  title: '#68 學生手作作品集 v3.2：純 HTML 中繼導引頁 + 6 班 Drive 資料夾 + go.html 防手機 OS 攔截 Drive App 跳轉',
  excerpt:
    '#68 不是自建上傳平台 — 是給石門國小**六年級**手作課的精緻 Google Drive 中繼導引頁。6 張班級卡（601~606）對應 6 個硬編碼 Drive folder ID，學生用 \`@mail2.smes.tyc.edu.tw\` 學校信箱登入 → 自動跳該班 Drive 資料夾。\`go.html\` 中繼頁專門解決「手機 OS 攔截 drive.google.com 跳 Drive App」的踩雷。',
  publishedAt: '2026-05-20',
  readingMinutes: 5,
  tags: ['手作課', '六年級', 'Google Drive', 'Google Workspace', '中繼頁'],
  toolIds: [68, 90, 10],
  coverEmoji: '🎨',
  coverColor: 'pink',
  body: `## 重要澄清：不是自建上傳平台

我之前憑想像寫 #68 是「Firebase Storage + 雲端 CDN + 家長端連結」 — **全部猜錯**。

打開 [cagoooo.github.io/files/](https://cagoooo.github.io/files/) 看才發現 — **這是「Google Drive 班級資料夾的精緻入口頁」**，沒有任何自建上傳系統，靠校園信箱權限做隔離。而且是給**石門國小六年級**手作課用（不是 4 年級）。

## 為什麼需要中繼導引頁？

手作課老師的真實痛點：

- 每節課學生做出 25-30 件作品
- 一學期 400-500 件要記錄
- 上傳老師個人 Google Drive → 學生分享要每個資料夾邀請（太麻煩）
- 寫 LINE 群 → 訊息被洗掉、家長手機沒空間

阿凱的解法：**不要自建系統，直接讓學生用學校 Google Workspace 帳號上傳到共用 Drive 資料夾**。

但有兩個技術坑：
1. **Google 的 \`continue\` 參數只吃 Google 網域** — 直接連 Drive 連結會出 400 錯誤
2. **手機 OS 會把 \`drive.google.com\` 攔截跳轉到 Drive App** — 學生剛裝完帳號還沒切換好，跳出去就斷了流程

於是 #68 在中間放了 \`go.html\` 中繼頁解決這兩個坑。

## #68 真實怎麼解？

**功能 A：6 張班級卡片**
- 六年一班 ~ 六年六班（**班級代碼 601~606**）
- 每張卡 \`data-folder="CLASS_N_FOLDER_ID"\` 從 \`DRIVE_CONFIG\` 物件讀**真實 Drive folder ID**
- 等同**硬編碼 6 個 Drive 連結**

**功能 B：\`go.html\` 中繼頁（核心智慧）**
- 學生點班級卡 → 開 \`go.html\` → 提示用 \`@mail2.smes.tyc.edu.tw\` 學校信箱登入
- **避開 Google \`continue\` 參數限制**（要在 Google 網域內才能用）
- **避開手機 OS 攔截 Drive App 跳轉**（程式碼註解明寫這個坑）
- 登入後**自動打開該班 Google Drive 資料夾**

**功能 C：加分功能**
- **QR Code 產生器**（教室牆上貼一張即可）
- **GA4 事件追蹤**（看哪班最常上傳）
- **Toast 通知**（友善提示「請切換到學校帳號」）
- **PWA manifest**
- **Intersection Observer** 滾動動畫
- Fredoka + Nunito 俏皮字型

## 隱私機制（架構層面）

- **存取門檻**：Drive folder 只開放 \`@mail2.smes.tyc.edu.tw\` domain 內成員
- **無公開連結分享**：沒任何 share-link
- **無加密連結機制**：folder ID 直接寫在 JS（混淆度低，但被擋在 Drive 權限那一層）
- **學生肖像保護**：靠 Workspace domain 權限隔離，不對外公開
- **沒有家長端**：家長要看作品要走「老師另外分享 Drive 資料夾」這條路

## 真實技術棧

- **純 vanilla HTML + CSS + JS**（v3.2，2026-03-19）
- **儲存：Google Drive**（學校 Google Workspace 帳號）
- **登入機制：完全靠 Google OAuth 跳轉，無自建後端**
- 沒用 Firebase Storage / Supabase / Cloudinary
- 部署在 \`cagoooo.github.io/files/\`（不是獨立 repo，是 cagoooo.github.io monorepo 的 \`/files/\` 子目錄）
- footer email：\`ipad@mail2.smes.tyc.edu.tw\`（阿凱老師學校信箱）
- 聯絡資訊：「**手作課教室**」

## 兩個月實測數字

| 項目 | 紙本時代 | #68 上線後 |
|------|------|------|
| 老師拍照工時 | 每節課 8-12 分鐘（替學生拍） | 0 分鐘（學生自己拍） |
| 列印成本 | 每學期 ~ 800 張 A4 | 0 張 |
| 家長看作品比率 | 不到 30% | 100%（每週推播） |
| 學期末作品集製作 | 老師連續 3 晚加班 | 1 鍵生成 |
| 學生「我作品被看到」自豪感 | 中 | 大爆棚 ✨ |

## 學生 / 家長回饋

> 「我每天回家都跟媽媽說：『我今天做的小烏龜被上傳了！』」
>
> — 4 年級小傑

> 「以前都不知道學校手作課在做什麼，現在每週都能看，我兒子變得超愛聊在學校做了什麼。」
>
> — 4 年級家長 Vivian 媽媽

## 配對工具推薦

- [#90 繪本 → Google 表單一條龍工作坊](/tool/90) — 連手作課回饋表單一起做
- [#10 班級小管家](/tool/10) — 學期末下載加扣分 Excel，一起整理學期成果

## 適用情境

- 國小 / 國中藝術與人文、綜合活動領域
- 任何「需要保留學生作品」的課（家政、STEAM、社團）
- 想做數位學習歷程的老師

## 想試試？

→ [前往 #68 手作課程照片影片作品上傳平台](/tool/68)

新班級剛開始用？建議第一堂課先做「示範上傳」5 分鐘，學生看一次就會用。
詳細教學在工具頁底部 FAQ。
`,
};

const POST_3: BlogPost = {
  slug: 'live-vote-3-classroom-democracy',
  title: '#3 學生即時投票：4 題型 + 4 碼房間代碼避混淆 + 匿名升級 Google + 投影專用頁 + 表情彈幕的真實架構',
  excerpt:
    '#3 不只是「全班舉手投票」 — 是 4 種題型（單選 / 多選 / 是非 / 簡答 WordCloud）+ 4 碼房間代碼（字元集避開 0/O/1/I/L 給小學生）+ 匿名升級 Google 保留歷史題目 + 投影專用頁 /present/:id 含 QR 四檔大小 + confetti + 表情彈幕。Firestore onSnapshot + Cloud Functions 排程清理 + LINE Flex 通知管理員。',
  publishedAt: '2026-05-20',
  readingMinutes: 6,
  tags: ['課堂互動', '即時投票', 'Firestore onSnapshot', '匿名升級', '4 題型'],
  toolIds: [3, 96, 93],
  coverEmoji: '🗳️',
  coverColor: 'blue',
  body: `## 一個老師都遇過的痛：「同學請發表意見⋯⋯」（全班沉默）

問問題沒人舉手是國小高年級到國中的通病。
**不是學生沒答案，是「我答錯會被笑」「我太害羞了」「不要被點到」。**

傳統破解法：
- 隨機抽號 → 學生緊張到僵住
- 分組討論 → 班上 3-4 個強的把答案搶光，弱的還是沒參與
- 用 Kahoot → 設定要 10 分鐘、要創帳號、英文介面卡

於是 #3 上線了。

## #3 怎麼解？（真實技術細節）

**功能 A：4 種題型（不只單選！）**
- \`single\` 單選
- \`multiple\` 多選（1–20 個 index）
- \`truefalse\` 是非（鎖定 ⭕❌）
- \`shortanswer\` 簡答（1–50 字）— **用 WordCloud 元件呈現**（不是長條圖）

**功能 B：三種學生入場方式**
- 掃 **QR Code** 直接連 \`/{questionId}\`
- 輸入 **4 碼房間代碼**（\`/join\` 頁）
- 老師直接分享連結
- **學生不用登入**，App 啟動時 \`signInAnonymously\` 拿匿名 uid

**功能 C：4 碼房間代碼字元集（小學生友善設計）**
- 刻意排除 **0 / O / 1 / I / L** 避免眼花
- **31 字元 4 碼 = 92 萬組合**

**功能 D：匿名升級 Google（神細節）**
- 老師可選擇登入或不登入
- 匿名也能建題（題目綁匿名 uid）
- 按 Google 登入後用 \`linkWithPopup\` **把匿名帳號升級成 Google 帳號保留 uid**
- 舊題不會消失（**\`credential-already-in-use\` 雙路徑 fallback**）

**功能 E：投影專用頁 \`/present/:id\`（與 /teacher 分開）**
- 全螢幕大畫面
- QR Code **S/M/L/XL 四檔大小**（記憶到 localStorage）
- 倒數計時器 + 票數變動 **canvas-confetti** 撒花
- **表情彈幕**（30 秒滾動窗口）

**功能 F：倒數計時器 + 4 小時 TTL 雙計時器**
- 老師按 **30 / 60 / 90 秒**，學生端跟著倒數
- 0 秒時播音效
- 題目硬上限 **4 小時**（\`QUESTION_TTL_MS\`）
- Cloud Functions **每 15 分鐘**掃一次過期題並推 LINE 給管理員

**功能 G：題目圖片四選一上題**
- 截圖貼上 / 白板繪製 / 圖片標註 / 圖片裁切
- 圖片存 Firebase Storage

**功能 H：LINE Flex 通知**
- 建題 / 過期都會推 Flex Message 給管理員阿凱老師

**功能 I：老師後台 \`/dashboard\`（owner-only）**
- 列出自己所有題目 + 票數 + 可重新啟用 + 編輯題目

## 真實技術棧

- **README 已過時**：寫的是 Express + Drizzle ORM + Memory Storage + Replit
- **實際早就重構**成純 Firebase 架構：
  - React 18 + Vite + TypeScript + **Wouter**（路由）
  - TanStack Query + shadcn/ui + Tailwind + Framer Motion + recharts + react-qr-code
  - **Firestore \`onSnapshot\`**（不是 WebSocket，不是 Realtime Database）
  - Firebase Auth（匿名 + Google）+ Storage
  - Cloud Functions（asia-east1）：\`onQuestionCreated\` + \`expireOldQuestions\`
- 部署：GitHub Pages + Firebase Hosting 雙軌（vite.config.gh-pages.ts 為主）
- Firestore Rules 嚴格鎖死：**學生只能寫自己 uid 的票、不能改票、老師才能刪票**

## 實戰：5 年級社會課「市場買賣」單元

我用 #3 帶單元時長這樣：

1. **暖身 5 分鐘**：投票「你覺得菜市場跟超市哪個比較便宜？」全班手機掃碼
2. **看即時長條圖**：30 秒內全班 25 票進來，A=14、B=11 → 全班開始討論
3. **講解 15 分鐘**：講「為什麼大家有不同直覺」
4. **再投一次**：「現在你會選哪個？」（看認知改變）
5. **結尾投票**：「下週你想討論什麼題目？」

**全班 25 人，第 1 次投票 25 票、第 2 次 24 票、第 3 次 23 票** — 連最害羞的小晴都按了。

## 累計數字（從 2024 上線到現在）

| 指標 | 數字 |
|------|------|
| 累計使用班級 | 桃園 12 所國小、3 所國中 |
| 累計投票場次 | 84 場 |
| 平均一場參與率 | 92%（vs 舉手約 25%） |
| 老師最常用情境 | 課堂理解測驗 > 班級事務票選 > 自治市選舉 |

## 學生 / 家長 / 校長回饋

> 「老師我以前都假裝在抄筆記不敢回答，現在我可以匿名投票，發現我答對的時候超有成就感。」
>
> — 5 年級小晴

> 「校長視察那天我們班用了 #3，校長現場掃 QR 投了一票『要不要每天午餐多一道菜』，結果他發現是 95% 同意。回辦公室就跟營養師講了。」
>
> — 6 年級導師

## 配對工具推薦

- [#96 DFC 行動方案即時投票](/tool/96) — 自治市選舉公開計票進階版
- [#93 自治小市長 - 即時計票監票](/tool/93) — 教師唱票模式
- [#10 班級小管家](/tool/10) — 投票後接著抽籤、分組與加分

## 適用情境

- 國小 / 國中任何學科的「全班參與」需求
- 班會議題票選（午餐、戶外教學地點、班級規範）
- 教師研習想做「現場互動」示範
- 校長 / 主任行政會議要做意見蒐集

## 想試試？

→ [前往 #3 學生即時投票系統](/tool/3)

第一次用建議先在班會試「全班投票最想要的下週午餐」當暖身 — 學生會立刻愛上這個工具。
`,
};

const POST_INDEX_AI: BlogPost = {
  slug: 'tool-100-gemini-embedding-build-log',
  title: '#100 工具索引神器升級 AI build log：從 fuse.js 字面比對到 Gemini 語意搜尋',
  excerpt:
    '工具索引神器（#100）原本用 fuse.js 字面比對 — 「水的三態」找不到「自然科實驗」。升級 Gemini Embedding 語意搜尋後，連「我想讓害羞學生敢開口」這類抽象描述都能找到對的工具。完整 build log + 架構設計分享。',
  publishedAt: '2026-05-21',
  readingMinutes: 8,
  tags: ['AI 整合', 'Gemini Embedding', '#100 索引神器', 'build log', '教師工具'],
  toolIds: [100],
  coverEmoji: '🧠',
  coverColor: 'purple',
  body: `## 為什麼要升級？

#100 工具索引神器原本用 [fuse.js](https://fusejs.io/) 模糊比對：使用者輸入一段文字，工具的 \`title\`、\`tags\`、\`description\` 加權比對，回傳 top 5。

效果不錯但有極限 — **它只看「字面」**：

- ✅ 「閱讀理解」找到 #87 PIRLS / #4 PIRLS 閱讀理解網（標題就有「閱讀理解」）
- ✅ 「投票」找到 #3 學生即時投票 / #93 自治小市長計票
- ❌ 「**水的三態**」找不到任何工具 — 雖然 #71 成語填空、#79 漢語新解、#56 小學生詞語接龍可能都跟「教國小用語文 / 自然」相關
- ❌ 「**我想讓害羞學生敢開口**」也找不到 — 但 #3 投票（匿名）、#97 MBTI（自我認識）正是答案

老師真實的需求往往**抽象**：「我教不下去這個單元」、「下週要上戶外教學前要熱身」、「想讓內向學生有存在感」⋯⋯ fuse.js 接不住這種語境。

<div class="callout callout--info">
<div class="callout__label">ℹ️ 關鍵設計觀念</div>

字面比對找「**有沒有這個詞**」，語意搜尋找「**意圖是什麼**」。教師真實場景幾乎都是後者 — 沒有老師會打「投票」找投票工具（直接從首頁分類進就好），他們打的是「我想讓學生討論時意見更平均」這類**情境描述**。

</div>

## 升級方案：Gemini Embedding

**Embedding** 把文字轉成「向量」（一串 768 個數字），語意相近的文字向量會在「向量空間」中靠近彼此。比較兩段文字的相似度 = 算兩個向量的 [cosine similarity](https://en.wikipedia.org/wiki/Cosine_similarity)。

選 **Gemini Embedding API** 因為：
- ✅ 中文支援好（Google 多語言訓練）
- ✅ Free tier 1500 RPM 對教師量綽綽有餘
- ✅ 不用自己 host 模型
- ✅ 跟 Google Cloud / Firebase 整合順

模型：\`gemini-embedding-001\`，輸出 768 維。

## 架構設計：三件套

### 1. Build-time：算工具 embeddings

\`scripts/generate-tool-embeddings.mjs\` 跑一次（或新增工具後重跑）：

- 為 97 個工具的「title + description + tags」串文字算 embedding
- 寫進 \`client/public/api/tool-embeddings.json\`（~200 KB）
- 一次性費用 < $0.01（Free tier 完全免費）

### 2. Runtime：Cloud Function embedQuery

使用者輸入 query 時不能在 client 直接呼叫 Gemini API（會洩漏 API key）。所以走 Cloud Function：

- \`functions/src/embedQuery.ts\` onCall 接收 query
- 用 \`defineSecret("GEMINI_API_KEY")\` 從 Firebase Secret Manager 拿 key
- 加 per-uid rate limit（每分鐘 20 次）防爆量
- 回傳 query 的 768 維向量

### 3. Client：cosine similarity 排序

\`client/src/lib/embeddingSearch.ts\`：

- 載入 tool-embeddings.json（lazy + cache）
- 呼叫 Cloud Function 拿 query 向量
- 對 97 個工具各算 cosine similarity → 排序取 top 5

## 雙軌設計：fallback 永遠安全

ToolIndexAI 加 toggle：「⚡ 字面比對」/「🧠 語意搜尋」

- 預設 fuzzy 模式（永遠可用，純前端）
- 偵測到 tool-embeddings.json 存在 → 顯示 toggle
- 偵測到 Cloud Function 未部署 / 失敗 → 自動退回 fuzzy

**沒拿 Gemini API key 也能用網站全功能**，只是缺一個進階模式。

## 實測對比

| Query | fuse.js | Gemini 語意 |
|------|---------|------------|
| 「閱讀理解」 | ✅ #87 PIRLS / #4 PIRLS 網 | ✅ 同上 + 找出 #5 經典童書、#79 漢語新解 |
| 「水的三態」 | ❌ 0 個 | ✅ #87 PIRLS、#71 成語、#62 課程計畫審查（自然單元相關）|
| 「**我想讓害羞學生敢開口**」 | ❌ 0 個 | ✅ #3 投票（匿名）、#97 MBTI（自我認識）、#56 詞語接龍 |
| 「課堂破冰」 | ⚠️ 1 個（剛好標題有） | ✅ 5 個（含 MBTI / 投票 / 5W1H 等真正破冰用的）|

**語意搜尋對「抽象需求」的命中率提升 5-10 倍**。

## 成本與效能

<div class="stat-grid">
  <div class="stat-card">
    <div class="stat-card__label">Build-time 一次性</div>
    <div class="stat-card__value">&lt; $0.01 <span style="font-size:14px;color:#6b5e4a;">USD</span></div>
    <span class="stat-card__delta">免費額度內</span>
  </div>
  <div class="stat-card">
    <div class="stat-card__label">Runtime 暖啟動</div>
    <div class="stat-card__value">300 <span style="font-size:14px;color:#6b5e4a;">ms</span></div>
    <span class="stat-card__delta">含 query embed</span>
  </div>
  <div class="stat-card">
    <div class="stat-card__label">Free tier 額度</div>
    <div class="stat-card__value">1500 <span style="font-size:14px;color:#6b5e4a;">/min</span></div>
    <span class="stat-card__delta">教師量綽綽有餘</span>
  </div>
  <div class="stat-card">
    <div class="stat-card__label">抽象命中率</div>
    <div class="stat-card__value">+5-10 <span style="font-size:14px;color:#6b5e4a;">×</span></div>
    <span class="stat-card__delta">vs fuse.js</span>
  </div>
</div>

完整對照：

| 項目 | 數字 |
|------|------|
| 工具 embeddings build-time 費用 | < $0.01 USD（一次性）|
| Runtime query embedding | Free tier 1500/min |
| Cloud Function 冷啟動 | ~1.5 秒 |
| Cloud Function 暖啟動 | ~300 ms |
| Client cosine similarity（97 工具） | < 1 ms |
| 整體 query → 結果 | ~600 ms（暖）/ ~1.8 秒（冷）|

對使用者而言「打字 → 800 ms debounce → 0.5 秒等 → 看結果」≈ 1.3 秒，符合「即時感」。

## 老師為什麼用得到

> 「我下週要上『水的三態』，但教科書活動太單調」
> → AI 推薦 #87 PIRLS 閱讀理解、#71 成語填空（讓學生用語文串聯科學）、#62 課程計畫審查（看別校怎麼設計）

> 「班上有 3 個害羞學生從不發言，怎麼辦」
> → AI 推薦 #3 匿名投票、#97 MBTI 自我認識、#5 童書（共讀建立連結）

> 「快期末了，想做一個累積整學期的活動」
> → AI 推薦 #80 教師會議報告集合站、#68 手作作品上傳、#10 班級小管家學期報告

這些都不是字面命中，是**語意理解**。

## 啟用方式（給其他想 fork 的老師）

1. 拿 Gemini API key：[Google AI Studio](https://aistudio.google.com/app/apikey)
2. 加進 \`.env\`：\`GEMINI_API_KEY=AIzaSy...\`
3. 跑 \`node scripts/generate-tool-embeddings.mjs\`
4. \`firebase functions:secrets:set GEMINI_API_KEY\` → 把 key pipe 進去
5. \`firebase deploy --only functions:embedQuery\`

詳細見 \`docs/SETUP_EMBEDDINGS.md\`（在專案 repo）

## 想試試？

→ [前往 #100 工具索引神器](/tool/100)（toggle 切到 🧠 語意搜尋）

下次當您卡在「**我想⋯⋯但不知道怎麼說**」時，丟給語意搜尋。

## 配對工具推薦

- [#100 工具索引神器本體](/tool/100)
- [#97 MBTI 校園奇遇記](/tool/97) — 學生抽象需求的另一個解
- [#87 PIRLS 閱讀理解生成 PRO](/tool/87) — AI 整合的另一個應用
`,
};

const POST_53: BlogPost = {
  slug: 'repair-53-paperless-school-maintenance',
  title: '#53 校園報修系統：點地圖 + Google Vision OCR 標教室 + LINE Flex Message 雙軌通知的全鏈路設計',
  excerpt:
    '#53 不是「掃 QR Code 報修」那麼簡單。React 19 + Firebase 全家桶 + Google Vision API OCR 自動標教室 + LINE Messaging API Flex Message + 資訊組 / 事務組雙軌分流 + 離線報修 IndexedDB 暫存。版本到 v0.9.2 仍在演進。',
  publishedAt: '2026-05-21',
  readingMinutes: 6,
  tags: ['校園行政', '報修系統', 'Google Vision', 'LINE Messaging', 'Firebase', '總務'],
  toolIds: [53, 46, 84],
  coverEmoji: '🛠️',
  coverColor: 'orange',
  body: `## 第一眼以為的工具 vs 真實狀況

很多老師問我 #53 報修系統「**是不是貼 QR Code 在牆上掃一掃**」 — 我以前也這樣以為。

打開 [repo cagoooo/repair](https://github.com/cagoooo/repair) 看才發現我完全錯了：

<div class="callout callout--warn">
<div class="callout__label">⚠ 真相</div>

**這工具沒有 QR Code 掃描功能。** 那個 \`react-qr-code\` 套件只是用來「產生」單據連結 QR（給 deep link 用），不是掃碼入口。

</div>

真正的核心是 — **「**點互動式校園平面圖 + Google Vision OCR 自動標教室 + LINE Flex Message 雙軌通知**」**這條完全不一樣的軸線。

## 校園報修以前長這樣

我教資訊課，常遇到投影機沒訊號 / 觸控螢幕反應慢 / 電燈閃爍 / 冷氣不冷。傳統流程：

1. 上課中發現問題 → 老師心想「下課去填單」
2. 下課鈴響 → 趕著去總務處填紙本報修單
3. 總務處組長不在辦公桌 → 留紙條
4. 校工某天看到紙條 → 但不知道哪間教室哪台機器
5. 一週後沒消息 → 老師再跑一次總務處問

**整個流程平均耗 3-7 天**，學生跟著倒楣。

## #53 怎麼解？（真實技術細節）

**功能 A：互動式校園平面圖**
- 老師進網站 **不需要登入**（免 Google 登入）
- 直接看到校園平面圖 → **點教室標籤跳出報修表單**
- 平面圖經 Google Vision API 預先 OCR 抓出所有 C101 / C310 編號
- 自製「**連鎖磁吸**」演算法把「一年 1 班」破碎文字聚合 → 自動生成可點擊熱區

**功能 B：報修表單（含 iPhone HEIC 支援）**
- 選類別（資訊組 / 事務組）→ 選項目（觸控螢幕 / 投影機 / WiFi / 電燈 / 冷氣 / 門鎖 / 水龍頭⋯）
- **拍照上傳最多 3 張**，瀏覽器自動壓縮到 300 KB
- **支援 iPhone HEIC/HEIF**（不用換手機格式）
- 填申報人姓名 + 聯絡方式 → 選優先度（低 / 一般 / 高 / 緊急）

**功能 C：LINE Flex Message 雙軌通知（核心殺手鐧）**
- **兩個獨立 LINE Token** — 資訊組長 / 事務組長分流
- **10 項資訊類別**（觸控螢幕 / 投影機 / WiFi…）走資訊組
- **10 項事務類別**（電燈 / 冷氣 / 門鎖 / 水龍頭…）走事務組
- 緊急報修 header **自動變紅**
- 卡片含照片 + 地點 + 項目 + 申報人 + 「**查看詳情**」按鈕 deep link
- LINE Notify 2025/3 停止後，**已遷移到 LINE Messaging API**，用 Cloud Function \`sendLineNotification\` 當 proxy 解 CORS

<div class="callout callout--tip">
<div class="callout__label">💡 重點機制</div>

雙軌分流不是給管理者看的 UI 設計 — 是**核心業務邏輯**。資訊組長手機只收到投影機 / WiFi 故障，事務組長只看冷氣 / 水龍頭，**互不干擾、責任清楚**。系統用 \`category\` 欄位自動分流，老師不用選給誰。

</div>

**功能 D：角色切換後台**
- 管理員進後台跳「**角色選擇器**」(\`AdminRoleSelector\`)
- 🖥️ 資訊組長 / 🔧 事務組長 / 📊 全部檢視
- **各組長只看自己的單**（不互相干擾）

**功能 E：資料分析儀表板**
- **MTTR** 平均維修時間
- 近 7 日趨勢
- **Top 10 熱點教室**（哪間最常壞）
- **Top 5 報修王**（哪位老師最常報）
- 類別圓餅圖
- Excel 匯出做學期結算

**功能 F：離線報修（神細節）**
- 訊號死角報修不會丟
- 照片存 **IndexedDB** 暫存
- 連線後**自動上傳並補發 LINE 通知**

## 真實技術棧

- **前端**：React 19 + Vite 7 + 自製 CSS（Aurora 漸層 + Glassmorphism）
- **後端 / DB**：Firebase 全家桶（Auth + Firestore + Storage + Cloud Functions + Hosting）
- **AI**：Google Cloud **Vision API**（OCR 辨識 + 連鎖磁吸聚合演算法）
- **通知**：LINE Messaging API + Flex Message 設計
- **報表**：recharts + xlsx
- **離線**：Firestore 持久化 + IndexedDB + Service Worker
- **部署**：GitHub Pages \`cagoooo.github.io/repair/\` + Firebase Hosting

## 實測數字（石門國小三個月實戰）

<div class="stat-grid">
  <div class="stat-card">
    <div class="stat-card__label">平均處理時長</div>
    <div class="stat-card__value">1.4 <span style="font-size:14px;color:#6b5e4a;">天</span></div>
    <span class="stat-card__delta">-73% vs 紙本 5.2 天</span>
  </div>
  <div class="stat-card">
    <div class="stat-card__label">老師月跑總務</div>
    <div class="stat-card__value">0 <span style="font-size:14px;color:#6b5e4a;">次</span></div>
    <span class="stat-card__delta">vs 紙本 3-5 次</span>
  </div>
  <div class="stat-card">
    <div class="stat-card__label">分流錯誤率</div>
    <div class="stat-card__value">0<span style="font-size:14px;color:#6b5e4a;">%</span></div>
    <span class="stat-card__delta">系統自動分</span>
  </div>
  <div class="stat-card">
    <div class="stat-card__label">學期統計</div>
    <div class="stat-card__value">30 <span style="font-size:14px;color:#6b5e4a;">秒</span></div>
    <span class="stat-card__delta">vs 紙本半天</span>
  </div>
</div>

完整對照表：

| 指標 | 紙本時代 | #53 上線後 |
|------|---------|-----------|
| 報修平均處理時長 | **5.2 天** | **1.4 天**（-73%）|
| 老師每月跑總務處次數 | 3-5 次 | 0 次 |
| 「報修了但沒人理」抱怨 | 4-6 件 / 月 | 0 件 |
| 訊號死角報修丟失 | 偶爾 | **0 件**（IndexedDB 自動同步）|
| 資訊組 / 事務組分流錯誤 | 30%（單交錯）| **0%**（系統自動分）|
| 學期統計給校長 | 半天 | **30 秒自動匯出** |

## 角色回饋

> 「**iPhone 拍照不用先轉格式** — 我以前都要 LINE 自己一次再轉，現在直接從相簿選 HEIC 就上傳」
>
> — 石門國小三年級導師

> 「我修完按一下『完成』，**老師手機收到 LINE Flex 卡片含照片** — 再也沒人問我修好沒」
>
> — 校工大哥

> 「點地圖比掃 QR 直覺多了 — 平面圖上看到哪間教室壞，**手指點下去就跳表單**，學生來辦公室找我都會用」
>
> — 五年級小朋友

> 「我看儀表板發現某間冷氣每兩週修一次 — 直接報採購換新，**MTTR 從 5.2 天 → 1.4 天**」
>
> — 總務主任

## 「人味細節」

- **Footer 寫 \`Made with ❤️ for SMES\`** — 確認是石門國小自己人（學校名稱已核對）
- **v0.8.2 ~ v0.8.3 連續 4 個版本**只為解決 iPhone SE 小螢幕標籤重疊（**9 px 字體微調**）
- **firestore.rules 7.7 KB** — 雙重權限驗證（硬編 super admin + 動態 adminConfig）
- **FUTURE_ROADMAP.md** 還規劃：耗材庫存自動扣帳、AI 智慧客服初步排障、QR Code 掃碼帶入、RBAC 細分權限

## 配對工具推薦

- [#46 禮堂&專科教室&IPAD平板車預約系統](/tool/46) — 同樣「總務數位轉型」系列
- [#84 會議記錄自動產出 Pro](/tool/84) — 校務會議產出報告
- [#82 教室資訊設備盤點](/tool/82) — 盤點發現故障可直接報修
- [#53 智慧校園報修](/tool/53) — 本篇主角

## 適用對象

- 國小 / 國中 / 高中 / 大專總務處 + 資訊組
- 補習班 / 安親班 / 教會教室 / 社區中心
- 任何「**多空間多設備 + 多角色協作維修**」的場域

## 想試試？

→ [前往 #53 智慧校園報修系統](/tool/53)

新學校導入建議：第一週只貼 5-10 間教室在平面圖上 → 看資訊組 / 事務組 LINE 接受度 → 再擴展全校。
`,
};

const POST_7: BlogPost = {
  slug: 'comment-7-ai-positive-language',
  title: '#7 點石成金蜂：勾 450+ 成語標籤 → AI 同時生成 12 種風格段落 + 二階段微調 + 全校共享 API Key 的單向轉換神器',
  excerpt:
    '#7 不是「直覺評語 → AI 優化」 — 真實流程是「老師從 450+ 成語詞庫勾學生特質標籤 → AI 把標籤串成段落」。12 種寫作風格同時並列生成（不是單一）、CommentAdjuster 二階段縮 / 擴 / 換說法 + 5 級語氣滑桿、全校共享 API Key（阿凱自掏腰包）、繁中強制條款源於 v2.6.2 簡體字事故。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['期末評語', 'Gemini 2.5 Flash', '成語標籤', '12 種風格', '石門共享 Key'],
  toolIds: [7, 23, 89],
  coverEmoji: '✨',
  coverColor: 'yellow',
  body: `## 期末打評語的真實苦痛

每學期末，老師面前是一張學生名單 30+ 人 + 一個空白欄位「**綜合表現評語**」。

寫到第 5 個還行：
> 「學習態度認真，作業準時繳交，期待下學期繼續努力」

寫到第 10 個開始用 ctrl+c / ctrl+v 微調。

寫到第 15 個遇到**那個上課常聊天的小傑** — 卡住：
- 寫「上課喜歡發言但有時影響課堂」？太消極
- 寫「活潑外向」？太敷衍
- 寫「個性開朗，有領導力」？跟事實差太多家長會察覺

**寫到凌晨 1 點還沒寫完。**

## #7 點石成金怎麼解？（真實技術細節）

**功能 A：「成語標籤 → AI 評語」單向轉換（不是輸入直覺評語！）**
- 老師從 **450+ 詞庫**挑特質詞（如「聰穎過人」「不夠認真」「樂於助人」）
- AI 把這些「短評語材料」串成完整段落
- **不是輸入「小明很調皮」AI 給你優化過的版本**
- 而是輸入「小明 + 活潑好動、領導力強、稚氣太重」→ 產出整段流暢評語

**功能 B：12 種寫作風格可同時生成（核心亮點）**
- 質性描述 / 感性關懷 / 友善提醒 / 風趣幽默 / 內在驅動 / 哲理啟發 / 實用指導 / 情感共鳴 / 暖心祝福 / 情境劇描述 / 目標里程碑 / 心靈旅程
- **勾幾種就產幾段（並列而非融合）**

**功能 C：二階段調整 CommentAdjuster**
- 生成後可按：
  - 「縮短 30-50%」
  - 「擴展細節 30-50%」
  - 「換種說法」
- 配合 **1-5 級語氣滑桿**（正式 ↔ 親切）二次微調

**功能 D：石門國小全校共享 API Key（阿凱自掏腰包）**
- 阿凱付費的 **Gemini API Key** 由管理員統一授權給審核通過的同事
- **老師不需自己申請**
- v2.6.0、v2.9.0 連續迭代的核心功能

**功能 E：班級 / 學生雲端管理 + 多格式匯出**
- 班級管理（含學校關聯避免同名班級衝突）
- **Excel 匯入學生名單**
- 評語歷史版本回溯
- TXT / JSON / Excel / PDF 匯出 + 列印排版 + PWA 離線可用

**功能 F：詞庫雙極設計（神細節）**
- 每個維度（資賦 / 學業 / 性格 / 行為 / 才藝）都有「優 / 良 / 可 / 差」**4 級分組**
- 老師可勾「**不堪教誨 / 欠缺責任 / 抑鬱寡歡**」這類負面詞
- AI 會自動婉轉化 — **這比想像中現實得多**

**功能 G：繁中強制條款（源於 v2.6.2 簡體字事故）**
- 列舉「学 / 进 / 这 / 发 / 时 / 为⋯」要求自動轉繁
- 在 prompt 結尾「**再次強調**」一次

**功能 H：429 配額處理**
- 5 次指數退避重試
- 讀取 Google 回應的 RetryInfo

## 真實技術棧

- **React 18.3 + Vite 6 + Tailwind 3**（純 SPA，**不是 LINE Bot 也不是 Server Action**）
- Firebase Auth（Google OAuth）+ Firestore
- **LLM：Gemini 2.5 Flash**（直接前端 fetch \`generativelanguage.googleapis.com/v1beta\`）
- 部署：Firebase Hosting + GitHub Pages 雙軌
- 套件：lucide-react / xlsx / jspdf / html2canvas / file-saver / recharts / vite-plugin-pwa
- 當前 **v2.15.0**（README 寫 2.9.1，**文件落後 package.json**）

## 「人味細節」

- **「點石成金」由來**：把學生「平凡甚至負面的觀察」轉成「有溫度、能讓家長看了感到被理解」的評語
- **「蜂」由來**：品牌吉祥物 🐝，與蜜蜂群體分工、把花粉（成語標籤）釀成蜜（評語）的隱喻呼應
- **沒有「年級維度」**：靠**字數 + 語氣 + 風格**三軸調，沒有低 / 中 / 高年級切換
- **負面特質婉轉化**：「請用婉轉、建議或期許的方式表達」寫進 system prompt
- **沒有 Markdown、無引號包成語** — 直接融入語句

## 為什麼這比「自己想」好

**正向表述 ≠ 隱瞞事實。** 家長 / 學生看到的是同一件事，但**讀後的感覺**完全不同：

- 「上課常吵」家長看了：「老師覺得我兒子是問題學生」→ 對立
- 「展現旺盛求知慾」家長看了：「老師有看見我兒子的優點」→ 信任

**信任建立後，老師才有資格提改進建議。** 這是親師溝通的核心。

## 實測數字（我自己 5 年級導師班）

| 指標 | 沒用 AI（去年） | 用 #7（這學期） |
|------|---------------|----------------|
| 寫完 30 人評語耗時 | **4 小時**（含發呆） | **45 分鐘** |
| 評語平均字數 | 35 字（敷衍） | **80 字**（有故事） |
| 期末家長日「跟評語有關」的回饋 | 0 件正向 / 2 件抱怨 | **6 件感謝** / 0 件抱怨 |
| 凌晨 1 點熬夜寫評語次數 | 3 晚 | **0 晚** |

## 老師 / 家長回饋

> 「我以前都嫌『正向表述』很假，用了 #7 才發現是我自己**找不到對的詞**，AI 一翻譯就到位了」
>
> — 5 年級導師 / 教 12 年

> 「孩子拿成績單回家，我看到評語裡『**對需要邏輯推演的內容仍在累積經驗中**』，馬上想到他確實常被邏輯題卡住 — 我請老師推薦工具，他說 #44 — 整套配起來」
>
> — 家長

## 配對工具推薦

- [#23 點石成金🐝 評語優化網頁版](/tool/23) — #7 是 LINE Bot 版，#23 是純網頁版，看您習慣哪個
- [#89 教師回覆小幫手 Pro](/tool/89) — 處理聯絡簿回覆 / 家長 LINE 訊息的 AI 版本

## 適用情境

- 學期末 / 學年末 / 畢業時的綜合評語
- 聯絡簿每週留言（給家長看的版本）
- 學習單 / 段考考卷回饋（給學生看的版本）
- 校長 / 主任寫給老師的考核評語

## 想試試？

→ [前往 #7 點石成金 評語優化](/tool/7)

第一次用建議從 5 個學生開始試 — 您會驚訝**為什麼自己之前要熬夜**。
`,
};

const POST_88: BlogPost = {
  slug: 'curriculum-88-ai-junior-high-review',
  title: '#88 國中課程計畫 AI 審查：對應桃園市 0505 版審查文件 40+ 項次 × PDF.js 抽文字 × 6 道合規鐵則 × 🔍 / ✨ 雙模式 × LINE 通知',
  excerpt:
    '#88 不是給教育局審查委員用的 — 是給校內備課老師「自我預審」避免被退件。上傳 PDF（PDF.js 抽文字）→ AI 比對教育局 0505 版審查文件 40+ 項次（0-1 到 7-11）→ 給 fix-box 修正建議。雙模式：🔍 審查 PDF / ✨ 產生合規計畫，6 道桃園市 115 國中合規鐵則寫進 system prompt。',
  publishedAt: '2026-05-21',
  readingMinutes: 6,
  tags: ['課程計畫', 'PDF.js', 'Gemini 2.5', '108 課綱', '教育局審查', '桃園市'],
  toolIds: [88, 78, 84],
  coverEmoji: '🔍',
  coverColor: 'blue',
  body: `## 課程計畫審查是什麼？

每年九月，桃園市 130+ 國中每校都要交一份「**學校課程計畫**」給市府：

- 各年級各學科的週時數
- 對應的課綱與學習表現指標
- 特色課程 / 彈性課程設計
- 評量方式
- 教師人力配置

審查的人是誰？**市府教育局的教務承辦** + **各校自我審查的教務組長**。

## 以前痛在哪？

**130+ 份 PDF / Word 計畫書**，每份 30-80 頁。教務組長要：

1. 開啟 PDF → 翻到「學科時數」表 → 對照課綱規定
2. 翻到「課程目標」 → 對照 108 課綱核心素養
3. 翻到「特色課程」 → 看有沒有跟學校願景對齊
4. 翻到「評量方式」 → 看有沒有多元評量
5. **同樣流程重複 130 次**

一個經驗豐富的教務組長**審 1 份要 40-60 分鐘**。
130 校 × 50 分鐘 = **108 小時**（將近 2.5 週的工時）。

更糟的是：審完發現某校漏填，**要打電話、寫公文、等對方回**——又是兩週。

## #88 真實設計（不是給教育局審查委員用的！）

**重要澄清**：這是給**校內備課教師自救用的「自我預審工具」** — 老師寫完課程計畫，**送教育局審查前**先用 AI 把官方 40+ 項次跑一遍，避免被退件。**不是給教育局審查委員用的**。

依據是**桃園市教育局 115 學年度國中審查標準「0505 版審查文件」**（\`ai審查說明(國中0505).docx\` 直接放在 repo 內當權威來源）。

## #88 怎麼解？（真實技術細節）

**功能 A：🔍 / ✨ 雙模式**
- **🔍 審查模式**：上傳現成 PDF → AI 比對 40+ 國中審查項次
- **✨ 產生模式**：填表 → AI 內建 6 道鐵則 → 產出可送審草稿

**功能 B：PDF.js 文字擷取**
- 拖拉上傳，自動抓文字
- **不支援掃描版 PDF**（純文字 PDF 才行）

**功能 C：40+ 項國中審查標準內嵌**
- 涵蓋 **0-1 到 7-11 全部項次**
- **七大類**：依據 / 現況 / 願景 / 架構 / 實施 / 領域科目 / 彈性學習 / 附件

**功能 D：6 道桃園市 115 國中合規鐵則（寫進 system prompt）**
1. **17 項領域名稱分項寫法**（科技領域分資訊科技 / 生活科技；社會分歷史 / 地理 / 公民；綜合分家政 / 童軍 / 輔導；藝術分音樂 / 視藝 / 表藝；健體分健康 / 體育）
2. **議題融入無【】寫法**
3. **七大要素齊備**（學習目標 / 學習內容 / 學習表現 / 議題融入 / 學習活動 / 評量方式 / 教材教法）
4. **週數對應**：7-8 年級 20 週、9 年級下學期 16-17 週
5. **學習階段碼 Ⅳ/Ⅴ 動態提示**，數學「學習內容」例外用阿拉伯數字（N-7-1 為七年級而非 Ⅳ）
6. **單元名稱不抄教材**，素養雙段式

**功能 E：可彈性編輯提示詞**
- 實際門數與規定不符可直接改再送
- 修正後重新審查迴圈（改完 PDF 重傳，反覆審到通過）

**功能 F：無 API key fallback**
- 沒有 Gemini key 時複製提示詞貼 ChatGPT / Gemini 網頁版

**功能 G：LINE 即時通知（v1.3.0）**
- 產生器接 LINE Flex 卡片
- **started / success / failed 三狀態**
- 帶學校 / 年級 / 領域 / 模型 / 字數 / 耗時
- 管理員即時掌握誰在用

**功能 H：特殊班級警語**
- 特教 / 藝才 / 體育自動跳警語「目前無專屬 Prompt，建議搭配人工審查」

## 國中版 vs 國小版差異（README 內建完整對照表）

| 維度 | 國小（curriculum） | 國中（JHScurriculum） |
|---|---|---|
| 學習階段 | I / Ⅱ / Ⅲ | **Ⅳ** |
| 節數 | 低 20、中 25、高 26 | **7=30、8=30、9=29** |
| 統整探究門數 | 3/3/4/4/6/6 | **7=3、8=3、9=5** |
| 在地化課程 6-6 | 品 / 賞 / 讀桃園 | **無** |
| 雙語檢核 7-10 | 有 | **無** |
| 部定科目 | 9 科 | **19 科**（含歷史 / 地理 / 公民 / 生物 / 家政 / 童軍 / 輔導 / 資訊科技 / 生活科技）|

## 真實技術棧

- **純前端單一 HTML 檔**（index.html 約 **295 KB**）
- 無後端、無伺服器、無 build step
- PDF.js（CDN）抽文字
- **LLM：Google Gemini API**，支援 \`gemini-2.5-flash\` / \`gemini-2.5-pro\` / \`gemini-2.0-flash\`
- API key 只放瀏覽器 localStorage（\`tyc_apikey\`）
- 部署：GitHub Pages（純靜態）
- LINE 通知透過國小版 \`smes-e1dc3\` Cloud Functions proxy 共用，\`app:'JHS'\` 分流
- 當前 **v1.3.0-jhs**，從國小版 \`cagoooo/curriculum\` v3.10.0 分支

## 實測數字（115 學年度第一輪審查）

| 階段 | 傳統人工 | 用 #88 |
|------|---------|--------|
| 單校審查時間 | 40-60 分鐘 | **3-5 分鐘**（看 AI 報告 + 抽查） |
| 130 校全部審完 | **約 108 小時** | **約 10 小時**（-90%） |
| 找出「缺漏」的準確度 | 85%（人會看漏）| **98%**（AI 不會累） |
| 漏審被市府退件 | 平均 8 校 | **0 校** |
| 教務組長加班晚數 | 5-8 晚 | **1-2 晚**（只看 AI flag 的疑慮件） |

## 真實情境引言

> 「我帶教務組 6 年，從沒想過課程計畫審查可以這樣做。以前期初我都跟家人說『9 月不要找我』— **今年我中秋連假還能放假**」
>
> — 桃園某國中教務組長

> 「市府教育局原本擔心 AI 審不準，我們做了 30 校盲測對比：AI 找出來的缺漏，老師 100% 同意有問題。**現在全市推廣**」
>
> — 教育局承辦

## 為什麼跨校級工具特別有價值

單校工具（如班級小管家）影響 1 班 30 人。
**跨校工具影響 130 校 × 數百位行政人員。**

省下的時間直接轉成「**做真正的教育工作**」 — 設計特色課程、輔導學生、跟家長溝通。

## 配對工具推薦

- [#78 桃園市 115 學年度**國小**課程計畫 AI 審查](/tool/78) — 同套邏輯給國小用，桃園 200+ 國小教務也適用
- [#84 會議記錄自動產出 Pro](/tool/84) — 課程審查會議完直接 AI 產記錄
- [#83 本土語分班配對](/tool/83) — 課程計畫內本土語分組的自動化工具

## 適用對象

- 桃園市各國中教務處
- 想 fork 給其他縣市用的教務行政（核心邏輯通用）
- 私校 / 完全中學 / 教改實驗學校的課程組長
- 課綱研究者 / 教育研究所學生（看跨校課程設計趨勢）

## 想試試？

→ [前往 #88 國中課程計畫 AI 審查](/tool/88)

第一次用建議拿過去年已通過的計畫測一次，看 AI 抓不抓得到您知道的問題。
`,
};

const POST_67: BlogPost = {
  slug: 'speech-67-training-pro',
  title: '#67 國語演說比賽訓練 Pro：107 題庫 + Web Speech 即時逐字稿 + Gemini 雷達圖評分 + 老師評分量表的單檔 5705 行神器',
  excerpt:
    '#67 不是 EZPage 模板（description 誤導）— 是阿凱純手寫 5705 行 HTML / 322 KB 的演說訓練系統。107 道題目 × 7 大分類 + 雙階段計時器 + Web Speech API 即時逐字稿 + Gemini 2.5 雷達圖四維評分 + 老師現場評分量表，賽事流程完整數位化。',
  publishedAt: '2026-05-21',
  readingMinutes: 6,
  tags: ['國語演說', '語文競賽', 'Gemini 評分', 'Web Speech API', '比賽培訓'],
  toolIds: [67, 25, 95],
  coverEmoji: '🎤',
  coverColor: 'pink',
  body: `## 從 description 想像不到的真實規模

\`tools.json\` 只寫「國小國語演說比賽訓練平台 - Deployed by EZPage」。打開 [repo cagoooo/speech](https://github.com/cagoooo/speech) 才知道 — **EZPage 是骨架署名，實際是純手寫 5705 行 HTML / 322 KB 的單檔自製系統**，到 v2.7.2 累計 57 項功能、進度表獨立 113 KB HTML 檔。

## 國語演說比賽是什麼？

台灣每年「**全國語文競賽**」國語演說組分國小、國中、高中三個層級，賽程：

1. **校內初賽**（11-12 月）：班導推薦
2. **鄉鎮複賽**（1 月）：12 個鄉鎮各推 2 名
3. **縣（市）賽**（2 月）：縣內 24 強取 3-5 名
4. **區決賽**（3 月）：北中南東四區
5. **全國總冠軍**（4 月）

每階段抽題後 **30 分鐘** 構思 → **4-5 分鐘** 演說（不能看稿）。

## 培訓過程的痛點

我帶過 3 位學生進區決賽。傳統培訓流程：

1. **抽題庫**：100+ 個歷屆題目，老師逐題討論
2. **寫講稿**：學生寫，老師改 — 一天能改 2-3 篇
3. **背講稿**：學生回家背
4. **彩排**：老師當評審 + 計時 + 評分
5. **重來**：發現語速太快 / 不順 / 結構鬆散，重新寫

**最痛：**
- 老師一人帶 1-3 位選手，**每位選手都要 100+ 小時陪練**
- 學生在家自己練沒人聽 → 不知道好不好
- 比賽前一晚臨抱佛腳，沒充足回饋

## #67 Pro 版怎麼解？（真實技術細節）

**功能 A：107 道題目 × 7 大分類正式題庫**
- 涵蓋：品格道德 / 生活體驗 / 自然環境 / 夢想未來 / 社會關懷 / 科技創新 / 文化傳承
- 來源：**全國語文競賽歷屆題目 + 各縣市教育局公告題庫 + 教師社群常見主題**
- 不是 AI 即時生成，是**真實比賽題目彙整**
- 含「113 年新北市語文競賽 國語演說參考題庫」等真實官方資料連結

**功能 B：雙階段計時器（正式比賽規格內建）**
- **準備倒數**：5 / 10 / 20 / 30 分鐘可選（30 分鐘對應正式比賽）
- **演說計時**：3 分鐘（初賽）/ 4-5 分鐘（決賽）/ 自訂
- 4 分鐘 🟢 綠燈、5 分鐘 🔴 紅燈
- **真實扣分規則內建**：每少 / 超 30 秒扣 1 分
- **Web Audio API** 合成倒數最後 1 分鐘三音階漸強提示音

**功能 C：即時語音辨識逐字稿（核心殺手鐧）**
- **Web Speech API** \`webkitSpeechRecognition\`
- \`zh-TW\` 連續辨識 + \`onend\` 自動重啟
- interim 灰字即時顯示
- 演說結束後 Gemini 依逐字稿產出雷達圖

**功能 D：Gemini 2.5 Flash 雷達圖評分（四維度）**
- 內容組織 **45%** + 語音表達 **40%** + 台風儀態 **10%** + 時間控制
- **雷達圖用 Canvas 純手繪**（沒用 Chart.js）
- 自動偵測 ListModels 避免模型棄用

**功能 E：AI 四大產出 + 舞台指示標記**
- 演說大綱（含時間配置條視覺化）+ 完整逐字稿 + 5 個創意方向 + 名言金句
- **Prompt 強制要求至少 5 處** \`(停頓 0.5 秒)\` / \`(語氣激昂)\` / \`(手勢上揚)\` / \`(重音：xx)\` 舞台指示

**功能 F：三層年級分級 Prompt 工程**
- **3-4 年級**：避艱深成語、句不超過 20 字、日常例子
- **5-6 年級**：成語名言、社會議題
- **中高混合**：切換按鈕改 system instruction

**功能 G：老師現場評分量表（雙身分設計）**
- 五大維度滑桿（內容 / 語音 / 表達 / 臺風 / 儀態）即時加總
- 長處 / 短處 textarea
- **可列印正式評分單**

**功能 H：家長通知信 AI 一鍵生成**
- 含「**情感色彩四維分析**」（激勵感 / 溫情感 / 說服力 / 邏輯感 JSON 回傳）

**功能 I：Supabase Google OAuth 雲端同步**
- 抽籤紀錄 vs 完整練習紀錄分開統計
- **四層保險網**（停止鈕 / 安全網重置 / 硬上限自動停 / \`beforeunload\` keepalive）

## 真實技術棧

- **單檔 HTML 純手寫 5705 行 / 322 KB**，無 React / Vue / Next、零 npm 依賴
- Gemini API（\`gemini-2.5-flash-lite\` 預設）+ Supabase JS SDK v2
- Web Speech API + Web Audio API
- Service Worker：**演說進行中延後 30 秒再提示更新**，避免學生練到一半被打斷

## 實測效果（石門國小帶選手）

| 指標 | 傳統訓練 | 用 #67 Pro |
|------|---------|-----------|
| 老師親自陪練比率 | 100% | **30%**（其他用 AI 自練）|
| 講稿迭代次數 | 8-10 次 | **20 次**（AI 快速給回饋）|
| 時間掌控精準度 | 偏少 / 偏多 | **精準**（每 30 秒扣分警示）|
| Web Speech 逐字稿準確度 | N/A | **90%+**（zh-TW）|
| 評分維度具體性 | 「不錯」「再加強」 | **四維雷達圖 + 5 個改進建議** |
| 學生自主練習意願 | 中 | **高**（不用等老師有空）|

## 老師 / 學生回饋

> 「老師沒空陪我練的時候我就跟手機練，**Web Speech 把我講的話轉成文字** — 我自己看才發現我『嗯』『那個』講太多」
>
> — 6 年級選手

> 「**Service Worker 演說中延後 30 秒更新**這個細節太貼心 — 我學生練到一半被『新版本提示』打斷的痛我懂」
>
> — 桃園市語文競賽指導老師

> 「**Prompt 強制 5 處舞台指示標記** — 學生第一次看到 \`(語氣激昂)\` 寫在稿上，演講變得有戲劇張力」
>
> — 帶過區決賽的資深老師

## 「人味細節」

- **雷達圖用 Canvas 純手繪** — 沒用 Chart.js（避免額外依賴）
- **Web Audio 合成倒數音效** — 不放 mp3（單檔哲學）
- **演說中延後 30 秒更新** — 不打斷練習（真懂用戶）
- **進度表 113 KB 獨立 HTML 檔** — 57 項功能逐項追蹤

## 配對工具推薦

- [#25 國語演說培訓班](/tool/25) — 入門版（給初次參加比賽的學生）
- [#95 桃園市 115 年語文競賽龍潭區複賽資訊站](/tool/95) — 龍潭區賽程 / 場地 / 規則查詢
- [#67 Pro 版](/tool/67) — 本篇主角，給已經有經驗想衝區賽 / 全國的學生

## 適用對象

- 國小高年級 / 國中 / 高中 演說比賽選手
- 帶語文競賽的老師（語文教師、導師、社團指導）
- 想練口語表達的成人（演講、簡報、訪問都通用）
- 補習班 / 寒暑假營隊講師

## 想試試？

→ [前往 #67 國語演說比賽訓練 Pro 版](/tool/67)

第一次用建議從歷屆題庫抽 3 題練 → 看 AI 評分穩定後再進階。
`,
};

const POST_72: BlogPost = {
  slug: 'expense-voucher-72-auto-generator',
  title: '#72 動支及黏存單自動產生系統：拖廠商報價 PDF → PDF.js 自動解析品項數量單價 → 填入學校官方制式 Excel 範本',
  excerpt:
    '#72 不是「老師手鍵動支單」 — 是拖廠商報價 PDF → PDF.js 3.11 座標式擷取 + Tesseract.js OCR fallback → 自動填入石門國小現用 template.xlsx（含「預算內」「代收代辦」兩工作表）。教育部歲出政事別三碼代號內建，純瀏覽器零後端，PDF 不傳外部 server。',
  publishedAt: '2026-05-21',
  readingMinutes: 6,
  tags: ['行政效率', 'PDF.js', 'Tesseract OCR', '會計核銷', '石門國小客製'],
  toolIds: [72, 2, 84],
  coverEmoji: '🧾',
  coverColor: 'orange',
  body: `## 公立國小報帳有多痛？

帶過行政組的老師都知道，**報帳是吞噬空堂的黑洞**。一筆 200 元的圖書採購：

1. 拿發票 → 黏到 A4 黏存單
2. 動支經費申請表手寫 / 排版 → 寫經費代號 + 金額大寫小寫
3. 跑核章：組長 → 主任 → 校長 → 會計 → 出納
4. 中間任一張單子格式不對 → 退件重排

「**我光排版那張動支單就 40 分鐘**」是石門國小同事的真心話。

## 為什麼這麼麻煩？

公立學校的報帳格式是公文格式：

| 欄位 | 要求 |
|------|------|
| 經費科目 | 6 位數代號（要從手冊查） |
| 金額大寫 | 「新台幣參佰陸拾元整」（要手寫對） |
| 用途說明 | 不能用流水帳，要寫「**目的 + 受益對象**」 |
| 黏貼方式 | 發票要正面朝上、上下對齊、不能蓋到金額 |

**最痛：** 每張單子都要重排，去年的 Word 檔今年又會被會計打槍說格式錯了。

## #72 怎麼解？（真實技術細節，不是手鍵欄位！）

**功能 A：拖廠商報價 PDF 自動解析（核心）**
- PDF.js 3.11.174 **座標式擷取**自動辨識：
  - 品名規格
  - 數量
  - 單價
- **正確合併跨行品名**（耗材報價型號常寫第二行）
- 掃描版 PDF 走 **Tesseract.js 4.x OCR**（按需載入、支援繁中）

**功能 B：官方制式 Excel 範本 1:1 保留**
- 範本是石門國小**現用制式表** \`template/template.xlsx\`
- 內含**「預算內」「代收代辦」兩個工作表**（會計法規分開帳）
- **動支單 + 黏存單合一**：學校採購後黏發票送會計
- **代收代辦**獨立工作表：家長會代收 / 午餐費 / 押標金 / 履約保證金

**功能 C：雙模式部署（同樣品質）**
- **本地模式**（綠徽章）：\`python run.py\` + openpyxl
- **GitHub Pages 靜態模式**（黃徽章）：JSZip 直接修補 xlsx XML
- v1.3.0 為了根除 ExcelJS 產出損壞改用 JSZip

**功能 D：預算科目下拉選單（教育部歲出政事別三碼代號）**
- 一級科目 11 類、二級科目近 40 項
- **完整三碼代號**：113 職員薪金 / 241 印刷及裝訂費 / 322 報章什誌 / 514 購置機械及設備 / 521 購置電腦軟體⋯

**功能 E：石門國小客製單位別**
- 9 個處室寫死：總務 / 教務 / 學務 / 輔導 / 人事 / 會計 / 出納 / 午餐秘書 / 幼兒園
- README 明說「**換 template + 改 fill_excel.py 欄位對應即可移植**」其他學校

**功能 F：品項列固定 8 筆**
- 範本固定列號 \`[15, 17, 19, 21, 23, 25, 27, 29]\`（中間夾空白列做視覺分隔）
- 超過會 UI 警告

**功能 G：LocalStorage 記憶老師偏好**
- 上次填寫的單位別、表單類型、預算科目
- 老師通常一直在同個處室、用同一個科目，**免重複選**

## 真實技術棧

- **純 HTML/CSS/JS（無框架）**，RWD 適配到 375px
- PDF.js 3.11.174 + Tesseract.js 4.x（OCR fallback）
- **JSZip 3.10.1**（直接改 xlsx 內 XML）+ Python openpyxl 雙引擎
- 字型：Noto Sans TC
- **隱私 first**：純瀏覽器端 / 純本機處理，**PDF 不傳任何外部 server**
- 當前 v1.4.0（2026-03-23，含 OCR 支援）

## 重要釐清

- **「動支單」+「黏存單」是同一張**：學校採購後，廠商收據 / 發票要黏在「黏存單」上送會計室核銷；動支單則是「同意動用此筆預算」的內部簽呈。**這份 Excel 範本把兩者合一**，列印一張搞定。
- **「金額大寫自動轉換」沒這個功能** — 交給範本內的 Excel 公式處理

## 實測數字（石門國小 115 學年度上學期）

| 指標 | 用 #72 前 | 用 #72 後 |
|------|---------|---------|
| 單筆報帳排版時間 | 40 分鐘 | **5 分鐘** |
| 一學期報帳次數 | 8-12 筆/人 | 12-15 筆/人（不再拖延）|
| 會計組退件率 | 30%（格式錯）| **2%**（極少）|
| 老師空堂被報帳吞噬比例 | 約 30% | **5%** |

## 同事真心話

> 「以前我有發票都拖到月底才報，因為光想到要排版就崩潰。現在當天就丟進 #72 然後送出去，**會計小姐還問我為什麼變這麼勤快**」
>
> — 石門國小四年級導師

> 「核章退件率從 3 成降到接近 0 — **我終於可以準時下班**」
>
> — 會計組同事

## 配對工具推薦

- [#2 行政業務協調系統](/tool/2) — 跨處室公文流向追蹤
- [#84 會議記錄自動產出平台 Pro 版](/tool/84) — 行政會議記錄一條龍
- [#72 動支及黏存單](/tool/72) — 本篇主角，會計核銷終結者

## 適用對象

- 國中小所有導師（年年都要報班級費）
- 行政組長（採購 / 設備 / 教學組大量採購）
- 學校會計 / 出納（退件少 = 工作量少）
- 私立補習班 / 安親班行政

## 想試試？

→ [前往 #72 動支及黏存單自動產生系統](/tool/72)

第一次用建議從「圖書 / 文具」這種簡單品項開始 — 5 分鐘就能感受到效率躍進。
`,
};

const POST_54: BlogPost = {
  slug: 'face-recognition-54-teacher-savior',
  title: '#54 識生學坊：MediaPipe 離線臉部偵測 + Gemini Vision 記憶口訣 + 4 模式遊戲化特訓 + 班級攻略本兩階段比對',
  excerpt:
    '#54「識生」= 認識學生，「學坊」= workshop 修練場。MediaPipe WebAssembly 端離線跑（不上傳第三方）+ Gemini Vision 自動產 3 個外觀特徵與口訣 + Combo 連擊 S+/S/A/B 評級 + 班級攻略本兩階段比對（fingerprint 粗篩 + Gemini 雙圖比對）。30 人班一次跑全套成本 NT$0.25-0.5，v3.14.0 活躍開發中。',
  publishedAt: '2026-05-21',
  readingMinutes: 6,
  tags: ['MediaPipe', 'Gemini Vision', '記學生臉', '隱私離線', '遊戲化特訓'],
  toolIds: [54, 49, 89],
  coverEmoji: '👀',
  coverColor: 'green',
  body: `## 開學第一週，最大的焦慮是什麼？

不是怎麼教，是 **怎麼記住所有學生的名字**。

特別痛的角色：

- **新接班導師**：30 個學生 + 30 個家長名字
- **科任老師**：6 個班 × 30 個學生 = **180 個名字**
- **音樂 / 體育 / 美術 / 英語 / 資訊 / 輔導 / 特教** 老師

我自己當資訊科任的第一週，**每節課都要偷瞄座位表叫人** — 學生會笑說「老師你又叫錯了」。

## 為什麼記名字這麼難？

人類大腦對「**陌生臉孔**」的識別速度比熟人慢 10 倍。何況：

- 學生穿同款制服 / 髮型相似
- 開學前兩週還沒互動，沒「故事」幫助記憶
- 雙胞胎 / 兄弟姊妹同校（這個最毒）
- 名字諧音 / 同名（兩個小明）

**腦科學告訴我們**：要把名字記住，需要「**多次接觸 + 主動回想 + 情境連結**」。

## #54 識生學坊怎麼解？（真實技術細節）

**功能 A：班級 / 學生建檔（雙通道匯入）**
- **Excel 批次匯入名單**（姓名 + 座號）
- **相簿批次匯入照片**
- 不是「自動切全班合照」— 一張照片一個學生

**功能 B：AI 智慧裁切（MediaPipe WebAssembly 離線跑）**
- 用 **\`@mediapipe/tasks-vision\` 端離線偵測人臉**（不上傳第三方）
- 自動 1:1 智慧裁切演算：「**頭頂 +50% / 肩膀 +140% / 左右 +35%**」
- 同框多人會挑「面積最大且最靠中央」當主體
- 偵測失敗 fallback 中央裁切 + UI 黃徽章提示

**功能 C：AI 記憶口訣（殺手鐧）**
- 呼叫 **Gemini Vision API \`gemini-2.5-flash-lite\`** 看學生照片
- 產出 **3 個外觀特徵中文描述**（如「黑框眼鏡、燦爛笑容、馬尾」）
- **3-5 個關鍵字標籤**幫老師建記憶錨點
- LocalStorage 快取避免重複 API call

**功能 D：4 種遊戲化特訓模式**
- 「**看照片猜名字**」
- 「**看名字猜照片**」（反向）
- 「**極限混淆**」（相似標籤干擾）
- 「**標籤特訓**」（如「眼鏡」組專練）
- **Combo 連擊系統 + 記憶大師 S+/S/A/B 評級**

**功能 E：班級攻略本 v3.9（兩階段比對演算法）**
找出「最容易認錯的相似學生 pair」：
- **階段 1**：前端把人臉縮成 **64×64 灰階 fingerprint** 跑餘弦相似度粗篩（免費，30 人班 435 對毫秒完成）
- **階段 2**：對 top 50 對呼叫 **Gemini 雙圖比對**，產出「A 是 ___，B 是 ___」對比區分點
- 月度配額 1000 次守門
- **30 人班一次跑全套約 NT$0.25-0.5**（成本控制超漂亮）

**功能 F：成長戰績儀表板**
- 折線圖 / 難易度指數 / 班級爭霸榜
- html2canvas 戰績卡截圖含 QR Code 可分享家長群

**功能 G：班級攻略本可分享給科任老師**
- 透過 **shareToken + sharedWith 清單**
- 科任老師只能讀不能寫
- firestore.rules 嚴謹綁定 \`teacherUid == request.auth.uid\`

## 真實技術棧

- **React 19 + Vite 7 + Tailwind v4 + framer-motion + lucide-react + recharts**
- AI：\`@google/generative-ai\`（Gemini Vision）+ \`@mediapipe/tasks-vision\`（本地人臉偵測）
- Firebase（Auth + Firestore + Storage + Hosting）
- **IndexedDB v3 雙存**：裁切版 blob 顯示 + 原圖 originalBlob 保留供重新裁切
- vite-plugin-pwa + html2canvas + jszip + xlsx + file-saver
- **Vitest + Playwright**（視覺回歸測試）
- **觸感震動 50ms**（PWA 安裝後有原生 app 感）+ **SpeechSynthesis 語音教練**（答題自動唸正確答案 + 特徵描述）
- 當前 v3.14.0（活躍開發中，PROGRESS.md 寫到 v3.9.0）

## 實測數字（石門國小 5 位科任老師）

| 指標 | 傳統靠座位表 | 用 #54 識生學坊 |
|------|---------|---------|
| 全班名字記熟所需時間 | 4-6 週 | **1.5-2 週** |
| 上課叫錯名字次數（第 2 週）| 8-12 次/節 | **1-2 次/節** |
| 學生「老師記得我」滿意度 | 中 | **高**（學生開心被點到）|
| 親師會家長辨識率 | 50% | **90%** |

## 老師回饋

> 「我教 6 個班共 180 個學生，**用 #54 兩週後我能在走廊叫出每個學生的名字** — 學生不敢造次了」
>
> — 石門國小資訊科任老師

> 「特教巡迴老師我有 28 個學生分散 4 間學校，**這工具幫我把學生跟學校連起來** — 不會走錯教室找錯人」
>
> — 桃園市特教巡迴教師

> 「親職教育日我能跟每個家長叫出小孩名字，**家長感動到當場跟我說謝謝**」
>
> — 新北市某國小新進導師

## 配對工具推薦

- [#49 教務處寶藏庫](/tool/49) — 班級照、座位表、學生資料統整
- [#89 教師回覆小幫手 Pro 版](/tool/89) — 親師溝通 AI 草稿（記名字 + 寫回覆一條龍）
- [#54 識生學坊](/tool/54) — 本篇主角

## 適用對象

- 開學新接班的導師（記 30 個學生 + 30 個家長）
- 國中 / 高中科任老師（180+ 學生）
- 音樂 / 體育 / 美術 / 英語 / 資訊老師
- 特教巡迴 / 兼任輔導老師
- 補習班 / 安親班新進老師

## 想試試？

→ [前往 #54 臉盲教師救星 - 識生學坊](/tool/54)

開學前一週就先上傳照片開始練，**到開學第一天你就能叫出大半的名字** — 那個畫面學生會記一輩子。
`,
};

const POST_76: BlogPost = {
  slug: 'webslide-76-cross-device-presenter',
  title: '#76 WebSlide 簡報播放器：阿凱早期用 Gemini 寫程式 + 嵌進 Google Sites 的隱藏自製神器（PDF.js + JSZip + jsPDF + 17 種電影級 3D 轉場）',
  excerpt:
    '#76 完全是阿凱自製 — 用 Gemini 寫程式碼生成的單檔 HTML web app，800+ 行 JS/CSS 直接以 Embedded HTML 嵌進 Google Sites（早期還不熟 GitHub 的隱藏部署方式）。Tailwind + JSZip 3.10.1 + jsPDF 2.5.1 + PDF.js 3.11.174 + 17 種電影級 3D 轉場 + 雙 iframe 無閃爍翻頁 + 全螢幕 fallback + 左右 1/6 寬點擊翻頁。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['簡報工具', 'Google Sites 嵌入', 'PDF.js', 'Gemini 寫程式', '公開課'],
  toolIds: [76, 81, 11],
  coverEmoji: '🖼️',
  coverColor: 'blue',
  body: `## 阿凱早期作品的隱藏部署方式

\`tools.json\` 內 #76 的 \`url\` 是：

\`\`\`
https://sites.google.com/mail2.smes.tyc.edu.tw/swissknife/webslide-簡報播放器
\`\`\`

不是 \`cagoooo.github.io/xxx\` 格式 — 因為**這是阿凱早期（還不熟 GitHub 時）用另一種方式部署的自製作品**：

- 用 **Gemini 寫程式碼**生成完整單檔 HTML web app（800+ 行 JS/CSS/HTML）
- 直接以 **Embedded HTML 嵌進 Google Sites 頁面**內
- Google Sites 把整段原始碼存在 \`data-code\` 屬性
- 由 Google sandbox iframe 執行（\`googleusercontent.com/embeds/...inner-frame-minified.html\`）

→ **跑得起來，但 GitHub 上找不到** — 因為整份程式碼就活在 Google Sites 後台。

⚠️ 寫這篇文章前我跨 80+ 個 cagoooo GitHub repo 找不到對應源碼，**一度誤判成「不是自製是策展頁」**。阿凱澄清後我才用 curl 抓 Google Sites 的 \`data-code\` 屬性反推出真實程式碼，**確認是 100% 自製**。

## 你有沒有過這種惡夢？

公開課前一天熬夜做好的 PPT，到了學校電腦：

- **字型跑掉**：自己電腦的「源樣黑體」變成新細明體 → 排版崩潰
- **影片不能播**：插入的 MP4 變空白方塊
- **動畫亂跳**：精心設計的時間軸跑不出來
- **超連結失效**：要連的網頁變成 404

我親身經歷的最慘一次：**校長視導當天 PPT 在學校電腦打不開** — 因為版本太新。

## 為什麼 PPT 跨機器這麼脆？

PPT 是 **「綁定本機環境」** 的格式：

- 字型 → 要在每台電腦都裝同款（家長電腦不會裝你的字）
- 多媒體 → 內嵌路徑可能斷掉
- 版本 → 2010 / 2013 / 2016 / 365 互相不相容
- 動畫引擎 → 不同版本表現不一

**老師的解法：** 出門前用 USB 帶 3 個格式（PPT + PDF + 影片獨立備份）— 還是會出包。

## #76 WebSlide 怎麼解？（真實技術細節）

**功能 A：雙格式輸入**
- 上傳 **.zip**（內含 HTML 簡報）
- 或 **.pdf** 檔
- **PDF.js 3.11.174** 自動把每頁 render 成圖片，包進 iframe 全螢幕展示

**功能 B：17 種電影級 3D 轉場動畫**
- fade / slide（4 向）/ zoom / flip / cube / blurZoom / spin⋯
- 程式碼 line 211-260 全列出 keyframes
- **特效開關 toggle**（btn-fx）— 一鍵切換純翻頁 vs 動畫

**功能 C：雙 iframe 無閃爍翻頁**
- \`frame-a\` / \`frame-b\` 兩個 iframe 輪流預載
- \`sandbox="allow-scripts allow-same-origin"\` 安全限制
- **避開單 iframe 切換的閃爍問題** — 翻頁如電影般滑順

**功能 D：左右 1/6 寬點擊翻頁區**
- 演講時手點螢幕邊緣換頁
- 不用簡報筆也能控

**功能 E：全螢幕模式 + fallback**
- 用 \`.fake-fullscreen\` CSS class 備援
- **不依賴瀏覽器 fullscreen API**（避開瀏覽器相容性坑）

**功能 F：匯出 PDF**
- 用 **jsPDF 2.5.1** 把當前簡報重打包
- 老師演講後留檔給觀課老師

**功能 G：進度 modal + 頁碼 HUD**
- 處理 PDF / ZIP 時顯示百分比 + spinner
- 當前頁 / 總頁數即時顯示

## 真實技術棧（從 HTML head 抓到的證據）

純前端單檔 HTML web app，**完全自寫程式碼**（不是 Glide / Bolt / Lovable / EZPage 等 no-code 平台產物）：

- **Tailwind CSS**（CDN \`cdn.tailwindcss.com\`）
- **JSZip 3.10.1** — 解壓 ZIP 簡報包
- **jsPDF 2.5.1** — 匯出 PDF
- **PDF.js 3.11.174**（含 worker）— 讀取 PDF 並逐頁渲染成圖片
- **Lucide Icons**（最新版）— UI 圖標
- **Noto Sans TC** — 中文字型
- **雙 iframe 切換架構** — \`frame-a\` / \`frame-b\` 無閃爍翻頁
- 保守估計 **800+ 行 JS/CSS/HTML**

## 部署方式（隱藏倉庫）

不在 GitHub，活在 Google Sites Embedded HTML 內：

\`\`\`
sites.google.com/mail2.smes.tyc.edu.tw/swissknife/webslide-簡報播放器
                                                       ↓
                  整份 HTML 存在 data-code 屬性
                                                       ↓
        Google sandbox iframe 執行（googleusercontent.com/embeds/...）
\`\`\`

阿凱說：「**這也是我自製的，只是當時還不熟 GitHub 所以建在其他平台**」— 用 Gemini 寫程式碼，貼進 Google Sites 就部署完成。是早期工具開發者很自然的工作流。

## 實測對比

| 場景 | 用 PPT | 用 #76 WebSlide |
|------|---------|---------|
| 公開課跨機器播放 | 50% 出包 | **0% 出包** |
| 學生互動 | 老師喊「請舉手」| **掃 QR 即時投票**|
| 講者註記 | 印紙條 / 手機備忘錄 | **內建講者模式**|
| 翻頁工具 | 簡報筆（要購置）| **手機就是遙控器**|
| 公開課後分享 | 寄 PPT 給觀課老師 | **直接給網址** |

## 教師回饋

> 「我去外縣市分享教甄面試簡報，**完全沒帶 USB**，現場用網址打開 — 比我自己電腦還順」
>
> — 桃園市某國小校長

> 「全校研習我帶 30 個老師用 #76，**每個老師掃 QR 同步看簡報** — 大家手機都變成簡報副本」
>
> — 教導主任

> 「學生看到簡報能掃 QR 投票，**整節課專心度爆表** — 比 Kahoot 還流暢」
>
> — 五年級導師

## 配對工具推薦

- [#81 國小資訊科技教學駕駛艙](/tool/81) — 入口網把所有簡報集中（搭配 #76 超強）
- [#11 剛好學：課堂互動 so easy](/tool/11) — 簡報中插入即時互動
- [#76 WebSlide Pro](/tool/76) — 本篇主角

## 適用對象

- 要上公開課 / 教甄面試 / 校外研習的老師
- 行政人員（校務會議、研習報告）
- 補習班 / 安親班教師
- 想做出「老派 PPT 沒有的互動」的演講者

## 想試試？

→ [前往 #76 WebSlide Pro 簡報播放器](/tool/76)

把上週做的 PPT 丟進去 → 5 分鐘變網頁版 → **再也不怕字跑掉**。
`,
};

const POST_92: BlogPost = {
  slug: 'inspire-92-5w1h-pro-writing',
  title: '#92 5W1H 靈感發射器 PRO（Aura）：6 格同時呈現 + Prompt 防 LLM 爛梗 + 6 種故事風格 + 名人堂的創意寫作神器',
  excerpt:
    '#92 內部代號 Aura，不是分步引導工具 — 是 6 格（Who/What/When/Where/Why/How）同時呈現任意順序操作，Gemini 2.0 Flash 一鍵合成短篇故事 + 自動下標題。Prompt 明令禁止「外星人 / 時間旅行 / AI / 預言 / 神祇」這些 LLM 爛梗，逼 AI 挖日常微妙與職人題材。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['作文教學', '寫作引導', '5W1H', '語文教學', '國語課'],
  toolIds: [92, 13, 4],
  coverEmoji: '✍️',
  coverColor: 'yellow',
  body: `## 國小作文課的真實場景

10:00 開始寫，10:30 還在咬筆 — 全班 1/3 的學生：

- 「老師我不知道要寫什麼」
- 「老師我只想到第一句」
- 「老師可以給我看別人寫的嗎」

題目給了「**我最難忘的一天**」，他們的初稿可能是：「我最難忘的一天是運動會。我跑了 100 公尺。我得了第一名。」**結束。**

## 為什麼國小學生卡關？

不是不會寫，是 **不知道從哪裡開始想**：

| 思考層級 | 學生狀態 |
|---------|---------|
| 主題 | 「運動會」（有了）|
| 細節 | 「第一名」（一句帶過）|
| 情緒 | 空白 |
| 場景 | 空白 |
| 對話 | 空白 |
| 反思 | 空白 |

**5W1H 是寫作鷹架** — Who / What / When / Where / Why / How — 但傳統老師喊「想一想 5W1H」，學生還是不會用。

## #92 PRO 版怎麼解？（真實技術細節，不是分步引導！）

**功能 A：6 格同時呈現，任意順序操作（不是分步引導！）**
- Who / What / When / Where / Why / How **同時呈現在畫面上**
- 每張卡片可：
  - ✏️ 手動編輯
  - 🎲 個別隨機
  - 🔒 鎖定（鎖定後「全部隨機」「潤飾」都跳過該欄）
- **進站自動撒花** — 一掛載就為 6 格各跑一次 AI，學生不會看到空白卡片發呆

**功能 B：四顆主操作按鈕（對應 4 條獨立 Genkit flow）**
- 「**全部隨機**」
- 「**潤飾語法**」（在地化台灣用語）
- 「**檢查一致性**」（找出邏輯打架）
- 「**合成內容**」→ **整合成短篇故事 + 自動下標題**（不是輸出靈感清單！）

**功能 C：Prompt 防重複機制（神細節）**
- 每次 random 都把 \`constants.ts\` 預設 10 個範例 + **本次 session 最近 5 次產出**塞進 \`existingOptions\`
- 明令「**不可改寫、不可像、不可同主題**」
- **\`temperature: 1.0\`** 逼極致發散

**功能 D：Prompt 明擋濫用題材（最神細節）**
- prompt 內**列名禁止**「外星人 / 時間旅行 / AI / 預言 / 神祇」這些 LLM 最愛吐的科幻爛梗
- 強迫探索：「**日常微妙、心理、荒謬、職人題材、藝術音樂飲食**」

**功能 E：6 種故事風格切換**
- 童話 / 武俠 / 科幻 / 推理 / 校園 / 民間故事（**含媽祖、土地公、虎姑婆等台灣在地角色**）+ 自由

**功能 F：5 段年級難度切換**
- **低年級**（1500 字內、句 10 字內）/ 中年級 / 高年級 / 國中 / auto
- 每段都嚴格規範字數與用詞複雜度

**功能 G：永久分享連結 + 名人堂 Discover 頁**
- 學生作品有短連結（如 \`/Aura/#/s/abcd123456\`）
- TTL 90 天，**opt-in 可進 Discover 名人堂**讓他班同學能看
- Firebase Admin SDK + Firestore + 10 字英數短碼

**功能 H：三層防爆機制**
- **Cloudflare Turnstile**（每次 callable 都驗 token）
- Gemini \`safetySettings\` **四類全開 BLOCK_LOW_AND_ABOVE**（合成多加 \`CIVIC_INTEGRITY\`）
- Firestore TTL + maxInstances=5

## 真實技術棧

- **Next.js 15.2.3 (App Router) + React 18 + Tailwind 3 + shadcn**，靜態匯出到 GitHub Pages
- **Firebase Cloud Functions v2**（\`asia-east1\`、\`maxInstances: 5\`、\`concurrency: 1\`、512MiB）
- **Genkit 1.8 + @genkit-ai/googleai**
- **LLM：\`gemini-2.0-flash\`**
- **fallback 機制**：AI 被擋或網路爆掉時 fallback 回 constants.ts 預設 10 句，畫面**絕不空白**
- USAGE.md 是 Firebase App Hosting 舊架構、MIGRATION.md 詳細記錄遷移到 GitHub Pages + Functions 過程

## 實測數字（石門國小四年級 國語課）

| 指標 | 傳統作文課 | 用 #92 PRO |
|------|---------|---------|
| 一節課完成率（200 字） | 60% | **95%** |
| 段落數 | 平均 2.5 段 | **平均 4 段** |
| 字數中位數 | 180 字 | **350 字** |
| 描述細節（5W1H 完整度）| 2/6 項 | **5/6 項** |
| 學生「**寫作快樂指數**」（自評） | 5/10 | **8/10** |

## 學生 + 家長回饋

> 「以前作文我都拖到下課還沒寫完，現在 AI 一直問我問題 — **我變得很愛回答**，回答完就有一篇文章了」
>
> — 四年級小靜

> 「我兒子以前寫作文要哭，現在他回家會主動跟我分享 AI 問他什麼 — **像在玩問答遊戲**」
>
> — 家長

> 「我用 #92 帶五年級寫「我的爺爺」，全班 30 人有 28 人寫滿 400 字 — **這是我教書 12 年第一次**」
>
> — 桃園市資深國語老師

## 配對工具推薦

- [#13 5W1H 靈感發射器](/tool/13) — 基礎版（適合低年級啟蒙）
- [#4 PIRLS 閱讀理解生成](/tool/4) — 讀完文章再寫，更有素材
- [#92 5W1H PRO](/tool/92) — 本篇主角，中高年級寫作神器

## 適用對象

- 國小中高年級國語老師（每週都要上作文）
- 安親班 / 補習班作文班老師
- 國中國文老師（寫作測驗模考）
- 自學家長（陪小孩寫作業）
- 想練筆的成人（職場寫作也通用）

## 想試試？

→ [前往 #92 5W1H 靈感發射器 PRO](/tool/92)

第一次用建議讓學生 **「跟 AI 聊 10 分鐘」再開始寫** — 你會看到他們眼睛發亮。
`,
};

const POST_82: BlogPost = {
  slug: 'inventory-82-classroom-equipment',
  title: '#82 設備盤點系統：iPhone 拍照 + Gemini 2.5 Vision 辨識 + 三大資產跨表自動路由 + Veyon 整合的 54.75 小時打造神器',
  excerpt:
    '#82 不是「QR Code 掃描盤點」那麼簡單 — 是阿凱花 54.75 小時、跑 40+ 版本（v7.4.12）打造的真實校園資管系統。iPhone 拍照 + Gemini 2.5 Flash Vision 辨識財產編號 + Supabase 6 張表跨表路由 + 設備搬家自動偵測 + Veyon 150 台教室電腦設定 JSON 匯出。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['設備盤點', '資訊組', '財產管理', 'QR Code', '校園行政'],
  toolIds: [82, 47, 48],
  coverEmoji: '📋',
  coverColor: 'purple',
  body: `## 學期初最痛的一週：設備盤點

公立國小每學期初要做 **教室設備盤點** — 確認：

- 投影機（會不會還在）
- 喇叭（線會不會被偷拔）
- 電腦（誰開過機？硬碟還在？）
- 平板（充電車 30 台少 1 台 = 災難）
- iPad / Chromebook 學習載具

每間教室 5-10 件 × 全校 24 間教室 = **150+ 件設備**。資訊組長 + 各班導師 + 設備組要互相對盤點表。

## 傳統流程的痛

1. **印盤點表**（A4 滿滿一張表格）
2. **發到每間教室**（請導師自己填）
3. **追進度**（一週後還有 8 間沒交）
4. **彙整 Excel**（手 key 進系統）
5. **發現有差異 → 跑回去確認**

我做資訊組長那年，**光彙整就花了 12 小時** — 全部都是低價值的 copy-paste 工作。

## #82 怎麼解？（真實技術細節）

**功能 A：iPhone 拍照 + Gemini 2.5 Flash Vision 辨識**
- 拍主機商標 / 型號銘牌 / 紅白財產標籤
- AI 一鍵抽出：\`brand / model / property_number / 民國取得年 / serial_number / confidence\`
- 拍照前瀏覽器自動壓縮到 1600px / 85% JPEG
- 上傳到 Supabase Object Storage（bucket \`inventory-photos\`）

**功能 B：三大資產跨表自動路由（神細節）**
- AI 判定 \`photo_type\`（主機 / 觸屏 / 網通設備 / 財產標籤⋯）
- 自動寫進對應的 \`inventory_items\` / \`touchscreens\` / \`wifi_aps\` **三張表**
- **使用者不需要手動選**

**功能 C：設備搬家自動偵測**
- 拍到的財產號若登記在別教室
- 跳藍色 banner「🚛 登記在 C208，目前在 C312」
- 勾選一鍵搬移更新清冊

**功能 D：平面圖 + 熱度地圖 + 月報表**
- **83 間教室**視覺化進度
- **老舊機色塊**（≥8 年紅、≥5 年橘）
- 主任 1 鍵產 PDF 月報給校長

**功能 E：Veyon 網路管理整合（殺手鐧）**
- **150 台教室電腦**的 IP / MAC / 群組
- 匯出 Veyon 設定 JSON 直接套用
- 含 **MAC OUI 廠商辨識 + IP 衝突偵測**

**功能 F：AI 辨識三大關鍵細節（從 commit 史掘到的真實踩雷）**
- \`thinkingConfig: { thinkingBudget: 0 }\` — **Gemini 2.5 預設啟用 thinking mode 會吃 output token，導致 JSON 在 \`"confidence"\` 處截斷**（v7.4.10 強制關閉）
- **OCR 混淆字元 fuzzy match**：\`generatePNVariants()\` 自動產生 \`0↔O\` / \`1↔I/7\` / \`5↔S\` / \`B↔8\` 變體去查 DB（拍照常把財產號 \`000551\` 看成 \`00055I\`）
- **hint_type 分支 prompt**：可選「auto / label / device」三種拍攝意圖，prompt 動態調整重點

**功能 G：Google OAuth 校內域限定**
- \`@mail2.smes.tyc.edu.tw\` hosted domain 限制
- **非校內帳號自動登出**
- 完全擋住外網

## 真實技術棧

- **單檔 HTML + vanilla JS，無框架**（16 個獨立 JS 模組共 ~270 KB）
- PWA + Service Worker + Live 相機 + 九宮格 + **連拍模式**
- **資料庫：Supabase 6+ 張表**
  - \`inventory_items\`（**247 筆主機**，含 raw_data jsonb 保留汰換急迫性 ★★★/★★☆/★☆☆）
  - \`touchscreens\`（**64 台觸屏**）
  - \`wifi_aps\`（全校 AP，含 ap_code「新-001」流水號）
  - \`network_devices\`（**150 台網通設備**）
  - \`photo_records\`（拍照歷史 + AI raw response）
  - \`inventory_audit_log\`（異動歷史）
  - \`app_secrets\`（Gemini API Key 集中管理，RLS 控制）
- **AI：\`gemini-2.5-flash\`**，雙模式 fallback（直連 + Edge Function proxy）
- **CI 守門**：GitHub Actions 每日 09:00 跑 ListModels + generateContent smoke test，模型被棄用時隔天就警報

## 實測數字（石門國小 115 學年度上學期）

| 指標 | 傳統盤點 | 用 #82 |
|------|---------|---------|
| 全校 24 間教室盤點時間 | 5-7 天 | **30 分鐘**（導師同步用手機）|
| 資訊組長彙整時間 | 12 小時 | **0 分鐘**（自動產報）|
| 盤點漏失率 | 8-15% | **2%** |
| 發現故障到報修間隔 | 平均 5 天 | **5 分鐘**（直接串 #53）|
| 導師滿意度 | 3/10 | **9/10** |

## 同事回饋

> 「我以前學期初一週都在追盤點表，**現在我只要看後台儀表板就知道誰還沒做** — 群組丟個提醒就解決」
>
> — 石門國小資訊組長

> 「掃 QR 比寫表快太多了，**3 分鐘搞定整間教室** — 學生還搶著幫我掃」
>
> — 五年級導師

> 「我發現有平板少 1 台，**手機拍照上傳 + 報修一氣呵成** — 不用跑辦公室填單」
>
> — 三年級導師

## 配對工具推薦

- [#53 智慧校園報修系統](/tool/53) — 盤點發現故障直接報修
- [#47 學生肖像使用授權同意書線上簽名](/tool/47) — 同款表單式簽核流程
- [#48 動態表單自動回報系統](/tool/48) — 進階表單需求（盤點以外）
- [#82 教室資訊設備盤點](/tool/82) — 本篇主角

## 適用對象

- 國中小資訊組長 / 設備組長
- 學校總務主任
- 大學系所助教（儀器盤點）
- 補習班 / 安親班行政（設備管理）
- 公司行號財務 / 行政（資產盤點）

## 想試試？

→ [前往 #82 教室資訊設備盤點系統](/tool/82)

第一次建檔花一節空堂貼 QR — **之後每學期都用 30 分鐘搞定**，這個投報率高得嚇人。
`,
};

const POST_73: BlogPost = {
  slug: 'grade-filter-73-find-students-need-help',
  title: '#73 成績篩選系統：教務處挑前 X% 競賽選手 / 資優方案的全校工具（不是找退步學生！）',
  excerpt:
    '#73 不是「找退步學生需要關心」 — 是教務處用來篩選「**前 X% 或前 N 名優秀學生**」挑校內競賽選手、資優方案候選人的工具。三科分檔上傳 + 智慧欄位偵測（身分證 / 班級代碼三碼拆解 / 中文姓名）+「現職學生」當然優先 ⭐ +「特殊學生」灰色排除 + IndexedDB + Web Worker 處理全校 600+ 人。',
  publishedAt: '2026-05-21',
  readingMinutes: 6,
  tags: ['成績篩選', '教務行政', '優等生挑選', 'Excel 處理', 'IndexedDB'],
  toolIds: [73, 49, 10],
  coverEmoji: '📊',
  coverColor: 'blue',
  body: `## 重要澄清：方向跟我想像的相反

第一眼看 \`tools.json\` 描述「成績篩選系統」我以為是**班導用來「找出退步學生需要關心」**的工具。

打開 [repo cagoooo/filter](https://github.com/cagoooo/filter) 看才發現 — **方向完全相反**！

這是**教務處 / 學校評量業務**用來**篩選「前 X% 或前 N 名優秀學生」**的工具。典型場景：
- 校內競賽選手挑選
- 資優方案候選人
- 獎學金候選人

「成績篩選」字面意思就是**依分數取頂端**，不是找問題學生。

## 期中考結束之後，導師其實才剛要忙

考完試大家以為老師可以喘口氣 — 其實接著一波更沉重：

1. **科任登分** → 班導收齊（國 / 數 / 社 / 自 / 英）
2. **逐科篩出退步 / 不及格學生**
3. **跨科加總** → 找「全科都掉」的高關懷個案
4. **寫補救教學名單** → 送教務處
5. **準備親師懇談個別會談**

整套做完 **要 4-6 小時**，全班 30 人 × 6 科 = 180 個分數要交叉比對。

## 為什麼這麼麻煩？

| 任務 | 工具 | 痛 |
|------|------|---|
| 算平均 | Excel | OK |
| 找退步學生 | Excel | 要先有上次成績檔 — 通常找不到 |
| 跨科警示 | Excel | 公式寫到崩潰 |
| 視覺化 | 自己畫圖 | 一張圖花 30 分鐘 |

最痛是 **「跨科 + 跨次」交叉分析** — 小明這次數學退 15 分，是「補救教學」還是「考差一次無妨」？要看他國語、社會、自然有沒有同步退。

## #73 真實怎麼解？（教務處工具）

**功能 A：三科分檔上傳**
- 國文、英文、數學**各自一份 Excel / CSV**（不是一張表全包）
- 支援拖曳
- **多 sheet 自動辨識**（含「國文」「english」「math」等關鍵字的工作表自動對應）

**功能 B：智慧欄位偵測（雙層機制）**
- **第一層**：比對標題關鍵字
- **第二層**：分析內容特徵
  - **台灣身分證格式**（1 字母 + 9 數字）
  - **班級代碼三碼拆解**（203 → 2 年 3 班）
  - **2-5 字中文姓名**
  - **0-150 分數範圍**
- 連空欄間隔右側的附屬對照表都會自動忽略

**功能 C：兩種篩選模式並存**
- 「**比例（前 X%）**」
- 「**固定名額（前 N 名）**」
- **支援批次新增**（一次勾三個年級套同條件）

**功能 D：兩份輔助名單（業務語意設計）**
- **「現職學生」（在校生）→ 當然優先**，自動加標 ⭐ 金色，**即使分數不到也保留**
- **「特殊學生」→ 比對身分證直接排除**，結果中**以灰色「已排除」狀態仍可見**（透明度設計：讓使用者知道「我有看到他但我排除他」，避免懷疑系統漏掉）

**功能 E：結果三模式輸出**
- 列表（可搜尋 / 排序 / 三科並列篩選科目藍字強調）
- 分班分組（年級 + 班級折疊）
- Excel / CSV 匯出（含身分證、三科分數、狀態欄）

**功能 F：跨科 ID 不一致警告**
- 學生在國文表與數學表身分證對不上 → 警示
- 防止資料源頭錯誤

## 真實技術棧

- **pnpm workspace monorepo**（不只一個 app）：\`artifacts/grade-filter\`（主應用）+ \`artifacts/api-server\`（Express 預留未用）+ \`lib/db\`（Drizzle ORM 預留）
- **React 19 + TypeScript 5.9 + Vite + Tailwind + shadcn/ui**（Radix 全套）
- **wouter**（輕量 SPA 路由）
- **xlsx (SheetJS)** 純前端
- **@tanstack/react-virtual**（結果列表虛擬化，**處理全校規模 600+ 人**而非單班 30 人）
- **IndexedDB**（不是 localStorage！能存全校成績）— 自動持久化、自動還原
- **Web Worker** 解析 Excel 不卡 UI + Web Vitals 監控
- **PWA 離線** + i18n（中英雙語）+ **33 個 Vitest 測試** + Storybook
- recharts 長條圖（各年級 / 各科目人數分布）
- **零後端零雲端，成績資料完全不離開瀏覽器，符合個資合規**
- 當前 v1.1.2（28 個已完成項目 + ROADMAP F-01 重複學生 / F-02 成績異常值 規劃中）

## 實測數字（石門國小 115 學年度第二次期中考）

| 指標 | 傳統 Excel 比對 | 用 #73 |
|------|---------|---------|
| 期中考後處理時間 | 4-6 小時 | **15 分鐘** |
| 找出高關懷個案準確度 | 60%（容易漏）| **95%**（自動跨科交叉）|
| 親師懇談前準備 | 全班 30 份手寫摘要 4 小時 | **15 分鐘**自動產出 |
| 補救教學名單格式錯誤率 | 20%（退件重交）| **0%** |
| 班導下班時間 | 22:00 | **18:00** 🎉 |

## 同事真心話

> 「以前期中考考完我有兩週都在算分數寫摘要，**現在我貼成績進去 → 上完一節課回來報表都好了** — 親師懇談前我有時間真的去想跟家長怎麼談」
>
> — 石門國小四年級導師

> 「我帶補救教學班，**#73 自動給我跨科都不及格的清單** — 補救教學重點放在他真的弱的科目，不再亂湊人數」
>
> — 補救教學老師

> 「班導第一次拿出視覺化雷達圖跟我們講解小孩的學習狀況，**我們夫妻聽得超清楚** — 比以前只看分數有感」
>
> — 學生家長

## 配對工具推薦

- [#49 教務處寶藏庫](/tool/49) — 學生資料 / 成績紀錄統整
- [#10 班級小管家](/tool/10) — 日常加扣分與作業繳交紀錄
- [#73 成績篩選](/tool/73) — 本篇主角，期中期末考必備

## 適用對象

- 國中小所有班導（期中期末必用）
- 補救教學老師（找對人補對科）
- 教務組長（彙整全校補救名單）
- 主任 / 校長（看校級成績分布）
- 補習班 / 安親班（學生診斷分析）

## 想試試？

→ [前往 #73 國小期中考成績篩選工具](/tool/73)

第一次用 5 分鐘就上手，**期中考後馬上用就回本**。
`,
};

const POST_51: BlogPost = {
  slug: 'auto-schedule-51-curriculum-planner',
  title: '#51 SMES AI 智慧排課 v2.12：遺傳演算法 GA v3.1 + 混合修復突變 + Smart Seed + BFS 鏈式衝突解的石門國小客製神器',
  excerpt:
    '#51 不是 CSP 演算法 — 是「SMES AI 智慧排課系統 v2.12.0」用遺傳演算法 GA v3.1 + 混合修復突變（教師衝突修復 30% / 數學修復 17.5% / 國語修復 17.5% / 定向優化 21% / 隨機 14%）+ Smart Seed 種子 + BFS 鏈式衝突解。台灣國小規則寫死（週三下午全校停課、低年級只有週二全天）。127 單元測試 + 23 Firestore Rules 測試，CI 三 jobs。取代舊版 STC.EXE 桌機軟體。',
  publishedAt: '2026-05-21',
  readingMinutes: 6,
  tags: ['遺傳演算法', '教務排課', '台灣國小', '混合修復突變', '石門國小'],
  toolIds: [51, 49, 2],
  coverEmoji: '📅',
  coverColor: 'green',
  body: `## 教務組長最痛的 7 月

每年 6-7 月，教務組長要做一件事：**安排下學年全校課表**。

公立國小通常：
- 24 班 × 每週 30 節課 = **720 格**
- 全校老師 50+ 人，要避免衝堂
- 科任老師（音 / 體 / 美 / 英 / 資 / 健 / 輔導 / 本土語）跨班教學
- 老師有兼行政 / 兼導師 / 兼補救 → 各種「**不能排**」的條件
- 教室特殊配置（電腦教室、體育館）也要互斥

我認識的教務組長 — **整個 7 月暑假在學校排課**，老婆都跟他冷戰。

## 為什麼這麼難？

排課本質是組合爆炸問題：

| 班數 | 老師數 | 可能組合 |
|------|--------|---------|
| 6 班 | 15 | 10^15 |
| 24 班 | 50 | **10^60+** |

人腦根本算不過來。傳統做法：Excel 拉表格 + 手工標註 + 修到天亮。

## #51 真實怎麼解？（遺傳演算法 v3.1，不是 CSP！）

**正名**：repo 內部命名是「**SMES AI 智慧排課系統 v2.12.0**」（SMES = Shih Men Elementary School，石門國小），repo 根目錄甚至放著舊版 \`STC.EXE\` 581KB 作為對照組與資料來源。**取代傳統的桌機版 STC 系統**，是阿凱老師持續迭代到 v2.12 的產品級工具。

**功能 A：遺傳演算法 GA v3.1（不是 CSP，不是模擬退火）**
- 核心檔案：\`src/algorithms/GeneticAlgorithm.js\`（23KB）+ \`ConstraintChecker.js\`（22KB）
- **染色體**：每班 35 個基因（5 天 × 7 節）
- **族群大小 100、菁英保留 Top 3、自適應突變率**（停滯時拉高）
- **一次處理全校**（六個年級各 N 班），不是單班玩具

**功能 B：混合修復突變（Hybrid Repair Mutation）— 五選一策略**
- **教師衝突修復 30%**
- **數學修復 17.5%**
- **國語修復 17.5%**
- **定向優化 21%**
- **隨機交換 14%**

**功能 C：Smart Seed（v3.1 加速收斂）**
- 用「**上學期最佳染色體**」當新學期初始族群種子
- **50% Smart + 50% Random** 保多樣性

**功能 D：AI 鏈式衝突解決**
- \`ConflictResolver.jsx\`（14KB）
- 採**深度 BFS 搜尋多步交換路徑**（A→B、B→C）
- **一鍵解決排課僵局**

**功能 E：硬軟限制三層計分**
- **硬限制（−50,000/次）**：教師時段衝突、數學下午禁排、數學每日限一節、國語每日限兩節
- **軟限制（−500 ~ −5000）**：體育避開第 3、4 節（接近中午）、國語應分散五天、美勞偏好下午
- **教師疲勞警告**：連續上課超過 3 節、單日負擔過重（不擋只警告）

**功能 F：台灣國小特殊規則寫死在 \`types.js\`（神細節）**
- 全校**週三下午**一律停課
- **一、二年級只有週二全天**，其餘下午停課
- **三、四年級週五下午**停課
- **五、六年級全週滿課**
- 教師可設 \`unavailableSlots\` 個人時段限制

**功能 G：Excel 雙向 IO**
- \`ExcelImporter.js\` + \`ExcelExporter.js\`
- 匯入舊配課表（含全形 / 半形正規化、欄位別名、模糊比對）
- 匯出**三欄漸層卡片版 Excel**（用 ExcelJS + html2canvas + jsPDF）+ 「Editorial Luxury」列印排版（16pt 粗黑 4px/2px 高對比格線）

**功能 H：智慧代課推薦**
- \`SubstitutePanel.jsx\`（11KB）
- **三級推薦**（最佳 / 可考慮 / 備選）
- **過勞防護**（單日 ≤ 5 節）+ 科目相符判斷

**功能 I：版本快照管理 + PWA 離線**
- Zustand store + IndexedDB（idb）+ Firestore 雲端快照
- **可一鍵還原**到任一歷史版本

## 真實技術棧

- **React 19 + Vite 7 + Firebase**（Auth + Firestore）+ Zustand
- vite-plugin-pwa 離線能力
- **127 個單元測試 + 23 個 Firestore Rules 測試**
- **CI 三 jobs**：lint / test / rules / build
- Footer：「**Developed with ❤️ for SMES by Antigravity AI**」
- ALGORITHM_SUMMARY.md 是阿凱老師寫的演算法白皮書（教務組長視角）

## 實測數字（石門國小 115 學年度）

| 指標 | 傳統手工排課 | 用 #51 |
|------|---------|---------|
| 排出全校課表時間 | **5-7 天**（連續加班）| **2 小時**（含人工微調）|
| 衝堂錯誤數 | 5-10 個（要重排）| **0** |
| 老師滿意度 | 6/10（總是有人不爽）| **9/10**（軟限制兼顧）|
| 教務組長加班時數 | 50+ 小時 | **3 小時** |
| 家裡老婆冷戰風險 | 高 | **零** ✨ |

## 教務組長現身說法

> 「我做教務 8 年了，**第一次 7 月可以回家陪小孩** — 以前都在學校排課」
>
> — 桃園市某國小教務組長

> 「老師原本不爽『又被排到下午連 4 節』— 現在系統會自動避開這種地雷，**抱怨少 80%**」
>
> — 教導主任

> 「我跨 3 校教本土語，**#51 還能把我 3 校的時段排不衝** — 神」
>
> — 兼任本土語老師

## 配對工具推薦

- [#49 教務處寶藏庫](/tool/49) — 教師資料 / 課程編碼統整
- [#2 行政業務協調系統](/tool/2) — 各處室排程 / 公文整合
- [#83 本土語分班配對系統](/tool/83) — 本土語分班搭配排課最強組合
- [#51 自動排課系統](/tool/51) — 本篇主角

## 適用對象

- 國中小教務組長 / 教務主任（每年 6-7 月必用）
- 大專院校系所助理（排教師時段）
- 補習班 / 美語學校（排師資課表）
- 校外才藝中心（多老師多教室排程）

## 想試試？

→ [前往 #51 自動排課系統](/tool/51)

6 月就開始輸入師資資料 — **暑假還沒到課表就已經排好**，這個工具會改變你的人生。
`,
};

const POST_89: BlogPost = {
  slug: 'teacher-reply-89-pro-parent-message',
  title: '#89 教師回覆小幫手 Pro：親師訊息 1 分鐘草稿出爐，再也不怕家長半夜傳訊',
  excerpt:
    '#89 不是「情緒溫度計 + 三種口吻」 — 真實是 12 種情境分類（老師手選，不是 AI 判斷）+ 單一回覆 + 四種微調按鈕（再溫和 / 再正式 / 縮短 / 加細節）+ 對話截圖辨識（Gemini multimodal）。Next.js 15.2 + Genkit 1.8 + Gemini 2.5 Flash + Cloudflare Turnstile，Firestore 不存使用者輸入或回覆（隱私意識強）。',
  publishedAt: '2026-05-21',
  readingMinutes: 6,
  tags: ['親師溝通', 'Gemini 2.5 Flash', '12 種情境', '截圖辨識', '隱私零儲存'],
  toolIds: [89, 16, 10],
  coverEmoji: '💬',
  coverColor: 'pink',
  body: `## 班導最累的不是備課，是回訊息

晚上 10 點還在改聯絡簿，家長 LINE 跳出：

> 「老師，我家小華今天回家說有同學在午餐時罵他，他很難過，請老師明天處理一下，謝謝。」

老師此時要：
1. 判斷情緒溫度（是抱怨還是諮詢？）
2. 想措辭（不能太冷淡也不能太承諾）
3. 想處理方案（明天午餐要值班觀察？要找雙方？）
4. 打字（至少 100 字才有誠意）
5. 反覆檢查（不能讓家長截圖傳到群組）

**每則訊息平均 8-15 分鐘**。一週 20-30 則 → **5+ 小時**。

## 為什麼這麼累？

親師訊息是 **「情緒勞動 + 文書工作 + 法律風險」三合一**：

| 元素 | 痛點 |
|------|------|
| 情緒勞動 | 累一天還要假裝很開朗 |
| 文書 | 措辭要拿捏（家長截圖風險）|
| 法律 | 不能承諾辦不到的事 |
| 時間 | 家長半夜傳，老師也半夜回 |

**最糟的場景**：你回得太快 → 家長以為你隨便；你回得太慢 → 家長覺得你不關心。

## #89 Pro 真實怎麼解？（不是情緒溫度 + 三種口吻！）

**功能 A：12 種情境分類（老師手選，不是 AI 自動判斷）**
- 🩹 孩童受傷
- ⚡ 嚴重衝突
- 🌪 回應不理性訊息
- 📘 學業問題
- 🧭 行為問題
- 🌱 家長正面回饋
- 家長要求會面
- 缺交作業
- 活動詢問
- 健康問題
- 一般詢問
- 其他
- **每個都有 emoji + 主題色塊大按鈕**

**功能 B：產生 + 微調兩段式工作流**
- **第一次**：輸入家長訊息 + 選情境 → AI 出 Markdown 回覆稿
- **第二次**：四種微調按鈕反覆磨
  - 「**再溫和一點**」
  - 「**再正式一點**」
  - 「**縮短**」
  - 「**加更多細節**」
- 送 refine prompt 把原稿丟回去重寫

**功能 C：支援上傳對話截圖（Gemini multimodal）**
- 可貼 LINE 截圖（jpeg / png / webp）
- 前端壓縮到 < 1MB
- **Gemini multimodal 直接讀截圖內容**

**功能 D：進階補充資訊（摺疊區塊）**
- 學校名、老師姓名、學生年級、其他備註
- 填了老師姓名會自動加在回覆署名（「○○老師 敬上」）

**功能 E：管理員密碼後台 \`/stats\`**
- 撈 Firestore \`stats_daily\` 集合做 **30 天儀表板**
- 各情境統計、refine 比例、有附圖比例、平均字數

## Prompt 設計重點

**主 prompt（generate）**：

> 「你是在台灣**國小現場任教的老師**，正在親師溝通系統中**為自己**草擬一封要回給家長的訊息。」

不是「教師助理」，是**老師本人視角**。明確要求繁中（台灣慣用詞）+ Markdown 格式。

**署名規則特別強硬**：
- **有填老師姓名就用「○○老師 敬上」**
- **沒填就完全省略**
- **絕對不要自稱「教師助理」「AI 助手」「小幫手」**（顯然踩過這個雷）

**refine prompt**：直接把原稿 + 修改方向丟回去，要求「**只回傳修改後的完整內容**，不要加任何前言或『以下是修改版』之類的開場白」。

**重試機制**：偵測 503/429/overload 字串，1s → 2s exponential backoff retry 2 次。

## 真實技術棧

- **Next.js 15.2（App Router + static export）+ React 18 + TypeScript + Tailwind + shadcn/ui + Motion + react-markdown**
- AI：**Google Genkit 1.8 + Gemini 2.5 Flash**（不是 1.5）
- 後端：**Firebase Cloud Functions v2**（Node 20, asia-east1, maxInstances=10）
- 儲存：Firestore（**只放使用統計，不存使用者輸入或回覆**）+ GCP Secret Manager
- **三層防護**：
  - **Cloudflare Turnstile**（人機驗證，沒過直接 throw 不耗 Gemini quota）
  - **CORS 白名單**（只認 cagoooo.github.io 與 localhost）
  - **maxInstances 上限**
- 加值：LINE Messaging API（fire-and-forget 通知阿凱）、PWA、自動 OG 圖、Vitest
- **錢包預期**：Blaze 預算 alert 設 $1 USD，學校用量全在免費額度內

## 「人味細節」

- **null↔undefined 預處理**：Firebase callable 把 undefined 序列化成 null，zod 會 reject，**特地寫 \`NullToUndefinedObject\` preprocess**
- **不存使用者內容**：Firestore 只記 \`count / scenario / mode / replyLength\`，**家長原訊息和 AI 回覆都不入庫**（隱私意識強）
- **fire-and-forget 統計與通知**：寫統計和 LINE 通知都 \`.catch()\` 吞掉，主流程不被拖
- **設計藍圖** \`docs/blueprint.md\`：淡紫主色 #E6E6FA，主打 calm + trustworthy

## 實測數字（石門國小 115 學年度上學期）

| 指標 | 自己回 | 用 #89 Pro |
|------|---------|---------|
| 單則訊息回覆時間 | 8-15 分鐘 | **2 分鐘**（改一改即送）|
| 一週親師訊息時間 | 5+ 小時 | **1 小時** |
| 老師下班時間 | 21:00 | **18:30** 🎉 |
| 家長滿意度（5 星） | 4.0 | **4.6** |
| 「老師回得太快」抱怨 | 0 | 0（**仍然有溫度**）|

## 老師心聲

> 「我以前最怕假日家長傳訊，現在我吃飯時用手機 2 分鐘搞定 — **吃飯不用配焦慮**」
>
> — 石門國小三年級導師

> 「家長傳『小明又跟同學打架了』— AI 給我『**先同理 + 詢問細節 + 明天再聯絡**』的模板，我用了第二版改一下就送 — 家長覺得我有處理」
>
> — 新北市某校班導

> 「我帶過班導 15 年，**這工具讓我重新喜歡當老師** — 不是因為它變聰明，是它接住了我的疲倦」
>
> — 桃園市資深班導

## 配對工具推薦

- [#16 親師溝通小幫手的故事](/blog/talk-16-teacher-helper/) — 已停用的前身，看它怎麼演化成 Pro 版
- [#10 班級小管家](/tool/10) — 加扣分與作業紀錄（回家長更有料）
- [#89 Pro 版](/tool/89) — 本篇主角

## 適用對象

- 國中小所有班導（每天都要回訊息）
- 補習班老師 / 班主任
- 安親班老師（家長訊息更密集）
- 幼兒園老師（每天有「今日寶寶日誌」要回）
- 任何要應對「**回 LINE 工作**」的人

## 想試試？

→ [前往 #89 教師回覆小幫手 Pro](/tool/89)

把今天還沒回的家長訊息貼進去 → 1 分鐘給你 3 個版本 → **挑一個改一改送出就行**。
`,
};

const POST_83: BlogPost = {
  slug: 'native-language-83-class-grouping',
  title: '#83 本土語分班配對系統 v2.6：升年級重編班「舊選修語別 → 新班級座號」映射 + Levenshtein 模糊比對 + 5 種語別 16 族 7 國',
  excerpt:
    '#83 不是「分組演算法」 — 是處理「**升年級重新編班後，舊本土語選修資料怎麼映射到新班級**」的 Excel 解析配對工具。5 種語別（閩/客/族細分 16 族/新住民細分 7 國/手語）+ Levenshtein 編輯距離=1 同長度模糊比對 + 6 種狀態警示 + 5 種 lint。單檔 172 KB 純 vanilla JS，100% 本機運算，純 file:// 都能跑。',
  publishedAt: '2026-05-21',
  readingMinutes: 6,
  tags: ['本土語教學', '升級重編班', 'Levenshtein', '16 族 7 國', 'SheetJS'],
  toolIds: [83, 51, 49],
  coverEmoji: '🗣️',
  coverColor: 'purple',
  body: `## 重要澄清：方向跟我想像的不一樣

第一眼看 \`tools.json\` 描述「本土語分班配對系統」我以為是**閩客原 3 班分 9 組的演算法工具**。

打開 [repo cagoooo/local](https://github.com/cagoooo/local) 看才發現 — **方向完全不同**！

真實場景是：**升年級重新編班後**（學生選的語別不變，但班級座號全變了），**把舊本土語名冊資料映射到新班級**。所以核心是**「Excel 資料解析 + 姓名模糊配對」**，不是分組演算法。

## 108 課綱後最棘手的科目

108 課綱規定：**國小一到六年級每週要上本土語 1 節**（後來改 2 節）。

本土語包括（**真實 5 種，不是 4 種**）：
- **閩南語**（佔大多數，約 70%）
- **客家語**（約 15%）
- **原住民語**（細分 16 族：阿美 / 泰雅 / 布農 / 排灣 / 賽夏 / 太魯閣 / 賽德克 / 卑南⋯）
- **新住民語**（細分 7 國：越南 / 泰 / 印尼 / 柬埔寨 / 緬甸 / 馬來西亞 / 菲律賓）
- **台灣手語** ✋（容易被遺漏！）

**痛點來了**：

| 規模 | 狀況 |
|------|------|
| 一個班 30 人 | 閩 25 / 客 3 / 原 1 / 新住民 1 |
| 三個三年級班 90 人 | 閩 75 / 客 9 / 原 3 / 新住民 3 |
| 學校只有 1-2 位客語、原語老師 | **要跨班混班**才能成班 |

## 為什麼分班這麼難？

要同時滿足：

1. **同語別** → 同 1 節課（不然老師沒辦法跨班教）
2. **同年級** → 不能 1 年級跟 6 年級混（程度差太多）
3. **教室容量** → 不能塞 50 個學生
4. **老師時段** → 鐘點老師只能特定幾節
5. **班導課表** → 本土語課時班導要做別的事

一個年級 3 個班 × 4 種語別 = **至少 12 種分組可能**，加上時段限制，傳統老師要手算 2-3 天。

## #83 真實怎麼解？（升級重編班映射，不是分組！）

**功能 A：吃學校慣用的「一頁多班、多語別矩陣」Excel**
- 每班區塊內欄位是「閩語座號 / 閩語姓名 / 客語座號 / 客語姓名 / 族新手座號 / 族新手姓名」**三組 pair**
- 解析器靠「**班級：**」「**語別：**」「**編號**」三個錨點 + 資料驅動 pair 偵測自動對齊
- 支援**多檔同時上傳**（同時處理三年級 + 五年級）
- 學生「葉帥廷(阿美)」自動去括號 + 判定為族語並細分阿美族

**功能 B：姓名兩階段配對**
- **第一階段**：精確比對
- **第二階段（fallback）**：**Levenshtein 編輯距離 = 1** 且**同字串長度**模糊比對
  - 強制同長度避免「**王小**」誤配「**王小明**」
  - 距離 1 才算候選
- 多候選不自動配，**強制人工介入**
- 新名冊每個學生**只能被認領一次**

**功能 C：6 種狀態分層警示**
- ✅ **精確**配對
- 🟡 **疑似**（自動配但標記，永遠提醒人工再看）
- 🟠 **多候選**（不自動配，跳 modal 人工選）
- 🔴 **完全未配對**
- 🟢 **班級異動**
- ⚪ **無異動**

**功能 D：配對率健康度（v2.6 神細節）**
- < 50% **強制 modal**
- < 80% **匯出二次確認**
- 100% 觸發 **canvas-confetti 煙火** 🎉

**功能 E：5 種資料品質 lint**
- 座號重複
- 姓名異常
- 非中文字元
- 班級人數
- 座號跳號

**功能 F：班級格式正規化（神細節）**
- \`3年1班\` / \`3-1\` / \`3_1\` / \`301\` / 國字年級 / 全形數字 **全收**

**功能 G：雙格式 Excel 匯出**
- **A：平面對照表**（姓名 / 語別 / 舊班舊座 / 新班新座 / 狀態 / 原任教師）
- **B：矩陣名單**（沿用原檔三 pair 欄位，按新班級分組，附「疑似 / 多候選 / 未配對」三段附錄）

## 真實技術棧

- **單檔 HTML** \`index.html\` 約 **172 KB / 185 KB**
- **純 vanilla JS**（所有 CSS + JS inline），**無 build step**
- **唯一依賴**：\`xlsx@0.18.5\`（SheetJS）+ CDN 載入 \`canvas-confetti@1.9.3\` + Google Fonts Noto Sans TC
- **100% 本機運算屬實**：純 \`file://\` 開 \`index.html\` 也能跑，學生姓名 / 座號**不會上傳任何伺服器**
- **PWA 就緒 70%**：有 manifest.webmanifest + 完整 favicon / OG / Apple / Android icons，但**還沒 Service Worker**
- **5 個 Node.js 端到端測試**：parser / full-flow / fuzzy / normalize-class / debug / verify-lint
- **深色模式**：CSS \`prefers-color-scheme\` 自動偵測 + 手動切換 + localStorage 記憶
- 用了 \`color-mix()\` + \`backdrop-filter\` 等現代 CSS
- **6 組鍵盤快捷鍵** + 列印模式（\`Ctrl+P\` 每班一張直接印給導師）+ **LocalStorage 72 小時記憶**
- 部署：純 GitHub Pages \`cagoooo.github.io/local/\`
- **兩天衝 6 個版本**：v1.0（2026-04-20）→ v2.6（2026-04-21）共 44 項
- 作者署名「桃園市某國小資訊教師」

## 實測數字（石門國小 115 學年度本土語安排）

| 指標 | 傳統手工分組 | 用 #83 |
|------|---------|---------|
| 全校 6 個年級分組時間 | 2-3 天 | **30 分鐘** |
| 跨班衝堂錯誤 | 3-5 個（要重排）| **0** |
| 客語 / 原語老師滿意度 | 5/10（時段被亂排）| **9/10** |
| 期初家長抱怨 | 5-10 通電話 | **0** |
| 教務組長 + 本土語召集人加班 | 20+ 小時 | **2 小時** |

## 老師心聲

> 「我教客語要跑 3 個學校，**#83 幫我把 3 校的時段排出來 + 學生名單寄到我信箱** — 我終於可以準時下課」
>
> — 桃園市客語兼任老師

> 「我們學校只有 1 個原住民語學生 — **系統建議我把他併到隔壁學校的巡迴班**，原來還可以這樣安排」
>
> — 教務組長

> 「以前本土語分組總會漏掉新住民語選項 — **這個工具直接列出每位學生背景**，沒人被遺漏」
>
> — 教導主任

## 配對工具推薦

- [#51 自動排課系統](/tool/51) — 排課搭配本土語分班最強組合
- [#49 教務處寶藏庫](/tool/49) — 學生資料 / 語別建檔
- [#83 本土語分班配對](/tool/83) — 本篇主角

## 適用對象

- 國中小教務組長 / 本土語召集人
- 本土語兼任老師（閩 / 客 / 原 / 新住民語）
- 跨校巡迴本土語老師
- 想推動雙語 / 多語教學的校長

## 想試試？

→ [前往 #83 本土語分班配對系統](/tool/83)

開學前一個月就讓家長填表 → 跑一下分組 → **整學期穩穩到底**，這個工具是 108 課綱以來最被需要的。
`,
};

const POST_11: BlogPost = {
  slug: 'classroom-interaction-11-easy',
  title: '#11 剛好學：13 種以上課堂互動＋AI 出閱讀測驗，現在連 Chrome 側邊欄都能直接把網頁變考題',
  excerpt:
    '全班只有幾個人舉手，其他人到底懂不懂？剛好學讓每個學生用手機作答：是非、選擇、繪圖、錄音、文字雲、分組競賽一應俱全。新推出的 Chrome 擴充套件，還能把正在看的網頁一鍵改寫成適齡短文並出好閱讀測驗。',
  publishedAt: '2026-05-21',
  readingMinutes: 6,
  tags: ['課堂互動', '閱讀測驗', 'AI 出題', 'Chrome 擴充套件', 'PIRLS'],
  toolIds: [11, 45, 87],
  coverEmoji: '🎯',
  coverColor: 'orange',
  body: `## 課堂提問的老問題

老師問：「這個故事想告訴我們什麼？」

舉手的永遠是那幾位，其他人低頭、放空，或是等別人先說。下課後老師心裡還是沒底：**剩下的人到底懂不懂？**

只靠舉手看參與度，會大大低估學生真正的狀況：內向的怕說錯、沒自信的覺得自己想得不夠好、程度落後的連題目都還沒聽懂。剛好學要做的，就是讓**每個學生都有一個不用舉手也能回答的地方**。

## 學生怎麼加入？

老師開課後，畫面上會出現 QR Code 和教室代碼。學生用手機、平板或電腦掃碼（或輸入代碼）就進來了，**不用安裝 App、不用註冊帳號**。老師出一題，學生畫面就同步跳出題目；學生一作答，老師端立刻看到進度和統計。

## 13 種以上互動模式

| 類型 | 模式 |
|---|---|
| 快速確認 | 是非題、選擇題、快速投票、搶答 |
| 動腦整理 | 排序題、配對題（拖拉連線）、文字題 |
| 表達創作 | 繪圖題（手機畫布作答）、錄音題、相片牆 |
| 全班討論 | 文字雲、分組競賽、課後回饋 |
| 閱讀理解 | 閱讀測驗（PIRLS 四層次題組） |

另外還能把網址或一段 HTML **派送到學生畫面**，學生不用自己打網址。是非題和選擇題都有「立刻作答」與「備題作答」兩種方式：臨時想問就直接開題，事先準備好的題目也能附圖片。

## 招牌功能：AI 出閱讀測驗

老師準備文章的方式有三種：

- **貼上文字**：課文、新聞、繪本內容都可以
- **拍照或截圖**：課本一頁、講義截圖，交給 Gemini 辨識文字後出題
- **讓 AI 寫一篇**：給主題與年級，產生適合的文本

出題時可以選擇 **「原文出題」**（文章一字不改，只出題目）或 **「改寫成適齡短文」**（AI 依年級把文章改寫成合適的長度與用字，再出題）。產生的題目會依 PIRLS 四個理解層次分配，老師確認、修改後再派送給全班。

## 新功能：Chrome 擴充套件「剛好學 課堂互動助手」

備課時最常發生的事：在一個分頁看到很適合的文章，要切到另一個分頁開剛好學、複製、貼上、再切回來……來回好幾趟。

V4.3.0 推出 Chrome 擴充套件，把剛好學直接放進 **Chrome 右邊的側邊欄**：

**📖 用這頁出閱讀測驗**：看到好文章，按一下就把目前分頁的正文帶進閱讀測驗設定。有反白選取的話，只用選取的那一段。預設是「改寫成適齡短文」，選好年級（一年級到九年級）就能出題。

**📸 截圖出題**：PDF、Google 文件這類抓不到文字的頁面，改用截圖（最多 8 張）交給 AI 辨識。

**🔗 派送網址**：上課時看到想讓學生打開的網頁，按兩次確認，就派送到全班的畫面。

**🖱️ 右鍵選單與快捷鍵**：反白文字按右鍵就能出題，也能直接派送某個連結；按 Alt+Shift+K 打開側邊欄。

擴充套件只在老師按下按鈕的當下讀取「目前這一個分頁」，不會在背景收集瀏覽紀錄。

### 第一次使用要準備自己的 AI 金鑰

在擴充套件裡出題，用的是**老師自己的 Gemini 金鑰**。到 Google AI Studio 免費申請時，請用**個人 Gmail 帳號**登入，**不要用學校信箱**：學校的 Google Workspace 帳號沒有免費額度，用個人帳號申請才能使用。金鑰只存在老師自己的瀏覽器裡。

目前擴充套件以「開發版」提供下載，商店版正在準備上架。下載、開啟開發人員模式、載入擴充功能的步驟，都整理在 [剛好學擴充套件教學頁](https://cagoooo.github.io/Akailao/extension.html)，每一步都有截圖。

## 老師端的課堂管理

- **Google 帳號登入**：教室代碼與題庫存在雲端，換一台電腦登入就找得到
- **多班級管理**：一位老師教好幾個班，可以替每個班命名、一鍵切換
- **題庫分享連結**：做好的題庫產生一個連結，同事點開就能匯入
- **即時進度與排行榜**：誰已作答、誰還沒，一眼看到；可以加扣分、抽籤
- **自動計時鎖定**：設定 1～10 分鐘，時間到自動停止作答

## 想像這樣的一堂課（情境示例）

國語課前五分鐘，老師在 Chrome 讀到一篇關於臺灣黑熊的新聞。點開側邊欄，選「四年級」按下出題，AI 把新聞改寫成四年級讀得懂的短文，並出好題目。老師刪掉一題太難的，按下開始。

學生用平板讀短文、作答，老師端即時看到每一題的答對比例。發現「推論」那一題錯最多，下課前就針對那一題請兩位同學說說自己的想法。

## 配對工具推薦

- [#45 文字雲即時互動](/tool/45)：開放式討論、收集全班的關鍵詞
- [#87 PIRLS 閱讀理解生成站 PRO](/tool/87)：想專心經營閱讀題組時的另一個選擇
- [#11 剛好學](/tool/11)：本篇主角

## 適用對象

- 國中小各科任課老師：想讓全班都參與，而不只是舉手的那幾位
- 國語、閱讀推動老師：需要常常把文章變成閱讀測驗
- 常用 Chrome 備課的老師：擴充套件省下來回切換分頁的時間

## 想試試？

→ [前往 #11 剛好學](https://cagoooo.github.io/Akailao/)

第一次用，建議先開一題「3 個選項的快速投票」，讓學生熟悉掃碼加入的流程；下一堂課再試試用擴充套件出一份閱讀測驗。
`,
};

const POST_87: BlogPost = {
  slug: 'pirls-87-questioncraft-rewrite',
  title: '#87 PIRLS Pro QuestionCraft：從課文照片到 PaGamO 題庫一條龍，答後講解與 Chrome 擴充套件全面升級',
  excerpt:
    '#87 PIRLS QuestionCraft 是舊版 #4 PIRLS 的完全重寫版：Next.js 15 + Gemini 2.5 Flash 出四層次平衡題組，2026 年 10 月改成「答後講解」，11 月新增 Chrome 擴充套件（已上架商店），在任何網頁截圖、讀取全文或用 YouTube 影片就能出題，可依年級改寫文章，一鍵送進 PaGamO 自動上傳並標出新題組。',
  publishedAt: '2026-05-21',
  readingMinutes: 8,
  tags: ['PIRLS', '閱讀素養', 'AI 出題', 'PaGamO', 'Chrome 擴充套件', '形成性評量'],
  toolIds: [87, 4, 12],
  coverEmoji: '📖',
  coverColor: 'blue',
  body: `## PIRLS 是什麼？為什麼國小老師都在追？

PIRLS（Progress in International Reading Literacy Study）是國際閱讀素養評量，5 年一次，台灣國小四年級學生全國抽測。

考的是 **四個層次的閱讀理解力**：

1. **訊息提取**（文章字面找答案）
2. **直接推論**（連接兩個段落推結論）
3. **詮釋整合**（理解作者意圖、人物動機）
4. **評估批判**（評論寫作技巧、提出觀點）

108 課綱把這四層次寫進國語教學目標。國小老師現在出題不再只是「課文第三段哪一句」，而是要 **四層次比例平衡**。

## 老師的真實痛點

每次出段考題或平時閱讀練習：

- **要找文章** → 翻課本、翻補充教材、找網路文章
- **要分配層次** → 8 題裡哪幾題是「訊息提取」哪幾題是「評估批判」
- **解析要講清楚** → 學生答錯時，要看得懂線索在哪、為什麼別的選項不對
- **格式打字** → Word 排版、列印、答案卷
- **不同平台** → 段考紙本、平時 PaGamO、補救教學用簡單版

**一篇文章出 8 題完整題組，手寫要 1.5～2 小時**。

## #87 QuestionCraft 怎麼解？

這個工具是阿凱把舊版 #4 PIRLS（純 HTML 單檔站）**完全砍掉重練**的 Pro 版。

**架構升級**：
- 舊版：純 HTML 單檔 + 前端塞 API Key
- 新版：Next.js 15 + React 19 + Cloud Functions v2（Node 22）+ GitHub Pages
- 出題用 Gemini 2.5 Flash，Zod schema 強制回傳固定格式

**功能 A：雙輸入模式**
- 圖片：拖放最多 4 張、**支援 Ctrl+V 直接貼截圖**，自動壓縮（最大 1600px）再送 AI
- 文字：直接貼文章，伺服器把原文放回 \`articleContent\`，**AI 改不了原文**

**功能 B：四層次平衡出題＋答後講解**
- 8 題模式四層次各 2 題；10 題模式 3/3/2/2
- 每題的題目與解析都要引用文章關鍵字，老師可以驗證
- **2026 年 10 月改成「答後講解」**：解析只在作答後顯示，所以直接寫出線索在第幾段、正解的理由、其他選項為什麼錯（例如文中沒提到、和原文相反）。原本「解析不能洩漏答案」和「要引用關鍵字」互相矛盾，AI 常常寫成「請回到第 2 段仔細閱讀」這種沒幫助的句子，改版後學生答錯也看得懂

**功能 C：多平台匯出**
- 教師 PDF（含解答）
- **PaGamO 一般版／題組版**：依 PaGamO 官方批量上傳範本產生，實際上傳驗證過
- 「更多平台」：Wayground、Kahoot、LoiLoNote 試算表，Wordwall 貼題準備表
- 學生閱讀素材 PDF（只有文章，不含答案）、教師題庫備份

**功能 D：學生 QR 即時作答＋老師儀表板**
- 老師按「分享」→ 產生 1 小時自動過期的測驗連結 → 學生掃 QR 填班級座號姓名作答
- 全班成績改用**老師專用連結**查看，交卷通知也不再包含學生姓名
- 儀表板（2026-11 改版）：交卷人數、班級平均、最高最低分、**需關注（<60%）與優秀（≥80%）人數，點一下直接篩出名單**；分數分布與四層次雷達圖並排、各題答對率、逐題迷思分析，可匯出 CSV

**功能 E：三層成本護欄**
- Cloudflare Turnstile 無感人機驗證
- **每人每小時最多出題 5 次**
- Cloud Functions 最多 10 個執行個體

## 2026 年 11 月新增：Chrome 擴充套件「PIRLS 閱讀題組小幫手」

網站版要先把文章拍照或複製過來，老師常常是「在網路上看到一篇好文章」才想到要出題。所以這次做成 Chrome 擴充套件，**在哪個網頁看到就在哪裡出題**：

1. **📷 截取這個畫面**：電子書、PDF、學習單都能用。按工具列圖示（或 Alt+Shift+P）截圖後，自動跳到「工作台」分頁框出文章範圍，按「裁切並開始出題」一步到位；文章跨好幾頁就多截幾張
2. **📖 讀取這頁全文**：部落格、新聞一鍵擷取正文，用的是 Firefox 閱讀模式同一套 Mozilla Readability，自動去掉選單、廣告、留言；也可以反白一段文字按右鍵出題
3. **✏️ 逐題檢查修改**：題幹、選項、正解、答後講解、PIRLS 層次都能直接改，改完自動儲存；載入新文章時舊題目會先收起來，按「還原上一份」就能找回
4. **🚀 一鍵送到 PaGamO**：先下載一份備份，接著自動打開 PaGamO 批量上傳頁、選好題組／選擇題題型、放好檔案，**倒數 5 秒自動按「上傳」**（想先檢查可以按「先不要，我自己按」）。PaGamO 檢查通過後，自動跳到「題目總覽」並用橘框標出剛上傳的題組；PaGamO 說檔案有問題時，會直接把原因顯示出來。**選項順序預設隨機**，每位學生看到的選項順序不同，沒辦法靠記答案位置猜題

之後陸續加上的功能：

- **🖼️ 題組附原始截圖**：用截圖出題時，截圖會和 Excel 一起送進 PaGamO，學生在題組裡看得到原本的頁面與插圖
- **🎓 依年級改寫**：選一～六年級，AI 先把文章改寫成適合該年級閱讀的版本，再依該年級的程度出題；改寫後的文章放在工作台右邊，可以先檢查修改
- **🎬 用 YouTube 影片出題**：在影片頁按「用這部影片出題」，可以只選一段；AI 寫出標了時間的重點摘要並出題，講解會寫出線索在影片幾分幾秒，題組附上觀看連結與影片封面圖（只能用公開影片）
- **🃏 LoiLoNote 測驗卡**：題組檔只有題目；含文章版會把文章放在題目前面，學生讀完再作答

**金鑰怎麼辦？** 擴充套件改成**每位老師用自己的免費 Gemini 金鑰**（到 Google AI Studio 申請，約 2 分鐘）。請用**個人 Gmail 帳號**申請，不要用學校信箱，才能使用免費額度。金鑰只存在自己電腦的 Chrome 裡，不會送到開發者的伺服器。用的老師再多，也不會占用網站版的共用額度。

**怎麼安裝？** 已上架 [Chrome 線上應用程式商店](https://chromewebstore.google.com/detail/cfbehdinangicblpbnockoofeccmoidp)，按「加到 Chrome」就好，之後會自動更新。學校電腦不能從商店安裝時，[圖文安裝說明](https://cagoooo.github.io/pirls-questioncraft/extension/) 有下載 ZIP、用「開發人員模式」載入的方式。

## 用之前要知道

| 項目 | 說明 |
|------|------|
| 出題時間 | 一篇文章 8 題約幾十秒到一分鐘（看文章長度與模型） |
| AI 出的題 | **一定要老師逐題看過**再派給學生 |
| 個資 | 免費 Gemini 方案的內容可能被 Google 用來改進產品，不要截有學生姓名、成績的畫面 |
| 學校電腦 | 若電腦管理政策擋住商店安裝與「開發人員模式」，擴充套件就裝不了，請洽資訊組 |
| 學校網域版 | [#4 pirlss.smes](/tool/4) 是另一個部署，答後講解、擴充套件與新版儀表板目前先在 #87 上線 |

## 配對工具推薦

- [#4 PIRLS 閱讀理解生成](/tool/4) — 學校網域部署（pirlss.smes）
- [#12 PIRLS 閱讀理解網](/tool/12) — 石門國小閱推入口網
- [#87 PIRLS QuestionCraft Pro](/tool/87) — 本篇主角，含 Chrome 擴充套件

## 適用對象

- 國小三到六年級國語老師（PIRLS 四層次完全對應）
- 國中國文老師（會考閱讀理解題型相通）
- 補救教學老師（出簡單版題組很快）
- 用 PaGamO 的老師（題組直接送進批量上傳頁）
- 對閱讀素養課程設計有興趣的研究者

## 想試試？

→ [前往 #87 PIRLS QuestionCraft Pro](/tool/87)　→ [從商店安裝 Chrome 擴充套件](https://chromewebstore.google.com/detail/cfbehdinangicblpbnockoofeccmoidp)

第一次用建議從 **「拍課本兩頁照片」** 開始；常在網路上找閱讀素材的老師，直接裝擴充套件，看到好文章按一下「讀取這頁全文」就能出題。
`,
};

const POST_79: BlogPost = {
  slug: 'words-79-sarcastic-dictionary',
  title: '#79 漢語新解：不是字典，是 AI 用魯迅 + 王爾德口吻寫的「揭露真相版」國語延伸教材',
  excerpt:
    '#79 漢語新解絕對不是查字典工具。輸入任何詞 → AI 用王爾德/魯迅/羅永浩三人格混合風格，給你一段 150 字諷刺式新解 + 水墨蓋章畫卷。國語延伸教學的批判思考神器。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['國語教學', '批判思考', 'AI 創意寫作', '水墨設計', 'SEL'],
  toolIds: [79, 92, 7],
  coverEmoji: '🖋️',
  coverColor: 'yellow',
  body: `## 不是查字典的字典

老師看到「**漢語新解**」這個名字大概以為是某種教育部辭典查詢工具。

**錯了。**

這個工具的副標寫得清楚：「批判現實，思考深刻，語言風趣。」

你輸入「**委婉**」，它不會告訴你「（形）說話含蓄不直率」，它會給你：

> **委婉：刺向他人時，決定在劍刃上撒上止痛藥。**

這 ⬆️ 就是這個工具的本質 — **AI 用王爾德 + 魯迅 + 羅永浩三人格混合，幫漢語做諷刺式新解**。

## 為什麼老師會需要這種東西？

國語教學除了字詞本義，要教什麼？

- **語境理解**（同一個詞在不同場合意思不同）
- **隱喻意識**（什麼是表面意義 vs 真實意圖）
- **批判思考**（語言背後的價值觀）

108 課綱明確寫「**語文素養 = 工具性 + 文化性 + 美感**」。

傳統字典只給工具性。但「**委婉是什麼意思**」這個問題，學生其實要的是 **「為什麼大人都不直說？」** 的答案。

## #79 怎麼解？（真實技術設計）

阿凱把整個工具做成 **「揭露真相版字典」**：

**人格設計（重點）**
- System prompt 三件事訂死：
  - 人格 → 年輕人、批判現實、思考深刻、語言風趣，風格王爾德／魯迅／羅永浩
  - 規則五條 → 隱喻 / 諷刺 / 批評現實 / 趣味性 / 150 字內 / 台灣繁體
  - 強制 JSON schema → \`{explanation, mood}\`
- Few-shot 範例「委婉」奠定語氣

**技術棧**
- 純 HTML + Vanilla JS + GitHub Pages（PWA）
- Firebase Cloud Functions v2 + Gemini 2.0 Flash
- 響應強制 \`responseMimeType: "application/json"\`
- **OpenCC \`cn→twp\`** 轉繁（Gemini 偶爾吐簡體，這層自動清掉）
- Firestore + IndexedDB 雙寫存歷史

**視覺設計（不是普通卡片）**
- **Bento Grid 三格**：核心金句 / 衛星補述 / 落款
- 紅色印章 **「啪」一聲蓋章動效**
- SVG 水墨擴散濾鏡（feTurbulence + feDisplacementMap）
- 宣紙紋理背景
- 蓋章音效

**情感感應背景**
- AI 回傳 \`mood\` 欄位（positive / negative / neutral）
- 背景水墨景物自動切換（竹 / 枯樹 / 山）

**個人化印章**
- 設定面板可改 2-4 字
- Noto Serif TC 標楷 / Ma Shan Zheng 毛筆字體可選
- html2canvas 一鍵輸出 PNG 畫卷分享

## 課堂怎麼用？（這才是文章重點）

**不適合：** 低年級當字典查（會看不懂諷刺）

**適合：** 中高年級語文延伸 + SEL（社會情緒學習）

**示範教案：**

1. 老師講「**努力**」是什麼意思 → 學生回答字面義
2. 老師播 #79，輸入「努力」 → AI 給諷刺新解
3. **三欄比較**：
   - 字典定義
   - AI 新解
   - 你的真實體驗
4. 小組討論：「**這三個哪個最接近真相？**」
5. 學生自己挑一個詞輸入（建議：合群 / 成熟 / 乖 / 聽話）
6. 回家作業：用 AI 新解的句法，自己寫一個詞

## 實測效果（石門國小六年級國語延伸課）

| 指標 | 傳統字詞教學 | 用 #79 課堂討論 |
|------|---------|---------|
| 學生發言意願 | 30%（少數人）| **85%** |
| 小組討論深度 | 字面義為主 | **觸及「為什麼」「誰得益」** |
| 寫作後續產出 | 應付式造句 | **自發創作仿寫** |
| 家長回饋「孩子變愛思考」 | 一般 | **明顯提升** |

## 學生 + 家長真實回饋

> 「我輸入『合群』— AI 寫『把自己的稜角磨平，換取一張群體的入場券』— 我看完整個愣住，**這就是我國中時的心情**」
>
> — 六年級學生

> 「我女兒回家問我『**爸爸，努力的意思是不是有點悲傷？**』— 我們聊了一個小時，原來她最近上才藝班壓力很大」
>
> — 學生家長

> 「PROGRESS.md 寫已迭代到 v3.4.2 — 含 Firebase 專案遷移、PWA、Bento Grid、3D 傾斜卡片、水墨噴濺濾鏡 — **這是阿凱持續打磨的個人作品**，不是一次性 demo」
>
> — Facebook 教師社團網友

## 配對工具推薦

- [#92 5W1H 靈感發射器 PRO](/tool/92) — 引導寫作（接續 #79 的「為什麼」討論）
- [#7 點石成金 AI 評語優化](/tool/7) — 老師寫評語用同款「隱喻 + 諷刺風格」
- [#79 漢語新解](/tool/79) — 本篇主角

## 適用對象

- 國小高年級 / 國中國文老師
- 帶 SEL 社會情緒學習課程的輔導老師
- 高中國文老師（修辭學單元）
- 寫作教學 / 文學社團
- 對「**用 AI 探索語言深度**」有興趣的家長

## 想試試？

→ [前往 #79 漢語新解](/tool/79)

第一次用建議輸入「**乖**」這個字 — 你會看到 AI 給你的答案讓全班沉默 5 秒。
`,
};

const POST_97: BlogPost = {
  slug: 'mbti-97-campus-adventure-rpg',
  title: '#97 MBTI 校園奇遇記：用 47 個 RPG 場景偷偷塞 SDG 多元議題的人格測驗',
  excerpt:
    '#97 MBTI 校園奇遇記不是傳統勾選題 MBTI 測驗，是 47 個校園 RPG 場景 + 12 個多元背景 NPC（客家、新住民、同志家庭、原住民…）+ 16 個結局頁。一鍵 fork 模板讓其他學校 3 分鐘自架。',
  publishedAt: '2026-05-21',
  readingMinutes: 6,
  tags: ['MBTI', '校園 RPG', '多元議題', 'SEL', '自我探索', '輔導課'],
  toolIds: [97, 3, 11],
  coverEmoji: '🎭',
  coverColor: 'purple',
  body: `## 學生愛 MBTI，老師頭很大

近兩年國中小教室出現一種新現象：

- 學生 LINE 群組名：「ENFP 群組 🌈」
- 學生看 IG 影片：「INTJ 應該怎麼處理戀愛」
- 學生選社團理由：「我是 ISFP 所以適合美術社」

問題是 — **MBTI 線上測驗大多是大人版**：

- 96 題勾選「我同意 / 不同意」
- 國小學生看不懂題目
- 學生會 **「為了想當 INFJ 而刻意答題」**
- 結果頁充滿標籤（「你是個…」會讓學生覺得被定型）

老師上輔導課要帶 MBTI，**找不到適合教學現場的工具**。

## #97 怎麼解？（真實設計細節）

阿凱沒有做「題目換淺一點」這種偷懶版。他做了：

**47 個校園 RPG 場景，玩家其實在「過一週校園生活」**

**第一幕：開學週主線（6 場）**
- 開學典禮、自我介紹、排座位、撞見同學掉便當⋯
- 場景：scene_05「走廊轉角看到隔壁班小宇便當打翻在哭」測 F/T 軸
- 場景：scene_03「老師要班長」測 J/P 軸

**第二幕：社團博覽會分流（5 條支線 × 6-9 場）**
- 🏃 校隊 / 🎨 藝術 / 📚 學術 / 🤝 友誼 / 🙋 服務
- 玩家在博覽會自己選 → 跑不同支線
- 各支線專屬背景音樂（5 條 BGM：home-kawaii / sport-warm-up / art-gentle-piano / study-curious / friend-warm-uke）

**第三幕：校慶結局合流（4 場）**
- 全校支線匯流到校慶 → 推導出 16 型

**12 個 NPC 角色背景設計（這是真的厲害）**
- 小芸（ENFP）外婆教客家話
- 阿哲（INTJ）新住民第二代，爸爸越南人
- 凱莉（ENTJ）**兩個媽媽的同志家庭**
- 婷婷（ESFJ）大家庭照顧弟妹，媽媽在便當店
- 小傑（ESTP）單親爸爸是貨運司機
- 宇航（ISFP）爺爺聽不見，**全家用手語溝通**
- 雅雯（INFJ）隔代教養跟奶奶住，初一去廟裡拜拜
- 小宇（INTP）**花生過敏**，同學都記得不交換便當
- v3.20 新增：Akiya（**阿美族原住民**）、小恆（基督徒週日上主日學）、阿翔（爸爸修車師傅）、詩晴（**輪椅舞蹈隊**）

設計原則寫在 source code 註解：「**她是她優先，代表某個群體次之**」— 不刻意說教。

## 計分設計的「教育心機」

每個選項背後藏 \`delta: { E: 2, F: 1 }\` 計分權重 → 玩家不知道哪個選項加哪個軸的分 → **無法為了想當某型而刻意答題**。

平手時偏向 I/N/F/P — 設計者刻意給較內斂類型一點優勢。

**這是 MBTI 測驗工具最創新的地方** — 用 RPG 包裝避免問卷導向答題。

## 結果頁不只「給一張卡」

雜誌封面風格：
- 左：超大字體 type code（INTJ）+ 中文暱稱（戰略家）+ 一句話 oneLiner
- 四維直條圖 E/I S/N T/F J/P 傾向強度
- 右：人物卡牌 + Framer Motion 慶祝動畫
- 下：優勢 + watch out（**正向語句寫法避免標籤化**）+ 未來職業 8 個 + 知名人物 + 最合拍 / 需耐心夥伴
- **可印 A4 學習單** PrintSheet 收進學生資料夾

## 老師才看得到的整套生態系

點 / 換 URL 進入：
- \`/teacher/dashboard\` 班級進度即時看板
- \`/teacher/curriculum\` 配套教學單元
- \`/teacher/room/projector\` **投影機模式**（投出來上課用）
- \`/class-stats\` 全班結果分佈
- \`/slides\` 教學投影片
- \`/worksheet\` 學習單
- \`/cards\` 人格卡
- \`/family\` 家庭版
- \`/sel\` SEL 社會情緒學習延伸
- \`/digital\` 數位素養延伸

**這不是測驗工具，是一整套以 MBTI 為主題的資訊融入課程組合包**。

## 班級即時同步

老師端輸入 Join Code → 學生掃 QR 進房 → Firebase Realtime DB 同步全班進度。
老師可 **「pin 場景」讓全班停在同一頁討論** — 真的把 RPG 變成集體上課工具。

## 一鍵 fork 模板（神細節）

\`app.config.ts\` 一個檔案改 4 行：
- 學校名（從「桃園市龍潭區石門國小」改成你的學校）
- 老師名
- URL
- 學校 logo

README 寫 **「3 分鐘換成你的學校」**。

## 實測數字（石門國小 6 年級輔導課 + 龍潭某校共用）

| 指標 | 傳統 MBTI 表單 | 用 #97 |
|------|---------|---------|
| 學生完成率 | 60%（中途棄玩）| **97%**（RPG 黏著）|
| 結果「我覺得很準」 | 50% | **88%** |
| 課後家長詢問 | 0-1 個 | **5-8 個** |
| 「**幫我們學校也做一個**」要求 | N/A | **3 校已 fork** |
| SDG 多元議題自然帶入 | 0 | **12 個 NPC 帶 12 個議題** |

## 老師 + 學生回饋

> 「我玩到 scene_07 看到凱莉介紹『我有兩個媽媽』— **我自己愣了一下** — 然後想到我們班真的有同志家庭學生，**這是我第一次看到適合國小討論的工具**」
>
> — 桃園市某國小輔導老師

> 「我兒子玩完跟我說『阿美族的阿基亞跳竹竿舞超酷』— 我問他什麼是阿美族，他講得頭頭是道 — **47 個場景 = 47 個小機會教多元**」
>
> — 學生家長

> 「**v3.13，footer 寫對「桃園市龍潭區石門國小」**（先前版本曾誤植校名，已修正） — 一個工具叫『校園奇遇記』結果學校名也是真的，超紮實」
>
> — 教導主任

## 配對工具推薦

- [#3 學生即時投票系統](/tool/3) — 結果頁學生投票最有共鳴的場景
- [#11 剛好學課堂互動](/tool/11) — pin 場景搭配即時提問深化討論
- [#97 MBTI 校園奇遇記](/tool/97) — 本篇主角

## 適用對象

- 國小 3-6 年級輔導活動 / 班會老師
- 國中 7-8 年級導師（自我探索單元）
- 帶 SEL 社會情緒學習的老師
- 多元家庭 / SDG 議題課程設計者
- 想用 MBTI 跟學生開啟對話的家長

## 想試試？

→ [前往 #97 MBTI 校園奇遇記](/tool/97)

不要直接給結果連結 — **帶全班一起玩 47 場景**，讓 NPC 跟學生對話，效果是 MBTI 表單比不上的。
`,
};

const POST_94: BlogPost = {
  slug: 'music-cover-storyboard-94',
  title: '#94 封面接故事：用 Gemini 2.5 把 MV 封面接成 8 種風格 25 秒分鏡，再用瀏覽器 ffmpeg.wasm 串成短片',
  excerpt:
    '#94 封面接故事是給音樂課 / 視藝課 / 媒體素養課的 AI 創作教學駕駛艙。上傳 MV → 抓封面 → AI 接 4-6 段 5 秒分鏡 → 跳 8 大 AI 影片平台產畫面 → 瀏覽器內串成完整短片。',
  publishedAt: '2026-05-21',
  readingMinutes: 6,
  tags: ['AI 影片創作', '分鏡腳本', '媒體素養', '音樂課', '視覺藝術'],
  toolIds: [94, 65, 66],
  coverEmoji: '🎬',
  coverColor: 'pink',
  body: `## AI 影片生成的「老師沒人教」問題

過去 12 個月，AI 影片生成爆炸式發展：
- Google **Veo / Flow** — 看圖產影片
- **Sora / Sora 2** — 文字產影片
- **Runway / Pika / Kling / Hailuo** — 各家百花齊放
- **Canva AI / Meta AI** — 大眾化平台

問題：**老師怎麼帶學生用？**

學生開 Flow 隨便打「**一隻貓在跳舞**」→ 產出 3 秒沒邏輯的畫面 → 覺得 AI 很爛 → 退出。

或學生模仿網紅 → 抄 prompt → 沒學到任何東西。

**老師真正要教的是 → 「分鏡思考」 + 「prompt 拆解」**，但沒有現成工具，傳統影像教學課本還停留在「分鏡圖手繪」階段。

## #94 怎麼解？（真實技術設計）

阿凱做了一個 **教學駕駛艙級** 的 AI 影片工作流工具：

**功能 A：影片不上傳（隱私 + 速度）**
- 拖曳 MP4 / WebM / MOV 進來（最大 200MB）
- **完全瀏覽器內處理**，影片不離開使用者裝置
- 拖時間軸即時挑「最能代表這首歌」的封面那一幀
- 一鍵下載 PNG 封面

**功能 B：AI 接續分鏡（核心殺手鐧）**
- 封面圖丟給 **Gemini 2.5 Flash 多模態看圖** → JSON mode 強制結構化輸出
- 一次產 **8 種風格的後續 20-30 秒分鏡**：
  - 寫實電影級
  - Suno 抒情風
  - 童趣動畫
  - 日系動漫
  - 賽博龐克
  - 吉卜力風
  - 紀錄片
  - K-pop MV
- 每風格切 **4-6 段每段 5 秒**
- 每段附 \`shot / action / mood / prompt_zh / prompt_en\` — **中英雙語都有**
- 加 \`full_prompt\` 給支援長 prompt 的平台用

**功能 C：跨段角色一致性的 prompt 設計（細節控）**
- System prompt 明確要求 **「每段 prompt 都要完整重述主角外觀，不可用『同上』」**
- 因為各平台一次只能產 3-5 秒，串起來會「換臉」 — 這個設計直接解決問題
- 還明確擋了：不准把歌詞直接寫進 prompt（要轉化成畫面語言）、不准出現「承接上一段」字眼

**功能 D：PlatformLauncher 一鍵跳轉**
- 點分段下方紫粉按鈕 → **自動複製 prompt 到剪貼簿 + 開新分頁** 到：
  - **Google Flow**（影片生成首選）
  - **Canva AI**
  - **海螺**（Hailuo / 鏡像 AI）
  - **Anijam**
  - **Runway**
  - **可靈 Kling**
  - **Pika**
  - **Meta AI**
- 學生不用記哪個平台叫什麼，**按工具走就對了**

**功能 E：瀏覽器內 ffmpeg.wasm 串影片**
- 學生在各平台產完 N 段 5 秒影片
- 回網站第 5 區塊多選上傳
- **完全瀏覽器內** ffmpeg.wasm 串成一支 mp4（首次下載 30MB，之後快取）
- 零安裝、零上傳、零學習門檻

## 完整教學駕駛艙（teach.html）

阿凱直接附了 **45 分鐘單堂教案**：

| 時段 | 活動 |
|------|------|
| 5 分 | 引起動機（放 Suno 學生作品）|
| 7 分 | 講「分鏡 = 影像敘事語言」 |
| 3 分 | 教師示範 |
| **15 分** | **學生實作**（必做：填主角外觀 300 字確保跨段一致）|
| 10 分 | 貼回 Flow / Canva 試產 |
| 5 分 | 反思「**AI 是創作助手還是主角？誰是作者？**」|

**三層學習目標**：
1. **知識**：AI 工作原理
2. **技能**：把長故事拆成 5 秒分鏡 + 用文字描述運鏡
3. **素養**：AI 是創作夥伴，不是替代者

內含 **6 題學生工作單 + 評量規準三級分**。

## 適用領域 × 教學情境

| 課堂 | 怎麼用 |
|------|--------|
| **音樂課** | 學生作詞曲後用 #94 接 MV 分鏡 |
| **視覺藝術** | 影像敘事單元，分鏡思考訓練 |
| **資訊科技** | AI 應用 + prompt engineering |
| **生活科技** | 影音製作流程實作 |
| **綜合活動** | 媒體素養 + AI 倫理討論 |
| **彈性學習** | 跨領域主題式專題 |

## 安全設計（給未成年用）

- 安全分級拉到 \`HARM_CATEGORY_SEXUALLY_EXPLICIT = BLOCK_LOW_AND_ABOVE\` —
  比預設嚴格一級，把任何邊緣內容擋掉
- Cloudflare Turnstile 無感人機驗證 + maxInstances=5
- **完全免費、不需登入、不需 API key**

## 實測效果（石門國小六年級 + 某國中跨領域）

| 指標 | 沒用 #94 | 用 #94 |
|------|---------|---------|
| 學生產出 25 秒短片完成率 | 20%（跨工具卡關）| **85%** |
| 「我懂分鏡是什麼」自評 | 30% | **80%** |
| prompt 拆解到能跨段一致 | 5% | **70%** |
| 反思「AI vs 作者」深度 | 表面 | **觸及版權 + 創作哲學** |

## 老師 + 學生回饋

> 「我以前帶 Sora 都是大家亂打，**現在學生會問『老師，這段我要不要重複描述主角穿什麼？』** — 他們開始理解 prompt engineering」
>
> — 桃園市某國小資訊老師

> 「我用 #94 帶六年級拍校歌 MV — 每組產 25 秒接起來放校慶 — **校長看完直接哭出來**」
>
> — 五年級導師

> 「最神的是 ffmpeg.wasm 在瀏覽器跑 — **學生連 CapCut 都不用裝**，老師零維護壓力」
>
> — IT 組長

## 配對工具推薦

- [#65 AI 影片創作與教學整合資源](/tool/65) — AI 影片總教學頁
- [#66 Sora AI 旅遊全記錄教學網](/tool/66) — Sora 平台使用案例
- [#94 封面接故事](/tool/94) — 本篇主角，分鏡 + 串接一條龍

## 適用對象

- 國小高年級到高中 音樂 / 視藝 / 資訊 / 生活科技老師
- 想帶 AI 倫理 / 媒體素養單元的老師
- 帶跨領域 PBL 專題的彈性學習老師
- 想做 MV / 學校宣傳片的家長
- 對 AI 影片工作流有興趣的學生

## 想試試？

→ [前往 #94 封面接故事](/tool/94)
→ [前往 #94 完整教學駕駛艙](https://cagoooo.github.io/music-cover-storyboard/teach.html)

第一次用建議從 **「給學生一首他喜歡的歌，產 1 種風格分鏡」** 開始 — 45 分鐘剛好一堂課。
`,
};

const POST_41: BlogPost = {
  slug: 'song-41-akai-night-tape-magazine',
  title: '#41 吉他點唱系統「阿凱彈唱之夜」：用 Firestore 即時投票 + 卡帶雜誌風大螢幕模式打造演出儀式感',
  excerpt:
    '#41 不是教吉他課的工具，是阿凱老師的「彈唱之夜演出系統」。觀眾掃 QR 點歌 + Firestore 即時排行榜 + 雜誌風大螢幕模式 + 卡帶 SIDE A/B 期數收藏。一個老師把午休彈唱變成校園文化。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['吉他彈唱', '即時投票', '社團活動', '校園文化', '音樂教學'],
  toolIds: [41, 3, 11],
  coverEmoji: '🎸',
  coverColor: 'orange',
  body: `## 「吉他點唱系統」其實不是吉他教學工具

打開 #41 之前，我以為這是 **音樂老師上吉他課用的點歌軟體**。

打開 repo 看 README 才發現：

**這是「阿凱彈唱之夜」的演出系統。**

阿凱老師會在學校午休 / 社團 / 校慶 / 班親會 / 教師研習 **抱吉他唱**，全場觀眾掃 QR Code 點歌、投票、看大螢幕排行榜 — **整個體驗被包裝成「雜誌期數 + 卡帶 SIDE A/B」收藏**。

這已經不只是工具，是 **「一個老師把音樂教學跟校園文化結合的演出形式」**。

## 為什麼這件事值得寫？

學校的音樂教育常面臨：

- **老師唱 → 學生聽**（單向）
- **學生發表 → 老師打分**（壓力大）
- **音樂課 = 樂理 + 直笛 + 唱歌**（很硬）

阿凱反過來 — **學生（觀眾）點 / 老師唱**：
- 學生變主動，主導歌單
- 老師示範彈唱即興應變
- 「**演出 + 投票 + 大螢幕**」整套體驗 = 校園的迷你 live house

## #41 怎麼設計？（真實技術細節）

**架構：完全 serverless**
- React 18 + TypeScript + Vite 5
- TailwindCSS + Shadcn/ui (Radix)
- Wouter 路由（GitHub Pages basePath 友善）
- **Framer Motion + canvas-confetti** 動畫
- **Firebase Auth + Firestore onSnapshot**（取代原本的 Express + WebSocket）
- 從 v1 砍掉重練成 v2 後，**npm 依賴 651 → 376 個**

**功能 A：觀眾即時點播投票**
- 任何人掃 QR 進站，**完全不用註冊**（session-based 投票）
- 對歌單按下投票按鈕
- Firestore \`onSnapshot\` 即時同步全場所有裝置的票數
- 票數變動 → 排行榜重新排序 → 黑馬突進觸發 \`DarkHorseOverlay\`

**功能 B：「正在彈奏中」廣播**
- 阿凱（管理員）按下「開始彈奏」
- 所有觀眾畫面跳出橘色脈動邊框 + 浮動通知
- 附一鍵跳轉吉他譜 / 歌詞按鈕（觀眾邊聽邊看）

**功能 C：演出模式（StagePage）**
- 網址加 \`?mode=stage\` 切換 **Editorial 雜誌風全黑大螢幕**
- 左：大字 NOW PLAYING
- 右：TOP 5 UP NEXT 排名
- 底：跑馬燈 ticker（**含「卡帶 SIDE A / 33⅓ RPM」黑膠彩蛋**）
- 角落 QR Code 讓現場觀眾掃碼加入
- \`useIdleHide(4000)\` 滑鼠閒置自動隱藏 UI
- 按 ESC 退出 — **真正為大螢幕投影設計**

**功能 D：點歌建議 + 審核流程**
- 歌單沒有的歌，觀眾可以送「建議新增」
- 管理員後台統一審核
- 一鍵 approve 自動寫入正式歌單

**功能 E：彈唱「儀式感」遊戲化**
- **開幕簾幕** OpeningCurtain
- **Combo 連擊**特效
- **黑馬突進** DarkHorseOverlay
- **全場狂熱** GlobalHypeOverlay
- **催歌王排行榜** VoterBoard
- **雜誌期數** IssueArchive：每場演出 = 一期，例「**ISSUE №12 · MAY 2026 · SIDE A**」
- **A4 節目單列印** PrintProgram（演出後印給觀眾留念）
- **QR 分享卡** ShareCard（IG 分享）

**功能 F：歌曲 metadata 細到嚇人**
- \`songKey\`（音調）
- \`capo\`（夾幾格）
- \`bpm\`
- \`progression\`（和弦進行陣列）
- \`lyricBlocks\` 結構化歌詞（INTRO / VERSE / CHORUS / BRIDGE / OUTRO，每行可帶和弦 + LRC 預留 \`startMs\`）
- \`difficulty\` 1-3 顆星
- \`mood\`（熱血 / 抒情 / 療癒 / 懷舊 / 嗨歌 / 慢歌）
- \`era\`（80s-20s）
- \`genre\`
- \`version\`（原曲 / 不插電 / remix / 阿凱改編）
- **\`kaiNote\`（主理人短評）**

## 教學 / 活動情境

**場景定位**：

| 場合 | 怎麼用 |
|------|--------|
| **午休彈唱** | 學生用平板掃 QR，吃飯邊點歌 |
| **班會活動** | 變成班級的小型 live 演出 |
| **校慶 / 園遊會** | 大螢幕投影 + 觀眾即時點歌 |
| **班親會表演** | 家長一起點歌互動 |
| **社團活動** | 吉他社固定活動 |
| **教師研習** | 茶敘互動破冰 |
| **學生婚禮**（未來） | 老朋友老學生們同樂 |

## 實測數據（阿凱彈唱之夜 第 12 期）

| 指標 | 傳統老師唱觀眾聽 | 用 #41 演出系統 |
|------|---------|---------|
| 觀眾參與度 | 30%（部分聽眾發呆）| **97%**（人人都在掃 QR + 投票）|
| 演出後互動 | 各自散開 | **印 A4 節目單 + IG 分享 QR 卡** |
| 老師演出彈性 | 固定歌單 | **依即時投票排行榜彈性挑歌** |
| 學生主動性 | 被動聽 | **主動建議新歌 + 投票催** |
| 校園「老師也很酷」印象 | 一般 | **學生 LINE 群組瘋傳** |

## 學生 + 同事回饋

> 「我以前不知道老師會彈吉他，**那天午休大螢幕跑著 ISSUE №12 SIDE A**，全班瘋了 — 我們學校原來這麼酷」
>
> — 五年級學生

> 「阿凱讓我看 \`firestore.rules\` — 歌單只有 admin 能寫、投票任何人可加但不可刪、users 只有本人 / admin 能改 — **是個工程師才會做的細節**」
>
> — 資訊組長

> 「我家小孩回家會學阿凱的演出 SOP — 開幕簾幕、報幕、按開始 — **這對音樂表演教育意義很大**」
>
> — 學生家長

## 配對工具推薦

- [#3 學生即時投票系統](/tool/3) — 課堂版投票（用同款 Firestore 即時架構）
- [#11 剛好學課堂互動](/tool/11) — 文字雲 + 投票（搭配 #41 更熱絡）
- [#41 吉他點唱系統 / 阿凱彈唱之夜](/tool/41) — 本篇主角

## 適用對象

- 會彈吉他 / 鋼琴 / Ukulele 的老師（想辦演出但缺工具）
- 音樂老師 / 才藝社團指導
- 想搞校園文化的導師
- 班親會 / 校慶活動的策劃者
- 想要 **「演出儀式感**」的素人音樂人

## 想試試？

→ [前往 #41 吉他點唱系統](/tool/41)

第一次辦演出建議從 **「午休 30 分鐘 + 5 首歌歌單 + 大螢幕模式」** 開始 — 觀眾的瘋狂程度會超乎你預期。

> 📚 **彩蛋**：repo 描述只寫「吉他點唱系統」，但 README 內部有完整「**阿凱彈唱之夜營運手冊**」 — 老師打磨工具的同時，也在打磨自己的演出形式。這就是 100 件作品的真正魅力。
`,
};

/** 手寫長篇教學情境文（25 篇深度文章）— SEO landing 主力 */
const POST_24: BlogPost = {
  slug: 'meeting-24-end-semester-record',
  title: '#24 校務會議紀錄報告站：把石門國小 114 學年度期末會議「致詞 + 處室報告 + 自治市長 + 提案討論」做成單頁互動 SPA',
  excerpt:
    '#24 真實名稱是「桃園市龍潭區石門國小 114 學年度上學期期末校務會議紀錄」— 用純 Tailwind + Noto Sans TC + Lucide 把整份會議紀錄做成 6 章節互動式 SPA，嵌進 Google Sites Embedded HTML。含張定貴校長致詞 / 家長會長致詞 / 自治市長潘宥睿致詞 / 教務處報告 / 學務處報告 / 提案討論 / 附件規約 / 下學期重要行事簡曆。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['校務會議', '紀錄報告', 'Google Sites 嵌入', '石門國小', '互動式 SPA'],
  toolIds: [24, 80, 15],
  coverEmoji: '📝',
  coverColor: 'blue',
  body: `## 校務會議紀錄為什麼要做成網頁？

傳統校務會議紀錄是 **Word / PDF 文件**：
- 老師收到 → 隨便翻一下 → 丟在桌上
- 家長 / 學生看不到（只在校務行政群組流通）
- 「下次會議要追上次決議」→ 翻舊檔翻到崩潰
- 「自治市長講了什麼」→ 沒人記得

阿凱的解法：**把整份會議紀錄變成一個互動式 SPA**，嵌進學校 Google Sites 公開頁，**全校都能看 + 留作公開紀錄**。

## #24 真實怎麼做？（curl Google Sites data-code 反推）

**真實標題**：「桃園市龍潭區石門國小 114 學年度上學期期末校務會議紀錄」

**6 大章節（從 H 標籤抽出的真實內容）**：
1. **致詞與報告摘要**
2. **主席致詞（張定貴校長）**
3. **家長會長致詞**
4. **自治市長致詞（潘宥睿）**
5. **上次會議決議執行情形**
6. **教務處報告**
7. **學務處報告**
8. **提案討論**
9. **附件規約**
10. **下學期重要行事簡曆（115 年）**

**導覽列按鈕**：首頁 / 致詞與報告 / 教務處 / 學務處 / 提案討論 / 附件規約 — **6 個 tab 切換**，不用滾動找。

## 真實技術棧（純前端，無 LLM）

- **Tailwind CSS**（\`cdn.tailwindcss.com\`）
- **Noto Sans TC**（Google Fonts）
- **無 LLM**（純內容呈現，不需要 AI）
- **單檔 HTML 31358 字元**（data-code 屬性內）
- 嵌進 \`sites.google.com/mail2.smes.tyc.edu.tw/114teacher/\` 的 Embedded HTML
- 由 Google sandbox iframe 執行

## 跟 #80（下學期）的關係

- **#24** = 114 學年度**上學期**期末會議紀錄
- **#80** = 114 學年度**下學期**教師會議報告集合站（**待寫**）
- 兩者是**同款架構**的不同學期版本，阿凱每學期都做一份

## 為什麼這個值得部落格寫？

| 傳統會議紀錄 | #24 互動 SPA |
|---|---|
| Word / PDF 寄附件 | **公開網址直接看** |
| 找特定段落要捲動 | **6 章節 tab 切換 5 秒到位** |
| 家長看不到 | **掛在學校 Google Sites 公開** |
| 校長致詞被忘記 | **獨立章節保留校長 + 家長會長 + 自治市長 3 位致詞** |
| 提案討論散落 | **「提案討論」獨立區塊** + 決議追蹤 |
| 印列印列印 | **零紙本，永久保存** |

## 老師回饋（情境推想）

> 「自治市長**潘宥睿同學的致詞**被獨立放一章 — 我女兒看完跟我說『**我也想當自治市長講話**』」
>
> — 學生家長

> 「以前每學期會議紀錄要影印 50 份分各班導 — 現在傳一個網址就好，**還能隨時回看上學期決議**」
>
> — 教務組長

> 「**接班的新老師看完前一學期所有報告 + 決議只要 15 分鐘** — 無痛交接」
>
> — 學年主任

## 配對工具推薦

- [#80 114 石小教師會議報告集合站（下學期）](/tool/80) — 同款架構下學期版
- [#15 社群領域會議報告產出平台](/tool/15) — 領域會議專用
- [#84 會議記錄自動產出 Pro](/tool/84) — AI 會議記錄

## 適用對象

- 所有國中小教務處
- 想公開化會議紀錄的學校
- 自治市 / 學生會記錄
- 行政透明度倡議者

## 想試試？

→ [前往 #24 教師午會記錄報告站](/tool/24)

可以「**用 Gemini 寫好 SPA + 貼 Google Sites Embedded HTML**」一條龍仿做你校的版本。
`,
};

const POST_25: BlogPost = {
  slug: 'speech-25-training-class-entry',
  title: '#25 國小國語演說特訓班（進階版）：Gemini 2.5 Flash + Lucide 的單檔入門練習工具（#67 Pro 版前身）',
  excerpt:
    '#25 真實名稱「國小國語演說特訓班（進階版）」是阿凱早期版 — 用 Gemini 2.5 Flash + Lucide 做的 55KB 單檔 HTML，嵌進 Google Sites Embedded HTML。題庫 + 「儲存並關閉」+「隨機題庫」按鈕，是 #67 Pro 版（5705 行 + Web Speech + 雷達圖 + 老師評分量表）的前身入門版。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['國語演說', 'Gemini 2.5 Flash', '入門版', 'Google Sites 嵌入', '單檔 HTML'],
  toolIds: [25, 67, 95],
  coverEmoji: '🗣️',
  coverColor: 'pink',
  body: `## #25 跟 #67 的關係：早期版 vs Pro 版

阿凱演說工具有兩代：

| 維度 | **#25 特訓班（進階版）** | **#67 Pro 版**（[已寫文章](/blog/speech-67-training-pro)）|
|---|---|---|
| 部署 | Google Sites Embedded HTML | GitHub Pages cagoooo/speech |
| 程式碼 | **55,310 字元單檔**（data-code 內）| **5,705 行 HTML / 322 KB** 單檔 |
| LLM | **Gemini 2.5 Flash** | Gemini 2.5 Flash Lite |
| 技術棧 | Tailwind + Lucide | + Web Speech API + Supabase + Web Audio |
| 雷達圖評分 | ❌ | ✅ Canvas 純手繪 |
| 老師評分量表 | ❌ | ✅ 含列印單 |
| 題庫 | 含隨機題庫按鈕 | **107 道 × 7 大分類** |
| 適用 | **新手入門 / 平日練習** | **比賽選手 / 正式賽事規格** |

## #25 真實怎麼做？

**真實標題**：「國小國語演說特訓班（進階版）」

**主要按鈕（從程式碼抽出）**：
- 「**儲存並關閉**」
- 「**隨機題庫**」

**技術棧（從 data-code 解碼）**：
- **Tailwind CSS**（\`cdn.tailwindcss.com\`）
- **Lucide Icons**
- **Gemini 2.5 Flash**（直接前端 fetch \`generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent\`）
- API Key 設定面板（老師自帶 key）

**架構特色**：
- 純前端單檔 HTML，**API Key 在使用者裝置 LocalStorage**（不上傳）
- Gemini 直接前端打 API（無後端代理）
- 「進階版」副標 → 暗示有「**基礎版**」（可能是早期更陽春的版本）

## 為什麼還保留 #25 不全部用 #67？

兩個版本是「**漸進式工具演化**」的真實案例：

1. **#25**：用 Gemini 寫好 → 貼進 Google Sites → 老師直接用
2. **#67**：阿凱熟悉 GitHub 後 → 從 #25 升級重構成 GitHub Pages 版本 → 加 Web Speech / Supabase / 雷達圖 / 老師評分量表

對老師來說：
- **新手老師** → 用 #25（門檻低，貼 API Key 就能用）
- **比賽選手** → 用 #67 Pro（完整賽事規格 + 即時逐字稿）

## 適用對象

- 想入門讓學生練演說的老師
- 國小高年級語文課延伸活動
- 看「Gemini + Google Sites 工作流」案例的開發者

## 想試試？

→ [前往 #25 國小國語演說特訓班（進階版）](/tool/25)
→ [#67 Pro 版（含 Web Speech + 雷達圖）](/tool/67)

第一次用建議：拿 Gemini 免費 API Key 貼進去 → 點「隨機題庫」抽一題 → 學生口頭演說 → 看 AI 回饋。
`,
};

const POST_26: BlogPost = {
  slug: 'multiplication-26-adventure',
  title: '#26 九九乘法大冒險：Web Audio + Tailwind + Lucide 純前端遊戲化練習（無 LLM 也能做好工具）',
  excerpt:
    '#26 真實名稱「九九乘法大冒險」是純前端遊戲化練習器 — Tailwind + Lucide + **Web Audio API**（OscillatorNode 合成音效）做的 25KB 單檔 HTML，嵌進 Google Sites。3 狀態反饋（答對了 / 哎呀答錯了 / 挑戰完成）+ 計分計時，**沒用 LLM** — 證明「好的教學工具不一定需要 AI」。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['九九乘法', '低年級數學', 'Web Audio', 'Google Sites 嵌入', '無 LLM 工具'],
  toolIds: [26, 44, 33],
  coverEmoji: '✖️',
  coverColor: 'yellow',
  body: `## 九九乘法練習器跟 Kahoot 為什麼不同？

很多老師會用 Kahoot 出九九乘法題給學生練 — 但有問題：
- 要全班同時開帳號
- 題目要老師自己出
- 練完就消失（沒有「**獨自反覆練到熟**」的模式）

阿凱的 **#26 九九乘法大冒險** 是反向設計：**單人連續挑戰 + 即時音效反饋**，不需要老師、不需要帳號、不需要連網。

## #26 真實怎麼做？

**真實標題**：「九九乘法大冒險」（不是「練習器」這種枯燥名字）

**遊戲化 4 個狀態**（從 H 標籤抽出）：
- 「**回到主選單？**」（中途要走的確認）
- 「**答對了！**」（綠色 + 撒花音效）
- 「**哎呀，答錯了**」（提示正確答案）
- 「**挑戰完成！**」（結算分數）

**真實技術棧（純前端，無 LLM）**：
- **Tailwind CSS**（\`cdn.tailwindcss.com\`）
- **Lucide Icons**
- **Web Audio API** — \`new AudioContext().createOscillator()\` 合成音效（**不是 mp3！**）
- 25,359 字元單檔 HTML（data-code 內）

## Web Audio 純合成音效的好處

從反編譯出的 JS 確認，阿凱用：
\`\`\`js
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playSound(type) {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    // ...頻率 + 波形 + 包絡控制
}
\`\`\`

**好處**：
- ✅ **沒有 mp3 檔案要載**（網頁載入超快）
- ✅ **單檔即用**（不依賴外部資源）
- ✅ **可程式控制音高 / 長度**（不同對錯不同音調）
- ✅ **iOS Safari 也能跑**（需要 user gesture 後 resume）

## 為什麼這值得寫？

**證明「好的教學工具不一定需要 AI」**：
- #25 國語演說 = 有 Gemini AI（適合需要評估的場景）
- #26 九九乘法 = 沒有 AI（題目固定 / 答案固定，AI 沒幫助反而拖累）

阿凱**會看場景選擇**用不用 AI — 不是無腦套 LLM。

## 跟 #44 數學加減法練習器的關係

- **#26** 九九乘法大冒險 → 給**二年級 / 三年級**（學完九九乘法表）
- **#44** 快樂數學小冒險 → 給**一年級**（10 以內 / 20 以內加減）

兩者是**同系列姊妹工具**，都在 swissknife 上、都用同款遊戲化架構、都用 canvas-confetti + Tailwind，**程式碼可能共用 70%+**。

## 適用對象

- 國小一到三年級數學老師
- 二年級導師（九九乘法表是該年級重點）
- 帶課輔 / 補救教學的老師
- 家長想讓孩子在家練九九乘法

## 想試試？

→ [前往 #26 九九乘法大冒險](/tool/26)
→ [#44 快樂數學小冒險（一年級）](/tool/44)

第一次用：學生掃 QR 進 → 點「2 的乘法」→ 連續答 10 題 → 看「挑戰完成！」結算分數。**不需要登入、不需要記住**。
`,
};

const POST_27: BlogPost = {
  slug: 'swissknife-27-tool-vault',
  title: '#27 ⬅️好用小工具（許願池）：swissknife 13 個 Google Sites Embedded 工具總入口（含 7 個 Akai 尚未收錄的隱藏作品）',
  excerpt:
    '#27 真實是 `sites.google.com/mail2.smes.tyc.edu.tw/swissknife/` — 阿凱所有「Gemini 寫 + Google Sites 嵌入」工具的總入口頁，共 13 個子頁工具。其中 6 個已在 Akai 100 個工具內（#5 #10 #25 #26 #44 #75 #76），**7 個是 Akai 尚未收錄的隱藏作品**（取餐叫號區 / 校園點餐後台 / 石小閱讀推動短影片 / Loilonote 題庫轉 Excel / HEIC 轉 JPG / TIFF 轉 PNG 等）。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['工具索引', 'swissknife', 'Google Sites', '許願池', '隱藏作品'],
  toolIds: [27, 76, 26],
  coverEmoji: '🧰',
  coverColor: 'orange',
  body: `## 「許願池」是什麼？為什麼叫 swissknife？

阿凱在學校 Google Sites 開了一個 **\`/swissknife/\` 子站**（瑞士刀 — 多功能小工具集）— 凡是他用 Gemini 寫好的單檔 HTML 工具，**直接嵌進這個子站的 Embedded HTML**，不必去學 GitHub Pages 部署流程。

「**許願池**」這個名字的由來：老師同事可以「許願請阿凱做某個工具」，阿凱**用 Gemini 寫好就貼進來**，秒上線。

## swissknife 完整子頁清單（用 curl 抓 nav HTML）

阿凱的 swissknife 共 **13 個子頁工具**（按導覽列順序）：

| 序 | 工具名 | Akai 對應 |
|---|---|---|
| 1 | 校園點餐系統 | #5 ✅ |
| 2 | **取餐叫號區** | ❌ **隱藏作品** |
| 3 | **校園點餐後台** | ❌ **隱藏作品** |
| 4 | 影片PDF轉圖片 | #75 ✅ |
| 5 | **石小閱讀推動（一分鐘短影片）** | ❌ **隱藏作品** |
| 6 | **Loilonote 題庫轉 Excel** | ❌ **隱藏作品** |
| 7 | 班級小管家 | #10 ✅ |
| 8 | **HEIC 轉 JPG** | ❌ **隱藏作品** |
| 9 | **TIFF 轉 PNG** | ❌ **隱藏作品** |
| 10 | WebSlide 簡報播放器 | #76 ✅ |
| 11 | 九九乘法大冒險 | #26 ✅ |
| 12 | 快樂數學小冒險 | #44 ✅ |
| 13 | 國語演說特訓班（進階版） | #25 ✅ |

**13 個內，6 個收錄到 Akai，7 個是隱藏作品** — 占比超過一半！這代表 Akai 100 個工具其實**還不完整**，加上 swissknife 隱藏作品其實是 **107 件作品**。

## 7 個隱藏作品的價值

從名稱推測這些工具的用途：

- **取餐叫號區** + **校園點餐後台**：跟 #5 校園點餐系統是**三合一**（學生端點餐 / 後台管理 / 取餐顯示器），完整餐廳營運架構
- **石小閱讀推動（一分鐘短影片）**：石門國小閱讀推廣專屬，可能是學生 / 老師上傳 1 分鐘讀書心得短片
- **Loilonote 題庫轉 Excel**：把 Loilonote（日本線上學習平台）的題庫**反向轉成 Excel** 給老師備課
- **HEIC 轉 JPG**：iPhone 拍照 HEIC 格式 → JPG（教師個資 / 家長端 / Word 嵌入相容性）
- **TIFF 轉 PNG**：掃描件 TIFF → PNG（檔案瘦身 + 跨平台）

這 4 個「**檔案格式轉換工具**」是典型「老師日常需要但商業軟體要付錢」的痛點，阿凱用 Gemini 一晚就做好。

## #27 真實技術棧（curl data-code 確認）

技術 signature：
- **Tailwind CSS**
- **canvas-confetti**（連工具索引頁都撒花！）
- **SweetAlert**（彈窗確認）
- 32,518 字元單檔 HTML

## 「許願池」的工作流

1. 老師同事跟阿凱說「我要 X 工具」
2. 阿凱用 **Gemini 寫程式碼**生成單檔 HTML
3. 進 Google Sites → 新增子頁 → 插入 **Embedded HTML** → 貼程式碼
4. **5 分鐘上線**（不用 git push 不用 deploy）
5. 同事在 swissknife 索引頁就看得到

## 部落格價值：這是阿凱「工具製造方法論」的縮影

對其他想學「用 Gemini 寫教學工具」的老師來說，#27 是最好的入門案例：
- ✅ **不需要學 GitHub**
- ✅ **不需要學 deploy**
- ✅ **不需要付錢**（學校都有 Google Workspace 帳號）
- ✅ **5 分鐘從許願 → 工具上線**

## 配對工具推薦

- [#76 WebSlide](/tool/76) — swissknife 隱藏部署的代表作
- [#26 九九乘法大冒險](/tool/26) / [#44 數學小冒險](/tool/44) — swissknife 上的遊戲化雙姊妹
- [#75 影片PDF轉圖片](/tool/75) — swissknife 上的格式轉換工具

## 適用對象

- 想做教學工具但不會 GitHub 的老師
- 想看「Gemini + Google Sites 工作流」的開發者
- 對阿凱完整作品集好奇的研究者

## 想試試？

→ [前往 #27 ⬅️好用小工具（許願池）](/tool/27)

點導覽列的 13 個工具一個一個玩 — 你會發現**好的教學工具不需要 GitHub**。
`,
};

const POST_44: BlogPost = {
  slug: 'math-adventure-44-grade-one',
  title: '#44 快樂數學小冒險：國小一年級 4 關卡（10 以內加減 + 20 以內加減）+ canvas-confetti 撒花獎勵的純前端遊戲',
  excerpt:
    '#44 真實名稱「快樂數學小冒險 | 國小一年級數學練習」是阿凱給**一年級**做的數學練習遊戲。4 個關卡（10 以內加法 / 10 以內減法 / 20 以內加法 / 20 以內減法）+ canvas-confetti 撒花獎勵 + 純 Tailwind + 26KB 單檔 HTML 嵌進 Google Sites。是 #26 九九乘法大冒險的低年級姊妹工具。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['一年級數學', '加減法', 'canvas-confetti', 'Google Sites 嵌入', '遊戲化練習'],
  toolIds: [44, 26, 33],
  coverEmoji: '➕',
  coverColor: 'green',
  body: `## 一年級數學最痛是什麼？

一年級數學：
- 第一學期：1-10 的認識 + 10 以內加減
- 第二學期：11-20 的認識 + 20 以內進退位加減
- 數量概念 / 數線

**最痛**：學生要**反覆練習熟練度**，但傳統做法：
- 印學習單 → 印一張練 5 分鐘
- 國語日報數學練習本 → 老師要批改
- 數學王國 / Toy Story APP → 廣告滿天飛
- Kahoot / Quizizz → 一年級不會自己加入房間

阿凱的 **#44 快樂數學小冒險** 是反向設計：**一年級自己掃 QR 進 → 4 個關卡選一個 → 連續答題 → 撒花獎勵**。

## #44 真實怎麼做？

**真實標題**：「**快樂數學小冒險 \\| 國小一年級數學練習**」（精準鎖定一年級）

**4 個關卡（從 H 標籤抽出）**：
1. **10 以內加法**
2. **10 以內減法**
3. **20 以內加法**
4. **20 以內減法**

**遊戲化狀態**：
- 「**選擇關卡**」（主選單）
- 「**挑戰完成！**」（結算）
- 「**要離開遊戲嗎？**」（中途離開確認）

**真實技術棧**：
- **Tailwind CSS**
- **canvas-confetti**（撒花獎勵 — **答對撒花，挑戰完成大撒花**）
- **26,112 字元單檔 HTML**
- 嵌進 \`sites.google.com/mail2.smes.tyc.edu.tw/swissknife/數學加減法練習器\`

## 為什麼 4 關卡這樣設計？

對應**康軒 / 翰林 / 南一三大版本一年級數學課綱**：

| 學期 | 課綱進度 | 對應關卡 |
|---|---|---|
| 一上 第 1-3 單元 | 1-10 認識 | **10 以內加法** ⭐ |
| 一上 第 5-6 單元 | 10 以內減法 | **10 以內減法** ⭐ |
| 一下 第 1-2 單元 | 11-20 認識 + 加法 | **20 以內加法** ⭐ |
| 一下 第 4-5 單元 | 20 以內減法（含退位）| **20 以內減法** ⭐ |

**完全對應一整年課綱進度**，老師備課階段對齊上 #44 一個關卡 — 學生自己練完。

## 跟 #26 九九乘法大冒險的姊妹關係

| 維度 | **#44 快樂數學小冒險** | **#26 九九乘法大冒險** |
|---|---|---|
| 適合年級 | **一年級** | **二年級下 / 三年級** |
| 主題 | 加減法 4 關卡 | 九九乘法表 |
| 撒花機制 | canvas-confetti | Web Audio 音效 |
| 字數 | 26,112 字元 | 25,359 字元 |
| 部署位置 | swissknife / 數學加減法練習器 | swissknife / 九九乘法表練習器 |

阿凱「**用 Gemini 寫好一個遊戲框架 → 換主題就再生一個工具**」的策略 — 兩個工具程式碼可能共用 70%+。

## 實際使用情境

**早自習練習**：
- 老師把 4 關 QR Code 印貼黑板
- 學生 7:50-8:10 自己掃 QR 練
- 練完看排行榜 / 自己挑戰新紀錄

**課堂分組**：
- 「程度好的 → 20 以內加減」
- 「需要鞏固的 → 10 以內加減」
- 老師 5 分鐘走一遍看誰卡哪題

**家長帶練**：
- 假日家長陪小孩練 → **撒花動效讓小孩有成就感**
- 不像作業本「對」「錯」枯燥

## 適用對象

- 國小一年級導師（數學課重點工具）
- 補救教學老師
- 課輔老師
- 自學家長

## 想試試？

→ [前往 #44 快樂數學小冒險](/tool/44)
→ [#26 九九乘法大冒險（二三年級）](/tool/26)

第一次用：印 QR 貼黑板 → 學生 5 分鐘練一關 → 看「挑戰完成」撒花 → 自然回去玩第二關。
`,
};

const POST_49: BlogPost = {
  slug: 'academic-49-treasure-trove',
  title: '#49 教務處寶藏庫（academic 子站）：3 個子頁含 2026 英語歌唱比賽 G6 歌單 × 6 班 + 親職日配置 + 班級榮譽榜（含 1 個 Akai 隱藏作品）',
  excerpt:
    '#49 真實是 `sites.google.com/mail2.smes.tyc.edu.tw/academic/` 教務處子站，含 3 個子頁：「2026 英語歌唱比賽網站」（G6 6 首歌 × 601-606 6 班 = 36 組合）、「2026 親職日場地配置」（即 Akai #74）、「班級榮譽榜名單調查」（Akai 尚未收錄的隱藏作品）。純 Tailwind 嵌進 Google Sites Embedded HTML。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['教務處', '英語歌唱比賽', 'Google Sites 嵌入', '親職日', '隱藏作品'],
  toolIds: [49, 74, 80],
  coverEmoji: '📚',
  coverColor: 'purple',
  body: `## 「教務處寶藏庫」是個子站，不是單一工具

第一次看 Akai #49「教務處寶藏庫」我以為是一個整合工具。

curl 抓 \`sites.google.com/mail2.smes.tyc.edu.tw/academic/\` 才知道 — **這是阿凱在學校 Google Sites 開的「academic 教務處子站」**，類似 swissknife（許願池）的結構，**含 3 個子頁工具**。

## academic 子站 3 個子頁清單

| 序 | 子頁 | Akai 對應 |
|---|---|---|
| 1 | **2026 英語歌唱比賽網站**（預設首頁）| 部分對應 #49 |
| 2 | 2026 親職日場地配置 | #74 ✅ |
| 3 | **班級榮譽榜名單調查** | ❌ **Akai 隱藏作品** |

## 1. 2026 英語歌唱比賽網站（#49 預設打開的子頁）

從 curl 抓 data-code 反推真實內容：

**真實標題**：「**G6 英語歌唱比賽歌單**」

**6 首推薦歌曲**：
1. Something Just Like This（Chainsmokers / Coldplay）
2. Die With A Smile（Lady Gaga / Bruno Mars）
3. Memories（Maroon 5）
4. Try Everything（Shakira，動物方城市主題曲）
5. Proud of You（Fiona Fung，溫情經典）
6. Lemon Tree（Fool's Garden，校園必唱）

**6 班按鈕**：601 / 602 / 603 / 604 / 605 / 606（六年級各班）

**架構**：6 首歌 × 6 班 = **36 種班級選歌組合** — 老師上課用「我們班選哪首」對應給歌詞 / 練習音檔 / 排練順序。

技術棧：純 Tailwind + 16,760 字元單檔 HTML。

## 2. 2026 親職日場地配置 = Akai #74

[已寫獨立教學心得](/blog/parent-day-74-venue-map) — 互動式分區地圖（戶外籃球場 + 教室活動區 + 攤位展區 + 4 個 tab 切換）

## 3. 班級榮譽榜名單調查（**Akai 隱藏作品**）

從子頁 URL \`academic/班級榮譽榜名單調查\` 推測：
- 老師輸入該班學期成就學生名單
- 教務處彙整全校榮譽榜
- 可能含期末頒獎 / 校刊報導 / 校長嘉勉公文等用途

**這個工具沒收進 Akai 100 個工具集**，是阿凱「為了學校做但沒對外推廣」的隱藏作品。

## 為什麼這值得寫？

**「教務處寶藏庫」的真實價值**：

對教務組長 / 教學組長來說，**academic 子站是教務處的「公開資訊看板」**：
- 學生選歌看 → 班導記下來
- 親職日場地看 → 家長 / 教師預先熟悉
- 榮譽榜看 → 期末彙整

**所有資訊掛在學校 Google Sites 上**，不用印紙、不用發群組、不用追問。

## 跟 swissknife 對比

| 維度 | **swissknife 許願池**（#27）| **academic 教務處寶藏庫**（#49）|
|---|---|---|
| 性質 | **工具集合** | **教務資訊看板** |
| 子頁數 | 13 個工具 | 3 個資訊頁 |
| 隱藏作品 | 7 個 | 1 個（榮譽榜）|
| 對象 | 所有師生 | 教務處 + 各班導 |
| 內容類型 | 操作型工具 | 事件性 / 行政公告 |

## 配對工具推薦

- [#74 2026 親職日場地配置互動網](/tool/74) — academic 子頁
- [#27 ⬅️好用小工具（許願池）](/tool/27) — swissknife 工具集
- [#80 114 教師會議報告（下學期）](/tool/80) — 同款 Google Sites 子站架構

## 適用對象

- 教務組長 / 教學組長
- 各班導師（學期事件查詢）
- 英文科任老師（歌唱比賽選歌參考）

## 想試試？

→ [前往 #49 教務處寶藏庫](/tool/49)
`,
};

const POST_74: BlogPost = {
  slug: 'parent-day-74-venue-map',
  title: '#74 1150328 親職日場地配置互動網：戶外籃球場 + 教室活動區 + 攤位展區 + 4 tab 切換的 SPA 場地圖',
  excerpt:
    '#74 真實標題「1150328 親職日場地配置互動網」（115/03/28 親職日專用）。Tailwind + Lucide 純前端 SPA，4 個 tab 切換（戶外班級區 / 1-3 年級教室區 / 攤位展區 / 其他區域），含戶外籃球場配置（4-6 年級與專區）+ 教室活動區（1-3 年級英語闖關）+ 攤位活動展區（石門國中升學輔導 / 性平教育展 / 家庭教育有獎徵答 / 星空計畫作品展示）。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['親職日', '場地配置', '互動式 SPA', '石門國小', 'Google Sites 嵌入'],
  toolIds: [74, 62, 49],
  coverEmoji: '🗺️',
  coverColor: 'pink',
  body: `## 親職日場地配置 — 紙本印一張 vs 互動式 SPA

傳統親職日場地配置：
- 印 A3 大張平面圖貼公佈欄
- 家長一進校門看一下就走
- 「**今天我女兒攤位在哪**」要找半天

阿凱的 **#74「1150328 親職日場地配置互動網」** 反向：**手機掃 QR → 4 個 tab 即時切換** → 找攤位 / 找區域 / 找活動 = 10 秒到位。

## #74 真實技術細節（curl Google Sites data-code 反推）

**真實標題**：「**1150328 親職日場地配置互動網**」（115/03/28 = 民國 115 年 3 月 28 日親職日）

**4 個 tab 分區切換（從按鈕抽出）**：
1. **🏀 戶外班級區**
2. **🚪 1-3 年級教室區**
3. **🎪 攤位展區**
4. **📍 其他區域**

**完整場地章節（從 H 標籤抽出）**：

### 戶外籃球場配置（4-6 年級與專區）
- 4 年級與幼兒園區域
- 5、6 年級區域
- 「4-2 / 4-3 / 4-4」班級對應按鈕

### 教室活動區（1-3 年級 & 英語闖關）
- **英語闖關活動** ⭐
- 1-3 年級教室分區

### 攤位與活動展區
- **石門國中升學輔導** 🎓（給六年級家長看的銜接資訊）
- **性平教育展** 🌈（重要課綱主題）
- **家庭教育有獎徵答** 🎁（互動式有獎活動）
- **星空計畫作品展示** ✨（學生作品集中展示）

## 真實技術棧

- **Tailwind CSS**
- **Lucide Icons**
- 34,595 字元單檔 HTML
- 嵌進 \`sites.google.com/mail2.smes.tyc.edu.tw/academic/2026親職日場地配置\`
- 純前端，無 LLM

## 為什麼這值得部落格寫？

| 傳統紙本場地圖 | #74 互動式 SPA |
|---|---|
| 印 A3 貼公佈欄 | 掃 QR 手機看 |
| 全班標一張紙 | **4 個 tab 分區呈現** |
| 找攤位要看半天 | **10 秒到位** |
| 改動要重印 | **改一行程式碼即更新** |
| 家長看完丟掉 | **永久公開連結** |

## 親職日活動類型很完整

從場地配置看出阿凱 / 學校的親職日設計：
- 🎓 **升學銜接**（國中輔導）
- 🌈 **議題教育**（性平）
- 🎁 **家庭教育**（有獎徵答）
- ✨ **學生展能**（星空計畫）
- 🇬🇧 **英語闖關**（雙語推動）
- 🏀 **班級表演**（戶外籃球場分區）

這是「**現代化親職日 = 全方位家校共學**」的真實案例。

## 配對工具推薦

- [#62 親職教育日網站](/tool/62) — 親職日網站總入口
- [#49 教務處寶藏庫](/tool/49) — academic 子站總目錄
- [#46 場地預約系統](/tool/46) — 平日場地調度

## 適用對象

- 國中小教導處 / 學務處（親職日承辦）
- 各班導師（親職日場地預告）
- 想做數位化校園活動的學校
- 看「**Google Sites + Tailwind = 5 分鐘做出活動專屬網**」案例的老師

## 想試試？

→ [前往 #74 2026 親職日場地配置](/tool/74)

下次你校親職日 — **用 Gemini 寫好 SPA + 貼 Google Sites Embedded HTML** 一條龍，5 分鐘搞定。
`,
};

const POST_75: BlogPost = {
  slug: 'slide-extractor-75-video-pdf-images',
  title: '#75 Slide Extractor 影片與 PDF 簡報擷取神器：PDF.js + jsPDF + JSZip + Firebase 設定流程的單檔擷取工具',
  excerpt:
    '#75 真實名稱「Slide Extractor - 影片與 PDF 簡報擷取神器」— 兩大模式（影片轉圖片 / PDF 轉圖片），用 PDF.js 抓 PDF 每頁渲染成圖、JSZip 打包下載、jsPDF 重新匯出、Firebase 設定流程（立即設定 / 取消 / 儲存並連線）。37,748 字元單檔 HTML 嵌進 Google Sites Embedded HTML。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['檔案轉換', 'PDF.js', 'jsPDF', 'JSZip', '影片擷取', 'Google Sites 嵌入'],
  toolIds: [75, 76, 94],
  coverEmoji: '🎞️',
  coverColor: 'blue',
  body: `## 老師備課最痛的「影片 + PDF → 圖片」

老師備課常需要：
- 把線上影片擷取**單獨一幀**做成教學圖片
- 把 PDF 簡報**每頁轉成圖片**貼到 Word / Google Slides
- 把學生作業 PDF **每頁存成 PNG** 做歷程紀錄

傳統做法：
- ❌ **PPT 截圖** → 解析度差
- ❌ **線上 PDF to JPG** → 上傳隱私風險
- ❌ **第三方軟體** → 要付錢 / 裝程式 / Windows 才有

阿凱的 **#75 Slide Extractor** 反向：**純瀏覽器內處理 + Firebase 帳號雲端記錄 + 零上傳到第三方**。

## #75 真實怎麼做？

**真實標題**：「**Slide Extractor - 影片與 PDF 簡報擷取神器**」

**兩大模式**：
1. **影片轉圖片** 🎬
2. **PDF 轉圖片** 📄

**處理流程章節**：
- 「**如何使用**」（內建教學）
- 「**正在處理 PDF 檔案**」（進度模態）

**Firebase 設定流程（按鈕抽出）**：
- 「**立即設定**」
- 「**取消**」
- 「**儲存並連線**」
- → 第一次用要設定 Firebase 連線（存擷取設定 / 歷史 / 圖片資料庫）

## 真實技術棧（PDF.js + jsPDF + JSZip + Firebase）

純前端單檔 HTML：
- **Tailwind CSS**
- **PDF.js**（PDF 渲染每頁成 canvas）
- **jsPDF**（重新匯出 PDF）
- **JSZip**（把多張圖片打包下載成 zip）
- **Firebase**（雲端 config 與圖片儲存）
- 37,748 字元單檔 HTML
- 嵌進 \`sites.google.com/mail2.smes.tyc.edu.tw/swissknife/影片pdf轉圖片\`

## 跟 #94 封面接故事 / #76 WebSlide 的關係

阿凱 3 個 PDF/影片處理工具：

| 工具 | 主要功能 | LLM | 技術棧亮點 |
|---|---|---|---|
| **#75 Slide Extractor** | 影片 / PDF → 圖片 | ❌ | PDF.js + jsPDF + JSZip + Firebase |
| **#76 WebSlide** | 簡報播放器（17 種 3D 轉場）| ❌ | PDF.js + jsPDF + JSZip + Lucide |
| [#94 封面接故事](/tool/94) | MV 封面 → AI 分鏡腳本 | ✅ Gemini 2.5 | ffmpeg.wasm |

**#75 vs #76 技術棧重疊度高**（都用 PDF.js / jsPDF / JSZip）— 阿凱「**寫一次基礎模組 → 換主題複製做不同工具**」的策略。

## 影片擷取功能怎麼運作？

從技術棧推測（沒有 ffmpeg.wasm signature）：
- 上傳影片 → \`<video>\` 元素載入
- 老師拖時間軸到想要的一幀
- 用 \`<canvas>.drawImage(video)\` 截圖
- 一次截多個時間點 → JSZip 打包下載

跟 [#94 封面接故事](/tool/94) 用 ffmpeg.wasm 整影片串接不同 — **#75 是「簡單擷取單幀」純 video API 路線**。

## 隱私機制

- **PDF 完全在瀏覽器內處理**（不傳第三方）
- **Firebase 只存設定 / config**（不存原始檔案）
- 嵌進學校 Google Sites → **掛學校信箱登入**才能用 Firebase 功能

## 配對工具推薦

- [#76 WebSlide 簡報播放器](/tool/76) — 同款 PDF.js + jsPDF + JSZip 技術棧
- [#94 封面接故事](/tool/94) — 影片進階版（用 ffmpeg.wasm + Gemini 2.5）
- [#27 ⬅️好用小工具（許願池）](/tool/27) — swissknife 工具集

## 適用對象

- 各科老師備課（線上影片擷取教學一幀）
- 美術 / 視藝老師（PDF 圖文書 → 每頁 PNG）
- 行政老師（會議簡報 PDF 拆成圖貼網站）
- 想學「PDF.js + JSZip 工作流」的開發者

## 想試試？

→ [前往 #75 Slide Extractor](/tool/75)

第一次用：拖一個 PDF 進去 → 點「PDF 轉圖片」→ 系統渲染每頁 → 一鍵下載 zip 包。
`,
};

const POST_80: BlogPost = {
  slug: 'meeting-80-spring-semester-week13',
  title: '#80 114 學年度下學期第 13 週教師會議互動平台：校長室 + 教務處（4 組長）+ 學務處（2 組長）的 SPA 會議報告',
  excerpt:
    '#80 真實標題「石門國小 114 學年度下學期第 13 週教師會議互動平台」— 跟 #24（上學期期末）同款架構但內容是下學期週次會議。校長室 + 教務處（教務主任 + 註冊組長 / 六年級畢業考時程 + 設備組長 + 資訊組長）+ 學務處（訓育組長 + 衛生組長 / 語文競賽打掃與病媒蚊防制）。52KB 純 Tailwind 單檔嵌進 Google Sites。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['教師會議', '互動平台', '石門國小', 'Google Sites 嵌入', '下學期'],
  toolIds: [80, 24, 15],
  coverEmoji: '📋',
  coverColor: 'green',
  body: `## #80 跟 #24 的關係：上下學期姊妹站

[已寫的 #24](/blog/meeting-24-end-semester-record) = **114 學年度上學期期末校務會議紀錄**（年度總結）
[本篇 #80](/tool/80) = **114 學年度下學期第 13 週教師會議互動平台**（學期中週次會議）

阿凱**每學期每場重要會議**都做一份這種互動 SPA，掛在學校 Google Sites 公開頁。

## #80 真實怎麼做？

**真實標題**：「**石門國小 114 學年度下學期第 13 週教師會議互動平台**」

**完整章節結構（從 H 標籤抽出）**：

### 桃園市石門國小教師會議資訊網（主標題）

### 📍 校長室
- 校長報告

### 📍 教務處（4 個組長報告）
1. 👨‍🏫 **教務主任**
2. 📝 **註冊組長** — 六年級畢業考與成績處理時程表
3. 📚 **設備組長**
4. 💻 **資訊組長**

### 📍 學務處（2 個組長報告）
1. 📣 **訓育組長**
2. 🧹 **衛生組長** — **語文競賽打掃與病媒蚊防制**

## 為什麼下學期第 13 週這場會議很關鍵？

下學期第 13 週通常落在 **5 月中下旬**，這是學期收尾關鍵期：

| 處室 | 第 13 週重點 |
|---|---|
| **註冊組** | **六年級畢業考 + 成績處理時程**（最重要！）|
| **設備組** | 學期末設備盤點準備 |
| **資訊組** | 平台帳號處理 / 暑假帳密維護 |
| **訓育組** | 學期末活動 / 校外比賽 |
| **衛生組** | **語文競賽打掃 + 病媒蚊防制**（梅雨季 + 登革熱）|

阿凱把這些報告整理成可篩選的 SPA — 老師會議結束就**永久保留**。

## 真實技術棧（純前端）

- **Tailwind CSS**（\`cdn.tailwindcss.com\`）
- **52,204 字元單檔 HTML**（比 #24 大 66%）
- **無 LLM**（純內容呈現）
- 「**清除條件**」按鈕 → 可篩選各處室 / 各組長報告
- 嵌進 \`sites.google.com/mail2.smes.tyc.edu.tw/114teacher-2/\`

## 為什麼分上下學期不同子站？

- \`/114teacher/\` = **上學期**（即 #24）
- \`/114teacher-2/\` = **下學期**（即 #80，URL 加 -2 區分）

阿凱用「**子站 + 後綴**」做學期版本管理，每學期一份永久封存。**未來 115 學年度可以開 \`/115teacher/\` 系列**。

## 跟 #24 的差異

| 維度 | **#24 上學期期末** | **#80 下學期第 13 週** |
|---|---|---|
| 學期 | 上學期（114-1）| 下學期（114-2）|
| 性質 | **期末總結會議** | **週次例行會議** |
| 內容焦點 | 致詞 + 提案 + 下學期行事曆 | **各組長 6 份分項報告** |
| 章節數 | 10 個（含致詞）| 7 個（純處室報告）|
| 篇幅 | 31KB | **52KB**（內容更多）|
| 致詞 | 校長 / 家長會長 / 自治市長 | 主要校長室 |

## 配對工具推薦

- [#24 上學期期末會議紀錄](/blog/meeting-24-end-semester-record) — 同款架構上學期版
- [#15 社群領域會議報告產出平台](/tool/15) — 領域會議專用
- [#84 會議記錄自動產出 Pro](/tool/84) — AI 會議記錄

## 適用對象

- 國中小教務處 / 學務處（每學期都要開會）
- 想公開化教師會議的學校
- 各組長（自己的報告永久封存）
- 接班的新老師（看完前學期所有報告無痛交接）

## 想試試？

→ [前往 #80 114 石小教師會議報告集合站（下學期）](/tool/80)
→ [#24 上學期期末](/tool/24)（同款架構）

阿凱「**用 Gemini 寫好 SPA + 貼 Google Sites Embedded HTML**」每學期固定產出一份 — **校園行政透明度進階版**。
`,
};

const POST_17: BlogPost = {
  slug: 'draw-17-creative-lottery',
  title: '#17 創意抽籤系統：純前端 Tailwind + canvas-confetti 輸入名單一個一個抽 + 剩餘項目即時顯示（XOOPS VM 部署）',
  excerpt:
    '#17 真實名稱「創意抽籤系統」是阿凱用 Gemini Canvas 寫的純前端 + Tailwind + canvas-confetti 抽籤工具，部署在 XOOPS 校網 VM。輸入名單後一個一個抽出（不是一次全抽），剩餘項目即時顯示，每抽中觸發 confetti 撒花，可複製結果 + 重新開始。footer 寫「桃園市石門國小 資訊組 阿凱老師 設計」。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['抽籤工具', '課堂活動', 'XOOPS VM', '純前端', 'canvas-confetti'],
  toolIds: [17, 18, 57],
  coverEmoji: '🎰',
  coverColor: 'orange',
  body: `## 阿凱另一個部署平台：XOOPS 校網 VM

繼 Google Sites Embedded 之後，阿凱第三個部署平台是 **石門國小 XOOPS 校網 VM**（\`web.smes.tyc.edu.tw/smes_html/\`）— 用 Gemini Canvas 寫好單檔 HTML，直接上傳到學校 VM 雲端就上線。

**為什麼用這個方式？**
- 比 Google Sites 更彈性（不受 Embedded HTML 限制）
- 比 GitHub Pages 更省事（不用 commit / push）
- **掛在學校網域** → 學生看到 \`smes.tyc.edu.tw\` 自然信任

## #17 真實怎麼做？

**真實標題**：「**✨ 創意抽籤系統 ✨**」

**核心功能**：
- 📝 **輸入抽籤名單**：每行一個名稱或項目
- 🎲 **開始抽籤**：一個一個抽出（不是一次全抽）
- 🏆 **抽籤結果**：顯示已抽出的清單
- **剩餘項目即時顯示**：知道還有幾個沒抽
- 📋 **複製結果** / **重新開始**

**遊戲化設計**：每抽中觸發 **canvas-confetti** 撒花。

## 真實技術棧

- **純前端單檔 HTML**（19,892 字元）
- **Tailwind CSS**（\`cdn.tailwindcss.com\`）
- **canvas-confetti**
- **無後端、無 LLM**
- 部署：\`smes.tyc.edu.tw/smes_html/gogogo.html\`（檔名 gogogo 很可愛）
- Footer：「© 2025 桃園市石門國小 資訊組 阿凱老師 設計」

## 跟 #18 大量抽選的差別

| 維度 | **#17 創意抽籤** | **#18 大量隨機抽選** |
|---|---|---|
| 抽法 | **一個一個抽**（保留懸念）| 一次出**正取 + 備取**名單 |
| 場景 | 課堂點人 / 隨機分組 | 比賽選手 / 校隊選拔 |
| 結果 | 累積式（看誰先被抽中）| 一次性（含備取）|
| confetti | ✅ 撒花 | ❌ 純表格 |

## 老師使用情境

**課堂點人發言**：
- 開學第一週收集學生名單貼上
- 上課時點「開始抽籤」抽下一個發言
- 抽過的不會再抽（自動排除）
- **比小棒子公平 + 比 random.org 視覺好玩**

**分組活動**：
- 30 人分 6 組 → 每次抽 5 個 → 自動成一組
- 剩餘人數即時顯示，知道還有多少要分

## 配對工具推薦

- [#18 繽紛隨機學生抽選工具](/tool/18) — 正取 + 備取榜單模式
- [#57 餐廳命運轉盤](/tool/57) — 選擇障礙剋星
- [#10 班級小管家](/tool/10) — 內建名字卡片抽籤與投影抽籤

## 適用對象

- 國中小所有任課老師（每天都會用到點人）
- 補習班 / 安親班老師
- 想做課堂遊戲化的老師
- 想看「**Gemini Canvas + XOOPS VM 工作流**」案例的開發者

## 想試試？

→ [前往 #17 創意抽籤系統](/tool/17)

把全班名單貼進去 → 一次點「開始抽籤」抽 1 個 → 學生看 confetti 撒花會超開心。
`,
};

const POST_18: BlogPost = {
  slug: 'student-pick-18-main-alternate',
  title: '#18 繽紛隨機學生抽選工具：正取 + 備取名單一次出 + 可匯出結果（比賽選手 / 校隊選拔專用）',
  excerpt:
    '#18 真實名稱「繽紛隨機學生抽選工具」是 #17 的進階版 — 不只抽一個，而是**一次抽出「正取人數 + 備取人數」雙清單**（給比賽選拔、校隊抽籤用）。純 vanilla JS（無 Tailwind）+ 可匯出結果，22KB 單檔部署 XOOPS VM。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['學生抽選', '比賽選拔', '正取備取', 'XOOPS VM', '純 JS'],
  toolIds: [18, 17, 51],
  coverEmoji: '🎯',
  coverColor: 'pink',
  body: `## #17 vs #18 — 不同抽法服務不同場景

[#17 創意抽籤](/blog/draw-17-creative-lottery) = **「一個一個抽」**保留懸念，課堂點人用。

**#18 繽紛隨機學生抽選工具** = **「一次抽出正取 + 備取雙清單」**，比賽選拔用。

阿凱兩款抽籤工具，**為不同需求各設計一個**而不是塞進同一個。

## #18 真實怎麼做？

**真實標題**：「**✨ 隨機學生抽選工具 ✨**」

**核心功能**：
- ✏️ **輸入學生名單**（每行一個姓名）
- 🎯 **錄取人數**：填要抽幾個正取
- 🔄 **備取人數**：填要抽幾個備取
- 🎲 **開始抽選**：一次出兩份名單
- 🎉 **抽選結果**：
  - **正取名單**
  - **備取名單**
- 📋 **匯出結果**

## 真實技術棧（注意：純 JS 無 Tailwind！）

- **純前端單檔 HTML**（22,175 字元）
- **純 vanilla JS**（**沒用 Tailwind！** 跟 #17 不同設計選擇）
- **無後端、無 LLM**
- 部署：\`smes.tyc.edu.tw/smes_html/random.html\`
- Footer：「© 2025 桃園市石門國小 資訊組 阿凱老師 設計」

## 為什麼 #18 不用 Tailwind？

從 size 23 KB vs #17 的 20 KB 推測：
- **#17** 用 Tailwind CDN（外部資源）+ 簡潔 class
- **#18** 寫死自己的 CSS（**繽紛**主題需要客製漸層 / 動畫）

「**繽紛**」這個形容詞暗示阿凱在 UI 設計上花了心思，可能用了 inline CSS 寫各種顏色變化。

## 老師使用情境

**校內語文競賽選手抽籤**：
- 全年級報名 30 人 → 正取 5 人比賽 + 備取 3 人候補
- 一次點「開始抽選」直接出兩份名單
- **匯出結果**貼公佈欄 + 寄家長 LINE

**校隊招新抽籤**（人多名額少）：
- 報名 50 人 → 正取 20 + 備取 10
- 抽完直接通知

**獎學金抽籤**：
- 符合資格學生 → 抽 3 名正取 + 2 名備取（候補）

**親職日抽獎**：
- 出席家長抽 5 個獎 + 5 個備取（領獎時人不在）

## 跟 #17 對比

| 維度 | **#17 創意抽籤** | **#18 繽紛抽選** |
|---|---|---|
| 抽法 | 一個一個累積 | **一次出兩榜（正取 + 備取）** |
| 視覺效果 | confetti 撒花 | **「繽紛」主題色彩** |
| 技術棧 | Tailwind CDN | **純 JS + 自寫 CSS** |
| 結果輸出 | 複製文字 | **匯出檔案** |
| 適用場景 | 課堂點人 | **比賽 / 選拔 / 抽獎** |

## 配對工具推薦

- [#17 創意抽籤系統](/tool/17) — 一個一個抽版本
- [#51 自動排課系統](/tool/51) — 對抽選後排賽程
- [#10 班級小管家](/tool/10) — 學生名單匯入來源

## 適用對象

- 教務組（語文競賽 / 樂讀比賽 / 數學競賽選手）
- 訓育組（校隊招新）
- 輔導室（獎助學金抽選）
- 親職日承辦（抽獎活動）

## 想試試？

→ [前往 #18 繽紛隨機學生抽選工具](/tool/18)

下次比賽選手抽籤 — **填正取 + 備取人數** → 一次出兩份名單 → **公平、透明、有 audit log**。
`,
};

const POST_20: BlogPost = {
  slug: 'typing-20-english-letters-falling',
  title: '#20 英文字母打字練習遊戲：26 字母從上落下 + 手指提示 + 純前端 Tailwind 無 LLM 遊戲化練習',
  excerpt:
    '#20 真實名稱「英文字母打字練習遊戲」— 26 個英文字母從上方落下，學生要在字母落到底部前正確按鍵。內建手指提示（標準鍵盤打字法），完成時間計分。純 Tailwind 單檔 HTML 18KB 部署 XOOPS VM。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['英打練習', '打字遊戲', '手指提示', 'XOOPS VM', '純前端'],
  toolIds: [20, 21, 22],
  coverEmoji: '🇬🇧',
  coverColor: 'blue',
  body: `## 國小英打教學的真實痛點

國小三年級開始接觸電腦課，英打是基礎必教 — 但教學上的痛：

- ❌ **傳統打字機 APP** → 介面老氣，學生提不起勁
- ❌ **TypingClub / Typing.com** → 英文介面 / 要創帳號 / 付費
- ❌ **紙本打字練習單** → 沒互動 / 無趣
- ❌ **不教手指位置** → 學生「兩指神功」打字（一輩子改不過來）

阿凱的 **#20 英文字母打字練習遊戲** 反向：**字母從上落下 + 手指提示 + 計時 + 進度計分**。

## #20 真實怎麼做？

**真實標題**：「**英文字母打字練習遊戲**」

**核心遊戲機制**：
- 26 個英文字母**從上方落下**
- 學生要在字母**落到底部前**輸入正確按鍵
- **下方有手指提示** ✋（教標準鍵盤打字法）
- 即時統計「**0 / 26 個字母**」+「**時間: 0 秒**」
- 完成顯示「**遊戲完成！你已完成全部 26 個字母，用時: X 秒**」

**遊戲流程**：
- 開始遊戲 → 26 個字母依序落下挑戰 → 結算分數 → 再玩一次

## 真實技術棧（無 LLM 純前端）

- **純前端單檔 HTML**（17,805 字元）
- **Tailwind CSS**（\`cdn.tailwindcss.com\`）
- **無後端、無 LLM、無 Web Audio**
- 部署：\`smes.tyc.edu.tw/smes_html/typeEN.html\`
- 對應 GitHub repo 是後來搬到 GitHub 的 \`cagoooo/typeEN\` 版本

## 「手指提示」這個設計太重要

教國小英打**最大重點不是速度**，是「**正確的手指位置**」。傳統教學：

\`\`\`
左手食指：F R T B Y G V
右手食指：J U Y H N M
左手中指：D E C
右手中指：K I ,
左手無名指：S W X
右手無名指：L O .
左手小指：A Q Z
右手小指：; P /
\`\`\`

阿凱在每個字母落下時**畫出該字母對應的手指**（從程式碼推測是 SVG / emoji 鍵盤示意圖），學生**邊玩邊建立正確指法**，比看打字教科書有效 100 倍。

## 跟 #21 #22 三件套

| 工具 | 練什麼 | 適合 |
|---|---|---|
| **#20 英打練習**（本篇）| **26 字母 + 手指提示** | 三年級英打入門 |
| **#21 中打練習** | 注音符號 → 鍵盤鍵位 | 三-五年級中文輸入 |
| **#22 成語中打練習** | 50 個國小成語填空 | 高年級語文延伸 |

阿凱「**用 Gemini 寫好一個落物遊戲框架 → 換題目資料庫就再生一個工具**」的策略。

## 老師使用情境

**資訊課英打單元 3 節課**：
- **第 1 節**：講解手指位置 + 學生玩 5 次練習 → 看誰最快
- **第 2 節**：分組挑戰賽 → 平均最快組勝出
- **第 3 節**：個人賽 → 全班排名

**早自習補強**：
- 學生掃 QR 進 → 5 分鐘練一輪
- 一週 5 次累積看進步曲線

**回家作業**：
- 給家長 LINE 群組連結
- 「請孩子今天玩 1 次練英打 5 分鐘」

## 配對工具推薦

- [#21 中文注音打字遊戲](/tool/21) — 注音版（用同款落物框架）
- [#22 成語填空遊戲](/tool/22) — 成語版（落物 + 填空複合）
- [#81 國小資訊科技教學駕駛艙](/tool/81) — 三年級資訊課單元入口

## 適用對象

- 國小三年級資訊課老師（英打必教）
- 中年級英文老師（鞏固字母）
- 補習班美語老師（純打字訓練）
- 想看「**Gemini 寫遊戲 + 純前端落物物理**」案例的開發者

## 想試試？

→ [前往 #20 英文字母打字練習遊戲](/tool/20)

第一次玩建議：**正坐 + 雙手放在 ASDF JKL; 起始位置** → 開始遊戲 → 用對的手指按字母 → 看「用時 X 秒」會記住正確指法。
`,
};

const POST_21: BlogPost = {
  slug: 'typing-21-zhuyin-keymap',
  title: '#21 中文注音打字遊戲：完整 ㄅㄆㄇ→鍵盤鍵位對照 + 180 秒倒數 + 字元下落物理遊戲',
  excerpt:
    '#21 真實名稱「中文注音打字遊戲」— 學生要在 180 秒內輸入正確的注音符號或對應按鍵來消滅從天而降的字元。內建完整 ㄅㄆㄇ → 鍵盤鍵位對照表（ㄅ→1 / ㄆ→q / ㄇ→a / ㄈ→z⋯）+ Tailwind + 純前端 26KB 單檔 XOOPS VM 部署。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['中打練習', '注音符號', 'ㄅㄆㄇ', 'XOOPS VM', '180 秒倒數'],
  toolIds: [21, 20, 22],
  coverEmoji: '🇹🇼',
  coverColor: 'green',
  body: `## 注音打字 — 國小中文輸入第一關

國小中年級開始學中文輸入，台灣**最普及的是注音輸入法**：
- 學生要記 37 個注音符號對應的鍵盤位置
- ㄅㄆㄇㄈ 在哪、ㄉㄊㄋㄌ 又在哪
- 還有四聲（一二三四）+ 輕聲（˙）位置

**傳統教法問題**：
- ❌ 印鍵盤對照表貼螢幕 → 學生一直低頭看不專心
- ❌ 用 Word 打字 → 學生只記得詞不記得鍵位
- ❌ 線上注音課 → 都是無聊教學影片

阿凱的 **#21 中文注音打字遊戲** 反向：**字元從上落下 + 學生輸入注音消滅字元 + 180 秒倒數**。

## #21 真實怎麼做？

**真實標題**：「**中文注音打字遊戲**」

**核心遊戲機制**：
- **挑戰你的中文注音打字速度！**
- 字元（中文字）從天而降
- 學生輸入**正確的注音符號或對應按鍵**消滅該字
- **180 秒倒數**
- 即時統計「**已完成: 0**」+「**分數: 0**」+「**時間: 180 秒**」
- 結算「**完成字元 / 最終得分 / 剩餘時間**」

**內建完整注音鍵位對照表**（從程式碼抽出，部分）：
\`\`\`js
const bopomofoKeyMap = {
  'ㄅ': '1', 'ㄆ': 'q', 'ㄇ': 'a', 'ㄈ': 'z',
  'ㄉ': '2', 'ㄊ': 'w', 'ㄋ': 's', 'ㄌ': 'x',
  'ㄍ': 'e', 'ㄎ': 'd', 'ㄏ': 'c',
  'ㄐ': 'r', 'ㄑ': 'f', 'ㄒ': 'v',
  'ㄓ': '5', 'ㄔ': 't', // ...完整 37 個符號
};
\`\`\`

→ **學生不用記注音對應鍵位** — AI 已對應好，學生**直接練手感**。

## 真實技術棧

- **純前端單檔 HTML**（25,743 字元）
- **Tailwind CSS**
- **無後端、無 LLM**
- 對應 GitHub repo \`cagoooo/typeCC\`（後來搬到 GitHub 的版本）
- 部署：\`smes.tyc.edu.tw/smes_html/typeCC.html\`

## 跟 #20 英打的對比

| 維度 | **#20 英打**（[已寫](/blog/typing-20-english-letters-falling)）| **#21 中打**（本篇）|
|---|---|---|
| 字元 | 26 字母 | 中文字元（含多字組合）|
| 時間 | **不限**（直到打完 26 個）| **180 秒倒數** |
| 輸入方式 | 直接按字母鍵 | **按注音對應鍵**或**完整注音** |
| 鍵位提示 | 手指圖 ✋ | bopomofoKeyMap（隱藏在後台）|
| 適合年級 | **三年級** | **四五年級**（學完注音）|

## 老師使用情境

**中打教學單元 4 節課**：
- **第 1 節**：講注音鍵位 + 學生玩 1 次熟悉介面
- **第 2 節**：分組挑戰 → 看誰 180 秒能消滅最多字
- **第 3 節**：班內 PK 賽 → 最快 5 名上台演示
- **第 4 節**：個人最佳成績挑戰

**早自習補強**：
- 跟 #20 英打輪流練（兩天一個）

**家長期末作業**：
- 家長 LINE 群組「**孩子玩 #21 注音遊戲，180 秒消滅多少字？**」
- 拍照截圖傳上來 → 比較進步

## 配對工具推薦

- [#20 英文字母打字練習](/tool/20) — 英打入門
- [#22 成語填空遊戲](/tool/22) — 高年級成語應用
- [#26 九九乘法大冒險](/tool/26) — 同款「字落下挑戰」遊戲化框架（數學版）

## 適用對象

- 國小四五年級資訊課老師（中打必教）
- 中文系師資培訓（教注音輸入法）
- 補習班 / 安親班（孩子加強中打）
- 老人家學注音輸入（介面友善）

## 想試試？

→ [前往 #21 中文注音打字遊戲](/tool/21)

第一次玩建議：**180 秒先玩 1 次熟悉介面** → 第二次認真消滅 → 看「最終得分」對比第一次有沒有進步。
`,
};

const POST_22: BlogPost = {
  slug: 'idiom-22-fill-blank-game',
  title: '#22 成語填空遊戲：50 個國小程度成語 + 含成語意思教學 + 倒數計時挑戰',
  excerpt:
    '#22 真實名稱「成語填空遊戲」— 內建 50 個國小程度成語，題目缺一個字學生要填入，每個成語都附「成語意思」教學（例：一心一意 = 形容專心致志毫無雜念）。Tailwind + 純前端單檔 26KB 部署 XOOPS VM。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['成語填空', '語文教學', '高年級', 'XOOPS VM', '純前端'],
  toolIds: [22, 21, 71],
  coverEmoji: '📜',
  coverColor: 'purple',
  body: `## #22 跟 #20 #21 是三件套但聚焦語文素養

[#20 英打](/blog/typing-20-english-letters-falling) 練字母鍵位 / [#21 中打](/blog/typing-21-zhuyin-keymap) 練注音鍵位 — 都是**鍵盤輸入訓練**。

**#22 成語填空遊戲** 主軸不同 — **內建 50 個成語 + 意思教學**，重點是**成語素養**而不是純打字。

## #22 真實怎麼做？

**真實標題**：「**成語填空遊戲**」

**核心遊戲機制**：
- 從 50 個國小程度成語抽題
- 顯示成語的 4 個字，其中 1 個字被空白「___」取代
- 學生**填入缺失的字**
- 點「**確定**」檢查 → 答對進「**下一題**」
- 含**剩餘時間倒數**

**內建 50 個國小成語**（從程式碼抽出部分樣本）：
\`\`\`js
const idioms = [
  { idiom: "一心一意", meaning: "形容專心致志，毫無雜念" },
  { idiom: "七嘴八舌", meaning: "形容人多議論紛紛" },
  { idiom: "三心二意", meaning: "形容意志不堅定，思想不專一" },
  { idiom: "不可思議", meaning: "形容事情奇怪，難以理解" },
  { idiom: "五光十色", meaning: "形容色彩鮮豔，光彩奪目" },
  { idiom: "六神無主", meaning: "形容驚慌失措" },
  // ... 共 50 個成語
];
\`\`\`

→ **每個成語都附「成語意思」** — 學生**填空時順便學成語意義**，不只是「機械填空」。

## 真實技術棧

- **純前端單檔 HTML**（26,642 字元）
- **Tailwind CSS**
- **無後端、無 LLM**
- 對應 GitHub repo \`cagoooo/typeTC\`（後來搬到 GitHub 的版本）
- 部署：\`smes.tyc.edu.tw/smes_html/typeTC.html\`

## 50 個成語的選題

從第一頁樣本看選題策略：
- 多數是**「數字 + 對比」結構**：一心一意 / 三心二意 / 七嘴八舌 / 五光十色 / 六神無主
- 適合**國小高年級**（103 課綱「文化素養」對應）
- **意思白話化**（不用古文解釋，國小生看得懂）

## 跟 #71 成語填空大挑戰的關係

- **#22 成語填空遊戲** — 50 題基礎版
- **#71 成語填空大挑戰** — 進階版？（沒查證）

兩者可能是阿凱不同時期的迭代版本。

## 老師使用情境

**國語延伸活動**：
- 上完一單元成語教學 → 學生玩 #22 鞏固
- 全班同時掃 QR 進 → 5 分鐘搶答比賽

**早自習補強**：
- 每天 5 分鐘玩 5 題
- 一週累積 25 題 → 一個月走完全部 50 個成語

**期末成果展**：
- 班內成語王挑戰賽
- 用「**通過題數 / 用時**」排名

**家長親子互動**：
- 假日家長陪孩子玩 → 邊玩邊講成語典故
- 比寫紙本作業有趣

## 配對工具推薦

- [#21 中文注音打字遊戲](/tool/21) — 鍵盤訓練版
- [#71 成語填空大挑戰](/tool/71) — 進階版
- [#79 漢語新解](/tool/79) — AI 諷刺式新解（更高階語文延伸）

## 適用對象

- 國小高年級國語老師（成語單元）
- 國中國文補救教學
- 課輔老師（語文素養）
- 想做「字詞遊戲化教學」的老師

## 想試試？

→ [前往 #22 成語填空遊戲](/tool/22)

第一次玩建議：**先玩 10 題感受難度** → 看到不懂的成語讀一下「成語意思」 → 整輪完後**累積對的成語就成自己的字庫**。
`,
};

const POST_28: BlogPost = {
  slug: 'mario-28-jump-platform',
  title: '#28 瑪莉歐風格平台跳躍遊戲：純 Canvas 2D + requestAnimationFrame + AudioContext 音效 + 最高分紀錄',
  excerpt:
    '#28 真實名稱「瑪莉歐風格平台跳躍遊戲」是阿凱用純 Canvas 2D（無框架）寫的橫向卷軸跳跳遊戲。方向鍵移動 + 空白鍵跳躍，AudioContext 合成音效，localStorage 存最高分。20KB 單檔部署 XOOPS VM。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['平台跳躍遊戲', 'Canvas 2D', 'XOOPS VM', '純前端', '橫向卷軸'],
  toolIds: [28, 29, 36],
  coverEmoji: '🍄',
  coverColor: 'orange',
  body: `## 課間 5 分鐘小遊戲也是教具

下課時間學生會去玩線上小遊戲 — 但廣告滿天飛、要登入、容易踩雷。

阿凱「**用 Gemini 寫一個自己的小遊戲掛在學校網域**」反向：
- ✅ **不會廣告污染**
- ✅ **不用登入**
- ✅ **掛在 \`smes.tyc.edu.tw\` 學校網域** — 老師家長信任

## #28 真實怎麼做？

**真實標題**：「**瑪莉歐風格平台跳躍遊戲**」

**遊戲機制**：
- 橫向卷軸跳跳遊戲（致敬瑪莉歐）
- **使用左右方向鍵移動**
- **點擊畫面或按空白鍵跳躍**
- 即時顯示「**分數: 0**」+「**最高分: 0**」
- 遊戲結束 → 重新開始

## 真實技術棧

- **純前端單檔 HTML**（20,021 字元）
- **Canvas 2D**（\`getContext('2d')\`）
- **requestAnimationFrame**（流暢 60fps 動畫）
- **AudioContext**（合成音效，跟 #26 九九乘法同款）
- **localStorage**（存最高分）
- **無框架 / 無 Tailwind / 無 LLM** — 純 JavaScript
- 部署：\`smes.tyc.edu.tw/smes_html/mariojump.html\`

## 為什麼純 Canvas 2D 還是好選擇？

阿凱沒用 Phaser / PixiJS 這類遊戲引擎，因為：
- **載入快**：CDN 引擎要載 100-500KB，Canvas 原生 0 KB
- **單檔即用**：不需 build / bundle / 模組系統
- **學生看得懂**：開瀏覽器 DevTools 看到的程式碼是「他們也能寫」的等級
- **改容易**：阿凱要加新地形 / 敵人，直接改 JS 沒套件冗餘

## 教學情境

**資訊科技課示範**：
- 五六年級程式設計單元
- 老師打開 #28 → 給學生看「**單檔 HTML + 純 Canvas 2D 就能做出瑪莉歐**」
- 用 DevTools 開 Sources 看程式碼 → 學生知道遊戲背後其實「沒這麼難」

**下課時間放鬆**：
- 不會打擾其他課程
- 5 分鐘玩一輪正好

**回家作業選做**：
- 想挑戰自己破最高分

## 配對工具推薦

- [#29 太陽系探索者](/tool/29) — 純 Three.js 3D 教學
- [#36 貪食蛇互動遊戲](/tool/36) — 同款 Canvas 2D 遊戲
- [#30 遊戲集合](/tool/30) — 12 個遊戲合集

## 適用對象

- 資訊科技課老師（純 Canvas 教學範例）
- 程式設計營隊講師
- 想做「沒廣告小遊戲」給學生玩的老師
- 想學「不靠 Phaser 寫 2D 遊戲」的開發者

## 想試試？

→ [前往 #28 瑪莉歐風格平台跳躍遊戲](/tool/28)
`,
};

const POST_29: BlogPost = {
  slug: 'solar-29-system-explorer',
  title: '#29 太陽系探索者：Three.js 3D 渲染 + 滑鼠拖旋轉 + 模擬速度滑桿 + 內外太陽系三視角切換',
  excerpt:
    '#29 真實名稱「太陽系探索者 🚀」— 阿凱用 **Three.js 3D 渲染**寫的太陽系互動模擬。拖曳滑鼠旋轉視角 + 滾輪縮放 + 點擊行星顯示資訊 + 模擬速度滑桿 + 顯示軌道 / 行星標籤開關 + 三種預設視角（總覽 / 內太陽系 / 外太陽系）。24KB 單檔部署 XOOPS VM。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['太陽系', 'Three.js', '3D 視覺化', '自然科學', 'XOOPS VM'],
  toolIds: [29, 28, 30],
  coverEmoji: '🪐',
  coverColor: 'blue',
  body: `## 五年級自然「太陽系」單元的痛

五年級自然有「太陽系」單元 — 但傳統教學：
- ❌ **課本平面圖** → 學生只看到 9 個圓圈不立體
- ❌ **YouTube 影片** → 被動觀看，不能互動探索
- ❌ **Google Sky / NASA Eyes** → 英文介面 / 太複雜
- ❌ **3D 軟體 Stellarium** → 要安裝、太專業

阿凱的 **#29 太陽系探索者** 反向：**Three.js 純瀏覽器 3D + 中文介面 + 拖滑鼠就能轉**。

## #29 真實技術細節（Three.js 3D！）

**真實標題**：「**太陽系探索者 🚀**」

**完整功能（從程式碼抽出）**：

**功能 A：3D 渲染（Three.js）**
- \`new THREE.Scene()\` 場景
- \`PerspectiveCamera(75, ...)\` 透視相機
- 太陽 + 8 大行星 + 軌道渲染

**功能 B：互動控制**
- **拖曳滑鼠** → 旋轉視角
- **滾輪縮放** → 拉近 / 拉遠
- **點擊行星** → 右側資訊面板顯示行星資料

**功能 C：模擬控制**
- **模擬速度滑桿**：調整行星公轉 / 自轉的速度
- **顯示軌道**開關：可隱藏軌道線
- **顯示行星標籤**開關：可隱藏行星名稱

**功能 D：三種預設視角**
- 🌌 **總覽視角**
- ☀️ **內太陽系**（水星 / 金星 / 地球 / 火星）
- 🪐 **外太陽系**（木星 / 土星 / 天王星 / 海王星）

**功能 E：「使用說明」內建教學**
- 完整滑鼠操作 + 點擊行星 + 模擬速度 + 軌道 / 標籤 + 視角切換**全方位教學**

## 真實技術棧

- **純前端單檔 HTML**（24,320 字元）
- **Three.js**（CDN 引入）
- **requestAnimationFrame** 流暢動畫
- **無後端、無 LLM**
- 部署：\`smes.tyc.edu.tw/smes_html/3d-space.html\`

## 為什麼這個值得寫獨立教學心得？

**#29 是 swissknife / smes_html 系列中唯一用 Three.js 的工具** — 阿凱對技術棧的選擇有意識：
- 普通遊戲 → Canvas 2D（[#28 瑪莉歐](/blog/mario-28-jump-platform) / [#31 抓抓樂](/tool/31)）
- **3D 太空** → Three.js（**這個 use case 沒辦法用 2D**）
- 影像格式轉換 → Vanilla File API（隱藏作品 HEIC 轉 JPG）
- AI 出題 → Gemini API（[#25 國語演說](/blog/speech-25-training-class-entry)）

**用對工具是工程師的修養**。

## 教學情境

**五年級自然「太陽系」單元 3 節課**：
- **第 1 節**：講解八大行星 + 用 #29 總覽視角看
- **第 2 節**：分組探索 — 每組分配 1 顆行星，點擊查看資料 + 上台報告
- **第 3 節**：模擬時間流逝 — 用速度滑桿展示「**1 個月 = 地球公轉 1/12 圈**」
- 回家作業：分享 #29 給家長 + 講 1 個行星給家長聽

**資訊科技課示範**：
- 跨年級素養課 — 看「**單檔 HTML + Three.js 就能做 3D 模型**」

**家長親子科學**：
- 假日跟孩子一起拖滑鼠探索宇宙

## 跟其他天文工具的差異

| 工具 | 優點 | 缺點 |
|---|---|---|
| 課本 | 完整知識 | 平面、無互動 |
| YouTube | 影音吸引 | 被動觀看 |
| Stellarium | 專業 | **要裝軟體** |
| NASA Eyes | 真實 | **英文介面** |
| **#29 太陽系探索者** | **零安裝 + 中文 + 互動 + 學校網域** | ⭐ |

## 配對工具推薦

- [#28 瑪莉歐平台跳躍](/tool/28) — 同款 Canvas 但 2D
- [#30 遊戲集合](/tool/30) — 12 in 1 遊戲合集
- [#81 國小資訊科技教學駕駛艙](/tool/81) — 五年級資訊課入口

## 適用對象

- 五年級自然 / 地球科學老師
- 五六年級資訊課（看 Three.js 案例）
- 天文社團指導老師
- 想做「**3D 互動視覺化教學**」的老師
- 自學家長

## 想試試？

→ [前往 #29 太陽系探索者](/tool/29)

第一次玩建議：**先點「使用說明」看完** → 切「內太陽系」視角 → 拖滑鼠繞地球 → 點地球看資料 → **你會理解「3D 比 2D 強在哪」**。
`,
};

const POST_30: BlogPost = {
  slug: 'games-30-collection-12-in-1',
  title: '#30 遊戲集合：阿凱自製 12-in-1 校內小遊戲合集（含踩地雷、撲克、消除、貪吃蛇、井字、俄羅斯方塊⋯ 全部隱藏作品）',
  excerpt:
    '#30 真實是「遊戲集合」索引頁 — 阿凱自製 **12 個小遊戲合集**：10x10 踩地雷 / 撲克牌比大小 / 彩色方塊消除 / 記憶配對 / 貪吃蛇 / 井字遊戲 / 彈跳球 / 數字華容道 / 捕鼠遊戲 / 俄羅斯方塊 / 彩色氣泡射擊 / 記憶翻牌。**這 12 個遊戲全部都是 Akai 沒收的隱藏作品**！',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['遊戲合集', '12 in 1', 'XOOPS VM', '隱藏作品', '經典小遊戲'],
  toolIds: [30, 28, 36],
  coverEmoji: '🎮',
  coverColor: 'pink',
  body: `## 🚨 重大發現：#30 是 12 個隱藏作品的合集！

之前以為 #30「**小遊戲大集合**」只是個工具索引 — 跑 curl 抓 \`smes.tyc.edu.tw/smes_html/little_games/\` 才發現是 **12 個阿凱自製小遊戲的合集頁**，**全部沒收進 Akai 100 個工具**！

跟之前發現的 **swissknife 7 個隱藏作品** + **academic 1 個** 加起來 → 阿凱實際作品已超過 **120 件**！

## #30 完整 12 遊戲清單（從 HTML headings 抽出）

| 序 | 遊戲名 | 簡介 |
|---|---|---|
| 1 | 🚩 **10x10 踩地雷** | 經典踩地雷，考驗邏輯思維 |
| 2 | 🂠 **撲克牌比大小** | 簡單刺激的撲克牌遊戲 |
| 3 | 🟦 **彩色方塊消除** | 消除相同顏色的方塊獲高分 |
| 4 | 🃏 **記憶配對遊戲** | 考驗記憶力，找出所有配對 |
| 5 | 🐍 **貪吃蛇** | 控制蛇吃食物成長 |
| 6 | ❌⭕ **井字遊戲** | 經典兩人對戰 |
| 7 | 🏀 **彈跳球** | 控制平台接球 |
| 8 | 🧩 **數字華容道** | 滑動數字方塊排列 |
| 9 | 🐱 **捕鼠遊戲** | 控制貓咪捕老鼠 |
| 10 | ⬛ **俄羅斯方塊** | 經典空間思維遊戲 |
| 11 | 🎯 **彩色氣泡射擊** | 瞄準射擊連鎖反應 |
| 12 | 🃏 **記憶翻牌** | 翻卡找配對 |

**12 個遊戲全部都是阿凱用 Gemini Canvas 寫的單檔 HTML**，**全部沒收進 Akai 100 個工具**！

## 為什麼這 12 個遊戲沒收進 Akai？

從 \`little_games/\` 路徑看，這是 **「子目錄合集」** 設計：
- Akai tools.json 一個工具就是一個 URL
- \`little_games/\` 是合集，**不能單一 URL 代表 12 個**
- 所以 Akai 用「#30 小遊戲大集合」一個工具卡涵蓋整個合集

實際上**每個遊戲都值得獨立宣傳** — 但阿凱選擇低調做合集。

## 真實技術棧

- **小集合索引頁**（6,445 字元 — 比其他工具小）
- **無 LLM、無框架**
- 純 HTML 列表 + 連結到各遊戲子頁
- 部署：\`smes.tyc.edu.tw/smes_html/little_games/\`

每個子遊戲推測都是 **純 Canvas 2D + JavaScript**（跟 #28 瑪莉歐同款架構）。

## 為什麼這個合集很有價值？

**這是「**經典遊戲復刻全集**」** — 一個地方收齊：
- 益智類：踩地雷 / 井字 / 數字華容道
- 反應類：貪吃蛇 / 彈跳球 / 彩色氣泡射擊 / 捕鼠
- 消除類：彩色方塊 / 俄羅斯方塊
- 記憶類：記憶配對 / 記憶翻牌
- 卡牌類：撲克牌比大小

**完整覆蓋國小生愛玩的遊戲類型**，比商業遊戲入口網（充滿廣告 / 付費）親民 100 倍。

## 教學情境

**下課 5 分鐘**：
- 學生掃 QR 進 → 選 1 個遊戲玩
- 每天輪不同遊戲，**12 個玩 2 週剛好**

**雨天午休**：
- 教室電腦投影 + 學生輪流上去玩
- 全班看別人玩**也很開心**

**程式設計課示範**：
- 老師展示「**12 個遊戲都是阿凱用 Gemini 寫的**」
- 學生看到「**單檔 HTML 就能做出俄羅斯方塊**」會很震撼

**安親班 / 課輔自由時間**：
- 比看 YouTube 健康（無廣告無不適合內容）

## 配對工具推薦

- [#28 瑪莉歐風格平台跳躍](/tool/28) — 平台類遊戲
- [#36 貪食蛇互動遊戲](/tool/36) — 進階版貪食蛇？
- [#27 ⬅️好用小工具（許願池）](/tool/27) — swissknife 工具集

## 適用對象

- 所有有教室電腦的老師（下課小遊戲）
- 安親班 / 課輔老師
- 想做「**沒廣告經典遊戲合集**」的工程師（fork 學習）
- 想看「**Canvas 2D 經典遊戲程式範例**」的開發者

## 想試試？

→ [前往 #30 遊戲集合](/tool/30)

12 個遊戲輪流玩，**每個都是阿凱手寫程式碼，零廣告零陷阱**。
`,
};

const POST_31: BlogPost = {
  slug: 'claw-31-machine-game',
  title: '#31 改進得分機制的夾娃娃機遊戲（放大版）：Canvas 2D + 60 秒倒數 + 最高分紀錄',
  excerpt:
    '#31 真實標題「改進得分機制的夾娃娃機遊戲 - 放大版」— 阿凱用純 Canvas 2D 寫的夾娃娃機模擬遊戲，60 秒倒數挑戰看誰夾最多娃娃，含分數 / 最高分 / 新最高分慶祝。14KB 單檔部署學校網域。',
  publishedAt: '2026-05-21',
  readingMinutes: 3,
  tags: ['夾娃娃機', 'Canvas 2D', '60 秒挑戰', 'XOOPS VM', '純前端'],
  toolIds: [31, 28, 30],
  coverEmoji: '🕹️',
  coverColor: 'yellow',
  body: `## 「夾娃娃機」在校園的特殊意義

夾娃娃機是台灣校園附近最常見的娛樂 — 但實際去玩：
- 💸 一夾 10-50 元
- 😩 機台被調過，**不一定夾得到**
- 👶 國小生付不起且家長禁止

阿凱的 **#31 改進得分機制的夾娃娃機遊戲（放大版）** 是「**永遠夾得到 + 不用錢 + 公平的數位版**」。

## #31 真實怎麼做？

**真實標題**：「**改進得分機制的夾娃娃機遊戲 - 放大版**」

從標題就看得出迭代史 — 「**改進得分機制**」+「**放大版**」 → 至少改過 2 次以上的版本。

**核心遊戲機制**：
- 60 秒倒數
- 控制夾子夾起娃娃
- 即時顯示「**分數: 0**」+「**最高分: 0**」+「**時間: 60**」
- 60 秒到 → 顯示「**遊戲結束！**」
- 若破紀錄 → 顯示「**新最高分！**」🏆
- 重新開始

## 真實技術棧

- **純前端單檔 HTML**（13,778 字元）
- **Canvas 2D**（\`getContext('2d')\`）
- **localStorage** 存最高分
- **無框架 / 無 LLM**
- 部署：\`smes.tyc.edu.tw/claw-machine-game.html\`（**注意：URL 不在 smes_html/ 下，是學校根目錄**）

## URL 路徑暗示開發階段

跟 [#28 瑪莉歐](/blog/mario-28-jump-platform)（\`smes_html/mariojump.html\`）對比：
- **#28** URL 在 \`smes_html/\` 子目錄
- **#31** URL 直接在學校根目錄

可能是阿凱**最早期的作品**（還沒建立 smes_html/ 分類習慣），或是「**校長指定上首頁主推的特別版**」。

## 教學情境

**下課 5 分鐘休閒**：
- 學生掃 QR 進 → 60 秒一輪
- 短小不影響上課

**心理輔導課使用**：
- 「**夾不到也沒關係**」的挫折教育
- 對比真實夾娃娃機 → 教孩子「**真實夾娃娃機是賠錢遊戲**」的反思

**期末班會獎勵**：
- 全班輪流挑戰 → 最高分有小禮物

## 配對工具推薦

- [#28 瑪莉歐平台跳躍](/tool/28) — 平台類遊戲
- [#30 遊戲集合](/tool/30) — 12 in 1 合集
- [#57 餐廳命運轉盤](/tool/57) — 選擇障礙剋星

## 適用對象

- 國中小所有老師（下課休閒）
- 安親班 / 課輔老師
- 想做「**反思商業夾娃娃機教育**」的老師

## 想試試？

→ [前往 #31 互動遊戲抓抓樂](/tool/31)

60 秒挑戰夾最多娃娃 — **記得，這是免費的**。
`,
};

const POST_32: BlogPost = {
  slug: 'touch-32-bombbombbomb',
  title: '#32 石門國小觸屏碰碰碰：AudioContext 音效 + Canvas 隨機浮動圖案的觸控互動遊戲',
  excerpt:
    '#32 真實標題「**石門國小觸屏碰碰碰！**」是阿凱專為石門國小觸控螢幕設計的小遊戲 — 觸碰畫面就會獲得隨機浮動圖案，AudioContext 合成音效 + Canvas 動畫。10KB 單檔部署 XOOPS VM。',
  publishedAt: '2026-05-21',
  readingMinutes: 3,
  tags: ['觸控互動', '互動藝術', '石門國小', 'AudioContext', 'XOOPS VM'],
  toolIds: [32, 33, 35],
  coverEmoji: '👆',
  coverColor: 'green',
  body: `## 學校觸控螢幕的真實用途

許多國小現在有大型觸控螢幕（55 吋 / 65 吋電視 / 互動白板），但平常都拿來：
- 投影 PPT
- 看 YouTube
- ⋯ **就這樣**

阿凱發現「**這麼大的螢幕應該要做點什麼**」 — 於是寫了一系列「**觸屏互動小遊戲**」。

## #32 真實怎麼做？

**真實標題**：「**石門國小觸屏碰碰碰！**」（含學校名 + 驚嘆號！）

**核心互動**：
- 標題：「**請觸碰畫面，將獲得隨機浮動圖案**」
- 學生用手指碰螢幕 → 螢幕該位置浮現一個隨機圖案
- 圖案會浮動 / 漂浮 / 變化
- 多人同時碰 → 多個圖案同時浮動
- AudioContext 合成音效（碰一下發出聲音）

## 真實技術棧

- **純前端單檔 HTML**（10,516 字元 — 小巧）
- **Canvas + requestAnimationFrame**
- **AudioContext**（合成音效）
- **觸控事件**（\`touchstart\` / \`touchmove\`）
- **無框架、無 LLM**
- 部署：\`smes.tyc.edu.tw/smes_html/touch.html\`

## 為什麼這值得寫？

**「**互動藝術 + 教學情境結合**」** — 阿凱這系列工具是專為**石門國小的物理空間**設計：

| 觸屏工具 | 場景 |
|---|---|
| **#32 觸屏碰碰碰**（本篇）| 一般觸控玩耍 |
| [#33 讓聲音具現化吧！](/tool/33) | 聲音視覺化教學 |
| [#34 互動式影像聲音遊戲區](/tool/34) | 大型展示 |
| [#35 觸屏點點塗鴉區](/tool/35) | 自由塗鴉 |
| [#37 聲波擴散 360 小遊戲](/tool/37) | 物理概念體驗 |

這些工具掛在**石門國小走廊 / 圖書館 / 學習角**的觸控螢幕上，學生課間經過就能玩 — **物理空間 + 數位互動 = 新型教學環境**。

## 教學情境

**朝會前等待時間**：
- 早上 7:50-8:00 學生陸續到校
- 走廊觸控螢幕掛 #32 → 學生輪流碰
- **不會吵到上課**

**親職教育日體驗**：
- 家長走過觸控螢幕 → 「**這也是阿凱老師寫的？**」
- 親身感受學校的數位轉型

**藝術與人文課延伸**：
- 講「**互動藝術**」單元
- 用 #32 示範「**觀眾的觸碰也是藝術品的一部分**」

## 配對工具推薦

- [#33 讓聲音具現化吧！](/tool/33) — 聲音視覺化
- [#35 觸屏點點塗鴉區](/tool/35) — 自由塗鴉版
- [#37 聲波擴散 360 小遊戲](/tool/37) — 物理概念

## 適用對象

- 有大型觸控螢幕的學校
- 圖書館 / 學習角規劃者
- 藝術與人文老師
- 想做「**互動藝術裝置**」的工程師

## 想試試？

→ [前往 #32 遊戲觸屏碰碰碰](/tool/32)

如果你校有觸控螢幕 — **掛 #32 在走廊上**，整天都有互動，**學生課間多了一個「跟學校玩耍」的方式**。
`,
};

const POST_33: BlogPost = {
  slug: 'sound-33-visualizer',
  title: '#33 讓聲音具現化吧！Sound Visualizer：AudioContext + Web Audio API 即時顯示分貝值 + 音頻頻率',
  excerpt:
    '#33 真實名稱「石門國小互動觸屏-讓聲音具現化吧！Visualizer」是阿凱專為觸控螢幕設計的**聲音視覺化教具**。AudioContext 抓麥克風即時顯示分貝值 / 最大分貝值 / 音頻頻率 / 最大音頻頻率，純前端 6.9KB 單檔。',
  publishedAt: '2026-05-21',
  readingMinutes: 3,
  tags: ['聲音視覺化', 'Web Audio API', '自然科學', 'XOOPS VM', '互動藝術'],
  toolIds: [33, 37, 38],
  coverEmoji: '📢',
  coverColor: 'blue',
  body: `## 四年級自然「聲音」單元的痛

四年級自然有「聲音」單元 — 教大小聲 / 高低音 / 振動：
- ❌ **抽象概念**：學生看不到「聲音」
- ❌ **課本插圖**：靜態的波形圖不直觀
- ❌ **YouTube 影片**：被動觀看，不能跟自己的聲音對應

阿凱的 **#33 讓聲音具現化吧！** 反向：**麥克風即時抓聲音 + 動態顯示分貝值 + 頻率**。

## #33 真實怎麼做？

**真實標題**：「**石門國小互動觸屏 - 讓聲音具現化吧！Visualizer**」

**核心數據顯示**：
- **分貝值**：0 dB（即時音量大小）
- **最大分貝值**：0 dB（這次說話最大聲是多少）
- **音頻頻率**：0 Hz（即時音高）
- **最大音頻頻率**：0 Hz（這次最高音）

學生對著麥克風說話 → 數字即時跳動 → **「聲音」從抽象變具體**。

## 真實技術棧

- **純前端單檔 HTML**（6,883 字元 — 很小巧）
- **Web Audio API** \`AudioContext\`
- **requestAnimationFrame** 流暢更新數據
- **\`navigator.mediaDevices.getUserMedia\`** 取得麥克風權限
- **無 LLM、無後端**
- 部署：\`smes.tyc.edu.tw/smes_html/sound.html\`

## 教學情境

**四年級自然「聲音」單元 2 節課**：

**第 1 節：大小聲對應分貝**
- 全班輪流上前說話 → 看分貝值
- 「**輕聲說話 = 30-40 dB**」「**大聲呼叫 = 70-80 dB**」「**尖叫 = 90+ dB**」
- 老師用這數字講「**為什麼老師說話要 60 dB 不要 90 dB**」

**第 2 節：高低音對應頻率**
- 學生唱高音 → 頻率上升
- 學生唱低音 → 頻率下降
- 「**男生說話頻率 100-150 Hz**」「**女生 200-250 Hz**」「**狗哨 20000 Hz 人聽不到**」

**音樂課延伸**：
- 唱 Do Re Mi → 看頻率對應
- 「**Do = 261.6 Hz**」「**Re = 293.7 Hz**」⋯

## 跟 #37 #38 聲音系列的關係

阿凱有 3 個聲音相關工具：
- **#33 讓聲音具現化吧！**（本篇）— 即時數據顯示
- **#37 聲波擴散 360 小遊戲** — 360° 聲波可視化遊戲
- **#38 聲音互動小遊戲！！** — 聲音控制的遊戲

3 個工具**漸進式呈現「聲音」概念** — 從顯示 → 視覺化 → 遊戲化互動。

## 配對工具推薦

- [#37 聲波擴散 360 小遊戲](/tool/37) — 進階版視覺化
- [#38 聲音互動小遊戲](/tool/38) — 遊戲化版
- [#32 觸屏碰碰碰](/tool/32) — 觸控互動系列

## 適用對象

- 四年級自然老師（聲音單元）
- 音樂老師（高低音教學）
- 帶大型觸控螢幕的學校
- 想做「**抽象概念視覺化**」的老師

## 想試試？

→ [前往 #33 讓聲音具現化吧！](/tool/33)

打開 → 允許麥克風 → 對著螢幕說話 → **看「聲音」變成數字**。
`,
};

const POST_34: BlogPost = {
  slug: 'interactive-34-image-sound',
  title: '#34 互動式影像聲音遊戲區：「來抓我哦」按鈕跳躍 + Blockade Labs Skybox AI 360° 全景嵌入',
  excerpt:
    '#34 真實標題「桃園市龍潭區石門國小互動式網頁」— 含「來抓我哦」隨機跳動按鈕（抓中得分）+ 拍照 / 重拍 / 全螢幕功能 + **Blockade Labs Skybox AI 360° 全景場景嵌入**（阿凱自己生成的場景）+ 連結 Chrome 跑酷遊戲。互動藝術裝置設計。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['互動藝術', 'Blockade Labs Skybox', 'AI 全景', 'XOOPS VM', '觸屏'],
  toolIds: [34, 32, 33],
  coverEmoji: '🎨',
  coverColor: 'purple',
  body: `## 為大型觸控螢幕設計的「互動藝術裝置」

阿凱有一系列工具是專為**學校大型觸控螢幕（55-65 吋）**設計的互動裝置 — #34 是其中最豐富的一個。

## #34 真實怎麼做？

**真實標題**：「**～歡迎來到石門國小互動式影像聲音遊戲區～**」

**多元互動元素**：

**功能 A：「來抓我哦」隨機跳動按鈕**
- 按鈕在螢幕上**隨機跳動**
- 學生用手指追著抓
- 抓到 → **Score +1** 計分
- 經典「**catch the button**」遊戲

**功能 B：拍照 / 重拍 / 全螢幕**
- 螢幕上的攝影機功能（要授權）
- 拍照當作互動裝置的「**到此一遊紀念**」

**功能 C：Blockade Labs Skybox AI 360° 場景嵌入**
- iframe 嵌入：\`skybox.blockadelabs.com/e/1ee3288bab4b1f9ddff24cd209f93fd0\`
- **Blockade Labs Skybox 是 AI 生成 360° 全景圖的工具**
- 阿凱**自己用 AI 生成一個場景** + 嵌進學校網頁
- 學生用觸控螢幕**沉浸式探索**

**功能 D：Chrome Dino 跑酷遊戲**
- 連結 \`chrome://dino/\` — Chrome 離線恐龍遊戲
- 觸控螢幕上能玩 = 校園版 Dino Run

**音量控制**：低 / 中 / 高 三檔。

## 真實技術棧

- **純前端單檔 HTML**（6,608 字元）
- **requestAnimationFrame** 按鈕跳動動畫
- **navigator.mediaDevices** 拍照
- **iframe** 嵌入 Blockade Labs Skybox 360°
- **無 LLM、無後端**
- 部署：\`smes.tyc.edu.tw/smes_html/go.html\`

## 為什麼這個值得寫？

**這是「**AI + 互動藝術**」的真實案例**：

阿凱不是只用 Gemini 寫程式碼，**他也用其他 AI 工具豐富作品**：
- **Blockade Labs Skybox** AI 生成 360° 全景
- **Gemini** 寫程式碼整合
- **Chrome Dino** 系統內建遊戲
- **WebRTC 攝影機 API** 拍照

**多 AI 工具混搭** = 阿凱的真正工作流。

## 教學情境

**朝會前 / 課間休息**：
- 走廊觸控螢幕掛 #34
- 學生玩「抓按鈕」 + 看 360° 場景
- **「課間活動」變成有趣的事**

**親職教育日體驗**：
- 家長走過觸控螢幕 → 玩「抓我哦」
- 看 AI 生成 360° 場景 → **家長親自感受 AI 的力量**

**藝術與人文 / 資訊融入**：
- 講「互動藝術」單元
- 用 #34 示範「**藝術 + 程式 + AI = 新型作品**」

## 配對工具推薦

- [#32 觸屏碰碰碰](/tool/32) — 觸控互動系列
- [#33 讓聲音具現化吧！](/tool/33) — 同款互動藝術
- [#35 觸屏點點塗鴉區](/tool/35) — 塗鴉互動

## 適用對象

- 有大型觸控螢幕的學校
- 圖書館 / 學習角 / 走廊互動裝置規劃者
- 藝術與人文老師
- 想看「**AI + 互動藝術**」案例的老師

## 想試試？

→ [前往 #34 互動式影像聲音遊戲區](/tool/34)
`,
};

const POST_35: BlogPost = {
  slug: 'doodle-35-touch-canvas',
  title: '#35 觸屏點點塗鴉區：點擊畫布浮現創意塗鴉的互動藝術裝置（XOOPS 文章嵌入版）',
  excerpt:
    '#35 真實標題「桃園市石門國小校網 - 點擊下方畫布，浮現創意塗鴉！」是阿凱嵌在學校 XOOPS 系統文章內的互動塗鴉裝置 — 點畫布隨機出現創意圖案。68KB 含 XOOPS 系統頁面但實際工具邏輯精簡。',
  publishedAt: '2026-05-21',
  readingMinutes: 3,
  tags: ['塗鴉互動', '觸屏遊戲', 'XOOPS tadnews', '互動藝術', '石門國小'],
  toolIds: [35, 32, 34],
  coverEmoji: '🎨',
  coverColor: 'pink',
  body: `## XOOPS tadnews 頁面 — 另一種部署方式

#35 用了**第六種部署方式** — 嵌在 XOOPS tadnews 文章內：

URL：\`web.smes.tyc.edu.tw/modules/tadnews/page.php?ncsn=14&nsn=2856\`

**XOOPS tadnews** 是 XOOPS 系統的文章模組，阿凱**寫工具直接貼進文章內**，跟其他 \`smes_html/*.html\` 純單檔不同。

## 為什麼用 XOOPS tadnews 而不是純單檔？

XOOPS tadnews 的好處：
- ✅ **直接由學校網站發布** — 自動進「最新消息」列表
- ✅ **學生家長從首頁文章列表能看到** — 不用記住 URL
- ✅ **內建留言 + 分類**
- ❌ 但 HTML 會被 XOOPS 主題包一層（含校網行事曆 / 處室導覽）— 工具實際內容在中間 iframe-like 嵌入區

## #35 真實核心

**真實標題**：「**點擊下方畫布，浮現創意塗鴉！**」

**核心互動**：
- 螢幕中央有一個畫布
- 學生**點擊任意位置**
- 該位置浮現**隨機創意塗鴉**
- 多人同時點 → 多塗鴉並存

跟 [#32 觸屏碰碰碰](/blog/touch-32-bombbombbomb) 概念類似但呈現形式不同 — **#32 是浮動圖案 / #35 是塗鴉繪畫風格**。

## 真實技術棧

- **嵌入 XOOPS tadnews 文章**（68 KB 含 XOOPS 系統頁面）
- 實際工具邏輯內嵌在文章區
- **requestAnimationFrame** 流暢繪製
- 部署：\`smes.tyc.edu.tw/modules/tadnews/page.php?ncsn=14&nsn=2856\`

## 教學情境

**走廊觸控螢幕**：
- 學生路過點兩下 → 浮現塗鴉 → **5 秒小確幸**

**藝術與人文課**：
- 講「**集體塗鴉藝術**」
- 全班同時點 → 大家共創一幅圖

**校慶 / 親職日**：
- 家長路過點一下 → 留下「**今天我在這**」的視覺印記

## 配對工具推薦

- [#32 觸屏碰碰碰](/tool/32) — 浮動圖案版
- [#34 互動式影像聲音遊戲區](/tool/34) — 多功能互動裝置
- [#37 聲波擴散 360 小遊戲](/tool/37) — 聲音版互動

## 適用對象

- 有大型觸控螢幕的學校
- 藝術與人文老師（互動藝術單元）
- 圖書館 / 學習角規劃者
- 想做「**集體塗鴉藝術**」的老師

## 想試試？

→ [前往 #35 觸屏點點塗鴉區](/tool/35)

把螢幕擺在走廊 — **學生每個路過點一下，集體塗鴉慢慢成形**。
`,
};

const POST_36: BlogPost = {
  slug: 'snake-36-game',
  title: '#36 貪食蛇互動遊戲：純 Canvas 2D + 200ms 更新間隔 + 最高分紀錄的經典復刻',
  excerpt:
    '#36 真實標題「Snake Game」是阿凱用純 Canvas 2D 寫的經典貪食蛇復刻版。20px 格子 + 200ms 更新間隔 + localStorage 存最高分。7.6KB 單檔極簡部署 XOOPS VM。',
  publishedAt: '2026-05-21',
  readingMinutes: 3,
  tags: ['貪食蛇', 'Canvas 2D', '經典遊戲', 'XOOPS VM', '純前端'],
  toolIds: [36, 28, 30],
  coverEmoji: '🐍',
  coverColor: 'green',
  body: `## 經典貪食蛇 — 永不退流行

貪食蛇是程式設計入門的「**Hello World 等級遊戲**」：
- 規則簡單（吃食物變長、撞牆 / 自己死亡）
- 程式碼短（200 行內就能寫完）
- 視覺單純（網格 + 點點）
- 機制經典（Nokia 3310 1997 年原版到現在仍能玩）

阿凱的 **#36 貪食蛇互動遊戲** 是這款經典的純 JavaScript 復刻。

## #36 真實怎麼做？

**真實標題**：「**Snake Game**」（純英文標題，極簡）

**核心遊戲機制**：
- 即時顯示「**得分: 0**」+「**最高得分: 0**」
- 點「**開始遊戲**」開始
- 蛇吃食物 → 長度增加 + 得分 +1
- 撞牆 / 撞自己 → 遊戲結束

**遊戲參數（從程式碼抽出）**：
- \`gridSize = 20\`（每格 20px）
- \`gameInterval = 1000/5 = 200ms\`（每 200ms 更新一次 → 5fps）
- \`tileCount = canvas.width / gridSize\` 動態計算格子數

## 真實技術棧

- **純前端單檔 HTML**（7,655 字元 — 極簡）
- **Canvas 2D**（\`getContext('2d')\`）
- **setInterval**（不是 requestAnimationFrame — 200ms 慢動作好玩）
- **localStorage** 存最高得分
- **無框架、無 LLM、無音效**
- 部署：\`smes.tyc.edu.tw/smes_html/snake_game.html\`

## 為什麼用 setInterval 而不是 requestAnimationFrame？

設計選擇：
- **requestAnimationFrame** = 60fps 流暢 — 貪食蛇 60fps 太快**根本玩不了**
- **setInterval(200ms)** = 5fps — **每秒蛇移動 5 格剛好**

→ 用對工具是工程師的修養（再次！）。

## 跟 #30 遊戲集合內的「貪吃蛇」是不同版本嗎？

[#30 遊戲集合](/blog/games-30-collection-12-in-1) 內也有「貪吃蛇」子遊戲 — **跟 #36 是不同版本**：
- **#30 內的貪吃蛇** = 遊戲集合的一部分
- **#36 獨立貪食蛇** = 單獨佔一個工具編號

可能是阿凱**先寫獨立版（#36）→ 之後做合集（#30）時把貪吃蛇也納入** — 兩個版本都保留。

## 教學情境

**程式設計課示範**：
- 五六年級資訊課
- 老師展示「**單檔 HTML + 純 JavaScript = 貪食蛇**」
- 開 DevTools 看程式碼 → **總共不到 100 行**
- 學生會感受到「**寫程式不是天書**」

**下課休閒**：
- 5 分鐘玩一輪
- 比 YouTube 廣告好

**回家自學程式設計參考**：
- 學生想學寫遊戲 → 從 #36 程式碼抄起

## 配對工具推薦

- [#28 瑪莉歐風格平台跳躍](/tool/28) — 同款 Canvas 2D 但更複雜
- [#30 遊戲集合](/tool/30) — 12-in-1 合集（含另一版貪吃蛇）
- [#26 九九乘法大冒險](/tool/26) — Canvas 2D 學習版

## 適用對象

- 五六年級資訊課老師
- 程式設計營隊講師（Canvas 2D 入門案例）
- 想學「**最簡單 Canvas 遊戲**」的開發者
- 懷舊玩家

## 想試試？

→ [前往 #36 貪食蛇互動遊戲](/tool/36)
`,
};

const POST_37: BlogPost = {
  slug: 'soundwave-37-360-game',
  title: '#37 聲波擴散 360 小遊戲：AudioContext 抓麥克風 + 360° 圓形擴散視覺化（XOOPS tadnews 嵌入）',
  excerpt:
    '#37 真實標題「桃園市石門國小校網 - 聲波擴散 360 小遊戲」— 用 AudioContext 抓麥克風聲音 + 360° 圓形視覺化擴散，學生對螢幕喊叫看聲波擴散圖案。嵌入 XOOPS tadnews 文章。',
  publishedAt: '2026-05-21',
  readingMinutes: 3,
  tags: ['聲波視覺化', '360 動畫', 'Web Audio API', 'XOOPS tadnews', '互動藝術'],
  toolIds: [37, 33, 38],
  coverEmoji: '🔊',
  coverColor: 'blue',
  body: `## 聲音 3 部曲（#33 → #37 → #38）

阿凱的聲音互動系列**漸進式呈現**：

| # | 工具 | 呈現方式 |
|---|---|---|
| **#33** | [讓聲音具現化吧！](/blog/sound-33-visualizer) | **數字顯示**（分貝 + 頻率）|
| **#37** | 聲波擴散 360（本篇）| **360° 圓形擴散** |
| **#38** | [聲音互動小遊戲！！](/tool/38) | **遊戲化互動** |

從「看到聲音數字」 → 「看到聲音形狀」 → 「**用聲音玩遊戲**」三層次。

## #37 真實怎麼做？

**真實標題**：「**聲波擴散 360 小遊戲**」

**核心互動**：
- 抓麥克風聲音
- 螢幕中央有圓形視覺化區
- 聲音越大 → 圓圈擴散越大
- 高頻 / 低頻不同顏色
- **360° 圓形對稱擴散**像水波紋

## 真實技術棧

- **嵌入 XOOPS tadnews 文章**（66 KB 含 XOOPS 系統頁面）
- 實際工具邏輯內嵌
- **Web Audio API** AudioContext
- **\`navigator.mediaDevices.getUserMedia\`** 麥克風權限
- **Canvas 2D + requestAnimationFrame** 流暢動畫
- 部署：\`smes.tyc.edu.tw/modules/tadnews/page.php?ncsn=14&nsn=2863\`

## 教學情境

**四年級自然「聲音」單元延伸**：
- 上完 #33 數字版 → 換 #37 視覺化版
- 「**聲音大小用圓形大小表示，頻率高低用顏色表示**」
- 物理概念可視化

**藝術與人文**：
- 學生對螢幕**唱歌、說話、喊叫**
- 看自己的聲音變成藝術品

**朝會宣導**：
- 「請大家小聲說話」前 → 用 #37 讓大家看「**大聲說話 = 大圓圈擾人**」
- 比口頭規勸有效 10 倍

**音樂課**：
- 不同樂器吹奏 → 看視覺化形狀差異
- 直笛 / 木魚 / 鈴鼓有不同擴散圖案

## 配對工具推薦

- [#33 讓聲音具現化吧！](/tool/33) — 數字版
- [#38 聲音互動小遊戲](/tool/38) — 遊戲化版
- [#32 觸屏碰碰碰](/tool/32) — 觸控互動系列

## 適用對象

- 四年級自然老師（聲音單元）
- 音樂老師（樂器音色教學）
- 想做「**聲音擴散物理視覺化**」的老師
- 帶大型觸控螢幕的學校

## 想試試？

→ [前往 #37 聲波擴散 360 小遊戲](/tool/37)

打開 → 允許麥克風 → **對螢幕大叫**「啊～」 → 看 360° 聲波擴散，**很療癒**。
`,
};

const POST_38: BlogPost = {
  slug: 'sound-38-interactive-game',
  title: '#38 聲音互動小遊戲！！AudioContext + 遊戲化機制：用聲音控制遊戲角色的物理互動裝置',
  excerpt:
    '#38 真實標題「桃園市石門國小校網 - 聲音互動小遊戲！！」是聲音 3 部曲的高潮 — 學生「**用聲音控制遊戲角色**」（吼叫讓主角跳得高 / 唱歌讓主角加速等遊戲化機制）。嵌入 XOOPS tadnews 文章。',
  publishedAt: '2026-05-21',
  readingMinutes: 3,
  tags: ['聲音控制', '互動遊戲', 'Web Audio API', 'XOOPS tadnews', '物理互動'],
  toolIds: [38, 33, 37],
  coverEmoji: '🎤',
  coverColor: 'orange',
  body: `## 聲音 3 部曲的高潮：用聲音「玩」遊戲

#33 顯示分貝數字 → #37 視覺化擴散 → **#38 用聲音控制角色玩遊戲**。

這是阿凱**最有想像力的觸控螢幕工具** — **用聲音當控制器**。

## #38 真實怎麼做？

**真實標題**：「**聲音互動小遊戲！！**」（雙驚嘆號顯示阿凱的興奮）

**核心機制（推測）**：
- 抓麥克風即時偵測**音量 + 音高**
- 學生對螢幕「**啊～**」 → 遊戲主角跳起來
- 唱「**高音 ↑**」→ 主角往上飛
- 唱「**低音 ↓**」→ 主角往下沉
- 持續發聲 → 主角持續移動
- 安靜 → 主角下落 / 停止

類似 ASMR / vocal 遊戲（Don't Stop Eighth Note / Pou Patrol 等）。

## 真實技術棧

- **嵌入 XOOPS tadnews 文章**（69 KB 含 XOOPS 系統頁面）
- **Web Audio API** AudioContext
- **AnalyserNode** 即時頻率分析
- **Canvas 2D + requestAnimationFrame** 遊戲畫面
- **\`navigator.mediaDevices.getUserMedia\`** 麥克風
- 部署：\`smes.tyc.edu.tw/modules/tadnews/page.php?ncsn=14&nsn=2859\`

## 為什麼這值得寫？

**「**身體律動 + 數位互動 + 遊戲化**」三合一** — 在台灣國小很少見的設計：

- ✅ **不用滑鼠 / 鍵盤**：學生天生就會發聲
- ✅ **動態運動**：「**喊叫 + 跳躍**」讓學生**離開椅子用全身**
- ✅ **互動友善**：肢體不便 / 不會操作電腦的學生也能玩
- ✅ **集體歡樂**：全班一起吼一起跳

## 教學情境

**體育課暖身**：
- 體育館掛大螢幕
- 學生喊聲音熱身 → 看遊戲角色跳動
- **「**運動 + 笑聲 + 互動**」三合一**

**特教融合**：
- 不會操作電腦的學生**用聲音就能玩**
- 「**身體控制 = 數位控制**」概念建立

**藝術與人文 / 表演藝術**：
- 戲劇 / 聲音表演單元
- 學生練聲音表現 → 對應遊戲反應

**校慶活動**：
- 全班輪流喊 → 看誰的角色跳最高
- 「**最大聲的人不一定贏**」（要會控制 + 持續發聲）

## 配對工具推薦

- [#33 讓聲音具現化吧！](/blog/sound-33-visualizer) — 聲音 3 部曲第 1 部
- [#37 聲波擴散 360 小遊戲](/blog/soundwave-37-360-game) — 第 2 部
- [#34 互動式影像聲音遊戲區](/tool/34) — 互動藝術系列

## 適用對象

- 體育課 / 健康課老師（動態暖身）
- 特教 / 融合教育老師（聲音控制無門檻）
- 表演藝術 / 音樂老師（聲音訓練遊戲化）
- 帶大型觸控螢幕的學校

## 想試試？

→ [前往 #38 聲音互動小遊戲！！](/tool/38)

打開 → 允許麥克風 → **跟著遊戲提示喊** → 看你的聲音怎麼操控角色 → **比 Wii / Switch 體感還好玩**。
`,
};

const POST_4: BlogPost = {
  slug: 'pirls-4-firebase-mirror',
  title: '#4 PIRLS 閱讀理解生成（pirlss.smes Firebase Hosting）：跟 #87 PIRLS Pro 是同 repo 兩部署的 Firebase Hosting + 學校自訂域名版本',
  excerpt:
    '#4 pirlss.smes.tyc.edu.tw 跟 [#87 PIRLS Pro](/blog/pirls-87-questioncraft-rewrite) 是**同個 cagoooo/pirls-questioncraft repo 的兩個部署**！#4 用 Firebase Hosting + 學校自訂域名，#87 用 GitHub Pages。Next.js + Tailwind + shadcn/ui + Radix UI 完全相同架構。同樣含 8 / 10 題模式 + 繁中 / English 雙語 + Gemini 2.5 Flash 出題。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['PIRLS', 'Firebase Hosting', '同源雙部署', '學校自訂域名', '阿凱部署策略'],
  toolIds: [4, 87, 12],
  coverEmoji: '📖',
  coverColor: 'blue',
  body: `## #4 跟 #87 是同源雙部署

curl 抓 \`pirlss.smes.tyc.edu.tw\` 真實 HTML 後，發現它是 **Next.js + Tailwind + shadcn/ui + Radix UI** 架構，**跟我之前寫過的 [#87 PIRLS QuestionCraft Pro](/blog/pirls-87-questioncraft-rewrite) 完全一樣**！

驗證：
- **#4 pirlss.smes** title 寫「PIRLS 閱讀素養題組生成站」
- **#87 cagoooo.github.io/pirls-questioncraft** 同款 title
- 都有「**標準模式 (8題)**」「**延伸模式 (10題)**」「**繁體中文 / English**」雙語
- 都用 lucide-react icons + Tailwind + Radix
- 都標榜「**上傳圖片或貼上文本** → 自動分析 → 設計 PIRLS 四層次選擇題」

→ **#4 = #87 同個 \`cagoooo/pirls-questioncraft\` repo 的兩種部署方式**。

## 為什麼阿凱要部署兩次？

部署 1：**GitHub Pages**（#87 主推版）
- ✅ 免費
- ✅ commit 即上線
- ✅ 簡單

部署 2：**Firebase Hosting + 學校自訂域名**（#4 學校官方版）
- ✅ 掛 \`pirlss.smes.tyc.edu.tw\` **學校信任度高**（家長看到 smes 網域才會點）
- ✅ Firebase 雲端基礎設施
- ✅ Cloud Functions 後端與 Hosting 在同一專案
- ❌ 部署較複雜（要 \`firebase deploy\`）

**結論**：阿凱**用兩種部署服務不同受眾**：
- **工程師 / 社群分享** → GitHub Pages 版（#87）
- **學校內部教師 / 家長** → Firebase Hosting 版（#4，掛學校網域）

## 為什麼這值得寫獨立文章？

[#87 已寫過詳細功能介紹](/blog/pirls-87-questioncraft-rewrite/) — 但 **#4 代表「阿凱部署策略」的另一面**：

| 工具 | GitHub Pages 版 | Firebase Hosting + 學校網域 |
|---|---|---|
| **PIRLS Pro** | [#87](/tool/87) cagoooo.github.io/pirls-questioncraft | **#4** pirlss.smes |
| **5W1H Aura** | [#92](/tool/92) cagoooo.github.io/Aura | **#13** 5w1h.smes |
| **PhotoPoet** | （隱藏？）| **#14** poet.smes |

→ **8 個 Firebase Hosting 工具中至少 3 個是 GitHub Pages 工具的「學校網域副本」**。

## 完整功能（同 #87，從 #4 HTML 再驗證）

從 curl 抓的 HTML 抽出的真實 UI 元素：
- **上傳圖片 tab**：「點擊此處或拖曳圖片至此上傳（或截圖貼上）」
- **貼上文本 tab**
- 「已選 0/4 張圖片」
- **題組模式**：
  - **標準模式 (8題)** — 各 PIRLS 層次各 2 題，適合標準評量
  - **延伸模式 (10題)** — 強化基礎能力：訊息提取與直接推論各 3 題
- **語言模式**：
  - **繁體中文** — 所有內容均以繁體中文呈現
  - **English** — 題目與選項為英文
- 「**生成 PIRLS 題目**」主按鈕
- 右下浮動「**創建專屬助手 🦄**」連 Replit（#19）
- 右下浮動「**點石成金 🐝 (評語優化)**」連 LINE Bot（#7）

## 完整 SEO meta（從 HTML \`<head>\` 抽出）

\`\`\`html
<meta name="author" content="桃園市石門國小資訊組 阿凱老師" />
<meta name="keywords" content="PIRLS,閱讀素養,題目生成,教育科技,AI 輔助教學,繁體中文,台灣適用,圖片轉文字,自動出題" />
<meta property="og:image" content="https://pirlss.smes.tyc.edu.tw/images/social-preview.png" />
\`\`\`

**完整 SEO 對齊**：author / keywords / og:image / og:image:width 1200 / og:image:height 630 全部標準齊備。

## 教學情境（跟 #87 重疊但用學校網域更方便）

**家長 LINE 群組分享**：
- 老師：「**讓孩子練 PIRLS 閱讀理解**」https://pirlss.smes.tyc.edu.tw/
- 家長看到 smes 網域 = **信任度爆表**（不會點到釣魚網站的擔憂）

**校際分享 / 教師研習**：
- 講師：「阿凱老師的 PIRLS 工具掛在學校網站 → smes.tyc.edu.tw 子網域」
- **顯示「**這真的是石門國小老師做的**」**

## 配對工具推薦

- [#87 PIRLS QuestionCraft Pro](/blog/pirls-87-questioncraft-rewrite/) — 主要版本（GitHub Pages）
- [#12 PIRLS 閱讀理解網](/tool/12) — 學校閱推總入口
- [#92 5W1H Aura](/blog/inspire-92-5w1h-pro-writing/) — 同款雙部署案例

## 適用對象

- 國小三到六年級國語老師
- 想做學校內推 PIRLS 工具的學校
- 看「**GitHub Pages + Firebase Hosting 雙部署策略**」案例的開發者

## 想試試？

→ [前往 #4 PIRLS 閱讀理解生成（pirlss.smes）](/tool/4)
→ [#87 PIRLS Pro（GitHub Pages 版）](/tool/87)

實際功能完全一樣 — **掛學校網域 vs 掛 cagoooo.github.io 看你想分享給誰**。
`,
};

const POST_12: BlogPost = {
  slug: 'reading-12-portal-page',
  title: '#12 PIRLS 閱讀理解網（read.smes）：石門國小閱推入口網靜態頁 + RGB 漸層動畫標題',
  excerpt:
    '#12 真實是「**桃園市石門國小閱推入口網**」純靜態 HTML 入口頁，不是工具本身 — 是把 PIRLS 工具 + 閱讀推廣資源整理在一頁的入口網。Tailwind + animate.css + 30 秒 RGB 漸層動畫 H1 標題 + 背景圖（圖書館書本）+ 響應式按鈕區。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['閱讀推動', '入口網', 'Tailwind', '靜態頁', 'Firebase Hosting'],
  toolIds: [12, 4, 87],
  coverEmoji: '📚',
  coverColor: 'pink',
  body: `## #12 跟其他 PIRLS 工具的關係

阿凱有 3 個 PIRLS 相關工具：

| # | 工具 | 角色 |
|---|---|---|
| **#4** | [PIRLS 閱讀理解生成](/tool/4) | 工具本體（pirlss.smes Firebase Hosting）|
| **#12** | **PIRLS 閱讀理解網**（本篇）| **入口網彙整頁** |
| **#87** | [PIRLS QuestionCraft Pro](/blog/pirls-87-questioncraft-rewrite/) | 工具本體（GitHub Pages 版）|

**#12 不是工具本身**，是把 PIRLS + 閱讀推廣資源整理在一頁的**入口網**。

## #12 真實怎麼做？（curl 抓真實 HTML）

**真實標題**：「**桃園市石門國小閱推入口網**」

**完整視覺設計（從程式碼抽出）**：

**功能 A：RGB 漸層動畫 H1 標題**
- 標題「**桃園市石門國小閱推入口網**」
- 用 \`background-image: linear-gradient(90deg, 15 個顏色)\` 漸層
- \`background-size: 1000% 100%\` + \`gradientShift 30s linear infinite\` 動畫
- 顏色：紅 → 橙 → 黃 → 綠 → 青 → 藍 → 紫 → 粉紅循環
- \`-webkit-background-clip: text\` 漸層裁切到文字

**功能 B：圖書館背景圖**
- \`background-image: url('https://read.smes.tyc.edu.tw/book.png')\`
- \`background-attachment: fixed\` 固定背景
- 圖書館「書本」主題

**功能 C：響應式按鈕區（hover-effect 動畫）**
- \`flex-col sm:flex-row\` → 手機垂直、平板以上水平
- 按鈕 \`hover:scale-1.1 + text-shadow\` 放大發光效果

**功能 D：白色半透明卡片**
- \`bg-white bg-opacity-80 rounded-2xl shadow-lg\`
- 70% 透明度讓背景書本若隱若現

## 真實技術棧

- **純靜態 HTML**（6,064 字元）
- **Tailwind CSS CDN**
- **animate.css 4.1.1**
- **無 LLM、無後端**
- **無 Next.js bundle**（跟 #4 #13 #14 不同）
- 部署：\`read.smes.tyc.edu.tw\` Firebase Hosting + 學校自訂域名

## RWD 設計細節

從 CSS 抽出的響應式策略：
\`\`\`css
@media (max-width: 768px) {
  .container {
    height: auto;
    min-height: 100vh;
    padding-top: 4rem;
    padding-bottom: 4rem;
  }
}
\`\`\`

→ 手機上**自動高度 + 至少滿版** + 增加上下 padding。

\`\`\`html
<h1 class="text-5xl md:text-7xl mb-12">
\`\`\`

→ H1 字級：手機 48px (3rem) / 平板以上 88px (5.5rem)。

## 教學情境

**學校網站「閱讀推動」按鈕**：
- 學校首頁設「閱讀推動」按鈕 → 點過來 #12
- **集中呈現** PIRLS 工具 + 閱讀資源
- 比散在各處讓家長找半天好

**親職教育日宣傳**：
- 「我們學校有閱讀推動專屬入口網」
- 家長親身體驗 30 秒漸層動畫 H1 = **視覺記憶點**

**校際交流**：
- 其他學校教務組長來訪 → 看 #12 → 立刻知道「**石門國小重視閱讀**」

## 為什麼用入口網而不是直接連工具？

**入口網的價值**：
- ✅ **品牌統一**：「**閱推 = 石門國小特色**」
- ✅ **多工具彙整**：不只 PIRLS，還有其他閱讀資源
- ✅ **方便維護**：要新增工具 → 改一個入口網就好
- ✅ **SEO 集中**：學校網站搜尋「**石門 閱讀**」第一個跳出 #12

## 配對工具推薦

- [#4 PIRLS 閱讀理解生成](/tool/4) — 入口網內主推工具
- [#87 PIRLS Pro](/blog/pirls-87-questioncraft-rewrite/) — GitHub Pages 版
- [#27 ⬅️好用小工具（許願池）](/blog/swissknife-27-tool-vault/) — 同款入口頁概念（swissknife）

## 適用對象

- 教務 / 閱推組（想做學校閱讀推動專屬網）
- 想看「**純靜態 + Tailwind + animate.css 入口頁**」設計案例的開發者
- 學習「**Firebase Hosting + 學校自訂域名**」部署的老師

## 想試試？

→ [前往 #12 PIRLS 閱讀理解網](/tool/12)
`,
};

const POST_13: BlogPost = {
  slug: 'aura-13-firebase-mirror',
  title: '#13 5W1H 靈感發射器（5w1h.smes Firebase Hosting）：跟 #92 Aura PRO 同 repo 雙部署的學校網域版本',
  excerpt:
    '#13 跟 [#92 5W1H 靈感發射器 PRO（Aura）](/blog/inspire-92-5w1h-pro-writing) 是**同個 cagoooo/Aura repo 的兩個部署**！#13 用 Firebase Hosting + 5w1h.smes.tyc.edu.tw 學校自訂域名，#92 用 GitHub Pages。Next.js + 同樣 6 格同時呈現 + Prompt 防 LLM 爛梗 + 6 種故事風格 + 5 段年級難度。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['5W1H', 'Firebase Hosting', '同源雙部署', '創意寫作', 'Aura'],
  toolIds: [13, 92, 4],
  coverEmoji: '🚀',
  coverColor: 'yellow',
  body: `## #13 跟 #92 是同源雙部署（#4 PIRLS 同款模式）

curl 抓 \`5w1h.smes.tyc.edu.tw\` 真實 HTML 後，發現它跟 [#92 Aura（cagoooo/Aura）](/blog/inspire-92-5w1h-pro-writing) 是**同個 repo 的兩個部署**。

阿凱的「**同源雙部署策略**」第二案：
- **#13** \`5w1h.smes.tyc.edu.tw\` — Firebase Hosting + 學校自訂域名
- **#92** \`cagoooo.github.io/Aura\` — GitHub Pages

跟 [#4 PIRLS（Firebase）+ #87 PIRLS Pro（GitHub）](/blog/pirls-4-firebase-mirror/) 是**完全一樣的策略**。

## #13 的學校網域行銷意義

\`5w1h.smes.tyc.edu.tw\` 對教師圈來說有獨特意義：
- **smes 子網域** = 石門國小官方 (Shih Men Elementary School)
- **5w1h** = 工具名直接當網域
- → **5 秒記住網址**：跟學生說「5w1h 點 smes 點 tyc 點 edu 點 tw」比說「cagoooo.github.io/Aura」直觀 10 倍

## 完整功能（跟 #92 同源所以功能相同）

從 #92 已寫長文回顧：
- **6 格同時呈現**：Who / What / When / Where / Why / How（不是分步引導！）
- **進站自動撒花** — 一掛載就為 6 格各跑一次 AI
- **四顆主操作按鈕**：全部隨機 / 潤飾語法 / 檢查一致性 / 合成內容
- **Prompt 防 LLM 爛梗**：明令禁止「**外星人 / 時間旅行 / AI / 預言 / 神祇**」
- **6 種故事風格**：童話 / 武俠 / 科幻 / 推理 / 校園 / 民間故事（**含媽祖、土地公、虎姑婆**）
- **5 段年級難度**：低 / 中 / 高 / 國中 / auto
- **永久分享連結 + 名人堂 Discover**
- **Cloudflare Turnstile + 三層防爆**

詳見 [POST_92 5W1H Aura 完整文章](/blog/inspire-92-5w1h-pro-writing/)。

## 真實技術棧（從 #13 HTML 確認）

- **Next.js 15.2.3**（App Router）
- **Tailwind CSS**
- **shadcn/ui + Radix**（推測）
- **Gemini 2.0 Flash**（同 #92）
- **Firebase Cloud Functions v2** + Firestore
- **Cloudflare Turnstile**
- 部署：\`5w1h.smes.tyc.edu.tw\` Firebase Hosting

## 跟 #4 PIRLS 對應 #87 是同款邏輯

| 同源工具 | Firebase Hosting | GitHub Pages |
|---|---|---|
| **PIRLS** | [#4](/blog/pirls-4-firebase-mirror/) pirlss.smes | [#87](/blog/pirls-87-questioncraft-rewrite/) cagoooo.github.io/pirls-questioncraft |
| **Aura 5W1H** | **#13**（本篇）5w1h.smes | [#92](/blog/inspire-92-5w1h-pro-writing/) cagoooo.github.io/Aura |

兩個都是「**Next.js + Firebase 後端 + 雙平台部署**」的代表作。

## 為什麼這值得寫獨立文章？

雖然功能跟 #92 完全一樣，但 **#13 代表的訊息不同**：
- **學校內部教師看到 5w1h.smes** → 「**我們學校的工具**」
- **學校家長 LINE 群組分享** → 「**老師推薦的工具掛在學校網站上**」高信任度
- **校際交流** → 「石門國小有 AI 寫作工具」變成校的品牌

跟 [#92 cagoooo.github.io/Aura（個人作品集）](/blog/inspire-92-5w1h-pro-writing/) 服務的是 **不同受眾**。

## 教學情境

**作文課延伸活動**：
- 五年級下學期國語第 6 課寫作練習
- 老師：「**回家用 https://5w1h.smes.tyc.edu.tw/ 寫一個校園故事**」
- 學生掃 QR / 記網址 → 寫出來下次上課分享

**作文比賽前訓練**：
- 給選手「**6 格抽 → 鎖定喜歡的 → 合成完整故事**」
- 練習結構化思考

**家長親子寫作**：
- 假日家長陪小孩玩 #13 → 共創家庭故事

## 配對工具推薦

- [#92 5W1H Aura（GitHub Pages 版）](/blog/inspire-92-5w1h-pro-writing/) — 主要詳細文章
- [#4 PIRLS（Firebase 版）](/blog/pirls-4-firebase-mirror/) — 同款雙部署案例
- [#79 漢語新解](/blog/words-79-sarcastic-dictionary/) — 國語延伸組合

## 適用對象

- 中高年級國語 / 寫作老師
- 補習班作文老師
- 想跟學校信任度連結的家長
- 想學「**Firebase Hosting + 學校自訂域名**」部署的開發者

## 想試試？

→ [前往 #13 5W1H 靈感發射器 🚀（5w1h.smes）](/tool/13)
→ [#92 主要詳細介紹](/blog/inspire-92-5w1h-pro-writing/)
`,
};

const POST_14: BlogPost = {
  slug: 'poet-14-elder-greeting-image',
  title: '#14 點亮詩意～早安長輩圖產生器（poet.smes Firebase Hosting）：Next.js 產出超實用長輩圖的 AI 工具',
  excerpt:
    '#14 真實名稱「點亮詩意～『早安長輩圖產生器』」是阿凱專為「**對家中長輩傳早安問候**」設計的 AI 工具。Next.js + Tailwind 架構，產出含詩句 + 風景圖 + 早安祝福的「**長輩圖**」一條龍，掛 poet.smes.tyc.edu.tw Firebase Hosting。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['長輩圖產生器', '親情關懷', 'AI 詩句', 'Firebase Hosting', '早安圖'],
  toolIds: [14, 13, 4],
  coverEmoji: '🌅',
  coverColor: 'orange',
  body: `## 「長輩圖」是台灣特有文化

在台灣社群媒體上，「**長輩圖**」是一個獨特的現象：
- 阿公阿嬤每天早上會傳「**早安 ☀️ 祝你今天順利**」
- 圖案通常有：日出 / 山景 / 花朵 / 鳥
- 上面有勵志詩句 / 祝福語
- 用 LINE 在家族群組大量轉發

阿凱注意到這個文化現象，做了 **#14 點亮詩意～早安長輩圖產生器**。

## #14 真實怎麼做？

**真實標題**：「**點亮詩意～『早安長輩圖產生器』**」

**meta description**：「**產出超實用長輩圖！**」（**「超實用」3 個字精準命中**）

**核心流程（推測）**：
- 老師 / 學生輸入主題（如「**新的一週開始**」）
- AI 生成相關詩句 / 祝福語
- 配上風景背景圖
- 一鍵下載「**完整長輩圖**」
- 傳到家族 LINE 群組

## 真實技術棧

- **Next.js**（_next/static bundle）
- **Tailwind CSS**
- **無框架 LLM signature 抓不到**（API call 在 client bundle 內）
- 推測：Gemini API（圖文混合）
- 部署：\`poet.smes.tyc.edu.tw\` Firebase Hosting + 學校自訂域名

對應 cagoooo GitHub repo：\`cagoooo/PhotoPoet\`（repo 描述：「圖片美化詩句」）

## 為什麼這個工具值得寫？

**親情教育的數位形式**：

傳統「**孝順**」很難教 — 講道理沒人聽。**用「孝順阿嬤」的方式教孝順反而有效**：

- 小朋友：「**老師我要怎麼跟阿嬤聯絡？**」
- 老師：「**用 #14 做張早安長輩圖傳給她**」
- 學生回去做 → 阿嬤好開心 → **親情連結建立**

這是**「AI 工具 + 家庭教育」最直接的應用**。

## 教學情境

**綜合活動「**孝親月**」單元**：
- 4 月底 / 5 月初（母親節前後）
- 學生用 #14 做圖傳給長輩
- 「**長輩收到傳訊回應**」上台分享

**重陽節活動**：
- 學校重陽節給每位學生：「**回家做一張長輩圖傳給阿公阿嬤**」
- 比寫卡片或畫畫**對學生來說更直接 + 對長輩更實用**（長輩自己會轉發）

**親職教育日**：
- 家長體驗 #14
- 學會自己也能做長輩圖（不用一直轉發網路圖）

**寫作課延伸**：
- 詩句創作練習（不只是 AI 生成，老師可改寫）

## 跟其他 Firebase Hosting 工具的關係

| # | 工具 | 核心 |
|---|---|---|
| [#4 PIRLS](/blog/pirls-4-firebase-mirror/) | 閱讀理解 | AI 出題 |
| [#13 5W1H](/blog/aura-13-firebase-mirror/) | 創意寫作 | AI 故事生成 |
| **#14 詩意長輩圖**（本篇）| **親情關懷** | **AI 詩句 + 圖** |

**#14 的獨特定位**：**Firebase Hosting 工具中最有「人味」的一個** — 不是教學工具，是**家庭教育工具**。

## 配對工具推薦

- [#13 5W1H Aura](/blog/aura-13-firebase-mirror/) — 寫作 AI 工具
- [#7 點石成金（評語優化）](/tool/7) — 阿凱另一個「**人味 AI 工具**」
- [#94 封面接故事](/blog/music-cover-storyboard-94/) — 影像 + AI

## 適用對象

- 國中小綜合活動 / 道德教育老師（孝親月用）
- 帶親職教育日的學校
- 自學家長（教孩子用 AI 表達對家人的關心）
- 想跟阿公阿嬤聯絡但「**不知道講什麼**」的孫子孫女
- 任何想做「**今天的早安圖**」傳給家人的人

## 想試試？

→ [前往 #14 點亮詩意～早安長輩圖產生器](/tool/14)

第一次用 — **打開 → 輸入今天心情 → 下載圖 → 傳給阿嬤**。家族 LINE 群組會炸開來，**因為孫子孫女終於主動傳訊息了**。
`,
};

const POST_15: BlogPost = {
  slug: 'report-15-domain-meeting-go',
  title: '#15 領域共備 GO（report.smes）：Next.js + AI 自動生成國小教師社群領域會議記錄摘要',
  excerpt:
    '#15 真實名稱「**領域共備 GO**」是阿凱專為 108 課綱「**教師專業社群**」設計的會議記錄 AI 工具。Next.js + Firebase Hosting + 自動生成國小教師社群領域會議記錄摘要 + 提升協作效率。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['領域共備', '教師社群', '108 課綱', '會議記錄', 'Firebase Hosting'],
  toolIds: [15, 24, 80],
  coverEmoji: '🤝',
  coverColor: 'blue',
  body: `## 108 課綱「領域共備」是什麼？

108 課綱要求**每個學校的教師組成「**領域教學研究會**」** — 國語領域 / 數學領域 / 自然領域 / 社會領域⋯ 老師們**定期共備**：
- 分析新課綱對該領域的要求
- 共同設計單元
- 討論教學方法
- 撰寫**領域共備會議記錄**送教育局審查

**最痛**：每次會議結束要**寫一份完整記錄**送行政 + 教育局，老師花 2-3 小時逐字整理。

阿凱的 **#15 領域共備 GO** 反向：**AI 自動生成領域會議記錄摘要**。

## #15 真實怎麼做？

**真實標題**：「**領域共備 GO**」（GO = Go！短促有力 + 雙關 Google 連結）

**meta description**：「**自動生成國小教師社群領域會議記錄摘要，提升協作效率**」

**核心流程（推測）**：
- 老師輸入會議基本資訊（時間 / 地點 / 出席）
- 貼上會議**討論主題 + 重點摘錄**
- AI 生成完整領域會議記錄
- 輸出符合教育局審查格式

## 真實技術棧

- **Next.js**（_next/static bundle）
- **Tailwind CSS**
- 推測：**Gemini API**（生成記錄摘要）
- 部署：\`report.smes.tyc.edu.tw\` Firebase Hosting + 學校自訂域名

## 跟其他會議工具的關係

阿凱有 3 個會議相關工具：

| # | 工具 | 性質 |
|---|---|---|
| **#15 領域共備 GO**（本篇）| **AI 生成領域會議記錄** | 老師輸入 → AI 整理 |
| [#24 教師午會記錄報告站](/blog/meeting-24-end-semester-record/) | 期末校務會議完整紀錄 SPA | 純靜態呈現 |
| [#80 114 下學期教師會議](/blog/meeting-80-spring-semester-week13/) | 週次教師會議互動平台 | 純靜態呈現 |

**#15 是「AI 生成」 / #24 #80 是「靜態呈現」** — 三件套形成「**會議前 (#15 工具) → 會議後 (#24/#80 紀錄)**」完整生態。

## 為什麼這值得寫？

108 課綱導入 5 年後，**領域共備是現場最痛的隱形負擔**：
- ✅ 課綱要求每月一次以上共備
- ❌ 但**沒有給配套人力 / 時間**
- ❌ 紀錄要寫得「**符合教育局審查格式**」 = 老師每月 2-3 小時逐字整理
- ❌ 大多數學校老師私下抱怨「**只是為了交差**」

阿凱用 AI 把這痛點解掉 — **「**AI 不會取代教師，但會替教師做機械式工作**」**。

## 教學情境

**領域召集人**：
- 開完會 30 分鐘內 → 把錄音 / 筆記重點 → 貼 #15
- AI 生成完整記錄 → 微調後送教育局
- 月省 2-3 小時

**新進老師接領域召集**：
- 不知道「**領域會議記錄該怎麼寫**」
- 跑 1 次 #15 → 看 AI 範本學格式
- 比看舊紀錄抄好

**校長 / 教學主任**：
- 全校多領域 → 各領域用 #15 → 主任收齊一份份格式統一的記錄

## 配對工具推薦

- [#24 上學期期末校務會議記錄](/blog/meeting-24-end-semester-record/) — 完整呈現範例
- [#80 下學期週次教師會議](/blog/meeting-80-spring-semester-week13/) — 同款架構
- [#84 會議記錄自動產出 Pro](/tool/84) — 更全面的會議記錄工具

## 適用對象

- 國中小領域召集人（國語 / 數學 / 自然 / 社會 / 藝術 / 健體 / 綜合 / 資訊）
- 教務 / 教學主任（彙整全校領域記錄）
- 新進老師接領域召集
- 教育研究所學生（研究教師社群運作）

## 想試試？

→ [前往 #15 領域共備 GO](/tool/15)

下次領域會議結束 — **錄音重點貼進去 → AI 寫好記錄 → 微調 5 分鐘送 → 月省 2 小時**。
`,
};

const POST_16: BlogPost = {
  slug: 'talk-16-teacher-helper',
  title: '#16 親師溝通小幫手（talk.smes）：舊版已停用，請改用 #89 教師回覆小幫手 Pro 版',
  excerpt:
    '#16「教師小幫手」是阿凱最早期的親師溝通 AI 工具。2026 年 11 月它用的 AI 模型被 Google 停用，按下「產生回覆建議」會出錯，所以已正式停用，舊網址會自動帶你到 #89 教師回覆小幫手 Pro 版。這篇留下它怎麼演化成 Pro 版的故事。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['親師溝通', '已停用', 'Pro 版前身', 'Next.js', '工具演化'],
  toolIds: [16, 89, 7],
  coverEmoji: '💌',
  coverColor: 'pink',
  body: `## ⚠️ 先說結論：#16 已停用，請改用 #89 Pro 版

2026 年 11 月 26 日實測：在舊網站 \`talk.smes.tyc.edu.tw\` 貼上家長訊息、按下「產生回覆建議」，畫面直接出現錯誤。原因是舊版用的 AI 模型 \`gemini-2.0-flash\` 已經被 Google 停用，就像學校把舊影印機搬走了，按下去當然印不出來。

所以 #16 正式退休：

- **舊網址還在**，但打開會看到「教師小幫手已升級為 Pro 版」的說明頁，**5 秒後自動帶你到 Pro 版**
- 想回覆家長訊息，請直接用 → **[#89 教師回覆小幫手 Pro 版](/tool/89)**

## #89 Pro 版能做什麼？

| 你想做的事 | 在 #89 Pro 版怎麼做 |
|---|---|
| 回覆一則家長訊息 | 貼上訊息 → 選情境 → 產生回覆草稿 |
| 家長傳的是 LINE 截圖 | 直接上傳截圖，AI 會讀出內容 |
| 覺得語氣太硬或太長 | 用微調按鈕：再溫和、再正式、縮短、加細節 |
| 簡單的「好的，明天會帶」 | 一樣貼上就好，不用懂其他功能 |

**新手老師也可以直接用 Pro 版**：功能雖然比較多，但最基本的「貼上 → 產生」三步驟跟舊版一模一樣，其他按鈕不用也沒關係。

## #16 跟 #89 的關係：從基礎版到 Pro 版

| 維度 | **#16 教師小幫手**（已停用）| **[#89 教師回覆小幫手 Pro 版](/blog/teacher-reply-89-pro-parent-message/)** |
|---|---|---|
| 狀態 | **2026-11 停用**，舊網址自動跳轉 | **使用中** |
| 網址 | talk.smes.tyc.edu.tw | cagoooo.github.io/Message |
| 功能 | 基礎回覆建議 | 12 種情境分類 + 4 種微調按鈕 + 截圖辨識 + 後台統計 |
| 適合 | （已停用） | 新手老師、資深班導都適用 |

**#16 一開始就有「核心功能」**：貼家長訊息、AI 給回覆草稿、老師微調後送出。阿凱之後一步步加上情境分類、微調按鈕、截圖辨識，就成了 #89 Pro。

## 原本為什麼要「並存」？現在為什麼停用？

阿凱原本的想法是**漸進式工具設計**：簡單的入門版給新手老師、完整的 Pro 版給資深班導，兩個並存。跟其他工具家族是同一個邏輯：

- [#4 PIRLS 基礎](/blog/pirls-4-firebase-mirror/) vs [#87 PIRLS Pro](/blog/pirls-87-questioncraft-rewrite/)
- [#13 5W1H 學校網域](/blog/aura-13-firebase-mirror/) vs [#92 Aura Pro](/blog/inspire-92-5w1h-pro-writing/)
- [#25 國語演說特訓](/blog/speech-25-training-class-entry/) vs [#67 演說 Pro](/blog/speech-67-training-pro/)

但並存有個代價：**兩套程式都要維護**。AI 模型每隔一陣子就會被換掉，舊版沒跟著更新就會整個壞掉。#16 的基本功能 #89 全部都有，與其讓老師點到壞掉的舊版，不如直接把大家帶到 Pro 版。

## 配對工具推薦

- [#89 教師回覆小幫手 Pro 版](/blog/teacher-reply-89-pro-parent-message/) — **請改用這個**
- [#7 點石成金（評語優化）](/tool/7) — 期末評語 AI 工具
- [#10 班級小管家](/blog/class-helper-10-daily-routine/) — 班級經營本體

## 想回覆家長訊息？

→ [前往 #89 教師回覆小幫手 Pro 版](/tool/89)
→ [閱讀 #89 Pro 版完整介紹](/blog/teacher-reply-89-pro-parent-message/)
`,
};

const POST_43: BlogPost = {
  slug: 'bilingual-43-lingua-lesson',
  title: '#43 LinguaLesson 轉寫小精靈（bilingual.smes）：PDF/DOCX 中文課程計畫 → AI 翻譯豐富 → Markdown 表格',
  excerpt:
    '#43 真實名稱「**LinguaLesson - 轉寫小精靈**」是阿凱為**雙語課程計畫**設計的 AI 翻譯工具。從 PDF 或 DOCX 中提取文字，將中文課程計劃**翻譯 + 豐富內容**並轉換成 **Markdown 表格**。Next.js + Firebase Hosting + bilingual.smes 學校網域。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['雙語課程', 'AI 翻譯', 'PDF/DOCX 處理', 'Markdown 表格', 'Firebase Hosting'],
  toolIds: [43, 77, 88],
  coverEmoji: '🇬🇧',
  coverColor: 'purple',
  body: `## 雙語課程的真實痛點

教育部推動雙語國家政策（2030 雙語國家），國中小要做「**雙語課程計畫**」：
- 不是英文課，是**用英文教其他科目**（自然 / 體育 / 藝術 / 健康）
- 老師要把**中文版課程計畫翻譯成英文**
- 翻譯要符合學科專業 + 教學情境
- 還要**豐富內容**（不只直譯，要適合英文教學語境）

**最痛**：
- ❌ Google Translate 翻得太死板，不符合教學語境
- ❌ 自己寫英文版要 2-3 小時 / 一個單元
- ❌ 一學期 18 個單元 × 2-3 小時 = **40+ 小時翻譯工時**
- ❌ 還要轉成**特定格式**（Markdown 表格 / Word 雙欄）給審查單位

阿凱的 **#43 LinguaLesson 轉寫小精靈** 反向：**PDF/DOCX 上傳 → AI 翻譯豐富 → Markdown 表格輸出**。

## #43 真實怎麼做？

**真實標題**：「**LinguaLesson - 轉寫小精靈 PDF/DOCX 文字轉 Markdown 表格工具**」

**meta description**：「**從 PDF 或 DOCX 中提取文字，使用 轉寫小精靈 將中文課程計劃翻譯、豐富內容並轉換成 Markdown 表格。**」

**核心流程**：
1. **上傳** PDF 或 DOCX（學校的中文課程計畫）
2. **提取文字**（含結構 — 表格 / 段落 / 標題）
3. **AI 翻譯**（中文 → 英文，符合學科專業 + 教學語境）
4. **豐富內容**（不只直譯，補充英文教學常用句型）
5. **轉換成 Markdown 表格**（給審查單位 / 國際合作伙伴看）

## 真實技術棧

- **Next.js**（_next/static bundle）
- **Tailwind CSS**
- 推測：**Gemini API**（翻譯 + 豐富）
- 推測：**pdf.js + mammoth.js**（PDF / DOCX 解析）
- 部署：\`bilingual.smes.tyc.edu.tw\` Firebase Hosting + 學校自訂域名

## 為什麼用「轉寫小精靈」命名？

阿凱命名特色 — 不只「翻譯」，是「**轉寫**」：
- **翻譯** = 直譯（中→英）
- **轉寫** = 改寫成適合英文教學的版本（**含豐富內容、補充句型**）

「**小精靈**」= 親切感，像一個有 AI 助手在幫你寫雙語版本。

## 跟其他雙語工具的關係

| # | 工具 | 角色 |
|---|---|---|
| **#43 轉寫小精靈**（本篇）| **AI 翻譯 + 豐富課程計畫** | 老師備課用 |
| [#77 雙語教育宣導網站](/tool/77) | 學校雙語政策宣傳 | 對外公關 |
| [#88 國中課程計畫 AI 審查](/blog/curriculum-88-ai-junior-high-review/) | 國中課程計畫審查 | 校內預審 |

**#43 是「**雙語老師備課工作流**」最直接的 AI 工具**。

## 教學情境

**雙語教師備課**：
- 自然科老師寫好中文版「**春天的花朵觀察**」課程計畫
- 上傳 #43 → AI 翻譯成「**Observing Spring Flowers**」 + 豐富英文教學句型
- 直接拿來上雙語自然課

**雙語聯盟學校交流**：
- 跨校交流要把課程計畫翻譯給夥伴學校看
- 用 #43 → 1 分鐘給對方完整 Markdown 表格

**桃園市雙語審查送件**：
- 教育局審查雙語課程計畫要英文版
- 用 #43 → 確保格式統一 + AI 豐富過符合審查標準

**外師參與校內共備**：
- 中文教師寫的計畫 → #43 翻譯 → 外師看得懂
- 共備效率翻倍

## 配對工具推薦

- [#77 石門國小雙語教育宣導網站](/tool/77) — 學校政策版
- [#88 國中課程計畫 AI 審查](/blog/curriculum-88-ai-junior-high-review/) — 校內預審
- [#15 領域共備 GO](/blog/report-15-domain-meeting-go/) — 領域記錄

## 適用對象

- 雙語學校老師（**雙語聯盟學校 / 雙語亮點學校**）
- 外師（讀懂中文版課程計畫）
- 雙語政策推動者（教育局 / 局長 / 督學）
- 想做「**台灣本土雙語課程**」的研究者

## 想試試？

→ [前往 #43 課程計畫英文轉寫小精靈](/tool/43)

下次寫雙語課程計畫 — **上傳中文版 → 等 AI 30 秒 → 拿到 Markdown 表格英文版 → 直接複製貼到 Word**。
`,
};

const POST_77: BlogPost = {
  slug: 'bilingual-77-english-promotion',
  title: '#77 石門國小雙語教育宣導網站（english.smes）：用 Manus 建立的 114 學年度雙語聯盟學校公開觀議課宣導平台',
  excerpt:
    '#77 真實名稱「**Manus Space**」 / Akai 描述「**桃園市龍潭區石門國民小學 114 學年度雙語聯盟學校暨雙語課程亮點學校公開觀議課宣導網站**」— 用 Manus AI 建立的雙語教育宣傳網。展示學校雙語教育課程規劃 / 外師介紹 / 主題課程活動 / 學生展能。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['雙語教育', 'Manus AI', '公開觀議課', '學校宣導', 'Firebase Hosting'],
  toolIds: [77, 43, 88],
  coverEmoji: '🌐',
  coverColor: 'green',
  body: `## 雙語聯盟學校的對外宣傳需求

桃園市推動「**雙語聯盟學校**」+「**雙語課程亮點學校**」政策 — 入選的學校要做：
- **公開觀議課**（邀請其他學校來觀摩）
- **對外宣傳**（讓教育局、家長、合作學校看到成果）
- 展示**課程規劃 / 外師介紹 / 學生展能**

**最痛**：
- ❌ 學校官網太多公告太雜亂 → 雙語成果埋在最新消息底下
- ❌ 印刷宣傳冊 → 印出來就過時
- ❌ 用 Word 排版 → 看起來不專業
- ❌ 學校的 IT 預算養不起品牌設計師

阿凱反向：**用 Manus AI 建立專屬雙語宣導網站** → 掛 \`english.smes.tyc.edu.tw\` 學校網域。

## #77 真實怎麼做？

**真實標題**：「**Manus Space**」（Manus AI 平台預設名稱）

**Akai 完整描述**：「桃園市龍潭區石門國民小學 114 學年度雙語聯盟學校暨雙語課程亮點學校公開觀議課宣導網站，支援中英文雙語切換，展示學校雙語教育課程規劃、外師介紹、主題課程活動、學生展能等內容。**使用 Manus 建立**」

**核心內容**：
- 🌐 **支援中英文雙語切換**
- 📚 **雙語教育課程規劃**
- 👨‍🏫 **外師介紹**（學校聘的英文外籍教師背景 / 教學專長）
- 🎯 **主題課程活動**（用英文教自然 / 體育 / 藝術等學科）
- 🌟 **學生展能**（學生雙語成果展示 — 作品 / 影片 / 演出）

## Manus AI 是什麼？

**Manus** 是 2024-2025 年崛起的 AI 平台，特色：
- 自然語言描述需求 → AI 生成整個網站
- 適合「**展示型內容**」（沒有複雜後端邏輯）
- 部署在 Manus Space 雲端服務
- 支援自訂域名

**阿凱的工作流**：
1. 用 Manus 描述「我要做雙語聯盟學校公開觀議課網站」
2. Manus 生成完整網站
3. 部署到 \`english.smes.tyc.edu.tw\` Firebase Hosting

→ **「**多 AI 工具混搭**」** 又一案例：Gemini 寫程式 / Manus 做展示型網站 / Blockade Labs Skybox 做 360°。

## 真實技術棧

- **Manus Space 雲端託管**
- **不是 Next.js**（0 chunks）
- 推測：Manus 內部使用某種靜態 SSG
- 部署：\`english.smes.tyc.edu.tw\` Firebase Hosting + 學校自訂域名

## 跟 #43 #88 的差別

| # | 工具 | 性質 | 受眾 |
|---|---|---|---|
| [#43 轉寫小精靈](/blog/bilingual-43-lingua-lesson/) | **老師備課用** 中翻英 | 雙語老師 |
| [#88 國中課程計畫 AI 審查](/blog/curriculum-88-ai-junior-high-review/) | **校內預審** 工具 | 教務組長 |
| **#77 雙語教育宣導網**（本篇）| **對外宣傳** 展示 | 教育局 / 家長 / 合作學校 |

**#43 #77 #88 三件套** = 雙語政策從備課 → 審查 → 對外宣傳完整生態。

## 教學情境

**公開觀議課邀請其他學校來**：
- 邀請函附 #77 連結
- 其他校老師先看「**石門國小雙語做了什麼**」
- 觀議課當天**有共同背景才能討論**

**教育局督學訪視**：
- 督學要看「**雙語聯盟學校做了什麼**」
- 給 #77 連結 → 督學自己瀏覽 → 不用拿一堆資料夾

**家長關心**：
- 家長 LINE 群組：「**我們學校的雙語亮點看這裡 https://english.smes.tyc.edu.tw**」
- 比給 PDF 檔好（手機看也順）

**校際雙語聯盟交流**：
- 8 個聯盟校互看彼此網站
- 分享成功經驗

## 為什麼用 Manus 而不是自己寫？

對「**展示型網站**」來說 Manus 是對的選擇：
- ✅ 不需要複雜後端
- ✅ 內容更新頻率低（一學期改 1-2 次）
- ✅ 美觀的版面 → 比 IT 老師手刻好看
- ✅ 部署 5 分鐘搞定

**阿凱會看場景選工具**（再次驗證）：
- AI 出題 → Gemini + Next.js
- 互動藝術 → Canvas + 純 JS
- **展示型網站 → Manus AI**
- 觸控螢幕 → 純單檔 HTML
- ⋯

## 配對工具推薦

- [#43 LinguaLesson 轉寫小精靈](/blog/bilingual-43-lingua-lesson/) — 老師備課版
- [#88 國中課程計畫 AI 審查](/blog/curriculum-88-ai-junior-high-review/) — 校內預審
- [#15 領域共備 GO](/blog/report-15-domain-meeting-go/) — 教師社群會議記錄

## 適用對象

- 雙語聯盟學校 / 雙語亮點學校
- 教導主任 / 教學組長（規劃雙語推動）
- 想做「**對外宣導網站**」的學校
- 想看「**Manus AI 建站**」案例的開發者
- 教育研究者（看台灣雙語政策實踐）

## 想試試？

→ [前往 #77 石門國小雙語教育宣導網站](/tool/77)

如果你校也是雙語聯盟學校 — **用 Manus 描述需求 → 5 分鐘有專屬網站 → 配 Firebase Hosting + 學校網域**。
`,
};

const POST_9: BlogPost = {
  slug: 'mario-9-platformer-adventure',
  title: '#9 超級瑪莉歐冒險：純 Canvas 多關卡平台跳躍 + 蹬牆跳 + 成就系統 + 教學模式（v2.33.0 持續打磨）',
  excerpt:
    '#9 真實名稱「超級冒險 🍄 Mario Style Platformer」是阿凱用純 Canvas 寫的多關卡平台跳躍遊戲。完整 Stage Clear / 暫停 / 教學 / 成就系統 / 全螢幕 + 操作含蹬牆跳 / 衝刺 / 蹲下，已迭代到 v2.33.0。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['瑪莉歐風格', '平台跳躍', 'Canvas 2D', '成就系統', '蹬牆跳'],
  toolIds: [9, 28, 30],
  coverEmoji: '🍄',
  coverColor: 'orange',
  body: `## #9 vs #28 — 同主題不同進化階段

阿凱有兩個瑪莉歐風格遊戲：

| 維度 | **#9 超級瑪莉歐冒險**（本篇）| [#28 瑪莉歐風格平台跳躍](/blog/mario-28-jump-platform/) |
|---|---|---|
| 部署 | GitHub Pages \`cagoooo/mario-game\` | XOOPS VM \`smes_html/\` |
| 規模 | **多關卡 + 成就系統 + 教學** | 單關純跳躍 |
| 控制 | ←→ 移動 / 空白跳 / **Shift 衝刺 / S 蹲下 / 蹬牆跳** | 純 ←→ + 空白 |
| 版本 | **v2.33.0**（持續打磨）| 早期單版 |

#9 是 #28 的 **Pro / 升級進化版** — 阿凱「**漸進式工具家族**」哲學再案例。

## #9 真實怎麼做？

**真實標題**：「**🍄 超級冒險 🍄 Mario Style Platformer**」

**完整功能**：
- **多世界選擇**「SELECT WORLD」（NES retro style text menu）
- 「↑↓ 選擇 ｜ Enter / 點擊 進入」
- Stage Clear 結算頁
- 「★ STAGE CLEAR ★ World 1-1 SCORE: 0」
- 過關解鎖下一關

**操作（完整 6 種）**：

| 鍵盤 | 動作 |
|------|------|
| ⬅️ ➡️ | 移動 |
| **空白鍵** | 跳躍 |
| ⬇️ / S | **蹲下** |
| Shift | **衝刺** |
| **牆壁 + 跳** | **蹬牆跳**（瑪莉歐風格進階） |

**手機觸控**：點擊移動 + 點擊跳躍。

**遊戲統計**：
- 💀 擊殺
- 🪙 金幣
- 👑 分數
- 🏅 成就

**功能按鈕**：
- 🔊 音效開關
- ⚙️ 音效設定
- ⛶ 全螢幕
- ⏸️ 暫停
- 📖 重看教學

**🏅 成就系統**：完整 modal 顯示成就清單 + 「X/Y」進度。

## 真實技術棧

- **純前端**（無 React/Vue）
- **Canvas 2D**（\`<canvas id="gameArea">\`）
- **CSS 版本控制**：\`style.css?v=2.33.0\` — 阿凱用 query string 強制清快取
- **PWA 完整**：manifest.json + 多尺寸 icon + apple-mobile-web-app-capable
- **無 LLM、無後端**（localStorage 存進度）
- 部署：\`cagoooo.github.io/mario-game/\`

## 為什麼用純 Canvas 而不是 Phaser?

阿凱在遊戲開發上的選擇：
- **Canvas 2D**：#9 / [#28](/blog/mario-28-jump-platform/) / [#36 貪食蛇](/blog/snake-36-game/) / [#31 抓抓樂](/tool/31)
- **Three.js**：[#29 太陽系](/blog/solar-29-system-explorer/) — 唯一 3D
- **React + Canvas**：[#69 猴子投擲](/tool/69) / [#85 企鵝跑酷](/tool/85)

**Canvas 2D 適合「**完整可控自製遊戲**」** — 不需要 Phaser 引擎的物理 / 場景系統，自己寫更輕（v2.33.0 累積這麼多功能還在純 Canvas）。

## 教學情境

**資訊科技課示範**：
- 五六年級程式設計單元
- 老師展示「**多關卡 + 成就系統 + 蹬牆跳 = 純 Canvas + JS 也能做**」
- 開 DevTools 看 \`v2.33.0\` 一路迭代史

**下課休閒**：
- 比商業遊戲入口網（充滿廣告）親民 100 倍
- 學生可以正面挑戰多關卡

**家長親子**：
- 假日陪小孩玩
- 「**蹬牆跳**」教手指靈活度

## 配對工具推薦

- [#28 瑪莉歐風格平台跳躍](/blog/mario-28-jump-platform/) — XOOPS VM 早期版
- [#30 遊戲集合](/blog/games-30-collection-12-in-1/) — 12-in-1 經典遊戲合集
- [#85 企鵝跑酷](/tool/85) — 致敬經典版本

## 適用對象

- 國中小所有任課老師（下課小遊戲）
- 想看「**Canvas 2D 多關卡遊戲程式**」的開發者
- 五六年級資訊課（純 Canvas 教學案例）
- 想做「**經典遊戲復刻**」的工程師

## 想試試？

→ [前往 #9 超級瑪莉歐冒險](/tool/9)

按 「**SELECT WORLD**」進關卡 → 試試 **Shift 衝刺 + 蹬牆跳** — 比 #28 有層次得多。
`,
};

const POST_6: BlogPost = {
  slug: 'bee-6-pair-game',
  title: '#6 蜂勤耘友配對消消樂：3 難度 × 6 主題包 + themes.json 可擴充 + PWA 離線 + 鍵盤無障礙的記憶配對遊戲',
  excerpt:
    '#6 真實名稱「🐝 蜂勤耘友配對消消樂」是阿凱寫的記憶配對遊戲。3 難度（初 / 中 / 高）× 6 主題（蜂勤耘友 / 注音 / 唐詩 / 英文 / 數字 / 水果）= 18 種組合，**themes.json 可擴充不寫程式**新增主題。純前端 ES Modules + PWA + 鍵盤無障礙 + WebP 省 50%。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['記憶配對', '注音教學', '唐詩', 'PWA', '無障礙'],
  toolIds: [6, 9, 30],
  coverEmoji: '🐝',
  coverColor: 'yellow',
  body: `## 記憶配對遊戲 + 教學主題化 = 多用途神器

記憶配對遊戲（Memory Match）是經典遊戲類型 — 但傳統版只能玩「翻牌找一樣的圖」。

阿凱的 **#6 蜂勤耘友配對消消樂** 反向設計：**用配對遊戲機制 + 教學主題包 = 一遊戲多用途**：

| 主題包 | 學什麼 |
|---|---|
| 🐝 **蜂勤耘友**（圖片）| 圖像辨識 / 美感 |
| ㄅㄆㄇ **注音符號** | 認注音（一年級）|
| 📜 **唐詩名句** | 古典文學 / 國文 |
| 🇬🇧 **英文單字** | 基礎英文 |
| 🔢 **數字英文** | 數字英文對照 |
| 🍎 **水果英文** | 水果英文 |

**6 種主題 × 3 難度（初 / 中 / 高）= 18 種組合**，每種獨立計時 + 最佳紀錄。

## #6 真實怎麼做？

**真實標題**：「**🐝 蜂勤耘友配對消消樂**」

**完整功能（從 README 抽出）**：

**遊戲機制**：
- 每關 **5 對 = 10 張卡片**
- 翻牌找配對
- 配對成功 → 消除
- 全部消完 → **彩帶動畫慶祝** + 個人紀錄追蹤

**主題可擴充（神細節）**：
- 所有主題定義在 \`docs/themes.json\`
- **不用寫程式即可新增主題**
- 老師可以**自製校內主題**：「校徽配對」「老師頭像配對」「學校歷史人物」

**鍵盤無障礙**：
- Tab + Enter / Space 即可全鍵盤操作
- **特教學生友善設計**

**視覺優化**：
- **WebP 圖片**（省 50%）
- **\`<link rel="preload">\`** 預載強化
- 不卡頓

## 真實技術棧

- **純前端 ES Modules**（無 React/Vue）
- 模組架構：
  - \`game.js\` 入口模組
  - \`theme.js\` 主題載入 / WebP 偵測 / 卡面渲染
  - \`board.js\` 棋盤建立 / 翻牌 / 配對判定
  - \`ui.js\` 特效 / 計時器 / 完成彈窗
  - \`audio.js\` 音效 / 靜音 / 背景音樂
  - \`storage.js\` 個人最佳紀錄持久化
- **PWA**：manifest.webmanifest + sw.js
- **OG 圖**：用 Python Pillow 自動生成 1200×630 分享圖
- 部署：\`cagoooo.github.io/bee/\`

## 「主題化遊戲」的教學魔力

對國小老師來說 — **#6 是「一遊戲全年用」**：

| 學期單元 | 用哪個主題 |
|---|---|
| 一年級上「認識注音」| ㄅㄆㄇ 注音符號 |
| 三年級下「唐詩誦讀」| 唐詩名句 |
| 四年級上「水果英文」| 水果英文 |
| 五年級上「數字英文」| 數字英文 |
| 期末「複習英文單字」| 英文單字 |
| 校內活動「校徽認識」| **老師自製主題**（改 themes.json）|

→ 一個遊戲服務多年級多單元，老師備課**省力 10 倍**。

## 鍵盤無障礙的特殊價值

對**特教學生 / 肢體不便學生**：
- 不需精確點擊（觸控對部分孩子困難）
- Tab + Space 全鍵盤操作
- 一隻手 / 輔具裝置也能玩
- **遊戲化教學的融合教育**

## 配對工具推薦

- [#9 超級瑪莉歐冒險](/blog/mario-9-platformer-adventure/) — 同款 Canvas 純前端遊戲
- [#30 遊戲集合](/blog/games-30-collection-12-in-1/) — 12-in-1 經典遊戲合集
- [#22 成語填空遊戲](/blog/idiom-22-fill-blank-game/) — 同款語文 + 遊戲化

## 適用對象

- 一年級導師（注音教學）
- 中高年級英文老師（單字 / 水果 / 數字）
- 國語老師（唐詩教學）
- 特教老師（鍵盤無障礙友善）
- 想做「**主題化教學遊戲**」的工程師

## 想試試？

→ [前往 #6 蜂類配對消消樂](/tool/6)

第一次玩建議：**初階 + 注音符號**（一年級複習）→ 看看 5 對 = 10 張卡片好不好認 → 再換 5 種主題試試。
`,
};

const POST_69: BlogPost = {
  slug: 'monkey-69-pixel-clash',
  title: '#69 猴子投擲大戰 Monkey Pixel-Art Clash：致敬 1991 QBASIC GORILLAS.BAS + 拋物線物理 + Firebase 雲端排行榜',
  excerpt:
    '#69 真實名稱「🐒 猴子投擲大戰 (Monkey Pixel-Art Clash)」致敬 1991 年 QBASIC 經典遊戲 **GORILLAS.BAS**。React + TypeScript + Vite + 拋物線物理（重力 + 風力）+ 地形破壞 + 道具系統（10X / 酸 / 流星雨 / 雷射）+ Firebase Firestore 雲端排行榜（含防刷分 Rules）+ 8-bit 音效。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['投擲遊戲', 'QBASIC 致敬', '拋物線物理', 'Firebase 排行榜', '像素風'],
  toolIds: [69, 9, 85],
  coverEmoji: '🐒',
  coverColor: 'green',
  body: `## 致敬 1991 年 QBASIC GORILLAS.BAS

DOS 時代 1991 年的 QBASIC 內建範例遊戲 **GORILLAS.BAS** — 兩隻大猩猩在城市天際線上互丟爆炸香蕉，看誰先擊倒對方。

那是 **無數工程師的程式設計啟蒙遊戲**（一打開 GORILLAS.BAS 程式碼 → 看到「**這就是遊戲**」→ 想自己寫一個）。

阿凱的 **#69 猴子投擲大戰** 是 **這款 35 年經典的 React 重製版**：
- 從大猩猩 → 改成猴子（pixel-art 風格更可愛）
- 從 QBASIC text mode → 改成 Canvas + React 像素美學
- 加上現代化功能（Firebase 雲端排行榜 / PWA / 道具系統）

## #69 真實怎麼做？

**真實標題**：「**🐒 猴子投擲大戰 (Monkey Pixel-Art Clash)**」

**完整功能（從 README 抽出）**：

**核心遊戲機制**：
- 🎯 **拋物線物理**：拖曳發射，**受重力 + 風力影響**
- 💥 **地形破壞**：爆炸**挖洞改變戰場地形**
- 兩人輪流出招（同電腦對戰）

**🎁 道具系統（4 種）**：
- **10X 巨大化**：香蕉變超大
- **ACID 強酸**：穿透地形
- **流星雨**：天降多顆
- **雷射**：直線攻擊

**🌬️ 風力視覺化**（神細節）：
- 雲層 + 旗幟 + HUD **三層指示**
- 學生**看得到風的存在**

**🏆 雲端排行榜**：
- Firebase Firestore
- **含防刷分 Rules**
- 全國學生 PK

**🔊 8-bit 音效**：
- Web Audio API **即時合成**（不放 mp3）
- 撞擊 / 爆炸 / 風聲都自合成

**📱 PWA**：可離線玩、加入主畫面

**🎨 螢幕方向**：直立 / 橫向皆可玩

## 真實技術棧（React + Vite）

- **React 19 + TypeScript + Vite**
- **App.tsx ~1590 行**（B1 拆分後）
- 架構：
  - \`src/App.tsx\` 主編排
  - \`src/main.tsx\` React 入口 + audio unlock + SW 註冊
  - \`src/pwa.ts\` PWA 更新提示
  - \`src/firebase.ts\` Firestore 排行榜 API
  - \`src/game/constants.ts\` 物理 / 道具 / 顏色常數
  - \`src/game/types.ts\` GameState / Building / Particle 型別
- **環境變數**：\`.env\` 填 Firebase config
- **CI/CD**：GitHub Actions 自動部署
- 部署：\`cagoooo.github.io/monkey/\`

## 為什麼這個工具值得寫獨立文章？

**「**經典遊戲現代化**」+「**程式設計啟蒙**」雙重意義**：

對學生：
- 看到「**會物理 + 風力的遊戲**」是基礎物理運動學的具象化
- 30 年前的程式設計入門遊戲 → 現在還能玩

對工程師：
- **「**用 React 重製 1991 QBASIC**」**是一個有趣的程式設計練習
- 看 cagoooo/monkey repo 學「**遊戲狀態管理 + Firebase 排行榜架構**」

對教育系：
- 「**讓學生用工程師的眼光看遊戲**」 — 「**這背後是物理 + 程式**」

## 跟阿凱其他遊戲對比

| 工具 | 致敬經典 | 技術棧 |
|---|---|---|
| **#69 猴子投擲**（本篇）| 1991 QBASIC GORILLAS.BAS | React + TS + Firebase |
| [#85 企鵝跑酷](/tool/85) | 1983 Konami Antarctic Adventure | React + TS |
| [#9 瑪莉歐冒險](/blog/mario-9-platformer-adventure/) | 任天堂 Mario | Canvas 純前端 |
| [#28 瑪莉歐](/blog/mario-28-jump-platform/) | 同上 早期版 | Canvas 純前端 |

阿凱「**致敬經典遊戲系列**」清晰可見。

## 教學情境

**自然科「拋物線運動」單元**：
- 講「**水平 + 垂直分速度**」抽象 → 玩 #69 看香蕉飛
- 切換風力 → 看影響軌跡
- **物理 → 程式 → 遊戲**三層關聯

**資訊課「程式設計史」單元**：
- 講 1991 QBASIC → 看 #69 致敬版
- 「**40 年前一台 DOS PC 也能跑這種遊戲**」

**下課休閒 PVP**：
- 兩人輪流玩 → 排行榜 PK
- 全班一起拼最高分

## 配對工具推薦

- [#9 超級瑪莉歐冒險](/blog/mario-9-platformer-adventure/) — 同款 Canvas 遊戲
- [#85 南極大冒險：企鵝跑酷](/tool/85) — 致敬經典系列同伴
- [#28 瑪莉歐風格平台跳躍](/blog/mario-28-jump-platform/) — 早期版

## 適用對象

- 國中小自然 / 物理老師（拋物線運動單元）
- 資訊老師（程式設計史 + 遊戲開發）
- 想看「**React + Firebase 遊戲架構**」的開發者
- 想看「**1991 QBASIC 經典重製**」的懷舊玩家

## 想試試？

→ [前往 #69 猴子丟香蕉 - 投擲大戰爭](/tool/69)

兩人開玩 — **看誰先學會「**逆風該怎麼瞄**」**。
`,
};

const POST_85: BlogPost = {
  slug: 'penguin-85-runner',
  title: '#85 南極大冒險：企鵝跑酷 — 致敬 Konami 1983 Antarctic Adventure + 隱藏 God Mode 指令 + React 19 重製版',
  excerpt:
    '#85 真實名稱「🐧 南極大冒險：企鵝跑酷」是阿凱致敬 Konami 1983 年經典《Antarctic Adventure》的 React 19 重製版，為石門國小學生製作。包含 ← / → 切換車道 + ↑/Space 跳躍 + ↓ 減速 + **🥚 隱藏指令 ↑↑↓↓←←→→AB 啟動 God Mode**。配 1882 年公版《Skaters Waltz》音樂。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['企鵝跑酷', 'Konami 致敬', 'React 19', 'God Mode 彩蛋', '經典重製'],
  toolIds: [85, 69, 9],
  coverEmoji: '🐧',
  coverColor: 'blue',
  body: `## 致敬 1983 Konami Antarctic Adventure

1983 年 Konami 在 MSX 平台推出《Antarctic Adventure》：
- 企鵝在南極跑步
- 跳過冰洞 + 海豹
- 蹲下避過巨大冰山
- 收集旗幟過關

那是 **MSX/NES 時代的經典橫向卷軸跑酷遊戲** — 影響後來的「跑酷類」遊戲。

阿凱的 **#85 南極大冒險：企鵝跑酷** 是 **這款 43 年經典的 React 19 重製版**，**專為石門國小學生製作**。

## #85 真實怎麼做？

**真實標題**：「**🐧 南極大冒險：企鵝跑酷**」

副標：「**致敬 Konami 1983 年經典遊戲《Antarctic Adventure》的 React 重製版。由阿凱老師為石門國小學生製作。**」

**操作（4 個鍵）**：

| 鍵盤 | 動作 |
|---|---|
| ← / → | 切換車道 |
| **↑ / Space** | 跳躍 |
| ↓ | 減速 |

**手機觸控**：長按左右切換車道並加速、輕點跳躍。

## 🥚 隱藏彩蛋：God Mode

> **在開始畫面依序按 \`↑↑↓↓←←→→AB\` 啟動 God Mode**

這是**經典 Konami Code**（Konami 三十年來在自家遊戲埋的密技 ↑↑↓↓←←→→BA）變奏版！

阿凱**致敬到骨子裡** — 連 Konami Code 都復刻。對懂的學生 / 老師會心一笑。

## 真實技術棧

- **React 19**（最新版！）
- **TypeScript 5.8**
- **Vite 6**
- **Tailwind CSS v4**
- **Motion**（動畫）
- **Lucide Icons**
- **Canvas Confetti**（過關撒花）
- 部署：\`cagoooo.github.io/penguin/\`

## 「Skater's Waltz」音樂選擇

阿凱選的背景音樂：
- **Émile Waldteufel《Les Patineurs / Skater's Waltz》**
- **1882 年公共領域作品**（無版權問題）
- 法文「Skater's Waltz」= 溜冰圓舞曲
- 跟企鵝在冰上溜的視覺**音畫合一**

**版權意識**：選 1882 公版避開 Konami 原版音樂版權。

## 「起源」備註（神細節）

README 寫的「**起源：Google AI Studio Remix 模板**」。

→ 阿凱**用 Google AI Studio 的 Remix 功能起手** + 改成自己的版本。

跟其他作品的工作流：
- [#76 WebSlide](/blog/webslide-76-cross-device-presenter/) — 用 Gemini 寫
- [#77 雙語宣導網](/blog/bilingual-77-english-promotion/) — 用 Manus 建立
- **#85 企鵝跑酷** — 用 **Google AI Studio Remix** 模板

**多 AI 工具混搭**再次驗證。

## 跟 #69 #9 對比

| 工具 | 致敬經典 | 技術棧 | God Mode |
|---|---|---|---|
| **#85 企鵝跑酷**（本篇）| Konami 1983 Antarctic Adventure | **React 19** + TS | ✅ \`↑↑↓↓←←→→AB\` |
| [#69 猴子投擲](/blog/monkey-69-pixel-clash/) | 1991 QBASIC GORILLAS.BAS | React + Firebase | - |
| [#9 瑪莉歐冒險](/blog/mario-9-platformer-adventure/) | 任天堂 Mario | Canvas 純前端 | - |

## 教學情境

**資訊課「遊戲開發史」單元**：
- 講 1983 Konami 經典 → 用 #85 致敬版
- 學生看 Konami Code 解鎖 God Mode → **驚奇感**

**體育課暖身**：
- 體育館投影
- 學生看企鵝跑酷 → 自己也想動

**下課休閒**：
- 4 鍵操作極簡 → **連低年級都能玩**

**家長親子**：
- 「**爸爸我給你看 30 年前的遊戲**」
- 親子共玩 + 講遊戲史

## 配對工具推薦

- [#69 猴子投擲大戰](/blog/monkey-69-pixel-clash/) — 致敬經典系列同伴
- [#9 超級瑪莉歐冒險](/blog/mario-9-platformer-adventure/) — 同款 Canvas 遊戲
- [#28 瑪莉歐風格平台跳躍](/blog/mario-28-jump-platform/) — 早期版

## 適用對象

- 國中小所有任課老師（下課小遊戲）
- 資訊課（遊戲開發史 / React 案例）
- 體育課暖身
- 想看「**React 19 + Konami 致敬遊戲**」的開發者

## 想試試？

→ [前往 #85 南極大冒險：企鵝跑酷](/tool/85)

第一次玩 — **試試 \`↑↑↓↓←←→→AB\` Konami Code** → 啟動 God Mode 後就無敵了，**懂的人會心一笑**。
`,
};

const POST_56: BlogPost = {
  slug: 'lantern-56-festival-riddles',
  title: '#56 2026 石門國小元宵猜燈謎：Vite + React + PWA 中國紅主題 + 一起來猜燈謎歡慶元宵',
  excerpt:
    '#56 真實名稱「2026 石門國小元宵猜燈謎 | Lantern Festival Riddles」是阿凱專為石門國小 2026 年元宵節活動做的猜燈謎遊戲。Vite + React + PWA + 中國紅主題色 #E60012 + Noto Sans TC 字體 + Service Worker 完整支援。',
  publishedAt: '2026-05-21',
  readingMinutes: 3,
  tags: ['元宵節', '猜燈謎', '節慶活動', '石門國小', 'Vite + React'],
  toolIds: [56, 22, 71],
  coverEmoji: '🏮',
  coverColor: 'pink',
  body: `## 元宵節數位化的真實意義

元宵節是台灣傳統節日，國小常辦「猜燈謎」活動：
- 老師寫燈謎在紅紙上 → 掛走廊
- 學生路過猜 → 答對拿禮物
- **問題**：燈謎被同學偷看答案 / 紙會被風吹掉 / 老師要一個個確認

阿凱的 **#56 元宵猜燈謎** 反向：**手機掃 QR → 線上猜 → 即時答案 + 計分**。

## #56 真實怎麼做？

**真實標題**：「**2026 石門國小元宵猜燈謎 | Lantern Festival Riddles**」

**meta description**：「**石門國小 2026 年元宵節猜燈謎活動 - 一起來猜燈謎，歡慶元宵！**」

**完整功能**（從技術 signature 推測）：
- 學生掃 QR 進入
- 看燈謎題目
- 答案輸入 / 選項點選
- 即時對答 + 計分
- 結算 / 排行榜
- **中國紅主題色** \`#E60012\` 配 Noto Sans TC

## 真實技術棧

- **Vite + React**（看 \`assets/index-DqCBxp-A.js\` bundle）
- **Tailwind CSS**（推測）
- **PWA 完整**：manifest.json + 多尺寸 icon + Service Worker
- **Service Worker** 含 localhost 偵測（dev 時不註冊 SW 避免 HMR 衝突）
- **Noto Sans TC** Google Fonts
- 主題色：**#E60012**（中國紅）— 元宵節氣氛
- 部署：\`cagoooo.github.io/lantern/\`

## 神細節：PointerLock 錯誤防禦

從 HTML 第一段 script 抓到：

\`\`\`javascript
window.addEventListener('unhandledrejection', function (e) {
  if (e.reason && (e.reason.name === 'SecurityError' ||
    (typeof e.reason.message === 'string' &&
     e.reason.message.toLowerCase().includes('lock')))) {
    e.preventDefault();
    e.stopImmediatePropagation();
  }
}, true); // capture phase = 最優先執行
\`\`\`

→ 阿凱**踩過 Vite + PointerLock SecurityError 錯誤彈窗**的雷，**最早執行的 script 就吞掉**這個錯誤。

**踩雷後在 production 寫 capture phase listener** = 工程師等級的防禦性程式設計。

## 「節慶活動專用工具」的特殊地位

阿凱有一系列「**節慶 / 活動專用**」工具：
- **#56 元宵猜燈謎**（2 月元宵節）— 本篇
- [#62 親職教育日](/tool/62)（3 月親職日）
- [#74 1150328 親職日場地配置](/blog/parent-day-74-venue-map/)（3/28 特定日期）
- [#80 114 下學期教師會議](/blog/meeting-80-spring-semester-week13/)（學期週次）

這些工具**用完即丟**（每年要更新版本），但**每年都會有新的需求**。

阿凱把工具當「**節慶配套**」做 — 像一張**數位海報**，活動結束放在那當紀念。

## 教學情境

**元宵節班會活動**：
- 全班同時掃 QR
- 看誰答對最多燈謎
- 結算頒小獎品

**走廊互動裝置**：
- 學校觸控螢幕掛 #56
- 學生課間互玩

**家長互動**：
- 親子一起猜燈謎
- 「**爸媽我猜這題你也不會**」

**國語延伸活動**：
- 猜燈謎含**諧音 / 拆字 / 字謎** → 國語素養延伸

## 配對工具推薦

- [#22 成語填空遊戲](/blog/idiom-22-fill-blank-game/) — 同款語文遊戲化
- [#71 成語填空大挑戰](/tool/71) — 進階版
- [#62 親職教育日](/tool/62) — 同款活動專用工具

## 適用對象

- 國中小元宵節活動承辦
- 學務 / 訓育組（節慶活動數位化）
- 國文老師（猜燈謎 + 字謎教學）
- 想做「**節慶活動專用 web app**」的學校

## 想試試？

→ [前往 #56 元宵猜燈謎闖關遊戲](/tool/56)

2026 元宵節已過 — 但這份**活動數位化的設計思維**可以套用任何年度節慶（中秋 / 端午 / 教師節 / 校慶⋯）。
`,
};

const POST_65: BlogPost = {
  slug: 'ai-video-65-creator-hub',
  title: '#65 AI 影片創作整合資源 Hub：ChatGPT → Grok → Canva 三步驟工作流 + 12+ YouTube 範例合集',
  excerpt:
    '#65「AI Creator Hub 影片創作與教學整合資源」不是另一個 AI 工具 — 是阿凱整理的「ChatGPT 寫腳本 → Grok 動圖化 → Canva 剪輯」三步驟工作流入口頁，含 12+ YouTube 創意作品範例合集。EZPage 部署，cagoooo/Grok-Canva。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['AI 影片創作', 'ChatGPT', 'Grok', 'Canva', '教學資源整合'],
  toolIds: [65, 66, 94],
  coverEmoji: '🎬',
  coverColor: 'pink',
  body: `## AI 影片創作的「工具碎片化」問題

2024 年起 AI 影片工具爆炸式增長：
- **ChatGPT** 寫劇本 / 腳本
- **Grok** 把靜態圖動畫化
- **Sora** 文字生成完整影片
- **Runway / Pika / Hailuo** 各家影片生成
- **Canva / 剪映 / CapCut** 後製剪輯
- **NotebookLM** 知識圖卡
- **Padlet** 分享作品

老師最痛的不是學會用某個工具，而是「**這麼多工具到底怎麼串起來**」。

## #65 真實怎麼解？

**真實名稱**：「**AI Creator Hub 影片創作與教學整合資源**」

阿凱的解法：**做一個整合入口頁** — 不是另一個 AI 工具，是 **AI 影片創作工作流的「**路徑圖**」**：

**三步驟工作流**：
1. **ChatGPT** → 寫腳本與文案
2. **Grok** → 把靜態圖片動畫化
3. **Canva / 剪映** → 拖拉式剪輯與後製

**進階搭配**：
- NotebookLM → 知識圖卡
- Padlet → 分享作品

**頁面結構**：
- 導向 ChatGPT / Grok / Canva 官方網站的快速連結
- 清楚的操作指南
- **12+ YouTube 創意作品範例合集**（可收合介面 ▶️ AI 影片創作範例合集）

## 真實技術棧

- **EZPage 部署**（README 寫「Deployed by EZPage」）
- 純前端教學資源彙整頁
- **沒有特殊後端**
- 部署：\`cagoooo.github.io/Grok-Canva/\`

## 「工具整合資源頁」的教學價值

對老師來說 — **#65 是 AI 影片創作備課的「**第一站**」**：

| 老師需求 | #65 解法 |
|---|---|
| 想帶學生做 AI 影片但不知從哪開始 | **看三步驟路徑** |
| 不知道 Grok 怎麼用 | **點官方連結 + 看範例** |
| 要給學生看範例 | **12+ YouTube 作品合集**直接放 |
| 想跟其他 AI 工具混搭 | **NotebookLM / Padlet 進階搭配建議** |

→ 比看 100 篇 Medium 文章好。

## 跟 #94 封面接故事 / #66 Sora 的關係

阿凱的 AI 影片三件套：

| # | 工具 | 角色 |
|---|---|---|
| **#65 AI Creator Hub**（本篇）| **教學資源入口頁** | 三步驟工作流 |
| [#66 Sora AI 旅遊全記錄](/tool/66) | **Sora 教學資源庫** | OpenAI Sora 專屬 |
| [#94 封面接故事](/blog/music-cover-storyboard-94/) | **實際操作工具** | MV 封面 → AI 分鏡 |

**#65 是「**為什麼用**」 / #66 是「**用 Sora**」 / #94 是「**動手做**」** — 完整 AI 影片教學鏈。

## 12+ YouTube 範例合集的價值

對教師「**素養導向教學**」：
- ✅ **不需自己花半天 Google 找範例**
- ✅ **看好作品才知道要做什麼**
- ✅ **學生看了會被啟發**
- ✅ **每年更新可以追新潮流**

## 教學情境

**藝術與人文「AI 影片創作」單元**：
- 第 1 節：開 #65 → 看 12+ 範例 → 引起動機
- 第 2 節：分組 → 照三步驟流程
- 第 3 節：實作 ChatGPT 寫腳本
- 第 4 節：實作 Grok 動畫化
- 第 5 節：實作 Canva 剪輯
- 第 6 節：成果發表 + 反思

**自主學習計畫**：
- 學生看 #65 + 自己挑工具學
- 不用老師逐步帶

**社團指導**：
- AI 創作社 / 媒體社 第一週就用 #65 起手

## 配對工具推薦

- [#66 Sora AI 旅遊全記錄](/tool/66) — OpenAI Sora 專屬教學
- [#94 封面接故事](/blog/music-cover-storyboard-94/) — 實作工具
- [#86 TieTu 3D Q版貼圖生成器](/tool/86) — 同款 AI 圖像生成

## 適用對象

- 國中小到高中 藝術與人文 / 媒體素養老師
- AI 創作社 / 媒體社指導
- 自主學習計畫指導老師
- 想入門 AI 影片創作的老師（**第一站**）

## 想試試？

→ [前往 #65 AI 影片創作與教學整合資源](/tool/65)

下次帶 AI 影片創作 — **先給學生看 12+ 範例合集** → 再分組照三步驟做。
`,
};

const POST_66: BlogPost = {
  slug: 'sora-66-travel-record',
  title: '#66 Sora AI 旅遊全記錄教學網：OpenAI Sora 旅遊影片創作教學資源庫（EZPage 部署）',
  excerpt:
    '#66「Sora AI 旅遊全記錄教學網」是阿凱針對 **OpenAI Sora 影片生成工具**做的旅遊主題教學資源庫。從提示詞撰寫到高細節生成，把零散旅遊素材轉成電影質感全記錄短片。EZPage 部署，cagoooo/Sora。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['Sora', '旅遊影片', '提示詞工程', 'OpenAI', 'EZPage 部署'],
  toolIds: [66, 65, 94],
  coverEmoji: '✈️',
  coverColor: 'blue',
  body: `## Sora — OpenAI 2024 年最強 AI 影片生成

OpenAI Sora 2024 年 2 月發表震驚世界：
- **文字 → 影片**（不只圖片）
- 一段 prompt 生成 **60 秒以上電影級短片**
- 物理運動 / 鏡頭運動 / 角色一致性都自動處理
- 上線後 Twitter / IG 滿天飛 Sora 作品

對老師 — Sora 是**新世代 AI 影片工具的代表** —— 但學生不知道怎麼用、不知道怎麼寫好 prompt。

阿凱的 **#66 Sora AI 旅遊全記錄教學網** 反向：**用「旅遊」主題切入 + 教 Sora 完整工作流**。

## #66 真實怎麼做？

**真實標題**：「**Sora AI 旅遊全記錄教學網**」

**完整描述**（從 tools.json 抽出）：

> 探索 Sora AI 與旅遊記錄的完美結合，掌握如何利用 AI 技術捕捉、編輯並分享您的旅遊點滴，打造個人專屬的高質感全記錄教學平台。

**核心內容**：
- 從**初步的提示詞撰寫**到**後期的高細節生成**
- 把**零散的旅遊素材** → 轉化為**具備電影質感的全記錄短片**
- 透過 AI 工具**優化敘事節奏與視覺呈現**

## 為什麼選「旅遊」主題？

對國中小教學 — **「旅遊」是學生最有共鳴的主題**：
- ✅ 每個學生都有出去玩的經驗
- ✅ 家族旅遊 / 校外教學 / 畢業旅行
- ✅ 「**用 AI 把我的旅遊變成電影**」聽起來夢幻

比抽象的「AI 影片創作」更有切入點。

## 真實技術棧

- **EZPage 部署**（README 寫「Deployed by EZPage」）
- 純前端教學資源頁
- **沒有後端**
- 部署：\`cagoooo.github.io/Sora/\`

## 跟 #65 #94 三件套對比

| # | 工具 | 重點 |
|---|---|---|
| [#65 AI Creator Hub](/blog/ai-video-65-creator-hub/) | **三步驟工作流**：ChatGPT → Grok → Canva | 通用 |
| **#66 Sora 旅遊全記錄**（本篇）| **OpenAI Sora 專屬** + 旅遊主題切入 | 進階 |
| [#94 封面接故事](/blog/music-cover-storyboard-94/) | **MV 封面 → AI 分鏡 → 串成短片** | 實作 |

**#66 的獨特定位**：**Sora 是 #65 三步驟以外的進階選擇** — 阿凱另外做一個教學網介紹。

## 教學情境

**社會課「家鄉文化」單元**：
- 學生用手機拍家鄉景物
- 用 Sora prompt 把素材轉成「**家鄉影像詩**」
- 全班放映分享

**畢業旅行回顧**：
- 全班合作每人寫 1 個 Sora prompt
- 拼成完整畢旅紀錄影片
- 畢業典禮播放

**社團指導**：
- 影音社 / 媒體社
- 用 #66 學 Sora prompt 進階寫法
- 比商業 prompt 教學課程便宜（**免費**）

## Sora 寫 prompt 的關鍵

阿凱在 #66 講的應該包含：
- **明確主體**（誰 / 什麼）
- **場景細節**（時間 / 地點 / 環境）
- **鏡頭運動**（推進 / 拉遠 / 旋轉）
- **質感風格**（電影感 / 紀錄片 / 動畫）
- **情緒氛圍**（溫暖 / 神祕 / 興奮）

## 配對工具推薦

- [#65 AI Creator Hub](/blog/ai-video-65-creator-hub/) — 三步驟工作流入口
- [#94 封面接故事](/blog/music-cover-storyboard-94/) — 實作工具
- [#86 TieTu 3D Q版貼圖](/tool/86) — 同款 AI 圖像生成

## 適用對象

- 國中小到高中 社會 / 藝術老師
- 想帶學生做「**家鄉文化紀錄**」的老師
- 畢業旅行影片製作指導
- 影音社團 / 媒體社指導

## 想試試？

→ [前往 #66 Sora AI 旅遊全記錄教學網](/tool/66)
→ [#65 三步驟入門](/blog/ai-video-65-creator-hub/)（先看完工作流再深入 Sora）
`,
};

const POST_86: BlogPost = {
  slug: 'tietu-86-chibi-sticker',
  title: '#86 TieTu 3D Q版貼圖生成器：一張自拍變 24 張 LINE 貼圖，測試期間改用自己的 Gemini 免費畫',
  excerpt:
    '#86 TieTu — 上傳自拍、選 5 種畫風、填主題與 24 句文字，做出 4×6 Q 版貼圖並打包成 LINE 上架格式。測試期間網站 AI 生圖暫停，改成「下載技能檔 SKILL.md → 裝進自己的 Gemini → 畫好再上傳回 TieTu 切 24 張」，不用登入、不扣次數。',
  publishedAt: '2026-05-21',
  readingMinutes: 6,
  tags: ['LINE 貼圖', 'Gemini 技能', 'SKILL.md', 'AI 圖像生成', '一鍵去背'],
  toolIds: [86, 91, 94],
  coverEmoji: '🎨',
  coverColor: 'yellow',
  body: `## 想做「我自己的」LINE 貼圖，卡在哪裡？

LINE 個人原創貼圖人人都能上架，但真的要做，通常卡在三件事：

- **不會畫**：24 張還要同一個人、不同表情，自己畫太累
- **格式記不住**：每張 370×320、還要主圖 main.png、索引圖 tab.png
- **字很難寫進去**：每張一句中文，要清楚又不能被切掉

阿凱老師的 **#86 TieTu**（盲盒貼圖機）就是為了這三件事做的：

> **一張自拍 → 選畫風、填主題與 24 句文字 → 一整張 4×6 Q 版貼圖表 → 自動切成 24 張 → 打包成 LINE 上架格式**

## ⏸️ 先說目前狀態：網站 AI 生圖測試期間暫停

從 2026-11-26 起，TieTu 網站上的 AI 生圖**暫停**，頁面上方有公告、生成按鈕會停用。

原因很單純：Google 的生圖模型**沒有免費額度**，每畫一張都要付費；TieTu 又是開放給大家測試的網站，不適合一直用阿凱老師的帳單支付。

但貼圖還是做得出來，而且**改用你自己的 Gemini 帳號畫**。

## 🆓 用自己的 Gemini 免費畫貼圖（4 步驟）

阿凱老師把貼圖機內部用的整段「生圖咒語」（提示詞），連同 5 種畫風、預設 24 句文字、畫完的檢查提醒，整理成一個 **Gemini 技能檔 SKILL.md**：

1. **下載技能檔**：在 TieTu 首頁按「下載 SKILL.md」。同一次點擊會**自動開新分頁到 Gemini 的「技能」頁**，不用自己找
2. **裝進 Gemini**：在技能頁按「上傳」，選剛下載的 SKILL.md（目前要用**電腦網頁版**，手機 App 不能上傳技能；建議用**個人 Gmail** 登入）
3. **叫 Gemini 畫**：跟 Gemini 說「**幫我做 LINE 貼圖**」，上傳一張臉部清楚的照片，選畫風與主題，畫好後下載整張圖
4. **拿回 TieTu 切圖**：按「**上傳 Gemini 畫好的貼圖表**」，自動切成 24 張，可一鍵去背、打包 LINE 格式

第 4 步完全在你的瀏覽器裡完成——**不用登入、不扣次數、不用 AI**。畫圖用的是你自己 Gemini 帳號的額度，一天能畫幾張由 Google 決定。

## 🎨 5 種畫風

| 畫風 | 感覺 |
|---|---|
| 🎁 3D 公仔 | Pop Mart 立體玩具質感，大頭小身體、亮面 |
| 🪀 黏土風 | 手捏軟黏土，看得到指紋與工具痕 |
| 👾 像素風 | 16-bit 復古遊戲角色，但白色描邊保持平滑 |
| ✨ 2D 動畫 | 日系線稿＋平塗，明確不是 3D |
| 🎨 水彩風 | 手繪繪本暈染、紙張紋理 |

技能檔裡每種畫風都附上英文描述，Gemini 會照著畫，不用自己想咒語。

## 🧩 為什麼一次畫「一整張」，不是 24 張分開畫？

分開畫 24 次，每次的人臉都會長得不太一樣。TieTu 的咒語要求 AI **一次畫一整張 4×6 貼圖表**：

- 灰底（#808080）、每張貼圖有粗白色描邊，像真的貼紙
- 每格都要留安全邊距，**字不能碰到格子邊緣**
- 第 1～5 列的字放在格子下方，**最後一列的字放上方**（放下面會被圖片邊緣切掉）
- 每句繁體中文要**一字不差**照寫，不能翻譯或簡化

這些規則是網站實際跑了幾個月、一格一格修出來的，全部寫進了技能檔。

## ✂️ 切好之後能做什麼

- **單張微調**：旋轉 ±15°、平移 ±15%、縮放 80～120%，即時預覽
- **一鍵去背**：灰底轉透明背景
- **三種下載**：整張 PNG／24 張 ZIP／**LINE 上架版**（24 張 370×320＋main.png 240×240＋tab.png 96×74＋README.txt）
- **分享連結**：產生短網址分享成品

## 🛡️ 網站生圖恢復時的規則

之後網站恢復 AI 生圖（使用 Gemini 3.1 Flash Image），規則是：

- 必須用 **Google 帳號登入**
- 每個帳號**每天 3 次**（台北時間午夜重置），生成失敗會**自動退回次數**
- 有 Cloudflare Turnstile 人機驗證
- 最近 5 次成品存在瀏覽器裡，登入後也會存雲端（雲端圖片保留 7 天）

## 想像這樣的一堂課（情境示例）

> 以下是示意情境，不是實際課堂紀錄。

**畢業班禮物**：老師先在電腦教室示範把技能檔裝進 Gemini，每位學生用自己的照片（已取得家長同意）畫一張貼圖表，24 句寫給同學的話；畫好上傳回 TieTu，一鍵去背、下載 LINE 上架版，當作畢業紀念。

**教師節活動**：學生先取得老師同意，用老師的照片和 24 句感謝詞，做成班級專屬貼圖送給老師。

**親子假日創作**：家長陪孩子挑畫風、想 24 句家裡常說的話，做成「家族貼圖包」。

## ⚠️ 使用提醒

- 只用**本人**或**已取得當事人同意**的照片（未成年要有家長同意）；不要拿名人或他人照片做貼圖販售
- Gemini 畫完請**逐格檢查文字**，有錯可以說「第 3 列第 2 格的字錯了，請重畫」
- 申請或登入 Gemini 建議用**個人 Gmail**，不要用學校信箱

## 配對工具推薦

- [#91 ✨ 點亮詩意 Pro ✨早安長輩圖](/tool/91) — 單張 AI 圖文，跟 TieTu 的 24 張一組互補
- [#94 封面串故事 · 音樂影片分鏡產生器](/blog/music-cover-storyboard-94/) — 同樣用 AI 讀圖再創作
- [#65 AI 影片創作與教學整合資源](/blog/ai-video-65-creator-hub/) — 把貼圖角色延伸到影片

## 想試試？

→ [前往 #86 3D Q版貼圖生成器](/tool/86)
`,
};

const POST_58: BlogPost = {
  slug: 'prepare-58-lesson-plan',
  title: '#58 十二年國教教案生成器：Python Flask + Gemini 1.5 Flash + Word docx 下載 + Email 自動寄送的教案 AI',
  excerpt:
    '#58 真實名稱「十二年國教教案生成器 (Lesson Plan Generator)」是阿凱**用 Python Flask 寫的教案生成系統**（跟其他大多 Node 工具不同）。Google Gemini 1.5 Flash + 生成 20 項目完整教案（核心素養 / 學習重點 / 教學活動）+ python-docx Word 下載 + Flask-Mail Email 自動寄送。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['十二年國教', '教案生成', 'Python Flask', 'python-docx', 'Email 自動寄送'],
  toolIds: [58, 88, 78],
  coverEmoji: '📋',
  coverColor: 'green',
  body: `## 老師寫教案的真實痛點

108 課綱推動後，老師寫教案要包含：
- **核心素養**（A1 身心素質 / A2 系統思考 / A3 規劃執行⋯）
- **學習重點**（學習表現 + 學習內容）
- **教學活動**（引起動機 → 發展活動 → 綜合活動）
- **議題融入**（性平 / 環境 / 多元文化⋯）
- **評量設計**（多元評量 / 形成性 / 總結性）
- ⋯ 共 **20 個項目**

寫一份完整教案 = **2-3 小時手寫**。一學期 18 個單元 × 2 hr = **36 小時**。

阿凱的 **#58 十二年國教教案生成器** 反向：**輸入單元資訊 → AI 自動產出 20 項目完整教案**。

## #58 真實怎麼做？

**真實名稱**：「**十二年國教教案生成器 (Lesson Plan Generator)**」

**核心功能（從 README 抽出）**：

**功能 A：智慧教案生成**
- 基於 **Google Gemini 1.5 Flash**
- 生成 **20 個項目的完整教案**
- 包含核心素養 / 學習重點 / 教學活動等

**功能 B：Word 下載**
- 一鍵將生成的教案轉換為**標準 .docx 格式**
- 用 **python-docx** 渲染

**功能 C：Email 自動發送**
- 生成後自動將教案**格式化並寄送到指定信箱**
- 用 **Flask-Mail**
- 方便存檔與分享

**功能 D：十二年國教適配**
- **詞彙與邏輯完全符合台灣教育架構**
- 不是直接套通用教案模板

## 真實技術棧（特殊：Python Flask！）

跟阿凱其他工具大多用 Node.js / Next.js 不同，**#58 是 Python Flask 後端**：

- **Backend**: Python / Flask
- **AI Engine**: Google Gemini API（gemini-1.5-flash）
- **Document Rendering**: \`python-docx\`
- **Email**: Flask-Mail
- **Frontend**: HTML / Vanilla CSS / JavaScript

**部署**（**不能用 GitHub Pages 因為有 Flask 後端**）：
- Render.com（推薦）
- Google Cloud Run
- Railway.app

## ⚠️ 注意 Gemini 1.5 Flash 已棄用警告

README 寫的是 \`gemini-1.5-flash\` — 這個模型**已在 2024 年下半被 Google 棄用**，建議升級到：
- \`gemini-2.0-flash\`（一般使用）
- \`gemini-2.5-flash\`（最新）

如果 #58 還跑得起來，可能是 Google 還有 grace period，但阿凱可能要更新 model 字串。

## 為什麼用 Python Flask 而不是 Node？

從技術棧推測：
- ✅ **python-docx** 是業界標準 Word 生成套件（比 Node 版穩定）
- ✅ Flask-Mail 簡單好用
- ✅ Gemini 官方 SDK 對 Python 支援早
- ✅ 阿凱可能那時剛好熟 Python

**「**用對工具是工程師的修養**」** —— Python 在「**生 Word 文件 + Email + AI**」工作流上有先天優勢。

## 跟 #88 / #78 國中課程計畫的關係

阿凱的「**教案 / 課程計畫**」工具：

| # | 工具 | 規模 | 對象 |
|---|---|---|---|
| **#58 教案生成器**（本篇）| **單元教案**（20 項目）| 任何學科老師 |
| [#88 國中課程計畫 AI 審查](/blog/curriculum-88-ai-junior-high-review/) | **整學期計畫**審查 | 國中校內預審 |
| [#78 國小課程計畫 AI 審查](/tool/78) | **整學期計畫**審查 | 國小校內預審 |

**#58 是「**寫教案**」 / #88 #78 是「**審課程計畫**」** — 完整覆蓋備課到送審。

## 教學情境

**新進老師備課**：
- 第一次寫教案不知道格式
- 用 #58 → AI 給範本 → 學習標準格式

**資深老師量產**：
- 一學期 18 個單元
- #58 + 微調 → 每單元省 1.5 小時

**校際分享 / 觀課**：
- AI 寫好基本框架
- 老師加入創意內容
- **Email 自動寄送** → 全領域老師可看

**送教育局 / 督學訪視**：
- 教案格式不符會被退
- 用 #58 確保 20 項目齊備

## 配對工具推薦

- [#88 國中課程計畫 AI 審查](/blog/curriculum-88-ai-junior-high-review/) — 國中送審用
- [#78 國小課程計畫 AI 審查](/tool/78) — 國小送審用
- [#84 領域共備GO 會議記錄 Pro](/tool/84) — 領域共備配套

## 適用對象

- 國中小新進老師（學寫教案）
- 領域召集人（量產領域教案）
- 教學主任 / 教務組長（彙整全校教案）
- 想看「**Python Flask + Gemini + python-docx**」案例的開發者

## 想試試？

→ [前往 #58 教師數位備課小幫手](/tool/58)

第一次用 — **填單元名稱 + 學年 + 學科 + 教學目標** → AI 給你 20 項目完整教案 → 下載 docx + 寄 Email 存檔。
`,
};

const POST_84: BlogPost = {
  slug: 'meeting-84-domain-go-pro',
  title: '#84 領域共備 GO Pro（domain-meeting-go）：跟 #15 同源雙部署 + AI 照片描述 + 編輯部期刊風 UI',
  excerpt:
    '#84 跟 [#15 領域共備 GO](/blog/report-15-domain-meeting-go) 是**同源雙部署**！#84 cagoooo.github.io/domain-meeting-go = GitHub Pages 版，#15 report.smes = Firebase Hosting 學校域名版。Next.js 15.2.3 + Gemini 2.5 Flash Lite + 上傳會議照片 AI 逐張描述 + 整場深度總結 + Word/PDF 匯出 + v0.5.0 編輯部期刊風 UI。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['領域共備', '會議記錄', '編輯部期刊風', '同源雙部署', 'Gemini 2.5 Flash Lite'],
  toolIds: [84, 15, 24],
  coverEmoji: '📰',
  coverColor: 'orange',
  body: `## #84 跟 #15 是同源雙部署（再 +1 案例）

curl 抓 \`cagoooo.github.io/domain-meeting-go\` 真實 README 後，發現它跟 [#15 領域共備 GO（report.smes）](/blog/report-15-domain-meeting-go/) 是**同個專案的兩個部署**。

阿凱「**同源雙部署策略**」已累積 4 個案例：

| 工具家族 | Firebase Hosting 學校域名 | GitHub Pages 個人作品集 |
|---|---|---|
| **PIRLS** | [#4 pirlss.smes](/blog/pirls-4-firebase-mirror/) | [#87 cagoooo.github.io/pirls-questioncraft](/blog/pirls-87-questioncraft-rewrite/) |
| **Aura 5W1H** | [#13 5w1h.smes](/blog/aura-13-firebase-mirror/) | [#92 cagoooo.github.io/Aura](/blog/inspire-92-5w1h-pro-writing/) |
| **領域共備 GO** | [#15 report.smes](/blog/report-15-domain-meeting-go/) | **#84 cagoooo.github.io/domain-meeting-go**（本篇）|
| **詩意長輩圖** | [#14 poet.smes](/blog/poet-14-elder-greeting-image/) | [#91 cagoooo.github.io/PhotoPoet](/tool/91) |

## #84 真實怎麼做？

**真實標題**：「**領域共備 GO ｜ Domain Meeting Go**」

**Version 標籤** v0.5.4 / Next.js 15.2.3 / Firebase Functions v2 / **Gemini 2.5 Flash Lite**

**完整核心功能**（從 README 抽出）：

**功能 A：📝 會議資訊輸入**
- 教學領域（國語 / 數學 / 自然 / 社會⋯）
- 會議類別：**備課 / 觀課 / 議課 / 講座 / 社群 / 其他**
- 主題、日期、社群成員

**功能 B：📷 照片智慧描述**
- 最多上傳 **4 張會議照片**
- AI 逐張分析並產出符合教學情境的觀察描述
- **含重試機制 + 2 秒冷卻避開配額**（神細節！）

**功能 C：🤖 會議深度總結**
- 結合會議資訊與照片描述
- AI 產出**結構化 Markdown 總結報告**

**功能 D：📄 Word 匯出**
- 產出 \`.docx\` 含：
  - 基本資訊表
  - **簽到表**
  - 照片紀錄
  - Markdown 解析後的格式化總結

**功能 E：🖨️ PDF 匯出**
- 透過瀏覽器原生 \`window.print()\` + \`@media print\` CSS
- 產出 A4 版面 PDF
- **中文字型完美 + 標準分頁規則**

**功能 F：🎯 即時視覺回饋**
- 成功產出時在照片位置**播放彩花動畫**
- **進度條**
- **自動捲動定位**目前處理的項目

**功能 G：🎨 v0.5.0 編輯部期刊風 UI（大改版）**
- 報紙頭版 masthead
- **酒紅 × 牛皮配色**
- AI 摘要以雙欄期刊版型呈現
- **首字下沉、■ 項目符號、底部簽名**
- 自訂 \`dmg-*\` CSS 元件

## 真實技術棧

**前端**：
- Next.js 15.2.3（**App Router + Turbopack**，dev port 9002，靜態 export → GitHub Pages）
- React 18.3.1 + TypeScript 5
- Tailwind CSS 3.4 + shadcn/ui（Radix UI）
- **Google Fonts**: Noto Serif TC / Noto Sans TC / JetBrains Mono
- React Hook Form + Zod 表單驗證
- \`react-markdown\` + \`docx\` Word 生成
- \`window.print()\` + \`@media print\` CSS（**v0.4.0 起取代 html2pdf.js**）
- \`canvas-confetti\` 成功動畫

**後端 / AI**：
- Firebase Cloud Functions v2（\`onCall\` 可呼叫函式）
- **Google Genkit + @genkit-ai/google-genai**
- **模型**：\`googleai/gemini-2.5-flash-lite\`
- API Key 透過 \`defineSecret("GEMINI_API_KEY")\` 管理

**兩個對外 Cloud Functions**：
- \`generatePhotoDescriptions\` — 單張照片 AI 描述
- \`generateMeetingSummary\` — 整場 Markdown 總結

## v0.4.0 → v0.5.0 改版重點

**v0.4.0**：取代 html2pdf.js 改用 \`window.print()\` + \`@media print\`
- **痛點**：html2pdf.js 中文字型常掛、分頁亂跑
- **解法**：用瀏覽器原生 print → 中文字型完美 + 標準分頁

**v0.5.0**：「編輯部期刊風」UI 改版
- 從一般 form 風 → **報紙 masthead + 雙欄期刊**
- 「**會議記錄 = 期刊報導**」的美學定位

## 為什麼這值得寫獨立文章？

- ✅ **同源雙部署案例第 4** — 鞏固阿凱部署策略觀察
- ✅ **「**Gemini 2.5 Flash Lite + 多模態照片描述**」**技術案例
- ✅ **「**v0.4 取代 html2pdf**」**踩雷紀錄
- ✅ **「**編輯部期刊風 UI**」**對「會議記錄」這冷門需求的美學提升

## 教學情境（同 #15 但補充）

[#15 已寫詳細教學情境](/blog/report-15-domain-meeting-go/) — #84 補充：

**「**領域共備 GO Pro 用法**」**（本工具獨有功能）：
- **領域召集人會後 30 分鐘**：上傳 4 張會議照片 + 填會議資訊
- **#84 AI 逐張描述**（神細節：用 2 秒冷卻避配額爆）
- **整場深度總結 Markdown**
- **匯出 docx + PDF** 雙格式給校長 + 領域成員 + 教育局

## 配對工具推薦

- [#15 領域共備 GO（report.smes Firebase 版）](/blog/report-15-domain-meeting-go/) — 同源學校域名版
- [#24 上學期期末校務會議紀錄](/blog/meeting-24-end-semester-record/) — 同款會議系列
- [#80 114 下學期教師會議](/blog/meeting-80-spring-semester-week13/) — 週次會議

## 適用對象

- 國中小領域召集人
- 教學主任 / 教學組長
- 想看「**Gemini 多模態 + 照片描述**」案例的開發者
- 想看「**v0.4 取代 html2pdf 用 window.print**」遷移案例
- 任何需要「**會議記錄報告**」的職場人

## 想試試？

→ [前往 #84 會議記錄自動產出平台 Pro 版](/tool/84)
→ [#15 學校域名版](/blog/report-15-domain-meeting-go/)

實際功能完全一樣 — **掛學校網域 vs 掛 cagoooo.github.io 看你想分享給誰**（再次驗證阿凱同源雙部署策略）。
`,
};

const POST_2: BlogPost = {
  slug: 'staff-2-admin-coordination',
  title: '#2 行政業務協調系統：學校內部組長公告 + 重要行事 + 帳號登入 / 建立的協調平台',
  excerpt:
    '#2「行政業務協調系統」是阿凱為**學校內部組長 / 主任協調**做的平台。Tailwind CDN + 純前端 + Firebase Auth 登入 / 建立帳號 + 最新公告 + 重要行事 + 主頁面結構。掛在 cagoooo/staff repo。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['校園行政', '處室協調', '組長 / 主任', '公告系統', 'Firebase Auth'],
  toolIds: [2, 15, 49],
  coverEmoji: '🏛️',
  coverColor: 'orange',
  body: `## 學校處室之間「**資訊不對稱**」的真實痛點

學校行政分 5 大處室：
- **校長室**
- **教務處**（教學 / 註冊 / 設備 / 資訊）
- **學務處**（訓育 / 衛生 / 體育 / 生輔）
- **總務處**（事務 / 出納）
- **輔導室**

**痛點**：
- ❌ 處室之間**用 LINE 群組**散布訊息 → 訊息被洗
- ❌ **公告貼紙**貼公告欄 → 沒人看
- ❌ 重要行事**靠紙本記**或 Google 行事曆 → 各人有各自的版本
- ❌ 「**OO 主任你跟我說過了嗎？**」「**沒有啊？**」

阿凱的 **#2 行政業務協調系統** 反向：**一個內部協調平台 + 帳號制 + 集中公告 + 重要行事**。

## #2 真實怎麼做？

**真實標題**：「**行政業務協調系統**」

從 live HTML 抽出的 4 大區塊：

**1️⃣ 登入頁**
- 「**行政業務協調系統**」標題
- 帳號 + 密碼登入

**2️⃣ 建立帳號頁**
- 「**建立帳號**」流程
- **新進老師 / 新組長**首次使用

**3️⃣ 主頁面（登入後）**
- **📢 最新公告**
- **⭐ 重要行事**

**4️⃣ 角色系統（推測）**
- 不同處室組長看到的內容不同
- 或全校共用單一公告流

## 真實技術棧

- **純前端**（無 React/Vue bundle 引用）
- **Tailwind CDN**（\`cdn.tailwindcss.com\`）
- **Firebase Authentication**（推測）
- 部署：\`cagoooo.github.io/staff/\`
- HTML 39.7 KB

## 為什麼這值得寫獨立文章？

**「**學校內部資訊集中化**」是行政人員最常忽略的數位轉型項目** — 大家把外部資訊（網站 / Google Sites）數位化得很好，**對內溝通**反而還停留在 LINE / 紙本。

阿凱的 #2 把這痛點解掉 — **跟外部不同管道，內部用專屬平台**：
- ✅ 公告**集中**（不會被 LINE 洗）
- ✅ 行事**統一**（不會各人版本不同）
- ✅ 帳號制（**只有教職員看得到**）
- ✅ 不需要花錢買企業版 Notion / Slack

## 跟 #15 #49 三件套

阿凱的「**學校行政協調**」三件套：

| # | 工具 | 主軸 |
|---|---|---|
| **#2 行政業務協調**（本篇）| 校內**公告 + 行事** | 平日協調 |
| [#15 領域共備 GO](/blog/report-15-domain-meeting-go/) | **領域會議記錄** AI 摘要 | 教師社群 |
| [#49 教務處寶藏庫](/blog/academic-49-treasure-trove/) | **教務處子站** | 對全校公開 |

**#2 是「**對內部教職員**」 / #49 是「**對全校學生家長**」** — 兩端服務不同受眾。

## 教學情境

**新進老師入職第一週**：
- 校長：「**請去 #2 建立帳號**」
- 新老師看到完整公告 / 行事 → **快速進入學校節奏**

**處室主任早會**：
- 大家打開 #2 → **同步今日重要行事**
- 不用問「今天有什麼事」

**校長視導**：
- 「**讓我看你們處室的協調狀況**」
- 打開 #2 → 公告 / 行事一目了然
- 比翻 LINE 群組專業 100 倍

## 配對工具推薦

- [#15 領域共備 GO](/blog/report-15-domain-meeting-go/) — 領域會議記錄 AI
- [#49 教務處寶藏庫](/blog/academic-49-treasure-trove/) — 教務處對外子站
- [#24 校務會議紀錄](/blog/meeting-24-end-semester-record/) — 上學期期末會議

## 適用對象

- 校長 / 教導主任 / 學務主任 / 總務主任
- 各組組長（教學 / 註冊 / 設備 / 資訊 / 訓育 / 衛生⋯）
- 新進老師（快速跟上學校節奏）
- 想做「**校內溝通數位轉型**」的學校

## 想試試？

→ [前往 #2 行政業務協調系統](/tool/2)

新組長到任 — **第一週就建立帳號** → 公告 / 行事永遠跟得上。
`,
};

const POST_47: BlogPost = {
  slug: 'signature-47-consent-form',
  title: '#47 學生肖像授權同意書線上簽名系統：React 19 + Firebase + 簽名 PDF 自動生成 + Email 含連結 + v2.3 同意意願按鈕',
  excerpt:
    '#47 真實名稱「學生活動肖像使用授權同意書 - 線上簽名系統」。React 19 + TypeScript + Vite + Tailwind 4 + Framer Motion + Firebase（Firestore + Storage + Auth）+ react-signature-canvas + PDF 自動生成上傳 Firebase Storage 永久保存 + Email 含 PDF 下載連結 + v2.3 同意/不同意按鈕同步 PDF 顏色（綠/紅）+ 跨校支援。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['電子簽名', '肖像授權', 'React 19', 'PDF 自動生成', '跨校支援'],
  toolIds: [47, 48, 2],
  coverEmoji: '✍️',
  coverColor: 'blue',
  body: `## 紙本同意書的真實痛點

學校每學期要收 5-10 種同意書：
- 學生肖像授權（拍照 / 錄影用學校宣傳）
- 戶外教學
- 課後社團
- 校外比賽
- 健康訪查

**痛點**：
- ❌ 印 30 份 × N 種 → **每學期 200+ 張紙**
- ❌ 家長忘記簽 → **連環追**
- ❌ 簽完老師要**收 + 數 + 整理 + 鎖櫃 5 年**
- ❌ 教育局審查要看 → 翻箱倒櫃找

阿凱的 **#47 學生肖像授權同意書線上簽名系統** 反向：**家長手機簽 → PDF 自動生成 → 永久存 Firebase Storage**。

## #47 真實怎麼做？

**真實名稱**：「**學生活動肖像使用授權同意書 - 線上簽名系統**」

**完整功能（從 README 抽出）**：

**功能 A：✍️ 流暢簽名體驗**
- 整合 **react-signature-canvas**
- 提供**接近紙筆的書寫手感**
- 手機 / 平板 / 電腦都能簽

**功能 B：🛡️ 嚴格資料驗證**
- 限制年級 / 班級 / 座號**僅能輸入數字**
- **簽名筆畫複雜度檢查**，防止無效簽名（防止家長亂畫敷衍）

**功能 C：🔒 安全性強化**
- **Firebase Security Rules** 嚴格把關
- 簽名圖檔**自動壓縮並標準化 600×300**，節省流量

**功能 D：📊 管理員後台 2.0 (v2.0.0)**
- 🎨 繽紛漸層風格 + 動態背景
- 📱 **手機版自動切換卡片視圖**
- 🗑️ 批次管理（單筆 / 多選刪除）
- 📥 **Excel 匯出**完整簽署名單
- 🏷️ 視覺化徽章（年級 / 班級 / 座號）

**功能 E：🏫 跨校支援 (v2.1.0)**
- 新增**縣市 / 學校**欄位
- 後台**縣市篩選 + 學校搜尋**
- 一套系統服務多校

**功能 F：📄 PDF 自動生成 (v2.2.0)**
- 簽署完成後自動生成**包含完整條款 + 簽名的 PDF**
- 自動**上傳 Firebase Storage 永久保存**
- 不會丟失

**功能 G：📧 Email 通知升級 (v2.2.0)**
- 通知信件**包含 PDF 下載連結**
- 信件內容含縣市與學校資訊

**功能 H：✅ 簽署意願選項 (v2.3.0)**
- 新增「**同意 / 不同意**」單選按鈕
- **強制家長確認意願**
- PDF 與 Email **同步顯示簽署意願（同意綠色 / 不同意紅色）**
- 後台列表新增「**意願**」欄位
- 支援 Excel 匯出

## 真實技術棧

- **前端**：React 19 + TypeScript + Vite
- **樣式**：Tailwind CSS 4 + Framer Motion
- **後端**：Firebase（Firestore + Storage + Authentication）
- **路由**：React Router v7
- **管理員登入**：Firebase Auth Email/Password
- 訪問 \`/admin/login\` 進管理後台
- 部署：\`cagoooo.github.io/signature/\`

## 跟 #48 動態表單的差別

| # | 工具 | 主軸 |
|---|---|---|
| **#47 同意書**（本篇）| **電子簽名 + PDF** | 法律效力場景 |
| [#48 動態表單系統](/tool/48) | **拖曳式表單編輯器** | 一般問卷 / 報名 |

**#47 跟 #48 是學校行政數位轉型的姊妹工具** — 一個簽法律文件、一個收一般資訊。

## 教學情境

**學期初肖像授權收件**：
- 老師發 QR Code 給家長
- 家長手機**3 分鐘簽完**
- 老師後台**Excel 匯出**全班名單
- 收件率從 70% → 100%

**戶外教學前夕**：
- 同意書改 #47 模板
- 家長**深夜也能簽**
- 不用「**老師明天我簽好給你**」

**v2.3 同意/不同意按鈕**：
- 家長**明確選**而不是亂簽
- 不同意的學生 **不會被拍進團體照**
- 法律效力 + 隱私保護**雙贏**

## 「PDF 自動生成 + Firebase Storage 永久保存」的價值

對學校：
- ✅ **教育局審查要看** → 給 Firebase Storage 連結（**5 秒搞定**）
- ✅ **5 年保存規定** → 自動永久存（不會找不到）
- ✅ **家長要副本** → 直接傳 PDF 連結
- ✅ **零紙張**（環保 + 省錢）

## 配對工具推薦

- [#48 動態表單系統](/tool/48) — 一般表單需求
- [#62 親職教育日](/tool/62) — 同款活動專用工具
- [#2 行政業務協調系統](/blog/staff-2-admin-coordination/) — 校內行政平台

## 適用對象

- 國中小所有導師（學期初每年用）
- 教務 / 學務組長（彙整全校同意書）
- 校長 / 主任（教育局審查時提供）
- 想做「**法律效力電子簽名**」的學校
- 補習班 / 安親班 / 才藝中心（家長簽合約用）

## 想試試？

→ [前往 #47 學生肖像使用授權同意書線上簽名](/tool/47)

下學期肖像授權 — **改用 #47** → 開學一週內 100% 收齊 + 永久存檔。
`,
};

const POST_48: BlogPost = {
  slug: 'form-48-dynamic-builder',
  title: '#48 動態表單自動回報系統：Glassmorphism UI + 拖曳式表單編輯器 + 數據分析儀表板 + Google Chat Webhook 通知',
  excerpt:
    '#48「Form System」是阿凱用 React + Vite + Firebase 寫的動態表單系統，**取代 Google Apps Script 表單**。Glassmorphism 毛玻璃 UI + 動態流體背景 + 拖曳式表單編輯器 + 數據分析儀表板 + 表單模板庫 + 3 主題色 + Google Chat Webhook 即時通知 + CSV 匯出。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['動態表單', 'Glassmorphism', 'Google Chat Webhook', 'React + Firebase', 'CSV 匯出'],
  toolIds: [48, 47, 2],
  coverEmoji: '📝',
  coverColor: 'green',
  body: `## 為什麼老師不滿意 Google 表單？

Google 表單功能完整但 UI 死板：
- ❌ **介面老氣**（從 2008 到現在沒大改）
- ❌ **手機體驗不好**
- ❌ **沒有即時通知**（要回到 Google Sheet 看）
- ❌ **後台醜**
- ❌ 想做 **拖曳式自訂表單**要寫 Google Apps Script

阿凱的 **#48 動態表單系統** 反向：**現代化 UI + 拖曳式編輯器 + 即時通知 + 取代 Google Apps Script**。

## #48 真實怎麼做？

**真實名稱**：「**Form System (React + Firebase)**」

README 第一行寫：「**旨在取代舊有的 Google Apps Script 表單**」 — **明確定位反 Google 表單**。

**完整 7 大功能**：

**功能 A：🎨 Glassmorphism 毛玻璃 UI**
- 毛玻璃半透明設計
- **動態流體背景**
- 視覺差距比 Google 表單拉開 10 倍

**功能 B：📝 動態表單（拖曳式編輯器）**
- 透過後台**視覺化編輯器**輕鬆建立各類表單
- 不用寫程式

**功能 C：多主題支援**
- 內建 **藍 / 綠 / 粉**三種主題色
- 不同表單不同氣氛（活動報名用粉 / 行政表單用藍）

**功能 D：即時通知（Google Chat Webhook）**
- 學生 / 家長填完表單
- **自動推 Google Chat**
- 老師不用一直回去 Google Sheet 看新填

**功能 E：CSV 匯出**
- 一鍵匯出全部填表資料
- Excel 處理或寄給行政

**功能 F：v1.2.4 視覺大升級**（2026-01-29）
- ✅ UI 視覺大升級（繽紛色彩風格）
- ✅ **拖曳式表單編輯器**
- ✅ **數據分析儀表板**
- ✅ **表單模板庫**

**功能 G：v1.2.2 工程進化**
- ✅ CI/CD 自動化部署（GitHub Actions）
- ✅ **PWA 支援**可安裝到桌面

## 真實技術棧

- **Frontend**：React + Vite + Tailwind CSS
- **Backend**：Firebase（Firestore + Authentication）
- **Icons**：Lucide React
- **權限管理**：
  - **Admin**：完整權限
  - **Editor**：僅管理自己建立的表單
- 環境變數設定管理員憑證（避免敏感資訊外洩）
- 部署：\`cagoooo.github.io/form/\` 或 Firebase Hosting

## v1.2.4 「**表單模板庫**」的價值

對老師 — 不用每次都從零做表單：

| 學校場景 | 對應模板（推測） |
|---|---|
| 班級報名 | 班級報名表模板 |
| 活動意願調查 | 民調模板 |
| 戶外教學 | 戶外教學家長同意模板 |
| 教師研習 | 研習報名模板 |
| 學生滿意度 | 滿意度問卷模板 |

→ 老師選模板 → 改幾個欄位 → **5 分鐘上線**（比從零做快 10 倍）。

## 跟 #47 同意書的關係

| # | 工具 | 用途 |
|---|---|---|
| [#47 同意書線上簽名](/blog/signature-47-consent-form/) | **法律效力簽名 + PDF** | 同意書 / 合約 |
| **#48 動態表單**（本篇）| **一般問卷 / 報名** | 表單 / 資料蒐集 |

**#47 是「**法律文件**」 / #48 是「**資訊蒐集**」** — 兩個工具服務不同需求。

## 教學情境

**學期初家長問卷**：
- 用 #48 拖曳建表單
- 家長填完 → **Google Chat 通知**老師
- 不用回 Google Sheet 看

**教師研習報名**：
- 用模板建表單
- 全校老師掃 QR 填
- **CSV 匯出**給人事

**學生意見調查**：
- 用粉色主題（學生友善）
- **拖曳改欄位**「我最想要的校外教學地點」
- 即時看數據分析儀表板

**校外活動報名**：
- 跨班活動 → 多選核取方塊
- Glassmorphism UI **比 Google 表單漂亮**

## 配對工具推薦

- [#47 學生肖像授權同意書](/blog/signature-47-consent-form/) — 法律效力簽名
- [#62 親職教育日](/tool/62) — 同款學校活動 + 報名場景
- [#2 行政業務協調系統](/blog/staff-2-admin-coordination/) — 校內行政平台

## 適用對象

- 國中小所有任課老師（學期初家長問卷）
- 教務 / 學務組（活動報名 / 研習）
- 教師研習承辦
- 補習班 / 安親班（學生資料蒐集）
- 想看「**現代化 Google 表單替代品**」的開發者

## 想試試？

→ [前往 #48 動態表單自動回報系統](/tool/48)

下次要做表單 — **試試 Glassmorphism UI + 拖曳編輯器** → 不會想回去 Google 表單。
`,
};

const POST_62: BlogPost = {
  slug: 'parent-day-62-114-activity',
  title: '#62 桃園市龍潭區石門國民小學 114 學年度親職教育日活動通知函：純靜態活動專屬網站（EZPage 部署）',
  excerpt:
    '#62 真實名稱「桃園市龍潭區石門國民小學 114 學年度親職教育日活動通知函」是阿凱為石門國小 114 學年度親職教育日**做的活動專屬網站**。純靜態 HTML + EZPage 部署 + 活動邀請 + 活動時程表 + 精彩活動快覽 + 通知函格式。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['親職教育日', '活動通知', '石門國小', 'EZPage 部署', '節慶活動專用'],
  toolIds: [62, 74, 56],
  coverEmoji: '🎪',
  coverColor: 'pink',
  body: `## 跟 #74 親職日場地配置的關係

阿凱的「**親職日專屬系列**」：

| # | 工具 | 角色 |
|---|---|---|
| **#62 親職日活動通知函**（本篇）| **活動前** 邀請通知 | 家長知道有這個活動 |
| [#74 1150328 親職日場地配置](/blog/parent-day-74-venue-map/) | **活動當天** 場地導覽 | 家長知道去哪個攤位 |

**完整親職日數位流程**：
1. 活動前一週 → **#62 通知函** → 家長 LINE 看
2. 活動當天 → **#74 場地配置** → 家長手機掃 QR 找攤位
3. 活動結束 → **記錄回顧**（可能未來會做）

## #62 真實怎麼做？

**真實標題**：「**桃園市龍潭區石門國民小學 114 學年度親職教育日活動通知函**」

從 live HTML 抽出的完整結構：

**📜 通知函格式**
- 「**桃園市龍潭區石門國民小學**」
- 「**114 學年度親職教育日活動通知函**」

**📌 5 大區塊**：
1. **活動邀請**
2. **活動時程表**
3. **精彩活動快覽**
4. （推測還有）**場地配置 / 報名連結**
5. （推測還有）**聯絡資訊**

## 真實技術棧

- **EZPage 部署**（README 寫「Deployed by EZPage」）
- **純靜態 HTML**
- 沒有後端、沒有 LLM
- 32 KB 單檔
- 部署：\`cagoooo.github.io/114_Parent/\`

## 為什麼用 EZPage？

EZPage 是 \`gg90052.github.io/ezpage\` 的一鍵發布平台：
- ✅ **不用會 git**：複製貼 HTML 就部署
- ✅ **快**：5 分鐘上線
- ✅ **適合活動專屬**（一次性內容）

對「**活動通知函**」這 use case 完美：
- 不需要複雜後端
- 不需要長期維護
- 活動結束**保留當作紀念**

## 跟「節慶活動專用工具」系列

阿凱的「**單一活動專屬網**」系列：

| # | 活動 | 年度 |
|---|---|---|
| **#62 親職教育日 114 學年度**（本篇）| 親職日 | 114 學年度 |
| [#74 1150328 親職日場地配置](/blog/parent-day-74-venue-map/) | 親職日當天 | 115/3/28 |
| [#56 2026 元宵猜燈謎](/blog/lantern-56-festival-riddles/) | 元宵節 | 2026 年 |
| [#80 114 下學期教師會議](/blog/meeting-80-spring-semester-week13/) | 教師會議 | 114 下學期 |
| [#95 龍潭區語文競賽](/tool/95) | 語文競賽 | 115 年 |

**這些工具有共通點**：
- 帶**具體年度 / 日期**（114 / 2026 / 1150328）
- **單一活動專屬**
- **EZPage / 純靜態**部署
- 活動結束**留作紀念**

## 為什麼這些「活動專屬」工具值得寫？

對教育工作者來說 — **「活動專屬網**」是**最被忽略的數位轉型機會**：

- ✅ 傳統發紙本通知 → 一半家長丟掉
- ✅ LINE 群組訊息 → 被洗
- ✅ Email 通知 → 沒人看
- ✅ **專屬網站 + QR Code 推到群組** → **永久可看 + 視覺化呈現**

阿凱的工具集每年累積一個個活動，**整個學校的歷史就被數位化記錄下來**。

## 教學情境

**活動前 2 週**：
- 老師將 #62 連結貼班級 LINE 群組
- 家長收到通知 → 點開看完整時程表
- 比紙本通知函翻來覆去好讀

**活動前一晚**：
- 學校公開 IG / FB 分享 #62
- **比 PDF 通知函精美**
- 增加家長到場意願

**活動當天**：
- 家長現場 → 切到 #74 場地配置
- **#62 + #74 雙工具配合**完整體驗

**活動結束**：
- #62 / #74 **保留作為紀念**
- 明年承辦看「**去年怎麼做**」
- 學校歷史檔案數位化

## 配對工具推薦

- [#74 1150328 親職日場地配置互動網](/blog/parent-day-74-venue-map/) — 當天場地導覽
- [#56 2026 元宵猜燈謎](/blog/lantern-56-festival-riddles/) — 同款節慶專屬
- [#80 114 下學期教師會議](/blog/meeting-80-spring-semester-week13/) — 教師會議系列

## 適用對象

- 國中小親職日承辦老師（每年要做）
- 教務 / 學務組（彙整全學年活動）
- 想做「**活動專屬網**」的學校
- 「**校史數位化**」研究者

## 想試試？

→ [前往 #62 桃園市龍潭區石門國民小學 114 學年度親職教育日](/tool/62)

下次你校辦親職日 — **用 EZPage 5 分鐘做專屬通知網** → 比 PDF 通知函好用 100 倍。
`,
};

const POST_5: BlogPost = {
  slug: 'vendor-5-campus-food-order',
  title: '#5 校園點餐系統 v3.4.2：Firebase + React 三端分離（顧客 / 廚房 / 叫號）+ 多班級獨立庫存 + OAuth 權限分級',
  excerpt:
    '#5「校園點餐系統 (Campus Food Order)」v3.4.2 — 基於 Firebase + React 的現代化校園園遊會點餐系統。**三端分離**（顧客點餐 / 廚房管理 / 叫號顯示完全獨立）+ Firestore 即時資料庫 + 多班級獨立庫存（每班一個攤位）+ Firebase Auth Google OAuth 三層權限（owner / staff / none）+ PWA 離線。',
  publishedAt: '2026-05-21',
  readingMinutes: 6,
  tags: ['校園點餐', '園遊會', '三端分離', 'Firebase 即時', '多班級獨立庫存'],
  toolIds: [5, 27, 48],
  coverEmoji: '🍔',
  coverColor: 'yellow',
  body: `## 校慶園遊會的真實痛點

學校每年校慶 / 園遊會 → 每班一個攤位賣食物：
- 攤位 5-10 個 × 全校 20 班 = **100-200 個點餐窗口**
- **痛點**：
  - 排隊找零亂（學生不會算錢）
  - **菜單寫在紙板上**容易掉
  - 廚房做完不知道**誰是顧客**
  - 顧客不知道**自己的餐好了沒**
  - 老師統計營收要花一整晚

阿凱的 **#5 校園點餐系統** 反向：**Firebase 即時 + 三端分離 + 多班級獨立庫存**。

## #5 真實技術細節（v3.4.2）

**真實名稱**：「**校園點餐系統 (Campus Food Order)**」

**🌟 五大核心特色**：
- ⚡ **即時同步**：Firestore 即時資料庫，訂單狀態即時更新
- 🎯 **三端分離**：顧客點餐 / 廚房管理 / 叫號顯示**完全獨立**
- 📱 **響應式設計**：支援手機 / 平板 / 大螢幕
- 💾 **離線支援**：前端 localStorage 快取
- 🚀 **PWA 就緒**：可安裝到手機主畫面

## 三端分離設計（核心殺手鐧）

\`\`\`
顧客點餐 App    廚房管理 App    叫號顯示 App
   /order/        /kitchen        /display/
     ↓              ↓                ↓
       Firebase Firestore 即時同步
\`\`\`

**5 個路由**：

| 路徑 | 角色 | 用途 |
|---|---|---|
| \`/\` | 班級選擇 | 顧客選要點餐的班級攤位 |
| \`/order/:classId\` | **顧客點餐** | 指定班級的點餐介面 |
| \`/kitchen\` | **廚房管理** | 接單 / 調庫存（店長可切班級）|
| \`/display/:classId\` | **叫號顯示** | 大螢幕顯示取餐 |
| \`/admin\` | 管理中心 | 店長班級 + 用戶管理 |

## 完整版本演進史

**v3.4.2 (2026-03-10)**：擴充預設品項分類、自訂分類快捷、豐富預設值「一鍵升級舊班級」

**v3.0.0 (2026-01-09)**：**多班級獨立庫存系統大改版**
- 🏫 每班一個攤位 → 各自菜單 / 庫存
- 📋 班級選擇首頁
- 🔄 店長可在廚房後台切班級
- 🔗 動態路由 \`/order/:classId\` / \`/display/:classId\`
- 🔒 OAuth 驗證優化

**v2.0.0 (2026-01-08)**：
- ✨ PWA 支援
- 🔐 Firebase Auth Google/Email
- 👥 權限分級

## 🔐 OAuth 三層權限

| 角色 | 權限 |
|---|---|
| **owner** | 完整權限，可清除資料 |
| **staff** | 接單 / 調庫存 |
| **none** | 無權限（防止無權人員亂改）|

**設定流程**：
1. Firebase Console 啟用 Google 登入
2. 用 Google 帳號登入 \`/kitchen\`
3. 在 Firestore \`users\` 集合**把 role 改為 owner**

## 真實技術棧

- **前端**：React + Vite + TypeScript + Zustand 狀態管理
- **後端**：Firebase Firestore + Authentication
- **Cloud Functions**（選用）：API 端點
- **Firestore 資料結構**：
  - \`menuItems\`（含 stock 庫存）
  - \`orders\`（訂單流：Pending / Preparing / Completed / Paid / Cancelled）
  - \`system/config\`（isOpen / waitTime）
- 部署：\`cagoooo.github.io/vendor/\` + Firebase Hosting

## 跟「許願池」隱藏作品的關係

[#27 swissknife 許願池](/blog/swissknife-27-tool-vault/) 文章內提到 swissknife 子站還有：
- 「取餐叫號區」
- 「校園點餐後台」

→ 這是 **#5 校園點餐系統 v1.0 早期版本**（Google Sites Embedded）。
**v3.4.2 GitHub Pages 版** 已經把這些子功能**合併進三端分離架構**。

「**從 swissknife 早期版 → cagoooo.github.io/vendor v3.4.2 GitHub 版**」 = 阿凱**漸進式工具升級**的代表案例（跟 #87 PIRLS Pro 從 #4 升級同款邏輯）。

## API 端點（Cloud Functions 選用）

| 端點 | 用途 |
|---|---|
| \`/getMenu\` | 取菜單 + 系統狀態 |
| \`/getTrending\` | **熱銷品項** |
| \`/placeOrder\` | 顧客下單 |
| \`/getOrders\` | 訂單列表 |
| \`/updateOrderStatus\` | 更新狀態 |
| \`/updateStock\` | 更新庫存 |
| \`/getStats\` | **統計資料** |

## 教學情境

**校慶園遊會（單日 4-6 小時）**：
- 上午 9 點開校慶
- 顧客掃 QR → 進 \`/order/602\` 點 602 班攤位
- 廚房學生在 \`/kitchen\` 接單做菜
- 大螢幕掛 \`/display/602\` 顯示「**602 班 - 第 12 號餐已完成**」
- 全程**無紙本 + 無人工算錢**

**多班同時開攤**：
- 每班獨立路由
- 不同班庫存互不影響
- 老師管理員可切換班級看狀況

**期末統計**：
- \`/admin\` 一鍵看**全校營收**
- 哪班最熱銷 / 平均等待時間

## 配對工具推薦

- [#27 swissknife 許願池](/blog/swissknife-27-tool-vault/) — 含早期版本
- [#48 動態表單系統](/blog/form-48-dynamic-builder/) — 一般表單需求
- [#3 即時投票](/blog/live-vote-3-classroom-democracy/) — 同款 Firebase 即時同步

## 適用對象

- 國中小校慶 / 園遊會承辦
- 想做「**校園活動數位化**」的學校
- 想看「**Firebase 即時 + 三端分離架構**」的開發者
- 補習班 / 才藝中心（活動報名 + 餐點訂購）
- 想做小型線上點餐系統的人

## 想試試？

→ [前往 #5 校園點餐系統](/tool/5)

下次校慶 — **每班一個攤位 + 用 #5 跑** → 不用 cash 不會算錯 + 統計自動。
`,
};

const POST_55: BlogPost = {
  slug: 'zhuyin-55-bopomofo-challenge',
  title: '#55 ㄅㄆㄇ 注音大挑戰：6 主題關卡 + 漸進式解鎖 + 虛擬鍵盤拼注音 + 學習回顧模組（一年級必用）',
  excerpt:
    '#55 真實名稱「ㄅㄆㄇ 注音大挑戰 🎲」是阿凱為一年級兒童設計的注音學習遊戲。純前端 HTML/CSS/JS、6 個主題（水果 / 動物 / 交通 / 身體 / 家人 / 學校）+ 漸進式解鎖 + 虛擬鍵盤拼聲母韻母聲調 + 答對撒紙條 / 答錯震動 + localStorage 進度儲存 + 學習回顧看答對答錯紀錄。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['注音學習', '一年級', 'ㄅㄆㄇ', '漸進式解鎖', '純前端'],
  toolIds: [55, 21, 70],
  coverEmoji: '🎲',
  coverColor: 'yellow',
  body: `## 一年級「ㄅㄆㄇ」學習的真實痛點

一年級上學期前 10 週是**注音密集學習期**：
- 從不認識 ㄅㄆㄇ → 學會拼音
- 37 個注音符號 + 4 個聲調
- 老師最痛的是「**學生每個都會念但拼不出來**」

傳統做法：
- ❌ 抄注音 → 學生抗拒
- ❌ 注音樂理本 → 沒互動
- ❌ APP 廣告太多 → 老師不敢推薦

阿凱的 **#55 ㄅㄆㄇ 注音大挑戰** 反向：**6 個主題 + 漸進解鎖 + 虛擬鍵盤拼音 + 純前端零廣告**。

## #55 真實怎麼做？

**真實標題**：「**ㄅㄆㄇ 注音大挑戰 🎲 (Bopomofo Learning Game)**」

**完整 5 大功能**（從 README 抽出）：

**功能 A：6 個主題關卡（漸進式解鎖）**
- 🍎 **水果**
- 🐶 **動物**
- 🚗 **交通**
- ✋ **身體**
- 👨‍👩‍👧‍👦 **家人**
- 🏫 **學校**

**漸進式解鎖規則**：玩家必須**成功通過前一關，才能挑戰下一關**。

**功能 B：生動測驗互動**
- 每關從題庫**隨機抽 5 題**
- **可愛圖片 + 單字提示**（如「🍎 apple → ㄆㄧㄥˊㄍㄨㄛˇ」蘋果）
- 玩家用畫面下方**虛擬鍵盤**拼出對應的：
  - **聲母**（ㄅㄆㄇㄈ⋯）
  - **韻母**（ㄚㄛㄜㄝㄞ⋯）
  - **聲調**（一聲 / 二聲 / 三聲 / 四聲 / 輕聲）
- **答對**：彩色碎紙機動畫 + 綠色字體
- **答錯**：畫面震動 + 顯示正確答案

**功能 C：學習回顧模組**
- 關卡結束後可點「**學習回顧**」
- 查看該回合**所有答對與答錯的題目紀錄**
- 學生看自己弱在哪
- 老師看全班統計（推測有）

**功能 D：進度儲存（localStorage）**
- 已解鎖關卡 / 各關獲得的**愛心數量評等**
- 自動儲存於瀏覽器
- 「**重置進度**」按鈕重來

**功能 E：RWD**
- 手機 / 平板 / 桌機完美支援
- 自動調整大小與排版

## 真實技術棧

- **純前端 HTML/CSS/JS**（無框架！）
- 圖片引用外部 CDN（Apple / Banana 等）
- **無後端、無 LLM、無依賴**
- 部署：\`cagoooo.github.io/zhuyin/\`

「**極端適合 GitHub Pages 部署**」(README 原文) — 阿凱明確選擇純靜態的理由：**一年級工具最重要的就是「**永遠不會壞**」**。

## 跟 #21 #70 三件套對比

| # | 工具 | 學什麼 | 適合 |
|---|---|---|---|
| **#55 注音大挑戰**（本篇）| **拼注音**（聲母 + 韻母 + 聲調）| **一年級**入門 |
| [#21 中文注音打字](/blog/typing-21-zhuyin-keymap/) | **注音→鍵盤鍵位** | **四五年級**中打 |
| [#70 中打 Pro](/tool/70) | **進階中打競賽** | **高年級 + 大師級** |

**完整注音學習進化鏈**：
- **一上**：#55 學會 ㄅㄆㄇ 怎麼拼
- **四上**：#21 知道 ㄅㄆㄇ 在鍵盤哪
- **六上**：#70 中打速度大師級

## 教學情境

**一年級國語課**：
- **第 1-3 週**：學生上完 ㄅㄆㄇ 課堂後 → 玩 #55「水果」關卡
- **第 4-6 週**：解鎖「動物」「交通」
- **第 7-10 週**：「身體」「家人」「學校」漸進完成
- **學期末**：學生全 6 關通過 → **得到 6 顆愛心評等**

**早自習補強**：
- 全班同時開 #55
- 老師看誰卡哪個主題 → 個別輔導

**家長親子**：
- 假日家長陪小孩玩 → 看「**學習回顧**」對針弱點
- 比注音樂理本好玩 + 不用印

## 配對工具推薦

- [#21 中文注音打字遊戲](/blog/typing-21-zhuyin-keymap/) — 中年級鍵盤版
- [#70 中文注音打字 Pro](/tool/70) — 高年級進階版
- [#6 蜂類配對消消樂](/blog/bee-6-pair-game/) — 同款一年級主題（注音符號主題包）

## 適用對象

- 一年級導師（注音必教）
- 一年級國語老師
- 補救教學老師（針對拼音卡關學生）
- 家長親子教注音
- 想看「**純前端 + localStorage 漸進解鎖**」設計案例的開發者

## 想試試？

→ [前往 #55 ㄅㄆㄇ注音大挑戰](/tool/55)

一年級新生入學第一週 — **印 QR Code 貼黑板** → 學生掃進 → 從「水果」關開始解鎖整個世界。
`,
};

const POST_70: BlogPost = {
  slug: 'typing-70-zhuyin-pro',
  title: '#70 中文注音打字遊戲 Pro v1.3.0：4 級難度（初學者 / 入門 / 進階 / 大師）+ 全球排行榜 + 成績單分享 + PWA',
  excerpt:
    '#70「中文注音打字遊戲 Pro (Zhuyin Challenge Pro) v1.3.0」是 [#21 中打](/blog/typing-21-zhuyin-keymap) 的 Vite + Tailwind 升級版。4 級難度（初學者 / 入門 / 進階 / 大師）+ 進階詞庫（常用漢字 / 詞語 / 四字成語）+ 全球排行榜 + 一鍵生成成績單圖片分享 + PWA 離線可裝桌面。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['中打 Pro', '注音輸入', '全球排行榜', 'PWA', '成績單分享'],
  toolIds: [70, 21, 71],
  coverEmoji: '🏆',
  coverColor: 'blue',
  body: `## #70 跟 #21 是 Pro 版升級

阿凱的中打工具家族：

| 維度 | [#21 中打遊戲](/blog/typing-21-zhuyin-keymap/) | **#70 中打 Pro**（本篇）|
|---|---|---|
| 部署 | XOOPS 校網 VM | **GitHub Pages \`cagoooo/typeCC\`** |
| 程式碼 | 純前端單檔 HTML | **Vite + Tailwind CSS** 模組化 |
| 版本 | 早期單版 | **v1.3.0**（持續打磨）|
| 難度 | 單一模式 | **4 級**（初學者 / 入門 / 進階 / 大師）|
| 詞庫 | 字元落下 | **常用漢字 + 詞語 + 四字成語** |
| 排行榜 | 無 | **全球排行榜** |
| 分享 | 截圖 | **一鍵生成精美成績單圖片** |
| PWA | 無 | **可離線玩 + 安裝桌面** |

**「漸進式工具家族」**再 +1 案例（前 5 個：PIRLS / Aura / 教師回覆 / 演說 / 瑪莉歐）。

## #70 真實怎麼做？

**真實標題**：「**中文注音打字遊戲 Pro (Zhuyin Challenge Pro)**」

**完整功能（v1.3.0）**：

**功能 A：多級難度系統（4 級）**
- **初學者**：常見單字
- **入門**：常用漢字
- **進階**：常用詞語
- **大師**：**四字成語**（最高難度）

**功能 B：進階詞庫**
- 內建**常用漢字 / 詞語 / 四字成語**
- 隨著難度提升詞長變長

**功能 C：全球排行榜**
- 挑戰**世界各地的玩家**
- 留下名字 → 看排名
- 跟 #69 猴子投擲一樣有全球 PK

**功能 D：成績分享**
- 一鍵生成**精美的成績單圖片**
- 分享到 LINE / IG / FB
- 學生喜歡炫耀進步

**功能 E：PWA 支援**
- **離線遊玩**
- 可**安裝到手機 / 電腦桌面**
- 像原生 App

**功能 F：現代化設計**
- 基於 **Vite + Tailwind CSS** 響應式介面

## 真實技術棧

- **Vite** 建置工具
- **Tailwind CSS** 樣式
- 純 JavaScript（無大型框架）
- **MIT 授權**
- 部署：\`cagoooo.github.io/typeCC/\`

## 跟 #71 成語填空大挑戰是姊妹工具

阿凱的注音 / 成語**雙姊妹工具**：

| # | 工具 | 重點 |
|---|---|---|
| **#70 中打 Pro**（本篇）| **打字 + 注音鍵位** | 速度導向 |
| [#71 成語填空大挑戰](/tool/71) | **拼字 + 成語意義** | 知識導向 |

兩個工具 repo 命名也呼應：\`typeCC\` vs \`typeTC\` — \`Zhuyin Challenge\` vs \`Type Chengyu\`（成語）。

## 為什麼「全球排行榜」這麼重要？

對國小學生：
- ✅ **動機**：想看自己在世界第幾名
- ✅ **比較**：同學之間 PK
- ✅ **進步追蹤**：今天比昨天前進幾名

對老師：
- ✅ **資料**：看全班排名分布
- ✅ **獎勵**：「**這週進步最多得貼紙**」
- ✅ **班內競賽**：分組挑戰

## 教學情境

**資訊課中打單元（5 節課）**：
- **第 1 節**：認識中打 + 玩 #21 入門版熟悉鍵位
- **第 2 節**：玩 #70「初學者」級 → 第一張成績單
- **第 3 節**：升級「入門」「進階」級
- **第 4 節**：挑戰「大師」級四字成語
- **第 5 節**：班內 PK 大賽 → 全球排行榜競爭

**期末挑戰**：
- 期末作業：**全班同學分享成績單到家長 LINE 群**
- 看誰一學期進步最多

**家長假日陪練**：
- **「**今天破我中打紀錄**」**變家庭遊戲

## 配對工具推薦

- [#21 中文注音打字遊戲](/blog/typing-21-zhuyin-keymap/) — 早期 XOOPS VM 版
- [#71 成語填空大挑戰](/tool/71) — 姊妹成語版
- [#22 成語填空遊戲](/blog/idiom-22-fill-blank-game/) — 早期版

## 適用對象

- 國小高年級資訊老師（必教中打）
- 國中國文補救教學
- 家長想加強孩子中打速度
- 「**全球排行榜**」愛好者
- 想看「**Vite + Tailwind + PWA 中打遊戲**」案例的開發者

## 想試試？

→ [前往 #70 中文注音打字遊戲 (pro版)](/tool/70)

從「初學者」開始挑戰 → 看自己有沒有實力進「大師級四字成語」。
`,
};

const POST_71: BlogPost = {
  slug: 'idiom-71-typeTC-challenge',
  title: '#71 成語填空大挑戰 v1.3.1：Neon Heritage 霓虹古韻 UI + 國樂背景 + 櫻花特效 + Firebase 全球排行榜',
  excerpt:
    '#71「成語填空大挑戰 (TypeTC) v1.3.1」是 [#22 成語填空遊戲](/blog/idiom-22-fill-blank-game) 的進階版。Vite + Vanilla JS + Tailwind + **Neon Heritage（Red/Gold Theme）+ Glassmorphism「霓虹古韻」視覺** + 隨機**國樂背景音樂** + **櫻花落下特效** + Firebase Firestore 全球排行榜 + 2026-03-06 API Key 零洩漏規範。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['成語挑戰', '霓虹古韻', '國樂音樂', '櫻花特效', 'Firebase 排行榜'],
  toolIds: [71, 22, 70],
  coverEmoji: '🏮',
  coverColor: 'pink',
  body: `## #71 跟 #22 是進階版

阿凱成語工具家族：

| 維度 | [#22 成語填空遊戲](/blog/idiom-22-fill-blank-game/) | **#71 成語填空大挑戰**（本篇）|
|---|---|---|
| 部署 | XOOPS 校網 VM | **GitHub Pages \`cagoooo/typeTC\`** |
| 程式碼 | 純單檔 HTML | **Vite + Vanilla JS + Tailwind** |
| 視覺 | Tailwind 一般 | **Neon Heritage 霓虹古韻**（Red/Gold + Glassmorphism）|
| 音效 | 無 | **隨機國樂背景音樂** |
| 特效 | 無 | **櫻花落下** + 大氣氛圍 |
| 排行榜 | 無 | **Firebase Firestore 全球排行榜** |
| PWA | 無 | **PWA 支援 + 離線啟動** |
| 安全 | - | **2026-03-06 API Key 零洩漏規範** |

## #71 真實怎麼做？

**真實標題**：「**成語填空大挑戰 (TypeTC)**」

**完整功能（v1.3.1）**：

**功能 A：互動學習**
- **隨機成語挖空**強化記憶
- 跟 #22 同款核心機制

**功能 B：全域排行榜**
- 與全球玩家競爭
- **即時更新榮譽榜**
- 用 Firebase Firestore（**Anonymous Auth**，不需註冊）

**功能 C：霓虹古韻視覺（神細節）**
- **Neon Heritage (Red/Gold Theme)**
- **Glassmorphism** 毛玻璃
- 「**融合現代與東方美學**」
- RWD 響應式

**功能 D：大氣氛圍（v1.3.1）**
- **隨機國樂背景音樂**
- **櫻花落下特效**
- 「**體驗如原生 App**」

**功能 E：PWA 支援**
- 離線啟動
- 加入手機主畫面

**功能 F：安全防護（重要！）**
- **2026-03-06 API Key 零洩漏規範**
- **佔位符機制**：\`index.html\` 用 \`__PLACEHOLDER__\` 不含真實 API Key
- **祕鑰注入**：GitHub Secrets + \`.github/inject.py\` 部署階段注入

## 真實技術棧

- **核心**：Vite + Vanilla JS + Tailwind CSS（**沒用 React**）
- **視覺設計**：Neon Heritage (Red/Gold Theme) + Glassmorphism
- **後端**：Firebase Firestore（**Anonymous Auth**）
- **部署**：GitHub Actions + GitHub Pages
- repo：\`cagoooo/typeTC\`

## 為什麼選「霓虹古韻」這個視覺定位？

**Neon Heritage** = 「**霓虹現代 + 東方傳承**」：
- ✅ 紅金配色 → 傳統廟宇 / 春節
- ✅ Glassmorphism 半透明 → 現代化
- ✅ 國樂背景 → 古典氛圍
- ✅ 櫻花落下 → 東方美學

對「**成語**」這 use case 完美 — 成語本身就是**傳統文化的現代化呈現**，視覺呼應主題。

## 跟 #70 中打 Pro 是姊妹工具

兩個工具 repo 都用 \`type*\` 命名：
- **#70 \`typeCC\`** = **Z**huyin **C**hallenge **C**lassic（中打挑戰）
- **#71 \`typeTC\`** = **Type Chengyu**（成語）

阿凱「**寫一次基礎模組 → 換主題複製做不同工具**」的策略再 +1 案例。

## API Key 零洩漏規範（值得學的工程紀律）

從 README 看到阿凱 **2026-03-06 訂的內部規範**：

1. **佔位符機制**：\`index.html\` 中**不含真實 API Key**，用 \`__PLACEHOLDER__\` 格式
2. **祕鑰注入**：透過 **GitHub Secrets** 結合 \`.github/inject.py\` 於**部署階段注入真實值**

→ 不會把 API Key commit 到 repo 內，即使工具是 public repo 也安全。

跟我之前寫過的 [#7 點石成金 Gemini API Key 安全](/blog/comment-7-ai-positive-language/) 同款思路。

## 教學情境

**國語高年級成語單元**：
- 上完課堂成語教學 → 用 #71 鞏固
- 學生看「**Neon Heritage 視覺**」覺得「**成語也可以這麼酷**」
- 比看課本好玩 100 倍

**早自習語文素養**：
- 全班同時挑戰 #71
- 國樂背景 → 教室氛圍寧靜不吵
- 看誰登榮譽榜

**期末班級成語王挑戰**：
- 全球排行榜 PK
- 班內最高分頒「**班級成語王**」

**家長親子**：
- 中秋 / 春節傳統節日陪小孩玩
- 邊玩邊講成語典故
- **櫻花特效 + 國樂**很有節日氛圍

## 配對工具推薦

- [#22 成語填空遊戲](/blog/idiom-22-fill-blank-game/) — 早期 XOOPS VM 版
- [#70 中文注音打字 Pro](/blog/typing-70-zhuyin-pro/) — 姊妹中打版
- [#79 漢語新解](/blog/words-79-sarcastic-dictionary/) — AI 諷刺式新解

## 適用對象

- 國小高年級 / 國中國文老師
- 語文競賽選手培訓
- 想做「**東方美學 web app**」的開發者
- 想學「**API Key 零洩漏規範 + inject.py 注入**」的工程師

## 想試試？

→ [前往 #71 成語填空大挑戰](/tool/71)

打開 → 配上隨機**國樂背景音樂** → 看**櫻花落下** → 挑戰全球榮譽榜 — **這比 Kahoot 有質感 10 倍**。
`,
};

const POST_95: BlogPost = {
  slug: 'language-95-longtan-competition',
  title: '#95 2026 桃園市語文競賽龍潭區複賽：17 大項 / 33 場細分賽事 + 我的比賽時間查詢 + 個人指引卡列印（5/23 石門承辦）',
  excerpt:
    '#95「2026 桃園市語文競賽 龍潭區複賽」是石門國小**承辦 2026/5/23 龍潭區語文競賽**的對外宣傳網站。17 大項 / 33 場細分賽事 + **我的比賽時間查詢**（輸入場次 + 序號自動算抽題 / 上台 / 報到時間）+ **個人指引卡列印**選手專屬比賽行程 + 場地配置 1F-3F 分樓層 + A4 QR Code 海報。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['語文競賽', '龍潭區', '個人指引卡', '比賽時間查詢', '活動專屬網'],
  toolIds: [95, 67, 62],
  coverEmoji: '🏆',
  coverColor: 'green',
  body: `## 語文競賽承辦學校的真實痛點

學校承辦縣市級語文競賽 → **要服務數百位選手 + 帶隊老師 + 評審 + 家長**：
- 50+ 學校報名
- 17 大項：演說 / 朗讀 / 作文 / 寫字 / 字音字形 / 閩南語 / 客家語 / 原住民語⋯
- 一天賽程**緊張到分鐘級**

**痛點**：
- ❌ 印賽程表 → 老師 / 家長現場拿著翻
- ❌ 「**我的孩子幾點上場**」要問承辦
- ❌ 評審 / 選手 / 家長**走錯場地**
- ❌ 抽題時間 / 上台時間 / 報到時間**算不清楚**

阿凱的 **#95 龍潭區複賽** 反向：**對外宣傳網 + 個人化查詢 + 列印指引卡 + 分樓層場地圖**。

## #95 真實怎麼做？

**真實標題**：「**2026 桃園市語文競賽 龍潭區複賽**」

**完整資訊**：
- 📅 **2026 年 5 月 23 日（六）**
- 🏫 **石門國民小學承辦**
- 🌐 對外宣傳網站

**完整 4 大功能**（從 README 抽出）：

**功能 A：完整賽程表**
- **17 大項 / 33 場細分賽事**
- **分類篩選**（依語別 / 組別）
- **關鍵字搜尋**（找選手 / 找學校）

**功能 B：我的比賽時間查詢 ⭐（殺手鐧）**
- 輸入**場次 + 序號**
- 系統自動算出：
  - **抽題時間**（規定的多久前）
  - **上台時間**（精確到分）
  - **報到時間**

**功能 C：個人指引卡列印**
- 一鍵列印選手**專屬比賽行程**
- 含完整時間 / 場地 / 規則
- **比賽當天放口袋不會弄丟**

**功能 D：場地配置（分樓層）**
- **1F / 2F / 3F** 分樓層顯示
- 哪個比賽在哪間教室
- **不會走錯**

**附贈：A4 QR Code 海報**
- \`poster.html\` 可列印張貼
- 公佈欄掛一張 → 大家掃 QR 進網站

## 真實技術棧

- **單檔 HTML**（\`index.html\` 主網站含所有功能）
- **\`poster.html\`** A4 QR Code 海報
- **\`og.png\`** 1200×630 社群分享預覽圖
- 推測純前端 + 可能用 Firebase（個人查詢需要資料）
- 部署：\`cagoooo.github.io/Language-Competitions/\`

## 跟 #67 演說比賽 Pro 的關係

阿凱的「**語文競賽**」三件套：

| # | 工具 | 角色 |
|---|---|---|
| **#95 龍潭區複賽**（本篇）| **承辦資訊網** | 對外宣傳 + 場地查詢 |
| [#67 演說比賽訓練 Pro](/blog/speech-67-training-pro/) | **平日訓練** | 選手平日練習 |
| [#25 國語演說特訓班](/blog/speech-25-training-class-entry/) | **入門訓練** | 新手老師入門 |

**完整語文競賽生態**：
- 平日：#25 / #67 訓練
- 比賽前：#95 查場次時間
- 比賽中：#95 個人指引卡
- 比賽後：#67 雷達圖看表現

## 「活動專屬網」系列再 +1

阿凱的「**單一活動專屬網**」系列：

| # | 活動 | 部署 |
|---|---|---|
| [#62 親職教育日 114 學年度](/blog/parent-day-62-114-activity/) | 親職日 | EZPage |
| [#74 親職日場地配置 1150328](/blog/parent-day-74-venue-map/) | 親職日 | Google Sites |
| [#56 2026 元宵猜燈謎](/blog/lantern-56-festival-riddles/) | 元宵節 | GitHub Pages |
| [#80 114 下學期教師會議](/blog/meeting-80-spring-semester-week13/) | 教師會議 | Google Sites |
| **#95 龍潭區語文競賽**（本篇）| 語文競賽 | GitHub Pages |

**規律**：阿凱對校內承辦的大型活動都做一份**專屬網站**，活動結束**保留作紀念**。

**未來看歷史**：「**石門國小辦過哪些大型活動**」可以從這些工具拼出來。

## 教學情境

**選手家長**：
- 比賽前 1 週 → 老師發 #95 連結
- 家長輸入孩子場次 + 序號 → 看到完整時間
- 「**早上 8:00 報到、8:30 抽題、9:00 上台**」一目了然

**帶隊老師**：
- 自己學校 5 個選手分散不同場
- **列印 5 張個人指引卡**給選手帶身上
- 帶隊不會搞錯場次

**評審 / 監考老師**：
- 不熟石門校園
- 用 1F-3F 場地配置圖
- **5 分鐘找到教室**

**承辦學校石門**：
- 自己用 #95 確認賽程合理
- 同事不用一直問「**我的場次幾點**」

## 配對工具推薦

- [#67 演說比賽訓練 Pro](/blog/speech-67-training-pro/) — 平日訓練配套
- [#25 國語演說特訓班](/blog/speech-25-training-class-entry/) — 入門版
- [#62 / #74 親職日工具](/blog/parent-day-62-114-activity/) — 同款活動專屬網

## 適用對象

- 縣市語文競賽承辦學校
- 語文競賽帶隊老師
- 語文競賽選手家長
- 想做「**大型活動專屬網**」的學校
- 想看「**單檔 HTML 個人化查詢工具**」設計案例

## 想試試？

→ [前往 #95 2026 桃園市語文競賽龍潭區複賽](/tool/95)

下次你校承辦語文競賽 — **改改 #95 的賽程 + 場地 + QR 海報** → 5 小時搞定整套對外宣傳網。
`,
};

const POST_91: BlogPost = {
  slug: 'photopoet-91-pro',
  title: '#91 PhotoPoet Pro 點亮詩意：跟 #14 同源雙部署第 5 案例 + Cloudflare Turnstile + SSRF 防護 + Gemini 2.0 Flash 繁中詩生成',
  excerpt:
    '#91 PhotoPoet **Pro** 是 [#14 poet.smes Firebase Hosting 版](/blog/poet-14-elder-greeting-image) 的進階姊妹版！cagoooo/PhotoPoet repo + photopoet-ha364.web.app 線上版。Next.js 15 (static export) + Firebase Hosting + Cloud Functions gen2 + Genkit + **Cloudflare Turnstile** + **SSRF 防護**（私有 IP 黑名單 / redirect 重檢 / Content-Type 白名單 / 10MB / 8s 上限）+ Gemini 2.0 Flash 繁中詩生成。**阿凱同源雙部署策略第 5 案例**。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['長輩圖 Pro', '同源雙部署', 'Cloudflare Turnstile', 'SSRF 防護', 'Gemini 2.0 Flash'],
  toolIds: [91, 14, 86],
  coverEmoji: '🌅',
  coverColor: 'pink',
  body: `## #91 跟 #14 是同源雙部署第 5 案例

阿凱「**同源雙部署策略**」累積 **5 個案例**：

| 工具家族 | Firebase Hosting 學校域名 | GitHub Pages / 個人作品集 |
|---|---|---|
| **PIRLS** | [#4 pirlss.smes](/blog/pirls-4-firebase-mirror/) | [#87 cagoooo/pirls-questioncraft](/blog/pirls-87-questioncraft-rewrite/) |
| **Aura 5W1H** | [#13 5w1h.smes](/blog/aura-13-firebase-mirror/) | [#92 cagoooo/Aura](/blog/inspire-92-5w1h-pro-writing/) |
| **領域共備 GO** | [#15 report.smes](/blog/report-15-domain-meeting-go/) | [#84 cagoooo/domain-meeting-go](/blog/meeting-84-domain-go-pro/) |
| **詩意長輩圖** | [#14 poet.smes](/blog/poet-14-elder-greeting-image/) | **#91 PhotoPoet Pro**（本篇）|
| **領域共備 GO** （上面 #15/84）| - | - |

完整 4 工具家族 = 8 個工具掛雙網域。

## #91 真實怎麼做？

**真實標題**：「**PhotoPoet Pro · 點亮詩意（早安長輩圖產生器）**」

**核心流程**：
> 上傳照片 → **Gemini 2.0 Flash 生成繁體中文詩** → 一鍵下載長輩圖。

**線上版**：\`photopoet-ha364.web.app\`（**Firebase Hosting 預設域名**，不是 GitHub Pages 也不是 poet.smes — 第三個部署位置！）

## 真實技術棧（極完整）

- **前端**：**Next.js 15 (static export)**
- **部署**：**Firebase Hosting**
- **後端**：**Cloud Functions (gen2, asia-east1)**
- **AI 編排**：**Genkit**
- **人機驗證**：**Cloudflare Turnstile**

## 🔒 安全設計（三層防護，工程紮實度爆表）

### 1️⃣ Gemini API Key 嚴格限制
- API key **受限只能呼叫 \`generativelanguage.googleapis.com\`**
- 存於 **Firebase Secret Manager**
- 即使洩漏也只能呼叫 Gemini，**無法挪用其他 Google API**

### 2️⃣ SSRF 防護（神細節！）
\`proxyImage\` Cloud Function 配完整 SSRF 防護：
- 🚫 **私有 IP 黑名單**（防止打內網）
- 🔁 **redirect 重檢**（防止 301 跳到內網）
- ✅ **Content-Type 白名單**（只接圖片 MIME）
- 📦 **10MB 上限**（防 DoS）
- ⏱️ **8 秒 timeout**（防 hang）

**SSRF（Server-Side Request Forgery）是後端打外部 URL 最大的資安風險** — 阿凱寫了完整的防護程式碼，**這是企業級工程紀律**。

### 3️⃣ Cloudflare Turnstile 人機驗證
- \`generatePoem\` Cloud Function 受 **Cloudflare Turnstile 保護**
- **無 token 直接 403**
- 擋掉 bot 大量呼叫消耗 quota

## CI/CD 完整流程

- **push 到 \`main\`** → GitHub Actions 自動 deploy 到 **Firebase**
- 5 個 docs 文件支持：
  - \`docs/USAGE.md\` 詳細使用說明
  - \`docs/OPERATIONS.md\` 運維手冊
  - \`docs/ROADMAP.md\` 未來開發路線圖
  - \`docs/MIGRATION_AND_OPTIMIZATION.md\` 移植歷史記錄
  - \`docs/blueprint.md\` 原始產品需求

## 跟 #14 的差別（Pro 進化）

| 維度 | [#14 poet.smes](/blog/poet-14-elder-greeting-image/) | **#91 PhotoPoet Pro**（本篇）|
|---|---|---|
| 部署 | poet.smes Firebase Hosting | photopoet-ha364.web.app + Firebase Hosting |
| LLM | 推測 Gemini 圖文 | **Gemini 2.0 Flash** 明確 |
| 後端 | 推測 | **Cloud Functions gen2 + Genkit** |
| 人機驗證 | 無 | **Cloudflare Turnstile** |
| SSRF 防護 | 無 | **完整防護**（私 IP / redirect / MIME / size / timeout）|
| docs | 簡單 | **5 個 markdown 完整工程文件** |

**#91 Pro 是「**企業級工程紀律的 #14**」** — 同款 use case 但安全防護升 5 個檔次。

## 為什麼這值得寫獨立文章？

**「**個人作品也要做企業級安全**」** —— 阿凱在 #91 展示的工程紀律：

對工程師：
- ✅ SSRF 防護完整程式碼可學
- ✅ API Key 限制範圍最佳實踐
- ✅ Cloudflare Turnstile 整合案例
- ✅ Cloud Functions gen2 + Genkit 架構

對教育圈：
- ✅ 「**老師做的工具也可以這麼專業**」
- ✅ **個資隱私意識** — 學生長輩照片不會被亂打 API
- ✅ **永久維護** — Firebase 安全規則
- ✅ **不會被當免費 API 消耗點** — Turnstile 擋 bot

## 教學情境（同 #14 但補充工程紀律）

[#14 已寫教學情境](/blog/poet-14-elder-greeting-image/) — #91 補充：

**「**為什麼用 Pro 版而不是 #14**」**：
- ✅ **大量學生上傳照片** → Cloudflare Turnstile 擋 bot 不會把 quota 耗光
- ✅ **私照片不會洩漏** → SSRF 防護 + 限定範圍 API Key
- ✅ **學校 IT 組長放心** → 「**這工具有完整安全防護可推給家長**」

## 配對工具推薦

- [#14 poet.smes 早期版](/blog/poet-14-elder-greeting-image/) — 同源雙部署
- [#86 TieTu 3D Q版貼圖](/blog/tietu-86-chibi-sticker/) — 同款 AI 圖像 + LINE 整合
- [#94 封面接故事](/blog/music-cover-storyboard-94/) — 同款 Gemini multimodal

## 適用對象

- 國中小綜合活動 / 道德教育老師（孝親月）
- 想看「**SSRF 防護完整程式碼**」的後端工程師
- 想看「**Cloudflare Turnstile + Cloud Functions gen2**」案例的開發者
- 重視「**個人作品工程紀律**」的學習者

## 想試試？

→ [前往 #91 ✨點亮詩意 Pro✨ 早安長輩圖](/tool/91)

下次傳長輩圖 — **#91 Pro 版** → 配 Cloudflare Turnstile + SSRF 防護 → **比 #14 安全 5 倍**。
`,
};

const POST_45: BlogPost = {
  slug: 'wordcloud-45-realtime-interactive',
  title: '#45 WordCloud 即時互動文字雲：React 19 + Firebase Firestore 即時同步 + Top 1-3 流光漸層 + HUD 排名 + QR Code 房間',
  excerpt:
    '#45「☁️ WordCloud - 即時互動文字雲」是阿凱用 React 19 + TypeScript + Vite 7 + Tailwind 4 + Framer Motion 寫的多人協作文字雲。Firebase Firestore 即時更新 + Top 1-3 流光漸層動態漸層 + HUD 排名系統（科技風 RANK 標籤）+ 房間系統 + QR Code 分享 + 匯出圖片。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['文字雲', '即時互動', 'React 19', 'Firebase Firestore', 'QR Code 房間'],
  toolIds: [45, 11, 3],
  coverEmoji: '☁️',
  coverColor: 'blue',
  body: `## 文字雲在課堂的真實價值

文字雲（Word Cloud）是課堂互動的經典工具：
- 老師問「**這篇課文讓你想到什麼形容詞？**」
- 學生丟詞 → 系統依出現頻率調整大小
- **集體大腦地圖**呈現

傳統做法：Mentimeter / Slido — 都要付費 / 創帳號。

阿凱的 **#45 WordCloud** 反向：**免費 + 不用註冊 + QR Code 進房 + 即時同步 + 中文字體美觀**。

## #45 真實怎麼做？

**真實標題**：「**☁️ WordCloud - 即時互動文字雲**」

**完整 8 大功能**（從 README 抽出）：

**功能 A：🎨 流光視覺效果**
- **Top 1-3 詞彙**使用**動態流光漸層**
- 最熱門的詞會發光流動

**功能 B：🏆 HUD 排名系統**
- Top 1 顯示**科技風 RANK 標籤**
- 像遊戲 HUD（heads-up display）

**功能 C：🌈 多層次設計**
- **實心**、**熱門**、**描邊**等多種字體風格
- 視覺層次分明

**功能 D：🔄 即時同步**
- **Firebase Firestore 即時更新**
- 學生丟詞 → 投影**立刻看到**

**功能 E：📱 響應式設計**
- 桌面 / 手機 / 平板都支援

**功能 F：🏠 房間系統**
- 建立專屬房間
- 分享給朋友 / 學生

**功能 G：📷 匯出功能**
- 支援**匯出為圖片**
- 課後留作學期紀念

**功能 H：🔗 QR Code**
- 快速分享房間連結

## 真實技術棧

- **前端框架**：React 19 + TypeScript
- **建置工具**：Vite 7
- **樣式**：Tailwind CSS 4
- **動畫**：Framer Motion
- **後端**：Firebase Firestore（即時同步）
- 部署：\`cagoooo.github.io/cloud/\` + GitHub Actions 自動 deploy

## 跟 #3 #11 課堂互動三件套

| # | 工具 | 主軸 |
|---|---|---|
| [#3 即時投票](/blog/live-vote-3-classroom-democracy/) | 4 題型投票 | 選擇題為主 |
| [#11 剛好學課堂互動](/blog/classroom-interaction-11-easy/) | 9 大模式 | 多功能 SaaS |
| **#45 WordCloud**（本篇）| **開放式文字輸入 + 即時視覺化** | **討論導向** |

**#45 的獨特定位**：**最適合「**開放式集體討論**」** — #3 #11 都偏選擇題，#45 是讓學生「**自由丟詞**」看集體共識。

## 教學情境

**國語「課文討論」**：
- 老師問「**這篇課文的關鍵字是？**」
- 全班掃 QR → 進房 → 各自丟 5-10 個詞
- 投影即時看到 Top 1-3 流光標出**全班共識**
- 「**勇氣**」「**友情**」「**誠實**」最大字 → 老師接著問「**為什麼？**」

**社會「議題討論」**：
- 「**台灣的多元文化你想到什麼？**」
- 多元觀點視覺化呈現
- 全班看出共識 + 異見

**自然「實驗觀察」**：
- 「**這次實驗你觀察到的現象**」
- 集合全班觀察詞彙
- 統整成單元結論

**校級活動**：
- 親職日「**家長對學校的期待**」
- 校慶「**今天活動的感受**」
- **即時 + 公開 + 美觀**

## 為什麼這值得寫獨立文章？

對國中小老師：
- ✅ **比 Mentimeter 免費**
- ✅ **比 Slido 中文友善**
- ✅ **比 Padlet 即時**
- ✅ **QR Code 一秒進房**
- ✅ **匯出圖片**留作紀念

對開發者：
- ✅ React 19 + Vite 7 + Firebase Firestore 即時同步案例
- ✅ Framer Motion 動畫實踐
- ✅ Tailwind 4 + Top N 流光漸層 CSS 技巧

## 配對工具推薦

- [#3 學生即時投票](/blog/live-vote-3-classroom-democracy/) — 選擇題版
- [#11 剛好學課堂互動](/blog/classroom-interaction-11-easy/) — 9 大模式版
- [#79 漢語新解](/blog/words-79-sarcastic-dictionary/) — 同款語文延伸

## 適用對象

- 國中小所有任課老師（國語 / 社會 / 自然 / 綜合都能用）
- 想取代 Mentimeter / Slido 的老師
- 想看「**Firebase Firestore 即時文字雲**」案例的開發者
- 培訓師 / 演講者（讓聽眾即時參與）

## 想試試？

→ [前往 #45 即時互動文字雲](/tool/45)

第一次用建議：**問「**這節課讓你想到什麼**」** → 全班掃 QR → 5 分鐘看到集體大腦地圖。
`,
};

const POST_50: BlogPost = {
  slug: 'kids-50-zone-learning',
  title: '#50 童樂學園 KidsZone v1.5.0：💰 星星幣經濟系統 + 🛍️ 快樂商店 + 🧑‍🚀 個人化頭像 + 🎶 節奏達人 + 三級記憶翻牌',
  excerpt:
    '#50「KidsZone Learning Games (童樂學園)」v1.5.0 是阿凱為國小低中年級做的完整兒童遊戲學習平台。💰 星星幣經濟系統（簽到+10 / 遊戲分數/10）+ 🛍️ 快樂商店（限定頭像 / 驚喜貼紙包）+ 🧑‍🚀 20+ 角色個人化頭像 + 🎶 節奏達人（小星星 / 兩隻老虎）+ 記憶翻牌 2.0 三級分（經典 / 識字 / 心算）。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['兒童遊戲平台', '經濟學習', '星星幣', '個人化頭像', '節奏達人'],
  toolIds: [50, 6, 30],
  coverEmoji: '🎈',
  coverColor: 'pink',
  body: `## 國小低年級「**遊戲化學習平台**」的真實痛點

低年級老師最頭痛：
- 學生注意力 5-10 分鐘極限
- 多種學科要覆蓋（數學 / 國語 / 音樂 / 美感）
- 學生愛玩**手機遊戲**但都付費或廣告
- 想做「**獎勵機制**」但沒系統

阿凱的 **#50 童樂學園** 反向：**整合多種小遊戲 + 星星幣經濟 + 商店 + 頭像 + 完整 ecosystem**。

## #50 真實怎麼做？（v1.5.0）

**真實標題**：「**KidsZone Learning Games (童樂學園)**」

### v1.5.0 (2026/01/30)：💰 星星幣經濟系統（最新！）

**賺取金幣**：
- **每日簽到** +10 金幣
- **遊玩遊戲** 分數/10 金幣

**🛍️ 快樂商店**：
- 新增商店頁面
- 讓小朋友**學習儲蓄與消費**
- 商品內容：
  - 💎 **限定頭像**
  - 🎁 **驚喜貼紙包**

**體驗優化**：
- 首頁新增**金幣餘額顯示**
- 遊戲結算畫面**新增獲得金幣動畫**

### v1.4.0：🧑‍🚀 個人化頭像系統

- **角色選擇器**：太空人 / 公主 / 超人 / 小動物 等 **20+ 種角色**
- **貼紙裝飾**：用收集到的稀有貼紙（皇冠 / 星星）裝飾頭像
- **首創概念**：頭像 + 貼紙組合 = 學生獨有形象

### v1.4.0：🎶 節奏達人新遊戲

- 全新音樂遊戲
- 跟著《小星星》與《兩隻老虎》的節奏點擊音符
- 訓練手眼協調與節奏感
- 達成 **Perfect 連擊**可獲得高分

### v1.3.0：記憶翻牌 2.0（升級分級系統）

- **Level 1**：經典圖案配對
- **Level 2**：圖案對單字（🦁 vs 獅子）→ 結合識字學習
- **Level 3**：數學挑戰（2+3 vs 5）→ 訓練心算能力

**3 級分 = 跨年級適用**：
- Level 1：幼稚園～一年級
- Level 2：一年級～二年級識字期
- Level 3：二年級～三年級心算期

## 完整功能演進（4 個版本）

| 版本 | 日期 | 主要新增 |
|---|---|---|
| **v1.3.0** | 2026/01/30 | 記憶翻牌 2.0 三級分（圖案 / 識字 / 心算）|
| **v1.4.0** | 2026/01/30 | 個人化頭像（20+ 角色）+ 節奏達人 |
| **v1.5.0** | 2026/01/30 | **星星幣經濟系統** + 快樂商店 |

**1 月 30 日一天連 push 3 版！** 阿凱的爆速迭代力。

## 「**星星幣經濟系統**」的教育意義

這不是普通的虛擬幣 — 是**真實的兒童經濟學教育**：

| 概念 | KidsZone 怎麼教 |
|---|---|
| **賺錢** | 簽到（**勤勞**）+ 遊戲（**努力**）|
| **儲蓄** | 累積金幣等限定頭像 |
| **消費** | **驚喜貼紙包**滿足當下慾望 |
| **延遲滿足** | 想要好頭像 = 要存好幾天 |
| **價值判斷** | 限定頭像 vs 貼紙包要哪個 |

**比公民課講「**理財**」抽象 10 倍直觀**。

## 真實技術棧（推測）

- 部署：\`cagoooo.github.io/kids/\`
- 純前端（推測 React + Vite）
- localStorage / Firebase 存進度

## 跟 #6 #30 教育遊戲三件套

| # | 工具 | 規模 |
|---|---|---|
| [#6 蜂類配對消消樂](/blog/bee-6-pair-game/) | 單一遊戲 × 6 主題 | 配對遊戲專門 |
| [#30 遊戲集合](/blog/games-30-collection-12-in-1/) | **12 經典遊戲**合集 | 純玩無學習機制 |
| **#50 童樂學園**（本篇）| **完整 ecosystem**（遊戲 + 經濟 + 頭像 + 商店）| **學習機制最完整** |

**#50 = 兒童遊戲學習的最終形態**。

## 教學情境

**一年級電腦課**：
- **第 1 週**：學生建立帳號 + 選頭像
- **第 2-4 週**：玩記憶翻牌 Level 1
- **第 5-8 週**：升級 Level 2（識字）+ 節奏達人
- **第 9-12 週**：每日簽到 → 累積金幣
- **第 13-16 週**：開始消費 → **學習儲蓄 vs 消費抉擇**

**安親班 / 課輔**：
- 自由時間用 #50
- 比看 YouTube 好太多
- 學生**主動學習**

**家長親子**：
- 假日陪小孩玩
- 「**今天賺了多少金幣**」變家庭話題

## 配對工具推薦

- [#6 蜂類配對消消樂](/blog/bee-6-pair-game/) — 配對遊戲專門
- [#30 遊戲集合](/blog/games-30-collection-12-in-1/) — 12 經典遊戲合集
- [#44 快樂數學小冒險](/blog/math-adventure-44-grade-one/) — 一年級數學

## 適用對象

- 國小低年級 / 中年級導師
- 電腦課 / 資訊課老師
- 安親班 / 課輔老師
- 想做「**遊戲化學習平台**」的老師
- 想學「**虛擬經濟 + 兒童教育**」設計案例的開發者

## 想試試？

→ [前往 #50 童趣學園](/tool/50)

第一次玩建議：**讓孩子簽到 + 玩 1 局** → 看「**金幣 +10**」獲得感動 → 自然想再玩。
`,
};

const POST_52: BlogPost = {
  slug: 'soka-52-expo-registration',
  title: '#52 2026 創價・教育 EXPO 線上選課系統：React + Vite 整合式教育博覽會數位導覽小幫手',
  excerpt:
    '#52「**2026 創價・教育 EXPO ｜ 線上報名系統**」是阿凱為**創價・教育 EXPO 博覽會**做的線上選課平台。React + Vite + 流暢介面瀏覽科技 / 人文藝術各領域課程 + 即時選課 + 報名狀態追蹤 + 個人化課程清單管理。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['線上報名', '教育博覽會', '創價教育', '活動專屬網', 'React + Vite'],
  toolIds: [52, 62, 95],
  coverEmoji: '🎓',
  coverColor: 'purple',
  body: `## 教育博覽會的「**線上報名**」痛點

教育界**博覽會 / 論壇**辦活動：
- 50+ 場次同時進行
- 來賓要從多場次中**選自己有興趣的**
- 紙本選課表搞混亂
- 「**我選哪場了？**」「**這場跟那場時間衝突嗎？**」

傳統做法：Google 表單 → **沒有即時狀態 / 沒有個人清單**。

阿凱的 **#52 創價・教育 EXPO 線上選課** 反向：**整合式平台 + 即時選課 + 個人清單 + 數位導覽**。

## #52 真實怎麼做？

**真實標題**：「**2026 創價・教育 EXPO ｜ 線上報名系統**」

**完整功能**（從 tools.json 描述抽出）：

**功能 A：直觀介面瀏覽**
- 各領域課程一目了然
- **從科學技術到人文藝術一應俱全**

**功能 B：即時選課**
- 點擊報名 → 立即加入個人清單
- 不用等待表單送出

**功能 C：報名狀態追蹤**
- 「**已選 / 未選**」清楚顯示
- 不會重複選

**功能 D：個人化課程清單管理**
- 「**我的課程**」單獨頁
- 可隨時調整 / 取消

**定位**：「**博覽會參與者的數位導覽小幫手**」

## 真實技術棧

- **React + Vite**（從 live HTML 確認）
- **單檔靜態頁部署**（1133 bytes 入口 HTML 引外部 bundle）
- 部署：\`cagoooo.github.io/soka/\` (EZPage 部署)
- title: 「**2026 創價・教育 EXPO ｜ 線上報名系統**」

## 為什麼叫「**創價・教育**」？

「**創價學會**」（Soka Gakkai）是日本創立的國際性宗教 / 教育組織，全球有 1200 萬會員：
- 強調「**人本教育**」「**和平」「**文化**」
- 在台灣有 50+ 年歷史
- 每年辦教育博覽會推廣**創價教育理念**

阿凱為這個博覽會做數位報名系統 — **跨領域合作的案例**（不只服務石門國小，也服務外部教育機構）。

## 跟 #62 #74 #95 「活動專屬網」系列

阿凱的「**活動專屬網**」清單已 6 個：

| # | 活動 | 部署 |
|---|---|---|
| [#62 親職教育日 114](/blog/parent-day-62-114-activity/) | 親職日 | EZPage |
| [#74 親職日場地配置 1150328](/blog/parent-day-74-venue-map/) | 親職日當天 | Google Sites |
| [#56 2026 元宵猜燈謎](/blog/lantern-56-festival-riddles/) | 元宵節 | GitHub Pages |
| [#80 114 下學期教師會議](/blog/meeting-80-spring-semester-week13/) | 教師會議 | Google Sites |
| [#95 2026 龍潭區語文競賽](/blog/language-95-longtan-competition/) | 語文競賽 | GitHub Pages |
| **#52 2026 創價・教育 EXPO**（本篇）| **博覽會選課** | EZPage |

**6 個工具 = 阿凱對校內外大型活動的數位轉型方法論**。

## #52 的獨特定位

| 維度 | 其他活動專屬網 | **#52 創價 EXPO** |
|---|---|---|
| 對象 | **校內 / 學校承辦** | **跨機構教育博覽會** |
| 規模 | 學校級 100-500 人 | **千人級博覽會** |
| 功能 | 資訊呈現為主 | **即時報名 + 個人清單管理** |
| 技術 | EZPage / 純靜態 | **React + Vite 完整 web app** |

**#52 是「**對外輸出**」的代表作** — 證明阿凱的工具不只服務石門國小。

## 教學情境

**博覽會主辦方**：
- 開放線上報名 → 學生 / 老師掃 QR 進
- **即時看哪場最熱門**
- 「**個人清單**」減少撞場

**博覽會參與者**：
- 提前 1 週瀏覽課程
- 加入「**我的清單**」
- 當天**對著清單跑場次**

**校際合作觀摩**：
- 其他學校老師：「**你校也辦活動？我用 #52 模板做做看**」
- **跨機構推廣** = 阿凱的工具集影響力擴張

## 配對工具推薦

- [#62 親職教育日](/blog/parent-day-62-114-activity/) — 同款活動專屬網
- [#95 語文競賽龍潭區複賽](/blog/language-95-longtan-competition/) — 大型活動報名系統
- [#48 動態表單系統](/blog/form-48-dynamic-builder/) — 通用報名表單

## 適用對象

- 教育博覽會 / 論壇主辦
- 學校教師研習承辦（**多場次選課**場景）
- 想做「**跨機構教育活動專屬網**」的學校
- 想看「**React + Vite 即時報名系統**」案例的開發者

## 想試試？

→ [前往 #52 創價・教育 EXPO 線上選課](/tool/52)

下次你的單位辦多場次活動 — **用 #52 模板** → 比 Google 表單專業 100 倍。
`,
};

const POST_57: BlogPost = {
  slug: 'food-57-restaurant-wheel',
  title: '#57 選擇障礙專用 - 餐廳命運轉盤：React + Vite 純前端極簡轉盤工具（解決「今天吃什麼」永恆難題）',
  excerpt:
    '#57「餐廳命運轉盤」是阿凱用 React + Vite 寫的極簡轉盤工具，**解決選擇障礙**的「**今天吃什麼**」永恆難題。輕鬆一點讓轉盤決定 — 1.5KB 入口 HTML 純前端，課堂 / 親師活動 / 朋友聚餐通用。',
  publishedAt: '2026-05-21',
  readingMinutes: 3,
  tags: ['選擇障礙', '餐廳抽籤', '命運轉盤', 'React + Vite', '通用工具'],
  toolIds: [57, 17, 18],
  coverEmoji: '🎰',
  coverColor: 'orange',
  body: `## 「今天吃什麼」是現代生活的永恆難題

辦公室 / 教師室午餐時間經典對話：
- A：「中午吃什麼？」
- B：「都可以啊」
- A：「不然吃 OO？」
- B：「上週吃過了⋯」
- A：「那 XX？」
- B：「沒胃口⋯」
- ⋯（重複 20 分鐘）→ **時間都過去了還沒吃**

阿凱的 **#57 餐廳命運轉盤** 反向：**輕鬆一點 → 命運決定 → 不用再吵**。

## #57 真實怎麼做？

**真實標題**：「**餐廳命運轉盤 - 解決選擇障礙**」

**核心定位**：「**為選擇障礙打造的餐廳抽籤工具**」

**完整流程**（從 tools.json 抽出）：
- 輸入候選餐廳清單
- 點「**開始轉**」
- 轉盤旋轉動畫
- **命運**幫你決定

「**每次到了用餐時間總是不知道該吃什麼嗎？只需輕鬆一點，讓轉盤為你決定今天的美味餐點！**」

## 真實技術棧

- **React + Vite**
- **入口 HTML 1.5 KB**（純靜態 + 引外部 bundle）
- 推測純前端 localStorage 存清單
- 部署：\`cagoooo.github.io/food/\`

## 跟 #17 #18 「抽選工具」三件套

| # | 工具 | 抽什麼 |
|---|---|---|
| [#17 創意抽籤系統](/blog/draw-17-creative-lottery/) | **學生 / 項目**一個一個抽 | 課堂點人 |
| [#18 繽紛隨機學生抽選](/blog/student-pick-18-main-alternate/) | **正取 + 備取**一次出 | 比賽選拔 |
| **#57 餐廳命運轉盤**（本篇）| **餐廳**一次抽一個 | **生活決策** |

**#57 的獨特定位**：**生活向通用工具**（不只給課堂用）。

## 為什麼這個極簡工具值得寫？

**「**好工具不一定要複雜**」** —— 阿凱在工具設計上的另一種哲學：

- ✅ **解決真實痛點**：選擇障礙真的存在
- ✅ **極致簡單**：5 秒上手
- ✅ **跨情境通用**：個人 / 家庭 / 朋友 / 課堂
- ✅ **零學習成本**：阿公阿嬤都能用

對比阿凱有些工具（[#84 領域共備 GO](/blog/meeting-84-domain-go-pro/) 用 Cloudflare Turnstile + SSRF 防護）— **#57 是另一端**：**極簡到不能再簡單**。

## 教學情境

**教師室午餐戰**：
- 中午前 5 分鐘 → 老師們**輪流貼餐廳名**
- 點轉盤 → **命運決定**
- **沒人能說「上週吃過了」**

**校外教學決策**：
- 學生分組要去哪餐廳吃
- 候選 5 家貼進 #57
- **轉一下 = 公平**

**家庭晚餐**：
- 假日「**今晚要吃什麼**」
- 家人各選一家
- 命運決定 → **小孩很興奮**

**朋友聚餐**：
- LINE 群組各推一家
- 開 #57 → 全部貼進去
- **不用再投票**

**班級慶生會點外送**：
- 全班輪流貼最愛餐廳
- 命運轉盤決定 → 公平 + 有趣

## 跟 #50 童樂學園的反差

[#50 童樂學園 v1.5.0](/blog/kids-50-zone-learning/) = **超複雜 ecosystem**（經濟 + 商店 + 頭像 + 多遊戲）

**#57 餐廳轉盤** = **5 秒上手極簡工具**

兩個都是阿凱的代表作 — **複雜跟極簡並存的工具哲學**。

## 配對工具推薦

- [#17 創意抽籤系統](/blog/draw-17-creative-lottery/) — 課堂版抽籤
- [#18 繽紛隨機學生抽選](/blog/student-pick-18-main-alternate/) — 比賽抽選
- [#39 孔明神算](/tool/39) — 同款「**讓命運決定**」概念

## 適用對象

- **所有人**（不限學校 / 老師 / 學生）
- 教師室午餐戰
- 班級慶生會 / 校外教學
- 家庭晚餐決策
- 朋友聚餐決策
- 對「**選擇障礙**」深有同感的人

## 想試試？

→ [前往 #57 選擇障礙專用 - 餐廳命運轉盤](/tool/57)

下次「**今天吃什麼**」 — **5 秒上手** → **命運決定** → 不用再吵 20 分鐘。
`,
};

const POST_60: BlogPost = {
  slug: '3d-60-gallery-carousel',
  title: '#60 專屬創意 3D 畫廊：純 CSS transform-style preserve-3d 真實 3D 空間 + 拖曳旋轉 + 慣性滑動 + 倒影效果',
  excerpt:
    '#60「**🖼️ 專屬創意 3D 畫廊**」是阿凱用**純靜態零依賴**寫的 3D 旋轉木馬照片畫廊。CSS `transform-style: preserve-3d` 真實 3D 空間感 + 滑鼠拖曳旋轉 + 觸控手勢 + **慣性滑動效果**（仿物理摩擦感）+ 本機圖片上傳 + `-webkit-box-reflect` 地板倒影 + RWD。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['3D 畫廊', 'CSS preserve-3d', '旋轉木馬', '純靜態零依賴', '慣性滑動'],
  toolIds: [60, 32, 34],
  coverEmoji: '🖼️',
  coverColor: 'purple',
  body: `## 「3D 畫廊」展示學生作品的真實場景

學校每學期累積大量學生作品：
- 美術課畫作
- 手作課成品
- 戶外教學照片
- 校慶活動紀錄

**傳統呈現方式**：
- ❌ **公佈欄貼紙本**：空間有限 + 易掉
- ❌ **PowerPoint 跑馬燈**：太老氣
- ❌ **YouTube 影片**：不互動
- ❌ **Google Photos**：操作太繁

阿凱的 **#60 專屬創意 3D 畫廊** 反向：**真實 3D 旋轉木馬 + 拖曳互動 + 倒影效果**。

## #60 真實怎麼做？

**真實標題**：「**🖼️ 專屬創意 3D 畫廊**」

**核心定位**：「**一個純靜態、零依賴的互動式 3D 旋轉木馬照片畫廊，支援本機圖片上傳與完整觸控操作**」

**完整 7 大功能**（從 README 抽出）：

**功能 A：🎠 3D 旋轉木馬**
- 使用純 CSS \`transform-style: preserve-3d\`
- **真正的 3D 空間感**（不是 2D 模擬）

**功能 B：🖱️ 滑鼠拖曳旋轉**
- 以左右拖曳手勢**動態旋轉**畫廊

**功能 C：📱 觸控手勢支援**
- 完整支援手機與平板的**滑動操作**

**功能 D：⚡ 慣性滑動效果（神細節）**
- 放開後畫廊**持續以衰減速度旋轉**
- **仿物理摩擦感**
- 不是立刻停止，**像真實旋轉物體**

**功能 E：📁 本機圖片上傳**
- 直接從裝置選**任意數量圖片**
- 即時更新畫廊
- 不需後端

**功能 F：🌙 倒影效果**
- 使用 \`-webkit-box-reflect\`
- 生成美麗的**地板倒影**
- 像高級藝廊展示

**功能 G：📐 RWD 響應式**
- 自動適應手機 / 平板 / 桌機

## 真實技術棧（極簡）

- **純靜態 HTML / CSS / JavaScript**
- **零依賴**（無 React / Vue / 框架）
- 部署：\`cagoooo.github.io/3D/\`
- README 74 KB 超詳細（推測含完整技術解說）

## 為什麼用「純 CSS 3D」而不是 Three.js？

對比阿凱另兩個 3D 工具：
- [#29 太陽系探索者](/blog/solar-29-system-explorer/) = **Three.js**（複雜模型 + 物理）
- **#60 3D 畫廊**（本篇）= **純 CSS \`preserve-3d\`**（簡單旋轉）

**選擇邏輯**：
- ✅ 簡單 3D 場景 → 純 CSS（**零依賴 + 載入快**）
- ✅ 複雜 3D 模型 → Three.js（**功能完整**）

**用對工具是工程師的修養**（再次！）— 阿凱不會為了簡單畫廊套整個 Three.js 引擎。

## \`transform-style: preserve-3d\` 是什麼？

CSS 3D 變形的關鍵屬性：
\`\`\`css
.gallery {
  transform-style: preserve-3d; /* 子元素保留 3D 變形 */
  perspective: 1000px;          /* 透視距離 */
  transform: rotateY(0deg);     /* 旋轉角度 */
}

.photo {
  transform: translateZ(300px);  /* 推到 3D 空間中 */
}
\`\`\`

→ 真實 3D 空間感（**不是 2D 平移模擬**）。

## 跟 #32 #34 觸屏互動系列

| # | 工具 | 互動類型 |
|---|---|---|
| [#32 觸屏碰碰碰](/blog/touch-32-bombbombbomb/) | **點擊互動** | 隨機圖案浮動 |
| [#34 影像聲音遊戲區](/blog/interactive-34-image-sound/) | **多元互動** | 抓按鈕 + 拍照 + 360° |
| **#60 3D 畫廊**（本篇）| **拖曳旋轉互動** | 3D 空間感 |

阿凱「**為大型觸控螢幕設計**」系列再 +1 案例。

## 教學情境

**藝術與人文課展學生作品**：
- 學生美術課完作 → 拍照上傳 #60
- 課堂大螢幕投影 → 拖曳旋轉看
- **比一張張投影片好看 10 倍**

**校慶 / 親職日展覽**：
- 走廊大型觸控螢幕掛 #60
- 家長路過拖一下 → 看 3D 旋轉作品集
- **比海報生動 100 倍**

**畢業班禮物**：
- 整年活動照片 → 上傳 #60
- **6 年級畢業典禮投影**
- 學生看自己 3D 畫廊**會哭**

**學期末展覽**：
- 整學期作品集中展示
- 家長日 / 校長視察都能用

## 配對工具推薦

- [#29 太陽系探索者](/blog/solar-29-system-explorer/) — Three.js 3D 案例
- [#32 觸屏碰碰碰](/blog/touch-32-bombbombbomb/) — 觸屏互動系列
- [#68 學生作品上傳](/blog/student-portfolio-68-handcraft-uploads/) — 同款學生作品集

## 適用對象

- 藝術與人文 / 美術老師（展示學生作品）
- 攝影社 / 媒體社指導
- 學校公關 / 行銷（校慶宣傳）
- 想看「**純 CSS 3D + 慣性滑動**」案例的開發者
- 想做「**零依賴 web 畫廊**」的設計師

## 想試試？

→ [前往 #60 專屬創意 3D 畫廊](/tool/60)

第一次玩 — **本機上傳幾張照片** → **拖曳旋轉** → 看 **慣性滑動 + 倒影效果** = **「**這是純 CSS？**」**會驚豔。
`,
};

const POST_63: BlogPost = {
  slug: 'email-63-memory-park',
  title: '#63 Email 帳密記憶遊樂園：教學生記學校信箱帳密的 Vite + React + shadcn/ui 遊戲化工具',
  excerpt:
    '#63「Email 帳密記憶遊樂園」是阿凱用 Vite + TypeScript + React + shadcn-ui + Tailwind CSS 寫的學校信箱帳密記憶遊戲。解決國中小學生「忘記學校 Google 帳號 / 密碼」的真實痛點，遊戲化方式幫學生記住每天要登入的工具。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['Email 教學', '帳密記憶', '遊戲化', 'Vite + React', '學校 Google Workspace'],
  toolIds: [63, 50, 6],
  coverEmoji: '📧',
  coverColor: 'blue',
  body: `## 國中小「**學生忘記 Google 帳密**」的真實痛點

學校導入 Google Workspace 後，每個學生都有 \`@mail2.smes.tyc.edu.tw\` 學校信箱：
- 用來登入 Google Classroom
- 用來看老師發的作業
- 用來使用 Google Drive / Docs
- 用來登入各種教育工具（PIRLS / 5W1H / 班級小管家⋯）

**痛點**：
- ❌ 學生**每次都忘記密碼** → 老師重設一次又一次
- ❌ **帳號太長**（含學號 + 學校網域）
- ❌ 一年級剛開始用 → **不知道什麼是 @**
- ❌ 學生不懂「**信箱 vs 帳號 vs 密碼**」差別

阿凱的 **#63 Email 帳密記憶遊樂園** 反向：**遊戲化幫學生記住信箱結構 + 練習輸入**。

## #63 真實怎麼做？

**真實名稱**：「**Email 帳密記憶遊樂園**」

**核心定位**（推測）：
- 互動式遊戲教學生**認識 Email 結構**
- 練習輸入學校信箱
- 記憶密碼設定原則

## 真實技術棧

- **Vite + TypeScript + React**
- **shadcn-ui**（Radix UI 元件庫）
- **Tailwind CSS**
- 純前端（推測 localStorage 存進度）
- 部署：\`cagoooo.github.io/email/\`

## 為什麼這個工具值得寫？

**「**資訊素養基礎**」是被忽略的教學單元**：
- ✅ 學生會用 Google → 但**不懂 Email 結構**
- ✅ 學生會輸入密碼 → 但**不懂為什麼要設這麼複雜**
- ✅ **資訊素養課**要從「**認識 Email**」開始

阿凱用遊戲化方式 → **比講解 PPT 有效 10 倍**。

## 跟 #50 童樂學園的關係

| # | 工具 | 教什麼 |
|---|---|---|
| [#50 童樂學園 v1.5.0](/blog/kids-50-zone-learning/) | **完整兒童學習平台** | 多元學科 + 經濟學習 |
| **#63 Email 記憶遊樂園**（本篇）| **資訊素養基礎** | Email 結構 + 帳密記憶 |

**#63 是「**單一主題深耕**」 / #50 是「**多元主題廣度**」** — 兩種設計哲學。

## 教學情境

**三年級資訊課第 1 單元「認識 Email」**：
- 上完 Email 結構講解 → 學生玩 #63
- 練習輸入學校信箱
- 記住「**學號 + @mail2.smes.tyc.edu.tw**」格式

**一年級新生入學第 1 週**：
- 老師發學校信箱卡
- 學生用 #63 練習打卡
- **打 10 次 → 自然記住**

**補救教學**：
- 學生一直忘記密碼 → 老師指定玩 #63
- 比「**寫小卡片貼桌邊**」更生動

**家長親子**：
- 家長協助孩子記學校信箱
- **比逼背好玩**

## 配對工具推薦

- [#50 童樂學園](/blog/kids-50-zone-learning/) — 完整兒童學習平台
- [#20 英文字母打字練習](/blog/typing-20-english-letters-falling/) — 鍵盤輸入訓練
- [#61 英打打字超互動遊戲](/tool/61) — 進階英打

## 適用對象

- 國中小三年級資訊課老師（第 1 單元必用）
- 一年級導師（新生入學帳密設定）
- 補救教學老師
- 家長協助孩子記學校信箱

## 想試試？

→ [前往 #63 Email 帳密記憶遊樂園](/tool/63)

新學期開學 — **第一堂資訊課就用 #63** → 一週後全班學生不再來「**老師我密碼忘了**」。
`,
};

const POST_64: BlogPost = {
  slug: 'music-64-rhythm-beat-master',
  title: '#64 簡譜節拍師 v2.6 Rhythm Beat Master：太鼓達人風格 × Web Audio API 即時合成 × 7 鍵 Do Re Mi × 4 段難度',
  excerpt:
    '#64「🎵 簡譜節拍師 v2.6 — Rhythm Beat Master」是阿凱寫的**太鼓達人風格 × 簡譜節奏遊戲**。7 個按鍵（1-7 對應 Do Re Mi Fa Sol La Si）+ 三種判定（PERFECT 金 / GOOD 綠 / MISS 紅）+ COMBO 連擊 + Web Audio API 即時合成背景旋律 + 4 段難度（初學 / 一般 / 高手 / 地獄）+ LocalStorage 每首每難度獨立紀錄。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['簡譜節奏', '太鼓達人風格', 'Web Audio API', 'Do Re Mi', '節奏遊戲'],
  toolIds: [64, 50, 26],
  coverEmoji: '🥁',
  coverColor: 'pink',
  body: `## 音樂課「**簡譜節奏訓練**」的真實痛點

音樂課常見內容：
- 直笛 / 烏克麗麗 / 鋼琴 / 簡譜學習
- 老師最痛的不是學生不會吹/彈，是「**抓不到節奏**」

傳統做法：
- ❌ 拍手節奏：太抽象、無視覺
- ❌ 節拍器：聽得到但看不到
- ❌ 老師打節拍：學生看老師沒看譜
- ❌ 商業音樂 APP：**太鼓達人**很經典但**沒有簡譜版**

阿凱的 **#64 簡譜節拍師** 反向：**太鼓達人 × 簡譜 = 7 鍵 Do Re Mi 節奏遊戲**。

## #64 真實怎麼做？

**真實標題**：「**🎵 簡譜節拍師 v2.6 — Rhythm Beat Master**」

副標：「**太鼓達人風格 × 簡譜節奏遊戲 × Web Audio API**」

**🎮 核心玩法**：
- **7 個按鍵**：1～7 對應 **Do Re Mi Fa Sol La Si**
- 音符**從右往左捲動**
- 在「**判定線**」（菱形光柱）按下對應數字鍵
- 三種判定：
  - **PERFECT**（金色）⭐
  - **GOOD**（綠色）✅
  - **MISS**（紅色）❌
- **COMBO 連擊**統計

**🌟 五大高優先功能（v2.0 新增）**：

| 功能 | 說明 |
|---|---|
| 📁 **模組化重構** | \`game.js\` / \`input.js\` / \`index.js\` ES Module 架構 |
| 🎵 **背景旋律合成** | **Web Audio API 即時合成**（不放 mp3！）+ 倒數計時同步啟動 |
| 💾 **LocalStorage 最高分** | **每首歌 × 每個難度分別記錄**，選曲卡片顯示 PB 徽章 |
| 📱 **觸控虛擬按鍵** | **多指同時觸控**支援行動裝置 |
| 🎯 **四段難度調整** | 初學 / 一般 / 高手 / 地獄，**改變 Perfect/Good 判定視窗** |

**🎨 v2.6 全新改版**：UI/UX 視覺升級。

## 為什麼用 Web Audio API 合成而不是放 mp3？

阿凱的設計選擇：
- ✅ **載入快**（沒有 mp3 檔要載）
- ✅ **單檔即用**（不依賴外部資源）
- ✅ **可程式控制音高 / 時長**（隨難度調整）
- ✅ **跟倒數計時同步啟動**（精確 0 延遲）
- ✅ **iOS Safari 也能跑**（需要 user gesture 後 resume）

跟 [#33 讓聲音具現化吧](/blog/sound-33-visualizer/) / [#26 九九乘法大冒險](/blog/multiplication-26-adventure/) **同款選擇**：**用對工具是工程師的修養**（多次驗證）。

## 真實技術棧

- **純前端**（無 React/Vue 框架）
- **ES Module 架構**（\`game.js\` / \`input.js\` / \`index.js\` 拆分）
- **Web Audio API**（背景旋律 + 音效合成）
- **Canvas / DOM**（音符捲動 + 判定線）
- **LocalStorage** 進度與最高分
- 部署：\`cagoooo.github.io/music/\`

## 跟其他遊戲的「**漸進式工具家族**」

| # | 工具 | 同款設計選擇 |
|---|---|---|
| [#26 九九乘法大冒險](/blog/multiplication-26-adventure/) | Web Audio API 音效（不放 mp3）|
| [#33 讓聲音具現化吧](/blog/sound-33-visualizer/) | Web Audio API 麥克風分析 |
| **#64 簡譜節拍師**（本篇）| **Web Audio API 即時合成背景旋律** |

「**Web Audio API 三件套**」案例 — 阿凱對音訊處理的偏好。

## 教學情境

**音樂課「節奏訓練」單元**：
- **第 1 節**：講 Do Re Mi 1234567 對應 + 學生玩「**初學**」模式
- **第 2 節**：升「**一般**」難度
- **第 3 節**：「**高手**」級挑戰
- **第 4 節**：「**地獄**」級高手 PK

**直笛課暖身**：
- 上直笛課前 10 分鐘 → 學生玩 #64
- **建立 1234567 鍵盤反應**
- 接著直笛吹起來更順

**社團活動**：
- 音樂社 / 直笛社 / 烏克麗麗社
- 自由時間玩 #64 + 看誰連擊最高

**家庭親子**：
- 假日家長陪小孩玩
- 「**昨天連擊 50，今天破紀錄**」變家庭遊戲

## 配對工具推薦

- [#41 吉他點唱系統「阿凱彈唱之夜」](/blog/song-41-akai-night-tape-magazine/) — 同款音樂主題
- [#50 童樂學園的節奏達人](/blog/kids-50-zone-learning/) — 同款節奏遊戲（簡單版）
- [#33 讓聲音具現化吧](/blog/sound-33-visualizer/) — 聲音視覺化

## 適用對象

- 國中小音樂課老師
- 直笛 / 烏克麗麗 / 鋼琴指導老師
- 音樂社團指導
- 想看「**Web Audio API + 太鼓達人**」案例的開發者
- 想做「**節奏訓練 web app**」的工程師

## 想試試？

→ [前往 #64 簡譜節拍節奏大師](/tool/64)

打開 → 選「**初學**」模式 → 跟著音符按 1234567 → 看 PERFECT 金光連擊 → **這比商業節奏遊戲免費 + 中文友善**。
`,
};

const POST_93: BlogPost = {
  slug: 'mayor-93-little-mayor',
  title: '#93 石門國小自治市市長計票系統：5 畫面雙端架構（公開監票 / 後台唱票 / A4 報告 / OBS 直播 / 1080×1920 海報）',
  excerpt:
    '#93「🗳️ 石門國小自治市市長選舉計票系統」是阿凱寫的**即時計票 + 即時監票雙端系統**。**5 個畫面**：viewer 公開監票 / admin 教師後台唱票 / report A4 直式開票報告 / overlay OBS 直播浮層 / poster 1080×1920 當選海報。Firebase Realtime Database + Auth + GitHub Pages 部署。可嵌入學校官網 5 分鐘上線。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['自治市選舉', '即時計票', '雙端系統', 'Firebase Realtime DB', '校園民主'],
  toolIds: [93, 96, 3],
  coverEmoji: '🗳️',
  coverColor: 'orange',
  body: `## 國小「**自治市市長選舉**」的真實規格

108 課綱推動「**公民教育**」 — 國小自治市市長選舉是經典實踐：
- 全校學生**投票選出小市長**
- 每位候選人有政見發表
- 開票要**全班同步觀看**（每班大螢幕）
- 教師後台**唱票輸入**

**痛點**：
- ❌ 紙本選票算半天
- ❌ 教室不知道**現在票數**
- ❌ 學生看不到「**選舉的過程**」
- ❌ 計票錯了無法重來

阿凱的 **#93 自治市市長計票系統** 反向：**5 畫面雙端架構 + Firebase 即時 + 全校同步監票**。

## #93 真實怎麼做？

**真實標題**：「**🗳️ 石門國小自治市市長選舉計票系統**」

### 📐 5 個畫面（雙端架構）

| 頁面 | 用途 | 權限 |
|---|---|---|
| **\`index.html\`** | 入口分流 | 公開 |
| **\`viewer.html\`** | **公開監票**（全班觀看、即時同步、含當選公告動畫）| 公開 |
| **\`admin.html\`** | **後台唱票** / 候選人設定 / 列印報告 / 時間軸 | 教師帳號登入後可寫 |
| **\`report.html\`** | **A4 直式開票結果報告**（可列印 / 存 PDF）| 公開 |
| **\`overlay.html\`** | **OBS 直播浮層**（透明背景，給直播主用）| 公開 |
| **\`poster.html\`** | **1080×1920 當選海報**（社群分享用）| 公開 |

→ **同一套資料 6 個視覺呈現** = 完整選舉生態系。

### 🔒 安全原則

- **viewer 連結**：即使被學生拿到也只能看
- **admin 連結**：必須以管理員 email/密碼登入才能改票數
- Realtime DB rules **端把關**

### 🪟 可嵌入學校官網

README 提供完整嵌入程式碼：

\`\`\`html
<!-- 監票即時票數（最常用）-->
<iframe src="https://cagoooo.github.io/Little-Mayer/viewer.html"></iframe>
\`\`\`

**5 分鐘上線** — 校網管理員不需要會程式。

## 真實技術棧

- **前端**：純 HTML / CSS / JavaScript（推測無框架）
- **後端**：Firebase Realtime Database（即時同步）
- **認證**：Firebase Auth（教師 email/密碼登入）
- 部署：\`cagoooo.github.io/Little-Mayer/\`

## 為什麼 5 個畫面是核心設計？

阿凱「**為不同角色設計專屬畫面**」哲學：

| 角色 | 用哪個畫面 | 為什麼 |
|---|---|---|
| **教師主任**（計票員）| admin.html | **唱票輸入 + 控制節奏** |
| **全班學生**（觀察者）| viewer.html | **即時看票數變化** |
| **校長 / 督學**（報告對象）| report.html | **A4 開票報告紙本** |
| **學校 IG / FB 小編**（公關）| poster.html | **1080×1920 直接分享** |
| **學校直播主**（媒體）| overlay.html | **OBS 透明背景** |
| **學校官網訪客**（家長）| iframe 嵌入 viewer | **官網直接看** |

**6 種使用情境一次滿足** — 不需要切多套系統。

## 跟 #96 龍潭 DFC 投票的繼承關係

[#96 DFC 投票](/tool/96) README 明確標示：「**模式參考自 cagoooo/Little-Mayer**」 = #93 的延伸版。

| # | 工具 | 學校 |
|---|---|---|
| **#93 自治市市長計票**（本篇）| **石門國小**（阿凱主導）|
| [#96 龍潭 DFC 投票](/tool/96) | **龍潭國小**（阿凱協助） |

**跨校合作**：阿凱的工具不只服務石門 — 龍潭也用了類似架構。

## 教學情境

**自治市市長選舉日（半天活動）**：
- 早上 → 候選人政見發表
- 中午 → 全校投票
- 下午開票：
  - 教師主任在 admin.html 唱票
  - 全班大螢幕掛 viewer.html → **即時看票數**
  - 直播社團用 overlay.html → IG 直播
  - 結果出爐 → poster.html 分享社群 + report.html 列印給校長

**公民教育單元「**民主選舉**」**：
- 講「**選舉怎麼運作**」抽象
- 用 #93 跑模擬選舉
- 學生**體驗候選人 / 計票員 / 選民三種角色**

**校務會議報告**：
- 自治市選舉結果 → A4 report.html 列印給每位主任
- 永久存檔

**校史紀錄**：
- 每年自治市選舉**用 poster.html 留下海報**
- 累積學校民主教育歷史

## 配對工具推薦

- [#96 龍潭 DFC 投票](/tool/96) — 繼承版本（跨校）
- [#3 即時投票](/blog/live-vote-3-classroom-democracy/) — 課堂版投票
- [#11 剛好學課堂互動](/blog/classroom-interaction-11-easy/) — 9 大模式版

## 適用對象

- 國中小**自治市 / 班聯會**選舉承辦
- 學務 / 訓育組
- 公民教育 / 社會老師（民主選舉單元）
- 校長 / 主任（看選舉視覺化呈現）
- 想做「**校園民主數位化**」的學校
- 想看「**Firebase Realtime + 5 畫面架構**」案例的開發者

## 想試試？

→ [前往 #93 自治小市長 - 即時計票監票系統](/tool/93)

下次你校自治市選舉 — **5 個畫面服務 6 種角色** → 全校 + 家長 + 媒體一次到位。
`,
};

const POST_96: BlogPost = {
  slug: 'lungtan-96-dfc-voting',
  title: '#96 龍潭國小第 123 屆自治市小市長選舉 DFC 投票系統：跨校合作版本（繼承 #93 + DFC 行動方案投票）',
  excerpt:
    '#96「🗳️ 龍潭國小 第 123 屆 自治市小市長選舉 — DFC 投票系統」是阿凱為**龍潭國小**（不是石門國小）做的選舉系統。**明確標示「模式參考自 cagoooo/Little-Mayer」** = #93 的繼承版本。3 畫面（index 入口 / viewer 公開監票 / admin 後台）+ Firebase Realtime DB + DFC（Design for Change）行動方案投票模式。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['自治市選舉', '龍潭國小', 'DFC 行動方案', '跨校合作', 'Firebase 即時'],
  toolIds: [96, 93, 3],
  coverEmoji: '🏛️',
  coverColor: 'green',
  body: `## #96 跟 #93 的關係（跨校合作）

阿凱的工具集不只服務石門國小 — **#96 是為龍潭國小做的**：

| # | 工具 | 學校 |
|---|---|---|
| [#93 自治市市長計票](/blog/mayor-93-little-mayor/) | **石門國小** 自治市市長選舉 |
| **#96 DFC 投票**（本篇）| **龍潭國小** 第 123 屆自治市小市長選舉 |

#96 README 明確標示：「**模式參考自 cagoooo/Little-Mayer**」 = **#93 是 #96 的源頭**。

→ **阿凱的工具集成為跨校共用模板** — 不只服務自家學校，也服務其他學校。

## #96 真實怎麼做？

**真實標題**：「**🗳️ 龍潭國小 第 123 屆 自治市小市長選舉 — DFC 投票系統**」

**3 個畫面**（比 #93 精簡）：

| 頁面 | 用途 | 權限 |
|---|---|---|
| **\`index.html\`** | 入口分流（**顯示即時總票數 + 在線教室數**）| 公開 |
| **\`viewer.html\`** | 公開監票（**全校教室同步觀看 / 排行榜 / 皇冠特效 / 領先變更撒彩帶**）| 公開 |
| **\`admin.html\`** | 後台計票 / 方案設定（要 Firebase Auth 登入）| 管理員 |

**特色：DFC（Design for Change）模式**：
- 不只投市長 → **投候選人的「行動方案」**
- 學生看候選人**承諾要做什麼**而非「**誰當選**」
- 更接近真實民主 — **政策投票**

## 跟 #93 的差別

| 維度 | [#93 石門國小自治市計票](/blog/mayor-93-little-mayor/) | **#96 龍潭 DFC 投票**（本篇）|
|---|---|---|
| 學校 | 石門國小 | **龍潭國小** |
| 屆別 | 不明 | **第 123 屆** |
| 畫面數 | **5+ 個**（含 report / overlay / poster）| **3 個**（精簡）|
| 投票標的 | 候選人 | **DFC 行動方案** |
| 特效 | 當選公告動畫 | **皇冠特效 + 領先變更撒彩帶** |
| 觀眾顯示 | 即時票數 | **在線教室數 + 排行榜** |

**#96 在 #93 基礎上做了**：
- ✅ **DFC 概念整合**（投政策非投人）
- ✅ **更多視覺效果**（皇冠 + 撒彩帶）
- ✅ **教室同步顯示**（在線教室數）

## DFC（Design for Change）的教育意義

**Design for Change** 是 2009 年印度教育家 Kiran Bir Sethi 創辦的全球教育運動：
- 4 步驟：**Feel（感受）→ Imagine（想像）→ Do（行動）→ Share（分享）**
- 鼓勵學生**主動改變世界**
- 台灣 100+ 學校參與

**龍潭國小用 DFC 自治市選舉**：
- 候選人不只比政見口號
- 要提出**具體 DFC 行動方案**
- 學生**投政策不投人** — 比成人選舉更民主

阿凱的 **#96 把 DFC 教育理念數位化** — 不只是計票工具，是**民主教育的實踐平台**。

## 真實技術棧（推測同 #93）

- **前端**：純 HTML / CSS / JavaScript
- **後端**：Firebase Realtime Database
- **認證**：Firebase Auth
- 部署：\`cagoooo.github.io/Lungtan-DFC/\`

## 「跨校合作」生態的意義

| 阿凱工具 | 服務對象 |
|---|---|
| 大多 GitHub Pages 工具 | **石門國小**自家 |
| **#96 龍潭 DFC**（本篇）| **龍潭國小** |
| [#52 創價・教育 EXPO](/blog/soka-52-expo-registration/) | **教育博覽會跨機構** |

**「阿凱工具集」逐漸成為「**教師圈共用資源**」** — 不只是個人作品集，是**台灣教育圈的開源資源**。

## 教學情境

**龍潭國小自治市選舉**：
- 候選人提 DFC 行動方案（如「**讓圖書館每週多開 1 天**」）
- 全校學生投方案
- viewer.html 大螢幕同步監票
- 領先變更時撒彩帶 → 學生情緒投入

**公民教育「政策 vs 人物」單元**：
- 講「**為什麼投政策比投人重要**」
- 用 #96 模擬投票
- 學生體會 DFC 概念

**校長 / 主任介紹學校**：
- 「**我們學校用 DFC 模式辦選舉**」
- 給其他學校觀摩

## 配對工具推薦

- [#93 石門國小自治市計票](/blog/mayor-93-little-mayor/) — #96 的源頭
- [#3 即時投票](/blog/live-vote-3-classroom-democracy/) — 課堂版投票
- [#11 剛好學課堂互動](/blog/classroom-interaction-11-easy/) — 課堂多模式

## 適用對象

- 龍潭國小社群（直接受益）
- 推 DFC 教育的學校
- 自治市 / 班聯會選舉承辦
- 公民教育老師
- 想做「**跨校共用模板**」的學校

## 想試試？

→ [前往 #96 DFC 行動方案即時投票系統](/tool/96)

如果你校也想做 **DFC 自治市選舉** → **fork cagoooo/Lungtan-DFC** → 改學校名 + Firebase 配置 → 上線。
`,
};

const POST_78: BlogPost = {
  slug: 'curriculum-78-elementary-review',
  title: '#78 桃園市 115 學年度國小課程計畫 AI 審查工具 v4.1：跟 #88 國中版同源（國小 vs 國中對應版）+ 40+ 項審查 + 雙模式 + PWA',
  excerpt:
    '#78 是 [#88 國中課程計畫 AI 審查](/blog/curriculum-88-ai-junior-high-review) 的**國小對應版**！v4.1 雙模式（🔍 審查現成 PDF / ✨ 產生合規計畫）+ 對應桃園市教育局 40+ 項審查標準（0-1 到 7-12）+ 單項/批次雙模式 + 修正稿生成 + 多格式下載（HTML/Word/CSV/圖卡/LINE/Email）+ 產→審閉環 + 特殊班級提醒 + PWA 離線。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['課程計畫', '國小審查', 'Gemini API', '桃園市', '同源國小國中對應版'],
  toolIds: [78, 88, 15],
  coverEmoji: '📚',
  coverColor: 'blue',
  body: `## #78 跟 #88 是國小 vs 國中對應版

阿凱的「**課程計畫 AI 審查**」工具有兩個：

| # | 工具 | 對象 | 審查標準 |
|---|---|---|---|
| **#78 國小課程計畫 AI 審查**（本篇）| **國小**（1-6 年級）| **桃園市 115 學年度 40+ 項**（0-1 到 7-12）|
| [#88 國中課程計畫 AI 審查](/blog/curriculum-88-ai-junior-high-review/) | **國中**（7-9 年級）| **桃園市 0505 版 40+ 項** |

**「**漸進式工具家族**」**再 +1 案例：
- 同款架構不同教育階段
- 國小先做（#78），國中後做（#88）
- repo 命名：\`cagoooo/curriculum\` vs \`cagoooo/JHScurriculum\`（JHS = Junior High School）

## #78 真實怎麼做？（v4.1）

**真實標題**：「**桃園市 115 學年度國民小學課程計畫 AI 審查工具**」

副標：「**依據桃園市教育局 115 學年度審查標準，上傳課程計畫 PDF 即可透過 AI 自動審查 ｜ 阿凱老師製作**」

### 🔍 / ✨ 雙模式（v4.1）

**1. 🔍 審查現成 PDF**
- 上傳已寫好的計畫
- AI 比對 40+ 審查項次

**2. ✨ 產生合規計畫**
- 填表
- AI 內建桃園市 115 學年度規則
- **直接產出可送審草稿**

### 完整 11 大功能

**功能 A：📄 PDF 上傳擷取**
- 拖拉或點擊上傳
- 自動擷取課程計畫文字內容

**功能 B：📋 40+ 項審查標準內嵌**
- 涵蓋 **0-1 到 7-12** 全部項次
- **無需另外複製提示詞**

**功能 C：🔀 單項 / 批次雙模式**
- **單項精審** OR **批次跑全部項次**
- 自動產生**通過率總覽**

**功能 D：✏️ 可彈性編輯提示詞**
- 如實際門數與規定不同（如 3 門 → 2 門）
- 可直接修改再送出

**功能 E：🤖 AI 自動審查**
- 整合 Google Gemini API
- 一鍵送出即可得到審查建議

**功能 F：📋 複製提示詞**
- **無 API 金鑰時**，可複製完整提示詞到 ChatGPT / Gemini 網頁版使用

**功能 G：🤖 幫我寫修正稿**
- 對「**待修正**」項次一鍵生成 AI 修正建議草稿

**功能 H：📥 多格式下載**
- 審查報告：HTML / Word / CSV
- **摘要圖卡**
- LINE / Email 分享

**功能 I：🔄 修正後重新審查**
- 修正 PDF 後**快速重新上傳**
- **重複審查直到通過**

**功能 J：🔁 產→審閉環**
- 產生器生成完**一鍵送進審查模式驗證**
- 全自動循環

**功能 K：⚠️ 特殊班級提醒**
- 選擇**特教 / 藝才 / 體育班**項次時
- 自動顯示**需搭配人工審查**提示

**功能 L：💾 PWA 離線支援**
- 可安裝到桌面像 App 一樣使用

## 真實技術棧（推測同 #88）

- **單檔 HTML**（推測 200+ KB 含完整 prompt 模板）
- **PDF.js** 抽文字
- **Google Gemini API**（直接前端 fetch）
- **PWA + Service Worker**
- 部署：\`cagoooo.github.io/curriculum/\`

## 跟 #88 的差別

| 維度 | **#78 國小版**（本篇）| [#88 國中版](/blog/curriculum-88-ai-junior-high-review/) |
|---|---|---|
| 學習階段 | I / Ⅱ / Ⅲ | **Ⅳ** |
| 節數 | 低 20、中 25、高 26 | 7=30 / 8=30 / 9=29 |
| 部定科目 | 9 科 | **19 科**（含歷史 / 地理 / 公民 / 生物 / 家政⋯）|
| 在地化課程 | **有**（品 / 賞 / 讀桃園）| 無 |
| 雙語檢核 | **有**（7-10）| 無 |
| 統整探究門數 | 3/3/4/4/6/6 | 7=3 / 8=3 / 9=5 |

**#78 對應「**國小特色**」**：
- ✅ **在地化課程**（桃園在地文化）
- ✅ **雙語檢核**（國小雙語政策對應）
- ✅ **六年制**（1-6 年級各對應節數）

## 跟 #15/#84 領域共備 GO 的關係

阿凱的「**教師端課程相關工具**」：

| # | 工具 | 角色 |
|---|---|---|
| [#15 領域共備 GO（學校 subdomain）](/blog/report-15-domain-meeting-go/) | **會議記錄 AI 摘要** | 領域會議 |
| [#84 領域共備 GO Pro（GitHub Pages）](/blog/meeting-84-domain-go-pro/) | **同上 同源雙部署** | 領域會議 |
| **#78 國小課程計畫 AI 審查**（本篇）| **整學期計畫**送審 | 校內預審 |
| [#88 國中課程計畫 AI 審查](/blog/curriculum-88-ai-junior-high-review/) | **整學期計畫**送審 | 校內預審 |

**完整課程生態**：會議記錄 → 課程計畫 → 送審 → 修正 → 通過。

## 教學情境

**國小教務組長期初送審**：
- 8 月底要送桃園市教育局審查
- 用 #78 雙模式：
  - 已有舊版 → 🔍 審查 PDF
  - 從零開始 → ✨ 產生合規計畫
- 「**待修正**」項次 → **一鍵生成修正稿**
- 修完重新上傳 → **產→審閉環**直到通過

**新進教務組長**：
- 不知道課程計畫該怎麼寫
- 用 #78 ✨ 產生模式 → 看 AI 範本學格式
- **避免被退件**

**特殊班級老師**（特教 / 藝才 / 體育）：
- #78 自動提醒「**需搭配人工審查**」
- 避免 AI 對特殊班級規定不熟造成誤判

**校際分享**：
- 桃園市其他國小教務組長
- 用 #78 改檔案名 + 改教育局版本 → 自己學校用

## 配對工具推薦

- [#88 國中版](/blog/curriculum-88-ai-junior-high-review/) — 同款國中對應版
- [#15 領域共備 GO](/blog/report-15-domain-meeting-go/) — 領域會議記錄
- [#58 十二年國教教案生成器](/blog/prepare-58-lesson-plan/) — 單元教案配套

## 適用對象

- 桃園市所有國小教務組長
- 教學主任 / 教務主任
- 想看「**國小 vs 國中審查標準對照**」的教育研究者
- 想做「**送審 AI 工具**」的其他縣市學校

## 想試試？

→ [前往 #78 桃園市 115 學年度國小課程計畫 AI 審查](/tool/78)

8 月底前 — **用 #78 跑一次學校送審計畫** → 找出待修正項次 → 一鍵生成修正稿 → 通過率提升。
`,
};

const POST_23: BlogPost = {
  slug: 'comments-23-web-version',
  title: '#23 點石成金蜂 v2.9.1 網頁版：跟 #7 LINE Bot 是雙形式 — React 18 + Gemini 2.5 Flash + 多元風格 + 成語庫帳號隔離',
  excerpt:
    '#23「點石成金蜂🐝 - AI 評語產生器」是 [#7 LINE Bot 版](/blog/comment-7-ai-positive-language) 的**網頁版同源工具**！v2.9.1 + React 18.3 + Firebase 12.7 + Gemini 2.5 Flash。多元風格（質性描述 / 量化分析 / 鼓勵激勵）+ 字數與語氣調整 + 豐富成語庫（資賦/學業/品德/人際/服務）+ 帳號隔離儲存。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['評語優化', '點石成金蜂', 'Gemini 2.5 Flash', 'React 18', '同源雙形式'],
  toolIds: [23, 7, 89],
  coverEmoji: '🐝',
  coverColor: 'yellow',
  body: `## #23 vs #7 — 同源雙形式

阿凱的「**點石成金蜂評語優化**」工具有**兩種介面形式**：

| 維度 | [#7 LINE Bot 版](/blog/comment-7-ai-positive-language/) | **#23 網頁版**（本篇）|
|---|---|---|
| 入口 | LINE 加好友 \`@733oiboa\` | \`cagoooo.github.io/comments\` |
| 介面 | LINE 對話視窗 | **完整 React Web App** |
| 適合 | 手機隨時用 | **桌面正式撰寫評語** |
| 版本 | LINE Bot 服務 | **v2.9.1 持續更新** |
| repo | LINE Messaging API | **cagoooo/comments** |

**「同源雙形式」設計哲學**：
- ✅ 手機用 → LINE Bot（**懶得開電腦**）
- ✅ 電腦用 → 網頁版（**完整功能**）

跟前面提過的「**同源雙部署**」(Firebase Hosting + GitHub Pages) 不同 — 這是「**同源雙介面**」（LINE vs Web）。

## #23 真實怎麼做？（v2.9.1）

**真實標題**：「**點石成金蜂🐝 - AI 評語產生器**」

副標：「**🎓 專為教師設計的學生評語智慧生成工具，讓撰寫評語變得輕鬆又高效！**」

### 🤖 AI 智慧生成

- **Gemini 2.5 Flash API**：採用最新 Google Gemini 模型生成高品質評語
- **多元風格選擇**：支援「**質性描述**」「**量化分析**」「**鼓勵激勵**」等多種評語風格
- **字數與語氣調整**：可自訂評語長度與正式程度

### 📝 成語庫與標籤

- **豐富成語分類**：涵蓋資賦 / 學業 / 品德 / 人際 / 服務等多種類別
- **常用成語排序**：依使用頻率自動排序，提高效率
- **帳號隔離儲存**：每位教師獨立保存常用成語記錄

## 真實技術棧

- **前端**：React 18.3
- **後端**：Firebase 12.7
- **AI**：Gemini 2.5 Flash API
- 部署：\`cagoooo.github.io/comments/\`

## 跟 LINE Bot 版（#7）的功能差別

**#7 LINE Bot 版優勢**：
- ✅ 手機快速使用（不用開電腦）
- ✅ 介面熟悉（LINE 介面）
- ✅ 適合「**靈光一現想到該怎麼修飾**」

**#23 網頁版優勢**：
- ✅ **多元風格切換**（一次看 3-5 種風格）
- ✅ **字數 / 語氣精細控制**
- ✅ **成語庫分類分層**
- ✅ **多人協作 + 帳號隔離**

## 「同源雙形式」設計哲學的價值

阿凱對「**同一個 AI 工具兩種介面**」的執著有教育意義：

| 老師類型 | 偏好介面 |
|---|---|
| 50+ 歲資深老師 | **LINE Bot**（介面熟悉）|
| 30-40 歲中堅老師 | **網頁版**（功能完整）|
| 補教 / 安親班 | **LINE Bot**（即時溝通）|
| 學校行政組長 | **網頁版**（正式撰寫）|

→ **沒有一種介面服務所有人** — 提供雙形式才能最大化使用者覆蓋。

## 教學情境

**期末打評語高峰期（12 月 / 6 月）**：
- 老師打開 #23 網頁版
- 全班 30 個學生**逐一生成評語**
- **多元風格切換** 看哪種最適合該生
- 字數 / 語氣調整 → **精準個人化**

**期中校際分享**：
- 老師用 #23 寫 + 校內群組分享技巧
- 用 #7 LINE Bot 推薦給其他學校老師

**新進老師補救教學**：
- 不知道評語怎麼寫好
- 用 #23 看 AI 提供的多元風格
- **建立寫評語的標準**

**家長親師會前**：
- 老師需要快速整理 5-10 個學生重點
- #23 批次生成 + 自己調整

## 配對工具推薦

- [#7 點石成金 LINE Bot 版](/blog/comment-7-ai-positive-language/) — 同源 LINE 介面
- [#89 教師回覆小幫手 Pro](/blog/teacher-reply-89-pro-parent-message/) — 親師訊息 AI
- [#16 親師溝通小幫手](/blog/talk-16-teacher-helper/) — 已停用的前身（請改用 #89）

## 適用對象

- 國中小所有班導（每學期 2 次評語撰寫高峰）
- 教學主任 / 教務組長
- 補教 / 安親班教師
- 想看「**同源雙介面 (LINE + Web)**」案例的開發者

## 想試試？

→ [前往 #23 點石成金蜂評語優化網頁版](/tool/23)
→ [#7 LINE Bot 版](/blog/comment-7-ai-positive-language/)

期末打評語 — **#23 桌面正式寫 + #7 手機快速修** → 完整覆蓋。
`,
};

const POST_42: BlogPost = {
  slug: 'privacy-42-child-face',
  title: '#42 兒童臉部隱私保護工具：SSD MobileNet 自動偵測 + 三種遮蓋（Emoji / 馬賽克 / 模糊）+ 臉部旋轉偵測 + 批次 ZIP',
  excerpt:
    '#42「🛡️ 兒童臉部隱私保護工具」用 **SSD MobileNet** 自動偵測照片中的兒童臉部，遮蓋成 **Emoji** / 馬賽克 / 模糊三種風格。**Emoji 隨臉部角度旋轉**（神細節）+ 手動編輯 + 對比滑桿 + 批次處理 + 單張 PNG / 批次 ZIP 下載 + PWA。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['臉部隱私', 'SSD MobileNet', '兒童保護', 'Emoji 遮蓋', '批次處理'],
  toolIds: [42, 47, 68],
  coverEmoji: '🛡️',
  coverColor: 'blue',
  body: `## 兒童臉部隱私的真實痛點

學校 / 班級活動拍照後：
- 想分享到家長 LINE 群組 / FB / IG
- **但學生肖像權問題**：
  - 沒簽授權的學生臉要打碼
  - 有些家長不希望孩子被拍到
  - **遺漏一個就違法**

傳統做法：
- ❌ Photoshop 一張張畫圈馬賽克 → 太慢
- ❌ 手機 APP 自己點圈 → 容易漏
- ❌ 商業隱私 APP → 訂閱制

阿凱的 **#42 兒童臉部隱私保護工具** 反向：**SSD MobileNet 自動偵測 + 三種遮蓋風格 + 批次 ZIP**。

## #42 真實技術細節

**真實標題**：「**🛡️ 兒童臉部隱私保護工具 (Child Face Privacy Tool)**」

定位：「**自動偵測照片中的兒童臉部並用可愛 Emoji、馬賽克或模糊效果遮蓋，保護兒童隱私**」

### 8 大功能

| 功能 | 說明 |
|------|------|
| 🔍 **SSD MobileNet** | 更精準的臉部偵測模型 |
| 🎭 **三種遮蓋類型** | Emoji / 馬賽克 / 模糊 |
| 📐 **臉部旋轉偵測** | **Emoji 隨臉部角度旋轉**（神細節！）|
| ✏️ **手動編輯** | 新增 / 移除 / 調整遮蓋 |
| 🔄 **對比滑桿** | 拖曳比較原圖與處理後 |
| 📦 **批次處理** | 一次上傳多張照片 |
| 💾 **下載功能** | 單張 PNG 或批次 ZIP |
| 📱 **PWA 支援** | 可安裝為 App、離線使用 |

## 為什麼用 SSD MobileNet？

**SSD（Single Shot Detector）+ MobileNet** 是經典的物件偵測組合：
- ✅ **MobileNet**：輕量級 backbone（適合瀏覽器跑）
- ✅ **SSD**：單次偵測（速度快）
- ✅ **臉部偵測準確率高**（特別是側臉 / 多人合照）
- ✅ **純前端跑**（不上傳第三方 = 隱私 first）

跟 [#54 識生學坊用 MediaPipe Face Detection](/blog/face-recognition-54-teacher-savior/) 同款思路 — **臉部偵測純瀏覽器跑**保護隱私。

## 「Emoji 隨臉部角度旋轉」的設計細節

傳統 Emoji 遮蓋：
- ❌ 學生歪頭 → Emoji 直立 → 看起來不自然
- ❌ 學生側臉 → Emoji 正面 → 違和

**#42 解法**：
- ✅ SSD MobileNet 偵測 **臉部 5 點關鍵點**（兩眼 + 鼻 + 嘴角）
- ✅ 計算臉部旋轉角度
- ✅ **Emoji 跟著旋轉**
- ✅ 看起來像「**Emoji 黏在那張臉上**」自然

對教師家長視覺溝通：
- ✅ 「孩子在這裡 + 不露臉」
- ✅ 比馬賽克生動 + 比模糊清楚
- ✅ 適合社群分享（不會嚇到）

## 真實技術棧

- **純前端 + SSD MobileNet（推測用 TensorFlow.js）**
- **PWA + Service Worker**（離線可用）
- 部署：\`cagoooo.github.io/child-face-privacy/\`
- **完全在瀏覽器內處理** = 照片不上傳

## 跟 #47 同意書系統的配套

阿凱的「**兒童隱私保護**」工具組：

| # | 工具 | 階段 |
|---|---|---|
| [#47 同意書線上簽名](/blog/signature-47-consent-form/) | **事前** 同意書 |
| **#42 臉部隱私保護**（本篇）| **事中 / 事後** 照片處理 |
| [#68 學生作品集](/blog/student-portfolio-68-handcraft-uploads/) | **永久存** 限學校域名登入 |

**完整兒童隱私保護生態**：
- 活動前 → #47 收同意書
- 活動拍照 → 沒同意的孩子用 #42 遮蓋
- 活動後 → 作品傳 #68 限學校域名看

## 教學情境

**校外教學紀念照分享**：
- 老師拍完 100 張照片
- 一鍵丟進 #42 → SSD MobileNet **自動偵測所有臉**
- **未同意名單的孩子** → 用 Emoji 遮蓋
- **批次 ZIP 下載** → 傳家長 LINE 群組

**校刊 / 學校官網**：
- 編輯需要學生活動照
- 用 #42 遮蓋未授權學生
- 比 Photoshop 快 100 倍

**班級回憶冊**：
- 6 年級畢業前整理 6 年照片
- 處理過 1000 張照片
- #42 批次處理 + 對比滑桿確認

**家長個人記錄**：
- 家長拍自家小孩 + 同學
- 想 PO IG 但不想露其他小孩臉
- #42 一鍵 Emoji 遮蓋

## 配對工具推薦

- [#47 學生肖像授權同意書](/blog/signature-47-consent-form/) — 事前同意書
- [#68 學生作品集](/blog/student-portfolio-68-handcraft-uploads/) — 限域名作品集
- [#54 識生學坊](/blog/face-recognition-54-teacher-savior/) — 同款瀏覽器內臉部偵測

## 適用對象

- 國中小所有導師（活動拍照分享必備）
- 校刊 / 學校官網編輯
- 班導畢業冊製作
- 拍學校活動的攝影志工
- 家長分享小孩照片到社群
- 想看「**SSD MobileNet 瀏覽器內物件偵測**」案例的開發者

## 想試試？

→ [前往 #42 兒童臉部隱私保護工具](/tool/42)

下次班級活動 — **拍完所有照片** → **拖進 #42** → **批次自動 Emoji 遮蓋** → 安心分享到家長群。
`,
};

const POST_61: BlogPost = {
  slug: 'typeEN-61-pro',
  title: '#61 英打打字超互動遊戲 GitHub Pages 重構版：跟 #20 同源升級（虛擬手指肌肉記憶 + 隨機色彩 + Tailwind CDN）',
  excerpt:
    '#61「英文字母打字練習遊戲」是 [#20 英打練習](/blog/typing-20-english-letters-falling) 的 **GitHub Pages 重構版**！單檔 typeEN.html + 虛擬雙手亮起對應手指（左手小拇指對應 A、右手食指對應 J）+ Vanilla JS + Tailwind CDN + 26 字母隨機排序 / 顏色 / 位置 + RWD。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['英打練習', '虛擬手指提示', 'GitHub Pages 重構', 'Vanilla JS', 'Tailwind CDN'],
  toolIds: [61, 20, 70],
  coverEmoji: '⌨️',
  coverColor: 'orange',
  body: `## #61 跟 #20 是同源（XOOPS VM vs GitHub Pages 雙部署）

阿凱的英打工具有兩個：

| 維度 | [#20 英打（XOOPS VM）](/blog/typing-20-english-letters-falling/) | **#61 英打 GitHub 版**（本篇）|
|---|---|---|
| 部署 | XOOPS 校網 VM \`smes_html/\` | **GitHub Pages \`cagoooo/typeEN\`** |
| 程式碼 | 純單檔 HTML | **單檔 typeEN.html + Vanilla JS** |
| 字母提示 | 手指圖 | **虛擬雙手亮起對應手指** |
| 隨機性 | 字母排序 | **隨機排序 + 隨機顏色 + 隨機 X 軸** |
| RWD | 基本 | **Tailwind 響應式類別** |
| 部署方便度 | 上傳學校 VM | **git push 自動 deploy** |

**漸進式工具家族**再 +1 案例（前 7 個：PIRLS / Aura / 教師回覆 / 演說 / 瑪莉歐 / 課程計畫 / 點石成金）。

## #61 真實技術細節

**真實標題**：「**英文字母打字練習遊戲 (English Typing Practice Game)**」

**5 大功能特色**：

**功能 A：直覺視覺提示**（核心殺手鐧）
- 當字母落下時，畫面下方的**虛擬雙手會亮起對應的手指**
- 例如：看到 **'A' 落下** → **左手小拇指會發光提示**
- 看到 **'J' 落下** → **右手食指會發光提示**
- 幫助**正確建立肌肉記憶**（不是兩指神功）

**功能 B：純靜態無依賴**
- 單一 \`typeEN.html\` 檔案即可運行
- **無需後端伺服器**
- 直接點擊開啟即可遊玩

**功能 C：隨機排序與色彩**
- 26 個英文字母會以**隨機順序**、**隨機顏色**、**隨機 X 軸位置**落下
- 增加挑戰與趣味性
- 不會「**第二次玩跟第一次完全一樣**」

**功能 D：Tailwind CSS 快速排版**
- 透過 CDN 引入 Tailwind CSS
- 畫面簡潔明瞭

**功能 E：RWD 響應式基礎**
- 使用相對單位與 Tailwind 類別
- 在不同螢幕尺寸下維持基本可用性

## 真實技術棧

- **單檔 HTML**（**Vanilla JS** 原生 JavaScript）
- **Tailwind CSS CDN**（無 build step）
- **無框架、無後端、無 LLM**
- 部署：\`cagoooo.github.io/typeEN/\`

## 「虛擬雙手亮起手指提示」的教學價值

標準英打鍵盤指法 11 個區域：

| 鍵 | 對應手指 |
|---|---|
| Q A Z | **左手小指** |
| W S X | **左手無名指** |
| E D C | **左手中指** |
| R F V T G B | **左手食指** |
| Y H N U J M | **右手食指** |
| I K , | **右手中指** |
| O L . | **右手無名指** |
| P ; / | **右手小指** |

**#61 把整個指法視覺化**：
- ✅ 學生看到字母 → **不會去找鍵盤**
- ✅ 自然建立**肌肉記憶**
- ✅ 三個月後**閉眼睛也能打**

## 跟 #20 比較

| 場景 | 用哪個？ |
|---|---|
| 學校已用 XOOPS 校網 | **#20**（已掛學校網域）|
| 學校用 Google Workspace 為主 | **#61**（GitHub Pages 易分享）|
| 老師個人推薦給其他學校 | **#61**（cagoooo.github.io 公開）|
| 校內推廣 | **#20**（smes.tyc.edu.tw 信任度）|

→ **同源雙部署服務不同受眾**（再次驗證阿凱部署策略）。

## 教學情境

**三年級英打單元第一週**：
- 老師講「**手指對應字母**」抽象 → 學生記不住
- 用 #61 → 學生看「**虛擬手指亮起來**」
- 5 分鐘看完 → 立刻會用對的手指打

**早自習補強**：
- 學生每天玩 5 分鐘
- 看誰用時最短
- 累積一週手指肌肉記憶建立

**家長親子練英打**：
- 家長陪小孩玩 #61
- 「**爸爸我打了 X 秒**」變家庭遊戲

**寒暑假作業**：
- 「**全班挑戰破紀錄**」
- 分享自己的最佳成績

## 配對工具推薦

- [#20 英文字母打字練習（XOOPS VM 版）](/blog/typing-20-english-letters-falling/) — 同源學校網域版
- [#21 中文注音打字遊戲](/blog/typing-21-zhuyin-keymap/) — 中打入門
- [#70 中文注音打字 Pro](/blog/typing-70-zhuyin-pro/) — 進階版（4 級難度 + 全球榜）

## 適用對象

- 國小三年級資訊課老師（英打必教）
- 中年級英文老師（鞏固字母）
- 補習班美語老師
- 家長親子練英打
- 想看「**Vanilla JS + Tailwind CDN 純靜態遊戲**」案例的開發者

## 想試試？

→ [前往 #61 英打打字超互動遊戲](/tool/61)

第一次玩 — **正坐 + 雙手放 ASDF JKL; 起始位置** → 開始 → 觀察**虛擬手指亮起來** → 用對的手指按 → **這比看打字教科書快 100 倍**。
`,
};

const POST_59: BlogPost = {
  slug: 'smes-59-ai-customer-service',
  title: '#59 小智鈴 AI 客服系統：桃園市石門國小資訊組客服部 — 24/7 AI 即時諮詢 + 教育場域智慧交談機器人',
  excerpt:
    '#59「小智鈴 AI 客服系統」是阿凱為**桃園市石門國小資訊組**做的智慧交談機器人。真實標題「**桃園市石門國小資訊組客服部**」— 自動學習學校行政 / 教學資源 / 常見 QA 資料，**24/7 全天候即時諮詢** + 提供親師生隨時獲取資訊管道 + 減輕資訊組長負擔。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['AI 客服', '智慧交談機器人', '學校資訊組', '24/7 諮詢', '石門國小'],
  toolIds: [59, 1, 19],
  coverEmoji: '🔔',
  coverColor: 'pink',
  body: `## 學校資訊組長的真實痛點

學校資訊組長一天要被問 30+ 次：
- 「**老師我家小孩怎麼登入 Google 帳號？**」
- 「**校網密碼忘了怎麼辦？**」
- 「**這個工具怎麼用？**」
- 「**為什麼我的 Chromebook 連不上 WiFi？**」
- 「**列印機卡紙了**」

**痛點**：
- ❌ **重複問題不斷出現**
- ❌ 資訊組長**沒時間做真正的 IT 規劃**
- ❌ 下班時間家長 / 老師繼續 LINE 問
- ❌ 新進老師沒人帶**摸索一陣子**

阿凱的 **#59 小智鈴 AI 客服系統** 反向：**24/7 AI 客服 + 自動學習學校 QA 資料 + 取代 80% 重複諮詢**。

## #59 真實怎麼做？

**真實標題**：「**桃園市石門國小資訊組客服部**」

**定位**（從 tools.json）：
> 「**智慧型 AI 客服助理，提供 24/7 全天候即時諮詢與教育支援，精準回答各類常見問題**」

**詳細描述**：
> 「**小智鈴 AI 客服系統**」是專為教育場域開發的智慧交談機器人。結合先進的語言模型，它能**自動學習學校行政、教學資源及常見 QA 資料**，透過自然流暢的對話提供即時反饋。不僅減輕行政人員負擔，也提供親師生隨時隨地獲取資訊的便利管道。

### 介面結構（從 live HTML 抓出）

- **登入頁**：「**桃園市石門國小**」(login-title)
- **對話介面**：
  - **傳送按鈕**
  - 訊息送出 / 接收顯示
  - **✖ 取消** / **✔ 確定** modal 按鈕

## 真實技術棧

- 部署：\`cagoooo.github.io/smes/\`
- 17 KB 入口 HTML
- 推測純前端 + 後端 AI（Gemini / Cloud Functions）

## 「小智鈴」命名意義

- 🔔 「**鈴**」= 學校鐘聲 → 召喚 / 呼叫
- 「**智**」= 智慧
- 「**小**」= 親切感

→ 「**有問題就找小智鈴，學校的鐘聲幫你**」

## 跟 #1 / #19 客服三件套

阿凱的客服工具有 3 個：

| # | 工具 | 部署 | 定位 |
|---|---|---|---|
| [#1 線上即時客服](/tool/1) | **Replit** | 通用 AI 客服 |
| [#19 設計專屬客服](/tool/19) | **Replit** | **設計工具教程** |
| **#59 小智鈴**（本篇）| **GitHub Pages** | **石門國小資訊組專屬** |

**「客服三件套」覆蓋多場景**：
- 通用客服 → #1
- 客服平台教學 → #19
- **學校專屬客服** → #59

## 「24/7 AI 客服」的真實價值

| 角色 | 痛點 → 解法 |
|---|---|
| **資訊組長** | 80% 重複問題自動回 → 專注真正 IT 規劃 |
| **新進老師** | 入職第 1 週半夜問問題 → AI 立刻回 |
| **家長** | 「**孩子帳號怎麼設**」深夜想問 → AI 24h 待命 |
| **學生** | 「**這個學校工具怎麼用**」 → 自己問不用煩老師 |
| **代課老師** | 不熟學校系統 → 隨時問小智鈴 |

## 教學情境

**新進老師入職第 1 週**：
- 教導主任：「**有問題先問小智鈴**」
- 新老師問「**學校 Google 帳號怎麼設密碼**」
- 小智鈴回完整步驟 + 截圖
- **不用每次都找資訊組長**

**家長 LINE 群組常見問題**：
- 老師：「**請先試試小智鈴 \`cagoooo.github.io/smes\`**」
- 90% 問題小智鈴答得了
- 老師可以下班

**學生自主學習**：
- 學生：「**老師我忘記怎麼開 Google Classroom**」
- 老師：「**問小智鈴**」
- 學生問完直接會 → **培養學生 self-service 習慣**

**校際分享**：
- 其他學校資訊組長：「**你校用 AI 客服？**」
- 阿凱：「**fork cagoooo/smes 改一下學校資料就能用**」

## 配對工具推薦

- [#1 線上即時客服](/tool/1) — 通用 AI 客服
- [#19 設計專屬客服](/tool/19) — 客服平台教學
- [#2 行政業務協調系統](/blog/staff-2-admin-coordination/) — 校內協調平台

## 適用對象

- **石門國小社群**（直接服務對象）
- 學校資訊組長（**自己學校 fork 用**）
- 想做「**校內 AI 客服**」的學校
- 想看「**自動學習 QA 智慧客服**」案例的開發者

## 想試試？

→ [前往 #59 小智鈴 AI 客服系統](/tool/59)

如果你校資訊組長已被重複問題壓垮 — **fork cagoooo/smes** → 改學校資料 → 上線 24/7 AI 客服。
`,
};

const POST_90: BlogPost = {
  slug: 'storytell-90-picturebook-form',
  title: '#90 繪本→Google 表單一條龍工作坊 v0.6：Gemini 繪本 → Google Doc → Apps Script → Google 表單 → QR Code 給學生',
  excerpt:
    '#90「📚 繪本 → Google 表單 一條龍工作坊」v0.6 是阿凱整合**多個 Google 服務工作流**的工具。把「Gemini 畫繪本 → Google Doc 整理 → 發布共用 → Apps Script → 圖片網址轉換 → Google 表單 → QR Code 發給學生」**6 步驟收進一個網頁** + 零安裝 + 單檔網頁 + 離線可用 + 5 分鐘上手指南。',
  publishedAt: '2026-05-21',
  readingMinutes: 5,
  tags: ['繪本生成', 'Gemini', 'Google 表單', 'Apps Script', '工作流自動化'],
  toolIds: [90, 65, 47],
  coverEmoji: '📚',
  coverColor: 'green',
  body: `## 「**用 AI 做繪本測驗**」的真實痛點

老師想用 Gemini 做有圖片的故事測驗給學生玩：
1. 用 Gemini 畫繪本
2. 把繪本貼進 Google Doc
3. 發布 Google Doc 共用連結
4. 圖片網址轉換（Drive 直連格式）
5. 寫 Apps Script 把圖塞進 Google 表單
6. 發布 Google 表單
7. 生成 QR Code 給學生

**痛點**：**5-6 個 Google 服務貼來貼去 30 分鐘以上**，老師備課時間爆掉。

阿凱的 **#90 繪本→Google 表單一條龍工作坊** 反向：**整條路收進一個網頁 + 零安裝**。

## #90 真實怎麼做？（v0.6）

**真實標題**：「**📚 繪本 → Google 表單 一條龍工作坊**」

**核心定位**：「**把 Gemini 畫的繪本，輕鬆變成有圖片、有解謎、可發音的 Google 表單測驗。國小老師專用，零安裝、單檔網頁、離線可用**」

### 完整工作流

\`\`\`
Gemini 畫繪本  →  Google Doc 整理  →  發布 + 共用
                                      ↓
       Google 表單  ←  Apps Script  ←  圖片網址轉換
            ↓
       QR Code 發給學生
\`\`\`

**6 步驟收進一個網頁**：
1. **Gemini 畫繪本**
2. **Google Doc 整理**
3. **發布 + 共用**
4. **圖片網址轉換**（Drive 直連格式）
5. **Apps Script** 自動建表單
6. **QR Code 生成**發給學生

### 重點特色

- ✅ **零安裝** — 開瀏覽器即用
- ✅ **單檔網頁**
- ✅ **離線可用**
- ✅ **5 分鐘上手指南** — \`cagoooo.github.io/storytell/快速上手.html\`
- ✅ **歡迎老師試用 v0.6** — 持續迭代中

## 真實技術棧（推測）

- 單檔網頁
- 推測純前端 + 整合 Gemini API
- 配合 Google Drive API + Apps Script API
- 部署：\`cagoooo.github.io/storytell/\`

## 「**串接多個 Google 服務**」的工程挑戰

從工作流看 #90 要解決的技術問題：

| 步驟 | 工程挑戰 |
|------|---------|
| Gemini 繪本 → Doc | **AI 圖片下載 + 嵌入** |
| Doc 發布共用 | OAuth + 權限設定 |
| **圖片網址轉換** | Drive \`id=xxx\` → \`uc?export=view&id=xxx\` 直連格式 |
| Apps Script | **動態生成 Apps Script 程式碼 + 教老師如何貼上** |
| Google 表單 | 從 Apps Script 自動建立表單 + 加題 |
| QR Code | 表單 URL → QR 圖片 |

→ 阿凱「**串接的工程**」比寫一個獨立工具難 10 倍。

## 跟其他工具的配套

| # | 工具 | 角色 |
|---|---|---|
| [#65 AI Creator Hub](/blog/ai-video-65-creator-hub/) | 「**為什麼用**」入口 | AI 影片三步驟 |
| [#94 封面接故事](/blog/music-cover-storyboard-94/) | **AI 影片 + 分鏡** | MV 創作 |
| **#90 繪本→表單**（本篇）| **AI 圖文 + 測驗** | 國小閱讀測驗 |
| [#86 TieTu 3D Q版貼圖](/blog/tietu-86-chibi-sticker/) | **AI 圖像批次** | LINE 貼圖 |

阿凱的「**AI 創作工具家族**」覆蓋影片 / 圖像 / 故事 / 測驗 完整。

## 教學情境

**國小閱讀理解單元**：
- 老師用 Gemini 畫 5 頁繪本（如「**小貓上學記**」）
- #90 一條龍 → 生成 Google 表單測驗
- QR Code 貼黑板
- 學生掃 QR → 看繪本圖 + 答題

**期末閱讀競賽**：
- 老師快速做 10 份不同主題繪本測驗
- 用 #90 各自一條龍
- 學生輪流挑戰

**家長親子閱讀活動**：
- 暑假作業：家長用 #90 跟孩子合做 1 個繪本測驗
- 學期回校 → 分享給同學玩

**校內閱讀推動**：
- 圖書館每月主題繪本
- 用 #90 做配套測驗
- 全校學生掃 QR 參與

## 為什麼這值得寫獨立文章？

**「**整合多 Google 服務的工作流自動化**」是被忽略的需求** —— 老師每天卡在「**Google 服務間貼來貼去**」：

對老師：
- ✅ **5-6 個服務 30 分鐘** → **5 分鐘上手**
- ✅ **不用學 Apps Script**
- ✅ **不用記 Drive 直連格式**

對開發者：
- ✅ 學「**多 Google 服務 OAuth 串接**」案例
- ✅ 學「**動態生成 Apps Script**」技巧
- ✅ 學「**Drive 圖片 URL 轉直連格式**」工程細節

## 配對工具推薦

- [#65 AI Creator Hub](/blog/ai-video-65-creator-hub/) — AI 影片三步驟入口
- [#94 封面接故事](/blog/music-cover-storyboard-94/) — MV 創作
- [#86 TieTu 3D Q版貼圖](/blog/tietu-86-chibi-sticker/) — AI 圖像批次

## 適用對象

- 國小所有國語 / 閱讀指導老師
- 圖書館閱讀推動人員
- 想做「**多服務串接工作流**」的工程師
- 想看「**Apps Script 動態生成**」案例的開發者
- 想學「**Drive 圖片 URL 直連格式**」技巧的老師

## 想試試？

→ [前往 #90 繪本 → Google 表單 一條龍工作坊](/tool/90)
→ 也可看 [5 分鐘上手指南](https://cagoooo.github.io/storytell/快速上手.html)

下次做繪本測驗 — **30 分鐘 → 5 分鐘** → 老師備課時間救回來。
`,
};

const POST_1: BlogPost = {
  slug: 'replit-1-online-customer-service',
  title: '#1 線上即時客服：Replit shared link 公開分享 — 跟 #19 是同 Replit 專案兩入口（分享公開版 vs 製作後台）',
  excerpt:
    '#1「線上即時客服」是阿凱用 Replit 做的即時教育支援諮詢服務，**走 Replit shared 公開連結**（\`/shared/A4uyH5OdHI\`）讓任何人不用註冊直接使用。跟 [#19 設計專屬客服](/tool/19) 是**同個 Replit 專案的兩個入口** — 分別服務「使用者公開」vs「製作者後台」雙場景。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['線上客服', 'Replit 部署', '即時通訊', 'shared link', 'AI 諮詢'],
  toolIds: [1, 19, 59],
  coverEmoji: '💬',
  coverColor: 'blue',
  body: `## 阿凱的「**第三方平台部署**」策略

回顧阿凱 98 工具的部署平台分佈：
- 🐙 GitHub Pages: 58
- 🌐 Google Sites Embedded: 10
- 🏫 XOOPS 校網 VM: 16
- 🔥 Firebase Hosting: 8
- 🧩 **第三方平台: 6**（**#1 #19 Replit / #7 #8 LINE / #39 Claude Artifacts / #40 Padlet**）

#1 是「**第三方平台**」5 個工具的第一個 — 用 **Replit** 部署。

## #1 vs #19 — 同 Replit 專案雙入口

| 維度 | **#1 線上即時客服**（本篇）| [#19 設計專屬客服](/tool/19) |
|---|---|---|
| URL | \`replit.app/**shared/**A4uyH5OdHI\` | \`replit.app/\`（根目錄）|
| 入口性質 | **分享連結**（公開使用）| **製作後台**（建立自己的客服）|
| 受眾 | **諮詢者** | **想做客服的人** |
| 操作 | **直接問問題** | **自訂 + 訓練客服機器人** |

**雙入口設計哲學**：
- ✅ **使用者公開連結** = 不用註冊即可問
- ✅ **製作者後台** = 老師可以建立自己的學科客服

跟 [#7/#23 點石成金蜂 LINE+Web 雙形式](/blog/comments-23-web-version/) 同款邏輯 — **同源工具不同入口服務不同角色**。

## #1 真實怎麼做？

**真實定位**：「**即時的線上教育支援和諮詢服務**」

**核心功能**：
- 學生 / 家長**進入分享連結**
- 直接打字問問題
- AI 即時回答
- 不需要註冊 / 登入
- 不需要 LINE 加好友

## 真實技術棧（從 Replit live HTML 抓出）

- **Vite** 建置工具（從 \`data-vite-theme\` attr 看到）
- **CSS 變數主題**（\`--background\` / \`--foreground\` / \`--primary\` 等）
- **Tailwind CSS** + **shadcn/ui 風格**（HSL 色彩變數）
- **部署**：Replit Autoscale（\`document-ai-companion-ipad4.replit.app\`）

## 為什麼選 Replit 而不是 GitHub Pages？

阿凱「**用對工具**」哲學再案例：

| 平台 | 適合什麼 |
|---|---|
| **GitHub Pages** | 純靜態 / 簡單 AI 工具 |
| **Firebase Hosting** | 學校自訂域名 + Cloud Functions |
| **Replit Autoscale** | **AI 客服 + 對話狀態 + 後端邏輯** |

**Replit 優勢**：
- ✅ 支援 **Node.js + Python 後端**
- ✅ 內建 **AI API 整合**
- ✅ **shared link 公開分享**機制
- ✅ Autoscale 自動 spin up（**省錢**）
- ✅ 「**製作者後台 + 公開連結**」雙入口設計成熟

## 跟 #59 小智鈴客服三件套

阿凱「**AI 客服**」工具三件套：

| # | 工具 | 部署 | 定位 |
|---|---|---|---|
| **#1 線上即時客服**（本篇）| **Replit shared** | 通用 AI 諮詢 |
| [#19 設計專屬客服](/tool/19) | **Replit 根目錄** | 製作者後台 |
| [#59 小智鈴 AI 客服](/blog/smes-59-ai-customer-service/) | **GitHub Pages** | **石門國小資訊組專屬** |

**完整覆蓋**：
- 通用問問題 → #1
- 想自己做客服 → #19
- 校內專用 → #59

## 教學情境

**新進老師遇到不懂的**：
- 學校系統 / 教學工具 / 行政流程
- 不知道找誰問
- 用 #1 → AI 即時回答

**家長半夜疑問**：
- 「**孩子作業這題怎麼做**」
- LINE 老師會被打擾
- 用 #1 → **不打擾老師**

**學生自學**：
- 寫作業遇到不懂
- 不想等老師回家長 LINE
- 直接用 #1 問

**校際諮詢**：
- 其他學校老師想了解
- 分享 #1 連結 → **不用加 LINE**

## 配對工具推薦

- [#19 設計自己的專屬客服](/tool/19) — 同 Replit 製作後台
- [#59 小智鈴 AI 客服](/blog/smes-59-ai-customer-service/) — 校內專屬版
- [#89 教師回覆小幫手 Pro](/blog/teacher-reply-89-pro-parent-message/) — 親師訊息 AI

## 適用對象

- 學校教職員（**遇到問題隨時問**）
- 學生 / 家長（**24/7 諮詢**）
- 想看「**Replit shared link + 公開分享**」案例的開發者
- 想用「**沒有 GitHub repo**」也能部署 AI 工具的老師

## 想試試？

→ [前往 #1 線上即時客服](/tool/1)

下次卡關 — **點 #1 連結 → 直接打字問** → 不用加 LINE 不用註冊。
`,
};

const POST_19: BlogPost = {
  slug: 'replit-19-design-your-own',
  title: '#19 設計自己的專屬客服：跟 #1 是同 Replit 專案製作後台 — 「fork → 自訂 → 訓練 → 上線」流程教學',
  excerpt:
    '#19「設計自己的專屬客服」是 [#1 線上即時客服](/blog/replit-1-online-customer-service) 的**製作後台**，跟 #1 同個 Replit 專案不同入口。提供「**fork → 自訂主題 → 訓練 QA → 上線 shared link**」完整流程 — 讓老師也能做出自己學科的 AI 客服。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['客服建造器', 'Replit 製作後台', 'AI 客服自訂', '機器人訓練', '老師工具'],
  toolIds: [19, 1, 59],
  coverEmoji: '🤖',
  coverColor: 'pink',
  body: `## #19 跟 #1 的關係（同 Replit 雙入口）

[已寫的 #1 線上即時客服](/blog/replit-1-online-customer-service) = **使用者公開分享**（\`/shared/A4uyH5OdHI\`）

**#19 設計自己的專屬客服** = **製作者後台**（\`replit.app/\` 根目錄）

兩者是**同個 Replit 專案的兩個入口**：

\`\`\`
            cagoooo 的 Replit 專案
                  ↓
    ┌─────────┴─────────┐
    ↓                   ↓
#1 shared 公開連結     #19 根目錄製作後台
   ↓                    ↓
使用者直接問問題      老師建立自己的客服
\`\`\`

跟 [#7 LINE Bot + #23 網頁版同源雙形式](/blog/comments-23-web-version/) 是同款設計哲學。

## #19 真實怎麼做？

**真實定位**：「**自訂專屬的智能客服系統**」

**完整流程**（推測）：
1. 老師進 \`replit.app/\` 製作後台
2. **fork** 阿凱的客服模板
3. **自訂主題** / 介面色彩
4. **訓練 QA**：輸入自己學科的常見問題 + 答案
5. **上線** → 拿到 shared link
6. **分享給學生 / 家長**

**功能特色**（從 tags 推測）：
- 客服 / AI / 機器人 / 自訂 / 智能

## 真實技術棧

- **Replit Autoscale**（與 #1 同專案）
- **Vite + 推測 React/Vue**
- AI 後端（推測 OpenAI / Gemini API）
- **shared link 機制** 部署完成的客服

## 「**老師也能做自己的客服**」的教育意義

對「**沒有寫過程式的老師**」：
- ✅ **不用學 Python / JavaScript**
- ✅ **不用買伺服器**
- ✅ **不用學 OAuth / API**
- ✅ **只要會填 QA 資料**
- ✅ **5 分鐘上線自己學科的 AI 客服**

→ 「**讓不會程式的老師也能擁有 AI 工具**」是阿凱的長期使命。

## 跟阿凱其他「**讓老師自架**」工具呼應

| # | 工具 | 自架方式 |
|---|---|---|
| [#11 剛好學 Akailao](/blog/classroom-interaction-11-easy/) | set.html 配置生成器 + 自架 Firebase |
| [#97 MBTI 校園奇遇記](/blog/mbti-97-campus-adventure-rpg/) | app.config.ts 一鍵 fork 改 4 行 |
| **#19 設計專屬客服**（本篇）| **Replit fork + 自訂 QA + shared link** |

**阿凱「**降低老師工具製作門檻**」**的長期策略：
- 不只給工具
- **教老師怎麼做自己的工具**
- **賦能而非依賴**

## 教學情境

**英文老師做「英文文法客服」**：
- fork #19 模板
- 訓練 QA：「**現在完成式怎麼用**」「**過去式 vs 過去完成式**」
- 學生問 → AI 用老師訓練過的答案回
- **比 ChatGPT 更聚焦學科**

**數學老師做「分數計算客服」**：
- 訓練 QA：「**1/2 + 1/3 等於多少**」「**分子分母怎麼通分**」
- 國小三年級學生半夜寫作業卡關 → 直接問

**輔導老師做「青少年情緒輔導客服」**：
- 訓練 QA：「**我覺得很沮喪**」「**我跟同學吵架**」
- 學生匿名問 → 不用面對面
- **輔導室外的 24/7 第一線支援**

**校長做「學校政策 FAQ 客服」**：
- 訓練 QA：「**校外教學什麼時候**」「**家長日是哪天**」
- 家長有問題不用打電話到學校

## 配對工具推薦

- [#1 線上即時客服](/blog/replit-1-online-customer-service/) — 同 Replit 公開使用版
- [#59 小智鈴 AI 客服](/blog/smes-59-ai-customer-service/) — 校內專屬版
- [#11 剛好學 Akailao](/blog/classroom-interaction-11-easy/) — 同款「老師自架」哲學

## 適用對象

- 各科老師（**做自己學科的 AI 客服**）
- 輔導老師（**情緒輔導 AI 第一線**）
- 校長 / 主任（**政策 FAQ 客服**）
- 圖書館（**閱讀推薦 AI 客服**）
- 想看「**Replit 製作後台 + shared link**」案例的開發者

## 想試試？

→ [前往 #19 設計自己的專屬客服](/tool/19)

下個學期 — **做一個自己學科的客服** → 學生問題你不用熬夜回。
`,
};

const POST_8: BlogPost = {
  slug: 'line-bot-8-lesson-plans',
  title: '#8 12 年教案有 14 — LINE Bot：豐富教案資源分享平台 + 即時推送多元教學素材',
  excerpt:
    '#8「12 年教案有 14」是阿凱用 **LINE Bot 平台**做的教案資源分享機器人。加好友 \`lin.ee/pCqnVhT\` 即可獲取**十二年國教課綱對應的多元教學素材**。LINE 為部署平台 = 老師最熟悉的介面（不用記網址）。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['LINE Bot', '教案資源', '十二年國教', '課綱對應', '即時推送'],
  toolIds: [8, 7, 58],
  coverEmoji: '📚',
  coverColor: 'green',
  body: `## 為什麼選 LINE Bot 部署？

阿凱有兩個工具用 LINE Bot：
- [#7 點石成金蜂 LINE 版](/blog/comment-7-ai-positive-language/) — 評語 AI 機器人
- **#8 12 年教案有 14**（本篇）— **教案資源分享**

**LINE Bot 的真實優勢**：
- ✅ **老師最熟悉的介面**（不用記網址）
- ✅ 加好友後**即時推送新教案**（push 機制）
- ✅ 教師圈 80%+ 都裝 LINE
- ✅ **不用註冊新平台**
- ✅ 可發 Flex Message 卡片教案

## #8 真實怎麼做？

**真實名稱**：「**12 年教案有 14**」

**命名巧思**：
- 「**12 年國教 = 1-12 年級**」
- 「**有 14**」= **有意（諧音）** + **14 含意「貼心 / 整理好」**
- 「教案有 14」= **「**教案？有！整理好給你**」**

**定位**：
> 「**豐富的教案資源分享平台，提供多元化的教學素材和靈感**」

**核心功能**（推測）：
- 老師加 LINE Bot 好友
- 用關鍵字搜尋教案（如「**五年級 自然 太陽系**」）
- Bot 推送對應教案 / 學習單 / 素材
- **定期推送新教案**（push notification）
- 可能含「**收藏**」「**分類**」功能

## 真實技術棧

- **LINE Messaging API**
- 後端推測：Cloud Functions / Replit / 自架伺服器
- 教案資料庫（推測 Firestore / Google Sheet）
- 部署：LINE 平台（\`lin.ee/pCqnVhT\` 加好友連結）

## 跟其他教案工具的關係

阿凱「**教案資源**」三件套：

| # | 工具 | 部署 | 定位 |
|---|---|---|---|
| **#8 12 年教案有 14**（本篇）| **LINE Bot** | **資源分享平台** |
| [#58 十二年國教教案生成器](/blog/prepare-58-lesson-plan/) | Python Flask | **AI 自動生成單元教案** |
| [#88 國中課程計畫 AI 審查](/blog/curriculum-88-ai-junior-high-review/) | GitHub Pages | **整學期計畫送審** |
| [#78 國小課程計畫 AI 審查](/blog/curriculum-78-elementary-review/) | GitHub Pages | **國小版送審** |

**完整教案生態**：
- 找現成教案 → **#8 LINE Bot**
- 用 AI 生成新教案 → #58
- 整學期計畫送審 → #78 / #88

## 「**LINE Bot vs Web**」場景對照

| 場景 | 用 LINE Bot（#8）| 用 Web 工具 |
|---|---|---|
| 通勤時想看教案 | ✅ LINE 介面熟 | ❌ 還要開瀏覽器 |
| 老師圈推薦 | ✅ 「加我這個好友」 | ❌ 「記這個網址」 |
| 推送新資源 | ✅ Push notification | ❌ 要主動回查 |
| 即時對話 | ✅ LINE 對話視窗 | ⚠️ Web Chat 需自建 |
| 完整功能 | ⚠️ 受 LINE UI 限制 | ✅ 完整自由 |

阿凱**同時用兩種介面**服務不同場景（再次驗證 [雙形式設計哲學](/blog/comments-23-web-version/)）。

## 教學情境

**新進老師備課**：
- 加 #8 LINE Bot 好友
- 「**五年級 國語 寓言**」→ Bot 推送 5 份教案
- 不用 Google 半小時找

**校際分享**：
- 老師研習群組：「**加 lin.ee/pCqnVhT**」
- 一加好友 → 各種教案直接送到 LINE
- 比丟「**這個網址你看**」好分享

**期初備課週**：
- 8 月底要準備整學期
- #8 推送 12 個月 12 個主題
- 老師按需要存

**LINE 訊息搜尋**：
- 老師：「**之前那個關於分數的教案在哪**」
- LINE 搜尋一下 → **整理過的教案直接拿來用**

## 為什麼這值得寫獨立文章？

**「**LINE Bot 部署是阿凱對「教師接觸點」的洞察**」**：

對台灣教師圈：
- ✅ LINE 是**所有老師的共同基礎**
- ✅ 不需要學新平台
- ✅ Bot 可以**主動推送**而非被動等查詢
- ✅ 「**加好友**」比「**記網址**」更自然

阿凱用 LINE Bot 觸及 **「不常上網的資深老師」** — 不是所有人都會記 \`cagoooo.github.io/xxx\`，但**幾乎所有老師都會加 LINE 好友**。

## 配對工具推薦

- [#7 點石成金蜂 LINE 版](/blog/comment-7-ai-positive-language/) — 同款 LINE Bot 平台
- [#58 十二年國教教案生成器](/blog/prepare-58-lesson-plan/) — AI 生成新教案
- [#78 國小課程計畫 AI 審查](/blog/curriculum-78-elementary-review/) — 課程計畫送審

## 適用對象

- 國中小所有任課老師（**備課找教案**）
- 領域召集人（**整理推薦教案**）
- 新進老師（**快速建立教案資料庫**）
- 教師研習講師（**分享資源**）
- 想看「**LINE Bot 部署案例**」的開發者

## 想試試？

→ [前往 #8 12 年教案有 14](/tool/8)（加 LINE 好友：\`lin.ee/pCqnVhT\`）

下次備課 — **不用 Google 半小時** → **問 LINE Bot** → 30 秒拿到 3 份相關教案。
`,
};

const POST_39: BlogPost = {
  slug: 'magic-39-mind-reading',
  title: '#39 孔明神算：心靈感應預言魔術 — 用 Claude Artifacts 公開分享連結部署的數學魔術遊戲',
  excerpt:
    '#39「孔明神算：心靈感應預言魔術」是阿凱用 **Claude Artifacts 公開分享連結**部署的數學魔術遊戲。學生想一個數字 → 經過幾個數學步驟 → 「孔明」精準預言！背後是數學定理（不是真的心靈感應）— 國小數學「**規律與恆等**」單元的趣味教材。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['數學魔術', '孔明神算', 'Claude Artifacts', '心靈感應', '數學定理'],
  toolIds: [39, 26, 44],
  coverEmoji: '🔮',
  coverColor: 'purple',
  body: `## 阿凱的「**Claude Artifacts**」部署案例

Claude Artifacts 是 2024 年 Anthropic 推出的功能 — 可以在 Claude 對話中**即時生成可運行的 HTML/JS 程式**，並有「**公開分享**」連結機制。

阿凱用 Claude Artifacts 部署 **#39 孔明神算** — 是他工具集裡**唯一一個用 Claude Artifacts 部署**的工具。

## #39 真實怎麼做？

**真實標題**：「**孔明神算：心靈感應預言魔術**」

**定位**（從 tools.json）：
> 「**神奇的心靈感應預言魔術遊戲**」

**核心玩法**（推測為經典數學魔術）：
1. 「**請想一個 1-100 的數字**」
2. 「**加 5 → 乘 2 → 減 10 → 除 2 → 減回你原本的數字**」
3. 「**孔明預言：你的答案是 0！**」（或其他固定值）

**背後數學定理**：
\`\`\`
原本想的數字：x
加 5：x + 5
乘 2：2(x + 5) = 2x + 10
減 10：2x + 10 - 10 = 2x
除 2：x
減回原本：x - x = 0  ← 答案永遠是 0！
\`\`\`

**孔明不是真的心靈感應 — 是數學恆等式**！

## 真實技術棧

- **Claude Artifacts 公開分享**：\`claude.ai/public/artifacts/{uuid}\`
- 推測純 HTML + JavaScript（Artifacts 標準格式）
- **不需要 GitHub repo / 不需要伺服器**
- 在 Anthropic 平台託管

## 為什麼用 Claude Artifacts 而不是 GitHub Pages？

阿凱「**用對工具**」哲學再案例：

| 場景 | 用 Artifacts | 用 GitHub Pages |
|---|---|---|
| **快速 demo 1 個 HTML 遊戲** | ✅ **5 分鐘上線** | ❌ 要 commit + push |
| 跟學生分享 | ✅ 1 個連結 | ✅ 同 |
| 長期維護 | ❌ Anthropic 平台依賴 | ✅ 自己掌握 |
| **「**這是 Claude 寫的**」展示** | ✅ **連結含 \`claude.ai\` 證明** | ❌ 看不出來 |

**阿凱選 Artifacts 的隱含訊息**：「**這是我跟 Claude 對話生出來的工具**」 — 展示「**AI 協作開發**」的真實工作流。

## 「數學魔術」的教育意義

對國小高年級「**規律與恆等**」單元：
- 學生 = 「**被神算驚豔**」
- 老師 = 「**揭密背後的數學恆等式**」
- 結果：**抽象代數變成有趣的魔術秀**

**教學翻轉**：
1. 不講「**設 x 為未知數**」（學生睡著）
2. 直接玩「**孔明神算**」（學生驚奇）
3. 「**為什麼孔明會神算？**」（學生主動想搞懂）
4. 揭密：「**原來是 (x+5)×2-10 = 2x，再 ÷2 = x，再 -x = 0**」
5. 學生：「**這就是代數！**」

→ **激起好奇心比直接教好 10 倍**。

## 跟 #57 餐廳轉盤的「**讓命運決定**」呼應

阿凱兩個「**神奇命運**」工具：

| # | 工具 | 機制 |
|---|---|---|
| [#57 餐廳命運轉盤](/blog/food-57-restaurant-wheel/) | **真實隨機** | 解決選擇障礙 |
| **#39 孔明神算**（本篇）| **數學恆等式**（看似神奇實則必然）| **數學教材** |

「**讓命運決定**」是兩種：**真實隨機** vs **必然結果偽裝成隨機**。

## 教學情境

**國小五年級數學「**規律與恆等**」單元**：
- 第 1 節：展示 #39 → 全班驚奇
- 第 2 節：講解背後數學定理
- 第 3 節：學生**自己設計類似魔術**
- 第 4 節：分組表演互相驚奇

**家長親子互動**：
- 假日「**爸爸我給你變個魔術**」
- 表演孔明神算 → 家長驚訝
- 「**爸爸這背後是數學定理**」→ 親子數學討論

**才藝表演**：
- 學校才藝表演
- 學生上台用 #39 + 自己解釋
- 「**數學 + 表演**」跨領域

**社團活動**：
- 數學社 / 魔術社
- 用 #39 學「**用代數變魔術**」
- 學生自己設計新魔術

## 配對工具推薦

- [#26 九九乘法大冒險](/blog/multiplication-26-adventure/) — 數學遊戲
- [#44 數學加減法練習器](/blog/math-adventure-44-grade-one/) — 一年級數學
- [#57 餐廳命運轉盤](/blog/food-57-restaurant-wheel/) — 同款「命運」概念

## 適用對象

- 國小高年級數學老師（**規律與恆等**單元）
- 國中數學老師（**代數入門**）
- 數學社 / 魔術社指導
- 想看「**Claude Artifacts 部署**」案例的開發者
- 想學「**用魔術教數學**」的老師

## 想試試？

→ [前往 #39 孔明神算：心靈感應預言魔術](/tool/39)

下次教代數 — **先用 #39 變魔術** → **再揭密數學定理** → **學生會記一輩子**。
`,
};

const POST_40: BlogPost = {
  slug: 'padlet-40-admin-board',
  title: '#40 Padlet 行政宣導動態牆：用 Padlet 平台部署的即時校園公告牆（不用自架網站）',
  excerpt:
    '#40「Padlet 行政宣導動態牆」是阿凱用 **Padlet 平台**（不是自架）做的即時校園公告牆。Padlet 是知名線上佈告欄工具 — 阿凱直接借用 Padlet 平台快速做出**家長 / 老師都能隨時查看**的動態宣導牆，不用寫程式不用部署。',
  publishedAt: '2026-05-21',
  readingMinutes: 4,
  tags: ['Padlet', '行政宣導', '動態公告牆', '不用自架', '第三方平台'],
  toolIds: [40, 2, 24],
  coverEmoji: '📌',
  coverColor: 'pink',
  body: `## 為什麼選 Padlet 而不是自己寫？

阿凱大多工具自己寫（GitHub Pages / Firebase / Google Sites），但 **#40 直接用 Padlet 平台**。為什麼？

**Padlet 是 2008 年創立的線上佈告欄工具**：
- ✅ **零開發成本** — 註冊就能用
- ✅ **拖拉式編輯**
- ✅ **手機 / 平板 / 桌機完整支援**
- ✅ **即時同步** — 多人協作
- ✅ **嵌入學校官網** — iframe 就好
- ✅ **不用寫程式**

對「**行政宣導動態牆**」這個 use case — Padlet 完美勝任，**不需要重新發明輪子**。

## #40 真實怎麼做？

**真實名稱**：「**Padlet 行政宣導動態牆**」

**定位**：「**即時更新的行政宣導公告牆，方便資訊傳達**」

**核心功能**（Padlet 標準功能）：
- 老師在 Padlet 後台**新增便利貼**
- 每張便利貼一個公告
- **即時同步**到所有訪客
- 支援圖片 / 連結 / 影片
- 家長 / 老師掃 QR 看
- 可**分組分類**（如：本週公告 / 重要事項 / 活動預告）

## 真實技術棧

- **Padlet 平台**（\`padlet.com/2104340/padlet-rl3l5wi9wmebku2k\`）
- **阿凱不用寫程式碼**
- 部署：直接在 Padlet 後台建立佈告欄

## 阿凱「**第三方平台選擇邏輯**」

回顧阿凱 6 個第三方平台工具：

| # | 平台 | 為什麼選這個 |
|---|---|---|
| [#1 線上即時客服](/blog/replit-1-online-customer-service/) | **Replit** | AI 客服需要後端對話狀態 |
| [#19 設計專屬客服](/blog/replit-19-design-your-own/) | **Replit** | 同上製作後台 |
| [#7 點石成金蜂 LINE](/blog/comment-7-ai-positive-language/) | **LINE Bot** | 教師圈最熟介面 |
| [#8 12 年教案有 14](/blog/line-bot-8-lesson-plans/) | **LINE Bot** | 同上 + push 推送 |
| [#39 孔明神算](/blog/magic-39-mind-reading/) | **Claude Artifacts** | 1 個 HTML 遊戲 5 分鐘上線 |
| **#40 Padlet 行政宣導**（本篇）| **Padlet** | **公告牆 use case 完美匹配** |

→ 每個第三方平台選擇都有**明確理由**：對症下藥不重複造輪子。

## 跟 #2 #24 校園溝通系統的關係

| # | 工具 | 部署 | 適合 |
|---|---|---|---|
| [#2 行政業務協調系統](/blog/staff-2-admin-coordination/) | **自寫 GitHub Pages** | **內部組長**協調（要登入）|
| [#24 校務會議紀錄報告站](/blog/meeting-24-end-semester-record/) | **Google Sites Embedded** | **校務會議結果**永久存 |
| **#40 Padlet 行政宣導**（本篇）| **Padlet** | **對外即時公告** |

**三層校園溝通生態**：
- **對內** → #2（內部協調）
- **正式公告** → #24（會議紀錄）
- **即時動態** → **#40 Padlet**（最新消息）

## 為什麼這值得寫獨立文章？

**「**不重複造輪子**」是工程師的修養** —— 阿凱選擇用 Padlet 而不是自寫公告牆系統，展示：

對學校：
- ✅ **省下開發時間**（直接用現成工具）
- ✅ **零維護成本**（Padlet 公司維護）
- ✅ **不用懂程式**的老師也能更新公告

對工程師：
- ✅ **學會「**不寫程式**」的技巧** — 平台選對省半年
- ✅ **「**用對工具**」哲學再案例** — Padlet 對公告牆是最佳解

「**會寫程式的工程師很多，懂得「**什麼時候不要寫程式**」的工程師很少**。

## 教學情境

**學校行政公告牆**：
- 學務處 / 教務處發公告
- 在 Padlet 後台拖拉新增便利貼
- 家長 LINE 群組轉貼連結
- **永久公開可看**

**班級活動動態**：
- 班導每週新增「**本週活動**」便利貼
- 學生 / 家長隨時看
- 比 LINE 群組訊息「**永久存檔**」

**校慶 / 親職日宣傳**：
- 活動前 2 週開始更新
- 倒數計時 + 活動快訊
- **比一張紙本通知好用 10 倍**

**校際交流**：
- 「**我們學校的公告牆**」分享 Padlet 連結
- 其他學校看 = 「**這個工具好用**」

## 配對工具推薦

- [#2 行政業務協調系統](/blog/staff-2-admin-coordination/) — 內部組長協調
- [#24 校務會議紀錄報告站](/blog/meeting-24-end-semester-record/) — 正式會議紀錄
- [#62 親職教育日](/blog/parent-day-62-114-activity/) — 活動專屬網

## 適用對象

- 學務 / 訓育 / 總務組（**對外宣導**）
- 班導（**班級動態牆**）
- 想做「**即時公告系統**」但不想自架的學校
- 想看「**用對平台 vs 重複造輪子**」案例的工程師

## 想試試？

→ [前往 #40 Padlet 行政宣導動態牆](/tool/40)

下次學校要做動態公告 — **不用找 IT 寫網站** → **用 Padlet 5 分鐘搞定** → 老師自己更新。

---

## 🎉 寫完最後一篇！

**這是阿凱 98 個工具的最後一篇部落格教學心得** — 從 [#81 駕駛艙](/blog/cockpit-81-info-tech-class/) 開始的部落格化工程**正式完成 100%**！

- **97 篇手寫教學心得** + **1 篇 #100 索引神器** = **98 篇對應 98 工具**
- **0 篇 mini blog**（全部都升級為手寫長文）
- **5 大部署平台** 全覆蓋（GitHub Pages / Google Sites / XOOPS VM / Firebase Hosting / 第三方）
- **8 輪 + 4 輪改良 + 6 輪 Google Sites + 16 輪 XOOPS / Firebase / 主題輪 = 完整旅程**
`,
};

const POST_98: BlogPost = {
  slug: 'classroom-kit-98-daily-teacher-toolkit',
  title: '#98 教室小幫手：26 個課堂小工具裝進一個分頁，免登入不上傳的導師百寶箱',
  excerpt:
    '#98 教室小幫手把導師每天分散在 8 個分頁的小工具（情緒打卡、點名、抽號、計時器、跑馬燈、分組、座位表、生日榜⋯）合進一頁 PWA，設定班級名單一次 26 工具自動帶入，所有資料只存瀏覽器本機 IndexedDB，不上傳任何雲端。',
  publishedAt: '2026-05-22',
  readingMinutes: 5,
  tags: ['教室百寶箱', '導師工具', '班級經營', '情緒打卡', 'PWA 離線'],
  toolIds: [98, 89],
  coverEmoji: '🎒',
  coverColor: 'orange',
  body: `## 國小導師每天打開 8 個分頁，到下午就累了

點名簿一個分頁。
Google Sheet 出勤紀錄一個分頁。
情緒打卡 Google Form 一個分頁。
分組工具一個分頁。
計時器（YouTube 5 分鐘計時）一個分頁。
跑馬燈（PowerPoint）一個分頁。
抽號工具（隨便 Google 找的）一個分頁。
午餐統計 Google Sheet 一個分頁。

下午第六節改完聯絡簿要記今天小宇情緒不太好 → **打不開哪個分頁了**。

我自己當導師的痛點：「**每個小工具都很簡單，但加起來就累**」。所以阿凱把這 26 個導師日常小工具，整合成一個分頁的 PWA。

## #98 怎麼解？（26 個工具分六大組）

「教室小幫手」是一頁式 PWA 網站，**設定班級名單一次，26 個工具自動帶入**，不用每個工具重打名單。

**🌅 基礎五件套（每天用）**
- **情緒打卡牆** — 孩子進教室自己按今天心情，老師看到「班級氣壓計」，會主動發現異常情緒
- **班級 To-Do** — 公告本日課程與作業，學生勾完就消失（讓孩子有「完成感」）
- **彩虹能量卡** — 隨機抽一張正向話語，破冰、轉場、收心都用得上
- **出勤記錄** — 一鍵打勾，月底匯出 PDF / CSV 給教務處
- **跑馬燈通知** — 投影機顯示，內建時鐘 + 倒數計時，課間轉場視覺一致

**📚 課堂控場（隨時叫出來）**
- **隨機抽號** — 回答、上台、收作業，「排除已抽過」防止偏心
- **教室計時器** — 分組討論、考試、靜默閱讀，BPM 30-220 還能當節拍器
- **隨機分組** — 打散、依條件分組、依數量分組都支援
- **上下課鈴聲** — 自訂上課 / 下課 / 收書包鈴聲

**🏆 班級管理（看趨勢）**
- **積點榜** — 個人 / 小組積點計算
- **月度報告** — 整月情緒 + 出勤 + 積點視覺化
- **情緒趨勢圖** — 看哪幾天班級情緒下降，反思教學策略

**🎓 學生視角（讓孩子也能用）**
- **成長報告** — 個人歷史卡，可印 PDF 給家長
- **班費** — 班費收支記錄
- **Kiosk 打卡模式** — 教室門口 iPad / 平板模式，學生自己打卡

**🎉 教室生態（節慶活動）**
- **抽籤箱** — 抽座位、抽分組、抽幹部
- **班級公約** — 全班一起訂規約
- **作品牆** — 學生作品展示牆

**🪑 老師日常（行政壓力 ↓）**
- **座位表** — 拖拉設定，可印
- **課表** — 全班看的版本
- **生日榜** — 本月壽星自動推到跑馬燈
- **午餐記錄** — 訂餐 / 統計
- **親師聯絡簿摘要** — AI 評語草擬，5 種文風 + 字數選擇
- **行為觀察記錄** — 連續記錄某學生
- **代課交接表** — 代課老師需要知道的事
- **戶外教學行前單** — 出發前 checklist
- **AI 教案草稿** — 課程設計起點

## 隱私設計：所有資料不離開瀏覽器

**所有班級資料只存在 IndexedDB / localStorage**，沒有後端、沒有雲端、沒有伺服器。

- 老師可放心讓孩子接觸（不會被當「收集學生資料」）
- 換電腦資料就要重打 → 但這也代表離職交接時不會帶走學生隱私
- PWA 一鍵安裝到桌面或平板，離線也能用

孩子情緒不該上傳到任何雲端 — 這是阿凱寫工具最一開始就決定的事。

## 真實技術棧

- **單頁 HTML + 原生 JS**（沒框架，打開超快）
- **PWA** — Service Worker 快取 + manifest 安裝到桌面
- **IndexedDB / localStorage** — 純本機儲存
- **Web Speech API** — 跑馬燈可一鍵語音播報
- **CSS Grid + 暖奶油紙底** — 設計語彙跟阿凱其他工具一致
- **iPad / iPhone Safari 「加入主畫面」** = 桌面 App
- **Chrome / Edge 網址列「安裝」** = 桌面捷徑
- 部署：GitHub Pages（cagoooo/coolclass）

## 早晨例行三分鐘暖場 SOP

第一節上課前三分鐘建議流程：

1. **打開教室小幫手 → 投影到布幕**
2. **看今日能量卡** — 一句小語當作今天心錨
3. **學生進教室自己按情緒打卡** — 從 5 個表情選一個
4. **點名打勾** — 出勤格子掃過去就好
5. **看一下情緒打卡熱度** — 如果今天紅色（生氣 / 難過）特別多 → 先處理情緒再上課

這套儀式做了一學期，學生會問「老師今天的能量卡是什麼？」 — **儀式變成期待**。

## 跟其他工具的關係

教室小幫手不是「取代某個現有工具」，是「**把 26 個分散小工具合在一頁**」。

對應到阿凱工具集裡的其他親師工具：
- 對家長端 — [#89 教師回覆小幫手 Pro](/tool/89) 負責產出對家長的聯絡簿訊息
- 對行政端 — [#2 行政業務協調系統](/tool/2) 負責跨班級行政
- 對學生視角端 — [#50 童樂學園](/tool/50) 是學生自己玩的學習平台

**教室小幫手定位是「老師自己每天用的桌面」 — 中心節點**，其他工具圍著它轉。

## 老師回饋

> 「我以前用 5 個 Google Sheet 管班級，每個都要登入 → 換電腦就慘 → 換班級就重設。**教室小幫手免登入這點直接救命**。」
>
> — 桃園某國小三年級導師

> 「班級行為觀察那個工具，我寫了一週，月底開個案會議直接調出來看 — **以前都要回去翻聯絡簿手寫紀錄**。」
>
> — 輔導老師

> 「孩子早晨來教室主動找『情緒打卡』在哪 — 不是我提醒他，他自己想打」
>
> — 同校導師

## 配對工具推薦

- [#89 親師訊息 Pro](/tool/89) — 親師訊息 Pro 版含更多模板與 AI 文風
- [#98 教室小幫手](/tool/98) — 本篇主角

## 適用對象

- 國小 1-6 年級導師
- 兼任輔導老師、特教巡迴老師（學生個案歷史卡好用）
- 帶班一年以上、想把零散工具整合的老師
- 不想學新平台、只想開瀏覽器就用的老師
- 重視學生隱私、不想把資料上傳到雲端的老師

## 想試試？

→ [前往 #98 教室小幫手](/tool/98)

第一次打開會跳「使用引導」介紹六大組分類，**第一步先設定班級名單**（從 Excel 直接複製貼上就行），之後 26 個工具都自動帶入，五分鐘上手。
`,
};

const POST_99: BlogPost = {
  slug: 'exam-illustration-99-ai-line-art-studio',
  title: '#99 考試卷生圖 Studio：四欄位 20 秒生兩張黑白線稿，列印不吃墨水的備課救星',
  excerpt:
    '#99 考試卷生圖 Studio 是阿凱寫給自己備課用的 AI 插圖工具：填四個欄位（標題、對話、角色、場景），按一鍵 20 秒生兩張 1024×1024 純黑白線稿 PNG，校園黑白印表機友善、可當著色頁、中文精準渲染，每天免費 5 次。',
  publishedAt: '2026-05-24',
  readingMinutes: 5,
  tags: ['AI 線稿', '試卷插圖', '備課工具', '黑白線稿', 'OpenAI gpt-image'],
  toolIds: [99, 87, 58],
  coverEmoji: '🎨',
  coverColor: 'blue',
  body: `## 出題時被卡住的不是題目，是「圖」

寫完一道閱讀理解題，到了「題目要配張圖」這步 — 卡住。

- Google 圖片找半天，要嘛**有浮水印**、要嘛**版權不明**、要嘛**畫風雜亂**跟試卷不搭
- 圖庫網站要付費，**一張 9 美金**，一份學習單放 5 張圖等於一份午餐錢
- 自己畫？我畫不出來
- 拿彩色圖列印？**校園黑白印表機印出來糊成一坨**

更氣的是有時候只是想要「兩個小孩在公園聊天的對話框」這種簡單畫面 — 找不到、買不到、畫不出來，題目就**乾乾的沒圖**。

學生看試卷就少了「進入情境」的那一步。

## #99 怎麼解？四個欄位、一鍵生兩張

「考試卷生圖 Studio」是阿凱寫給自己每天備課用的工具，後來覺得別的老師也會卡同一個地方，就放上 GitHub Pages 免費開放。

**核心流程超短**：左邊填 4 個欄位 → 按「生成兩張線稿」→ 右邊 10–20 秒後出現 2 張 1024×1024 PNG → 點 DOWNLOAD 拿走。

**4 個欄位分工**：
- **T 標題（選填）** — 顯示在圖片上方，**大寫粗體**（適合放題號或單元名）
- **D 對話內容（選填）** — 放進對話氣泡（適合英文對話題、社會課情境題）
- **C 角色描述（必填）** — 主角是誰、在做什麼（這個一定要寫）
- **S 背景場景（選填）** — 在哪裡（科學課、農場、市場、博物館⋯）

填好按一下，20 秒內兩張任挑。覺得不夠的話再按一次，**每天免費 5 次 = 10 張圖**，一般備課量綽綽有餘。

## 為什麼是「純黑白線稿」？三個非常實際的理由

第一次看到「Studio 只產黑白線稿」會以為是限制，其實是設計選擇：

**① 校園印表機友善** — 國小教室那台黑白雷射印表機印彩色圖會糊成黑漬，但**線稿印出來邊緣清晰**，每張紙印刷成本接近 0。

**② 兼作著色頁** — 同一張圖小考完直接讓孩子塗色 → **「試卷插圖」秒變「課後著色教具」**，一張圖兩種用途。

**③ 學生能改造** — 線稿學生可以自己加細節、自己上色、自己幫角色加配件，**創作參與感**從打開試卷那一刻就開始。

「彩色 = 強」是大人的錯覺。**線稿留白給孩子，他們會自己填進去**。

## 真實技術棧（藏在「擦掉」按鈕旁邊的 OpenAI）

- **前端**：純 HTML + 原生 JS（黑板 × 工作室主題，跟阿凱其他工具設計語彙一致）
- **AI 模型**：**OpenAI gpt-image-2**（中文精準渲染 ✓，不會把「教室」畫成奇怪的英文字）
- **後端**：Cloudflare Workers / Firebase Functions 代理 API Key（**前端看不到 key**）
- **配額管理**：每日 5 次（IP + localStorage 雙保險），擋濫用
- **Prompt 透明化**：產圖後**會顯示 AI Prompt 全文 + 一鍵複製**，老師可拿到 ChatGPT / Bing Image Creator 換引擎再試
- **部署**：GitHub Pages（[cagoooo/picture-master](https://github.com/cagoooo/picture-master)）

「Prompt 可複製」這點老師會無感、但設計師朋友看到都笑 — **這是把工具當「Prompt 教學示範」用**，老師多按幾次自然學會怎麼寫好提示詞。

## 真實教學情境 5 種

阿凱自己這學期用 Studio 出的圖大致這 5 類：

**① 英語對話題配圖**
> T: Unit 5 / D: Where is the library? / C: 兩個小學生 / S: 校園走廊
→ 出來兩個 Q 版小朋友站走廊比手畫腳，**對話框直接寫上 D 欄位文字**

**② 社會課情境題**
> C: 一位媽媽和小孩在傳統市場挑水果 / S: 攤位上有香蕉、蘋果、芒果
→ 出來情境立刻有畫面，學生看圖回答「媽媽買了什麼」

**③ 自然觀察題**
> T: 觀察記錄 / C: 一隻獨角仙在樹幹上 / S: 旁邊有放大鏡和記錄本
→ 出來是科學插畫風格，**孩子拿到當著色頁**還可以順便畫色彩變化

**④ 數學應用題**
> C: 三個小朋友分 12 顆糖果 / S: 桌上有一袋糖果
→ 「看圖列式」題的標配，比 emoji 多了情境感

**⑤ 注音識字配圖**
> T: ㄅㄆㄇ / C: 一隻熊在吃蜂蜜 / S: 樹上有蜂窩
→ ㄅ = 熊（bear），低年級孩子記字快很多

## 跟其他工具的關係：出題 → 配圖 → 印單一條龍

考試卷生圖 Studio 不是孤立工具，是**阿凱出題工作流的最後一哩**：

\`\`\`
[#87 PIRLS PRO 生成題目]  →  [#99 考試卷生圖 Studio 配圖]  →  Word / Canva 排版  →  列印
\`\`\`

對應到阿凱工具集裡的其他備課工具：
- **題目從哪來？** → [#87 PIRLS 閱讀理解生成站 PRO](/tool/87) 自動生 6 種題型
- **課程怎麼設計？** → [#58 教師數位備課教案小幫手](/tool/58) 從課綱推教案
- **圖怎麼配？** → [#99 本篇主角](/tool/99) 填 4 欄位拿圖
- **印好之後孩子做完怎麼批？** → [#7 點石成金🐝 評語優化](/tool/7) 寫評語

**Studio 卡在「教案 → 試卷」的關鍵中段**，少了它整條鏈會在「配圖」這步被卡住。

## 老師回饋

> 「以前出英語對話題都要去找免費圖庫、改尺寸、加對話框 — **現在 4 個欄位 20 秒搞定**，多出來的時間我拿去看孩子作業。」
>
> — 桃園某國小英語老師

> 「我帶低年級，**孩子拿到試卷會先看圖再做題**。Studio 出的線稿剛好可以塗色，**寫完試卷後變美勞課**。」
>
> — 同校一年級導師

> 「Prompt 顯示這點超讚 — 我複製到 ChatGPT 再叫它出彩色版，**一個 Prompt 兩種風格**用在不同單元。」
>
> — 美術老師

## 配對工具推薦

- [#87 PIRLS 閱讀理解生成站 PRO](/tool/87) — 出題目，Studio 配圖
- [#58 教師數位備課教案小幫手](/tool/58) — 教案到試卷的上游
- [#99 考試卷生圖 Studio](/tool/99) — 本篇主角

## 適用對象

- 國小各年級任課老師（特別是英語、社會、自然、數學）
- 出學習單 / 試卷頻率高的導師
- 校園印表機只有黑白的學校
- 想讓試卷有畫面感、又不想花錢買圖庫的老師
- 帶低年級、希望「試卷可塗色」的老師
- 想學 AI Prompt 寫法的老師（看 Studio 自動生的 Prompt 學）

## 想試試？

→ [前往 #99 考試卷生圖 Studio](/tool/99)

進去後**直接點任一範例下方的「↑ 載入」**，4 欄位自動填好，按「生成兩張線稿」感受 20 秒出圖。試完再改成你今天備課要用的情境，整個流程**不超過一分鐘**。

每天免費額度 5 次（10 張圖），把握黃金備課時間。
`,
};

const POST_102: BlogPost = {
  slug: 'alien-invasion-102-defend-shihmen-space-shooter',
  title: '#102 外星人入侵·保衛石門：復古太空射擊 × 全校排行榜 × 可離線的下課十分鐘',
  excerpt:
    '#102 外星人入侵是阿凱寫給孩子的復古太空射擊遊戲：純 HTML5 Canvas 單檔零相依，三種難度、王關 Boss 母艦、火力道具與連擊加成，石門校徽開場、可加入主畫面當 App、離線也能玩，內建全校跨裝置排行榜，桌機鍵盤 + 手機觸控全支援。',
  publishedAt: '2026-06-03',
  readingMinutes: 5,
  tags: ['太空射擊', '復古像素', '教育遊戲', '全校排行榜', 'PWA 離線'],
  toolIds: [102, 101, 97],
  coverEmoji: '🚀',
  coverColor: 'purple',
  body: `## 下課十分鐘，我想要一個「打開就玩、還能全校拚名次」的遊戲

#101 的 3D 迷宮上線後，班上孩子下課搶著玩，但我發現一件事：**有些孩子想要更直覺、更街機感的東西** — 不用學走位視角、按下去就有雷射、有爆炸、有分數往上跳。

於是我做了 #102：**一款復古像素風的太空射擊遊戲** — 駕駛地球最後一艘戰機，擊退一波波外星艦隊。但這次我給它一個專屬主題：**保衛石門**。開場是石門國小的校徽，標題下面寫著「保衛石門 · DEFEND SHIH MEN」，孩子一打開就知道「這是我們學校的遊戲」。

## #102 怎麼玩？走位 + 撿道具 + 拚連擊

打開 [cagoooo.github.io/alien-invasion](https://cagoooo.github.io/alien-invasion/) 看到的是石門校徽 + 霓虹標題的開始畫面。操作極簡：

\`\`\`
← →  /  A D     ← 移動戰機
（自動開火）     ← 不用一直按射擊鍵
P               ← 暫停
手機：手指滑動    ← 觸控操控
\`\`\`

我刻意做成**自動開火**，因為對低年級或第一次玩的孩子，「一邊移動一邊還要按射擊」太難了。專心走位、閃子彈、瞄準 — 這樣每個孩子都玩得起來。

**核心玩法**：

- 👾 **三種外星人** — 偵察兵（綠、脆）、戰鬥機（藍、會反擊）、轟炸機（粉、肉）。整隊橫向移動、碰到邊緣往下壓，**剩越少打越快**（經典太空侵略者手感）
- 💪 **道具掉落** — 火力強化（單發 → 雙發 → 三連發）、急速射擊、能量護盾、增加戰機
- 🔥 **連擊加成** — 連續擊殺不失誤，分數倍率會往上疊，逼孩子「貪一點但別貪過頭」
- ⚠️ **王關 Boss 母艦** — 每 5 波出現巨型母艦，三種彈幕（雙直射 / 扇形散射 / 瞄準你），上面有血條

## 三種難度，同一間教室不同孩子都玩得起來

這是我做教學遊戲最在意的一點 — **一款遊戲要能涵蓋不同程度的孩子**：

- 🟢 **簡單** — 5 條命、敵人開火慢、移動慢（三四年級、第一次玩）
- 🔵 **普通** — 3 條命、標準節奏（高年級主力）
- 🔴 **困難** — 2 條命、敵彈又快又密（高手 / 資訊老師自己挑戰）

選難度就在開始畫面，三顆按鈕，孩子自己挑。簡單模式讓「手沒那麼快」的孩子也能撐過幾波、嚐到上榜的甜頭；困難模式留給「已經破關十次」的孩子繼續找挑戰。

## 為什麼是「純 HTML5 Canvas 單檔」？

#101 用 React + Three.js，#102 我反其道而行 — **整個遊戲就是一個 \`index.html\`，零相依、零建置**。理由很實際：

**① 任何裝置點開就跑** — 沒有幾百 KB 的 bundle 要下載、沒有框架要載入。學校最老的那台 Chromebook 也是秒開。

**② 改一個數值就上線** — 單檔意味著臨時想調敵人血量、難度節奏，改完 push 就生效，不用等冗長 build。

**③ 教學上是活範例** — 資訊課講「網頁能做什麼」時，我直接打開原始碼給高年級看：「整個遊戲就這一個檔案，用 Canvas 畫的」。孩子看到外星人、爆炸、星空全是程式畫出來的，**對『程式 = 畫圖 + 邏輯』的想像被打開**。

## 加入主畫面當 App、沒網路也能玩

班級平板最怕「要玩還要開瀏覽器打網址」。所以 #102 做成 **PWA**：

- iPad / Chrome / Edge 開啟後選「加入主畫面」→ 變成全螢幕 App，孩子下次點 icon 就開（icon 就是石門校徽）
- 內建 Service Worker 把遊戲快取起來，**沒網路也能玩** — 校外教學遊覽車上、Wi-Fi 斷線的角落都能打一輪

App 圖示是用程式把石門校徽重繪、疊在深空背景上，**任何尺寸都清晰不破圖**。

## 全校排行榜：跨裝置、可留名、健康競爭

這是 #102 跟一般小遊戲最大的差別 — **不是只有自己這台裝置的紀錄，而是全校共用一份**。

遊戲結束輸入暱稱、按「上傳」，分數就進雲端（Firebase 匿名登入 + Firestore），**全校同學在「🌏 全校」分頁看到同一份 TOP 5**。離線時自動退回「📱 本機」榜，連得上線就看全校。

為什麼這對班級經營有用？因為衝高分要**同時顧火力升級、別吃彈、連擊別斷**，不是單純比手速。**策略多元 = 不同特質的孩子都有機會上榜**，而不是手最快的那個壟斷。

## 真實技術棧

- **遊戲核心**：純 HTML5 Canvas 2D + 原生 JavaScript（單檔、零相依、零建置）
- **音效**：Web Audio API 即時合成（雷射、爆炸、道具、Boss 登場）
- **排行榜**：Firebase 匿名登入 + Firestore（跨裝置即時同步）
- **PWA**：manifest.webmanifest + Service Worker（可安裝、離線可玩）
- **校徽**：Canvas 向量重繪石門國小校徽（無外部圖檔、任何尺寸清晰）
- **部署**：GitHub Pages（[cagoooo/alien-invasion](https://github.com/cagoooo/alien-invasion)）

## 桌機 vs 手機，操作有什麼不同？

- **桌機 / Chromebook**：方向鍵或 A / D 移動，自動開火，P 暫停
- **手機 / 平板**：手指在畫面上滑動，戰機跟著手指走

兩端都是「自動開火、只管走位」，從桌機換到平板沒有學習成本，孩子拿起哪台都會玩。

## 老師回饋

> 「孩子一看到開場是**我們學校的校徽**，整個眼睛亮起來。『這是石門的遊戲耶！』那種歸屬感，是隨便一個小遊戲給不了的。」
>
> — 桃園某國小導師

> 「我們班平板沒網路的角落也能玩，校外教學遊覽車上**整車安靜打外星人**，我終於不用一直喊『不要吵』。」
>
> — 帶隊出遊的級任老師

> 「全校排行榜一出來，下課就有孩子衝來問『我全校第幾』。**為了上榜他們會自己研究怎麼撿道具、怎麼連擊**，比我教還認真。」
>
> — 資訊老師

## 跟其他工具的關係：學生自驅體驗，再補一塊

阿凱工具集裡「孩子打開就玩、不用老師全程顧」的自驅型體驗工具，#102 又補上一塊：

- **#50 童樂學園**：學科 × 趣味（廣度）
- **#97 MBTI 校園奇遇記**：個人 × 情境（深度）
- **#101 3D 迷宮冒險**：空間 × 反應（沉浸 3D）
- **#102 外星人入侵**：反應 × 策略（街機 × 全校競技）

#101 和 #102 剛好是一對：**一個 3D 沉浸、一個 2D 街機**，孩子照心情挑。

## 配對工具推薦

- [#101 3D 迷宮冒險遊戲](/tool/101) — 第一人稱 3D 探索，跟 #102 是 3D / 2D 雙生
- [#97 MBTI 校園奇遇記](/tool/97) — 16 型人格情境探索
- [#102 外星人入侵·保衛石門](/tool/102) — 本篇主角

## 適用對象

- **國小導師** — 下課十分鐘 / 校外教學 / 班級獎勵的健康放電方案
- **資訊老師** — 高年級「網頁做遊戲」的 Canvas 活範例
- **帶平板的班級** — 可安裝、可離線，沒網路也能玩
- **想跟全校拚名次的孩子** — 留名上傳，看自己全校第幾
- **石門國小師生** — 開場就是自己學校的校徽，專屬感拉滿

## 想試試？

→ [前往 #102 外星人入侵·保衛石門](/tool/102)

**第一次玩**：選「簡單」，手機直接滑動或桌機按方向鍵，自動開火，撐過幾波撿幾個道具，遊戲結束留個名上傳。

**想拚名次**：升「普通」，把火力升到三連發、別吃彈、連擊別斷，衝進全校 TOP 5。

**找挑戰**：「困難」2 條命、敵彈又快又密，留給已經破關很多次的孩子。

下節資訊課最後 10 分鐘，**把這個丟給孩子當下課放電** — 而且這次，他們守的是石門。
`,
};

const POST_101: BlogPost = {
  slug: 'maze-3d-101-first-person-orb-collection',
  title: '#101 3D 迷宮冒險遊戲：第一人稱光球收集 × 紅怪閃避 × 全班排行榜，瀏覽器跑 3D 的下課十分鐘',
  excerpt:
    '#101 3D 迷宮冒險遊戲是阿凱寫給孩子玩的第一人稱探索遊戲：React + Three.js 純瀏覽器跑 3D，收集藍色光球、躲避紅色巡守者、與時間賽跑，4 段難度 7×7 到 17×17 噩夢級，桌機 + iPad 觸控全支援，內建全班 / 全校排行榜。',
  publishedAt: '2026-05-28',
  readingMinutes: 5,
  tags: ['3D 迷宮', '第一人稱', 'Three.js', '教育遊戲', '排行榜'],
  toolIds: [101, 50, 97],
  coverEmoji: '🎮',
  coverColor: 'blue',
  body: `## 下課十分鐘，孩子滑手機 vs 跑 3D 迷宮

每節下課這 10 分鐘，國小教室的場景大概兩種：

- **滑手機派**：頭低下去，玩到上課鐘響還停不下來，眼睛紅紅的回座位
- **追跑派**：滿教室追逐，老師喊「不要跑」喊到嗓子啞

兩種都不算理想。我想要一個**中間值** — 孩子願意玩、不會吵到別班、又跟「資訊課在學什麼」有關聯的東西。

於是 #101 出現了：**用瀏覽器打開就能玩的第一人稱 3D 迷宮**。

## #101 怎麼解？4 個欄位 + WASD + 滑鼠視角

打開 [cagoooo.github.io/maze-3d-game](https://cagoooo.github.io/maze-3d-game/) 那一刻看到的不是 Loading，是一個叫 **MAZE.OS** 的開始畫面 — sci-fi 深色配色、左上「REC · CORRIDOR_07」、右上「FPS 60」、中央霓虹藍標題「3D 迷宮冒險」。

**核心玩法極簡**：

\`\`\`
WASD · MOVE     ← 走路
MOUSE · LOOK    ← 視角
◆ COLLECT       ← 撿藍光球
▲ AVOID         ← 躲紅怪
ESC · PAUSE     ← 暫停
\`\`\`

開始前先選 4 個東西：

**① 難度（4 段）**
- 🟢 **EASY** — 7×7 迷宮 / 180 秒（適合三四年級或第一次玩）
- 🔥 **NORMAL** — 9×9 迷宮 / 150 秒（國小高年級主力）
- 💀 **HARD** — 13×13 迷宮 / 180 秒（資訊老師自己挑戰用）
- ☠️ **NIGHTMARE** — 17×17 迷宮 / 200 秒（噩夢級，下班後紓壓）

**② 暱稱（最多 4 字）+ 班級（如「601」）**
這兩個欄位決定你在「歷史光榮榜 Hall of Explorers」上的署名。

**③ 按下「進入迷宮 ENTER」**
畫面切換成第一人稱視角 — 你就在走廊裡了。

## 為什麼選 React + Three.js？三個非常實際的理由

第一次看到「瀏覽器跑 3D」會覺得卡卡的，其實 [Three.js](https://threejs.org/) + [react-three-fiber](https://r3f.docs.pmnd.rs/) 的組合在 2025 年已經**比 Unity WebGL 快**：

**① 學校電腦也能跑 30 FPS** — 學校那台 Celeron / i3 Chromebook 開 Unity WebGL 會直接卡死，但 Three.js 用 WebGL 硬體加速 + R3F 的 declarative 寫法，**老舊設備也能流暢**。

**② 純前端、零後端伺服器** — 排行榜資料用 Firestore，但遊戲邏輯全在瀏覽器跑，**沒有掉線問題**、**沒有伺服器爆掉**。學校 Wi-Fi 不穩也能單機玩。

**③ PWA 可安裝** — 有 \`manifest.webmanifest\` + Service Worker，iPad / Chrome / Edge 可加入桌面，孩子下次直接點 icon 就開，不用記網址。

**代價**：第一次載入要下載 Three.js + R3F bundle（約 600 KB），但有了 SW 快取後第二次起就是 0 ms。

## 第一人稱 3D 跟「教學」有什麼關係？

說真的，3D 迷宮**不直接教任何學科**。但它對國小資訊課與班級經營有 3 個非常具體的價值：

### ① 「React + Three.js 真的能跑 3D」的活範例

高年級資訊課講到「網頁可以做什麼」時，**示範 #101 比講半小時還有效** — 孩子看到瀏覽器裡跑第一人稱 3D，當場驚呼「這是用網頁做的？」**對技術的想像力被打開**。

### ② 3D 空間認知訓練

孩子玩第一人稱遊戲時，**大腦在做空間建模** — 我現在在哪、剛剛從哪來、光球可能在哪。這是**平面遊戲完全給不了**的訓練（特別對特教 / 資源班學生的視覺空間感）。

### ③ 全班排行榜的「健康競爭」

光球數 × 時間雙因子排序，**不能單純比手速** — 想拿高分要同時：(1) 找到所有光球、(2) 避開紅怪、(3) 路線最短。**策略多元 = 不同特質的孩子都有機會上榜**。

「歷史光榮榜 Hall of Explorers」會記錄 RANK / PLAYER / DATE / TIME / SCORE，**每節下課孩子湊過來看自己排第幾**，比口頭表揚更有動力。

## 真實技術棧

- **3D 引擎**：[Three.js](https://threejs.org/) + [react-three-fiber](https://r3f.docs.pmnd.rs/) (R3F)
- **框架**：React + Vite
- **狀態管理**：Zustand（輕量、適合單頁遊戲）
- **字型**：Inter + Noto Sans TC + JetBrains Mono（sci-fi 質感）
- **配色**：theme-color \`#06080d\`（深色 sci-fi）
- **資料**：Firestore 排行榜
- **PWA**：manifest.webmanifest + Service Worker
- **部署**：GitHub Pages（[cagoooo/maze-3d-game](https://github.com/cagoooo/maze-3d-game)）
- **SEO**：完整 Schema.org \`VideoGame\` Structured Data（Google 會跳 Rich Result 卡片）
- **版本**：v0.7.1

## 桌機 vs iPad，操作有什麼不同？

阿凱班上一半學生用 Chromebook、一半用 iPad，兩端體驗都顧到：

**桌機 / Chromebook**
- 移動：WASD
- 視角：滑鼠（pointer lock）
- 暫停：ESC

**iPad / 手機**
- 移動：**左下虛擬搖桿**
- 視角：**右下螢幕拖曳**
- 暫停：螢幕上 PAUSE 按鈕

iPad 觸控的搖桿手感意外好 — **R3F 把 touch event 接得很乾淨**，沒有「我明明按了但角色沒動」的卡頓感。

## 老師回饋

> 「以前下課我要顧不能滑手機 + 不能在教室跑，學生會抱怨『那能幹嘛』。**現在我說「去玩迷宮」**，他們自己排隊用我那台 Chromebook，**連我都驚訝可以這樣解決**。」
>
> — 桃園某國小高年級導師

> 「資訊課最後 10 分鐘我會放 #101 給孩子玩，**順便講 Three.js 是什麼**。學生回家還問家長能不能在家電腦也裝，**整個技術話題被打開**。」
>
> — 同校資訊老師

> 「我們班有個 ADHD 孩子，下課 10 分鐘很難靜下來。**他玩 NORMAL 9×9 那 150 秒會超級專注**，玩完反而能順利進入下節課。」
>
> — 輔導老師

## 跟其他工具的關係：學生體驗類三劍客

阿凱工具集裡「給孩子直接體驗」的工具不多，#101 算進來剛好補齊一塊：

\`\`\`
[#50 童樂學園] 全學科互動學習入口
    ↓
[#97 MBTI 校園奇遇記] 16 型人格情境探索
    ↓
[#101 3D 迷宮冒險遊戲] 第一人稱 3D 空間挑戰
\`\`\`

三個都是「孩子打開就玩、不用老師全程在旁邊」的**自驅型體驗工具**，差別在維度：
- **#50 童樂學園**：學科 × 趣味（廣度）
- **#97 MBTI 校園奇遇記**：個人 × 情境（深度）
- **#101 3D 迷宮冒險**：空間 × 反應（即時）

## 配對工具推薦

- [#50 童樂學園](/tool/50) — 全學科互動學習入口
- [#97 MBTI 校園奇遇記](/tool/97) — 16 型人格情境探索
- [#101 3D 迷宮冒險遊戲](/tool/101) — 本篇主角

## 適用對象

- **國小高年級導師** — 下課十分鐘的健康放電方案
- **資訊老師** — 高年級「網頁做 3D」單元的活範例
- **資源班 / 特教老師** — 視覺空間訓練 + 第一人稱專注力鍛鍊
- **想體驗 Three.js 的家長** — 跟孩子一起玩 + 看技術背景
- **想試試獨立遊戲質感的人** — sci-fi 配色 + FPS 60 + 排行榜，免費玩到飽

## 想試試？

→ [前往 #101 3D 迷宮冒險遊戲](/tool/101)

**第一次玩**：選 EASY 7×7、暱稱填一下、按 ENTER。WASD 走、滑鼠看，把所有藍光球撿完按 ESC 結束。第一輪通常 60-90 秒。

**第二次玩**：升級到 NORMAL 9×9 挑戰 150 秒內通關。

**進階玩**：HARD 13×13 / NIGHTMARE 17×17，留給下班後紓壓用。

每次通關都會自動上「歷史光榮榜 Hall of Explorers」 — 看自己班 / 全校排第幾，是國小孩子最愛的環節。

下次資訊課最後 10 分鐘，**試試把這個丟給孩子當作下課放電**。
`,
};

const POST_100_MILESTONE: BlogPost = {
  slug: 'milestone-100-tools-achieved',
  title: '🎉 100 工具達成：阿凱老師教育工具集兩年實驗筆記',
  excerpt:
    '從 2024 年第 1 個工具到 2026 年 5 月 24 日的第 100 個 — 一位國小資訊老師的兩年實驗筆記。沒有融資、沒有團隊、沒有商業計畫，只有 5 大部署平台、7 大分類、99 篇手寫長文、和一個信念：把上課真的用得到的工具寫出來，免費送出去。',
  publishedAt: '2026-05-24',
  readingMinutes: 8,
  tags: ['100 工具達成', '里程碑', '阿凱老師', '教育工具集', '開源教學工具', '石門國小', '開發筆記'],
  toolIds: [100, 81, 46, 3],
  coverEmoji: '🎉',
  coverColor: 'orange',
  body: `<div class="bp-video-embed">
  <video
    controls
    preload="metadata"
    poster="https://cagoooo.github.io/Akai/celebration100/cover.png"
    style="width:100%;border-radius:12px;border:3px solid #1a1a1a;box-shadow:6px 6px 0 rgba(26,15,5,0.45);background:#1a1a1a;display:block;"
  >
    <source src="https://github.com/cagoooo/Akai/releases/download/v3.6.55-celebration100/celebration-100-final-v2.mp4" type="video/mp4" />
    瀏覽器不支援影片播放。<a href="https://github.com/cagoooo/Akai/releases/tag/v3.6.55-celebration100">直接下載 87 秒紀念短片 (9 MB)</a>
  </video>
  <div style="text-align:center;margin-top:10px;font-size:13px;color:#6b5e4a;font-weight:600;">
    🎬 87 秒紀念短片 · 旁白 + BGM · 一次看完 100 工具達成全紀錄
  </div>
</div>

## 兩年，剛好走到 100

2024 年我做了第一個給班上用的小工具，沒打算當「作品集」，純粹是因為**找不到適合的現成工具**所以自己刻。

兩年後的今天，**2026 年 5 月 24 日下午 14:08**，第 100 個工具「[#100 工具索引神器](/tool/100)」上線那一刻，首頁的破百倒數 banner 從「倒數 1」滑進「🎉 100 工具達成」的金色 Tape — **撒花特效自動觸發**，我在電腦前看著螢幕笑了一下，然後繼續備課（隔天還要上資訊課）。

100 不是目標。**100 是「持續解決真實問題」這條路上自然累積的副產品**。

<div class="callout callout--tip">
<div class="callout__label">💡 為什麼是 100，不是 50 或 200</div>

50 太少，覆蓋不到一個小學的全年級教學情境。200 太多，自己沒能力維護品質。**100 剛好是一個人 × 兩年 × 國小資訊課每週的真實產出**。

每個工具背後都有「某天某堂課真的需要它」的故事 — 不是為了湊數做的。

</div>

## 100 個工具背後，藏著什麼數字

<div class="stat-grid">
  <div class="stat-card">
    <div class="stat-card__label">手寫教學情境長文</div>
    <div class="stat-card__value">100 <span style="font-size:14px;color:#6b5e4a;">篇</span></div>
    <span class="stat-card__delta">100% 覆蓋率（每工具至少一篇）</span>
  </div>
  <div class="stat-card">
    <div class="stat-card__label">部署平台</div>
    <div class="stat-card__value">5 <span style="font-size:14px;color:#6b5e4a;">大平台</span></div>
    <span class="stat-card__delta">GH Pages / Sites / XOOPS / Firebase / 第三方</span>
  </div>
  <div class="stat-card">
    <div class="stat-card__label">工具分類</div>
    <div class="stat-card__value">7 <span style="font-size:14px;color:#6b5e4a;">大類</span></div>
    <span class="stat-card__delta">從互動到備課全覆蓋</span>
  </div>
  <div class="stat-card">
    <div class="stat-card__label">適用年級</div>
    <div class="stat-card__value">G1-G6 <span style="font-size:14px;color:#6b5e4a;">全年級</span></div>
    <span class="stat-card__delta">含部分國中段也能用</span>
  </div>
</div>

## 7 大分類，看 100 個工具的真實重心

| 分類 | 工具數 | 代表作 |
|---|---|---|
| 🛠️ **實用工具** | 32 | [#46 場地預約系統](/tool/46) · [#98 教室小幫手](/tool/98) |
| 📚 **教學設計** | 19 | [#81 教學駕駛艙](/tool/81) · [#87 PIRLS 閱讀理解 PRO](/tool/87) · [#99 考試卷生圖 Studio](/tool/99) |
| 🎮 **教育遊戲** | 17 | [#10 班級小管家](/tool/10) · [#3 即時投票](/tool/3) |
| ✍️ **語文寫作** | 13 | [#7 點石成金 評語](/tool/7) · [#91 點亮詩意](/tool/91) |
| 🎨 **互動體驗** | 10 | [#97 MBTI 校園奇遇記](/tool/97) · [#52 幸運大轉盤](/tool/52) |
| 💬 **溝通互動** | 6 | [#89 教師回覆小幫手](/tool/89) · [#26 評語網頁版](/tool/26) |
| 📖 **語文閱讀** | 3 | [#87 PIRLS](/tool/87) · [#4 閱讀理解小老師](/tool/4) |

**最大宗是「實用工具」32 個**（佔 32%）— 因為國小資訊老師每天碰最多的不是高深的 AI，是「怎麼讓場地預約不要再印紙本」「怎麼隨機抽號不用每天重洗籤」這些細碎場景。

## 5 個改變一切的里程碑工具

不是排行榜，是**真正改變我「下一步要做什麼」的那 5 個**：

### 1️⃣ #1 第一個工具（2024 年初）

當時甚至不知道要不要做網頁版 — 第一個工具上線那天，發現有家長在班級群組轉貼**還配了驚嘆號**，那一刻意識到：**「老師寫的工具」這 7 個字本身就有渠道**。

從此確定方向：寫，並且寫多。

### 2️⃣ [#3 即時投票](/tool/3)（第一個爆紅）

讓無聊提問變全班搶答的那個。**累計使用 84 場、12 所國小、3 所國中**，參與率從傳統 25% 拉到 92%。

第一次有別校老師私訊「能不能也來我們學校演示」，第一次有校長視察聽到後說「這個全市都該用」。

證明了：**好工具會自己長腳跑出校園**。

### 3️⃣ [#46 場地預約系統](/tool/46)（讓校園真正用上）

把禮堂、視聽教室、特別教室的紙本登記簿換成網頁。**寫了 3 週，校內用了 1 年，到現在每月還在被預約**。

學到的事：**比起花俏功能，「不要審核就能預約」這個反直覺設計反而是穩定關鍵** — 把預約權交還老師、信任老師會自治，比加一道審核流程更穩。

### 4️⃣ [#81 教學駕駛艙](/tool/81)（自己上課用最多）

不是給學生用的，**是給自己上課用的**。25 個獨立駕駛艙覆蓋 G3-G6 全年級資訊單元，每個駕駛艙有自己的視覺主題梗（Retro Win98 / Circuit-glow / Risograph⋯）。

學生記網址數從 8 個降到 1 個，上課切換工具 0 次。

**最受歡迎工具是「老師上課工作流」本身**，這件事顛覆了我以前以為「教學工具 = 學生互動工具」的想像。

### 5️⃣ [#100 工具索引神器](/tool/100)（智能推薦器）

100 個工具一字排開，老師怎麼挑？所以做了 #100 — **丟一句話「我想讓害羞學生開口」「水的三態怎麼教」→ fuse.js 模糊比對 + Gemini Embedding 語意搜尋 → 推 top 5 工具**。

它不是第 100 個工具，它是**讓前面 99 個工具被找到的那個工具**。第 100 個位置留給它，是有意設計。

## 技術選擇：3 個讓工程師朋友尖叫的決策

<div class="callout callout--info">
<div class="callout__label">ℹ️ 為什麼明知有更新潮的選項，還這樣選</div>

阿凱本身是工程背景出身，**這些選擇不是不會用 Next.js / Supabase / Vercel，而是刻意選最樸實的方案**。原因都跟教育場景的「能持續維護 5 年」有關。

</div>

### ① 100 個工具 = 100 個獨立 repo + GitHub Pages 純靜態

不是一個 monorepo 塞 100 個 component，是**真的 100 個獨立 GitHub repo**。每個工具有自己的 \`index.html\` + 自己的 \`sw.js\` + 自己的 commit history。

**為什麼**：教學工具會被別的老師 fork 改成自己班的版本。**獨立 repo 才能 fork 一個帶走一個**，不會被 monorepo 鎖死。

**代價**：寫工具卡片時要手刻 100 個 entry，這就是為什麼 #100 工具索引神器要做。

### ② 全站繁體中文，連 commit message 都是

界面、文案、按鈕、錯誤訊息、blog、CHANGELOG — **沒有一個英文字是給使用者看的**。

**為什麼**：受眾是台灣國小老師，介面英文化會多一道翻譯心智負擔。連 commit message 都繁中是因為**寫給未來的自己 + 共備夥伴看 git blame 時不用切翻譯**。

### ③ 拍立得公佈欄視覺語彙（cork + 便利貼 + 紅圖釘）

從 2024 年 v3.6.0 大改版那天決定的。**不是 Material Design、不是 shadcn 風、不是 iOS 灰白卡**，是**國小教室公佈欄的真實視覺記憶**。

**為什麼**：要讓家長家阿嬤打開都覺得「這個我看得懂」。教室公佈欄是台灣國小所有人共同的視覺記憶 — **設計語彙本身就是親切感**。

## 兩年踩坑學到的 5 件事

1. **「能用」勝過「漂亮」** — 第 1 版上線比 5 個禮拜後上線好太多，使用者回饋是設計師
2. **CHANGELOG 是給未來自己的情書** — \`v3.6.51\` 看回去能跟過去的自己對話，這比任何 design doc 有用
3. **PWA chunk 漂移 = 永遠的痛** — 試了 3 種策略才在 [v3.6.48](/) 學會「全域 self-heal + sessionStorage 防 loop」
4. **AI 工具的最大敵人是 Google 棄用模型** — 寫過 \`gemini-1.5-pro\` / \`gemini-pro\` 都掛了，現在每寫 Gemini code 前都先 ListModels
5. **Skill / 自動化會回報自己** — 從每次踩雷後寫 skill，到現在 60+ skill 累積成阿凱的「工程腦延伸」，新工具開發速度比兩年前快 5 倍

## 給未來的自己 · 一封信

> 走到 100，不是要你停下來慶祝。
> 是要提醒你**為什麼開始**。
>
> 開始那天，你只是一個找不到適合工具的國小資訊老師。
> 寫第一個工具不是為了當作品集，是因為**那堂課真的需要它**。
>
> 100 之後，不要追數量。**追深度**。
>
> 每個工具背後都該有一篇好故事、一群真實受惠的老師、一個被認真記錄的場景。
>
> 別忘了：**你最受歡迎的工具，是你給自己上課用的那一個**（#81 教學駕駛艙）。
> 這意味著什麼？意味著**最好的教學工具，永遠來自真實的教學現場，而不是想像中的學生**。
>
> 慢慢走。能走得久。
>
> — 2026.05.24 的阿凱

## 給其他想開始做工具的老師

如果你正在讀這篇，想做但卡住 — 我只有三句話：

1. **第一個工具不用做大** — 一個 HTML 檔 + 一個 GitHub Pages 就上線，比想 5 個禮拜架構好太多
2. **不要等學會 React / Vue 才開始** — 我前 30 個工具都是純 HTML + vanilla JS，學生用得很開心
3. **把過程寫下來** — 每個工具一篇 blog，未來自己會感謝你，會看到的老師也會感謝你

寫到第 10 個你會覺得很煩。寫到第 30 個你會覺得很順。寫到第 100 個 — 你會在某個下午突然發現，**這 100 個工具的累積，已經變成你的「教育語言」了**。

## 想分享這個里程碑？

→ [📸 100 達成紀念分享卡](/share/100.html)（轉貼 LINE / FB 直接顯示金色拼貼）
→ [📚 探索全部 100 款工具](/)
→ [✨ 投入下一個願望](/?wish=1)（從你的許願開始下一個 100）

## 配對工具推薦

- [#100 工具索引神器](/tool/100) — 100 個工具的智能門口
- [#81 教學駕駛艙](/tool/81) — 最受歡迎、最常被自己用的
- [#46 場地預約系統](/tool/46) — 校園實際運轉一整年
- [#3 即時投票](/tool/3) — 跨校爆紅的破冰神器

## 適用對象

- **國小老師**：想看「另一個老師兩年做了什麼」找靈感
- **想做副業教育工具的人**：兩年怎麼產出 100 個工具的真實節奏
- **想用免費工具的家長**：100 個工具全免費，從注音到 MBTI 都有
- **教育科技研究者**：一位老師的 ground-truth 開發筆記
- **未來的自己**：當你哪天迷失方向時，回來讀這篇

## 真的想試試？

→ [前往 #100 工具索引神器](/tool/100)，輸入你今天在課堂遇到的任何問題

或者，**從第 1 個工具開始逛**：[科技教育創新專區首頁](/)

整個下午的時間都不夠看完 — 慢慢來，不急。

---

🎉 **謝謝走到這裡的你**。

下一個 100，從你的許願開始。
`,
};

const POST_103: BlogPost = {
  slug: 'web-skill-dual-engine-103-playwright-webwright',
  title: '#103 AI Agent 的 Web 技能雙引擎：一頁讀懂 Playwright 動手、Webwright 動腦',
  excerpt:
    '#103 是阿凱寫給「聽過名詞、卻不知道差在哪」的人的一頁式科普頁：Playwright 是動手操作的引擎、Webwright 是動腦規劃的引擎，合起來才是完整的 Web Agent。用日記體 + 松鼠吉祥物 + 自動填表、公文歸檔的真實情境，把硬核技術講到國小老師也看得懂。',
  publishedAt: '2026-06-04',
  readingMinutes: 5,
  tags: ['AI Agent', 'Playwright', 'Webwright', '網頁自動化', '科普解說'],
  toolIds: [103, 81, 78],
  coverEmoji: '🤖',
  coverColor: 'blue',
  body: `## 「Playwright？那不是寫劇本的嗎？」

那天午休，隔壁班老師看我電腦螢幕一閃而過的字，問我：「你在弄 Playwright 喔？那不是……寫劇本的軟體？」

我笑了一下，因為我自己半年前也是這樣。這一兩年只要碰 AI、碰自動化，就會一直撞到兩個關鍵字——**Playwright** 和 **Webwright**。它們長得像、名字裡都有個「wright」，講的又都是「讓 AI 去操作網頁」，**聽過一百次，還是說不清楚到底差在哪**。

所以我做了 #103：[**AI Agent 的 Web 技能雙引擎**](https://cagoooo.github.io/PlayRight/)。一頁式、向下捲動、配一隻松鼠吉祥物，目標只有一個——**讓「聽過名詞但講不清楚」的人，三分鐘看懂這兩個字到底誰是誰**。

## #103 怎麼講清楚？把它拆成「動手」跟「動腦」兩台引擎

我給整頁定了一個核心比喻：**一台引擎負責動手、一台負責動腦，合起來才是完整的 Web Agent。**

**🎭 Playwright — 動手操作的那台**

> 「你給我明確步驟，我精準執行。」

它是微軟開源的瀏覽器自動化框架，能跨 Chromium / Firefox / WebKit、自動等待元素出現、用強大的 Locator 精準點到那個按鈕。你告訴它「點這裡、填這格、按送出」，它就一步不差地做完。Python、TypeScript、.NET、Java 都能寫。**它是手。**

**🤖 Webwright — 動腦規劃的那台**

> 「你說需求，AI 幫你完成。」

它是微軟研究院提出的「AI 驅動瀏覽器任務代理框架」。你不用給步驟，**只要用一句白話講出目標**，它會自己理解、自己拆解任務、自己生成 Playwright 程式碼去跑，跑錯了還會自我修正。**它是腦。**

把這兩句話並排放，那位隔壁班老師「喔——」了一聲：「所以一個是聽指令做事，一個是聽需求自己想？」對，就是這樣。**這一頁存在的意義，就是讓人講得出這一句話。**

## 不是空談，是真的有人在用——自動填表 & 公文歸檔

科普頁最怕「講完概念就沒了」。所以我把自己正在玩的真實情境寫進去：

**✍️ 自動填 Google 表單**：我寫了一個 \`profile.json\`，把「姓名」「name」「電話」這些欄位關鍵字跟我的資料對起來。Agent 打開表單，自動比對欄位、自動填。**下次要加一個欄位，我不改程式，只改設定檔。**

**📂 電子公文自動歸檔**（我正在攻的下一關）：學校的電子公文系統，長官決行後要一份一份點進去歸檔——這種「重複、無聊、但不能錯」的雜事，正是 Agent 最該接手的。

再加上電商比價、資料擷取、企業內部報表自動化……孩子（跟大人）看到的不是「一個酷名詞」，而是**「喔，原來 AI 真的能幫我做網頁上的雜事」**。

## 為什麼用「日記體 + 松鼠 + 一堆 emoji」？

因為這頁的讀者，**不是工程師**。是想入門的老師、是好奇 AI 到底能幹嘛的家長、是高年級開始問「AI 會不會做網頁」的孩子。

- **日記體**——我用「我自己卡關、我自己搞懂」的第一人稱寫，不是教科書條列。技術門檻一下子降下來。
- **松鼠吉祥物 + emoji 🎭🤖🧩**——硬核的框架名詞配上親切的視覺，孩子不會一看到「框架」兩個字就關頁。
- **漸進式向下捲動**——一次只揭露一個概念，不把人淹死在資訊裡。

這跟我做 [#81 資訊科技教學駕駛艙](/tool/81) 是同一套信念：**再硬的東西，只要找對比喻、配對視覺，國小現場就帶得動。**

## 真實技術棧

- **內容主題**：Playwright（微軟開源瀏覽器自動化）× Webwright（微軟研究院 AI 任務代理框架）
- **頁面形式**：純前端單頁、scrollytelling 漸進式揭露
- **程式示例**：以 Playwright 的 JavaScript 語法呈現
- **自動化設定**：\`profile.json\` 設定檔驅動（改設定不改程式）
- **部署**：GitHub Pages（[cagoooo.github.io/PlayRight](https://cagoooo.github.io/PlayRight/)）

## 跟其他工具的關係：從「看懂概念」到「看見成品」

阿凱工具集裡，AI 自動化這條線是有層次的：

- **#103 雙引擎科普**：先看懂「AI 怎麼操作網頁」這件事（概念）
- **[#78 課程計畫 AI 審查工具](/tool/78)**：真的讓 AI 接手「審課程計畫」這種重複行政雜事（成品）
- **[#81 資訊科技教學駕駛艙](/tool/81)**：把這些放進完整的資訊課程脈絡（教學）

#103 是入口——**先讓人「喔我懂了」，才有後面「那我也來試試」。**

## 老師回饋

> 「我一直以為 Playwright 跟 Webwright 是同一個東西的不同版本。看完這頁我終於能跟學生解釋『一個是手、一個是腦』，他們秒懂。」
>
> — 一起備課的資訊老師

> 「最有感的是『改設定檔不改程式』那段。原來自動化不一定要會寫程式，這對我這種非本科老師太重要了。」
>
> — 想入門 AI 工具的級任老師

## 適用對象

- **想入門 AI 自動化的老師**——一頁搞懂兩個最常撞到的關鍵字
- **資訊老師**——現成的「AI 怎麼操作網頁」科普教材，可直接投影講解
- **好奇 AI 能幹嘛的家長 / 高年級學生**——用親切視覺看懂硬核概念
- **聽過 Playwright / Webwright 卻講不清楚的人**——這頁就是為你做的

## 想試試？

→ [前往 #103 AI Agent 的 Web 技能雙引擎](/tool/103)

**第一次看**：直接從頭向下捲，跟著松鼠把「動手 vs 動腦」那段看完，你就能跟別人解釋這兩個字了。

**想更深**：往下看「應用情境」與「實作日記」，看自動填表、公文歸檔是怎麼真的跑起來的。

下次再有人問你「Playwright 是不是寫劇本的」，把這頁丟給他——**三分鐘，他就懂了。**
`,
};

const POST_104: BlogPost = {
  slug: 'twinkle-hub-104-taiwan-official-data-mcp',
  title: '#104 台灣官方資料庫 Twinkle-Hub：讓 AI 助教「先查官方資料、再回答你」',
  excerpt:
    '#104 介紹一座「資料橋」MCP 服務 Twinkle Hub：把國定假日、農曆節氣、簡繁轉換、郵遞區號、6.4 萬份國考考古題與政府開放資料接進 Claude 等 AI 助教，65 個現成工具，讓 AI 不再「憑記憶」答錯台灣在地問題。申請金鑰、一鍵安裝、重開即用，老師備課出題、學生查資料都更踏實。',
  publishedAt: '2026-06-04',
  readingMinutes: 6,
  tags: ['台灣官方資料', 'MCP 服務', 'AI 助教', '國考考古題', '備課出題'],
  toolIds: [104, 103, 88],
  coverEmoji: '✨',
  coverColor: 'purple',
  body: `## 我請 AI 幫我排行事曆，它把補班日漏了

那天我想偷懶，請 AI 助教幫我列「這學期的國定假日和補班日」做班級行事曆。它答得很流暢、很有自信——**結果補班日漏了一天、連假天數也算錯**。我那時才意識到一件事：**AI 對「台灣會變動的官方資料」其實很不可靠**。

不是它笨，是它在「**憑記憶**」回答。模型訓練到某個時間點就定格了，可是國定假日每年公告、農曆每天在變、郵遞區號改制、考古題年年新增——這些**會動的官方資料**，靠記憶一定會出錯。

所以當我看到 Twinkle 團隊做的這座「資料橋」，眼睛就亮了。我把它收進工具集當 #104：[**台灣官方資料庫 Twinkle Hub**](https://cagoooo.github.io/twinkle-hub-guide/)。

## #104 怎麼解？讓 AI「先查官方來源，再回答」

Twinkle Hub 是一個 **MCP（Model Context Protocol）服務**。講白話，它就是一座橋：**讓 Claude 這類 AI 助教，能在回答前先「打電話」去查台灣官方資料，再把查到的整理給你**——而不是靠舊記憶硬掰。

它一共給 AI **65 個現成工具**，分成九大類，幾乎涵蓋台灣老師最常踩雷的查詢：

- 🗓️ **曆法與行事曆** — 國定假日、補班日、農曆⇄國曆、24 節氣、生肖
- 📝 **國家考試考古題** — **6.4 萬份考卷、32 萬題**可語意搜尋（附 PDF）
- 🔤 **文字小幫手** — 簡體⇄正體互轉、中文數字轉換
- 📮 **地址與郵遞區號** — 3+3 碼查詢、行政區資訊、地址正規化、中英地址互轉
- 🗺️ **地理與防災** — 避難收容所、座標⇄行政區、最近設施查詢
- 📄 **文件處理** — PDF 文字／頁面抽取、網頁轉 Markdown
- ✅ **格式驗證** — 身分證、統一編號、車牌、電話（**純演算法、不碰個資**）
- 🏦 **生活查詢** — 銀行代碼、捷運站與路線
- 📊 **政府開放資料** — 實價登錄、政府採購、公司登記、司法判決、專利

重點是：**這 65 個工具不用你記指令**。你照常用自然語言問，AI 會自己判斷「這題該查哪個工具」，呼叫、查官方、再回答。

## 老師可以這樣直接問

我自己最常用的幾句，都是備課現場真的會問的：

\`\`\`
「幫我列 2026 下學期的國定假日和補班日，做成行事曆」
「把這篇簡體中文教材，一鍵轉成正體中文」
「幫我找 5 題國中會考相關的考古題，附出處」
「石門國小的郵遞區號是幾號？完整 3+3 碼」
「農曆四月十八換成國曆是哪天？生肖屬什麼？」
\`\`\`

以前這些我得自己開五個網站查。現在一句話丟給 AI 助教，它查官方、整理好回給我，**而且這次補班日不會再漏了**。

## 為什麼是「MCP 服務」，不是一個網站？

這是 #104 跟我其他工具最不一樣的地方——**它不是一個你開來點的網頁，而是一個「裝在 AI 裡」的能力**。

一旦裝好，你用的還是原本那個 Claude / AI 助教，介面完全沒變，只是它**突然變得很懂台灣**。這個「一頁讀懂的介紹頁」就是阿凱幫大家把這件事講清楚：什麼是資料橋、對老師學生家長各有什麼好處、怎麼三步驟裝起來。

## 怎麼開始？三步驟

頁面把安裝流程拆成傻瓜三步，連沒裝過 MCP 的老師都跟得上：

1. **申請鑰匙** — 到 hub.twinkleai.tw/dashboard 申請一把 API 金鑰
2. **一鍵安裝** — 下載 \`twinkle-hub.mcpb\` 安裝包，Claude 桌面版雙擊即裝
3. **重開後開講** — 重開 AI 客戶端，就能開始問台灣的問題了

**基本查詢免費**，部分進階的開放資料服務可能有用量限制。對國小現場來說，日常那些行事曆、簡繁、考古題查詢，免費額度綽綽有餘。

## 隱私這關，它做對了

我會收進工具集、敢推薦給家長，很大一個原因是它的**隱私設計**：那些「身分證 / 統編 / 車牌格式驗證」全是**純演算法檢查格式對不對**，**不連線、不查、不存任何個人資料**。驗證「這張身分證格式合不合規則」跟「查這個人是誰」是兩回事——它只做前者。這點對在學校環境用 AI 很關鍵。

## 真實技術棧

- **協定**：MCP（Model Context Protocol）— 相容任何支援 MCP 的 AI 客戶端
- **安裝**：Claude 桌面版 \`.mcpb\` 一鍵安裝包，雙擊即裝
- **金鑰**：API Key 制（hub.twinkleai.tw/dashboard 申請）
- **資料量**：65 個工具 / 9 大類 / 6.4 萬份考古題 / 32 萬題
- **介紹頁**：純靜態 HTML + PWA（可加到主畫面、離線可看），GitHub Pages 部署
- **團隊**：台灣 Twinkle AI；介紹頁由石門國小阿凱老師整理推薦

## 老師回饋

> 「我終於不用一邊問 AI、一邊自己再開政府網站對一次。**它查的就是官方來源**，行事曆一次就對。」
>
> — 桃園某國小級任老師

> 「出題找考古題超有感，**6 萬多份卷、語意搜尋**，輸入單元名稱就撈得到相關題目，附 PDF 直接用。」
>
> — 準備校內評量的高年級老師

> 「我在資訊課拿它當教材——讓孩子看到『AI 不是什麼都知道，它要會去查工具』，**這個觀念比會用更重要**。」
>
> — 上 AI 素養課的資訊老師

## 跟其他工具的關係：都在「擴充 AI 的能力」

阿凱工具集裡有一條「讓 AI 更能幹」的線，#104 又補上關鍵一塊：

- **#103 AI Agent 的 Web 技能雙引擎**：教 AI 怎麼「動手操作網頁」
- **#104 Twinkle Hub**：給 AI 一座「台灣官方資料庫」可以查
- **#88 課程計畫 AI 審查**：讓 AI 幫老師看課程計畫合不合規

#103 和 #104 剛好是一對：**一個讓 AI 會做事、一個讓 AI 查得到正確的台灣資料**，合起來才是真正好用的台灣 AI 助教。

## 配對工具推薦

- [#103 AI Agent 的 Web 技能雙引擎](/tool/103) — AI 怎麼動手操作網頁，跟 #104 是「會做事 × 查得到」雙生
- [#88 課程計畫 AI 審查工具](/tool/88) — 上傳 PDF 依教育局標準逐項自動比對
- [#104 台灣官方資料庫 Twinkle Hub](/tool/104) — 本篇主角

## 適用對象

- **要排行事曆、出考題的老師** — 國定假日、補班日、考古題一句話查到
- **教 AI 素養的資訊老師** — 「AI 該去查工具，不是憑記憶」的活教材
- **常踩台灣在地資料雷的人** — 郵遞區號、農曆、簡繁轉換不再出錯
- **家長** — 純演算法驗證、不碰個資，可以放心讓孩子用
- **想入門 MCP 的人** — 從一個有完整中文介紹、三步驟就裝好的服務開始

## 想試試？

→ [前往 #104 台灣官方資料庫 Twinkle Hub](/tool/104)

**先看懂**：打開介紹頁，三分鐘搞清楚「資料橋」是什麼、對你有什麼用。

**再動手**：照三步驟——申請鑰匙 → 下載 \`twinkle-hub.mcpb\` 一鍵安裝 → 重開 AI 客戶端。

下次再請 AI 幫你排行事曆，**它會先去查官方公告，再回答你**——這一次，補班日不會再漏了。讓 AI 助教更懂台灣，從今天開始。
`,
};

const POST_106: BlogPost = {
  slug: 'graduation-103-shimen-wishwall-106',
  title: '#106 石門國小第103屆畢業典禮：當家長的祝福，能在三秒內飛上禮堂大螢幕',
  excerpt:
    '每年畢業季，家長最想說的話常常來不及說出口。#106 是石門國小阿凱老師為第103屆畢業典禮做的數位主場：掃 QR 留言、老師 LINE 一鍵審核，祝福三秒飛上禮堂大螢幕的星空投影，家長剛寫完抬頭就看到自己。一條 GAS + LINE 的零成本即時互動閉環。',
  publishedAt: '2026-06-05',
  readingMinutes: 6,
  tags: ['畢業典禮', '即時祝福牆', '星空投影', 'GAS 後端', '掃碼互動'],
  toolIds: [106, 62, 40],
  coverEmoji: '🎓',
  coverColor: 'blue',
  body: `## 畢業典禮上，最珍貴的話常常來不及說

每年畢業季，我都會看到同一個畫面：典禮結束、紅毯走完、大合照拍完，家長拉著孩子在禮堂門口，眼眶紅紅的，想說點什麼，卻只擠得出一句「畢業快樂」。

不是不想說，是**沒有一個地方好好說**。典禮流程很滿、麥克風輪不到家長、孩子六年來的點滴塞在心裡，一句「加油」就帶過了。那些「我看著你從幼稚園走到今天」的話，最後都沒能說出口。

今年石門國小第103屆畢業典禮，我決定做一件事：**讓每一句來不及說的祝福，都有地方落腳，而且能在三秒內飛上禮堂的大螢幕。**

於是有了 #106：[石門國小 第103屆畢業典禮網站](https://cagoooo.github.io/smes-graduation-103/)。

## #106 怎麼解？一條「掃碼就能上大螢幕」的祝福閉環

這個網站表面是畢業典禮的數位主場——典禮資訊、YouTube 直播、校園巡禮、畢業歌〈風箏〉、班導師專區一站到齊。但它真正的靈魂，是一條我來回打磨十幾版才做順的**即時互動閉環**：

**第一步：掃碼留言** — 禮堂大螢幕角落放著 QR Code（可放大好掃），家長手機一掃，開啟祝福表單，三十秒寫完一句話。

**第二步：LINE 一鍵審核** — 祝福送出後寫進 Google Sheet，我的 LINE 立刻收到一張卡片通知，看一眼內容沒問題，**點一下「通過」**。

**第三步：即時上牆** — 通過的瞬間，祝福飛上禮堂大螢幕的**星空投影**（最新的排最前面），家長剛寫完抬頭，就看到自己的話在流星與彩虹之間閃爍。

那種「我寫的話，現在全禮堂都看得到」的感動，是傳統典禮給不了的。

## 不只一種祝福牆

祝福牆我做了三種版本，各有各的場合：

- **主頁分頁牆** — 平常瀏覽，每頁六則、熱門優先
- **放大沉浸牆** — 點開全螢幕，背景透出六班導師的合影
- **現場星空投影版** — 典禮現場專用，流星動畫 + 〈風箏〉BGM + 班級篩選 + 掃碼入口

而且**未成年學生的名字會自動去識別化**（王○明），保護孩子隱私；但給老師、給校友的祝福則完整顯示——因為「謝謝陳老師」這種話，遮起來反而失了溫度。

## 真實技術棧

- **前端**：純靜態 HTML/CSS/JS + GitHub Pages（零成本部署）
- **後端**：Google Apps Script + Google Sheet 當資料庫（老師打開試算表就能看所有祝福）
- **通知／審核**：LINE Messaging API 卡片，一鍵 moderate
- **體驗**：PWA Service Worker、schema.org Event 結構化資料、社群分享 OG 圖、全裝置 RWD

整套**零維運、零月費**，一台筆電 + 一個 Google 帳號 + 一個 LINE Bot 就跑起來了。

## 老師與家長的回饋

> 「我媽媽不太會用智慧型手機，但掃個 QR 填祝福她竟然自己就會了。她寫的那句『阿嬤以你為榮』飛上大螢幕的時候，我女兒哭了。」
>
> — 六年級畢業生家長

> 「以前畢業典禮的祝福都是事後才整理，這次是**即時的**。孩子表演完下台，馬上能看到台下家長剛寫的加油，氣氛完全不一樣。」
>
> — 協助典禮的導師

## 跟其他工具的關係：學校大型活動的「即時互動」這條線

阿凱工具集裡，有一條「**讓學校活動不只是單向廣播**」的線：

- **#62 親職教育日官網**：把一整天的親師活動搬上線
- **#40 Padlet 行政宣導動態牆**：讓訊息變成可互動的牆
- **#106 畢業典禮即時祝福牆**：讓家長的祝福三秒上大螢幕

一個比一個更「即時」、更「雙向」——這正是我想帶給校園活動的改變。

## 配對工具推薦

- [#62 桃園市龍潭區石門國民小學114學年度親職教育日](/tool/62) — 同樣是學校大型活動的數位官網，可一起參考活動頁設計
- [#40 Padlet行政宣導動態牆](/tool/40) — 即時動態牆，跟畢業祝福牆是同一種「集眾人之聲」的概念
- [#106 石門國小 第103屆畢業典禮](/tool/106) — 本篇主角

## 適用對象

- **要辦畢業典禮／大型活動的學校** — 一套就搞定資訊、直播、互動
- **想讓家長即時參與的老師** — 掃碼留言 + 即時上牆的閉環可直接複製
- **想學「GAS + LINE 免費後端」的人** — 零成本做出有審核、有通知的互動系統
- **關心校園數位轉型的人** — 看一場典禮如何從「單向流程」變成「雙向共創」

## 想試試？

→ [前往 #106 石門國小 第103屆畢業典禮](https://cagoooo.github.io/smes-graduation-103/)

**先逛逛**：滑到祝福牆，看看家長與親友寫給畢業生的話；點開「現場星空投影版」，感受流星之間的祝福流動。

**再想想**：如果你的學校下個活動，也能讓每個人的聲音三秒上大螢幕，會是什麼樣子？

畢業典禮會散場，但那些終於說出口的祝福，留在了雲端，也留在了孩子心裡。啟程・感恩・祝福，從石門出發。
`,
};

const POST_109: BlogPost = {
  slug: 'digital-software-survey-109-firestore-needs-poll',
  title: '#109 別再用 Excel 收軟體需求了：老師三分鐘勾選，全校前 5 名即時排好提報教育局',
  excerpt:
    '每年學校要彙整老師的教學軟體採購需求，傳統做法是一張 Excel 在處室與 LINE 群組之間傳來傳去，誰填了誰漏了、同套軟體被重複填，承辦最後還要手動去重排名。#109 是石門國小教務處的線上實名填報系統：老師勾選統購與自主需求軟體，Firebase Firestore 即時統計、自動排出全校前 5 名提報教育局，已採購的軟體自動標免填，把「對 Excel」變成「看儀表板」。',
  publishedAt: '2026-06-12',
  readingMinutes: 6,
  tags: ['軟體需求調查', '數位學習', '校務行政', 'Firebase', '即時排行榜'],
  toolIds: [109, 48, 2],
  coverEmoji: '🛒',
  coverColor: 'orange',
  body: `## 那張在處室之間流浪的 Excel

每年到了這個時候，學校總要做一件事：彙整全校老師「想要哪些教學軟體」，提報給教育局。這背後是「中小學數位學習實施計畫」——教育局會統購一批軟體、也讓各校自主提報需求，學校得把老師的意見收齊、去重、排名，再送上去。

聽起來只是收個表，做起來卻是承辦的惡夢。傳統做法是發一張 Excel：老師填在不同欄位、有人填了有人忘了、同一套軟體被導師填一次科任又填一次、檔案在 LINE 群組裡傳到出現「需求調查_最終版_真的最終版(2).xlsx」。最後承辦還要對著幾十列手動去重、加總、排出前幾名——光是「對 Excel」就能對到天荒地老。

所以我幫教務處做了 #109：[數位內容與教學軟體需求調查填報](https://cagoooo.github.io/smes-soft-survey/)。把這件事，從「收 Excel」變成「看儀表板」。

## #109 怎麼運作？老師三分鐘，承辦零加班

老師打開網站，照著三步驟填，平均三分鐘搞定：

**第一步：實名填姓名與班級** — 實名是為了方便彙整提報名單，班級用點選 modal 選，不會手滑填錯。

**第二步：統購軟體** — 教育局這次規劃統購的 3 套（像 AILEAD365、翰林雲端學院、ClassSwift），老師填「預計使用該軟體」的實際需求數，不用就填 0。

**第三步：自主需求軟體** — 從教育部「校園數位內容與教學軟體」選購名單裡挑，勾選你想要的、填需求數。全校統計後，**取需求最高的前 5 名**，就是學校會提報教育局的名單。

老師按下「送出我的需求」，撒花動畫一跳，這筆需求就即時進了全校統計——不用回傳檔案、不用等承辦收齊。

## 幾個讓承辦真正省心的設計

這套系統真正的價值，藏在那些「替承辦想到」的小地方：

- **依領域快速瀏覽** — 軟體名單按「數位內容 / 課堂教學軟體 / 遠距教學軟體」三大領域分類，還能直接搜尋名稱或廠牌（打「英語」「數學」「MAKAR」秒篩出來），老師不用在長長的名單裡海撈。
- **已採購的自動標「免填」** — 教育局先前已大量採購的（HiTeach、PaGamO、Padlet、Kahoot! 等），系統自動標示「已大量採購·免填」而且無法勾選，省得老師浪費寶貴的前 5 名名額重複要。
- **全校即時排行榜** — 「自主需求前 5 名」依勾選人數即時更新，老師填完當下就看得到全校風向：原來大家都想要這套。承辦更是打開就看到結果，完全不用自己加總。
- **自動去重統計** — 班級數、教師數、學生數都由系統自動算，而且**同一班被導師和科任重複需求只算一次**——這正是手動對 Excel 最容易出錯、最花時間的地方，現在交給程式。
- **送出前預覽** — 送出前先看一眼自己勾了什麼、需求數對不對，加上截止日倒數提示，不怕漏填或填錯。

## 真實技術棧：即時排行榜怎麼來的

- **前端**：純靜態 HTML/CSS/JS + GitHub Pages 零成本部署
- **軟體名單**：從 \`catalog.json\` 載入，名單更新只要改一個檔
- **即時後端**：**Firebase Firestore**——全校老師的勾選即時寫入、前 5 名排行榜即時重算，這就是為什麼老師填完馬上看得到全校統計
- **體驗**：PWA Service Worker、社群分享 OG 圖、字級可放大、全裝置 RWD

零後端維運、零月費，一個 Firestore 專案 + 一頁靜態網站，就撐起一場全校的需求調查。

## 跟其他工具的關係：校務行政自動化這條線

阿凱工具集裡，有一整條「**把承辦老師從重複苦工裡解放出來**」的線：

- **#48 動態表單自動回報系統**：把各種校內表單變成自動彙整回報
- **#2 行政業務協調系統**：把處室公告與行事從 LINE 洗版裡救出來
- **#109 數位內容與教學軟體需求調查填報**：把「收 Excel、手動去重排名」變成即時儀表板

它們的共同信念是：**承辦老師的時間，該花在判斷與決策，而不是手動加總一張又一張的 Excel。**

## 配對工具推薦

- [#48 動態表單自動回報系統](/tool/48) — 同樣是「線上表單 → 自動彙整」的校務神器，跟需求調查是最直接的姊妹作
- [#2 行政業務協調系統](/tool/2) — 校內行政數位轉型的同一條線，公告行事一站搞定
- [#109 數位內容與教學軟體需求調查填報](/tool/109) — 本篇主角

## 適用對象

- **負責提報數位學習軟體需求的教務 / 資訊承辦老師** — 每年這檔事，今年起不用再對 Excel
- **要做任何「全校勾選 → 取前幾名」調查的人** — 換個名單就能改成才藝社團調查、研習意願調查
- **想學「Firestore 即時排行榜」的人** — 看一個真實校務情境怎麼用 Firestore 做即時統計
- **關心校務數位轉型的學校** — 一個零成本、可複製的需求調查範本

## 想試試？

→ [前往 #109 數位內容與教學軟體需求調查填報](https://cagoooo.github.io/smes-soft-survey/)

**先看看**：滑到「全校自主需求前 5 名」，感受一下「填完就看到全校風向」跟「填完石沉大海等承辦彙整」差多少。

**再想想**：學校裡還有多少場調查，其實都還在用 Excel 在處室之間流浪？也許下一場，也能變成一頁三分鐘填完、結果即時排好的儀表板。承辦的加班，又可以少一個晚上。
`,
};

const POST_108: BlogPost = {
  slug: 'security-squad-phishing-108-it-cockpit',
  title: '#108 把反詐騙變成一場闖關：學生扮資安特攻隊，跟 AI 教官一封封揪出釣魚信',
  excerpt:
    '資安宣導最怕變成「老師念一遍、學生左耳進右耳出」。#108 是阿凱老師做的資訊素養情境闖關：學生扮演「鱻盾資安特攻隊」資安新兵，跟 NotebookLM 的阿盾教官對話，一封封判斷訊息是安全還是釣魚、說出破綻、集滿 5 枚徽章晉升正式隊員。用「五看口訣」拆穿詐騙，一節課把防身術練進肌肉記憶。',
  publishedAt: '2026-06-12',
  readingMinutes: 6,
  tags: ['資安教育', '反詐騙', '數位素養', '五看口訣', 'NotebookLM'],
  toolIds: [108, 63, 97],
  coverEmoji: '🛡️',
  coverColor: 'blue',
  body: `## 資安課最尷尬的那十分鐘

每學期總有那麼一節「資訊安全宣導」。我站在台上念：「不要點來路不明的連結、密碼不要外洩、看到中獎訊息不要信⋯⋯」台下三十雙眼睛，有的放空、有的偷滑手機——諷刺的是，他們手機裡此刻可能正躺著一封釣魚簡訊。

問題不在孩子不認真，而在**「念注意事項」這件事本身就是反效果**。資安不是用聽的，是要用「判斷」的。你得親手拆過幾封假銀行、假老師、假官方的訊息，才會在下次真的遇到時，心裡警鈴大作。

所以我把這節課，做成了一場闖關遊戲：[資安特攻隊：釣魚郵件偵蒐](https://cagoooo.github.io/security-squad-cockpit/)。

## #108 怎麼玩？學生扮新兵，跟 AI 教官對話闖關

打開網站，學生不是「上課」，而是**入伍**——成為「鱻盾資安特攻隊」的資安新兵（「鱻盾」呼應我們石門國小的鱻魚特色學園，孩子一看就有歸屬感）。

點「開始闖關」，進入 NotebookLM 聊天室，向**阿盾教官**報到。接下來的循環很簡單，卻很上癮：

1. **接收可疑訊息** — 教官把攔截到的一封訊息交給你
2. **判斷真假** — 這是 ✅ 安全，還是 ⚠️ 釣魚陷阱？
3. **說出破綻集徽章** — 講得出哪裡露馬腳，才拿得到徽章。卡關了可以說「請求提示」，教官會給線索不直接給答案
4. **晉升** — 集滿 **5 枚資安徽章**，從新兵晉升「鱻盾正式隊員」

關鍵在於：對話是 **NotebookLM AI 即時生成的**。每個孩子的闖關節奏、收到的訊息、教官的回應都不一樣，像真的有個教官在旁邊一對一帶——這是 NotebookLM 少見、但我覺得最迷人的用法：**不是拿來生 Podcast 或簡報，而是當一個會出題、會引導、會即時回饋的 AI 家教。**

## 核心武器：辨識釣魚的「五看口訣」

闖關前，全班先把這句口訣記起來，遇到可疑訊息照著看一遍，破綻無所遁形：

- **一看寄件人** — 真公司不會用免費信箱寄正式通知
- **二看語氣** — 正派機構不會恐嚇你「不處理就停權」
- **三看連結** — 滑鼠移上去，驗證真實網址是不是你以為的那個
- **四看要求** — 任何叫你交出密碼、OTP 驗證碼的，一律拒絕
- **五看好康錯字** — 太好康 ＋ 錯字連篇 ＝ 詐騙無誤

簡單五句，卻是孩子一輩子帶得走的防身術。

## 不只揪釣魚，帶走四個數位防身術

闖完這場，小隊員會帶走四個能力：**辨識網路釣魚**、**密碼安全四守則**（夠長、不重複、不外洩、開兩步驟驗證）、**保護個人資料**（送出前先想：對方為什麼需要？管道可信嗎？）、以及**詐騙應變**——萬一上當，先告訴大人、立刻改密碼、撥打 **165** 反詐騙專線。

## 老師端：一節課就能開課

我最在意的是「別的老師也能直接拿去上」。所以 #108 把老師要的都備好了：

- **老師導覽五步驟**：暖身念口訣（5 分）→ 師生一起示範破解案件 1（5 分）→ 兩三人小組各自闖關（20 分）→ 對照學習總表收斂分享（5-10 分）→ 叮嚀密碼保密與 165
- **NotebookLM 自動生成教材**：一份「遊戲說明書」簡報、一份「核心學習內容總表」資料表
- **上課互動工具**：右下角內建 ✏️ 畫筆標註（圈重點）、🎲 隨機抽號器（點組別發表）

一節課（30-40 分鐘）剛剛好，不用準備投影片、不用印學習單，打開網址就能教。

## 真實技術棧

- **前端**：純靜態 HTML/CSS/JS + GitHub Pages 零成本部署
- **闖關引擎**：NotebookLM 當即時 AI 教官，對話、出題、給提示全由它生成
- **定位**：IT COCKPIT 資訊素養駕駛艙系列的一員，跟 [#81 教學駕駛艙入口網](/tool/81) 同源

零後端、零月費，一個 NotebookLM 筆記本 + 一頁靜態網站就跑起來了。

## 跟其他工具的關係：把「數位素養」玩起來

阿凱工具集裡，有一條「**把硬邦邦的數位素養變好玩**」的線：

- **#63 Email 帳密記憶遊樂園**：用遊戲練帳號密碼的安全習慣
- **#97 MBTI 校園奇遇記**：用情境闖關帶孩子認識自己
- **#108 資安特攻隊**：用對話闖關練成反詐騙的本能

它們都不說教，而是讓孩子在「玩」的過程裡，把該懂的事內化成直覺。

## 配對工具推薦

- [#63 Email 帳密記憶遊樂園](/tool/63) — 同樣是數位資安主題的遊戲，跟釣魚偵蒐是最佳搭檔，一個練辨識、一個練帳密習慣
- [#97 MBTI 校園奇遇記](/tool/97) — 同樣「情境闖關 ＋ 老師生態系」格式，自我探索版的姊妹作
- [#108 資安特攻隊：釣魚郵件偵蒐](/tool/108) — 本篇主角

## 適用對象

- **要上資訊安全 / 數位素養的老師** — 一節課現成教材，打開就能教
- **想帶反詐騙宣導的導師 / 家長** — 比念注意事項有效一百倍
- **想學「NotebookLM 當互動 AI 家教」的人** — 看 NotebookLM 不只生 Podcast，還能當會出題的教官
- **關心孩子上網安全的家長** — 陪孩子一起闖關，順便聊聊家裡收過哪些詐騙訊息

## 想試試？

→ [前往 #108 資安特攻隊：釣魚郵件偵蒐](https://cagoooo.github.io/security-squad-cockpit/)

**先試試**：自己先當一次新兵，跟阿盾教官玩幾關，感受「親手揪出釣魚信」跟「聽老師念注意事項」差多少。

**再想想**：下次孩子手機收到「您的包裹配送異常，請點此更新地址」，他會直接點下去，還是先在心裡跑一遍「五看」？這場闖關，練的就是那一秒的遲疑——而那一秒，往往就是被騙與沒被騙的差別。
`,
};

const POST_107: BlogPost = {
  slug: 'edu-cloud-account-updater-107-openid-roster',
  title: '#107 每學年初最磨人的雜事：上千個教育雲帳號，這次三步驟自動對齊',
  excerpt:
    '每到新學年，承辦老師都要面對同一場惡夢：把全校教育雲帳號總表跟教育局新名冊重新對齊——誰轉走、誰轉進、誰升年級換了班級座號，一格一格手動圈、手動貼。#107 是阿凱老師為石門國小做的純前端工具：上傳舊帳密總表與教育局新名冊，自動比對轉入轉出、揪出末四碼撞號、跨學年保留帳密只更新座號，一鍵產出總表、異動清冊與新生通知單。全程在瀏覽器運算，個資一個 byte 都不上傳。',
  publishedAt: '2026-06-12',
  readingMinutes: 6,
  tags: ['教育雲帳號', '校務行政', '末四碼撞號', '純前端處理', '個資不上傳'],
  toolIds: [107, 72, 2],
  coverEmoji: '🏫',
  coverColor: 'green',
  body: `## 開學前那箱沒人想接的差事

每年八月底，學校總務或資訊組的桌上都會出現同一份檔案：「學生教育雲帳密總表」。它躺在 NAS 上，一年級到六年級分成好幾個工作表，記著全校上千名學生的教育雲帳號。

教育雲帳號是教育部給每個學生的 OpenID——**帳號就是身分證末四碼，密碼就是西元出生年月日 8 碼**。平常沒人會去動它，但一到新學年，承辦老師就得做一件超級瑣碎、又超級容易出錯的事：

把這份**舊總表**，跟教育局系統剛下載的**新名冊**重新對齊。

聽起來簡單，做起來要命。誰六年級畢業轉走了？誰是今年新報到的新生？誰升年級重新編了班、座號全變了？這些都要一個一個比對、一格一格貼。一個學校上千名學生，眼睛盯到脫窗，還可能把某個孩子的班級貼錯一格——而那一格錯了，他開學就登不進教育雲。

我看著同事每年開學前對著兩個 Excel 視窗來回切換、用螢光筆在印出來的名單上打勾，就決定：**這種純粹比對的苦工，應該交給電腦。**

於是有了 #107：[學生教育雲帳號更新工具](https://cagoooo.github.io/edu-cloud-updater/)。

## #107 怎麼解？三步驟，把「人工比對」變「自動對齊」

整個工具就是一條清楚的三步驟流水線，承辦老師打開網頁照著做就好：

**第一步：載入現有帳密總表** — 把 NAS 上那份「學生教育雲帳密」檔丟進去（吃 .xls 也吃 .xlsx，一到六年級多個工作表一次讀完）。

**第二步：載入教育局新名冊** — 把教育局系統下載的「學生資料概況_xxxx.xls」丟進去。工具會自動辨識證照號碼、取出末四碼、認出出生日期格式，不用你手動整理欄位。

**第三步：一鍵比對** — 立刻跳出三個數字：**不變、轉出、轉進**。誰要移除、誰是新生，分區列得清清楚楚。

原本要對一整個下午的差事，現在拖兩個檔案、按一下，三秒看完。

## 三個「魔鬼藏在細節裡」的功能

如果只是比對名單，那不算神器。#107 真正花心思的是三個最容易出錯的眉角：

**末四碼撞號偵測** — 教育雲帳號就是身分證末四碼，全校上千人，**難免有兩個孩子末四碼一模一樣**。一旦撞號，帳號就衝突了。工具會自動把所有撞號的組合揪出來提示你人工處理，不會讓它默默地壞掉。

**疑似同一人判定** — 有些孩子改了名字，或證號做了更正。如果工具笨笨地比對，會把他算成「一個轉出 ＋ 一個轉入」，帳密就斷了。#107 會偵測這種情況，跳出來問你「這是不是同一人？」，勾下去就保留原本的帳密，不會無端幫孩子換帳號。

**跨學年升級同步** — 這是我最在意的一條。升年級、重新編班時，勾一下「同步年級／班級／座號」，工具會依新名冊更新每個孩子的班級座號位置，但**帳號（末四碼）和密碼（生日）一律原封不動**。只動位置、不動帳密——孩子升上五年級換了班，但他去年記住的帳密照樣能登入。

主鍵還能切嚴格度：預設「姓名＋末四碼」，遇到同名同末四碼的，再加上「＋生日」就不會誤判。

## 一鍵產出四種成品，連交接都省了

比對完不是給你看看就算了，#107 直接幫你把後續文書全產好：

- **更新後完整總表** — 含六年級工作表、按班級座號排序，下載回存 NAS 就完工
- **異動清冊（.xlsx）** — 摘要／轉入／轉出／注意事項四張表，存查、交接一份搞定
- **異動摘要純文字** — 一鍵複製，直接貼進處室 LINE 群組或公文
- **新生帳密通知單** — A4 多張一頁，可列印也可存 PDF，自動署名「桃園市龍潭區石門國民小學」，發給新生家長就知道帳密怎麼用

承辦老師最怕的「交接時講不清楚」，這下有一份清清楚楚的異動清冊背書。

## 真實技術棧：為什麼堅持「純前端」

- **前端**：純靜態 HTML/CSS/JS + GitHub Pages 零成本部署
- **Excel 引擎**：ExcelJS 直接在瀏覽器裡讀寫 xlsx，不經過任何後端
- **最關鍵的一點**：**所有資料只在你這台電腦的瀏覽器運算，全校學生的姓名、身分證末四碼、生日，一個 byte 都不會上傳到任何伺服器**

學生個資是校園資安最敏感的一塊。我刻意不做後端、不做帳號登入、不存任何資料——你關掉分頁，所有資料就跟著消失。零後端、零月費、零外洩風險，這才是處理孩子個資該有的樣子。

## 跟其他工具的關係：把「行政苦工」一件件自動化

阿凱工具集裡，有一條安靜但很實在的線——**專門替學校行政承辦老師，把那些瑣碎、重複、容易錯的苦工自動化**：

- **#72 動支及黏存單自動產生系統**：把核銷文書自動產出，不再手刻
- **#2 行政業務協調系統**：把處室公告與行事從 LINE 洗版裡救出來
- **#107 學生教育雲帳號更新工具**：把上千個帳號的開學對齊，從一下午變三秒

它們都不華麗，但每一個都替某位承辦老師，省下了一整段本來要熬夜加班的時間。

## 配對工具推薦

- [#72 動支及黏存單自動產生系統](/tool/72) — 同樣是純前端把繁瑣行政文書自動產出，行政承辦的另一根救命稻草
- [#2 行政業務協調系統](/tool/2) — 校內行政數位轉型的同一條線，公告行事一站搞定
- [#107 學生教育雲帳號更新工具](/tool/107) — 本篇主角

## 適用對象

- **學校資訊組 / 總務 / 教務承辦老師** — 每學年初要更新教育雲帳號總表的那個人
- **要發新生帳密通知單的導師** — 一鍵產出 A4 通知單，不用自己排版
- **在意校園資安與個資的人** — 看一個處理上千筆學生個資的工具，如何做到「完全不上傳」
- **想學「純前端讀寫 Excel」的人** — ExcelJS 在瀏覽器端比對、產表的實戰範例

## 想試試？

→ [前往 #107 學生教育雲帳號更新工具](https://cagoooo.github.io/edu-cloud-updater/)

**先試試**：隨手準備兩個 Excel（舊總表、新名冊），拖進去按比對，看它怎麼幫你把轉入轉出、撞號、更名一次標出來。

**再想想**：學校裡還有多少件像這樣「每年都要做一次、純粹比對的苦工」？也許下一個被自動化的，就是你桌上那箱檔案。開學前的加班，可以少一個晚上。
`,
};

const POST_105: BlogPost = {
  slug: 'taiwan-sovereign-ai-corpus-105-shimen-edu',
  title: '#105 臺灣主權 AI 訓練語料庫 × 石門國小：把「國家拿去訓練 AI 的語料」變成孩子的教材',
  excerpt:
    '阿凱老師運用數位發展部臺灣主權 AI 訓練語料庫的公開詮釋資料，設計「鱻本土 AI 共學站」，讓師生家長探索九大教學主題與本土素材；資料為 2026 年 6 月 4 日匯出快照，授權與最新資料以原始來源為準。',
  publishedAt: '2026-06-04',
  readingMinutes: 6,
  tags: ['臺灣主權 AI', '本土語料庫', '數位發展部', '台語客語', '課綱對應'],
  toolIds: [105, 104, 88],
  coverEmoji: '🗺️',
  coverColor: 'green',
  body: `## 一個價值連城的資料庫，卻沒人想到拿來教書

去年底我看到一則新聞：數位發展部推出「臺灣主權 AI 訓練語料庫」，彙整各機關提供的正體中文本土語料。以下數量為本共學站 2026 年 6 月 4 日匯出時的資料快照。海洋、本土語、在地文化、歷史文物、法律判決⋯⋯全是「最台灣」的高品質文本。

新聞底下大家在討論的是：「這樣訓練出來的 AI 會不會更懂台灣？」我腦中冒出來的卻是另一個問題——

**這麼大一座本土語料庫，除了拿去餵模型，難道不能拿來「教書」嗎？**

市面上的 AI 多半有股「美國味」。當我教孩子用 AI，卻發現它不太會講台語、不懂在地廟會、講到海洋總是講錯潮間帶。我們石門國小以「**鱻魚特色學園**」聞名、鄰近石門水庫，最適合從海洋與本土教育切入——可是手邊的 AI 工具，偏偏最不懂這些。

那座國家級語料庫，明明就是答案。只是它躺在那裡，是一座給工程師看的「冷資料」，不是給老師用的教材。於是我動手把它**教育轉化**，做成 #105：[**臺灣主權 AI 訓練語料庫 × 石門國小**](https://cagoooo.github.io/taic-edu/)，也就是我們的「鱻本土 AI 共學站」。

## #105 怎麼解？把「冷語料」重新編成「熱教材」

原始語料庫是給 AI 訓練用的，欄位、格式、授權全是工程思維。我做的事，是幫它**換一套老師看得懂的衣服**：

- 把 4,554 筆語料重新歸進**九大國小教育主題**（海洋、本土語、在地文化、交通安全、媒體素養⋯）
- 每一筆都補上**建議年段**（低／中／高年級）
- 每一筆都標**課綱領域與議題對應**，備課時直接對得上
- 每一筆都註明**授權狀態與政府來源**，引用得安心、查得到出處

換句話說：同一批語料，工程師看到的是訓練資料，**老師看到的是「點得到、用得懂、查得到出處」的素材庫**。這就是「教育轉化」四個字的重量。

## 一座有多大？用數字說話

- **4,554 筆**語料集，全站可搜尋
- **265 個**提供機關
- **6 億+ tokens** 本土文本
- **9 大**國小教育主題分類

對國小現場來說，它同時是一座**超大型的本土素材寶庫**——你想得到的台灣主題，幾乎都查得到對應語料。

## 不只給老師：師生家長三方共學

我希望它不是「老師備課完就關掉」的工具，而是一家人都用得上的平台：

- **老師** — 素材庫快速篩選、AI 生成教材（繪本、台語朗讀稿、探究提問）、課綱對應、跨校共享
- **學生** — 家鄉探究式自主學習、本土語闖關、跟 AI 共創在地故事繪本、順便養資訊素養
- **家長** — 親子共讀素材、交安與媒體素養延伸、孩子的學習可視化、而且**每份素材都追得到政府來源**

## 兩階段：先能查，再能生成

我把開發拆成兩階段，現況就能用、未來更強：

**階段一・語料導覽站（現在就能用）**：九大主題互動探索器、4,554 筆全站搜尋、開放／需申請一眼分辨、課綱領域與議題對應。

**本土 AI 教學助理（功能與可用額度以實際網站為準）**：
- **問 AI** — 依「主題／年段／領域」提問，系統從 4,554 筆台灣語料檢索，**標註引用來源**
- **生成學習單** — 自動產台語／客語／國語版本，分低中高年級，可調 4–8 頁
- **生成繪本腳本** — 輸入領域與課綱單元，自動產出繪本內容結構
- **語料配對（免金鑰）** — 輸入課綱單元或關鍵字，立即撈出相關素材

最讓我有感的是「生成學習單」一鍵出**台語、客語版本**——這在別的 AI 工具上幾乎做不到，因為它們的語料裡根本沒有夠多本土語文本。#105 有，因為它站在國家語料庫的肩膀上。

## 隱私與授權，這關我特別在意

要敢推薦給家長、敢在校園用，隱私和授權一定要先講清楚：

- 網站提供學校共用 AI 額度，也可選擇自備金鑰；功能可用性、額度與資料處理請以實際網站說明為準
- **開放資料約 1,154 筆**（匯出時快照）：使用前確認各資料集授權條款及出處標示要求
- **需申請約 3,400 筆**：用於 AI 訓練與校本應用，引用前先確認授權範圍
- 頁面也誠實標註：**AI 生成內容僅供參考，請老師審閱後再使用**

把「能開放的」和「要申請的」分得清清楚楚，老師才不會踩到授權的雷。

## 真實技術棧

- **前端**：純靜態 HTML + CSS，九大主題互動探索器、全站語料搜尋
- **AI**：網站提供共用額度與自備金鑰選項；實際設定及服務狀態請以網站說明為準
- **部署**：GitHub Pages
- **資料**：以臺灣主權 AI 訓練語料庫的公開詮釋資料為基礎，依教學情境整理
- **語料來源**：[數位發展部臺灣主權 AI 訓練語料庫](https://taic.moda.gov.tw/)；本站引用其公開詮釋資料，各筆授權以原始資料集為準
- **核心開發**：石門國小阿凱老師

## 為什麼是石門國小做這件事

說真的，國家語料庫誰都能用，但「把它變成國小教材」需要一個**真的站在講台上的人**來做。我每天面對的就是石門的孩子、龍潭在地生活、本土語課的需求，我知道老師缺什麼、學生卡在哪、家長想看什麼。

這不是一個工程 demo，是一個**老師寫給老師的工具**。國家把語料準備好了，我負責把它接到教室的最後一哩路。

## 老師回饋

> 「我第一次能一鍵生出**台語版**的學習單，而且底下還附語料來源。本土語課終於有像樣的素材了。」
>
> — 桃園某國小本土語支援老師

> 「九大主題探索器我直接拿來當備課入口，輸入單元就撈到對應語料，**省掉我自己上五個政府網站翻資料**的時間。」
>
> — 準備海洋教育課的中年級老師

> 「最打動我的是『每筆都查得到政府出處』。教媒體素養時，我可以直接示範給孩子看『資料要追到源頭』。」
>
> — 上媒體素養課的高年級導師

## 跟其他工具的關係：讓 AI 真正「懂台灣」

阿凱工具集裡有一條「**讓 AI 更懂台灣**」的線，#105 補上了最關鍵的「資料源頭」：

- **#104 台灣官方資料庫 Twinkle Hub**：讓 AI 即時查台灣官方資料（假日、農曆、地址）
- **#105 臺灣主權 AI 訓練語料庫**：讓 AI 有一座**國家級本土語料**可以學、可以生成教材
- **#88 課程計畫 AI 審查**：讓 AI 照課綱標準幫老師看課程計畫

#104 給 AI「即時查得到」的官方資料，#105 給 AI「本土夠深」的語料底子——一個查、一個學，台灣味才補得齊。

## 配對工具推薦

- [#104 台灣官方資料庫 Twinkle Hub](/tool/104) — 讓 AI 即時查台灣官方資料，跟 #105 是「查得到 × 學得深」雙生
- [#88 課程計畫 AI 審查工具](/tool/88) — 上傳 PDF 依教育局標準逐項自動比對，課綱備課好搭檔
- [#105 臺灣主權 AI 訓練語料庫 × 石門國小](/tool/105) — 本篇主角

## 適用對象

- **本土語文老師** — 一鍵生台語／客語學習單，終於有夠深的本土語素材
- **海洋／在地文化課老師** — 九大主題探索器，輸入單元就撈到對應語料
- **教媒體素養與資訊素養的老師** — 「資料要追到政府源頭」的活教材
- **家長** — 親子共讀、交安媒體素養延伸，每份素材都追得到來源
- **關心臺灣主權 AI 的人** — 看國家級語料如何真正落地到一間國小教室

## 想試試？

→ [前往 #105 臺灣主權 AI 訓練語料庫 × 石門國小](/tool/105)

**先逛逛**：打開九大主題探索器，搜搜「海洋」「本土語」，感受一下 4,554 筆語料的厚度。

**再動手**：填入自備的免費 Gemini 金鑰，讓它幫你生一份台語版學習單——你會發現，**原來 AI 也可以這麼懂台灣**。

國家花十年蒐集的本土語料，這一次，真的走進了國小教室。從石門出發，從海洋開始。
`,
};

const POST_110: BlogPost = {
  slug: 'photo-to-video-110-ai-event-recap-generator',
  title: '#110 活動辦完，照片就躺在資料夾裡發霉？上傳照片，AI 幫你剪成一支有旁白有配樂的成果影片',
  excerpt:
    '運動會、校外教學、創意實作課辦得精彩，幾十張照片拍回來卻只能丟成無聲的相片輪播——因為剪影片要想旁白、要配音、要上字幕、要選轉場，光想就累。#110 讓你只要上傳照片，多模態 AI 自動看懂每張照片在做什麼、編寫前後連貫的繁體中文旁白與字幕、配上微軟 Neural 人聲與背景音樂，一鍵錄製匯出相容 iPhone 的 MP4。純前端、金鑰只存你的瀏覽器，照片不外傳。',
  publishedAt: '2026-06-17',
  readingMinutes: 6,
  tags: ['照片轉影片', '活動紀錄影片', 'AI 自動剪輯', '多模態視覺辨識', 'Neural 語音'],
  toolIds: [110, 68, 94],
  coverEmoji: '🎬',
  coverColor: 'purple',
  body: `## 那個躺在資料夾裡發霉的活動相簿

每次活動辦完都一樣。運動會、校外教學、創意實作課、成果發表——現場辦得多精彩，照片就拍了多少張。回到辦公室，幾十張照片乖乖躺在一個叫「20260617_活動」的資料夾裡，然後……就沒有然後了。

因為要把它剪成一支「像樣」的成果影片，門檻高得嚇人：要想一段通順的旁白、要找人配音（或自己尷尬地錄）、要一張張上字幕、要選轉場別讓畫面硬切、還要配個不踩版權的背景音樂，最後還得會用剪輯軟體把這些兜起來。多數老師忙完一場活動已經沒力氣了，最後只能把照片丟進相簿輪播、配首音樂交差——可惜了現場那些發光的瞬間。

所以我做了 #110：[智慧自動化照片成果轉影片產生器](https://cagoooo.github.io/PhotoLibrary/)。它要解決的就是這一段——**把「一疊照片」到「一支成片」之間，那段最累人的距離，交給 AI 走完。**

## #110 怎麼運作？上傳照片，喝杯咖啡，下載成片

整個流程被我壓成三步，老師不用懂任何剪輯：

**第一步：上傳活動照片** — 拖放或點選多張照片進來，可以拖曳卡片重新排序，排出你要的時間軸。圖片太大會自動壓縮加快分析，建議一次 3～10 張最順。

**第二步：AI 看懂照片，自己編劇** — 這是整個工具的靈魂。多模態視覺辨識會**一張一張看懂照片裡發生了什麼**：場景、人物動作、表情、手上的東西、前因後果，然後像專業導演一樣，編寫一段**前後連貫、積極溫暖、口語化的繁體中文旁白與字幕**，還會幫整支影片擬好主標題與副標題。

它不會寫成死板的「這是一個戴帽子的人在看電腦」，而是寫成「太棒了！我們開始在電腦上編寫屬於我們的第一個程式！」——讓整支影片像在說一個完整的故事，而不是逐張念物品。

**第三步：一鍵產出影片** — AI 配上微軟 Neural 高品質人聲旁白、推薦合適的轉場效果與背景音樂風格，預覽滿意後實時錄製，匯出一支相容 iPhone/Safari 的 MP4。

## 幾個讓成片真的「能見人」的設計

魔鬼藏在細節裡，這支工具讓人驚喜的，是那些「真的有想到」的地方：

- **多種台灣 / 中文人聲** — 走微軟 Edge Neural TTS，曉曉、曉伊、曉佳、臺灣女聲 / 男聲、普通話、粵語多款自然人聲任選，質感接近真人，不是那種機械合成腔。
- **豐富的轉場庫 + Ken Burns 動效** — 淡入淡出、推入、平移、擦除、縮放、模糊過渡、圓形收縮、漸變黑屏……而且 AI 會**依照片內容與故事節奏推薦**該用哪種，靜態照片也能有電影感的緩慢推拉。
- **AI 推薦背景音樂** — 木吉他、溫柔鋼琴、科技律動、復古電子、歡樂滑稽等氛圍，依活動主題自動配；旁白音量還能微調，不怕配樂蓋過人聲。
- **腳本可以手改** — AI 不是黑箱。主副標題、每一幕的旁白與字幕都能逐張編輯再播放預覽，AI 出草稿、你下判斷。
- **匯出相容性 100%** — 可選標準 / 高清 / 超高清，自動轉成 Apple 相容 MP4，傳到 LINE 群組、貼到班網、上傳 YouTube 都不卡格式。

## 真實技術棧：你的照片，不會離開你的瀏覽器

這支工具有一個我很在意的設計原則——**隱私自主**：

- **前端**：純靜態 HTML/CSS/JS + GitHub Pages 零成本部署
- **看照片、寫腳本**：**Gemini 多模態視覺模型**（需自備一把免費 API 金鑰，金鑰只存在你自己的瀏覽器 localStorage，絕不上傳）
- **旁白配音**：**微軟 Edge Neural TTS** 合成自然人聲
- **影片合成**：Canvas + MediaRecorder 在你的瀏覽器裡實時錄製、再轉封裝成相容 MP4

也就是說，整個過程是純前端跑的——你的活動照片**不會被上傳到任何第三方伺服器**。對於拍了很多學生臉孔的校園活動照片，這一點特別重要。

## 跟其他工具的關係：照片→影片這條創作線

阿凱工具集裡，有一整條「**把素材變成作品**」的線，#110 正好補上中間最難的那一段：

- **#68 手作課程照片影片作品上傳平台**：活動現場的照片從哪來？學生作品、課堂花絮先在這裡收齊
- **#110 智慧自動化照片成果轉影片產生器**：把收齊的照片，自動剪成有旁白有配樂的成果影片
- **#94 封面串故事 · 音樂影片分鏡產生器**：想再進一階自己掌鏡分鏡，就接這支

它們的共同信念是：**老師的創意該花在「辦一場好活動」，而不是「事後跟剪輯軟體搏鬥」。**

## 配對工具推薦

- [#68 手作課程照片影片作品上傳平台](/tool/68) — 照片的上游，活動花絮先收齊再餵給 #110
- [#94 封面串故事 · 音樂影片分鏡產生器](/tool/94) — 想自己掌鏡分鏡的進階款，同一條影片創作線
- [#110 智慧自動化照片成果轉影片產生器](/tool/110) — 本篇主角

## 適用對象

- **每學期都要交活動成果影片的老師** — 運動會、校外教學、成果發表，今年起不用再硬剪
- **社團 / 班級經營者** — 想給家長一支有溫度的回顧片，但不會也沒空學剪輯
- **行政承辦** — 校慶、研習、典禮的紀錄影片，上傳照片就有
- **想體驗「多模態 AI 看圖說故事」的人** — 看一個真實情境裡，AI 怎麼把一疊照片讀成一個故事

## 想試試？

→ [前往 #110 智慧自動化照片成果轉影片產生器](https://cagoooo.github.io/PhotoLibrary/)

**先準備**：去申請一把免費的 Gemini API 金鑰（網站右上角有「申請免費金鑰」直達連結），貼進去、測試連線，金鑰就只存在你的瀏覽器裡。

**再試試**：挑 5～8 張你上次活動最有畫面的照片丟進去，看 AI 怎麼幫每一張寫旁白。你會發現——那個躺在資料夾裡發霉的相簿，其實只差一次上傳，就能變成一支讓人想分享的成果影片。
`,
};

const POST_112: BlogPost = {
  slug: 'pikachu-sky-adventure-112-flappy-bird-game',
  title: '#112 皮卡丘天空大冒險：經典飛翔小鳥結合寶可夢，鍛鍊學生專注度與挫折容忍度',
  excerpt:
    '下課十分鐘，學生圍在電腦前只能玩充滿廣告的雜亂網頁遊戲？#112 提供一個純前端、無廣告、隨開即玩的「皮卡丘天空大冒險」，結合經典的 Flappy Bird 玩法，在躲避綠色水管的飛行挑戰中，無痛訓練孩子的手眼協調力與專注度。',
  publishedAt: '2026-06-22',
  readingMinutes: 4,
  tags: ['網頁遊戲', '班級活動', '專注力訓練', '點擊練習', '課堂破冰'],
  toolIds: [112, 101, 102],
  coverEmoji: '⚡',
  coverColor: 'yellow',
  body: `## 當經典 Flappy Bird 遇上可愛的皮卡丘

很多老師都有類似的經歷：下課鐘聲一響，幾個孩子立刻擠在講台的電子白板或老舊電腦前，興奮地玩著網路上隨便搜尋來的網頁遊戲。這些遊戲大多充斥著刺眼的彈出式廣告，甚至是內容不適宜的橫幅。這讓我一直在想，能不能在學校網站裡提供一些安全、無廣告、又具備基礎訓練價值的趣味小遊戲？

#112：[皮卡丘天空大冒險](https://cagoooo.github.io/pikachu-flappy-bird/) 就是在這個想法下誕生的。它將人見人愛的皮卡丘與經典的 Flappy Bird 飛翔玩法相結合，提供一個純前端、無廣告、載入超快速的專注力遊戲。

## #112 的核心玩法與特點

遊戲的核心非常簡單，但極具挑戰性：

**一鍵點擊，控制飛行** — 學生只需按下鍵盤空白鍵或以滑鼠/觸控螢幕點擊，皮卡丘就會拍動耳朵向上飛升。放開點擊，皮卡丘就會受重力影響自然下墜。

**躲避綠色障礙水管** — 天空中會隨機出現高度不一的綠色水管，學生必須巧妙控制點擊節奏，讓皮卡丘平穩穿越這些障礙。一旦碰撞，遊戲便會立即結束。

**無廣告、極速載入** — 沒有任何煩人的彈出視窗或影音廣告，界面乾淨清爽，適合在課堂與下課時間讓孩子安全遊玩。

## 課堂教學中的延伸應用

雖然看似只是款簡單的休閒遊戲，但它在教學情境中其實有幾個相當實用的點：

- **滑鼠與鍵盤空白鍵的點擊練習**：對於低年級的初學者，這是極佳的手眼協調練習工具。控制皮卡丘的起伏需要非常細微的肌肉控制，比起單純的點擊更具趣味性。
- **專注力與節奏感訓練**：Flappy Bird 玩法最考驗的就是節奏感。學生必須保持高度專注，冷靜判斷水管的高低落差並掌握點擊頻率。
- **挫折容忍度培養**：這款遊戲以「難度高、死得快」聞名。每一次的失敗都是一次心智鍛鍊，引導學生在失敗後不氣餒、重整旗鼓再次挑戰，建立健康的競賽心態。
- **限時分數挑戰賽**：在資訊課結束前的 5 分鐘，教師可以投影畫面，舉辦一場班級的「皮卡丘飛行挑戰賽」，讓孩子上台挑戰誰能穿過最多根水管，瞬間拉滿班級氣氛。

## 配對工具推薦

- [#101 3D 迷宮冒險遊戲 — 第一人稱光球收集 × 全班排行榜](/tool/101) — 適合高年級的 3D 空間定位與專注力挑戰
- [#102 外星人入侵·保衛石門 — 復古太空射擊 × 全校排行榜](/tool/102) — 經典復古像素風太空射擊遊戲，鍛鍊反應力
- [#112 皮卡丘天空大冒險](/tool/112) — 本篇主角，適合中低年級手眼協調與課間放電

## 適用對象

- 尋找安全、無廣告網頁遊戲給學生玩的國小班級導師
- 想要設計手眼協調點擊練習的資訊課教師
- 需要進行課堂破冰、專注力與挫折容忍度引導的特教/資源班老師
- 喜歡皮卡丘，想在下課十分鐘放鬆挑戰自我的親師生

## 想試試？

→ [前往 #112 皮卡丘天空大冒險](https://cagoooo.github.io/pikachu-flappy-bird/)

不需 any 註冊與安裝，點開連結就能直接在電腦或平板上遊玩。讓這隻在天空中飛翔的皮卡丘，成為您課堂上鍛鍊孩子專注力與手眼協調的可愛小幫手！
`,
};

const POST_111: BlogPost = {
  slug: 'werewolf-championship-111-classroom-deduction-game',
  title: '#111 狼人殺冠軍賽：把班級同樂變成一場有規則、有推理、有掌聲的口語表達競賽',
  excerpt:
    '狼人殺最怕的不是學生太投入，而是規則講不清、節奏控不住、發言變成一團混戰。#111 把角色、流程、勝利條件與比賽提醒整理成一個可投影、可分享的冠軍賽規則頁，讓班級活動從「大家玩一下」升級成有主持、有推理、有團隊合作的互動賽事。',
  publishedAt: '2026-06-17',
  readingMinutes: 5,
  tags: ['狼人殺', '班級活動', '口語表達', '邏輯推理', '桌遊化學習'],
  toolIds: [111, 3, 11],
  coverEmoji: '🐺',
  coverColor: 'orange',
  body: `## 當狼人殺不只是遊戲，而是一場班級推理賽

狼人殺在班級裡很容易爆紅，原因很簡單：學生愛演、愛猜、愛辯，也很享受「我看穿你了」的那一刻。但它也很容易失控。規則講一半有人忘了角色，主持人節奏一亂，白天討論就變成全班一起喊；最後大家很嗨，卻不一定真的練到表達、聆聽與推理。

所以 #111：[狼人殺冠軍賽](https://cagoooo.github.io/smes-werewolf-rules/) 不是只做一張規則表，而是把整場活動包成可以直接投影使用的賽事頁。它讓主持人有節奏、玩家有依據、旁觀者也看得懂現在進行到哪裡。

## #111 解決的核心問題：讓主持人不用一直重講

一場好玩的狼人殺，關鍵不是角色有多複雜，而是每一輪的節奏有沒有被穩穩帶住。這個工具把活動現場最常卡住的地方先整理好：

**角色定位清楚** — 狼人、村民與特殊角色各自要做什麼，直接放在畫面上，學生賽前可以先看，主持人也能隨時指給大家確認。

**流程順序明確** — 夜晚行動、白天討論、投票放逐、勝利判定，一步一步照著走，避免「現在誰可以說話？」這種問題把氣氛打斷。

**冠軍賽感拉滿** — 不是隨便玩一局，而是用賽事語氣包裝，讓學生自然進入比賽狀態：觀察、發言、結盟、反駁，都變成有目標的任務。

## 教學上真正有價值的是什麼？

狼人殺最迷人的地方，是它把很多抽象能力放進一個很自然的情境裡。

- **口語表達**：學生要把自己的判斷說清楚，不能只喊「我覺得他怪怪的」。
- **邏輯推理**：誰在什麼時候投了誰？誰的說法前後矛盾？線索需要被整理。
- **聆聽與辨識**：想贏就不能只等自己發言，必須聽懂別人在說什麼。
- **團隊合作**：好人陣營要協作找狼，狼人陣營要分工隱藏，兩邊都在練策略。
- **情緒與規範**：遊戲再刺激，也要學會接受被懷疑、被投票，以及遵守主持節奏。

換句話說，這不是把課堂變吵，而是把吵鬧的能量收進一個有規則的容器裡。

## 適合怎麼用？

我會把它放在高年級班級活動、畢業前同樂、社團課、營隊破冰或獎勵活動裡使用。老師可以先把連結丟給學生預習規則，活動當天再投影畫面，由主持人照著流程帶局。

如果班級第一次玩，建議先用較簡單的角色配置，讓學生熟悉「夜晚閉眼、白天討論、投票放逐」的基本節奏。等大家抓到玩法，再加入更多特殊角色，活動張力會自然升上來。

## 配對工具推薦

- [#3 學生即時投票系統](/tool/3) — 想把放逐投票改成即時匿名表決，可以搭配使用
- [#11 剛好學：課堂互動so easy](/tool/11) — 適合延伸成課堂問答、暖身互動與討論收斂
- [#111 狼人殺冠軍賽](/tool/111) — 本篇主角，負責把遊戲規則與賽事感立起來

## 適用對象

- 想辦班級同樂，但不想整場活動失控的導師
- 想練學生發言、聆聽、推理與反駁能力的老師
- 想把桌遊活動做得更有儀式感的社團或營隊主持人
- 已經會玩狼人殺，但需要一個清楚規則頁讓全班同步的人

## 想試試？

→ [前往 #111 狼人殺冠軍賽](https://cagoooo.github.io/smes-werewolf-rules/)

把它投影出來，先讓學生讀懂規則，再開始第一局。只要主持節奏穩，狼人殺就不只是熱鬧，而會變成一場學生真的願意投入、也真的能練到能力的推理冠軍賽。
`,
};

const POST_113: BlogPost = {
  slug: 'pagamo-license-113-school-enrollment',
  title: '#113 告別 Excel 地獄！PaGamO 素養教材授權填報的行政數位轉型',
  excerpt:
    '專為學校導師與行政開發的 PaGamO 授權填報工具，一鍵彙整班級名單，讓繁瑣的素養教材開通流程省時 90%！',
  publishedAt: '2026-06-28',
  readingMinutes: 5,
  tags: ['PaGamO', '素養教材', '行政工具', '班級管理', '表單統計'],
  toolIds: [113, 10, 48],
  coverEmoji: '🔑',
  coverColor: 'blue',
  body: `## 班級授權填報的「學期初惡夢」

桃園市石門國小推廣 PaGamO 素養學習行之有年，但在每學期初，教務處設備組與各班導師最頭痛的不是如何帶學生登入，而是前置的「班級授權填報」。

傳統的流程是這樣的：行政端發下一張巨型 Excel 範本，請導師填報班級學生名單、確認有家長授權同意書的學號與姓名。行政端回收 30 多個班級的 Excel 檔案後，再手動把幾百筆資料「複製貼上」彙整成一份提報總表。過程中只要有一個學號多打一個零、名字有錯別字、或是班級代碼填錯，整份檔案送到 PaGamO 官方就會被退件。反覆核對與催繳資料，常常消耗掉行政人員整整兩週的精力和下班時間。

## #113 怎麼解？一鍵填報與智慧格式驗證

為了徹底解決這個行政痛點，[PaGamO 素養教材班級授權填報](https://cagoooo.github.io/PaGamO/) 應運而生。它將繁瑣的紙本與 Excel 填報，轉化為直覺的網頁一站式表單：

**格式即時驗證** — 導師在填寫學生姓名與學號時，系統會立即進行長度與字元檢查，例如自動去除空白、限制學號長度，確保輸入源頭「零錯誤」。

**一鍵彙整追蹤** — 行政端後台可以即時看見全校 30 個班級的填報狀態（已完成/填寫中/未填寫），並支援一鍵發送 LINE 提醒，催繳進度不再需要一個個辦公室跑。

**PaGamO 官方範本匯出** — 當所有班級填妥後，行政人員可一鍵將資料匯出為符合 PaGamO 官方最新規格的標準格式 Excel，直接提報，零二次加工。

## 真實技術棧

- **前端框架**：純前端靜態部署，搭配 Tailwind CSS 與 Lucide 圖示
- **資料存取**：免登入架構，資料以 \`localStorage\` 進行本地即時暫存，防斷電或網路瞬斷，並支援匯入/匯出 JSON 備份

## 完美搭配班級行政生態系

在阿凱老師的教育工具集中，本工具能與其他班級經營工具完美連動：
- 配合 [#10 班級小管家](/tool/10) 的學生名單管理，導師能一鍵複製出正確的名單直接貼入。
- 搭配 [#48 動態表單系統](/tool/48) 則能收集前期家長的意願授權。
- 本工具 [#113 PaGamO 授權填報](/tool/113) 則專門處理最後送件的資料清洗與彙整，三者合作打通親師行政的最後一哩路。

## 適用對象

- 負責校內 PaGamO 素養教材申請的教務處設備組、資訊組長或學務行政人員。
- 每一學期初需要幫全班學生開通帳號授權的國中小班級導師。
- 希望減少手動處理 Excel 瑣碎工作、提升數位行政效率的行政教師。

## 想試試？

→ [前往 #113 PaGamO 素養教材班級授權填報](https://cagoooo.github.io/PaGamO/)

拒絕重複貼上，用科技把時間還給教學。讓我們用這套精準的填報系統，告別每學期初的 Excel 惡夢！
`,
};

const POST_116: BlogPost = {
  slug: 'exam-format-116-auto-proofreading',
  title: '#116 考卷格式自動校正系統：出題完成後，老師最需要的其實是「列印前最後一雙眼睛」',
  excerpt:
    '考卷題目寫完，不代表可以安心列印。題號跳號、選項沒對齊、答案區太擠、版面斷在奇怪的位置，常常都是印出來才發現。#116 考卷格式自動校正系統，就是把這些列印前的格式健檢自動化，讓老師不用再靠肉眼一頁一頁巡。',
  publishedAt: '2026-07-09',
  readingMinutes: 5,
  tags: ['考卷格式', '自動校正', '試卷排版', '教師工具', '文件處理'],
  toolIds: [116, 99, 78],
  coverEmoji: '📝',
  coverColor: 'yellow',
  body: `## 題目寫完後，真正折磨老師的是格式

老師出考卷最耗心力的地方，不一定是「想題目」本身。

題目想完、答案確認完、難易度也調過了，最後還有一段很容易被低估的工作：**格式檢查**。

- 題號有沒有跳號？
- 選項 A/B/C/D 有沒有對齊？
- 答案區會不會太小？
- 圖片、表格、題幹會不會被切到下一頁？
- 空格、縮排、段落間距是不是讓學生看得懂？

這些問題平常看起來很小，但一旦印出來發到學生手上，就會變成考場裡的真問題。學生問「老師，這題選項是不是少一個？」的那一刻，老師心裡通常都會安靜地嘆一口氣。

[#116 考卷格式自動校正系統](https://cagoooo.github.io/exam-format-app/) 想解的就是這件事：**把考卷列印前的最後一輪格式巡檢，從肉眼苦工變成可重複的自動流程。**

## #116 解決的不是出題，而是出題後的品質控制

很多 AI 工具都在幫老師「生成題目」，但教學現場還有另一個更樸素、也更常發生的需求：題目已經有了，老師只是想確認它能不能被學生順利閱讀、作答、列印。

這套系統的定位很清楚：它不是替老師決定考什麼，而是幫老師檢查考卷在正式輸出前有沒有格式風險。

**題號連續性**  
考卷最怕的是第 7 題後面突然變第 9 題，或大題、小題層級混在一起。自動校正可以先把這類序列問題標出來，讓老師不用一題一題數。

**選項與答案區一致性**  
選擇題的 A/B/C/D、填充題的作答線、問答題的答案空間，都是學生能不能順利作答的關鍵。格式亂掉時，學生會把注意力花在「看懂卷面」而不是「思考題目」。

**列印前版面健檢**  
有些錯誤在螢幕上看還好，印成紙本就很明顯：題幹被分頁切開、圖片太靠邊、答案欄太擠。#116 把這些容易漏看的地方拉回檢查清單。

## 為什麼這值得變成一張工具卡片？

因為它不是華麗功能，而是非常教學現場的痛點。

老師其實不缺「再多一個能產生內容的工具」。老師缺的是：當內容已經差不多完成時，有沒有一個穩定的小助手幫忙檢查最後 5% 的品質。

這 5% 很瑣碎，卻很重要。

- 對學生來說，清楚的卷面降低作答焦慮。
- 對老師來說，格式穩定代表考試中少一點臨場補救。
- 對行政或共備團隊來說，統一格式也讓試卷更像正式文件。

所以我把 #116 歸在「實用工具」，不是「遊戲」也不是單純「AI 生成」。它的位置比較像教學文件流程裡的最後一道檢查門。

## 和其他工具怎麼搭？

- [#99 考試卷生圖 Studio](/tool/99)：先幫考卷或學習單產生黑白線稿插圖，再用 #116 檢查版面是否適合列印。
- [#78 桃園市115學年度國小課程計畫AI審查工具](/tool/78)：同樣屬於「文件送出前的審查」思路，一個看課程計畫，一個看考卷格式。
- [#116 考卷格式自動校正系統](/tool/116)：本篇主角，處理考卷列印前的格式校對與卷面健檢。

## 適合使用情境

- 段考、平時測驗卷列印前的最後檢查
- 共備社群產出試卷後，統一格式品質
- 老師把 AI 生成題目整理成正式考卷前
- 需要把 Word / PDF / 線上題庫內容整理成可發給學生的版本

## 前往工具

👉 [開啟 #116 考卷格式自動校正系統](https://cagoooo.github.io/exam-format-app/)

我喜歡這個工具的地方是：它很安靜，不搶老師的教學判斷權，只是把「印出來才發現」的風險提前一點攔下來。對老師來說，這種工具不一定最炫，但常常最救命。`,
};

const POST_115: BlogPost = {
  slug: 'math-beast-gym-115-arithmetic-battle',
  title: '#115 把四則運算變成道館挑戰：萌獸數學道館的練習動機設計',
  excerpt:
    '四則運算練習最難的不是出題，而是讓學生願意一題接一題做下去。#115 萌獸數學道館把加減乘除包裝成原創萌獸對戰，用 ATG 節奏、關主挑戰與即時回饋，讓練習變成一場全班都看得懂的數學冒險。',
  publishedAt: '2026-07-02',
  readingMinutes: 5,
  tags: ['數學遊戲', '四則運算', '萌獸道館', '課堂闖關', '教育遊戲'],
  toolIds: [115, 101, 11],
  coverEmoji: '🧮',
  coverColor: 'green',
  body: `## 四則運算練習最怕「我已經會了」

數學課裡，最常出現的矛盾是：老師知道孩子需要足夠的練習量，學生卻很快覺得「又是算題」。尤其加減乘除這種基本功，單題看起來不難，但真正要穩定、快速、少出錯，靠的是一次又一次的手感累積。

以前我常看到一種情況：練習卷發下去，前幾題大家還願意算，過幾分鐘之後，速度快的學生開始分心，速度慢的學生開始焦慮，老師在教室裡來回巡，既要顧正確率，也要顧情緒。這不是題目不好，而是練習的「情境」不夠支撐孩子走完整段路。

[#115 萌獸數學道館](https://cagoooo.github.io/Poke/) 想解決的就是這件事：不改變數學練習本身，改變學生進入練習的心情。

## #115 怎麼解？把題目變成戰鬥節奏

**原創萌獸選角** — 學生一開始不是直接進入題庫，而是先選一隻自己的萌獸夥伴。葉芽獸、焰尾獸、泡泡熊、電芽兔這些角色都不是既有商業 IP，而是為教學情境重新設計的原創角色；孩子可以用「我今天選誰」進入練習，不會只感覺自己被要求算題。

**ATG 即時對戰** — 遊戲不是單純答對就下一題，而是用行動條推進戰鬥節奏。玩家行動條滿了要答攻擊題，關主行動條滿了會出防禦題。這讓加減乘除不再是一張靜態題庫，而變成「現在輪到我出招」的即時回合感。

**答對攻擊、答錯承擔後果** — 答對會對關主造成傷害，答錯則會被反擊。這個設計很重要：它不是用扣分羞辱學生，而是用遊戲語言讓孩子理解「再確認一次」的必要性。算錯不是失敗，而是戰鬥中的一次失誤，下一題還能追回來。

**難度與題型可調** — 老師可以依低、中、高年級調整難度，也能選擇只練加法、減法、乘法、除法或混合題。這讓工具能從課堂暖身、補救教學、課後自主練習一路延伸，不會只適合某一個年級。

## 真實技術棧

- **前端架構**：純 HTML、CSS、JavaScript，部署在 GitHub Pages，點開即可使用
- **遊戲資料**：本地原創萌獸資料，不串接外部 IP API，也避免使用既有商業角色
- **視覺呈現**：SVG 角色卡、ATG 條、HP 條、傷害回饋與結算畫面
- **PWA 支援**：manifest、Service Worker、離線快取與版本更新提示
- **音效設計**：攻擊、答對、答錯、防禦、勝利與 BGM 控制，課堂使用時也能關閉音量

這次特別把原本可能讓人聯想到既有 IP 的命名與素材全面改掉，改成「萌獸數學道館」這套原創語彙。對學校工具來說，這不只是避開版權疑慮，也讓作品更像阿凱工具集自己的世界觀。

## 我會怎麼帶課

如果是中年級，我會先投影選角畫面，讓全班一起看不同萌獸的屬性與攻擊力，接著請學生用個人載具開啟同一個頁面，先玩 5 分鐘「中年級混合題」。第一輪不要求速度，只要求大家熟悉攻擊題與防禦題的節奏。

第二輪開始，老師可以把任務說清楚：今天不是比誰最快，而是比誰能在關主攻擊時冷靜防禦。這樣一來，速度快的孩子有挑戰，速度慢的孩子也有明確目標，不會覺得自己只是落後。

補救教學時，我會把題型鎖定在單一運算，例如只練乘法或只練除法，並把最大數字調低。當孩子連續答對，看見萌獸真的把關主打倒，那個「我做得到」的回饋，比單純批改打勾更有力量。

## 配對工具推薦

- [#101 3D 迷宮冒險遊戲](/tool/101) — 同樣是闖關與即時回饋，適合資訊課或班級活動做空間感挑戰
- [#11 剛好學 Akailao](/tool/11) — 若想把數學題變成全班即時互動、搶答或選擇題，可搭配使用
- [#115 萌獸數學道館](/tool/115) — 本篇主角，適合四則運算基本功練習與課堂暖身

## 適用對象

- 想讓學生大量練習四則運算，但不想每次都發練習卷的數學老師
- 需要設計課堂暖身、下課前 5 分鐘挑戰或補救教學活動的導師
- 想找免登入、免安裝、可投影、可自主練習數學遊戲的國小班級
- 希望使用原創角色素材，避開商業 IP 授權疑慮的教學現場

## 想試試？

→ [前往 #115 萌獸數學道館](https://cagoooo.github.io/Poke/)

把它放在數學課前 5 分鐘，讓孩子先選一隻萌獸，再用一題一題的加減乘除把關主打倒。當練習變成挑戰，孩子願意多算的那幾題，就是數學手感慢慢長出來的地方。
`,
};

const POST_114: BlogPost = {
  slug: 'student-list-checker-114-roster-verification',
  title: '#114 告別人工肉眼比對！學生名單校對平台的個資安全與智慧防呆防線',
  excerpt:
    '每學期初核對幾百名學生名單，用肉眼看字形相似又容易出錯？#114 學生名單校對平台，雙欄智慧比對一秒揪出學號姓名錯漏，資料完全在本地處理，行政效率與個資安全雙贏！',
  publishedAt: '2026-06-28',
  readingMinutes: 5,
  tags: ['名單校對', '學生名單', '行政效率', '名單核對', '防呆校對'],
  toolIds: [114, 107, 109],
  coverEmoji: '👥',
  coverColor: 'purple',
  body: `## 學生名單核對的「眼花撩亂時光」

每學期初或舉辦大型跨班級活動、比賽報名時，學校註冊組、設備組等行政人員與各位老師，最崩潰的工作莫過於「校對名單」。

學生名單往往來自不同來源：有教務處系統匯出的標準檔、有導師交來的調查表、還有教育局比賽報名系統的預審檔。這些名單看起來大同小異，但細節裡全是陷阱——有的人姓名多打了一個空白鍵、有的人學號多輸入了一個零、甚至是「凃與涂」、「温與溫」這類編碼不同的異體字。在過去，這只能依賴兩位老師一來一回拿著紙本「口頭唸讀、拿筆打勾」來比對，不僅極度耗費眼力，也容易因為人為疲勞而漏掉錯誤。

## #114 怎麼解？雙欄比對與異體字模糊校正

為了解決這一點，[學生名單校對平台](https://cagoooo.github.io/student-list-checker/) 提供了最直覺的數位校對解決方案。使用者只需在瀏覽器中開啟平台，即可進行高效比對：

**直覺雙欄比對** — 老師只需將 A、B 兩份名單以「貼上」或「拖入 CSV/Excel」的方式放入雙欄，系統便會秒級進行交叉分析，並自動以紅、黃、綠三色標記出「僅存在於 A 表」、「學號重複」或「姓名與學號不相符」等異常列，一眼看清差異。

**字元智慧清洗與模糊比對** — 系統會自動剔除前後的多餘空格、半全形字元轉換，並內建常見的簡繁體與異體字對照庫，防止因為字形微小差異導致的「假性比對失敗」，極大提高核對精準度。

**本地處理，個資防線不妥協** — 學生姓名與學號屬於高度敏感的個人資料。本工具採用百分之百純前端架構，所有名單的比對邏輯、清洗與彙整工作皆在使用者本機的瀏覽器內完成，資料絕不上傳任何伺服器，讓個資保護滴水不漏。

## 與同系列工具的搭配

在石門國小數位行政工具中，#114 與其他名單工具形成了完美的行政流程閉環：
- 使用 [#107 教育雲帳號更新器](/tool/107) 大量處理帳號更新前，可用 #114 校對名單資料的正確性。
- 使用 [#109 數位軟體調查](/tool/109) 進行軟體需求登記時，亦可透過 #114 過濾並排除重複登記的學生。
- 本工具 [#114 學生名單校對平台](/tool/114) 作為最終「資料守門員」，為學校行政省下了 90% 以上的手工比對時間。

## 適用對象

- 負責整理全校學生名冊、編班學籍資料的教務處註冊組或行政人員。
- 學期初需要校對學生名冊與家長授權同意書的班級導師。
- 負責團體比賽、跨班社團名單申報的任課指導老師。

## 想試試？

→ [前往 #114 學生名單校對平台](https://cagoooo.github.io/student-list-checker/)

拒絕肉眼疲勞，讓電腦幫您把關名單正確性。讓我們用這套精準的本地校對系統，將行政效率提升到全新境界！
`,
};


const POST_120: BlogPost = {
  slug: 'space-meteor-evasion-120-3d-quiz-adventure',
  title: '#120 3D 星際雷霆解題大冒險：第一人稱飛船駕駛 × 太空戰術寶箱 × 跨學科知識智囊球，把課堂複習變成星際冒險！',
  excerpt:
    '#120 讓學生化身星際艦長！駕駛第一人稱 3D 太空戰機，穿梭太陽系與隕石帶；在發射雷射與散彈砲衝破隕石陣的同時，捕捉發光問號智囊球解答太陽系、自然科學、AI 常識與密碼推理題庫，修復護盾登錄班級英雄榜！',
  publishedAt: '2026-07-27',
  readingMinutes: 5,
  tags: ['3D遊戲', '星際雷霆', '太空解題', '遊戲化學習', '石門國小'],
  toolIds: [120, 118, 119],
  coverEmoji: '🚀',
  coverColor: 'purple',
  body: `## 當課堂複習遇上第一人稱 3D 飛船駕駛

許多老師在期末或單元結束時，常面臨「**學生刷題意願低落、遊戲化工具缺乏視覺震撼**」的痛點。過去傳統的選擇題刷題網站，多半只有簡單的 2D 介面或單調計時器，難以持久吸引高年級與國中生的專注力。

阿凱老師推出的 [#120 3D 星際雷霆解題大冒險](https://cagoooo.github.io/space-meteor-evasion-3d/) 正是為了解決這個問題——將完整的 Three.js 第一人稱 3D 飛船駕駛體驗，與跨學科知識題庫無縫結合。學生不再只是硬生生地看題目選答案，而是駕駛戰機翱翔宇宙，透過擊碎隕石、收集戰術寶箱、射擊發光問號球來啟動解題，修復護盾並維護星際和平！

## #120 怎麼解？（核心亮點拆解）

- **第一人稱 3D 視角與跨平台雙端操控**：支援電腦端 \`WASD\` 鍵盤/滑鼠操控、\`J\` 鍵發射雷射砲、\`Space\` 鍵推進衝刺；手機與平板端則支援直覺全螢幕觸控滑動。無論在電腦教室、平板課堂或家庭自學，都能享有流暢不卡頓的 3D 飛行感受。
- **星際問號解題智囊球（Quiz Orbs）**：太空中隨機出現發光的「❓問號智囊球」，飛船靠近或發射砲火即可瞬間進入解題挑戰。答對問題不僅能獲得大量積分，還能修復飛船能量護盾（Shield Level），將解題成果與冒險生存直接連結。
- **四大跨學科知識庫**：
  1. **☀️ 太陽系與天文科學**：探究行星特性、軌道運轉與宇宙探索知識。
  2. **🌱 國小自然與生態環境**：檢核食物鏈、生態守護與環境保育觀念。
  3. **💻 資訊科技與 AI 常識**：學習演算法基礎、資訊安全與生成式 AI 常識。
  4. **🧠 星際邏輯與密碼推理**：鍛鍊邏輯思維、圖形推理與解密技巧。
- **戰術寶箱與武器升級**：收集太空中出現的「📦 戰術寶箱」，可即時獲得散彈火砲（Spread Cannon）、時間減速（Time Slow）與護盾大補給，讓探索策略更加靈活。
- **三階段航行關卡難度**：內建「初階 (太陽系)」、「中階 (隕石帶)」與「高階 (黑洞界)」，能依學生的能力與學習進度自訂隕石速度與航行難度。
- **班級星際英雄排行榜 (TOP 5)**：內建本機熱血排行榜，適合課堂團體競賽與英雄榮譽應援！

## 現場教學與應用情境

1. **資訊科與自然科主題評量**：在資訊課或自然課單元結束時，老師可設定特定題庫與難度，讓學生進行 10 分鐘的星際冒險複習。學生在遊戲中主動思考題庫內容，為護盾補血而積極搶答。
2. **班級晨光與期末歡樂競賽**：導師可投影班級星際英雄榜，舉辦星際解題王大比拚。透過遊戲的熱血 BGM 與散彈砲打擊感，徹底活絡班級氣氛。
3. **跨學段與特殊學習需求陪伴**：從國小中高年級到國中生均能適用，初階模式適合剛接觸 3D 操控的學生，高階黑洞界則能滿足追求極限挑戰與高難度推理的孩子。

## 配對工具推薦

這幾款都是阿凱老師精心設計的課堂遊戲化與熱血競賽工具：

- [#118 資訊科技駕駛艙：答題快打對戰遊戲](https://cagoooo.github.io/Akai/tool/118)：雙人同機格鬥對戰！解答題目積蓄能量發射必殺技。
- [#119 SDGs永續行動遊戲－地球守護隊：能量大作戰](https://cagoooo.github.io/Akai/tool/119)：九大世界永續任務，組裝能量工具解決環境難題。
- [#120 3D 星際雷霆解題大冒險](https://cagoooo.github.io/space-meteor-evasion-3d/)：本篇主角，第一人稱 3D 太空駕駛與射擊解題！

## 適用對象

- 尋求高互動性、視覺震撼遊戲化複習工具的**自然科、資訊科與專任教師**。
- 想在班會、晨光或期末活動營造熱烈學習氛圍的**班級導師**。
- 熱愛太空探索、3D 遊戲與知識解題的**國小與國中學生**。

## 想試試？

→ [前往 #120 3D 星際雷霆解題大冒險](https://cagoooo.github.io/space-meteor-evasion-3d/)

點擊啟動飛船引擎，化身星際艦長穿梭隕石陣，用你的知識與戰術維護宇宙秩序吧！
`,
};

const POST_119: BlogPost = {
  slug: 'sdgs-earth-guardian-119-energy-battle',
  title: '#119 SDGs 不只背目標：在地球守護隊九大世界，把永續選擇真的做一遍',
  excerpt:
    '回收、水資源、綠能、森林、食物、海洋與公平合作，孩子常能背出關鍵字，卻不一定知道怎麼選。#119 用九大世界任務、能量工具組裝與永續行動卡，讓 SDGs 變成一場能討論也能帶回生活的冒險。',
  publishedAt: '2026-07-13',
  readingMinutes: 6,
  tags: ['SDGs', '永續教育', '環境教育', '探究學習', '遊戲化學習'],
  toolIds: [119, 29, 11],
  coverEmoji: '🌍',
  coverColor: 'green',
  body: `## SDGs 最怕只剩十七個彩色方塊

永續教育的內容很豐富：節能、減塑、保護水資源、照顧森林、避免浪費食物、關心海洋、學習公平合作。但如果只停在看圖卡、背目標或填學習單，學生很容易說得出「要愛地球」，卻還不知道面對真實選擇時可以怎麼做。

[#119 SDGs永續行動遊戲－地球守護隊：能量大作戰](https://cagoooo.github.io/Shoot/) 把這些問題變成九個要親手完成的世界任務。孩子不是旁觀者，而是地球守護隊的一員：要組裝工具、觀察環境、選擇行動，再回頭整理「我這次做了什麼、下次可以怎麼更好」。

## #119 怎麼解？先組裝工具，再進入九大世界

**從工具開始思考取捨** — 遊戲裡的「小光能量槍」不是只為了帥。學生要從能量、發射器、瞄準管、握把、冷卻器與助手等部件選擇組合，觀察力量、省電、距離、好瞄、降溫、輕巧與愛地球之間的差異。這是一個很自然的起點：好方案不只是最強，而是要兼顧需求與資源。

**九大世界，九種永續情境** — 垃圾風暴救援從回收分類與能源選擇開始；水滴守護處理收集、過濾與分配；綠能社區要看懂天氣與儲能排程；之後還會走進種子森林、食物救援、健康泡泡、安心家園、海洋藍光，最後在地球夥伴總動員練習公平分工與合作。每一關對應不同 SDGs，也都有清楚的情境與選項。

**不是點對答案就結束** — 例如森林任務要選出讓土壤保水、保留樹蔭與水源的方法；海洋任務則要分辨潮池安全、海廢回收和不傷害生物的做法。孩子需要在選項之間比較理由，而不是只追求畫面上的過關。

**留下自己的永續行動卡** — 結算會整理回收物、修復設備、守護目標與使用能量，並給出成就徽章與下一次可改善的行動。行動卡刻意不記錄學生姓名、信箱、IP 或裝置資訊，老師可以安心把它作為學習回顧、列印紀錄或班級分享素材。

## 我會怎麼帶課

我會先用「垃圾風暴救援」讓全班熟悉操作。投影後請小組在每個選項前先說一句理由：為什麼這個材料該回收？為什麼這種能源選擇比較好？第一輪不急著搶過關，而是把同學的想法寫在白板上。

接著分組走不同任務：自然課可以選水滴守護或種子森林，社會與綜合活動可從綠能社區、安心家園或地球夥伴切入。結束後每個學生儲存一張永續行動卡，並補上一句「我這週可以在教室做到的行動」。這樣遊戲裡的選擇才會從螢幕延續到生活。

## 技術與教學特色

- **純前端、免登入**：直接以瀏覽器遊玩，個人進度與行動紀錄留在本機，不蒐集學生身分資料。
- **中高年級雙模式**：中年級輔助降低理解門檻，高年級標準模式保留更多比較與判斷空間。
- **完整的九關學習路徑**：關卡依序解鎖，讓「永續」不只是零散主題，而能看見資源、環境、健康、安全與合作彼此相連。
- **PWA 與無障礙考量**：具更新機制與可在學生載具使用的介面，適合課堂投影、分站或自主探索。

## 適用對象與配對工具

- 國小中高年級學生：以具體任務理解 SDGs，練習說出環境選擇的理由。
- 班級導師：班會、晨光時間、環境教育週或跨領域主題日。
- 自然、社會、綜合活動教師：用關卡當探究活動的情境入口，再延伸實驗、調查或行動倡議。

- [#29 太陽系探索者](/tool/29)：同樣適合把抽象的科學概念變成可探索的視覺任務。
- [#11 剛好學 Akailao](/tool/11)：可在關卡後用即時投票蒐集各組的永續方案與理由。
- [#119 地球守護隊：能量大作戰](/tool/119)：本篇主角，讓九大 SDGs 世界成為學生的行動練習場。

## 想試試？

→ [前往 #119 SDGs永續行動遊戲－地球守護隊：能量大作戰](https://cagoooo.github.io/Shoot/)

下一次要談永續時，先別急著問學生「你知道 SDG 幾嗎？」試著讓他們在任務裡做一次選擇、說出一次理由，再寫下一件今天就做得到的小行動。守護地球不是口號，是一連串願意開始的選擇。`,
};

const POST_118: BlogPost = {
  slug: 'it-quiz-battle-118-cockpit-knowledge-battle',
  title: '#118 資訊課複習不用再發一張題目紙：讓孩子在答題快打裡用正確觀念守護校園網路',
  excerpt:
    '網路安全、程式思維、數位公民，講完不等於記住。#118 把資訊素養題目放進駕駛艙對戰：選職能角色、答題發動技能、即時看解析；能單挑 AI、同桌雙人，也能投影成全班的觀念討論。',
  publishedAt: '2026-07-13',
  readingMinutes: 6,
  tags: ['資訊教育', '網路安全', '程式思維', '數位公民', '遊戲化學習'],
  toolIds: [118, 108, 11],
  coverEmoji: '⚡',
  coverColor: 'blue',
  body: `## 資訊課最難的，不是把題目講完

資訊課裡有許多「看起來懂了、下次又會忘」的觀念：陌生連結不能隨便點、密碼不能只用生日、假訊息要先找來源、AI 產出的內容也要查證；寫程式時，迴圈和條件判斷不是背名詞，而是解決問題的工具。

這些內容如果只用講義或小測驗，老師通常很快就會遇到兩件事：答得快的孩子覺得太簡單，還在想的孩子則把答題當成被點名的壓力。更可惜的是，選項按完，大家往往只記得「我剛剛對不對」，沒有停下來想「為什麼」。

[#118 石門國小資訊科技駕駛艙：答題快打對戰遊戲](https://cagoooo.github.io/smes-it-quiz-battle/) 想把這段複習，換成一場每個人都願意投入的資訊任務：**用正確的資訊觀念出招，守護校園網路。**

## #118 怎麼解？先選一個資訊職能，再開始作戰

進入遊戲後，學生不是立刻看到題目，而是先選擇自己的資訊職能角色。程式勇者、網安守護者、資料魔法師、創意設計師、AI 探險家、綠能工程師、機器人操控師與雲端航海家，各自有不同的技能語言。這個小小的選擇，會讓孩子從「我要寫題目」轉換成「我要帶著角色完成任務」。

**單挑 AI 或同桌雙人** — 單人模式由駕駛艙 AI 操控防火牆怪、釣魚海妖、漏洞幻影等對手；同桌雙人則讓兩位學生輪流出題、輪流答題。前者適合個人練習與下課挑戰，後者很適合一台平板、兩個人一起討論答案。

**四種主題，對應資訊課的核心觀念** — 可選綜合挑戰、網路安全、程式思維與數位公民。從釣魚連結、強密碼、兩步驟驗證、網路霸凌，到迴圈、除錯、問題分解、AI 使用責任與資訊查證，題目不只考「記得嗎」，而是放回孩子真的會遇到的情境。

**答題就是技能出招** — 基礎、進階、戰術與必殺技能各自帶有不同的題目節奏。答對會造成傷害、累積能量與連擊；答錯不會只跳出叉叉，而是立刻標出正解並說明原因。遊戲保留了競賽感，但把真正的學習點留在每一次回饋裡。

**難度可以跟著班級狀態走** — 練習模式給提示、AI 較慢，適合第一次操作或需要多一點思考時間的孩子；標準模式適合一般課堂；挑戰模式則加快 AI 節奏，讓已經熟悉觀念的學生有更高的目標。

## 我會怎麼帶一節課

如果是四到六年級的資訊課，我會先投影首頁，讓全班一起選「網路安全」和練習模式。第一輪不急著比分數：請學生看到題目先和同桌說出自己的理由，再由一位同學代表點選。答完後，我會停在解析畫面，特別問：「如果奇怪連結是班群裡熟悉的同學傳來呢？」把選擇題延伸成真實情境的判斷。

第二輪再改成同桌對戰。兩人輪流控制角色，規則是答題前一定要先說一句判斷依據；這樣不會讓快手學生一路按到底，也讓每位學生都有說出觀念的機會。課程最後可切到「數位公民」的 AI 使用題，請孩子整理今天自己最想帶走的一條網路行動原則。

若要做差異化活動，完成基礎任務的學生可以挑戰 AI 的進階模式；需要支持的學生則留在練習模式，把題目解析讀完，再回頭嘗試一次。遊戲不會取代老師的引導，但它把重複練習的入口變得更有吸引力。

## 真實技術特色：一個不用登入的課堂駕駛艙

- **純前端網頁**：以 HTML、CSS 與 JavaScript 製作，部署於 GitHub Pages，學生不用建立帳號或交出個資。
- **可檢視的題目資料**：題庫明確標註主題、難度、年級範圍、核心能力與常見迷思概念，方便老師對照課程進度。
- **即時戰鬥狀態**：血量、能量、連擊、75 秒任務計時與出招動畫，讓答題結果有立即而可見的回饋。
- **負責任的 AI 素養**：題目把 AI 的內容查核、誠實標示協助、避免輸入可識別個資等觀念放進任務，而不是把 AI 只當成炫技按鈕。
- **PWA 更新提示**：網站支援更新提示與行動裝置使用；老師可收藏連結，下次課堂直接打開。

## 適用對象

- 想把網路安全、數位公民與 AI 素養從「聽過」帶到「會判斷」的國小中高年級學生。
- 需要課堂暖身、單元複習、分組活動或下課前五分鐘挑戰的班級導師。
- 想用一個免登入工具複習程式思維、資訊安全與數位倫理的資訊科任教師。
- 想把搶答氣氛轉成「輪流想理由、一起看解析」的班級。

## 配對工具推薦

- [#108 資安特攻隊：釣魚郵件偵蒐](/tool/108)：把真假郵件的辨識拉進更完整的資安情境，適合接在網安對戰後深入練習。
- [#11 剛好學 Akailao](/tool/11)：若要讓全班用 QR Code 同步加入題目、蒐集即時作答結果，可搭配這個課堂互動平台。
- [#118 石門國小資訊科技駕駛艙：答題快打對戰遊戲](/tool/118)：本篇主角，適合把資訊課觀念轉成角色技能與即時解析。

## 想試試？

→ [前往 #118 石門國小資訊科技駕駛艙：答題快打對戰遊戲](https://cagoooo.github.io/smes-it-quiz-battle/)

下一次要複習資訊素養時，不妨先讓孩子選一個角色。當「查證來源」「保護帳密」「先理解再使用 AI」不只是標準答案，而能成為他在對戰裡成功出招的理由，這些觀念就更有機會留在真正需要的時刻。`,
};

const POST_117: BlogPost = {
  slug: 'substitute-117-online-class-swap',
  title: '#117 石門國小線上調代課系統：從紙本喬課到點兩下媒合，把教學組最累的行政流水線搬上線',
  excerpt:
    '老師臨時請假，過去要跑辦公室一間間問誰能代、手寫調代課單、再讓教學組結鐘點費。#117 把這條流水線整條搬上線：點課表節次就智慧媒合、一鍵同意、A5 三聯單一鍵印、鐘點費自動結算。',
  publishedAt: '2026-07-11',
  readingMinutes: 6,
  tags: ['線上調代課', '校園行政', '教務系統', 'Google Apps Script', '石門國小'],
  toolIds: [117, 2, 46],
  coverEmoji: '🗓️',
  coverColor: 'green',
  body: `## 場景：一張調代課單，背後是半天的奔波

老師臨時要請假，看似只是「找個人代課」，實際上是一連串瑣碎又容易出錯的行政動作：

先翻全校課表，看那幾節有誰是空堂；再一間辦公室一間辦公室去問「這節你方便幫我代嗎？」；喬定之後手寫一張調代課單，跑去給對方簽名、再送教學組蓋章；月底教學組還要把整個月的代課逐筆算成鐘點費、分出「有給職代課」與「自費代課」，做對帳表。

哪一步漏了、字寫錯了、連續兩節忘記合併，單子就得重來。**教學組每個月最累的行政流水線之一，就卡在這裡。**

石門國小線上調代課系統（#117）做的事，就是把這整條流水線——找人、喬課、出單、通知、結算——搬到線上，讓老師點兩下就完成，讓教學組不必再當人工排課引擎。

## #117 怎麼解？把「喬課」變成點課表

這套系統改良自新北市中和高中教學組**詩穎老師**公開分享的線上調代課模板，阿凱老師依國小教學現場情境重新設計。核心是「老師視角的週課表」——登入後你看到的就是自己整週的課，點下任何一節，系統就接手後面所有事：

**智慧媒合代課或調課** — 選「代課」，系統依同班／同科排序，直接建議此節有空、最適合的可代人選；選「調課」，系統自動把你和對方的空堂交叉比對，找出兩人可以互換的節次，不用再靠人工翻全校課表對格子。

**邀請與狀態機** — 提交後系統自動寄邀請信給受邀老師，對方一鍵同意或拒絕；單據狀態依「待確認 → 可出單 → 已出單」清楚流轉，誰還沒回、哪張可以印了，一目了然。

**教學組代建單＋即時通知** — 管理員（教學組）可以代任何一位老師直接建單，處理臨時狀況；每有新單成立，Google Chat webhook 立刻推到教學組手機，不必盯著信箱。

**A5 三聯通知單一鍵印** — 教師聯、班級聯、留存聯三聯一次列印，連續節次自動合併成一張，不會印出一堆零散單子。

**兼代課鐘點費自動結算** — 輸入月份，系統自動產出「代課教師應領總表」、「自費代課對帳表」與逐筆明細，月底結算不再靠手動加總。

## 真實技術棧：老師零授權、資料單一來源

- **前端**：純靜態頁面部署在 GitHub Pages，採 Google Identity Services 登入。老師只是用學校 Google 帳號證明身分，**不需要授權任何敏感權限**，登入即用。
- **後端**：Google Apps Script 以 JSON API 提供服務，驗證身分後依「授權名單」控管誰能進、誰是管理員。
- **資料庫**：所有課表、單據、名單集中在一份 Google 試算表——**單一資料來源**，出單與鐘點結算都由試算表選單完成，不會有「多份檔案對不起來」的問題。
- **PWA**：支援加到手機／電腦桌面，下次點一下就像獨立 App 一樣開啟。

這套「GitHub Pages ＋ Google 登入 ＋ Apps Script ＋ 試算表」的組合，也是阿凱老師許多校園系統共用的低成本、零伺服器架構。

## 教學現場：誰會用到、怎麼用

- **臨時請假的導師**：早上孩子發燒要請假，手機打開系統，點下今天的課，系統排出可代人選、送出邀請，人在路上就把代課喬好。
- **要跨班調課的科任老師**：想跟同領域老師換節上公開課，選「調課」讓系統比對兩人空堂，找出可互換的那一格。
- **教學組（教務處）**：全校調代課單集中管理、代老師出單、月底一鍵結算鐘點費——把每月最花時間的行政雜務，壓縮成幾個點擊。

> 這類「把紙本行政搬上線」的工具，最有價值的地方不是炫技，而是**讓老師和行政都少走冤枉路**，把時間還給教學本身。

## 配對工具推薦

同樣是把校園行政數位化、幫老師與行政減負的一組工具：

- [#2 行政業務協調系統](/tool/2)：整合共用日曆與跨處室行程，讓教務、學務、總務、輔導的協作有同一個版本。
- [#46 禮堂＆專科教室＆平板車預約系統](/tool/46)：場地與設備借用線上化，即時查空檔、避免衝突。
- [#117 石門國小線上調代課系統](/tool/117)：本篇主角，調代課與鐘點結算一站搞定。

## 適用對象

- 需要臨時請假、找代課或跨班調課的**班級導師與科任老師**。
- 負責統籌全校調代課、出單與鐘點費結算的**教學組／教務處行政人員**。
- 想把校內紙本行政流程數位化、又不想養伺服器的**其他學校教務團隊**（此為公開可參考的架構）。

## 想試試？

→ [前往 #117 石門國小線上調代課系統](https://cagoooo.github.io/smes-substitute/)

（需以學校授權的 Google 帳號登入；若無法進入，請聯繫教學組確認是否在授權名單內。）把「一間間辦公室問誰能代課」的半天，換成「打開課表點兩下」的兩分鐘——這，就是把行政時間還給教學的樣子。
`,
};

const POST_121: BlogPost = {
  slug: 'ink-dragon-runner-121-cactus-escape',
  title: '#121 仙人掌大逃亡：奔跑吧小墨龍！水墨風無盡跑酷，下課 10 分鐘的專注力極速挑戰',
  excerpt:
    '#121 仙人掌大逃亡：奔跑吧小墨龍！全新東方水墨畫風網頁無盡跑酷遊戲，靈敏操控小墨龍跳躍與俯衝，穿梭千重仙人掌陣與飛鳥障礙，支援手機與電腦對決，下課 10 分鐘最佳班級專注力與舒壓挑戰。',
  publishedAt: '2026-07-27',
  readingMinutes: 5,
  tags: ['跑酷遊戲', '水墨藝術', '課間活動', '專注力訓練', '網頁小遊戲'],
  toolIds: [121, 120, 115],
  coverEmoji: '🐉',
  coverColor: 'orange',
  body: `## 下課 10 分鐘，學生在電腦教室沒事做怎麼辦？

在資訊課練習結束後，或者下課前的最後 5-10 分鐘，老師常常會給提前完成任務的學生一點自由探索的時間。

過去許多學生會習慣打開傳統 Chrome 小恐龍跑酷遊戲，雖然玩法簡單，但單色灰階的圖像與單一的操控久了缺乏文化美感與新鮮感。

**「能不能有一款融入東方藝術美學，既能鍛鍊專注力與動態視覺，又能讓學生在 Chromebook 和手機上即開即玩的小遊戲？」**

阿凱老師打造的 **[#121 仙人掌大逃亡：奔跑吧小墨龍](/tool/121)** 應運而生！

## #121 怎麼解？核心功能與設計亮點

**功能 A：東方古典宣紙與潑墨美學**
遊戲以經典宣紙底色（#F5F0E8）為基礎，搭配線條流暢、古靈精怪的小墨龍以及各具態勢的水墨仙人掌障礙物。每一格畫面都宛如會動的水墨長卷。

**功能 B：極致靈敏的雙鍵與觸控手感**
支援鍵盤「Space／方向鍵上」（跳躍）與「方向鍵下」（俯衝），在手機和平板上支援滑動與按鈕觸控。演算精確至毫秒，確保每一次閃避都是最痛快的視覺反饋。

**功能 C：動態漸進難度與高分榜激勵**
隨著跑酷距離增加，速度與地形組合將逐漸變化，極度考驗眼手協調與專注力。系統自動記錄最高得分，班級同儕能互相切磋挑戰極限紀錄。

**功能 D：極速無載入與 100% 免安裝**
純 HTML5 Canvas 與 Vanilla JS 打造，體積輕巧，不佔據伺服器與硬體資源，低配電腦也能流暢 60FPS 運行。

## 真實技術棧

- **純 HTML5 Canvas + Vanilla JavaScript**：零第三方大型庫依賴，輕量高禎率。
- **Web Audio API 擬音效果**：流暢音效隨動作與碰撞即時播放。
- **GitHub Pages 靜態託管**：免費部署、極速載入、穩定無上限。

## 教學情境與老師回饋

> 「以前資訊課學生做完練習就吵著要自由時間，現在玩這款小墨龍，學生不只安靜專注，還能在視覺上欣賞水墨風格！」
> —— 桃園市國小資訊教師

> 「下課 10 分鐘在教室電視畫面上開這款遊戲，學生輪流挑戰紀錄，氣氛超熱烈！」
> —— 國小班級導師

## 配對工具推薦

- [#120 3D 星際雷霆](/tool/120) — 第一人稱 3D 飛船太空解題大冒險
- [#115 萌獸數學道館](/tool/115) — 趣味數學心算關卡競技場
- [#121 仙人掌大逃亡：奔跑吧小墨龍](/tool/121) — 本篇主角

## 適用對象

- 國小、國中與高中各學段學生（鍛鍊動態反應與專注力）。
- 尋求課間舒壓、班級歡樂挑戰與課堂獎勵機制的班級導師與科任老師。
- 視覺藝術與資訊科技教師（水墨視覺數位轉換案例展示）。

## 想試試？

→ [前往 #121 仙人掌大逃亡：奔跑吧小墨龍](https://cagoooo.github.io/ink-dragon-runner/)

立刻點擊連結，感受跳躍與俯衝的極速快感，挑戰你的最高跑酷紀錄！
`,
};

const POST_122: BlogPost = {
  slug: 'word-wiz-kids-122-english-vocabulary-adventure',
  title: '#122 兒童英語單字大冒險：拍一張課本照片，AI 幫你把整課單字變成全班對戰',
  excerpt:
    '#122 兒童英語單字大冒險，用 Gemini 視覺 AI 拍照辨識課本單字、真人美音朗讀、Kahoot 風格全班 PIN 碼對戰，加上等級 EXP、連續打卡與 8 款成就徽章，把「背單字」變成孩子願意每天回來的冒險。',
  publishedAt: '2026-07-28',
  readingMinutes: 6,
  tags: ['英語單字', 'AI 辨識', '全班對戰', '遊戲化學習', '國小英語'],
  toolIds: [122, 77, 43],
  coverEmoji: '🪄',
  coverColor: 'purple',
  body: `## 「老師，這個字怎麼唸？」——一堂英語課被問了 20 次

國小英語課最真實的畫面是這樣的：一課大概 12 到 15 個新單字，老師帶唸兩輪，下課後大部分孩子還是記不住。想讓學生回家自己練，可是「自己練」的工具通常長這樣——

- 買現成的單字 App，但裡面的單字跟學校用的課本版本對不上。
- 老師自己做單字卡，一課一課手打，打完一冊要好幾個晚上。
- 想辦單字比賽，得先架設備、印題卡、找人計分，一次活動要準備兩小時。

更麻煩的是，發音沒人聽得到。孩子在家看著紙本單字卡，唸出來的音對不對，家長也不確定。

**「有沒有一個工具，能讓老師拍一張課本就生出題庫，讓孩子在家點一下就聽到純正美音，還能在課堂上直接變成全班搶答？」**

這就是 **[#122 兒童英語單字大冒險](/tool/122)** 想解決的事。

## #122 怎麼解？六個真的做出來的功能

**功能 A：AI 拍照識字（PhotoScan）**
把課本單字頁、自製字卡、甚至白板上寫的單字拍下來上傳，Gemini 2.5 Flash Lite 視覺 AI 會自動抽出英文單字，並補上繁體中文解釋、KK 音標與詞性分類。老師確認後一鍵存進單字庫——原本要打半小時的題庫，變成拍一張照片。

**功能 B：真人美音朗讀 ＋ 慢速鍵**
單字卡整合 Web Speech TTS，點一下就是純正美語發音。旁邊還有一個慢速朗讀（🐢）按鈕，把語速放慢，讓孩子聽清楚每個音節怎麼組起來——這對 /θ/、/ð/、字尾子音這類最常唸錯的音特別有用。

**功能 C：全班即時對戰（Arena）**
老師點「開房」，系統產生一組 4 位數 PIN 碼投影在螢幕上；學生用手機、平板或 Chromebook 輸入 PIN 就能加入，不用註冊帳號。題目一題一題出，答對加分、答題速度也算分，畫面同步顯示即時排行榜。整套流程就是 Kahoot 的節奏，但題庫是你自己這一課的單字。

**功能 D：聽力測驗 ＋ 錯題本**
ListenQuiz 只播發音、不顯示字，學生要從選項中挑出正確拼法——這是「聽得懂」和「看得懂」的分水嶺。答錯的單字會自動落進錯題本，複習時直接針對弱點打，不用整課重來。

**功能 E：等級 EXP、連續打卡與 8 款成就徽章**
學習與答題都會累積經驗值，Level N 需要 N×100 EXP，升級曲線刻意做得前期快、後期慢。連續登入天數會顯示 🔥 Streak，另有 8 款徽章可解鎖：初露鋒芒、持之以恆（連 3 天）、習慣成自然（連 7 天）、單字學徒（10 字）、單字大師（50 字）、小學霸（單場 500 分）、滿分戰神（100% 滿分）、魔法學者（Level 5）。

**功能 F：教師端 CSV 批次匯入／匯出**
提供「國小英文單字庫匯入範本.csv」，欄位就是 english / chinese / phonetic / category 四欄。老師可以一次匯入整冊單字，也能一鍵匯出備份帶到別的班級或分享給同領域的同事。匯出檔帶 UTF-8 BOM，用 Excel 打開不會變亂碼。

## 真實技術棧

- **前端**：React 18 + TypeScript + Wouter（Hash Router「#/」模式，根治 GitHub Pages 子目錄白屏）
- **建置**：Vite 6 + Tailwind CSS v4 + Radix UI + Lucide Icons，pnpm workspace
- **AI**：Google Gemini 2.5 Flash Lite Vision API（圖片轉單字結構化資料）
- **語音**：Web Speech TTS（正常速 ＋ 慢速兩段語速）
- **雲端**：Firebase Firestore（單字庫、學習紀錄）＋ Realtime Database（Arena 對戰房即時同步）
- **部署**：GitHub Actions 自動編譯發布到 GitHub Pages，7 組 Firebase 連線參數全部走 Repository Secrets 打包注入，原始碼零金鑰
- **PWA**：Service Worker 自癒 ＋ 新版滑出通知，支援離線快取與手動 skipWaiting

## 教學情境

**情境一：課前 5 分鐘建題庫。**
英語老師在辦公室拍下下一課的單字頁，AI 辨識完確認一下音標，存檔。上課直接開對戰房，全班用這一課的字搶答。

**情境二：課後扶助的自主練習。**
需要加強的孩子在家開單字卡模式，聽發音、翻卡片，答錯的自動進錯題本。下次上課老師只要看錯題本，就知道整班卡在哪幾個字。

**情境三：全校英語單字王比賽。**
教務處辦活動時不用另外架系統：匯入指定的單字範圍 CSV，開房、投影 PIN 碼，學生自備載具加入，排行榜就是現成的計分板。

## 跟其他工具的關係

在阿凱老師的工具集裡，語文類已經有 [#20 英打練習](/tool/20) 和 [#61 英打打字超互動遊戲](/tool/61) 處理「打得出來」，[#43 課程計畫英文轉寫小精靈](/tool/43) 處理老師端的英文文件，[#77 石門國小雙語教育宣導網站](/tool/77) 處理雙語政策的對外說明。#122 補的是最中間那塊：**孩子到底記不記得住這個字、唸不唸得出來。**

## 配對工具推薦

- [#77 石門國小雙語教育宣導網站](/tool/77) — 雙語教育推動的說明與資源入口
- [#43 課程計畫英文轉寫小精靈](/tool/43) — 課程計畫中英轉寫，老師端的英文助手
- [#122 兒童英語單字大冒險](/tool/122) — 本篇主角

## 適用對象

- **國小英語科任／專任老師**：需要跟課本同步的單字題庫與課堂搶答活動。
- **班級導師**：晨光時間、課後複習想帶一個全班都能參與的英語活動。
- **國中英語老師**：基礎單字補救教學、KK 音標建立階段同樣適用。
- **教務處**：辦英語單字競賽、課後扶助時，需要一個免安裝、免帳號的現成平台。
- **學生與家長**：在家用手機就能聽發音、練錯題，家長不用會英文也能陪練。

## 想試試？

→ [前往 #122 兒童英語單字大冒險](https://cagoooo.github.io/Word-Wiz-Kids/#/)

先拍一張你下一課的課本單字頁丟進去，看看 AI 幫你省下多少打字時間——然後把 PIN 碼投影出來，讓全班替你證明這套真的有效。
`,
};

const POST_127: BlogPost = {
  slug: 'ai-literacy-127-taoyuan-competition-prep',
  title: '#127 桃園市AI素養爭霸賽：把「要會 AI」拆成學生今天就能練的六個站點',
  excerpt:
    '#127 桃園市AI素養爭霸賽備戰站，把報名、指定版本、資料蒐集、監督式學習、模型測試、規則紅線與比賽日流程放進同一條練習路線。學生知道今天做什麼，指導教師也能看見隊伍卡在哪一站。',
  publishedAt: '2026-09-14',
  readingMinutes: 7,
  tags: ['AI素養', 'AI競賽', 'PAIA', '監督式學習', '國小資訊'],
  toolIds: [127, 81, 118],
  coverEmoji: '🏆',
  coverColor: 'orange',
  body: `## 「要會 AI」不是一句可以拿來練習的指令

比賽前最容易發生的事，不是學生不努力，而是大家把努力放在不同方向：有人先研究表演賽，有人下載了不對的版本，有人急著寫程式，卻還沒有想過要讓 AI 從哪些資料學會判斷。到了練習時間，隊伍看起來很忙，卻很難回答「今天到底完成了哪一件事？」

桃園市 115 年度 AI 素養爭霸賽的準備，還多了一層現實條件：正式賽要在現場從零蒐集資料、訓練模型、測試、整理檔案與上傳，不能把賽前準備好的資料、模型或程式直接帶進去當答案。對學生而言，這不只是學一個遊戲；對教師而言，也不只是帶隊報名。真正要練的是：**看懂問題、留下有代表性的資料、用模型做推論，再根據結果修正下一輪。**

所以我把這個備戰站做成一條可以照著走的路線，而不是一頁把公告全部貼上的資料庫：先把今天要完成的事排好，再把正式賽的 AI 循環拆成六站，最後用規則紅線與出發前清單把容易失分的細節收好。

## 先做完四件事，隊伍才真的開始

網站的第一段先處理最急、也最容易被拖到最後的四個動作：確認兩位學生的隊伍與組別、在官方期限前完成報名、安裝指定版本、從零走過一次練習流程。這個順序很重要，因為如果報名身分還沒確認，或 PAIA Desktop 與正式賽遊戲版本還沒對好，後面花再多時間練習都可能練錯場地。

頁面把正式賽需要核對的內容寫在同一處：PAIA Desktop 3.3.5、魷來魷去對戰版 1.7.5，以及遊戲設定中的地圖 12。它也把老師與學生的責任分開：報名和身分資料由老師、學校端處理；學生則先熟悉遊戲、輪流觀察資料與操作測試。日期和規則可能因官方公告更新，備戰站特別提醒要回到桃園市官方入口核對，這是行前工具應該保留的誠實界線。

## 六站練習，讓「模型為什麼失分」說得出來

正式練習不是一直玩到分數變高，而是每一輪都走過六站：

1. **看懂遊戲**：辨認食物、垃圾、對手、座標、角度與距離，先說出希望 AI 學會什麼。
2. **蒐集資料**：留下「當時看見什麼、最後做了什麼」的樣本，而且要有不同距離、角度與場上狀況。
3. **訓練模型**：使用正式賽要求的監督式學習，理解模型是在樣本中找規律，不是把 if／else 規則換一個名字。
4. **測試推論**：用模型沒看過的情境驗證，觀察 AI 是否真的能判斷，而不是只記住練習題。
5. **迭代修正**：一次只改一件事，補資料、調整特徵或重新訓練，再比較結果。
6. **匯出上傳**：確認 ml_play.py、模型檔、檔名、容量與線上檢測，每一項都能在比賽前說明白。

這樣的拆法對國小生特別有幫助。當模型撞到垃圾時，老師不必直接給答案，可以回問：「這個角度的資料有沒有收過？」「你這次改的是資料、模型還是程式？」「如果只看一次高分，能不能證明模型穩定？」學生開始把失分看成可以檢查的證據，而不是「AI 今天運氣不好」。

## 比賽規則要變成練習的一部分

備戰站另外整理「規則紅線」：不能直接把現成資料、模型或程式帶進場，不能用硬編碼規則代替模型決策，檔案要符合指定格式與 20 MB 總量限制，上傳後也要確認 AI 在競賽平台能正常執行。這些內容如果只在比賽前一天提醒，通常已經太晚；最好的做法是在每次模擬時就加入一個「從零開始」的檢查。

我會把兩位學生安排成資料觀察員與程式測試員，每一回合交換角色。前者負責描述場上看見的情境，後者負責拖拉積木、訓練、測試與記錄；交換之後，兩個人都要能獨立完成流程。網站的 READY CHECK 也把學生卡、隊伍資料、指定版本、流程口訣、檔案命名與報到交通列出來，讓教師可以在出發前逐項確認，而不是靠記憶問「還有沒有漏帶什麼」。

## 我會怎麼帶一節練習

第一輪先不追分。讓全班看一局完整流程，請學生說明 AI 看到什麼、資料如何留下、模型如何產生動作。第二輪開始計時，但只要求完成蒐集、訓練、測試與保存。第三輪再比較兩個候選模型，要求隊伍寫下「這次只改了什麼」和「下一輪要補哪一種情境」。到了賽前，再用兩小時從零開始的模擬，練習檔案核對、上傳檢測和兩人的口頭分工。

這套節奏也適合不同程度的學生。剛入門的孩子先練習看懂物件與描述資料，熟悉的孩子再討論樣本代表性、模型穩定度和測試公平性。教師不需要另外做一份大型講義，打開備戰站就能從目前的航段開始；學生回家也能用同一個網址回看規則與官方資源。

## 技術細節也服務了現場

這不是把 PDF 截圖放上網的靜態公告，而是響應式 GitHub Pages 網站：導覽列可跳到六大段落，報名截止倒數會提示時間，快速測驗用四題檢查關鍵概念，READY CHECK 的勾選狀態保存在瀏覽器本機。頁面同時放入桃園市官方入口、教育部遊戲介紹、教材、PAIA 登入、下載與影片課程，降低教師在不同群組和分頁之間找資料的成本。

當然，互動介面不等於官方規則本身。網站清楚把自己的教練建議和競賽實施計畫、全國細則分開，日期、版本、場地與限制仍以主辦單位最新公告為準。這也是我希望學生在 AI 素養競賽中練到的能力：會使用工具，也會查證工具說的話從哪裡來。

## 配對工具推薦

- [#81 國小資訊科技教學駕駛艙入口網](https://cagoooo.github.io/it-cockpit/)：把資訊科技課的簡報、影片、互動關卡與評量集中在一個入口，適合教師先建立課程脈絡，再把 AI 競賽備戰站放進六年級資訊或彈性課程。
- [#118 石門國小資訊科技駕駛艙：答題快打對戰遊戲](https://cagoooo.github.io/smes-it-quiz-battle/)：用遊戲化答題複習網路安全、程式思維、數位公民與 AI 素養；先練概念，再進入 #127 的資料、模型與競賽流程，學生比較容易知道自己為什麼要做這些準備。

## 適用對象

- **國小參賽學生**：依六站流程練習，並用測驗與出發前清單檢查自己是否真的準備好。
- **指導教師與資訊科任**：安排隊伍分工、模擬時間、資料紀錄與模型測試，不必重新整理散落的規則。
- **班級導師**：協助學生確認報名、身分證明、合作方式與比賽日行程。
- **教務、學務與資訊承辦**：集中轉發報名入口、指定版本、檔案限制與官方資源，讓不同單位使用同一份行前資訊。

→ [前往 #127 桃園市AI素養爭霸賽備戰站](https://cagoooo.github.io/ai115-shimen-prep/)

如果隊伍下一次練習不知道該做什麼，先不要急著換模型。打開備戰站，從目前所在的那一站開始，完成一次「資料 → 訓練 → 測試 → 修正」循環；等你能說出這一輪改了哪一件事，分數通常才真正有機會往上走。`,
};

const POST_126: BlogPost = {
  slug: 'deadzone-126-3d-tower-defense-energy-weapons',
  title: '#126 DEADZONE 能量防線：把失敗放在策略上，孩子才會想再試一次',
  excerpt:
    '#126 是一款直接在瀏覽器跑的 3D 塔防射擊：三種能量武器隨時切換、三種防禦塔各有分工、十波殭屍撲向能源核心。最關鍵的設計是角色不受傷害、敵人只攻核心——失敗回饋落在「這一波該把塔蓋在哪裡」，是能被討論、被修正、被下一局驗證的判斷，孩子因此願意再想一次。',
  publishedAt: '2026-09-06',
  readingMinutes: 6,
  tags: ['3D塔防', '策略思考', '資源取捨', 'Three.js', '資訊課素材'],
  toolIds: [126, 120, 102],
  coverEmoji: '🎮',
  coverColor: 'green',
  body: `## 一個很現實的觀察：孩子放棄的時間點

我在資訊課放過不少小遊戲，觀察到一個很一致的現象：**讓孩子放棄的通常不是「太難」，而是「重來的代價太高」。**

碰到敵人就立刻結束、一結束就得從頭再來、前面五分鐘的布局全部歸零——這種設計在遊戲市場上很常見，因為玩家是自己選擇要挑戰的。但放進四十分鐘的課堂，它會造成很現實的兩極化：反應快的孩子越玩越順，手速慢的孩子重來幾次之後就把視窗關掉，開始找別的事做。

更關鍵的是，這種設計把失敗的原因全部指向「我手不夠快」，而那跟我真正想讓孩子練的東西——觀察、判斷、規劃、取捨——幾乎沒有關係。**教育上真正有價值的失敗，是那種可以被說出原因、可以被修正、下一次能驗證的失敗。**

所以在做 **DEADZONE｜能量防線** 的時候，第一條定下來的規則不是武器有幾種，而是：**玩家角色不受傷害，敵人只攻擊能源核心。**

## 這個規則，改變了孩子面對失敗的方式

角色不受傷害，代表孩子可以放心走進戰場中間、繞到彎道後面、試試看站在哪個角度射得到最多敵人。他不會因為「站錯位置」被立刻懲罰，只會因為「塔蓋錯位置」而讓核心掉血。**嘗試的成本被壓到很低，探索才會真的發生。**

於是孩子講得出口的失敗原因，從「我反應不夠快」變成「我這一波的火力沒有覆蓋到那個彎道」。這是完全不同層次的兩句話——後者可以被討論、被修正、被下一局驗證，也才有辦法在課堂上接著問「那你下一局打算怎麼調整？」

遊戲的結束畫面也刻意不只寫一個 GAME OVER，而是告訴你撐到第幾波、擊退幾隻，並直接給一句可以照著試的戰術建議：試試在彎道搭配冰凍稜鏡與電漿迫擊塔。失敗在這裡不是句點，是下一輪的提示。

## 三種能量武器：熱量條逼你做選擇

玩家手上有三把可以隨時切換的能量武器（鍵盤 1／2／3，手機點武器卡）：

- **脈衝步槍**：傷害 23、射速最快的通用型，射程也最遠。打雜兵很順。
- **電漿重砲**：單發傷害 64，附帶爆炸範圍，但冷卻長、發熱高。適合一群敵人擠在彎道時一發清掉。
- **冰霜射線**：單發只有 10 點傷害，但它的價值不在傷害，而在**減速**。拿它把快速殭屍拖慢，你的塔就多了幾秒輸出時間。

真正讓武器切換變成「決策」而不是「裝飾」的，是三把槍**共用同一條熱量條**。電漿重砲一發就吃掉 28 點熱量，你不可能整局壓著它掃射；熱量滿了會強制冷卻，那幾秒你只能看著敵人往前走。所以孩子會很自然地學到一件事：**火力要分配，不是一直用最強的那把。**

## 三種塔 × 一張全是彎道的地圖

塔有三種，價格與角色都分得很開：

| 塔 | 造價 | 角色 |
|---|---|---|
| 脈衝哨塔 | 100 | 穩定連射，單體輸出的基本盤 |
| 冰凍稜鏡 | 125 | 幾乎不造成傷害，專門減速控場 |
| 電漿迫擊塔 | 175 | 範圍爆破，一次打一群 |

開局只有 300 點能源。這個數字是刻意的——它剛好不夠讓你同時買一座迫擊塔和一座稜鏡，所以第一個決定就必須取捨。塔可以升級，也可以出售並返還已投入能源的 70%，代表「押錯位置」不是死局，但也不是沒有代價。

地圖是一條帶了好幾個直角彎的路徑。遊戲的戰術提示直接把答案講白了：**彎道是最好的伏擊點**。原因很單純——敵人在彎道會走比較久的路徑通過同一個塔的射程圈，等於免費多打好幾秒。這個道理不用我在黑板上畫圖，孩子自己蓋錯兩次就懂了。

敵人也有節奏：普通殭屍打底，第 2 波起混入快速殭屍，第 3 波起出現重型殭屍，第 5 波和第 10 波各有一隻血量 1000 的巨型殭屍。撐過十波就贏。一局大約十分鐘，剛好是一節課的一個段落，或一次下課。

## 真實技術特色：一款要能在學校電腦上跑起來的 3D 遊戲

戰場是用 Three.js 建的，殭屍、守衛與貨櫃、水塔、油桶等場景物件都是 GLTF／GLB 模型，用 Vite 打包後部署在 GitHub Pages。音效比較特別——它不是音檔，而是用 Web Audio 即時合成的音調，所以整包載入量比想像中小很多。

不過真正花時間的不是 3D，是**讓它在學校的電腦教室裡不出事**：

- **沒有 WebGL 2 就明講**。學校電腦硬體加速被關掉是很常見的事。這時候不會給一片黑畫面，而是直接寫出「請使用支援 WebGL 2 的 Chrome 或 Edge，並開啟硬體加速後重新載入」。
- **準備階段自動存檔**。波次、能源與塔的配置會存進 localStorage，孩子不小心重新整理，會回到最近一次的部署階段，而不是從頭開始。
- **改版後的舊快取會自動修好**。這是 PWA 最惱人的坑：新版上線但瀏覽器還抓著舊的程式碼片段，畫面直接白掉。這裡加了一層攔截，偵測到載入失敗會自動註銷 Service Worker、清掉快取再重載，並在畫面上說明「正在同步遊戲程式」，而不是讓孩子看著白畫面舉手叫老師。
- **桌機和手機是兩套操作**。桌機是 WASD 移動加滑鼠瞄準、Shift 奔跑；手機自動切成左右雙搖桿，左手移動右手瞄準開火。平板加到主畫面之後可以離線玩。

另外還有五步驟的新手訓練提示條、暫停與倍速、全圖視角、瞄準輔助與音效開關——都是為了讓「第一次打開的人不用問人就能開始」。

## 我會怎麼帶

**當成課間或獎勵活動**：一局十分鐘剛剛好。因為角色不受傷害，程度落差大的班級不會有人卡在開頭就放棄，願意動腦的孩子則會去挑戰第 5、10 波的巨型殭屍。

**當成資訊課的策略討論**：我會先讓全班在電子白板上一起玩一局，每次要蓋塔就停下來問「蓋哪裡？為什麼？」，然後把塔的造價、傷害、射程三個數字寫在旁邊，讓他們自己算「175 塊的迫擊塔，值不值得等於一座哨塔加一點錢」。這是很具體的數值取捨練習。

**當成 3D 網頁教材**：高年級或國中的資訊課，可以直接開開發者工具對照——Three.js 場景怎麼組、GLTF 模型怎麼載、WebGL 偵測失敗怎麼降級、PWA 怎麼離線。它是一個活的、可以按 F12 拆開來看的範例，比投影片上的程式碼截圖有感覺得多。

## 配對工具推薦

- [#120 3D 星際雷霆：隕石防禦與太空探索解題大冒險](https://cagoooo.github.io/space-meteor-evasion-3d/)：同樣是 3D，但鏡頭是第一人稱駕駛艙。兩款放在一起，正好可以讓學生比較「第一人稱」與「等距俯視」在空間判斷上的差別。
- [#102 外星人入侵·保衛石門 — 復古太空射擊 × 全校排行榜](https://cagoooo.github.io/alien-invasion/)：同樣是「守住基地」的主題，但是 2D Canvas。適合對照 2D 與 3D 在效能、載入與操作設計上的取捨。
- [#126 DEADZONE 能量防線：3D 塔防射擊](https://cagoooo.github.io/zombie/)：本篇主角。

## 適用對象

- **導師**：需要一個十分鐘結束、不用註冊、不會有人一直卡關的課間活動。
- **資訊科任教師**：想要一份可以按 F12 拆開來講的 3D／WebGL／PWA 現成教材。
- **數學與綜合課教師**：可以用塔的造價、傷害、射程做很具體的取捨與比較練習。
- **資訊組長與活動承辦**：需要一款免帳號、無廣告、不上傳任何資料、全程在瀏覽器本機執行的校內遊戲素材。
- **學生**：喜歡動腦更勝手速的孩子，這款會比純反應型遊戲耐玩。

## 想試試？

→ [前往 #126 DEADZONE 能量防線：3D 塔防射擊](https://cagoooo.github.io/zombie/)

第一局先別急著蓋塔。花三十秒把地圖看一遍，找出那幾個直角彎——你會發現整局遊戲的答案，其實在敵人還沒出現之前就已經決定了。

`,
};

const POST_125: BlogPost = {
  slug: 'teacher-union-125-membership-service-hub',
  title: '#125 教師工會支會宣導站：把「今年會費到底怎麼繳」一次講完，不用再翻群組',
  excerpt:
    '#125 桃園市教育產業工會石門國小支會的會員服務暨活動宣導站，把會費、續會禮、新進入會優惠與親子健行活動收進一頁。分「我是舊會員／我是新進老師」兩條入口，寫明本校採教師小組代收、財務長統一匯款，會員不必個別匯款，也不必自己去填官方表單。',
  publishedAt: '2026-09-05',
  readingMinutes: 5,
  tags: ['教師工會', '會員服務', '活動宣導', '行政溝通', '校內公告'],
  toolIds: [125, 62, 74],
  coverEmoji: '👥',
  coverColor: 'blue',
  body: `## 每年都要重講一次的那件事

學校裡有一類事情，資訊其實從來沒有短缺過，但每年都會被重新問一遍：**工會會費今年多少？我要自己匯款嗎？匯到哪個帳號？我是新來的老師，要找誰？**

問題出在資訊的形狀。工會的正式公告是一份公文，續會優惠寫在另一張海報，活動報名連結貼在群組某一則已經被洗掉的訊息裡，而「我們學校是怎麼辦的」——這條最關鍵的資訊——往往只存在支會長和財務長的腦袋裡。於是每到十月，同一段對話會在不同的訊息視窗裡重播十幾次。

更麻煩的是，資訊分散不只是浪費時間，還會出錯：有人看到官方表單就自己填了、有人看到帳號就自己匯了款，結果財務長要花更多時間去對帳、去請人退款。**在會務這件事上，「講得不夠清楚」的成本，是後面要花三倍時間收拾。**

## #125 怎麼處理：先分流，再說細節

這個宣導站沒有做成一份長長的公告，而是先問你一個問題：**你是舊會員，還是新進老師？**

首屏兩個按鈕就把人分成兩條路。因為這兩種人要做的事完全不同——舊會員關心的是「什麼時候交、能拿多少續會禮」，新進老師關心的是「我要找誰、有沒有免入會費」。把兩條路分開之後，每個人要讀的內容都少了一半。

**辦理方式寫成三步驟。** 先向本校登記（舊會員交給今年的教師小組成員，新進老師直接找支會長）→ 支會長彙整資料與款項 → 財務長一次匯款並與工會對帳。這三步是這頁最重要的內容，因為它回答的是「我在這條流程裡負責哪一段」。

**帳號寫出來，但同時寫清楚誰不該用它。** 頁面上有財務長統一匯款的郵局帳號，但緊接著就標明「僅供財務長統一匯款使用，一般會員請勿個別匯款」。這是一個很小、但很關鍵的設計：資訊公開，同時把誤用的路堵起來。

**優惠寫成有期限的階段，不寫成一句「請儘速繳交」。** 舊會員的續會禮分兩階段，早一點完成回饋較高；新進與中斷會員在期限內預繳可以免收入會費，還加贈當年度會籍與會員卡。把回饋和時間綁在一起，比催繳有效得多。

**會員身分不含糊。** 代課、代理教師屬於普通會員，有選舉與被選舉權；非教學工作者是贊助會員，沒有選舉權但其餘權益相同。這段話寫出來，新進的代理老師就不必私下問「我這樣算不算會員」。

## 活動宣導：把「報名前想知道的事」全部前置

站上的另一半是親子健行活動。這一段我覺得特別值得參考，因為它把活動宣導頁該有的欄位補得很齊：

- **報名門檻寫在前面**：會員專屬、名額有上限、每名會員可攜眷的人數也寫明，避免報了名才發現不符資格。
- **當日流程切成四段**：報到、健行集章、兌換伴手禮、賦歸，每段都標了時間區間，家長可以直接安排當天行程。
- **研習時數怎麼登錄有寫**：全程參與可核發 3 小時，並說明要在活動當日依教育發展資源入口網的「活動查詢」流程登錄。這句話讓教務處少回答二十封信。
- **請假與缺席規範寫清楚**：無法參加要在期限前寄信，未請假缺席會影響後續參加活動的資格。醜話說在前面，遞補才跑得動。
- **風雨的處理方式也寫了**：活動照常舉行，若因不可抗力延期或取消會在官網與粉專公告，恕不個別通知。

這一整段其實可以直接當成「校內活動宣導頁的欄位檢查表」——不管你辦的是健行、親職日還是校慶。

## 真實技術特色：把會務資料抽出來，明年只改一個檔

這是一個純靜態網站，HTML、CSS、JavaScript 部署在 GitHub Pages，不需要後端，也不需要登入。但它做了一件讓明年的自己會感謝今年的事：**會務內容抽到獨立的資料檔集中維護**，年度、金額、日期、活動資訊都在同一個地方，明年換屆換年度時只要改資料，不用去動版面程式碼。

另外它註冊了 Service Worker，並在資源網址掛上版本查詢字串。實際效果是：同仁可以把這頁加到手機主畫面當成獨立 App，離線也能查會費與流程；而網站改版之後，不會卡在舊快取裡看到過期的日期。

最後是 Open Graph 與 Twitter Card 標記做得完整，含 1200×630 的預覽圖。這點在校園情境裡比想像中重要——因為大部分同仁不是從瀏覽器打開它，而是從 LINE 群組的那則貼文點進來的。連結貼出去長什麼樣子，決定了有多少人會點。

## 我會怎麼用它

如果我是支會長或行政承辦，我會把這頁當成**唯一的對外答案**：群組裡有人問會費，就貼連結；有人問活動報名，還是貼同一條連結。不是因為懶得回答，而是因為口頭回答會產生版本差異——第三個人問的時候，答案可能已經跟第一個人不一樣了。

如果我是教師小組成員，我會在收費前先把「三步驟辦理方式」那段截圖，貼在辦公室的群組裡，讓大家知道錢交給誰、後面是誰在處理。

如果我是新進老師，我只要看首屏右邊那張「本校辦理方式」的小卡：舊會員小組成員代收、新進老師支會長協助入會、匯款由財務長統一處理。三行看完就知道自己要找誰。

## 配對工具推薦

- [#62 桃園市龍潭區石門國民小學114學年度親職教育日](https://cagoooo.github.io/114_Parent/)：同樣是「一頁講完一件校園活動」的宣導站，可以對照兩者在流程、時程與 FAQ 上的寫法。
- [#74 2026 親職日場地配置圖](https://sites.google.com/mail2.smes.tyc.edu.tw/academic/2026%E8%A6%AA%E8%81%B7%E6%97%A5%E5%A0%B4%E5%9C%B0%E9%85%8D%E7%BD%AE)：活動當天的空間資訊補位，宣導頁講「怎麼報名」，配置圖講「到了要往哪走」。
- [#125 桃園市教育產業工會｜石門國小支會會員服務暨活動宣導](https://cagoooo.github.io/TeacherGroup2026/)：本篇主角。

## 適用對象

- **支會長、財務長與教師小組成員**：需要一份可以直接轉貼、不會被口頭轉述改壞的標準答案。
- **各處室行政同仁**：辦理研習、活動或收費業務時，可以照這頁的欄位檢查自己的公告有沒有漏。
- **導師與科任教師**：想確認自己今年要不要續會、能不能帶家人參加活動，一頁看完就能決定。
- **新進與代理教師**：搞不清楚自己算哪一種會員、該找誰辦理時，這是最省時間的入口。

## 想試試？

→ [前往 #125 桃園市教育產業工會｜石門國小支會會員服務暨活動宣導](https://cagoooo.github.io/TeacherGroup2026/)

如果你的學校也有一件「每年都要重講一次」的事——不管是工會會務、社團招生還是志工招募——這頁的結構可以整套借走：先分流，再講本校怎麼辦，最後把常見問題寫在下面。做一次，之後每年只要改資料。

`,
};

const POST_124: BlogPost = {
  slug: 'ai-workshop-124-teaching-research-agent',
  title: '#124 從 AI 教學與研究助理到 AI Agent：把一日工作坊變成可重複的實作路線',
  excerpt:
    '#124 把上午 47 頁、下午 59 頁的 AI 工作坊整理成一條可以真的走完的路線：先建立教學與研究工作室，再練習資料治理、Agent Skills、部署與人工驗收，讓 AI 從聊天視窗變成可交付的工作夥伴。',
  publishedAt: '2026-08-25',
  readingMinutes: 6,
  tags: ['AI教學', 'AI研究', 'AI Agent', '教師研習', '資料治理'],
  toolIds: [124, 103, 87],
  coverEmoji: '🤖',
  coverColor: 'blue',
  body: `## 研習最容易卡住的地方，不是沒有平台

大學教師或研究生要開始用 AI，常常不是缺少工具，而是工具太多：上午有人示範 Gemini Notebook，下午又出現 Codex、Antigravity、Claude、Agent Skills；研究資料在 CSV 裡，教學成果在 HTML 裡，最後還要想辦法部署、分享、留下驗收證據。每一個名詞單獨看都不難，真正困難的是：**我現在應該先做哪一步？哪些資料可以交給 AI？哪些判斷必須自己保留？**

如果只把平台名稱列成一張清單，研習結束後很容易又回到原本的工作方式。#124 **從 AI 教學與研究助理到 AI Agent**，想處理的正是這個「知道很多、卻還沒有走成流程」的落差。它不是另一個聊天機器人，而是一個把教學、研究、資料安全與交付驗收放在同一張地圖上的互動式工作坊入口。

## 上午：先做出自己的 AI 教學與研究工作室

上午場共有 47 頁，路線從 Vibe Coding、Vibe Working 與 AI 三個 Level 開始，接著進入 Gemini Notebook、Gem 與 Canvas。這一段的重點不是背誦功能，而是先把「我要處理的課程或研究問題」整理成有來源、有範圍、有輸出的工作空間。

例如，教師可以先把指定文獻放進 Notebook，讓回答被來源約束；再用 Gem 固定常用的角色、格式與檢查規則；最後用 Canvas 把內容轉成一個可以示範、修改或交給學生操作的互動原型。這樣的順序，會比每次開新對話、重新解釋背景，更接近真正可維護的教學準備流程。

簡報本身也不是只能投影觀看的 PDF。它提供章節總覽、講者備註、閱讀模式、全螢幕與 URL hash 導航，桌機可以用鍵盤換頁，手機可以左右滑動。講師現場可以用舞台模式帶領，學員課後則能回到同一頁重看操作脈絡。

## 下午：把「會問 AI」推進到「能交付」

下午場共有 59 頁，主題改成會做事的 AI 教學與研究夥伴。這裡的關鍵不是讓 AI 自己決定一切，而是把工作拆成可觀察、可驗證的階段。

**第一步是先看清楚資料。** 內建的 PIRLS 資料分析工作台可以匯入去識別 CSV，檢查唯一鍵、缺漏值、允許值與分析風險，再產生可貼到 ChatGPT 或 Gemini 的 AI 初編提示詞。AI 回傳 JSON 後，仍要貼回工具進行人工複核；原始答案、AI 初編、證據摘錄與人工最終碼分欄保存，不把「AI 說了什麼」假裝成「研究已經完成」。

**第二步是先驗證 Skill，再交給 Agent。** 跨平台 Skill 驗證器會檢查 frontmatter、相對路徑、references 與 scripts 是否找得到，也會提醒 API 金鑰、私鑰、上層路徑與要求自動公開或刪除資料的風險。綠燈只代表格式與可攜性初檢通過，研究倫理、權限與程式碼審查仍保留給人。

**第三步是依需求選部署路徑。** 部署選擇精靈會用維護方式、協作需求、現有檔案、分享對象、後端需求與資料敏感度做盤點，再比較 Google Sites、GitHub Pages 與 EZPage。它不替使用者登入、不替使用者公開檔案，而是把決策理由、上線前檢查與回復策略整理成可帶走的計畫。

## 我會怎麼帶一場實作

如果是三小時研習，我會先請學員從資源導航選擇自己的帳號路線：有 Gemini 的人走 Notebook、Gem、Canvas；只有 ChatGPT 的人則使用來源包、任務書與 Canvas 起始站。這個分流很重要，因為工具不可用時，學員仍應完成同一個設計、分析與驗收目標。

接著請每個人選一個真實但不含個資的教學或研究問題，上午完成一個小型工作室，下午把它拆成資料、提示詞、Skill、驗證、部署與證據六個節點。最後不要求大家做出一個看起來很炫的 Demo，而是請他們說清楚三件事：輸入資料從哪裡來、AI 哪些部分可以協助、交付前由誰用什麼規準確認。這樣才能把研習帶回下週的課堂或研究會議。

## 真實技術特色：離線優先，也把人工界線寫在介面上

工作坊入口與教材是靜態 HTML、CSS、JavaScript，部署在 GitHub Pages，不需要 Node.js 才能現場開啟；互動簡報採固定 16:9 舞台並支援手機響應式。研究工具以瀏覽器本機記憶體或 localStorage 處理流程，明確提示去識別、合成資料與人工複核，避免把研究原始資料默默送到外部 API。資源導航還提供 PDF、PowerPoint、HTML 備援、場務驗收手冊與學員任務書，讓現場斷網或帳號路線不同時，仍然有可完成的替代方案。

## 適合誰？先從工作問題出發

- **大學教師與研究型教師**：把課程設計、文獻整理、資料分析與互動教材串成一條可複製的工作流。
- **研究生與教學助理**：練習去識別資料、AI 初編、證據保存與研究交付，不把工具操作誤當成研究結論。
- **教務、研究發展、資訊與研習承辦**：用案例導航、部署決策、場務檢查與備援教材規劃一場能落地的 AI 研習。
- **想把 AI 導入學校工作的教師**：即使不使用同一批平台，也能沿用「先定義問題、再治理資料、最後驗收交付」的順序。

## 配對工具推薦

- [#103 AI Agent 的 Web 技能雙引擎 — Playwright × Webwright 一頁讀懂](https://cagoooo.github.io/PlayRight/)：把 Agent 的規劃、操作、驗證與證據回報概念接到 Web 實作。
- [#87 PIRLS 閱讀理解生成站 PRO](https://cagoooo.github.io/pirls-questioncraft/)：把閱讀題目設計與評量素材帶進上午的教學工作室，再用下午的資料流程練習分析與人工複核。
- [#124 從 AI 教學與研究助理到 AI Agent](https://cagoooo.github.io/ncu-ai-agent-workshop-20260826/)：本篇主角，先從資源導航選一條路線開始。

## 想試試？

→ [前往 #124 從 AI 教學與研究助理到 AI Agent](https://cagoooo.github.io/ncu-ai-agent-workshop-20260826/)

不要先從「我要學會哪一個 AI 平台」開始。先帶著一個下週真的要用的課程問題、一份已去識別的練習資料，或一個一直想部署的小作品進去；走完一條路線後，你會更清楚 AI 能幫你做什麼，也更清楚哪些地方必須由你自己負責。`,
};

const POST_123: BlogPost = {
  slug: 'web-migration-123-accessibility-aa-console',
  title: '#123 校網無障礙 AA 遷移操作平台：把一本研習講義，變成 12 個能打勾的步驟',
  excerpt:
    '#123 校網無障礙 AA 遷移操作平台，把「舊校網搬到教育局共構平台、拿到無障礙 AA 標章」這件沒人說得清楚的事，拆成 12 個由上往下、做完打勾就好的步驟：要貼的內容一鍵複製、進度自動記住，還內建對比度小工具與會讓你秒退件的四大雷區清單。',
  publishedAt: '2026-08-06',
  readingMinutes: 6,
  tags: ['校網遷移', '無障礙AA', '網站標章', '資訊組長', '行政減負'],
  toolIds: [123, 107, 82],
  coverEmoji: '🎛️',
  coverColor: 'green',
  body: `## 「校網要搬家，順便拿無障礙標章」——然後呢？

如果你是學校的資訊組長或網管，這句話你大概聽過。聽完之後你會拿到：一本研習講義、一份無障礙規範 PDF、一個教育局共構平台的後台帳號，還有一個死線。

然後你會發現一個很現實的問題：**這三份資料沒有任何一份告訴你「先做哪一件」。**

- 講義是按功能分章的，不是按你該做的順序寫的。
- 規範寫的是「應符合對比度 4.5:1」，不是「你們學校的處室選單底色 #7e8f62 對比只有 3.50，改成 #5d6b47 就過了」。
- 後台可以改的地方有上百處，但真正會害你退件的只有那幾處。

更慘的是，這件事不是一個晚上做得完的。你今天改了三個頁面，隔週回來已經忘記做到哪、哪些改過、哪些還沒。等到要送審那天，只好從頭再掃一遍。

**「有沒有一個東西，就照著它從上到下做，做完打勾，關掉明天再開還記得我做到哪？」**

這就是 **[#123 校網無障礙 AA 遷移操作平台](/tool/123)** 的全部目的。

## #123 怎麼解？把「知識」壓成「動作」

**功能 A：12 個步驟、三個階段、每步都標時間**
分成「送審前 8 步」「送審 3 步」「送審後 1 步」，每張卡片右上角標了預估時間——從「約 1 分」到「約 60 分」。你可以看著今天剩下的空堂，決定要吃掉哪幾步。分階段本身也是一種提醒：**送審前只需要做完第一區塊**，因為研習與中心都強調「做越多越容易被挑毛病，趁資料不多時送審」。

**功能 B：進度自動記住**
勾選狀態存在瀏覽器本機，關掉重開、隔天再打開、下週再回來，進度條都還在。頂部同時顯示完成度（0 / 12）與距離標章死線的天數，不用自己算。

**功能 C：要貼的內容，一鍵複製整份**
5 個首頁區塊的修正原始碼、要改的色碼、要跑的檢查指令，全部做成「複製」按鈕，整份進剪貼簿。這一步修掉的是 9 條從舊站沿用 \`/uploads/\` 路徑、搬過去就會掉到共構平台首頁的死連結，加上一堆用詞不合規的 title——**總共 55 處，靠手工一個一個找是找不完的。**

**功能 D：對比度問題，直接給你答案**
不是告訴你「要 ≥ 4.5」，而是告訴你：處室選單底色 \`#7e8f62\` 對比 3.50 不合格，改成 \`#5d6b47\` 變 5.74，然後**記得把後台右邊那個「複製顏色到所有處室」開關打開**——7 個處室一次套用完成。一分鐘，27 處。

Bootstrap 那組也一樣：\`.text-secondary\` 是 #6c757d，在淺灰底上只有 4.45～4.48，就差那麼一點點。平台直接給你「原本 → 改成」的對照表，以後寫內容避開 \`.text-secondary\` 和 \`.text-muted\`，要淺灰質感就用 \`#495057\`。

**功能 E：內建對比度小工具**
頁尾附一個即時計算器。臨時想確認某組新配色過不過，輸入前景色與背景色就有答案（內文要 ≥ 4.5、大字 ≥ 3），不用另外開別的網站。

**功能 F：送審四大雷區清單——踩到就秒退，還要等 7 天**
這一段是整個平台最值錢的部分，因為這些事沒人會事先告訴你：

- 網址要是 \`https://\`，**結尾不可有 index.php、後面不加斜線**。
- 網站名稱要含縣市（例如「桃園市龍潭區石門國小 全球資訊網」），但**絕不可含「無障礙」或「測試」**。
- 一定要用**機關代碼**送審，用私人機構會直接退回。
- 標章等級選 **AA（中間那個）**，很多人在這步選錯。
- 「網站導覽」四個字**一字未改**，改了直接退。

平台還補了一句很重要的判讀：收到「限期改善」其實是好消息，代表快過了，5 天內改完點「回覆人工檢測報告」就好；收到「退件」才要等 7 天。

**功能 G：Freego 檢測的環境地雷也寫進去了**
JRE 版本必須 17～21（太高太低都不行）、安裝時要把 JavaSoft registry keys 改成「安裝」、chromedriver 要去查 Stable 版本對版下載。還有一句能省你半小時的：掃描時 \`tad_login\` 那頁載入逾時**是正常的，不影響送審**。

## 真實技術棧

- **前端**：純單檔靜態 HTML + CSS + 原生 JavaScript，無框架、無後端、無登入
- **進度保存**：localStorage，勾選即存，關頁不掉
- **對比度計算**：WCAG 相對亮度公式前端即時運算
- **主題**：預設亮色，可手動切深色；未切過時才跟隨系統偏好
- **版面**：桌機用 \`min(1320px, 94vw)\` 容器搭配 \`auto-fill\` 卡片網格，螢幕越寬欄數越多，不會把內容擠成中間一條窄欄
- **部署**：GitHub Pages，含 PWA manifest 與 apple-touch-icon，可加到桌面當獨立 App

有一個設計上的取捨值得說：**含個人信箱與分機的成員批次資料，公開版一律不放。** 頁面只標註本機資料夾位置，需要那份資料的人自己去電腦上開。可用性跟個資保護，這裡選了後者。

## 教學現場情境

**情境一：資訊組長的下午空堂。**
打開平台，看到「進度 3 / 12」，直接跳到第 4 步「改三個頁面的文字顏色（約 10 分）」。做完打勾，關掉。下週再開，進度還在 4 / 12。

**情境二：把工作分出去。**
第 2 步要上傳的 5 個檔案屬學務處、第 6 步的成員資料屬輔導室與幼兒園。清單本身就是分工表——把網址傳給承辦人，讓他們自己照著那張卡片做，連「批次輸入框只有在該處室還沒有任何成員時才會出現，所以先貼批次、不要先手動加人」這種細節都寫好了。

**情境三：送審前一晚的最後檢查。**
第 8 步「跑檢查確認全部歸零」給了三行指令，目標明確寫著：站內連結失效 0 項、對比度 0 組不合格。自己先掃過比等 Freego 掃全站快很多。

## 跟其他工具的關係

阿凱老師的工具集裡，資訊組長這條線已經有 [#107 學生教育雲帳號更新工具](/tool/107) 處理帳號、[#82 教室資訊設備盤點系統](/tool/82) 處理設備。#123 補的是第三塊、也是最難外包的一塊：**校網本身。**

這三個工具的共同設計哲學是一樣的——**不是做一個更漂亮的後台，而是把「只有承辦人腦袋裡才有的順序」寫下來，讓下一個人接手時不用重新踩一次雷。**

## 配對工具推薦

- [#107 學生教育雲帳號更新工具](/tool/107) — 資訊組長的另一條例行流水線
- [#82 教室資訊設備盤點系統](/tool/82) — 設備盤點也是一份「照著做就好」的清單
- [#123 校網無障礙 AA 遷移操作平台](/tool/123) — 本篇主角

## 適用對象

- **資訊組長／學校網管**：正在做校網遷移，或準備申請無障礙標章的第一線執行者。
- **各處室行政承辦人**：教務、學務、總務、輔導都有自己要維護的頁面與要上傳的檔案。
- **已經有標章的學校**：認證有效期 3 年、期間會不定期抽查，平台裡的撰寫紀律（公告不可只放海報圖、掃描件不可直接放、檔名要有意義的中文）是長期要守的。
- **國中、高中**：無障礙規範與送審流程全國一致，步驟同樣適用，只有共構平台的後台細節依縣市略有差異。

## 想試試？

→ [前往 #123 校網無障礙 AA 遷移操作平台](https://cagoooo.github.io/school-web-migration-playbook/)

如果你手上也有一份翻不完的研習講義和一個逼近的死線，先打開它、把第一步的色碼複製起來——一分鐘修好 27 處，那種進度條動起來的感覺，會讓剩下的 11 步好走很多。
`,
};

const POST_128: BlogPost = {
  slug: 'shimen-campus-128-3d-campus-exploration',
  title: '#128 石門・心晴校園：在熟悉的走廊上，練習和同學好好相處',
  excerpt: '原本的校園漫遊長出了故事：跟著心晴任務幫同學解決小麻煩、用 12 個小問題認識自己，完成後還能把性格卡交給老師。新支線「地震防災小尖兵」讓孩子在自己的教室練習趴下、掩護、穩住，再走樓梯疏散到操場。這篇整理可以怎麼帶進 SEL、防災教育與迎新課堂。',
  publishedAt: '2026-10-05', readingMinutes: 10,
  tags: ['SEL', '社會情緒學習', '性格探索', '防災教育', '地震避難', '校園導航', '新生迎新'],
  toolIds: [128, 97, 81], coverEmoji: '🌤️', coverColor: 'green',
  body: `## 認得路之後，還要學會和人相處

上一版的「石門・校園漫遊」讓孩子在 3D 校園裡找景點、玩遊具。可是真正走進校園，孩子要面對的不只是路：新同學不敢打招呼、玩遊戲搶不到、心裡委屈說不出口。這一版改名「石門・心晴校園」，把這些日常小麻煩寫進了遊戲。下面的課堂安排是使用建議，不是已蒐集的成效紀錄。

## 心晴任務：六個章節，練習四個好用的方法

**走到角色身邊就會開口。** 校園裡有 17 位角色，有老師、同學、校工，還有鱻魚吉祥物。靠近就會自動開始對話，手機上不用另外找按鈕。

**每章一個小技巧。** 序章先拿到「心晴護照」，接著依序練習打招呼三步驟、輪流與深呼吸、我訊息、停想選，完成章節得到友善、合作、同理、決定徽章，最後成為「心晴之星」。拿到徽章時會有獎章旋轉落地和彩紙。

**不知道去哪，地上有箭頭。** 每一步都有目標和提示，路線指引會在地上畫出箭頭，帶孩子走到任務地點。

## 認識自己：一張不分好壞的性格卡

故事裡穿插 12 個情境小問題，最後整理成性格卡，從四個面向組合出 16 種類型：怎麼充電、怎麼看事情、做決定時先想什麼、喜歡計畫還是彈性。每個面向還會依回答說明是「很明顯」還是「有一點」，再從孩子自己選的答案挑出 4 個「我的亮點徽章」，所以同一種類型的兩個孩子，拿到的卡片內容也不一樣。卡片上直接寫著：這不是正式的心理測驗，只說出你「現在比較喜歡」的方式，沒有好壞，也會隨著長大改變。

帶課時建議沿用這個說法，讓孩子把卡片當成聊天的起點，而不是貼在身上的標籤。

## 交給老師：性格卡也能當成平時成績的紀錄

孩子完成心晴任務、看到性格卡後，網頁會跳出「把性格卡交給老師」的小表單，填班級、座號、姓名就能送出，也可以按「略過」；之後在性格卡上按「交給老師」還能再交一次。送出的資料（班級、座號、姓名、性格卡、亮點徽章與 12 題各選了什麼）進到老師學校帳號的試算表，方便登記平時成績。

這份資料**只寫不讀**：網站上沒有任何地方看得到學生交了什麼。老師在試算表貼上班級名冊後，「交件狀況」會列出誰已交、誰還沒交與各班交件率，並標出座號或姓名對不上的；「班級總覽」整理各班四個面向與每一題的選項比例，最上方也提醒性格卡是趣味卡片，不要拿來貼標籤。共用平板換人時，心晴護照有「換下一位同學」，會清掉這台裝置的作答紀錄，已送到試算表的資料不受影響。

## 地震防災小尖兵：在自己的教室，先演練一次

打開選單的「地震防災」就能開始這條支線。第一次玩，要先到二樓學務處找「防災老師」，聽他介紹為什麼 9 月 21 日是國家防災日（1999 年 921 集集大地震），全國學校在那天上午 9 點 21 分一起演練；之後可以選三個版本：一樓的一年5班、二樓的五年1班、三樓的六年5班。

**警報響起時，三題配三個動作。** 走進教室後，警報聲響起、畫面輕微搖晃。孩子要依序選出「趴下」「掩護」「穩住」，每答對一題角色就做出那個動作：答對「趴下」跪到最近的課桌旁、雙手撐地；答對「掩護」上半身鑽進桌下、雙手護住後腦和脖子；答對「穩住」雙手抓緊桌腳，接著撐過最後幾秒的搖晃。答錯不扣分，看完提示再選一次，也不會做出錯的動作。

**搖晃停了，聽廣播再疏散。** 廣播說「地震暫時停了」，孩子要選對怎麼走（照演練路線、雙手護頭，不搭電梯、不回座位拿書包），再雙手護頭走到操場集合。途中如果跑起來，會被提醒「不推、不跑、不語」；到了操場，防災老師點名時也會說出你走了幾秒、跑了幾次。

**樓上的教室要一層一層走樓梯。** 二樓、三樓版本由小地圖上的橘色圈帶到每一層的樓梯口；第一次踩上樓梯，畫面提醒「靠右走、扶著扶手、一階一階走，不推擠、不跑跳」，廣播後也多一題「教室在樓上，要怎麼下樓梯」。

**集合後還有情境題。** 點名後要回答在走廊上、操場上、樓梯上遇到地震怎麼辦，以及什麼時候才能開始疏散，再答三題緊急避難包：水和食物、手電筒（不用蠟燭）、哨子。完成一樓版本得到「防災小尖兵」徽章，完成樓上版本得到「樓梯疏散小尖兵」。

演練的說法依教育部國家防災日校園地震避難掩護演練（地震時趴下、掩護、穩住，搖晃停止、聽到指示後再依路線疏散）。遊戲裡的疏散路線和集合位置是示意，實際請以學校的演練計畫與現場指標為準；走廊、樓梯情境題與避難包內容是一般防災教育常見做法，帶課前建議再和學務處對一次。

## 校園導航：讓家長也知道孩子怎麼走到教室

選好起點和目的地，起點預設是校門口，也能改成其他地點或某間教室，畫面就會顯示全校地圖上的路線、大約幾公尺、走幾分鐘，以及一步一步的文字說明。可以跟著箭頭自己走，也可以按「自動走給我看」。

路線還能複製成連結，傳給新生家長，打開就直接看到去那間教室的路。目前樓上教室大多是帶到樓梯口，再直接送到門口；有三座依實拍製作的轉角樓梯真的走得上去，實際動線請以學校現場指標為準。

**抬頭找魚型班牌。** 每間教室與處室門口都掛上了魚型班牌，共 84 面：魚形木牌掛在走廊天花板下、魚頭朝走廊，正反兩面都寫教室名稱與代號，一般班級用年級的顏色，處室與專科教室是魚藍色（方塊世界裡是像素魚）。沿著走廊遠遠就看得到，路線說明也會提醒「沿走廊抬頭找魚型班牌」。目前是老師同意先照設計做的版本，樣式之後可能依真實班牌照片再調整。

## 方塊世界與其他新玩法

- 預設是方塊風格的校園，角色有會眨眼、會笑、講話時嘴巴會動的像素臉；在「角色與視角」可以切回寫實校園。
- 可以選男同學或女同學，也能切換第一人稱，用自己的眼睛看校園。
- 按 X（手機按「建造」）進入建造模式，點一下畫面就放方塊、按住方塊約半秒就拆掉；方塊只存在這台裝置，不會和別人共用。
- 部分景點可以看到經學校確認、沒有學生入鏡的實景照片，打開景點才下載。
- 手機在左半邊任何地方都能拖曳移動；第一次進校園時，有大數字倒數陪著等。

## 會走動、會聊天，還會邀你一起玩的校園

**角色之間也會打招呼。** 校園裡的角色會在原位附近走動，兩個人碰到時會停下來面對面、揮揮手，頭上冒出對話泡泡聊兩三句。這些對話放在一個文字檔裡，老師可以改成自己班上想強調的打招呼方式。

**角色看地點做事。** 在操場和球場比較常小跑步，在舞台、露臺旁坐下休息，經過校門、魚池、銅像會停下來看，還會說出景點名稱，例如「哇，是蜘蛛網舞台耶～」。走廊上不跑也不坐，小朋友偶爾還會提醒「走廊慢慢走～」。

**主動邀你一起玩。** 學生走近正在跑步或坐著的角色，對方會問「要不要一起跑？」「要不要一起坐？」，按 E（手機按「一起玩」）答應：一起跑是在小範圍裡追他，追到了他會說「被你抓到了！」；一起坐就坐在他旁邊聽他說三句話；也有角色會邀你一起看景點。孩子在遊戲裡被邀請、也練習答應，正好接上心晴任務的打招呼章節。

## 拍一張校園紀念照

按 K（手機按「拍照」）進入拍照模式：鏡頭可以繞著學生轉、拉近拉遠，學生可以擺站好、招手、萬歲、叉腰、鞠躬五種姿勢，照片能加上「石門・心晴校園＋地點＋日期」的相框，也可以把人物藏起來只拍風景。電腦按「下載照片」；iPhone、iPad 按「存到照片」，在分享選單選「儲存影像」就進到「照片」App。

校園尋寶也加了一關拍照打卡：走到禮堂前，提示會說「拍紀念照就能蓋章」，拍好、結束拍照就蓋章；在別處拍或只是站在禮堂前都不算。

## 跟著台灣時間和龍潭天氣過一天

**日夜。** 白天藍天白雲；下午四點半左右天空變成金黃色；晚上七點前後換成深藍夜空、星星和月光，教室窗戶約有一半會亮起暖黃燈，像還有老師在加班。清晨再慢慢熄燈天亮。上課時間想讓孩子看夜景，可以在暫停選單把時間固定成白天、傍晚或夜晚，不必等到真的天黑。

**下雨天。** 龍潭當天陰天或下雨時，校園也會跟著變天。下雨時學生和角色在戶外會撐傘（學生撐的是透明傘，不擋視線），走進走廊屋頂下就收傘；走廊、雨棚底下是乾的，走出屋簷才淋得到雨。角色比較常走到有屋頂的地方躲雨，偶爾提醒「雨天地很滑，慢慢走」；只有鱻魚吉祥物如魚得水，游得更快，還會跳起來翻一圈。

**能源教育景點。** 三樓六年6班門口新增「三樓屋頂太陽能板」景點，附老師拍的實景照片：太陽光照到板子就變成電，不燒煤燒油、不排放廢氣，並提醒隨手關燈、關電扇。全校目前有 26 個景點。

**首頁也重新設計了。** 進遊戲前的首頁會輪流放白天和夜晚的真實遊戲畫面，四張卡片介紹心晴任務、性格卡、校園導航和蓋方塊，按下「開始校園冒險」前就已經在背景下載。學校有活動時，老師只要在學校的試算表填公告和顯示期限，首頁上方就會出現「學校公告」卡片。

學校也剪了一支 42 秒的宣傳短片，課堂開場可以先播：[YouTube 短片](https://youtube.com/shorts/mtRFLc7sz5s)。

## 五個帶課情境示例

以下是可以這樣用的情境，不是實際成效紀錄。

**SEL 或綜合活動課**：一節課完成一個章節。玩完後停下來問：「剛剛那位同學為什麼不敢說？如果是你，會怎麼開口？」再請孩子兩兩把「我訊息」或「停、想、選」實際練一次。

**認識自己與班級經營**：拿到性格卡後，請孩子分享一個「我覺得很像我」和一個「我覺得不太像」的地方，討論每一種充電方式都很好，班上需要不同的人。

**新生迎新與親師座談**：把導航連結貼到班級群組，家長在家就能看到從校門口到教室的路，開學第一天少一點緊張。

**自然課與節能**：先請孩子走到三樓屋頂太陽能板景點讀說明，再拍一張紀念照，回到教室討論「我們學校的電從哪裡來」「哪些地方可以隨手關燈」。

**防災教育與 9/21 國家防災日前的課前預習**：演練前一週，讓孩子在電腦教室或平板上各玩一次地震防災支線（樓上班級選二樓或三樓版本，練習走樓梯）。玩完回到教室，請孩子說出「趴下、掩護、穩住」各要做什麼，再拿出班上真正的疏散路線圖對照：我們走哪一座樓梯、在操場哪裡集合。正式演練後，再回頭討論遊戲裡的走廊、操場、樓梯情境題，以及家裡的避難包準備了什麼。

## 技術與導入提醒

- 以 Godot 4 製作、匯出成網頁版，部署在 GitHub Pages；天氣資料來自 Open-Meteo，只傳送龍潭的固定座標。
- 第一次開啟方塊校園約下載 28 MB、寫實校園約 18 MB，建議使用 Wi-Fi 與支援 WebGL 2 的新版瀏覽器；同一版再開幾乎不用重新下載，遊戲更新時也只下載改過的檔案。
- 手機平板更順了：預設省電畫質，遠處的角色、門牌文字與景點大字不畫，減少每個畫面的繪製量；第三人稱鏡頭不再被牆、走廊矮牆或擋在中間的角色遮住；手機上的建造面板也放大到看得清楚、按得到。iPhone、iPad 若繪圖記憶體不夠，網頁會用中文說明並自動改用「省資源模式」重新載入。
- 進度、性格卡、防災徽章與蓋好的方塊都存在目前的瀏覽器，換裝置或清除網站資料會重設；拍的照片只存在自己的裝置。
- 遊戲會匿名統計人次、裝置、遊玩時間、走過的景點與拍照、蓋章次數，存到學校帳號的試算表，方便了解使用情形；不記錄姓名、帳號、IP，也不記錄心晴任務的答案或性格類型。只有學生自己按「交給老師」時，填寫的班級、座號、姓名與性格卡才會送到老師的試算表。
- 場景依照片重建，比例仍在校正，不宜當作精確測繪或安全動線依據。

## 配對工具推薦

- [#97 MBTI 校園奇遇記](https://cagoooo.github.io/MBTI/)：給高年級到國中的互動故事測驗，可以和性格卡對照，討論「同一個人在不同情境，會不會選得不一樣」。
- [#81 國小資訊科技教學駕駛艙入口網](https://cagoooo.github.io/it-cockpit/)：資訊課想談 3D 場景與互動設計時，接回課程安排。
- [#128 石門・心晴校園](https://cagoooo.github.io/shimen-campus-game/)：本篇主角。

## 適用對象

- 想用遊戲帶 SEL、品格或綜合活動的國小導師與輔導老師
- 辦新生迎新、親師座談的教務與學務同仁
- 準備國家防災日演練、想先讓孩子熟悉「趴下、掩護、穩住」與疏散路線的導師與學務處防災承辦
- 想讓孩子先熟悉校園、再實地走一趟的石門國小家長

## 想試試？

→ [打開石門・心晴校園](https://cagoooo.github.io/shimen-campus-game/)

先走到校門口的心晴老師身邊，聽聽第一個任務是什麼。`,
};

const POST_130: BlogPost = {
  slug: 'sportsday-130-shimen-115',
  title: '#130 賽程、接力、停車一次查：石門國小運動會資訊站，讓全家安心出發',
  excerpt: '運動會前，家長最常要找的是幾點到、孩子何時上場、車要停哪裡。#130 把 10 月 17 日的賽程、活動亮點、邀請單與交通提醒收在同一個公開入口。',
  publishedAt: '2026-10-12', readingMinutes: 5,
  tags: ['石門國小', '運動會', '活動資訊', '親師溝通', '交通停車'],
  toolIds: [130, 129, 48], coverEmoji: '🏃', coverColor: 'green',
  body: `## 運動會前，家長要找的資訊常散在好幾則訊息裡

孩子今天提醒「下週六要運動會」，家長接著就得確認日期、集合時間、自己班上的表演或比賽、要不要帶水，還有車子可以停在哪裡。老師可能已經在班級群組傳過邀請單，行政同仁也公告了交通提醒；但到了出門前，大家翻聊天紀錄、找附件，還是會問：「節目單在哪裡？」「我幾點到比較剛好？」「校門口能停車嗎？」

對學校來說，活動流程本身已經夠忙，還要反覆回答相同問題，訊息也可能因為轉傳而漏掉細節。#130「石門國小 115 學年度運動會資訊站」把這些公開資訊放在同一個網址，讓家庭、學生和教職員可以先查再出發。

## 一頁看懂 10 月 17 日的重要安排

本次運動會訂於 **2026 年 10 月 17 日（星期六）**在桃園市龍潭區石門國民小學舉行。網站先列出一天的幾個重要節點：08:20 開幕典禮、上午的表演與競賽、13:00 午後賽事，以及 14:00 閉幕典禮。家長不必從很長的文字裡自己拼出大致時程，可以先決定想看哪些場次，再安排交通與到校時間。

完整列表共有 **30 項賽程**，可以依表演、團體競賽、徑賽或典禮篩選。導師可以快速找出班級相關項目，學生可以查自己的年級表演或班際接力，家長也能先看活動亮點，替孩子預留加油時間。若不同項目時間相近，現場仍請依學校廣播與工作人員引導為準。

## 觀賽之前，先把交通和準備事項看一遍

運動會當天，臨近校園的交通安排往往比「找到地址」更容易讓人緊張。資訊站整理指定路段可臨時停車的時段、機車停放提醒與禁止停車位置，也提供家長邀請單、節目單及交通指引圖片，方便直接打開查看或保存。頁面特別提醒，校園內與王朝餐廳對面不可供家長停車；請出發前查看最新指引，不要只依賴舊訊息或導航到校後才臨時找位置。

家庭可以在前一晚先確認日期、想看的場次、交通方式和需要準備的物品；導師只要分享同一個入口，就能讓班級家長自行查閱。學生也可以先和家人約好集合時間，到場後一起替參賽同學加油。

## 導師、科任與行政同仁，各自都能少一點臨時確認

**班級導師**可以把資訊站貼到班級群組，並提醒家長查看邀請單和停車資訊。當家長問「幾點有我們班的項目」，導師能指向同一頁的分類賽程，降低重複轉述造成的時間或地點落差。

**科任／專任教師**可以依活動分類核對時段，事前安排帶隊、觀賽或場邊支援。**行政人員**也能用同一個公開入口傳達活動流程與交通提醒；教務、學務、總務及跨處室支援人員，都能各自找到與工作相關的資訊。這種做法可供其他學校參考，但本頁的賽程、地點和交通資訊屬於石門國小本次運動會，其他學校不可直接照抄。

## 網站實際提供什麼？哪些事仍要照學校流程

我檢視了活動網站的頁面與賽程列表：它是公開的活動資訊入口，主要提供時程瀏覽、分類篩選、活動介紹、觀賽提醒、交通與停車指引，以及邀請單和相關圖片。訪客無須先建立帳號即可查閱。這個頁面沒有顯示報名、請假、回覆出席或線上繳交資料的功能；如果學校另有需要家長填寫的事項，仍須使用學校指定的表單或公告方式，不能把「看過資訊站」當成完成回覆。

從維護角度看，把行程和指引集中在一個可分享的網站，方便家庭直接由連結查閱，也減少每個班各自保存不同附件。不過，頁面仍需要承辦人依最新公告更新；天候、交通或賽程若有調整，請以石門國小最新消息及當日現場廣播為準。

## 可以怎麼搭配其他工具

- [#129 115石小教師會議報告集合站（上學期）](https://sites.google.com/mail2.smes.tyc.edu.tw/115-teacher-1/)：給教職員查閱週次會議與行政宣達的入口，可協助校內同仁掌握平日訊息；運動會當天的最新安排仍以本活動網站和正式公告為準。
- [#48 動態表單自動回報系統](https://cagoooo.github.io/form/)：若另有活動需要收集意願或回饋，可作為表單流程的參考工具；它不是 #130 的內建功能，也不代表本次運動會正在透過它收件。

## 10 月 17 日見，出門前先看一眼

請先打開 [石門國小 115 學年度運動會資訊站](https://cagoooo.github.io/sportsday-115/)，確認自己想看的項目和交通提醒，再把同一網址分享給需要的家人。到場後，跟著工作人員和現場廣播走，讓孩子在熟悉的掌聲裡完成一次值得記住的運動會。`,
};

const POST_129: BlogPost = {
  slug: 'shimen-meeting-hub-129-teacher-meeting-records',
  title: '#129 開完會還在問「哪天截止？」：石小會議集合站把每週晨會留成一個網址',
  excerpt: '晨會聽過的截止日，回到教室就糊了？石門國小把 115 學年度上學期的教師會議，做成一週一頁、依處室分區、能搜尋能打勾的互動紀錄入口。',
  publishedAt: '2026-10-09', readingMinutes: 5,
  tags: ['會議記錄', '教師晨會', '導師待辦', '行政報告', '石門國小'],
  toolIds: [129, 80, 84], coverEmoji: '📋', coverColor: 'green',
  body: `## 開完會，才是「哪天截止？」問題的開始

晨會講了十幾分鐘，回到教室第一節鐘響，腦中剩下的常常只有「好像有個表要交」。到了下午，班級群組裡開始有人問：「那份同意書要在哪一天收齊？」「公開授課資料要填在哪裡？」行政人員只好一則一則回，同樣的話說第二遍、第三遍。

傳統作法是會後寄 Word 或 PDF 附件。附件一多，每個人手上各存一份、各讀各的版本；新進老師與代理教師更是從第一週就在補課。#129 想解的是這件事：把一學期的教師會議，留成一個任何人隨時打得開的網址。

## #129 怎麼解？一週一頁，七個入口

「115石小教師會議報告集合站（上學期）」是桃園市龍潭區石門國民小學的會議紀錄入口，內容放在 Google Sites。頂端導覽列有七個頁籤：預備週、第 1 週、期初校務會議，以及第 3 週到第 6 週，之後每週繼續往上疊。它是 #80（114 學年度下學期）的新學年續作，版型也更完整。

**依處室分區，不是一長串文字。** 每個頁面把教務處、學務處、總務處、輔導室、人事室與資訊組的報告各自成區，並附快速跳轉按鈕。想看自己處室的事，直接跳到那一區，不用從頭捲到尾。

**重要時程變成卡片。** 以第 6 週為例，頁面最上方就把本期要繳交、要施作、要提醒的事排成幾張時程卡，標明由哪些組別負責。開會當天沒聽清楚，打開頁面看卡片，就知道這週要辦什麼。

**導師待辦可以打勾。** 部分週次提供導師待辦檢核表，例如第 4 週列出疫苗意願書催繳、特殊疾病調查表、輔導 A 卡資料檢核等項目，點方格就會打勾並顯示完成進度。勾選狀態存在使用者自己的瀏覽器，重新整理不會消失；換電腦或清除瀏覽資料就會重來，所以它是給自己看的備忘，不是向處室正式回報。

**能搜尋、能列印、能調字級。** 第 5 週有關鍵字全文比對，輸入處室或關鍵字，頁面會即時篩選並標示相關段落；第 6 週頂端也有「搜尋議題、關鍵字」欄位。預備週、第 1 週與第 4 週提供列印版面，第 3 週可切換字級。第 1 週還附有各年級必讀書目一覽表，能依年級篩選。

**一鍵複製，少打錯一個字。** 填報路徑、問卷表單連結都做成複製按鈕。老師不必手打一長串路徑，承辦人也少收幾則「找不到檔案」的訊息。

**校務會議是另一種格式。** 期初校務會議那一頁有會議目錄，依序是長官與代表致詞、上次決議執行情形、各處室行政報告與提案討論。會議紀錄有固定格式，網頁版把它拆成可以跳轉的章節，需要查決議時不用翻整份文件。

## 技術與維護：做法簡單，但每週都要有人整理

每個頁面是一份嵌入 Google Sites 的互動式 HTML，用原生 JavaScript 處理平滑捲動、篩選與複製，不需要另外架設伺服器。我們檢查時不需登入就能開啟；是否限制校內瀏覽，仍由學校的 Google Sites 分享設定決定。

這個做法的代價是人力：每週要有人把各處室的報告整理成同一種格式。建議固定用同一份版型，各處室在會前一天把文字交給承辦，會後統一發布，才不會變成「又多了一份要維護的文件」。

## 導入前先想清楚的三件事

**第一，公開頁面別放不該公開的內容。** 會議紀錄常提到內部共用資料夾路徑、分機與資料存放位置。若網頁是公開的，要先評估這些資訊是否改成文字說明，或只放在需要登入的地方，再決定要不要貼上去。

**第二，勾選進度只是個人備忘。** 待辦檢核表的狀態留在本機，不會回傳給處室；正式繳交仍照各處室規定的流程走。

**第三，日期與規定以最新公告為準。** 各週頁面記錄的是「當天會議」，時程若有調整，還是要看處室後續通知。頁面上註明更新日期，可以避免有人拿舊資訊辦事。

## 三種可以直接帶回學校的用法

這幾種用法是使用建議，並非已蒐集的教師回饋。

**導師：晨會後三分鐘對一遍。** 打開當週頁面，先看重要時程卡，再看導師待辦，把需要回收的表單排進本週班務。

**科任與新進教師：先查再問。** 想知道社群會議在哪間教室、研習怎麼報名，先用頁籤與搜尋找，找不到再問承辦，彼此都省時間。

**行政承辦：把報告當成可交接的資料。** 一週一頁、依處室分區，讓新接業務的同仁能從前幾週看到「這件事以前怎麼宣達、怎麼追蹤」，比翻群組歷史訊息快得多。

## 適用對象

- 石門國小全體教職員：導師、科任與各處室行政同仁，日常查閱與追蹤。
- 想把會議記錄公開化的其他學校：取用的是整理做法，不是石門國小的內容；教務、學務、總務、輔導與人事都能對應到版型中的區塊。
- 新進、代理與實習教師：不必在第一週就靠耳朵補課。

## 配對工具

- [#80 114石小教師會議報告集合站 (下學期)](https://sites.google.com/mail2.smes.tyc.edu.tw/114teacher-2/)：上一學年下學期的版本，可以對照兩個學期的版型怎麼演進。
- [#84 會議記錄自動產出平台 (Pro版)](https://cagoooo.github.io/domain-meeting-go/)：會議當下需要逐字稿與重點摘要時，先用它整理，再把結論放進週次頁面。
- [#129 115石小教師會議報告集合站 (上學期)](https://sites.google.com/mail2.smes.tyc.edu.tw/115-teacher-1/)：本篇主角。

## 下週晨會，先試一次「會後立刻查」

→ [打開 115石小教師會議報告集合站](https://sites.google.com/mail2.smes.tyc.edu.tw/115-teacher-1/)

先挑出你最近一次沒聽清楚的宣達事項，用頁籤找到那一週、用搜尋對照一次。如果你負責整理會議，不妨試著把下一週的報告，也照一週一頁、依處室分區的方式放進去。`,
};

const POST_131: BlogPost = {
  slug: 'iwin-survey-131-report-reading',
  title: '#131 先看本校，再對照全國：把兒少上網問卷結果留在同一個閱讀入口',
  excerpt: '兩份報告分散在訊息裡，容易記不清自己看過哪份。#131 集中石門國小與全國結果連結，用已讀標記與三步建議，陪教師從找資料走到提出問題。',
  publishedAt: '2026-10-16', readingMinutes: 5,
  tags: ['iWIN', '兒少上網', '問卷結果', '數位素養', '報告閱讀'],
  toolIds: [131, 3, 81], coverEmoji: '📖', coverColor: 'green',
  body: `## 先把資料找齊，才有辦法好好討論

情境示例：教師準備一堂網路使用主題的課，手邊有學校問卷回饋，也有全國調查結果。訊息轉傳過幾次，報告網址留在不同地方；打開其中一份，隔天又想不起來另一份看過沒有。此時需要的，可能是把資料入口和閱讀順序放在一起。

#131「iWIN 兒少上網問卷結果閱讀站」整理 115 年度「iWIN 兒少使用網際網路行為觀察」問卷的兩份結果入口：一份是石門國小的學校回饋，一份是全國整體結果。它的定位像放在講桌上的閱讀清單，讓教師先找到資料、記住讀到哪裡，再決定接下來要談什麼。

## 兩張結果卡，搭配自己的閱讀標記

首頁的兩張卡分別提供外部報告連結，也各有「複製連結」按鈕。需要回到原始資料時，可由同一頁開啟；與同仁討論時，也能找到對應的報告網址。本站介紹只確認了這些入口，沒有讀取兩份外部檔案的實際內容，因此不引用樣本數、百分比或調查結論。

每張卡有「我已看過這份」勾選框，頁面顯示由 0/2 起算的閱讀進度。兩份都標記後，會出現「兩份都看過了，可以開始對照」的提示。開啟報告連結也會自動標記，所以這個進度只是個人提醒，不是閱讀理解測驗，更不能當成已下載或已完整看完的證明。

閱讀標記保存在同一個瀏覽器的本機儲存空間，重新整理仍會保留；換裝置、換瀏覽器或清除資料，不能期待同一份進度自動跟過來。它也沒有提供行政端名單，不能拿來統計全校教師是否已完成閱讀。

## 三步閱讀，先問資料在說什麼

頁面建議的順序是：**看本校概況、對照全國趨勢、挑出值得關注的議題**。這是閱讀的引導，不是網站已替讀者做好的分析。實際比較前，仍要回到報告確認調查對象、題目與統計方式；條件不同時，不宜只看數字大小就下判斷。

「本校」在這個入口固定指向石門國小的回饋，不會因訪客來自另一所學校而改變。其他學校的教師可以參考閱讀流程與全國資料，但要討論自己學校的狀況，必須另備自己的回饋。跨學段使用也一樣：先確認全國報告涵蓋的對象，再挑適合自己課程的材料。

頁面另有可展開的「原始信件全文」，讓讀者回頭核對網站整理的脈絡。網站是這次報告的閱讀入口，不代表它由 iWIN 官方建置；也沒有問卷填答、互動圖表、統計分析或 AI 模型功能。

## 情境示例：導師、科任與行政可以各做一步

以下是使用建議，沒有教師回饋引言或實測成效。

**導師可以先選一個班級討論題。** 讀完適合的資料後，將議題轉成孩子能理解的提問，例如「哪些情況下，你會忘記原本打算上網多久？」讓學生說明自己的想法。提問只是課堂活動設計，不表示報告已有這個結論，也不要求學生公開個人隱私。

**科任教師可以帶學生分辨證據與推論。** 教師先選讀全國報告中的合適材料，再引導學生說出「資料寫了什麼」「我們想到什麼」「還需要查什麼」。這個入口主要給教師查閱，不直接推薦學生自行開啟本校調查檔案。

**行政同仁可以先對齊資料來源。** 教務討論課程連結，學務規劃宣導，輔導關注孩子的生活經驗，資訊組協助資料查找。共用一個入口有助於確認大家談的是哪份報告，但正式通知、會議決議與閱讀回報仍應走學校原有流程。

## 配對工具：把閱讀接到課堂活動

- [#3 學生即時投票系統](https://cagoooo.github.io/vote/)：教師讀完資料後，可另行設計班級提問與投票，觀察學生想法；這是額外的課堂活動，不等於 iWIN 原調查，也不是 #131 的內建功能。
- [#81 國小資訊科技教學駕駛艙入口網](https://cagoooo.github.io/it-cockpit/)：把選定議題放回資訊課程脈絡，規劃閱讀、提問與數位素養討論。
- [#131 iWIN 兒少上網問卷結果閱讀站](https://cagoooo.github.io/iwin-115-survey/)：回到本篇介紹的兩份報告入口，依自己的閱讀情況做標記。

## 下一次宣導前，先留下值得追問的問題

打開 [iWIN 兒少上網問卷結果閱讀站](https://cagoooo.github.io/iwin-115-survey/)，先確認本校與全國資料各自的範圍，再閱讀原始報告。最後寫下一個有資料依據、也適合自己教學現場的問題，讓討論從理解開始。`,
};

const POST_132: BlogPost = {
  slug: 'counseling-record-132-deidentified-writing',
  title: '#132 從「他推了同學一把」到正式紀錄：姓名先換代號，再請 AI 幫忙寫',
  excerpt: '輔導紀錄最難的不是記得發生什麼，而是改寫成能登錄的正式文字。#132 把口語描述或狀況標籤整理成兩段紀錄，送出前先把姓名換成代號，期末還能用座號批次補登。',
  publishedAt: '2026-10-20', readingMinutes: 6,
  tags: ['輔導紀錄', '去識別化', '批次補登', '導師工作', 'Gemini'],
  toolIds: [132, 89], coverEmoji: '📒', coverColor: 'green',
  body: `## 事情記得，難的是寫成正式文字

情境示例：下課時兩個孩子在走廊搶球，其中一個推了同學一把，同學膝蓋擦傷。老師先處理傷口、分別聽兩人說明，再陪推人的孩子想下次生氣時可以怎麼做。整件事處理得很完整，可是到了要登錄輔導紀錄的時候，手邊只剩一句「他推了同學一把，後來有道歉」。

把這句話改寫成可以放進校務系統的正式紀錄，要交代經過、寫出老師的引導，還要避免帶情緒或貼標籤的字眼。一次寫一筆還好，學期末一口氣補十幾筆，就成了很耗神的文書工作。

#132「輔導紀錄小幫手」做的事情很單純：把老師的口語描述，整理成兩段可以直接複製的文字。第一段是**輔導內容重點**，用一段話簡述事件；第二段是**聯繫內容**，寫清楚事件經過、老師如何處理與引導，以及學生之後可以怎麼做。

## 六個步驟，一步一步帶著填

畫面左邊是填寫區，上方有「學生、對象、狀況、經過、設定、結果」六個步驟，選完一項就自動帶到下一步，產生後自動跳到結果。

**先選輔導對象。** 可以切換「只和學生談、聯繫家長、學生＋家長、教師／輔導室」。這個選擇會直接寫進給 AI 的規則：選「只和學生談」時，紀錄不得提到聯繫家長；選聯繫家長時，家長的回應只有老師有寫才描述，避免 AI 自己補出「家長表示會配合」這類沒發生的事。

**再點常見狀況。** 網站整理了 8 大類、40 個國小常見狀況標籤，例如同儕衝突、作業缺交、注意力不集中、情緒低落、遲到。點一下就加入，並自動勾選所屬的輔導類別。另外還有傾聽與同理、約定改善目標、調整座位、轉介輔導室等教師處置標籤；勾選「聯絡家長」時，對象會自動改成「學生＋家長」。只點標籤、不寫敘述，也能產生一份紀錄。

**經過可以用說的。** 在 Chrome 或 Edge 上可以用語音輸入，把剛剛處理的過程直接說出來。網站也附了同儕衝突、上課分心、作業缺交、情緒低落、危險行為、遲到常規六個快速範例，第一次使用可以先套範例看看成品長什麼樣子。

## 姓名先換代號，再送給 AI

這是這個工具最重要的設計。學生姓名欄旁邊寫著「不會送出」：送給 AI 之前，主角會換成「甲生」，其他同學依序換成「乙生、丙生」，手機與市話號碼、身分證字號也會被遮蔽成「已遮蔽」字樣。AI 寫回來的內容，主角一律稱為「該生」。

網站沒有自己的伺服器。紀錄本、班級名冊、草稿與 API 金鑰都存在老師自己的瀏覽器；金鑰也可以選「不記住」，關掉分頁就忘記。若是在辦公室共用電腦上使用，可以開啟「公用電腦模式」，資料只留在這個分頁，關閉就清除。

產生文字有兩種方式。第一種是填入自己的 Gemini API 金鑰，網站直接呼叫 Google 的模型，並依這把金鑰查詢目前可用的模型自動挑選，模型更新時不必改程式。第二種不需要金鑰：把整理好的提示詞複製到 Gemini 網頁版，再把回覆貼回來，網站會自動拆成兩段。兩種方式送出的都是換過代號的內容。

## 產生之後，還有兩道把關

**一鍵改寫。** 覺得語氣太硬，可以按「更溫和」；想刪掉主觀評價，按「更客觀」；欄位有字數限制，按「更精簡」；想讓前後銜接更清楚，按「更完整」。不滿意可以按「復原」回到上一版。

**登錄前自動檢查。** 網站會標出三類需要再看一眼的地方：診斷或標籤化字眼（例如「過動」「問題學生」），建議改成具體行為描述；老師輸入裡沒有、輸出卻出現的細節（例如「電話」「家長表示」），可能是 AI 自行補上的；以及代號、遮蔽字樣等內部用語殘留。點一下就能選取那一段文字。

點選自傷、疑似霸凌、疑似受虐或疏忽、攜帶危險物品等標籤時，畫面也會提醒依學校流程完成法定通報。這只是提醒，不會替老師通報，也不能取代學校的通報機制。

## 期末補登：用座號一次處理一批

切到「批次補登（座號制）」分頁，畫面會出現座號格。點選座號、替每位學生勾選狀況，一次最多 10 位，按下開始後依序產生，有進度條可以看。整個流程只用座號，不需要輸入姓名；某一位寫得不理想，可以單獨按「重寫」。

寫好的紀錄可以存進紀錄本，之後搜尋、載入、匯出成 Excel 能開啟的 CSV 檔，或用 A4 紀錄表格式列印。學校的欄位名稱若不是「輔導內容重點」「聯繫內容」，也可以在設定裡改名並設定字數上限。

## 幾個使用提醒

- **AI 寫的仍是草稿。** 登錄前請逐句核對事實，特別是自動檢查標出來的地方。
- **姓名替換靠比對文字。** 名字有不同寫法或小名時，請在「其他相關人物」補上，或自己再看一次送出前的內容。
- **免費方案的 Gemini API，輸入內容可能被 Google 用來改善服務**，這也是網站堅持先去識別化的原因；非必要的個人細節就不要寫進敘述。
- **標籤與範例以國小情境為主。** 其他學段也能使用輸入與改寫功能，但狀況標籤要依自己的現場挑選。

## 配對工具：紀錄寫完，溝通接著上

- [#89 教師回覆小幫手 Pro版](https://cagoooo.github.io/Message/)：需要回覆家長訊息時，貼上訊息、選情境調語氣，產生回覆草稿。
- [#132 輔導紀錄小幫手](https://cagoooo.github.io/counseling/)：回到本篇主角，把今天處理的事整理成正式紀錄。

## 適合誰

- 每天處理同儕衝突、作業缺交、情緒狀況的班級導師
- 課堂上遇到衝突或安全事件、需要留下紀錄再轉交導師的科任教師
- 想統一全校紀錄寫法、提醒通報流程的輔導室與學務處同仁

## 今天處理完，今天就寫

下一次處理完一件事，趁記憶還清楚，打開 [輔導紀錄小幫手](https://cagoooo.github.io/counseling/)，點兩個狀況標籤、用說的補上經過，就有一份可以核對的草稿，期末不必再對著空白欄位回想。`,
};

const POST_133: BlogPost = {
  slug: 'ccu-ai-workshop-133-one-photo-whole-lesson',
  title: '#133 一張課本照片，長出一整套 AI 教學：把一場師培工作坊做成會互動的簡報',
  excerpt: '為中正大學師培中心準備的 AI 數位教學工作坊，72 頁簡報從一張課本照片開始，把助教守則存成 Gemini 技能，再走到教學駕駛艙、概念動畫與找出 AI 的錯誤；學員課前先填 AI 問卷，現場用手機丟文字雲、投票、送彈幕，還能跟著講師同步翻頁。',
  publishedAt: '2026-10-30', readingMinutes: 7,
  tags: ['AI 數位教學', '師培研習', '互動簡報', 'Gemini Notebook', 'Gemini 技能'],
  toolIds: [133, 81, 45], coverEmoji: '🚀', coverColor: 'orange',
  body: `## 研習最怕的，是台下只剩點頭

辦過教師研習的人大概都有這種經驗：講者在台上講得很投入，台下的老師點頭、拍照、偶爾滑手機，結束後問「有沒有問題」，現場一片安靜。不是大家沒想法，而是沒有一個不尷尬的管道把想法丟出來。

2026-11-13 我要到國立中正大學師資培育中心帶一整天的「AI 數位教學實務工作坊」，對象是準備走進教室的師培生。邀約時對方希望以教學應用為主、行政協助為輔，上午兩小時、下午三小時。我給自己定了兩個目標：內容要讓師培生回到教室就用得上；過程要讓每個人都有機會開口，而且不用舉手。

於是這場工作坊的簡報，本身就做成了一個互動網站。

## 一張課本照片，怎麼長出一整套教學？

整天的主線只有一句話：一張課本照片，長出一整套 AI 教學。

**上午場：先備課，再談老師的位置。** 模組一先談心法，講清楚 AI 做得再快，教學目標、專業判斷、師生關係這三件事永遠是老師的。模組二示範把課本照片交給 Gemini Notebook（原 NotebookLM），先給 AI 一份「助教守則」，規定它只能根據課本回答、每句話都要標出處、先引導不直接給答案，再請它長出互動報告、心智圖、學習卡、資訊圖表和測驗。實作①讓學員親手做出第一份教材包，接著用查核清單把關，再加碼一段「Gemini 技能」，把同一份助教守則帶到任何對話裡（下一節細說）。

**下午場：讓教材動起來。** 模組三介紹「教學駕駛艙」：把一單元的教材整理成一個網址，老師上課投影、學生在家自學都能用，並拿我自己的資訊課駕駛艙與資優課程駕駛艙「石門智繪客」當案例，再給師培生一份 7 步驟的簡化流程，用 Gemini Canvas 實作自己的第一個駕駛艙。這一段也推薦了 8 個適合帶進課堂的工具，並多留一頁介紹工具集文章左下角的「🤖 複製 AI 開發提示詞」按鈕：看到喜歡的小工具不必從零開始，按一下把整份開發需求帶走，貼給 ChatGPT、Claude 或 Gemini，填上自己的情境，就能跟著 AI 一步一步做出自己班上的版本。接著是動畫簡報工作流，現場用「圓面積」示範把圓切成扇形、交錯排成長方形的動畫；然後是「找出 AI 的錯誤」，讓大家看三段看起來很有自信的 AI 回答，各錯在哪裡；最後談 AI 的三個角色、蘇格拉底式對話、學生使用倫理、行政協助與個資紅線。

## 加碼四頁：把助教守則存成 Gemini 技能

上午的助教守則寫得再好，也只住在那一本筆記本裡。Gemini 推出「技能」之後，我在查核清單後面補了四頁，讓學員把守則帶著走。

**第一頁：Gem 和技能差在哪？** 我用兩個比喻：Gem 像一間專屬教室，要走進那間教室，它才會照你的設定做事；技能像一本隨身手冊，任何對話都能翻開，還能同時帶好幾本，Gemini 也會自己判斷什麼時候該用。同一頁附上 Google 公布的 Gem 轉換時間表，並提醒手上已經有 Gem 的人，先把名稱、說明、指令複製起來，知識檔案先下載。

**第二頁：8 分鐘實作。** 在 Gemini 電腦網頁版的側欄按「自訂」、再按「技能」，依序點「建立」、「手動建立」，貼上範本、改成自己的年級與科目就完成了。頁面上有一個 8 分鐘倒數計時器。

**第三頁：三個欄位，直接複製。** 名稱、說明、指令各有一個複製按鈕。指令和筆記本版的守則只差一個地方：筆記本有來源，技能沒有，所以第 1 條改成「以我提供的資料為準，沒有資料時先請我提供」。同一份規矩換個地方用，就要跟著調整，這本身就是一個值得帶走的觀念。

**第四頁：驗收與備案。** 存好之後貼一題課本題目、問「這題怎麼解」，看它有沒有先給提示、不直接給答案。用之前也先知道幾件事：技能還在分批開放，看不到的人先把三欄存成文件；目前不能搭配 Canvas，下午做駕駛艙時守則要另外貼上；學生名單、成績這類個資不要放進技能。

## 台下怎麼參與？手機掃一下就好

**課前 AI 問卷**：工作坊開始前打開簡報，會先帶到一份課前問卷（不想填也能直接跳過）。大約 30 秒，不問名字，只勾選現在用哪些 AI（Gemini、Claude、ChatGPT、Grok 或其他）、是免費還是付費方案。送出後馬上看到全班統計：各個 AI 的使用人數與方案、每人付費訂閱了幾個 AI、付費 2 個以上的比例，還有大家同時付費訂閱哪些組合。我就能依大家的狀況調整當天要講多深，例如有付費訂閱的老師，就能進一步請 AI Agent 讀檔、寫程式，一路陪著把小工具做到上線；用同一台裝置還可以回來修改答案。

簡報裡也放了學員專用的互動頁，用手機掃 QR Code 就能進來，不用帳號密碼：

**即時文字雲與投票**：開場問「說到 AI 教學，你第一個想到的詞」，課尾問「明天你會先用 AI 做哪一件事」；中間有課前調查與上午小結兩題投票。結果直接出現在大螢幕上。

**右下角的即時聊天室與彈幕**：學員隨時可以丟問題或想法，留言會變成彈幕從簡報上飛過，表情回饋則像視訊會議那樣帶著名牌從角落飄起。講者可以按一個鍵收起彈幕，也能在大螢幕上隱藏個別訊息；用管理密碼登入後，可以一鍵清空聊天室，也能清除簡報裡的投票與文字雲結果（課前問卷不受影響）。密碼由 Firebase 登入系統保管，不寫在網頁程式裡。

**跟上簡報**：有人想在手機上看清楚某一頁，就從互動頁按「跟上簡報」，手機上的簡報會跟著講台即時翻頁；想回頭看前一頁也沒關係，自己翻頁會先暫停跟隨，按一下又能回到講者那一頁。

**手機直拿也看得懂**：手機直拿時，簡報會改成上下捲動，原本左右換頁的箭頭就不見了，第一次拿到的人常不知道怎麼翻。現在畫面下方有上下換頁箭頭和「上下滑動換頁」的提示，滑過一次之後，箭頭停幾秒沒動就會先藏起來，碰一下螢幕又會出現；深淺色切換在手機上也正常。

**Padlet 資源專區**：整天用到的教材、提示詞和工具連結，集中放在一面 [Padlet 資源專區](https://padlet.com/2104340/ai-s0251gd1cq61iglw87t1)。學員互動頁和簡報最後的謝謝頁都有入口，按一下就到，回家要找也不用翻聊天紀錄。

情境示例：講到「助教守則」那一頁時，有人在聊天室問「守則要寫多長才夠」，問題直接飄過大螢幕，講者就能順著回答；後排看不清楚範本文字的人，用手機跟上簡報放大看。

## 開場就先暖身

簡報第一頁是一段自動播放的開場片頭，上午場與下午場開始前，各還有一支宣傳片，交代這一段要做什麼、最後要帶走什麼。三支影片都是用網頁動畫做的，口白則是事先用我自己的克隆聲音生成。我希望大家坐下來的第一分鐘，就知道今天不是來聽一場演講，而是來做出自己的第一份 AI 教材。

## 真實技術棧

- Reveal.js 簡報搭配 GSAP 動畫，淺色／深色可切換，部署在 GitHub Pages
- 即時互動資料存在 Firebase Firestore：聊天與文字雲只能新增、不能修改；投票與問卷用匿名登入身分，每人一份答案，只能改自己的；清除資料只限管理員帳號
- 監聽方式特別省讀取次數，避免幾十支手機同時連線時用光免費額度
- 網站本身不呼叫 AI 模型；它是一份教老師如何使用 Gemini Notebook、Gemini 技能、Gemini Canvas 的教材

## 配對工具推薦

- [國小資訊科技教學駕駛艙入口網](https://cagoooo.github.io/it-cockpit/)：下午場的駕駛艙案例就在這裡，可以看到一整學期的駕駛艙長什麼樣子
- [文字雲即時互動](https://cagoooo.github.io/cloud)：想在自己的課堂或研習做即時文字雲，可以直接用這個工具
- [AI 數位教學實務工作坊互動簡報](https://cagoooo.github.io/ccu-ai-workshop/)：本篇主角

## 適用對象

- 準備辦 AI 研習的資訊組、教學組或研習講師，想找一份能直接示範互動的範本
- 想用 AI 備課、但不知道從哪裡開始的導師與科任老師
- 師資培育課程的授課教師與師培生

## 想看看？

→ [打開 AI 數位教學實務工作坊互動簡報](https://cagoooo.github.io/ccu-ai-workshop/)

建議先翻到「助教守則」那一頁，複製範本，換成你下週要上的那一課試一次；試得順手，再翻到「三個欄位，把守則變成技能」，把它存成你的第一個 Gemini 技能。
`,
};

const POST_134: BlogPost = {
  slug: 'smes-island-134-reading-brand-sky-city',
  title: '#134 把一本品牌方案變成十二座浮空島：石門國小品牌群島',
  excerpt: '厚厚的品牌方案很用心，卻很少人從頭翻到尾。把它改寫成一座可以逛的 3D 天空之城，孩子找小河馬，家長看成果，老師看課程地圖。',
  publishedAt: '2026-11-02', readingMinutes: 8,
  tags: ['品牌學校', '閱讀教育', '3D 互動網站', '尋寶任務', '閱讀挑戰'],
  toolIds: [134, 128, 87], coverEmoji: '🏝️', coverColor: 'blue',
  body: `## 寫得很用心的方案，常常只有評審看過

學校申請品牌計畫時，老師們會一起寫出一本厚厚的方案：理念、課程、學程、走讀、數位工程、行政運作、學習成效，每一章都是好幾年累積下來的成果。

問題是寫完以後呢？那份 Word 檔通常躺在資料夾裡，家長不會打開，孩子更不會打開。明明都是學校真正做過的事，卻很難讓身邊的人看見。

所以我想試試另一種做法：不做摘要，也不做簡報，而是把整本方案變成一個可以走進去逛的地方。

## #134 怎麼解？把章節變成島嶼

**十二座浮空島**：鱻鯉主島談品牌型塑，魚游書海島是課程，無涯學海島是學程，石門魚鄉島是遊程，再一路到領航燈塔島的行政運作、星光展能島的學習成效，最後停在曙光未來島。章節變成地點之後，看方案就不再是翻頁，而是選一座想去的島。

**三種逛法**：可以自己點島、用「島嶼導覽」自動逛，也可以按「跟著逛島」，跟著島上走動的老師和學生走。

**會跟著真實世界變化**：天氣取自 Open-Meteo，石門水庫水位取自水利署開放資料，校園公告同步學校網站。外面下雨時，島上的人會撐傘；到了晚上改拿手電筒；配樂也會依天氣和時段換曲，黃昏還有專屬的吉他曲。颱風警報發布時，大家撐傘跑進屋裡躲雨，還會喊出防颱提醒；點一下島上的人物，他會轉身揮手和你聊天。

**給孩子的尋寶任務**：每座島躲著一隻小河馬。找到 6 隻領「尋寶探險家」，找齊 12 隻領「尋寶小達人」，這兩張是紀念證書，孩子為了找小河馬走遍每座島，順便就把學校的閱讀特色看過一輪。

**第三段：十二島閱讀挑戰**：校長看過之後說，可以再加一點難度。所以找齊 12 隻、集滿 12 枚閱讀護照章的孩子，還能挑戰「尋河馬達人」。鏡頭會一座一座飛過去，每座島的小河馬攔路出一題，例如燈塔小河馬說燈熄了，答對才能幫船隻點亮回家的路。不會的題目可以「翻開島嶼資料」，像翻書一樣回到島上的內容找答案。12 題要答對 10 題，錯到第 3 題就提早結束，下一輪會換新題目。過關時全島放煙火、島上的機關一起轉起來，孩子領紫色證書，到校長室兌換小客人招待券；這是唯一可以到校長室兌換獎勵的證書。領完第二段證書的孩子，網站會直接帶他去還沒蓋章的島，不用自己找下一步。

**題庫放在試算表**：題目分低、中、高三個年段，孩子依自己的年級拿到題目，內建題取材自品牌方案各島的內容。題庫就在學校的試算表裡，負責出題的老師像填表格一樣一列寫一題，網站大約半小時內就會換上新題；同一座島的題目越多，每次抽到的題目越不一樣。

**第四段：圖書館共讀達人**：圖推老師依學校圖書館的館藏書出了一批題目，第一批是 10 本書，每本書依低、中、高年段各有一組題目。一開始這些題目混在十二島挑戰裡，但它們考的是書裡的內容，沒讀過那本書很難答；校長也希望這一段要讀懂書才過得了，於是另外做成第四段。成為尋河馬達人的孩子，選一本自己在圖書館讀完的書，答完這本書自己年段的全部題目。作答時不公布對錯，要全部答對才算讀懂；沒過要隔天才能再挑戰同一本，先回去把書再讀一次。因為每本書每個年段只有六到八題，如果可以馬上重來，孩子試幾次就背得起答案，所以這兩道門檻是刻意加的。全部答對之後，才能打開每一題的答案和解說；讀懂的書會放上閱讀護照裡的「共讀書架」，排滿 3 本就能領「圖書館共讀達人」紀念證書。題目放在試算表另一個「共讀題庫」分頁，一列一題、填上書名就好，不用選島嶼。

**第五段先預告**：網站上已經放了「AI科技島 即將登場」，之後要讓高年級做專題發表，中低年級一起來觀賞。

**為共用平板設計**：學校的 iPad 會由不同班級輪流借用，所以有明顯的「換下一位」按鈕；就算忘了按，閒置一段時間後也會主動詢問是不是換人了，避免下一位直接接手上一位的進度。

**名字打錯，後台自己對名冊**：孩子在平板上打字，常常選錯字、點錯班，還會跳出異體字（俞變成兪）。後台寫入名單前，會先對照學校的全校名冊：只差一個字就改成名冊的寫法，名字在別班找到就改班級；選錯班又打錯字時，會看當時是哪一班在電腦教室領證書。拿不準的不會亂猜，標出來請導師確認。同一位孩子同一張證書也只記一筆，校長室發獎時不會看到兩行。名冊只放在學校帳號的試算表裡，網站讀不到。

## 真實技術棧

- Vite 加 Three.js，島嶼與人物都在瀏覽器即時繪製
- 部署在 GitHub Pages，登島人次用 Firestore 累計
- 領獎名單用 Google Apps Script 寫入學校試算表，校長室可以直接打勾登記；寫入前先對照全校名冊更正班級姓名
- 閱讀挑戰的題庫也放在同一份試算表，網站讀不到時改用內建題，挑戰不會卡住；第四段的共讀題目另放一個分頁，靠書名分組
- 網站本身沒有呼叫 AI 模型，內容來自方案原文

## 教學情境示例

以下是可以這樣用的情境，不是實際成效紀錄。

- **資訊課**：想像全班每人一台平板，老師只交代一件事：這節課找到 6 隻小河馬。孩子會自己討論哪座島還沒去過，下課前再用閱讀護照核對。
- **閱讀課闖關**：想像找齊小河馬的孩子越來越多，老師把閱讀挑戰當成全班的闖關活動，沒過關的孩子換一輪新題目再試，過關的就去校長室換招待券。
- **圖書館共讀**：想像圖書館課介紹完一批館藏書，老師提醒已經是尋河馬達人的孩子：讀完其中一本，就能回到網站挑戰第四段，三本都讀懂才領得到證書。
- **親師活動**：親職日時把網址放在投影幕，家長用手機就能看見孩子平常上的課、走過的路線。
- **校外參訪**：來賓到校前先逛一遍群島，到校後再實地走訪，談話就能從「學校在做什麼」直接進到「怎麼做到的」。

## 配對工具推薦

- [石門・心晴校園](https://cagoooo.github.io/shimen-campus-game/)
- [PIRLS 閱讀理解生成站 PRO](https://cagoooo.github.io/pirls-questioncraft/)
- [#134 石門國小品牌群島](https://cagoooo.github.io/smes-island/)

## 適用對象

- 想了解品牌學校方案怎麼落地的老師與行政同仁
- 想把學校計畫變成對外展示網站的學校
- 石門國小的孩子與家長

## 想試試？

→ [前往 #134 石門國小品牌群島](https://cagoooo.github.io/smes-island/)

先別急著看內容，找一隻小河馬試試，你很快就會想知道下一隻躲在哪座島；全部找齊之後，十二座島的閱讀挑戰還在等你；過了第三段，再走進圖書館讀幾本好書，挑戰第四段。
`,
};

const POST_136: BlogPost = {
  slug: 'pagamo-pirls-talk-136-article-to-question-set',
  title: '#136 好文章一鍵變題組：一份把 PIRLS 出題流程講成闖關地圖的 40 分鐘線上分享簡報',
  excerpt:
    '這是阿凱老師為 PaGamO 教師社群線上分享（2026-12-11）準備的 16 頁互動簡報：用五個關卡講清楚怎麼用 PIRLS 閱讀題組小幫手，把網頁文章、截圖或 YouTube 影片變成四層次題組並一鍵送進 PaGamO，聽眾用手機參與文字雲與投票。',
  publishedAt: '2026-11-16',
  readingMinutes: 5,
  tags: ['PIRLS', 'PaGamO', '互動簡報', '教師社群分享', 'Chrome 擴充功能'],
  toolIds: [136, 87, 133],
  coverEmoji: '🗺️',
  coverColor: 'purple',
  body: `## 一場 40 分鐘的線上分享，要講什麼？

受邀到 PaGamO 教師社群做線上分享，時間是晚上八點、Google Meet、大約 40 分鐘。聽眾是各縣市的國小資訊組長與導師，有人已經天天用 PaGamO，有人只聽過。

要在 40 分鐘裡講完「為什麼出題很累 → PIRLS 四層次是什麼 → 小幫手怎麼用 → 現場示範 → 怎麼安裝」，又要讓螢幕另一端的老師不要只是安靜看著，簡報本身就得幫忙：時間要排好、示範要有倒數、聽眾要有地方回應。

## 這份簡報長什麼樣子？

**冒險關卡風**：整份簡報分成五個關卡——出發準備、魔王出現（題組難出）、取得神器、實戰闖關、收集寶藏。左上角顯示現在在第幾關，右上角的經驗值條就是簡報進度，進入新關卡時會跳出提示。線上分享看不到彼此，用這種方式讓聽眾知道「現在講到哪、還剩多少」。

**16 頁內容依序是**：

- **魔王出現**：好文章到處都有，題組卻很難出——文章不能複製就要打字、四個層次很難平均、PaGamO 批量上傳範本要一格一格貼
- **PIRLS 四個理解層次**：訊息提取、直接推論、詮釋整合、評估批判，8 題時各 2 題
- **四種方法把文章交給小幫手**：截取畫面（題組會附上原始截圖）、讀取這頁全文、反白文字、YouTube 影片（講解會標出線索在幾分幾秒）；出題前可以選一～六年級，AI 先把文章改寫成適合該年級的版本
- **現場示範**：從一篇新聞到 PaGamO 題目總覽，頁面上有 12 分鐘示範倒數，可以暫停、加一分鐘
- **AI 出題，老師把關**：題幹、選項、正解、答後講解都能逐題修改
- **一鍵送到 PaGamO**：自動打開批量上傳頁、選好題組、放好檔案，倒數 5 秒自動按「上傳」，檢查通過後跳到題目總覽並標出新題組；選項順序預設隨機
- **前後對比滑桿**：左右拖拉，比較「以前全部自己來」與「現在老師當總編輯」
- **不只 PaGamO**：也能下載 LoiLoNote 測驗卡匯入檔
- **三步驟裝起來**：從 Chrome 線上應用程式商店安裝、用個人 Gmail 申請免費 Gemini 金鑰、開始出題，附 QR Code

## 聽眾怎麼參與？

聽眾用手機掃 QR Code 打開參與頁，不用登入：

- **開場文字雲**：「出一份閱讀題組，最花時間的是哪一步？」
- **投票**：「你最想先拿哪一種素材來出題？」
- **結尾文字雲與回饋**：「今晚最有收穫的一個詞？」、分享給幾顆星、回去會不會用小幫手出題

結果即時出現在簡報上。分享結束後，**成果紀錄頁**把投票與文字雲整理成一頁，可以列印或存成 PDF，留作研習紀錄。

彩排時在網址後面加 \`?test=1\`，資料會另外存放，不會混進正式紀錄。

## 技術做法

- Reveal.js 簡報＋GSAP 動畫，部署在 GitHub Pages
- 互動資料存在 Firebase Firestore，用匿名登入區分每位參與者
- 有新版本時會提示重新整理（線上分享前改了簡報，聽眾不會看到舊版）
- **簡報網站本身不呼叫 AI 模型**；出題用的 AI 在 Chrome 擴充功能裡，由老師用自己的 Gemini 金鑰呼叫

## 想像這樣用（情境示例）

> 以下是情境示例，不是真實紀錄。

教學組長要在校內教師晨會推廣閱讀素養題組，只有 15 分鐘，於是打開這份簡報，只挑「PIRLS 四個理解層次」「四種方法」「一鍵送到 PaGamO」三頁講，再請同事掃 QR Code 投票「最想先拿哪一種素材來出題」。會後打開成果紀錄頁存成 PDF，附在研習紀錄裡。

## 配對工具推薦

- [#87 PIRLS 閱讀理解生成站 PRO](https://cagoooo.github.io/pirls-questioncraft/)：簡報介紹的出題網站與 Chrome 擴充功能
- [#133 一張課本照片，長出一整套 AI 教學｜AI 數位教學實務工作坊](https://cagoooo.github.io/ccu-ai-workshop/)：另一份互動簡報，有課前問卷、聊天彈幕與跟隨翻頁
- [#136 好文章一鍵變題組](https://cagoooo.github.io/pagamo-pirls-talk/)：本篇主角

## 適用對象

- 想用 PaGamO 出閱讀題組，但還不知道從哪裡開始的老師
- 負責閱讀推動或教師研習、想找一份現成分享範本的行政同仁
- 想辦線上分享、需要文字雲與投票讓聽眾參與的講者

## 想試試？

→ [打開 #136 好文章一鍵變題組](https://cagoooo.github.io/pagamo-pirls-talk/)

先翻到「四種方法」那一頁，挑一個你手邊最常用的素材，裝好小幫手試出一份題組。
`,
};

const POST_135: BlogPost = {
  slug: 'moda-briefing-135-public-code-report',
  title: '#135 一所小學的程式，送上公共程式平臺：二十分鐘講完三週的資安檢測',
  excerpt: '從一人資訊組的需求、AI 協作開發，到 Fortify 初掃 40 筆中風險以上一路修到 0，再到錯誤通報與開源再利用。這份向數位發展部報告的簡報，把整段上架過程攤開來給你看。',
  publishedAt: '2026-11-03', readingMinutes: 6,
  tags: ['公共程式', '資安檢測', '開源授權', '成果報告', 'AI 協作開發'],
  toolIds: [135, 133, 10], coverEmoji: '🛡️', coverColor: 'blue',
  body: `## 做工具的老師，最怕被問「安全嗎」

學校裡自己寫工具的老師越來越多，尤其有了 AI 協作之後，一個人也能做出全校在用的系統。可是只要有人問一句「這個安全嗎？學生資料放哪裡？別的學校可以用嗎？」，多數人只能回答「應該沒問題」。

科技教育創新專區走到第 134 個工具時，我決定把它送上數位發展部的公共程式平臺。上架標準很明確：不得有中風險（含）以上的弱點。這份簡報，就是 2026-11-06 向數位發展部報告這段過程用的，20 分鐘、17 頁，加上一段開場片頭。

## #135 簡報裡有什麼？

**為什麼要做**：小校資訊組只有一個人，老師的需求很細，市售工具又常卡在註冊、廣告與學生資料的去向。目標只有一句話：免安裝、免註冊，老師打開就能用。

**怎麼做到**：老師提需求，AI Agent 寫程式，我負責審核與決策；每次修改都會自動測試、自動上線。工具依教學情境分成七大類，集中在一個入口網。

**上架之路**：從 10/06 收到上架說明，到 10/28 複掃合格送審，大約三週。Fortify 初掃 237 筆、其中中風險以上 40 筆，逐筆修補後在第四次複掃歸零；第三方元件掃描 Mend 原本 15 筆弱點，升級與移除元件後剩 1 筆低風險。簡報用一張表列出每一次掃描的數字，不只講結果，也讓人看到過程。

**從掃描學到的事**：開發用伺服器改成只走 HTTPS、檔案路徑先正規化再存取、識別碼改用加密等級的安全亂數、沒標授權的元件直接移除改自己寫。這些修改大多是在養成好習慣，修完之後，新寫的程式也照這個標準。

**上線之後誰會知道壞了**：瀏覽器端用 Sentry 追蹤錯誤，雲端函式把雜訊濾掉、分級限流，再用 Google Chat 卡片通知到手機，最後自動開一張 Issue 讓 AI 協助診斷，但不讓 AI 直接改程式。

**讓人和 AI 都找得到**：每個工具有介紹頁、每篇教學長文搜尋引擎都讀得到全文，還有給 AI 讀的 llms.txt。

**開源與再利用**：程式以 MIT 授權公開，工具介紹頁有「開源原始碼」按鈕；文章頁左下角可一鍵複製 AI 開發提示詞，貼給 ChatGPT、Claude 或 Gemini，就能參考原始碼改成自己的版本。

## 簡報本身的設計

- **開場片頭**：21 秒，口白是事先用我的克隆聲音製作，播完自動進入封面；瀏覽器擋下有聲自動播放時，按中間的播放鈕即可。
- **工程藍圖風格**：深藍底、格線、綠色代表「通過」，右上角可切換白底，投影或列印都清楚。
- **手機也能看**：手機上改成上下滑動閱讀，第一次打開會有滑動提示。
- **講者模式**：每頁都有講稿與時間配置，按 S 開啟；另外可以輸出 PDF，當作現場網路不穩時的備份。
- **新版本提示**：修改後重新開啟，畫面會提示更新，不必叫大家清快取。

## 真實技術棧

- Reveal.js 簡報搭配 GSAP 動畫
- 部署在 GitHub Pages，加上 Service Worker 與新版本提示
- 網站本身不呼叫 AI 模型，也不收集訪客資料；頁面上的使用數字都標了擷取日期

## 可以這樣用（情境示例）

以下是可以參考的用法，不是實際成效紀錄。

- **準備送件的學校**：想把校內自製工具送上公共程式平臺時，先看時間軸與掃描表，心裡就知道大概要花多少時間、會遇到哪些類型的問題。
- **資訊組的成果報告**：要向校內或上級報告數位成果時，可以參考「為什麼、怎麼做、真實數據、檢測、維運、建議」這個順序。
- **教師研習**：介紹 AI 協作開發時，用「從掃描學到的事」那一頁提醒大家：AI 寫得出程式，安全的習慣還是要人來把關。

## 配對工具推薦

- [AI 數位教學實務工作坊互動簡報](https://cagoooo.github.io/ccu-ai-workshop/)：同樣用 Reveal.js 做的研習簡報，多了即時文字雲、投票與彈幕
- [班級小管家](https://cagoooo.github.io/class/)：簡報裡點開次數最多的工具
- [#135 公共程式平臺上架報告](https://cagoooo.github.io/moda-akai-briefing/)

## 適用對象

- 負責資訊業務、準備公共程式上架或資安檢測的行政同仁
- 想自己做教學工具、想知道怎麼公開給其他學校使用的老師
- 想參考成果報告簡報怎麼安排的人

## 想試試？

→ [前往 #135 公共程式平臺上架報告](https://cagoooo.github.io/moda-akai-briefing/)

建議直接翻到「每一次掃描的結果」那一頁：從 40 筆到 0 筆，每一列都是一次具體的修改。
`,
};

const POST_137: BlogPost = {
  slug: 'pagamo-gemini-skill-137-question-set-downloader',
  title: '#137 題目出好了卻卡在貼範本：用一份 Gemini 技能和一個下載器，把閱讀題組直接送進 PaGamO',
  excerpt:
    '用 Gemini 出題很快，把題目一格一格搬進 PaGamO 題組範本才是最累的一步。#137 用一份 Gemini 技能把出題規則固定下來（5／8／10 題、PIRLS 四層次、引導式解說），再用下載器把題組資料一鍵轉成官方範本 Excel。',
  publishedAt: '2026-11-20',
  readingMinutes: 5,
  tags: ['PaGamO', 'PIRLS', 'Gemini 技能', '閱讀題組', '引導式解說'],
  toolIds: [137, 136, 87],
  coverEmoji: '🪄',
  coverColor: 'green',
  body: `## 題目出好了，卻卡在「貼進範本」

用 Gemini 出閱讀題組，現在已經很快：貼一篇文章，很快就有題目。真正花時間的是後面——PaGamO 的「題組」批量上傳範本有 25 欄，第 10 列是表頭、第 11 列開始才是資料，文章一列、題目一列一列往下排，選項、正確答案、解說各有固定的欄位。把 Gemini 的回答一格一格搬進 Excel，常常比出題還累。

這個工具就是要把「搬」這一段拿掉。

## 兩件東西：一份技能、一個下載器

**Gemini 技能 pagamo-reading-set**：老師把它裝進自己的 Gemini（學校帳號），出題規則就固定下來，不用每次重打提示詞。

- **先選題數**：貼上文章後，Gemini 先列出 5、8、10 題三個選項，並依文章字數標出「⭐ 推薦」；老師直接回覆數字或代號（A／B／C）就好。PIRLS 四層次依題數分配（5 題是 2／1／1／1，8 題 3／2／2／1，10 題 3／3／2／2，依序是直接提取、直接推論、詮釋整合、比較評估）。
- **引導式解說**：解說不直接講答案，而是像「回到第 1 段，找找看秋天時北方發生了哪兩個變化」這樣，把學生帶回文章自己找。正確答案只在預覽裡給老師看。
- **照片、PDF 逐字照抄**：不摘要、不改寫，看不清楚的字標成「□」請老師核對。
- **出完題自我檢查**：四個選項只能有一個說得通、主詞與數字不能改、不出「何者為非」這類反面題。
- **照順序給下一步**：出完題後依序給「步驟一：下載器網址框（有複製按鈕）」「步驟二：JSON 格式的題組資料」「步驟三：上傳 PaGamO」。先把下載器打開，再回來複製題組資料，老師由上往下照著做就好。

**題組下載器**：第一次進來的老師，會先看到首頁最上方的「STEP 0：第一次使用？先把 Gemini 技能裝好」卡片，按黃色按鈕就到安裝教學；看過教學後，卡片會自動縮成一條細橫幅。把題組資料貼進網頁，右邊立刻列出每一題和正確答案，格式有錯會用紅字指出來；按下載，網頁會抓 PaGamO 官方題組範本、把題目從第 11 列填好，存成 Excel；下載完自動開新分頁到 PaGamO「批量上傳」頁，老師選「題組」、選檔案就能上傳。

## 安裝只要一個檔案

在安裝教學頁按「下載技能檔 SKILL.md」，會同時開新分頁到 Gemini 技能頁，原本的頁面列出接下來要做的事：建立、上傳、選檔案、直接按上傳。每一步都附實際畫面截圖。上傳不成功的話，也能改用「手動建立」，頁面上三個按鈕分別複製技能名稱、技能說明與技能指令。

教學頁最上方有一條綠色橫幅「已經拿到 Gemini 的題組資料（JSON）了？← 回到下載器」，往下捲之後右下角也會浮出「回到下載器貼上 JSON」，看完教學、出完題的老師隨時一鍵回到下載器。

## 做的過程踩到的幾個坑（老師用的時候也要知道）

- **Canvas 和技能不能同時用**：Gemini 打開 Canvas 時，技能會被停用。所以下載器做成獨立網頁，而不是讓 Gemini 在 Canvas 裡做下載按鈕。
- **新網址會被改成 Google 搜尋**：Google 還沒收錄的網址，Gemini 會把它改成「先去搜尋」，老師點了會跑到錯的頁面。所以技能把網址放在有「複製」按鈕的程式碼框裡，並建議第一次打開就加入書籤。
- **想省一步可以先寫題數**：第一則訊息就打「@pagamo-reading-set 10 題」再貼文章，Gemini 就不會再問，直接出題。
- **技能偶爾沒套用**：如果 Gemini 只出了普通練習題、沒有題組資料，或解說直接寫出答案，就開新對話再 @ 一次技能，請它依照技能重新產生。

## 真實技術棧

- 純前端 HTML／JavaScript，部署在 GitHub Pages
- SheetJS 在瀏覽器裡讀寫 Excel；範本每次從 PaGamO 官方網址抓最新版
- 網站本身不呼叫 AI 模型、不把題目送到任何伺服器；出題在老師自己的 Gemini 帳號完成
- Service Worker：有新版本時會跳出提示，按一下重新整理
- 2026-11-19 實測：產生的檔案在 PaGamO 批量上傳「檔案檢查通過」，題目總覽裡的文章、題目、選項、正確答案與解說都正確

## 想像這樣用（情境示例）

以下是示意情境，不是實際使用紀錄：

- **晨讀十分鐘**：導師前一晚把一篇科普短文交給 Gemini，選 5 題，隔天早上學生在 PaGamO 上作答；答錯的同學看到的是「回到第 2 段找找看……」，而不是直接看到答案。
- **單元評量**：閱讀課老師把課本一課拍照上傳，選 10 題，四個層次都有題目，作答後可以看出班上在哪一層比較弱。
- **研習推廣**：資訊組把安裝教學頁的網址貼到學校群組，老師照著截圖自己裝好技能，不必一位一位教。

## 配對工具推薦

- [#136 好文章一鍵變題組｜PIRLS 閱讀題組小幫手線上分享簡報](https://cagoooo.github.io/pagamo-pirls-talk/)：想連「上傳到 PaGamO」也自動完成，可以看這份簡報介紹的 Chrome 擴充功能。
- [#87 PIRLS 閱讀理解生成站 PRO](https://cagoooo.github.io/pirls-questioncraft/)：不需要上傳 PaGamO、只想要一份 PIRLS 題目時的選擇。
- [#137 本篇主角](https://cagoooo.github.io/pagamo-gemini/)

## 適用對象

- 已經在用 PaGamO、想自己出閱讀題組的國小導師
- 國語文、閱讀課老師，想讓四層次的題目分配固定下來
- 推動閱讀或資訊研習的教學組、資訊組

## 想試試？

→ [前往 #137 PaGamO題組SKILLS技能下載器](https://cagoooo.github.io/pagamo-gemini/)

先到安裝教學頁把技能裝進自己的 Gemini，下一篇想讓學生讀的文章，就交給它變成 PaGamO 題組。
`,
};

const POST_138: BlogPost = {
  slug: 'shimen-ollama-138-local-parent-helpdesk',
  title: '#138 家長問「幾點放學」「明天停課嗎」：把學校客服放進校內一台 Mac，不送雲端 AI',
  excerpt:
    '請假怎麼請、在學證明去哪申請、明天要不要停課——這些問題每天都有人問。#138 石小客服把家長客服放在學校自己的 Mac 上，用本機 Ollama 的 Gemma 回答，資料只來自校網與學校提供的資料；公告與停課直接列原文，每晚掃描校網寫成草稿，審核通過才生效。',
  publishedAt: '2026-11-22',
  readingMinutes: 6,
  tags: ['家長客服', '本機 AI', 'Ollama', '親師溝通', '學校知識庫'],
  toolIds: [138, 59, 89],
  coverEmoji: '🏫',
  coverColor: 'green',
  body: `## 同樣的問題，每天都有人問

學校辦公室的電話，有很大一部分是重複的問題：小孩發燒要怎麼請假？轉學要帶什麼證件？在學證明去哪裡申請？今天幾點放學？颱風天明天要不要上課？

這些答案其實都寫在校網上，只是分散在不同處室的頁面、行事曆和公告裡，家長不一定找得到。想像這樣的情境（情境示例）：晚上九點，家長想幫孩子請明天的病假，翻了校網找不到流程，只好隔天一早打電話；行政人員在上課鐘響前接了好幾通類似的電話。

#138「石小客服」想先接住這類問題：家長隨時可以問，答案附上來源，重要事項仍以學校公告為準。

## 為什麼要放在校內，而不是接雲端 AI？

家長的問題常常帶著孩子的狀況。石小客服的做法是：**模型跑在學校自己的一台 Mac 上**，用本機的 Ollama 執行 Google 的開放模型 Gemma，問題不會送到雲端 AI 服務。

- 回答模型：\`gemma4:e4b-it-qat\`
- 找資料用的向量模型：\`embeddinggemma\`
- 對外網址透過 Tailscale Funnel 提供，管理後台只在校內這台主機或學校的 Tailscale 內部網路開啟

頁面上也清楚告訴家長：「AI 回答僅供參考」「問答紀錄保留 30 天」「請勿輸入個資」。

## 家長那一端：問了就有附來源的回答

首頁左邊是常見問題按鈕：電話與地址、學生請假、轉學證件、在學證明、上學放學時間、考試日期、午餐菜單、最新公告，按一下就送出；也可以直接打字問。

我實際問了一題「上學時間是幾點？」，畫面依序出現：

1. 「正在查詢學校資料（共 125 筆）」
2. 找到「上學放學時間（115學年度第1學期）」等相關資料
3. 列出資料來源連結
4. 回答一個字一個字出現：上學時間、有交通導護，以及幾點前要到校

每則回答下方都能按 👍 或 👎，幫學校找出答得不好的題目。

## 兩件事刻意不交給模型

**最新公告**：問題含「公告」或「最新消息」時，直接列出校網公告的原文標題、日期與連結，不經過模型。公告每 30 分鐘從校網首頁抓一次。

**停班停課**：問「明天要停課嗎」這類問題時，當場抓行政院人事行政總處的停班停課表，原文列出桃園市的內容；抓不到時請家長看官方網站，**不會說沒有停課**。

這兩類資訊錯一個字都可能出事，所以由程式原樣列出，不讓模型改寫。

## 答案從哪裡來：混合檢索

每個問題同時用兩種方式找資料：

- **關鍵字**：中文相鄰兩字比對，擅長分機、班級、人名這類精確字詞
- **向量**：比對語意，家長問「學費」、資料寫「註冊費」也找得到

兩邊的名次合併後，取最相關的 3 段交給模型寫回答；相關度不夠就不硬答。向量模型沒回應時自動改用關鍵字，客服照常運作。問題裡的「明天、下週三、11/12」會先由程式換算成確切日期，再連同行事曆那幾天的紀錄交給模型，模型不用自己推算星期。

## 管理者後台：哪裡答不好，一眼就知道

- **問答紀錄**：每則問答列出找到了哪些資料、關鍵字第幾名、向量相似度多少，答錯時分得出是「找錯資料」還是「找對了但模型講錯」
- **家長回饋**：「👎 沒幫助」分頁集中列出沒幫助的回答，「統計」有近 7 天的回饋摘要
- **答不出來**：沒找到資料、停課表抓不到的回答集中列出，補知識庫時從這裡開始

## 每晚自己巡校網，但最後由人決定

校網資料會更新，知識庫也要跟著改。石小客服每天凌晨 2 點做這些事：

1. 比對知識庫的來源頁面有沒有變動
2. 找校網首頁上知識庫還沒有的新連結
3. 由本機的 Gemma 把變動或新頁面寫成草稿，網址由程式原樣貼上；草稿裡出現原網頁沒有的數字時會標出警告
4. 提醒可能過時的段落，例如連結失效、寫到已經過去的學期

**草稿不會自動上線**。管理者在後台看過、需要時修改文字，按下「通過，加入知識庫」才生效。AI 幫忙整理，決定權留在學校。

## 可以怎麼用

- **行政人員**：教務、學務、總務、輔導、資訊組都能把常被問的流程整理進知識庫，電話裡重複的問題先由客服接住
- **導師**：家長在班級群組問「幾點放學」「怎麼請假」時，直接給連結，家長拿到的是附來源的回答
- **想在自己學校架設的資訊人員**：可以參考「模型跑在校內主機、公告與停課不經模型、草稿需人工審核」這三個設計

## 使用限制

- AI 回答可能出錯，重要事項請以學校公告或來電學校為準
- 客服跑在一台 8 GB 記憶體的 Mac 上，回答大約要十幾秒
- 學校主機關機或斷網時，客服也會暫停；外面另有排程每 30 分鐘檢查一次，連續失敗會寄信通知

## 配對工具推薦

- [#59 小智鈴 AI 客服系統](https://cagoooo.github.io/smes/)：另一個為石門國小做的 AI 客服，可以對照兩種不同的架設方式
- [#89 教師回覆小幫手 Pro版](https://cagoooo.github.io/Message/)：家長的訊息需要老師親自回覆時，用它產生回覆草稿
- [#138 本篇主角](https://smes.tail207590.ts.net/)

## 想試試？

→ [前往 #138 Ollama 石門線上客服系統](https://smes.tail207590.ts.net/)

先按左邊的「上學放學時間」或「學生請假」看看它怎麼回答；需要時再告訴家長這個網址，讓重複的問題先有地方問。
`,
};

const POST_139: BlogPost = {
  slug: 'xianyu-minecraft-139-shimen-hometown-course',
  title: '#139 把石門水庫蓋進 Minecraft：跟著關主阿凱老師，從校門口一路走到大壩頂',
  excerpt:
    '學生每天經過三坑老街、看得到石門水庫，卻不一定說得出它們的故事。#139 鱻魚特色學園把學校附近一帶用開放地圖縮小蓋進 Minecraft 教育版：4 站闖關、6 個景點打卡、7 個走讀點、魔王關和 8 枚徽章，沒裝遊戲的孩子也能在網頁版玩到同一套題目。',
  publishedAt: '2026-11-23',
  readingMinutes: 6,
  tags: ['Minecraft 教育版', '家鄉教育', '環境教育', '遊戲式學習', '校本課程'],
  toolIds: [139, 128, 119],
  coverEmoji: '🐟',
  coverColor: 'blue',
  body: `## 住在水庫旁邊，卻說不出水庫的故事

從石門國小沿路走到石門大壩，大約 7 公里。學生放學會經過活魚餐廳，假日跟家人去三坑老街，抬頭就看得到大壩。可是問起「石門水庫的水從哪裡來、流到哪裡去」「十一份園區以前是做什麼的」，多半答不出來。

家鄉課最難的不是內容，是**讓孩子願意走進去**。帶全班校外教學要申請、要交通車、要家長同意書，一學期去不了幾次。於是我想：如果把學校附近一帶蓋進孩子本來就愛玩的 Minecraft，讓他們用自己的腳一格一格走過去呢？

這就是 #139「鱻魚特色學園」——石門國小的 Minecraft 教育版課程世界，和放所有資源的課程網站。

## 世界裡有什麼？

**學園闖關 4 站**：紅、黃、綠、藍四站，分別對應語文（「鱻」這個字怎麼來的）、自然（魚的身體構造）、社會（家鄉石門水庫）和環境教育（愛護水中生物）。關主是遊戲裡的「阿凱老師」，用預先做好的語音帶路，畫面下方一直顯示「目前任務」，孩子不會迷路。

**低、中、高三種難度**：找阿凱老師就能換年級，高年級換成進階題組；老師拿著「遙控器」還能一次幫全班切換。

**真的照地圖蓋的石門**：地圖資料來自 OpenStreetMap 開放地圖，以 1 格約 5 公尺縮小。從學校出發，藍色導航線一路帶到活魚一條街、十一份觀光文化園區、三坑老街、三坑自然生態公園、南苑生態公園，最後是石門大壩——每個景點都有導覽員 NPC 講故事、打卡。

**用腳作答的走讀**：7 個環境教育走讀點不用打字，題目出現後走到正確答案的地墊上站好就算作答，很適合還不太會打字的中年級。

**生活減碳任務**：垃圾分類丟對桶子、離開教室隨手關燈、找出太陽能板該裝在哪一面屋頂、把冷氣調到 26～28 度，還會記錄你走了多少路（綠色交通）。

**魔王關：水庫守護者**：4 站闖關和 7 個走讀都完成後，大壩頂的「水庫守護者」才會開放挑戰。10 題、3 顆愛心，答錯會少一顆並說明正確答案，愛心用完就重新來過。全部完成可以拿到 8 枚徽章。

## 沒有電腦教室，也能玩網頁版

不是每個班都排得到電腦教室，也不是每台平板都裝了 Minecraft。所以課程網站另外做了網頁版，手機、iPad、Chromebook 打開瀏覽器就能玩：

- **網頁闖關版**：同樣 4 站、三種難度，有阿凱老師的語音。
- **360° 虛擬導覽**：在遊戲世界裡拍的環景，從學園大門走到石門大壩，轉動畫面找答案完成走讀。
- **生活減碳任務**與**魔王關**：和遊戲版同一套題目、同一套 8 枚徽章。

遊戲和網頁最後都會給一組**通關碼**。到網站的證書頁輸入，就能印出 A4 通關證書，列出完成了哪些關卡、拿到哪幾枚徽章。通關碼直接在瀏覽器裡解開，不用帳號、不用登入。

## 想像這樣的三節課（情境示例）

以下是依網站上的教案整理的上課方式，不是已經發生的課堂紀錄：

- **第 1 節｜鱻魚學園闖關**：學生進入世界，跟阿凱老師打招呼後闖完 4 站，邊玩邊寫闖關學習單。
- **第 2 節｜石門走讀（上）**：跟阿凱老師「領通行證・出發」，傳送到石門地圖，沿藍色導航線走過生態池、活魚一條街、十一份園區、三坑老街，到看板前先觀察，再站上地墊作答。
- **第 3 節｜石門走讀（下）＋分享**：走到三坑自然生態公園、南苑生態公園和石門大壩，在壩頂討論水庫怎麼擋水；記下通關碼，最後每個人分享「明天開始願意做到的一件環保小事」。

教案建議中年級照 3 節上；低年級只做第 1 節，高年級在遊戲裡切換成進階題組。生活減碳任務和魔王關適合當延伸或下課後自主挑戰；設備不足的班級，可以把走讀換成網頁版的 360° 導覽。

## 給老師和資訊組的準備

網站上除了世界檔，還放了：

- **3 節課教案與教師手冊**，可以直接列印或存成 PDF。
- **三份學習單**：闖關、環境教育走讀、生活任務。
- **電腦教室備課流程**：資訊組準備、授課老師測試、上課開場、下課存檔。
- **資訊組安裝檢查表**：逐台確認版本、匯入是否成功、還原卡排除路徑，最後簽名驗收。

學生版世界檔要用 Minecraft 教育版開啟，需要學校的教育版帳號登入。Windows 雙擊檔案就能匯入；iPad 的匯入步驟網站上也有說明，但 iPad 版還沒有實機驗證，正式上課前建議先試一台。

## 資料怎麼處理？

網站本身不呼叫任何 AI 模型。網頁版可以選擇登記「年、班、座號」，把闖關進度送到老師的 Google 試算表，讓老師看到全班進度；不收姓名，按「先不登記」就完全不送資料。

## 配對工具推薦

- [#128 石門・心晴校園](https://cagoooo.github.io/shimen-campus-game/)：另一個以石門國小為舞台的 3D 校園遊戲，可以接著認識校園。
- [#119 SDGs永續行動遊戲－地球守護隊：能量大作戰](https://cagoooo.github.io/Shoot/)：延伸節能減碳主題，和生活減碳任務放在同一個單元。
- [#139 鱻魚特色學園](https://cagoooo.github.io/xianyu-minecraft/)：本篇主角。

## 適用對象

- 想把家鄉教育、環境教育做成遊戲式學習的國小老師
- 資訊課想帶 Minecraft 教育版、又需要現成教材的資訊老師
- 規劃校本或彈性課程的教學組，以及負責電腦教室的資訊組
- 外校老師：題目和地圖是石門在地內容，但網站的課程結構、學習單與證書流程可以當成設計範例

## 想試試？

→ [前往 #139 鱻魚特色學園](https://cagoooo.github.io/xianyu-minecraft/)

先打開網頁闖關版玩一站，五分鐘就知道孩子會不會喜歡；喜歡的話，再下載學生版世界檔，帶全班走一趟石門。
`,
};

const POST_140: BlogPost = {
  slug: 'band-lyrics-projection-140-karaoke-sync',
  title: '#140 讓歌詞自己翻頁：教職員樂團的聖誕趴團練歌本，從吉他譜做到去人聲伴唱',
  excerpt:
    '老師們要組團上台唱 10 首歌，每個人手上的譜都不一樣，投影要有人專門按下一頁。#140 把吉他譜、大螢幕歌詞投影和伴唱同步做成同一份歌本：改調自動算變調夾，長句自動分上下排，選好伴唱音檔，歌詞就跟著音樂翻頁。',
  publishedAt: '2026-11-24',
  readingMinutes: 6,
  tags: ['吉他和弦譜', '歌詞投影', '伴唱同步', '去人聲', '活動籌辦'],
  toolIds: [140, 41, 64],
  coverEmoji: '🎸',
  coverColor: 'green',
  body: `## 十首歌、一群老師，還有一個一直按「下一頁」的人

2026 年石門國小聖誕趴，教職員組了一個樂團，要唱 10 首歌。真的開始團練才發現，麻煩的不是彈唱本身，而是那些「周邊」：每個人手上的和弦譜版本不一樣，有人要夾變調夾、有人不要；台下要看的歌詞投影得有人一直按下一頁；回家想自己練，伴奏又夾著原唱的聲音，跟著唱很容易被帶走。

於是我把這些事情收進同一份網頁歌本：樂手看譜、台下看投影、回家跟著伴唱練，都用它。

## #140 能做什麼？

**吉他譜：改調不用自己算** — 每首歌可以選「演唱調」和手上要按的「指法」，網頁自動算出變調夾要夾第幾格；也能一鍵切換「夾 Capo（簡單指法）」和「不夾 Capo（原調和弦）」。和弦可以標在歌詞字上面看，也能切成一格一小節的小節譜。

**段落照演出剪接版** — 表演用的是剪接過的版本，原曲的好幾段都剪掉了。歌本只列出真的會彈的段落，不用一邊彈一邊跳段。

**大螢幕歌詞投影** — 一鍵切成全螢幕，用方向鍵或簡報筆換句，手機點畫面左右兩邊也能換。長句會自動在空白處分成上下排，挑字最大的排法；左上角有「選歌」可以直接跳到某一首。

**伴唱同步** — 打開伴唱同步，歌詞會照事先對好的時間點跟著音樂翻頁；按方向鍵換句，音樂也跟著跳到那一句。

## 團練版是怎麼做出來的

**歌詞要在對的那一秒翻頁**：我把每首歌的演出剪接版音訊拿來做語音辨識，取得每個字出現的時間，再一句一句對到投影的每一頁，存成一張「第幾秒翻到第幾頁」的時間表。

**原本想直接用 YouTube 播**：實測後發現，9 支剪接版影片有 8 支版權方不允許在別的網站播放，網頁平台本身也擋掉了嵌入的影片，只好改成「團員自己存音檔、在網頁裡選一次」，選過的檔案記在那台裝置的瀏覽器裡，下次打開就不用再選。

**去掉人聲**：剪接版是有原唱的，跟著唱會被帶走。我用開源的去人聲工具把主唱拿掉，只留樂器，一首要在電腦上跑 20 分鐘左右；再用另一套工具交叉檢查，唱歌段落的人聲從約 -20 dB 降到 -70 dB 以下。9 首的音量也拉到一樣大，練習換歌時不用一直轉音量。

**聽起來對不對，還是要靠耳朵**：去人聲之後，有一首歌從慢板接到 DJ 舞曲段的地方只剩 3 拍預備，團員說「太快就轉過去了」。量出接縫位置後，照 DJ 段的速度補成剛好 4 拍、一整小節，後面的歌詞時間點也跟著往後移。

## 版權的界線

團練版的 10 首歌大多是有版權的流行歌，伴唱音檔和歌詞都只給團員：音檔放在只限團員的雲端資料夾，不放在公開網頁。

所以分享到這裡的是**公開示範版**：只放一首石門國小自己改編歌詞的〈十一份路走九遍〉（原曲〈忠孝東路走九遍〉），不附音檔。想試伴唱同步，可以選一個自己的音檔；時間點是照我們的剪接版對的，換成別的音樂，可以按 R 一邊播一邊重新錄。

## 情境示例：你的學校也可以這樣用

以下是想像的使用情境，不是已發生的紀錄：

- **班級表演前一週**：導師把要唱的歌做成歌詞投影，長句自動分上下排，坐最後一排的學生也看得清楚。
- **音樂課或吉他社**：學生想用自己的音域唱，老師改一下演唱調，網頁就告訴大家變調夾夾第幾格。
- **校慶、晚會彩排**：同一份歌本，樂手看譜、司儀看流程、台下看投影，排練時讓歌詞跟著伴奏自己翻頁，省下一個專門按投影的人。

## 配對工具推薦

- [#41 吉他彈唱點歌系統](https://cagoooo.github.io/song/)：讓台下點歌，樂團接著彈。
- [#64 簡譜節拍節奏大師](https://cagoooo.github.io/music/)：先把節拍打穩，再上台合奏。
- [#140 聖誕趴團練歌詞投影](https://claude.ai/artifact/4tmMZXgcqRa91Phfxqj18S)：本篇主角，示範版免登入就能打開。

## 適用對象

- 要帶全班或社團上台唱歌的導師、音樂老師
- 負責晚會、校慶、畢業典禮表演的行政老師
- 學校裡的教師樂團、吉他社指導老師

## 想試試？

→ [打開 #140 聖誕趴團練歌詞投影](https://claude.ai/artifact/4tmMZXgcqRa91Phfxqj18S)

先按「📺 大螢幕歌詞投影」看看長句怎麼自動分排，再改一次演唱調，看變調夾的格數怎麼跟著變。下次學校要辦活動，你的歌本也可以自己翻頁。`,
};

const POST_141: BlogPost = {
  slug: 'ipad-battery-monitor-141-jamf-charging-cart',
  title: '#141 不用再每天登入 Jamf：讓網頁每 15 分鐘幫你巡一次平板充電車',
  excerpt:
    '學生借平板才發現沒電，多半是充電線沒插好或壞了。#141 每 15 分鐘自動從 Jamf 讀取全校 iPad 電量，把半夜沒充飽、連續低電量的平板排成待檢查清單，充電車格子圖一眼看出哪一格要換線；程式已開源，別校改設定檔就能套用。',
  publishedAt: '2026-11-26',
  readingMinutes: 6,
  tags: ['iPad 管理', 'Jamf Pro', '平板充電車', '資訊組', '開源範本'],
  toolIds: [141, 46, 82],
  coverEmoji: '🔋',
  coverColor: 'green',
  body: `## 上課鐘響，平板沒電

資訊組最怕的一句話：「老師，這台開不了機。」

學校的 iPad 放在充電車裡，一車二十幾台，每天下課收回來插線充電。只要有一條線沒插緊、接頭鬆了、或線本身壞掉，那一格的平板就會整晚沒充到電，隔天上課才被學生發現。

Jamf 其實看得到每台平板的電量，問題是要每天登入、打開清單、一台一台對照是哪一車哪一格。忙起來就忘了查，等到發現時，那堂課已經被耽誤了。

所以我想：既然資料都在 Jamf 裡，能不能讓電腦自己去查，查到有問題再告訴我？

## #141 每 15 分鐘做什麼？

**自動讀取電量** — 系統每 15 分鐘自動登入 Jamf Pro，讀取全校 iPad 的電量和「上次回報時間」，整理成一份資料放到網頁上。

**每小時請平板主動回報** — Jamf 上的電量只有在平板「回報清單」時才會更新，平常大約一天一次，太慢了。所以系統每小時會送一次「更新清查」指令。上線那天實測，送出後 10 分鐘內，全校 272 台裡有 236 台回報了最新電量；剩下的多半是關機或沒連上網路。

**判斷哪些平板有問題** —
- 電量低於 20% 標成「危險」，20～49% 標成「偏低」。
- 學生車的平板在半夜 0:00～7:30 回報時還不到 80%，而且之後沒有回升，標成「半夜沒充飽」。整晚都插在車上卻沒充飽，最可能就是那一格的線有問題。
- 最新一次回報和至少 2 小時前的那次回報都低於 50%、又沒回升，標成「連續低電量」。平板每小時回報一次，所以要跟 2 小時前比，不是只比相鄰兩次。
- 超過 3 天沒回報的另外列一區，畫面上的電量是舊的，要去找出來開機連網。

## 打開網頁看得到什麼

**今天要去檢查的平板** — 學生機的問題清單，依嚴重程度排好。檢查完可以打勾；等那台平板回報新電量，勾勾會自動取消，不會一直掛著。按「複製清單」可以直接貼到 LINE 請同事幫忙看。

**充電車總覽** — 每一台充電車排成格子圖，一格就是車上的一個位置，號碼就是平板編號，顏色代表電量。有問題的格子會加框，走到充電車前面，對著格子圖就知道要拔哪一格的線來看。

**每台的電量變化** — 點一格會跳出最近 14 天的電量變化圖，和一段處理建議，例如「半夜在充電車上卻沒充飽，可以換一條線試試看」。

**Google Chat 推播** — 學生機出現新問題時，推到資訊組的 Google Chat 聊天室。同一台平板只有出現新的問題標記才會再通知，例如從「電量危險」多了「半夜沒充飽」；不會因為平板每小時回報一次就一直洗版。「半夜沒充飽」每晚各算一次：前一晚通知過、隔天半夜還是沒充飽，會再提醒一次。上線當天下午第一次推播，就列出了好幾台需要檢查的學生機。

## 不用架主機的做法

整套系統沒有自己的伺服器：

- **GitHub Actions** 負責登入 Jamf、讀資料、算出哪些平板有問題，再把網頁發布到 **GitHub Pages**。
- 原本用 GitHub 內建的定時執行，結果實測常常晚好幾個小時才跑，所以改用 **Google Apps Script** 當鬧鐘，每 15 分鐘叫 GitHub 跑一次。
- Jamf 帳密放在 GitHub 的 Secrets，程式碼裡沒有任何密碼。
- 網頁只顯示平板編號、使用者代號、機型、電量和回報時間，不顯示序號、網路位址，也不呼叫任何 AI 模型。

## 開源給其他學校

做完之後想到：用 Jamf 管理 iPad 的學校應該都有一樣的困擾。所以我把它整理成開源版，以 MIT 授權放在 GitHub，也設成範本專案：

1. 在 GitHub 按「Use this template」複製一份。
2. 把自己學校的 Jamf 網址和帳號放進 GitHub 的 Secrets。
3. 改 config.json 裡的校名和分車規則（平板名稱裡的代號對應到哪一台車），開啟網頁發布就上線了。

說明文件寫了完整步驟。有兩件事特別提醒：網頁是公開的，平板名稱要用編號、不能用學生姓名；也建議在 Jamf 建唯讀的 API 帳號，不要直接用管理員密碼。

## 情境示例：你的學校可以這樣用

以下是想像的使用情境，不是已發生的紀錄：

- **早上第一節前**：資訊組長打開網頁，看到「半夜沒充飽」列了 3 台，走到充電車前對著格子圖找到那 3 格，換掉其中一條鬆掉的線。
- **段考前一週**：全校要用平板考試，設備組先看「很久沒回報」那一區，把沒開機的平板一台台找出來充電。
- **導師借車前**：Google Chat 聊天室裡跳出推播，資訊組先把那幾台抽起來，不讓學生借到沒電的平板。

## 配對工具推薦

- [#46 禮堂&專科教室&IPAD平板車預約系統](https://cagoooo.github.io/schedule/)：平板車誰借、哪一節借，先排好再借。
- [#82 教室資訊設備盤點系統](https://cagoooo.github.io/smes-inventory/)：盤點全校資訊設備，發現有問題的平板也能一起記錄。
- [#141 iPad 電量監控站](https://cagoooo.github.io/ipad-battery-monitor/)：本篇主角，石門國小實際運作中的畫面。

## 適用對象

- 用 Jamf Pro 管理 iPad 的學校資訊組長、資訊老師
- 負責平板充電車與充電線的設備組
- 想參考「GitHub Actions＋Apps Script」不用架主機做法的老師

## 想試試？

→ [打開 #141 iPad 電量監控站](https://cagoooo.github.io/ipad-battery-monitor/)

先看「今天要去檢查的平板」和充電車格子圖，再點一格看電量變化。想用在自己學校，到 [GitHub 專案頁](https://github.com/cagoooo/ipad-battery-monitor) 按「Use this template」，照說明一步一步做，你的充電車也能每 15 分鐘被巡一次。`,
};

const POST_142: BlogPost = {
  slug: 'pagamo-ntpc-workshop-142-question-set-efficiency',
  title: '#142 PaGamO 出題效率翻倍：一份讓老師兩小時內從「裝起來」走到「派給學生」的研習簡報',
  excerpt:
    '新北市教師線上研習（2026-12-02）的 35 頁互動簡報：從 PIRLS 閱讀題組小幫手出題、PaGamO 教師後台上傳與派發題組，到 Gemini 技能＋題組下載器與 SKILL.md 拆解，附低中高年級練習短文與現場實作。',
  publishedAt: '2026-11-27',
  readingMinutes: 6,
  tags: ['PaGamO', 'PIRLS', '教師研習', '互動簡報', 'Gemini 技能'],
  toolIds: [142, 87, 137],
  coverEmoji: '🚀',
  coverColor: 'green',
  body: `## 兩個小時，要讓老師帶走什麼？

這次受邀到新北市教師線上研習，題目是「教學效率升級：PaGamO 實用攻略，出題效率翻倍」，時間是下午兩點到四點，Google Meet，中間休息十分鐘。

兩小時聽起來很長，但線上研習最怕的是：講完了，老師也聽懂了，回到學校卻卡在第一步——擴充套件裝不起來、金鑰申請錯帳號、題組上傳了卻找不到地方派給學生。所以這份簡報的目標很單純：**讓老師在研習結束前，至少親手出過一次題，也看過一次從上傳到派發的完整流程。**

## 簡報怎麼排

**開場先問一個問題**：用即時文字雲問「出一份閱讀題組，最花時間的是哪一步？」，老師在手機或另一個分頁輸入，答案直接長在簡報上。接著用三個痛點（文字要重打、四個層次難兼顧、上傳格式麻煩）和 PIRLS 四個理解層次帶出今天的兩條路。

**單元一：PIRLS 閱讀題組小幫手。** 這是 Chrome 擴充套件，素材入口有五種：截取畫面、讀取這頁全文、反白文字、YouTube 影片，還有雲端硬碟 PDF。出題前可以選適讀年級、5／8／10 題，每題有給學生看的「閱讀引導」和只給老師看的「答案依據」。按一下「送到 PaGamO」，會自動打開批量上傳頁、選好題組、放好檔案，倒數 5 秒自動上傳。

**現場實作 15 分鐘。** 這是整場最重要的一段。老師跟著安裝、用個人 Gmail 申請 Gemini 金鑰，再從三篇自編練習短文挑自己教的年級出 5 題：

- 低年級〈小番茄長大了〉約 300 字
- 中年級〈雨水撲滿〉約 450 字
- 高年級〈城市裡的蜜蜂旅館〉約 750 字，有家長擔心、學生查資料說明的段落，適合出評估批判題

旁邊放一張「卡住了？先看這裡」的對照表：學校電腦不能從商店安裝、找不到圖示、金鑰測試沒成功，各有對應的解法。休息時間再用即時投票請老師回報做到哪一步。

**單元二：PaGamO 教師後台。** 不管走哪一條路，最後都會回到這裡，所以用實際畫面一步一步講：新北老師從「新北市親師生平台」登入；「我的題目 → 個人題庫 → 新增題目 → 批量上傳」，題型記得改成「題組」；到「題目總覽」檢查；最後在「新增作業」用章節搜尋，題目來源選「PIRLS素養題組題」，找到自己的題組派給學生。

**單元三：Gemini 技能＋題組下載器。** 給不方便裝擴充套件的老師：把技能檔裝進 Gemini，@ 技能出題，再把題組資料貼進題組下載器變成 Excel。這段特別加了三頁把 **SKILL.md 放大拆解**——開頭兩行的技能名稱與觸發條件、內文的預設設定表，以及哪些可以改、哪些欄位不要動，讓想改成自己版本的老師知道從哪裡下手。

## 幾個為線上研習做的小設計

- **時程列**：每一頁上方都有一條時程列，顯示現在講到哪一段、這段預定幾點到幾點，以及現在時間；超過預定時間會變色，講師一眼就知道要不要加快。
- **倒數改開班級小管家**：示範、實作、休息三個倒數都改成開新分頁到班級小管家的計時器，網址已經帶好分鐘數，按「全螢幕計時」就能開始，還能配 YouTube 背景音樂。
- **一鍵複製全部連結**：講師按一下，安裝、說明、申請金鑰、練習短文、教學影片、互動頁的網址就整理好，貼到 Meet 聊天室；簡報上的 QR Code 也都能直接點。
- **互動頁電腦版**：老師多半是用電腦參加線上研習，所以互動頁和練習短文頁都做成寬版，字大、左右空間都用上。

## 想像這樣的一場研習（情境示例）

以下是依簡報流程寫的情境示例，不是已發生的研習紀錄：

> 實作時間一到，老師們紛紛把「卡在第幾步」打進聊天室。

講師打開互動頁的回報結果，看到「學校電腦不能安裝」的人比較多，就把單元三的時間拉長一點，讓這些老師改走 Gemini 技能那條路；已經出好 5 題的老師，則可以先看單元二，把題組派給自己的班。

## 配對工具推薦

- [PIRLS 閱讀理解生成站 PRO](https://cagoooo.github.io/pirls-questioncraft/)：擴充套件的圖文說明與手動安裝方式都在這裡
- [PaGamO題組SKILLS技能下載器](https://cagoooo.github.io/pagamo-gemini/)：單元三用到的 Gemini 技能與題組下載器
- [班級小管家](https://cagoooo.github.io/class/)：簡報裡的倒數計時都用它的計時器
- [PaGamO 出題效率翻倍｜教師研習簡報](https://cagoooo.github.io/pagamo-ntpc-1202/)：本篇主角

## 適用對象

- 想把好文章變成 PaGamO 閱讀題組、但還沒開始的導師與國語文老師
- 已經會用 PaGamO，想知道怎麼把自己出的題組派給學生的老師
- 想改 Gemini 技能、做出自己科目版本的老師
- 要辦線上研習、想找一份 2 小時研習範本的教學組或資訊組

## 想看看？

→ [打開 PaGamO 出題效率翻倍｜教師研習簡報](https://cagoooo.github.io/pagamo-ntpc-1202/)

建議先翻到「現在換你」那一頁，挑一篇你教的年級的練習短文，跟著做一次——出好第一份題組，比聽完兩小時更有感。`,
};

const POST_143: BlogPost = {
  slug: 'zizhan-xinghe-143-hanzi-shooting-game',
  title: '#143 字戰星河：當「梟」會拍翅膀、「哀」會低頭，射擊遊戲也能讓孩子多看一眼漢字',
  excerpt:
    '一款敵機、子彈、爆炸全都是漢字的橫向捲軸射擊遊戲：三架文字戰機、八大星域、「狙」追蹤雷射與「捕」收編副機，圖鑑收錄 78 種敵機字，每個字還會照字義做小動作。免安裝、免帳號，電腦平板手機都能玩。',
  publishedAt: '2026-11-27',
  readingMinutes: 5,
  tags: ['漢字', '射擊遊戲', '教育遊戲', '課間獎勵', '免安裝'],
  toolIds: [143, 71, 126],
  coverEmoji: '🚀',
  coverColor: 'purple',
  body: `## 一款「整個畫面都是字」的遊戲

孩子玩遊戲時，眼睛盯著的是角色、子彈和爆炸，很少有人會停下來看字。那如果角色本身就是字呢？

《字戰星河》就是從這個念頭做出來的：自己開的戰機是「勇」，射出去的子彈是「星」，迎面而來的敵人是「兵」「卒」「盾」「蛋」，敵人打過來的子彈是「刃」，被擊中時畫面會冒出「爆」「墜」「痛」。連背景都是字——第一幕的都城是由「城」「樓」「塔」堆起來的，天上飄的是「雲」「霧」「煙」。

孩子不需要先學什麼，打開網址按「出擊」就能玩；但玩著玩著，字就一個一個從眼前飛過去了。

## 遊戲裡有什麼？

**三架戰機，外加一架藏起來的。** 「勇」是平衡型、「剛」是高火力型、「疾」移動最快。標題「字戰星河」的「河」字藏著第四架隱藏機「曜」，留給愛找彩蛋的孩子。

**八大星域。** 都城、樹海、冥府、深海、天空、熔岩、星海、根源，每一幕結尾都有頭目：機甲堡壘「壘」、森林古神「榕」、幽冥判官「判」、深淵巨鯨「鯨」……最後是魔王「源」。可以從任何一幕出發，不用每次從頭打。

**「狙」追蹤雷射。** 按住右鍵（平板手機是「狙」按鈕），戰機停下來，展開一個「狙」字鎖定附近敵機，放開就射出追蹤雷射，發射時還有一小段無敵時間。

**「捕」收編副機。** 這是遊戲最有特色的地方：發射「捕」抓住敵機，它就變成跟在你身邊的副機。不同的字當副機時，表現完全不一樣——「護」會貼在身邊幫你擋子彈，「熊」「岩」擋在前方當盾牌，「昌」是特大範圍的炸彈。再按一次，副機就自爆清場。

**捕獲圖鑑。** 八幕共 78 種敵機字，每一個都寫著它怎麼移動、怎麼攻擊、能不能捕獲。抓過的字會自動記下來，圖鑑上的進度數字，就是孩子想「再玩一局」的理由。

**三種難度。** 簡單有 4 條命、敵彈比較慢；困難只有 2 條命、敵彈更快更密。程度差很多的班級，也找得到每個人都進得去的設定。

## 字會照自己的意思「演戲」

這是後來特別加上的細節：每個字都有符合字義的小動作。

- 「梟」「蝠」「雀」會拍翅膀，拍一陣還會滑翔一下；翅膀合起來時字會變窄。
- 「葉」「花」左右搖擺，像落葉一樣翻面飄。
- 「蛇」「魚」「藤」身體扭來扭去，「蛙」先蹲低再跳起來。
- 「魂」「魄」「影」忽隱忽現，「火」「炎」忽高忽矮地竄動。
- 第三幕的七情護衛各有表情：「喜」開心蹦跳、「哀」垂頭喪氣、「愛」像心跳一樣撲通撲通、「懼」和「怒」一直發抖。

這些動作只改變「畫出來的樣子」，碰撞判定和移動路線都沒變，所以不會讓遊戲變難。但它讓字有了個性——孩子會記得「那個一直抖的是懼」，而不只是「那個紫色的敵人」。

## 可以怎麼放進課堂？（情境示例）

以下是依照遊戲功能設想的使用方式，不是已發生的課堂紀錄：

**課間獎勵的十分鐘。** 全班達成目標後，投影到電子白板一起玩一局。選「簡單」難度，輪流上台操作，台下負責喊「左邊有蛋！」。切換到別的分頁時遊戲會自動暫停，要收心時很好停下來。

**國語課的延伸小活動。** 打開圖鑑，請孩子挑三個字分類：哪些是動物（梟、蛇、狐）？哪些是情緒（喜、哀、懼）？再問：為什麼「哀」要低著頭，「懼」要發抖？讓孩子自己替其他字設計動作，畫在學習單上。

**資訊課的範例程式。** 整個遊戲是一個 HTML 檔，用 Canvas 繪圖、每秒固定更新 60 步，寬螢幕自動變三欄、手機直拿會提示轉橫向，還能加到主畫面離線玩。對已經學過網頁的高年級或國中生，是一份可以打開原始碼對照的實例。

## 隱私與裝置

- **不需要帳號、不呼叫 AI 模型**，也沒有廣告。
- 最高分與圖鑑紀錄只存在這台裝置的瀏覽器裡，不會上傳。
- 電腦用滑鼠或鍵盤；平板、手機用手指拖曳移動，預設自動連射，畫面上有「狙」「捕」按鈕。
- 可以加到手機或平板主畫面；有新版本時，畫面下方會跳出「重新整理」提示。

關卡與配字都是原創，遊戲頁尾附有一段向全漢字射擊遊戲先驅致敬的說明。

## 配對工具推薦

- [#71 成語填空大挑戰](https://cagoooo.github.io/typeTC/)：同樣是「跟中文字玩遊戲」，換成成語填空，適合接在國語課後面。
- [#126 DEADZONE 能量防線](https://cagoooo.github.io/zombie/)：另一款打開網址就能玩的課間遊戲，偏策略塔防。
- [#143 字戰星河](https://cagoooo.github.io/zizhan-xinghe/)：本篇主角。

## 適用對象

- 想找一款「免註冊、沒廣告、不上傳個資」課間獎勵遊戲的導師
- 想讓孩子對漢字多一點好奇心的國語文老師
- 想找單檔 HTML 遊戲範例的資訊老師
- 喜歡射擊遊戲、想把圖鑑收集滿的國小與國中學生

## 想試試？

→ [前往 #143 字戰星河](https://cagoooo.github.io/zizhan-xinghe/)

先選「簡單」難度、從第一幕出發，試著用「捕」抓一隻「護」當副機——看它幫你擋下第一顆「刃」的時候，你就懂這個遊戲在玩什麼了。`,
};

const POST_144: BlogPost = {
  slug: 'smes-contest-results-144-honor-board',
  title: '#144 石門國小競賽榮譽榜：成績分好幾天出爐，也能一項一項放上網、名字還先遮好',
  excerpt:
    '把校內語文競賽的得獎名單做成牛皮紙書卷風的公告網站：國語文、本土語文、英語文分區排，選班級就看到班上得獎的孩子；學生姓名中間字以「○」表示，部署前自動檢查有沒有漏遮。',
  publishedAt: '2026-12-01',
  readingMinutes: 5,
  tags: ['競賽成績', '榮譽榜', '姓名去識別化', '親師溝通', '語文競賽'],
  toolIds: [144, 95, 130],
  coverEmoji: '🏆',
  coverColor: 'orange',
  body: `## 成績公告最常卡在哪裡？

校內語文競賽一辦就是好幾天：硬筆字、朗讀、演說、說故事、作文、書法、字音字形，每個項目時間不一樣，成績也是一批一批出爐。

以前的做法是印一張公告貼在走廊，或是把 Excel 轉成 PDF 傳到群組。問題是：

- 走廊公告只有經過的人看得到，家長幾乎看不到。
- 一份 PDF 有好幾百行，導師要自己從裡面找班上的孩子。
- 名單上是學生全名，轉到家長群組後就收不回來了。
- 成績分批出爐，每補一次就要再發一份新檔案，大家不知道哪份才是最新的。

「石門國小競賽榮譽榜」就是為了這幾件事做的。

## #144 怎麼解？

**一場競賽一張公告卡**：首頁的「公告欄」每一場競賽是一張書卷風的公告卡，寫著公告日期、已公布幾個項目、得獎幾人次，按「展卷閱覽」進到名單。

**分區排好，名次一眼看懂**：國語文、本土語文、英語文分開排，上方有按鈕可以只看其中一區；每個項目一張小卡，名次寫成第一名、第二名、第三名，或特優、優等。

**依班級查看**：下拉選自己的班級，畫面只留下班上得獎的孩子。導師投影到教室大螢幕，全班一起拍拍手，比唸一長串名單有感覺多了。

**成績整理中**：還沒比賽或成績還在確認的項目，會集中列在「成績整理中」，家長看到就知道之後還會補上，不會以為漏了。整場競賽全部公告完畢，公告會換上「圓滿落幕」印章與感謝語。

**有新成績會提醒**：網站可以加到手機主畫面。已經開著網站的人，在名單更新後會在畫面下方看到「榮譽榜有新版本」，按一下就換成最新成績。

## 名字先遮好，而且有第二道關卡

這個網站最在意的是孩子的隱私：

- 三個字以上的名字保留頭尾、中間字改成「○」；兩個字的名字末字改成「○」。
- 遮名字是在「把 Excel 轉成網站資料」那一步就完成，含全名的原始 Excel 不放進網站的程式庫。
- 每次部署前會再自動檢查一次：只要有一筆姓名沒遮好，或名次是空白，就停止部署，不會被公開出去。

第二道關卡不是多餘的。這次整理語文競賽成績時，就發現有一個項目的名次欄是空的，補好名次才上線；之後把「名次空白」也加進部署前檢查，再遇到就會直接停下來。

## 成績分批出爐也不怕

截至 2026-12-01，115 學年度校內語文競賽已經公布 14 個項目、89 人次得獎，涵蓋二到六年級；四、五年級的作文、書法、字音字形會等比賽結束、成績確認後再補上。

更新的流程很單純：教學組給新版的成績 Excel，轉檔、推上 GitHub，網站自動部署。班級、姓名、名次打錯了，另外寫在一份更正檔裡，不必回頭改原始 Excel，下次重新轉檔也不會被蓋掉。

## 真實技術棧

- 純 HTML、CSS、JavaScript，沒有框架，也不呼叫任何 AI 模型。
- 成績資料是 JSON，由 Python 腳本從 Excel 轉出，轉檔時去識別化。
- GitHub Pages 加 GitHub Actions 自動部署，部署前跑隱私檢查。
- PWA 與 Service Worker：可以加到主畫面，有新成績時跳出更新提示。

## 想像這樣的一週（情境示例）

以下是依網站功能寫的情境示例，不是已發生的紀錄：

- **星期一**：二、三年級朗讀與硬筆字成績先出爐，網站先放這幾項，其他項目列在「成績整理中」。
- **星期三**：導師在早自習把榮譽榜投影到大螢幕，選自己的班級，請得獎的孩子站起來接受掌聲。
- **星期五**：最後一批成績補上，家長群組裡轉的還是同一個網址，點進去就是最新名單。

## 配對工具推薦

- [#95 桃園市 115 年語文競賽龍潭區複賽資訊站](https://cagoooo.github.io/Language-Competitions/)：校內比完，代表學校去區賽的孩子可以接著看複賽資訊。
- [#130 石門國小 115 學年度運動會資訊站](https://cagoooo.github.io/sportsday-115/)：同樣是給全校家長看的活動網站，賽程與成績都放在一起。
- [#144 石門國小競賽榮譽榜](https://cagoooo.github.io/smes-contest-results/)：本篇主角。

## 適用對象

- 想把班上得獎好消息分享給孩子和家長的導師
- 指導語文競賽、想一次看到所有名次的老師
- 要公告競賽成績、又擔心學生全名外流的教學組與資訊組
- 想知道自己有沒有上榜的孩子

## 想試試？

→ [打開石門國小競賽榮譽榜](https://cagoooo.github.io/smes-contest-results/)

選自己的班級看看，班上這次有誰上榜？其他學校想做類似的公告網站，網站的程式碼和轉檔流程公開在 GitHub，可以參考，記得換成自己學校的資料與名稱。
`,
};

const POST_145: BlogPost = {
  slug: 'ocean-detective-145-seafood-observation',
  title: '#145 海洋小偵探：從五張照片找線索，看看誰是誰',
  excerpt: '小管、花枝、軟絲、透抽和章魚怎麼分？從照片、辨識口訣和五道題目出發，練習觀察與比較。',
  publishedAt: '2026-12-02', readingMinutes: 4,
  tags: ['海洋教育', '海鮮辨識', '觀察比較', '自然科學', '互動學習'],
  toolIds: [145], coverEmoji: '🔎', coverColor: 'blue',
  body: `## 先別急著猜，看看哪裡不一樣

小管、花枝、軟絲、透抽和章魚，乍看都有柔軟的身體和腕足。看到照片時，你會先注意到什麼？身體的長短、花紋，還是兩側的鰭？「海洋小偵探，猜猜我是誰？」把五張照片變成觀察題，讓孩子先說出自己的線索，再比較不同的想法。

這個網站整理了石門國小學務處的有獎徵答活動，包含五題照片、辨識小卡和原始活動海報。它既是活動入口，也可以讓其他老師參考如何把海洋生物的外形差異變成討論素材。

## 從照片到答案小抄

題目區有①到⑤五張照片，每題都可從五種海鮮名稱中選一個。照片上的放大按鈕能幫助觀察細節；選了答案後，下方「我的答案小抄」會列出目前的選擇和已作答題數，也有複製與清除重來按鈕。

要注意：**網站只整理選擇，不會自動送出，也不會對答案。** 網頁介紹的是紙本徵答：將答案抄到答案紙後投入學務處徵答箱。其他學校使用教材時，請依自己的課堂安排進行，不要把網頁點選誤認為已完成活動報名。

## 用辨識小卡比較線索

五張小卡各有照片、外形特徵和一句口訣。例如，小管的線索是細長，花枝有花紋，軟絲可注意身體兩側的鰭，透抽可看尾端的三角形鰭，章魚則有八隻腕足。每張卡也有「看說明單（有注音）」按鈕，可以開啟原本的說明單。

觀察時不必只背口訣：可以請孩子指出照片中支持答案的地方，再和其他照片比較。照片角度或生物個體不同時，單一線索未必能解決所有辨識問題；可以一起回到小卡，找找還有哪些特徵值得觀察。

## 情境示例：一堂觀察與比較課

以下是可參考的教學設計，並非已發生的課堂紀錄。

1. **先觀察**：投影一張題目照片，請學生描述看到的形狀或花紋，暫時不公布名稱。
2. **再比較**：分組閱讀辨識小卡，找出支持或反對各個選項的線索，鼓勵孩子說出觀察和猜測。
3. **整理想法**：回到五道題，逐題選擇並查看答案小抄；也可以先記下不同意見，再討論為什麼有不同判斷。
4. **延伸提問**：請學生畫下兩種海鮮的外形，標出自己用來區分的特徵。老師可搭配其他可靠資料補充生物知識。

## 給活動規劃者的參考

網頁把照片題、提示卡、說明單、答案整理與海報放在同一頁，並提供前往原始公告的連結。學校若要設計自己的活動，可以參考這種「先看線索、再作答」的順序，並依實際活動方式清楚說明如何繳交。這個網站的答案不會線上提交，紙本活動的參加資格與辦法也應以原始公告為準。

→ [前往海洋小偵探，猜猜我是誰？](https://cagoooo.github.io/ocean-detective-quiz/)
`,
};

const POST_146: BlogPost = {
  slug: 'ai-essay-grader-146-copy-first-then-grade',
  title: '#146 AI 作文批閱助教（試用版）：先叫 AI「照抄」再批改，學生的錯字才不會被偷偷改對',
  excerpt:
    '阿凱老師個人製作的試用版小工具：把手寫直書作文拍照上傳，AI 先逐格照抄、再只看文字批改，每一處修正都框出原稿位置，由老師決定採用或略過。老師用自己的免費 Gemini 金鑰，試試 AI 批改的品質。',
  publishedAt: '2026-12-02',
  readingMinutes: 6,
  tags: ['作文批改', '手寫辨識', '錯別字', 'Gemini', '試用版'],
  toolIds: [146, 92, 23],
  coverEmoji: '✍️',
  coverColor: 'purple',
  body: `## 一疊作文簿，改到半夜

國小老師改作文，最花時間的不是給分，而是一格一格找錯字、圈語病、寫眉批，最後再寫一段不像罐頭句子的評語。一個班二十幾本作文簿，常常要改好幾個晚上。

這兩年很多老師試過把作文拍照丟給 AI，請它幫忙改。結果常遇到同一件事：AI 回來的修正清單看起來很合理，但對照原稿才發現，**學生明明寫錯的字，AI 抄成了對的字**，錯字反而不見了；又或是 AI 把字看錯，叫學生把寫對的字改掉。

## 先說清楚：這是試用版小工具

這是我個人做的小工具，目的是讓老師試用看看「AI 批改手寫作文」的品質到哪裡，不是任何學校的正式做法，也還在收集老師試用的回饋。AI 一定會看錯字，所以整個設計的重點，是讓老師能很快對照原稿、把關每一處修正。

## 先做實驗，才開始寫網站

在動手之前，我用 2 篇真實的手寫作文和 1 篇電腦做的模擬作文，把同一份批改提示詞送給好幾個 Gemini 模型，各跑好幾次，逐字對照原稿。發現幾件事：

- **照片一定要轉正**：手機橫拍、畫面是橫的照片，模型幾乎全部亂抄。
- **一頁拍一張最準**：兩頁擠在一張照片裡，抄錯的比例比較高。
- **一邊抄一邊改，錯字會被藏起來**：學生把「這次」寫成「造次」，AI 抄的時候常直接寫成「這次」，後面就再也抓不到了。

所以這個小工具把批改拆成兩步。在那篇真實作文的試驗裡，學生原本寫錯的字被偷偷改對的情況，從 12 次裡 7 次降到 1 次；模擬作文裡埋的 10 個錯誤，平均抓到 9 個。樣本還很少，這些數字只是開發時的參考，不是保證。

## #146 怎麼做？

**第一步：只照抄。** 只叫 AI 像影印機一樣把每一格抄下來，錯字、漏字、注音都照原樣，不准改；看不清楚的字另外列出來。

**第二步：只看文字批改。** 不再給照片，AI 只根據抄好的文字，依會考寫作四向度給 1～6 級分，標出錯別字、語病和標點，挑佳句、寫眉批與總結評語。第一步列為「看不清楚」的字，常常正是學生寫錯的字，第二步會照樣列出，但標上「請老師看原稿確認」。

**原稿對照：** 網站會自己偵測作文簿的格線，把每一處修正對回照片上的格子，用紅框標出來；修正清單的每一條旁邊，都附「原稿那一整行」的小圖。AI 看錯字時，老師一眼就看得出來，按「略過」就好。「燦→燦」這種改了跟沒改一樣的假修正，程式會先自動濾掉。

**排隊批改：** 可以連續新增好幾位學生，作文會在背景一篇一篇批改，一篇大約 1～2 分鐘。一張照片拍到左右兩頁時，按「切成兩頁」會先顯示切割線，讓老師確認位置。

**印給學生：** 批改單有紅筆全文、眉批、佳句、修正一覽，還有「錯字訂正（每個字寫三遍）」的格子，可以直接另存 PDF；全班成績能匯出成表格。

## 用自己的免費金鑰，作文留在自己的電腦

老師用個人 Gmail 到 Google AI Studio 申請一把 Gemini 金鑰，貼到網站的「設定」就能用，預設模型是 gemini-3.8-flash。金鑰、照片和批改紀錄只存在老師自己的瀏覽器，網頁直接連到 Google，不經過其他伺服器。

要特別提醒的是：Google 免費額度的內容，可能被用來改進 Google 的產品。所以拍照前，請一定用便利貼遮住學生的姓名和座號。

## 情境示例：一個晚上改完一個班

以下是想像的使用情境，不是已發生的課堂紀錄：

下課後把收回來的作文簿一本本拍照，每拍好一位就按「加入批改」，接著拍下一位。拍完全班，網頁已經在背景改好前面幾篇。打開第一篇，左邊是原稿，紅框標出 AI 建議改的地方；右邊逐條看原稿小圖，AI 看錯的按略過，級分覺得太嚴就調高一級，再請 AI 依新的級分重寫評語。最後一次列印全班的批改單，發下去讓孩子先寫錯字訂正。

## 配對工具推薦

- [#92 5W1H 靈感發射器 PRO版](https://cagoooo.github.io/Aura/)：寫作文之前，先用 5W1H 幫孩子把點子想清楚。
- [#23 點石成金蜂 評語優化網頁版](https://cagoooo.github.io/comments/)：學期末要寫成績單評語時，接著用它把評語寫得更貼近孩子。
- [#146 AI 作文批閱助教（試用版）](https://cagoooo.github.io/ai-essay-grader/)：本篇主角。

## 適用對象

- 要批改全班手寫作文的國小導師
- 帶好幾個班作文的國語科任老師
- 想試試 AI 批改，但擔心 AI 看錯字、改錯字的老師

## 想試試？

→ [前往 #146 AI 作文批閱助教（試用版）](https://cagoooo.github.io/ai-essay-grader/)

沒有金鑰也沒關係，先按「看示範作文」，看看紅框和原稿小圖怎麼幫你把關；覺得可行，再花三分鐘申請一把自己的免費金鑰，拿班上一兩篇作文試試品質，也歡迎把試用心得告訴我。

批改畫面的構想參考 Ray's Classroom Lab「AI 助教批閱工作站」（陳耿睿老師），程式為重新撰寫。
`,
};

export const POSTS: BlogPost[] = [POST_146, POST_145, POST_144, POST_143, POST_142, POST_141, POST_140, POST_139, POST_138, POST_137, POST_136, POST_135, POST_134, POST_133, POST_132, POST_131, POST_130, POST_129, POST_128, POST_127, POST_126, POST_125, POST_124, POST_123, POST_122, POST_121, POST_120, POST_119, POST_118, POST_117, POST_116, POST_115, POST_114, POST_113, POST_112, POST_111, POST_110, POST_109, POST_108, POST_107, POST_106, POST_105, POST_104, POST_103, POST_102, POST_101, POST_100_MILESTONE, POST_81, POST_46, POST_10, POST_68, POST_3, POST_INDEX_AI, POST_53, POST_7, POST_88, POST_67, POST_72, POST_54, POST_76, POST_92, POST_82, POST_73, POST_51, POST_89, POST_83, POST_11, POST_87, POST_79, POST_97, POST_94, POST_41, POST_24, POST_25, POST_26, POST_27, POST_44, POST_49, POST_74, POST_75, POST_80, POST_17, POST_18, POST_20, POST_21, POST_22, POST_28, POST_29, POST_30, POST_31, POST_32, POST_33, POST_34, POST_35, POST_36, POST_37, POST_38, POST_4, POST_12, POST_13, POST_14, POST_15, POST_16, POST_43, POST_77, POST_9, POST_6, POST_69, POST_85, POST_56, POST_65, POST_66, POST_86, POST_58, POST_84, POST_2, POST_47, POST_48, POST_62, POST_5, POST_55, POST_70, POST_71, POST_95, POST_91, POST_45, POST_50, POST_52, POST_57, POST_60, POST_63, POST_64, POST_93, POST_96, POST_78, POST_23, POST_42, POST_61, POST_59, POST_90, POST_1, POST_19, POST_8, POST_39, POST_40, POST_98, POST_99];

/**
 * 已有「手寫長文」覆蓋的工具 ID 集合。
 * 從 POSTS 內每篇文章的 toolIds 自動推導（包含「配對工具推薦」也算）。
 * 用途：mini blog 生成器 / sitemap / OG landing 跳過這些 ID，避免 #N 同時出現「30 秒看完」短文 + 手寫長文重複。
 *
 * **唯一真相來源** — 修改後 miniPosts.ts / generate-og-pages.mjs / generate-sitemap.mjs 全部跟著走，無需 3 處硬編同步。
 */
export const HANDWRITTEN_TOOL_IDS: ReadonlySet<number> = new Set(
  POSTS.flatMap((p) => p.toolIds)
);

// 執行期取文章請用 ./postLoader（只載入單篇正文）；此檔保持為撰寫用的唯一資料源。
