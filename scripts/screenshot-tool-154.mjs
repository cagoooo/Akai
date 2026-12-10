// #154 卡片圖：截能源知識王正式站首頁
import { chromium } from '@playwright/test';
import sharp from 'sharp';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 1280 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
await page.goto('https://cagoooo.github.io/energy-knowledge-king/', { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);
const shot = await page.screenshot();
await sharp(shot).resize(1024, 1024, { fit: 'cover', position: 'top' }).webp({ quality: 88 }).toFile('client/public/previews/tool_154.webp');
await browser.close();
console.log('ok');
