/**
 * BulletinVisitorCounter — E2 公佈欄風格訪客計數器（純顯示元件）
 *
 * 設計：一張橫向便利貼，含：
 * - 左側：眼睛 emoji（慶祝期戴上派對帽）+ 大數字（動畫過渡）
 * - 右側：下一個里程碑進度（細條 + 進度）
 * - 衝刺倒數期（距大關卡 ≤ 500 人）：暖橘珊瑚倒數貼紙 + 分享連結按鈕
 * - 慶祝期（達標 14 天內）：祝賀貼紙 + 自動撒紙花一次 + 「再撒一次 🎉」按鈕
 * - 頂部：藍色圖釘
 *
 * v3.6.5 起：所有「增加訪客數 / 累計 analytics」邏輯已抽到 lib/visitorTracker.ts。
 * 本元件透過共用 useVisitorStats() 與 BulletinVisitorCelebrationBanner 共用同一份即時連線。
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import { animate, m as motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { tokens } from '@/design/tokens';
import { Pin } from '@/components/primitives/Pin';
import { ConfettiBurst } from '@/components/primitives/ConfettiBurst';
import { useVisitorStats } from '@/hooks/useVisitorStats';
import { trackEvent } from '@/lib/analytics';
import { shareSiteInvite } from '@/lib/shareInvite';
import {
  estimateTimeToMilestone,
  getMilestonePhase,
  getMilestoneProgress,
  hasAutoFiredCelebration,
  markAutoFiredCelebration,
} from '@/lib/visitorMilestones';

const SITE_SHARE_URL = 'https://cagoooo.github.io/Akai/';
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

/** 慶祝期戴在眼睛右上的手繪感派對帽 */
function PartyHat() {
  return (
    <svg
      data-testid="visitor-party-hat"
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 28 28"
      style={{
        position: 'absolute',
        top: -13,
        right: -7,
        transform: 'rotate(20deg)',
        pointerEvents: 'none',
        filter: 'drop-shadow(1px 1px 0 rgba(0,0,0,.25))',
      }}
    >
      <polygon points="14,3 25,24 3,24" fill="#dc2626" stroke="#1a1a1a" strokeWidth="2" strokeLinejoin="round" />
      <path d="M9.5 11.5 L20 15.5" stroke="#fde047" strokeWidth="2.8" strokeLinecap="round" />
      <path d="M6.2 18 L22.5 22" stroke="#fdba74" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="14" cy="3.5" r="3" fill="#fde047" stroke="#1a1a1a" strokeWidth="1.8" />
    </svg>
  );
}

