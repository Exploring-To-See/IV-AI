// Part 1 cover A/B, built for every surface it shows on. One command:
//   node productions/brahmand/parts/ep01-part1/cover/build.mjs
// Renders cover-a/b at 1080x1920, 540x960 previews, a guide overlay, a surfaces sheet (before vs after at real
// display sizes) and build-report.json (title sizes per surface, face boxes, determinism hashes).
import fs from 'fs';
import path from 'path';
import os from 'os';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { getBrowser, serve, closeBrowser } from '../../../cast-v2/src/util.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = (f) => path.join(DIR, f);
const URLDIR = '/parts/ep01-part1/cover/';
const BEFORE = '/cast-v3/page/reel-cover/reel-cover-example.png';

// the surfaces (sources in README.md)
const SAFE = { x: 60, y: 600, w: 900, h: 720 };                 // intersection of the three below
const BAND32 = { x: 0, y: 600, w: 1080, h: 720 };               // Shorts shelf, search, home: centre 3:2
const UIWIN = { x: 60, y: 380, w: 900, h: 1160 };               // Shorts player: margins top 380, bottom 380, left 60, right 120
const GRID34 = { x: 0, y: 240, w: 1080, h: 1440 };              // Instagram profile grid: centre 3:4
const SHOW = { shelf: 200, grid: 128, phone: 390 };             // on-screen widths in CSS px

const COVERS = {
  a: { text: 'THE PARTY|NOBODY|CAME TO', key: 'NOBODY' },
  b: { text: 'A PARTY FOR|TIME|TRAVELLERS', key: 'TIME,TRAVELLERS' },
};
// approximate face boxes in the 900x900 cast PNGs (forehead to chin; IV-AI = its screen face)
const FACE = { ishu: { x: 250, y: 110, w: 360, h: 340 }, ivai: { x: 290, y: 300, w: 290, h: 280 } };

const sha = (f) => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const inside = (r, b) => r.x >= b.x && r.y >= b.y && r.x + r.w <= b.x + b.w && r.y + r.h <= b.y + b.h;
const round = (r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, Math.round(v)]));

const base = await serve();
const browser = await getBrowser();

async function renderCover(params, png) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto(base + URLDIR + 'cover.html?' + new URLSearchParams(params).toString());
  await page.waitForFunction(() => document.title === 'ready', null, { timeout: 60000 });
  const info = await page.evaluate(() => {
    const box = (id) => { const r = document.getElementById(id).getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; };
    return { ...window.coverInfo, ishuImg: box('ishu'), ivaiImg: box('ivai') };
  });
  if (png) await page.screenshot({ path: png, clip: { x: 0, y: 0, width: 1080, height: 1920 } });
  await page.close();
  return info;
}
async function htmlShot(html, png, w, h) {
  const tmp = OUT('.tmp-' + path.basename(png, '.png') + '.html');
  fs.writeFileSync(tmp, html);
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await page.goto(base + URLDIR + path.basename(tmp));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => Array.from(document.images).every((i) => i.complete && i.naturalWidth > 0));
  await page.screenshot({ path: png, clip: { x: 0, y: 0, width: w, height: h } });
  await page.close();
  fs.unlinkSync(tmp);
}

// 1. fit both titles, lock the smaller size so A and B differ only in the words
const probe = {};
for (const [id, c] of Object.entries(COVERS)) probe[id] = await renderCover({ text: c.text, key: c.key }, null);
const size = Math.min(probe.a.size, probe.b.size);

// 2. final covers, guide, previews
const info = {};
for (const [id, c] of Object.entries(COVERS)) info[id] = await renderCover({ text: c.text, key: c.key, size }, OUT(`cover-${id}-1080x1920.png`));
await renderCover({ text: COVERS.a.text, key: COVERS.a.key, size, guide: 1 }, OUT('cover-a-guide.png'));
const FONTS = `@font-face{font-family:'Mukta';src:url('/brand/fonts/Mukta-ExtraBold.ttf');font-weight:800}`;
for (const id of ['a', 'b'])
  await htmlShot(`<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0}img{display:block;width:540px;height:960px}</style></head><body><img src="cover-${id}-1080x1920.png"></body></html>`, OUT(`cover-${id}-540x960.png`), 540, 960);

