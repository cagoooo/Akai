#!/usr/bin/env node

/**
 * 20,000 人次達成紀念 OG 圖產生腳本
 *
 * 沿用網站軟木塞拍立得視覺語言，但改採「暖金＋珊瑚紅」派對緞帶與 100 工具圖區隔：
 *   - 上方珊瑚紅金邊燕尾緞帶「突破 20,000 人次！」
 *   - 中央巨大立體金色「20,000」＋暖光暈
 *   - 4 張代表性工具拍立得拼貼（依 tools.json 點擊數排序，不足則退回精選 [81, 46, 3, 100]）
 *   - 達成日期優先讀 CLI `--date YYYY-MM-DD`，次之讀 site-stats.json 的 milestones.visits20000
 *   - 底部桃園市石門國小署名列
 *
 * 輸出：
 *   - client/public/og-preview-celebration-20000-<hash16>.png（檔名含內容雜湊，符合 .gitignore）
 *   - 寫入 client/public/api/site-stats.json 的 ogImageCelebration20000 欄位（若加 --no-stats 則不改）
 *
 * 用法：
 *   node scripts/generate-20000-celebration-og.mjs
 *   node scripts/generate-20000-celebration-og.mjs --date 2026-12-20
 */

import { readFileSync, writeFileSync, existsSync, readdirSync, unlinkSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import { createCanvas, loadImage, GlobalFonts } from '@napi-rs/canvas';
import { ensureFonts } from './ensure-fonts.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, '..');
const FONT_PATH = resolve(__dirname, 'fonts', 'NotoSansTC-Bold.ttf');
const TOOLS_JSON = resolve(ROOT, 'client', 'public', 'api', 'tools.json');
const PUBLIC_DIR = resolve(ROOT, 'client', 'public');
const STATS_JSON = resolve(PUBLIC_DIR, 'api', 'site-stats.json');

const FALLBACK_TOOL_IDS = [81, 46, 3, 100];

await ensureFonts();
GlobalFonts.registerFromPath(FONT_PATH, 'NotoSansTC');

const C = {
  cork: '#c99a6c',
  corkDark: '#a87a4f',
  wood: '#7c4f2a',
  woodDark: '#6b4220',
  woodLight: '#8a5a32',
  paper: '#fefdfa',
  paperEdge: '#d8d4c8',
  ink: '#1a1a1a',
  muted: '#735e42',
  red: '#dc2626',
  redDeep: '#7f1d1d',
  coral: '#ea580c',
  pinShine: '#ff8585',
  goldDeep: '#a87520',
  gold: '#e8b341',
  goldLight: '#fde047',
  goldShine: '#fff4b8',
};

const CATEGORY_LABEL = {
  communication: '溝通互動',
  teaching: '教學設計',
  language: '語文寫作',
  reading: '語文閱讀',
  utilities: '實用工具',
  games: '教育遊戲',
  interactive: '互動體驗',
};

const CONFETTI_COLORS = ['#dc2626', '#ea8a3e', '#fde047', '#16a34a', '#2563eb', '#c026d3', '#ec4899', '#fbbf24'];

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawPin(ctx, cx, cy, r, color) {
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.35)';
  ctx.shadowBlur = r * 0.6;
  ctx.shadowOffsetY = r * 0.3;
  const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.35, r * 0.1, cx, cy, r);
  g.addColorStop(0, '#ffffff');
  g.addColorStop(0.35, C.pinShine);
  g.addColorStop(0.85, color);
  g.addColorStop(1, C.redDeep);
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = 'rgba(255,255,255,.75)';
  ctx.beginPath();
  ctx.arc(cx - r * 0.32, cy - r * 0.4, r * 0.25, 0, Math.PI * 2);
  ctx.fill();
}

