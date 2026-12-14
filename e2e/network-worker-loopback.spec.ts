import { test, expect } from './fixtures';
import { createServer } from 'node:http';
import { writeFile, unlink } from 'node:fs/promises';
import { resolve } from 'node:path';

test('service worker cannot contact a separate synthetic loopback server', async ({page, baseURL}) => {
  let hits = 0;
  const server = createServer((_req,res) => { hits++; res.writeHead(200, {'Access-Control-Allow-Origin':'*'}); res.end('synthetic'); });
  await new Promise<void>(ok => server.listen(0, '127.0.0.1', ok));
  const address = server.address(); if (!address || typeof address === 'string') throw new Error('no address');
  await fetch(`http://127.0.0.1:${address.port}/positive-control`);
  expect(hits).toBe(1);
  hits = 0;
  const file = resolve('.synthetic-artifact/public/probe-worker-loopback.js');
  await writeFile(file, `self.addEventListener('install', e => e.waitUntil(fetch('http://127.0.0.1:${address.port}/synthetic').then(r=>'status:'+r.status, err=>'error:'+err.message).then(async result=>{ for(const c of await self.clients.matchAll({includeUncontrolled:true})) c.postMessage({loopbackProbe:result}); }))); `, {flag:'wx'});
  try {
    await page.route(baseURL!, r=>r.fulfill({contentType:'text/html',body:'<!doctype html><title>test</title>'}));
    await page.goto(baseURL!);
    await page.evaluate(() => navigator.serviceWorker.addEventListener('message', e => { if (e.data?.loopbackProbe) (window as any).__loopbackProbe = e.data.loopbackProbe; }));
    const state = await page.evaluate(async () => {
      const r=await navigator.serviceWorker.register(new URL('probe-worker-loopback.js', location.href).pathname,{scope:new URL('loopback-scope/', location.href).pathname});
      const w=r.installing || r.waiting || r.active; if(!w) return 'missing';
      await new Promise<void>(ok=>{if(['installed','activated','redundant'].includes(w.state)) return ok(); w.addEventListener('statechange',()=>{if(['installed','activated','redundant'].includes(w.state))ok()});setTimeout(ok,5000)}); return w.state;
    });
    expect(['installed','activated']).toContain(state);
    await expect.poll(() => page.evaluate(() => (window as any).__loopbackProbe)).toMatch(/^error:/);
    expect(hits).toBe(0);
  } finally { await unlink(file); await new Promise<void>(ok => server.close(()=>ok())); }
});