export function BulletinVisitorCounter() {
  const {
    totalVisits,
    dailyVisits,
    loading,
    hasValue,
    justUpdated,
    milestonesReachedAt,
    confettiTick,
    fireConfetti,
    isPreview,
  } = useVisitorStats();
  const [shareFeedback, setShareFeedback] = useState<'idle' | 'shared' | 'copied' | 'fallback'>('idle');
  const previewAutoFiredRef = useRef<number | null>(null);
  const reduceMotion = useReducedMotion();

  const {
    nextMilestone,
    prevMilestone,
    progress,
    progressLabel,
    remaining,
    achievedAll,
    prevMarkerPercent,
  } = useMemo(() => getMilestoneProgress(totalVisits), [totalVisits]);

  const eta = useMemo(
    () => estimateTimeToMilestone(remaining, averageDailyVisits(dailyVisits)),
    [remaining, dailyVisits],
  );

  const phaseInfo = useMemo(
    () => (hasValue ? getMilestonePhase(totalVisits, milestonesReachedAt) : null),
    [hasValue, totalVisits, milestonesReachedAt],
  );

  const isCelebrating = phaseInfo?.phase === 'celebrating';
  const isCountdown = phaseInfo?.phase === 'countdown';
  const activeMilestone = phaseInfo?.milestone ?? nextMilestone;

  // 達標後 14 天內，每位老師首次進站自動撒一次紙花（尊重減少動態設定）
  // 預覽模式改用記憶體 ref 記錄，絕不污染真實 localStorage
  useEffect(() => {
    if (!isCelebrating || phaseInfo?.phase !== 'celebrating') return;
    if (reduceMotion) return;
    const target = phaseInfo.milestone;
    if (isPreview) {
      if (previewAutoFiredRef.current === target) return;
      const timer = window.setTimeout(() => {
        previewAutoFiredRef.current = target;
        fireConfetti();
      }, 350);
      return () => window.clearTimeout(timer);
    }
    if (hasAutoFiredCelebration(target)) return;
    const timer = window.setTimeout(() => {
      markAutoFiredCelebration(target);
      fireConfetti();
    }, 350);
    return () => window.clearTimeout(timer);
  }, [isCelebrating, phaseInfo, reduceMotion, fireConfetti, isPreview]);

  const handleShareInvite = async () => {
    trackEvent('visitor_milestone_share', { milestone: activeMilestone, source: 'bulletin_counter', preview: isPreview });
    const result = await shareSiteInvite({
      title: '阿凱老師教育科技專區',
      text: `網站快突破 ${activeMilestone.toLocaleString()} 人次啦！一起來逛免費教學小工具～`,
      url: SITE_SHARE_URL,
    });
    if (result === 'cancelled') return;
    setShareFeedback(result);
    window.setTimeout(() => setShareFeedback('idle'), 3000);
  };

  const handleReplayConfetti = () => {
    fireConfetti();
    trackEvent('visitor_milestone_confetti', { milestone: activeMilestone, source: 'bulletin_counter' });
  };

  return (
    <>
      <ConfettiBurst trigger={confettiTick} />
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
          flexWrap: 'wrap',
        }}
        role="status"
        aria-live="polite"
      >
        {/* 圖釘移到左上角，避開右側較長的倒數／慶祝貼紙 */}
        <Pin
          color={tokens.pin[1]}
          size={16}
          style={{ top: -8, left: 18, zIndex: 10 }}
        />

        {phaseInfo?.phase === 'celebrating' && (
          <motion.div
            className="bulletin-visitor-celebration"
            initial={reduceMotion ? false : { scale: 0.4, rotate: -12, opacity: 0 }}
            animate={reduceMotion ? undefined : { scale: 1, rotate: 4, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 14, delay: 0.4 }}
            style={{
              position: 'absolute',
              top: -16,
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
            🎉 突破 {phaseInfo.milestone.toLocaleString()} 人次！謝謝老師們
          </motion.div>
        )}

        {phaseInfo?.phase === 'countdown' && (
          <div
            className="bulletin-visitor-countdown"
            style={{
              position: 'absolute',
              top: -16,
              right: 8,
              zIndex: 11,
              transform: 'rotate(2.5deg)',
              background: 'linear-gradient(135deg, #fed7aa, #fecaca)',
              border: '2.5px solid #1a1a1a',
              borderRadius: 8,
              padding: '4px 10px',
              boxShadow: '3px 3px 0 rgba(0,0,0,.26)',
              fontSize: 12,
              fontWeight: 900,
              color: '#7c2d12',
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
            }}
          >
            🔥 倒數最後 {phaseInfo.remaining.toLocaleString()} 人・派對準備中！
          </div>
        )}

        {/* 左：眼睛（慶祝期戴派對帽）+ 數字 */}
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
              position: 'relative',
              fontSize: 32,
              lineHeight: 1,
              filter: justUpdated ? 'drop-shadow(0 0 6px rgba(255,200,0,.8))' : 'none',
            }}
          >
            <span aria-hidden="true">👀</span>
            {isCelebrating && <PartyHat />}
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
            <span>
              {isCountdown
                ? `🔥 衝刺 ${nextMilestone.toLocaleString()}！`
                : eta
                  ? `下個里程碑・${eta}`
                  : '下個里程碑'}
            </span>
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
                minWidth: progress > 0 ? 6 : 0,
                background: `linear-gradient(90deg, ${tokens.accent}, ${tokens.red})`,
                borderRadius: 999,
                transition: 'width .8s cubic-bezier(.34,1.56,.64,1)',
                boxShadow: '1px 0 0 rgba(0,0,0,.15)',
              }}
            />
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
              {!hasValue
                ? loading
                  ? '載入中…'
                  : '暫時抓不到人次'
                : achievedAll
                  ? '已達成 🎉'
                  : `${progressLabel}%・還差 ${remaining.toLocaleString()} 人`}
            </span>
            <span>{nextMilestone.toLocaleString()}</span>
          </div>
        </div>

        {/* 倒數衝刺期 / 慶祝期：底部輕巧互動按鈕 */}
        {(isCountdown || isCelebrating || isPreview) && (
          <div
            className="bulletin-visitor-action-row"
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: isPreview ? 'space-between' : 'flex-end',
              alignItems: 'center',
              gap: 8,
              paddingTop: 2,
              flexWrap: 'wrap',
            }}
          >
            {isPreview && (
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 900,
                  color: '#7c2d12',
                  background: '#ffedd5',
                  border: '1.5px solid #9a3412',
                  borderRadius: 999,
                  padding: '2px 8px',
                }}
              >
                預覽模式
              </span>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            {isCountdown && (
              <button
                type="button"
                onClick={handleShareInvite}
                style={{
                  background: '#ffffff',
                  color: '#7c2d12',
                  border: '2px solid #9a3412',
                  borderRadius: 999,
                  padding: '4px 12px',
                  fontSize: 12,
                  fontWeight: 800,
                  fontFamily: tokens.font.tc,
                  cursor: 'pointer',
                  boxShadow: '2px 2px 0 rgba(0,0,0,.18)',
                  whiteSpace: 'nowrap',
                }}
              >
                {shareFeedback === 'shared'
                  ? '✅ 已開啟分享選單'
                  : shareFeedback === 'copied'
                    ? '✅ 已複製！快貼到教師群'
                    : shareFeedback === 'fallback'
                      ? '複製失敗，請複製網址列'
                      : '📣 邀同事一起衝'}
              </button>
            )}
            {isCelebrating && (
              <button
                type="button"
                onClick={handleReplayConfetti}
                style={{
                  background: '#ffffff',
                  color: tokens.ink,
                  border: '2px solid #1a1a1a',
                  borderRadius: 999,
                  padding: '4px 12px',
                  fontSize: 12,
                  fontWeight: 800,
                  fontFamily: tokens.font.tc,
                  cursor: 'pointer',
                  boxShadow: '2px 2px 0 rgba(0,0,0,.2)',
                  whiteSpace: 'nowrap',
                }}
              >
                再撒一次 🎉
              </button>
            )}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
