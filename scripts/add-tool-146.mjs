// 新增工具 #146：AI 作文批閱助教（試用版）（2026-12-02）
// 只寫 server/data/tools.json（單一來源），client 端由 sync-tools-json 產生
import { readFileSync, writeFileSync } from 'node:fs';

const p = 'server/data/tools.json';
const tools = JSON.parse(readFileSync(p, 'utf-8'));

const tool = {
  id: 146,
  title: 'AI 作文批閱助教（試用版）｜手寫直書作文拍照批改',
  description:
    '阿凱老師個人製作的試用版小工具：拍照上傳學生的手寫直書作文，AI 先逐格照抄、再只看文字批改，每一處修正都框出原稿位置，由老師決定採用或略過。用老師自己的免費 Gemini 金鑰，試試 AI 批改的品質。',
  detailedDescription: `「AI 作文批閱助教」是阿凱老師個人製作的試用版小工具，讓國小老師試用看看 AI 批改手寫作文的品質；它不是任何學校的正式做法，也還在收集老師試用的回饋。老師把作文簿拍照上傳，AI 會先把學生寫的字照抄下來，再依會考寫作四向度給級分、標出錯別字與語病、挑佳句、寫眉批與總結評語；最後由老師逐條對照原稿確認，印出給學生的批改單。

## 為什麼要「先照抄、再批改」

開發時用 2 篇真實作文與 1 篇模擬作文做試驗，發現 AI 如果一邊抄一邊改，常會把學生的錯字「讀成對的」再抄下來，錯字就被藏起來了。所以這個工具分成兩步：

- **第一步只照抄**：只叫 AI 像影印機一樣把每一格照抄，看不清楚的字另外列出來。
- **第二步只看文字批改**：不再給照片，AI 只根據抄好的文字找錯字、語病，給級分與評語。

在那篇真實作文的試驗裡，學生原本寫錯的字被偷偷改對的情況，從 12 次裡 7 次降到 1 次；模擬作文埋的 10 個錯誤，平均抓到 9 個。樣本還很少，結果僅供參考。

## 老師核對畫面

- 原稿照片上用紅框標出 AI 建議修改的位置，「請老師看原稿確認」的用橘框。
- 每一處修正旁邊附「原稿那一整行」的小圖，AI 看錯字時按「略過」即可。
- 「燦→燦」這種原字和建議相同的假修正會自動濾掉。
- 格子位置是程式自己偵測作文簿格線算出來的，支援方格作業簿與 300 字稿紙。
- 級分、百分制、總結評語都可以改；也能請 AI 依老師調整後的級分重寫評語。

## 新增作文與批改流程

可一次新增好幾位學生，作文會在背景排隊批改，一篇約 1～2 分鐘。照片可以旋轉；一張照片拍到左右兩頁時，按「切成兩頁」會先顯示切割線，讓老師確認位置再切。免費額度用完會自動暫停，等額度重置後按「繼續批改」。

## 列印與匯出

批改單包含紅筆全文、眉批、佳句、修正一覽與「錯字訂正（每個字寫三遍）」格子，可以用瀏覽器另存 PDF；全班成績可以匯出 CSV。網站內建一篇模擬作文的「示範作文」，沒有金鑰也能先看批改畫面。

## 金鑰與隱私

- 老師使用自己的 Gemini 金鑰（用個人 Gmail 到 Google AI Studio 申請），預設模型是 gemini-3.8-flash。
- 金鑰、照片與批改紀錄只存在老師自己的瀏覽器，網頁直接連到 Google，不經過其他伺服器；換電腦或清除瀏覽器資料就會看不到。
- Google 免費額度的內容可能被用來改進 Google 的產品，所以網站提醒老師拍照前遮住學生姓名與座號。

批改畫面的構想參考 Ray's Classroom Lab「AI 助教批閱工作站」（陳耿睿老師），程式為重新撰寫。`,
  url: 'https://cagoooo.github.io/ai-essay-grader/',
  icon: 'Feather',
  category: 'language',
  previewUrl: '/previews/tool_146.webp',
  ogPreviewUrl: '/previews/og/tool_146.webp',
  tags: [
    '作文批改',
    '手寫辨識',
    '直書作文',
    '錯別字',
    '會考寫作級分',
    '評語',
    '眉批',
    '錯字訂正',
    'Gemini',
    '自備金鑰',
    '試用版',
    '國語文',
  ],
  audienceFit: {
    audiences: ['teacher'],
    schoolLevels: ['elementary'],
    teacherRoles: ['homeroom', 'subject'],
    painPoints: ['assessment', 'teacher-workload', 'language-learning'],
    priority: 74,
    reasons: {
      teacher:
        '全班作文拍照上傳後，AI 先照抄、再標錯字語病、給級分和評語；每一處修正都附原稿那一行讓你確認，最後印出含錯字訂正格的批改單。',
      homeroom:
        '導師批改全班作文時，可以讓 AI 先把錯字、語病和級分整理好，你只要逐條對照原稿決定採用或略過，評語也能依你調整的級分重寫。',
      subject:
        '國語科任老師帶好幾個班的作文，可以連續新增學生作文在背景排隊批改，再匯出全班成績表；錯字訂正格可以直接印給學生練習。',
    },
  },
  addedAt: new Date().toISOString(),
};

if (tools.some((t) => t.id === tool.id)) {
  console.error(`#${tool.id} 已存在，略過`);
  process.exit(1);
}
const insertIdx = tools.findIndex((t) => t.id > tool.id);
if (insertIdx === -1) tools.push(tool);
else tools.splice(insertIdx, 0, tool);
writeFileSync(p, JSON.stringify(tools, null, 2) + '\n');
console.log(`已新增 #${tool.id}：${tool.title}`);
