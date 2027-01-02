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
  61, // [主推] 英打打字超互動遊戲
  9, // [主推] 超級瑪莉歐冒險
  162, // [fallback] 臺灣台語字音字形訓練平台（國小・國中語文競賽）
  161, // [fallback] 臺灣客語字音字形訓練平台（國小・國中語文競賽）
  160, // [fallback] Chrome 商店上架避雷 Skill｜讓 AI Agent 帶老師從零過審
  159, // [fallback] 國語字音字形訓練平台（國小・國中語文競賽）
  158, // [fallback] 三天，一個聖誕｜石門國小 2026 聖誕節成果網站
  157, // [fallback] 兩校交流 3D 互動簡報｜AI 行政減量開源範本
];

/** 自動產生：2027-01-02T06:55:36.104Z */
