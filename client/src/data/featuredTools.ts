/**
 * Featured Tools — 用於 OG heatmap 與首頁焦點推薦
 *
 * ✨ 此檔由 `scripts/sync-featured-from-firestore.mjs` 自動同步：
 *    讀 Firestore toolUsageStats 取 totalClicks top 5 → 寫入主推位；
 *    不足或 fallback 用 tools.json 最後新增的工具補。
 *
 * ⚠️ 不要手動編輯 — 下次 sync 會覆蓋。
 *    需要強推某工具：在 sync 腳本加 forcedIds，或直接調整 Firestore stats。
 *
 * 更新時機：
 *   - 本地：`npm run sync:featured`
 *   - CI：deploy workflow 在有 FIREBASE_SERVICE_ACCOUNT secret 時自動跑
 *
 * 順序代表展示優先級（左上→右上→左下→右下，前 4 進 OG heatmap）。
 */
export const FEATURED_TOOL_IDS: number[] = [
  10, // [主推] 班級小管家
  81, // [主推] 國小資訊科技教學駕駛艙入口網
  46, // [主推] 禮堂&專科教室&IPAD平板車預約系統
  9, // [主推] 超級瑪莉歐冒險
  14, // [主推] 點亮詩意~『早安長輩圖產生器』
  151, // [fallback] 把「領域共備GO」SKILLS 技能包裝進 Gemini｜社群會議紀錄・Word／PDF 報告
  150, // [fallback] 教師備課技能包｜把教案規劃流程帶進 Gemini
  149, // [fallback] 把「教師回覆小幫手」SKILLS 技能包裝進 Gemini｜親師溝通・家長回覆
  148, // [fallback] 把「點亮詩意」SKILLS 技能包裝進 Gemini｜照片寫詩・早安長輩圖
  147, // [fallback] 生字學習站｜筆順動畫＋描寫偵測＋田字格練習卷
  146, // [fallback] AI 作文批閱助教（試用版）｜手寫直書作文拍照批改
];

/** 自動產生：2026-12-04T05:35:49.371Z */
