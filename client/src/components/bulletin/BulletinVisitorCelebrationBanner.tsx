/**
 * BulletinVisitorCelebrationBanner — 訪客突破大關卡（10,000／20,000…）可收合暖金賀幅
 *
 * 與「破百工具」的檸檬黃常駐膠帶區隔，改採「琥珀暖金＋珊瑚紅」派對風。
 * 只在達標後 14 天內且使用者尚未手動收合時顯示；按 × 後依里程碑記進 localStorage。
 */
import { useState } from 'react';
import { tokens } from '@/design/tokens';
import { Tape } from '@/components/primitives/Tape';
import { useVisitorStats } from '@/hooks/useVisitorStats';
import { trackEvent } from '@/lib/analytics';
import {
  dismissCelebrationBanner,
  formatMilestoneDate,
  getMilestonePhase,
  isCelebrationBannerDismissed,
} from '@/lib/visitorMilestones';

interface BulletinVisitorCelebrationBannerProps {
  /** 點擊「許願下一個工具 →」開啟許願池 */
  onWishClick?: () => void;
}

export function BulletinVisitorCelebrationBanner({
  onWishClick,
}: BulletinVisitorCelebrationBannerProps) {
  const { totalVisits, hasValue, milestonesReachedAt, fireConfetti } = useVisitorStats();
  const [dismissedMilestone, setDismissedMilestone] = useState<number | null>(null);

  if (!hasValue) return null;

  const phaseInfo = getMilestonePhase(totalVisits, milestonesReachedAt);
  if (phaseInfo.phase !== 'celebrating') return null;

  const { milestone } = phaseInfo;
  if (dismissedMilestone === milestone || isCelebrationBannerDismissed(milestone)) {
    return null;
  }

  const achievedDate = formatMilestoneDate(milestonesReachedAt, milestone);

  const handleDismiss = () => {
    dismissCelebrationBanner(milestone);
    setDismissedMilestone(milestone);
    trackEvent('visitor_milestone_banner_dismiss', { milestone });
  };

  const handleReplay = () => {
    fireConfetti();
    trackEvent('visitor_milestone_confetti', { milestone, source: 'banner' });
  };

  const handleWish = () => {
    trackEvent('visitor_milestone_wish_click', { milestone, source: 'banner' });
    onWishClick?.();
  };

  return (
    <section
      className="bulletin-visitor-celebration-wrap"
      data-testid="visitor-celebration-banner"
      aria-label={`網站訪客突破 ${milestone.toLocaleString()} 人次慶祝賀幅`}
      style={{
        padding: '4px 60px 10px',
        display: 'flex',
        justifyContent: 'center',
      }}
    >
      <div
        className="bulletin-visitor-celebration-banner"
        style={{
          position: 'relative',
          maxWidth: 780,
          width: '100%',
          background: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 52%, #fed7aa 100%)',
          border: `2.5px solid ${tokens.ink}`,
          borderRadius: 12,
          padding: '14px 48px 14px 20px',
          boxShadow: '4px 5px 0 rgba(0,0,0,.22), 0 8px 18px -6px rgba(185,28,28,.18)',
          transform: 'rotate(-0.4deg)',
          fontFamily: tokens.font.tc,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
          flexWrap: 'wrap',
        }}
      >
        {/* 兩端裝飾紙膠帶 */}
        <div
          aria-hidden="true"
          style={{ position: 'absolute', top: -10, left: 18, pointerEvents: 'none' }}
        >
          <Tape color="#fca5a5" angle={-10} width={54} opacity={0.9} style={{ padding: '4px 8px' }} />
        </div>
        <div
          aria-hidden="true"
          style={{ position: 'absolute', top: -10, right: 52, pointerEvents: 'none' }}
        >
          <Tape color="#fdba74" angle={8} width={54} opacity={0.9} style={{ padding: '4px 8px' }} />
        </div>

        {/* 左：慶祝文案 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0, flex: '1 1 260px' }}>
          <span aria-hidden="true" style={{ fontSize: 30, lineHeight: 1, flexShrink: 0 }}>
            🥳
          </span>
          <div style={{ minWidth: 0 }}>
            <div
              style={{
                fontSize: 17,
                fontWeight: 900,
                color: tokens.ink,
                lineHeight: 1.3,
              }}
            >
              突破 {milestone.toLocaleString()} 人次啦！
            </div>
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: tokens.muted2,
                marginTop: 2,
                lineHeight: 1.4,
              }}
            >
              {achievedDate ? `${achievedDate} 達成・` : ''}
              謝謝老師們一路陪伴一起上課
            </div>
          </div>
        </div>

        {/* 右：互動按鈕 */}
        <div
          className="bulletin-visitor-celebration-actions"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            flexWrap: 'wrap',
          }}
        >
          <button
            type="button"
            onClick={handleReplay}
            style={{
              background: '#ffffff',
              color: tokens.ink,
              border: `2px solid ${tokens.ink}`,
              borderRadius: 999,
              padding: '7px 14px',
              fontSize: 13,
              fontWeight: 800,
              fontFamily: tokens.font.tc,
              cursor: 'pointer',
              boxShadow: '2px 2px 0 rgba(0,0,0,.2)',
              whiteSpace: 'nowrap',
            }}
          >
            再撒一次 🎉
          </button>
          {onWishClick && (
            <button
              type="button"
              onClick={handleWish}
              style={{
                background: '#b91c1c',
                color: '#ffffff',
                border: `2px solid ${tokens.ink}`,
                borderRadius: 999,
                padding: '7px 16px',
                fontSize: 13,
                fontWeight: 800,
                fontFamily: tokens.font.tc,
                cursor: 'pointer',
                boxShadow: '2px 2px 0 rgba(0,0,0,.25)',
                whiteSpace: 'nowrap',
              }}
            >
              ✨ 許願下一個工具 →
            </button>
          )}
        </div>

        {/* 右上：收合按鈕 */}
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="收合慶祝賀幅"
          title="收合慶祝賀幅"
          className="bulletin-visitor-celebration-close"
          style={{
            position: 'absolute',
            top: 8,
            right: 8,
            width: 30,
            height: 30,
            borderRadius: '50%',
            border: `2px solid ${tokens.ink}`,
            background: '#ffffff',
            color: tokens.ink,
            fontSize: 15,
            fontWeight: 900,
            lineHeight: 1,
            display: 'grid',
            placeItems: 'center',
            cursor: 'pointer',
            boxShadow: '1px 1px 0 rgba(0,0,0,.2)',
          }}
        >
          ×
        </button>
      </div>
    </section>
  );
}
