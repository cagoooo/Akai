import { test, expect } from './fixtures';

test.use({ serviceWorkers: 'block' });
test('首屏不啟動雲端統計；預設停用 reCAPTCHA Enterprise 不載入驗證腳本', async ({ page, baseURL }) => {
  let attestations = 0;
  let analyticsCalls = 0;
  let captchaScripts = 0;
  await page.route(/firebaseappcheck\.googleapis\.com/, route => {
    attestations += 1;
    return route.fulfill({ status: 403, contentType: 'application/json',
      body: JSON.stringify({ error: { code: 403, message: 'App attestation failed.', status: 'PERMISSION_DENIED' } }) });
  });
  // 隔離測試產生的診斷不進正式監控專案。
  await page.route(/\.sentry\.io\/api\//, route => route.fulfill({ status: 200, body: '{}' }));
  // 與 App Check 計數同樣在攔截路由內累加，計完照常放行原請求。
  await page.route(/recordPublicAnalytics/, route => {
    analyticsCalls += 1;
    return route.fallback();
  });
  await page.route(/recaptcha\/enterprise\.js/, route => {
    captchaScripts += 1;
    return route.fallback();
  });
  await page.addInitScript(() => {
    sessionStorage.setItem('akai_audience_wizard_dismissed_v1', '1');
    localStorage.setItem('hasCompletedSiteTour', 'true');
  });
  await page.goto('./?q=', { waitUntil: 'load' });
  await expect(page.getByRole('searchbox', { name: '搜尋教育工具名稱或描述' })).toBeVisible();
  await page.waitForTimeout(3500);
  expect(captchaScripts).toBe(0);
  expect(attestations).toBe(0);
  expect(analyticsCalls).toBe(0);
  await page.getByRole('searchbox', { name: '搜尋教育工具名稱或描述' }).click();
  await page.waitForTimeout(1000);
  expect(captchaScripts).toBe(0);
  expect(attestations).toBe(0);
  const local = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(new URL(baseURL!).hostname);
  if (local) expect(analyticsCalls).toBe(0);
  await page.getByRole('searchbox', { name: '搜尋教育工具名稱或描述' }).fill('石門・心晴校園');
  await expect(page.locator('.bulletin-tool-card[data-tool-id="128"]')).toBeVisible();
});
