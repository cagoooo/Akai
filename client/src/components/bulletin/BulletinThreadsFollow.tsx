import { tokens } from '@/design/tokens';
import { Pin } from '@/components/primitives/Pin';

/**
 * 阿凱老師「個人」社群帳號（不是石門國小官方帳號；學校官方是頁尾的 FB／YouTube）
 * - Threads：新工具介紹與串文貼文
 * - GitHub 個人頁：所有小工具的原始碼（本站原始碼 cagoooo/Akai 另列在頁尾，兩者不要混用）
 */
export const AKAI_THREADS_URL = 'https://www.threads.com/@18888kkkkkk';
export const AKAI_THREADS_HANDLE = '@18888kkkkkk';
export const AKAI_GITHUB_PROFILE_URL = 'https://github.com/cagoooo';

const THREADS_ARIA = '前往阿凱老師的 Threads（個人帳號，另開新視窗）';

/** 黑圓圈包黃色 @（站內 icon 慣例：黑底圓圈＋黃字，不用線稿 icon） */
function ThreadsMark({ size = 34 }: { size?: number }) {
  return (
    <span className="akai-threads-mark" aria-hidden="true" style={{ width: size, height: size, fontSize: size * 0.6 }}>
      @
    </span>
  );
}

/** 頁首用：黃便利貼膠囊按鈕「追蹤阿凱老師的 Threads」 */
export function ThreadsHeaderButton() {
  return (
    <a
      href={AKAI_THREADS_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={THREADS_ARIA}
      title="追蹤阿凱老師的 Threads"
      className="akai-threads-btn"
      style={{ fontFamily: tokens.font.tc }}
    >
      <ThreadsMark />
      <span className="akai-threads-btn__text">
        <span className="akai-threads-btn__main">追蹤阿凱老師的 Threads</span>
        <span className="akai-threads-btn__sub">看最新小工具介紹與貼文</span>
      </span>
    </a>
  );
}

/** 頁尾社群區上方：一張便利貼，說明追蹤後看得到什麼 */
export function ThreadsFollowCard() {
  return (
    <aside
      className="akai-threads-card"
      aria-label="追蹤阿凱老師的 Threads"
      style={{ background: tokens.note.purple, fontFamily: tokens.font.tc }}
    >
      <Pin color={tokens.pin[4]} size={14} style={{ top: -7, left: '50%', marginLeft: -7 }} />
      <ThreadsMark size={48} />
      <div className="akai-threads-card__body">
        <div className="akai-threads-card__title">追蹤阿凱老師的 Threads，新工具不漏接！</div>
        <p className="akai-threads-card__desc">
          追蹤阿凱老師的 Threads，就可以看到最新小工具介紹與串文貼文。
        </p>
        <div className="akai-threads-card__meta">
          {AKAI_THREADS_HANDLE}（阿凱老師個人帳號）
          <span aria-hidden="true"> · </span>
          <a
            href={AKAI_GITHUB_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="前往阿凱老師的 GitHub 個人頁（另開新視窗）"
            className="akai-threads-card__gh"
          >
            💻 也可以在 GitHub 追蹤 @cagoooo
          </a>
        </div>
      </div>
      <a
        href={AKAI_THREADS_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={THREADS_ARIA}
        className="akai-threads-card__cta"
      >
        前往 Threads 追蹤 <span aria-hidden="true">→</span>
      </a>
    </aside>
  );
}
