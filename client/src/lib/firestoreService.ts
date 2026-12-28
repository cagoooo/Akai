import type { VisitAttribution } from './visitAttribution';
// Firestore 資料庫服務層
import { createSecureRandomId } from './randomId';
import { db, isFirebaseAvailable, waitForAppCheck } from './firebase';
import { shouldReportErrorToFirestore } from './errorReporting';
import { classifyTrackFailure, reportTrackFailure, watchPageHidden } from './toolTrackFailure';
import {
    doc,
    getDoc,
    setDoc,
    collection,
    getDocs,
    query,
    orderBy,
    limit,
    serverTimestamp,
    Timestamp,
    Firestore
} from 'firebase/firestore';

// ==================== 類型定義 ====================

export interface VisitorStats {
    totalVisits: number;
    dailyVisits: Record<string, number>;
    lastVisitAt: Timestamp | null;
    milestonesReachedAt?: Record<string, unknown>;
}

export interface ToolStats {
    source?: 'local' | 'cloud';
    toolId: number;
    totalClicks: number;
    lastUsedAt: Timestamp | null;
    categoryClicks: Record<string, number>;
}

// ==================== 訪客統計 ====================

const VISITOR_STATS_DOC = 'global';
const VISITOR_STATS_COLLECTION = 'visitorStats';

/**
 * 取得訪客統計資料
 */
export async function getVisitorStats(): Promise<VisitorStats> {
    // 如果 Firebase 不可用，返回預設值
    if (!isFirebaseAvailable() || !db) {
        console.warn('Firebase 不可用，使用本地訪客統計');
        return {
            totalVisits: parseInt(localStorage.getItem('localVisitorCount') || '0'),
            dailyVisits: {},
            lastVisitAt: null
        };
    }

    try {
        const docRef = doc(db as Firestore, VISITOR_STATS_COLLECTION, VISITOR_STATS_DOC);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            return docSnap.data() as VisitorStats;
        }

        // 如果不存在，建立初始資料
        const initialStats: VisitorStats = {
            totalVisits: 0,
            dailyVisits: {},
            lastVisitAt: null
        };

        return initialStats;
    } catch (error) {
        console.error('取得訪客統計失敗:', error);
        // 返回預設值
        return {
            totalVisits: parseInt(localStorage.getItem('localVisitorCount') || '0'),
            dailyVisits: {},
            lastVisitAt: null
        };
    }
}

/**
 * 增加訪客計數
 */
export async function incrementVisitorCount(attribution?: VisitAttribution): Promise<VisitorStats> {
    // 如果 Firebase 不可用，使用本地計數
    if (!isFirebaseAvailable() || !db) {
        const localCount = parseInt(localStorage.getItem('localVisitorCount') || '0') + 1;
        localStorage.setItem('localVisitorCount', localCount.toString());
        return {
            totalVisits: localCount,
            dailyVisits: {},
            lastVisitAt: null
        };
    }

    try {
        const { invokePublicAnalytics } = await import('@/lib/publicAnalyticsService');
        if (!await invokePublicAnalytics({ kind: 'visitorCount', ...(attribution && { attribution }) })) return getVisitorStats();

        // 回傳樂觀值（呼叫端顯示一律走 onSnapshot，此值僅供 fallback）
        return {
            totalVisits: parseInt(localStorage.getItem('totalVisits') || '0', 10) + 1,
            dailyVisits: {},
            lastVisitAt: Timestamp.now()
        };
    } catch (error) {
        // 請求沒送完（小寫 internal，例如 LINE 內建瀏覽器切頁或關閉）：只少記一次造訪，改用本地備份，不送告警
        // （JAVASCRIPT-REACT-V：2026-10-10 起 6 次／5 位訪客，多為 iPhone LINE；同時段後端無錯誤）；後端真的回錯照常回報
        // SDK 計時器到點的小寫 deadline-exceeded 同理（JAVASCRIPT-REACT-2E：iPhone 開工具分頁後切回才報錯）
        if (classifyTrackFailure(error) === 'network') {
            console.info('增加訪客計數這次沒送出（連線中斷），改用本地計數:', error);
        } else {
            console.error('增加訪客計數失敗:', error);
        }
        // 使用本地備份
        const localCount = parseInt(localStorage.getItem('localVisitorCount') || '0') + 1;
        localStorage.setItem('localVisitorCount', localCount.toString());
        return {
            totalVisits: localCount,
            dailyVisits: {},
            lastVisitAt: null
        };
    }
}

// ==================== 工具使用統計 ====================

const TOOL_STATS_COLLECTION = 'toolUsageStats';

