import { describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

/**
 * 2026-12-30 JAVASCRIPT-REACT-55 續查：GitHub Pages 回 429 時，頁面外殼已改用離線快取，
 * 但工具資料仍把 429 交給頁面、站方打包的 Firebase 程式檔又從來沒進快取，工具頁還是打不開。
 */
const SITE = 'https://cagoooo.github.io/Akai/';

function loadSw(fetchImpl: () => Promise<Response>, cached?: () => Response) {
  const source = readFileSync(path.resolve(__dirname, '../../../public/sw.js'), 'utf8');
  const cacheStore = { put: vi.fn(), match: vi.fn(async () => undefined), delete: vi.fn(), keys: vi.fn(async () => []) };
  const sandbox: Record<string, unknown> = {
    self: { addEventListener: vi.fn(), location: { origin: 'https://cagoooo.github.io', pathname: '/Akai/sw.js', href: `${SITE}sw.js` }, registration: { scope: SITE }, clients: { claim: vi.fn() }, skipWaiting: vi.fn() },
    caches: { open: vi.fn(async () => cacheStore), match: vi.fn(async () => cached?.()), keys: vi.fn(async () => []), delete: vi.fn() },
    fetch: vi.fn(fetchImpl),
    Request, Response, Headers, URL, console, setTimeout, clearTimeout, Promise,
  };
  vm.createContext(sandbox);
  vm.runInContext(`${source}\n;globalThis.__sw = { networkFirst, getCacheStrategy };`, sandbox);
  const { networkFirst, getCacheStrategy } = sandbox.__sw as {
    networkFirst: (request: Request) => Promise<Response>;
    getCacheStrategy: (url: string) => string;
  };
  return { networkFirst, getCacheStrategy, fetch: sandbox.fetch as ReturnType<typeof vi.fn>, put: cacheStore.put };
}

const limited = async () => new Response('Too many requests', { status: 429 });
const cachedTool = () => new Response('{"id":128}', { status: 200 });

describe('Service Worker 讀取本站資料遇到 429', () => {
  it('有離線快取就用快取，不重送、也不把 429 存進快取', async () => {
    const { networkFirst, fetch, put } = loadSw(limited, cachedTool);
    const res = await networkFirst(new Request(`${SITE}api/tools/128.json?v=3.6.366`));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ id: 128 });
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(put).not.toHaveBeenCalled();
  });

  it('沒有快取：照實把 429 交給頁面', async () => {
    const { networkFirst } = loadSw(limited);
    expect((await networkFirst(new Request(`${SITE}api/tools/128.json`))).status).toBe(429);
  });

  it('外部服務回 429：不用舊資料掩蓋，照實交給頁面', async () => {
    const { networkFirst } = loadSw(limited, cachedTool);
    expect((await networkFirst(new Request('https://api.example.com/data'))).status).toBe(429);
  });

  it('404、500 等其他回應維持原本行為，不會被快取蓋掉', async () => {
    for (const status of [404, 500]) {
      const { networkFirst } = loadSw(async () => new Response('x', { status }), cachedTool);
      expect((await networkFirst(new Request(`${SITE}api/tools/128.json`))).status).toBe(status);
    }
  });
});

describe('Service Worker 只略過外部的 Firebase 請求', () => {
  const { getCacheStrategy } = loadSw(limited);

  it.each([
    [`${SITE}assets/vendor-firebase-DT5pwTZ2.js`, 'cacheFirst'],
    [`${SITE}assets/firebase-DC776Xwe.js`, 'cacheFirst'],
    [`${SITE}assets/aura-13-firebase-mirror-CsPL8DmM.js`, 'cacheFirst'],
    [`${SITE}blog/aura-13-firebase-mirror`, 'networkFirst'],
  ])('本站檔案照一般規則快取：%s', (url, strategy) => {
    expect(getCacheStrategy(url)).toBe(strategy);
  });

  it.each([
    'https://firestore.googleapis.com/google.firestore.v1.Firestore/Listen/channel',
    'https://firebaseinstallations.googleapis.com/v1/projects/demo/installations',
    'https://content-firebaseappcheck.googleapis.com/v1/projects/demo:exchangeRecaptchaV3Token',
    'https://demo.firebaseapp.com/__/auth/iframe.js',
    'https://demo-default-rtdb.firebaseio.com/.json',
    'https://www.gstatic.com/firebasejs/10.13.2/firebase-app.js',
    'https://cagoooo.github.io/other-tool/assets/firebase-abc.js',
    `${SITE}version.json`,
  ])('仍完全不經快取：%s', (url) => {
    expect(getCacheStrategy(url)).toBe('skip');
  });
});
