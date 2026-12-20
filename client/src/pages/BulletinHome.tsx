/**
 * BulletinHome — E2 公佈欄版首頁
 *
 * 整合策略：
 * - 複用所有現有 hooks（useFavorites、useRecentTools、useKeyboardShortcuts 等）
 * - 複用同一份 tools.json 資料來源（工具數量自動從 JSON 讀取）
 * - 同步篩選狀態至 URL（與舊版相容）
 * - 視覺層全面改為 Bulletin 系列元件
 *
 * 保留功能：雲端收藏同步、PWA 自動更新、鍵盤快捷鍵、搜尋、分類篩選、排序、URL 同步、許願池（LINE Bot）
 */

import { useState, useMemo, useEffect, useRef, useCallback, lazy, Suspense } from 'react';
import { useQuery } from '@tanstack/react-query';
import type { EducationalTool } from '@/lib/data';
import { HOME_CATALOGUE_QUERY_KEY, fetchHomeCatalogue } from '@/lib/toolCatalogue';
import { useFavorites } from '@/hooks/useFavorites';
import { useRecentTools } from '@/hooks/useRecentTools';
import { useAutoPopupReady } from '@/hooks/useAutoPopupReady';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { useSortOptions } from '@/hooks/useSortOptions';
import { useToolClickStats } from '@/hooks/useToolClickStats';
import { useVisitorStats } from '@/hooks/useVisitorStats';
import { useToast } from '@/hooks/use-toast';
import { getMilestonePhase } from '@/lib/visitorMilestones';

import { BulletinBoard } from '@/components/bulletin/BulletinBoard';
import { BulletinHeader } from '@/components/bulletin/BulletinHeader';
import { BulletinHero } from '@/components/bulletin/BulletinHero';
import { BulletinMilestone100 } from '@/components/bulletin/BulletinMilestone100';
import { BulletinVisitorCelebrationBanner } from '@/components/bulletin/BulletinVisitorCelebrationBanner';
import { BulletinSpeechBanner } from '@/components/bulletin/BulletinSpeechBanner';
import { BulletinQuickNav } from '@/components/bulletin/BulletinQuickNav';
import { BulletinLeaderboard } from '@/components/bulletin/BulletinLeaderboard';
import { BulletinWishPool } from '@/components/bulletin/BulletinWishPool';
// 工具地圖已改手刻 SVG（不再帶 recharts），直接打包進首頁；掛載時機由 DeferUntilVisible 的 mountOnIdle 控制
import { BulletinSiteStats } from '@/components/bulletin/BulletinSiteStats';
import { DeferUntilVisible } from '@/components/DeferUntilVisible';
import { BulletinBlogEntry } from '@/components/bulletin/BulletinBlogEntry';
import { BulletinDeploymentEcosystem } from '@/components/bulletin/BulletinDeploymentEcosystem';
import { BulletinSearchBar } from '@/components/bulletin/BulletinSearchBar';
import { BulletinCategoryFilter } from '@/components/bulletin/BulletinCategoryFilter';
import { BulletinToolGrid } from '@/components/bulletin/BulletinToolGrid';
import { BulletinFooter } from '@/components/bulletin/BulletinFooter';
import { AudienceOnboardingWizard } from '@/components/audience/AudienceOnboardingWizard';
import { AudienceProfileBadge } from '@/components/audience/AudienceProfileBadge';
import { AudienceRecommendationStrip } from '@/components/audience/AudienceRecommendationStrip';
import { AudienceEntryCard } from '@/components/audience/AudienceEntryCard';
import { LatestToolsShowcase } from '@/components/LatestToolsShowcase';
import { tokens } from '@/design/tokens';
import { LoadingProgress } from '@/components/LoadingProgress';
import { markHomeEntryForEngagementNotifications } from '@/lib/analytics';
import type { AudienceProfile } from '@/lib/audienceProfile';
import {
  dismissAudienceWizardForSession,
  isAudienceRePrompt,
  readAudienceProfile,
  saveAudienceProfile,
  shouldAutoOpenAudienceWizard,
  snoozeAudienceRePrompt,
} from '@/lib/audienceProfileStorage';


const KeyboardShortcutsDialog = lazy(() =>
  import('@/components/KeyboardShortcutsDialog').then((m) => ({ default: m.KeyboardShortcutsDialog }))
);

