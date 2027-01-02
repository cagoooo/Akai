import { tokens } from '@/design/tokens';
import { POSTS_INDEX } from '@/blog/postsIndex';
import { TOPIC_HUB_LINKS } from '@/data/topicHubs';

/**
 * BulletinInternalLinks — 全站頁尾的「內部連結 SEO 區塊」
 *
 * 目的：
 *  - SEO：給每個頁面注入指向「重要 9 大經典工具 + 4 個 hub + 最新 3 篇部落格」的連結
 *    幫 Google PageRank 集中到核心內容
 *  - GEO：AI 爬蟲讀到結構化的「最重要內容」列表
 *  - UX：使用者在任何頁面都能快速跳到主要功能
 *
 * 設計：cork 風格便利貼，3 列扁平佈局（9 chips + hub + latest），不打斷現有頁尾流
 */

// 9 大經典工具 — 來自 README「九大經典工具」清單（已驗證為長期主推）
const CLASSIC_TOOL_IDS = [1, 8, 3, 4, 7, 6, 17, 26, 74];

// 4 個 hub 頁面
const HUB_LINKS = [
  { url: '/', label: '🏠 首頁工具集', desc: '全部工具全覽' },
  { url: 'blog', label: '📖 部落格', desc: `${POSTS_INDEX.length} 篇深度長文` },
  { url: 'share/100.html', label: '🎬 100 達成宣傳片', desc: '5:32 影片' },
  { url: 'wish/', label: '🪄 許願池', desc: '提需求' },
];

// 把 AI 與搜尋引擎常見的自然語言需求，連到可索引的工具摘要頁。
// 這些描述只使用已在 tools.json 驗證過的功能，不把未確認的 QR 入口寫成產品承諾。
const INTENT_LINKS = [
  { url: 'tool/3/', label: '掃 QR Code 即時投票', tool: '#3 學生即時投票系統' },
  { url: 'tool/87/', label: 'AI 產生 PIRLS 閱讀理解題', tool: '#87 PIRLS 閱讀理解生成站 PRO' },
  { url: 'tool/46/', label: '學校禮堂／專科教室／平板車預約', tool: '#46 場地預約系統' },
  { url: 'tool/81/', label: '國小資訊科技教學駕駛艙', tool: '#81 教學駕駛艙' },
  { url: 'geo/', label: '更多教師情境索引', tool: 'GEO 導覽頁' },
];

// 取最新 3 篇部落格
const LATEST_POSTS = POSTS_INDEX.slice(0, 3);

