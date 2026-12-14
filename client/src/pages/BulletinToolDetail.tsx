import { safeDiagnostic } from '@/lib/safeDiagnostic';
/**
 * BulletinToolDetail — E2 公佈欄版工具詳情頁
 *
 * 整合策略：
 * - 保留所有既有功能（收藏、分享、複製、追蹤、評論、統計、相關推薦）
 * - 視覺改為 cork / 拍立得 / 便利貼風格
 * - 與 BulletinHome 共用 primitives（Pin / Tape / Stamp / HeartBurst）
 */

import { useParams, Link, useLocation } from 'wouter';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { PageHead } from '@/components/PageHead';
import { BulletinRelatedTools } from '@/components/bulletin/BulletinRelatedTools';
import { lazy, Suspense, useMemo, useState } from 'react';
import { ReviewsDisclosure } from '@/components/ReviewsDisclosure';
import { ToolFaqSection } from '@/components/ToolFaqSection';

import { type EducationalTool } from '@/lib/data';
import { getToolStats, trackToolUsage, type ToolStats } from '@/lib/firestoreService';
import { useFavorites } from '@/hooks/useFavorites';
import { useRecentTools } from '@/hooks/useRecentTools';
import { useAchievements } from '@/hooks/useAchievements';
import { isInAppBrowser } from '@/lib/browserDetection';
import { useToast } from '@/hooks/use-toast';
import { notifyEngagementAfterHomeEntry } from '@/lib/analytics';

import { BulletinBoard } from '@/components/bulletin/BulletinBoard';
import { BulletinFooter } from '@/components/bulletin/BulletinFooter';
import { Pin } from '@/components/primitives/Pin';
import { Tape } from '@/components/primitives/Tape';
import { Stamp } from '@/components/primitives/Stamp';
import { HeartBurst } from '@/components/primitives/HeartBurst';
import { shade } from '@/components/primitives/shade';
import { tokens } from '@/design/tokens';
import { getToolEmoji, getCategoryLabel, getCategoryKey, normalizeUrl } from '@/components/bulletin/toolAdapter';
import { OptimizedIcon } from '@/components/OptimizedIcons';
import { getBlogPostPath, getPrimaryBlogPostForTool } from '@/lib/blogLinks';
import { toolRepoUrl } from '@/blog/agentPrompt';
import { loadTool } from '@/lib/toolLoader';
import { HOME_CATALOGUE_QUERY_KEY, fetchHomeCatalogue } from '@/lib/toolCatalogue';
import { LoadingProgress } from '@/components/LoadingProgress';

const BulletinToolMarkdown = lazy(() => import('@/components/bulletin/BulletinToolMarkdown'));
const ReviewList = lazy(() => import('@/components/ReviewList').then(module => ({ default: module.ReviewList })));

// ── NotFound：cork 風格 ───────────────────────────────
function NotFound() {
  const [, navigate] = useLocation();
  return (
    <BulletinBoard>
      <section style={{ padding: '80px 60px', textAlign: 'center', fontFamily: tokens.font.tc }}>
        <div
          className="sticker-card"
          style={{
            maxWidth: 460,
            margin: '0 auto',
            background: tokens.paper,
            padding: '40px 30px',
            transform: 'rotate(-1deg)',
            boxShadow: '0 3px 5px rgba(0,0,0,.18), 0 16px 26px -8px rgba(0,0,0,.28)',
            border: '1px solid #d8d4c8',
            position: 'relative',
          }}
        >
          <Pin color={tokens.red} size={22} style={{ top: -11, left: '50%', marginLeft: -11 }} />
          <div style={{ fontSize: 72, marginBottom: 16 }}>🔍</div>
          <h1 style={{ fontSize: 28, fontWeight: 900, color: tokens.ink, margin: '0 0 10px' }}>
            找不到這張拍立得
          </h1>
          <p style={{ fontSize: 14, color: tokens.muted2, lineHeight: 1.6, margin: '0 0 24px' }}>
            這張卡片可能被撕下來了，或是工具搬家囉。
            <br />
            回到公佈欄看看其他精彩工具吧！
          </p>
          <button
            type="button"
            onClick={() => navigate('/')}
            style={{
              background: tokens.navy,
              color: '#fff',
              border: '2.5px solid #1a1a1a',
              padding: '12px 24px',
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 800,
              cursor: 'pointer',
              fontFamily: tokens.font.tc,
              boxShadow: '3px 3px 0 rgba(0,0,0,.4)',
            }}
          >
            ← 返回公佈欄
          </button>
        </div>
      </section>
      <BulletinFooter />
    </BulletinBoard>
  );
}

