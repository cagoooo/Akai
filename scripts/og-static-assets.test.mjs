import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC_DIR = path.join(ROOT, 'client', 'public');

test('generate-og-pages.mjs 引用的固定靜態圖片／影片路徑皆存在於 client/public', () => {
  const source = readFileSync(path.join(ROOT, 'scripts', 'generate-og-pages.mjs'), 'utf8');
  // 抓出所有 `${SITE_URL}/<固定路徑>.(png|jpg|jpeg|webp|svg|ico|mp4)`（排除動態插值與 og-preview.png 初始 fallback）
  const matches = [...source.matchAll(/\$\{SITE_URL\}\/([A-Za-z0-9_./-]+\.(?:png|jpg|jpeg|webp|svg|ico|mp4))/g)];
  const relPaths = [...new Set(matches.map((m) => m[1]))].filter((p) => p !== 'og-preview.png');

  assert.ok(relPaths.length > 0, '應至少檢查到一筆靜態媒體路徑');

  const missing = relPaths.filter((rel) => !existsSync(path.join(PUBLIC_DIR, rel)));
  assert.deepEqual(missing, [], `以下 OG／分享頁靜態媒體在 client/public 中不存在（會導致線上 404）：${missing.join(', ')}`);
});
