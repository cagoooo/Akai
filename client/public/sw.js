/**
 * Service Worker v2.0.0
 * 
 * 快取策略：
 * - Cache First: 靜態資源 (JS/CSS/字體)
 * - Network First: HTML/API
 * - Stale While Revalidate: 圖片
 */

const CACHE_VERSION = 'v3.6.384-c29c9b87-202701021834';
// 🏘️ cagoooo.github.io 底下的所有工具共用同一個快取空間（Cache Storage 以網域為單位），
// 清快取時只能動 Akai 自己的快取，不可刪到其他工具的（v3.6.226 修正）
const CACHE_PREFIX = 'akai-';
const STATIC_CACHE = `${CACHE_PREFIX}static-${CACHE_VERSION}`;
const DYNAMIC_CACHE = `${CACHE_PREFIX}dynamic-${CACHE_VERSION}`;
// v3.6.225 以前的舊名稱（例：static-v3.6.225-545db456-202611171541），升級時要認得並清掉。
// 只認 Akai 完整的「版號-8 位 git 雜湊-12 位時間」格式，別站常見的 static-v1.2.3 不會被誤認
const LEGACY_VERSIONED_CACHE = /^(static|dynamic)-v\d+\.\d+\.\d+-[0-9a-f]{7,40}-\d{12}$/;
const ASSETS_ARCHIVE = 'assets-archive-v1';
// 🖼️ 圖片專用持久快取（不綁 CACHE_VERSION，避免每次發版都重抓所有預覽圖）
// 命名規則：images-persistent-vN → 當圖片壓縮策略有大改時才手動 bump N
const IMAGE_CACHE = 'images-persistent-v1';
const MAX_ARCHIVED_ASSETS = 150; // 最多保留 150 個歷史 Chunk 組件

/** 這個快取是不是 Akai 自己的？（不是的話，不論新舊都不能刪） */
function isOwnCache(key) {
  return (
    key.startsWith(CACHE_PREFIX) ||
    LEGACY_VERSIONED_CACHE.test(key) ||
    /^assets-archive-v\d+$/.test(key) ||
    /^images-persistent-v\d+$/.test(key)
  );
}

/** 舊版本的 static／dynamic 快取（含改名前的舊名稱），刪除前要先備份 /assets/ 歷史 chunk */
function isVersionedCache(key) {
  return (
    key.startsWith(`${CACHE_PREFIX}static-`) ||
    key.startsWith(`${CACHE_PREFIX}dynamic-`) ||
    LEGACY_VERSIONED_CACHE.test(key)
  );
}
const MAX_IMAGE_CACHE_ENTRIES = 800; // 圖片快取最多 800 張（154+ 工具 × 預覽/OG + 校徽/favicon/icon 等）

// 獲取 base path (支援 GitHub Pages)
const BASE_PATH = self.location.pathname.replace('sw.js', '');

// 診斷保留操作識別、公開資產檔名與清洗後的錯誤堆疊，移除網址參數及可辨識權杖。
function reportCacheFailure(label, url, error) {
  let asset = 'resource';
  try {
    const filename = new URL(url, self.location.href).pathname.split('/').pop() || '';
    if (/^[a-zA-Z0-9_-]+\.(?:js|css|woff2?|png|jpe?g|webp|svg|ico|html)$/.test(filename)) asset = filename;
  } catch { /* 無效網址只回報操作識別 */ }
  const names = ['Error', 'TypeError', 'AbortError', 'NetworkError', 'QuotaExceededError'];
  const cleanText = (value) => String(value || '').slice(0, 10000)
    .replace(/https?:\/\/[^\s<>"']+/g, (raw) => {
      const suffix = raw.match(/[),.;]+$/)?.[0] || '';
      try {
        const parsed = new URL(suffix ? raw.slice(0, -suffix.length) : raw);
        // 只重組協定、主機與路徑，帳密、查詢參數與錨點不會進入診斷。
        return `${parsed.protocol}//${parsed.host}${parsed.pathname}${suffix}`;
      } catch { return '[無效網址]' + suffix; }
    })
    .replace(/\bBearer\s+[A-Za-z0-9._~+/-]+=*/gi, 'Bearer [已遮蔽]')
    .replace(/\b(api[_-]?key|access[_-]?token|authorization|password)\b["']?\s*[:=]\s*["']?[^\s,;"')]+/gi, '$1=[已遮蔽]');
  console.warn(label, { asset, type: error && names.includes(error.name) ? error.name : 'Error',
    ...(error instanceof Error ? { message: cleanText(error.message), stack: cleanText(error.stack) } : {}),
  });
}

