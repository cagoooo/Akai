/**
 * BulletinVisitorCelebrationBanner — 訪客突破大關卡（10,000／20,000…）可收合暖金賀幅
 *
 * 與「破百工具」的檸檬黃常駐膠帶區隔，改採「琥珀暖金＋珊瑚紅」派對風。
 * 只在達標後 14 天內且使用者尚未手動收合時顯示；按 × 後依里程碑記進 localStorage。
 */
import { useEffect, useState } from 'react';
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

/** 讀取 20,000 紀念圖路徑（直接 fetch，避免未包 QueryClientProvider 的環境出錯） */
function useCelebrationImage20k(enabled: boolean): string | null {
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    const base = import.meta.env.BASE_URL || '/';
    fetch(`${base}api/site-stats.json`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { ogImageCelebration20000?: string } | null) => {
        if (cancelled || !data?.ogImageCelebration20000) return;
        const clean = data.ogImageCelebration20000.replace(/^\/+/, '');
        setImageUrl(`${base}${clean}`);
      })
      .catch(() => { /* 圖片讀不到就單純不顯示按鈕 */ });
    return () => {
      cancelled = true;
    };
  }, [enabled]);

  return imageUrl;
}

interface BulletinVisitorCelebrationBannerProps {
  /** 點擊「許願下一個工具 →」開啟許願池 */
  onWishClick?: () => void;
}

export function BulletinVisitorCelebrationBanner({
  onWishClick,
}: BulletinVisitorCelebrationBannerProps) {
  const { totalVisits, hasValue, milestonesReachedAt, fireConfetti, isPreview } = useVisitorStats();
  const [dismissedMilestone, setDismissedMilestone] = useState<number | null>(null);

  const phaseInfo = hasValue ? getMilestonePhase(totalVisits, milestonesReachedAt) : null;
  const isCelebrating20k = phaseInfo?.phase === 'celebrating' && phaseInfo.milestone === 20000;
  const celebrationImageUrl = useCelebrationImage20k(isCelebrating20k);

  if (!phaseInfo || phaseInfo.phase !== 'celebrating') return null;

  const { milestone } = phaseInfo;
  if (dismissedMilestone === milestone || (!isPreview && isCelebrationBannerDismissed(milestone))) {
    return null;
  }

  const achievedDate = formatMilestoneDate(milestonesReachedAt, milestone);

  const handleDismiss = () => {
    if (!isPreview) dismissCelebrationBanner(milestone);
    setDismissedMilestone(milestone);
    trackEvent('visitor_milestone_banner_dismiss', { milestone, preview: isPreview });
  };

  const handleReplay = () => {
    fireConfetti();
    trackEvent('visitor_milestone_confetti', { milestone, source: 'banner', preview: isPreview });
  };

  const handleWish = () => {
    trackEvent('visitor_milestone_wish_click', { milestone, source: 'banner', preview: isPreview });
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
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                flexWrap: 'wrap',
              }}
            >
              <span>突破 {milestone.toLocaleString()} 人次啦！</span>
              {isPreview && (
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 900,
                    color: '#7c2d12',
                    background: '#ffedd5',
                    border: '1.5px solid #9a3412',
                    borderRadius: 999,
                    padding: '1px 8px',
                  }}
                >
                  預覽模式
                </span>
              )}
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
          {celebrationImageUrl && (
            <a
              href={celebrationImageUrl}
              download="akai-20000-celebration.png"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('visitor_milestone_image_click', { milestone, source: 'banner', preview: isPreview })}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                textDecoration: 'none',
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
              🖼️ 存紀念圖
            </a>
          )}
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
