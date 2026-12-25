import { onCall, onRequest, HttpsError } from "firebase-functions/v2/https";
import { initializeApp } from "firebase-admin/app";
import { getFirestore, FieldValue } from "firebase-admin/firestore";

// 初始化 Firebase Admin
initializeApp();

// 排程備份功能（每日快照 + 還原）
export { dailySnapshot, restoreFromSnapshot } from "./dailySnapshot";

// 🆕 v3.6.36: Gemini Embedding 語意搜尋（給 #100 工具索引神器升級用）
// 語意搜尋使用獨立的 AKAI_SEARCH_GEMINI_API_KEY，不影響其他服務的金鑰。
export { embedQuery } from "./embedQuery";

// 🆕 v3.6.53: Anonymous Auth health check（防 Identity Toolkit anonymous provider 漂移被關）
// - verifyAnonAuthDaily：每天 02:00 (Asia/Taipei) 自動檢查 + 修復
// - verifyAnonAuthNow：admin onCall，手動觸發
export { verifyAnonAuthDaily, verifyAnonAuthNow } from "./verifyAnonAuth";

// 🆕 v3.6.67: 2026 AIFED 演講「現場提問」LINE Bot inbound webhook
// 觀眾掃 closing slide LINE OA QR → 加好友 → 傳訊息 → 寫 Firestore talkQuestions
// 簡報內 live-questions.html 用 onSnapshot 即時顯示
// 簽章驗證用的金鑰名稱為 TALK_LINE_CHANNEL_SECRET（設定方式見 lineTalkWebhook.ts 檔頭）
export { lineTalkWebhook } from "./lineTalkWebhook";

// 🆕 v3.6.69: 一次性修復 toolUsageStats 雙寫 doc 漂移（admin only callable）
// 把 tool_* 舊 doc 合進對應 ${toolId} 新 doc 再刪除 — 從 admin browser console 呼叫
// （runOnce HTTP 版已於 2026-05-29 跑完 99 個 doc 合併，立刻撤掉避免長期暴露）
export { migrateToolStatsMerge } from "./migrateToolStatsMerge";

// 🆕 v3.6.70: Schema 健檢 admin callable（給 AnalyticsDashboard 健檢區塊用）
export { healthCheckToolUsageStats } from "./healthCheckToolUsageStats";

// 🆕 v3.6.70: Schema 漂移即時告警 onWrite trigger（推 LINE 給管理員、24 小時 dedup）
export { monitorToolStatsSchema } from "./monitorToolStatsSchema";

// 🆕 v3.6.71: 每天 02:00 Asia/Taipei 自動跑健檢，errorCount > 0 即時推 LINE 告警
//   結果寫進 healthCheckRuns collection，給後台歷史趨勢圖用
export { runHealthCheckDaily } from "./runHealthCheckDaily";

// 🆕 v3.6.81: Google Chat Webhook 推送通知 Triggers (新使用者註冊 & 錯誤日誌)
// 🆕 v3.6.82: 許願池回饋 (onWishCreated) 與 工具評論 (onReviewCreated) 也從 LINE 遷移到 Google Chat
export { onUserCreated, onErrorLogCreated, onWishCreated, onReviewCreated, onEngagementEventCreated } from "./googleChatTriggers";

// 🆕 2026-11-17: 訪客總數跨過 10,000／20,000…時記下達成時間並推 Google Chat（只發一次）
export { onVisitorMilestone } from "./visitorMilestoneNotify";

// 公開分析事件經白名單驗證後由 Admin SDK 原子遞增；client 不再直寫統計集合。
export { recordPublicAnalytics } from "./recordPublicAnalytics";

// 評分聚合由伺服器重算，client 不再寫 toolRatings；既有評論通知維持獨立。
export { akai_syncToolRating } from "./syncToolRating";

// 老師自備金鑰工具（目前：#132 輔導紀錄小幫手）的匿名使用次數與錯誤代碼；不收姓名、內容、金鑰。
export { recordByokUsage, getByokUsage } from "./recordByokUsage";
export { byokDailyDigest } from "./byokDailyDigest";


