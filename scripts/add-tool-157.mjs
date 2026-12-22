// 新增 #157 兩校交流 3D 互動簡報（單一來源：server/data/tools.json）
import { readFileSync, writeFileSync } from 'node:fs';

const SRC = 'https://github.com/cagoooo/Akai/tree/main/client/public/chshs-exchange-2026';
const tool = {
  id: 157,
  title: '兩校交流 3D 互動簡報｜AI 行政減量開源範本',
  description:
    '石門國小與中和高中 AI 行政減量交流用的 3D 簡報：左邊 6 頁投影片，右邊可轉動縮放的兩校場景，點方塊就開工具介紹。MIT 開源，附改造說明與 AI 提示詞，可改成自己學校的版本。',
  detailedDescription: `這是阿凱老師為石門國小與新北市中和高中線上交流（2026-12-22）製作的互動簡報，主題是「把重複的行政流水線，交給 AI 和小工具」。簡報現在開源，其他學校可以換成自己的內容，用在校際交流、研習或成果分享。

## 簡報內容（6 頁）

- **交流的起點**：石門國小的線上調代課系統，改良自中和高中老師公開分享的模板。
- **想一起聊的四件事**：獎勵機制怎麼推、晚自習系統怎麼串、怎麼讓同事願意用、個資與資安怎麼把關。
- **13 個行政減量小工具**：公文、會議紀錄、調代課、輔導紀錄、名單校對等，每張卡片都連到介紹文章。

## 3D 場景怎麼互動

- 兩座塔代表兩所學校，中間有一座金色的橋；旁邊有石門水庫、活魚、天文台、游泳池等在地特色。
- 換頁時鏡頭會跟著移動，目前談到的工具方塊會亮起來。
- 拖曳可以轉動，滾輪或雙指可以縮放；點方塊另開工具介紹，點橘色光球會跳到討論問題那一頁。
- 方向鍵換頁、F 全螢幕；手機改成上方場景、下方投影片，左右滑動換頁。

## 開源與改造

- [原始碼與改造說明](${SRC})：純靜態網頁，不用安裝套件，也不用架後端。
- 投影片文字、討論問題和工具清單都集中在 \`index.html\`；3D 模型 \`scene.glb\` 可以匯入 Blender 修改。
- 介紹文章裡可以一鍵複製改造提示詞，貼給自己的 AI 助手照步驟做。
- 程式碼與模型採 MIT 授權；學校名稱、校徽造型與老師稱呼不在授權範圍內，改作時要換成自己的。

## 使用前看一下

簡報本身**不呼叫任何 AI 模型**，也沒有登入或填寫資料的地方。three.js 和字型從外部網路載入，現場沒有網路時 3D 場景可能不會出現，投影片文字仍可閱讀。`,
  url: 'https://cagoooo.github.io/Akai/chshs-exchange-2026/',
  icon: 'Users',
  category: 'teaching',
  previewUrl: '/previews/tool_157.webp',
  ogPreviewUrl: '/previews/og/tool_157.webp',
  tags: ['3D 簡報', '互動簡報', '校際交流', 'AI 行政減量', 'MIT 開源', 'three.js', 'Blender', '簡報範本', '教師研習', '行政減量'],
  audienceFit: {
    audiences: ['teacher'],
    teacherRoles: ['homeroom', 'subject', 'admin'],
    painPoints: ['presentation', 'professional-learning', 'administration', 'resource-discovery', 'digital-literacy'],
    priority: 70,
    reasons: {
      teacher: '要上台分享又不想只放條列投影片時，可以拿這份開源 3D 簡報來改：換掉文字、問題和連結清單，就有會跟著換頁移動的場景。',
      homeroom: '學年會議或班親會要介紹幾個常用網站時，可以參考「一個方塊連到一個工具」的做法，讓大家自己點開看。',
      subject: '社群共備或公開分享時，可以把討論問題做成光球、把教材連結做成方塊，邊聊邊點；資訊課也能拿來當 three.js 的觀摩作品。',
      admin: '準備校際交流或行政研習時，可以直接參考四個討論題目，也能從 13 個行政減量工具裡找出適合自己處室的先試。',
      academic: '教務處可以先看調代課、會議紀錄和名單校對這幾張卡片，再把簡報改成自己學校的交流或研習版本。',
    },
  },
  addedAt: new Date().toISOString(),
};

const toolsPath = 'server/data/tools.json';
const raw = readFileSync(toolsPath, 'utf-8');
const tools = JSON.parse(raw);
if (tools.some((t) => t.id === tool.id)) throw new Error('編號 157 已被使用');
const at = tools.findIndex((t) => t.id > tool.id);
tools.splice(at === -1 ? tools.length : at, 0, tool);
const eol = raw.includes('\r\n') ? '\r\n' : '\n';
writeFileSync(toolsPath, JSON.stringify(tools, null, 2).replace(/\n/g, eol) + (/\n$/.test(raw) ? eol : ''));

