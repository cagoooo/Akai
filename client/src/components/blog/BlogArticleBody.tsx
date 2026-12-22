/**
 * BlogArticleBody — 部落格文章內文（Markdown → 畫面）
 *
 * 各標籤的畫法放在元件外面，並用 memo 包住：文章沒變就不重畫。
 * 以前寫在 BlogPost 裡，讀者每捲動一下（閱讀進度）或點閱數回來，全部標題、連結、表格都會整批拆掉重建；
 * 瀏覽器外掛或翻譯動過旁邊的文字時，React 找不到插入位置就丟 insertBefore 錯誤
 * （2026-12-22 JAVASCRIPT-REACT-4R／4S）。
 */
import { lazy, memo, Suspense } from 'react';
import { Link } from 'wouter';
import ReactMarkdown, { type Components } from 'react-markdown';
import remarkGfm from '@/lib/remarkGfmSafe';
import rehypeRaw from 'rehype-raw';
import { convertExternalToolLink } from '@/lib/resolveLink';
import { slugifyHeading } from '@/hooks/useExtractedSections';

const HighlightedCode = lazy(() => import('@/components/blog/BlogCodeBlock').then(m => ({ default: m.BlogCodeBlock })));
function BlogCodeBlock(props: { language?: string; code: string }) {
  return <Suspense fallback={<pre><code>{props.code}</code></pre>}><HighlightedCode {...props} /></Suspense>;
}

function flattenText(children: React.ReactNode): string {
  if (children == null || children === false || children === true) return '';
  if (typeof children === 'string' || typeof children === 'number') return String(children);
  if (Array.isArray(children)) return children.map(flattenText).join('');
  if (typeof children === 'object' && 'props' in (children as object)) {
    // @ts-expect-error — runtime children traversal
    return flattenText(children.props?.children);
  }
  return '';
}

/** 章節錨點連結：滑鼠移過 H2/H3 顯示 #，點擊複製對應 URL 到剪貼簿 */
function HeadingAnchor({ id }: { id: string }) {
  const handle = (e: React.MouseEvent) => {
    e.preventDefault();
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    history.replaceState(null, '', `#${id}`);
  };
  return (
    <a
      href={`#${id}`}
      className="bp-heading-anchor"
      aria-label="複製章節連結"
      onClick={handle}
    >#</a>
  );
}

const markdownComponents: Components = {
  h2: ({ children }) => {
    const id = slugifyHeading(flattenText(children));
    return (
      <h2 id={id}>
        {children}
        <HeadingAnchor id={id} />
      </h2>
    );
  },
  h3: ({ children }) => {
    const id = slugifyHeading(flattenText(children));
    return (
      <h3 id={id}>
        {children}
        <HeadingAnchor id={id} />
      </h3>
    );
  },
  table: ({ children }) => (
    <div className="bp-table-wrap">
      <table>{children}</table>
    </div>
  ),
  pre: ({ children }) => {
    // 抓 fenced code block：<pre><code class="language-xxx">{code}</code></pre>
    // react-markdown 把 ``` ``` 包成這個結構
    const child = Array.isArray(children) ? children[0] : children;
    if (
      child &&
      typeof child === 'object' &&
      'props' in (child as object)
    ) {
      const props = (child as { props?: { className?: string; children?: React.ReactNode } }).props;
      const className = props?.className;
      const code = flattenText(props?.children);
      const m = /language-(\w+)/.exec(className || '');
      return <BlogCodeBlock language={m?.[1]} code={code} />;
    }
    return <pre>{children}</pre>;
  },
  a: ({ href, children, ...rest }) => {
    if (!href) return <a {...rest}>{children}</a>;

    // 1. 先把自家工具外部連結轉成內部連結，例如：https://cagoooo.github.io/bee/ -> /tool/6
    const toolHref = convertExternalToolLink(href);

    // 2. 如果為站內連結，使用 Wouter 的 Link 元件進行無刷新跳轉
    if (toolHref.startsWith('/') && !toolHref.startsWith('//')) {
      return <Link href={toolHref}>{children}</Link>;
    }

    if (href.startsWith('#')) {
      // 文章內錨點：scrollTo 該 id 並補 24px header offset
      return (
        <a
          href={href}
          onClick={(e) => {
            const id = href.slice(1);
            const el = document.getElementById(id);
            if (el) {
              e.preventDefault();
              const top = el.getBoundingClientRect().top + window.scrollY - 24;
              window.scrollTo({ top, behavior: 'smooth' });
              history.replaceState(null, '', href);
            }
          }}
        >
          {children}
        </a>
      );
    }
    return (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  },
};
const remarkPlugins = [remarkGfm];
const rehypePlugins = [rehypeRaw];

export const BlogArticleBody = memo(function BlogArticleBody({ body }: { body: string }) {
  return (
    <ReactMarkdown remarkPlugins={remarkPlugins} rehypePlugins={rehypePlugins} components={markdownComponents}>
      {body}
    </ReactMarkdown>
  );
});