/** 取得 Asia/Taipei 當日 YYYY-MM-DD（與 dailySnapshot 一致） */
function todayInTaipei(): string {
    const fmt = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Taipei",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    });
    return fmt.format(new Date());
}

/** 把任意 referrer URL 正規化成「來源類別」+「host」（給 toolClickEvents 統計用）*/
function classifyReferrer(rawReferrer: string | undefined | null): { category: string; host: string } {
    if (!rawReferrer || typeof rawReferrer !== "string") return { category: "direct", host: "" };
    let host = "";
    try {
        host = new URL(rawReferrer).hostname.toLowerCase();
    } catch {
        return { category: "direct", host: "" };
    }
    if (!host) return { category: "direct", host: "" };
    // 自己站內導流不算流量源
    if (host.includes("cagoooo.github.io")) return { category: "internal", host };
    if (host.includes("line.me") || host.includes("liff.line")) return { category: "line", host };
    if (host.includes("facebook.com") || host.includes("fb.com") || host.includes("m.facebook")) return { category: "facebook", host };
    if (host.includes("google.")) return { category: "google", host };
    if (host.includes("youtube.com") || host.includes("youtu.be")) return { category: "youtube", host };
    if (host.includes("instagram.com")) return { category: "instagram", host };
    if (host.includes("threads.net")) return { category: "threads", host };
    if (host.includes("twitter.com") || host.includes("x.com") || host.includes("t.co")) return { category: "twitter", host };
    if (host.includes("bing.com")) return { category: "bing", host };
    if (host.includes("yahoo.")) return { category: "yahoo", host };
    if (host.endsWith(".edu.tw") || host.includes("tyc.edu.tw")) return { category: "school", host };
    if (host.includes("notion.")) return { category: "notion", host };
    if (host.includes("padlet.com")) return { category: "padlet", host };
    return { category: "other", host };
}

/** rawRequest header 抓國別（Cloudflare / Fastly / GAE 三種）— 取不到回 "unknown" */
function detectCountry(rawReq: any): string {
    if (!rawReq?.headers) return "unknown";
    const h = rawReq.headers;
    const get = (k: string) => (typeof h[k] === "string" ? h[k] : Array.isArray(h[k]) ? h[k][0] : "");
    const c = get("cf-ipcountry") || get("x-appengine-country") || get("fastly-client-country") || get("x-country-code");
    return (c || "unknown").toUpperCase().slice(0, 2);
}

/**
 * 可呼叫的 Cloud Function：原子性地遞增工具點擊次數 + 寫 event log
 *
 * 寫入兩筆：
 *   1. toolUsageStats/{toolId}：totalClicks / dailyClicks / lastClickedAt（累計快取）
 *   2. toolClickEvents/{auto-id}：個別事件 含 referrer/device/country/sessionId/hour/dateKey
 *      （給後台流量解析切片用，dailySnapshot 自動裁切 90 天）
 *
 * 接受 request.data（皆 optional）：
 *   - toolId (required, 1-200)
 *   - referrer  (client 端 document.referrer)
 *   - device    ('mobile'|'tablet'|'desktop')
 *   - sessionId (client 端 localStorage 持久 UUID)
 */
/**
 * 內部 helper：把工具點擊寫進 Firestore（toolUsageStats + toolClickEvents）
 * 供 incrementToolClick (onCall) 與 beaconToolClick (onRequest HTTP) 共用
 */
