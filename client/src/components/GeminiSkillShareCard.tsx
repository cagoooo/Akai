import { useState } from 'react';
import {
  GEMINI_SKILL_STEPS,
  getGeminiSkillByToolId,
  safeGeminiSkillUrl,
} from '@/data/geminiSkillLinks';
import { useToast } from '@/hooks/use-toast';
import { tokens } from '@/design/tokens';

interface GeminiSkillShareCardProps {
  toolId: number;
  variant: 'bulletin' | 'classic';
}

export function GeminiSkillShareCard({ toolId, variant }: GeminiSkillShareCardProps) {
  const skill = getGeminiSkillByToolId(toolId);
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  if (!skill) return null;
  const safeUrl = safeGeminiSkillUrl(skill.shareUrl);
  if (!safeUrl) return null;

  const isPrimarySkillTool = skill.primaryToolId === toolId;

  const handleCopyShareUrl = async () => {
    try {
      await navigator.clipboard.writeText(safeUrl);
      setCopied(true);
      toast({
        title: '✅ 已複製 Gemini 分享連結',
        description: '可貼到想使用的 Google 帳號分頁開啟，或直接轉傳給同事加入',
      });
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      toast({
        title: '無法自動複製連結',
        description: '請長按或右鍵複製「一鍵加入 Gemini 技能」按鈕連結',
        variant: 'destructive',
      });
    }
  };

  if (variant === 'bulletin') {
    return (
      <section
        aria-label="Gemini 技能一鍵分享連結"
        style={{
          position: 'relative',
          marginTop: 22,
          padding: '22px 22px 20px',
          background: '#eef8f3',
          border: '2.5px solid #1a1a1a',
          borderRadius: 10,
          boxShadow: '4px 4px 0 rgba(0,0,0,.32)',
          fontFamily: tokens.font.tc,
          color: '#173c38',
        }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            padding: '3px 12px',
            background: '#173c38',
            color: '#fffdf4',
            fontSize: 12,
            fontWeight: 900,
            borderRadius: 999,
            border: '2px solid #1a1a1a',
          }}
        >
          <span>🚀 Gemini 官方一鍵分享</span>
          <span>免下載・免上傳</span>
        </div>

        <h2
          style={{
            margin: '12px 0 6px',
            fontSize: 19,
            fontWeight: 900,
            color: '#132f2c',
            lineHeight: 1.4,
          }}
        >
          {isPrimarySkillTool
            ? `10 秒把「${skill.shortLabel}」加入自己的 Gemini`
            : `額度不夠用？10 秒把「${skill.shortLabel}」裝進自己的 Gemini`}
        </h2>

        <p style={{ margin: '0 0 14px', fontSize: 14, lineHeight: 1.7, color: '#284a45' }}>
          {skill.summary}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center' }}>
          <a
            href={safeUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              padding: '11px 18px',
              background: '#173c38',
              color: '#fffdf4',
              border: '2px solid #1a1a1a',
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 900,
              textDecoration: 'none',
              whiteSpace: 'nowrap',
              boxShadow: '3px 3px 0 rgba(0,0,0,.3)',
            }}
          >
            <span>🚀 一鍵加入 Gemini 技能 ↗</span>
          </a>

          <button
            type="button"
            onClick={handleCopyShareUrl}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6,
              padding: '11px 16px',
              background: '#fffdf4',
              color: '#173c38',
              border: '2px solid #1a1a1a',
              borderRadius: 10,
              fontSize: 14,
              fontWeight: 800,
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              fontFamily: tokens.font.tc,
              boxShadow: '2px 2px 0 rgba(0,0,0,.22)',
            }}
          >
            <span>{copied ? '✅ 已複製連結' : '📋 複製分享連結'}</span>
          </button>

          <a
            href={`${import.meta.env.BASE_URL}ai-skills/`}
            style={{
              fontSize: 13,
              fontWeight: 800,
              color: '#173c38',
              textDecoration: 'underline',
              textUnderlineOffset: 3,
              whiteSpace: 'nowrap',
            }}
          >
            看全部 7 套 Gemini 技能 →
          </a>
        </div>

        <ol
          style={{
            margin: '14px 0 0',
            paddingLeft: 20,
            fontSize: 13,
            lineHeight: 1.7,
            color: '#2d4d48',
          }}
        >
          {GEMINI_SKILL_STEPS.map((step) => (
            <li key={step} style={{ marginTop: 2 }}>
              {step}
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section
      aria-label="Gemini 技能一鍵分享連結"
      className="rounded-2xl sm:rounded-3xl border-2 border-emerald-200 bg-emerald-50/80 p-5 sm:p-7 shadow-md"
    >
      <div className="inline-flex items-center gap-2 rounded-full bg-emerald-900 px-3.5 py-1 text-xs font-bold text-white">
        <span>🚀 Gemini 官方一鍵分享</span>
        <span>免下載・免上傳</span>
      </div>

      <h2 className="mt-3 text-xl font-black text-emerald-950">
        {isPrimarySkillTool
          ? `10 秒把「${skill.shortLabel}」加入自己的 Gemini`
          : `額度不夠用？10 秒把「${skill.shortLabel}」裝進自己的 Gemini`}
      </h2>

      <p className="mt-2 text-sm sm:text-base leading-relaxed text-emerald-900/90">
        {skill.summary}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <a
          href={safeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-emerald-900 px-5 py-3 text-sm font-bold text-white shadow transition hover:bg-emerald-800"
        >
          <span>🚀 一鍵加入 Gemini 技能 ↗</span>
        </a>

        <button
          type="button"
          onClick={handleCopyShareUrl}
          className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl border-2 border-emerald-900 bg-white px-4 py-2.5 text-sm font-bold text-emerald-950 transition hover:bg-emerald-50"
        >
          <span>{copied ? '✅ 已複製連結' : '📋 複製分享連結'}</span>
        </button>

        <a
          href={`${import.meta.env.BASE_URL}ai-skills/`}
          className="whitespace-nowrap text-sm font-bold text-emerald-900 underline underline-offset-4 hover:text-emerald-700"
        >
          看全部 7 套 Gemini 技能 →
        </a>
      </div>

      <ol className="mt-4 list-decimal space-y-1 pl-5 text-xs sm:text-sm leading-relaxed text-emerald-900/90">
        {GEMINI_SKILL_STEPS.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </section>
  );
}
