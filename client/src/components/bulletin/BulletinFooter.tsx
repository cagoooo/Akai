import { tokens } from '@/design/tokens';
import { Tape } from '@/components/primitives/Tape';
import { Pin } from '@/components/primitives/Pin';
import { useVersionCheck } from '@/hooks/useVersionCheck';
import { SchoolLogo } from './SchoolLogo';
import { BulletinInternalLinks } from './BulletinInternalLinks';
import { FooterSupportNote } from './BulletinSupport';
import { AKAI_THREADS_URL, ThreadsFollowCard } from './BulletinThreadsFollow';

const SCHOOL_URL = 'https://www.smes.tyc.edu.tw/modules/school/index.php?department_id=2&zone_id=0&page_id=2&content_id=11&type=news&from_op=all_news#a5';
const SCHOOL_MAPS_URL = 'https://maps.app.goo.gl/D9hqL2eakDLC8ko46';
/** 石門國小官方社群（網址以學校官網首頁的連結為準）＋阿凱老師個人 Threads＋本站原始碼
 *  標籤要分清楚：FB／YouTube 是學校官方，Threads 是阿凱老師個人帳號 */
const SCHOOL_SOCIAL_LINKS = [
  { href: 'https://www.facebook.com/tycsmes', icon: '📘', label: '石門 FB 粉專', aria: '石門國小 Facebook 粉絲專頁（另開新視窗）' },
  { href: 'https://www.youtube.com/@tycsmes', icon: '▶️', label: '石門 YouTube', aria: '石門國小 YouTube 官方頻道（另開新視窗）' },
  { href: AKAI_THREADS_URL, icon: '🧵', label: '阿凱老師 Threads', aria: '前往阿凱老師的 Threads 個人帳號（另開新視窗）' },
  { href: 'https://github.com/cagoooo/Akai', icon: '💻', label: 'GitHub', aria: '教育科技創新專區 GitHub 原始碼（另開新視窗）' },
] as const;

/** 頭像載入失敗時依序退回 teacher-avatar.png → apple-touch-icon.png（同一張舊照片），每個只試一次 */
const AVATAR_FALLBACKS = ['teacher-avatar.png', 'apple-touch-icon.png'];
function avatarFallback(img: HTMLImageElement) {
  const step = Number(img.dataset.fallback ?? '0');
  if (step < AVATAR_FALLBACKS.length) {
    img.dataset.fallback = String(step + 1);
    img.src = `${import.meta.env.BASE_URL}${AVATAR_FALLBACKS[step]}`;
  }
}

/**
 * 公佈欄頁尾（整合版）：
 * - 中央：Made with love 膠帶
 * - 追蹤阿凱老師 Threads 便利貼
 * - 四張便利貼：製作者署名 / 學校連結 / 版本資訊 / 請喝珍奶（贊助說明）
 * - 底部細字：All rights reserved
 * - 完全採 cork 風格，不再需要另一個白色條 footer
 */