async function recordToolClickInternal(opts: {
    toolId: number;
    rawReferrer: string;
    device: string;
    sessionId: string;
    rawRequest: any;
    source?: string; // 'callable' | 'beacon-cockpit' 等，附在 sessionId 區辨來源
    stageId?: string; // v3.6.70：cockpit 內 stage 細粒度（如 'micro-bit'、'canva-ai'）
}): Promise<{ success: boolean; toolId: number }> {
    const { toolId, rawReferrer, device: deviceRaw, sessionId: sidRaw, rawRequest, source, stageId: rawStageId } = opts;

    // sanitize stageId：只允許 alphanumeric + dash/underscore，長度 ≤ 32
    const stageId = (rawStageId && /^[a-zA-Z0-9_-]{1,32}$/.test(rawStageId)) ? rawStageId : null;

    const docRef = getFirestore().collection("toolUsageStats").doc(String(toolId));
    const today = todayInTaipei();
    const now = new Date();
    const hourTW = (now.getUTCHours() + 8) % 24;

    // 1. 累計 doc (toolUsageStats)：含 stageBreakdown.{stageId} +1（如有）
    const accumPayload: any = {
        totalClicks: FieldValue.increment(1),
        dailyClicks: { [today]: FieldValue.increment(1) },
        lastClickedAt: FieldValue.serverTimestamp(),
    };
    if (stageId) {
        accumPayload.stageBreakdown = { [stageId]: FieldValue.increment(1) };
    }
    const accumulatePromise = docRef.set(accumPayload, { merge: true });

    // 2. event log (toolClickEvents)
    const { category: referrer, host: referrerHost } = classifyReferrer(rawReferrer);
    const dRaw = String(deviceRaw || "").toLowerCase();
    const device: "mobile" | "tablet" | "desktop" =
        dRaw === "mobile" || dRaw === "tablet" || dRaw === "desktop" ? (dRaw as any) : "desktop";
    const baseSid = String(sidRaw || "").slice(0, 56) || "anon";
    const sessionId = source ? `${source}:${baseSid}`.slice(0, 64) : baseSid;
    const country = detectCountry(rawRequest);

    const eventPromise = getFirestore()
        .collection("toolClickEvents")
        .add({
            toolId,
            dateKey: today,
            hour: hourTW,
            timestamp: FieldValue.serverTimestamp(),
            referrer,
            referrerHost: referrerHost.slice(0, 100),
            device,
            country,
            sessionId,
            ...(stageId ? { stageId } : {}),
        });

    await accumulatePromise;
    eventPromise.catch((err) => console.warn("[toolClickEvents] write failed:", err));

    return { success: true, toolId };
}

export const incrementToolClick = onCall(
    {
        region: "asia-east1", // 與 embedQuery 對齊；台灣 latency 最低
        memory: "256MiB",
        maxInstances: 10,
    },
    async (request) => {
    const toolId = request.data?.toolId;

    if (typeof toolId !== "number" || !Number.isInteger(toolId) || toolId < 1 || toolId > 200) {
        throw new HttpsError(
            "invalid-argument",
            "toolId must be an integer between 1 and 200."
        );
    }

    return await recordToolClickInternal({
        toolId,
        rawReferrer: request.data?.referrer || "",
        device: String(request.data?.device || ""),
        sessionId: String(request.data?.sessionId || ""),
        rawRequest: request.rawRequest,
    });
    }
);

/**
 * beaconToolClick — HTTP onRequest 版本，供外部站點（例如 cockpit）用
 * `new Image().src` 像素 beacon 即可呼叫，零 CORS 問題、不需 preflight
 *
 * GET /beaconToolClick?toolId=81&referrer=...&device=mobile&sessionId=...
 * → 204 No Content（成功） / 400 invalid toolId / 500 internal error
 *
 * 防 abuse：建議呼叫端用 sessionStorage 去重（同分頁不重複呼叫）；
 * 後端不再額外節流 — 同一 sessionId 仍會記到 toolClickEvents 供後台分析。
 */
