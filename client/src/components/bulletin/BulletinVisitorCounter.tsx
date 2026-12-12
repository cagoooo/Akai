/**
 * BulletinVisitorCounter — E2 公佈欄風格訪客計數器（純顯示元件）
 *
 * 設計：一張橫向便利貼，含：
 * - 左側：眼睛 emoji + 大數字（動畫過渡）
 * - 中央：訪客人次說明
 * - 右側：下一個里程碑進度（細條 + 進度）
 * - 頂部：藍色圖釘 + 右上膠帶裝飾
 *
 * v3.6.5 起：所有「增加訪客數 / 累計 analytics」邏輯已抽到
 *           lib/visitorTracker.ts → trackPageVisit()，由 App.tsx 開機時呼叫。
 *           這個元件只剩 onSnapshot 訂閱顯示。
 */

import { useEffect, useMemo, useState } from 'react';
import { animate, m as motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { tokens } from '@/design/tokens';
import { Pin } from '@/components/primitives/Pin';
import { estimateTimeToMilestone, getMilestoneCelebration, getMilestoneProgress } from '@/lib/visitorMilestones';

interface VisitorStats {
  totalVisits: number;
  dailyVisits?: Record<string, number>;
  lastVisitAt?: string | null;
  /** 後端 onVisitorMilestone 記錄的達成時間（2026-11-17 起） */
  milestonesReachedAt?: Record<string, unknown>;
}

/** 估算成長速度時取最近幾天的 dailyVisits 平均 */
const VELOCITY_WINDOW_DAYS = 14;

/** 從 dailyVisits 算最近的每日平均訪客數；資料不足回傳 0（→ 不顯示預估） */
function averageDailyVisits(dailyVisits: Record<string, number> | undefined): number {
  if (!dailyVisits) return 0;
  const recent = Object.entries(dailyVisits)
    .sort(([a], [b]) => (a < b ? 1 : -1))
    .slice(0, VELOCITY_WINDOW_DAYS)
    .map(([, count]) => count)
    .filter((count) => typeof count === 'number' && Number.isFinite(count) && count >= 0);
  // 少於 3 天資料就別亂估
  if (recent.length < 3) return 0;
  return recent.reduce((sum, count) => sum + count, 0) / recent.length;
}

function AnimatedNumber({ value }: { value: number }) {
  const motionValue = useMotionValue(0);
  const display = useTransform(motionValue, (latest) => Math.round(latest).toLocaleString());

  useEffect(() => {
    const controls = animate(motionValue, value, { duration: 1.2, ease: 'easeOut' });
    return controls.stop;
  }, [motionValue, value]);

  return <motion.span>{display}</motion.span>;
}

export function BulletinVisitorCounter() {
  const [totalVisits, setTotalVisits] = useState(0);
  const [dailyVisits, setDailyVisits] = useState<Record<string, number> | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  // 是否已經有可顯示的數字（即時資料、備援資料或上次的快取）；沒有就顯示「—」，不要假裝是 0
  const [hasValue, setHasValue] = useState(false);
  const [justUpdated, setJustUpdated] = useState(false);
  const [milestonesReachedAt, setMilestonesReachedAt] = useState<Record<string, unknown> | undefined>(undefined);
  const reduceMotion = useReducedMotion();

  // 注意：這個元件已不再負責「增加訪客數」與「累計 context」。
  // 那些寫入工作已抽到 lib/visitorTracker.ts → trackPageVisit()，
  // 並在 App.tsx 開機時呼叫一次（不論落地頁是哪一個都會被計入）。
  // 本元件只負責訂閱 visitorStats/global 並顯示數字。
  //
  // 備援（2026-12-12）：iPad／iPhone Safari 與郵件內建瀏覽器偶爾卡在開啟 IndexedDB，
  // onSnapshot 不回資料也不報錯，數字會永遠停在「—」。
  // 所以：① 先顯示上次存的數字；② 4 秒內沒收到即時資料就改用 REST 抓一次（20 秒再試一次）；
  // ③ 之後只要即時資料到了就以即時資料為準。
  useEffect(() => {
    let unsubscribe: (() => void) | undefined;
    let cancelled = false;
    let gotLiveSnapshot = false;
    const timers: ReturnType<typeof setTimeout>[] = [];

    function applyStats(data: { totalVisits: number; dailyVisits?: Record<string, number>; milestonesReachedAt?: Record<string, unknown> }) {
      setDailyVisits(data.dailyVisits);
      setMilestonesReachedAt(data.milestonesReachedAt);
      setTotalVisits((prev) => {
        if (prev !== 0 && prev !== data.totalVisits) {
          setJustUpdated(true);
          setTimeout(() => setJustUpdated(false), 1800);
        }
        return data.totalVisits;
      });
      setHasValue(true);
      setLoading(false);
      try {
        localStorage.setItem('totalVisits', String(data.totalVisits));
      } catch { /* ignore */ }
    }

    /** 讀上次存的數字；有就先顯示。回傳是否讀到 */
    function readCache(): boolean {
      let cached = 0;
      try {
        cached = parseInt(localStorage.getItem('totalVisits') || '0', 10);
      } catch { /* ignore */ }
      if (Number.isFinite(cached) && cached > 0) {
        setTotalVisits((prev) => (prev > 0 ? prev : cached));
        setHasValue(true);
        return true;
      }
      return false;
    }

    /** 即時連線失敗時的降級：用快取，並結束「載入中」狀態 */
    function loadFromCache() {
      readCache();
      setLoading(false);
    }

    async function loadViaRest() {
      if (cancelled || gotLiveSnapshot) return;
      const { fetchVisitorStatsViaRest } = await import('@/lib/visitorStatsRest');
      const data = await fetchVisitorStatsViaRest();
      // 這段時間內即時資料已經到了就不要用備援資料蓋掉
      if (cancelled || gotLiveSnapshot) return;
      if (!data) {
        setLoading(false);
        return;
      }
      applyStats(data);
    }

    // 先放上次的數字，讓使用者不用乾等；即時資料到了會自然更新
    readCache();
    timers.push(setTimeout(() => void loadViaRest(), 4000));
    timers.push(setTimeout(() => void loadViaRest(), 20000));

    (async () => {
      try {
        const { db, isFirebaseAvailable } = await import('@/lib/firebase');
        const { doc, onSnapshot } = await import('firebase/firestore');

        if (isFirebaseAvailable() && db) {
          unsubscribe = onSnapshot(
            doc(db, 'visitorStats', 'global'),
            (snapshot) => {
              if (cancelled) return;
              if (snapshot.exists()) {
                gotLiveSnapshot = true;
                applyStats(snapshot.data() as VisitorStats);
              }
            },
            (err) => {
              console.warn('[BulletinVisitorCounter] onSnapshot 失敗:', err);
              loadFromCache();
              void loadViaRest();
            }
          );
        } else {
          loadFromCache();
          void loadViaRest();
        }
      } catch (err) {
        console.warn('[BulletinVisitorCounter] 初始化失敗:', err);
        loadFromCache();
        void loadViaRest();
      }
    })();

    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
      if (unsubscribe) unsubscribe();
    };
  }, []);

  // 里程碑進度改由 lib/visitorMilestones.ts 統一計算（與舊版 VisitorCounter 共用同一份級距與語意）
  const {
    nextMilestone,
    prevMilestone,
    progress,
    progressLabel,
    remaining,
    achievedAll,
    prevMarkerPercent,
  } = useMemo(() => getMilestoneProgress(totalVisits), [totalVisits]);

  // 以最近 14 天的平均成長速度估算還要多久達標，把靜態數字變成有盼頭的敘事
  const eta = useMemo(
    () => estimateTimeToMilestone(remaining, averageDailyVisits(dailyVisits)),
    [remaining, dailyVisits],
  );

  // 破萬（及之後的 2 萬、3 萬…）後 14 天顯示慶祝貼紙
  const celebrateMilestone = useMemo(
    () => (!hasValue ? null : getMilestoneCelebration(totalVisits, milestonesReachedAt)),
    [hasValue, totalVisits, milestonesReachedAt],
  );

  return (
    <div
      className="bulletin-visitor-counter sticker-card"
      data-tour="visitor-counter"
      style={{
        position: 'relative',
        background: tokens.note.yellow,
        border: '2.5px solid #1a1a1a',
        borderRadius: 10,
        padding: '14px 18px',
        boxShadow: '4px 4px 0 rgba(0,0,0,.22)',
        transform: 'rotate(-0.8deg)',
        maxWidth: 520,
        fontFamily: tokens.font.tc,
        display: 'flex',
        alignItems: 'center',
        gap: 14,
      }}
      role="status"
      aria-live="polite"
    >
      <Pin
        color={tokens.pin[1]}
        size={16}
        style={{ top: -8, left: '50%', marginLeft: -8, zIndex: 10 }}
      />

      {celebrateMilestone !== null && (
        <motion.div
          className="bulletin-visitor-celebration"
          initial={reduceMotion ? false : { scale: 0.4, rotate: -12, opacity: 0 }}
          animate={reduceMotion ? undefined : { scale: 1, rotate: 4, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.4 }}
          style={{
            position: 'absolute',
            top: -16,
            // 不超出卡片右緣，手機版不會撐出橫向捲軸
            right: 8,
            zIndex: 11,
            transform: 'rotate(4deg)',
            background: `linear-gradient(135deg, ${tokens.note.yellowBright}, ${tokens.note.orange})`,
            border: '2.5px solid #1a1a1a',
            borderRadius: 8,
            padding: '4px 10px',
            boxShadow: '3px 3px 0 rgba(0,0,0,.28)',
            fontSize: 12.5,
            fontWeight: 900,
            color: tokens.ink,
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
          }}
        >
          🎉 突破 {celebrateMilestone.toLocaleString()} 人次！謝謝老師們
        </motion.div>
      )}

      {/* 左：眼睛 + 數字 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          flexShrink: 0,
          transition: 'transform .3s ease',
          transform: justUpdated ? 'scale(1.08)' : 'scale(1)',
        }}
      >
        <div
          style={{
            fontSize: 32,
            lineHeight: 1,
            filter: justUpdated ? 'drop-shadow(0 0 6px rgba(255,200,0,.8))' : 'none',
          }}
        >
          👀
        </div>
        <div>
          <div
            style={{
              fontSize: 10,
              color: tokens.muted2,
              letterSpacing: '0.2em',
              fontFamily: tokens.font.en,
              fontWeight: 700,
              marginBottom: 2,
              lineHeight: 1,
            }}
          >
            VISITORS
          </div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 900,
              color: tokens.ink,
              fontFamily: tokens.font.en,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
            }}
          >
            {hasValue ? <AnimatedNumber value={totalVisits} /> : '—'}
          </div>
        </div>
      </div>

      {/* 右：里程碑進度 */}
      <div style={{ flex: 1, minWidth: 0 }} className="bulletin-visitor-progress">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            fontSize: 12,
            color: tokens.muted2,
            marginBottom: 4,
            fontWeight: 700,
          }}
        >
          <span>{eta ? `下個里程碑・${eta}` : '下個里程碑'}</span>
          <span style={{ fontFamily: tokens.font.en, fontWeight: 900, color: '#9a3412' }}>
            🏆 {nextMilestone.toLocaleString()}
          </span>
        </div>
        <div
          style={{
            position: 'relative',
            height: 8,
            background: 'rgba(0,0,0,.12)',
            borderRadius: 999,
            overflow: 'hidden',
            border: '1px solid rgba(0,0,0,.18)',
          }}
          role="progressbar"
          aria-label="訪客人次里程碑進度"
          aria-valuemin={0}
          aria-valuemax={nextMilestone}
          aria-valuenow={Math.min(totalVisits, nextMilestone)}
          aria-valuetext={
            achievedAll
              ? `已達成 ${nextMilestone.toLocaleString()} 人次`
              : `${totalVisits.toLocaleString()} / ${nextMilestone.toLocaleString()} 人次，還差 ${remaining.toLocaleString()} 人`
          }
        >
          <div
            style={{
              position: 'absolute',
              left: 0,
              top: 0,
              bottom: 0,
              width: `${progress}%`,
              // 進度極小時仍留一小截，避免看起來完全空白
              minWidth: progress > 0 ? 6 : 0,
              background: `linear-gradient(90deg, ${tokens.accent}, ${tokens.red})`,
              borderRadius: 999,
              transition: 'width .8s cubic-bezier(.34,1.56,.64,1)',
              boxShadow: '1px 0 0 rgba(0,0,0,.15)',
            }}
          />
          {/* 已達成的上一個里程碑刻度（例如 5,000）— 讓「走了多遠」與「已解鎖什麼」同時看得到 */}
          {prevMarkerPercent !== null && (
            <div
              aria-hidden="true"
              title={`已達成 ${prevMilestone.toLocaleString()}`}
              style={{
                position: 'absolute',
                top: -1,
                bottom: -1,
                left: `${prevMarkerPercent}%`,
                width: 2,
                background: 'rgba(0,0,0,.38)',
                transition: 'left .8s cubic-bezier(.34,1.56,.64,1)',
              }}
            />
          )}
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            gap: 6,
            fontSize: 9.5,
            color: tokens.muted,
            marginTop: 3,
            fontFamily: tokens.font.en,
            fontWeight: 600,
          }}
        >
          <span>0</span>
          <span
            style={{
              color: tokens.muted2,
              fontWeight: 800,
              whiteSpace: 'nowrap',
              fontFamily: tokens.font.tc,
            }}
          >
            {!hasValue ? (loading ? '載入中…' : '暫時抓不到人次') : achievedAll ? '已達成 🎉' : `${progressLabel}%・還差 ${remaining.toLocaleString()} 人`}
          </span>
          <span>{nextMilestone.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
}