const post = `const POST_157: BlogPost = {
  slug: 'school-exchange-3d-deck-157-open-source',
  title: '#157 兩所學校中間搭一座橋：把交流簡報做成 3D，再開源給大家改',
  excerpt:
    '一場兩小時的校際交流，簡報能不能不只是一頁頁條列？這份簡報把兩所學校放進同一座 3D 小島，討論問題變成光球，工具變成方塊。現在開源，換成你們學校也可以。',
  publishedAt: '2026-12-22',
  readingMinutes: 5,
  tags: ['3D 簡報', '校際交流', '行政減量', '開源範本', '教師研習'],
  toolIds: [157, 117, 156],
  coverEmoji: '🌉',
  coverColor: 'green',
  body: \`## 要介紹十幾個工具，條列式會睡著

準備和新北市中和高中線上交流 AI 行政減量時，手上有 13 個想分享的小工具。照平常的做法，就是一頁頁條列：名稱、功能、網址，再下一頁。

可是交流不是產品發表。真正想聊的是「你們怎麼做到的」「同事願意用嗎」「個資怎麼把關」。工具只要擺在旁邊，聊到哪個就點開哪個。

所以這份簡報分成兩半：左邊是投影片，右邊是一座可以轉動的 3D 小島。

## 島上有什麼

**兩座塔和一座橋**：藍綠色的塔是石門國小，紅色的塔是中和高中，中間一座金色的橋。這座橋有來由：石門國小的 [線上調代課系統](/tool/117)，就是改良自中和高中老師公開分享的模板。

**兩邊的在地特色**：石門這邊有水庫和會跳起來的魚，中和這邊有天文台、游泳池和四十張山。

**13 個方塊**：每個方塊是一個工具，寫著編號。點下去會另開介紹文章，簡報停在原本那一頁。

**4 顆橘色光球**：代表想一起聊的四件事。點光球，投影片會跳到討論問題那一頁。

## 換頁時，鏡頭會跟著走

講到調代課系統，#117 的方塊會浮起來發亮；講到討論問題，鏡頭會轉向另一座塔。講者不用一邊說「請看右下角」，畫面自己會帶過去。

操作不多，記這幾個就夠：

- 方向鍵或左右滑動換頁，F 全螢幕。
- 拖曳轉動，滾輪或雙指縮放，雙擊回到原本的距離。
- 手機會改成上面場景、下面投影片。
- 最後一頁有 QR code，聽的人可以帶回去自己點。

## 四個討論題目，可以直接拿去用

就算不改簡報，這四題也適合放進校際交流或行政會議：

1. 鼓勵同仁開發行政減量工具，經費和審核標準怎麼訂？
2. 一條行政流程要自動化，怎麼串起來，由誰把關？
3. 要讓同事開始用，研習、示範，還是直接給做好的工具比較有效？
4. 工具碰到學生和教師資料時，學校怎麼把關？

## 改成你們學校的版本

原始碼放在 [GitHub 的簡報資料夾](${SRC})，程式碼與 3D 模型採 MIT 授權。它是純靜態網頁，不用安裝套件，也不用架後端。

最省力的做法是點這篇文章的「複製 AI 開發提示詞」，貼給自己的 AI 助手，它會一步步帶你做。順序大致是：

1. **先換文字**：六頁投影片、討論問題和工具清單都在 index.html。
2. **再換招牌**：3D 場景裡的學校和景點名稱也在同一個檔案。
3. **最後才動模型**：scene.glb 可以匯入 Blender 修改，不會 Blender 也能先沿用。

有三個地方容易漏：

- 最後一頁的 QR code 是固定的圖形，要用自己的網址重做。
- 增減頁數時，每頁的鏡頭設定也要跟著增減。
- 直接點兩下開檔案只會看到簡化版場景，要用本機伺服器預覽。

學校名稱、校徽造型和老師稱呼不在授權範圍內，請換成自己的；要放別人的稱呼，先問過本人。

## 還可以用在哪裡（情境示例，不是已發生的活動紀錄）

- **學年或領域共備**：兩座塔改成兩個學年，方塊放各自的教材連結。
- **校內研習**：光球放今天要解決的問題，方塊放練習用的網站。
- **成果分享**：方塊放學生作品，記得先把姓名去識別化。

## 用之前先知道

- 簡報本身不呼叫任何 AI 模型，也沒有登入或填寫資料的地方。
- three.js 和字型從外部網路載入，現場沒有網路時 3D 場景可能不會出現，投影片文字仍可閱讀。
- 3D 場景需要瀏覽器支援 WebGL，正式上台前請先用現場的電腦開一次。

## 配對工具推薦

- [#117 石門國小線上調代課系統](/tool/117)：這場交流的起點。
- [#156 公文自動填入小幫手](/tool/156)：同樣開源，附外縣市改造手冊。
- [#157 兩校交流 3D 互動簡報](/tool/157)：本篇主角。

## 想試試？

→ [前往 #157 兩校交流 3D 互動簡報](/tool/157)

先轉一轉那座島，再想想：如果橋的另一頭是你們學校，你想放什麼上去？
\`,
};

`;

const postsPath = 'client/src/blog/posts.ts';
const src = readFileSync(postsPath, 'utf-8');
const postsEol = src.includes('\r\n') ? '\r\n' : '\n';
const marker = 'export const POSTS: BlogPost[] = [';
if (!src.includes(marker) || src.includes('const POST_157')) throw new Error('posts.ts 狀態不符');
writeFileSync(postsPath, src.replace(marker, () => post.replace(/\n/g, postsEol) + marker + 'POST_157, '));
