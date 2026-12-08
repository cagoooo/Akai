// 新增工具 #152：數學 × 活魚大作戰（只寫 server/data/tools.json，client 由 sync-tools-json 產生）
import { readFileSync, writeFileSync } from 'node:fs';

const path = 'server/data/tools.json';
const raw = readFileSync(path, 'utf-8');
const tools = JSON.parse(raw);

const tool = {
  id: 152,
  title: '數學 × 活魚大作戰｜夜市撈金魚 3D 心算遊戲',
  description:
    '看到算式，撈起寫著正確答案的那條魚！夜市撈金魚版的 3D 心算遊戲：低中高年級題型自由勾選，可單人挑戰電腦對手或雙人雙池對戰，老師能用 QR Code 派題，賽後列出本局錯題。免安裝、免登入。',
  detailedDescription: `《數學 × 活魚大作戰》把石門夜市的撈金魚攤位做成 3D 數學遊戲：上方招牌出算式，用紙網撈起頭上標著正確答案的金魚。打開網址就能玩，不用安裝、不用登入。

## 玩法

- **單人挑戰電腦對手**：三種強度，滑鼠或觸控直接點魚，也能用鍵盤操作。
- **雙人雙池對戰**：兩人各有一座魚池，可選「各自衝分」或「同題搶答」；每達 4 連擊會讓對手的魚加速游 4 秒。直拿平板或手機時改成上下雙池，按「面對面」可把上方畫面轉 180 度。
- **衝刺與道具**：開局 3、2、1 倒數，最後 10 秒得分 1.5 倍；黃金活魚分數更高，道具魚能修補紙網或讓魚群減速。撈錯只扣紙網耐力，不會被淘汰。
- **四位角色**：小鱻魚隊長、夜市阿公、神算小狐、招財機甲貓，各有不同的被動能力（例如阿公的紙網多一格耐力）。

## 出題

低、中、高年級一鍵預設，也能自己勾選加、減、乘、除、九九乘法表指定段數、簡易方程（方框或 x），調整數字上限和對戰時間。

## 老師派題與課後複習

- **派題連結與 QR Code**：選好題型後投影 QR Code，學生掃描就套用同一組設定。
- **學習診斷卡**：結算畫面顯示正確率、平均思考秒數、本局撈錯的題目與正解，可針對最弱的題型再玩一局。

## 排行榜與隱私

英雄榜是所有玩家共用的公開排行榜，按「送出上榜」才會登記；姓名在寫入前先遮罩，仍建議學生填暱稱。遊戲**不呼叫任何 AI 模型**，「AI 對手」是程式寫好的電腦角色。`,
  url: 'https://cagoooo.github.io/math-fish/',
  icon: 'Calculator',
  category: 'games',
  previewUrl: '/previews/tool_152.webp',
  ogPreviewUrl: '/previews/og/tool_152.webp',
  tags: ['心算', '九九乘法', '四則運算', '數學遊戲', '撈金魚', '雙人對戰', 'QR Code 派題', '錯題複習', '3D 遊戲', '免登入', '國小數學'],
  audienceFit: {
    audiences: ['teacher', 'student'],
    schoolLevels: ['elementary'],
    teacherRoles: ['homeroom', 'subject'],
    painPoints: ['student-practice', 'classroom-management', 'assessment', 'creative-learning'],
    priority: 82,
    reasons: {
      teacher:
        '想讓心算練習不只是寫考卷時可以用：勾好題型後投影 QR Code，學生掃描就練同一組設定，結算畫面會列出撈錯的題目與正解，方便知道要再練哪一種。免安裝、免登入。',
      student:
        '看到算式就用紙網撈起正確答案的魚，最後 10 秒分數變 1.5 倍；可以一個人挑戰電腦對手，也能和同學一人一池比賽，玩完看自己哪一題撈錯了。',
      homeroom:
        '早自習或課間可以投影一局當暖身，也能讓兩個孩子用一台平板對戰；撈錯只扣紙網耐力不會淘汰，程度不同的孩子都能玩完整局。',
      subject:
        '數學課可依進度只勾 7、8 的乘法或簡易方程，當單元結束的練習；賽後診斷卡指出最常錯的題型，可以馬上針對它再玩一局。',
    },
  },
  addedAt: new Date().toISOString(),
};

if (tools.some((t) => t.id === tool.id)) throw new Error(`#${tool.id} 已存在`);
const at = tools.findIndex((t) => t.id > tool.id);
if (at === -1) tools.push(tool);
else tools.splice(at, 0, tool);

let out = JSON.stringify(tools, null, 2);
if (raw.endsWith('\n')) out += '\n';
if (raw.includes('\r\n')) out = out.replace(/\n/g, '\r\n');
writeFileSync(path, out);
console.log(`已新增 #${tool.id}`);
