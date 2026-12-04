import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'vite';
import { chromium } from 'playwright';

test('背景分頁保留離線快取，其他分頁不搶占，關閉後可交接', { timeout: 60000 }, async () => {
  const server = await createServer({ configFile: false, root: 'client', optimizeDeps: { noDiscovery: true, include: ['firebase/app', 'firebase/firestore'] }, server: { host: '127.0.0.1', port: 0 } });
  await server.listen();
  let browser;
  try {
    browser = await chromium.launch({ headless: true, ...(process.env.CACHE_TEST_BROWSER ? { channel: process.env.CACHE_TEST_BROWSER } : {}) });
  } catch (error) {
    await server.close();
    throw error;
  }
  const context = await browser.newContext();
  const url = server.resolvedUrls.local[0];
  const errors = [];
  async function openPage(write = true) {
    const page = await context.newPage();
    page.on('pageerror', error => errors.push(error.message));
    page.on('console', msg => { if (msg.type() === 'error' && /INTERNAL|exclusive access/.test(msg.text())) errors.push(msg.text()); });
    await page.route(url + 'harness', route => route.fulfill({ contentType: 'text/html', body: '<html><body></body></html>' }));
    await page.goto(url + 'harness');
    const mode = await page.evaluate(async (shouldWrite) => {
      const harness = await import('/src/test/firestoreCacheHarness.ts');
      window.cacheHarness = await harness.startCacheHarness(shouldWrite);
      return window.cacheHarness.mode;
    }, write);
    return { page, mode };
  }
  try {
    const first = await openPage();
    assert.equal(first.mode, 'persistent');
    assert.equal(await first.page.evaluate(() => window.cacheHarness.read()), 'pending');
    const second = await openPage();
    assert.equal(second.mode, 'memory');
    const cdp = await context.newCDPSession(first.page);
    await cdp.send('Page.setWebLifecycleState', { state: 'frozen' });
    await new Promise(resolve => setTimeout(resolve, 8000));
    const third = await openPage();
    assert.equal(third.mode, 'memory');
    await cdp.send('Page.setWebLifecycleState', { state: 'active' });
    assert.equal(await first.page.evaluate(() => window.cacheHarness.read()), 'pending');
    await first.page.close();
    const fourth = await openPage(false);
    assert.equal(fourth.mode, 'persistent');
    assert.equal(await fourth.page.evaluate(() => window.cacheHarness.read()), 'pending');
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
    await server.close();
  }
});
