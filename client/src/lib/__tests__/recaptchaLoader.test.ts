import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

type TestWindow = Window & { grecaptcha?: unknown };
const scripts = () => [...document.head.querySelectorAll<HTMLScriptElement>('script[src*="recaptcha/enterprise.js"]')];
const provide = (ready: (callback: () => void) => void) => {
  (window as TestWindow).grecaptcha = { enterprise: { ready } };
};

let waitForRecaptcha: typeof import('../recaptchaLoader').waitForRecaptcha;
beforeEach(async () => {
  vi.resetModules();
  ({ waitForRecaptcha } = await import('../recaptchaLoader'));
});
afterEach(() => {
  vi.useRealTimers();
  delete (window as TestWindow).grecaptcha;
  scripts().forEach(script => script.remove());
});

describe('reCAPTCHA 就緒檢查', () => {
  it('同時等待共用同一支腳本，主程式就緒才完成', async () => {
    const done = vi.fn();
    const waiting = Promise.all([waitForRecaptcha(), waitForRecaptcha()]).then(done);
    expect(scripts()).toHaveLength(1);
    const callbacks: Array<() => void> = [];
    provide(callback => callbacks.push(callback));
    scripts()[0].dispatchEvent(new Event('load'));
    await new Promise(resolve => setTimeout(resolve, 0));
    expect(done).not.toHaveBeenCalled();
    callbacks.forEach(callback => callback());
    await waiting;
    expect(done).toHaveBeenCalledOnce();
  });

  it('腳本載入失敗會丟錯，下一次重新載入並能恢復', async () => {
    const failed = waitForRecaptcha();
    scripts()[0].dispatchEvent(new Event('error'));
    await expect(failed).rejects.toThrow('載入失敗');
    expect(scripts()).toHaveLength(0);

    const retried = waitForRecaptcha();
    expect(scripts()).toHaveLength(1);
    provide(callback => callback());
    scripts()[0].dispatchEvent(new Event('load'));
    await expect(retried).resolves.toBeUndefined();
  });

  it('一直沒有回應會逾時；慢速連線稍後載完，下一次沿用同一支腳本', async () => {
    vi.useFakeTimers();
    const slow = expect(waitForRecaptcha(100)).rejects.toThrow('逾時');
    await vi.advanceTimersByTimeAsync(100);
    await slow;

    const next = waitForRecaptcha(100);
    expect(scripts()).toHaveLength(1);
    provide(callback => callback());
    scripts()[0].dispatchEvent(new Event('load'));
    await expect(next).resolves.toBeUndefined();
    expect(vi.getTimerCount()).toBe(0);
  });

  it('主程式已在頁面上時不重複載入；載入後沒有驗證功能則丟錯', async () => {
    const empty = waitForRecaptcha();
    scripts()[0].dispatchEvent(new Event('load'));
    await expect(empty).rejects.toThrow('沒有提供驗證功能');
    scripts().forEach(script => script.remove());
    provide(callback => callback());
    await waitForRecaptcha();
    expect(scripts()).toHaveLength(0);
  });
});
