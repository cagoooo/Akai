# 2026-12-03 Google Search Console 索引檢查

檢查時間：2026-12-03 約 07:40–07:50（臺灣時間）；資源為 `https://cagoooo.github.io/Akai/`，使用已登入帳號的 Search Console。

## 網站地圖

- `sitemap.xml`：原提交日期 2026-11-10，上次讀取 2026-11-10，顯示「無法擷取」、探索到 0 頁。12 月 3 日重新提交後，介面確認「已成功提交 Sitemap」，清單日期更新，但仍顯示「無法擷取」、0 頁，尚不能判斷重新處理結果。
- 對 `sitemap.xml` 執行 Google 網址檢查「測試線上網址」，12 月 3 日 07:48 顯示允許檢索、網頁擷取成功。此為網址檢查工具的即時擷取結果，不能當作 Sitemap 報表成功處理的證據；原失敗原因未確認。
- `sitemap.txt`：先前已提交，報表顯示無法擷取、0 頁；本次未重新提交。

## 網頁索引

整體報表截至 11 月 27 日：已索引 57，未索引 229；其中 160 已檢索尚未建立索引、67 重新導向、1 noindex、1 404。逐頁檢查較新，不能把舊報表數字當作即時個別狀態。

| 文章 | 逐頁檢查 | 本次操作 |
| --- | --- | --- |
| [#107 教育雲帳號更新](https://cagoooo.github.io/Akai/blog/edu-cloud-account-updater-107-openid-roster/) | 已編入索引；上次檢索 11 月 28 日 | 已要求重新檢索，Google 確認加入優先檢索佇列 |
| [#46 場地預約](https://cagoooo.github.io/Akai/blog/venue-46-no-more-paper-form/) | 已編入索引 | 已要求重新檢索，Google 確認加入優先檢索佇列 |
| [#14 早安長輩圖](https://cagoooo.github.io/Akai/blog/poet-14-elder-greeting-image/) | Google 無法辨識網址，未編入索引 | 已要求建立索引，Google 確認加入優先檢索佇列 |
| [#61 英文打字](https://cagoooo.github.io/Akai/blog/typeEN-61-pro/) | 已編入索引 | 已要求重新檢索，Google 確認加入優先檢索佇列 |
| [#91 點亮詩意](https://cagoooo.github.io/Akai/blog/photopoet-91-pro/) | 已編入索引 | 已要求重新檢索，Google 確認加入優先檢索佇列 |
| [#145 海洋小偵探](https://cagoooo.github.io/Akai/blog/ocean-detective-145-seafood-observation/) | 已編入索引 | 未要求重複檢索 |
| [#146 AI 作文批閱助教](https://cagoooo.github.io/Akai/blog/ai-essay-grader-146-copy-first-then-grade/) | 已編入索引 | 未要求重複檢索 |

這五項「已要求」僅代表 Google 接收並排入佇列，不代表新內容已重新收錄、#14 已成功加入索引或排名已改變。

404 範例是 `/Akai/admin` 管理入口，noindex 範例是 `/Akai/wish/` 分享導流頁；不以增加公開索引為由更改這些頁面。重新導向及 noindex 不一律代表網站故障。

## 後續觀察

等待 Google 處理，之後確認 Sitemap 報表是否由「無法擷取」變成成功並顯示探索頁數，以及 #14 是否真正進入索引。若仍失敗，重新檢查最新讀取時間與具體錯誤，再決定如何處理。

## 同日後續追蹤（約 09:40）

- #14 網址檢查已顯示「網址在 Google 服務中／網頁已編入索引」，上次檢索時間為 2026-12-03 07:55:54（臺灣時間），Google 選擇的標準網址為受檢測網址。這表示已收錄，不代表已確認排名或可將原因完全歸因於索引要求。
- Sitemap 清單的 XML 仍顯示「無法擷取」、探索到 0 頁；先前即時網址檢查成功，報表何時更新或失敗根因仍未確認。