function drawCorkBackground(ctx, W, H) {
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, C.cork);
  bg.addColorStop(1, C.corkDark);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  for (let yy = 0; yy < H; yy += 38) {
    for (let xx = 0; xx < W; xx += 38) {
      const opacity = 0.18 + ((xx * 7 + yy * 11) % 18) / 100;
      const size = 0.8 + ((xx * 3 + yy * 5) % 10) / 10;
      ctx.fillStyle = `rgba(80,55,25,${opacity})`;
      ctx.beginPath();
      ctx.arc(xx + ((yy * 3) % 38), yy + ((xx * 5) % 38), size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  for (const stripY of [0, H - 22]) {
    ctx.fillStyle = C.wood;
    ctx.fillRect(0, stripY, W, 22);
    for (let xx = 0; xx < W; xx += 42) {
      ctx.fillStyle = C.woodDark;
      ctx.fillRect(xx, stripY, 2, 22);
      if (xx + 40 < W) {
        ctx.fillStyle = C.woodLight;
        ctx.fillRect(xx + 40, stripY, 2, 22);
      }
    }
  }
}

function drawConfetti(ctx, W, H) {
  let seed = 20261220;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) & 0xffffffff;
    return (seed >>> 0) / 0xffffffff;
  };

  for (let i = 0; i < 48; i++) {
    const x = 28 + rand() * (W - 56);
    const y = 32 + rand() * (H - 130);
    if (x > 300 && x < 900 && y > 140 && y < 465) continue;

    const color = CONFETTI_COLORS[i % CONFETTI_COLORS.length];
    const angle = rand() * Math.PI * 2;
    const isCircle = rand() < 0.35;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = 0.8 + rand() * 0.2;
    ctx.fillStyle = color;

    if (isCircle) {
      const r = 3 + rand() * 4.5;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const w = 9 + rand() * 9;
      const h = 3.5 + rand() * 3.5;
      ctx.fillRect(-w / 2, -h / 2, w, h);
    }
    ctx.restore();
  }
}