// 預快取資源 - 使用相對於 base path 的路徑
// ⚠️ 不再 PRECACHE index.html / BASE_PATH — 那會把舊版 HTML 永久 cache 起來，
// 後續 deploy 換新 chunk hash 時舊 HTML 還引用舊 chunk → 404 → 整頁炸開。
// index.html 改走 networkFirst 即可（已在 fetch handler 內），永遠拿最新 HTML。
const PRECACHE_ASSETS = [
  // 網頁外殼：新版接手時舊快取會被清掉，沒有外殼的話，換手當下剛好遇到 GitHub 偶發 503 就只能回「離線中」
  BASE_PATH,
  `${BASE_PATH}manifest.json`,
  `${BASE_PATH}api/tools.json`,
  `${BASE_PATH}api/tools-lite.json`,
  `${BASE_PATH}api/teacher.json`,
];

// 🚀 首屏圖片預快取（存入 IMAGE_CACHE 持久快取，不受 CACHE_VERSION 更新影響）
// 覆蓋前 6 張工具預覽圖，讓回訪使用者即使離線也能看到首屏內容
const PRECACHE_IMAGES = [
  `${BASE_PATH}previews/tool_1.webp`,
  `${BASE_PATH}previews/tool_2.webp`,
  `${BASE_PATH}previews/tool_3.webp`,
  `${BASE_PATH}previews/tool_4.webp`,
  `${BASE_PATH}previews/tool_5.webp`,
  `${BASE_PATH}previews/tool_6.webp`,
  // Hero 區的阿凱拍立得 + 校徽
  `${BASE_PATH}assets/Akai-hero.webp`,
  `${BASE_PATH}assets/school-logo.webp`,
  // favicon（MAKER 便利貼用）
  `${BASE_PATH}favicon.png`,
];

// 快取策略判斷
const CACHE_STRATEGIES = {
  // Cache First: 靜態資源
  cacheFirst: [
    /\.js$/,
    /\.css$/,
    /\.woff2?(\?.*)?$/, // 自架字型帶 ?v= 版本參數，檔案變了網址就變，可放心 cache first
    /\.ttf$/,
    /\.eot$/,
    /\/assets\//,
  ],
  // Stale While Revalidate: 圖片
  staleWhileRevalidate: [
    /\.png$/,
    /\.jpg$/,
    /\.jpeg$/,
    /\.svg$/,
    /\.gif$/,
    /\.webp$/,
    /\.ico$/,
    /\/previews\//,
  ],
  // 需要跳過的請求（完全不經 SW，直接交給瀏覽器 + network）
  skip: [
    /firestore\.googleapis\.com/,
    /googleapis\.com/,
    /chrome-extension/,
    /\/version\.json$/, // version.json 必須永遠走網路，否則無法偵測新版
  ],
};

/**
 * 判斷 URL 是否匹配任一模式
 */
function matchesPattern(url, patterns) {
  return patterns.some(pattern => pattern.test(url));
}

/** 是不是 Akai 自己網站底下的檔案（外部服務與 cagoooo.github.io 的其他工具都不算） */
function isOwnSite(url) {
  return url.startsWith(`${self.location.origin}${BASE_PATH}`);
}

/**
 * 判斷請求的快取策略
 */
function getCacheStrategy(url) {
  if (matchesPattern(url, CACHE_STRATEGIES.skip)) {
    return 'skip';
  }
  // Firebase 後端與外部 SDK 完全不經快取。本站自己打包的 vendor-firebase-*.js 也含這個字，
  // 以前一起被略過、從來沒進離線快取，網站被限流時工具頁就打不開（2026-12-30）
  if (/firebase/.test(url) && !isOwnSite(url)) {
    return 'skip';
  }
  if (matchesPattern(url, CACHE_STRATEGIES.cacheFirst)) {
    return 'cacheFirst';
  }
  if (matchesPattern(url, CACHE_STRATEGIES.staleWhileRevalidate)) {
    return 'staleWhileRevalidate';
  }
  return 'networkFirst';
}