// ── 骨架：cork 風格 ───────────────────────────────────
function ToolDetailSkeleton() {
  return (
    <BulletinBoard>
      <LoadingProgress phase="content" title="正在準備這張工具卡片" />
    </BulletinBoard>
  );
}

// ── 相關推薦（Mini 拍立得） ───────────────────────────
function RelatedTools({ currentTool, tools }: { currentTool: EducationalTool; tools: EducationalTool[] }) {
  const related = tools
    .filter((t) => t.category === currentTool.category && t.id !== currentTool.id)
    .slice(0, 4);

  if (related.length === 0) return null;

  return (
    <section style={{ padding: '20px 60px 30px' }} className="bulletin-related">
      <div style={{ marginBottom: 20 }}>
        <Tape color={tokens.note.pink} angle={-2} width={200}>
          <span style={{ fontSize: 14 }}>✨ 相關推薦 · SIMILAR</span>
        </Tape>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: 20,
        }}
        className="bulletin-related-grid"
      >
        {related.map((tool, i) => {
          const catKey = getCategoryKey(tool.category);
          const C = tokens.cat[catKey];
          const tilt = (((tool.id * 23) % 41) - 20) / 10;
          const pinColor = tokens.pin[i % tokens.pin.length];
          const previewSrc = tool.previewUrl
            ? `${import.meta.env.BASE_URL}previews/${tool.previewUrl.split('/').pop()}`
            : null;

          return (
            <Link key={tool.id} href={`/tool/${tool.id}`}>
              <a
                className="sticker-card"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                style={{
                  display: 'block',
                  background: tokens.paper,
                  padding: '10px 10px 14px',
                  boxShadow: '0 3px 5px rgba(0,0,0,.18), 0 12px 20px -8px rgba(0,0,0,.22)',
                  transform: `rotate(${tilt}deg)`,
                  border: '1px solid #d8d4c8',
                  textDecoration: 'none',
                  position: 'relative',
                }}
              >
                <Pin color={pinColor} size={16} style={{ top: -8, left: '50%', marginLeft: -8 }} />
                <div
                  style={{
                    aspectRatio: '5/4',
                    background: C.bg,
                    display: 'grid',
                    placeItems: 'center',
                    overflow: 'hidden',
                    position: 'relative',
                  }}
                >
                  {previewSrc ? (
                    <img
                      src={previewSrc}
                      width={400}
                      height={320}
                      decoding="async"
                      alt={tool.title}
                      loading="lazy"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => {
                        const img = e.currentTarget;
                        img.style.display = 'none';
                      }}
                    />
                  ) : (
                    <div style={{ fontSize: 48 }}>{getToolEmoji(tool)}</div>
                  )}
                </div>
                <div style={{ marginTop: 8, padding: '0 2px' }}>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 800,
                      fontStyle: 'italic',
                      color: tokens.ink,
                      fontFamily: tokens.font.tc,
                      lineHeight: 1.3,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {tool.title}
                  </div>
                </div>
              </a>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

// ── 主要頁面 ────────────────────────────────────────────
export function BulletinToolDetail() {
  const params = useParams<{ id: string }>();
  const toolId = parseInt(params.id || '0');
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const inAppBrowser = useMemo(() => isInAppBrowser(), []);

  const [heartTrigger, setHeartTrigger] = useState(0);
  const [stampTrigger, setStampTrigger] = useState(0);
  const [detailImgError, setDetailImgError] = useState(false);

  const queryClient = useQueryClient();
  // 只載入這一張工具的完整資料（含長介紹）；首頁與相關工具用的輕量清單沒有長介紹，不能拿來顯示詳細頁。
  // 若其他頁面（例如部落格）已快取完整清單，才直接沿用。
  const { data: tool, isLoading: toolsLoading, isError: toolsError, isFetching: toolsFetching, refetch: retryTools } = useQuery({
    queryKey: ['tool', toolId],
    queryFn: () => loadTool(toolId, queryClient.getQueryData<EducationalTool[]>(['/api/tools'])),
    staleTime: 300000,
  });
  // 「相關工具」只需要標題、分類、標籤等摘要欄位，讀輕量清單即可（從首頁過來時直接用快取）
  const { data: allTools } = useQuery({
    queryKey: HOME_CATALOGUE_QUERY_KEY,
    queryFn: fetchHomeCatalogue,
    staleTime: 300000,
    enabled: !!tool,
  });

  // 整合現有 hooks
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addToRecent } = useRecentTools();
  const { trackToolUsage: trackAchievement } = useAchievements();

  // 統計（Firestore）
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['toolStats', toolId],
    queryFn: () => getToolStats(toolId),
    enabled: !!tool,
  });

  if (toolsLoading) return <ToolDetailSkeleton />;
  if (toolsError && !tool) return (
    <BulletinBoard>
      <section role="alert" style={{ padding: '60px 24px', textAlign: 'center', fontFamily: tokens.font.tc }}>
        <h1>工具資料暫時無法載入</h1>
        <p>請確認網路連線後再試一次。</p>
        <button type="button" disabled={toolsFetching} onClick={() => void retryTools()}
          style={{ background: tokens.navy, color: '#fff', padding: '12px 24px', borderRadius: 8 }}>
          {toolsFetching ? '正在重新載入…' : '重新載入'}
        </button>
        <p><Link href="/">返回公佈欄</Link></p>
      </section>
      <BulletinFooter />
    </BulletinBoard>
  );
  if (!tool) return <NotFound />;

  const catKey = getCategoryKey(tool.category);
  const C = tokens.cat[catKey];
  const categoryLabel = getCategoryLabel(tool.category);
  const emoji = getToolEmoji(tool);
  const isFav = isFavorite(toolId);
  const blogPost = getPrimaryBlogPostForTool(tool.id);
  const repoUrl = toolRepoUrl(tool.url);
  // 舊版已不能用：Pro 版改成主要入口
  const isRetired = tool.legacyRetired === true && tool.upgradeToId != null;
  const previewSrc = tool.previewUrl
    ? `${import.meta.env.BASE_URL}previews/${tool.previewUrl.split('/').pop()}`
    : null;
  // 用字數估排版後的高度（實測約 0.8～1.0 像素／字），在排版套件載入前預留位置
  const descriptionLength = (tool.detailedDescription || tool.description || '').length;

  // ── 行為函式 ─────────────────────────────────────
  const handleUseTool = async () => {
    const openUrl = normalizeUrl(tool.url);

    // 同步先開新分頁（在任何 await 之前），避免行動瀏覽器因失去「使用者手勢」而靜默擋下彈窗。
    // 詳見 BulletinLeaderboard.handleRankingClick 的同一套修法。
    // 帶 noopener 時 window.open 依規範一律回傳 null（分頁已成功開啟也一樣），
    // 不能拿回傳值判斷「被擋下」，否則每次都誤報；改在下方提示附上手動開啟連結。
    if (!inAppBrowser) {
      window.open(openUrl, '_blank', 'noopener,noreferrer');
    }

    addToRecent(tool.id);
    trackAchievement(tool.id, tool.category);
    setStampTrigger((t) => t + 1);

    // 點下去的「瞬間」就同步樂觀 +1（先於導頁、不等任何 await），使用者當場看到數字跳動。
    // ⚠️ 只在 prev 存在時 +1，且絕不用 trackToolUsage 回傳值覆蓋快取（那是本機 localStorage
    //    計數，會把真實值蓋成個位數）。詳見 firestoreService.trackToolUsage 註解。
    queryClient.setQueryData<ToolStats | null>(['toolStats', tool.id], (prev) =>
      prev ? { ...prev, totalClicks: prev.totalClicks + 1 } : prev
    );
    // 寫後端 + 成功後 invalidate 校正：callable 已 await 完伺服器原子 +1，重抓必拿到含本次
    // 點擊的權威值，補救「prev 尚未回→樂觀 +1 被吞掉」的競態，並回填 lastUsedAt。
    trackToolUsage(tool.id)
      .then(() => queryClient.invalidateQueries({ queryKey: ['toolStats', tool.id] }))
      .catch((err) => safeDiagnostic('追蹤工具使用失敗:', err, 'error'));

    const notifyPromise = notifyEngagementAfterHomeEntry({
      type: 'tool_click',
      toolId: tool.id,
      toolTitle: tool.title,
      toolCategory: tool.category,
      targetUrl: openUrl,
      source: 'tool_detail_use',
    });

    await Promise.race([
      notifyPromise,
      new Promise((resolve) => setTimeout(resolve, 1200)),
    ]).catch((err) => {
      safeDiagnostic('工具使用通知寫入失敗:', err, 'error');
    });

    if (inAppBrowser) {
      window.location.href = openUrl;
    } else {
      // 萬一瀏覽器真的擋下新分頁，使用者仍可從提示裡的連結手動開啟
      toast({
        title: `已在新分頁開啟「${tool.title}」`,
        description: (
          <a href={openUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline' }}>
            沒看到新分頁？點此開啟
          </a>
        ),
      });
    }
  };

  const handleReadIntro = async () => {
    if (!blogPost) return;

    const blogPostPath = getBlogPostPath(blogPost);
    const notifyPromise = notifyEngagementAfterHomeEntry({
      type: 'blog_read',
      slug: blogPost.slug,
      title: blogPost.title,
      relatedTools: blogPost.toolIds.join(','),
      readingMinutes: blogPost.readingMinutes,
      source: 'tool_detail_intro',
    });

    await Promise.race([
      notifyPromise,
      new Promise((resolve) => setTimeout(resolve, 1200)),
    ]).catch((err) => {
      safeDiagnostic('tool detail intro notification failed:', err, 'error');
    });

    navigate(blogPostPath);
  };

  const handleToggleFav = () => {
    toggleFavorite(toolId);
    if (!isFav) setHeartTrigger((t) => t + 1);
  };

  const handleCopyLink = async () => {
    try {
      const shareUrl = `${window.location.origin}${window.location.pathname}`;
      await navigator.clipboard.writeText(shareUrl);
      toast({ title: '已複製連結 🔗', description: '工具詳情頁連結已複製到剪貼簿' });
    } catch (err) {
      safeDiagnostic('複製失敗:', err, 'error');
    }
  };

  // 桌機沒有系統分享選單時，「分享」和「複製連結」做的是同一件事，所以只在能叫出系統分享的手機／平板上顯示「分享」
  const canNativeShare =
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    'ontouchstart' in window &&
    window.innerWidth < 1025;

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}`;
    const shareData = { title: tool.title, text: tool.description, url: shareUrl };
    if (canNativeShare && navigator.canShare?.(shareData)) {
      try {
        await navigator.share(shareData);
      } catch (err: any) {
        if (err.name !== 'AbortError') handleCopyLink();
      }
    } else {
      handleCopyLink();
    }
  };

  return (
    <>
      <PageHead mode="tool" tool={tool} />

      <BulletinBoard>
        <main id="main-content">
        {/* 頂部導覽列（cork 上的膠帶） */}
        <header
          className="bulletin-detail-nav"
          style={{
            padding: '40px 60px 20px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <button
            type="button"
            onClick={() => navigate('/')}
            aria-label="返回公佈欄首頁"
            style={{
              background: tokens.paper,
              color: tokens.ink,
              border: '2.5px solid #1a1a1a',
              padding: '10px 18px',
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 700,
              cursor: 'pointer',
              fontFamily: tokens.font.tc,
              boxShadow: '3px 3px 0 rgba(0,0,0,.3)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              transition: 'transform .15s ease',
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform = 'translate(-2px, -2px)';
              (e.currentTarget as HTMLButtonElement).style.boxShadow = '5px 5px 0 rgba(0,0,0,.3)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.transform = '';
              (e.currentTarget as HTMLButtonElement).style.boxShadow = '3px 3px 0 rgba(0,0,0,.3)';
            }}
          >
            ← 返回公佈欄
          </button>

          <div style={{ position: 'relative' }}>
            <button
              type="button"
              onClick={handleToggleFav}
              aria-label={isFav ? '取消收藏' : '加入收藏'}
              aria-pressed={isFav}
              style={{
                background: isFav ? '#ffd4d9' : tokens.paper,
                color: tokens.ink,
                border: '2.5px solid #1a1a1a',
                padding: '10px 18px',
                borderRadius: 10,
                fontSize: 14,
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: tokens.font.tc,
                boxShadow: '3px 3px 0 rgba(0,0,0,.3)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
              }}
            >
              <span style={{ fontSize: 18 }}>{isFav ? '💖' : '♡'}</span>
              {isFav ? '已收藏' : '收藏工具'}
            </button>
            <HeartBurst trigger={heartTrigger} />
          </div>
        </header>

        {/* Hero 大拍立得 + 右側資訊卡 */}
        <section
          className="bulletin-detail-hero"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 40,
            padding: '20px 60px 40px',
            alignItems: 'start',
          }}
        >
          {/* 大拍立得 */}
          {/* width:100% 讓欄寬一開始就固定；否則拍立得會先依標題文字縮成窄框，圖片載入後才撐開，把下面的統計便利貼往下推（CLS） */}
          <div style={{ position: 'relative', justifySelf: 'center', width: '100%', maxWidth: 500, minWidth: 0 }}>
            <div
              style={{
                background: tokens.paper,
                padding: '20px 20px 36px',
                boxShadow:
                  '0 5px 10px rgba(0,0,0,.2), 0 20px 40px -10px rgba(0,0,0,.28), 0 40px 60px -30px rgba(0,0,0,.22)',
                transform: 'rotate(-1.5deg)',
                border: '1px solid #d8d4c8',
                position: 'relative',
              }}
            >
              <Pin color={tokens.red} size={24} style={{ top: -12, left: '50%', marginLeft: -12, zIndex: 10 }} />

              {/* 圖片區 */}
              <div
                style={{
                  aspectRatio: '5/4',
                  background: C.bg,
                  overflow: 'hidden',
                  position: 'relative',
                  display: 'grid',
                  placeItems: 'center',
                }}
              >
                {previewSrc && !detailImgError ? (
                  <img
                    src={previewSrc}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                    alt={tool.title}
                    width={800}
                    height={640}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    onError={() => {
                      setDetailImgError(true);
                    }}
                  />
                ) : (
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 112 }}>{emoji}</div>
                    {tool.icon && (
                      <div style={{ color: C.fg, marginTop: 8 }}>
                        <OptimizedIcon name={tool.icon} size={32} />
                      </div>
                    )}
                  </div>
                )}

                {/* 分類膠帶 */}
                <div style={{ position: 'absolute', top: -2, left: -6 }}>
                  <Tape color={shade(C.bg, -15)} angle={-12} width={100}>
                    <span style={{ fontSize: 11, color: C.fg, fontWeight: 800 }}>
                      {categoryLabel}
                    </span>
                  </Tape>
                </div>

                {/* APPROVED 印章（固定顯示在右下） */}
                <div
                  style={{
                    position: 'absolute',
                    bottom: 14,
                    right: 14,
                    border: `3px solid ${tokens.red}`,
                    color: tokens.red,
                    padding: '4px 12px',
                    fontSize: 11,
                    fontWeight: 900,
                    letterSpacing: '0.15em',
                    borderRadius: 4,
                    fontFamily: tokens.font.en,
                    transform: 'rotate(-8deg)',
                    opacity: 0.85,
                    background: 'rgba(255,255,255,.7)',
                  }}
                >
                  APPROVED
                </div>

                <Stamp trigger={stampTrigger}>OPENED</Stamp>
              </div>

              {/* 拍立得下緣：工具標題 */}
              <div style={{ padding: '16px 6px 4px 6px' }}>
                <div
                  style={{
                    fontSize: 22,
                    fontWeight: 900,
                    fontFamily: tokens.font.tc,
                    fontStyle: 'italic',
                    color: tokens.ink,
                    lineHeight: 1.3,
                  }}
                >
                  {tool.title}
                </div>
                <div style={{ fontSize: 11, color: tokens.muted, marginTop: 4, letterSpacing: '0.1em' }}>
                  #{tool.id.toString().padStart(3, '0')} · {categoryLabel}
                </div>
              </div>
            </div>

            {/* 行動按鈕（緊貼拍立得下方，提升 UX） */}
            <div
              className="bulletin-detail-actions"
              style={{
                marginTop: 22,
                display: 'flex',
                gap: 10,
                flexWrap: 'wrap',
                justifyContent: 'center',
              }}
            >
              {isRetired && (
                <Link
                  href={`/tool/${tool.upgradeToId}`}
                  aria-label="舊版已停用，前往 Pro 版"
                  style={{
                    background: tokens.accent,
                    color: tokens.ink,
                    border: '2.5px solid #1a1a1a',
                    padding: '14px 26px',
                    borderRadius: 10,
                    fontSize: 16,
                    fontWeight: 900,
                    fontFamily: tokens.font.tc,
                    textDecoration: 'none',
                    boxShadow: '4px 4px 0 rgba(0,0,0,.4)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                  }}
                >
                  <span>🚀 改用 Pro 版</span>
                </Link>
              )}
              <button
                type="button"
                onClick={handleUseTool}
                style={{
                  background: isRetired ? tokens.paper : tokens.accent,
                  color: tokens.ink, // 黑字配橘底約 7:1；原白字只有 2.55:1
                  border: '2.5px solid #1a1a1a',
                  padding: isRetired ? '14px 20px' : '14px 26px',
                  borderRadius: 10,
                  fontSize: isRetired ? 14 : 16,
                  fontWeight: isRetired ? 700 : 900,
                  cursor: 'pointer',
                  fontFamily: tokens.font.tc,
                  boxShadow: isRetired ? '3px 3px 0 rgba(0,0,0,.3)' : '4px 4px 0 rgba(0,0,0,.4)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <span>{isRetired ? '開啟舊版（已停用）' : '⚡ 立即使用'}</span>
              </button>
              <button
                type="button"
                onClick={handleCopyLink}
                style={{
                  background: tokens.paper,
                  color: tokens.ink,
                  border: '2.5px solid #1a1a1a',
                  padding: '14px 20px',
                  borderRadius: 10,
                  fontSize: 14,
                  fontWeight: 700,
                  cursor: 'pointer',
                  fontFamily: tokens.font.tc,
                  boxShadow: '3px 3px 0 rgba(0,0,0,.3)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                }}
              >
                <span>📋 複製連結</span>
              </button>
              {canNativeShare && (
              <button
                  type="button"
                  onClick={handleShare}
                  style={{
                    background: tokens.paper,
                    color: tokens.ink,
                    border: '2.5px solid #1a1a1a',
                    padding: '14px 20px',
                    borderRadius: 10,
                    fontSize: 14,
                    fontWeight: 700,
                    cursor: 'pointer',
                    fontFamily: tokens.font.tc,
                    boxShadow: '3px 3px 0 rgba(0,0,0,.3)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  🔗 分享
                </button>
              )}
            </div>

            {/* 統計便利貼（搬到按鈕下方 — 對齊拍立得整列視覺中軸） */}
            {(stats || statsLoading) && (
              <div
                className="bulletin-detail-stats"
                style={{
                  marginTop: 22,
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  gap: 14,
                }}
              >
                <StatCard
                  tilt={-1.5}
                  pinColor={tokens.pin[0]}
                  bg={tokens.note.blue}
                  emoji="✨"
                  label="累計使用"
                  value={stats ? stats.totalClicks.toLocaleString() : '—'}
                  subtitle="次被點開"
                />
                <StatCard
                  tilt={1.2}
                  pinColor={tokens.pin[2]}
                  bg={tokens.note.green}
                  emoji="🕐"
                  label="最後使用"
                  value={
                    stats?.lastUsedAt
                      ? new Date(stats.lastUsedAt.toDate?.() ?? stats.lastUsedAt).toLocaleDateString('zh-TW')
                      : '尚無紀錄'
                  }
                  subtitle="最近一次點擊"
                />
              </div>
            )}
          </div>

          {/* 右側：標題 + 描述 + 標籤 */}
          <div style={{ minWidth: 0 }}>
            {/* 標題膠帶 */}
            <div style={{ marginBottom: 16 }}>
              <Tape color={tokens.note.yellowBright} angle={-2} width={200}>
                <span style={{ fontSize: 13 }}>📌 工具詳情 · TOOL</span>
              </Tape>
            </div>

            <h1
              style={{
                fontSize: 'clamp(28px, 3.5vw, 44px)',
                fontWeight: 900,
                color: tokens.ink,
                lineHeight: 1.15,
                margin: 0,
                fontFamily: tokens.font.tc,
                letterSpacing: '-0.02em',
              }}
            >
              {tool.title}
            </h1>

            {tool.upgradeFromId != null && (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  marginTop: 10,
                  padding: '5px 12px',
                  background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
                  color: '#fff',
                  border: '2px solid #1a1a1a',
                  borderRadius: 999,
                  fontSize: 12,
                  fontWeight: 900,
                  fontFamily: tokens.font.tc,
                  boxShadow: '2px 2px 0 rgba(0,0,0,.3)',
                  transform: 'rotate(-1deg)',
                }}
              >
                ✨ PRO 升級版
              </div>
            )}

            {/* 點擊統計徽章 */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                flexWrap: 'wrap',
                marginTop: 16,
              }}
            >
            {stats && stats.totalClicks > 0 && (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 16px',
                  background: tokens.accent,
                  color: tokens.ink,
                  border: '2px solid #1a1a1a',
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 800,
                  fontFamily: tokens.font.tc,
                  boxShadow: '2px 2px 0 rgba(0,0,0,.3)',
                  transform: 'rotate(-1deg)',
                }}
              >
                🔥 已被使用 {stats.totalClicks.toLocaleString()} 次
              </div>
            )}
            {blogPost && (
              <Link
                href={getBlogPostPath(blogPost)}
                onClick={(event) => {
                  event.preventDefault();
                  void handleReadIntro();
                }}
                aria-label={`閱讀 ${tool.title} 的詳細文章介紹`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 16px',
                  background: '#fff8e7',
                  color: '#7a4b12',
                  border: '2px solid #1a1a1a',
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 900,
                  fontFamily: tokens.font.tc,
                  textDecoration: 'none',
                  boxShadow: '2px 2px 0 rgba(0,0,0,.3)',
                  transform: 'rotate(1deg)',
                }}
              >
                <OptimizedIcon name="BookOpen" size={16} />
                閱讀文章
              </Link>
            )}
            {tool.upgradeToId != null && !isRetired && (
              <Link
                href={`/tool/${tool.upgradeToId}`}
                aria-label={`前往 ${tool.title} 的 Pro 升級版`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 16px',
                  background: '#f3ebff',
                  color: '#5b21b6',
                  border: '2px solid #1a1a1a',
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 900,
                  fontFamily: tokens.font.tc,
                  textDecoration: 'none',
                  boxShadow: '2px 2px 0 rgba(0,0,0,.3)',
                  transform: 'rotate(-1deg)',
                }}
              >
                🚀 已推出 Pro 版，功能更完整 →
              </Link>
            )}
            {repoUrl && (
              <a
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`查看 ${tool.title} 的開源原始碼（GitHub）`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '8px 16px',
                  background: '#eef6ff',
                  color: '#1e3a5f',
                  border: '2px solid #1a1a1a',
                  borderRadius: 999,
                  fontSize: 13,
                  fontWeight: 900,
                  fontFamily: tokens.font.tc,
                  textDecoration: 'none',
                  boxShadow: '2px 2px 0 rgba(0,0,0,.3)',
                  transform: 'rotate(-1deg)',
                }}
              >
                💻 開源原始碼
              </a>
            )}
            </div>

            {/* 舊版停用提醒（紅膠帶便條）：把 Pro 版當主要入口 */}
            {isRetired && (
              <div
                role="note"
                className="bulletin-retired-note"
                style={{
                  position: 'relative',
                  marginTop: 22,
                  padding: '20px 22px 18px',
                  background: '#fff1e6',
                  border: '2.5px solid #1a1a1a',
                  borderRadius: 6,
                  boxShadow: '4px 4px 0 rgba(0,0,0,.35)',
                  transform: 'rotate(-0.6deg)',
                  fontFamily: tokens.font.tc,
                  color: '#2a2a2a',
                }}
              >
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    top: -12,
                    left: 18,
                    padding: '3px 12px',
                    background: '#dc2626',
                    color: '#fff',
                    fontSize: 12,
                    fontWeight: 900,
                    letterSpacing: '0.08em',
                    border: '2px solid #1a1a1a',
                    transform: 'rotate(-3deg)',
                  }}
                >
                  ⚠️ 舊版已停用
                </div>
                <p style={{ margin: '4px 0 0', fontSize: 17, fontWeight: 900, color: '#9a1b1b', lineHeight: 1.5 }}>
                  這個舊版本已經不能用了，請改用 Pro 版！
                </p>
                <p style={{ margin: '8px 0 0', fontSize: 15, lineHeight: 1.75 }}>
                  {tool.retiredReason || '舊版已停止維護，請改用 Pro 版。'}
                  Pro 版可以貼上家長訊息或 LINE 截圖，選情境、調語氣，就能產生回覆草稿。
                </p>
                <Link
                  href={`/tool/${tool.upgradeToId}`}
                  aria-label="前往 Pro 版工具頁"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    marginTop: 14,
                    minHeight: 48,
                    padding: '10px 22px',
                    background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
                    color: '#fff',
                    border: '2.5px solid #1a1a1a',
                    borderRadius: 10,
                    fontSize: 16,
                    fontWeight: 900,
                    textDecoration: 'none',
                    boxShadow: '3px 3px 0 rgba(0,0,0,.4)',
                  }}
                >
                  🚀 前往 Pro 版 →
                </Link>
              </div>
            )}

            {/* 描述（白底便條 — Markdown 渲染） */}
            <div
              className="bulletin-tool-desc"
              style={{
                marginTop: 24,
                background: 'rgba(255,255,255,.92)',
                padding: '20px 24px',
                borderLeft: `5px solid ${tokens.accent}`,
                fontFamily: tokens.font.tc,
                fontSize: 16,
                color: '#2a2a2a',
                lineHeight: 1.8,
                boxShadow: '2px 2px 0 rgba(0,0,0,.12)',
              }}
            >
              {/* 排版套件載入前先預留接近完整介紹的高度（最多一個螢幕高）：
                  介紹從一小段摘要變成完整內容時，才不會把畫面下方的麵包屑與評論區整個往下推（CLS） */}
              <Suspense fallback={(
                <div style={{ minHeight: `min(${Math.round(descriptionLength * 0.85)}px, 100vh)` }}>
                  <p role="status">{tool.description}</p>
                </div>
              )}>
                <BulletinToolMarkdown description={tool.detailedDescription || tool.description} />
              </Suspense>
            </div>

            {/* 標籤 */}
            {tool.tags && tool.tags.length > 0 && (
              <div style={{ marginTop: 20, display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {tool.tags.map((tag, i) => (
                  <span
                    key={tag}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '5px 11px',
                      background: tokens.note[
                        ['yellow', 'blue', 'pink', 'green', 'orange'][i % 5] as 'yellow'
                      ],
                      color: tokens.muted2,
                      fontSize: 11.5,
                      fontWeight: 700,
                      fontFamily: tokens.font.tc,
                      borderRadius: 6,
                      border: '1px solid rgba(0,0,0,.15)',
                      boxShadow: '1px 1px 0 rgba(0,0,0,.15)',
                      transform: `rotate(${(i % 3 - 1) * 1.2}deg)`,
                    }}
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 老師常見問題（FAQ，與 FAQPage JSON-LD 同步） */}
        <ToolFaqSection toolId={tool.id} variant="bulletin" />

        {/* 麵包屑（膠帶風格） */}
        <section
          className="bulletin-detail-breadcrumb"
          style={{
            padding: '0 60px 20px',
            fontFamily: tokens.font.tc,
            fontSize: 13,
            color: tokens.muted2,
          }}
        >
          <Link href="/">
            <a style={{ color: tokens.navy, textDecoration: 'underline', fontWeight: 700 }}>
              🏠 公佈欄首頁
            </a>
          </Link>
          <span style={{ margin: '0 10px', opacity: 0.5 }}>→</span>
          <span>{categoryLabel}</span>
          <span style={{ margin: '0 10px', opacity: 0.5 }}>→</span>
          <span style={{ color: tokens.ink, fontWeight: 800 }}>{tool.title}</span>
        </section>

        {/* 相關推薦 — cork 風格 + fuse.js 模糊比對找最相似的 3 個工具（v3.6.286 移到評論區上方，先被看到） */}
        <div style={{ padding: '0 60px' }}>
          <BulletinRelatedTools current={tool} allTools={allTools || []} limit={3} />
        </div>

        {/* 評論區：預設收合成小膠囊，點開才掛載完整評論（v3.6.286） */}
        <ReviewsDisclosure
          key={tool.id}
          toolId={tool.id}
          className="bulletin-detail-reviews"
          buttonClassName="bulletin-reviews-toggle"
        >
          <section
            className="bulletin-detail-reviews-card"
            aria-label="使用者評論"
            style={{
              background: 'rgba(255,255,255,.92)',
              border: '2.5px solid #1a1a1a',
              borderRadius: 16,
              padding: '24px 28px',
              marginTop: 18,
              boxShadow: '4px 4px 0 rgba(0,0,0,.25)',
              position: 'relative',
            }}
          >
            <Pin color={tokens.pin[4]} size={18} style={{ top: -9, left: 30 }} />
            <Pin color={tokens.pin[1]} size={18} style={{ top: -9, right: 30 }} />
            <div style={{ marginBottom: 16 }}>
              <Tape color={tokens.note.pink} angle={-1.5} width={180}>
                <span style={{ fontSize: 13 }}>💬 使用者評論 · REVIEWS</span>
              </Tape>
            </div>
            <Suspense fallback={<p role="status">正在載入評論…</p>}>
              <ReviewList toolId={tool.id} toolTitle={tool.title} />
            </Suspense>
          </section>
        </ReviewsDisclosure>
        </main>

        <BulletinFooter />
      </BulletinBoard>
    </>
  );
}

// ── 統計便利貼子元件 ─────────────────────────────────
interface StatCardProps {
  tilt: number;
  pinColor: string;
  bg: string;
  emoji: string;
  label: string;
  value: string;
  subtitle: string;
}

function StatCard({ tilt, pinColor, bg, emoji, label, value, subtitle }: StatCardProps) {
  return (
    <div
      className="sticker-card"
      style={{
        background: bg,
        padding: '18px 20px',
        borderRadius: 8,
        transform: `rotate(${tilt}deg)`,
        boxShadow: '0 2px 3px rgba(0,0,0,.14), 4px 4px 0 rgba(0,0,0,.18)',
        position: 'relative',
        textAlign: 'center',
        fontFamily: tokens.font.tc,
      }}
    >
      <Pin color={pinColor} size={16} style={{ top: -8, left: '50%', marginLeft: -8 }} />
      <div style={{ fontSize: 36, marginBottom: 4 }}>{emoji}</div>
      <div
        style={{
          fontSize: 11,
          color: tokens.muted2,
          letterSpacing: '0.15em',
          fontWeight: 700,
          fontFamily: tokens.font.en,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontSize: 24,
          fontWeight: 900,
          color: tokens.ink,
          marginTop: 4,
          lineHeight: 1.2,
        }}
      >
        {value}
      </div>
      <div style={{ fontSize: 11, color: tokens.muted2, marginTop: 2 }}>{subtitle}</div>
    </div>
  );
}

export default BulletinToolDetail;
