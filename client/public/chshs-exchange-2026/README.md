# 兩校交流 3D 互動簡報（可改成自己學校的版本）

左邊是投影片、右邊是可以轉動的 3D 場景。純靜態網頁，不用安裝套件、不用建置、沒有後端，也不呼叫任何 AI 模型。

- 線上版：https://cagoooo.github.io/Akai/chshs-exchange-2026/
- 工具介紹與 AI 改造提示詞：https://cagoooo.github.io/Akai/tool/157/

## 檔案

| 檔案 | 用途 |
|---|---|
| `index.html` | 投影片內容、樣式、3D 場景程式，全部在這一個檔案 |
| `scene.glb` | 3D 模型（glTF 格式，可匯入 Blender 修改） |
| `sw.js` | 離線快取與「簡報有新版本了」提示 |
| `manifest.webmanifest`、`favicon*`、`icon-*`、`og-image.png` | 圖示與分享預覽圖 |

## 改成自己的版本

1. 複製整個資料夾到自己的 repo。
2. 改 `index.html` 裡 `<article class="slide">` 的六頁文字，換掉學校與老師稱呼（先徵得對方同意）。
3. 改 `Q`（四個討論問題，對應橘色光球）、`T`（工具清單，對應方塊）和 `B`（工具連結的共同開頭）。
4. 改 3D 場景的招牌：搜尋 `sign(`、`small(` 前後的「石門國小」「中和高中」「石門水庫」等文字，以及 `id="cap"` 的說明。
5. 換掉 `<head>` 的標題、描述、`canonical`、`og:` 網址，`manifest.webmanifest`，以及 `og-image.png`。
6. 最後一頁的 QR code 是寫死的圖形，要用自己的網址重新產生。
7. 每次更新，`index.html` 的 `APP_VERSION` 和 `sw.js` 的 `VERSION` 要改成同一個新版本號；`sw.js` 的 `PREFIX` 也請換成自己的名稱。

## 容易踩到的地方

- 頁數有增減時，`shots`（每頁的鏡頭位置）也要增減成一樣多，並檢查程式裡用 `cur===` 判斷頁碼的地方。
- 直接點兩下開檔案，瀏覽器會擋住模型載入，只看到簡化版場景。請用本機伺服器預覽，例如 `python -m http.server`。
- three.js 與字型從外部網路載入，現場沒有網路時 3D 場景可能不會出現，投影片文字仍可閱讀。

## 授權

程式碼與 3D 模型採 [MIT 授權](https://github.com/cagoooo/Akai/blob/main/LICENSE)，請保留原作者版權標示。

學校名稱、校徽造型與老師稱呼不在授權範圍內，改作時請換成自己的。
