// 截《生字學習站》正式站實際畫面做卡片圖 tool_147.webp（1024×1024）
// 以分享連結帶入示範生字（晴朗溫暖），等筆順動畫畫完再截圖，不用 AI 生圖
import { chromium } from 'playwright';
import sharp from 'sharp';

const URL = 'https://cagoooo.github.io/hanzi-practice/?v=card' + Date.now() +
  '#v=%E5%BA%B7%E8%BB%92&g=%E4%B8%89%E4%B8%8A&l=%E7%AC%AC3%E8%AA%B2&t=&c=%E6%99%B4%E6%9C%97%E6%BA%AB%E6%9A%96';
const OUT = 'client/public/previews/tool_147.webp';

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1060, height: 1060 }, deviceScaleFactor: 2, serviceWorkers: 'block' });
const page = await ctx.newPage();
await page.goto(URL, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(9000); // 等「晴」12 畫動畫播完
const shot = await page.screenshot();
await browser.close();

await sharp(shot).resize(1024, 1024, { fit: 'cover', position: 'top' }).webp({ quality: 88 }).toFile(OUT);
console.log('寫出', OUT);
