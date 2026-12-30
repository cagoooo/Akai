#!/usr/bin/env node
/**
 * 重拍 #89 教師回覆小幫手 Pro版 的卡片圖（1024×1024）
 *
 * 畫面只用示意訊息，沒有真實家長或學生資料；不登入、不呼叫 AI，所以不會用掉額度也不會發通知。
 * 天色跟著時間變，截圖時把時間固定在指定的小時，重拍才會長一樣。
 *
 * 用法：node scripts/screenshot-tool-89.mjs [輸出路徑] [寬] [小時]
 */
import { chromium } from 'playwright';
import sharp from 'sharp';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(process.argv[2] ?? resolve(HERE, '..', 'client', 'public', 'previews', 'tool_89.webp'));
const SIZE = Number(process.argv[3] ?? 1100);
const HOUR = String(process.argv[4] ?? 17).padStart(2, '0');

const browser = await chromium.launch({ headless: true });
try {
  const ctx = await browser.newContext({
    viewport: { width: SIZE, height: SIZE },
    deviceScaleFactor: 2,
    locale: 'zh-TW',
    timezoneId: 'Asia/Taipei',
    reducedMotion: 'reduce',
    serviceWorkers: 'block', // 不讓更新通知出現在截圖裡
  });
  const page = await ctx.newPage();
  await page.clock.setFixedTime(new Date(`2026-12-30T${HOUR}:30:00+08:00`));
  await page.goto('https://cagoooo.github.io/Message/', { waitUntil: 'load', timeout: 45000 });
  await page.getByLabel('家長說了什麼').fill(
    '老師您好，孩子說這週的數學習作忘在學校，想請問可以明天補交嗎？最近回家都比較晚，我們會再提醒孩子',
  );
  await page.getByText('缺交作業', { exact: true }).first().click();
  await page.getByText('追作業真的很耗力氣').waitFor({ timeout: 10000 });
  await page.evaluate(async () => {
    document.activeElement?.blur();
    window.scrollTo(0, 0);
    await document.fonts.ready;
  });
  await page.waitForTimeout(1500);
  const png = await page.screenshot({ type: 'png' });
  await sharp(png).resize(1024, 1024, { fit: 'cover', position: 'top' }).webp({ quality: 88 }).toFile(OUT);
  console.log(`已存 ${OUT}`);
} finally {
  await browser.close();
}
