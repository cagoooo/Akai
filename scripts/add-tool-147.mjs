// 新增工具 #147：生字學習站｜筆順描寫＋田字格練習卷（2026-12-03）
// 只寫 server/data/tools.json（單一來源），client 端由 sync-tools-json 產生
import { readFileSync, writeFileSync } from 'node:fs';

const p = 'server/data/tools.json';
const tools = JSON.parse(readFileSync(p, 'utf-8'));

const tool = {
  id: 147,
  title: '生字學習站｜筆順動畫＋描寫偵測＋田字格練習卷',
  description:
    '老師貼上這一課的生字，就有筆順動畫、用手指描寫的筆順偵測，還能一鍵印出附筆順分解的田字格練習卷。康軒、南一、翰林都能用，不用登入。',
  detailedDescription: `「生字學習站」把國小國語課的生字練習做成一個網頁：老師把這一課的生字貼上，學生就能看筆順動畫、在格子裡描寫，老師也能一鍵印出田字格練習卷。

## 四個分頁

- **筆順動畫**：整個字自動播放，也可以「一筆一筆看」；旁邊附筆順分解小格，正在寫的那一筆用紅色標出，部首也會另外上色。
- **描寫練習**：學生用手指、觸控筆或滑鼠在田字格裡寫，筆順寫錯會當場提醒，連錯 3 次出現提示；全部寫對的字會得到一顆星星。可以切換要不要顯示淺色描紅底。
- **查字**：一鍵連到教育部國語辭典查讀音、部首和造詞，也連到教育部筆順學習網對照標準筆順。
- **練習卷**：每個字一格黑色範字，接著是幾格描紅、幾格空白，格數自己調；格子可選田字格、米字格或方格，大小有 16、18、21 公釐三種，卷頭可加班級、座號、姓名欄。用瀏覽器列印或另存 PDF。

## 各版本課本都能用

網站不附出版社的生字表，由老師自己貼上這一課的生字，所以康軒、南一、翰林或自訂清單都能用。輸入時可以填版本、年級學期、課次和課名，存成清單留在這台電腦；按「複製分享連結」就能貼到 LINE 或 Classroom，學生點開就是這一課的字。

## 筆順資料的限制

筆順動畫和描寫判斷用的是開放資料 Hanzi Writer（Make Me a Hanzi），少數字的筆順和教育部標準不同。網站上方有提醒，教學請以教育部筆順學習網為準；發現不同可以在「查字」分頁按「回報筆順」。

## 隱私

不用登入，生字清單和練習星星只存在使用者自己的瀏覽器，不收集任何資料。`,
  url: 'https://cagoooo.github.io/hanzi-practice/',
  icon: 'Feather',
  category: 'language',
  previewUrl: '/previews/tool_147.webp',
  ogPreviewUrl: '/previews/og/tool_147.webp',
  tags: [
    '生字',
    '筆順',
    '筆順動畫',
    '描紅',
    '田字格',
    '練習卷',
    '國字練習',
    '國語',
    '康軒',
    '南一',
    '翰林',
    '列印',
  ],
  audienceFit: {
    audiences: ['teacher', 'student'],
    schoolLevels: ['elementary'],
    teacherRoles: ['homeroom', 'subject'],
    painPoints: ['language-learning', 'student-practice', 'teacher-workload', 'lesson-planning'],
    priority: 78,
    reasons: {
      teacher:
        '把這一課的生字貼上，就有筆順動畫可以投影示範，學生能用平板描寫練筆順，還能一鍵印出附筆順分解的田字格練習卷，不用再自己排版。',
      student:
        '看著筆順動畫一筆一筆學，再用手指在田字格裡寫寫看；寫錯筆順會提醒你，全部寫對就能得到一顆星星。',
      homeroom:
        '導師教國語生字時，可以先投影筆順動畫，再讓學生用平板描寫，回家功課直接印田字格練習卷；分享連結貼到 LINE，家長也能陪孩子複習。',
      subject:
        '國語科任或補救教學老師可以依各班的課本版本貼上生字，存成清單重複使用，練習卷的格子大小和描紅格數都能依學生程度調整。',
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
