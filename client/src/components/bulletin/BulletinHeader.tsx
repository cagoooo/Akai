import { tokens } from '@/design/tokens';
import { Tape } from '@/components/primitives/Tape';
import { SchoolLogo } from './SchoolLogo';
import { ThreadsHeaderButton } from './BulletinThreadsFollow';

/**
 * 公佈欄頁首：校徽 + 站名 + 副標；右側是「追蹤阿凱老師的 Threads」按鈕 + E2 公佈欄膠帶
 * 訪客計數交給既有 VisitorCounter 元件（在 Home.tsx 層級渲染）
 */
/**
 * titleAs：預設 h1（首頁用）。部落格等內頁自己已有 h1，傳 "div" 避免同頁兩個 h1，樣式不變。
 */
export function BulletinHeader({ titleAs = 'h1' }: { titleAs?: 'h1' | 'div' }) {
  const Title = titleAs;
  return (
    <header
      style={{
        padding: '60px 60px 30px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 24,
        flexWrap: 'wrap',
      }}
      className="bulletin-header"
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 20, flexWrap: 'wrap' }}>
        <a
          href="https://www.smes.tyc.edu.tw/modules/school/index.php?department_id=2&zone_id=0&page_id=2&content_id=11&type=news&from_op=all_news#a5"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="前往石門國小官方網站（另開新視窗）"
          title="前往石門國小官方網站"
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            background: '#fff',
            border: '3px solid #1a1a1a',
            display: 'grid',
            placeItems: 'center',
            overflow: 'hidden',
            boxSizing: 'border-box',
            padding: 3,
            boxShadow: '2px 2px 0 rgba(0,0,0,.3), 0 5px 10px rgba(0,0,0,.18)',
            transform: 'rotate(-3deg)',
            flexShrink: 0,
            cursor: 'pointer',
            transition: 'transform .2s ease, box-shadow .2s ease',
            textDecoration: 'none',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1.08) rotate(0deg)';
            (e.currentTarget as HTMLAnchorElement).style.boxShadow = '3px 3px 0 rgba(0,0,0,.35), 0 8px 14px rgba(0,0,0,.25)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.transform = 'scale(1) rotate(-3deg)';
            (e.currentTarget as HTMLAnchorElement).style.boxShadow = '2px 2px 0 rgba(0,0,0,.3), 0 5px 10px rgba(0,0,0,.18)';
          }}
        >
          <SchoolLogo
            eager
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        </a>

        <div>
          <Title
            className="bulletin-header-title"
            style={{
              fontFamily: tokens.font.tc,
              fontSize: 28,
              fontWeight: 900,
              margin: 0,
              lineHeight: 1.2,
              color: tokens.ink,
              letterSpacing: '0.02em',
            }}
          >
            阿凱老師 · 教育科技專區
          </Title>
          <div
            style={{
              fontFamily: tokens.font.en,
              fontSize: 12,
              fontWeight: 700,
              color: tokens.muted,
              letterSpacing: '0.25em',
              marginTop: 4,
              textTransform: 'uppercase',
            }}
          >
            SHIHMEN ELEMENTARY · EDUCATIONAL TECH
          </div>
        </div>
      </div>

      <div className="bulletin-header-side">
        <ThreadsHeaderButton />
        <div className="bulletin-header-e2">
          <Tape color={tokens.note.yellow} angle={3} width={180}>
            <span style={{ fontSize: 13 }}>📌 E2 公佈欄</span>
          </Tape>
        </div>
      </div>
    </header>
  );
}