// ==================== 安裝事件 ====================
self.addEventListener('install', (event) => {
  console.log('[SW] 安裝中...', CACHE_VERSION);

  event.waitUntil(
    Promise.all([
      // 1. 預快取核心資源到 STATIC_CACHE
      caches.open(STATIC_CACHE).then((cache) =>
        Promise.allSettled(
          PRECACHE_ASSETS.map((url) =>
            cache.add(url).catch((err) => {
              reportCacheFailure('[SW] 靜態資源預快取失敗', url, err);
            })
          )
        )
      ),
      // 2. 🚀 預快取首屏圖片到 IMAGE_CACHE（持久、版本無關）
      // 用 Promise.allSettled 讓單張失敗不影響其他，而且整體不等太久（最多 5 秒）
      Promise.race([
        caches.open(IMAGE_CACHE).then((cache) =>
          Promise.allSettled(
            PRECACHE_IMAGES.map((url) =>
              cache.add(url).catch((err) => {
                reportCacheFailure('[SW] 首屏圖預快取失敗', url, err);
              })
            )
          )
        ),
        new Promise((resolve) => setTimeout(resolve, 5000)),
      ]),
    ]).then(() => {
      // 更新版刻意停在 waiting，讓前端先顯示通知與倒數，再由使用者端送出 SKIP_WAITING。
      console.log('[SW] 預快取完成（靜態 + 首屏圖），等待前端套用更新');
    })
  );
});

// ==================== 激活事件 ====================
self.addEventListener('activate', (event) => {
  console.log('[SW] 激活中...', CACHE_VERSION);

  event.waitUntil(
    caches.keys().then(async (keyList) => {
      const archiveCache = await caches.open(ASSETS_ARCHIVE);

      await Promise.all(
        keyList.filter(isOwnCache).map(async (key) => {
          // 只處理 Akai 自己的快取；保留當前版本的 STATIC/DYNAMIC、ASSETS_ARCHIVE（歷史 JS chunk）、IMAGE_CACHE（持久圖片快取）
          if (
            key !== STATIC_CACHE &&
            key !== DYNAMIC_CACHE &&
            key !== ASSETS_ARCHIVE &&
            key !== IMAGE_CACHE
          ) {
            console.log('[SW] 處理舊快取:', key);

            // 若為舊的 static 快取，將當中的 /assets/ (含 Hash) 檔案備份至 ARCHIVE
            if (isVersionedCache(key)) {
              try {
                const oldCache = await caches.open(key);
                const oldRequests = await oldCache.keys();
                // 找出 .js / .css / .woff 等靜態資源
                const assetsToArchive = oldRequests.filter(req =>
                  req.url.includes('/assets/') &&
                  (req.url.endsWith('.js') || req.url.endsWith('.css') || req.url.endsWith('.woff2'))
                );

                // 將資源存入 Archive
                for (const req of assetsToArchive) {
                  const response = await oldCache.match(req);
                  if (response) {
                    await archiveCache.put(req, response);
                  }
                }
                console.log(`[SW] 已備份 ${assetsToArchive.length} 個舊資源至 Archive`);
              } catch (e) {
                reportCacheFailure('[SW] 備份舊快取資源失敗', '', e);
              }
            }

            console.log('[SW] 刪除舊快取:', key);
            return caches.delete(key);
          }
        })
      );

      // 清理 Archive 中過多的舊資源，避免無限制增長
      const archiveRequests = await archiveCache.keys();
      if (archiveRequests.length > MAX_ARCHIVED_ASSETS) {
        const keysToDelete = archiveRequests.slice(0, archiveRequests.length - MAX_ARCHIVED_ASSETS);
        await Promise.all(keysToDelete.map(req => archiveCache.delete(req)));
        console.log(`[SW] 清理了 ${keysToDelete.length} 個過期的歷史資產`);
      }
    }).then(() => {
      console.log('[SW] 激活完成');
      return self.clients.claim();
    }).then(() => {
      // 線 B：向所有已開啟的分頁廣播「新 SW 已激活」訊號，
      // 作為 updatefound 事件的備援通道（SKILL pwa-cache-bust 陷阱 #13）。
      return self.clients.matchAll({ includeUncontrolled: true, type: 'window' }).then((clients) => {
        clients.forEach((c) => {
          c.postMessage({ type: 'SW_ACTIVATED', version: CACHE_VERSION });
        });
        console.log(`[SW] SW_ACTIVATED 已廣播給 ${clients.length} 個 client`);
      });
    })
  );
});

