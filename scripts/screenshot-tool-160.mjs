import { chromium } from 'playwright';
import sharp from 'sharp';

const URL = `https://cagoooo.github.io/chrome-webstore-publish-skill/?v=${Date.now()}`;
const browser = await chromium.launch();
try {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 1280 },
    deviceScaleFactor: 2,
    serviceWorkers: 'block',
  });
  const page = await context.newPage();
  await page.goto(URL, { waitUntil: 'domcontentloaded' });
  await page.locator('.hero h1').waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(1200);
  const screenshot = await page.screenshot();
  await sharp(screenshot)
    .resize(1024, 1024, { fit: 'cover', position: 'top' })
    .webp({ quality: 88 })
    .toFile('client/public/previews/tool_160.webp');
  console.log('已擷取正式網站畫面，輸出 1024×1024 WebP：client/public/previews/tool_160.webp');
} finally {
  await browser.close();
}
