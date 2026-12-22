// #157 卡片圖：截交流 3D 簡報第 3 頁（沒有人名）。檔案取自本機資料夾，確保和即將上線的版本一致
import { existsSync } from 'node:fs';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const BASE = 'https://cagoooo.github.io/Akai/chshs-exchange-2026/';
const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const page = await browser.newPage({ viewport: { width: 1000, height: 1000 }, deviceScaleFactor: 1.5, serviceWorkers: 'block' });
await page.route(`${BASE}**`, (route) => {
  const path = `client/public/chshs-exchange-2026/${new URL(route.request().url()).pathname.split('/').pop() || 'index.html'}`;
  return existsSync(path) ? route.fulfill({ path }) : route.abort();
});
await page.goto(BASE, { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => document.getElementById('cap')?.textContent.startsWith('滾輪'), null, { timeout: 40000 });
await page.locator('#dots button').nth(2).click();
await page.waitForTimeout(7000);
const shot = await page.screenshot({ timeout: 40000 });
await sharp(shot).resize(1024, 1024, { fit: 'cover', position: 'top' }).webp({ quality: 88 }).toFile('client/public/previews/tool_157.webp');
console.log('版本', await page.locator('#ver').textContent(), '頁尾', await page.locator('#foot').innerText());
await browser.close();