function drawStar(ctx, cx, cy, size, color) {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const angle = (Math.PI * i) / 5 - Math.PI / 2;
    const r = i % 2 === 0 ? size : size * 0.45;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function truncate(text, ctx, maxWidth) {
  let str = text;
  if (ctx.measureText(str).width <= maxWidth) return str;
  while (ctx.measureText(str + '…').width > maxWidth && str.length > 0) {
    str = str.slice(0, -1);
  }
  return str + '…';
}

function drawTopRibbon(ctx, cx, cy) {
  ctx.save();
  const rW = 510;
  const rH = 58;
  const x = cx - rW / 2;
  const y = cy - rH / 2;

  // 左右燕尾
  ctx.fillStyle = C.redDeep;
  ctx.beginPath();
  ctx.moveTo(x + 4, y + rH / 2);
  ctx.lineTo(x - 28, y + 2);
  ctx.lineTo(x - 28, y + rH - 2);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(x + rW - 4, y + rH / 2);
  ctx.lineTo(x + rW + 28, y + 2);
  ctx.lineTo(x + rW + 28, y + rH - 2);
  ctx.closePath();
  ctx.fill();

  // 主體珊瑚紅漸層
  ctx.shadowColor = 'rgba(0,0,0,.35)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 4;
  const g = ctx.createLinearGradient(x, y, x, y + rH);
  g.addColorStop(0, C.coral);
  g.addColorStop(0.55, C.red);
  g.addColorStop(1, C.redDeep);
  ctx.fillStyle = g;
  roundRect(ctx, x, y, rW, rH, 8);
  ctx.fill();
  ctx.shadowColor = 'transparent';

  // 金色內外雙框
  ctx.strokeStyle = C.goldLight;
  ctx.lineWidth = 2.5;
  roundRect(ctx, x + 3, y + 3, rW - 6, rH - 6, 6);
  ctx.stroke();

  drawStar(ctx, cx - 210, cy, 11, C.goldLight);
  drawStar(ctx, cx + 210, cy, 11, C.goldLight);

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 29px "NotoSansTC"';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('突破 20,000 人次！', cx, cy + 1);

  ctx.restore();
}

function drawGiantNumber(ctx, cx, cy) {
  ctx.save();
  const glow = ctx.createRadialGradient(cx, cy, 30, cx, cy, 240);
  glow.addColorStop(0, 'rgba(253, 224, 71, .48)');
  glow.addColorStop(0.45, 'rgba(234, 88, 12, .22)');
  glow.addColorStop(1, 'rgba(234, 88, 12, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, 240, 0, Math.PI * 2);
  ctx.fill();

  const g = ctx.createLinearGradient(cx, cy - 80, cx, cy + 80);
  g.addColorStop(0, C.goldShine);
  g.addColorStop(0.45, C.goldLight);
  g.addColorStop(1, C.goldDeep);

  ctx.font = '900 156px "NotoSansTC"';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.lineWidth = 8;
  ctx.strokeStyle = 'rgba(26,15,5,.65)';
  ctx.strokeText('20,000', cx, cy);

  ctx.fillStyle = g;
  ctx.fillText('20,000', cx, cy);

  ctx.strokeStyle = 'rgba(255,255,255,.42)';
  ctx.lineWidth = 1.5;
  ctx.strokeText('20,000', cx, cy);

  ctx.restore();
}

async function drawPolaroid(ctx, x, y, w, h, tool, rotate, pinColor) {
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.rotate((rotate * Math.PI) / 180);
  ctx.translate(-w / 2, -h / 2);

  ctx.shadowColor = 'rgba(0,0,0,.35)';
  ctx.shadowBlur = 16;
  ctx.shadowOffsetX = 4;
  ctx.shadowOffsetY = 7;
  ctx.fillStyle = C.paper;
  ctx.fillRect(0, 0, w, h);
  ctx.shadowColor = 'transparent';

  ctx.strokeStyle = C.paperEdge;
  ctx.lineWidth = 1;
  ctx.strokeRect(0, 0, w, h);

  const padX = 10;
  const padTop = 10;
  const imgH = w - padX * 2;
  const imgX = padX;
  const imgY = padTop;

  if (tool.previewImg) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(imgX, imgY, w - padX * 2, imgH);
    ctx.clip();
    const ratio = Math.max(
      (w - padX * 2) / tool.previewImg.width,
      imgH / tool.previewImg.height,
    );
    const drawW = tool.previewImg.width * ratio;
    const drawH = tool.previewImg.height * ratio;
    ctx.drawImage(
      tool.previewImg,
      imgX + (w - padX * 2 - drawW) / 2,
      imgY + (imgH - drawH) / 2,
      drawW,
      drawH,
    );
    ctx.restore();
  } else {
    ctx.fillStyle = '#e8e2d6';
    ctx.fillRect(imgX, imgY, w - padX * 2, imgH);
    ctx.fillStyle = C.muted;
    ctx.font = '900 32px "NotoSansTC"';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(`#${tool.id}`, w / 2, imgY + imgH / 2);
  }

  const cat = tool.category;
  const catBg = {
    communication: '#2563eb',
    teaching: '#16a34a',
    language: '#c026d3',
    reading: '#ca8a04',
    utilities: '#475569',
    games: '#db2777',
    interactive: '#0891b2',
  }[cat] || C.muted;
  ctx.fillStyle = catBg;
  roundRect(ctx, padX + 4, imgY + 4, 62, 20, 3);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.font = '900 11px "NotoSansTC"';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(CATEGORY_LABEL[cat] || cat, padX + 4 + 31, imgY + 4 + 10);

  ctx.fillStyle = C.redDeep;
  roundRect(ctx, w - padX - 48, imgY + 4, 44, 20, 3);
  ctx.fill();
  ctx.fillStyle = C.goldShine;
  ctx.font = '900 11px "NotoSansTC"';
  ctx.fillText(`#${String(tool.id).padStart(3, '0')}`, w - padX - 48 + 22, imgY + 4 + 10);

  ctx.fillStyle = C.ink;
  ctx.font = '900 13.5px "NotoSansTC"';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(truncate(tool.title, ctx, w - padX * 2), w / 2, imgY + imgH + 22);

  drawPin(ctx, w / 2, -2, 8.5, pinColor);
  ctx.restore();
}

async function loadToolPreview(tool) {
  if (!tool.previewUrl) return null;
  const fname = tool.previewUrl.split('/').pop();
  const localPath = resolve(PUBLIC_DIR, 'previews', fname);
  if (!existsSync(localPath)) return null;
  try {
    return await loadImage(localPath);
  } catch {
    return null;
  }
}

function pickRepresentativeTools(allTools) {
  const byId = new Map(allTools.map((t) => [t.id, t]));
  const ranked = [...allTools]
    .filter((t) => typeof t.totalClicks === 'number' && t.totalClicks > 0)
    .sort((a, b) => (b.totalClicks || 0) - (a.totalClicks || 0))
    .slice(0, 4);

  const chosen = ranked.length === 4
    ? ranked
    : FALLBACK_TOOL_IDS.map((id) => byId.get(id)).filter(Boolean);

  return chosen.slice(0, 4);
}

function parseDateArg() {
  const idx = process.argv.indexOf('--date');
  if (idx !== -1 && process.argv[idx + 1]) return process.argv[idx + 1];
  return null;
}

async function generateOG(allTools, achievedDate) {
  const W = 1200;
  const H = 630;
  const canvas = createCanvas(W, H);
  const ctx = canvas.getContext('2d');

  drawCorkBackground(ctx, W, H);
  drawConfetti(ctx, W, H);

  const chosen = pickRepresentativeTools(allTools);
  const picked = [];
  for (const tool of chosen) {
    picked.push({ ...tool, previewImg: await loadToolPreview(tool) });
  }

  // 上方緞帶
  drawTopRibbon(ctx, W / 2, 74);

  // 4 張代表作拍立得置於左右兩側，避開中央「20,000」主視覺
  const polW = 152;
  const polH = 192;
  const polCfg = [
    { x: 64, y: 118, rotate: -7, pinColor: C.red },
    { x: W - 64 - polW, y: 114, rotate: 6, pinColor: '#2563eb' },
    { x: 96, y: 318, rotate: 5, pinColor: '#16a34a' },
    { x: W - 96 - polW, y: 320, rotate: -6, pinColor: C.gold },
  ];

  for (let i = 0; i < picked.length; i++) {
    const cfg = polCfg[i] || polCfg[0];
    await drawPolaroid(ctx, cfg.x, cfg.y, polW, polH, picked[i], cfg.rotate, cfg.pinColor);
  }

  // 中央巨大「20,000」
  const cx = W / 2;
  const cy = 288;
  drawGiantNumber(ctx, cx, cy);

  // 副標：謝謝老師們 + 動態工具數
  const displayBucket = Math.floor(allTools.length / 10) * 10;
  ctx.fillStyle = 'rgba(26,15,5,.78)';
  roundRect(ctx, cx - 250, 386, 500, 44, 22);
  ctx.fill();
  ctx.strokeStyle = 'rgba(253,224,71,.7)';
  ctx.lineWidth = 2;
  roundRect(ctx, cx - 250, 386, 500, 44, 22);
  ctx.stroke();

  ctx.fillStyle = '#fefce8';
  ctx.font = '900 20px "NotoSansTC"';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(`謝謝每一位陪我們上課的你 · ${displayBucket}+ 免費工具`, cx, 408);

  // 達成日期（有傳入或已寫入 site-stats.json 才印出）
  const dateStr = (() => {
    if (!achievedDate) return '';
    const d = new Date(achievedDate);
    if (Number.isNaN(d.getTime())) return '';
    return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, '0')}.${String(d.getDate()).padStart(2, '0')}`;
  })();

  ctx.save();
  ctx.shadowColor = 'rgba(26,15,5,.75)';
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 2;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  if (dateStr) {
    ctx.fillStyle = C.goldShine;
    ctx.font = '900 18px "NotoSansTC"';
    ctx.fillText(`達成日 · ${dateStr}`, cx, 468);
  } else {
    ctx.fillStyle = '#fffbeb';
    ctx.font = '900 18px "NotoSansTC"';
    ctx.fillText('阿凱老師教育科技創新專區', cx, 468);
  }
  ctx.restore();

  // 底部署名列
  const barY = H - 90;
  ctx.fillStyle = 'rgba(26,15,5,.88)';
  ctx.fillRect(0, barY, W, 68);
  ctx.strokeStyle = 'rgba(232,179,65,.55)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, barY);
  ctx.lineTo(W, barY);
  ctx.stroke();

  let avatarImg = null;
  for (const fname of ['teacher-avatar.png', 'apple-touch-icon.png', 'icon-192.png']) {
    const p = resolve(PUBLIC_DIR, fname);
    if (existsSync(p)) {
      try {
        avatarImg = await loadImage(p);
        break;
      } catch { /* try next */ }
    }
  }

  const avX = 50;
  const avY = barY + 35;
  ctx.fillStyle = C.paper;
  ctx.beginPath();
  ctx.arc(avX, avY, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = C.goldLight;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(avX, avY, 24, 0, Math.PI * 2);
  ctx.stroke();
  if (avatarImg) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(avX, avY, 21, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(avatarImg, avX - 21, avY - 21, 42, 42);
    ctx.restore();
  }

  ctx.fillStyle = '#ffffff';
  ctx.font = '900 18px "NotoSansTC"';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('阿凱老師 · 教育科技創新專區', 88, avY - 3);
  ctx.fillStyle = 'rgba(255,255,255,.78)';
  ctx.font = '600 12px "NotoSansTC"';
  ctx.fillText('桃園市石門國小 · cagoooo.github.io/Akai', 88, avY + 16);

  ctx.fillStyle = C.goldLight;
  ctx.font = '900 14px "NotoSansTC"';
  ctx.textAlign = 'right';
  ctx.fillText('下一站，一起衝 30,000 人次 →', W - 32, avY + 3);
  ctx.fillStyle = 'rgba(253,224,71,.78)';
  ctx.font = '600 11px "NotoSansTC"';
  ctx.fillText('#20KMilestone · 免費教學小工具', W - 32, avY + 21);

  return { pngBuffer: canvas.toBuffer('image/png'), pickedIds: picked.map((t) => t.id) };
}

async function main() {
  const noStats = process.argv.includes('--no-stats');
  const allTools = JSON.parse(readFileSync(TOOLS_JSON, 'utf-8'));

  let achievedDate = parseDateArg();
  if (!achievedDate && existsSync(STATS_JSON)) {
    try {
      const s = JSON.parse(readFileSync(STATS_JSON, 'utf-8'));
      achievedDate = s.milestones?.visits20000 || null;
    } catch { /* ignore */ }
  }

  const { pngBuffer, pickedIds } = await generateOG(allTools, achievedDate);
  const hash = createHash('sha256').update(pngBuffer).digest('hex').slice(0, 16);
  const filename = `og-preview-celebration-20000-${hash}.png`;
  const outPath = resolve(PUBLIC_DIR, filename);

  for (const f of readdirSync(PUBLIC_DIR)) {
    if (/^og-preview-celebration-20000-(?:[a-f0-9]{8}|[a-f0-9]{16})\.png$/.test(f) && f !== filename) {
      try { unlinkSync(resolve(PUBLIC_DIR, f)); } catch { /* ignore */ }
    }
  }

  writeFileSync(outPath, pngBuffer);
  console.log(`🎉 20,000 人次達成紀念 OG：代表工具 ${pickedIds.join(', ')}${achievedDate ? `（達成 ${achievedDate}）` : ''}`);
  console.log(`✅ ${filename} (${(pngBuffer.length / 1024).toFixed(0)} KB, 1200×630)`);

  if (!noStats && existsSync(STATS_JSON)) {
    const stats = JSON.parse(readFileSync(STATS_JSON, 'utf-8'));
    stats.ogImageCelebration20000 = `/${filename}`;
    stats.ogImageCelebration20000Absolute = `https://cagoooo.github.io/Akai/${filename}`;
    writeFileSync(STATS_JSON, JSON.stringify(stats, null, 2) + '\n', 'utf-8');
    console.log('✅ api/site-stats.json 已寫入 ogImageCelebration20000');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