export const beaconToolClick = onRequest(
    {
        region: "asia-east1",
        memory: "256MiB",
        maxInstances: 10,
        cors: true, // 開放所有來源；只能 +1 totalClicks 沒敏感資料
    },
    async (req, res) => {
        const toolIdRaw = req.query.toolId ?? (req.body as any)?.toolId;
        const toolId = Number(toolIdRaw);
        if (!Number.isInteger(toolId) || toolId < 1 || toolId > 200) {
            res.status(400).send("invalid toolId");
            return;
        }
        try {
            await recordToolClickInternal({
                toolId,
                rawReferrer:
                    String(req.query.referrer || (req.body as any)?.referrer || "") ||
                    (req.get("referer") || ""),
                device: String(req.query.device || (req.body as any)?.device || "desktop"),
                sessionId: String(req.query.sessionId || (req.body as any)?.sessionId || ""),
                rawRequest: req,
                source: "beacon",
                stageId: String(req.query.stageId || (req.body as any)?.stageId || "") || undefined,
            });
            // 204 No Content — beacon 不關心回應內容
            res.status(204).send();
        } catch (err: any) {
            console.error("beaconToolClick failed:", err);
            res.status(500).send("internal error");
        }
    }
);

/**
 * getToolFlowAnalysis — 後台流量解析（admin only）
 *
 * 輸入：{ toolId, fromDate: 'YYYY-MM-DD', toDate: 'YYYY-MM-DD' }（皆 Asia/Taipei 日曆日）
 * 回傳：{
 *   totalEvents, uniqueSessions,
 *   hourDist: { 0-23: count },         24 小時時段分布
 *   referrerDist: { line: N, ... },    流量來源
 *   deviceDist:   { mobile: N, ... },  裝置
 *   countryDist:  { TW: N, ... }       國別
 * }
 */
export const getToolFlowAnalysis = onCall(
    {
        region: "asia-east1",
        memory: "512MiB",
        maxInstances: 3,
    },
    async (request) => {
        // admin only
        if (!request.auth?.token?.admin) {
            throw new HttpsError("permission-denied", "admin only");
        }
        const toolId = Number(request.data?.toolId);
        const fromDate = String(request.data?.fromDate || "");
        const toDate = String(request.data?.toDate || "");
        if (!Number.isInteger(toolId) || toolId < 1 || toolId > 200) {
            throw new HttpsError("invalid-argument", "toolId out of range");
        }
        if (!/^\d{4}-\d{2}-\d{2}$/.test(fromDate) || !/^\d{4}-\d{2}-\d{2}$/.test(toDate)) {
            throw new HttpsError("invalid-argument", "date must be YYYY-MM-DD");
        }

        let snap;
        try {
            snap = await getFirestore()
                .collection("toolClickEvents")
                .where("toolId", "==", toolId)
                .where("dateKey", ">=", fromDate)
                .where("dateKey", "<=", toDate)
                .get();
        } catch (err: any) {
            // Firestore needs-index error 包成 failed-precondition + 友善訊息
            const msg = String(err?.message || err);
            if (err?.code === 9 || /requires an index/i.test(msg)) {
                throw new HttpsError(
                    "failed-precondition",
                    "Firestore 索引建置中（toolClickEvents/toolId+dateKey），通常 1-5 分鐘可用，請稍後再試"
                );
            }
            throw new HttpsError("internal", `query failed: ${msg.slice(0, 200)}`);
        }

        const hourDist: Record<string, number> = {};
        const referrerDist: Record<string, number> = {};
        const deviceDist: Record<string, number> = {};
        const countryDist: Record<string, number> = {};
        const sessionSet = new Set<string>();
        for (let h = 0; h < 24; h++) hourDist[String(h)] = 0;

        snap.forEach((d) => {
            const e = d.data();
            const hour = typeof e.hour === "number" ? e.hour : 0;
            hourDist[String(hour)] = (hourDist[String(hour)] || 0) + 1;
            const ref = String(e.referrer || "direct");
            referrerDist[ref] = (referrerDist[ref] || 0) + 1;
            const dev = String(e.device || "desktop");
            deviceDist[dev] = (deviceDist[dev] || 0) + 1;
            const c = String(e.country || "unknown");
            countryDist[c] = (countryDist[c] || 0) + 1;
            if (e.sessionId && e.sessionId !== "anon") sessionSet.add(String(e.sessionId));
        });

        return {
            toolId,
            fromDate,
            toDate,
            totalEvents: snap.size,
            uniqueSessions: sessionSet.size,
            hourDist,
            referrerDist,
            deviceDist,
            countryDist,
        };
    }
);
