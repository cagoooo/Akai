import { chromium } from 'playwright';
import sharp from 'sharp';
const browser = await chromium.launch();
try {
  const context = await browser.newContext({ viewport: { width: 1200, height: 1200 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  const page = await context.newPage();
  await page.goto('https://cagoooo.github.io/prepare-skills/', { waitUntil: 'domcontentloaded' });
  await page.locator('h1').waitFor();
  await page.evaluate(() => document.fonts.ready);
  const screenshot = await page.screenshot();
  await sharp(screenshot).resize(1024, 1024, { fit: 'cover', position: 'top' }).webp({ quality: 88 }).toFile('client/public/previews/tool_150.webp');
  console.log('已擷取正式網站，輸出 1024×1024 WebP');
} finally { await browser.close(); }