export function BulletinInternalLinks() {
  const base = import.meta.env.BASE_URL || '/';

  return (
    <nav
      className="bil-nav"
      aria-label="網站內部導航：經典工具、專題工具箱、主要頁面、最新文章"
      style={{
        maxWidth: 900,
        margin: '8px auto 28px',
        padding: '20px 24px',
        background: tokens.note.yellowSoft,
        border: `1.5px solid ${tokens.ink}33`,
        borderRadius: 10,
        boxShadow: '3px 3px 0 rgba(0,0,0,.12)',
        fontFamily: tokens.font.tc,
      }}
    >
      {/* 9 大經典工具 chips */}
      <div className="bil-section bil-section--chips" style={{ marginBottom: 14 }}>
        <div className="bil-title" style={{ fontSize: 12, fontWeight: 800, color: tokens.muted2, marginBottom: 8, letterSpacing: '0.08em' }}>
          ⭐ 9 大經典工具
        </div>
        <div className="bil-chips" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {CLASSIC_TOOL_IDS.map((id) => (
            <a
              key={id}
              href={`${base}tool/${id}`}
              className="bil-chip"
              style={{
                display: 'inline-block',
                padding: '5px 11px',
                background: '#fff',
                color: tokens.ink,
                border: `1.5px solid ${tokens.ink}33`,
                borderRadius: 999,
                textDecoration: 'none',
                fontSize: 12,
                fontWeight: 700,
                transition: 'background .15s, color .15s, transform .15s',
              }}
            >
              #{id}
            </a>
          ))}
        </div>
      </div>

      {/* 六大專題與學期工具箱（集中站內權重並方便老師依情境直達） */}
      <div className="bil-section bil-section--hubs" style={{ marginBottom: 14 }}>
        <div className="bil-title" style={{ fontSize: 12, fontWeight: 800, color: tokens.muted2, marginBottom: 8, letterSpacing: '0.08em' }}>
          🧰 六大專題與學期工具箱
        </div>
        <div className="bil-chips bil-chips--hubs" style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {TOPIC_HUB_LINKS.map((hub) => (
            <a
              key={hub.path}
              href={`${base}${hub.path}`}
              title={`${hub.label}：${hub.desc}`}
              className="bil-chip bil-chip--hub"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
                padding: '5px 11px',
                background: '#fff',
                color: tokens.ink,
                border: `1.5px solid ${tokens.ink}33`,
                borderRadius: 999,
                textDecoration: 'none',
                fontSize: 12,
                fontWeight: 700,
                transition: 'background .15s, color .15s, transform .15s',
              }}
            >
              <span aria-hidden="true">{hub.emoji}</span>
              <span>{hub.label}</span>
            </a>
          ))}
        </div>
      </div>

      {/* 電腦版三欄並排（主要頁面／教師情境索引／最新教學長文）；手機版維持上下堆疊 */}
      <div className="bil-columns">
        {/* Hub 頁面 */}
        <div className="bil-section" style={{ marginBottom: 14 }}>
          <div className="bil-title" style={{ fontSize: 12, fontWeight: 800, color: tokens.muted2, marginBottom: 8, letterSpacing: '0.08em' }}>
            🧭 主要頁面
          </div>
          <div className="bil-list" style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            {HUB_LINKS.map((h) => (
              <a
                key={h.url}
                href={h.url === '/' ? base : `${base}${h.url}`}
                className="bil-link"
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: tokens.ink,
                  textDecoration: 'none',
                  borderBottom: `1.5px solid ${tokens.accent}66`,
                  paddingBottom: 1,
                }}
              >
                {h.label}
                <span className="bil-link__desc" style={{ fontSize: 10, fontWeight: 600, color: tokens.muted2, marginLeft: 4 }}>
                  ({h.desc})
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* 教師情境索引：同時服務自然語言尋找與真人快速跳轉 */}
        <div className="bil-section" style={{ marginBottom: 14 }}>
          <div className="bil-title" style={{ fontSize: 12, fontWeight: 800, color: tokens.muted2, marginBottom: 8, letterSpacing: '0.08em' }}>
            🧭 教師情境索引
          </div>
          <div className="bil-list" style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {INTENT_LINKS.map((item) => (
              <a
                key={item.url}
                href={`${base}${item.url}`}
                title={`${item.label}：${item.tool}`}
                className="bil-link bil-link--dashed"
                style={{
                  fontSize: 12.5,
                  fontWeight: 700,
                  color: tokens.ink,
                  textDecoration: 'none',
                  borderBottom: `1.5px dashed ${tokens.accent}99`,
                  paddingBottom: 1,
                }}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        {/* 最新部落格 */}
        <div className="bil-section">
          <div className="bil-title" style={{ fontSize: 12, fontWeight: 800, color: tokens.muted2, marginBottom: 8, letterSpacing: '0.08em' }}>
            📰 最新教學長文
          </div>
          <ul className="bil-posts" style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 4 }}>
            {LATEST_POSTS.map((p) => (
              <li key={p.slug}>
                <a
                  href={`${base}blog/${p.slug}`}
                  className="bil-post"
                  style={{
                    fontSize: 12.5,
                    color: tokens.ink,
                    textDecoration: 'none',
                    fontWeight: 600,
                    display: 'inline-flex',
                    alignItems: 'baseline',
                    gap: 6,
                  }}
                >
                  <span className="bil-post__emoji" style={{ fontSize: 11, color: tokens.muted2 }}>{p.coverEmoji}</span>
                  <span className="bil-post__title" style={{ borderBottom: '1px dashed transparent', transition: 'border-color .15s' }}>{p.title}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
