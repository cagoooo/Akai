// 中和高中交流簡報的 Service Worker（只管 /Akai/chshs-exchange-2026/ 這個資料夾）。
// 每次改這個資料夾的檔案，請同時把 VERSION 和 index.html 裡的 APP_VERSION 改成新的版本號，
// 已開過頁面的人才會看到「簡報有新版本了」的提示。
const VERSION = '2026.12.21-3';
const PREFIX = 'chshs-deck-';
const CACHE = PREFIX + VERSION;
const CORE = ['./', './index.html', './scene-glb.txt', './favicon-32x32.png', './icon-192.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)).catch(() => {}));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') self.skipWaiting();
  if (event.data && event.data.type === 'GET_VERSION' && event.ports[0]) event.ports[0].postMessage({ version: VERSION });
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(new URL('./', self.registration.scope).pathname)) return;

  // 開頁面：一律先問伺服器（no-cache），網路失敗才用快取，避免卡在舊版。
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const res = await fetch(new Request(req.url, { cache: 'no-cache', credentials: 'same-origin', redirect: 'manual' }));
        if (res.ok && res.status === 200) (await caches.open(CACHE)).put('./index.html', res.clone());
        return res;
      } catch (e) {
        return (await caches.match('./index.html')) || Response.error();
      }
    })());
    return;
  }

  // 模型和圖示：同一版內先用快取，換版時整包換新。
  event.respondWith((async () => {
    const hit = await caches.match(req, { ignoreSearch: true });
    if (hit) return hit;
    const res = await fetch(req);
    if (res.ok && res.status === 200) (await caches.open(CACHE)).put(req, res.clone());
    return res;
  })());
});
