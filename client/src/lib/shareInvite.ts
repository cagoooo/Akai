/**
 * shareSiteInvite — 分享網站／邀請同事一起見證里程碑的共用工具
 *
 * 1. 行動／觸控裝置且支援 navigator.share 時，優先呼叫系統原生分享選單（可直接丟 LINE）
 * 2. 桌機或不支援原生分享時，改用 clipboard.writeText
 * 3. clipboard 失敗（常見於 LINE／FB 內建瀏覽器）時，退回隱藏 textarea + execCommand('copy')
 * 4. 全部失敗時回傳 'fallback'，由呼叫端提示手動複製網址列
 */

export type ShareInviteResult = 'shared' | 'copied' | 'cancelled' | 'fallback';

export interface ShareInvitePayload {
  title: string;
  text: string;
  url: string;
}

function isCoarsePointerDevice(): boolean {
  if (typeof window === 'undefined') return false;
  if (typeof window.matchMedia === 'function') {
    return window.matchMedia('(pointer: coarse)').matches;
  }
  return /Android|webOS|iPhone|iPad|iPod/i.test(navigator.userAgent);
}

function copyViaExecCommand(text: string): boolean {
  if (typeof document === 'undefined' || typeof document.execCommand !== 'function') {
    return false;
  }
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.setAttribute('aria-hidden', 'true');
  textarea.style.position = 'fixed';
  textarea.style.top = '-9999px';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    return document.execCommand('copy');
  } catch {
    return false;
  } finally {
    document.body.removeChild(textarea);
  }
}

export async function shareSiteInvite(payload: ShareInvitePayload): Promise<ShareInviteResult> {
  if (
    isCoarsePointerDevice() &&
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function'
  ) {
    try {
      await navigator.share(payload);
      return 'shared';
    } catch (err) {
      if (err && typeof err === 'object' && 'name' in err && (err as { name: string }).name === 'AbortError') {
        return 'cancelled';
      }
      // 非使用者取消的錯誤，順勢退回複製連結
    }
  }

  try {
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(payload.url);
      return 'copied';
    }
  } catch {
    // 內建瀏覽器拒絕剪貼簿權限時，改走 execCommand 保底
  }

  return copyViaExecCommand(payload.url) ? 'copied' : 'fallback';
}
