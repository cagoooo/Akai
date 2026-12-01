// 新增工具 #144：石門國小競賽榮譽榜（2026-12-01）
// 只寫 server/data/tools.json（單一來源），client 端由 sync-tools-json 產生
import { readFileSync, writeFileSync } from 'node:fs';

const p = 'server/data/tools.json';
const tools = JSON.parse(readFileSync(p, 'utf-8'));

const tool = {
  id: 144,
  title: '石門國小競賽榮譽榜｜得獎名單線上公告',
  description:
    '把校內競賽的得獎名單做成牛皮紙書卷風的公告網站：依國語文、本土語文、英語文分區，選班級就看到班上得獎的孩子；學生姓名中間字以「○」表示，手機、平板、教室大螢幕都好閱讀。',
  detailedDescription: `「石門國小競賽榮譽榜」是桃園市龍潭區石門國民小學的競賽成績公告網站。第一場放上的是 115 學年度校內語文競賽，截至 2026-12-01 已公布 14 個項目、89 人次得獎，涵蓋二到六年級。

## 網站裡有什麼

- **公告欄**：每一場競賽是一張「展卷閱覽」的公告卡，標出公告日期、已公布項目數與得獎人次，最新一則會掛上「最新」標籤。
- **分區看名單**：國語文（硬筆字、朗讀、演說等）、本土語文（臺灣台語、客語朗讀）、英語文（朗讀、說故事）分開排，名次寫成第一名、第二名、第三名或特優、優等。
- **依班級查看**：下拉選自己的班級，只留下班上得獎的孩子，適合投影到教室大螢幕一起拍拍手。
- **成績整理中**：還沒比賽或成績還沒確認的項目，會集中列在「成績整理中」，家長和孩子知道之後還會補上。
- **圓滿落幕**：整場競賽全部公告完畢後，公告會換上「圓滿落幕」印章與感謝語。
- **有新成績會提醒**：網站是 PWA，已經開著的人在名單更新後，畫面下方會出現「榮譽榜有新版本」提示，按一下就換成最新成績。

## 隱私怎麼保護

- 學生姓名一律去識別化：三個字以上的名字保留頭尾、中間字改成「○」；兩個字的名字末字改成「○」。
- 去識別化在轉檔當下就完成，原始成績 Excel（含全名）不放進網站的程式庫。
- 每次部署前會自動檢查：只要有一筆姓名沒遮，或名次是空白，就停止部署。

## 給學校行政的做法

成績由教學組提供的 Excel（每個項目一段「班級／姓名／名次」）轉成網站資料，再推上 GitHub Pages 自動部署；人工更正（班級、姓名、名次打錯）另外寫在更正檔，不必改原始 Excel。網站本身不呼叫 AI 模型，也不需要登入。轉檔腳本與網站程式碼公開在 GitHub，其他學校可以參考這套「Excel → 去識別化 → 公告網站」的流程，但要換成自己學校的資料與名稱。`,
  url: 'https://cagoooo.github.io/smes-contest-results/',
  icon: 'Trophy',
  category: 'communication',
  previewUrl: '/previews/tool_144.webp',
  ogPreviewUrl: '/previews/og/tool_144.webp',
  tags: [
    '競賽成績',
    '得獎名單',
    '語文競賽',
    '榮譽榜',
    '成績公告',
    '姓名去識別化',
    '依班級查看',
    '親師溝通',
    'PWA',
    'GitHub Pages',
  ],
  audienceFit: {
    audiences: ['teacher', 'student'],
    schoolLevels: ['elementary'],
    teacherRoles: ['homeroom', 'subject', 'admin'],
    painPoints: ['event-management', 'communication', 'administration', 'classroom-management'],
    priority: 66,
    reasons: {
      teacher:
        '競賽成績不用再印一張張公告貼走廊：得獎名單整理成網站，分國語文、本土語文、英語文，選班級就看到班上得獎的孩子，學生姓名已經去識別化，可以放心轉給家長。',
      student:
        '比完語文競賽想知道成績？打開榮譽榜選自己的班級，就能看到班上有誰得獎、拿到第幾名；還沒公布的項目會列在「成績整理中」。',
      homeroom:
        '導師可以把榮譽榜投影到教室大螢幕，選自己的班級，全班一起為得獎的同學拍拍手；網址也能直接轉到班級家長群組。',
      subject:
        '指導語文競賽的老師可以一次看到自己指導項目的全部名次，朗讀、演說、說故事、硬筆字分開排，不必等紙本公告。',
      admin:
        '教學組或資訊組要公告競賽成績時，可以參考這套做法：成績 Excel 轉成網站資料時自動去識別化，部署前再檢查一次姓名和名次，避免全名或空白名次被公開；成績分批出爐也能分次更新。',
      academic:
        '教務處辦校內語文競賽，成績分好幾天出爐時，可以一項一項補上網站，還沒比的項目列在「成績整理中」，全部公告後換成「圓滿落幕」。',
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
writeFileSync(p, JSON.stringify(tools, null, 2) + '\n', 'utf-8');
console.log(`已新增 #${tool.id}：${tool.title}`);