// ── URL Query String 同步 ─────────────────────────────────────────
function readUrlFilters() {
  const params = new URLSearchParams(window.location.search);
  return {
    category: params.get('category') || null,
    tags: params.get('tag') ? params.get('tag')!.split(',').filter(Boolean) : [],
    query: params.get('q') || '',
    favorites: params.get('favorites') === '1',
  };
}

function writeUrlFilters({
  category,
  tags,
  query,
  favorites,
}: {
  category: string | null;
  tags: string[];
  query: string;
  favorites: boolean;
}) {
  const params = new URLSearchParams();
  if (category) params.set('category', category);
  if (tags.length > 0) params.set('tag', tags.join(','));
  if (query) params.set('q', query);
  if (favorites) params.set('favorites', '1');
  const search = params.toString();
  const newUrl = window.location.pathname + (search ? '?' + search : '');
  window.history.replaceState(null, '', newUrl);
}

export function BulletinHome() {
  const initialFilters = useMemo(() => readUrlFilters(), []);
  const { toast } = useToast();

  const [searchQuery, setSearchQuery] = useState(initialFilters.query);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(initialFilters.category);
  const [showFavorites, setShowFavorites] = useState(initialFilters.favorites);
  const [showShortcutsDialog, setShowShortcutsDialog] = useState(false);
  const [showLatestTools, setShowLatestTools] = useState(false);
  // 角落「新上架」小提示正在顯示時，導覽提示卡先等它收起（手機上兩張都貼在底部）
  const [latestNudgeVisible, setLatestNudgeVisible] = useState(false);
  const [latestAutoEligible, setLatestAutoEligible] = useState(() =>
    !['q', 'category', 'tag', 'favorites', 'wish'].some(key => new URLSearchParams(window.location.search).has(key))
  );
  const [showWishingWellFromShortcut, setShowWishingWellFromShortcut] = useState(false);
  const [selectedToolIndex, setSelectedToolIndex] = useState(0);
  const [audienceProfile, setAudienceProfile] = useState(() => readAudienceProfile());
  // 自動彈窗（族群推薦精靈、最新上架）不在進站時就蓋住畫面：等第一次互動（停手後）才開，
  // 完全沒互動則等 60 秒保底；否則精靈會成為手機版的「最大內容」並拖慢首次繪製（本機實驗 LCP 12.4→6.0 秒）。
  const autoPopupReady = useAutoPopupReady();
  // 要不要自動開精靈，照舊在進站當下依網址與儲存狀態判定；只是真正開啟延到 autoPopupReady
  const [wizardAutoPending, setWizardAutoPending] = useState(() =>
    shouldAutoOpenAudienceWizard(new URLSearchParams(window.location.search))
  );
  const [showAudienceWizard, setShowAudienceWizard] = useState(false);
  useEffect(() => {
    if (!autoPopupReady || !wizardAutoPending) return;
    setShowAudienceWizard(true);
    setWizardAutoPending(false);
  }, [autoPopupReady, wizardAutoPending]);
  // 這次開啟是「隔幾天回訪的重問」而不是「首次引導」：換文案，
  // 而且被關掉時要延後幾天（不是每次進站都攔）。
  const [isAudienceReturnVisit, setIsAudienceReturnVisit] = useState(() => isAudienceRePrompt());
  const [highlightedToolId, setHighlightedToolId] = useState<number | null>(null);
  const [toolLocationStatus, setToolLocationStatus] = useState<'locating' | 'not-found' | null>(null);
  const highlightTimeoutRef = useRef<number | null>(null);
  const locateRetryRef = useRef<number | null>(null);

  useEffect(() => {
    markHomeEntryForEngagementNotifications();
  }, []);
  useEffect(() => () => {
    if (highlightTimeoutRef.current !== null) window.clearTimeout(highlightTimeoutRef.current);
    if (locateRetryRef.current !== null) window.clearTimeout(locateRetryRef.current);
  }, []);

  // 自動開啟許願池對話框：支援三種觸發來源
  // 1. sessionStorage 'openWishOnLoad' 旗標（由 /wish/ 靜態頁設定，避免 URL 跳轉）
  // 2. ?wish=1 query string（相容舊分享連結 / 手動輸入）
  // 3. 使用者手動點開（另外處理）
  useEffect(() => {
    // 優先讀 sessionStorage 旗標（新式，無 URL 跳轉）
    try {
      if (sessionStorage.getItem('openWishOnLoad') === '1') {
        sessionStorage.removeItem('openWishOnLoad');
        setShowWishingWellFromShortcut(true);
        return;
      }
    } catch { /* 私密模式可能阻擋 sessionStorage */ }

    // 舊版相容：?wish=1 query string
    const params = new URLSearchParams(window.location.search);
    if (params.get('wish') === '1') {
      setShowWishingWellFromShortcut(true);
      params.delete('wish');
      const search = params.toString();
      window.history.replaceState(null, '', window.location.pathname + (search ? '?' + search : ''));
    }
  }, []);

  // 告訴「第一次來嗎？」導覽提示卡：目前有沒有別的彈窗開著或排隊中（精靈、新上架展示、說明窗…），
  // 有的話導覽卡先等，避免三個彈窗疊在一起。導覽卡在 TourProvider（頁面最外層），所以用 body 屬性＋事件溝通。
  const homePopupBusy =
    showAudienceWizard || wizardAutoPending || showLatestTools || latestNudgeVisible || showShortcutsDialog ||
    showWishingWellFromShortcut || highlightedToolId !== null;
  useEffect(() => {
    document.body.dataset.homePopup = homePopupBusy ? 'busy' : 'idle';
    window.dispatchEvent(new Event('home-popup-change'));
  }, [homePopupBusy]);
  useEffect(() => () => {
    delete document.body.dataset.homePopup;
    window.dispatchEvent(new Event('home-popup-change'));
  }, []);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const { favorites, toggleFavorite } = useFavorites();
  const { recentIds, addToRecent } = useRecentTools();
  const { currentSort, sortTools } = useSortOptions();
  const { clicksById, deltas7d, hasDeltaHistory } = useToolClickStats();
  const { totalVisits, hasValue: hasVisitorValue, milestonesReachedAt } = useVisitorStats();
  const isVisitorCelebrating =
    hasVisitorValue && getMilestonePhase(totalVisits, milestonesReachedAt).phase === 'celebrating';

  // URL 雙向同步
  useEffect(() => {
    writeUrlFilters({ category: selectedCategory, tags: [], query: searchQuery, favorites: showFavorites });
  }, [selectedCategory, searchQuery, showFavorites]);

  // 從 API 取得工具
  // 首頁只讀輕量清單（沒有長介紹）；完整資料由各工具頁自己載入
  const { data: toolsData, isLoading } = useQuery({
    queryKey: HOME_CATALOGUE_QUERY_KEY,
    queryFn: async () => {
      try {
        return await fetchHomeCatalogue();
      } catch (err) {
        console.error('數據獲取失敗:', err);
        throw err;
      }
    },
    staleTime: 300000,
  });

  // 將 Firestore 即時點擊數合併進 tools 陣列（每張卡片的 👆 顯示才能即時更新）
  // 同時合併「近 7 日新增點擊」(deltas7d) 供推薦精靈的 trending 訊號使用（P0-3）
  const toolsWithStats = useMemo(() => {
    if (!toolsData) return [];
    if (clicksById.size === 0 && deltas7d.size === 0) return toolsData;
    return toolsData.map((tool) => ({
      ...tool,
      totalClicks: clicksById.get(tool.id) ?? tool.totalClicks ?? 0,
      recentClicks: deltas7d.get(tool.id) ?? tool.recentClicks ?? 0,
    }));
  }, [toolsData, clicksById, deltas7d]);

  // 計算各分類工具數量
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    toolsWithStats.forEach((tool) => {
      counts[tool.category] = (counts[tool.category] || 0) + 1;
    });
    return counts;
  }, [toolsWithStats]);

  // 篩選（使用含 Firestore 點擊數的 toolsWithStats）
  const filteredTools = useMemo(() => {
    let result = toolsWithStats;
    if (showFavorites) result = result.filter((t) => favorites.includes(t.id));
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q) ||
          t.tags?.some((tag) => tag.toLowerCase().includes(q))
      );
    }
    if (selectedCategory) result = result.filter((t) => t.category === selectedCategory);
    return result;
  }, [toolsWithStats, searchQuery, selectedCategory, showFavorites, favorites]);

  const sortedTools = useMemo(() => sortTools(filteredTools), [filteredTools, sortTools, currentSort]);

  // 鍵盤快捷鍵（複用既有 hook）
  useKeyboardShortcuts({
    onSearch: () => searchInputRef.current?.focus(),
    onClearSearch: () => setSearchQuery(''),
    onShowHelp: () => setShowShortcutsDialog(true),
    onToggleFavorite: () => {
      const currentTool = sortedTools[selectedToolIndex];
      if (currentTool) toggleFavorite(currentTool.id);
    },
    onNavigateUp: () => setSelectedToolIndex((prev) => Math.max(0, prev - 1)),
    onNavigateDown: () =>
      setSelectedToolIndex((prev) => Math.min(sortedTools.length - 1, prev + 1)),
    onOpenSelected: () => {
      const currentTool = sortedTools[selectedToolIndex];
      if (currentTool) {
        window.open(currentTool.url, '_blank');
        addToRecent(currentTool.id);
      }
    },
  });

  // 收藏切換按鈕（公佈欄版）
  const favoriteCount = favorites.length;

  // 點擊分類 / 收藏切換時，自動捲動到工具網格區
  // 尊重 prefers-reduced-motion
  const scrollToGrid = useCallback(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = document.querySelector('[data-tour="tools-grid"]');
    if (!target) return;
    // 延遲一點讓 React 重新渲染後再捲動，避免捲到不穩定的位置
    setTimeout(() => {
      target.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start',
      });
    }, 120);
  }, []);

  const handleCategoryChange = useCallback(
    (cat: string | null) => {
      setSelectedCategory(cat);
      scrollToGrid();
    },
    [scrollToGrid]
  );

  const handleFavoritesToggle = useCallback(() => {
    setShowFavorites((prev) => !prev);
    scrollToGrid();
  }, [scrollToGrid]);

  const dismissAudienceWizard = useCallback(() => {
    if (isAudienceReturnVisit) snoozeAudienceRePrompt();
    else dismissAudienceWizardForSession();
    setShowAudienceWizard(false);
  }, [isAudienceReturnVisit]);

  const completeAudienceProfile = useCallback((profile: AudienceProfile) => {
    const storedProfile = saveAudienceProfile(profile);
    setAudienceProfile(storedProfile);
    setIsAudienceReturnVisit(false);
  }, []);

  const locateRecommendedTool = useCallback((toolId: number) => {
    setLatestAutoEligible(false);
    setSearchQuery('');
    setSelectedCategory(null);
    setShowFavorites(false);
    setShowAudienceWizard(false);
    if (highlightTimeoutRef.current !== null) window.clearTimeout(highlightTimeoutRef.current);
    if (locateRetryRef.current !== null) window.clearTimeout(locateRetryRef.current);
    setHighlightedToolId(toolId);
    setToolLocationStatus('locating');
    let attempts = 0;
    const findAndFocus = () => {
      const card = document.querySelector<HTMLElement>(`.bulletin-tool-card[data-tool-id="${toolId}"]`);
      if (!card) {
        attempts += 1;
        if (attempts < 30) {
          locateRetryRef.current = window.setTimeout(findAndFocus, 100);
          return;
        }
        setToolLocationStatus('not-found');
        locateRetryRef.current = window.setTimeout(() => setToolLocationStatus(null), 5000);
        return;
      }
      const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      // 畫面外的卡片用 content-visibility:auto 先以 460px 估高，捲過去時才換成真實高度，
      // 目標卡會一路飄移（實測新上架 #132 停在中央上方 533px，被搜尋列蓋住）。
      // 定位前先讓整排卡片排版取得真實位置，捲動停下後再核對一次。
      // data-locating 定位後就保留：拿掉會讓畫面外的卡片退回 460px 估高，
      // 手機卡片實高約 336px，整欄一下子長高近萬像素，目標又被推走（v3.6.186 實測偏 9,686px）。
      const grid = card.closest<HTMLElement>('.bulletin-tool-grid');
      grid?.setAttribute('data-locating', '');
      void grid?.offsetHeight;
      card.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'center' });
      card.focus({ preventScroll: true });
      setToolLocationStatus(null);
      let settled = false;
      const settle = () => {
        if (settled) return;
        settled = true;
        window.removeEventListener('scrollend', settle);
        const rect = card.getBoundingClientRect();
        // 捲動途中改點了別張卡：不要把畫面拉回這張
        const stillTarget = card.isConnected && card.classList.contains('audience-tool-highlight');
        if (stillTarget && Math.abs(rect.top + rect.height / 2 - window.innerHeight / 2) > 60) {
          card.scrollIntoView({ behavior: 'auto', block: 'center' });
        }
      };
      window.addEventListener('scrollend', settle);
      // 不支援 scrollend 的瀏覽器（Safari）或根本不需要捲動時的保底
      locateRetryRef.current = window.setTimeout(settle, prefersReduced ? 100 : 1600);
    };
    locateRetryRef.current = window.setTimeout(findAndFocus, 120);
    highlightTimeoutRef.current = window.setTimeout(() => {
      setHighlightedToolId(null);
      highlightTimeoutRef.current = null;
    }, 6000);
  }, []);

  const reselectAudience = useCallback(() => {
    setHighlightedToolId(null);
    // 使用者主動點「重選」＝他想改東西 → 走完整精靈，不要停在「還是老樣子嗎」那一頁
    setIsAudienceReturnVisit(false);
    setShowAudienceWizard(true);
  }, []);

  return (
    <BulletinBoard allowSticky>
      {/* 搜尋 */}
      <BulletinSearchBar
        ref={searchInputRef}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchSubmit={scrollToGrid}
        resultCount={filteredTools.length}
        totalCount={toolsWithStats.length}
      />
      {/* 站名用 div：首頁唯一的 h1 是 Hero 的「教育科技創新專區」（2026-11-24 全站檢測：一頁兩個 h1） */}
      <BulletinHeader titleAs="div" />
      <LatestToolsShowcase
        tools={toolsWithStats}
        blocked={showAudienceWizard || wizardAutoPending || showShortcutsDialog || showWishingWellFromShortcut || highlightedToolId !== null}
        autoEligible={latestAutoEligible && autoPopupReady}
        open={showLatestTools}
        onOpenChange={setShowLatestTools}
        onNudgeVisibleChange={setLatestNudgeVisible}
        onLocateTool={locateRecommendedTool}
      />
      <BulletinMilestone100
        onWishClick={() => setShowWishingWellFromShortcut(true)}
        compact={isVisitorCelebrating}
      />
      <BulletinVisitorCelebrationBanner onWishClick={() => setShowWishingWellFromShortcut(true)} />
      <BulletinSpeechBanner />
      <main id="main-content">
      <BulletinHero toolCount={toolsWithStats.length} />

      {/* 還沒選過身分 → 給常駐入口（精靈原本只有自動彈出一條路，關掉就找不回來了）。
          擺在 Hero 正下方、快速跳到列之前，進站不必捲動就看得到。
          已經選過 → 下方徽章本身就帶「重新設定」，不必再多一張卡 */}
      {!audienceProfile && <AudienceEntryCard onStart={reselectAudience} />}

      <BulletinQuickNav onFindTools={audienceProfile ? undefined : reselectAudience} />

      {audienceProfile && (
        <div className="audience-profile-badge-wrap">
          <AudienceProfileBadge profile={audienceProfile} onReselect={reselectAudience} />
        </div>
      )}

      {audienceProfile && !showLatestTools && (
        <AudienceRecommendationStrip
          profile={audienceProfile}
          tools={toolsWithStats}
          recentToolIds={recentIds}
          onLocateTool={locateRecommendedTool}
          onReselect={reselectAudience}
        />
      )}

      {/* 排行榜 + 工具地圖 + 許願池 */}
      <div
        id="ranking"
        className="bulletin-sections-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 40,
          padding: '20px 60px 12px',
          scrollMarginTop: 20,
        }}
      >
        {/* 首屏以下的區塊讓出首次繪製：捲到附近或頁面閒置時（先到先觸發）才掛載；錨點 id 留在外層 */}
        <DeferUntilVisible minHeight={540} mountOnIdle>
          <BulletinLeaderboard
            tools={toolsWithStats}
            deltas7d={deltas7d}
            hasDeltaHistory={hasDeltaHistory}
          />
        </DeferUntilVisible>
        <DeferUntilVisible minHeight={540} mountOnIdle>
          <BulletinWishPool />
        </DeferUntilVisible>
      </div>

      {/* 工具地圖 + 教學情境長文 兩欄並排 */}
      <div
        id="stats"
        className="bulletin-sections-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr',
          gap: 40,
          padding: '0 60px 30px',
          scrollMarginTop: 20,
        }}
      >
        <DeferUntilVisible minHeight={360} mountOnIdle>
          <BulletinSiteStats onCategoryClick={(cat) => handleCategoryChange(cat)} />
        </DeferUntilVisible>
        <div id="blog" style={{ scrollMarginTop: 20 }}>
          <DeferUntilVisible minHeight={380} mountOnIdle>
            <BulletinBlogEntry />
          </DeferUntilVisible>
        </div>
      </div>

      {/* 部署生態系全圖 — 5 大平台便利貼牆 */}
      <div className="bulletin-deployment-wrapper" style={{ padding: '0 60px 30px' }}>
        <DeferUntilVisible minHeight={700} mountOnIdle>
          <BulletinDeploymentEcosystem />
        </DeferUntilVisible>
      </div>



      {/* 分類篩選 + 我的收藏切換 */}
      <BulletinCategoryFilter
        selected={selectedCategory}
        onChange={handleCategoryChange}
        categoryCounts={categoryCounts}
      />

      <div style={{ padding: '0 60px 10px' }} className="bulletin-favorite-toggle">
        <button
          type="button"
          onClick={handleFavoritesToggle}
          aria-pressed={showFavorites}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            padding: '8px 16px',
            background: showFavorites ? tokens.red : '#fff',
            color: showFavorites ? '#fff' : tokens.red,
            border: `2px solid ${tokens.red}`,
            borderRadius: 999,
            fontSize: 13,
            fontWeight: 700,
            fontFamily: tokens.font.tc,
            cursor: 'pointer',
            boxShadow: showFavorites ? '3px 3px 0 rgba(0,0,0,.25)' : '2px 2px 0 rgba(0,0,0,.12)',
          }}
        >
          {showFavorites ? '💖' : '♡'}
          <span>只看我的收藏</span>
          <span style={{ fontFamily: tokens.font.en, fontSize: 11, opacity: 0.8 }}>
            {favoriteCount}
          </span>
        </button>
      </div>

      {/* 工具網格 */}
      <div id="tools" style={{ scrollMarginTop: 20 }}>
        {toolLocationStatus && <div className={`audience-tool-location-status is-${toolLocationStatus}`} role="status" aria-live="polite">
          {toolLocationStatus === 'locating' ? '📍 正在帶你找到推薦工具…' : '找不到這張工具卡，請稍後再試一次。'}
        </div>}
        {isLoading ? (
          <LoadingProgress phase="content" title="正在整理你的工具公佈欄" />
        ) : (
          <BulletinToolGrid
            tools={sortedTools}
            highlightedToolId={highlightedToolId}
            resetKey={`${searchQuery}|${selectedCategory ?? ''}|${showFavorites}|${currentSort}`}
            emptyContext={{ query: searchQuery, favoritesOnly: showFavorites, category: selectedCategory }}
            onClearSearch={() => setSearchQuery('')}
            onShowAll={() => {
              setSearchQuery('');
              setSelectedCategory(null);
              setShowFavorites(false);
            }}
          />
        )}
      </div>

      </main>

      <BulletinFooter />

      {/* 許願池對話框（從快捷鍵或 ?wish=1 開啟） */}
      {showWishingWellFromShortcut && (
        <Suspense fallback={null}>
          {(() => {
            const WishingWellDialog = lazy(() =>
              import('@/components/WishingWellDialog').then((m) => ({
                default: m.WishingWellDialog,
              }))
            );
            return (
              <WishingWellDialog
                open={showWishingWellFromShortcut}
                onOpenChange={setShowWishingWellFromShortcut}
              />
            );
          })()}
        </Suspense>
      )}

      {showShortcutsDialog && (
        <Suspense fallback={null}>
          <KeyboardShortcutsDialog open={showShortcutsDialog} onOpenChange={setShowShortcutsDialog} />
        </Suspense>
      )}

      <AudienceOnboardingWizard
        open={showAudienceWizard}
        tools={toolsWithStats}
        onComplete={completeAudienceProfile}
        onDismiss={dismissAudienceWizard}
        onLocateTool={locateRecommendedTool}
        recentToolIds={recentIds}
        returningProfile={isAudienceReturnVisit && audienceProfile ? audienceProfile : undefined}
      />
    </BulletinBoard>
  );
}