export function BulletinFooter() {
  const year = new Date().getFullYear();

  // 從 version.json 動態讀取當前版本（每次 build 會自動更新）
  // 短輪詢 1 小時一次即可（version 很少變動），避免浪費請求
  const { localVersion } = useVersionCheck({ intervalMs: 60 * 60 * 1000 });
  const displayVersion = localVersion?.version ? `v${localVersion.version}` : '最新版';

  return (
    <footer
      className="bulletin-footer"
      style={{
        padding: '40px 60px 60px',
        fontFamily: tokens.font.tc,
      }}
      role="contentinfo"
      aria-label="網站頁尾資訊"
    >
      {/* 內部連結 SEO 區（每頁可見，集中 PageRank 到核心頁面） */}
      <BulletinInternalLinks />

      {/* 中央標題膠帶 */}
      <div className="bulletin-footer-tape" style={{ textAlign: 'center', marginBottom: 24 }}>
        <Tape color={tokens.note.yellow} angle={-1.5} width={220}>
          <span style={{ fontSize: 13 }}>Made with ❤️ by 阿凱老師</span>
        </Tape>
      </div>

      {/* 追蹤阿凱老師的 Threads（個人帳號，和下方學校官方社群分開標示） */}
      <ThreadsFollowCard />

      {/* 四張便利貼 */}
      <div
        className="bulletin-footer-grid"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 20,
          maxWidth: 1100,
          margin: '0 auto 28px',
          alignItems: 'stretch',
        }}
      >
        {/* 製作者署名（含阿凱 favicon 頭像） */}
        <FooterNote bg={tokens.note.pink} tilt={-1.5} pinIndex={0} href={SCHOOL_URL}>
          <div className="bulletin-footer-note__label" style={{ fontSize: 12, color: tokens.muted2, marginBottom: 8, letterSpacing: '0.1em' }}>
            ✍️ MAKER
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* 阿凱 favicon 頭像 */}
            <div
              className="bulletin-footer-note__avatar"
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: tokens.paper,
                border: `2px solid ${tokens.ink}`,
                boxShadow: '2px 2px 0 rgba(0,0,0,.2)',
                display: 'grid',
                placeItems: 'center',
                overflow: 'hidden',
                flexShrink: 0,
              }}
            >
              <img
                src={`${import.meta.env.BASE_URL}teacher-avatar.webp`}
                alt="阿凱老師頭像"
                width={36}
                height={36}
                loading="lazy"
                decoding="async"
                style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
                onError={(e) => avatarFallback(e.currentTarget)}
              />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="bulletin-footer-note__title" style={{ fontSize: 15, fontWeight: 800, color: tokens.ink, lineHeight: 1.3 }}>
                阿凱老師
              </div>
              <div className="bulletin-footer-note__sub" style={{ fontSize: 11, color: tokens.muted2, marginTop: 2 }}>
                教育科技創新
              </div>
            </div>
          </div>
        </FooterNote>

        {/* 學校連結（含石門國小校徽） */}
        <FooterNote bg={tokens.note.blue} tilt={1} pinIndex={1} href={SCHOOL_URL}>
          <div className="bulletin-footer-note__label" style={{ fontSize: 12, color: tokens.muted2, marginBottom: 8, letterSpacing: '0.1em' }}>
            🏫 SCHOOL
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* 石門國小校徽 */}
            <div
              className="bulletin-footer-note__avatar"
              style={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                background: tokens.paper,
                border: `2px solid ${tokens.ink}`,
                boxShadow: '2px 2px 0 rgba(0,0,0,.25), 0 3px 6px rgba(0,0,0,.15)',
                display: 'grid',
                placeItems: 'center',
                overflow: 'hidden',
                boxSizing: 'border-box',
                padding: 2,
                transform: 'rotate(-3deg)',
                flexShrink: 0,
              }}
            >
              <SchoolLogo
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div className="bulletin-footer-note__title" style={{ fontSize: 15, fontWeight: 800, color: tokens.ink, lineHeight: 1.3 }}>
                桃園市石門國小
              </div>
              <div className="bulletin-footer-note__sub" style={{ fontSize: 11, color: tokens.navy, marginTop: 2, textDecoration: 'underline' }}>
                前往官方網站 →
              </div>
            </div>
          </div>
        </FooterNote>

        {/* 版本資訊 */}
        <FooterNote bg={tokens.note.green} tilt={-0.8} pinIndex={2}>
          <div className="bulletin-footer-note__label" style={{ fontSize: 12, color: tokens.muted2, marginBottom: 6, letterSpacing: '0.1em' }}>
            ✨ VERSION
          </div>
          <div className="bulletin-footer-note__title" style={{ fontSize: 15, fontWeight: 800, color: tokens.ink, lineHeight: 1.4, fontFamily: tokens.font.en }}>
            {displayVersion}
          </div>
          <div className="bulletin-footer-note__sub" style={{ fontSize: 11, color: tokens.muted2, marginTop: 4 }}>
            E2 公佈欄版
          </div>
        </FooterNote>

        {/* 請阿凱老師喝杯珍奶（點了先看贊助說明，再自行前往 BobaMe） */}
        <FooterSupportNote noteStyle={footerNoteStyle(tokens.note.orange, 1.2, true)} />
      </div>

      {/* 底部版權（含阿凱 favicon + 高對比配色） */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          maxWidth: 900,
          margin: '0 auto',
          paddingTop: 20,
          borderTop: '1px dashed rgba(74,58,32,.35)',
          flexWrap: 'wrap',
        }}
        className="bulletin-footer-copyright"
      >
        {/* 阿凱老師專屬 favicon */}
        <a
          href="/"
          aria-label="回到首頁"
          title="回到首頁"
          className="bulletin-footer-copyright__avatar"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: tokens.paper,
            border: `2px solid ${tokens.ink}`,
            boxShadow: '2px 2px 0 rgba(0,0,0,.25)',
            overflow: 'hidden',
            flexShrink: 0,
            transition: 'transform .2s ease',
            textDecoration: 'none',
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.transform = 'rotate(-8deg) scale(1.1)';
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLAnchorElement).style.transform = 'rotate(0deg) scale(1)';
          }}
        >
          <img
            src={`${import.meta.env.BASE_URL}teacher-avatar.webp`}
            alt="阿凱老師教育科技創新專區"
            width={36}
            height={36}
            loading="lazy"
            decoding="async"
            style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '50%' }}
            onError={(e) => avatarFallback(e.currentTarget)}
          />
        </a>

        {/* 版權文字：每段包 nowrap 讓 flex-wrap 只在分隔點斷行，避免「All rights reserved.」被切斷 */}
        <div
          className="bulletin-footer-copyright__text"
          style={{
            fontSize: 12.5,
            color: tokens.muted2,
            fontFamily: tokens.font.en,
            letterSpacing: '0.03em',
            lineHeight: 1.8,
            textAlign: 'center',
            fontWeight: 600,
            textShadow: '0 1px 0 rgba(255,255,255,.3)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '4px 10px',
          }}
        >
          <span style={{ whiteSpace: 'nowrap' }}>
            © {year}{' '}
            <a
              href={SCHOOL_URL}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: tokens.ink,
                textDecoration: 'none',
                fontWeight: 800,
                background: `linear-gradient(transparent 65%, ${tokens.accent}66 65%, ${tokens.accent}66 90%, transparent 90%)`,
                padding: '0 4px',
              }}
            >
              教育科技創新專區
            </a>
          </span>
          <span style={{ opacity: 0.6 }}>·</span>
          <a
            href={SCHOOL_MAPS_URL}
            className="bulletin-footer-social"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="在 Google Maps 查看桃園市石門國小位置（另開新視窗）"
            title="在 Google Maps 查看學校位置"
            style={{
              whiteSpace: 'nowrap',
              fontFamily: tokens.font.tc,
              color: tokens.ink,
              fontWeight: 700,
              textDecoration: 'none',
              borderBottom: `1.5px solid ${tokens.navy}`,
              paddingBottom: 1,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 3,
            }}
          >
            📍 桃園市石門國小
          </a>
          {SCHOOL_SOCIAL_LINKS.map((s) => (
            <span key={s.href} style={{ display: 'contents' }}>
              <span style={{ opacity: 0.6 }}>·</span>
              <a
                href={s.href}
                className="bulletin-footer-social"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.aria}
                title={s.aria.replace('（另開新視窗）', '')}
                style={{
                  whiteSpace: 'nowrap',
                  fontFamily: tokens.font.tc,
                  color: tokens.ink,
                  fontWeight: 700,
                  textDecoration: 'none',
                  borderBottom: `1.5px solid ${tokens.navy}`,
                  paddingBottom: 1,
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 3,
                }}
              >
                {s.icon} {s.label}
              </a>
            </span>
          ))}
          <span style={{ opacity: 0.6 }}>·</span>
          <span style={{ whiteSpace: 'nowrap', color: tokens.muted2 }}>
            All rights reserved.
          </span>
        </div>
      </div>
    </footer>
  );
}

