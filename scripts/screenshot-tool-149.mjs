// 截《把「教師回覆小幫手」SKILLS 技能包裝進 Gemini》正式站實際畫面做卡片圖 tool_149.webp（1024×1024）
import { chromium } from 'playwright';
import sharp from 'sharp';

const URL = 'https://cagoooo.github.io/message-skill/?v=card' + Date.now();
const OUT = 'client/public/previews/tool_149.webp';

const browser = await chromium.launch();
const ctx = await browser.newContext({
  viewport: { width: 1200, height: 1200 },
  deviceScaleFactor: 2,
  serviceWorkers: 'block',
});
const page = await ctx.newPage();
await page.goto(URL, { waitUntil: 'domcontentloaded' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(1200);
const shot = await page.screenshot();
await browser.close();

await sharp(shot)
  .resize(1024, 1024, { fit: 'cover', position: 'top' })
  .webp({ quality: 88 })
  .toFile(OUT);
console.log('寫出', OUT);
