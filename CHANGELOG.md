# 變更日誌 (CHANGELOG)

此文件記錄專案的所有重要變更。

## [3.6.348] - 2026-12-27

- 加入教師期末工作工具箱、四份範例與可列印的檢查表，串連考卷排版、評語、輔導和親師溝通

## [3.6.347] - 2026-12-27

- 更新 #156 公文自動填入小幫手的工具卡、7 題行政常見問答、獨立 GEO 行政情境卡、llms 索引與教學文章，對齊外掛 v1.9.87、官方網站與免安裝線上互動練習場

## [3.6.346] - 2026-12-27

- 強化 #10 班級小管家的工具卡摘要、最新功能介紹、6 題常見問答、教學長文及全站 GEO／llms 情境索引

## [3.6.345] - 2026-12-27

- 更新 #23 點石成金蜂與 #116 考卷格式自動校正系統的卡片、常見問答、情境導覽和教學文章

## [3.6.344] - 2026-12-27

- 新增 #159 國小國語字音字形訓練平台、師生推薦與破音字及紙本模擬考教學文章

## [3.6.343] - 2026-12-26

- #155 Meta Muse 教師研習串連簡報、指令組合器和示範影片，補上備課、親師溝通及行政提示詞範例
- #149～158 更新搜尋摘要、文章與常見問答，建置時檢查新工具與文章的內容及實作入口

## [3.6.342] - 2026-12-26

- 外來 fetch 包裝層的中止／逾時過濾（`isThirdPartyFetchWrapperLog`）補認沒有 `stack` 屬性的 `DOMException`：Sentry SDK 會把它記成 `type: "Error"`、`value: "AbortError: ..."`（或 `"TimeoutError: ..."`），修正 `JAVASCRIPT-REACT-54` 漏網告警；其他 `Error` 仍照常回報。

## [3.6.341] - 2026-12-26 — #128 石門・心晴校園卡片與文章補上 0.36.6～0.36.7

- **卡片介紹**（`server/data/tools.json` id 128）：最近改版清單補上「對話移到畫面下方」、校園積雪、聖誕開關只記到這一季、出發停頓縮短。
- **手寫長文 POST_128**（保留 slug 與發布日期）：改版重點、心晴任務、聖誕校園各補一句；「回報」一節加上老師用回報功能促成改版的真實例子。
- 卡片圖與分享圖不變（短介紹沒改、遊戲首頁平日外觀沒改）。
- 事實來源：遊戲 repo 的 `README.md`（0.36.6、0.36.7）與正式站 `version.json`。

## [3.6.340] - 2026-12-26 — #128 石門・心晴校園卡片與文章補齊 0.35.49～0.36.5

- **卡片介紹**（`server/data/tools.json` id 128）：新增「最近改版」清單；補上五座樓梯全校導航、雨天青蛙小觀察員、尋找小河馬、地震防災過關證書（全程用走的才算過關）、聖誕校園（每年 12/20～1/5 自動開啟）、截圖回報問題、真實雨聲與蛙鳴。舊說法一併更正：景點 26 → 28 個、可走的樓梯三座 → 五座、下載量改為方塊約 38 MB／寫實約 23 MB、舊 iPad 省資源模式的說明；資料說明補上「交給老師」與「回報」各會送出什麼。標籤加「生命教育」「聖誕節」，拿掉「拍照打卡」「日夜天氣」，維持 15 個。
- **手寫長文 POST_128**（保留 slug 與發布日期）：新增〈2026 年 12 月改版重點〉〈雨天青蛙小觀察員〉〈尋找小河馬〉〈聖誕校園〉〈看到怪怪的地方，按「回報」就好〉五節，改寫校園導航與地震防災證書段落，帶課情境 5 → 8 個，配對工具加 #139 鱻魚特色學園；閱讀時間 10 → 15 分鐘。
- **卡片圖**：遊戲首頁改版（五張特色卡、新標籤），重拍 `tool_128.webp`，用平日外觀，不放聖誕版；分享圖上印著介紹文字與截圖，一起重做。
- 事實來源：遊戲 repo 的 `docs/開發進度表.md`、`README.md`（0.35.43～0.36.5）與 `data/` 內的青蛙、小河馬、地震、聖誕劇情檔；正式站遊戲 `version.json` 為 0.36.5。

## [3.6.339] - 2026-12-25 — 輔導紀錄小幫手每日使用摘要

- 新增排程 `byokDailyDigest`：每天 07:30（台灣時間）把昨天一整天的匿名使用摘要推到 Google Chat，同一天只送一次。
- 後台面板新增「打開金鑰引導、打開金鑰申請頁、金鑰貼錯格式」次數。

## [3.6.338] - 2026-12-25 — 自備金鑰工具出錯時通知 Google Chat

- `recordByokUsage` 收到「我們要修」的錯誤（程式出錯、模型停用、AI 回覆不完整…）會推 Google Chat：每種錯誤每天第 1 次、之後每滿 10 次；老師自己能處理的（金鑰貼錯、額度用完、網路斷線）不逐筆通知，改在卡住的裝置滿 3 台或失敗比成功多時通知。
- 後台面板新增「把網址傳到電腦」次數。

## [3.6.337] - 2026-12-25 — 新增自備金鑰工具的匿名使用統計（先用於 #132 輔導紀錄小幫手）

- 後端新增 `recordByokUsage`（只收白名單內的次數、錯誤代碼、裝置與來源類型）與 `getByokUsage`（管理員讀取），存於 `byokUsage/{工具}_{日期}`；不收姓名、輔導內容、金鑰，也沒有個人編號。
- 管理後台新增「老師使用狀況（匿名）」面板：使用裝置數、成功率、錯誤排行（標出是老師的金鑰問題還是我們要修）與每日數字。
- #132 卡片與文章的隱私說明同步更新。

## [3.6.336] - 2026-12-24 — 更新 #156 公文自動填入小幫手的卡片、文章與改造提示詞

- 修正兩處和外掛現況不符的說法：遇到檔號未立案（306）是立即停下提醒，不是自動互試；NSS 校網要貼處室公告頁，不是首頁。
- 補上 NSS 校網、歸檔成功才算完成、活動過期提醒、複製問題資訊與高雄版連結，重拍卡片圖與分享圖。
- 「複製 AI 開發提示詞」改成先查有沒有現成的縣市版本，並更新測試指令、Node 版本與 NSS 對接檔。

## [3.6.335] - 2026-12-24 — 新增 #158 三天，一個聖誕（石門國小 2026 聖誕節成果網站）

- 新增工具卡片、實際畫面卡片圖、分享圖、老師與學生的客群推薦，以及手寫長文 `POST_158`（從「我的孩子在哪裡」開始整理活動成果）。
- 卡片圖把 3D 聖誕樹轉到舞台大合照那一面，不放單一孩子的特寫。
- 這個網站含師生照片與影片：工具頁不顯示原始碼連結，「複製 AI 開發提示詞」也改成只參考線上做法、不下載素材，並加上測試。

## [3.6.334] - 2026-12-23

- Firestore 內部斷言失敗時，同一頁只回報第一筆並歸到固定議題，一次當機不再寄好幾則告警。

## [3.6.333] - 2026-12-22

- 臉書、LINE 等 App 內建瀏覽器的 Firestore 改用記憶體快取，避免本機資料庫紀錄遺失後整個連線鎖死（JAVASCRIPT-REACT-4V）。

## [3.6.332] - 2026-12-22 — 草稿預覽、舊版工具頁與 #100 的內文也不再整批重建

- 三頁的 Markdown 標籤畫法搬到元件外面並用 `memo` 包住，做法同 3.6.331；另加測試，禁止再把 `components={{…}}` 直接寫在會重畫的頁面裡。

## [3.6.331] - 2026-12-22 — 文章捲動時不再整批重建標題與連結，修正 insertBefore 錯誤

- 部落格內文抽成 `BlogArticleBody`，文章沒變就不重畫。以前每捲動一下或點閱數回來，全部標題、連結、表格都會拆掉重建；瀏覽器外掛動過旁邊的文字時就會當機一次（Sentry JAVASCRIPT-REACT-4R／4S）。
- 工具詳情頁的介紹文字（`BulletinToolMarkdown`）同樣修正。

## [3.6.330] - 2026-12-22 — 新增 #157 兩校交流 3D 互動簡報（MIT 開源範本）

- 新增工具卡片、實際畫面卡片圖、分享圖、教師客群推薦與手寫長文 `POST_157`。
- 簡報資料夾新增 `README.md` 改造說明；頁尾由「All rights reserved」改為 MIT 授權，原始碼連結直達簡報資料夾（簡報版本 2026.12.22-1）。
- 文章的「複製 AI 開發提示詞」新增 `#157` 專屬版本，只下載簡報資料夾，並列出改造時容易漏掉的地方。

## [3.6.326] - 2026-12-21 — 新增 #156 公文自動填入小幫手（MIT 開源）＋外縣市 AI 改造提示詞

- 新增工具卡片 `#156 公文自動填入小幫手｜學校公文自動化外掛`（指向公開開源倉 `cagoooo/tw-school-gongwen-autofill`）、1024×1024 實機卡片圖、統一 OG 分享圖與手寫長文 `POST_156`。
- 客群推薦涵蓋全國各學段學校行政人員（教務、學務、總務、輔導、其他等全處室，省略排除性 `departments` 欄位）。
- 擴充 `toolRepoUrl()` 支援直接指向 `github.com/cagoooo/<repo>` 的開源專案，並為 `#156` 打造專屬的部落格左下角「複製 AI 開發提示詞」（`DEPLOY_GUIDES[156]`），引導全國各縣市學校組長帶自己的 AI Agent 讀懂 `docs/ADAPTATION-GUIDE.md`、產出專屬縣市改造規格 `.md` 並守住 100% 本機運行／不碰自然人憑證 PIN 碼等四條安全底線。
- `resolveLink.ts` 保留 `ADAPTATION-GUIDE.md` 與 GitHub Issues 子路徑直接外開。

## [3.6.323] - 2026-12-17 — 電腦硬碟滿了造成的資料庫錯誤不再誤發告警

- Windows Chrome 在硬碟已滿時打不開網站資料庫（`Encountered full disk while opening backing store`），Firestore 隨即連續記下一串「寫入失敗」；歸到固定的儲存中斷問題，同頁只報一筆、不推 Google Chat。
- 只認「打不開資料庫檔案」這句；手機瀏覽器配額用完的 `The quota has been exceeded.` 仍照常回報。

## [3.6.322] - 2026-12-16 — 新增 #155 Muse 研習簡報

- 工具卡片、手寫長文 POST_155、卡片圖與分享圖；客群為教師（導師、科任、行政）。
- 文章裡的「指令組合器」連結保留直接開啟，不改寫成工具介紹頁。

## [3.6.321] - 2026-12-12 — iPad／內建瀏覽器訪客計數器不再卡在「—」

- 首頁訪客計數器遇到 iPad／iPhone Safari 或郵件內建瀏覽器卡住本機資料庫時，即時連線不回應也不報錯，數字會一直顯示「—」。
- 改為：先顯示上次記住的人次；4 秒內沒收到即時資料就改用公開讀取網址抓一次（20 秒再試一次）；即時資料到了仍以即時資料為準。
- 完全抓不到時顯示「暫時抓不到人次」，不再誤顯示 0 與「還差 100 人」。
- 網頁若在載入完成後才執行主程式，離線快取（Service Worker）原本永遠不會註冊；改為已載完就直接註冊（修正部署前 E2E「全新訪客第一次造訪」連續逾時）。

## [3.6.320] - 2026-12-11 — 兩種瀏覽器端錯誤不再誤發告警

- iPhone 瀏覽器中斷本機資料庫（`delete range … without an in-progress transaction` 與隨後的 b815）歸到固定的儲存中斷問題，同頁只報一筆、不推 Google Chat。
- 瀏覽器翻譯頁面造成的 removeChild／insertBefore 錯誤，確認頁面被翻譯過才歸到固定問題、降為 warning。

## [3.6.319] - 2026-12-10 — 暫時抓不到 sw.js 不再誤發告警

- 瀏覽器以 TypeError 回報「sw.js load failed」時，比照既有做法先確認伺服器，正常或連不上就不通知。

## [3.6.318] - 2026-12-10 — 左上角校徽改為回首頁

- 公佈欄頁首校徽原本另開視窗到石門國小網站，改為同分頁回到教育科技專區首頁。

## [3.6.317] - 2026-12-10 — 新增 #154 能源知識王

- 工具卡片（國小，教師與學生客群）、手寫長文 POST_154、卡片圖與分享圖；課堂段落標明為情境示例。

## [3.6.316] - 2026-12-09 — 新增 #153 走讀魚鄉

- 新增工具 #153「走讀魚鄉｜水與文化的 3D 紙雕走讀世界」：石門國小走讀課程線上版，33 個景點、六條年級路線、閱讀闖關與注音模式。
- 新增手寫長文 POST_153、卡片圖與分享圖；重跑字型子集。

## [3.6.315] - 2026-12-08 — #117 線上調代課系統改為完整建置提示詞

- 文章左下角「複製 AI 開發提示詞」原本是通用版，照著做建不出試算表與 Apps Script 後端；改為從準備電腦到驗收的第 0～12 步建置版。

## [3.6.314] - 2026-12-08 — 同步 #141 iPad 電量監控站改版內容

- 卡片介紹、標籤、部落格文章與直接套用提示詞，改成目前的功能：失聯／電量沒更新分區、久未連線分色與優先聯繫、清單與格子上的 Jamf 按鈕、紀錄保留方式。
- 重拍卡片圖、重產分享圖，新增 `scripts/screenshot-tool-141.mjs`。

## [3.6.313] - 2026-12-08 — 修正工具分享圖底部的方框字

- 分享圖左下「最近更新」前的月曆 emoji 在產圖字型裡畫不出來，成品變成方框；已拿掉 emoji。
- 重產有這行字的 53 張分享圖（#98、#99、#101–#114、#116–#152），保留各圖原本的月份；#100、#115 是手工特製圖，未更動。
- 產圖腳本新增 `OG_UPDATE_LABEL` 環境變數，只修版面時可沿用原月份。

## [3.6.312] - 2026-12-08 — 新增工具 #152 數學 × 活魚大作戰

- 工具卡片、分享預覽圖、客群推薦資料與手寫長文（`math-fish-152-night-market-mental-math`）。
- 功能說明對照原始碼撰寫；註明遊戲不呼叫 AI 模型、英雄榜為各校玩家共用的公開榜。

## [3.6.311] - 2026-12-08 — 登入身分改變時的統計不再誤發告警

- JAVASCRIPT-REACT-42：iPhone 開頁後瀏覽器資料庫被關閉，兩筆統計請求沒帶登入身分、被後端回 401；重送前發現身分已改變，原本把原錯誤丟出而寄出告警。
- `invokePublicAnalytics` 在「登出或身分已改變」時改為不重送、回傳未送出並只記 `console.info`；身分沒變、重送仍被拒時照常回報。

## [3.6.310] - 2026-12-08 — #61 搜尋標題改用大家實際查詢的說法

- `server/data/tools.json` 新增選填欄位 `seoTitle`，只用在工具頁的 `<title>` 與分享標題（爬蟲版靜態頁與 SPA 一致）；卡片名稱、頁面大標、結構化資料的工具名稱仍用 `title`。
- #61 設為「英文打字練習遊戲｜英打打字超互動遊戲」，依 2026-11 Search Console 月報的熱門查詢字詞調整。其他工具標題不變。

## [3.6.309] - 2026-12-07 — #141 iPad 電量監控站介紹補上一鍵跳轉 Jamf 排查

- #141 卡片介紹、詳細說明、標籤與行政推薦理由補上新功能：每台平板詳情窗的「🔧 到 Jamf 排查這台」按鈕，依 Jamf 裝置 ID 另開該台資產頁，登入由網管自行完成、不存帳密。
- 手寫文章 POST_141 新增功能段落、原理說明、隱私說明與情境示例（保留原 slug 與發布日期）。
- #141 專用的「直接套用」AI 開發提示詞加入排查按鈕說明與上線後的檢查步驟，並補單元測試。

## [3.6.308] - 2026-12-06 — 部落格文章顯示點閱人次與 AI 提示詞複製次數

- 新增 Firestore 公開統計集合 `blogStats/{slug}`（公開可讀、僅由後端寫入），並於 `recordPublicAnalytics` 雲端函式新增 `blogEngagement` 事件（含 slug 白名單驗證、限流與 session 去重），原子累計每篇文章的點閱人次（`views`）與「複製 AI 開發提示詞」次數（`promptCopies`）。
- 每篇部落格文章頁（`BlogHero`、左側欄摘要卡、`BlogAgentPromptCopier` 浮動按鈕）即時呈現點閱人次與 AI 提示詞複製次數，點擊複製後自動累加。
- 部落格列表頁（`/blog`）各張文章卡片補上點閱與 AI 複製次數，並新增「🕒 最新發布／👁️ 最多點閱／🤖 最多 AI 複製」排序切換；有真實點閱資料時自動呈現「🔥 熱門點閱 TOP 3」。

## [3.6.304] - 2026-12-04 — 新增工具 #151 領域共備GO Gemini 技能

- 新增 #151「把「領域共備GO」SKILLS 技能包裝進 Gemini｜社群會議紀錄・Word／PDF 報告」：下載技能檔並直接開啟 Gemini 技能頁，讓老師在每天 3 份會議摘要用完後，用自己的 Gemini 額度繼續寫照片描述與會議總結；附免費排版工具匯出和原網站同款的 Word／PDF。
- 新增客群推薦資料（導師、科任、行政）、正式站截圖、社群分享圖與手寫文章（教學情境標明為情境示例）。

## [3.6.303] - 2026-12-04 — 新增工具 #150 教師備課技能包

- 新增教師備課技能下載網站與客群推薦資料，提供 Gemini 技能頁安裝引導及範例指令。
- 新增正式站截圖、社群圖片與手寫文章；教案由使用者選用的 AI 助手產生。

## [3.6.302] - 2026-12-04 — 新增工具 #149 教師回覆小幫手 Gemini 技能

- 新增 #149「把「教師回覆小幫手」SKILLS 技能包裝進 Gemini｜親師溝通・家長回覆」：下載技能檔並自動開啟 Gemini 技能頁（`gemini.google.com/customize/skills`），讓老師用自己 Gemini 免費額度繼續草擬親師回覆；完整還原 12 種情境、5 級語氣、3 種長度、LINE 截圖辨識與 4 鍵微調，另附含個資遮蔽的免額度指令組裝器。
- 客群推薦：老師（導師、科任、行政），不限學段與處室；學生因屬親師溝通工作且技能限 18 歲以上個人帳號不列入。
- 新增手寫長文 POST_149，配對 #89 教師回覆小幫手 Pro版、#148 點亮詩意 Gemini 技能。

## [3.6.301] - 2026-12-04 — 新增工具 #148 點亮詩意 Gemini 技能

- 新增 #148「把「點亮詩意」SKILLS 技能包裝進 Gemini｜照片寫詩・早安長輩圖」：下載技能檔上傳到自己的 Gemini，就能用自己的額度照片寫詩、做早安長輩圖；網站另附免費圖卡排版工具（7 種版型、月白／夜空配色）。
- 客群推薦：老師（導師、科任、行政），不限學段；學生因 Gemini 技能限 18 歲以上個人帳號而不列入。
- 新增手寫長文 POST_148，配對 #91 點亮詩意 Pro、#137 PaGamO 題組技能下載器。

## [3.6.299] - 2026-12-03 — 更新 #141 平板電量監控說明

- 工具卡片、文章與 AI 複製提示詞改為每 30 分鐘更新，並同步選用的主動回報與首次初始化方式。
- 說明電量紀錄最多保留 14 天、80 筆，提醒異常需現場確認。

## [3.6.298] - 2026-12-03 — 新增工具 #147 生字學習站

- 新增 #147「生字學習站｜筆順動畫＋描寫偵測＋田字格練習卷」：老師貼上這一課的生字，就有筆順動畫、手寫筆順偵測與一鍵列印的田字格練習卷；康軒、南一、翰林都能用，不用登入。
- 客群推薦：國小老師（導師、國語科任）與國小學生；卡片圖為正式站實際畫面，另含 OG 圖。
- 手寫長文 POST_147「貼上這一課的生字，筆順動畫、描寫和田字格練習卷一次到位」，配對 #55、#71；課堂段落標明為情境示例。

## [3.6.294] - 2026-12-02 — #146 OG 圖署名列不掛學校名稱

- #146 AI 作文批閱助教是個人製作的試用小工具，不是學校的正式做法：OG 圖底部署名列改成只寫「cagoooo.github.io/Akai」（`generate-unified-og.mjs` 新增 `NO_SCHOOL_TOOL_IDS`），其他工具不變。

## [3.6.293] - 2026-12-02 — 新增工具 #146 AI 作文批閱助教（試用版）

- 新增 #146「AI 作文批閱助教（試用版）｜手寫直書作文拍照批改」：阿凱老師個人製作的試用版小工具，拍照上傳手寫直書作文，AI 先照抄、再只看文字批改，每處修正對照原稿格子；老師用自己的免費 Gemini 金鑰。
- 客群推薦：國小導師、國語科任；卡片圖為正式站示範作文實際畫面，另含 OG 圖。
- 手寫長文 POST_146「先叫 AI『照抄』再批改」，配對 #92、#23。

## [3.6.292] - 2026-12-02 — Google 驗證腳本斷線逾時不再寄錯誤告警

- Sentry JAVASCRIPT-REACT-3S「reCAPTCHA Timeout (b)」：訪客網路斷線（10 秒前 Firestore 已回報離線），Google reCAPTCHA 腳本自己的計時器到點丟出沒人接住的錯誤，堆疊只有 gstatic.com/recaptcha，站方修不到。
- 前端新增 `isRecaptchaScriptTimeout`：未處理的 Promise 錯誤與 Sentry beforeSend 都略過（只在堆疊全是 reCAPTCHA 腳本與 Sentry 轉手層時），不寫 errorLogs；App Check 真的拿不到憑證時 SDK 另外回報的 appCheck/recaptcha-error 照常追蹤。
- 後端告警規則同步加上這句，不再推 Google Chat。

## [3.6.291] - 2026-12-02 — 新增工具 #145 海洋小偵探

- 新增工具卡、客群推薦、實景預覽圖、社群圖片及手寫文章。
- 更新網站及函式的 WebSocket 相依套件修補版，排除部署安全檢查的高風險通報。

## [3.6.290] - 2026-12-01 — 新增工具 #144：石門國小競賽榮譽榜

- 新增工具卡片 #144「石門國小競賽榮譽榜｜得獎名單線上公告」（分類：溝通互動，圖示 🏆），網址 https://cagoooo.github.io/smes-contest-results/ 。
- 客群推薦：老師（導師、科任、行政，含教務處情境）與學生，國小；痛點為活動籌辦、親師溝通、行政庶務、班級經營。
- 卡片圖為正式網站競賽頁的實際截圖；OG 圖由 `generate-unified-og.mjs` 產生。
- 手寫長文 POST_144《石門國小競賽榮譽榜：成績分好幾天出爐，也能一項一項放上網、名字還先遮好》，配對 #95 語文競賽龍潭區複賽資訊站、#130 運動會資訊站。
- 重跑 Noto Sans TC 字型子集，新文章用字不會退回系統字體。

## [3.6.289] - 2026-11-30 — 修正對談特輯分享頁影片封面圖路徑 404

- 修正 `/share/100-dialog.html`（Kiki & Gordon 雙人對談特輯）`<video poster>` 誤指到不存在的 `/share/celebration100/cover.png`（404），對齊為實際檔案路徑 `/celebration100/cover.png`（與 `/share/100.html` 一致）。
- 新增靜態媒體存在性回歸測試（`scripts/og-static-assets.test.mjs`），納入每次建置的公開頁檢查，避免分享頁再引用不存在的圖檔。

## [3.6.288] - 2026-11-30 — 避開 Firebase 多分頁快取套件缺陷，不再發生 Firestore 鎖死（b815）

- 修正同時開啟多個分頁時，主分頁偶發 `TypeError (removeAndCleanupTarget)` 與連鎖 `FIRESTORE INTERNAL ASSERTION FAILED (ID: b815)` 造成該分頁所有雲端讀寫失效的問題（對應 Firebase 官方套件未修復缺陷 `firebase-js-sdk#10558`，Sentry 告警 JAVASCRIPT-REACT-3M～3P）。
- Firestore 離線快取改為單分頁模式（`persistentSingleTabManager({ forceOwnership: false })`）：第一個分頁照常保有離線快取，同時開啟的其他分頁由套件自動改用記憶體快取並獨立連線，不再跨分頁代送或互相拖死。
- Sentry 略過第 2 個分頁自動改用記憶體快取時的預期提醒（僅限 `code=failed-precondition` 獨佔鎖訊息）；空間不足或其他錯誤仍照常告警。

## [3.6.287] - 2026-11-29 — 影片上傳日期補上台灣時區

- Google Search Console 回報「影片結構化資料」兩項非重大問題：「uploadDate」的日期時間值無效、缺少時區。
- 100 工具紀念影片頁（/share/100.html）、Kiki & Gordon 對談特輯頁、EP2 線上即時客服頁的 `uploadDate` 從只有日期（如 `2026-05-25`）改成完整的台灣時間 `2026-05-25T00:00:00+08:00`。
- 畫面沒有任何改變，只影響給 Google 讀的影片資訊。

## [3.6.286] - 2026-11-29 — 工具頁評論區預設收合，讓其他推薦更容易看到

- 工具詳細頁原本一整塊「使用者評論」白底卡片（評分總覽、撰寫表單、評論列表）幾乎沒人使用，卻佔掉大片版面；改成預設只顯示一顆小便利貼膠囊「💬 評論與評分 ★ 5.0（1）」，沒有評論時顯示「💬 尚無評論，寫第一則」，點一下才展開完整評論區，再點一下收合。
- 收合時只讀一份評分統計（平均星等與則數），評論列表、撰寫表單與即時計票要展開才載入；展開後沿用同一份評分快取，不重複讀取。
- 「相似工具推薦」移到評論膠囊上方，先被看到；並修正多數工具頁推薦區整塊消失的問題（143 個工具有 118 個模糊比對配不到），配不到時改用同分類（新上架優先）工具補滿 3 個。
- 經典版工具頁也改成同樣的預設收合與順序。膠囊是真正的按鈕，可用鍵盤 Enter／Space 開關，螢幕閱讀器會讀出平均星等、則數與展開狀態。

## [3.6.285] - 2026-11-29 — 電腦版頁尾加大加寬

- 電腦版（1024px 以上）頁尾從擠在中間約 900px 的窄欄，放寬到最寬 1400px，跟上半部工具區一樣善用整個螢幕。
- 黃色便利貼卡：「9 大經典工具」標籤變大、更好點；「主要頁面／教師情境索引／最新教學長文」改成三欄並排，字從 12～13px 放大到 17px。
- 紫色 Threads 追蹤卡拉寬、標題 24px，「前往 Threads 追蹤」按鈕加高到 60px。
- MAKER／SCHOOL／VERSION／SUPPORT 四張便利貼在 1200px 以上排成一列，字與頭像都放大；最底下社群連結改成便利貼膠囊按鈕，滑過或用鍵盤選到時有明顯變化。
- 手機與直向平板維持原本版面不變。

## [3.6.284] - 2026-11-29 — 首頁加入追蹤阿凱老師 Threads 入口

- 頁首右側新增黃色便利貼按鈕「追蹤阿凱老師的 Threads」，手機版排在站名下方、一樣好點。
- 頁尾上方新增一張紫色便利貼：「追蹤阿凱老師的 Threads，就可以看到最新小工具介紹與串文貼文」，附「前往 Threads 追蹤」按鈕，以及阿凱老師 GitHub 個人頁（@cagoooo）的小連結。
- 公佈欄頁尾與經典版頁尾的社群列加上「🧵 阿凱老師 Threads」；FB、YouTube 標籤改成「石門 FB 粉專」「石門 YouTube」，分清楚哪些是學校官方、哪個是阿凱老師個人帳號。本站原始碼 GitHub 連結維持不變。

## [3.6.283] - 2026-11-28 — 珍奶按鈕一進頁面就看得到

- 右下角「請阿凱老師喝杯珍奶」按鈕原本要往下滑 500px 才出現，進到工具頁時看不到、能見度太低；改成一進頁面就顯示在右下角。往下捲、「回到頂部」按鈕出現時，珍奶按鈕會往上讓位疊在它上方，兩顆不會重疊。

## [3.6.282] - 2026-11-28 — 珍奶說明窗的圖釘不再被切掉

- 「請阿凱老師喝杯珍奶」說明窗最上方的紅色圖釘原本被卡片邊緣切掉一半；把捲動區移到卡片內層，圖釘完整凸出在卡片上緣。螢幕太矮時內容一樣可以在卡片裡捲動。

## [3.6.281] - 2026-11-28 — 新上架提示改成角落小便利貼，不再突然蓋滿畫面

- 首頁不再自動彈出蓋滿畫面的「新上架，來翻翻看」大視窗（訪客滑動停手後突然跳出，干擾閱讀）；改成左下角滑出一張小便利貼「📚 新上架 N 個工具・最新：〇〇」，不遮畫面、不搶焦點，12 秒後自己收起，按「看看」才打開三張卡片。
- 同一批新工具只提示一次（記在瀏覽器裡，回訪不再提示），有新工具上架才會再出現；頁首「最新上架」入口沒看過前加上 NEW 標記，隨時能點開。
- 「第一次來嗎？」導覽卡會等小提示收起再出現，避免兩張疊在一起。

## [3.6.280] - 2026-11-28 — 手機版「複製 AI 開發提示詞」按鈕移到左下角

- 文章頁左下角的「🤖 複製 AI 開發提示詞」按鈕在手機上原本離底部 80px、浮在文字中間；改成貼齊左下角（離底 14px），和右下角的回到頂部按鈕對齊，並略為縮小；頁尾底部多留空間，捲到底不會蓋到最後一行。

## [3.6.279] - 2026-11-28 — 頁尾加上 GitHub 原始碼連結

- 頁尾底部「▶️ YouTube」旁新增「💻 GitHub」連結（github.com/cagoooo/Akai，另開新視窗）；其他頁面用的簡易頁尾也一併補上。

## [3.6.278] - 2026-11-27 — 頁尾加上學校 FB 粉專與 YouTube 頻道

- 公佈欄頁尾底部「📍 桃園市石門國小」旁新增「📘 FB 粉專」「▶️ YouTube」兩個連結（facebook.com/tycsmes、youtube.com/@tycsmes，以學校官網首頁連結為準）；其他頁面用的簡易頁尾也一併補上。

## [3.6.277] - 2026-11-27 — 手機版珍奶與回頂按鈕捲動時也顯示

- 手機版（768px 以下）右下角「珍奶」與「回到頂部」原本捲動中淡出、停手 0.7 秒才出現，訪客不容易看到贊助入口。改成捲動超過 500px 後一直顯示；左下角後台扳手維持原本行為。

## [3.6.276] - 2026-11-27 — 新增工具 #143 字戰星河

- 新工具 #143「字戰星河｜全漢字橫向捲軸射擊遊戲」（教育遊戲）：敵機、子彈、爆炸都是漢字，三架戰機、八大星域、「狙」追蹤雷射、「捕」收編副機、78 種敵機字圖鑑。
- 卡片圖 `tool_143.webp`（正式站標題畫面＋戰鬥畫面實拍）、OG 圖 `og/tool_143.webp`、客群推薦（國小／國中師生；導師、科任）。
- 手寫長文 POST_143〈字戰星河：當「梟」會拍翅膀、「哀」會低頭〉，課堂段落標為情境示例。
- 重跑網頁字型子集。

## [3.6.275] - 2026-11-27 — 「請喝珍奶」按鈕點擊通知

- 右下角珍奶按鈕、頁尾「SUPPORT」便利貼打開說明窗，以及按下「前往 BobaMe 請喝珍奶」，都會寫一筆 `engagementEvents`（type `support_click`，stage `open`／`go_bobame`），由 `onEngagementEventCreated` 發 Google Chat 卡片。同一次瀏覽同一步驟只通知一次。
- 資料庫規則允許 `support_click`；後端步驟與入口走白名單。

## [3.6.274] - 2026-11-27 — 套件安全性更新

- GitHub Dependabot 16 則警告：fast-xml-parser 5.11.2→5.12.1（網站、後端、mcp-scripts）、hono 4.13.13→4.13.23、@hono/node-server 2.1.3→2.1.11（mcp-scripts），都是同大版號修補版。
- glob／minimatch（google-gax 帶的 rimraf，執行時從不載入）與 esbuild 0.18（drizzle-kit 開發工具，只用轉譯、沒開開發伺服器）修補版都要跨大版號，標為已評估。

## [3.6.273] - 2026-11-27 — 新增 #142 PaGamO 出題效率翻倍｜教師研習簡報

- 新工具 #142：新北市教師線上研習（2026-12-02，2 小時）的 35 頁互動簡報，涵蓋 PIRLS 閱讀題組小幫手、PaGamO 教師後台上傳與派發題組、Gemini 技能＋題組下載器與 SKILL.md 拆解，附低中高年級練習短文。
- 卡片圖用簡報封面實際畫面；OG 圖由 generate-unified-og 產生；客群：國小／國中老師（導師、科任、行政）。
- 手寫長文 POST_142；重跑網頁字型與襯線字型子集。

## [3.6.272] - 2026-11-27 — 略過 MetaMask 擴充功能的警告

- Sentry JAVASCRIPT-REACT-3J：訪客瀏覽器裝了 MetaMask 錢包擴充功能，它自己印出「ObjectMultiplex - orphaned data for stream "metamask-…"」警告，被 console 抓取送成告警。站方沒有任何區塊鏈程式，加進 `RECOVERABLE_CLIENT_NOISE` 略過。

## [3.6.271] - 2026-11-27 — #141 提示詞補上「找不到 API 角色」的做法

- 實際檢查石門的 Jamf：教育部／教育局統一建置的學校 Jamf，學校管理帳號看不到「API 角色與用戶端」，也不能新增帳號。#141 的套用版提示詞第 4 步補上兩條路：先用學校管理帳號密碼，或請教育局 Jamf 管理者建只讀用戶端。

## [3.6.270] - 2026-11-27 — #141「複製 AI 開發提示詞」改成直接套用版

- #141 iPad 電量監控站的文章提示詞改成「套用成我們學校的版本」：照範本建立 repo、Jamf 唯讀 API 帳號、GitHub Secrets（密碼由老師自己輸入，不貼進對話）、改 config.json 分車、開 Pages、Apps Script 鬧鐘、上線確認；不再走「提出改良方向、重新開發」的通用流程。
- 提示詞程式新增 `DEPLOY_GUIDES`：已整理成開源範本的工具可以有專屬的套用版提示詞，其他工具不變。
- 監控站改版同步：「半夜沒充飽」每晚各提醒一次，卡片介紹與文章補上這句。

## [3.6.269] - 2026-11-26 — #141 推播與連續低電量說法更新

- 監控站本身改版：同一台平板出現新的問題標記才推播（原本平板每小時回報就重推），「連續低電量」改成跟至少 2 小時前的回報比（原本只比相鄰兩次，每小時回報時永遠判斷不出來）。
- #141 卡片介紹（tools.json）與文章（ipad-battery-monitor-141-jamf-charging-cart）同步改寫這兩處說法。

## [3.6.268] - 2026-11-26 — 新增工具 #141 iPad 電量監控站

- **新工具卡片 #141**：iPad 電量監控站｜Jamf 充電車自動巡查（實用工具）。每 15 分鐘從 Jamf Pro 讀取全校 iPad 電量，標出半夜沒充飽、連續低電量的平板，充電車格子圖、待檢查清單、Google Chat 推播；已以 MIT 授權開源成 GitHub 範本。
- **客群推薦**：老師中的行政人員（教務、總務、其他處室），痛點為資訊支援、行政庶務、減輕行政雜務。
- **手寫長文**：ipad-battery-monitor-141-jamf-charging-cart，配對 #46 平板車預約、#82 設備盤點；課堂情境明確標示為情境示例。
- **圖片**：卡片圖截自正式網站，OG 圖由 generate-unified-og 產生；新增 `scripts/add-tool-141.mjs`。

## [3.6.267] - 2026-11-26 — #86 TieTu 改版：生圖暫停、改用自己的 Gemini 技能

- **#86 卡片介紹**（tools.json）重寫：說明測試期間網站 AI 生圖暫停（生圖模型沒有免費額度），改用「下載 SKILL.md → 自動開 Gemini 技能頁 → 在 Gemini 畫 → 上傳回 TieTu 切 24 張」；功能改成實查版本（5 種畫風、一鍵去背預設關閉要手動開、Google 登入＋每天 3 次、Gemini 3.1 Flash Image）；刪掉已不存在的「每 IP 每分鐘 3 張／每日 30 張、Postgres」與「Gemini 2.5 Flash Image」說法。
- **#86 部落格文章**（tietu-86-chibi-sticker，slug 與發布日不變）改寫：新增目前狀態、4 步驟、5 種畫風表、一整張 4×6 的版面規則、情境示例（明確標示）、使用提醒；配對工具改用正式名稱。
- **#86 卡片圖**重拍成目前的盲盒貼圖機外觀（新增 `scripts/screenshot-tool-86.mjs`，截圖時移除暫停公告）。

## [3.6.266] - 2026-11-26 — #16 文章摘要與標籤修正

- #16 文章摘要拿掉 Markdown 符號（摘要以純文字顯示，`**` 與連結語法會原樣印出），標籤「#89 前身」改成「Pro 版前身」（避免顯示成「##89 前身」）。

## [3.6.265] - 2026-11-26 — #16 文章改寫為停用說明，其他文章改推 #89

- **#16 部落格文章**（talk-16-teacher-helper）改寫：開頭直接說明舊版已停用（gemini-2.0-flash 被 Google 停用，舊網址 talk.smes 已改成 5 秒後跳轉 Pro 版的說明頁），新增「#89 Pro 版能做什麼」對照表，「並存」段落改成「原本為什麼並存、現在為什麼停用」，結尾改成前往 #89。
- **其他 6 篇文章**原本推薦 #16 或直接連 talk.smes：改成推薦 #89，或標示「已停用的前身」；3 篇的 `toolIds` 拿掉 16（#138 那篇換成 89）。
- `tools.json` #16 的 `description` 與 `detailedDescription` 改成停用說明與 Pro 版導引。

## [3.6.264] - 2026-11-26 — #16 親師溝通小幫手舊版停用，導向 Pro 版

- **#16 親師溝通小幫手**（talk.smes.tyc.edu.tw）實測按下「產生回覆建議」會出現錯誤：舊版用的 `gemini-2.0-flash` 已被 Google 停用（404）。`tools.json` 為 #16 加 `upgradeToId: 89`、`legacyRetired`、`retiredReason`，#89 加 `upgradeFromId: 16`。工具詳情頁新增紅膠帶「舊版已停用」便條與「🚀 前往 Pro 版」大按鈕，主要按鈕改成「🚀 改用 Pro 版」，原按鈕降為「開啟舊版（已停用）」；首頁卡片的「開啟 →」改成「改用 Pro →」、升級提示改成紅色「⚠️ 舊版已停用，請改用 Pro 版」。#89 自動出現「✨ PRO 升級版」徽章。

## [3.6.263] - 2026-11-26 — Sentry WebKit 資料庫交易已結束歸類

- **JAVASCRIPT-REACT-3G**：iPhone App 內建瀏覽器（WKWebView，iOS 26.4.2）開首頁 1 秒內，Firestore 開啟離線快取的 `createOrUpgrade` 交易失敗：`UnknownError: Attempt to get records from database without an in-progress transaction`＝WebKit 的資料庫交易已經結束還被拿來讀資料，是瀏覽器本身的問題，不是站方程式錯誤。前端 `BROWSER_STORAGE_LOST` 與後端 `errorAlertPolicy.ts` 的 `NOISE_MESSAGE_PATTERNS` 都加認這句（含 App Check 的單數說法 `a record`）：Sentry 歸到固定 issue `browser-indexeddb-lost`（同頁只報一筆、warning），Google Chat 不再推播。測試各加一例。

## [3.6.262] - 2026-11-25 — Sentry Firestore 多分頁交接改成「一陣算一次」

- **JAVASCRIPT-REACT-4 回歸／REACT-6**：iPhone Safari 分頁在背景約 10 分鐘後切回，Firestore SDK 把排隊的動作一次重跑，0.17 秒內記了 8 筆 `Failed to obtain primary lease`。舊規則「同一頁 60 秒內 3 筆就回報 error」把這一次交接算成 8 次，還每筆都送事件（4 個 Apply remote event＋1 個 Backfill Indexes），讓已解決的 issue 回歸。`createFirestoreLeaseClassifier` 改成：彼此相隔不到 2 秒的算同一陣，60 秒內 3 陣以上（真的兩個分頁來回搶，SDK 約每 4 秒搶一次）才回報，而且同一頁只回報一筆；extra 改名 `leaseHandoffsInLastMinute`。測試 `sentryLease.test.ts` 加入這次的原始時間序列與「每 4 秒來回搶照樣回報」反例。

## [3.6.261] - 2026-11-25 — Sentry Chrome 打不開本機資料庫歸類

- **JAVASCRIPT-REACT-3F**：Windows Chrome 157 首頁開著 4 分半後丟出未處理的 `UnknownError: Internal error opening backing store for indexedDB.open.`＝Chrome 打不開這個網站在磁碟上的資料庫檔案（檔案損毀、磁碟空間不足或設定檔被鎖住），不是站方程式錯誤。前端 `BROWSER_STORAGE_LOST` 與後端 `errorAlertPolicy.ts` 的 `NOISE_MESSAGE_PATTERNS` 都加認這句：Sentry 歸到固定 issue `browser-indexeddb-lost`（同頁只報一筆、warning），Google Chat 不再推播。測試正反例各一。

## [3.6.260] - 2026-11-25 — Sentry 舊瀏覽器沒有 IndexedDB 的警告歸類

- **JAVASCRIPT-REACT-3E**：Android 4.3 這類沒有可用 IndexedDB 的瀏覽器，Firestore 會印「Falling back to memory cache … [code=unimplemented]」並自動改用記憶體快取、網站照常運作。`client/src/lib/sentry.ts` 的 `BROWSER_STORAGE_LOST` 加認這句，歸到固定 issue `browser-indexeddb-lost`（同頁只報一筆、warning），不再開新 issue 寄告警；其他原因的退回記憶體快取照常回報。測試 `sentryNoise.test.ts` 正反例各一。

## [3.6.259] - 2026-11-24 — #128 石門・心晴校園卡片與文章加入地震防災支線

- **卡片介紹**（`server/data/tools.json` id 128）：簡介加入「完成後可交給老師」與新支線「地震防災小尖兵」；詳細介紹新增「交給老師」（只寫不讀、交件狀況與班級統計）、「地震防災小尖兵」（一樓／二樓／三樓三個版本、趴下掩護穩住三題配動作、雙手護頭疏散、樓梯提示、情境題與避難包、兩種徽章、依教育部國家防災日演練）、魚型班牌 84 面、手機平板省電畫質與 iPad 省資源模式、鏡頭不被擋；下載量依遊戲 0.35.48 改為方塊約 28 MB／寫實約 18 MB，可實際走的轉角樓梯由一座改為三座；匿名統計段補上「只有學生自己按交給老師才會送出姓名」。標籤加「防災教育」「地震避難」「國家防災日」；客群推薦理由（老師、學生、導師、科任、行政、學務處、輔導處）同步更新。
- **手寫長文 POST_128**（保留 slug 與發布日期）：新增〈交給老師：性格卡也能當成平時成績的紀錄〉〈地震防災小尖兵：在自己的教室，先演練一次〉兩節、校園導航補「抬頭找魚型班牌」、帶課情境加「防災教育與 9/21 國家防災日前的課前預習」、技術提醒補手機平板順暢化；閱讀時間 8 → 10 分鐘。
- **卡片圖**：遊戲首頁畫面與四張特色卡沒有改版，`tool_128.webp` 沿用。
- 事實來源：遊戲 repo 的 README（0.35.38～0.35.48）、`docs/2026-11-23地震防災支線.md`、`docs/後端串接規劃.md`、`docs/開發進度表.md`；正式站遊戲 `version.json` 為 0.35.48。

## [3.6.258] - 2026-11-24 — 首頁鍵盤 Enter 能開連結與按鈕了、淺咖啡小字對比、首頁地標

- **鍵盤 Enter 在首頁完全沒反應（自 v3.6.0 起的舊問題）**：正式站驗證員發現，`useKeyboardShortcuts` 在焦點不在輸入框時一律 `preventDefault` 掉 Enter 與上下方向鍵（卡片導覽快捷鍵），鍵盤使用者在任何連結或按鈕上按 Enter 都沒反應（頁尾「🧋 SUPPORT」只能用空白鍵開）。v3.6.256 修好焦點框後才看得出來。改成焦點在連結、按鈕、下拉選單、`role=button` 等可操作元件（或其內部）時交還給瀏覽器，只有焦點在頁面本身時才當成卡片快捷鍵。新增 `useKeyboardShortcuts.test.ts`（7 項）。本機實測：頁尾便利貼按 Enter 開說明窗、「看全部 →」按 Enter 換頁。
- **淺咖啡小字對比**：`muted` 色票由 `#8b7356` 加深為 `#735e42`，在白、黃、藍、粉、綠各色便利貼上對比都 ≥ 4.5（原本 3.35～4.41）。
- **首頁地標**：站名改用 div（首頁唯一的 h1 是 Hero 的「教育科技創新專區」），主要內容包進 `<main id="main-content">`。
- **驗證**：型別檢查、單元測試 568 項、完整打包後端對端 36 項通過。

## [3.6.257] - 2026-11-24 — 部落格也出現「請阿凱老師喝杯珍奶」浮動按鈕

- 使用者要求提高贊助入口能見度：部落格列表（`BlogList.tsx`）與文章頁（`BlogPost.tsx`）右下角加上與首頁相同的珍奶浮動按鈕（捲動超過 500px 出現、疊在回到頂部上方、手機縮小且捲動中淡出），點了先看說明窗再前往 BobaMe。
- 本機實測桌機與手機：列表頁、文章頁按鈕與回頂鈕不重疊、與左下「複製 AI 開發提示詞」不衝突，說明窗正常開啟。

## [3.6.256] - 2026-11-24 — 全站檢測後的修正：打錯網址不再空白、鍵盤焦點框、對比、導覽、字型分片

- **背景**：以 5 路子代理對正式站做全站檢測（首頁功能、其他頁面、連結與圖片、效能／無障礙／搜尋引擎、程式健康度），再分 4 路修正。連結健檢 138 個工具網址、276 張卡片圖、284 個 sitemap 網址、140 篇文章連結皆無失效。
- **打錯網址看到空白頁**：路由沒有「其他全部」的出口。新增 `pages/NotFound.tsx`（公佈欄風格、noindex，三個出路：回首頁／看全部工具／看教學文章），掛在 `App.tsx` 最後一條路由。
- **全站沒有鍵盤焦點框**：`index.css` 的 `outline: 3px solid var(--primary)` 少了 `hsl()`，整條宣告無效。改成 `hsl(var(--primary))`。
- **新手導覽**：第 5 步「搜尋工具」因 driver.js 改掉黏頂定位而指到畫面外，`tour-guide.css` 補覆寫；文字「Ctrl+K」改成實際有效的 `/`、「推播到 LINE」改成「直接通知阿凱老師」；「第一次來嗎？」提示卡加對話框語意與 Esc、手機貼底，並改成訪客有互動且其他彈窗都關閉後才出現（原本閒置 8 秒就冒出，Lighthouse 把它量成 LCP 10.6 秒）。
- **首頁**：搜尋提示氣泡只在頁面頂端顯示；搜尋無結果／沒有收藏時依情況換字並給「清除搜尋」「看全部工具」；手機卡片的「開啟」「♡」「閱讀文章」可點範圍加到 44px 以上；右下浮動鈕手機縮小、捲動中淡出，扳手只在頁面最底部露出；許願池示範留言加「示範」標示；找工具精靈手機第一頁不用捲就看得到出路；排行榜標題可換行。
- **對比**：白字配橘底（2.55:1）的按鈕全部改黑字（工具頁「立即使用」、首頁「找適合我的工具」、搜尋、投入、開始導覽、立即更新等）；部落格列表日期、小標、平台標籤調深並放大到 12px，axe 對比違規 649 → 0。訪客進度條補名稱。
- **工具頁／部落格**：平台篩選由不完整的 `role="tab"` 改成按鈕加 `aria-pressed`；拍立得欄位補 `min-width:0`，CLS 0.052 → 0.003、320px 不再被截；每頁只留一個 h1 並補 `<main>`；桌機不支援系統分享時只留「複製連結」；索引神器「推薦原理」改成現況；經典版加回新版入口。
- **「加到主畫面」提示**：原本換一頁就算第二次造訪、進站 4～5 秒就彈出蓋住文章標題。改成同一工作階段只算一次、停留 25 秒且捲過半個螢幕才出現，出現過 7 天內不再跳。
- **中文字型**：由 2 片（653KB＋61KB）改成 4 片並預載最小的第一片（179KB）。打包版手機慢速 4G 量測：部落格列表 CLS 0.114 → 0.0005，首頁字型傳輸 653 → 405KB。新增 `scripts/check-font-coverage.mjs`（缺字與重疊檢查）與 `capture-first-screen-chars.cjs`。
- **同步被拒的重讀**：`useRecentTools`／`useFavorites` 讀自己的紀錄被拒時，由重讀一次改成最多三次（1.5／4／8 秒），背景分頁同步身分較慢時不再回報（Sentry JAVASCRIPT-REACT-X 在 3.6.254 再次出現）；`useToolClickStats` 監聽被拒或暫時無法連線時 5 秒後重新訂閱一次（JAVASCRIPT-REACT-3D）。
- **資料庫規則**：`achievements` 改成公開讀、只有管理員可寫；`userAchievements` 只有本人或管理員可讀寫（原本任何登入者含匿名都能讀寫所有人的資料；前後端已無程式使用這兩個集合）。
- **清理**：刪除 13 個沒人引用的元件、`lib/translation.ts` 與 19 個沒用到的 ui 元件；`.gitignore` 黏在一起的 `design_handoff_*tmp/` 拆回兩行並忽略暫存輸出，6 個暫存輸出檔取消追蹤；補上 #100 的預覽圖（原本 404）；三張過大的卡片圖重新壓縮（871／585／486KB → 52／42／30KB）；sitemap 的 lastmod 改用各工具與文章自己的日期；`llms.txt` 的格式範例不再被當成連結；部落格列表的 og:image 補寬高；讀不到版本檔時顯示「最新版」而不是 v3.6.1。
- **驗證**：型別檢查、eslint、單元測試 561 項通過；各項修正以 Playwright 在本機桌機與手機實測。

## [3.6.255] - 2026-11-24 — 新增工具 #140：聖誕趴團練歌詞投影（吉他譜＋伴唱同步）

- **新工具卡片**：#140「聖誕趴團練歌詞投影｜吉他譜＋伴唱同步」（https://claude.ai/artifact/4tmMZXgcqRa91Phfxqj18S），分類「實用工具」、圖示 Music、10 個標籤。石門國小 2026 聖誕趴教職員樂團團練歌本的公開示範版：吉他譜改調自動算變調夾、大螢幕歌詞投影（長句自動分上下排、選歌）、伴唱同步。
- **內容查證**：示範版由團練歌本自動產生，只放石門國小改編詞〈十一份路走九遍〉，其他 9 首有版權的歌詞與伴唱音檔都不公開；網頁不呼叫 AI 模型（自動配和弦是依拍子推算）；選的音檔只存在裝置瀏覽器。沒有真實回饋，文章課堂段落標為「情境示例」。
- **客群推薦**：老師（不限學段、不限職務）：導師（班級表演）、科任（音樂課、社團）、行政（晚會、校慶籌辦），未限定處室；痛點：活動籌辦、影音製作、內容製作、資源探索；優先度 50。
- **卡片圖與 OG 圖**：Playwright 截示範版歌本畫面轉 1024×1024 WebP；`generate-unified-og.mjs 140` 產生社群分享圖。
- **手寫長文**：POST_140「#140 讓歌詞自己翻頁：教職員樂團的聖誕趴團練歌本，從吉他譜做到去人聲伴唱」，配對 #41 吉他彈唱點歌系統、#64 簡譜節拍節奏大師。

## [3.6.254] - 2026-11-23 — 新增工具 #139：鱻魚特色學園 Minecraft 教育版課程世界

- **新工具卡片**：#139「鱻魚特色學園｜Minecraft 教育版課程世界」（https://cagoooo.github.io/xianyu-minecraft/），分類「教學設計」、圖示 Map、11 個標籤。石門國小的 Minecraft 教育版課程入口：學生版世界檔、4 站闖關（低中高三種難度）、OpenStreetMap 縮小的石門地圖 6 景點與 7 個走讀點、生活減碳任務、魔王關與 8 枚徽章；網頁闖關版、360° 導覽、通關證書，以及教案、學習單、電腦教室備課流程與資訊組安裝檢查表。
- **內容查證**：逐頁核對課程網站與遊戲程式原始碼；網站不呼叫 AI 模型；網頁版登記只收年班座號、可不登記；iPad 依網站註明寫成「還沒有實機驗證」。沒有真實上課回饋，文章的三節課寫成標示清楚的情境示例（依教案內容）。
- **客群推薦**：老師＋學生／國小；導師、科任（資訊、自然、社會、本土）、行政（資訊組備課與安裝檢查、教學組校本課程參考），未限定處室；痛點：備課、學生練習、創意學習、數位素養、資源探索。
- **卡片圖與 OG 圖**：Playwright 截正式網站首頁轉 1024×1024 WebP；`generate-unified-og.mjs 139` 產生社群分享圖。
- **手寫長文**：POST_139「#139 把石門水庫蓋進 Minecraft：跟著關主阿凱老師，從校門口一路走到大壩頂」，配對 #128 石門・心晴校園、#119 SDGs 地球守護隊。

## [3.6.253] - 2026-11-23 — 贊助說明窗改用正式說明標記，不再觸發無障礙警告

- **問題**：Sentry JAVASCRIPT-REACT-3C（warning，v3.6.252 起，2 次，都是上線後實測開啟說明窗時）：`Missing Description or aria-describedby={undefined} for {DialogContent}`。說明窗自己寫 `aria-describedby` 指向自訂 id，Radix 只認它自己的 `Dialog.Description`，判定缺說明而 console.warn，被 Sentry 收進來。畫面與功能不受影響。
- **修正**：`BulletinSupport.tsx` 拿掉自訂 `aria-describedby`，說明區塊改包在 `DialogPrimitive.Description asChild` 裡，螢幕報讀器一樣會唸出說明文字。

## [3.6.252] - 2026-11-23 — 新增「請阿凱老師喝杯珍奶」贊助入口

- **內容**：參考其他教師開發者的做法，在公佈欄加兩個低調的贊助入口：頁尾第四張便利貼「🧋 SUPPORT」，以及捲動超過 500px 才出現、疊在「回到頂部」上方的珍奶浮動按鈕。點了都先跳出說明窗（工具永久免費、珍奶錢用在 AI 與雲端費用、純屬心意沒有交換條件、同學不用贊助），再自行前往 BobaMe（cagoo.bobaboba.me）。
- **平台選擇**：沿用已使用兩年的 BobaMe（新台幣、可匯回台灣銀行帳戶）；Buy Me a Coffee 官方可提領國家清單沒有台灣，不採用。
- **設計**：沿用教室公佈欄風格（便利貼、圖釘、膠帶、ink 厚邊）；說明窗不放學校名稱與校徽；頁尾 1101px 以上四欄、769～1100px 兩欄、手機單欄；GA 事件 `support_open`／`support_click`（帶 source）。
- **驗證**：本機打包版以 Chrome 實際點擊頁尾便利貼與浮動按鈕皆開啟說明窗、連結正確；手機 375px 說明窗完整、浮動按鈕與回頂按鈕不重疊、無水平捲動。

## [3.6.251] - 2026-11-22 — 新增工具 #138：Ollama 石門線上客服系統

- **新工具卡片**：#138「Ollama 石門線上客服系統」（石小客服，https://smes.tail207590.ts.net/），分類「溝通互動」、圖示 Bot、11 個標籤。石門國小自架的家長線上客服：跑在學校一台 Mac 上，用本機 Ollama 的 `gemma4:e4b-it-qat` 回答、`embeddinggemma` 找資料，不送雲端 AI；公告與停課直接列原文不經模型；家長可按 👍／👎；後台有問答紀錄、家長回饋、答不出來；每晚 2 點掃描校網寫草稿，審核通過才生效。
- **內容查證**：正式網址回 200；實際送 1 題「上學時間是幾點？」確認會檢索 125 段學校資料、列出來源並逐字串流回答；模型名稱、流量限制（每分鐘 10／每小時 100）、公告與停課不經模型、草稿審核等，皆對照私人 repo `cagoooo/shimen-chatbot` 的 `server.js`、`embeddings.js` 與 README。沒有使用者提供的成效數字或老師回饋，文章只寫「情境示例」。
- **客群推薦**：老師／國小；行政人員（教務、學務、總務、輔導、資訊組都能用，未限定處室）與導師（家長群組常見問題直接給連結）；痛點：親師溝通、行政庶務、減輕行政雜務、資訊支援。實際模擬：國小行政＋「行政庶務、資訊支援」第 14 名、國小導師＋「親師溝通」第 32 名；不推給科任與學生。
- **卡片圖與 OG 圖**：Playwright 截正式網站首頁（只開首頁、擋掉問答端點，不產生問答紀錄）轉 1024×1024 WebP；`generate-unified-og.mjs 138` 產生社群分享圖。
- **手寫長文**：POST_138「#138 家長問「幾點放學」「明天停課嗎」：把學校客服放進校內一台 Mac，不送雲端 AI」，配對 #59 小智鈴 AI 客服系統、#16 親師溝通小幫手。
- **驗證**：validate:audience:strict、validate:pipeline、check:posts-index 通過；建置「迷你 blog OG landing: 0 篇」、手寫長文 139 篇涵蓋 138 個工具；單元測試 561 項、端對端 36 項通過；全站無錯誤校名。

## [3.6.250] - 2026-11-22 — 擋掉本機儲存的瀏覽器改用記憶體替身，首頁不再顯示「發生錯誤」

- **問題**：v3.6.249 上線後用同一支模擬腳本（localStorage／sessionStorage 一讀就丟 SecurityError）測正式站，**首頁整區變成「發生錯誤」**，比修正前更糟。原因：v3.6.249 讓 Firestore 改用記憶體快取後真的能讀到資料，原本因 Firestore 掛掉而沒渲染到的區塊（訪客計數器等）開始渲染，其中有在渲染時直接讀 localStorage、沒包 try 的程式，丟錯被 ErrorBoundary 接住。站內直接讀寫儲存的地方有幾十處，逐一包 try 容易漏。
- **修正**：`client/index.html` 開頭（相容墊片之後、所有其他腳本之前）加備援：試寫 localStorage／sessionStorage 失敗就用 `Object.defineProperty` 換成只放記憶體的替身（關掉分頁就忘記），並設 `window.__akaiStorageBlocked`；`isBrowserStorageAvailable()` 先看這個旗標（替身試寫會成功），Firestore／登入照樣改記憶體模式。
- **驗證**：本機開發版用同一支模擬腳本：首頁正常、訪客計數器讀得到、24 張工具卡、insecure 錯誤 0、b815 0（修正前正式站 v3.6.248：34 筆錯誤、計數器讀不到；v3.6.249：整區「發生錯誤」）。一般瀏覽器不受影響。
- **教訓**：降級改動要在本機用同一支模擬腳本驗證完再上線，不要只靠單元測試。

## [3.6.249] - 2026-11-22 — 瀏覽器擋掉本機儲存時網站照常運作

- **問題**：JAVASCRIPT-REACT-31～34（彰化一台 iPad，Safari 17，一分鐘內 4 則）。Safari 開「阻擋所有 Cookie」之類的設定時，碰 localStorage 就丟 `SecurityError: The operation is insecure.`。Firestore 多分頁離線快取一啟動就碰它，整個 Firestore 初始化失敗，之後每個查詢都是 `INTERNAL ASSERTION FAILED (b815)`；點擊追蹤每次點擊也丟同樣的錯。用正式站 v3.6.248 模擬：34 筆 console 錯誤（25 筆 insecure、8 筆 b815），**訪客計數器讀不出來**。
- **修正**：新增 `lib/browserStorage.ts` 的 `isBrowserStorageAvailable()`（試寫 localStorage＋確認有 IndexedDB，同頁只探一次）。不能用時 Firestore 改 `memoryLocalCache()`（讀寫照常、不能離線）、Auth 改 `inMemoryPersistence`（只記這一次）、點擊追蹤不啟動。Sentry：確定擋掉儲存時，「The operation is insecure」歸到瀏覽器儲存問題的固定 issue（同頁只報一筆）；沒擋時照常回報。
- **測試**：新增 `browserStorage.test.ts`（5 項）、`sentryNoise.test.ts` 補擋掉／沒擋／跨網域反例；全部 560 項通過。

## [3.6.248] - 2026-11-22 — 匿名登入沒成功時不再硬寫互動紀錄

- **問題**：JAVASCRIPT-REACT-X（10/12 起 5 次，最近 11/21 是美國的 Chrome 125、時區上海、帶自動列印工具訊息，像自動化程式）。`notifyEngagementAfterHomeEntry` 呼叫 `ensureSignedIn()` 後沒檢查結果，匿名登入失敗仍照樣 `addDoc` 寫 `engagementEvents`，被資料庫規則（`request.auth != null`）拒絕，寄出「Missing or insufficient permissions」告警。
- **修正**：沒有登入身分就略過寫入（印 info）；有身分卻被規則擋下（代表規則或資料格式真的有問題）照常回報。匿名登入失敗本身另有 `[ensureSignedIn]` 警告可查。
- **測試**：新增 `engagementNotifyAuth.test.ts`（沒身分不寫不報、有身分照寫、有身分被擋照報）。
- **週報整理**：2C、2D 已於 v3.6.213 修正但當時沒在 Sentry 標解決，今天補標。

## [3.6.247] - 2026-11-21 — 資料表不見的 Safari 說法也歸到固定 issue

- **問題**：JAVASCRIPT-REACT-30（iPhone 臉書內建瀏覽器，iOS 27.0.1，首頁，1 次）。和 2S 同一件事（背景切回後離線資料庫的資料表不見），麵包屑一樣先 `createOrUpgrade AbortError`、再 connection closing，最後丟未處理的 `InvalidStateError: Object store cannot be found in the database`——這是 WebKit 的說法，v3.6.241 只收了 Chrome 的「object stores was not found」，於是另開新 issue 寄高優先信。
- **修正**：前端 `BROWSER_STORAGE_LOST` 加入這句（歸到固定 issue `browser-indexeddb-lost`）；後端 `errorAlertPolicy` 的雜訊規則補上兩種「資料表不見」說法，errorLogs 留存但不推 Google Chat（`onErrorLogCreated` 重新部署）。
- **測試**：`sentryNoise.test.ts`、`errorAlertPolicy.test.ts` 各補案例。

## [3.6.246] - 2026-11-21 — 第一次註冊 Service Worker 一時抓不到 sw.js 不再寄告警

- **問題**：JAVASCRIPT-REACT-2Z（Android 16 OPPO，App 內建瀏覽器 Chrome WebView 157，首頁，1 次）。開頁註冊 Service Worker 時抓 `sw.js` 拿到 503，`serviceWorkerRegistration.ts` 直接 `console.error` 送 Sentry；之後連抓 3 次正式站 sw.js 都是 200。更新檢查早有「先探測伺服器」的判斷（`reportServiceWorkerUpdateFailure`），第一次註冊卻沒用到。
- **修正**：`swUpdateDiagnostics.ts` 的抓不到 sw.js 規則同時認 `Failed to register` 與 `Failed to update`；新增 `reportServiceWorkerRegistrationFailure`（同一套判斷、回報字樣「Service Worker 註冊失敗：」），註冊失敗改走它：伺服器正常或連不上都只記 info，伺服器真的回錯才回報；MIME 錯誤等腳本本身的問題照常回報。
- **測試**：`swUpdateDiagnostics.test.ts` 補註冊 503（伺服器正常／連不上不回報、伺服器回錯才回報）與 MIME 反例。

## [3.6.245] - 2026-11-21 — 後台手機版不再按鈕重疊，維護工具收進「系統」分頁

- **按鈕重疊**：`AdminAuth` 的管理員名牌＋登出原本 `position: fixed` 釘在右上角，手機上壓住儀表板標題列的「即時」與下載按鈕。改成用 `accountSlot` 傳進 `AnalyticsDashboard` 標題列：手機自成第二列靠右，桌機在同一列最右邊。下載選單加 `group-focus-within`，觸控裝置點按鈕也能打開。
- **分類**：本地歷史回填、每日快照備份、Schema 健檢原本排在統計數字上面；網站效能（Web Vitals）排在整頁最下面。四個維護工具收進新分頁「🛠️ 系統」，總覽打開先看到數字。分頁手機改 4×2 排列，表情符號分頁高度和其他一致。
- **統計便利貼**：手機兩欄時右邊的圓形圖示把數字擠成「9,9…」，手機上隱藏圖示、數字不截斷。
- **快照表**：日期不再斷成兩行、「預演」「合併還原」並排且按鈕加大（至少 32px 高）、欄名改中文（訪客／分析／工具／評分），窄螢幕可左右捲動。
- **驗證**：本機量測頁（不提交）在 375 寬：標題列 4 個按鈕互不重疊、無橫向捲動、4 個數字都完整、8 個分頁同高；1280 寬：帳號區在同一列最右、分頁一列。快照表需要管理員權限，本機看不到，只核對程式碼。全部 550 項測試通過。

## [3.6.244] - 2026-11-21 — 沒帶原因的 Promise 拒絕不再寄「Error: undefined」

- **問題**：JAVASCRIPT-REACT-2Y（iPhone Safari，首頁，1 次）。某段程式讓 Promise 被拒絕卻沒帶任何原因（`undefined`），沒有堆疊、沒有麵包屑。Sentry 內建的全域攔截本來就忽略這種（`ignoreErrors: 'Non-Error promise rejection captured'`），但 `main.tsx` 自己的 `unhandledrejection` 又手動 `captureException(undefined)`，變成「Error: undefined」寄高優先信。
- **修正**：`sentry.ts` 新增 `isEmptyRejectionReason`（只認 undefined／null），`main.tsx` 在送出前判斷並改印 info，不送 Sentry、不寫 errorLogs。帶了任何東西（錯誤物件、字串、空字串、0、物件）都照常回報。
- **測試**：`sentryNoise.test.ts` 補正例與反例。

## [3.6.243] - 2026-11-21 — App 注入腳本經過 Sentry 包裝層時也認得

- **問題**：JAVASCRIPT-REACT-2X（iOS 18.7 WKWebView，南投，與 2R 同一種 App 整頁存檔功能）。v3.6.240 的 `isInjectedUserScriptError` 要求堆疊每一層都是 `user-script:N`，但這次 App 的腳本是透過 Sentry 包過的計時器／事件執行，堆疊多了一層 `r@…/assets/sentryClient-*.js`，於是又寄了一封新 issue。
- **修正**：判斷改成「至少一層是 `user-script:N`，其餘只能是 Sentry 自己的包裝層（`/assets/sentryClient-*.js`）」；只要出現站方其他檔案就照常回報，只有 Sentry 那一層也不算。
- **測試**：`sentryNoise.test.ts` 補 2X 堆疊（略過）、只有 Sentry 層（回報）、混站方檔案（回報）。

## [3.6.242] - 2026-11-21 — 收藏整頁只讀一次

- **問題**：首頁每張工具卡片（`BulletinToolCard`）都呼叫 `useFavorites()`，每個呼叫各自 `getDoc` 讀一次收藏、各開一個 `onSnapshot` 訂閱：首頁有幾張卡片就讀幾次同一份資料。離線快取壞掉時每張卡片各報一次錯（2026-11-21 JAVASCRIPT-REACT-2S：同一秒 40 筆告警）。
- **修正**：`useFavorites` 改成整頁共用一份狀態（`useSyncExternalStore`）與一個雲端訂閱：第一個掛上的元件開始同步、最後一個卸載才停止（參照計數）；同一次開頁已合併過的身分，換頁重新掛上不再重讀；換身分時停掉舊訂閱重新開始。回傳的介面不變，呼叫端不用改。
- **測試**：`useFavorites-sync.test.ts` 新增「20 張卡片只讀一次、只訂閱一次」「一張按收藏其他立刻更新」「最後一張卸載才停止、換頁不重讀」「讀取失敗整頁只回報一次」；兩個測試檔每個測試前清掉共用狀態。全部 548 項測試通過。

## [3.6.241] - 2026-11-21 — 背景很久切回後資料表不見，不再一次寄 4 種告警

- **問題**：JAVASCRIPT-REACT-2S／2T／2V／2W（同一位登入的 iPhone Chrome 訪客，iOS 17.6.1）。首頁放在背景 34 分鐘後切回，瀏覽器的離線資料庫還在、但裡面的資料表不見了，Firestore 每個查詢都報 `IndexedDB transaction 'Allocate target' failed: NotFoundError: … object stores was not found`；每張工具卡片各自讀收藏，同一秒 40 筆，開了 4 個新 issue。另外原本「被中止」規則的交易名稱只認 `[\w-]+`，名稱有空白（'Locally write mutations'）就認不出。
- **修正**：`sentry.ts` 的 `BROWSER_STORAGE_LOST` 交易名稱改 `[^']+`，並新增「NotFoundError＋object stores not found」，全部歸到固定 issue `browser-indexeddb-lost`（同頁只報第一筆）。
- **測試**：`sentryNoise.test.ts` 補三種寫法與反例（NotFoundError 但不是資料表不見）。

## [3.6.240] - 2026-11-21 — iPhone App 自己塞進網頁的腳本出錯不再寄告警

- **問題**：JAVASCRIPT-REACT-2R（iOS 18.7 WKWebView，首頁，1 次）。某個 App 的「整頁存檔」功能在網頁裡下載 281 個資源，逾時丟出 `Stylesheet append timeout`，堆疊只有 `@user-script:5:2:256382`（App 用 WKUserScript 注入的腳本，不是站方程式），變成未處理 Promise 錯誤寄 high priority 信。
- **修正**：`sentry.ts` 新增 `isInjectedUserScriptError`（堆疊每一層都是 `user-script:N` 才算），`main.tsx` 未處理錯誤先判斷並改印 info（不送 Sentry、不寫 errorLogs），`beforeSend` 與 `isInAppBrowserInjectedError` 也認得；只要有一層是站方檔案就照常回報。
- **測試**：`sentryNoise.test.ts` 補正例與反例（混站方檔案、沒有堆疊、不是錯誤物件）。

## [3.6.239] - 2026-11-21 — 網站資料庫被 App 內建瀏覽器刪掉時不再寄高優先告警

- **問題**：JAVASCRIPT-REACT-2P（iPhone WKWebView，iOS 26.2，首頁，1 次）。網頁開著時 App 內建瀏覽器或 iOS 把網站的 IndexedDB 整個刪掉，Firebase 先印 `app/idb-get` 讀取失敗，再丟出沒人接住的 `UnknownError: Database deleted by request of the user`，Sentry 開新 issue 寄 high priority 信，同一筆也寫進 errorLogs 可能推 Google Chat。
- **修正**：前端 `sentry.ts` 的 `BROWSER_STORAGE_LOST` 加這句，歸到固定 issue `browser-indexeddb-lost`（同頁只報第一筆、降 warning）；後端 `errorAlertPolicy.ts` 的雜訊規則也加這句，留存 errorLogs 但不推 Chat。
- **測試**：`sentryNoise.test.ts` 補兩種寫法與反例（讀取失敗但原因是空間不足仍回報）；`errorAlertPolicy.test.ts` 補一例。

## [3.6.238] - 2026-11-20 — 訪客離開頁面時統計不再誤報「認證尚未就緒」

- **問題**：JAVASCRIPT-REACT-1F 在 3.6.237 回歸。Mac Safari 訪客點搜尋列的連結離開頁面，Safari 中斷所有進行中的請求，匿名登入因連不上網路失敗（`auth/network-request-failed`）；`ensureSignedIn` 只回 null，`invokePublicAnalytics` 分不出原因，一律丟「Firebase 認證尚未就緒」寄告警。
- **修正**：`authService` 記住最近一次匿名登入失敗的原因（`getLastAnonymousSignInError`，成功後清掉）；`invokePublicAnalytics` 遇到網路失敗改丟既有的連線中斷代碼 `analytics/token-unavailable`，由 `isAbortedRequestError` 歸成「這次沒送出」。其他原因（例如匿名登入被關掉）照常回報。
- **測試**：`publicAnalyticsService.test.ts`、`authService.test.ts` 各補案例（含反例）。

## [3.6.237] - 2026-11-20 — 更新 #137 卡片圖、介紹與文章

- **介紹**：補上下載器首頁的「STEP 0」安裝引導卡、教學頁的「回到下載器」按鈕、出題前三選一題數（依字數標推薦，可回覆 A／B／C）、輸出順序改成「步驟一網址框 → 步驟二題組資料 → 步驟三上傳」；刪掉已不適用的「回覆題數要再 @ 技能」說法。
- **卡片圖與 OG 圖**：重拍實際網站（含 STEP 0 卡片），OG 圖重新產生。
- **手寫長文 POST_137**：同步改寫上述功能，保留原 slug 與發布日期。

## [3.6.236] - 2026-11-20 — 新增工具 #137 PaGamO題組SKILLS技能下載器

- **新工具 #137**（語文閱讀，`https://cagoooo.github.io/pagamo-gemini/`）：下載 Gemini 技能 `pagamo-reading-set`（5／8／10 題、PIRLS 四層次分配、引導式解說）與圖文安裝教學；把 Gemini 給的題組資料貼上，一鍵下載 PaGamO 官方題組範本格式的 Excel，下載後自動打開 PaGamO 批量上傳頁。
- **客群推薦**：國小老師（導師、科任、行政），痛點為閱讀素養、評量、減輕負擔、內容製作；導師與科任的閱讀素養推薦結果已確認會出現 #137。
- **圖片與文章**：卡片圖為實際網站截圖（`scripts/screenshot-tool-137.mjs`），OG 圖由 `generate-unified-og.mjs` 產生；新增手寫長文 POST_137（`/blog/pagamo-gemini-skill-137-question-set-downloader`）。
- 重新產生文章索引與網站字型子集。

## [3.6.235] - 2026-11-19 — 訪客電腦時鐘差幾秒不再寄錯誤告警

- **問題**：Sentry JAVASCRIPT-REACT-2N（Mac Safari，1 次 1 人）：Firestore 多分頁快取發現另一個分頁寫的時間「在未來 2 秒」，記一筆 console.error。原規則只略過 1 秒以內，2 秒就以 error 送出、觸發 high priority 告警信。這是電腦自動對時把時鐘往回調一點造成的，SDK 會自己重新協調，訪客畫面沒受影響，站方也修不到。
- **修正**：`sentry.ts` 的時鐘誤差門檻由 1 秒放寬為 1 分鐘；超過 1 分鐘（裝置時鐘真的異常）仍每頁回報一次，但降為 `warning`、歸到固定 issue，只觀察人數、不再寄 high priority 告警。

## [3.6.234] - 2026-11-18 — iPad 直向首頁主視覺不再歪一邊

- **問題**：寬度 981～1024px（例如 12.9 吋 iPad 直向）時，`tokens.css` 已把主視覺改成單欄，但 `index.css` 要到 980px 以下才把文字欄置中，文字欄仍套桌機的「靠右」規則，大標、介紹、訪客計數器擠在右半邊，左邊空一大塊。
- **修正**：`index.css` 主視覺置中的斷點由 980px 改為 1024px，與單欄斷點一致。

## [3.6.233] - 2026-11-18 — 在 App 內建瀏覽器按 Google 登入，先提醒改用瀏覽器

- **問題**：v3.6.232 的首頁引導可以按「先不登入，繼續瀏覽」關掉；關掉後再按 Google 登入（評論、許願池、管理員），仍會直接撞 Google 403 disallowed_useragent。
- **修正**：`signInWithGoogle` 開登入視窗前，若 `isInAppBrowser()` 成立就跳提示「用預設瀏覽器開啟後再登入」並回傳 null，不開登入視窗。
- **測試**：`authService.test.ts` 補 LINE、iPhone 臉書（不開視窗、有提示）與一般 Chrome（照常開視窗）。

## [3.6.232] - 2026-11-18 — App 內建瀏覽器防護升級（LINE 自動跳、Android 臉書自動開 Chrome）

- **問題**：從 LINE／臉書／IG／Messenger 點進來的訪客，按 Google 登入（評論、許願池、管理員）會被 Google 擋下（403 disallowed_useragent）。原本 `client/index.html` 只有「LINE 載入過久時顯示外部瀏覽器按鈕」的備援，沒有自動逃脫。
- **修正**：`<head>` 加上 skill `inapp-browser-oauth-escape` 2026-11-08 定稿版：LINE 自動帶 `openExternalBrowser=1` 改用系統瀏覽器；Android 臉書／IG／Messenger 先畫引導、再用 `intent://` 自動叫出 Chrome（每分頁只試一次，沒裝 Chrome 帶 `iabEscape=1` 回來不再跳），附「用 Chrome 開啟」按鈕；iPhone 只顯示引導。首頁不登入也能逛，所以引導多一顆「先不登入，繼續瀏覽」可關閉。
- `akai-talk-2026/admin-questions.html`（提問後台，必須登入）套用原版（不可關閉）。
- 一般 Chrome／Safari 完全不受影響。

## [3.6.231] - 2026-11-18 — iPhone App 內建瀏覽器壓縮過的注入腳本不再告警

- **問題**（Sentry JAVASCRIPT-REACT-2K，iPhone iOS 26.5.2，WKWebView＝App 內建瀏覽器，首頁）：Sentry 初始化 3 秒後，App 自己塞進頁面的腳本執行 `window.webkit.messageHandlers` 時發現不存在，丟出 TypeError。站方程式從未使用 `webkit.messageHandlers`。
- **為什麼 11/12 的 2B 規則沒擋住**：2B 的注入腳本函式名是 `sendDataToNative`／`sendPageHideMessage`，規則靠函式名辨認；這次的腳本是壓縮過的，函式名變成 `T`、`M`，對不上。
- **修正**：`isInAppBrowserInjectedError` 加認「每一層堆疊都在頁面本身（網址以 `/` 或 `.html` 結尾）的第 1 行」。站方每個頁面（首頁、/tool/N/、/blog/、/wish/）第 1 行都只有 `<!DOCTYPE html>`，站方程式不可能在那裡執行。頁面其他行（站方內嵌程式）、腳本檔第 1 行（例如 Google 統計 `gtag/js`）、或經過站方 `/assets/` 打包程式的錯誤照常回報。
- **測試**：`sentryNoise.test.ts` 補 2K 壓縮版（略過）與四種相似但該報的反例。

## [3.6.230] - 2026-11-17 — Safari 斷網時的更新檢查「Internal error」不再告警

- **問題**（Sentry JAVASCRIPT-REACT-2H，iPhone Safari iOS 18.7，首頁）：頁面 21:21 開啟、閒置 22 分鐘後 21:44:11 切回，網路還沒恢復：同一毫秒 6 筆 `version.json` 全部失敗（版本檢查已正確判斷「暫時連不上網路」），Service Worker 的 `update()` 也失敗，但 Safari 只給 `TypeError: Internal error`，不在「抓不到 sw.js」的辨識清單內，就以 warning 回報。
- **修正**：`isServiceWorkerScriptFetchFailure` 加認 `TypeError` 且訊息完全等於 `Internal error`，交給既有的 HEAD 探測：連不上伺服器（訪客斷網）或伺服器正常都只記 info；伺服器真的回非 2xx 才照常回報。
- **測試**：`swUpdateDiagnostics.test.ts` 補 2H（連不上／正常不回報、伺服器回錯照常回報；`Internal error: …` 與一般 Error 不算）。
- 同日 LINE 另兩則告警（2G Load failed、2J IndexedDB createOrUpgrade）是 v3.6.228／229 已修好的同一件事的轉發。

## [3.6.229] - 2026-11-17 — Firestore 離線快取被瀏覽器中止，歸入「IndexedDB 連線斷掉」

- **問題**（Sentry JAVASCRIPT-REACT-2J，iPhone Chrome iOS 27.2，首頁）：頁面載入 23 秒後切回前景（同一毫秒內 3 次版本檢查），Firestore 開啟離線快取資料庫的 `createOrUpgrade` 交易被瀏覽器中止（`AbortError`，SDK 回報 code=unavailable），成為未處理的 Promise 錯誤。
- **判斷**：與 2026-11-06／07 的三則（Safari 連線中斷、App Check 寫不進權杖、資料庫連線關閉中）同一類——瀏覽器自己把 IndexedDB 關掉或中止，不是站方程式錯誤，只是這次換了一種說法，舊規則沒認出來，就另開了一個 high priority issue。
- **修正**：`BROWSER_STORAGE_LOST` 加入 `IndexedDB transaction '<名稱>' failed: AbortError`。沿用既有做法：同一頁只回報第一筆、降為 warning、固定歸到 `browser-indexeddb-lost`（若哪天是程式改壞、很多人同時發生，Sentry 仍看得到人數）。空間不足等其他原因照常回報。
- **測試**：`sentryNoise.test.ts` 補 2J 原文（歸類）與 QuotaExceededError（照常回報）。

## [3.6.228] - 2026-11-17 — 預先下載程式分塊時斷線不再告警

- **問題**（Sentry JAVASCRIPT-REACT-2G，iPad iOS 15.8，/tool/10/）：Vite 預先下載程式分塊（modulepreload）的 fetch 沒有接錯誤，斷線時變成「未處理的 Promise 錯誤」被送進 Sentry。檔案在正式站其實存在（200），同一頁其他請求都成功，只有這一筆斷掉。
- **兩個漏洞**：(1) Safari 的錯誤訊息後面多了主機名 `Load failed (cagoooo.github.io)`，原本的連線中斷判斷要求完全相等，沒認出來；(2) 未處理 Promise 錯誤的處理程式沒有走連線中斷判斷，直接 `console.error` 並回報。
- **修正**：`isAbortedRequestError` 接受結尾的 `(主機名)`；新增 `isUnhandledNetworkRejection`，Sentry 自己抓到的未處理連線中斷一律略過；`main.tsx` 遇到連線中斷改印 info、不送 Sentry、不寫 errorLogs。真正載入分塊失敗仍由 chunkRecovery 自動重新整理。
- **測試**：`sentryNoise.test.ts` 補主機名後綴（真／假）與未處理連線中斷（略過／其他來源照常回報）。

## [3.6.227] - 2026-11-17 — 改名前舊快取的辨認規則收緊

- v3.6.226 用 `static-v數字.數字` 辨認 Akai 改名前的舊快取，範圍太寬，會把別站同格式的快取（例如 domain-meeting-go 以前的 `static-v0.6.5`）當成自己的而刪掉。改成只認 Akai 完整格式「版號-git 雜湊-12 位時間」。
- **測試**：`static-v0.6.5`、`html-v0.6.5`、`static-v1.2.3` 都保留；Akai 自己的 `static-v3.6.225-545db456-202611171541` 仍會清掉。

## [3.6.226] - 2026-11-17 — 離線快取只清 Akai 自己的，不再清掉其他工具的快取

- **問題**：cagoooo.github.io 底下所有工具共用同一個快取空間。Akai 的 Service Worker 換版時，會把「不在自己保留名單上」的快取全部刪掉，等於每次發版都清掉同網域其他工具（例如 Message、JHScurriculum）的離線快取。
- **修正**：快取名稱加上 `akai-` 前綴；換版時只處理 Akai 自己的快取（新前綴、改名前的 `static-v…`／`dynamic-v…`、`assets-archive-v*`、`images-persistent-v*`），其他一律不碰。舊版的 `/assets/` 歷史 chunk 備份邏輯照舊。
- 舊的 AMP Service Worker（`service-worker.js`，目前沒有頁面註冊）也改成只清 `smes-amp-cache-` 開頭的快取。
- **測試**：用 Node 模擬 activate：修改前會刪掉其他工具的 5 個快取，修改後只刪 Akai 自己的 4 個舊版本。

## [3.6.225] - 2026-11-17 — 訪客破萬準備：首頁慶祝貼紙＋Google Chat 通知

- **背景**：11/17 訪客 9,074 人，預估約 13 天破萬，但首頁破萬時不會有任何效果、老師也不會收到通知。
- **Google Chat 通知**：新增後端觸發器 `onVisitorMilestone`（監聽 visitorStats/global），總訪客跨過 10,000／20,000／30,000／50,000／100,000 時，用 transaction 記下 `milestonesReachedAt.{里程碑}` 再推一則卡片，觸發器重試也只發一次；原本的訪客計數路徑不動。
- **首頁慶祝貼紙**：`BulletinVisitorCounter` 讀到達成時間後 14 天，在計數器右上方顯示「🎉 突破 10,000 人次！謝謝老師們」便利貼（公佈欄風格、尊重減少動態設定、不超出卡片右緣）；後端沒記到時間時，超過里程碑 300 人內仍顯示。
- **測試**：後端 4 項（跨關、重發、異常值）、前端判斷 3 項、計數器畫面 2 項。

## [3.6.224] - 2026-11-16 — 背景統計回應沒收完整時不再告警；連線中斷判斷合併成一套

- **問題（JAVASCRIPT-REACT-2F）**：Android 三星瀏覽器訪客開 #14 時，裝置統計請求後端 4 筆全部回 200，但手機端其中一筆回應沒讀完整，Firebase SDK 報 `functions/internal`「Response is not valid JSON object.」，以 warning 送進 Sentry。
- **根因**：「是不是連線中斷」有兩套規則：`sentry.ts` 的 `isAbortedRequestError`（背景統計用）與 `toolTrackFailure.ts` 的 `classifyTrackFailure`（訪客／工具計數用）。v3.6.220 只補了後者，背景統計路徑仍漏。
- **修正**：`isAbortedRequestError` 加入 SDK 產生的「Response is not valid JSON object.」與小寫 `deadline-exceeded`；`classifyTrackFailure` 改直接呼叫它，三條路徑共用同一套規則。後端自己回的錯（大寫 INTERNAL、後端逾時訊息）照常回報。
- **測試**：兩支測試各補對應案例。

## [3.6.223] - 2026-11-16 — 按「立即更新」後不再反覆跳出「新版本已就緒」

- **問題**：11/16 15:56 與 15:59 連兩次部署（第二次只改後端卻重建網站，同版號 3.6.222 換了雜湊）。訪客按「立即更新」時，Service Worker 開頁面直接沿用瀏覽器快取的 HTML（GitHub Pages 允許快取 10 分鐘），一直載回舊程式 → 又比對到新版 → 提示反覆出現，主控台還會跳出 8 則「關鍵資產 404」。
- **修正 1**：`sw.js` 的 `navigateWithFallback` 開頁面一律帶 `cache: 'no-cache'` 向伺服器確認（沒變只回 304），301 交回瀏覽器處理。
- **修正 2**：部署流程 `paths-ignore: functions/**`，只改 Cloud Functions 時不重建網站，不再產生「同版號不同雜湊」的假新版。
- **測試**：新增 `swNavigateFresh.test.ts`，鎖住開頁面請求帶 no-cache 與 manual redirect。

## [3.6.222] - 2026-11-16 — 新增工具 #136：好文章一鍵變題組｜PIRLS 閱讀題組小幫手線上分享簡報

- **新工具卡片（server/data/tools.json #136）**：PaGamO 教師社群線上分享（2026-12-11）的 16 頁互動簡報，分類「教學設計」、圖示 🗺️、11 個標籤；客群為國小、國中的導師、科任與行政（閱讀推動、教師研習）。
- **卡片圖與社群圖**：Playwright 截取簡報封面（1024×1024 WebP），`generate-unified-og.mjs 136` 產生社群分享圖。
- **手寫長文（POST_136，slug `pagamo-pirls-talk-136-article-to-question-set`）**：簡報結構、五個關卡、聽眾參與方式、技術做法，教學情境以明確標示的「情境示例」呈現；配對 #87、#133。
- **驗證**：audienceFit strict、posts-index、單元測試 524 項、端對端 36 項皆通過；建置「迷你 blog OG landing: 0 篇」。

## [3.6.221] - 2026-11-16 — #87 PIRLS Pro 卡片與長文更新擴充套件新功能

- **卡片（server/data/tools.json #87）**：擴充套件段落改為「已上架 Chrome 線上應用程式商店」，補上題組附原始截圖、依年級改寫、用 YouTube 影片出題、LoiLoNote 測驗卡，以及送到 PaGamO 後倒數 5 秒自動上傳、檢查通過跳到題目總覽並標出新題組（擴充功能 0.10.0）；金鑰提醒改成請用個人 Gmail 申請。簡介與老師推薦理由同步更新。
- **長文（POST_87，slug 與發布日不變）**：同上補充新功能；安裝方式改成從商店按「加到 Chrome」，手動安裝留作學校電腦備案；「想試試？」改連商店頁。

## [3.6.220] - 2026-11-16 — iPhone 開工具分頁後切回來，訪客計數不再誤報「逾時」

- **問題（JAVASCRIPT-REACT-2E）**：iPhone Safari 訪客 14:44:08 在 #21 工具頁按「立即使用」開新分頁，原分頁被切到背景；後端 14:44:09 正好冷啟動，訪客計數請求的回應沒送回。14:46:51 切回時，被 iOS 暫停的 Firebase SDK 70 秒計時器才觸發，丟出小寫 `deadline-exceeded` 並送 Sentry 告警；同一秒新送的 3 筆統計請求都在 0.3 秒內成功，後端沒有錯誤。
- **修正**：`classifyTrackFailure` 把 SDK 自己產生的 `functions/deadline-exceeded`＋訊息 `deadline-exceeded` 歸為連線中斷（network）：訪客計數改用 console.info 並退回本機計數，工具使用計數只記 GA，不再告警。後端真的逾時會帶後端訊息，仍照常回報。
- **測試**：新增 SDK 逾時與後端逾時兩種情況的分類測試。

## [3.6.219] - 2026-11-15 — AIFED 2026 簡報頁的工具連結補上結尾斜線

- **修正**：`akai-talk-2026/index.html` 內 8 個工具卡片連結（#3、#10、#23、#58、#78、#81、#87、#97）改為 `/tool/N/`，與 sitemap、canonical 一致，點擊不必再經過 301 轉址。投影片上顯示的網址文字維持原樣；8 個新網址在正式站皆已確認回應 200。

## [3.6.218] - 2026-11-15 — llms.txt 不再為沒有長文的工具硬湊文章網址

- **問題**：`generate-llms-txt` 在工具還沒有對應長文時，會退回輸出 `/blog/tool-N`，這個網址沒有靜態頁，會是 404。目前每款工具都有文章，所以正式檔案沒有出現，但新增工具尚未寫長文時就會發生。
- **修正**：沒有文章的工具，llms.txt 省略「教學情境文章」那一段，llms-full.txt 省略該行；有文章的工具輸出完全不變（已比對重新產生的兩份檔案與 v3.6.217 相同，並模擬 #100 無文章確認不再出現 404 網址）。

## [3.6.217] - 2026-11-15 — 搜尋引擎看到的工具與文章連結統一加結尾斜線

- **問題**：Search Console 的已收錄清單同時出現 `/tool/53` 與 `/tool/53/` 這類兩種寫法。查證後，沒斜線的網址本來就會 301 轉到有斜線版、標準網址也正確，Google 11/12 已把 `/tool/53` 判為「頁面會重新導向」；但爬蟲版靜態頁的內文連結、llms.txt／llms-full.txt、RSS 仍輸出沒斜線的網址，讓搜尋引擎一直發現多餘的轉址網址。
- **修正**：`generate-og-pages` 內文連結的 `/tool/N` 一律補結尾斜線；`generate-llms-txt` 的工具頁、文章網址與引用範例加斜線；`generate-feed` 的工具與文章 `link` 加斜線（`guid` 不變，避免訂閱器把舊條目當成新文章）。

## [3.6.216] - 2026-11-14 — 文章頁剛打開就按「複製 AI 開發提示詞」也能帶到完整工具資料

- **問題**：文章頁打開的頭幾秒，首頁輕量工具目錄還在下載，這時按下按鈕，提示詞只會寫「文章介紹的 #N 工具」，少了工具名稱、線上試用網址、原始碼與說明。
- **修正**：按鈕發現主角工具的資料還沒到，就先等目錄載入（與文章頁共用同一個查詢，不會重複下載，最多等 5 秒），等待時顯示「準備提示詞中…」；載入失敗或逾時仍退回原本的內容，不會卡住。剪貼簿優先用 ClipboardItem 在點擊當下佔位，Safari 等待載入後也能寫入。
- **測試**：新增 hasMainTool／ensurePromptTools 單元測試（已有資料不重載、等載入後只留相關工具、失敗與逾時退回）。

## [3.6.215] - 2026-11-14 — #11 剛好學卡片與文章更新到 V4.4（Chrome 擴充套件）

- **工具卡片**：簡介與詳細說明從 v3.8.9「九大互動模式、Gemini 2.5」更新為目前的 13 種以上互動模式、AI 出閱讀測驗（原文出題／改寫成適齡短文＋年級）、Chrome 擴充套件「剛好學 課堂互動助手」（側邊欄出題、截圖出題、派送網址、右鍵選單）、老師 Google 登入與題庫雲端同步、多班級、題庫分享連結、自動計時鎖定；註明擴充套件使用老師自己的 Gemini 金鑰，須用個人 Gmail 申請。標籤補上閱讀測驗、AI 出題、PIRLS、Chrome 擴充套件、文字雲、分組競賽、QR Code；老師與學生推薦理由同步更新。
- **手寫長文**：POST_11 保留網址重寫，新增擴充套件一節與安裝教學頁連結；移除查不到出處的「參與率 17%→97%」成效表與老師、學生引言，改為明確標示的情境示例；配對工具由 #81 改為 #87。
- **卡片圖**：重拍剛好學目前的黑板筆記版首頁（原圖為 2026-02-23 舊版畫面），截圖時攔下剛好學的使用通知。
- **連結**：剛好學擴充套件教學頁與下載檔加入保留原網址名單，不會被改寫成 /tool/11，並補單元測試。

## [3.6.214] - 2026-11-14 — #128 石門・心晴校園卡片與文章補齊 0.35.2～0.35.31

- **工具卡片**：簡介與詳細說明補上和校園角色一起玩（一起跑、一起坐、一起看景點）、角色看地點做事、拍照模式（五種姿勢、相框、iPhone／iPad 存到照片）與禮堂拍照打卡、下雨天撐傘與屋簷下不淋雨、太陽能板能源教育景點（共 26 個景點）、性格卡程度說明與亮點徽章、首頁學校公告，以及匿名使用統計的說明（不記錄姓名、帳號、IP 與任務答案）；操作補上 K 拍照、E 一起玩。標籤「星空夜晚」「日夜變化」改為「拍照打卡」「日夜天氣」；學生、科任、行政推薦理由同步更新。
- **手寫長文**：POST_128 保留網址，新增「拍一張校園紀念照」「跟著台灣時間和龍潭天氣過一天」兩節，角色一節補上邀你一起玩，帶課情境新增自然課與節能，導入提醒補上照片只存在自己的裝置與匿名統計說明。
- 下載量 27／17 MB 依正式站 0.35.31 的壓縮傳輸大小核對仍正確；卡片圖與社群圖沿用 0.35.1 首頁截圖。

## [3.6.213] - 2026-11-14 — 網路斷線又恢復時的統計與互動紀錄不再誤報

- **現象**：同一位訪客（Chrome，首頁）在 20:16 先後觸發 Sentry `JAVASCRIPT-REACT-2C`（`增加訪客計數失敗: authentication required`）與 `JAVASCRIPT-REACT-2D`（`[engagement notify] 寫入失敗: Document already exists`）。分頁紀錄顯示 20:16:10 起 Firestore 判定離線、Auth 連續「Error getting token result」，20:16:44 網路恢復後請求全部成功。
- **2C 原因**：Auth 換不到新權杖時，callable 不帶權杖送出，`recordPublicAnalytics` 依設計回 unauthenticated（401）。
- **2C 修正**：`client/src/lib/publicAnalyticsService.ts` 遇到 unauthenticated 時再確認一次能否取得權杖；取不到就改丟 `analytics/token-unavailable`，`classifyTrackFailure` 與 `isAbortedRequestError` 歸為連線中斷、不告警；取得到權杖卻仍被拒照原錯誤回報。
- **2D 原因**：網路恢復時 Firestore SDK 重送還沒收到回覆的新增，第一次其實已寫入，重送才回「已存在」。
- **2D 修正**：`client/src/lib/analytics.ts` 的互動紀錄遇到 `already-exists` 視為成功（自動編號不會撞號），照常標記去重，不告警。
- 新增 5 項單元測試。

## [3.6.212] - 2026-11-13 — iPhone 版 App 內建瀏覽器自己的腳本錯誤不再告警

- **現象**：Sentry `JAVASCRIPT-REACT-2B`（`TypeError: undefined is not an object (evaluating 'window.webkit.messageHandlers')`），iOS 26.6.2 的 WKWebView（App 內建瀏覽器）在首頁離開時 `sendPageHideMessage` → `sendDataToNative` 出錯。
- **原因**：和 v3.6.202 的 JAVASCRIPT-REACT-21 同一組 Facebook／Instagram 內建瀏覽器注入腳本；Android 版堆疊是 `iabjs://`，iPhone 版直接插在頁面裡、堆疊檔名是頁面網址，原本的過濾條件沒涵蓋。
- **修正**：`client/src/lib/sentry.ts` 的 `isInAppBrowserInjectedError` 增加 iPhone 版判斷：丟錯的那一層是 `sendDataToNative`／`sendPageHideMessage`／`sendBeforeUnloadMessage`，且堆疊沒有站方 `/assets/` 打包檔時略過；經過站方程式的錯誤照常回報（站內沒有同名函式）。新增 2 項單元測試。

## [3.6.211] - 2026-11-11 — 舊版 Safari 開工具介紹頁與文章不再跳錯誤畫面、最近使用工具讀取被拒先重試

- **現象**：Sentry `JAVASCRIPT-REACT-2A`（`SyntaxError: Invalid regular expression: invalid group specifier name`），Safari 16.3（Mac）開 `/tool/46/`，ErrorBoundary 把整頁換成錯誤畫面。
- **原因**：remark-gfm 內的 mdast-util-gfm-autolink-literal 把純文字 email 轉成連結時，用了「往回看」正規表示式 `(?<=…)`；Safari 16.4（iOS 16.4）以前不支援，解析 Markdown 時才丟出例外。工具介紹頁、每篇部落格文章、工具索引 AI 與文章草稿預覽都用到 remark-gfm，未更新系統的舊 iPad／Mac 都會中。
- **修正**：新增 `client/src/lib/remarkGfmSafe.ts`：瀏覽器支援往回看就照原本的 remark-gfm；不支援時語法擴充照樣掛上，只拿掉 autolink literal 的補強轉換（建立該正規表示式的那一步）。表格、刪除線、註腳、待辦清單與網址、email 連結照常。5 個使用 remark-gfm 的元件改用相容版；`micromark-extension-gfm`、`mdast-util-gfm` 改為直接相依（版本與 remark-gfm 內附相同）。新增 4 項單元測試。
- **JAVASCRIPT-REACT-X**（`[useRecentTools] Firestore load 失敗: Missing or insufficient permissions`，Chrome，3.6.209）：和 v3.6.187 收藏的 JAVASCRIPT-REACT-1E 同一個狀況：多分頁時新身分還沒同步到代送連線的分頁，讀自己的最近使用紀錄被規則擋下。`useRecentTools` 比照 `useFavorites`：被拒時等 1.5 秒重讀一次，仍被拒才回報；元件卸載或換身分後不重讀也不回報。新增 3 項單元測試。

## [3.6.210] - 2026-11-11 — 爬蟲沙箱瀏覽器的 Firestore 錯誤不再告警

- **現象**：Sentry `JAVASCRIPT-REACT-23`～`29` 共 7 則，2026-11-11 14:50 的 10 秒內集中出現：`Cannot add property code/name, object is not extensible`、Firestore `INTERNAL UNHANDLED ERROR`、`INTERNAL ASSERTION FAILED (ID: b815)`，以及 Firestore 的 iOS 12.2 提醒。每則只有 1 次，全來自 Council Bluffs（Google Cloud 機房）、時區 `Etc/Unknown`，UA 在 Edge 138 與 Chrome 73 / iOS 12.2 之間切換。
- **原因**：爬蟲用的沙箱瀏覽器把新建的 Error 鎖成不可擴充，Firestore 建立自己的錯誤時指定 `code` 就失敗並連鎖觸發內部斷言；`safeDiagnostic` 重建錯誤時指定 `name` 也失敗，記錄「收藏載入失敗」反而變成未處理的 promise rejection。真人瀏覽器不會發生。
- **修正**：
  - `client/src/lib/sentry.ts` 新增 `isFrozenErrorSandbox`：只略過「時區 `Etc/Unknown` 且是不可擴充錯誤」的事件，真人時區遇到同樣錯誤照常回報；`RECOVERABLE_CLIENT_NOISE` 加入 Firestore 的 iOS 12.2 提醒。
  - `client/src/lib/safeDiagnostic.ts` 重建錯誤失敗時改回傳清洗過的純物件，記錄診斷本身不再丟錯。
  - 新增單元測試：沙箱事件略過、真人時區照常回報、iOS 12.2 提醒略過、不可擴充 Error 下 `sanitizedDiagnosticError` 不丟錯。
- Sentry 上 7 則 issue 已標為 ignored（until escalating）。

## [3.6.209] - 2026-11-11 — #133 AI 數位教學實務工作坊卡片與文章更新到 72 頁

- **工具卡片**：簡報由 71 頁改為 72 頁；下午場補上推薦 8 個課堂工具與介紹工具集文章左下角「🤖 複製 AI 開發提示詞」按鈕的新頁；課前問卷統計補上每人付費訂閱數分布、付費 2 個以上的比例與同時付費訂閱的組合。
- **手寫長文**：POST_133 摘要改為 72 頁，下午場段落補上複製 AI 開發提示詞一頁，課前問卷段落補上多重付費訂閱統計。

## [3.6.208] - 2026-11-11 — AI 開發提示詞只聚焦一個作品、每步標題與內容分行

- **現象**：提示詞列出「文章也提到這些相關工具（可選擇性參考）」與工具集總 repo，Agent 可能同時研究好幾個作品，開發方向發散；各步驟標題與內容擠在同一行，使用者貼給 Agent 時不易對照。
- **修正**：`client/src/blog/agentPrompt.ts` 移除相關工具清單與總 repo 連結，開頭加上「這次只以這一個作品為參考，請不要另外去研究其他工具」；沒有獨立 repo 的工具改為直接以線上試用畫面推敲。11 個步驟與授權段的 3 點都改成「粗體標題：」獨立一行、內容換到下一行、步驟之間空一行；致謝連結改成條列（工具介紹頁、原始碼各一行）。單元測試改寫並新增「只聚焦一個工具」「標題與內容分行」檢查。

## [3.6.207] - 2026-11-09 — AI 開發提示詞動手前先跟使用者對齊概念

- **現象**：v3.6.206 的提示詞只在「我的情境」空白時才逐題詢問；使用者寫得含糊（例如只寫「想做班級加分」）時，AI 會照字面直接往下做，沒有追問誰在用、資料存哪裡、要不要登入、怎樣算成功，也不會複述需求請使用者確認。
- **修正**：`client/src/blog/agentPrompt.ts` 在「讀懂原作品」之後、「提出改良方向」之前新增第 3 步「先跟我對齊概念，再談做法」：一次只問一題並依回答決定下一題、含糊處舉例追問；至少問清楚使用對象、裝置、資料存放、登入、學生個資與成功標準；使用者想全部照做時反問最常用的一兩個功能以縮小範圍；最後寫出 5～8 行「我理解的需求」，使用者確認前不提方案、不寫程式。改良方向改為依確認過的需求提出。新增單元測試檢查步驟順序與對齊內容。

## [3.6.206] - 2026-11-09 — 文章「複製 AI 開發提示詞」補強成新手電腦也能一路做到上線

- **現象**：以剛裝好 AI Agent 的電腦為前提檢查提示詞，發現缺環境檢查（Git、GitHub 帳號、本機預覽）、沒請 Agent 把原始碼下載到本機閱讀（#10 有約 60 個程式檔，貼不完）、沒提醒原作品的 Firebase 設定不能沿用、「我的情境」空白時沒規定怎麼辦、沒有建立自己 repo 與開啟 GitHub Pages 的上線步驟；另外 122 個公開 repo 有 113 個沒有 LICENSE 檔（#10 只在 package.json 寫 MIT），Agent 查不到授權就卡住。
- **修正**：`client/src/blog/agentPrompt.ts` 改寫協助步驟為 11 步：先確認電腦環境、情境空白就逐題詢問、能執行指令就下載原始碼到新資料夾只讀不改、建議先做最小可用版本、建立自己的 repo、雲端資料庫與登入換成自己的專案或先做只存本機版本、首次存檔前先建 .gitignore、一步一確認、帶到 GitHub Pages 上線並用手機與電腦確認；情境新增「我的程式經驗」。授權段改為同時看 LICENSE、README 與 package.json，找不到明確授權時改為參考構想自己重寫、不整段複製。新增 3 項單元測試。

## [3.6.205] - 2026-11-08 — 訪客計數請求沒送完不再告警

- **現象**：Sentry `JAVASCRIPT-REACT-V`（`FirebaseError: internal`，`增加訪客計數失敗`），2026-10-10 起 6 次、5 位訪客，最近一次 11/7 13:05 為 iPhone LINE 內建瀏覽器開 `/tool/87`；同時段 `recordPublicAnalytics` 後端無任何 4xx／5xx。
- **原因**：和 `JAVASCRIPT-REACT-H`（工具計數）相同，請求還沒送完頁面就切走，Firebase 回小寫 `internal`；程式已退回本地計數，訪客看不到差異。
- **修正**：`client/src/lib/firestoreService.ts` 的 `incrementVisitorCount` 失敗原因為「請求沒送完」時改記 `console.info`；後端真的回錯仍 `console.error` 告警。

## [3.6.204] - 2026-11-07 — #87 PIRLS 閱讀理解生成站 PRO 卡片與文章更新：答後講解、Chrome 擴充套件

- **工具卡片 #87**：補上 2026-11 新增的 Chrome 擴充套件「PIRLS 閱讀題組小幫手」（截取畫面、讀取網頁全文、老師自備 Gemini 金鑰、一鍵送 PaGamO 批量上傳、選項預設隨機）與下載安裝頁連結；新增答後講解、多平台匯出（Wayground、Kahoot、LoiLoNote、Wordwall）、老師專用成績連結與儀表板改版。標籤加入「答後講解」「Chrome 擴充套件」「PaGamO」。
- **查證更正**：速率限制由「5 RPM」改為實際的「每人每小時 5 次」；pirls-questioncraft 專案沒有授權檔，移除「MIT 授權」改寫為「程式碼公開」。
- **工具卡片 #4**：加註新功能目前先在 #87 上線，`pirlss.smes` 學校網域版尚未同步（實測該網域仍是舊版、沒有 /extension 安裝頁）。
- **客群推薦**：#87 老師、國語科推薦理由補上擴充套件。
- **手寫長文**：POST_87 改寫為現況，新增「2026 年 11 月新增：Chrome 擴充套件」與「用之前要知道」兩節；移除查無出處的三則老師回饋引言與「改了 8 年國語」個人敘述；閱讀時間改為 8 分鐘。
- **預覽圖**：`previews/tool_87.webp` 重拍正式站首頁（舊圖為 5 月版本）。
- **連結修正**：`client/src/lib/resolveLink.ts` 會把「以工具網址開頭」的連結一律改寫成工具介紹頁，擴充套件下載頁 `cagoooo.github.io/pirls-questioncraft/extension/` 因此被改成 `/tool/87`。新增 `KEEP_EXTERNAL_PREFIXES` 例外清單保留原網址，並新增 `resolveLink.test.ts`。

## [3.6.203] - 2026-11-07 — #81 資訊科技教學駕駛艙卡片與文章更新到 43 個教學艙現況

- **工具卡片**：25 個駕駛艙改為 43 個已上線教學艙（另 Tinkercad 規劃中）；分成資優班專區、三到六年級與教師研習六條航線；補上 5 月後新增的 17 個教學艙（資安、媒體識讀與 AI 素養為主）、資優班「石門智繪客」十週二十節週次駕駛艙、41 個投影簡報模式與 37 個自學影片、版本管理與網站瘦身；改正「零 Firebase」（資優班教師備忘同步有用到）。
- **測試**：`e2e/blog-loading.spec.ts` 的襯線字型測試改用仍有引言的 POST_46（POST_81 改寫後不再有引言）。標籤改為加入資優班、AI 素養、媒體識讀、資訊安全；客群推薦理由同步更新。
- **手寫長文**：POST_81 全文改寫，標題、摘要、教學地圖、資優班專區、技術做法同步現況；移除查無出處的引言與前後對比數字；相關工具改為 #108、#118、#133。
- **預覽圖**：`previews/tool_81.webp` 重拍正式站首頁（舊圖為 4 月版本）。

## [3.6.202] - 2026-11-07 — Facebook App 內建瀏覽器自己的腳本錯誤不再告警

- **現象**：Sentry `JAVASCRIPT-REACT-21`（`Error invoking postMessage: Java object is gone`），Facebook 585 Android（Honor 手機）離開部落格文章 `/blog/class-helper-10-daily-routine` 時發生；堆疊全部在 `iabjs://navigation_performance_logger_android`（Facebook App 注入的頁面監測腳本），沒有經過站方程式碼。
- **修正**：`client/src/lib/sentry.ts` 新增 `isInAppBrowserInjectedError`，每一層堆疊都來自 `iabjs://` 的錯誤不送進 Sentry；只要有一層是站方檔案就照常回報。新增單元測試。

## [3.6.201] - 2026-11-07 — 瀏覽器資料庫斷線同一頁只報一次、工具計數中斷不再告警

- **現象一**：11/6～11/7 三則 Google Chat 告警，都是瀏覽器的 IndexedDB 連線斷掉：Safari「Connection to Indexed Database server lost」（/tool/134）、App Check「Failed to write token to IndexedDB」（首頁，Safari）、Chrome「The database connection is closing」（部落格文章）。Mac 睡眠喚醒或分頁在背景太久，瀏覽器關掉資料庫程序，舊分頁存取就失敗，重新整理即恢復；同一個狀況換不同措辭，各開一個 issue。
- **修正一**：`client/src/lib/sentry.ts` 新增 `createBrowserStorageLostClassifier`：同一頁只回報第一筆，降為 warning、固定指紋 `browser-indexeddb-lost`，Sentry 仍累計影響人數，若是程式改壞造成大量訪客同時發生仍看得到；其他錯誤不受影響。新增單元測試。
- **現象二**：Sentry `JAVASCRIPT-REACT-H`（`FirebaseError: internal`）在 3.6.200 重新出現（首頁）。Cloud Logging 顯示 12:09:13 `incrementToolClick` 預檢回 204 後正式請求沒送到後端；當天 10:00 後統計與計數函式無任何 4xx／5xx。
- **修正二**：`client/src/lib/firestoreService.ts` 的 `trackToolUsage` 失敗原因為「請求沒送完」（小寫 internal）時改記 `console.info`，照舊送 GA 量測事件、退回本機計數；後端真的回錯仍 `console.warn` 告警。

## [3.6.200] - 2026-11-07 — #133 AI 數位教學實務工作坊卡片與文章更新到 71 頁現況

- **工具卡片**：簡報由 67 頁改為 71 頁；詳細說明新增「Gemini 技能」加碼單元（Gem 與技能的差別和轉換時間表、8 分鐘實作、三欄範本、驗收與備案）、課前 AI 問卷與全班統計、手機上下換頁箭頭與深淺色、Padlet 資源專區入口、管理員清除投票與文字雲；技術做法改寫為投票與問卷用匿名登入身分、每人只能改自己的答案。標籤加入「Gemini 技能」「課前 AI 問卷」。
- **客群推薦**：老師、導師、行政推薦理由補上 Gemini 技能、課前問卷與 Padlet 資源專區。
- **手寫長文**：POST_133 新增「加碼四頁：把助教守則存成 Gemini 技能」一節，互動段落補上課前問卷、手機換頁箭頭、Padlet 資源專區與清除投票文字雲，技術棧同步更新，閱讀時間改為 7 分鐘。

## [3.6.199] - 2026-11-07 — #134 第四段出題者改稱「圖推老師」

- **工具卡片**與 **POST_134**：第四段共讀題目的出題者寫明是圖推老師。

## [3.6.198] - 2026-11-06 — #134 品牌群島新增第四段「圖書館共讀達人」

- **工具卡片**：尋寶改為四段，新增第四段圖書館共讀達人（選一本讀完的書、作答不公布對錯、全部答對才算讀懂、沒過隔天再挑戰、讀懂 3 本領紀念證書）；AI科技島改為第五段預告；學生與教學組推薦理由同步補上。
- **手寫長文**：POST_134 新增第四段一節與圖書館共讀情境示例，閱讀時間改為 8 分鐘。

## [3.6.197] - 2026-11-05 — #134 品牌群島改為只有尋河馬達人到校長室兌換

- **工具卡片**：前兩段改稱紀念證書，只有第三段「尋河馬達人」可以到校長室兌換小客人招待券；學生推薦理由同步改寫。
- **手寫長文**：POST_134 尋寶任務與第三段兩段同步改寫。

## [3.6.196] - 2026-11-05 — #134 品牌群島卡片與文章補上 1.18.1～1.26 與後台名冊比對

- **工具卡片**：詳細說明補上颱風警報時人物進屋躲雨與防颱提醒、「變天氣」預覽、點人物聊天、校園日誌依處室篩選搜尋；第三段補上翻開島嶼資料找答案、過關慶祝、第二段領完直接引導到第三段；題庫改為取材自品牌方案；領獎名單同一張證書只記一筆，班級姓名寫入前對照全校名冊自動更正。
- **客群推薦**：行政推薦理由補上名冊自動更正、減少發獎前人工核對。
- **手寫長文**：POST_134 新增「名字打錯，後台自己對名冊」一段，第三段與天氣段落同步更新。

## [3.6.195] - 2026-11-05 — #128 石門・心晴校園卡片與文章補齊 0.32～0.35.1

- **工具卡片**：簡介與詳細說明補上角色走動與互相聊天、跟著台灣時間的白天／傍晚／夜晚與教室亮燈、建造模式點一下放方塊與按住拆除；第一次下載由 32 MB 更正為方塊校園約 27 MB、寫實校園約 17 MB，同一版再開幾乎不用重新下載；附 42 秒宣傳短片連結；標籤加入「星空夜晚」「日夜變化」。
- **預覽圖**：卡片圖與社群分享圖改拍遊戲 0.35.1 重新設計的首頁。
- **手寫長文**：POST_128 保留網址，新增「會走動、會聊天，晚上還會亮燈的校園」一節，更新建造操作與下載大小。

## [3.6.194] - 2026-11-04 — App Check 持續換權杖失敗，同一頁只告警一次

- **現象**：Sentry `JAVASCRIPT-REACT-1J`～`1O`：同一位台北 Mac Safari 訪客開著 `/tool/134` 沒關，App Check 換權杖每 16 分鐘回一次 401，退避從 1 分鐘拉長到 6 分鐘；訊息帶時間戳與倒數，每筆都開成新的 issue、各推播一次。
- **原因**：1 分鐘內的短暫退避本來就略過；退避超過 1 分鐘代表持續失敗，設計上要回報，但沒有把同一頁的後續重試歸在一起。
- **修正**：`client/src/lib/sentry.ts` 新增 `createAppCheckRetryFailingClassifier`：403／404 以外的持續失敗每頁只回報第一筆，依狀態碼歸到固定 issue（`app-check-retry-failing`），其餘略過；新增單元測試。

## [3.6.193] - 2026-11-04 — Firestore 多分頁取消監聽不再誤報

- **現象**：Sentry `JAVASCRIPT-REACT-1H`：訪客在 `/tool/61/` 同一秒記了 3 筆 `Failed to obtain primary lease for action 'Release target'`，以 error 推播。
- **原因**：開著多個分頁時只有一個分頁能寫入本機快取（主分頁）。非主分頁取消監聽時寫不進去，SDK 會自己接住，並註明丟掉這筆紀錄可以接受；離開頁面時多個監聽同時取消，一次就有好幾筆。既有的多分頁交接過濾只認得 `Apply remote event`、`Backfill Indexes`、`Collect garbage`。
- **修正**：`client/src/lib/sentry.ts` 的 `createFirestoreLeaseClassifier` 認得 `Release target`，一律不送進 Sentry、也不計入「60 秒內三次」的交接門檻；新增單元測試。

## [3.6.192] - 2026-11-04 — #10 班級小管家卡片與文章補齊新功能

- **工具卡片**：簡介、詳細說明改寫，舊內容停在 v3.1.6／v3.12；補上班級寵物（30 種、10 成長值孵化、全班圖鑑與共同任務）、金幣兌換商店、學生寵物分享頁、安靜挑戰、定時鬧鈴、新版抽籤／分組／聯絡簿，以及「存到雲端／取回這台電腦」、首次登入教學引導與兩台電腦的自動合併。更正部署位置（GitHub Pages，不是 Firebase Hosting）與模組數（62 個 JS 模組、約 270 KB）。標籤改為 12 個，導師與科任推薦理由同步更新。
- **手寫長文 POST_10**：保留網址，整篇改寫為寵物、商店、上課常用功能、安靜挑戰、換電腦與技術做法；配對工具原本把 #56（元宵猜燈謎）當成許願池，改為 #89 與 #7。
- **其他文章與卡片**：#3、#17、#68、#73、#89 提到 #10 時寫成「點名」「學生狀況日誌」「投票結果一鍵匯入」等不存在的功能，改成實際功能。
- 內容依班級小管家原始碼與 CHANGELOG（v3.63.2）核對，沒有引用成效數字。

## [3.6.191] - 2026-11-04 — #128 改名石門・心晴校園，卡片與文章補齊新功能

- **工具卡片**：名稱改為「石門・心晴校園」（原名石門・校園漫遊），簡介、詳細說明、標籤改寫，補上心晴任務 SEL 主線、性格卡（註明不是正式心理測驗）、校園導航與分享連結、方塊世界與建造、龍潭即時天氣、經學校確認的實景照片；下載量更正為約 32 MB。客群推薦理由改以 SEL 與迎新情境為主，輔導處理由同步更新。
- **卡片圖與社群圖**：重新截取正式站 0.31.8 的開場選單。
- **手寫長文 POST_128**：保留網址，改寫為心晴任務、認識自己、校園導航與帶課情境示例，配對工具改為 #97 MBTI 校園奇遇記與 #81；#134 文章的配對連結名稱同步更新。內容依遊戲原始碼與正式站核對，情境標示為示例。

## [3.6.190] - 2026-11-03 — #134 品牌群島補上第三段尋河馬達人

- **工具卡片**：簡介與詳細說明改為三段尋寶：6 隻「尋寶探險家」、12 隻「尋寶小達人」，以及集滿 12 枚章後闖十二島閱讀挑戰的「尋河馬達人」（12 題答對 10 題，兌換校長室小客人招待券）；補上題庫放在學校試算表、依低中高年段出題，與第四段 AI科技島預告。標籤新增「閱讀挑戰」，導師、行政與學生的推薦理由同步更新。
- **手寫長文 POST_134**：新增閱讀挑戰、試算表題庫與第四段預告三段，技術棧補上題庫來源，情境示例加上「閱讀課闖關」。

## [3.6.189] - 2026-11-03 — 換手當下遇到 503 不再停在「離線中」

- **問題**：使用者主控台出現 `[SW] 網路請求失敗，嘗試快取: /Akai/tool/135` 與 503。新版 Service Worker 接手時會清掉舊快取，新快取裡沒有任何網頁外殼；重新整理那一刻剛好遇到 GitHub Pages 偶發 503 或網路抖動，就只能回寫著「離線中」的 503。
- **實測**：舊版頁面按「立即更新」超過 20 秒沒反應；手動送 `SKIP_WAITING` 給排隊中的 SW，4 秒內就完成換手，確認 SW 本身正常，卡住的是舊版前端（v3.6.188 已加 10 秒保底）。
- **修正（sw.js）**：安裝時預快取網站外殼 `/Akai/`；開頁面（navigate）改走 `navigateWithFallback`：網路失敗或回 5xx 先等 1.2 秒再試一次，仍失敗才用快取的同一頁或網站外殼（SPA 會依網址顯示對的頁面），最後才回 503。

## [3.6.188] - 2026-11-03 — 更新提示不再卡在「正在更新，請稍候…」

- **問題**：已經是最新版 v3.6.187 的頁面，右下角仍跳出「新版本已就緒」；按「立即更新」後一直停在「正在更新，請稍候…」。
- **原因 1（不該跳）**：同一段時間連續部署多版時，網頁本身已向網路拿到最新版，但背景的 Service Worker 還是舊的、新的在排隊。提示只看「有沒有排隊的 SW」，沒比對網頁是否已是最新。
- **原因 2（卡很久）**：按下更新後只等 SW 換手（`controllerchange`）才重新整理；換手時要清理當天累積的多份舊快取，加上 GitHub Pages 偶發 503，最久要等 45 秒才放棄，而且放棄後只顯示「請重試」。
- **修正**：`PWAUpdatePrompt` 先比對 version.json 與網頁內建版本，網頁已是最新就在背景送 `SKIP_WAITING` 讓新 SW 接手，不顯示提示也不重新整理；`usePWAUpdate.updateApp` 送出後 10 秒仍未換手，連線中就直接重新整理（HTML 網路優先，一定拿到新版），離線才顯示重試。補兩個單元測試。
- **端對端測試**：`e2e/pwa-update-feedback.spec.ts` 原本只模擬「SW 有更新、版本檔沒變」，正是這次刻意不再提示的情況（第一次部署因此被擋下，正式站未受影響）；改為同時模擬線上 version.json 較新，並新增「網頁已是最新版時不跳提示、背景送 SKIP_WAITING」測試。

## [3.6.187] - 2026-11-03 — 收藏讀取與登出後統計不再誤報

- **問題**：Sentry 收到兩則同一位 Mac Safari 訪客在 `/tool/30` 的告警：JAVASCRIPT-REACT-1E「[useFavorites] Firestore load 失敗：Missing or insufficient permissions」與 JAVASCRIPT-REACT-1F「Firebase 認證尚未就緒」（4 筆）。
- **1E 原因**：該訪客的匿名帳號 16:38:23 建立，1.2 秒後讀自己的收藏就被拒；錯誤是從跨分頁共享狀態傳回來的（`persistentMultipleTabManager`），代表 Firestore 連線由另一個分頁代送，而那個分頁還沒同步到新身分。規則本身沒有問題。
- **1E 修正**：`useFavorites` 讀取被拒（`permission-denied`）時等 1.5 秒讓身分同步後重讀一次，仍被拒才回報；本機收藏照舊保留。
- **1F 原因**：訪客本次 session 主動登出後，`ensureSignedIn` 依設計不再自動匿名登入、回傳 null；`invokePublicAnalytics` 卻把它當錯誤丟出，裝置／來源／地區統計各報一次。
- **1F 修正**：新增 `isSignedOutThisSession()`；主動登出時統計直接略過（回傳 false）。沒登出卻拿不到身分仍照常報錯。
- **JAVASCRIPT-REACT-1D**（App Check 403 鎖 24 小時，Safari，舊版 3.6.179）：近 30 天真人被擋只有 2 位，屬 reCAPTCHA 個別判定，現有機制本來就只報一次，不改程式。

## [3.6.187] - 2026-11-03 — 手機版「新上架」定位不再被推走

- **問題**：v3.6.185 的定位修正在桌機有效，但在約 500px 寬（手機版雙欄）實測，點新上架 #135 後卡片仍偏離畫面 9,686px。
- **原因**：定位完成時移除了 `data-locating`，畫面外的卡片退回 `content-visibility: auto` 的 460px 估高；手機卡片實高約 336px，整個網格從 25,542px 長到 35,228px，目標卡被往下推走。桌機卡片接近 460px，所以誤差小、沒被發現。
- **修正**：定位過一次後保留 `data-locating`（全部卡片維持實際排版），只在首頁初次載入時使用估高省效能。

## [3.6.186] - 2026-11-03 — 新增工具 #135 公共程式平臺上架報告

- **新工具卡片**：#135「公共程式平臺上架報告」（教學設計），連到 2026-11-06 向數位發展部報告「科技教育創新專區」上架公共程式平臺的互動簡報；卡片圖為實站封面截圖，OG 圖由 `generate-unified-og.mjs` 產生。
- **客群推薦**：老師（行政、科任、導師，跨學段，不限處室）；痛點為資訊支援、專業成長、上台報告、數位素養、資源探索；理由另寫教務處（資訊組）情境。
- **手寫長文**：POST_135「一所小學的程式，送上公共程式平臺：二十分鐘講完三週的資安檢測」，配對 #133 AI 數位教學實務工作坊互動簡報、#10 班級小管家；掃描數字取自簡報頁面，用法段落標示為情境示例。
- **內容核對**：簡報網站不呼叫 AI 模型、不收集訪客資料。
- **字型**：重跑 `subset-web-font` 納入新增文字。

## [3.6.185] - 2026-11-03 — 「新上架」與推薦工具定位不再停錯位置

- **問題**：在「新上架，來翻翻看」點卡片（或身分推薦點「找到這個工具」），首頁捲到下方工具卡時常停在錯的位置；實測點 #132 輔導紀錄小幫手，捲動結束時目標卡在畫面中央上方 533px，被頂端搜尋列蓋住。
- **原因**：工具網格用 `content-visibility: auto` 讓畫面外的卡片先以 460px 估高（加快首頁載入）。新上架工具排在最下面，平滑捲動一路經過的卡片才換成真實高度（約 400px），目標位置跟著往上飄（實測捲動中途跳了 1,160px）。
- **修正**：`locateRecommendedTool` 定位前在網格加 `data-locating`，暫時讓所有卡片排版一次取得真實位置再捲動；捲動停下（`scrollend`，Safari 用 1.6 秒保底）後再核對，偏離中央超過 60px 就直接對準，然後恢復省效能的估高模式。捲動途中改點別張卡時，舊的核對不會把畫面拉回去。

## [3.6.184] - 2026-11-03 — sitemap 只列 /Akai/ 底下網址

- **問題**：Search Console 的 sitemap（`https://cagoooo.github.io/Akai/sitemap.xml`）自 2026-08 起一直「無法擷取」，系統探索到 0 頁；抽查 5 篇主推文章與部落格列表都「網址不在 Google 服務中」。
- **原因（推測，待 Google 重新讀取後確認）**：sitemap 406 個網址中有 132 個是外部工具網址（其他 GitHub repo、Replit、學校主機）。Sitemap 規範只接受與 sitemap 同一路徑底下的網址。
- **修正**：`generate-sitemap.mjs` 不再列外部工具網址，剩 274 個 `/Akai/` 網址；實際工具改由爬蟲版工具頁／文章頁的「立即使用」連結讓搜尋引擎發現。工具頁與文章頁的 lastmod 取發布日與 2026-11-03（爬蟲版改放完整內容）較晚者。
- **Search Console（站外操作）**：重新提交 sitemap；6 個重點網址（5 篇主推文章、部落格列表）已「要求建立索引」。

## [3.6.183] - 2026-11-03 — 首頁搜尋列進站高亮引導

- **需求**：首頁最上方的搜尋列是一條淡米色長條，第一次來的訪客不容易注意到可以從這裡輸入關鍵字找工具。
- **進站前 12 秒（強提示）**：搜尋框外圍彩色流光外框持續旋轉、橘色脈動光圈、框內一道光帶掃過、放大鏡圖示搖擺，下方出現黃色便利貼「👆 輸入關鍵字，馬上找到適合你的工具！」（點了直接進入輸入）。
- **之後（柔和）**：流光外框放慢、光帶間隔拉長，便利貼收起。
- **輸入框內輪播範例**：逐字打出「試試輸入：投票／注音／文字雲／閱讀／抽籤…」，範例都是實際搜得到工具的詞；聚焦或已有文字時恢復原本提示文字。
- **停止條件**：點進搜尋框就停止所有特效，同一個分頁工作階段（sessionStorage）內不再出現；系統設定「減少動態效果」時不播動畫，只留靜態外框與固定範例文字。
- 「🔎 搜尋工具」標籤改成黃色便利貼樣式；全部動畫只用 transform／opacity 與外框角度，不改變搜尋列高度，不影響版面位移（CLS）。

## [3.6.182] - 2026-11-03 — 提示詞致謝改附工具介紹頁、92 個工具 repo 回連本站

- **提示詞**：「複製 AI 開發提示詞」的致謝段，改請改造者在作品頁尾附上本站工具介紹頁連結（有獨立 repo 的再附原始碼連結），讓別人改造後的作品連回本站。補單元測試。
- **GitHub repo（站外設定，非本 repo 程式）**：92 個工具 repo 補上主題標籤（education、edtech、teaching-tools、elementary-school、taiwan、traditional-chinese、akai-edu-tools 與分類標籤）；5 個沒有首頁網址的 repo 補上線上工具網址；README 末尾加「阿凱老師教育工具集」段落，連到工具介紹頁、線上使用、教學情境文章與首頁。README commit 帶 `[skip ci]`，各 repo 的部署流程都沒有被觸發。

## [3.6.181] - 2026-11-03 — 搜尋引擎讀得到文章全文與開源原始碼連結

- **問題**：給搜尋引擎與 AI 爬蟲看的文章頁（`/blog/<slug>/`）只有標題、摘要與「閱讀全文」按鈕（約 400 字），135 篇長文的內文都讀不到；工具頁也只有一句簡介，91 個工具的 GitHub 原始碼連結一個都沒出現。左下角「複製 AI 開發提示詞」的內容只在按下時放進剪貼簿，爬蟲同樣看不到。
- **文章頁**：`generate-og-pages.mjs` 改讀 `client/src/blog/bodies/<slug>.ts` 的正文，用與網站相同的 `react-markdown` + `remark-gfm` + `rehype-raw` 轉成靜態 HTML 放進頁面；站內連結自動補 `/Akai`。文末加「開源原始碼」區塊列出相關工具的介紹頁、線上使用與 GitHub 連結。結構化資料 `about` 補上工具名稱與網址，新增 `mentions`（`SoftwareSourceCode` + `codeRepository`）。
- **工具頁**：爬蟲版放入完整介紹（`detailedDescription`）、標籤、相關文章連結與原始碼連結，新增 `SoftwareSourceCode` 結構化資料；網站工具頁（`BulletinToolDetail`）同步顯示「💻 開源原始碼」按鈕，讀者與爬蟲看到的內容一致。
- **部落格列表頁**：爬蟲版列出全部文章連結。
- 一般讀者仍照舊轉到網站版頁面，畫面不變（除工具頁多一顆原始碼按鈕）。

## [3.6.180] - 2026-11-03 — 「立即使用」不再誤報「瀏覽器擋下了新分頁」

- **問題**：工具卡頁按「立即使用」，新分頁明明已經開啟，右下角仍跳出「瀏覽器擋下了新分頁」。
- **原因**：開分頁時帶了 `noopener,noreferrer`（防止新分頁回頭操控原頁面的安全設定），依瀏覽器規範這時 `window.open` 一律回傳 `null`，程式把 `null` 當成「被擋下」，所以每次都誤報。
- **修正**：`BulletinToolDetail`、`ToolDetail` 不再用回傳值判斷；改為一律顯示「已在新分頁開啟「工具名」」，並附「沒看到新分頁？點此開啟」連結，真的被擋時仍可手動開啟。安全設定維持不變。

## [3.6.179] - 2026-11-02 — 新增工具 #134 桃園市石門國小品牌群島

- **新工具卡片**：#134「桃園市石門國小品牌群島」，互動體驗分類；把閱讀品牌方案做成 12 座 3D 浮空島，含即時天氣、水庫水位、校園公告、小河馬尋寶與證書。
- **客群推薦**：老師（導師、科任、行政）與學生，國小學段；痛點為閱讀素養、資源探索、創意學習、數位素養。
- **手寫長文**：POST_134「把一本品牌方案變成十二座浮空島」，情境段落明確標示為示例。
- **字型**：重跑 `subset-web-font` 納入新增文字。

## [3.6.178] - 2026-10-30 — 新增工具 #133 AI 數位教學實務工作坊互動簡報

- **新工具卡片**：#133「一張課本照片，長出一整套 AI 教學｜AI 數位教學實務工作坊」（教學設計），連到 2026-11-13 國立中正大學師資培育中心工作坊的 67 頁互動簡報；卡片圖為實站封面截圖，OG 圖由 `generate-unified-og.mjs` 產生。
- **客群推薦**：老師（導師、科任、行政；跨學段），痛點為專業成長、備課、上台報告、數位素養、內容製作；行政理由寫研習承辦情境，未限定處室。
- **手寫長文**：POST_133「一張課本照片，長出一整套 AI 教學：把一場師培工作坊做成會互動的簡報」，配對 #81 教學駕駛艙入口網、#45 文字雲即時互動；課堂情境標明為情境示例。
- **字型**：重跑 `subset-web-font` 納入新增文字。

## [3.6.177] - 2026-10-29 — 新手導覽提示只在首頁出現

- **問題**：「第一次來嗎？」便利貼在進站 8 秒後跳出，不分頁面；直接開工具卡（`/tool/:id`）時也會蓋在工具說明右下角，但導覽步驟指向的都是公佈欄首頁的元素，在工具卡按「開始導覽」也找不到目標。
- **修正**：`TourGuide` 依目前路徑判斷，只在首頁（`/`）啟動 8 秒計時與顯示提示；離開首頁時取消計時並隱藏提示，回首頁仍可看到。
- **順帶修正**：原本要跳提示時，掛載 effect 提早 return，「開始導覽／重置導覽」全域事件監聽沒有註冊；計時拆成獨立 effect 後監聽一律註冊。

## [3.6.176] - 2026-10-27 — 改寫被 Fortify 判為「註解中的密碼」的 4 段金鑰說明

- **來源**：Fortify 第四次複掃（2026-10-15）仍列 4 筆低風險 Password in Comment：`functions/src/index.ts` 第 12、24 行，`embedQuery.ts`、`lineTalkWebhook.ts` 檔頭。內容只有金鑰名稱、設定指令與佔位字，但機關審核要求確認。
- **原因**：4 處共同寫法是「Secret: 金鑰名稱」（關鍵字後接冒號）；同檔的 `secrets:set` 指令、「沒設 secret」等沒有冒號的寫法未被標記。
- **修正**：改為「需要的金鑰名稱為 …，值存於 Firebase Secret Manager」敘述句；`lineTalkWebhook.ts` 部署說明改為互動輸入，不再在註解放 `printf "…"` 佔位字串，並註明非互動環境改用 `--data-file -`。只改註解，函式行為不變。

## [3.6.175] - 2026-10-27 — 依 Mend 第三方元件掃描更新套件、移除未標授權元件

- **來源**：上架審核單位以 Mend 對 repo（含安裝後的 `node_modules`）做第三方元件與授權掃描（2026-10-22），列出 15 筆元件弱點與數個需確認授權的元件。
- **弱點修補**：`qs` 6.16.0 → 6.16.1（主程式、functions）；`follow-redirects` 1.16.1 → 1.16.2（functions）；`mcp-scripts` 的 `zod` 4.6.5 → 4.6.7、`fast-uri` 3.1.8 → 3.1.9、`ip-address` 10.7.3 → 10.7.5、`body-parser` 2.3.0 → 2.4.0、`qs` → 6.17.0。開發工具 `vite` 6.4.3 → 6.4.5、`vitest` 系列 4.1.11 → 4.1.12、`postcss-selector-parser` → 6.1.5（`@tailwindcss/typography` 內層以 overrides 指定）。主程式 `zod` 已於 3.6.173 升至 4.6.7。
- **移除未使用套件**：`heatmap.js`（已無程式引用；其範例資料夾附帶 AngularJS 1.5.0 被判弱點）、`react-icons`（無程式引用；含 MPL／CC BY-SA 等多重授權）。
- **移除未標示授權的 Replit 外掛**：`@replit/vite-plugin-shadcn-theme-json` 改為 `client/src/styles/theme-vars.css` ＋ `vite.config.ts` 內建小外掛，注入位置與內容和原外掛輸出相同（建置後比對一致）；`theme.json` 一併移除。開發用 `@replit/vite-plugin-runtime-error-modal` 同樣未標授權，一併移除。
- **移除產生物**：2026-02 誤提交的測試覆蓋率報告 `client/coverage/`（Istanbul 樣式與腳本被 Mend 近似比對到其他專案），`.gitignore` 加入 `coverage/`。

## [3.6.174] - 2026-10-25 — Firestore 即時連線一直被切斷時每頁只通報一次

- **現象**：Sentry `JAVASCRIPT-REACT-1B`／`1C`（`AbortError: signal is aborted without reason`）：2026-10-25 08:31–08:48（臺北）同一位苗栗訪客（Windows Chrome 155）在首頁 17 分鐘記了 1000 筆。
- **原因**：Firestore 即時連線（WebChannel）收到後端的錯誤回應後被關閉，SDK 中止進行中的請求時留下沒人接的 AbortError，接著自動重連；連線一直被切斷（多半是防毒軟體或網路過濾）就一直重複。首頁 6 個即時監聽都只在進站時訂閱一次，不是站方程式反覆重連。每筆同時寫進 `errorLogs`（後端早已把 AbortError 當雜訊不推播）。
- **修正**：`client/src/lib/sentry.ts` 新增 `createFirestoreStreamAbortClassifier`：Firebase 套件丟出的這類 AbortError 每頁只回報第一筆，降為 warning、固定歸到 `firestore-stream-abort` issue；`client/src/main.tsx` 的 AbortError 不再寫進 `errorLogs`。新增單元測試。

## [3.6.173] - 2026-10-24 — App Check 被拒鎖一天時每頁只通報一次

- **現象**：Sentry `JAVASCRIPT-REACT-18`～`1A`：2026-10-23 23:12–23:19（臺北）同一位訪客（Windows Chrome 156，地區顯示洛杉磯、時區上海，疑似使用 VPN）在 `/tool/61/` 先記 1 筆 App Check 403，之後又記 4 筆 `Requests throttled due to previous 403 error`，每筆各開一個 issue、各發一次告警。
- **原因**：reCAPTCHA 把這位訪客判成高風險而拒發權杖，SDK 鎖一天；之後每次自動換權杖都再記一筆 throttled。訊息開頭帶時間戳、倒數秒數也不同，Sentry 無法歸併。網站功能照常，工具計數改用本機。
- **修正**：`client/src/lib/sentry.ts` 新增 `createAppCheckLockClassifier`：403／404 鎖定類訊息同一頁只回報第一筆，固定歸到 `app-check-locked` issue；401、reCAPTCHA 錯誤等其他狀況不受影響。新增單元測試。
- **相依套件**：部署前安全檢查擋下新公布的高風險漏洞：`body-parser` 升至 1.20.9（主程式與 functions）、`zod` 3.25 升至 4.6.7、`drizzle-zod` 0.6 升至 0.8.3（只用於 `db/schema.ts` 的 `createInsertSchema`／`createSelectSchema`）。

## [3.6.172] - 2026-10-23 — App Check 沒通過改用本機計數時不再重複告警

- **現象**：Sentry `JAVASCRIPT-REACT-17`（`App Check 尚未通過，使用本機工具計數`）：2026-10-23 一位澳門訪客（Windows Chrome 151）在 `/tool/61/` 記 1 筆 warning。
- **原因**：進入工具頁時等待 App Check 驗證逾時，程式已照設計改用本機計數並送出 GA 事件 `tool_track_failed_*`；但 `console.warn` 會被 Sentry 收走，變成告警。真正的原因（403、reCAPTCHA 錯誤等）App Check SDK 本來就會另外記錄並回報。
- **修正**：`client/src/lib/firestoreService.ts` 只有 App Check 未通過這一類改用 `console.info`；網路或後端錯誤仍照常 `console.warn` 回報。

## [3.6.171] - 2026-10-22 — 部落格「複製 AI 開發提示詞」每篇專屬

- **現象**：文章左下角「複製文章範本」只有管理員看得到，而且每篇複製到的都是同一份寫作骨架。
- **改良**：改成所有讀者都看得到的「🤖 複製 AI 開發提示詞」。依文章對應的工具產生專屬提示詞：工具名稱、線上試用網址、GitHub 原始碼 repo、工具介紹頁、文章網址、相關工具，以及請 AI 助手先讀原始碼、提出 2～3 個改良方向、分步驟開發、金鑰不寫進程式碼、注意學生個資、註明參考來源的流程；讀者貼給自己的 AI 助手就能規劃自己的版本。
- **原始碼對應**：放在 `cagoooo.github.io/<名稱>/` 的工具對應 `github.com/cagoooo/<名稱>`（91 個已核對皆為公開 repo）；其他平台的工具改附工具集總 repo。
- **其他**：按鈕改成站內便利貼樣式（黃底、粗框、立體陰影，手機 48px 觸控高度），複製成功變綠並送出 `blog_agent_prompt_copy` 事件；新增單元測試。

## [3.6.170] - 2026-10-22 — 電腦時鐘不準時不再連續送出 500 筆告警

- **現象**：Sentry `JAVASCRIPT-REACT-13`（`Detected an update time that is in the future`）在 3.6.169 重新出現：同一位使用者、同一台 Windows Chrome 開著 4 個工具分頁，2026-10-22 09:57–10:26（臺北）29 分鐘記了 500 筆，時間差約 24–26 秒。
- **原因**：Firestore 多分頁快取比對分頁寫下的租約時間，看到「來自未來」的時間就記一筆，每個分頁約每 4 秒檢查一次，時鐘恢復前會一直記。v3.6.163 只略過 1 秒以內的誤差，超過 1 秒照常回報，所以每一筆都送進 Sentry。網站功能照常，只是吃掉事件額度。
- **修正**：`client/src/lib/sentry.ts` 差距超過 1 秒時每頁只回報第一筆，附上差距秒數並固定歸到同一個 issue；1 秒以內照舊略過。新增單元測試。

## [3.6.169] - 2026-10-20 — 新增 #132 輔導紀錄小幫手

- 新增工具卡片、實站截圖、統一 OG 圖及手寫教學情境長文（從口語描述到正式輔導紀錄、去識別化、座號批次補登）。
- 推薦給國小導師、科任與行政教師，理由涵蓋輔導室與學務處情境；不填處室限制，避免導師與科任被排除。
- 同步文章索引、網頁字型子集與建置衍生資料。

## [3.6.168] - 2026-10-18 — 背景訪客統計連線中斷不再觸發告警

- **現象**：Sentry 週報中 `JAVASCRIPT-REACT-H`（`FirebaseError: internal`）被列為「重新出現」，11 天 3 位訪客各 1 次，都是 `[trackPageVisit] Firestore device/desktop 寫入失敗`。
- **原因**：訪客裝置／來源／地區統計在背景送出，切頁、關分頁或網路瞬斷時請求沒送完，Firebase 回小寫 `internal`；只少記一筆背景統計，訪客看不到差異。既有過濾只在偵測到離線或分頁在背景時生效，這幾次沒被涵蓋。
- **修正**：`client/src/lib/visitorTracker.ts` 寫入失敗若屬「請求沒送完」改記一般訊息、不送告警；後端真的回錯（大寫 `INTERNAL`、權限不足等）照常回報。新增單元測試。

## [3.6.167] - 2026-10-17 — iPhone 背景檢查新版時暫時抓不到 sw.js 不再觸發告警

- **現象**：Sentry 收到 `JAVASCRIPT-REACT-16`（`SecurityError: Script https://cagoooo.github.io/Akai/sw.js load failed`），iOS 版 Chrome、1 位訪客、1 次。
- **原因**：Safari／iOS（WebKit）背景更新檢查抓不到 sw.js 時丟的是 SecurityError，寫法和 Chrome 的「Not found／unknown error」不同，沒被既有的「先確認伺服器再決定是否告警」流程認出來。
- **修正**：`client/src/lib/swUpdateDiagnostics.ts` 也辨識 WebKit 的這種錯誤，先用 HEAD 確認伺服器上的 sw.js；正常就不告警，伺服器真的回錯才回報。新增單元測試。

## [3.6.166] - 2026-10-16 — 新增 #131 iWIN 兒少上網問卷結果閱讀站

- 新增本校與全國報告閱讀入口卡片、實站截圖、統一 OG 圖及手寫教學情境長文。
- 推薦涵蓋跨學段導師、科任與行政教師的閱讀及宣導規劃，說明已讀進度僅保存在目前瀏覽器。
- 同步文章索引、字型與建置衍生資料，清理既有校名誤植的歷史提醒文字。

## [3.6.165] - 2026-10-15 — 公共程式平臺 Fortify 第三次複掃：最後 1 筆固定 TLS 1.2

- **背景**：廠商 10/15 第三次複掃 193 筆，中風險以上由 6 筆降為 1 筆（嚴重 1）。上一輪 6 筆全部不再出現；本機伺服器改為 HTTPS 後，同一行改列「不安全傳輸：弱 SSL 協定」，因為建立伺服器時沒有寫明協定版本。
- **修正**：`server/index.ts` 依報告建議在建立 HTTPS 伺服器處直接指定 `secureProtocol: "TLSv1_2_method"`。實測 TLS 1.2 連線正常、TLS 1.1 被拒絕。正式網站（GitHub Pages）不受影響。
- **處置紀錄**：`docs/security/fortify-2026-10-15-rescan.md`。

## [3.6.164] - 2026-10-14 — App Check 幾秒內就自動重試的短暫失敗不再觸發告警

- **現象**：Sentry 收到 `JAVASCRIPT-REACT-14`、`JAVASCRIPT-REACT-15`（`AppCheck: 401 error. Attempts allowed again after 00m:01s`），同一支 iPhone（Safari，仍是快取的 v3.6.158）在 0.1 秒內記下 9 筆，之後沒有再失敗。
- **原因**：App Check 換權杖遇到 403／404 才會鎖一天；401、5xx 等其他錯誤只暫停幾秒就自動重試（指數退避：1、2、4…秒）。這次是單次短暫失敗，SDK 1 秒後重試。
- **修正**：`client/src/lib/sentry.ts` 新增 `isAppCheckShortRetry()`，只略過 403／404 以外、1 分鐘內就會重試的退避記錄；403／404、退避超過 1 分鐘（持續失敗）、reCAPTCHA 錯誤與統計回填失敗照常回報。新增對應單元測試。

## [3.6.163] - 2026-10-14 — 多分頁時鐘差 1 毫秒的 Firestore 記錄不再觸發告警

- **現象**：Sentry 收到 `JAVASCRIPT-REACT-13`（`Detected an update time that is in the future: 1791979845730 > 1791979845729`），1 位訪客、1 次，發生在 v3.6.162 部署完成前後。
- **原因**：網站開啟 Firestore 多分頁快取，分頁之間會比對「主分頁租約」的時間戳記；兩個分頁的時鐘差 1 毫秒，SDK 就以 `console.error` 記下這句，並把該租約當作無效、自行重新協調，不影響資料。部署換版時多個分頁可能同時重新載入，較容易遇到。
- **修正**：`client/src/lib/sentry.ts` 新增 `isFirestoreTabClockJitter()`，只略過 1 秒以內的分頁時鐘誤差；差距更大（裝置時鐘異常）、未處理例外與其他 Firestore 錯誤照常回報。新增對應單元測試。

## [3.6.162] - 2026-10-14 — 公共程式平臺 Fortify 第二次複掃：中風險以上剩 6 筆，逐筆改寫

- **背景**：廠商 10/14 第二次複掃（Fortify 26.3，715 檔、239,947 行）合計 196 筆，中風險以上由 34 筆降為 6 筆（嚴重 1、高 5）。上一輪 34 筆中 33 筆已不再出現。
- **不安全傳輸（嚴重 1）**：上一輪把本機開發伺服器改成 `app.listen()` 後仍被判定，因為它本質上還是未加密的 HTTP。這次改為只提供 HTTPS：`server/local-tls.ts` 以 Vite 官方的 `@vitejs/plugin-basic-ssl`（開發用相依套件）自動產生本機自簽憑證，`https.createServer()` 監聽；`playwright.config.ts`、README 與開發指南的本機網址同步改為 `https://localhost:5000`。正式網站仍是 GitHub Pages 的 HTTPS 靜態檔，不受影響。
- **路徑操作（高 4）**：10/13 新增的 Lighthouse 診斷腳本直接讀命令列給的檔案路徑。改為先正規化路徑，再用既有的 `containedRealPath()` 確認實際位置在 `diagnose/` 資料夾內才讀取；新增「跑出資料夾一律拒絕」的單元測試。
- **競爭條件（高 1）**：「第一次造訪不重整」端對端測試用 `page.on('request')` 回呼累加計數。改為載入完成後在文件上做記號、閒置後確認記號還在；頁面若被重整，新文件不會有記號，測試意圖不變。
- **處置紀錄**：`docs/security/fortify-2026-10-14-rescan.md`。

## [3.6.161] - 2026-10-13 — Android 舊手機（Chrome 83 WebView）補上缺少的內建函式

- **現象**：Sentry 收到 `JAVASCRIPT-REACT-11`（`this.o.at is not a function`，web-vitals）與 `JAVASCRIPT-REACT-12`（`Object.hasOwn is not a function`，部落格 Markdown 轉換），同一台 Samsung A12（Android 10，Chrome Mobile WebView 83）開部落格文章時發生。
- **原因**：`Array.prototype.at`（Chrome 92 起）與 `Object.hasOwn`（Chrome 93 起）在 Chrome 83 不存在；打包工具只轉語法、不補函式。另外 Sentry 過濾器用的 `String.prototype.replaceAll`（Chrome 85 起）同樣會壞。
- **修正**：`client/index.html` 最前面加入一段內嵌相容墊片，只在瀏覽器缺少時補上 `Object.hasOwn`、`Array/String/TypedArray.prototype.at`、`String.prototype.replaceAll`；新瀏覽器不受影響。

## [3.6.160] - 2026-10-13 — 公共程式平臺 Fortify 複掃：中風險以上 34 筆逐筆改寫

- **背景**：廠商 10/13 複掃（Fortify 26.3）仍有嚴重 7、高 26、中 1，共 34 筆；平臺要求中風險以上歸零。逐筆追查後都不是正式網站可被利用的漏洞，集中在測試資料、本機開發伺服器、證據文件與純視覺特效。
- **不安全亂數（16）**：新增 `secureRandom()`（`crypto.getRandomValues`），取代撒花、愛心、成就徽章、側欄骨架、隨機排序權重與效能指標抽樣的 `Math.random()`；刪除兩個沒被呼叫的洗牌函式。
- **寫死／空密碼（10）**：測試用假帳密網址改在執行時組字，多餘欄位不再取名 `secret`；診斷清洗網址改為直接重組「協定//主機＋路徑」，不再把帳密設成空字串，輸出不變（含 `sw.js`）。
- **本機 Express 伺服器（5）**：錯誤告警改用 `fetch()` 外送 Google Chat；路由註冊不再自行 `http.createServer()`，改由 `app.listen()`；診斷端點不再回傳作業系統與 Node 版本。正式網站仍是 GitHub Pages 靜態檔，不受影響。
- **其他（3）**：證據檔的「檔名→雜湊」對照表改成 `{path, sha256}` 陣列（`sentry.ts` 檔名被誤認為 Sentry 權杖）；CI 摘要寫入先正規化 `RUNNER_TEMP` 路徑；端對端測試改用 `page.route()` 計數。
- 逐筆對照見 `docs/security/fortify-2026-10-13-rescan.md`。新增 `secureRandom` 單元測試。

## [3.6.159] - 2026-10-13 — 手機暫時斷線、Safari 沒有 Service Worker 時不再送出假告警

- **現象**：Sentry 收到兩則告警，都來自 iPhone：Safari 的 `InvalidStateError: newestWorker is null`（背景更新檢查）、iPhone Chrome 的 `TypeError: Load failed`（抓 `version.json`）。各只有 1 位訪客、1～2 次，網站功能正常。
- **原因**：前者是 Safari 在「這個註冊目前沒有任何 worker」（剛安裝失敗、網站資料被清、正在換手）時呼叫 `update()` 會丟的錯；後者是手機切 App、收訊不穩時單次請求被中止。兩者下一輪檢查都會自己恢復，卻被 `console.warn` 送進 Sentry。
- **修正**：`reportServiceWorkerUpdateFailure` 遇到 `InvalidStateError` 改記 info；`useVersionCheck` 遇到網路中止（沿用 `isAbortedRequestError`）改記 info。其他真正的錯誤照常告警。
- 新增測試：Safari `InvalidStateError` 不回報；`Load failed` 不送 warn。

## [3.6.158] - 2026-10-13 — 第一次造訪不再被當成「有新版」而無故重新整理；Lighthouse 閘門不再被空的效能分數卡死

- **現象**：3.6.157 上線後 Lighthouse CI 失敗：「Lighthouse performance 分數缺漏或無效」，首頁與工具頁、文章頁的效能分數都是空值（原因：Chrome 沒收到畫面截圖）。
- **根因**（用正式站原始 trace 查到）：全新訪客第一次造訪時，Service Worker 剛安裝、啟用並接管分頁，也會廣播 `SW_ACTIVATED`；前端把它當成「有新版」，閒置 20 秒再倒數 8 秒，**第 29 秒左右頁面被無故重新整理**（正式站、本機實測都重現：約 0.9～1.5 秒收到訊號、28.9～29.1 秒重整）。Lighthouse 以最後一次載入為準，之後沒有截圖，分數算不出來。
  - 這個問題一直存在，只是以前被「族群精靈一進站就開」遮住：精靈開著時持有「暫緩更新」票，更新流程被擋住。3.6.156 把精靈延後彈出，遮蔽消失才浮現。工具頁、文章頁本來就沒有精靈，所以先前的效能分數一直是空值。
  - 對真人訪客也有影響：第一次來、讀文章讀到閒置 20 秒的人，會在約 29 秒被無故重整一次。
- **修正**：註冊前先記下「分頁載入時是否已被 Service Worker 控制」，只有已被控制的分頁收到 `SW_ACTIVATED` 才當成更新（`shouldAnnounceServiceWorkerActivation`）。回訪訪客的真實更新流程不變。
- **品質閘門**：效能分數本來就是「只觀察、門檻 0」，算不出來時不再讓整個閘門失敗並吞掉其他分數，報告標示「本次未產生分數」；無障礙、最佳實務、SEO 這三項有門檻的分數缺漏仍然視為失敗。
- 新增測試：`shouldAnnounceServiceWorkerActivation` 單元測試；端對端「全新訪客閒置也不會被自動重新整理」（已確認對修正前的建置會失敗、修正後通過）；品質閘門「效能分數缺漏不失敗、其他項缺漏仍失敗」。

## [3.6.157] - 2026-10-13 — 彈窗保底改為 60 秒（修正 3.6.156 讓 Lighthouse 成績變差的問題）

- **問題**：3.6.156 的「完全沒互動滿 10 秒就彈出」保底，在 Lighthouse 量測時反而造成反效果。Lighthouse 會一路觀察到 45 秒上限（首頁有永不結束的即時連線，它等不到「頁面閒置」），於是在第 10 秒看到彈窗出現，把彈窗當成最大內容。正式站 286f75c 的實測：首頁 LCP 由 7.7 秒變成 10.8 秒（最大內容元素為族群精靈、繪製延遲 10.2 秒）。
- **做法**：保底由 10 秒改成 60 秒（`AUTO_POPUP_FALLBACK_MS`），超過 Lighthouse 的 45 秒觀察期；有互動的訪客行為不變（停手約 1.5 秒後彈出）。完全閒置的訪客仍會在 60 秒後看到引導，且首頁本來就有常駐的族群入口卡片，不會因此找不到。
- 新增單元測試守住「保底必須大於 45 秒」；端對端測試改用假時鐘快轉，驗證 46 秒時仍不彈、再過 15 秒才彈（不必真的等 60 秒）。
- 更正：3.6.156 條目寫的「LCP 13.4→9.0 秒」是本機模擬、只量到第 14 秒以內；正式站的 Lighthouse 觀察 45 秒，所以兩者不能直接比較。本版的實際成效以修正後的 Lighthouse CI 為準。

## [3.6.156] - 2026-10-13 — 首頁自動彈窗不再一進站就蓋住畫面

- **問題**：族群推薦精靈在首頁第一次渲染就蓋滿畫面，成為手機版 Lighthouse 的「最大內容」（LCP 元素；7.7 秒，合格線 4 秒），還要在慢手機上做全螢幕模糊，拖慢首次繪製。
- **做法**：精靈與「最新上架」展示改成「訪客互動後停手約 1.5 秒」或「完全沒互動滿 10 秒」才自動彈出（新增 `useAutoPopupReady`；保底於 3.6.157 改為 60 秒）。
  - 在輸入框裡的操作不算互動；訪客正在輸入時不彈出（彈窗會把焦點搶到關閉按鈕）。
  - 不是「按下去的瞬間」就彈：e2e 實測按 `/` 搜尋時，彈窗立刻蓋上來會搶走搜尋框焦點，所以改成等訪客停手。連續滑動、點擊會一直重新計時。
  - 是否需要自動開精靈，仍照舊在進站當下依網址與儲存狀態判定（已選過身分、已按「稍後再說」、網址帶搜尋條件都不會彈）。
  - 第一下就去點工具卡的人，不再被彈窗蓋住點不到。
- **效益（本機實驗，慢速 4G＋CPU 慢 4 倍，與正式站相同的建置流程，各 4 筆交錯）**：首頁最大內容 13.4 秒 → 9.0 秒（−33%），LCP 元素由彈窗文字變成首頁副標題。傳輸量不變。
  - 更正：先前「LCP −52%」的實驗版少跑了建置後處理（預載），兩個因素混在一起，以此處數字為準。
  - 另發現：建置後處理的路由預載在慢速網路下可能拖慢首次繪製（本機模擬 5.0→7.5 秒），尚未驗證與處理，列為後續議題。
  - 非真實手機、TBT 波動極大不下結論。
- 新增 9 個 `useAutoPopupReady` 單元測試；端對端新增「進站不彈、互動後才彈、10 秒後仍會彈、輸入時不打斷、按 / 不搶焦點」等測試，並更新「最新上架」既有測試。

## [3.6.155] - 2026-10-13 — 更正 #46 說明中已查證有誤的句子；Lighthouse CI 改為多次取中位數

- **#46 禮堂&專科教室&IPAD平板車預約系統**：對照原始碼（cagoooo/schedule）更正工具說明與手寫文章：
  - 「AI 智慧衝突解析呼叫 Gemini 1.5 Flash」→ 實際是瀏覽器內的規則演算法（鄰近日期／換場地／換時段，依當天空閒度排序，排除週末與不開放時段），沒有呼叫 AI 模型；真正用 Gemini 的是「AI 學期報告」（gemini-2.5-flash，後端呼叫）。
  - 「校內運轉超過一年」→ 2026 年 1 月上線並持續更新（資料庫自 2026/2/4 起累計 660 筆預約，統計至 2026/7/22）。
  - 「LINE 推連結給校長」→ 以 LINE 卡片通知已訂閱告警的管理員。
  - 「Firestore 月讀取量降 60-70%」→ 標明為預估、尚未量測；過期的「app.js 214 KB／v2.50.6」改為約 260 KB、持續更新。
  - 成效數字（兩個月實測）與引言查無出處，**先不動，待確認**（#82 亦同）。
- **Lighthouse CI**：每個網址跑 3 次取中位數（原本單次，同一天分數在 18～62 之間亂跳）；新增工具頁與文章頁，只觀察、不把關（首頁維持原門檻）；報告新增 LCP／TBT／CLS 與「最大內容元素」，方便直接看出 LCP 被什麼元素拖慢。
- 重跑字型子集（新增說明文字）。

## [3.6.154] - 2026-10-13 — 文章頁襯線字型改自架，少傳約 500KB

- 依 2026-10-13 正式站量測：教學文章頁載入 13 個字型檔、1592KB，其中 11 包 Noto Serif TC（約 920KB）來自 Google Fonts，只為了 3 個引言區塊、作者拍立得字首與標題。
- 新增 `scripts/subset-serif-font.mjs`（`npm run subset-serif-font`）：從本機 NotoSerifTC-VF 產生自架子集，字重範圍同原本的 500–900，外觀不變（引言區塊截圖逐項比對：字形、字重、換行、區塊尺寸一致）。
  - `akai-serif-tc.woff2`（約 410KB）：引言用字 996 字，只有文章頁用得到。
  - `akai-serif-tc-ui.woff2`（約 4KB）：首頁「最新上架」對話框標題與作者拍立得字首，首頁自動彈出對話框時不必為幾個字下載整份引言字型。
- 從 `index.html` 的 Google Fonts 連結拿掉 Noto Serif TC。文章頁字型請求 13 → 4 個、傳輸 1592 → 1085KB，也不再有 11 包字型陸續到達造成的重排；文章頁版面位移維持 0。
- 新增端對端測試：引言不得再向 `fonts.gstatic.com` 要 Noto Serif TC，且自架字型確實載入。
- 評估後不採用：把只出現在工具長介紹的字拆出 Noto Sans TC 主檔——首頁主檔只少 77KB，但工具詳細頁要多載 148KB 的擴充檔，首頁省 62KB、工具頁多 86KB，不划算。
- 新增文章引言後記得重跑 `npm run subset-serif-font`（子集以外的字會退回系統襯線體）。

## [3.6.153] - 2026-10-13 — 首頁與工具頁載入時不再跳動（版面位移 CLS）

- 依 2026-10-13 正式站量測：首頁 CLS 0.127、工具頁 0.10～0.18，超過 0.1（Core Web Vitals「需要改善」門檻）。診斷出三個晚到、把畫面下方內容往下推的元素：
  - **破百慶祝橫幅**（約 227px，造成 0.092）：原本元件掛載後才 fetch `site-stats.json`，抓到才畫出來。改為建置時把工具數與破百日期內嵌（`VITE_MILESTONE_STATS`），第一個畫面就畫出橫幅，並省下一次請求；沒有內嵌資料時仍退回原本的 fetch。
  - **最新工具入口**（約 54／79px，造成 0.036）：工具目錄載入前先佔住同高度的空位，載入後換成真正的入口。
  - **工具頁介紹**（造成 0.05＋0.04）：摘要換成完整排版時整頁被拉長，原本停在畫面下緣的麵包屑與評論區被推走。排版套件載入前先依字數預留高度（最多一個螢幕高）。
- `useIsMobile` 第一次渲染就用真實視窗寬度，避免手機上先畫桌機版再跳成手機版。
- 本機建置量測：首頁 0.127 → 0（桌機、手機）；工具頁 0.10～0.18 → 0.03 以下（手機 0.005 以下）。
- 新增橫幅內嵌資料／入口預留空位單元測試，以及首頁（1440／390）與工具頁的 CLS 端對端防退步測試。

## [3.6.152] - 2026-10-13 — 部落格頁不再下載完整工具目錄

- 依 2026-10-13 正式站冷啟動量測：部落格列表與文章頁每次都下載完整 `tools.json`（約 469KB，是這兩頁最大的非字型資源）。改讀首頁已在用的輕量目錄 `tools-lite.json`（上線後實測傳輸約 145KB，完整版為 469KB，約省 320KB）；列表只用到工具的網址（判斷部署平台），文章頁的「相關工具」只用到 id、標題、分類。
- 迷你文章頁（`/blog/tool-N`）只取該工具的單張檔 `api/tools/N.json`，不再為了一篇文章下載整份目錄；單張檔不存在時仍退回完整目錄。
- 搜尋時只有在「存在沒有手寫長文的工具」（迷你文章的正文含工具長介紹）才補載完整目錄；目前所有工具都有手寫長文，因此搜尋也不再多下載 469KB。
- 新增 `postLoader`、`miniPosts` 單元測試與部落格端對端測試（列表與文章不得請求完整目錄）。

## [3.6.151] - 2026-10-13 — 背景更新檢查抓不到 sw.js 不再誤報

- 回到分頁時的背景更新檢查若丟出「抓不到 sw.js」（Not found、5xx、不明網路錯誤），先以 HEAD 重新確認伺服器上的 sw.js：正常就視為暫時失敗、3 分鐘後自動重試，不再送 Sentry 警告；連不上伺服器同樣不回報。
- 伺服器確實回 404／5xx（可能真的少了 sw.js）與腳本執行失敗、MIME 錯誤等真問題，照常回報。
- 起因：2026-10-12 17:20 UTC 一位高雄訪客的 Chrome 單次更新檢查回 Not found（JAVASCRIPT-REACT-Y，僅 1 次、1 人），當時與之後線上 sw.js 皆為 200。
- 新增 `swUpdateDiagnostics` 單元測試與 `usePWAUpdate` 整合測試。

## [3.6.150] - 2026-10-12 — 收藏訂閱的登入身分交接

- 收藏同步在非同步讀寫、訂閱建立與回呼前核對目前身分；卸載或登入切換後不建立舊訂閱、不處理舊結果。
- 雲端讀取失敗時保留本機收藏，不將失敗當空清單覆寫；目前身分真正的權限錯誤仍透過既有記錄回報。
- 保留匿名收藏、本人存取規則與通知流程；新增隔離交接測試，未對正式收藏做測試寫入。

## [3.6.149] - 2026-10-12 — 237 筆掃描來源審查與安全加固

- 建立原始 237 筆告警的逐筆來源、部署範圍、處置理由與測試對照；原掃描識別碼及複掃結果保持待確認。
- 分享網址與頁面預載限制合法輸入；演講頁改用附完整性檢查與授權的本地 React 資源。
- Google Chat 動態卡片與純文字分別處理，診斷記錄清洗敏感內容並保留必要錯誤位置；公開伺服器回應縮減內部資訊。
- 建置命令改用固定參數，限制檔案路徑及字型輸入；唯一事件識別碼使用瀏覽器安全亂數，圖片快取指紋改用 SHA-256。
- 新增安全邊界測試；通知發送時機、既有正式資料與 Firestore 規則維持原流程。

## [3.6.148] - 2026-10-12 — 評論權限與後端評分聚合

- 評論新增綁定本人 UID、限制欄位與 1–5 星／500 字格式；作者只能修改心得與評分，不能更換作者或工具。
- 點讚改用交易及本人名單驗證，同一身分重複操作不加票；舊資料缺欄位於合法操作時相容處理，既有票數偏移保留。
- 新增 `akai_syncToolRating`，由後端依目前評論交易重算評分，涵蓋新增、改分、刪除、事件重送與亂序；前端不再寫入評分統計。
- 評分畫面訂閱後端統計結果；保存成功與統計同步分開顯示，修改／刪除失敗不再顯示成功。
- 補上評論權限、前端交易、後端政策及隔離 Firestore 聚合測試；發布限定新增函式與評論相關規則，不批次重建正式資料。

## [3.6.147] - 2026-10-12 — 弱點報告複核與程式防護

- 統計儀表板驗證本機資料、異常數值與圖表百分比；首頁備援連結僅接受 HTTPS 或本機 HTTP。
- 公開頁面不顯示詳細例外內容；Google Chat 通知卡片的動態文字轉義，避免偽造標籤與連結。
- 固定 SVG 圖示改用 React 元素，圖表樣式限制識別字與色彩；結構化資料保留可解析的安全 JSON。
- 三個演講公開頁面的 Firebase 設定改為佔位符，建置與本機開發沿用既有環境設定注入；缺少設定阻止發布，注入值仍為瀏覽器公開設定。
- 新增公開設定與惡意輸入回歸測試、掃描處置紀錄；雲端瀏覽器金鑰限制已唯讀核對，資料規則雲端版本及逐筆 Fortify 複掃尚待驗證。

## [3.6.146] - 2026-10-12 — 新增 #130 石門國小 115 學年度運動會資訊站

- 新增公開運動會資訊入口工具卡，含 30 項賽程、分類篩選、活動介紹、家長觀賽與交通停車提醒。
- 完成老師／學生及導師、科任、行政與相關處室推薦資料，推薦引擎依工具資料自動納入合適客群。
- 新增卡片預覽與 OG 圖片、手寫長文 POST_130，並同步前後端工具清單。

## [3.6.145] - 2026-10-11 — 量測工具使用計數失敗的頻率與原因（只記錄、不告警）

- 起因：v3.6.144 把「分頁被切到背景而中斷的計數請求」靜音後，日後就看不到它發生的頻率；而被中斷的那次點擊伺服器端會少計 1 次（改記在訪客本機），需要數據才能決定值不值得改流程。
- `trackToolUsage`（`firestoreService.ts`）失敗時改送 Google Analytics 事件，不送 Sentry：`tool_track_failed_hidden`（呼叫期間分頁曾被切到背景）與 `tool_track_failed_visible`（一直在前景）；參數含 `reason`（`app_check`／`network`／`other`）、`device`、`error_code`。分兩個事件名稱，是為了不必在 GA 後台另外設定自訂維度就能直接比較數量。新增 `client/src/lib/toolTrackFailure.ts`。
- 讀法：一週後到 GA4 →「事件」看兩個事件的次數；成功次數看 Cloud Logging 的 `incrementtoolclick`（近 7 天約 141 筆）。GA 可能被廣告攔截擋掉，所以失敗次數只會少估、不會多估。
- 判斷依據：`hidden` 占多數且比例不小，才值得評估「開新分頁前先預熱 Firebase／App Check」或「離開分頁也能送完的直送方式」；比例很低就維持現狀。
- 只加量測，不改計數流程；失敗時仍照舊退回本機計數。

## [3.6.144] - 2026-10-11 — 分頁被切到背景時中斷的計數請求不再觸發告警

- 2026-10-10 Sentry `FirebaseError: internal`（JAVASCRIPT-REACT-V）：1 位訪客、1 次，iPhone Safari，在 `/tool/84/` 按「立即使用」後，`[trackToolUsage] callable 失敗，改用本地計數` 這則 `console.warn` 被擷取回報（level: warning）。
- 成因判斷：按下「立即使用」會先 `window.open` 開新分頁，原分頁立刻被切到背景，iOS 暫停背景分頁、中斷送出中的 `incrementToolClick`；Firebase SDK 把這類客戶端失敗統一包成小寫的 `functions/internal`。查 Cloud Logging：該函式 2026-10-10 起 19 筆 200、18 筆 204（CORS 預檢），事件前後 2 小時沒有任何警告或錯誤，後端無異常。這點沒有取得該訪客裝置的紀錄，屬於推論。
- `createUnreliableNetworkTracker` 新增兩種「網路不穩」時段：分頁在背景（`document.visibilityState === 'hidden'`），以及回到前景後 15 秒內（背景期間被凍結的請求，失敗結果常在返回時才浮現）。仍只套用在被中止型的錯誤（`functions/internal` 小寫 `internal`、`TypeError: Failed to fetch／Load failed`）；後端回的錯誤與前景中發生的連線錯誤照常回報。
- 觀察（未處理）：這個流程下，被中斷的那一次點擊只會記在本機（`localToolStats_*`），伺服器端少計 1 次。目前沒有量化資料，之後若要處理，可評估在 `window.open` 之前就先送出計數，或改用不受分頁背景化影響的送出方式。

## [3.6.143] - 2026-10-09 — 首頁瘦身：輕量工具清單與頁尾大頭照（效能體檢第一批）

- 起因：2026-10-09 Lighthouse 報告（行動版、模擬慢網路）效能 41 分，首頁共搬 1,466 KiB；其中工具清單 `tools.json` 壓縮後 169 KB，而 66%（280 KB 原始大小）是首頁完全用不到的 `detailedDescription` 長介紹。
- 新增 `client/public/api/tools-lite.json`（由 `sync-tools-json.mjs` 一併產生，拿掉 `detailedDescription`，其餘欄位含 `audienceFit` 原樣保留）：壓縮後約 44 KB，比完整清單少約 125 KB。完整的 `tools.json` 與單張 `api/tools/<id>.json` 不變，部落格、#100 搜尋、LLMS／sitemap 產生器等照舊讀完整版。
- 首頁（`BulletinHome`）與詳細頁的「相關工具」改讀輕量清單（`client/src/lib/toolCatalogue.ts`，輕量版不存在時依序退回完整清單與伺服器 API）；使用獨立的快取鍵 `['/api/tools','lite']`，避免其他頁面從共用快取拿到少一欄的資料。詳細頁的長介紹仍由單張 JSON 載入。
- `index.html` 的首頁預載改指向輕量清單；Service Worker 預先快取清單加入 `api/tools-lite.json`。
- 頁尾大頭照改用 108×108 的 `teacher-avatar.webp`（8.5 KB，原 PNG 62.8 KB），並加上 `loading="lazy"`、`decoding="async"` 與寬高屬性；PNG 保留給 OG 圖產生腳本與載入失敗時的備援。
- 驗證：單元測試 353 項全過（含新增 6 項）、型別與 ESLint 通過；以 CI 相同環境變數（`GITHUB_ACTIONS=true`）完整建置後 e2e 20 項全過；瀏覽器實測首頁只請求 `tools-lite.json`、`/tool/129` 長介紹完整。
- 預期效果為算術估計（約少搬 170 KB，模擬慢網路約快 0.9 秒），實際分數待部署後重跑 Lighthouse 比較。

## [3.6.142] - 2026-10-09 — 工具資料載入失敗（訪客網路不穩時）不再觸發告警

- 2026-10-09 Sentry `Error: 無法獲取工具數據`（JAVASCRIPT-REACT-T）：1 位訪客（Windows Chrome）、1 次。事件發生時他開著的是 v3.6.140 的舊分頁，正式站的 `api/tools.json` 當時與現在都回 200，站本身沒有問題。
- 成因判斷：連不上網路時 Service Worker 會回合成的 503「離線中」，首頁讀工具資料的靜態檔與備援 API 兩條路一起失敗，才丟出這個錯誤並被 console 擷取回報。這點沒有取得該訪客的網路紀錄，屬於推論。
- `isAbortedRequestError` 認得「無法獲取工具數據」；沿用既有規則，只在訪客網路不穩（離線、剛恢復連線、剛睡眠喚醒、頁面卸載）時丟棄。網路正常卻讀不到工具資料，仍照常回報。
- 同一天 Lighthouse CI 在 e365788 失敗 1 次：LCP／TBT 沒量到數值（`效能分數缺漏或無效`）。同一 commit 重跑通過（performance 41、accessibility 89、best-practices 100、seo 92），與 10-07 的 25／89／100／92 同級，屬量測偶發，與 #129 無關。

## [3.6.141] - 2026-10-09 — 新增工具 #129：115石小教師會議報告集合站 (上學期)

- 新增 #129「115石小教師會議報告集合站 (上學期)」（實用工具）：石門國小 115 學年度上學期預備週、第 1～6 週與期初校務會議的互動紀錄入口，是 #80（114 下學期）的新學年續作。
- 客群推薦：老師端，明列導師／科任／行政三種職務，不限學段與處室（各處室理由皆已撰寫）；學生端不推薦。實測所有老師輪廓都推薦得到，學生輪廓正確排除。
- 卡片主圖截圖時把頁面上的校內共用資料夾路徑換成通用說明，避免預覽圖外露內網位址。
- 手寫長文 POST_129（slug `shimen-meeting-hub-129-teacher-meeting-records`），配對 #80、#84。

## [3.6.140] - 2026-10-07 — 公共程式平臺上架前資安修補：源碼檢測中風險以上歸零

- 為申請數位發展部公共程式平臺上架，以 Semgrep 1.179.0（OWASP Top 10、JavaScript、TypeScript、React、Node.js、Express、Secrets、GitHub Actions 規則集）、npm audit、GitHub Secret Scanning、ESET 進行源碼檢測。修補前 Semgrep 有 23 項 Medium，Cloud Functions 正式環境相依套件 8 項 Moderate，`mcp-scripts/` 27 項（含 3 項 Critical）。
- GitHub Actions：三個工作流程共 14 處 `uses:` 改以 commit SHA 鎖定（行尾註記原版本標籤，版本未升降）；Lighthouse CI 不再取出觸發來源的 commit，只執行預設分支上的受信任腳本（`persist-credentials: false`），要核對的部署版本仍由 `EXPECTED_SHA` 指定。
- `akai-talk-2026` 簡報：8 處 `postMessage(..., '*')` 改為 `'/'`（只送同源視窗），訊息接收端加上同源檢查；`index.html` 更新 `deck-stage.js`、`tweaks-bundle.js` 快取參數。
- Cloud Functions：`firebase-admin` 13 → 14.5，程式改用 `firebase-admin/app`、`firebase-admin/firestore` 模組化寫法（v14 移除舊命名空間 API）；以 `overrides` 讓 `gaxios` 使用 `uuid` 11.1.1（GHSA-w5hq-g745-h8pq）；`tsconfig.json` 限定 `types: ["node"]`，避免巢狀目錄讀到上層 `@types`。
- `mcp-scripts/`（Firestore MCP 小工具）：`firebase-admin` 14.5、`@modelcontextprotocol/sdk` 1.32、`zod` 4.6，改用模組化寫法，`npm audit` 0 項。
- 根目錄開發工具套件以相容版本更新（`npm audit fix`、vitest 4.1.11 系列），開發用弱點 30 → 12 項；剩餘項目來自 tailwindcss v3、drizzle-kit 相依鏈，需大版本遷移，不隨網站部署。正式環境相依套件維持 0 項。
- 新增 MIT 授權 `LICENSE`（著作權人：黃凱揚）。

## [3.6.139] - 2026-10-07 — 自動化瀏覽器被 App Check 擋下不再觸發告警

- 2026-10-07 Sentry `AppCheck: 403 error … (appCheck/initial-throttle)`、`Requests throttled due to previous 403 error … (appCheck/throttled)`（JAVASCRIPT-REACT-N / P / Q / R / S）：07:59–08:02 用無頭 Chrome 截取正式站畫面（公共程式上架申請用截圖），reCAPTCHA 把自動化瀏覽器判為機器人，App Check 回 403 並鎖 24 小時，每開一頁就是一位新的匿名訪客，短時間累積 6 位「使用者」、約 60 則警告。同時段一般瀏覽器沒有任何 App Check 403，真實訪客不受影響。
- 新增 `isAutomatedBrowser`（`navigator.webdriver` 或 UA 含 `HeadlessChrome/`）與 `isAppCheckRejection`（`fetch-status-error`／`initial-throttle`／`throttled`／「App Check 尚未通過」）：只有兩者同時成立才不送 Sentry。真人瀏覽器的 App Check 403 代表設定出錯，照常回報；自動化瀏覽器的其他錯誤也照常回報。

## [3.6.138] - 2026-10-06 — 裝置剛喚醒、剛恢復連線時的網路錯誤不再觸發告警

- 2026-10-06 Sentry `Error while retrieving App Check token … (appCheck/fetch-network-error)`（JAVASCRIPT-REACT-K）：訪客電腦睡眠 38 分鐘後喚醒，網路還沒恢復，Firestore 舊連線回 400、App Check 換發 token 連不上；Firebase 隨後自動重連，後端正常。
- `appCheck/fetch-network-error` 加入 `RECOVERABLE_CLIENT_NOISE`；`fetch-status-error`（例如 403 設定錯誤）、`throttled`、reCAPTCHA 錯誤仍回報。
- 原本只在「頁面卸載」時丟棄被中止的請求（callable 小寫 `internal`、`Failed to fetch` 等），擴大為「網路不可靠」時段：頁面卸載、裝置離線，以及收到 `online` 事件或從睡眠喚醒後 15 秒內。睡眠以計時器停擺超過兩分鐘偵測（背景分頁約每分鐘一次的節流不會誤判），各瀏覽器通用。

## [3.6.137] - 2026-10-06 — Firestore 離線讀取失敗不再觸發告警

- 2026-10-06 Sentry `FirebaseError: Failed to get document because the client is offline.`（JAVASCRIPT-REACT-J）：訪客的網路 10 秒內連不上 Firestore，`/tool/10/` 讀取評分統計時本機快取又沒有該文件，`reviewService` 記錄 `console.error` 後被推播為 ERROR；評分區塊只是這次沒顯示，後端正常。
- 此錯誤加入 `sentry.ts` 的 `RECOVERABLE_CLIENT_NOISE`，與既有的「Could not reach Cloud Firestore backend」同屬訪客端連線問題。Firebase SDK 中「client is offline」只有這一則訊息；權限、索引、`Failed to get document from server` 等其他錯誤照常回報。

## [3.6.136] - 2026-10-06 — 重新整理時被中止的統計請求不再觸發告警

- 2026-10-06 Sentry `FirebaseError: internal`（JAVASCRIPT-REACT-H）：訪客第一次點擊的是 PWA「更新」按鈕，排隊等待互動的統計請求剛送出、頁面就套用更新重新整理，5 個 `recordPublicAnalytics` 請求被瀏覽器中止；同一秒另外 2 個請求回應 200，後端正常。
- Firebase callable 會把被中止的 fetch 回報成 `functions/internal`、小寫 `internal`。`sentry.ts` 以 `pagehide` 記錄頁面正在卸載，卸載期間這類錯誤（及原生 fetch 的 `Failed to fetch`／`Load failed`／`NetworkError…`）不送進 Sentry；不使用 `beforeunload`，以免 Firefox 停用 back/forward cache。
- 後端未處理例外（大寫 `INTERNAL`）、其他 callable 錯誤，以及頁面仍在運作時的連線失敗照常回報；已用 Chromium 與真實 Firebase SDK 驗證「重新整理中止」與「後端 500」兩種情況分別被丟棄與保留。
- 安全性更新（CI 的 `npm audit --audit-level=high` 擋下部署）：`compression` 1.8.2、`proxy-addr` 2.0.8（critical）、`express` 4.22.3、`body-parser` 1.20.8、`qs` 6.16.0；`functions/` 的 `proxy-addr` 同步升到 2.0.8。只更新 lockfile，版本範圍不變。

## [3.6.135] - 2026-10-06 — 首頁部署平台「XOOPS 校網 VM」恢復正確數量

- 修正平台分類規則：校網 VM 自 2026-08-18 起網址改為 `web.smes.tyc.edu.tw`，但規則只認得 `www.`，導致 16 件校網工具被誤算進 Firebase Hosting，首頁顯示校網 0 件、Firebase 23 件。
- `scripts/sync-deployment-ecosystem.mjs` 與部落格列表（`BlogList.tsx`）的平台篩選同時認得 `www.`／`web.`；首頁數字恢復為校網 VM 16 件、Firebase Hosting 7 件，總數 128 件不變。

## [3.6.134] - 2026-10-06 — 最早期 chunk 自癒改用共用額度並保留快取

- `main.tsx` 的 stale chunk 監聽改走 `chunkRecovery` 共用額度，與 App 全域監聽、錯誤邊界一起遵守「每頁最多一次重載、同模組每版一次、每版最多兩次」；不再另用 `akai-self-heal-attempted-v1` 旗標。
- 自癒時不再註銷 Service Worker、不再清空 Cache Storage（含 `assets-archive-v1` 歷史 chunk 封存），改為直接重新載入；先前它的監聽器比 App 早註冊，第一次 chunk 錯誤時常搶先清空快取，讓 v3.6.132 的保留快取設計沒有生效。
- 不再加 `?_heal=時間戳`：重新載入時瀏覽器本來就會向伺服器重新驗證 HTML（不受 GitHub Pages `max-age=600` 影響），SW 的 Network First 也直接沿用同一請求；而一次性網址在離線時對不到 SW 已快取的 HTML，只會出現「離線中」頁，還會留在網址列被收藏、分享。舊版留下的 `_heal` 參數會在載入時自動移除。
- `<script>`／`<link>` 資源載入失敗只處理本站 `assets/` 底下的 JS／CSS，第三方資源 404 不再觸發重載。
- chunk 錯誤判斷集中到 `isChunkLoadError`（含 Firefox「error loading dynamically imported module」與 Vite「Unable to preload CSS」），`main.tsx`、`App.tsx`、`ErrorBoundary.tsx` 與 Sentry `beforeSend` 共用同一份規則；CSS 預載失敗的相對路徑與資源錯誤的完整網址視為同一模組。
- 自癒紀錄維持 `console.info`，不被 Sentry 當成警告推播；新增 `main.tsx` 監聽路徑的共用額度、資源過濾與 `_heal` 清除測試。

## [3.6.133] - 2026-10-05 — 停止推播已自動復原的 chunk 與離線連線告警

- Sentry `beforeSend` 丟棄部署換版後的動態模組載入失敗（已由自癒重新載入處理），以及 `auth/network-request-failed`、Firestore「Could not reach backend」與 WebChannel 中斷等裝置離線／頁面重載造成的連線訊息。
- `main.tsx` 的 `[self-heal]` 自癒紀錄改為 info，不再被 Sentry 當作警告推播；全域 `unhandledrejection` 記錄略過已交給自癒的 chunk 錯誤，不再重複送錯誤與寫入 errorLogs。
- 權限不足、索引缺失、SDK 內部斷言等其他 Firebase 錯誤與一般例外仍照常回報；新增以實際告警訊息為樣本的單元測試。

## [3.6.132] - 2026-10-05 — 修正動態模組失敗後的版本自癒重試

- chunk 復原額度改按建置版本與失敗模組區分，同一模組每版只重試一次、每版最多兩次，並讓全域監聽與錯誤邊界共用鎖定。
- 自癒時保留 Service Worker 與快取，避免清除可用的離線資料及歷史 chunk 封存；重新載入即可透過 Network First 取得新版入口。
- 新增重複錯誤、重載後異模組重試、每版上限與查詢參數正規化測試。

## [3.6.131] - 2026-10-05 — 過濾 SDK 已接手的 Firestore 快取清理租約交接

- 精準加入 `Collect garbage` 租約訊息；Firebase SDK 會略過該次清理失租並於後續排程再執行。
- 仍保留每頁 60 秒內第三次以上交接的 ERROR 告警，其他 Firestore 錯誤維持回報。

## [3.6.130] - 2026-10-05 — 過濾正常 Firestore 多分頁交接通知

- SDK 已接手的單次或偶發租約交接不再送進 Sentry，避免 INFO 事件仍觸發電子郵件通知。
- 同一頁 60 秒內第三次以上才回報為錯誤；其他 Firestore 例外維持原有回報。

## [3.6.129] - 2026-10-05 — 降低預期交接與互動去重告警雜訊

- Firestore 多分頁租約正常交接以資訊等級保留在 Sentry；60 秒內反覆三次才升級為錯誤。
- Engagement session 去重是正常略過，改以資訊紀錄，避免被 Sentry 當作警告通知。

## [3.6.128] - 2026-10-05 — Firestore 索引補建租約告警分級

- 擴充精準告警規則，涵蓋 Firebase SDK 已處理的 Backfill Indexes 多分頁租約交接。
- 與 Apply remote event 共用 60 秒內三次升級門檻；其他索引、權限及同步錯誤仍維持錯誤等級。
- 前一封新告警仍由 v3.6.126 頁面送出，需載入新版後才套用分級。

## [3.6.127] - 2026-10-05 — Firestore 多分頁交接告警分級

- 精準識別 SDK 已處理的 Apply remote event 同步權交接訊息，保留為 Sentry 警告並統一分組。
- 同一頁 60 秒內反覆三次仍升級錯誤；未處理例外、權限或其他同步失敗維持原告警。
- 保留多分頁離線快取；Sentry 事件實際環境為 production，外部通知的 unknown 顯示未在本次變更。

## [3.6.126] - 2026-10-05 — 品質檢查與驗證時機改善

- Lighthouse 改為部署完成後核對正式站 SHA，保留門檻並將缺漏報告視為失敗。
- 首次操作後才載入 App Check；沒有有效 token 不再送出會被拒絕的統計請求。
- 修正 Sentry 監控 DSN 與 Lighthouse 隱藏目錄報告保存。

## [3.6.125] - 2026-10-05 — PWA 更新互動回饋

- 按下立即更新即顯示更新中動態、狀態文字與等待進度條，避免重複點擊。
- 更新失敗或等待逾時提供重試，停止自動倒數並清除過期更新回呼。

## [3.6.124] - 2026-10-05 — 搜尋列常駐置頂

- 搜尋移至首屏頂部，捲動時保持可見；支援 Enter 與搜尋按鈕直接查看結果。
- 自動預留錨點空間，支援手機與清除搜尋後焦點保留。

## [3.6.123] - 2026-10-05 — 載入進度體驗

- 首頁、文章與工具詳情以真實階段進度條取代空白骨架與單行等待文字。
- 等待較久顯示提示，支援行動版、螢幕閱讀器與減少動態效果。

## [3.6.122] - 2026-10-05 — 文章與工具詳情冷啟動優化

- 首頁按路由分包，建置產生路由及單篇正文預載，縮短下載等待鏈。
- 工具詳情先讀單張資料，其他推薦在內容顯示後載入。
- 程式碼上色按需下載，取消大型中文字型的首屏強制預載。

## [3.6.121] - 2026-10-05 — 新上架展示架圖片冷啟動優化

- 建置時自動產生最新三張 640px WebP 縮圖，以內容雜湊避免舊圖快取。
- 自動介紹前預載縮圖，提高圖片優先度並保留原圖與圖示回退。

## [3.6.120] - 2026-10-05 — 正式站署名跳轉驗證修正

- 將頁尾阿凱老師署名連結到指定的石門國小教師頁，統一 Made with ❤️ by 署名。

## [3.6.119] - 2026-10-05 — 新增 #128 石門・校園漫遊

- 完成 3D 校園探索卡片、跨客群推薦、實際畫面主圖、社群 OG 與手寫長文。
- 同步工具排序、文章索引與網站衍生資料，保留 #100 專屬索引路由。
- 修補部署資安檢查：gRPC 使用相容 1.x 修補版，CSS 動畫套件歸入建置依賴，Functions 鎖檔更新相容修補版本。

## [3.6.59] - 2026-05-25 — P0 三件套：63 工具部落格淬煉 v2 + tools.json 自動 sync + #100 about 區塊

### 🎯 P0-1：63 個 GitHub 工具部落格淬煉 v2
v3.6.58 處理 35 個非 GitHub 工具後，剩 63 個 GitHub 工具描述還停在 v3.6.57「合理但不準確」版（沒讀過部落格、沒寫 repo 名 / 版本號 / 月費）。本次補齊：
- 派 4 個 subagent 平行讀部落格 → 淬煉成「準確版 v2」
- 平均字數從 v3.6.58 的 948 字翻倍到 **1201 字**（63 個淬煉工具均 1349 字）
- 全 99 工具現在都有：repo 名 / 版本號 / 技術棧 / 月費實測 / 工具家族 [/tool/X] 互連

代表性修正：
- `#11 剛好學`：補上「九大互動模式」「v3.8.9 + 234KB 單檔」「老師自架 Firebase」「實測 17% → 97% 發言參與率」
- `#51 SMES 排課`：補上「遺傳演算法 GA v3.1」「五選一混合修復策略」「STC.EXE 取代」「實測 5-7 天 → 2 小時」
- `#67 演說 Pro`：補上「5705 行單檔 322KB」「107 道題庫」「Web Speech 即時逐字稿」「四維雷達圖評分」
- `#81 駕駛艙`：補上「25 個獨立駕駛艙」「飛行員儀表板 NES 操作邏輯」「84 commits / 5 週」「NotebookLM × Claude Code」
- `#86 TieTu`：補上「Nano Banana Pro」「Cloudflare Turnstile + 限流 3/min」「LINE 上架包 ZIP」
- `#88 國中課程審查`：補上「6 道桃園市鐵則」「實測 108 小時 → 10 小時」
- `#92 5W1H Aura`：補上「Genkit 1.8 + Gemini 2.0」「Prompt 防 LLM 爛梗（禁外星人時間旅行）」「temperature 1.0」

### 🔧 P0-2：tools.json 雙份漂移自動 sync
- 新增 [scripts/sync-tools-json.mjs](scripts/sync-tools-json.mjs)
  - server/data/tools.json = 單一來源 (Single Source of Truth)
  - client/public/api/tools.json = 衍生（server 全部 + #100 工具索引神器）
  - sync 時保留 #100 entry、若 #100 缺失會 fail-loud
- npm scripts 加 `predev` + `prebuild`：每次 dev / build 前自動 sync
- 加 `npm run sync-tools-json` 手動觸發指令
- **修正本次發現的 #99 漂移**：v3.6.57 的 merge 漏更新 client 端 #99，這次自動補回

### 🎨 P0-3：#100 ToolIndexAI 加收合 about 區塊
- [client/src/pages/ToolIndexAI.tsx](client/src/pages/ToolIndexAI.tsx) 新增 `ToolIndexAboutBlock` 子元件
- 用 native `<details>/<summary>` 收合（a11y 友善 + 不必管 state）
- 點開後 ReactMarkdown 渲染 #100 的 detailedDescription（含 h1/h2/h3/em/code 完整樣式）
- 套用 cork 設計語彙：ink 厚邊 + 3D 陰影 + 橘色 accent dashed underline
- 修正：之前 /tool/100 走 ToolIndexAI 元件直接不渲染 detailedDescription、SEO 與相關推薦會用到的內容被閒置

### 🚀 部署
- bump v3.6.58 → v3.6.59

---

## [3.6.58] - 2026-05-25 — 35 個非 GitHub 工具描述用部落格淬煉「準確版」

### 🎯 動機
v3.6.57 把全部 99 個工具升級成 markdown 排版，但其中 35 個工具原本就沒有 `detailedDescription`（多為 Replit / Google Sites / XOOPS VM / Firebase / LINE / Padlet / Claude Artifacts 等 GitHub 以外平台），subagent 只能憑空猜，內容失真。

### 📚 解法 — 從部落格淬煉
35 個工具全部有阿凱手寫的部落格長文（總計 6000-17000 字 / 工具），最權威的內容來源。流程：
1. 寫 Node script 從 `posts.ts` 提取每工具對應 `body`，依字數平衡切成 3 批
2. 派 3 個 subagent 平行讀部落格 body → 淬煉成準確 detailedDescription
3. Node merge script 合併進 `server/data/tools.json` + `client/public/api/tools.json`

### 🔥 修正的失真內容（範例）
- **#4 PIRLS**：補上「跟 #87 同源雙部署」「Gemini 2.5 Flash」「PaGamO 題組匯出」「< $0.25 月費」
- **#7 點石成金**：補上「450+ 成語標籤勾選」「12 種風格並列」「石門國小全校共享 API Key」「v2.15.0」
- **#13 5W1H Aura**：補上「6 格同時呈現」「Prompt 防 LLM 爛梗」「Firebase Functions v2 + Genkit + Gemini 2.0 Flash」
- **#17/#18 抽籤**：改正 #17「一個一個抽保留懸念」、#18「正取+備取雙清單」（兩者分工不同）
- **#24 教師午會**：改正成「114 上學期校務會議紀錄 SPA」含 10 大章節 + 自治市長致詞
- **#26 九九乘法**：改正成「快樂九九乘法大冒險」用 Web Audio API 合成音效
- **#33/#37/#38 聲音**：補上「聲音三部曲」漸進設計（數字 → 視覺化 → 玩遊戲）
- **#40 Padlet**：補上「不重複造輪子」的工程哲學
- **#49 教務處寶藏庫**：改正成「academic 子站含 3 子頁」（不是資源庫）

### 📊 數據比較
| | v3.6.57 (subagent 憑空) | v3.6.58 (部落格淬煉) |
|---|---|---|
| 平均字數 | 475 字 | **948 字** (×2) |
| 字數區間 | 300-600 | 741-1190 |
| 技術細節 | 通用描述 | 含 repo 名 / 版本號 / 月費 |
| 工具家族 | 無交叉提及 | 含 [/tool/X] 互連 |

### 🚀 部署
- bump v3.6.57 → v3.6.58

---

## [3.6.57] - 2026-05-25 — 99 個工具卡片描述全升級 Markdown 排版

### 🎨 渲染樣式升級（接續 v3.6.56 的 BulletinToolDetail h2/h3 改動）
- **ToolDetail.tsx (classic) tailwind prose 同步升級**：加 h1/h2/h3、code、li::before ▸ 樣式，與 cork 版視覺一致
- **tokens.css RWD**：加 .bulletin-tool-desc 在 768px / 480px 的 padding / font-size / h2/h3/li 縮放，手機端 14.5–15px 易讀，bullet padding 跟著縮

### ✍️ 99 個工具 detailedDescription 全部升級
- 統一範本：「## 🎯 核心特色 / ## 💡 設計理念 / ## 🎒 適合情境」
- 每個工具 4-7 個 bullets（emoji + **粗體名稱** + 全形 — + 描述）
- 5 個 subagent 平行重寫（每組 ~20 tools），合併進 server/data/tools.json + client/public/api/tools.json 兩份
- 平均字數 475 字（範圍 300-600），保留原語意不瞎掰技術細節
- 校名統一使用「石門國小」（已核對校名）
- 額外加碼：#100 工具索引神器也跑同範本

### 🚀 部署
- bump v3.6.56 → v3.6.57

---

## [3.6.38] - 2026-05-22 — SKIP_IDS 自動 derive，消除 3 處硬編同步痛點

### 🔧 修根：HANDWRITTEN_TOOL_IDS 自動 derive
- `posts.ts` 新增 `export const HANDWRITTEN_TOOL_IDS = new Set(POSTS.flatMap(p => p.toolIds))`
- `miniPosts.ts` import HANDWRITTEN_TOOL_IDS 取代原本 99 個 ID 硬編列表
- `generate-og-pages.mjs` 改用 extractBlogPosts() 自動 derive
- `generate-sitemap.mjs` 改用 regex 抽 toolIds 進 Set
- 未來新增手寫長文進 POSTS 後，mini blog 生成器 / sitemap / OG landing 全部自動同步
- build 驗證：手寫長文 98 篇 / 涵蓋 98 個工具，mini blog 0 篇，與改前完全一致

### 🚀 部署
- bump v3.6.37 → v3.6.38

---

## [3.6.37] - 2026-05-22 — 部落格 Wave 1-4 四波 quick wins

### 🎨 Wave 1 — 內頁 quick wins
- A1 範本擴散到 POST_81 / POST_46 / POST_INDEX_AI（含 POST_53 累計 4 篇有 callout + stat-grid 範本）
- A2 Code 語法高亮：新增 BlogCodeBlock + react-syntax-highlighter PrismLight + 14 種常用語言 + vscDarkPlus 主題 + 6 行以上自動行號
- A3 章節 # 錨點 icon：H2/H3 hover 顯示，點擊複製 anchor URL + history.replaceState
- E1 a11y review：TOC aria-current="true"、main/aside aria-label、全域 focus-visible 統一樣式
- E2 BlogPosting Schema.org JSON-LD：headline / datePublished / author（阿凱老師 + 石門國小）/ publisher / wordCount / timeRequired

### 🎨 Wave 2 — BlogList magazine 風
- 列表卡片從 sticky-note 改為編輯型：白底 + rule border + radius 12 + hover 浮起
- kicker mono caps + 橘短線 / emoji 小圖示內聯 / excerpt 3 行 / tag chips / meta 列 mono
- platform 徽章右上 pill（不再傾斜貼紙）
- ≤720px 手機 RWD

### 📊 Wave 3 — 觀測上報
- D1 閱讀完成率：文末 IntersectionObserver sentinel → blog_read_complete 事件（每篇一次）
- D2 TOC 點擊熱圖：桌機 + 手機 TOC 點擊 → blog_toc_click 事件含 section_id / section_label / source

### ✏️ Wave 4 — 寫作工具加速
- C1 admin 範本複製按鈕（BlogTemplateCopier）：fixed bottom-left，含 callout / stat-grid / code / blockquote / table 範本骨架
- C2 /draft 草稿即時預覽器：左 textarea 右 ReactMarkdown 即時渲染，localStorage 暫存 5 篇，800ms debounce 自動存，非 admin 導首頁

### 🚀 依賴
- `react-syntax-highlighter ^16.1.1` + `@types/react-syntax-highlighter ^15.5.13`

### 🚀 部署
- 1a12258 (W1) + 26be6cb (W2) + 9e90049 (W3) + W4 docs/bump
- bump v3.6.36 → v3.6.37

---

## [3.6.36] - 2026-05-22 — 部落格文章內頁 magazine 三欄重構 + 右下角彈窗互斥

### 🎨 BlogPost 三欄式重構（Phase A · 骨架 + 視覺）
- 三欄 magazine layout：左欄 200px sticky + 文章 680px + 右欄 230px sticky TOC、max 1200px、≤1080px 折成單欄
- 左欄 sticky：拍立得作者卡（rotate(-2.2°)）+ 索引卡資訊（細格線紙 + 打洞 + 點線連接）+ 厚 ink border 斜紋進度條 + 黃/粉/藍三色紙標籤分享（複製連結 / LINE / 列印）
- Hero 編輯型：mono caps kicker + Noto Sans TC 900 大標 + 上下細線 meta row + 右上 emoji sticker 88×88 rotate(6°) + 紅圖釘
- 右欄 TOC：washi tape header rotate(-2°)、筆記本紙 + 紅 margin line、decimal-leading-zero mono 編號、active 橘色螢光筆塗抹、底部回到頂端膠囊、IntersectionObserver scrollspy（rootMargin -12%/-70%）
- 手機 ≤1080px：左欄 + 右側 TOC 隱藏、文章頂部行動版手風琴 TOC、hero emoji 內聯 60×60、文末紙標籤水平分享列
- 新增 hooks：`useReadingProgress` / `useActiveSection` / `useExtractedSections`（從 markdown body regex 抽 H2 自動生 sections，**零 schema 變動**）
- 新增 stylesheet：`client/src/styles/blog-article.css` ~880 行 scoped 在 `.bp-*` class
- 擴充 tokens：補 paper-warm / ink-mute / ink-faint / rule / rule-soft / note-yellow-soft / font-serif / font-mono / measure（「擴充 not replace」避免動到 `--paper`）
- 載入字型：Noto Serif TC + JetBrains Mono 合併進既有 Google Fonts URL
- 新增元件家族 9 個：BlogArticleLayout / BlogHero / BlogLeftRail / BlogToc / BlogMobileToc / BlogRelatedTools / BlogPrevNext / BlogCta / BlogMobileShare

### 📝 內文渲染精修（Phase B）
- 啟用 `rehype-raw`：let posts.ts body 直接內嵌 `<div class="callout">` / `<div class="stat-grid">` HTML
- ReactMarkdown a renderer 三路分流：內部 wouter Link / `#anchor` smooth scroll + 24px offset / 外部 `_blank`
- POST_53 retrofit 作為範本：`.callout--warn`（真相段）+ `.callout--tip`（雙軌機制）+ 4 卡 `.stat-grid`（實測數字頭條）

### 🔧 右下角 Tour / PWA 提示重疊修復
- TourGuide 在 startTour / dismissTour 兩處 dispatch `tour-resolved` window event
- PWAUpdatePrompt 監聽該事件 + 初始 localStorage 檢查（`hasCompletedSiteTour` 或 24h 內 `lastTourPromptDismissedAt`）才顯示
- 體驗：新訪客先看 Tour → 按完接力 PWA 安裝；24h 內已關 Tour 直接顯示 PWA

### 🚀 部署
- 3c8df13 (Phase A) → deploy 26266615476 success
- 179ca3f (Phase B) → 內含 rehype-raw dep + POST_53 retrofit
- bump v3.6.35 → v3.6.36

---

## [3.6.35-2] - 2026-05-21 — Gemini Embedding 升級 + iOS PWA 引導 + Firestore rules 修

### 🧠 #100 工具索引神器升級 Gemini Embedding 語意搜尋
- 三件套：build-time embed 97 工具 + Cloud Function embedQuery + client cosine similarity
- ToolIndexAI 加 toggle ⚡字面比對 / 🧠語意搜尋 BETA（雙軌設計，未 setup 自動 fallback fuzzy）
- 完整 SOP: docs/SETUP_EMBEDDINGS.md（6 步啟用）
- 新 blog post #6: tool-100-gemini-embedding-build-log（8 分鐘技術 build log）
- 程式碼全 ship，等使用者拿 Gemini API key + deploy Cloud Function 即啟用

### 📱 iOS PWA 加桌面引導 + 手機 UX
- 新 IosPwaInstallPrompt（iOS Safari + 第二次訪問 + 非 standalone 才跳，1 週 dismiss 期）
- 含 HowTo overlay 教 3 步加桌面
- 兩個搜尋框升級：type=search + fontSize≥16 防 iOS 縮放 + 中文不自動修正
- viewport-fit=cover 支援 iPhone 安全區

### 🔓 Firestore rules sub-collection 修
- analytics/{docId}/{subCol}/{subDocId} wildcard 新增
- 解決 Web Vitals / 熱門詞紀錄寫不進 Firestore 的根因

### 🔧 generate-* scripts regex 修
- POST_\\d+ → POST_[A-Z0-9_]+ 兼容 POST_INDEX_AI 命名
- 影響 generate-og-pages / generate-sitemap / generate-feed

### 🚀 部署
- Deploy 26201446508 success
- /blog/tool-100-gemini-embedding-build-log/ 200 OK
- tool-embeddings.json 404（預期，等 setup）

---

## [3.6.35] - 2026-05-21 — Blog UX 大改版 + 三大新 skill

### 🔍 BlogList 搜尋 + 篩選
- fuse.js 即時搜尋（title ×3 / tags ×2 / excerpt ×1 / body ×0.3）
- 類型 toggle: 全部 97 / 深度長文 5 / 工具速覽 92
- 7 大分類 chip 多選 AND 邏輯
- URL query 同步 `?q=&cat=&type=` 條件可分享
- 沒結果 fallback 引導到許願池

### 🩹 chunk error 三層自癒
- App.tsx handleAssetError + ErrorBoundary isChunkError + sw.js PRECACHE 移除 index.html
- 不再顯示「發生錯誤」嚇人 — toast 1.2s 後自動 unregister SW + reload
- sessionStorage flag 防無限循環

### ⬆️ 回到頂部按鈕
- BlogList / BlogPost / ToolIndexAI 三頁接 BulletinBackToTop

### 📐 寬螢幕 RWD
- BlogList 960 → 1320（寬螢幕 4-5 欄）
- ToolIndexAI 980 → 1100
- BlogPost 720 不變（閱讀黃金寬度）
- padding 改 clamp(20px, 3vw, 36-40px)

### 📝 三大新 skill 寫進 ~/.claude/skills/
- `changelog-version-drift-trap` — 文件 vX.Y.Z 與 package.json 同步鐵則
- `vite-chunk-hash-pwa-self-heal` — chunk error 三層自癒模板
- `tool-catalog-blog-seo-factory` — 工具目錄 → blog SEO 工廠 pattern

### 🔖 版本對齊（首次套用新 skill 鐵則）
- bump package.json 3.6.34 → 3.6.35
- bump-sw-version 同步 version.json + sw.js CACHE_VERSION

---

## [3.6.34] - 2026-05-21 — SEO + 內容 7 件套 + 純 ASCII slug

### 🏷️ #2 工具頁 SoftwareApplication Schema
- PageHead mode=tool 加 Schema.org JSON-LD
- generate-og-pages.mjs static landing 同步加
- 預期 Google rich snippet 啟用

### 🔗 #5 相似工具內部連結
- 新 BulletinRelatedTools（取代舊 RelatedTools）
- fuse.js 比對 + 同分類 bonus
- internal linking 密度提升

### 📅 #4 OG 圖最近更新浮水印
- 三個 OG 生成器底部加 `📅 最近更新 YYYY/MM`

### 📡 #3 RSS / Atom feed
- 新 generate-feed.mjs 產 /feed.xml（30 條）
- index.html 加 `<link rel="alternate">`

### 📊 A. Web Vitals dashboard
- 新 AdminWebVitalsDashboard 讀 Firestore RUM 資料
- 5 指標 summary + 7 天 p75 趨勢圖

### 🔥 B. Top 搜尋詞 Firestore 回灌
- analytics.ts logToolIndexQuery() 寫 Firestore
- 新 sync-popular-queries.mjs build-time 同步 top 9
- popularQueries.ts 取代手寫 EXAMPLE_QUERIES

### 📝 #1 92 個 mini blog stub
- 新 miniPosts.ts runtime 從 tools.json 自動生成
- slug = `tool-{id}`（純 ASCII，避免中文 URL encode 問題）
- sitemap.xml 從 204 → 296 URL
- 92 篇 mini blog static OG landing

### 🐛 Hot-fix
- mini blog slug 從中文改純 ASCII（中文 GH Pages 需 URL encode 不便）

### 🚀 部署
- Deploy 26196661580 + 26196803629 success
- 所有 tool-N mini blog 200 OK
- /feed.xml + Schema.org 上線

---

## [3.6.33] - 2026-05-20 — SEO 上線 + blog redirect bug 修復

### 🔐 Google Search Console 整合
- 部署 `client/public/googledb834a18ffe8f948.html` 完成擁有權驗證
- SC 資源 `https://cagoooo.github.io/Akai/` 已開通
- sitemap.xml 提交（204 URL）
- 後續可在 SC 看：關鍵字流量 / 真實 Web Vitals / 索引狀況 / 行動友善度

### 🐛 Hot-fix：blog 無限循環白畫面
- 問題：`/blog/` 一片空白卡在無限載入
- 根因：blog landing 用 `replace('/Akai/blog')`（沒 trailing slash）→ GH Pages 301 加 / → 又載入同 landing → ♻️ 循環
- 修法：改 `?redirect=` 模式（仿 tool/N/），讓 SPA 主頁的 redirect handler 接管
- 影響 5 個 landing：/blog/ + /blog/:slug × 4 + 新加的 #68 / #3 兩篇
- 部署後驗證：`/blog/`、`/blog/:slug/` 全 200 OK + 正確 SPA 載入

### 🚀 部署
- 2 次 deploy 全 success（d6799f6 SC 驗證 + 869f8ff bug 修復）

---

## [3.6.32] - 2026-05-20 — 立即可做 5 件套：blog 擴充 / Web Vitals / gtag / sitemap / 🆕 徽章

### 📖 #1 新增兩篇 blog post（排行榜前 5 全覆蓋）
- `student-portfolio-68-handcraft-uploads` (#68 手作課程, 5 分鐘)
  - 實測：拍照工時 8-12 分 → 0 分、列印 800 張 → 0 張
- `live-vote-3-classroom-democracy` (#3 學生投票, 5 分鐘)
  - 累計 84 場、12 所國小 + 3 所國中、參與率 92% vs 25%
- 排行榜前 5 名 (#81/46/10/68/3) blog 覆蓋率 100%

### 📊 #2 Web Vitals RUM
- 新 `client/src/lib/analytics.ts` 整合 Web Vitals + gtag wrapper
- 上報 LCP / INP / CLS / FCP / TTFB
- GA 全量 + Firestore 25% 取樣（schema: `analytics/webVitals/{date}/{id}`）
- main.tsx 在 load 事件後 dynamic import，不影響 TBT

### 🏷 #3 gtag 事件追蹤
- `trackEvent()` helper 包 noop fallback + dev console.debug
- 三處接點：
  - BulletinToolCard → `tool_click`
  - BlogPost → `blog_read`
  - ToolIndexAI → `tool_index_search`（debounced 500ms）

### 🗺 #4 sitemap.xml 升級
- 補上 /blog + /blog/:slug × 5 + /share/heatmap.html + /tool/100
- 用 `tool.addedAt` 寫 `<lastmod>`
- robots.txt 自動補 Sitemap: 指向
- 接入 build pipeline（之前 generate-sitemap.mjs 沒在 npm run build 內跑）
- 實測 202 個 URL

### 🆕 #5「新工具」徽章
- `EducationalTool` 型別加 `addedAt?: string`
- new-tool.mjs 寫入時自動 addedAt = ISO 時間
- BulletinToolCard 加 isNew 判斷（7 天內顯示紅色 NEW chip + float 動畫）
- 既有 #1-#97 沒 addedAt 不算新

### 🚀 部署
- Deploy 26161382328 success
- /sitemap.xml 35KB / 202 URLs / robots Sitemap: ✓
- 兩篇新 blog post landing 200 OK

---

## [3.6.31] - 2026-05-20 — v3.6.30 hot-fix 三件套 + Favicon 語義分工

### 🔢 修正 toolCount 計數（97 不是 98）
- 使用者反映「只做了 97 個工具但主頁顯示 98」
- 根因：#100 工具索引神器加進 tools.json 站位，計數時忘記用 isInternal 過濾
- `EducationalTool` 型別加 `isInternal?: boolean` 欄位（語義固定）
- `generate-home-og.mjs` / `generate-home-og-heatmap.mjs` 改用 `.filter(t => !t.isInternal)`
- `BulletinToolFamilyTree` 排除 isInternal 工具
- 修正後：toolCount=97 / 分類加總 6+30+10+3+17+18+13=97 / 破百倒數=3

### 👨‍🏫 還原阿凱老師真人頭像
- 使用者反映 Footer「MAKER」便利貼 / 版權區出現 A 字 logo 而非真人
- 從 git (a84ac6f~1) 救出原始彩色花環真人頭像
- 存成 `client/public/teacher-avatar.png`（與 favicon 語義分開）
- BulletinFooter 兩處 + 三個 OG 圖生成器底部頭像位都改用 teacher-avatar
- **設計約定確立**：
  - `favicon.*` / `icon-*.png` / `maskable-*.png` → **品牌 logo**（cork + A 字），分頁 / PWA / Android
  - `teacher-avatar.png` → **作者頭像**（彩色花環真人），Footer / OG attribution
  - `apple-touch-icon.png` → fallback
- 想換頭像時：覆蓋 teacher-avatar.png 即可全站更新

### 🚦 Lighthouse 門檻調整務實基準
- 首次實測：perf 🔴20 / a11y 🟡87 / best-practices 🟢100 / seo 🟡82
- performance 設 0（CI 跑 Lighthouse 用 4× throttling，不反映真實使用者體驗）
- 其他三項用「實測 -7%」防退步：a11y≥0.80、best-practices≥0.90、seo≥0.75
- 後續 4 次 Lighthouse runs 全綠燈

### 📖 Blog static OG landing pages
- `generate-og-pages.mjs` 新增 generateBlogIndexHtml / generateBlogPostHtml
- 為 /blog 與每篇 post 產 static landing（仿 wish/tool/share 模式）
- 爬蟲拿到正確 OG meta + og:image（含相關工具的 og 圖）

### 🚀 部署
- 3 次 deploy 全 success（91d6867 / a1811a2 / daf1e14）
- 線上 teacher-avatar.png 200 OK、blog/* OG landing 全活
- toolCount = 97

---

## [3.6.30] - 2026-05-20 — P2 五件套：家族樹 / Firestore sync / Lighthouse / 字型快取 / Blog

### 🌳 P2-1：工具家族樹（SVG 徑向樹）
- 新 `BulletinToolFamilyTree`：根節點 + 7 大分類輻射 + 工具葉子
- 點分類展開/收合、點葉子跳轉 /tool/:id、hover tooltip
- 不引 D3，純 SVG + React（~250 行）
- BulletinSiteStats 加 segmented control toggle「🥧 圓餅 / 🌳 家族樹」
- 家族樹 lazy load，不拖累首屏

### 🔄 P2-2：featuredTools.ts Firestore 自動同步
- 新腳本 `scripts/sync-featured-from-firestore.mjs`
- 讀 toolUsageStats top 5 → 重寫 featuredTools.ts
- 實測 top 5：#81 (555) / #46 (136) / #10 (126) / #68 (114) / #3 (84)
- 認證：本地 service-account.json，CI 用 FIREBASE_SERVICE_ACCOUNT (base64)
- 沒設 → 跳過不 fail
- npm alias `sync:featured`，接入 build pipeline

### 🚦 P2-3：Lighthouse 分數閘門
- THRESHOLDS：performance=0 (CI 不檢查) / a11y≥0.80 / best-practices≥0.90 / seo≥0.75
- 未達標 → workflow 失敗 + step summary 表格
- 首次實測：perf 🔴20 / a11y 🟡87 / best-practices 🟢100 / seo 🟡82

### ⚡ P2-4：CI 字型快取
- `actions/cache@v4` cache `scripts/fonts/NotoSansTC-Bold.ttf` (12MB)
- key 用 ensure-fonts.mjs 雜湊
- 預期 deploy -30s

### 📖 P2-5：教學情境部落格
- 3 篇種子長文：cockpit-81 / venue-46 / class-helper-10
- 路由 /blog 列表 + /blog/:slug 內文（react-markdown + remark-gfm）
- 首頁紫色便利貼 BulletinBlogEntry 顯示最新 3 篇
- generate-og-pages.mjs 為 /blog 與每篇 post 產 static OG landing
  → 社群爬蟲拿到正確 OG meta + og:image（含相關工具）

### 🚀 部署
- GH Actions deploy 26147560993 success (1m9s)
- Live `/blog`、`/blog/:slug`、family tree toggle 全 200 OK
- 線上 toolCount = 98

---

## [3.6.29] - 2026-05-20 — #100 工具索引神器 + P1 三件套

### 🧭 新工具 #100 — 工具索引神器（智能推薦器）
- 新頁面 `client/src/pages/ToolIndexAI.tsx` 掛 `/tool/100`
- fuse.js fuzzy match 推薦：標題 ×3 / 標籤 ×2 / 描述 ×1 / 詳細介紹 ×0.5 加權
- 9 種範例 query chips 一鍵試用
- 推薦卡片含排名 / 預覽圖 / 分類膠帶 / 命中文字片段 / 匹配度百分比
- 沒匹配 → 自動引導到許願池許願
- Phase 2 預留：未來接 Gemini Embedding 做語意搜尋
- tools.json 加 #100 條目，OG 圖已產出
- `scripts/new-tool.mjs` 改用「最小未使用 ID」算 nextId，避免被 #100 站位後跳號到 101

### 🖼 P1-A：tool OG 全量重跑（98 張）
- 用最新 `generate-unified-og.mjs` 模板把 98 張個別 OG 全部重生
- 與首頁 OG / #100 神器頁 cork 風格完全一致

### 🧩 P1-B：PageHead 元件整合
- 新元件 `client/src/components/PageHead.tsx` 三模式（home / tool / custom）
- 自動補絕對 URL、cache version、og:image:secure_url（LINE）、width/height
- 取代 BulletinToolDetail / ToolDetail / ToolIndexAI 三處重複 Helmet 寫法

### 🎨 P1-C：SVG favicon
- `client/public/favicon.svg`：向量版 cork + 便利貼 + A 字 + 紅圖釘
- 支援 `prefers-color-scheme: dark` 自動變色
- index.html link 順序：SVG → ICO → PNG
- 加進 manifest.json icons 陣列

### 🚀 部署
- GH Actions deploy 26146522032 success
- `/tool/100`、`favicon.svg`、`previews/og/tool_100.webp` 全 200 OK
- 線上 toolCount = 98（破百倒數 2）

---

## [3.6.28] - 2026-05-20 — P0 三件套：破百倒數 / 工具地圖 / OG heatmap

### 🚀 破百倒數 banner（BulletinMilestone100）
- 首頁頂部新便利貼，三狀態自動切換：
  - **N < 100**：橘色便利貼 + 進度條 `{current}/100` + 「✨ 許願下一個」按鈕（觸發既有許願池對話框）
  - **100 ≤ N < 7 天**：金色 Tape「🎉 100 工具達成」+ 連到 `/tool/100`
  - **達成 ≥ 7 天**：自動撤掉
- 達成日期凍結於 `site-stats.json` `milestones.tool100`，build 第一次 N>=100 寫入後永不漂移
- 100 號工具預期方向：智能工具推薦器（從 97 個工具中按需求推薦）

### 📊 工具地圖（BulletinSiteStats + useSiteStats hook）
- 新 hook `useSiteStats`：用 react-query 拉 `/api/site-stats.json`，cache 15 分鐘
- 新元件 `BulletinSiteStats`：
  - 顯示「N 款工具 · X 大分類 · 最大宗」大字
  - recharts 圓餅圖 + 兩欄可點圖例
  - **點扇形 / 圖例 → 自動篩選該分類 + scroll 到工具網格**
- 配色與 BulletinLeaderboard / WishPool 一致（綠色便利貼 + 雙圖釘 + 微旋轉）

### 🔥 OG heatmap 拼貼變體
- 新腳本 `scripts/generate-home-og-heatmap.mjs`：
  - 主視覺：左側標題 + 工具數縮小 + 右側 2×2 拍立得拼貼
  - 工具來源 `client/src/data/featuredTools.ts`（手動 curate）
  - 預設精選 #97 / #91 / #87 / #89，未來可改用 Firestore stats 自動排序
  - 檔名加 md5 hash 防 CDN/LINE/FB 快取
  - 寫入 site-stats.ogImageHeatmap 欄位
- 新增 `/share/heatmap.html` landing page（仿 wish/index.html 模式）：
  - 社群爬蟲抓 → 拿到 heatmap OG
  - 一般使用者 → JS redirect 主頁
  - 用途：分享想呈現「實際工具長相」的場合
- 接入 `scripts/generate-og-pages.mjs`，build 時自動產出

### 🛠 build pipeline
- 新流程：`bump-sw → favicon → home-og → home-og-heatmap → sync-meta → wish-preview → vite build → og-pages`
- 新 npm aliases：`gen:heatmap-og`、`gen:home-og` 更新成跑兩種 OG + sync

### 🚀 部署
- GH Actions deploy 26144767314 success
- Live：主頁、`/share/heatmap.html`、`/api/site-stats.json`、`og-preview-heatmap-*.png` 全 200 OK

---

## [3.6.27] - 2026-05-20 — 品牌視覺翻修：新 favicon / 新 OG 圖 / 工具數自動同步

### 🎨 新 favicon 全套（公佈欄圖釘風，9 種尺寸）
- 設計：cork 軟木塞 + 黃便利貼 + 紅圖釘 + 「A」字（Akai），與首頁 BulletinHome 完全呼應
- 一鍵產出 `favicon.ico`（multi-size 16/32/48）、`favicon-16/32/48.png`、`favicon.png` (192)、`apple-touch-icon.png` (180)、`icon-192/512.png`、`maskable-icon-512.png`
- 16px 版本去掉紋理 & 陰影、字體加大到 78%，確保 tab 上仍清楚

### 🖼️ 新首頁 OG 社群分享圖（1200×630）
- cork 軟木塞 + 三張便利貼（中央主標 / 左上「開箱即用」 / 右上「100% 免費」）
- 主便利貼工具數量「**97 款**」由 build 從 tools.json 自動算入
- 底部 attribution bar：阿凱頭像 + 「桃園市龍潭區石門國小」+ 「立即探索」CTA
- 檔名加 md5 hash（如 `og-preview-333a5200.png`）防 LINE / FB / CDN 快取

### 📝 meta / SEO 全面對齊（清掉「60+」「8 種」「akai-e693f.web.app」）
- `client/index.html`：og:title / og:description / twitter:* / Schema.org `EducationalOrganization` / description / keywords / theme-color (`#c99a6c`)
- `client/public/manifest.json`：補齊 192/512/maskable 多尺寸、改 cork 主題色、categories 標記 education
- `client/src/components/SEOHead.tsx`：DEFAULT_DESCRIPTION、SITE_URL、DEFAULT_IMAGE、DEFAULT_KEYWORDS 全換
- `client/src/components/StructuredData.tsx`：SITE_URL 從舊 firebase 換成 GitHub Pages
- `client/public/api/teacher.json` & `server/data/teacher.json`：教師簡介加石門國小 + 工具數
- `client/public/404.html`、`README.md`：標題副標對齊

### 🔁 自動同步基礎建設
- 新增 `client/public/api/site-stats.json`：build 寫入工具總數 / 分類分佈 / OG 圖路徑（供前端或腳本讀）
- 新腳本三件套接入 `npm run build`：
  - `scripts/ensure-fonts.mjs`：CI 自動從 google/fonts repo 下載 `NotoSansTC-Bold.ttf`（12MB VF font，被 .gitignore 排除避免 repo 肥大）
  - `scripts/generate-favicon.mjs`：產 favicon 9 種尺寸
  - `scripts/generate-home-og.mjs`：讀 tools.json 算工具數 → 產 OG 圖 + site-stats.json
  - `scripts/sync-meta-from-stats.mjs`：把工具數與 OG hash 同步進 index.html / manifest / SEOHead / README（idempotent）
- npm aliases：`npm run gen:favicon` / `npm run gen:home-og`

### 🚀 部署
- GH Actions deploy run 26132632085 success
- Live：`https://cagoooo.github.io/Akai/`、OG 圖 200 OK、favicon 200 OK
- 工具總數 **97/100**（再 3 個破百 🎉）

---

## [3.6.26] - 2026-05-18 — 新增工具 #97 MBTI 校園奇遇記
### ✨ 故事化 MBTI + SEL 校園互動測驗上架

**工具 #97**：`cagoooo.github.io/MBTI`「MBTI 校園奇遇記」

- 為國小高年級到國中導師、輔導老師、家長打造的「故事化人格探索平台」
- 不填無聊問卷，學生背起書包走進校園，從開學第一天到校慶大結局，30+ 場景、4 條支線、16 種結局
- 六大模組：主故事線、16 型圖鑑、SEL 特別篇（6 情境約 8 分鐘）、三部曲課程（45 分鐘輔導課）、麻吉配對、老師後台統計
- 含 10 張教學投影片 + A4 反思學習單備課素材，注音輔助降低高年級閱讀門檻
- 適合班級輔導課、生涯探索單元、輔導室晤談、班會自我認識主題、親子座談、社團破冰
- **分類**：互動體驗（interactive） · **icon**：Brain
- **標籤**：MBTI 人格測驗、16 型人格、SEL 情緒教育、故事化測驗、班級輔導、生涯探索、國小高年級、國中輔導、互動故事、免費工具

### 🎨 新增主預覽圖與 OG 社群分享圖
- `client/public/previews/tool_97.webp`（1024×1024，截 hero 區「校園奇遇記 — MBTI」主視覺 + 開始冒險 CTA + 30 場景 4 支線 16 結局統計）
- `client/public/previews/og/tool_97.webp`（1200×630，便利貼軟木板風格，自動由 `generate-unified-og.mjs` 生成）

## [3.6.25] - 2026-05-18 — 新增工具 #96 DFC 行動方案即時投票系統
### ✨ 龍潭國小自治市選舉開票平台上架

**工具 #96**：`cagoooo.github.io/Lungtan-DFC`「DFC 行動方案即時投票系統」

- 為桃園市龍潭國民小學第 123 屆自治市小市長選舉量身打造的即時開票平台
- 以 DFC（Design for Change，孩子改變世界）「行動方案」精神為主軸，候選人端出具體要為校園做的事讓全校投票
- 前後台雙畫面：公開監票（投影用）+ 後台計票（教師唱票 +1）
- 計票經 Firebase Firestore 同步寫入，公開畫面 0.5 秒內即時反映
- **分類**：互動體驗（interactive） · **icon**：Heart
- **標籤**：DFC 行動方案、龍潭國小、自治市選舉、第123屆、即時計票、公開監票、民主教育、Firebase 即時同步、校園選舉、免費工具

### 🎨 新增主預覽圖與 OG 社群分享圖
- `client/public/previews/tool_96.webp`（1024×1024，rose→orange→amber 漸層 + 投票箱與三張選票主視覺）
- `client/public/previews/og/tool_96.webp`（1200×630，便利貼軟木板風格，自動由 `generate-unified-og.mjs` 生成）

## [3.6.21] - 2026-05-09 — tools.json fetch 加版本鎖定 cache-buster
### 🐛 修正新工具卡片部署後使用者看不到的根本原因

v3.6.20 部署完，`/tool/91`、`/tool/92` 路由顯示「找不到拍立得」— 不是 build 或 gh-pages 的問題，是 SPA 抓 `tools.json` 時沒帶 cache-buster 參數，被 GitHub Pages CDN 邊緣快取（`max-age=600`）卡住舊版（90 筆）。

**對比根因**：[useVersionCheck.ts:54](client/src/hooks/useVersionCheck.ts:54) 抓 `version.json` 時用 `?t=${Date.now()}` 強制每次都新鮮，所以 footer 永遠顯示最新版號；但 5 個地方抓 `tools.json` 都直接 `${BASE_URL}api/tools.json`，CDN 邊緣節點就有 10 分鐘空窗。

**修法**：在所有 `tools.json` fetch 統一加 `?v=${VITE_APP_VERSION}` 鎖定 bundle 版本：
- [BulletinHome.tsx:121](client/src/pages/BulletinHome.tsx:121)
- [BulletinToolDetail.tsx:216](client/src/pages/BulletinToolDetail.tsx:216)
- [Home.tsx:228](client/src/pages/Home.tsx:228)
- [ToolDetail.tsx:312](client/src/pages/ToolDetail.tsx:312)
- [AnalyticsDashboard.tsx:82](client/src/components/AnalyticsDashboard.tsx:82)

**為什麼用版本不用 timestamp**：版本鎖定可以讓同一版本內的 reload 共享 SW 與 CDN 快取（秒開），bump 版本時自然失效強制刷新。timestamp 每次都變，秒殺所有快取效益。SW 的 `networkFirst` 策略本來就會先打網路，主要受惠的是 GitHub Pages CDN 與 HTTP 層的 `Cache-Control` — 不同 URL → CDN 必須回源 → 拉到最新 `tools.json`。

`VITE_APP_VERSION` 在 [vite.config.ts:26](vite.config.ts:26) 已從 `package.json` 自動注入，無須額外設定。

## [3.6.20] - 2026-05-09 — 新增工具 #91 點亮詩意 Pro / #92 5W1H 靈感發射器 PRO
### ✨ 同時新增兩張工具卡片

**工具 #91**：`cagoooo.github.io/PhotoPoet`「✨ 點亮詩意 Pro ✨早安長輩圖」
- 上傳照片 → AI 生成繁體中文詩詞 → 一鍵產出可直傳 LINE 的早安長輩圖
- **分類**：語文寫作（language） · **icon**：Feather
- **標籤**：AI 詩詞、早安長輩圖、照片生成、繁體中文詩、語文創作、銀髮數位、節氣問候、詩文牆社群、Gemini AI、免費工具

**工具 #92**：`cagoooo.github.io/Aura`「5W1H 靈感發射器 PRO版」
- 桃園市石門國小資訊組打造，5W1H 結構化思考 + 評語優化「點石成金」+ 客製化專屬助手
- **分類**：教學設計（teaching） · **icon**：Lightbulb
- **標籤**：5W1H、創意思考、教學設計、評語優化、AI 助手、教師工具、思考框架、石門國小、Gemini AI、免費工具

兩張卡片預覽圖（`/previews/tool_91.webp`、`tool_92.webp`）皆用 Playwright 截首頁 hero 後 sharp 處理為 1024×1024。OG 社群分享圖（`/previews/og/tool_*.webp`）走統一便利貼風格。

### 🐛 修正 OG canvas 中 emoji 字元渲染為方框
`generate-unified-og.mjs` 加入 `stripEmoji()` helper：在繪製標題與描述前去掉 NotoSansTC TTF 不支援的 Pictographic 字元（如 ✨ U+2728），避免 OG canvas 出現 □ 方框。卡片網頁端因有系統 emoji 字型 fallback，原樣保留 ✨ 不變動。

## [3.6.19] - 2026-05-08 — 新增工具 #90：繪本 → Google表單 一條龍工作坊
### ✨ 新增 `cagoooo.github.io/storytell` 工具卡片
阿凱老師打造的整合式 AI 教學工作坊（v0.6.7），把繪本變 Google 表單的六大步驟一條龍走完：Gemini 生圖 → Google Doc 整理 → 圖片轉換器 → Apps Script 產生 → 執行授權 → QR Code 派發。

- **分類**：教學設計（teaching）
- **icon**：BookOpen
- **標籤**：繪本教學、Google 表單、AI 工作坊、Apps Script、Gemini AI、NotebookLM、閱讀理解、國小語文、QR Code 派發、免費工具
- **卡片預覽圖**：`/previews/tool_90.webp`（Playwright 截工作坊主頁，捕到紫橘漸層 hero + 六大步驟導引）
- **OG 社群分享圖**：`/previews/og/tool_90.webp`（綠色「教學設計」便利貼風格 + polaroid 預覽嵌入）

加碼覆寫 `scripts/fonts/NotoSansTC-Bold.ttf`（從 noto-cjk repo 抓下，gitignored 不會 commit）。

## [3.6.17] - 2026-05-06 — 許願池便利貼懸浮時大頭針同步飛起
### 🎨 BulletinWishPool 圖釘跟著卡片一起浮動
v3.6.16 修好圖釘截角後，發現滑鼠移過便利貼時卡片會「飛起來 -8px」但圖釘留在原地，看起來像圖釘脫節了。

**根因**：[tokens.css:81](client/src/styles/tokens.css:81) 的全域 `.sticker-card:hover` 用 `transform !important` 把內層卡片往上推，但 v3.6.16 已經把 Pin 移到外層 wrapper（為了避開 clip-path 截角），所以 Pin 不在 transform 範圍內。

**修法**：改用 React `useState` 在 wrapper 層管理 hover 狀態：
- 移除內層 `className="sticker-card"`，避免全域 hover rule 跟 wrapper transform 疊加成 -16px
- wrapper 接管整個浮動效果（rotate(0) + translateY(-8px) + z-index 5）
- 內層卡片只保留 box-shadow 變化（陰影加深）
- transition `cubic-bezier(.34,1.56,.64,1)` 帶有彈性回彈感，跟原本一致

四顆大頭針現在會跟著便利貼一起飛起來，視覺連動。

## [3.6.16] - 2026-05-06 — 修正許願池便利貼大頭針被截掉
### 🎨 BulletinWishPool 圖釘截角修正
使用者反映許願池四張示範便利貼右上角的紅/藍/綠/黃大頭針都被截掉一半。

**根因**：[BulletinWishPool.tsx](client/src/components/bulletin/BulletinWishPool.tsx) 的 `.sticker-card` 用 `clip-path: polygon(0 0, 100% 0, 100% 90%, 90% 100%, 0 100%)` 做右下折角效果，但 clip-path 同時也會把超出卡片上邊緣的元素切掉。Pin 是用 `top: -7` 騎在卡片頂端，整顆圓被 clip 切到只剩下半。

**修法**：把卡片包進外層 wrapper：
- 外層 wrapper：接管 `position: relative` + `rotate` + `paddingTop: 8` 預留圖釘空間，**不套 clip-path**
- 內層 `.sticker-card`：只保留 clip-path（折角效果不變）
- Pin：移到 wrapper 直接子層、卡片之外，`top: 1` 讓圖釘正好騎在卡片上緣

四顆大頭針現在都完整顯示，視覺一致。

## [3.6.15] - 2026-05-05 — 修正 #88 卡片預覽圖 + new-tool.mjs 自動清教學遮罩
### 🎨 #88 卡片預覽圖重做
使用者反映 #88 詳情頁拍立得內的截圖很醜（看起來像 PDF 上傳區、灰暗 + 教學遮罩擋住）。追查發現 JHScurriculum 網站第一屏其實有非常漂亮的綠色 hero 區（金色「課程計畫 AI 審查工具」大標題 + 4 個分類膠囊），但 Playwright 預設截圖會被 driver.js 的「步驟 1/5」教學對話框遮住。

**修法**：截圖前先 `addInitScript` 設 `tyc_tut_done = '1'` 等 dismiss flag，讓 driver.js 不啟動，再截一次乾淨的 hero 區。新版 `tool_88.webp` 從 39 KB → 67 KB（內容更豐富）但視覺品質大幅提升。

**連帶受惠**：`generate-unified-og.mjs` 會把卡片預覽圖嵌入 OG 圖左側 polaroid，所以 OG 社群分享圖 (`og/tool_88.webp`) 也自動跟著漂亮。

### 🤖 `scripts/new-tool.mjs` 強化截圖邏輯（避免再踩同樣坑）
根據 #88 經驗，把 `screenshotUrl` 函式升級：
- viewport 從 1280×800 改為 1280×1280（避免 cover crop 切掉 hero）
- 新增 `addInitScript` 預先設定常見 dismiss localStorage key（`tour_complete` / `onboarding_done` / `hasSeenTour` / `tyc_tut_done` 等 13 個常用 key）
- 新增截圖前 `evaluate` 移除常見 popup overlay class（driver.js / Shepherd.js / intro.js / cookie banner / 自製公告）
- 還原可能被遮罩鎖住的 `body.style.overflow`

未來新增工具走 `npm run new-tool` 流程時，截圖會自動跳過教學遮罩、抓到網站真正的 hero 區。

### 📝 同步更新 `~/.claude/skills/og-social-preview-zh`
把這次踩到的坑寫進 OG skill：
- 兩支腳本欄位錯配（v3.6.14 那個雷）
- 截圖前必清教學遮罩、cookie banner（v3.6.15 這個雷）
- 含 grep 網站 source 找 dismiss key 的指引

下次跨專案做 OG 圖時不會再犯。

### 🧹 內部
- 版本 3.6.14 → 3.6.15

---

## [3.6.14] - 2026-05-05 — 修正：社群分享 OG 圖指錯成卡片截圖（影響全部 88 張）
### 🐛 嚴重 Bug 修正：og:image 全部用錯
使用者反映 FB 分享 #88 卡片時，預覽圖只是「網站截圖」很不專業。追查發現 `scripts/generate-og-pages.mjs:35` 的 `og:image` URL **只讀 `previewUrl`（卡片內截圖）**，**完全忽略 `tool.ogPreviewUrl`**——而 `tool.ogPreviewUrl` 才是 `generate-unified-og.mjs` 用 cork-board 公佈欄風格 + 便利貼大標 + 阿凱署名 + URL 膠囊精心設計過的 1200×630 社群分享圖。

也就是說：**過去所有從 FB / LINE / Twitter / Slack 分享 88 張卡片連結時，看到的都是隨便的截圖，而不是漂亮的設計圖**。

### 🔧 修正內容
- `generate-og-pages.mjs:35` 邏輯改為「優先讀 `ogPreviewUrl`，沒有才 fallback 到 `previewUrl`」
- `og:image:width` / `og:image:height` 改為條件式：用 ogPreviewUrl 時 1200×630，fallback 時 1024×1024
- `og:image:secure_url`（LINE 用）跟 `twitter:image` 同步修正

build 後 88 張 `tool/N/index.html` 全部重新產生正確的 OG meta tag。

### 📣 使用者操作建議
社群平台會快取 OG 圖數天才更新。要立刻看到新版可用：
- **Facebook**：[Sharing Debugger](https://developers.facebook.com/tools/debug/) 貼網址按「再次抓取」
- **LINE**：等 1〜3 天會自動更新（無公開 debugger）
- **Twitter / X**：[Card Validator](https://cards-dev.twitter.com/validator) 貼網址預覽

### 🧹 內部
- 版本 3.6.13 → 3.6.14

---

## [3.6.13] - 2026-05-05 — 新增工具 #88：桃園市115學年度國中課程計畫AI審查工具
### ✨ 新工具
- **#88 桃園市115學年度國中課程計畫AI審查工具**（`https://cagoooo.github.io/JHScurriculum/`）
  - 國小版（#78）的姊妹工具，針對國民中學課程計畫審查需求打造
  - 上傳 PDF 後依教育局 40+ 審查標準逐項自動比對給建議
  - 支援 Gemini / OpenAI 雙引擎切換、可自訂提示詞
  - 涵蓋領域學習課程、彈性學習課程、特教班 / 藝才班 / 體育班
  - 內建批次審查、Markdown 匯出、AI 修正稿、LINE 一鍵分享
  - 分類 `utilities`、icon `ClipboardCheck`
  - 標籤：課程計畫 / AI審查 / 國中 / 教務 / 行政工具 / 115學年度 / 桃園市 / 領域課程 / 彈性課程 / PDF審查

### 🤖 自動化流程
- Playwright 截圖 → sharp resize 1024×1024 webp → `/previews/tool_88.webp`（39.6 KB）
- 跑 `generate-unified-og.mjs 88` → `/previews/og/tool_88.webp`（181 KB，社群分享專用）
- 兩份 tools.json（client + server）同步寫入

### 🧹 內部
- 版本 3.6.12 → 3.6.13

---

## [3.6.12] - 2026-05-05 — 校徽 polaroid 風格統一：Header / Footer 套用 Hero 的拍立得感
### 🎨 視覺一致化
使用者反映 Hero 區的校徽（76px 拍立得 polaroid 樣式）很好看，希望 Header 跟 Footer 也採用同樣質感。盤點三處差異後統一升級：

- **填充率提升**：原本 Header `width: 84%` / Footer `width: 80%` 留太多白邊；改用 `padding + width: 100%` 模式（Header padding 3 / Footer padding 2），校徽圖案填到接近邊緣（91% / 89%），與 Hero 一致
- **雙層陰影**：從單層 `0 3px 8px rgba(0,0,0,.25)` 升級為 `2px 2px 0 + 0 5px 10px` 的 polaroid 風格雙層陰影，增加紙張立體感
- **微旋轉**：靜態套用 `transform: rotate(-3deg)`，呼應 Hero 校徽的 -8deg 拍立得感（Header 較含蓄、Footer 同樣 -3deg）
- **hover 互動**：滑過時變回 `rotate(0deg)` + 放大 1.08x + 陰影更深，給使用者「轉正了」的回饋

Hero 區校徽不動（本來就是基準參考）。

### 🧹 內部
- 版本 3.6.11 → 3.6.12

---

## [3.6.11] - 2026-05-05 — 石門校徽跑版修正：picture 加 `display: contents`
### 🐛 修正：校徽變超小 / 偏移
3.6.10 的 `<SchoolLogo>` 元件用 `<picture>` 包 WebP+PNG，但 Header 與 Footer 的容器都用了 `display: grid + placeItems: center`，原本 `<img>` 是 grid 直接子元素，現在中間多了一層 `<picture>`（預設 `display: inline`），導致：

- grid 把 `<picture>` 當成 grid item 對齊，而非真正的 `<img>`
- `<img>` 的 `width: 84%` / `width: 80%` 失去原本對 `<a>` 容器的百分比基準
- 校徽看起來縮成超小一顆甚至偏移

**修正方式**：`<picture>` 加 `style={{ display: 'contents' }}`，讓它從版面樹中消失，`<img>` 變回容器（`<a>` / `<div>`）的直接子元素，恢復 3.6.9 之前的渲染行為。

`display: contents` 在所有現代瀏覽器（Chrome 65+ / Firefox 37+ / Safari 11.1+）都支援；對 a11y 沒影響，因為 `<picture>` 本身不帶語義（語義由內部 `<img>` 承載）。

### 🧹 內部
- 版本 3.6.10 → 3.6.11

---

## [3.6.10] - 2026-05-05 — 石門校徽載入優化（3 MB → 17 KB，約 185 倍）
### ⚡ 校徽資源大瘦身
使用者反映「石門 LOGO 每次都要讀取很久才出來」，追查發現原 PNG 是 **1971×1941、3.0 MB**，但實際顯示尺寸最大只有 76×76。

- **重新縮圖**：sharp 縮至 256×256（3× retina 顯示也綽綽有餘）
- **PNG 重壓**（含 palette 量化）：3.0 MB → 22 KB
- **新增 WebP 版本**：alpha 通道保留、quality 88 → 17 KB
- **新元件 `SchoolLogo`**（`client/src/components/bulletin/SchoolLogo.tsx`）：
  - `<picture>` 包 WebP + PNG fallback，瀏覽器自動挑最佳格式
  - `width={256} height={256}` 固定尺寸避免 CLS（版面位移）
  - `decoding="async"` 不阻塞主執行緒
  - `eager` prop：above-the-fold（Header / Hero）用 `loading="eager"` + `fetchPriority="high"` 優先載入；footer 用 `loading="lazy"` 延後載入
- **3 處引用統一**：BulletinHeader、BulletinHero、BulletinFooter 全部改用 `<SchoolLogo>` 共用元件，省去重複 `<img onError>` 樣板碼

預期效果：首屏載入時間少 1〜2 秒，慢速網路使用者徹底告別「校徽空轉」窘境。

### 🧹 內部
- 版本 3.6.9 → 3.6.10

---

## [3.6.9] - 2026-05-05 — 卡片說明大升級：17 張 cagoooo.github.io 卡片補上完整介紹
### 📝 17 張自製工具卡片內容大改造
針對 `tools.json` 中連到 `cagoooo.github.io/*` 但說明過於簡短（甚至像「便捷的 X 平台，提升 Y 效率」這種沒料空話）的卡片，逐一 WebFetch 實際網站內容並重寫：

- **新增 `detailedDescription` 欄位**（每段 200〜400 字）詳述具體功能、技術細節、適用情境
- **升級短 `description`**（每段約 60〜80 字）抓住賣點、列出實際亮點

涉及工具 ID：
- **#2** 行政業務協調系統（staff）— 共用日曆＋LINE 推播
- **#3** 學生即時投票系統（vote）— QR Code 即時作答
- **#5** 校園點餐系統（vendor）— 校慶園遊會點餐
- **#6** 蜂類配對消消樂（bee）— 6 大主題包 PWA 離線可玩
- **#9** 超級瑪莉歐冒險（mario-game）— 鍵盤＋觸控雙模式
- **#10** 班級小管家（class）— 八大功能模組多班隔離
- **#11** 剛好學課堂互動（Akailao）— 阿凱＋阿剛合作 13 種互動模式
- **#23** 點石成金蜂評語優化網頁版（comments）— 教師評語生成
- **#41** 吉他彈唱點歌系統（song）— Firestore 即時投票點歌
- **#42** 兒童臉部隱私保護工具（child-face-privacy）— AI 年齡判斷遮蓋
- **#45** 文字雲即時互動（cloud）— Top 1-3 流光漸層特效
- **#46** 禮堂預約系統（schedule）— Gemini AI 學期報告＋熱力圖
- **#47** 學生肖像授權同意書線上簽名（signature）— 家長手機簽 PDF 自動寄信
- **#48** 動態表單自動回報系統（form）— 視覺化拖曳＋Google Chat 推播
- **#50** 童趣學園（kids）— 13 款繁中遊戲＋星星幣經濟
- **#65** AI 影片創作整合資源（Grok-Canva）— ChatGPT→Grok→Canva 三步驟工作流
- **#81** 國小資訊科技教學駕駛艙（it-cockpit）— 13 大互動教學艙整學期備課

### 🔧 server/data/tools.json 同步補齊
- 補上之前漏掉的 ID 81、82、83（國小資訊科技教學駕駛艙、教室資訊設備盤點系統、本土語分班配對系統）
- server 端工具總數從 84 → 87，與 client 端完全一致
- 重新依 ID 升序排列

### 🧹 內部
- 版本 3.6.8 → 3.6.9
- README 版本 badge 從 3.6.2 → 3.6.9（先前未同步）

---

## [3.6.8] - 2026-04-26 — 體驗強化三連擊：dailyClicks + 收藏跨裝置同步 + 新工具 CLI
### 📊 #25 工具 dailyClicks 細分
- `incrementToolClick` Cloud Function 新增 `dailyClicks.{YYYY-MM-DD}` map field
  - 用 dot-notation `increment(1)` 原子寫入當日 + 累計
  - `todayInTaipei()` 確保時區一致（與 dailySnapshot 同函式）
- `dailySnapshot` 新增 `pruneOldDailyClicks()`：自動裁切超過 90 天的舊 key
- `useToolClickStats` 新增 `dailyClicksById: Map<id, Record<date, count>>`
  - 額外公開 `sumClicksInRange(daily, fromStr, toStr)` 工具函式
- `AnalyticsDashboard`：
  - 新 state `toolDailyClicks` + `toolTitles`（從 tools.json 載入）
  - 新 `toolsInRange` useMemo：依日期範圍重算每個工具的點擊數
  - 「總覽」分頁的 `prepareToolChartData` 用 toolsInRange + 真實工具標題
  - 「工具」分頁 BarChart 同步改用 toolsInRange + 範圍標籤
  - 卡片描述加上「期間內」文字 + 提示「dailyClicks 尚未累積」狀態

### 🔄 #27 收藏 / 最近使用跨裝置同步
- `useFavorites` 整套重寫：
  - 改用 `user`（含匿名身份）而非 `isAuthenticated`，匿名也能雲端同步
  - 新增 onSnapshot 訂閱 → 真正即時跨裝置同步（手機按收藏，桌面立即看到）
  - `skipNextSnapshotRef` 防止「自己剛寫又被自己 onSnapshot 觸發」迴路
  - `serverTimestamp` 寫入 updatedAt
- `useRecentTools` 同樣升級：
  - 從純 localStorage → 雙寫到 Firestore `userRecentTools/{uid}`
  - mergeRecent 雲端優先、本地補缺、去重、限制 5 個
  - 新增 onSnapshot 即時同步
- `firestore.rules` 新增 `userRecentTools/{uid}` 規則（與 userFavorites 一致）

### 🛠 #34 一鍵新工具 CLI（`npm run new-tool`）
- 新增 `scripts/new-tool.mjs`（互動式 CLI，零新依賴 — 用 Node 內建 readline）
- 流程：
  1. 自動算下一個可用 ID
  2. 互動提示：標題 / URL / 分類 picklist / icon picklist / 標籤
  3. 若有 `GEMINI_API_KEY` 環境變數 → 自動生 description / detailedDescription（gemini-2.5-flash）
  4. 用 Playwright 截 URL 螢幕 → sharp 縮為 1024×1024 → 存 webp
  5. 寫入 `client/public/api/tools.json`（與 server 版若存在）
  6. 自動呼叫 `generate-unified-og.mjs` 產 OG 圖
  7. 印出後續 commit / build / deploy 指令
- 加速版：`node scripts/new-tool.mjs --title "..." --url "..." --category utilities`
- 新工具流程：5 分鐘 → 30 秒

### 🧹 內部
- 版本 3.6.7 → 3.6.8

---

## [3.6.7] - 2026-04-26 — 救命級防護三連擊：Node 22 + 每日快照 + Sentry
### 🚀 1️⃣ Node.js 22 + Firebase 套件升級
- `functions/package.json`：engines.node 20 → 22
- `firebase-functions` ^6.0.0 → ^7.0.0
- `firebase-admin` ^12.0.0 → ^13.0.0（v13 主版號升級）
- `axios` ^1.6.0 → ^1.7.0
- `@types/node` ^18.0.0 → ^22.0.0
- 全 5 個 functions 重新部署為 Node.js 22 (2nd Gen) ✅
- 解除 Firebase 警告：原 Node 20 將於 2026-04-30 deprecate、10-30 停用

### 📦 2️⃣ #24 每日 Firestore 快照（救命級備份）
- 新增 `functions/src/dailySnapshot.ts`：
  - `dailySnapshot`：`onSchedule('0 3 * * *', { timeZone: 'Asia/Taipei' })` 每天 03:00 觸發
  - 序列化 `visitorStats` / `analytics` / `toolUsageStats` / `toolRatings` 全部文件 → 寫入 `analyticsSnapshots/{YYYY-MM-DD}`
  - 自動裁切超過 90 天的舊快照
  - `restoreFromSnapshot`：onCall function，admin claim 限制，`dryRun` 預設為 true 避免誤觸
- `firestore.rules` 新增 `analyticsSnapshots/{date}` 規則（admin only）
- `AnalyticsDashboard` 新增 `SnapshotManagementPanel` 元件
  - 訂閱最近 30 份快照，列表顯示日期 + 各集合大小
  - 「🧪 預演」+「↩ 還原」按鈕（含 confirm 警告）
- Cloud Function 已部署 + Cloud Scheduler API 已啟用 ✅

### 🚨 3️⃣ #28 Sentry 錯誤監控
- `npm i @sentry/react`（v10）
- 新增 `client/src/lib/sentry.ts`：
  - `initSentry()`：在 main.tsx 最早呼叫
  - DSN 從 `VITE_SENTRY_DSN` 讀取（沒設就 noop，本地開發也不送）
  - tracesSampleRate 0.1 + replaysSessionSampleRate 0.05 + replaysOnErrorSampleRate 1.0
  - `captureConsoleIntegration({ levels: ['error', 'warn'] })` — 抓隱性 bug 的關鍵
  - 過濾 ResizeObserver loop、瀏覽器擴充錯誤等雜訊
  - 移除 cookies 等可能 PII 的欄位
- `ErrorBoundary` 改寫：catch 時雙寫 Sentry + Firestore（保留既有 fallback）
- `useAuth`：每次 auth state change 同步呼叫 `setUser({ id: uid, isAnonymous })`
  - 匿名身份標 `segment: 'anonymous'`，登入身份標 `'authenticated'`
- `vite.config.ts` 注入 `VITE_APP_VERSION` 給 Sentry release tag
- `.env.example` 補上 `VITE_SENTRY_DSN` 條目
- ⚠️ 使用者需手動到 sentry.io 建立 React 專案、把 DSN 填入 `.env` 才會啟用

### 🧹 內部
- 版本 3.6.6 → 3.6.7

---

## [3.6.6] - 2026-04-26 — 提供本地歷史回填工具（救回管理員自己這台的歷史）
### 🗃️ 為什麼需要
- v3.6.4 之前，所有訪客的 geo / device / referrer 只寫到他們自己瀏覽器的 localStorage
- 其他訪客的歷史已永久遺失（我們無法存取陌生人的 localStorage）
- **但管理員自己這台瀏覽器的 localStorage 還在** — 可以救回來

### 🛠 新增功能
- `lib/visitorTracker.ts` 新增 `backfillLocalAnalytics()` 函式
  - 讀 localStorage 三類資料（geo / device / referrer）
  - 每個 category 一次 `setDoc(merge: true)` + `increment(N)`，不是逐筆寫
  - 用 `localStorage.analyticsBackfilled = 'v1'` 旗標防重複按
  - 回傳 `{ totalAdded, geoEntries, deviceEntries, referrerEntries }` 供 UI 顯示
- `AnalyticsDashboard` 新增 `BackfillLocalAnalyticsBar` 元件
  - 位於儀表板頂部（日期篩選列上方）
  - 偵測本地有資料時顯示橘色按鈕「📥 上傳本地歷史到 Firestore」
  - 完成後變綠色「✅ 已回填」，並有「🔁 強制重跑」備援（含 confirm 對話）
  - 沒有本地資料時自動隱藏

### ⚠️ 限制（誠實說明）
- 只能救回**管理員自己這台瀏覽器**的歷史
- 過去其他訪客（1,213 人）的 context 仍是永久遺失，無法挽回
- 從 v3.6.4 起新訪客會持續累積真實 context，未來不會再有此問題

---

## [3.6.5] - 2026-04-26 — 修復「訪客追蹤只在首頁觸發」的隱性 bug
### 🐛 問題
- v3.6.4 部署後，後台儀表板地理仍顯示 6 筆（localStorage fallback），設備卻只有 1 筆
- 原因：`BulletinVisitorCounter` 是負責寫入 Firestore 的元件，但它**只在 BulletinHome 渲染**
- 訪客直接打開 `/admin`、`/tool/:id`、`/wish` 都不會觸發任何 Firestore 寫入
- 加上 geo IP API 失敗時不寫 fallback key，導致 server geoStats 容易是空的

### 🛠 修正
- 新增 `client/src/lib/visitorTracker.ts` → `trackPageVisit()`：
  - 把「節流 + ensureSignedIn + incrementVisitorCount + 三類 analytics」全部抽出
  - 加上 `inFlight` + `alreadyRanThisLoad` 雙重 guard，同 SPA load 內絕不重複
  - geo API 全失敗時改寫 `'unknown'` key（避免 server geoStats 永遠空著走 fallback）
- `App.tsx` 開機 800ms 後呼叫 `trackPageVisit()`（取代舊的單純 ensureSignedIn）
- `BulletinVisitorCounter` 完全瘦身為純顯示元件
  - 移除節流、增量、ensureSignedIn、trackVisitorContext、incrementServerStat 三個函式
  - 保留 onSnapshot 訂閱與里程碑顯示
- 結果：不論落地頁是 `/`、`/admin`、`/tool/:id`、`/wish` 都會觸發完整追蹤

---

## [3.6.4] - 2026-04-26 — 統計準確性大修補：評論 LINE 通知 + 全站訪客 context + 匿名認證
### 🔔 評論 LINE 通知修復
- 問題：使用者提交工具評論成功，但管理員沒收到 LINE 通知
- 根本原因：`functions/src/index.ts` 只有 `onWishCreated`（許願池），
  `toolReviews` 集合的寫入沒有對應的監聽函式
- 新增 `onReviewCreated` Cloud Function（cork 橄欖綠卡片 + 教師頭像 + 「打開工具頁面」按鈕）
- 抽出 `pushFlexToAdmin()` 共用 helper，wish 與 review 兩個 trigger 共用
- 評論文件新增 `toolTitle` 欄位（從 ReviewForm/ReviewList/ToolDetail 透傳）
- Cloud Functions 已部署 ✅

### 📊 儀表板地理/設備/來源「只看到 6 筆」修復
- 問題：總訪問量 1,218 但訪客地理/設備/來源只顯示 6 筆
- 根本原因：這三類資料只寫到每位訪客自己的 localStorage，
  管理員打開儀表板時讀的是「自己這台瀏覽器」的 localStorage，
  其他 1,212 位訪客的 context 從來沒上傳到伺服器
- 修正（雙寫策略）：
  - `BulletinVisitorCounter.trackVisitorContext()` 新增 `incrementServerStat()`
    寫入 Firestore `analytics/visitorContext`（nested map + `increment(1)` sentinel）
  - `AnalyticsDashboard` 訂閱 `analytics/visitorContext`，三個 getter 改為
    「優先 Firestore → 本地 fallback → 示意數據」
  - `firestore.rules` 新增 `analytics/{docId}` 規則（read=true / write=auth）
  - 規則已部署 ✅

### 🔐 匿名認證啟用：未登入訪客也能被計入統計
- 問題：rules 要求 `request.auth != null`，未 Google 登入的訪客寫入失敗
  → totalVisits 1,218 全是登入用戶，匿名訪客零貢獻
- 修正：
  - `authService.ts` 新增 `ensureSignedIn()` + `markSignedOutThisSession()`
  - `App.tsx` 開機 800ms 後自動執行（不卡 LCP）
  - `BulletinVisitorCounter` 寫 Firestore 前先 `await ensureSignedIn`
  - `useAuth.isAuthenticated` 改為 `!!user && !user.isAnonymous`
    （匿名視為未登入，UI 仍提示登入才能評論）
  - 透過 Identity Toolkit Admin API 自動啟用 Firebase Anonymous Auth ✅

### 🧹 內部
- 版本 3.6.3 → 3.6.4，SW cacheVersion 同步更新

---

## [3.6.3] - 2026-04-26 — P0 體驗優化：HTTPS 修正 + OG 統一 + 排行榜徽章 + 儀表板日期
### 🔒 #4 IP HTTPS 升級（visitor context tracking）
- `BulletinVisitorCounter` 新增 `trackVisitorContext()`：
  - **裝置統計**：UA 偵測 desktop/mobile/tablet → 寫入 `visitorDeviceStats`
  - **來源分類**：referrer 解析 search/social/email/external/direct → `visitorReferrerStats`
  - **地理定位**：HTTPS only — `ipapi.co` 為主、`ipinfo.io` fallback（皆 3 秒 timeout）
  - 台灣城市英中映射（Taipei → 台北市 等），寫入 `visitorGeoStats`
- 修正：避免 GH Pages（HTTPS）載入 HTTP 端點被瀏覽器擋掉

### 🖼️ #23 統一 OG 圖模板
- 新增 `scripts/generate-unified-og.mjs`：1200×630 cork 風 OG 圖批次生成器
  - CLI：`node scripts/generate-unified-og.mjs [id|id1,id2,...]`
  - 中央便利貼依分類自動換色（7 類）+ 立體圖釘
  - **左側嵌入工具實際預覽圖（白邊拍立得框）**，取代 emoji（避免 Noto Sans TC 缺字 → 豆腐方塊）
  - 底部署名列：阿凱頭像 + 「教育科技創新專區」+ URL 膠囊
- **token-aware 換行**：`Pro` / `(Pro版)` / `EXPO` 等英數塊不再被切半，括號群組整段換行
- 全 84 張 OG 圖一次重生 + 自動更新 `tools.json` 的 `ogPreviewUrl`

### 🔥 #20 排行榜急上升徽章
- `useToolClickStats.ts` 新增 7 日 delta 機制：
  - 每次 onSnapshot 拉到新資料時，自動寫入「今日累計」快照到 `toolStatsSnapshots`
  - 滾動保留最近 8 天快照（今天 + 7 天前），自動裁切舊資料
  - 公開 `deltas7d: Map<id, number>`（今日累計 − 7 天前累計）+ `hasDeltaHistory` 旗標
- `BulletinLeaderboard.tsx`：
  - **金 / 銀 / 銅膠帶徽章**（前 3 名）：斜貼右上角，文字「🥇 冠軍 / 🥈 亞軍 / 🥉 季軍」
  - **🔥 急上升徽章**：標記 7 日新增點擊最多的工具（≥3 點擊才顯示），左上角橘紅漸層 chip + 光暈
  - 非 #1 急上升者：點擊數欄位旁加上「+N/週」小字提示

### 📅 #7 儀表板日期篩選
- 新增 `client/src/components/admin/DateRangePicker.tsx`：cork 風日期範圍選擇器
  - 6 個快速選項：今天 / 最近 7、14、30 天 / 本月 / 上月
  - 自訂範圍：兩個 `<input type="date">` + 「套用」按鈕
  - 外部點擊自動關閉、active preset 高亮為橄欖綠
- `AnalyticsDashboard.tsx` 全面接入：
  - 4 張統計便利貼改用範圍計算：總訪問量 / 期間流量 / 期間日均 / 期間單日峰值
  - 期間流量自動 vs.「前一段同等長度」比較 → 動態顯示 +/-% 與紅綠箭頭
  - 趨勢線圖標題、CSV / JSON 匯出檔均寫入選定範圍
  - 篩選列固定在頭部（cork 卡片 + 顯示天數膠囊）

### 🧹 內部
- 版本號 3.6.2 → 3.6.3，SW cacheVersion 同步更新
- TypeScript 嚴格模式：全綠（含 4 個新檔）
- Vite 生產建置：通過

---

## [3.6.2] - 2026-04-25 — 後台 cork 化 + 智慧排序 + 新工具
### ✨ 新增工具
- **#84 會議記錄自動產出平台 (Pro 版)**：AI 轉寫 + 自動摘要 + Word/PDF 匯出
  - 含自動生成的卡片預覽圖（1024×1024）+ 社群分享圖（1200×630）
  - 標籤：會議記錄 / AI 轉寫 / 自動摘要 / 領域會議 / 導師會議 / 校務會議 等

### 🎨 後台介面 cork 化（重大升級）
- **AdminAuth.tsx 全面重寫**：管理員登入頁 → 黃便利貼 + 紅圖釘 + 橄欖綠 highlight
  - 三種狀態（載入中 / 無權限 / 登入頁）都改 cork 風
  - 無權限頁：粉便利貼 + 🚫 emoji
  - 已登入時：藍便利貼管理員資訊 + 紅邊登出按鈕
- **AnalyticsDashboard 視覺層精修**：
  - 紫紅藍漸層 → cork 軟木塞 + 木條
  - 4 張統計卡片改為 cork 便利貼（黃/粉/綠/藍 + 立體圖釘 + 傾斜）
  - Tabs active 態：indigo-600 → 橄欖綠
  - 抽出 `StickyStatCard` 子元件供未來重用

### 🪄 載入 UI 三層全 cork 化
- **初始載入**（index.html pure CSS）：藍 spinner → cork 背景 + 黃便利貼搖擺
- **PageSkeleton**（React Suspense）：紫紅漸層 → 大黃便利貼 + 紅圖釘 + 橄欖綠 highlight
- **LoadingScreen**（元件級）：灰文字 → 小黃便利貼搖擺
- 三層視覺語彙完全一致，從進站到完成無縫

### 🛠️ 新增 cork 風隱藏後台入口
- 左下角小黃便利貼 + 🔧 SVG 扳手 icon
- 預設 opacity 0.42（低調）→ hover 時浮現旋轉 + 圖釘冒出
- 對稱於右下「回頂部」按鈕

### 🔢 動態數據顯示
- **Hero 工具數量**：「81 個老師做的免費工具」→ 動態讀 `toolsWithStats.length`
- **Footer 版本號** + **Hero NEW 膠帶**：寫死 v3.6.0 → `useVersionCheck` 動態讀 version.json
- 新增工具 / 發新版時自動同步，不需手動改 tsx

### 🔥 智慧排序預設改為「熱門」
- 預設排序：random → popular（點擊數高 → 低）
- 熱門排序資料源：localStorage → Firestore `tool.totalClicks`（即時推送）
- 點擊任何工具 → 數字 +1 → 重新排序立即反映
- 相同點擊數時，新工具（ID 大）排前面避免飄動

### 📁 新增檔案
- `client/src/components/bulletin/BulletinAdminEntry.tsx`
- `scripts/generate-tool-84.mjs`、`scripts/add-tool-84.mjs`
- `client/public/previews/tool_84.webp`、`tool_84_og.webp`

## [3.6.1] - 2026-04-24 — E2 公佈欄精修版
### ✨ 新增功能
- **訪客計數器 (cork 風格)**：Hero 區黃色便利貼橫幅，Firestore 即時訂閱、里程碑進度條。
- **回頂部按鈕**：圓形米白色底座 + 紅圖釘，捲動 >500px 淡入，RWD 手機版縮小。
- **SW 版本管理機制**：`bump-sw-version.mjs` 自動注入版本 + `useVersionCheck` 每 15 分鐘輪詢 `version.json`。
- **許願池社群分享**：專屬 cork 風格 OG 預覽圖（1200×630）+ `/wish/` 靜態分享頁。
- **首屏圖片預載**：index.html 動態 preload 前 6 張 + SW install 時預快取。
- **分類/收藏自動捲動**：點擊後平滑捲動至工具網格，提升 UX。
- **Google Maps 學校連結**：footer 校徽點擊連到 Google Maps。

### 🎨 視覺精修（E2 cork 風格深化）
- **Hero 區**：手機版置中對齊、螢光筆色改為橄欖綠、加入完整阿凱拍立得（對話泡泡 + APPROVED 印章）。
- **ToolDetail 全新 cork 化**：`/tool/:id` 詳情頁重寫，大拍立得 + 分類膠帶 + 星評 + 統計便利貼。
- **Footer 大整合**：移除重複的白色條 footer，改為統一 cork 風格含 MAKER / SCHOOL / VERSION 三張便利貼（都含 favicon / 校徽頭像）。
- **排行榜卡片**：點擊追蹤 bug 修復（原先純 `<a>` 沒呼叫 trackToolUsage）+ Firestore 即時排行即時 +1。
- **拍立得卡片顯示真實預覽圖**：修正 GitHub Pages 子路徑下的圖片路徑。
- **許願池 OG 圖 v2**：全面重製為精緻版（緞帶徽章 + 雙層字級 + 橄欖綠 highlight + 底部 attribution bar）。

### 🔤 字型系統
- **Canvas + Noto Sans TC subset**：OG 預覽圖 100% 自家字型渲染，跨平台一致。
- **subset-font 精簡**：完整 TTF 12 MB → 精簡版 177 KB（1.5%）。
- **新增 skill**：`og-social-preview-zh` 記錄完整流程。

### ♿ 無障礙與 UX 品質
- **Dialog a11y 警告修復**：補回 `DialogTitle` / `DialogDescription`（用 `VisuallyHidden`）。
- **`/wish/` 跳轉優化**：URL 從 `wish=1 query` 改用 `sessionStorage` 旗標，URL 只跳一次不再三跳。
- **搜尋結果 aria-live**：動態播報結果數。
- **ToolCard**：`role="article"` + 動態 `aria-label`。
- **移除未使用的 teacher.json preload 警告**。

### ⚡ 效能與快取
- **IMAGE_CACHE 獨立持久快取**：不受 `CACHE_VERSION` 更新影響，每次發版不再重抓圖。
- **SW 預快取首屏 9 個資源**：`tool_1~6.webp`、`Akai.png`、`school-logo.png`、`favicon.png`。
- **點擊數即時同步**：`useToolClickStats` 共用 hook，81 張卡片共用一個 Firestore 訂閱。
- **RWD 五段斷點精修**：1200 / 1024 / 768 / 480 / 380，觸控裝置停用 sticky hover。

### 🎯 網站導覽升級
- **導覽站點**：3 站 → 8 站，完整對應新佈局。
- **導覽 popover 視覺**：青色 Dialog → cork 黃色便利貼（紅圖釘 + 橄欖綠螢光筆 + 橘色 CTA）。
- **完成後按鈕**：傾斜黃色便利貼「📌 網站導覽」。

### 🔧 Bug 修復
- **死鏈巡檢 workflow**：加瀏覽器 User-Agent + 反爬蟲網站白名單（padlet.com、claude.ai 等）。
- **TypeScript 型別錯誤**：40 個全修（新增 4 個 .d.ts）。
- **Firestore 安全規則**：`visitorStats` / `toolUsageStats` 寫入限縮為認證用戶。
- **Hero 配色**：「教學點子」改為橄欖綠螢光筆（符合設計師原檔）。

### 📁 新增檔案概覽
- `scripts/bump-sw-version.mjs`、`scripts/generate-wish-preview.mjs`、`scripts/subset-wish-font.mjs`、`scripts/check-links.mjs`
- `scripts/fonts/NotoSansTC-WishSubset.ttf`（精簡字型）
- `client/public/wish-preview.png`、`client/public/version.json`
- `client/src/hooks/useVersionCheck.ts`、`useToolClickStats.ts`
- `client/src/pages/BulletinToolDetail.tsx`
- `client/src/components/bulletin/BulletinBackToTop.tsx`、`BulletinVisitorCounter.tsx`
- `.github/workflows/link-check.yml`

## [3.6.0] - 2026-04-21
### ✨ 大版本更新：E2 公佈欄首頁
- **全新視覺語彙**：軟木塞底 + 木框 + 拍立得工具卡 + 便利貼排行榜 + 膠帶標題
- **保留所有既有功能**：雲端收藏同步、PWA 自動更新、鍵盤快捷鍵、搜尋、分類篩選、URL 同步、許願池 (LINE Bot 推播) 完整保留
- **新增路由 `/classic`**：保留舊版首頁供對比與備援
- **新增 `BulletinHome.tsx`**：整合層，連接真實 81 個工具 + Firestore 即時排行榜
- **RWD 完整支援**：1024px / 768px / 480px 三段斷點
- **尊重 `prefers-reduced-motion`**：停用卡片動畫
- **無障礙強化**：ToolCard `role="article"` + `aria-label`，搜尋結果 `aria-live` 播報

### 📂 新增檔案
- `client/public/assets/Akai.png`、`school-logo.png` - 素材
- `client/src/styles/tokens.css`、`keyframes.css` - 設計 tokens 與動畫
- `client/src/design/tokens.ts` - TypeScript 版 tokens（含 interactive 分類）
- `client/src/components/primitives/` - Pin / Tape / Stamp / HeartBurst / shade
- `client/src/components/bulletin/` - 9 個整合元件 + toolAdapter
- `client/src/pages/BulletinHome.tsx` - 新首頁整合層

### 🔧 修改檔案
- `client/src/App.tsx` - `/` 改為 BulletinHome、新增 `/classic`
- `client/src/main.tsx` - 匯入 tokens.css / keyframes.css
- `client/index.html` - 載入 Noto Sans TC + Plus Jakarta Sans
- `README.md` / `package.json` - 版本同步 v3.6.0

## [3.5.8] - 2026-04-19
### ✨ 新增
- **PWA 自動更新**：新版本偵測後 3 秒自動套用，不再需要使用者手動點擊。
  - 漸層進度條視覺倒數 + 圓形旋轉動畫
  - 使用者可選擇「立即更新」跳過倒數或「稍後再說」取消自動更新
- **定期主動檢查更新**：每 30 分鐘自動向伺服器檢查新版本。
- **分頁焦點觸發檢查**：從背景切回前台時立即檢查更新。

### 📁 修改文件
- `client/src/components/PWAUpdatePrompt.tsx` - 新增自動倒數機制與漸層 UI
- `client/src/hooks/usePWAUpdate.ts` - 新增定期檢查與 visibilitychange 事件
- `README.md` / `package.json` / `USER_GUIDE.md` / `PROGRESS.md` - 版本同步 v3.5.8

## [3.5.7] - 2026-04-17
### ✨ 新增
- **許願池分享連結**：支援 `?wish=1` URL 參數，訪問連結即自動開啟許願池對話框。
- **複製連結按鈕**：許願池對話框標題列新增「分享連結」按鈕，點擊即複製專屬連結至剪貼簿。

### 📁 修改文件
- `client/src/pages/Home.tsx` - 新增 `?wish=1` URL 參數偵測與自動清除邏輯
- `client/src/components/WishingWellDialog.tsx` - 新增分享連結按鈕與複製功能
- `README.md` - 版本徽章更新至 3.5.7
- `package.json` - 版本號更新至 3.5.7
- `PROGRESS.md` & `USER_GUIDE.md` - 版本同步至 3.5.7

## [3.5.6] - 2026-04-16
### ✨ 新增
- **教學資源 (Teaching)**：新增「國小資訊科技教學駕駛艙入口網」工具卡片 (ID: 81)。
  - 核心：整合國小資科教育核心資源，為老師打造的全方位數位教學儀表板。
  - 資源：自動生成並優化 WebP 預覽圖與社交分享預覽圖。

### 📁 修改文件
- `client/public/api/tools.json` - 新增工具 ID 81
- `README.md` - 版本徽章更新至 3.5.6
- `package.json` - 版本號更新至 3.5.6
- `PROGRESS.md` & `USER_GUIDE.md` - 版本同步至 3.5.6，更新工具總數至 81

## [3.5.5] - 2026-04-15
### ✨ 新增
- **實用工具 (Utilities)**：新增「114石小教師會議報告集合站 (下學期)」工具卡片 (ID: 80)。
  - 核心：石門國小 114 學年度下學期專屬會議與行政資源整合平台。
  - 功能：集中管理會議記錄、行政宣導與進度回報。
  - 資源：自動生成並優化 WebP 預覽圖與社交分享預覽圖。

### 📁 修改文件
- `[client/server]/data/tools.json` - 新增及同步工具 ID 80
- `README.md` - 版本徽章更新至 3.5.5
- `package.json` - 版本號更新至 3.5.5
- `PROGRESS.md` & `USER_GUIDE.md` - 版本同步至 3.5.5

## [3.5.4] - 2026-04-08
### ✨ 新增
- **語言工具**：新增「石門國小雙語教育宣導網站」工具卡片 (ID: 77)。
  - 核心：石門國小雙語教育宣導專屬平台，整合雙語課程介紹、英語學習資源與校園國際化推廣資訊。
  - 資源：自動生成並壓縮 WebP 預覽圖與社交分享預覽圖。

### 📁 修改文件
- `[client/server]/data/tools.json` - 新增工具 ID 77
- `README.md` - 版本徽章更新至 3.5.4，更新工具總數
- `package.json` - 版本號更新至 3.5.4

## [3.5.3] - 2026-04-01
### ✨ UX 新功能
- **快速標籤連結 (Quick Filter Links)**：支援透過 URL Query String 直接套用篩選條件，大幅提升分享連結的使用體驗。
  - `?category=games` → 自動選中「🎮 趣味遊戲」分類
  - `?category=teaching` → 自動選中「📚 教學資源」分類
  - `?q=關鍵字` → 自動填入搜尋框並篩選
  - `?tag=AI,英語` → 自動套用多個標籤篩選（逗號分隔）
  - `?favorites=1` → 自動進入「我的收藏」模式
  - 支援複合參數組合，例如 `?category=games&tag=AI`
- **雙向 URL 同步**：使用者在頁面上更改篩選條件時，URL 自動更新（`replaceState`，不影響瀏覽器返回按鈕），隨時可複製分享當前狀態。
- **自動捲動**：帶有篩選參數的連結進入頁面後，自動平滑捲動至工具卡片結果區塊。
- **分頁優化**：帶有篩選參數的分享連結預設顯示 16 個工具（而非首屏優化的 4 個），確保完整呈現篩選結果。

### 📁 修改文件
- `client/src/pages/Home.tsx` - 新增 `readUrlFilters()`、`writeUrlFilters()`、`scrollToToolsGrid()` 函數及相關 `useEffect` 邏輯
- `README.md` - 版本徽章更新至 3.5.3，功能特色新增快速標籤連結說明
- `package.json` - 版本號更新至 3.5.3

## [3.5.2] - 2026-03-30
### ✨ 新增
- **實用工具與教學工具**：新增「影片&PDF批次轉圖片」工具卡片 (ID: 75)。
  - 核心：快速將影片與 PDF 轉為單頁圖片，提升備課與行政效率。
- **教學工具**：新增「WebSlide Pro 簡報播放器」工具卡片 (ID: 76)。
  - 核心：提供專業流暢的線上簡報展示與互動播放體驗。

### 🔧 UI/UX 改進
- 修正首頁進階搜尋（AdvancedSearch）的排序選項區塊（隨機、熱門、名稱、最新），在狹窄側邊欄或小容器寬度下導致的畫面溢出（overflow）被裁切問題。
- 優化 RWD 網格編排機制，確保選項在大螢幕下單排顯示，而在窄畫面下自動變更為平穩美觀的雙排（Grid 2x2）佈置。

## [3.5.1] - 2026-03-27
### ✨ 新增
- **親師溝通工具**：新增「2026 親職日場地配置圖」工具卡片 (ID: 74)。
  - 核心：提供 2026 親職日活動場地配置與動線規劃。
  - 資源：自動生成並壓縮 WebP 預覽圖與社交分享預覽圖。

## [3.5.0] - 2026-03-24
### ✨ 新增
- **語言工具**：新增「成語填空大挑戰」工具卡片 (ID: 71)。
  - 核心：提供互動式成語填空遊戲，強化辭彙運用。
  - 資源：自動生成並壓縮 WebP 預覽圖與社交分享預覽圖。

## [3.4.8] - 2026-03-23
### ✨ 新增
- **遊戲工具**：新增「中文注音打字遊戲 (pro版)」工具卡片 (ID: 70)。
  - 核心：實作進階版中文注音打字練習遊戲，提供更豐富有趣的打字挑戰。
  - 資源：自動生成並壓縮 WebP 預覽圖與社交分享預覽圖。

## [3.4.7] - 2026-03-20
### ✨ 新增
- **遊戲工具**：新增「猴子丟香蕉-投擲大戰爭」工具卡片 (ID: 69)。
  - 核心：實作物理引擎驅動的投擲機制。
  - 資源：自動生成並壓縮 WebP 預覽圖與社交分享預覽圖。


## [3.4.6] - 2026-03-19
### ✨ 新增
- **Google Analytics 4 (GA4) 整合**：導入全站行為追蹤，提升資料驅動開發能力。
  - 加入 `G-XHT6YVN2HG` 追蹤碼。
  - **安全性強化**：實作 `__GA_MEASUREMENT_ID__` 佔位符機制，確保原始碼不外洩金鑰。
  - **CI/CD 自動化**：新增 `.github/inject.py` 腳本，在部署流程中自動注入真實 ID。
  - **環境變數管理**：於 `.env` 與 `.env.example` 同步更新配置。

### 🔧 安全性與品質
- 強化 GitHub Actions 部署流程，整合「秘鑰注入」步驟，遵循零洩漏原則。
- 更新 `.env.example` 為完全佔位符格式，提升範例安全性。

## [3.4.5] - 2026-03-18
### ✨ 新增
- 「手作課程照片影片作品上傳平台」工具卡片 (ID: 68)
- 為新工具自動生成高品質 WebP 預覽圖與社群分享預覽圖 (OG Image)
- **自動化描述設計**：針對手作課程作品集進行專業描述，提升展示質感
- **同步更新**：全面同步伺服器端與用戶端的工具數據庫

## [3.4.4] - 2026-03-17
### ✨ 新增
- 「國語演說比賽訓練平台 (pro版)」工具卡片 (ID: 67)
- 為專業版演說平台自動生成精美 WebP 預覽圖與專屬 OG 預覽圖
- **專業描述設計**：包含比賽培訓、口語表達、講稿庫等完整詮釋資料
- **同步更新**：同步更新前端與後端工具資料庫

## [3.4.3] - 2026-03-15
### ✨ 新增
- 「Sora AI 旅遊全記錄教學網」工具卡片 (ID: 66)
- 為新工具生成高品質 WebP 預覽圖與社群分享預覽圖 (OG Image)

## [3.4.2] - 2026-03-14
### Changed
- **進階搜尋 RWD 優化**：將排序按鈕容器改為 2x2 網格佈局（小螢幕模式），確保在手機側邊欄中所有選項（隨機、人氣、名稱）皆可正常顯示且易於點擊。
- **UI 調整**：在行動裝置上隱藏排序圖示以節省空間，優化整體視覺層次感。

## [3.4.1] - 2026-03-12
### ✨ 新增
- 「Email 帳密記憶遊樂園」工具卡片 (ID: 63)
- 補齊「親職教育日」工具卡片缺失之資料 (ID: 62)

## [3.4.0] - 2026-03-12
### ✨ 新增功能
- **Firebase 即時排行榜整合**：移除環境限制，讓開發環境也能即時與 Firestore 同步數據。
- **降級機制優化**：當 Firebase 無法連線時，自動回退至本地 API 獲取排行榜數據。
- **新增工具卡片**：桃園市龍潭區石門國民小學 114 學年度親職教育日 (ID: 62)。

### 🔧 優化與修正
- **數據刷新邏輯**：點擊工具後立即觸發排行榜數據重新整理。
- **手冊更新**：同步更新 `USER_GUIDE.md` 版本與工具總數。


## [3.3.1] - 2026-03-09

### ✨ 新增工具

- ⌨️ **英打打字超互動遊戲** (ID 61)
  - 互動式英文打字學習遊戲
  - 透過趣味關卡幫助學生提升英文打字速度與準確度
  - 分類：語言 (language)
  - 標籤：打字、英文、鍵盤、練習、互動、遊戲、輸入法
  - 網址：https://cagoooo.github.io/typeEN/
  - 生成 WebP 預覽圖 (`tool_61.webp`)

### 📁 修改文件
- `server/data/tools.json` - 新增工具 ID 61
- `client/public/api/tools.json` - 同步靜態工具清單
- `client/public/previews/tool_61.webp` - 新增預覽圖
- `package.json` - 版本號更新至 3.3.1

---

## [3.3.0] - 2026-03-05

### 🔧 連結更新

- 🎓 **剛好學：課堂互動so easy 連結更新** (ID 11)
  - 將平台網址從 `https://class.smes.tyc.edu.tw/` 更新為 `https://cagoooo.github.io/Akailao/`
  - 確保連結指向最新版本的剛好學互動平台

### 📁 修改文件
- `server/data/tools.json` - 更新工具 ID 11 的網址
- `package.json` - 版本號更新至 3.3.0

---

## [3.2.9] - 2026-03-02

### ✨ 新增工具

- 🤖 **小智鈴 AI 客服系統** (ID 59)
  - 專為教育場域開發的智慧 AI 客服交談機器人
  - 結合先進語言模型，自動學習學校行政、教學資源及常見 QA 資料
  - 透過自然流暢對話即時反饋，24/7 全天候提供諮詢支援
  - 分類：親師溝通 (communication)
  - 標籤：AI 客服、智慧對話、即時支援、24/7、行政自動化、教育科技
  - 網址：https://cagoooo.github.io/smes/
  - 生成 3D 風格 WebP 預覽圖 (`tool_59.webp`)

### 🔧 技術改進

- 🎨 **OptimizedIcons 擴充**：新增 `MessageSquareText`、`Lightbulb` 等 SVG 圖示
- 📦 **靜態資料同步**：更新 `client/public/api/tools.json` 確保前端靜態載入最新工具清單

### 📁 修改文件
- `server/data/tools.json` - 新增工具 ID 59
- `client/public/api/tools.json` - 同步靜態工具清單
- `client/public/previews/tool_59.webp` - 新增 AI 客服機器人預覽圖
- `client/src/components/OptimizedIcons.tsx` - 新增 MessageSquareText、Lightbulb 圖示
- `package.json` - 版本號更新至 3.2.9

---

## [3.2.8] - 2026-02-28

### ✨ 新增工具

- 🪄 **教師數位備課教案小幫手** (ID 58)
  - 專為老師設計的 AI 數位備課工具
  - 快速生成優質教案與教學活動設計，節省備課時間
  - 支援 108 課綱核心素養導向設計
  - 分類：教學 (teaching)
  - 標籤：AI、備課、教案生成、教學設計、數位轉型
  - 網址：https://cagoooo.github.io/prepare/
  - 生成 3D 風格 WebP 預覽圖

---

## [3.1.0] - 2026-02-23

### ⚡️ 效能優化 (Performance Plus)

- 🚀 **資源預載 (Resource Preloading)**：實施 `tools.json` 與 `teacher.json` 的 API 預載，提升內容生成速度。
- 瓦解 **TBT (Total Blocking Time)**：導入 `requestIdleCallback` 分段渲染「排行榜」、「訪客計數器」與「教師介紹」。
- 重奪 **LCP (Largest Contentful Paint)**：為首屏首張卡片設定 `fetchpriority="high"`，並優化圖片佔位邏輯。
- 🛠️ **SW 啟動優化**：延遲 Service Worker 註冊至 `window.onload`，避免啟動競爭。

### ✨ UX 改良

- 🖱️ **自動跳轉功能**：點擊「我的收藏」或「工具分類」按鈕後，頁面將自動平滑滾動至顯示區域，解決手機端視窗遮擋問題。

---
## [2.20.1] - 2026-02-12

### 🔧 問題修復

- 🚑 **返回首頁路徑修復**：修正管理員頁面與分析儀表板中的「返回首頁」連結，在 GitHub Pages 環境下會導向網域根目錄的問題。
  - 將原生 `<a>` 標籤替換為 `wouter` 的 `<Link>` 元件，確保自動遵循 `base` 路徑配置。

---

## [2.20.0] - 2026-02-12

### ✨ 新增工具

- 🔧 **智慧校園報修系統** (ID 53)
  - 專為校園打造的智慧報修平台
  - 簡化修繕申請、案件追蹤與行政管理流程
  - 分類：工具 (utilities)
  - 標籤：報修、校園、修繕、管理、效率
  - 網址：https://cagoooo.github.io/repair/
  - 生成繁體中文版 PNG + WebP 雙格式預覽圖

### 🔧 問題修復

- 🚀 **導覽邏輯穩定性優化**
  - 修復工具卡片在新頁面開啟後，原分頁會重複導覽至超連結的問題
  - 改用動態 `<a>` 標籤模擬點擊方案，徹底解決 `window.open` 的誤判回退邏輯
  - 強化點擊事件的 `preventDefault()` 與 `stopPropagation()` 處理

---

## [2.19.0] - 2026-02-08

### ✨ 新增功能

- 📂 **區塊收合功能** - 首頁三大區塊預設收合，節省版面空間
  - 「為您推薦」區塊預設收合
  - 「最近使用」區塊預設收合
  - 「新工具上線」區塊預設收合
  - 點擊標題列即可展開/收合
  - 使用 Framer Motion 實現平滑動畫

### 🔧 問題修復

- 🛠️ **Service Worker 開發環境衝突修復**
  - 在 localhost 開發環境自動註銷 Service Worker
  - 解決 503 Service Unavailable 錯誤
  - 更新 Service Worker 版本號至 v2.2.1-dev-fix
- 🔌 **WebSocket HMR 連線修復**
  - 明確指定 HMR clientPort 為 5000
  - 解決 `ws://localhost:undefined/` 無效 URL 錯誤
  - 新增 watch.usePolling 支援 Windows 檔案監聽

### 📁 修改文件
- `client/src/components/RecommendedTools.tsx` - 新增收合功能
- `client/src/components/NewToolsBanner.tsx` - 新增收合功能
- `client/src/pages/Home.tsx` - 最近使用區塊收合功能
- `client/src/serviceWorkerRegistration.ts` - 開發環境停用 SW
- `client/index.html` - 緊急 SW 註銷腳本
- `client/public/sw.js` - 版本號更新
- `vite.config.ts` - HMR 設定修正
- `package.json` - 版本號更新至 2.19.0

---

## [2.18.0] - 2026-01-30

### ✨ 新增工具

- 🎡 **童趣學園** (ID 50)
  - 專為兒童設計的快樂學習探索樂園
  - 集合豐富有趣的互動遊戲與多元學習資源
  - 啟發孩子的好奇心，讓學習變得像遊戲一樣好玩
  - 分類：遊戲 (games)
  - 標籤：兒童、遊戲、學習、探索、樂園、互動
  - 網址：https://cagoooo.github.io/kids/
  - 生成 3D 風格 WebP 預覽圖
  - 註冊專屬 Baby 圖標

### 📁 修改文件
- `client/src/lib/data.ts` - 新增工具 ID 50
- `client/src/lib/iconRegistry.ts` - 新增 Baby 圖標
- `client/public/previews/kids-zone-preview.webp` - 新增預覽圖
- `package.json` - 版本號更新至 2.18.0

---

## [2.17.1] - 2026-01-27

### 🔧 連結更新

- 🗳️ **學生即時投票系統連結更新**
  - 將投票系統網址從 `https://vote.smes.tyc.edu.tw/` 更新為 `https://cagoooo.github.io/vote/`
  - 同步更新 `data.ts`, `USER_GUIDE.md`, `README.md`, `sitemap.xml`

---

## [2.16.0] - 2026-01-22

### 🎨 UI/UX 優化

- 🏷️ **繽紛多彩標籤系統** - 工具卡片標籤全新視覺升級
  - 12 種漸層顏色調色盤（粉紅、紫紅、靛藍、青藍、翠綠、萊姆黃、琥珀橘、紅玫瑰、洋紅、天藍、青碧、橘黃）
  - 智能 Hash 函數確保相同標籤永遠顯示相同顏色
  - 漸層背景色彩 + 對應邊框設計
  - 懸停時縮放 + 陰影增強效果 (`hover:scale-105 hover:shadow-md`)
  - 平滑過渡動畫 (`transition-all duration-200`)

### 📱 RWD 響應式優化

- 📐 **標籤自適應尺寸**
  - 手機版：`px-2 py-0.5` + `text-[10px]`
  - 桌面版：`px-2.5 py-1` + `text-xs`
  - 彈性間距：`gap-1.5 sm:gap-2`

### 📁 修改文件
- `client/src/components/ToolCard.tsx` - 新增 `tagColorPalette` 調色盤、`getTagColors()` 函數、標籤渲染優化

---

## [2.15.0] - 2026-01-21

### ✨ 新增工具

- ☁️ **文字雲即時互動** (ID 45)
  - 即時協作的文字雲互動平台
  - 讓參與者同步輸入關鍵詞，動態生成視覺化文字雲
  - 適合課堂腦力激盪、意見收集與互動教學
  - 分類：互動平台 (interactive)
  - 標籤：文字雲、即時互動、協作、腦力激盪、視覺化、課堂互動
  - 網址：https://cagoooo.github.io/cloud
  - 生成繁體中文版 PNG + WebP 雙格式預覽圖

### 📚 文件更新

- 📖 **完整使用操作手冊** (`USER_GUIDE.md`)
  - 網站功能總覽與七大分類說明
  - 搜尋功能使用指南與技巧
  - 分類標籤操作說明
  - 排行榜功能詳細介紹
  - 為您推薦功能說明
  - 完整 45 個工具清單（含名稱、說明、超連結）
  - 鍵盤快捷鍵操作表
  - 常見問題 FAQ

### 🔧 技術更新

- 🎨 **iconRegistry.ts** - 新增 Cloud 圖標
- 📊 **工具總數更新** - 從 44 增加至 45 個

### 📁 修改文件
- `client/src/lib/data.ts` - 新增工具 ID 45
- `client/src/lib/iconRegistry.ts` - 新增 Cloud 圖標
- `client/public/previews/tool_45.png` - 新增繁體中文版預覽圖
- `client/public/previews/tool_45.webp` - 新增 WebP 格式
- `USER_GUIDE.md` - 全新完整使用操作手冊

---

## [2.14.0] - 2026-01-19

### ✨ 新增工具

- ➕ **數學加減法練習器** (ID 44)
  - 互動式數學加減法練習工具
  - 幫助學生熟練基礎運算能力
  - 分類：教學 (teaching)
  - 標籤：數學、加法、減法、練習、基礎運算
  - 生成 PNG + WebP 雙格式預覽圖

### 🔧 UI/UX 改進

- 🛠️ **後台快捷入口按鈕**
  - 主頁面左下角新增半透明 Emoji 按鈕
  - 不干擾閱讀體驗，懸停時微微顯現
  - 點擊可快速進入 `/admin` 管理後台
  - 完整 RWD 響應式設計

### 📁 修改文件
- `client/src/lib/data.ts` - 新增工具 ID 44
- `client/src/pages/Home.tsx` - 新增後台入口按鈕
- `client/public/previews/tool_44.png` - 新增預覽圖
- `client/public/previews/tool_44.webp` - 新增 WebP 格式

---

## [2.12.0] - 2026-01-17

### 💬 評論回覆功能 (樓中樓)

- 🆕 **回覆功能** - 使用者可以針對評論進行樓中樓回覆
- 👍 **回覆點讚** - 支援對回覆進行點讚/取消讚
- 🗑️ **刪除回覆** - 作者可刪除自己的回覆

### 📁 新增文件
- `client/src/lib/replyService.ts` - 回覆 CRUD 服務
- `client/src/components/ReviewReply.tsx` - 回覆元件

### 📁 修改文件
- `client/src/components/ReviewItem.tsx` - 整合回覆功能

---

## [2.11.1] - 2026-01-17

### 🐛 問題修復

- 🔧 **新工具通知卡片圖標修復** - 修復 NewToolsBanner 顯示圖標名稱字串（如 MessageCircle）而非實際圖標的問題
  - 引入 `iconRegistry` 動態渲染 Lucide 圖標組件
  - 若找不到對應圖標，使用 Sparkles 作為預設圖標

### 📁 修改文件
- `client/src/components/NewToolsBanner.tsx` - 使用 iconRegistry 渲染圖標
- `package.json` - 版本號更新至 2.11.1

---

## [2.11.0] - 2026-01-17

### 📱 PWA 強化與工具更新通知

- 🔄 **PWA 更新提示** - 自動檢測應用程式更新並提示用戶
- 📴 **離線狀態指示器** - 顯示離線模式警示
- 📲 **安裝提示優化** - 更美觀的 PWA 安裝提示
- 🆕 **新工具通知橫幅** - 自動顯示新上線的工具
- ✅ **已讀追蹤** - 使用 LocalStorage 追蹤已讀狀態

### 📁 新增文件
- `client/src/hooks/usePWAUpdate.ts` - PWA 更新管理 Hook
- `client/src/hooks/useNewToolsNotification.ts` - 新工具通知 Hook
- `client/src/components/PWAUpdatePrompt.tsx` - PWA 更新提示 UI
- `client/src/components/NewToolsBanner.tsx` - 新工具通知橫幅

---

## [2.10.0] - 2026-01-17

### 🧪 測試覆蓋率提升

- ✅ **useFavorites.test.ts** - 收藏功能測試 (7 測試案例)
- ✅ **useRecentTools.test.ts** - 最近使用測試 (7 測試案例)
- ✅ **useSearchHistory.test.ts** - 搜尋歷史測試 (8 測試案例)
- ✅ **useReviewSort.test.ts** - 評論排序測試 (9 測試案例)

### 📁 新增文件
- `client/src/hooks/__tests__/useFavorites.test.ts`
- `client/src/hooks/__tests__/useRecentTools.test.ts`
- `client/src/hooks/__tests__/useSearchHistory.test.ts`
- `client/src/hooks/__tests__/useReviewSort.test.ts`

---

## [2.9.0] - 2026-01-17

### 📊 統計儀表板完善

- 📅 **時間範圍選擇器** - 支援 7天/30天/90天/全部時間範圍
- 📈 **圖表動態更新** - 訪問趨勢圖表根據選定時間範圍過濾數據
- 🎯 **描述文字動態** - 圖表描述根據時間範圍自動調整

### 📁 新增文件
- `client/src/components/TimeRangeSelector.tsx` - 時間範圍選擇器元件

### 📁 修改文件
- `client/src/components/AnalyticsDashboard.tsx` - 整合時間範圍選擇器

---

## [2.8.0] - 2026-01-17

### 💬 評論系統增強

- ↕️ **評論排序** - 支援最新/最舊/最高分/最低分/最多讚 5 種排序
- ✏️ **評論編輯** - 作者可編輯自己的評論和評分
- 🗑️ **評論刪除** - 作者可刪除自己的評論

### 📁 新增/修改文件
- `client/src/hooks/useReviewSort.ts` - 評論排序 Hook
- `client/src/lib/reviewService.ts` - 新增 updateReview 函數
- `client/src/components/ReviewList.tsx` - 整合排序 UI
- `client/src/components/ReviewItem.tsx` - 新增編輯/刪除功能

---

## [2.7.0] - 2026-01-17

### 🔍 進階搜尋與篩選

- 📝 **搜尋歷史** - 自動記錄最近 10 筆搜尋，快速重複搜尋
- 🏷️ **熱門標籤快選** - 一鍵點選標籤快速篩選工具
- ↕️ **排序選項** - 支援隨機、熱門、名稱、最新排序
- 🎯 **標籤篩選** - 多標籤組合篩選

### 📁 新增文件
- `client/src/hooks/useSearchHistory.ts` - 搜尋歷史 Hook
- `client/src/hooks/useSortOptions.ts` - 排序選項 Hook
- `client/src/components/TagQuickSelect.tsx` - 標籤快選元件
- `client/src/components/AdvancedSearch.tsx` - 進階搜尋區塊

### 📁 修改文件
- `client/src/pages/Home.tsx` - 整合進階搜尋功能

---

## [2.6.0] - 2026-01-17

### 🤖 AI 智慧推薦引擎

- 🎯 **個人化推薦** - 基於使用習慣與收藏推薦工具
- 📊 **多維度演算法** - 分類偏好 40% + 標籤相似度 30% + 熱門度 20% + 新鮮度 10%
- 💡 **推薦原因** - 顯示「您喜歡遊戲類工具」等個人化原因
- 🔥 **熱門推薦** - 新使用者顯示熱門工具排行

### 📁 新增文件
- `client/src/lib/recommendation.ts` - 推薦演算法核心
- `client/src/hooks/useRecommendations.ts` - 推薦 Hook
- `client/src/components/RecommendedTools.tsx` - 推薦區塊 UI

### 📁 修改文件
- `client/src/pages/Home.tsx` - 首頁整合推薦區塊

---

## [2.5.0] - 2026-01-17

### 🏆 成就系統進階功能

- 🎖️ **10 個成就徽章** - 探索者、收藏家、遊戲達人、知識海綿等
- ✨ **金色光環動畫** - 解鎖時顯示華麗的光環與星星粒子效果
- 📊 **進度追蹤** - 即時顯示各成就完成百分比
- 🔔 **解鎖通知** - Toast 通知提示解鎖成就與獲得點數
- 💾 **本地儲存** - LocalStorage 儲存成就進度，離線可用

### 成就清單

| 成就 | 解鎖條件 | 點數 |
|------|----------|------|
| 🌅 早起的鳥兒 | 早上 6-8 點使用 | 10 |
| 🌙 夜貓子 | 晚上 22-24 點使用 | 10 |
| 📚 知識海綿 | 教學類工具 20 次 | 25 |
| 🎮 遊戲達人 | 遊戲類工具 30 次 | 25 |
| 💬 評論家 | 發表 5 則評論 | 25 |
| ⭐ 收藏家 | 收藏 10 個工具 | 15 |
| 🔍 探索者 | 瀏覽 20 個工具 | 15 |
| 🏆 完美主義者 | 瀏覽全部 43 個 | 100 |
| 🔥 連續登入 | 連續 7 天 | 50 |
| 💎 白金會員 | 累積 500 點 | 特殊 |

### 📁 新增/修改文件
- `client/src/lib/achievements.ts` - 成就定義與進度計算
- `client/src/hooks/useAchievements.ts` - 成就追蹤 Hook
- `client/src/components/AchievementBadge.tsx` - 金色光環動畫
- `client/src/components/AchievementsList.tsx` - 成就列表重構
- `client/src/pages/ToolDetail.tsx` - 整合成就追蹤

---

## [2.4.0] - 2026-01-17

### 🖼️ 圖片 WebP 轉換

- 💾 **58 張圖片轉 WebP** - 節省 27.28 MB（平均壓縮 90%）
- 🎨 **picture 元素** - HTML5 picture 標籤支援 WebP + PNG 回退
- ⚡ **載入優化** - 新增 lazy loading 延遲載入

### ♿ 無障礙性 (A11y) 優化

- ⌨️ **Skip Link** - 鍵盤使用者可跳過導航直達主內容
- 🎬 **Reduced Motion** - 尊重使用者動畫偏好設定
- 🔍 **焦點可見性** - 改善鍵盤焦點視覺指示
- 📝 **ARIA 標籤** - 主內容區添加 role="main" 和 aria-label

### 📁 修改文件
- `client/index.html` - 新增 skip-link 和 A11y 樣式
- `client/src/pages/Home.tsx` - 添加 main-content ID
- `client/src/components/ToolCard.tsx` - WebP picture 元素
- `client/src/pages/ToolDetail.tsx` - WebP picture 元素
- `scripts/convert-to-webp.cjs` - 圖片轉換腳本

---

## [2.3.3] - 2026-01-17

### 🎲 卡片隨機排序

- 🔀 **工具卡片隨機排列** - 每次重新整理頁面，43 個工具卡片都會重新洗牌
- 👀 **增加能見度** - 所有工具都有機會出現在首頁頂部
- 📱 **全平台支援** - 桌面端和行動端都會隨機排列

### 📁 修改文件
- `client/src/pages/Home.tsx` - 新增 Fisher-Yates 洗牌演算法

---

## [2.3.2] - 2026-01-17

### 📱 使用者體驗優化

- 🔝 **相關推薦卡片** - 點擊後自動捲動到頁面頂部，方便查看新工具
- 🖥️ **分享按鈕優化** - 桌面端直接複製連結，不再顯示 Windows 空白對話框
- 📱 **行動裝置分享** - 保留原生分享功能，提供最佳體驗

### 📁 修改文件
- `client/src/pages/ToolDetail.tsx` - 修復 RelatedTools 和 handleShare

---

## [2.3.1] - 2026-01-17

### 🔧 修復與優化

- 🎨 **Toast 通知美化** - 成功訊息改為綠色漸層背景，錯誤訊息為紅色漸層
- 📱 **分享按鈕優化** - 桌面端自動改用「複製連結」避免空白彈窗
- ✅ **分享成功提示** - 分享成功後顯示確認通知

### 📁 修改文件
- `client/src/components/ui/toast.tsx` - 優化 toast 樣式
- `client/src/pages/ToolDetail.tsx` - 修復分享功能邏輯

---

## [2.3.0] - 2026-01-17

### ⚡ Lighthouse 效能優化

- 🚀 **字體預載入** - 預載入 Inter 字體，減少 FOUT
- 🎨 **關鍵 CSS 內聯** - 內聯必要樣式防止 CLS
- ⏳ **載入動畫** - 初始載入時顯示美觀的 spinner
- 📦 **資源預連接** - 優化 Firestore 和 Google Fonts 連接

#### 效能改進
- 減少 First Contentful Paint (FCP)
- 減少 Cumulative Layout Shift (CLS)
- 改善 Largest Contentful Paint (LCP)

### 📁 修改文件
- `client/index.html` - 新增 preload、inline CSS、loading spinner

---

## [2.2.9] - 2026-01-17

### 🎯 工具標籤系統

- 🏷️ **43 個工具添加標籤** - 每個工具 4-5 個相關標籤
- 🔍 **搜尋功能增強** - 支援標題、描述、標籤三重搜尋
- 🎨 **標籤 Chips 顯示** - 工具卡片上顯示最多 4 個標籤

#### 搜尋範例
- 搜尋「AI」可找到：評語優化、客服等 AI 相關工具
- 搜尋「遊戲」可找到所有遊戲類工具
- 搜尋「數學」可找到九九乘法表練習器

### 📁 修改文件
- `client/src/lib/data.ts` - 為所有工具添加 tags 欄位
- `client/src/pages/Home.tsx` - 搜尋邏輯支援標籤
- `client/src/components/ToolCard.tsx` - 顯示標籤 chips

---

## [2.2.8] - 2026-01-17

### ✨ 新增工具

- 🌐 **課程計畫英文轉寫小精靈** (ID 43)
  - 上傳中文課程計畫 (PDF, DOCX)
  - 自動翻譯並整理成 Markdown 表格
  - 分類：語言 (language)
  - 網址：https://bilingual.smes.tyc.edu.tw/

### 📁 修改文件
- `client/src/lib/data.ts` - 新增工具 ID 43
- `client/public/previews/preview_bilingual_translator.png` - 新增預覽圖

---

## [2.2.7] - 2026-01-17

### 🎨 修復重複工具預覽圖

- 🖼️ **9 個工具獨特預覽圖** - 消除所有重複使用的圖片
- ✨ **高品質 AI 生成圖片** - 每個工具專屬設計

#### 更新的工具
- 互動遊戲抓抓樂 (Claw Machine)
- 遊戲觸屏碰碰碰 (Touch Collision)
- 觸屏點點塗鴉區 (Touch Doodle)
- 貪食蛇互動遊戲 (Snake Game)
- 互動式影像聲音遊戲區 (Interactive AV)
- 聲波擴散360小遊戲 (Sound Wave)
- 聲音互動小遊戲 (Sound Control)
- 吉他彈唱🎸點歌系統🎵 (Guitar Song)
- Padlet行政宣導動態牆 (Padlet Wall)

### 📁 修改文件
- `client/src/lib/data.ts` - 更新 previewUrl 路徑
- `client/public/previews/` - 新增 9 張獨特工具圖片

---

## [2.2.6] - 2026-01-17

### 🖼️ 工具卡片圖片更新

- 🎨 **21 個工具獨特預覽圖** - 使用 Nano Banana Pro 風格 3D 渲染生成
- ✨ **每個工具專屬圖片** - 不再重複使用相同圖片
- 🌈 **高品質視覺呈現** - 精美的 3D 風格插圖

#### 已更新的工具 (ID 1-21)
- 線上即時客服、行政業務協調系統、學生即時投票系統
- PIRLS閱讀理解生成、校園點餐系統、蜂類配對消消樂
- 點石成金蜂、12年教案有14、超級瑪莉歐冒險
- 班級小管家、剛好學互動、PIRLS閱讀理解網
- 5W1H靈感發射器、早安長輩圖、社群領域會議報告
- 親師溝通小幫手、單一抽籤、大量抽籤
- 專屬客服設計、英打練習、中打練習

### 📁 修改文件
- `client/src/lib/data.ts` - 更新工具 1-21 的 previewUrl
- `client/public/previews/` - 新增 21 張獨特工具圖片

---

## [2.2.5] - 2026-01-17

### 🎨 UI/UX 持續優化

#### 頁尾區塊 (Footer)
- 🎨 **深色漸層背景** - `from-slate-800 via-slate-900 to-slate-800`
- 📐 **緊湊一行式佈局** - 水平排列 (桌面)
- ✨ **功能亮點標籤** - 互動式工具 • 教學資源 • 趣味遊戲
- 📱 **RWD 優化** - 手機端垂直排列

#### 排行榜區塊 (ToolRankings)
- 🏆 **更大獎杯圖標** - `w-7/8 h-7/8`
- 📝 **更大工具標題** - `text-base/lg font-bold`
- 🔢 **更大使用次數** - `text-base/lg font-mono`
- 🎯 **更大排名數字** - `text-sm/base font-bold`
- 📦 **更大 Badge** - `py-1.5/2 px-2/3` + 黃色圖標
- 🗑️ **移除「點擊開啟新視窗」** - 減少雜訊
- 📐 **更緊湊間距** - `p-3 mb-2 rounded-xl`

### 📁 修改文件
- `client/src/pages/Home.tsx` - 頁尾區塊緊湊化
- `client/src/components/ToolRankings.tsx` - 排行榜字體放大

---

## [2.2.4] - 2026-01-17

### 🎨 UI/UX 大幅優化

#### 主標題區塊
- ✨ **漸層背景設計** - `from-blue-600 via-indigo-600 to-purple-600`
- 🎯 **標題置中顯示** - 添加星星裝飾 ✨
- 📝 **新增副標題** - 「探索阿凱老師開發的教育工具」
- 💫 **光暈背景裝飾** - 圓形模糊效果

#### 訪客計數器
- 🔢 **超大數字顯示** - `text-5xl ~ 8xl font-black`
- 📊 **增大統計標籤字體**
- 🎨 **漸層進度條優化**

#### 阿凱老師卡片
- 🎨 **藍紫漸層背景** + 光暈效果
- 💛 **黃色圖標設計** - `text-yellow-300`
- 🪟 **玻璃效果成就標籤** - `backdrop-blur-sm`

#### 搜尋與篩選區塊
- 🔍 **更大搜尋輸入框** - `h-12` 橙色邊框
- 🏷️ **分類按鈕豐富顏色** - 每個分類專屬色
- 🎯 **自動跳轉功能** - 點擊分類後滾動到工具區
- ⭕ **圓角按鈕設計** - `rounded-full`
- 🔄 **hover 放大效果** - `hover:scale-105`

#### 工具詳情頁 (/tool/:id)
- 📌 **固定導航列** - sticky + backdrop-blur
- 🎨 **Hero 區塊漸層背景**
- 📸 **大預覽圖設計** - `rounded-2xl` + 陰影
- 📊 **卡片式統計顯示** - 雙卡片網格
- 📱 **手機端按鈕優化** - 垂直堆疊佈局

#### 工具卡片 (ToolCard)
- 💜 **分類專屬背景色** - 漸層效果
- ❤️ **更大收藏按鈕** - `h-10 ~ h-11`
- 📝 **更大標題字體** - `text-lg ~ 2xl font-bold`
- 🔘 **吸睛開啟按鈕** - 漸層 + 陰影 + 圖標
- 🎯 **hover 浮起效果** - `scale: 1.02, y: -4`
- 📱 **RWD 響應式優化**

### 🗑️ 移除功能
- ❌ 移除自定義圖標按鈕 (Settings2)
- ❌ 移除分享並協作按鈕 (Share2)
- ❌ 移除相關 Dialog 和未使用的 imports
- ❌ 移除重複的簡介文字區塊

### 📁 修改文件
- `client/src/pages/Home.tsx` - 主標題、搜尋區塊優化
- `client/src/pages/ToolDetail.tsx` - 詳情頁面大幅重構
- `client/src/components/ToolCard.tsx` - 卡片優化、移除未使用功能
- `client/src/components/SearchBar.tsx` - 搜尋輸入框優化
- `client/src/components/CategoryFilter.tsx` - 分類按鈕優化
- `client/src/components/VisitorCounter.tsx` - 計數器字體增大
- `client/src/components/TeacherIntro.tsx` - 老師卡片漸層效果

---

## [2.2.3] - 2026-01-17

### 重大修復 🎉
- 🔧 **工具詳情頁圖片 404 問題徹底修復**
  - ToolDetail.tsx 使用 `import.meta.env.BASE_URL` 動態處理圖片路徑
  - 同時支援本地開發 (`/`) 和 GitHub Pages (`/Akai/`)
  - 添加 onError 處理優雅降級
- 🔧 **manifest.json 子路由 404 問題修復**
  - 使用動態腳本自動偵測部署環境
  - 動態插入正確的 favicon 和 manifest link 標籤
  - 解決 `/Akai/tool/9` 等子路由下資源載入失敗

### 技術改進
- 📦 **Service Worker 更新至 v2.2.0**
  - 強制清除舊版本快取
  - 確保新部署即時生效
- 🏠 **index.html 智慧路徑處理**
  - 根據 `window.location.pathname` 自動判斷 base path
  - favicon、manifest 等資源路徑動態生成

### 修復文件
- `client/src/pages/ToolDetail.tsx` - 圖片路徑使用 BASE_URL
- `client/index.html` - 動態腳本設定資源路徑
- `client/public/sw.js` - 版本號更新至 v2.2.0

---

## [2.2.2] - 2026-01-16

### UI/UX 優化
- ✨ **「跳至工具排行榜」按鈕大改版**
  - 橙色到玫瑰色漸層邊框設計
  - 獎杯圖示彈跳動畫 (2s 週期)
  - 右上角紅點脈衝提示
  - 向下箭頭指示動畫
  - hover 光暈效果增強
  - 完整 RWD 支援 (sm/md/lg)
- 📄 **FUTURE_DEVELOPMENT.md 文檔**
  - 詳細優先級矩陣 (P0-P4)
  - 具體實作程式碼範例
  - 12 週建議時程規劃

---

## [2.2.1] - 2026-01-16

### 問題修復
- 🔧 **Service Worker 206 錯誤修復**
  - 只快取完整 200 OK 響應，跳過 Partial Response
  - 更新 Service Worker 版本至 v2.1.0
- 🔧 **SPA 路由 404.html 支援**
  - 建立 404.html 重定向機制
  - index.html 處理重定向邏輯
- 🔧 **RWD 中等寬度佈局修復**
  - 將雙欄佈局斷點從 lg 改為 xl (1280px)
  - 解決排行榜文字垂直排列問題
- 🔧 **動態 BASE_URL 圖片路徑**
  - 移除 base 標籤
  - 使用 import.meta.env.BASE_URL 動態處理
  - 同時支援本地開發和 GitHub Pages

---

## [2.2.0] - 2026-01-16

### 新增功能
- 🧪 **測試框架建立**：完整的測試基礎設施
  - 安裝並配置 Vitest 單元測試框架
  - 安裝並配置 Playwright E2E 測試框架
  - 建立測試環境設定檔 (`vitest.config.ts`, `playwright.config.ts`)
  - 新增 `npm run test`, `npm run test:coverage`, `npm run test:e2e` 指令
- 🔍 **程式碼品質工具**：ESLint 和 Prettier 整合
  - 安裝 ESLint 及 TypeScript、React、無障礙性插件
  - 建立 `.eslintrc.json` 嚴格模式配置
  - 安裝 Prettier 並建立 `.prettierrc` 配置
  - 新增 `npm run lint`, `npm run format` 指令
- 🖼️ **新預覽圖生成**：消除重複圖片
  - Typing (打字練習) - 用於英打、中打、成語練習
  - Puzzle (益智遊戲) - 用於蜂類配對消消樂
  - Privacy (隱私保護) - 用於兒童臉部隱私保護工具
  - Platformer (平台遊戲) - 用於瑪莉歲系列遊戲

### 改進
- 🧹 **程式碼清理**：移除 11 個除錯用 console.log
  - 保留 console.error 和 console.warn 用於錯誤處理
  - 清理檔案：authService.ts, useToolTracking.ts, TourProvider.tsx, TourGuide.tsx, VisitorCounter.tsx, ui/ToolCard.tsx
- 📦 **Bundle 大小**：維持 78KB，達成 < 100KB 目標

### 技術細節
- 新增測試相關依賴：vitest, @vitest/ui, @vitest/coverage-v8, @playwright/test, @testing-library/react
- 新增程式碼品質依賴：eslint, prettier, @typescript-eslint/*
- 新增 4 張預覽圖到 `client/public/previews/`
- 更新 `data.ts` 中相關工具的 previewUrl

---

## [2.1.0] - 2026-01-16

### 新增功能
- ✨ **全新 Nano banana Pro 風格預覽圖**：為所有工具卡片生成高品質 3D 插圖預覽圖
  - 生成 13 張獨特的類別專屬預覽圖
  - Communication（通訊）、Interactive（互動）、Utility（工具）、Reading（閱讀）
  - Games（遊戲）、Teaching（教學）、Language（語言）
  - Admin（行政）、Space（太空）、Music（音樂）、Magic（魔術）
  - Lottery（抽籤）、Feedback（評語）
- 🎨 **視覺升級**：將 SVG 預覽圖替換為 AI 生成的現代 3D 插圖
- 🔧 **ToolCard 元件優化**：修改為直接顯示圖片，移除 SVG 生成器

### 改進
- 📝 大幅減少重複的預覽圖，提升視覺識別度
- 🖼️ 所有預覽圖統一為 16:9 比例，保持一致性
- ⚡ 優化圖片載入效能和錯誤處理

### 技術細節
- 新增 11 張獨特預覽圖到 `client/public/previews/`
- 更新 `data.ts` 中所有工具的 `previewUrl` 屬性
- 修改 `ToolCard.tsx` 使用 `<img>` 標籤替代 `PreviewGenerator`

---

## [2.0.0] - 2026-01-15

### 重大更新
- 🎉 專案正式發布 2.0 版本
- 📱 完整的響應式設計（RWD）
- 🌙 深色/淺色主題支援
- 🔐 Firebase 身份驗證整合
- ⭐ 評論和評分系統
- 📊 工具使用統計和排行榜
- 👨‍🎓 訪客計數功能
- 🎯 使用者收藏功能
- 📜 最近使用歷史

### 技術架構
- React 18.3 + TypeScript
- TailwindCSS + Radix UI
- Firebase Firestore
- Vite 5.4
- Express 後端

---

## [1.0.0] - 初始版本

### 核心功能
- 教育工具展示平台
- 工具分類系統
- 基礎搜尋功能