// 3. surfaces sheet: BEFORE, A, B on the three real surfaces
const crop = (src, r, w, extra = '') => {
  const k = w / r.w, h = Math.round(r.h * k);
  return `<div class="crop" style="width:${w}px;height:${h}px"><img src="${src}" style="width:${Math.round(1080 * k)}px;left:${-Math.round(r.x * k)}px;top:${-Math.round(r.y * k)}px">${extra}</div>`;
};
const k3 = SHOW.phone / 1080;
const uiShade = `<i style="left:0;top:0;width:100%;height:${Math.round(UIWIN.y * k3)}px"></i><i style="left:0;bottom:0;width:100%;height:${Math.round((1920 - UIWIN.y - UIWIN.h) * k3)}px"></i><i style="left:0;top:${Math.round(UIWIN.y * k3)}px;width:${Math.round(UIWIN.x * k3)}px;height:${Math.round(UIWIN.h * k3)}px"></i><i style="right:0;top:${Math.round(UIWIN.y * k3)}px;width:${Math.round((1080 - UIWIN.x - UIWIN.w) * k3)}px;height:${Math.round(UIWIN.h * k3)}px"></i>`;
const cols = [['BEFORE', 'current reel cover', BEFORE], ['AFTER A', 'mystery: THE PARTY NOBODY CAME TO', 'cover-a-1080x1920.png'], ['AFTER B', 'topic named: A PARTY FOR TIME TRAVELLERS', 'cover-b-1080x1920.png']];
const sheet = `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
html,body{margin:0;background:#E9E6DF;font-family:'Mukta',sans-serif;color:#111}
.wrap{padding:28px 32px;display:grid;grid-template-columns:150px repeat(3,410px);gap:18px 20px;align-items:start}
h1{grid-column:1/-1;margin:0;font:800 30px/1.1 'Mukta'} .sub{grid-column:1/-1;margin:-8px 0 6px;font:800 16px/1.3 'Mukta';color:#555}
.hd{font:800 22px/1.1 'Mukta'} .hd small{display:block;font-size:14px;color:#555;margin-top:4px}
.rl{font:800 16px/1.25 'Mukta';color:#333} .rl small{display:block;color:#666;font-size:13px}
.crop{position:relative;overflow:hidden;border-radius:8px;background:#000} .crop img{position:absolute}
.crop i{position:absolute;background:rgba(255,40,40,.24)}
.dark{background:#0F0F0F;padding:10px;border-radius:10px;justify-self:start}
</style></head><body><div class="wrap">
<h1>Part 1 cover: surfaces check (1 CSS px = 1 sheet px, so this is the size on a phone)</h1>
<div class="sub">Rows: (i) YouTube Shorts shelf, search, home: centre 3:2 at 200 px wide · (ii) Instagram profile grid: centre 3:4 at 128 px (a third of a 390 px phone) · (iii) full 9:16 at 390 px, red = Shorts player UI</div>
<div></div>${cols.map(([h, s]) => `<div class="hd">${h}<small>${s}</small></div>`).join('')}
<div class="rl">(i) Shorts shelf<small>3:2 band, 200 x 133</small></div>${cols.map(([, , src]) => `<div class="dark">${crop(src, BAND32, SHOW.shelf)}</div>`).join('')}
<div class="rl">(ii) IG grid<small>3:4 crop, 128 x 171</small></div>${cols.map(([, , src]) => `<div class="dark">${crop(src, GRID34, SHOW.grid)}</div>`).join('')}
<div class="rl">(iii) Shorts player<small>9:16, 390 x 693, UI shaded</small></div>${cols.map(([, , src]) => `<div>${crop(src, { x: 0, y: 0, w: 1080, h: 1920 }, SHOW.phone, uiShade)}</div>`).join('')}
</div></body></html>`;
await htmlShot(sheet, OUT('surfaces-check.png'), 1460, 1290);

// 4. determinism: render cover A again and compare
const again = path.join(os.tmpdir(), 'brahmand-cover-a-again.png');
await renderCover({ text: COVERS.a.text, key: COVERS.a.key, size }, again);
const h1 = sha(OUT('cover-a-1080x1920.png')), h2 = sha(again);
fs.unlinkSync(again);

// 5. report
const faceBox = (img, f) => { const k = img.w / 900; return { x: img.x + f.x * k, y: img.y + f.y * k, w: f.w * k, h: f.h * k }; };
const perSurface = (px) => Object.fromEntries(Object.entries(SHOW).map(([s, w]) => [s, Math.round(px * w / 1080 * 10) / 10]));
const report = {
  built: new Date().toISOString(),
  safe_box: SAFE, surfaces: { band_3x2: BAND32, shorts_ui_window: UIWIN, ig_grid_3x4: GRID34, shown_width_px: SHOW },
  title_px: size, title_cap_height_px: info.a.cap,
  title_cap_height_on_surface_px: perSurface(info.a.cap),
  covers: Object.fromEntries(Object.entries(COVERS).map(([id, c]) => {
    const i = info[id];
    const title = round(i.title), tag = round(i.tag), ishu = round(faceBox(i.ishuImg, FACE.ishu)), ivai = round(faceBox(i.ivaiImg, FACE.ivai));
    return [id, { text: c.text.replace(/\|/g, ' '), key: c.key, fitted_px: probe[id].size, title, tag, ishu_face: ishu, ivai_face: ivai,
      all_inside_safe_box: [title, tag, ishu, ivai].every((r) => inside(r, SAFE)) }];
  })),
  before: { file: 'productions/brahmand/cast-v3/page/reel-cover/reel-cover-example.png', title_y: [420, 770], title_px: 132,
    note: 'title lines at y 420-549, 549-678, 678-807: in the 3:2 band (y 600-1320) only CAME TO and the lower part of NOBODY survive; no HINDI tag' },
  determinism: { cover_a_render_1: h1, cover_a_render_2: h2, identical: h1 === h2 },
};
fs.writeFileSync(OUT('build-report.json'), JSON.stringify(report, null, 2) + '\n');
await closeBrowser();
console.log(JSON.stringify({ size, cap: info.a.cap, onSurface: report.title_cap_height_on_surface_px, inside: { a: report.covers.a.all_inside_safe_box, b: report.covers.b.all_inside_safe_box }, identical: h1 === h2, h1 }, null, 1));
