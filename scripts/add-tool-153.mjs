#!/usr/bin/env node
/** 一次性：新增工具 #153「走讀魚鄉」到 server/data/tools.json（單一來源；client 由 sync-tools-json 產生） */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const P = resolve(ROOT, 'server', 'data', 'tools.json');

const NEW_TOOL = {
  id: 153,
  title: '走讀魚鄉｜水與文化的 3D 紙雕走讀世界',
  description:
    '把桃園龍潭石門水庫周邊做成一座立體紙雕繪本：跟著黃帽小同學走六條年級路線、33 個景點立牌讀介紹，走到水邊還會搭上小船或 SUP。再用「閱讀闖關」找文章證據，一、二年級有注音。免安裝、免登入。',
  detailedDescription:
    '《走讀魚鄉》是石門國小「水與文化」走讀課程的線上版：把學校周邊做成一座用紙片立起來的 3D 紙雕世界，打開網址就能逛，不用安裝、不用登入。\n\n## 走讀路線\n\n- 開場先選「我是幾年級」，一到六年級各有一條路線（趣讀、悅讀、細讀、漫讀、好讀、品讀），共 33 個景點，例如活魚街、客家文化館、石門大壩、石門水庫環境教育館、三坑老街。\n- 路線上有黃帽小同學帶路，走近景點，紙雕立牌會像立體繪本一樣立起來；點立牌讀介紹，完成就能蓋章。\n- 水庫路段會改搭小船、竹筏、SUP 或香蕉船，不會讓小人走在水面上。\n- 也能選「自由逛逛」，旋轉、縮放整個紙雕世界，點任何一個立牌看介紹；另有真實地圖與 Google 地圖街景、導航連結（位置標「約略」者為推估）。\n\n## 閱讀闖關\n\n- 低、中、高三個年段，各 3 組題組，共 31 題；先讀景點短文再作答，每一關要先蓋章才會打開。\n- 答錯時不直接公布答案，只提示「回到哪一站、找哪幾個字」，第二次才用螢光筆標出線索句，練習在文章裡找證據。\n- 三關完成後寫下最想推薦的景點與原因，可領「活魚社區走讀小達人」證書；證書上的 QR Code 可核對真偽，只顯示年段、日期和遮罩過的姓名。\n\n## 給低年級與課堂\n\n- 一、二年級的說明卡和闖關預設顯示課本式注音，可隨時開關；低年段題目另有預先錄好的語音朗讀。\n- 網址加 `?quizopen` 可讓關卡全開，方便老師上課示範；也提供可列印的現場蓋章海報，貼在現場，學生用平板相機掃 QR Code 就蓋章並打開介紹。\n- 闖關進度可用班級座號登入，換一台平板也能接著玩；老師端可在學校的試算表看到每位學生的作答過程（哪一題花多久、有沒有回頭讀文章）。\n\n## 技術與說明\n\n純靜態網頁，用 Three.js 在瀏覽器裡畫出紙雕立牌，地圖用 OpenStreetMap。網站**不呼叫任何 AI 模型**，語音是事先錄好的音檔。景點與題目以石門國小周邊的在地內容為主；外校老師可把「路線＋立牌＋闖關＋證書」的結構當成設計自己家鄉課的範例。',
  url: 'https://cagoooo.github.io/PaperWorld/',
  icon: 'Map',
  category: 'interactive',
  previewUrl: '/previews/tool_153.webp',
  ogPreviewUrl: '/previews/og/tool_153.webp',
  tags: [
    '走讀課程', '在地文化', '石門水庫', '3D 紙雕', '閱讀闖關', '閱讀理解', '注音模式',
    '社會領域', '鄉土教育', '校外教學', '免登入', '國小',
  ],
  audienceFit: {
    audiences: ['teacher', 'student'],
    schoolLevels: ['elementary'],
    teacherRoles: ['homeroom', 'subject'],
    painPoints: ['creative-learning', 'student-practice', 'classroom-management', 'resource-discovery'],
    priority: 78,
    reasons: {
      teacher:
        '想帶孩子認識家鄉又怕校外走讀準備繁重時可以用：課前讓全班先在紙雕世界逛一遍，現場再用 QR 蓋章海報走讀；課後的閱讀闖關練習在文章裡找證據，答錯只給線索不給答案。免安裝、免登入。',
      student:
        '跟著黃帽小同學在紙雕立體書裡散步，走近景點立牌就立起來，點開讀介紹、蓋章；水邊還會搭小船或 SUP。讀完短文再闖關，集滿章就能領小達人證書。一、二年級有注音。',
      homeroom:
        '一到六年級各有一條路線，低年級注音、有語音；校外走讀前可投影導覽，走讀後用闖關檢查孩子有沒有讀懂，換平板也能接續進度。',
      subject:
        '社會、國語或本土語課要認識家鄉水文化時，可只挑一條路線或一個題組當單元活動；題目都要回文章找證據，適合練習閱讀策略。',
    },
  },
  addedAt: new Date().toISOString(),
};

const tools = JSON.parse(readFileSync(P, 'utf-8'));
if (tools.some((t) => t.id === 153)) throw new Error('ID 153 已存在');
const i = tools.findIndex((t) => t.id > 153);
if (i === -1) tools.push(NEW_TOOL); else tools.splice(i, 0, NEW_TOOL);
writeFileSync(P, JSON.stringify(tools, null, 2) + '\n', 'utf-8');
console.log('已新增 #153，總數', tools.length);