// ── client-side context helpers（提供 sessionId / device 給 Cloud Function event log）─
const SESSION_ID_KEY = 'akai_session_id_v1';
const SESSION_TS_KEY = 'akai_session_id_ts';
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 天滾動 session

function getOrCreateSessionId(): string {
    try {
        const existing = localStorage.getItem(SESSION_ID_KEY);
        const tsRaw = localStorage.getItem(SESSION_TS_KEY);
        const ts = tsRaw ? Number(tsRaw) : 0;
        if (existing && ts && Date.now() - ts < SESSION_TTL_MS) {
            return existing;
        }
        const id = createSecureRandomId();
        if (!id) {
            console.warn('無法產生安全會話識別碼，工具統計使用非唯一匿名標記。');
            return 'anon';
        }
        localStorage.setItem(SESSION_ID_KEY, id);
        localStorage.setItem(SESSION_TS_KEY, String(Date.now()));
        return id;
    } catch {
        return 'anon';
    }
}

function detectDevice(): 'mobile' | 'tablet' | 'desktop' {
    if (typeof navigator === 'undefined') return 'desktop';
    const ua = navigator.userAgent || '';
    if (/iPad|Tablet|Nexus 7|Nexus 9|Kindle|PlayBook/i.test(ua)) return 'tablet';
    if (/Mobi|Android.*Mobile|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua)) return 'mobile';
    return 'desktop';
}

/**
 * 追蹤工具使用（v3.6.49+ 改走 Cloud Function 主管道，順便寫 toolClickEvents）
 *
 * 主管道：incrementToolClick callable（後端原子寫 totalClicks + dailyClicks + event log）
 * fallback：Firebase 不可用 / callable 失敗時 → 本地 localStorage 計數
 */
export async function trackToolUsage(toolId: number): Promise<ToolStats> {
    // 收集 client-side context
    const context = {
        toolId,
        referrer: typeof document !== 'undefined' ? (document.referrer || '') : '',
        device: detectDevice(),
        sessionId: getOrCreateSessionId(),
    };

    // 主管道：call Cloud Function
    if (isFirebaseAvailable() && db) {
        // 記錄呼叫期間分頁是否曾被切到背景（手機按「立即使用」會先開新分頁），失敗時用來分辨原因
        const visibility = watchPageHidden();
        try {
            const { getFunctions, httpsCallable } = await import('firebase/functions');
            // App Check 延後初始化；等就緒再送，callable 才帶得上 token
            if (!await waitForAppCheck()) throw new Error('App Check 尚未通過，使用本機工具計數');
            const functions = getFunctions(undefined, 'asia-east1');
            const callable = httpsCallable<typeof context, { success: boolean; toolId: number }>(
                functions,
                'incrementToolClick'
            );
            await callable(context);
            // 本地 fallback 也順手 +1 給離線排行榜立刻反應（不等回查 doc）
            const localKey = `localToolStats_${toolId}`;
            const localClicks = parseInt(localStorage.getItem(localKey) || '0') + 1;
            localStorage.setItem(localKey, localClicks.toString());
            return {
                toolId,
                totalClicks: localClicks,
                lastUsedAt: Timestamp.now(),
                categoryClicks: {},
            };
        } catch (err) {
            // App Check 沒通過時已改用本機計數；真正的原因（403、reCAPTCHA 錯誤等）由 App Check SDK 自己記錄並照常回報，
            // 這裡只是後續結果，不用 warn 以免 Sentry 重複告警（2026-10-23 JAVASCRIPT-REACT-17）
            // 請求沒送完（小寫 internal，例如點工具後頁面跳走、分頁被切到背景）同樣只記 GA 不告警
            // （2026-11-07 JAVASCRIPT-REACT-H 重新出現：12:09:13 預檢 204 後正式請求沒送到後端，當時後端無錯誤）；
            // 後端真的回錯（大寫 INTERNAL、權限不足等）歸為 other，照常 warn
            const reason = classifyTrackFailure(err);
            const log = reason === 'app_check' || reason === 'network' ? console.info : console.warn;
            log('[trackToolUsage] callable 失敗，改用本地計數:', err);
            // 只量測、不告警：GA 事件 tool_track_failed_hidden／_visible（說明見 toolTrackFailure.ts）
            reportTrackFailure(err, { wentHidden: visibility.wentHidden(), device: context.device });
        } finally {
            visibility.stop();
        }
    }

    // 最終 fallback：純本地計數
    const localKey = `localToolStats_${toolId}`;
    const localClicks = parseInt(localStorage.getItem(localKey) || '0') + 1;
    localStorage.setItem(localKey, localClicks.toString());
    return {
        toolId,
        totalClicks: localClicks,
        lastUsedAt: null,
        categoryClicks: {},
    };
}

