/**
 * 六大專題工具箱與學期工作箱（雙胞胎頁尾共用：Bulletin UI + Classic UI）
 * 路徑皆以 Akai base 相對路徑表示並維持結尾斜線，對齊 canonical 與 sitemap.xml。
 */
export interface TopicHubLink {
  path: string;
  emoji: string;
  label: string;
  desc: string;
}

export const TOPIC_HUB_LINKS: readonly TopicHubLink[] = [
  {
    path: 'school-admin/',
    emoji: '🏫',
    label: '學校行政減量',
    desc: '公文、教育雲、名單校對、本土語、動支單、課程計畫與校網 AA',
  },
  {
    path: 'classroom-management/',
    emoji: '📚',
    label: '班級經營溝通',
    desc: '班級小管家、32合1教室小幫手、親師回覆、評語與照片打碼',
  },
  {
    path: 'math-science/',
    emoji: '🔬',
    label: '數理自然跨領域',
    desc: '九九乘法心算、萌獸數學、走讀魚鄉 3D、能源知識王與 SDGs',
  },
  {
    path: 'language-contest/',
    emoji: '📝',
    label: '語文競賽練習',
    desc: '國語・客語・台語字音字形、國語演說、生字筆順田字格與成語',
  },
  {
    path: 'ai-skills/',
    emoji: '🤖',
    label: 'AI 備課 Skills',
    desc: 'Meta Muse 80 情境與 7 套一鍵分享加入的 Gemini 技能（免下載免上傳）',
  },
  {
    path: 'typing-games/',
    emoji: '⌨️',
    label: '國小打字遊戲',
    desc: 'ㄅㄆㄇ 注音大挑戰、英打指法、中打 Pro 與資訊課駕駛艙',
  },
  {
    path: 'year/',
    emoji: '📅',
    label: '教師全年工具箱',
    desc: '從開學備課、段考到期末評語的一整年工具整理',
  },
  {
    path: 'term-end/',
    emoji: '🗂️',
    label: '教師期末工作箱',
    desc: '成績單評語、考卷校正、輔導紀錄與交接清單',
  },
] as const;
