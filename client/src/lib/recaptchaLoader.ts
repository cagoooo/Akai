/**
 * 先確認 reCAPTCHA Enterprise 真的能用，再啟用 App Check。
 *
 * App Check SDK 自己載入腳本時沒有處理載入失敗，也沒有逾時：腳本被擋或連不上時，取權杖的 Promise 永遠不會結束，
 * 而 Auth、Firestore 每次送出請求前都會等這個權杖，匿名登入與資料讀取就跟著無限期卡住，且沒有任何警告。
 * 這裡失敗會明確丟錯，App Check 維持未啟用：受保護的統計照樣不送，其他功能不受牽連。
 */
const RECAPTCHA_ENTERPRISE_URL = 'https://www.google.com/recaptcha/enterprise.js';

type RecaptchaWindow = Window & { grecaptcha?: { enterprise?: { ready(callback: () => void): void } } };

const getEnterprise = () => (window as RecaptchaWindow).grecaptcha?.enterprise;

let scriptLoad: Promise<void> | null = null;

/** 載入中的腳本共用同一份；只有明確載入失敗才移除，讓下一次重新載入。 */
function loadScript(): Promise<void> {
  if (getEnterprise()) return Promise.resolve();
  scriptLoad ??= new Promise<void>((resolve, reject) => {
    const script = document.createElement('script');
    script.src = RECAPTCHA_ENTERPRISE_URL;
    script.onload = () => resolve();
    script.onerror = () => {
      script.remove();
      scriptLoad = null;
      reject(new Error('reCAPTCHA 腳本載入失敗'));
    };
    document.head.appendChild(script);
  });
  return scriptLoad;
}

/** reCAPTCHA 主程式就緒才完成；載入失敗或等待逾時都會丟錯。 */
export async function waitForRecaptcha(maxWaitMs = 10_000): Promise<void> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const ready = loadScript().then(() => new Promise<void>((resolve, reject) => {
    const enterprise = getEnterprise();
    if (enterprise) enterprise.ready(resolve);
    else reject(new Error('reCAPTCHA 腳本沒有提供驗證功能'));
  }));
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error('reCAPTCHA 等待逾時')), maxWaitMs);
  });
  try {
    await Promise.race([ready, timeout]);
  } finally {
    clearTimeout(timer);
  }
}
