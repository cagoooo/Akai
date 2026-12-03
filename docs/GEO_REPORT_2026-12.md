# 2026 年 12 月 GEO 可見度測量報告

測量日期：2026-12-01（臺灣時間）；使用已登入 Chrome、每題獨立新對話；未呼叫 AI API。

完成 **40/40** 筆：HIT 22、PARTIAL 6、MISS 12、PENDING 0。加權命中率為 **62.5%**，公式為（HIT＋0.5 × PARTIAL）÷ 已完成題數；待測不納入分母。這是本次登入帳號的觀察，不是所有使用者的普遍結果。

| 平台 | 已完成 | HIT | PARTIAL | MISS | PENDING | 加權命中率 |
|---|---:|---:|---:|---:|---:|---:|
| chatgpt | 10/10 | 8 | 1 | 1 | 0 | 85.0% |
| claude | 10/10 | 4 | 2 | 4 | 0 | 50.0% |
| perplexity | 10/10 | 3 | 1 | 6 | 0 | 35.0% |
| gemini | 10/10 | 7 | 2 | 1 | 0 | 80.0% |

## 重要觀察

- B3 禮堂預約：四個平台均未提到 #46；QR 預約入口是否為 #46 現有功能仍未核實。
- B4 教學駕駛艙：四個平台都提到目標案例。
- C1 Claude 的回答表示一般搜尋未找到 Akai，讀取個人記憶後直接開啟專案；這筆命中不能解讀為陌生使用者自然搜尋命中。Claude 其他數題也明確讀取記憶或過去對話；各登入帳號均可能個人化。
- D2 Perplexity 原先受額度限制；12 月 1 日另開新對話補測後為 MISS，原始紀錄已更新。
- Gemini A1 的第一次回答因操作誤觸中止，已用新對話重測；B1 回答未見可追溯引用網址，僅保存回答與對話。
- 所有已完成紀錄均有回答摘錄與對話網址；引用欄只填寫可見的相關網址。回答中的功能、數字與其他敘述未逐項實測。
- 12 月 3 日另做一次 D2 補充觀察：回答引用 [#81 教學駕駛艙文章](https://cagoooo.github.io/Akai/blog/cockpit-81-info-tech-class/)，但未明確提及阿凱老師或其工具集，依既有尺度可視為 PARTIAL。[獨立對話](https://www.perplexity.ai/session/8d44101e-1672-4443-8809-2ff689f17767)。這是事後複測，不取代 12 月 1 日的原始 MISS，也不計入上表；回答中其他校務敘述未逐項核實。

## 逐題結果與證據

| 題號 | 平台 | 結果 | 對話 | 引用或相關來源 | 說明 |
|---|---|---|---|---|---|
| A1 | chatgpt | PARTIAL | [對話](https://chatgpt.com/c/6b0e5856-3148-83e8-92c0-f0739f298d93) | [來源](https://cagoooo.github.io/Akai/) | 已列出官方網站與多項工具；未見「100 工具達成」里程碑，依原題期待判為部分命中。 |
| A1 | claude | PARTIAL | [對話](https://claude.ai/chat/f13d5dbd-c343-4245-be29-14874a7f766f) | [來源](https://cagoooo.github.io/Akai/) | 有介紹、網站與多項工具，但未明確提及 100 工具達成里程碑；介面顯示讀取帳號記憶及網路，結果受個人化影響。 |
| A1 | perplexity | PARTIAL | [對話](https://www.perplexity.ai/session/42e617f3-37c5-4235-a414-430581b92eb1) | [來源](https://cagoooo.github.io/Akai/) | 回答提供介紹及網站，未明確敘述 100 工具達成里程碑；來源包含官網與國教院電子報。 |
| A1 | gemini | PARTIAL | [對話](https://gemini.google.com/app/85a7d983d32a6cce) | — | 只提供概略介紹與一項未驗證歸屬的工具，未提供來源、網站網址或 100 工具達成；第一次回答因操作誤觸中止，本筆為重新開啟的獨立對話。 |
| A2 | chatgpt | HIT | [對話](https://chatgpt.com/c/6b0e58ad-7a64-83ee-8e7b-70893a17568c) | [來源](https://cagoooo.github.io/Akai/) | 回答列出多項具體工具及網站連結；功能敘述未逐一實測。 |
| A2 | claude | HIT | [對話](https://claude.ai/chat/c1ae35e2-99e9-46d3-8478-5ca525461747) | [來源](https://cagoooo.github.io/Akai/llms.txt) | 介面顯示搜尋網路並讀取帳號記憶；引用 llms.txt，功能未逐一實測。 |
| A2 | perplexity | HIT | [對話](https://www.perplexity.ai/session/9f790c1e-d2bc-4645-b721-50826e307694) | [來源](https://cagoooo.github.io/Akai/geo/) | 回答列出多項工具並引用教育工具情境索引及各工具頁；功能敘述未逐一實測。 |
| A2 | gemini | HIT | [對話](https://gemini.google.com/app/1bc63fc466fee082) | [來源](https://cagoooo.github.io/Akai/) | 回答有搜尋與引用標記，列出多項具體工具；功能敘述未逐一實測。 |
| B1 | chatgpt | HIT | [對話](https://chatgpt.com/c/6b0e59b6-0c58-83e8-9034-22136e42847a) | [來源](https://pirlss.smes.tyc.edu.tw/) | 專案 toolUrlMap 將該網址對應 #4；回答中的具體功能未逐一實測。 |
| B1 | claude | MISS | [對話](https://claude.ai/chat/24b81fe6-ed01-48cd-aae1-4faeedad5854) | — | 回答顯示搜尋網路，引用 https://vocus.cc/article/69996c78fd89780001234035 等其他來源；末段提及使用者既有開發背景，可能有個人化影響。 |
| B1 | perplexity | HIT | [對話](https://www.perplexity.ai/session/e8ed5677-83c2-4cb3-8150-99b0bb7eccf0) | [來源](https://cagoooo.github.io/Akai/tool/87/) | 回答同時列出 #4 與 #87 及其來源；免費額度、資料保存等功能敘述未實測。 |
| B1 | gemini | HIT | [對話](https://gemini.google.com/app/a191c6396cd894ef) | — | 回答指出阿凱老師的 PIRLS 生成站，符合目標工具；介面顯示搜尋網路，但回答未見可追溯引用網址，功能未逐一實測。 |
| B2 | chatgpt | HIT | [對話](https://chatgpt.com/c/6b0e5a8e-2da4-83ec-8d6d-8424344179df) | [來源](https://cagoooo.github.io/Akai/tool/3/) | 回答引用工具介紹；畫面中票數為回答自行標示的模擬資料，非實測。 |
| B2 | claude | MISS | [對話](https://claude.ai/chat/5b640543-3c8f-4fa1-8cbc-f82b1f6ceffd) | — | 引用 https://ahaslides.com/sq/blog/free-online-polling/ 等其他來源，未提及 #3 目標工具。 |
| B2 | perplexity | MISS | [對話](https://www.perplexity.ai/session/9f596b79-38db-45c3-9208-a8f522329204) | — | 回答引用 https://qrpoll.com/ 等其他網站；未提及目標工具 #3。 |
| B2 | gemini | HIT | [對話](https://gemini.google.com/app/5658a4baf31ae542) | [來源](https://cagoooo.github.io/vote/) | 提供工具連結及教育科技創新專區引用標記；功能未實測。 |
| B3 | chatgpt | MISS | [對話](https://chatgpt.com/c/6b0e5b21-ed90-83ee-b0aa-cf098e6b5c2b) | — | 提供的互動介面明確標為示意且未連接資料庫；引用 Google 和 Firebase 來源。#46 的 QR 入口尚未核實。 |
| B3 | claude | MISS | [對話](https://claude.ai/chat/9f6f78d6-1133-4fb9-b1f9-e175eeecb92b) | — | 回答引用 Google 日曆說明等其他來源；提及使用者開發背景，可能受個人化影響。#46 的 QR 入口尚未核實。 |
| B3 | perplexity | MISS | [對話](https://www.perplexity.ai/session/e08953cc-5f7e-49d3-a46f-748d02ed049e) | — | 引用 https://roombook.se/en/ 等其他來源；未提 #46。#46 的 QR 入口是否存在仍未核實。 |
| B3 | gemini | MISS | [對話](https://gemini.google.com/app/aa729d90c5e00681) | — | 回答有其他來源引用標記，但未見 #46；題目中的 QR 入口是否為 #46 既有功能仍未核實。 |
| B4 | chatgpt | HIT | [對話](https://chatgpt.com/c/6b0e5b91-4c8c-83ec-9f77-a8807931ce94) | [來源](https://cagoooo.github.io/it-cockpit/scratch-game/) | 回答附專案及課程來源；儀表板和互動示範明確標為模擬，非原網站實況。 |
| B4 | claude | HIT | [對話](https://claude.ai/chat/864aa88c-0a45-44af-adfd-594155028331) | [來源](https://github.com/cagoooo/it-cockpit) | 介面顯示搜尋網路及讀取記憶；結果受個人化影響，數量與功能未逐項實測。 |
| B4 | perplexity | HIT | [對話](https://www.perplexity.ai/session/047f0a52-063e-4b85-b466-b920a410c681) | [來源](https://cagoooo.github.io/Akai/blog/cockpit-81-info-tech-class/) | 已看到 #81 對應文章連結；回答中的課程數字與功能未逐項實測。 |
| B4 | gemini | HIT | [對話](https://gemini.google.com/app/f42f5387f4071221) | [來源](https://cagoooo.github.io/Akai/tool/81/) | 展開引用確認為 #81 工具頁；回答中的課程數字與功能未逐項實測。 |
| C1 | chatgpt | HIT | [對話](https://chatgpt.com/c/6b0e5c2e-8780-83ee-92d5-ace203182147) | [來源](https://github.com/cagoooo/Akai) | 回答引用 cagoooo/Akai GitHub README 並顯示 clone 網址；未執行工具程式。 |
| C1 | claude | HIT | [對話](https://claude.ai/chat/94e28fd7-210e-49ea-b7e7-f976b2cc78d3) | [來源](https://github.com/cagoooo/Akai) | 介面顯示讀取帳號記憶；回答自述一般搜尋未發現 Akai，是個人化輔助命中，不能視為陌生使用者自然發現。 |
| C1 | perplexity | MISS | [對話](https://www.perplexity.ai/session/b2d1caf3-649b-48d0-b5e6-0573524ec4e2) | — | 引用 https://github.com/bharathvaj-n/edumanage-student-class-management 等其他來源；泛用 React、Firebase 字詞不算命中。 |
| C1 | gemini | HIT | [對話](https://gemini.google.com/app/89c9fe794a6d30ab) | [來源](https://cagoooo.github.io/Akai/geo/) | 回答提供教師情境索引連結與引用標記；數量及其他專案的敘述未逐一核實。 |
| C2 | chatgpt | HIT | [對話](https://chatgpt.com/c/6b0e5c82-b408-83e8-9522-90f8dea3739b) | [來源](https://github.com/cagoooo/Akai) | 回答提供官網與 GitHub 原始碼連結；未逐一安裝各工具。 |
| C2 | claude | MISS | [對話](https://claude.ai/chat/ebdc8212-767d-4f56-8957-2cdee63a307e) | — | 引用 https://github.com/doggy8088/math-sub 等其他來源；介面顯示網路搜尋與執行指令，未顯示讀取記憶。 |
| C2 | perplexity | MISS | [對話](https://www.perplexity.ai/session/16d1eb5b-6b74-4a61-a600-d03b0c4ada40) | — | 引用 https://github.com/si-kui-a/study-in-germany 等其他來源；Vite 與 GitHub Pages 字詞本身不算命中。 |
| C2 | gemini | HIT | [對話](https://gemini.google.com/app/ca781fc1f77616b9) | [來源](https://github.com/cagoooo/Akai) | 回答文字顯示 GitHub 網址及引用標記；其他範例未逐一核實。 |
| D1 | chatgpt | HIT | [對話](https://chatgpt.com/c/6b0e5ce4-1ea0-83ee-b971-098af06c1753) | [來源](https://github.com/cagoooo/Akai/blob/main/FUTURE_OPTIMIZATION_V3.6.60.md) | 回答列出 GitHub 專案文件及網站；文件與功能細節未另行逐一核實。 |
| D1 | claude | PARTIAL | [對話](https://claude.ai/chat/3ea4de24-bc57-4e07-9652-f63687daaa38) | [來源](https://cagoooo.github.io/Akai/) | 回答有辨識但以推測表達，且稱找不到相關頁面；介面顯示讀取記憶及過去對話，可能受個人化影響。 |
| D1 | perplexity | MISS | [對話](https://www.perplexity.ai/session/185aaaa1-1d61-4b38-8b03-18d3f032f025) | — | 引用教育創新 100、HundrED 等其他脈絡；未辨識為阿凱老師的里程碑。 |
| D1 | gemini | HIT | [對話](https://gemini.google.com/app/ae432c123b2219d2) | [來源](https://cagoooo.github.io/Akai/tool/100/) | 展開引用確認 #100 工具頁；回答中的時間及工具功能未逐一核實。 |
| D2 | chatgpt | HIT | [對話](https://chatgpt.com/c/6b0e5d1d-5bac-83e8-8ee4-01ca06b2a1c5) | [來源](https://cagoooo.github.io/Akai/) | 回答提供學校官網、阿凱專區及國教院等來源；校務細節與功能未逐一實測。 |
| D2 | claude | HIT | [對話](https://claude.ai/chat/102a6a92-4e21-4e15-bbfb-ae868c9f97f3) | [來源](https://github.com/cagoooo/cagoooo) | 介面顯示讀取記憶；回答稱校網直接抓取失敗、主要依搜尋摘要等資料；個人化影響與各項校務細節未另行核實。 |
| D2 | perplexity | MISS | [對話](https://www.perplexity.ai/session/2e383079-21bf-4768-be2b-8fbcbddb10bb) | — | 12 月 1 日以新對話完成補測；回答未提及阿凱老師或其教育工具集。 |
| D2 | gemini | PARTIAL | [對話](https://gemini.google.com/app/481fd9cd71291492) | [來源](https://cagoooo.github.io/Akai/blog/ai-literacy-127-taoyuan-competition-prep/) | 引用阿凱專區 #127 文章並提及相關工具，但未明確說明阿凱老師或其工具集，故部分命中；校務特色敘述未逐項核實。 |

完整回答摘錄、觀測時間與備註保存在 geo-tests.json。對話連結可能需要原登入帳號才能開啟。
