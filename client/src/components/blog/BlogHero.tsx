import { Link } from 'wouter';

interface BlogHeroProps {
  kicker: string;
  title: string;
  excerpt: string;
  emoji?: string;
  date: string;        // ISO
  readingMinutes: number;
  views?: number;
  promptCopies?: number;
  author?: string;
  tags?: string[];
  variant?: 'editorial' | 'sticky';
  /** 麵包屑前一層的 label / href（預設「部落格」/ "/blog"） */
  crumbHref?: string;
  crumbLabel?: string;
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('zh-TW', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    });
  } catch {
    return iso;
  }
}

export function BlogHero({
  kicker,
  title,
  excerpt,
  emoji,
  date,
  readingMinutes,
  views,
  promptCopies,
  author = '阿凱',
  tags = [],
  variant = 'editorial',
  crumbHref = '/blog',
  crumbLabel = '部落格',
}: BlogHeroProps) {
  const cls = variant === 'sticky' ? 'bp-hero bp-hero--sticky' : 'bp-hero';

  return (
    <>
      <Link href={crumbHref} className="bp-crumb" aria-label={`回到${crumbLabel}列表`}>
        <span className="bp-crumb__arrow" aria-hidden="true">←</span>
        <span className="bp-crumb__label">回{crumbLabel}</span>
        {kicker && (
          <span className="bp-crumb__path">
            <span className="bp-crumb__sep" aria-hidden="true">·</span>
            <span className="bp-crumb__context">{kicker.split('·')[0].trim()}</span>
          </span>
        )}
      </Link>

      <div className={cls}>
        {variant === 'editorial' && emoji && (
          <div className="bp-hero__emoji-sticker" aria-hidden="true">{emoji}</div>
        )}

        <div className="bp-hero__kicker">{kicker}</div>

        <h1 className="bp-hero__title">{title}</h1>

        {excerpt && <p className="bp-hero__excerpt">{excerpt}</p>}

        <div className="bp-hero__meta">
          <span className="bp-hero__meta-item">
            <span className="bp-hero__author-pic" aria-hidden="true">凱</span>
            <span>{author}老師</span>
          </span>
          <span className="bp-hero__meta-dot" aria-hidden="true" />
          <span className="bp-hero__meta-item">📅 {formatDate(date)}</span>
          <span className="bp-hero__meta-dot" aria-hidden="true" />
          <span className="bp-hero__meta-item">📖 {readingMinutes} 分鐘閱讀</span>
          {typeof views === 'number' && (
            <>
              <span className="bp-hero__meta-dot" aria-hidden="true" />
              <span className="bp-hero__meta-item" title="這篇文章的累計點閱人次">
                👁️ {views.toLocaleString('zh-TW')} 次點閱
              </span>
            </>
          )}
          {typeof promptCopies === 'number' && (
            <>
              <span className="bp-hero__meta-dot" aria-hidden="true" />
              <span
                className="bp-hero__meta-item"
                title="有多少人複製這篇的 AI 開發提示詞去客製化自己的版本"
              >
                🤖 {promptCopies.toLocaleString('zh-TW')} 次 AI 複製
              </span>
            </>
          )}
        </div>

        {tags.length > 0 && (
          <div className="bp-hero__tags">
            {tags.map((tag) => (
              <span key={tag} className="bp-tag">#{tag}</span>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