// ==================== 獲取事件 ====================
self.addEventListener('fetch', (event) => {
  const request = event.request;

  // 僅處理 GET 請求
  if (request.method !== 'GET') return;

  // 檢查 URL scheme
  const url = new URL(request.url);
  if (!['http:', 'https:'].includes(url.protocol)) return;

  const strategy = getCacheStrategy(request.url);

  // 跳過不需要快取的請求
  if (strategy === 'skip') return;

  switch (strategy) {
    case 'cacheFirst':
      event.respondWith(cacheFirst(request));
      break;
    case 'staleWhileRevalidate':
      event.respondWith(staleWhileRevalidate(request));
      break;
    case 'networkFirst':
    default:
      event.respondWith(networkFirst(request));
      break;
  }
});

// ==================== 快取策略實作 ====================

/**
 * Cache First 策略
 * 優先使用快取，快取沒有時才請求網路
 */
async function cacheFirst(request) {
  const cached = await caches.match(request);
  if (cached) {
    return cached;
  }

  try {
    const networkResponse = await fetch(request);
    // 只快取完整的成功響應 (status 200)，跳過 206 Partial Response
    if (networkResponse.ok && networkResponse.status === 200) {
      const cache = await caches.open(STATIC_CACHE);
      cache.put(request, networkResponse.clone());
    } else {
      // 🚀 [緊急修復] 自癒機制：如果資源 (尤其是 .js) 發生 404，代表可能伺服器已更新但本地 index.html 還是舊的
      if (networkResponse.status === 404) {
        if (request.url.endsWith('.js') || request.url.includes('/assets/')) {
          reportCacheFailure('[SW] 關鍵資產 404，清理頁面快取', request.url);
          caches.open(STATIC_CACHE).then(cache => {
            cache.delete(`${BASE_PATH}index.html`);
            cache.delete(BASE_PATH); // 也刪除根路徑的快取
          });
        }
      }
    }
    return networkResponse;
  } catch (error) {
    reportCacheFailure('[SW] Cache First 失敗', request.url, error);

    // 如果是 JS 加載失敗，嘗試清理 index 快取
    if (request.url.endsWith('.js')) {
      caches.open(STATIC_CACHE).then(cache => {
        cache.delete(`${BASE_PATH}index.html`);
        cache.delete(BASE_PATH); // 也刪除根路徑的快取
      });
    }

    return new Response('離線中或資源遺失', { status: 503 });
  }
}

/**
 * Network First 策略
 * 優先請求網路，失敗時使用快取
 */
async function networkFirst(request) {
  if (request.mode === 'navigate') return navigateWithFallback(request);
  try {
    const networkResponse = await fetch(request);
    // 429 是 GitHub Pages 的流量限制：本站資料有離線快取就先用（2026-12-30）；外部服務的 429 照實交給頁面
    if (networkResponse.status === 429 && isOwnSite(request.url)) {
      return (await caches.match(request)) || networkResponse;
    }
    // 只快取完整的成功響應 (status 200)，跳過 206 Partial Response
    if (networkResponse.ok && networkResponse.status === 200) {
      const cache = await caches.open(DYNAMIC_CACHE);
      cache.put(request, networkResponse.clone());
    }
    return networkResponse;
  } catch (error) {
    console.log('[SW] 網路請求失敗，嘗試快取:', request.url);
    const cached = await caches.match(request);
    if (cached) {
      return cached;
    }
    // 如果是 HTML 請求，返回離線頁面
    if (request.headers.get('Accept')?.includes('text/html')) {
      const offlineCache = await caches.match(`${BASE_PATH}index.html`);
      if (offlineCache) {
        return offlineCache;
      }
    }
    return new Response('離線中', { status: 503, statusText: 'Service Unavailable' });
  }
}

/**
 * 開頁面（navigate）：網路優先，但 GitHub Pages 偶發 503 或網路抖動時先等 1.2 秒再試一次，
 * 仍失敗才改用快取的同一頁或網站外殼（SPA 會依網址顯示對的頁面），最後才回「離線中」。
 * 2026-11-03：使用者按「立即更新」後重新整理剛好遇到 503，畫面停在更新中。
 */
