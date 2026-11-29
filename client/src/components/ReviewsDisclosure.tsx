/**
 * ReviewsDisclosure —— 工具頁「評論與評分」收合膠囊（v3.6.286）
 *
 * 為什麼要收合：
 *   後台觀察評論區幾乎沒人使用，卻佔掉一大塊版面，把「其他推薦」與頁尾擠到很下面。
 *   改成預設只顯示一顆小膠囊「💬 評論與評分 ★ 5.0（1）」，點開才掛載完整評論區。
 *
 * 資料載入：
 *   收合時只用 getToolRating 讀一份統計文件（平均星等＋則數）；
 *   完整評論列表（getReviews）、撰寫表單、即時計票訂閱都在 children 裡，展開才 render。
 *   queryKey 與 ReviewList 相同（['toolRating', toolId]），展開後直接共用快取不重抓。
 *
 * 換工具時請在外層加 key={toolId}，讓展開狀態回到收合。
 */
import { useId, useState, type ReactNode } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getToolRating, type ToolRating } from '@/lib/reviewService';

interface Props {
  toolId: number;
  /** 展開後的完整評論區；收合時完全不 render（不載入、不佔空間） */
  children: ReactNode;
  className?: string;
  buttonClassName?: string;
  panelClassName?: string;
}

/** 膠囊上的文字：有評論顯示平均與則數，沒有就邀請寫第一則 */
export function getReviewSummary(rating: ToolRating | null | undefined, loading: boolean) {
  const total = rating?.totalReviews ?? 0;
  if (loading) {
    return { text: '評論與評分', stars: null, count: null, label: '評論與評分' };
  }
  if (!rating || total <= 0) {
    return { text: '尚無評論，寫第一則', stars: null, count: null, label: '評論與評分：尚無評論，寫第一則' };
  }
  const avg = (Number(rating.averageRating) || 0).toFixed(1);
  return {
    text: '評論與評分',
    stars: `★ ${avg}`,
    count: `（${total}）`,
    label: `評論與評分：平均 ${avg} 顆星，共 ${total} 則評論`,
  };
}

export function ReviewsDisclosure({ toolId, children, className, buttonClassName, panelClassName }: Props) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const { data: rating, isLoading } = useQuery({
    queryKey: ['toolRating', toolId],
    queryFn: () => getToolRating(toolId),
  });
  const summary = getReviewSummary(rating, isLoading);

  return (
    <div className={className}>
      <button
        type="button"
        className={buttonClassName}
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={summary.label}
        data-state={open ? 'open' : 'closed'}
        onClick={() => setOpen((v) => !v)}
      >
        <span aria-hidden="true">💬</span>
        <span>{summary.text}</span>
        {summary.stars && <span data-part="stars">{summary.stars}</span>}
        {summary.count && <span data-part="count">{summary.count}</span>}
        <span data-part="chevron" aria-hidden="true">▾</span>
      </button>
      <div id={panelId} className={panelClassName} hidden={!open}>
        {open ? children : null}
      </div>
    </div>
  );
}
