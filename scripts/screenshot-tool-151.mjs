import { chromium } from 'playwright';
import sharp from 'sharp';
const browser = await chromium.launch();
try {
  const context = await browser.newContext({ viewport: { width: 1280, height: 1280 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
  const page = await context.newPage();
  await page.goto('https://cagoooo.github.io/domain-meeting-go-skill/', { waitUntil: 'domcontentloaded' });
  await page.locator('.hero h1').waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1200);
  await page.evaluate(() => document.querySelectorAll('#sw-update-toast,[class*="cookie"]').forEach((el) => el.remove()));
  const screenshot = await page.screenshot();
  await sharp(screenshot).resize(1024, 1024, { fit: 'cover', position: 'top' }).webp({ quality: 88 }).toFile('client/public/previews/tool_151.webp');
  console.log('已擷取正式網站，輸出 1024×1024 WebP');
} finally { await browser.close(); }
