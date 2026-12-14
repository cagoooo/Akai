import { createServer, request } from 'node:http';
import { connect } from 'node:net';
import { test as base, expect } from '@playwright/test';

// The browser proxy refuses every outbound HTTP(S) tunnel. Chromium may bypass
// a proxy for loopback; the context route below separately limits ordinary page
// traffic to the preview origin. This is a test guard, not a host firewall.
export const test = base.extend<{ isolateBrowserNetwork: void }, { denyProxy: { port: number; attempts: number } }>({
  denyProxy: [async ({}, use, workerInfo) => {
    const state = { port: 0, attempts: 0 };
    const baseURL = workerInfo.project.use.baseURL;
    if (!baseURL) throw new Error('E2E requires a loopback baseURL');
    const allowed = new URL(baseURL);
    if (!['localhost', '127.0.0.1', '[::1]'].includes(allowed.hostname)) throw new Error('E2E baseURL must be loopback');
    const proxy = createServer((req, res) => {
      let target: URL;
      try { target = new URL(req.url || ''); } catch { res.writeHead(400); res.end(); return; }
      if (target.origin !== allowed.origin || target.protocol !== 'http:') { state.attempts++; res.writeHead(403); res.end(); return; }
      const upstream = request(target, { method: req.method, headers: req.headers }, response => {
        res.writeHead(response.statusCode || 502, response.headers); response.pipe(res);
      });
      upstream.on('error', () => { res.writeHead(502); res.end(); });
      req.pipe(upstream);
    });
    proxy.on('connect', (req, socket, head) => {
      if (allowed.protocol !== 'https:' || req.url !== `${allowed.hostname}:${allowed.port || '443'}`) { state.attempts++; socket.destroy(); return; }
      const upstream = connect(Number(allowed.port || '443'), allowed.hostname, () => {
        socket.write('HTTP/1.1 200 Connection Established\r\n\r\n');
        if (head.length) upstream.write(head);
        socket.pipe(upstream); upstream.pipe(socket);
      });
      upstream.on('error', () => socket.destroy());
    });
    await new Promise<void>((resolve, reject) => { proxy.once('error', reject); proxy.listen(0, '127.0.0.1', resolve); });
    const address = proxy.address();
    if (!address || typeof address === 'string') throw new Error('Unable to start E2E deny proxy');
    state.port = address.port;
    try { await use(state); } finally { await new Promise<void>(resolve => proxy.close(() => resolve())); }
  }, { scope: 'worker' }],
  browser: [async ({ playwright, browserName, launchOptions, denyProxy }, use) => {
    const browser = await playwright[browserName].launch({ ...launchOptions, proxy: { server: `http://127.0.0.1:${denyProxy.port}` } });
    try { await use(browser); } finally { await browser.close(); }
  }, { scope: 'worker' }],
  page: async ({ page, isolateBrowserNetwork }, use) => {
    // The renderer sees only loopback and otherwise starts offline. Toggle CDP
    // after page creation so normal-flow tests have online semantics. The OS
    // namespace still prevents egress; offline tests may toggle it again.
    await page.context().setOffline(true);
    await page.context().setOffline(false);
    await use(page);
  },
  isolateBrowserNetwork: [async ({ context, baseURL }, use) => {
    if (!baseURL) throw new Error('E2E requires an explicit loopback baseURL');
    const origin = new URL(baseURL);
    if (!['localhost', '127.0.0.1', '[::1]'].includes(origin.hostname)) throw new Error('E2E baseURL must be loopback');
    // Simulated browser state is distinct from kernel egress. Preserve both
    // offline and online transitions for dedicated offline UX tests.
    await context.addInitScript(() => {
      let online = true;
      Object.defineProperty(navigator, 'onLine', { configurable: true, get: () => online });
      window.addEventListener('offline', () => { online = false; }, true);
      window.addEventListener('online', () => { online = true; }, true);
    });
    const permitted = (url: string) => {
      try { return new URL(url).origin === origin.origin; } catch { return false; }
    };
    await context.route('**/*', route => permitted(route.request().url()) ? route.fallback() : route.abort('blockedbyclient'));
    await context.routeWebSocket('**/*', ws => {
      const address = new URL(ws.url());
      address.protocol = address.protocol === 'wss:' ? 'https:' : 'http:';
      if (permitted(address.href)) ws.connectToServer();
      else ws.close({ code: 1008, reason: 'E2E external network blocked' });
    });
    await use();
  }, { auto: true }],
});
export { expect };
