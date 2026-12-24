// #158 卡片圖：截聖誕節成果網站正式站首頁；樹轉到舞台大合照那一面，不放單一孩子的特寫
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const browser = await chromium.launch({
  args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
});
const page = await browser.newPage({ viewport: { width: 1160, height: 1160 }, deviceScaleFactor: 1, serviceWorkers: 'block' });
await page.goto('https://cagoooo.github.io/smes-christmas-2026/', { waitUntil: 'domcontentloaded' });
await page.waitForFunction(() => window.__site?.tree && window.__site?.title, null, { timeout: 30000 });
await page.waitForTimeout(5000);
for (let i = 0; i < 2; i++) await page.evaluate(() => window.__site.tree.still(0, 4.05, 9));
const shot = await page.screenshot();
await sharp(shot).resize(1024, 1024, { fit: 'cover', position: 'top' }).webp({ quality: 88 }).toFile('client/public/previews/tool_158.webp');
await browser.close();
console.log('ok');