// ── 內部小元件：單張便利貼（可選是否為連結） ───────────
interface FooterNoteProps {
  bg: string;
  tilt: number;
  pinIndex: number;
  children: React.ReactNode;
  href?: string;
}

function footerNoteStyle(bg: string, tilt: number, clickable: boolean): React.CSSProperties {
  return {
    background: bg,
    padding: '16px 16px 18px',
    borderRadius: 4,
    boxShadow: '0 2px 3px rgba(0,0,0,.12), 3px 3px 0 rgba(0,0,0,.18)',
    transform: `rotate(${tilt}deg)`,
    position: 'relative',
    minHeight: 92,
    cursor: clickable ? 'pointer' : 'default',
    textDecoration: 'none',
    color: 'inherit',
    display: 'block',
    transition: 'transform .25s cubic-bezier(.34,1.56,.64,1), box-shadow .25s',
  };
}

function FooterNote({ bg, tilt, pinIndex, children, href }: FooterNoteProps) {
  const innerStyle = footerNoteStyle(bg, tilt, Boolean(href));

  const content = (
    <>
      <Pin
        color={tokens.pin[pinIndex % tokens.pin.length]}
        size={14}
        style={{ top: -7, left: '50%', marginLeft: -7 }}
      />
      {children}
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="sticker-card bulletin-footer-note"
        style={innerStyle}
        aria-label="前往石門國小官方網站（另開新視窗）"
      >
        {content}
      </a>
    );
  }

  return (
    <div className="sticker-card bulletin-footer-note" style={innerStyle}>
      {content}
    </div>
  );
}