/**
 * 取得單一工具統計
 */
export async function getToolStats(toolId: number): Promise<ToolStats | null> {
    if (!isFirebaseAvailable() || !db) {
        // 使用本地備份
        const localKey = `localToolStats_${toolId}`;
        const localClicks = parseInt(localStorage.getItem(localKey) || '0');
        if (localClicks > 0) {
            return {
                source: 'local',
                toolId,
                totalClicks: localClicks,
                lastUsedAt: null,
                categoryClicks: {}
            };
        }
        return null;
    }

    try {
        // 同步 trackToolUsage 改用 String(toolId)（消除 "tool_81" vs "81" 漂移）
        const docRef = doc(db as Firestore, TOOL_STATS_COLLECTION, String(toolId));
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            // ⚠️ 欄位正規化：Cloud Function (incrementToolClick) 寫的是 `lastClickedAt`，
            //    但 ToolStats / 前端 UI 讀的是 `lastUsedAt`，不對齊會導致「最後使用」永遠
            //    顯示「尚無紀錄」。這裡統一 fallback 成 lastUsedAt，讓兩條寫入路徑都對得上。
            const data = docSnap.data() as Partial<ToolStats> & { lastClickedAt?: Timestamp | null };
            return {
                source: 'cloud',
                toolId,
                totalClicks: data.totalClicks ?? 0,
                lastUsedAt: data.lastUsedAt ?? data.lastClickedAt ?? null,
                categoryClicks: data.categoryClicks ?? {},
            };
        }
        return null;
    } catch (error) {
        console.error('取得工具統計失敗:', error);
        return null;
    }
}

/**
 * 取得工具排行榜
 */
export async function getToolRankings(limitCount: number = 8): Promise<ToolStats[]> {
    // 如果 Firebase 不可用，返回空陣列
    if (!isFirebaseAvailable() || !db) {
        console.warn('Firebase 不可用，無法取得排行榜');
        return [];
    }

    try {
        const q = query(
            collection(db as Firestore, TOOL_STATS_COLLECTION),
            orderBy('totalClicks', 'desc'),
            limit(limitCount)
        );

        const querySnapshot = await getDocs(q);
        const rankings: ToolStats[] = [];

        querySnapshot.forEach((doc) => {
            rankings.push(doc.data() as ToolStats);
        });

        return rankings;
    } catch (error) {
        console.error('取得工具排行榜失敗:', error);
        return [];
    }
}

/**
 * 取得所有工具統計
 */
export async function getAllToolStats(): Promise<ToolStats[]> {
    if (!isFirebaseAvailable() || !db) {
        return [];
    }

    try {
        const q = query(
            collection(db as Firestore, TOOL_STATS_COLLECTION),
            orderBy('totalClicks', 'desc')
        );

        const querySnapshot = await getDocs(q);
        const stats: ToolStats[] = [];

        querySnapshot.forEach((doc) => {
            stats.push(doc.data() as ToolStats);
        });

        return stats;
    } catch (error) {
        console.error('取得所有工具統計失敗:', error);
        return [];
    }
}

// ==================== 錯誤日誌 ====================

const ERROR_LOGS_COLLECTION = 'errorLogs';

interface ErrorLogEntry {
    level: 'error' | 'warn' | 'info';
    message: string;
    stack?: string;
    metadata?: Record<string, unknown>;
    createdAt: Timestamp;
}

/**
 * 記錄錯誤
 */
export async function logError(
    level: 'error' | 'warn' | 'info',
    message: string,
    options?: {
        stack?: string;
        metadata?: Record<string, unknown>;
    }
): Promise<void> {
    if (!isFirebaseAvailable() || !db) {
        console.warn('Firebase 不可用，錯誤僅記錄在控制台:', level, message);
        return;
    }

    // 本機開發不寫進正式 errorLogs（避免污染 Google Chat 告警）
    if (!shouldReportErrorToFirestore()) {
        console.warn('[本機開發] 錯誤僅記錄在控制台:', level, message);
        return;
    }

    try {
        const { ensureSignedIn } = await import('@/lib/authService');
        if (!await ensureSignedIn()) return;
        const colRef = collection(db as Firestore, ERROR_LOGS_COLLECTION);
        const logEntry: ErrorLogEntry = {
            level,
            message,
            stack: options?.stack,
            metadata: options?.metadata,
            createdAt: Timestamp.now()
        };

        await setDoc(doc(colRef), {
            ...logEntry,
            createdAt: serverTimestamp()
        });
    } catch (error) {
        // 避免無限迴圈，只在控制台輸出
        console.error('記錄錯誤失敗:', error);
    }
}