async function navigateWithFallback(request) {
  // 開頁面一律向伺服器確認是否有新版（no-cache：沒變只回 304，很快）。
  // GitHub Pages 的 HTML 允許瀏覽器快取 10 分鐘；直接 fetch(request) 時，剛部署後按「立即更新」
  // 會一直拿到快取裡的舊 HTML → 載入舊程式 → 又偵測到新版 → 提示反覆出現（2026-11-16 連兩次部署後實測）。
  // 導覽請求不能直接改快取模式，所以重建一個同網址請求；redirect: 'manual' 讓 301（例如少斜線）交回瀏覽器自己處理。
  const freshRequest = new Request(request.url, {
    method: 'GET',
    cache: 'no-cache',
    credentials: 'same-origin',
    redirect: 'manual',
  });
  const attempt = async () => {
    try {
      const response = await fetch(freshRequest);
      // 429 是 GitHub Pages 的流量限制：有離線快取就先用快取，別把錯誤頁丟給使用者（2026-12-30）
      return response.status >= 500 || response.status === 429 ? { failed: response } : { ok: response };
    } catch {
      return { failed: null };
    }
  };
  let result = await attempt();
  // 被限流時立刻重送只會加重限流，直接改用快取
  if (result.failed !== undefined && result.failed?.status !== 429) {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    result = await attempt();
  }
  if (result.ok) {
    if (result.ok.ok && result.ok.status === 200) {
      const cache = await caches.open(DYNAMIC_CACHE);
      cache.put(request, result.ok.clone());
    }
    return result.ok;
  }
  console.log('[SW] 網路請求失敗，改用快取頁面:', request.url);
  const cached = (await caches.match(request)) || (await caches.match(BASE_PATH)) || (await caches.match(`${BASE_PATH}index.html`));
  if (cached) return cached;
  return result.failed || new Response('離線中', { status: 503, statusText: 'Service Unavailable' });
}

/**
 * Stale While Revalidate 策略（圖片專用持久快取）
 * - 圖片類請求全部寫入 IMAGE_CACHE，避免 CACHE_VERSION 更新時被清掉
 * - 立即返回快取（秒開），背景靜默更新
 * - 超過 MAX_IMAGE_CACHE_ENTRIES 時 LRU 式清掉最舊的
 */
async function staleWhileRevalidate(request) {
  // 判斷是否為圖片類型（含 /previews/）→ 使用持久 IMAGE_CACHE
  const isImage =
    /\.(png|jpg|jpeg|gif|webp|svg|ico)(\?.*)?$/i.test(request.url) ||
    request.url.includes('/previews/');

  const cacheName = isImage ? IMAGE_CACHE : DYNAMIC_CACHE;
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);

  // 在背景更新快取
  const fetchPromise = fetch(request)
    .then(async (networkResponse) => {
      if (networkResponse.ok && networkResponse.status === 200) {
        await cache.put(request, networkResponse.clone());
        // 只對 IMAGE_CACHE 做 LRU 清理（避免無限膨脹）
        if (isImage) {
          trimCache(cacheName, MAX_IMAGE_CACHE_ENTRIES).catch(() => { });
        }
      }
      return networkResponse;
    })
    .catch((error) => {
      reportCacheFailure('[SW] 背景更新失敗', request.url, error);
      return null;
    });

  // 如果有快取就立即返回（秒開），否則等待網路
  return cached || fetchPromise;
}

/**
 * LRU 式快取修剪：超過上限時刪除最舊的 key
 * （Cache Storage API 沒有原生 LRU，這是近似實作：以插入順序當 LRU）
 */
async function trimCache(cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length > maxEntries) {
    const toDelete = keys.slice(0, keys.length - maxEntries);
    await Promise.all(toDelete.map((req) => cache.delete(req)));
    console.log(`[SW] IMAGE_CACHE 已清理 ${toDelete.length} 個舊圖片`);
  }
}

// ==================== 訊息處理 ====================
self.addEventListener('message', (event) => {
  if (event.data === 'skipWaiting' || event.data?.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }

  if (event.data === 'getVersion') {
    event.ports[0].postMessage({ version: CACHE_VERSION });
  }
});
