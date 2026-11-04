// Style-frame art: paints the room (night skyline with a V-pier viaduct behind a glass wall), the table (back layer only), the grain tile,
// copies the cast layers it needs, and writes assets/data.js (map plane SVG, city blocks, mouth timeline).
// Run from the repo root:  node productions/ivai-cast/style-frame/src/scene.mjs
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..');
const SF = path.join(ROOT, 'style-frame');
const { chromium } = createRequire(path.join(ROOT, 'src', 'package.json'))('playwright');
const { color: C } = await import(path.join(ROOT, 'src', 'tokens.mjs'));
const { rng, finish, blurFilter, f1 } = await import(path.join(ROOT, 'src', 'lit.mjs'));
const { mapTable, mapPlane, blocks, svgWrap } = await import(path.join(ROOT, 'src', 'art.mjs'));
const W = 1920, H = 1080;
const out = (...p) => path.join(SF, 'assets', ...p);
fs.mkdirSync(out('art'), { recursive: true });

// ---- room ----
function room() {
  const r = rng(41);
  let s = `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1118"/><stop offset="0.55" stop-color="#1a202b"/><stop offset="0.78" stop-color="#3a3346"/><stop offset="1" stop-color="#7a5a52"/></linearGradient>
  <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#171c25"/><stop offset="1" stop-color="#0e1117"/></linearGradient>
  <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1b212b"/><stop offset="1" stop-color="#0b0e13"/></linearGradient>
  <filter id="bl2"><feGaussianBlur stdDeviation="2.4"/></filter><filter id="bl6"><feGaussianBlur stdDeviation="7"/></filter></defs>`;
  s += `<rect width="${W}" height="${H}" fill="url(#sky)"/>`;
  // far towers with lit windows
  let tw = '', wins = '', x = -20;
  while (x < W + 20) {
    const w = 40 + r() * 90, h = 110 + r() * 170 + 250 * Math.exp(-Math.pow((x - 620) / 330, 2)) + 190 * Math.exp(-Math.pow((x - 1500) / 260, 2));
    const top = 640 - h; tw += `<rect x="${f1(x)}" y="${f1(top)}" width="${f1(w)}" height="${f1(H - top)}" fill="#1c2230" opacity="${f1(0.7 + r() * 0.3)}"/>`;
    for (let wy = top + 10; wy < 640; wy += 11) for (let wx = x + 5; wx < x + w - 6; wx += 9) if (r() < 0.2) wins += `<rect x="${f1(wx)}" y="${f1(wy)}" width="4" height="5" fill="${r() < 0.75 ? '#ffd58a' : '#9fe9e2'}" opacity="${f1(0.35 + r() * 0.5)}"/>`;
    x += w + r() * 14;
  }
  // a tower crane (the city is still being built)
  const crane = (cx, base, h, arm) => `<g stroke="#2a3040" stroke-width="5" fill="none"><path d="M${cx} ${base} V${base - h}"/><path d="M${cx - arm * 0.3} ${base - h + 6} H${cx + arm}"/><path d="M${cx} ${base - h - 30} L${cx + arm * 0.6} ${base - h + 4}"/></g><circle cx="${cx + arm * 0.9}" cy="${base - h - 2}" r="3.5" fill="#ff5a4a" opacity="0.9"/>`;
  // the viaduct: a long deck on V-shaped piers (the V of IV-AI, and a real bridge form)
  let via = `<path d="M-20,566 H${W + 20}" stroke="#2c3446" stroke-width="16"/><path d="M-20,558 H${W + 20}" stroke="${C.beam}" stroke-width="3" opacity="0.7"/>`;
  for (let px = 60; px < W; px += 190) via += `<path d="M${px - 46},574 L${px},652 L${px + 46},574 Z" fill="#232a39"/><path d="M${px - 46},574 L${px},652" stroke="${C.beam}" stroke-width="2.5" opacity="0.5"/>`;
  s += `<g filter="url(#bl2)">${tw}${wins}${crane(1380, 640, 280, 210)}${crane(300, 640, 220, 160)}</g><g filter="url(#bl2)">${via}</g>`;
  s += `<rect x="0" y="460" width="${W}" height="200" fill="#f09a70" opacity="0.07" filter="url(#bl6)"/>`;
  // bokeh
  for (let i = 0; i < 38; i++) s += `<circle cx="${f1(r() * W)}" cy="${f1(420 + r() * 230)}" r="${f1(10 + r() * 26)}" fill="${r() < 0.6 ? '#ffc46b' : C.beam}" opacity="${f1(0.05 + r() * 0.1)}" filter="url(#bl6)"/>`;
  // glass wall: mullions with a cool rim, and the counter wall below
  for (const mx of [120, 560, 1000, 1440, 1880]) s += `<rect x="${mx - 14}" y="0" width="28" height="660" fill="#0c0f15"/><rect x="${mx + 10}" y="0" width="3" height="660" fill="${C.beam}" opacity="0.35"/>`;
  s += `<rect x="0" y="300" width="${W}" height="20" fill="#0c0f15"/><rect x="0" y="316" width="${W}" height="3" fill="${C.beam}" opacity="0.25"/>`;
  s += `<rect x="0" y="650" width="${W}" height="${H - 650}" fill="url(#wall)"/><rect x="0" y="650" width="${W}" height="4" fill="#9fb4ff" opacity="0.25"/>`;
  s += `<rect x="0" y="880" width="${W}" height="${H - 880}" fill="url(#floor)"/><rect x="0" y="880" width="${W}" height="2" fill="#9fb4ff" opacity="0.18"/>`;
  // wall panels
  for (let i = 0; i < 12; i++) s += `<rect x="${i * 170 + 20}" y="690" width="150" height="170" rx="6" fill="#121720" stroke="#222a37" stroke-width="2"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${s}</svg>`;
}
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H } });
await page.setContent(`<body style="margin:0">${room()}</body>`); await page.screenshot({ path: out('art', 'room.png') });
// table back layer (1000 x 600 box at 2x)
{
  const t = mapTable({ only: 'back-only' });
  await page.setViewportSize({ width: 2000, height: 1200 });
  await page.setContent(`<body style="margin:0;background:transparent">${svgWrap(1000, 600, t.svg, 'table back').replace('width="1000" height="600"', 'width="2000" height="1200"')}</body>`);
  await page.screenshot({ path: out('art', 'table-back.png'), omitBackground: true });
}
// grain tile
await page.setViewportSize({ width: 512, height: 512 });
await page.setContent(`<body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="3"/><feColorMatrix type="saturate" values="0"/></filter><rect width="512" height="512" filter="url(#n)"/></svg></body>`);
await page.screenshot({ path: out('art', 'grain.png') });
await browser.close();
// ---- cast layers used by the scene ----
const need = { ishu: ['talk', 'think', 'surprised', 'point'], ivai: ['talk', 'point', 'surprised', 'think'] };
const L = ['base', 'blink', ...'XABCDEFGH'.split('').map((m) => 'mouth-' + m)];
for (const [who, poses] of Object.entries(need)) for (const p of poses) for (const l of L) {
  const dst = out('cast', who, p, `${l}.png`); fs.mkdirSync(path.dirname(dst), { recursive: true });
  fs.copyFileSync(path.join(ROOT, 'cast', who, 'layers', p, `${l}.png`), dst);
}
for (const f of ['Hind-Bold.ttf', 'Hind-Regular.ttf', 'Hind-SemiBold.ttf', 'OFL-hind.txt']) { fs.mkdirSync(out('fonts'), { recursive: true }); fs.copyFileSync(path.join(ROOT, 'fonts', f), out('fonts', f)); }
// ---- data.js ----
const plane = finish(mapPlane({ animated: true }));
const MOUTH = JSON.parse(fs.readFileSync(out('mouth.json'), 'utf8'));
const bl = blocks().map((b) => ({ x: +b.x.toFixed(1), y: +b.y.toFixed(1), w: +b.w.toFixed(1), h: +b.h.toFixed(1) }));
fs.writeFileSync(out('data.js'), `// Generated by src/scene.mjs. The animated map plane (radius 400), the city blocks and the mouth timeline.\nwindow.IVAI_SCENE = ${JSON.stringify({ plane, blocks: bl, mouth: MOUTH })};\n`);
console.log('scene art written; plane', plane.length, 'bytes;', bl.length, 'blocks');
