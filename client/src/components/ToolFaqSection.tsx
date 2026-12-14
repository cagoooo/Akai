import toolFaqsRaw from '@/data/toolFaqs.json';
import { tokens } from '@/design/tokens';

export interface ToolFaqItem {
  question: string;
  answer: string;
}

const TOOL_FAQS = toolFaqsRaw as Record<string, ToolFaqItem[]>;

interface ToolFaqSectionProps {
  toolId: number;
  variant?: 'bulletin' | 'classic';
}

/**
 * 老師常見問題（FAQ）區塊 — 與 PageHead / generate-og-pages 的 FAQPage JSON-LD
 * 共用同一份 toolFaqs.json，確保 Google 結構化資料與頁面可見文字 100% 一致。
 */
export function ToolFaqSection({ toolId, variant = 'bulletin' }: ToolFaqSectionProps) {
  const faqs = TOOL_FAQS[String(toolId)];
  if (!faqs || faqs.length === 0) return null;

  if (variant === 'classic') {
    return (
      <section
        aria-labelledby="tool-faq-heading"
        className="mt-8 rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-sm"
      >
        <h2 id="tool-faq-heading" className="mb-4 text-lg font-bold text-slate-900">
          💬 老師常見問題（FAQ）
        </h2>
        <div className="divide-y divide-slate-200">
          {faqs.map((item, idx) => (
            <details key={idx} open={idx === 0} className="group py-3 first:pt-0 last:pb-0">
              <summary className="cursor-pointer list-none font-semibold text-slate-800 flex items-center justify-between gap-2">
                <span>Q：{item.question}</span>
                <span className="text-slate-400 text-sm transition-transform group-open:rotate-180">▾</span>
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section
      aria-labelledby="tool-faq-heading"
      className="bulletin-detail-faq"
      style={{
        margin: '0 clamp(16px, 4vw, 60px) 28px',
        padding: 'clamp(16px, 3vw, 24px) clamp(16px, 3vw, 28px)',
        background: tokens.paper,
        border: `2.5px solid ${tokens.ink}`,
        borderRadius: 10,
        boxShadow: '5px 5px 0 rgba(0,0,0,.22)',
        fontFamily: tokens.font.tc,
      }}
    >
      <h2
        id="tool-faq-heading"
        style={{
          margin: '0 0 14px',
          fontSize: 20,
          fontWeight: 900,
          color: tokens.ink,
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}
      >
        <span>💬</span>
        <span>老師常見問題（FAQ）</span>
      </h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {faqs.map((item, idx) => (
          <details
            key={idx}
            open={idx === 0}
            style={{
              background: '#fffaf0',
              border: '1.5px solid rgba(26,26,26,0.18)',
              borderRadius: 8,
              padding: '12px 16px',
            }}
          >
            <summary
              style={{
                cursor: 'pointer',
                fontWeight: 800,
                fontSize: 15,
                color: tokens.ink,
                lineHeight: 1.5,
              }}
            >
              Q：{item.question}
            </summary>
            <p
              style={{
                margin: '8px 0 0',
                fontSize: 14,
                lineHeight: 1.75,
                color: tokens.muted2,
              }}
            >
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
