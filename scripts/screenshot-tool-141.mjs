#!/usr/bin/env node
// 重拍 #141 iPad 電量監控站卡片圖：從頂端截 1000×1000（總覽、待檢查、充電車格子圖）
import { chromium } from 'playwright';
import sharp from 'sharp';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = resolve(dirname(fileURLToPath(import.meta.url)), '..', 'client', 'public', 'previews', 'tool_141.webp');
const browser = await chromium.launch({ headless: true });
try {
  const ctx = await browser.newContext({
    viewport: { width: 1100, height: 1100 },
    deviceScaleFactor: 2,
    serviceWorkers: 'block',
    locale: 'zh-TW',
    timezoneId: 'Asia/Taipei',
  });
  const page = await ctx.newPage();
  await page.goto('https://cagoooo.github.io/ipad-battery-monitor/', { waitUntil: 'networkidle', timeout: 60000 });
  await page.waitForSelector('.slot');
  await page.waitForTimeout(1500);
  const buf = await page.screenshot({ type: 'png' });
  await sharp(buf).resize(1024, 1024, { fit: 'cover', position: 'top' }).webp({ quality: 88 }).toFile(OUT);
  console.log(`saved ${OUT}`);
} finally {
  await browser.close();
}
