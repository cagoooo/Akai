import { test, expect } from './fixtures';

test('simulated offline and restored states remain visible without external network', async ({page, context, baseURL}) => {
  await page.goto(baseURL!, {waitUntil:'domcontentloaded'});
  await expect(page.getByRole('searchbox', {name:'搜尋教育工具名稱或描述'})).toBeVisible();
  expect(await page.evaluate(() => navigator.onLine)).toBe(true);
  await context.setOffline(true);
  // Chromium may already report physical offline in a loopback-only namespace.
  await page.evaluate(() => window.dispatchEvent(new Event('offline')));
  await expect(page.getByRole('alert').filter({hasText:'離線模式'})).toBeVisible();
  expect(await page.evaluate(() => navigator.onLine)).toBe(false);
  await context.setOffline(false);
  await page.evaluate(() => window.dispatchEvent(new Event('online')));
  await expect(page.getByRole('alert').filter({hasText:'離線模式'})).toHaveCount(0);
  expect(await page.evaluate(() => navigator.onLine)).toBe(true);
});
