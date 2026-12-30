// 擷取 #162 臺灣台語字音字形訓練平台的正式網站畫面，輸出 1024×1024 卡片圖
import { chromium } from 'playwright';
import sharp from 'sharp';

const URL = `https://cagoooo.github.io/TaigiPhonics/?level=elementary&v=${Date.now()}`;
const OUT = process.argv[2] || 'client/public/previews/tool_162.webp';
const browser = await chromium.launch();
try {
  const context = await browser.newContext({
    viewport: { width: 1180, height: 1180 },
    deviceScaleFactor: 2,
    serviceWorkers: 'block',
  });
  const page = await context.newPage();
  await page.goto(URL, { waitUntil: 'domcontentloaded' });
  await page.locator('h1').first().waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(2000);
  const screenshot = await page.screenshot();
  await sharp(screenshot)
    .resize(1024, 1024, { fit: 'cover', position: 'top' })
    .webp({ quality: 88 })
    .toFile(OUT);
  console.log(`已擷取正式網站畫面，輸出 1024×1024 WebP：${OUT}`);
} finally {
  await browser.close();
}
