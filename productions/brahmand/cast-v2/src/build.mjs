// Brahmand cast v2: builds every still in productions/brahmand/cast-v2/ for Ishan's approval.
// Run from the repo root (PowerShell):  node productions/brahmand/cast-v2/src/build.mjs [ivai] [ishu] [page] [sheet]
// (no argument = everything). Needs `npm install --prefix productions/brahmand/brand/src` (playwright, pinned) once.
import fs from 'fs';
import path from 'path';
import { out, write, shot3d, openStage, closeBrowser, htmlToPng, svgToPng, timer, FONTS_CSS } from './util.mjs';
import { figureSVG, doc, finish } from './paint2d.mjs';
import { STYLE, LIKENESS, VISEMES, VISEME_LABEL, LIKENESS_DIALS } from './rig.mjs';
import { roofSky, renderRoof } from './scenes.mjs';
import { buildPage } from './page.mjs';

const args = process.argv.slice(2);
const want = (k) => !args.length || args.includes(k);
const report = fs.existsSync(out('build-report.json')) ? JSON.parse(fs.readFileSync(out('build-report.json'))) : {};
report.times = report.times || {};
const T = timer();
const rel = (p) => '/cast-v2/' + path.relative(out(), p).split(path.sep).join('/');
const savePng = (f, dataURL) => { fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, Buffer.from(dataURL.split(',')[1], 'base64')); };

// ---------- shared sheet layout ----------
export const SHEET_CSS = `${FONTS_CSS}
html,body{margin:0;background:#0B1026;color:#F5F0E6;font-family:'Mukta',sans-serif}
.sheet{padding:56px 64px;box-sizing:border-box}
h1{font:800 64px/1 'Anek',sans-serif;margin:0 0 10px;letter-spacing:.01em} h1 .k{color:#FFB547}
h2{font:800 30px/1.1 'Anek',sans-serif;color:#FFB547;margin:44px 0 18px;letter-spacing:.04em;text-transform:uppercase}
p.sub{font:500 24px/1.4 'Mukta';color:#A9B1D6;margin:0;max-width:1600px}
.row{display:flex;gap:22px;align-items:flex-start;flex-wrap:wrap}
.cell{display:flex;flex-direction:column;gap:8px}
.cell img{display:block;border-radius:14px;background:#161D44}
.lab{font:600 20px/1.3 'Mukta';color:#A9B1D6} .lab b{color:#F5F0E6}
.tag{display:inline-block;font:800 18px/1 'Mukta';letter-spacing:.08em;color:#0B1026;background:#FFB547;border-radius:999px;padding:8px 14px}
`;
const page = (body, w) => `<!doctype html><html><head><meta charset="utf-8"><style>${SHEET_CSS} body{width:${w}px}</style></head><body>${body}</body></html>`;
async function sheet(file, w, body) {
  const html = page(body, w);
  // measure height
  const tmp = out('src', '.tmp', 'measure.html'); write(tmp, html);
  const { getBrowser, serve } = await import('./util.mjs');
  const b = await getBrowser(); const base = await serve();
  const pg = await b.newPage({ viewport: { width: w, height: 800 } });
  await pg.goto(`${base}/cast-v2/src/.tmp/measure.html`); await pg.evaluate(() => document.fonts.ready);
  await pg.waitForFunction(() => Array.from(document.images).every((i) => i.complete));
  const h = await pg.evaluate(() => Math.ceil(document.body.scrollHeight));
  // capture in strips (very tall full-page screenshots repeat tiles in Chromium), then stitch with ImageMagick
  const STRIP = 3000, parts = [];
  await pg.setViewportSize({ width: w, height: Math.min(h, STRIP) });
  await pg.evaluate(() => { document.documentElement.style.overflow = 'hidden'; });
  for (let y = 0, i = 0; y < h; y += STRIP, i++) {
    const hh = Math.min(STRIP, h - y);
    await pg.setViewportSize({ width: w, height: hh });
    await pg.evaluate((yy) => { document.body.style.transform = `translateY(${-yy}px)`; }, y);
    const f = out('src', '.tmp', `strip-${i}.png`); await pg.screenshot({ path: f }); parts.push(f);
  }
  const { execFileSync } = await import('child_process');
  execFileSync('convert', [...parts, '-append', '+repage', file]);
  parts.forEach((f) => fs.unlinkSync(f));
  await pg.close(); fs.unlinkSync(tmp);
  return h;
}

// ======================= IV-AI =======================
const SPACE = { light: 'space', saturn: true, saturnPos: [1.55, 0.3, -8.2], cam: [-0.3, 0.05, 0], target: [-0.38, 0.05, -1], fov: 32, w: 1920, h: 1080 };
async function buildIVAI() {
  const t0 = timer();
  const D = (...p) => out('ivai', ...p);
  const heroes = [
    ['talk', { pos: [-0.62, 0.07, -1.6], ry: 0.32 }],
    ['think', { pos: [-0.62, 0.07, -1.6], ry: 0.18 }],
    ['surprised', { pos: [-0.62, 0.06, -1.6], ry: 0.36 }],
    ['point', { pos: [-0.66, 0.06, -1.6], ry: 0.62, rz: 0.06 }],
  ];
  const times = {};
  for (const [e, q] of heroes) {
    const r = await shot3d({ ...SPACE, ivai: { ...q, expr: e, scale: 0.36 } }, D(`hero-${e}.png`));
    times[`hero-${e}`] = r.ms;
  }
  // turnaround (transparent): front, 3/4, side
  const TURN = { light: 'space', bg: 'none', cam: [-0.04, 0.09, 2.15], target: [-0.04, 0.09, 0], fov: 30, w: 900, h: 900 };
  for (const [n, ry] of [['front', 0], ['three-quarter', 0.68], ['side', Math.PI / 2]]) {
    const r = await shot3d({ ...TURN, ivai: { pos: [0, 0, 0], ry, rx: 0, rz: 0, expr: 'rest', face: { eyes: 'oval', mouth: 'X' }, scale: 0.36 } }, D('turnaround', `${n}.png`));
    times[`turn-${n}`] = r.ms;
  }
  // mouth set on the model (close-ups) and the raw screen textures used by the rig
  const pg = await openStage();
  const CLOSE = { light: 'space', bg: 'none', cam: [0, 0.0144, 0.6], target: [0, 0.0144, 0], fov: 33, w: 420, h: 420 };
  for (const v of VISEMES) {
    await shot3d({ ...CLOSE, ivai: { pos: [0, 0, 0], ry: 0, rx: 0, rz: 0, expr: 'rest', face: { eyes: 'oval', mouth: v }, scale: 0.36 } }, D('mouths', `mouth-${v}.png`));
    savePng(D('screen', `mouth-${v}.png`), await pg.evaluate((f) => window.stage.facePNG(f, 512), { eyes: 'oval', mouth: v }));
  }
  savePng(D('screen', 'blink.png'), await pg.evaluate((f) => window.stage.facePNG(f, 512), { eyes: 'closed', mouth: 'X' }));
  const IVX = { talk: { eyes: 'oval', mouth: 'C' }, think: { eyes: ['squint', 'oval'], look: [-0.7, 0.8], brows: 'think', mouth: 'hmm', dots: true }, surprised: { eyes: 'round', brows: 'up', mouth: 'o', spark: true }, point: { eyes: 'happy', mouth: 'smile' } };
  for (const [k, f] of Object.entries(IVX)) savePng(D('screen', `expr-${k}.png`), await pg.evaluate((ff) => window.stage.facePNG(ff, 512), f));
  // icon: tight, a little turned, happy
  const r = await shot3d({ light: 'space', bg: 'none', cam: [0.03, 0.06, 1.12], target: [0.03, 0.05, 0], fov: 30, w: 1024, h: 1024, ivai: { pos: [0, 0, 0], ry: 0.26, rx: 0.02, rz: 0.03, expr: 'rest', face: { eyes: 'happy', mouth: 'smile' }, scale: 0.36 } }, D('icon', 'icon-render.png'));
  times.icon = r.ms;
  const iconHTML = (s) => `<!doctype html><html><head><style>html,body{margin:0;background:transparent}#i{width:${s}px;height:${s}px;border-radius:50%;overflow:hidden;position:relative;background:radial-gradient(circle at 50% 42%,#1d2758 0,#0B1026 62%,#060915 100%)}
    #i img{position:absolute;left:-6%;top:-4%;width:112%;height:112%}#r{position:absolute;inset:0;border-radius:50%;box-shadow:inset 0 0 0 ${Math.max(2, s * 0.03)}px #FFB547}</style></head><body><div id="i"><img src="${rel(D('icon', 'icon-render.png'))}"><div id="r"></div></div></body></html>`;
  for (const s of [1024, 110, 48]) await htmlToPng(iconHTML(s), D('icon', `ivai-icon-${s}.png`), s, s, { transparent: true, scale: s < 200 ? 1 : 1 });
  // the IV-AI sheet
  const img = (f, w, lab) => `<div class="cell"><img src="${rel(f)}" style="width:${w}px">${lab ? `<div class="lab">${lab}</div>` : ''}</div>`;
  const body = `<div class="sheet"><h1>IV-AI <span class="k">the one who knows</span></h1>
  <p class="sub">The gold-foil probe from the style frame, unchanged in spirit: crinkled foil, round screen face, dented dish, one good panel, one broken taped stub, boom arm with a gripper, riveted patch, scorch. New: the name IV-AI, an English "IV-AI" stencil on the foil, screen brows, four expressions, a poseable boom arm and the 9-shape mouth set for lip sync. Rendered in three.js with the style frame's own sky, Saturn and light.</p>
  <h2>Hero expressions (3D, lit like the style frame)</h2>
  <div class="row">${heroes.map(([e]) => img(D(`hero-${e}.png`), 880, `<b>${e === 'point' ? 'point / gesture' : e}</b>`)).join('')}</div>
  <h2>Turnaround</h2>
  <div class="row">${['front', 'three-quarter', 'side'].map((n) => img(D('turnaround', `${n}.png`), 580, `<b>${n.replace('-', ' ')}</b>`)).join('')}</div>
  <h2>Mouth set for lip sync (Rhubarb letters, on the model)</h2>
  <div class="row">${VISEMES.map((v) => img(D('mouths', `mouth-${v}.png`), 186, VISEME_LABEL[v])).join('')}</div>
  <h2>Icon size</h2>
  <div class="row" style="align-items:flex-end">${img(D('icon', 'ivai-icon-1024.png'), 300, '1024 source')}${img(D('icon', 'ivai-icon-110.png'), 110, '110 px')}${img(D('icon', 'ivai-icon-48.png'), 48, '48 px')}
  <div class="cell"><div style="background:#F5F0E6;border-radius:14px;padding:18px;display:flex;gap:18px;align-items:flex-end"><img src="${rel(D('icon', 'ivai-icon-110.png'))}" style="width:110px;background:none"><img src="${rel(D('icon', 'ivai-icon-48.png'))}" style="width:48px;background:none"></div><div class="lab">on light</div></div></div>
  </div>`;
  await sheet(D('IVAI-SHEET.png'), 1880 + 128 - 8, body);
  report.times.ivai = t0(); report.ivaiShotMs = times;
  console.log('IV-AI done', t0());
}

// ======================= Ishu options =======================
export const OPTIONS = {
  A: { dir: 'option-A-painted', name: 'A  Lit painted 2D', short: 'Lit painted 2D' },
  B: { dir: 'option-B-3d-toy', name: 'B  Stylised 3D toy', short: 'Stylised 3D toy' },
  C: { dir: 'option-C-flat', name: 'C  Flat vector + rim light', short: 'Flat vector' },
  D: { dir: 'option-D-comic', name: 'D  Comic line + lit colour', short: 'Comic line' },
};
const ROOF_CAM = { cam: [0, 0.651, 2.605], target: [0, 0.651, 0], fov: 32, light: 'roof', w: 1920, h: 1080 };
const IV_ROOF = { pos: [-0.64, 1.05, -0.4], ry: 0.55, rz: 0.08, expr: 'present', scale: 0.32 };
const ROOF_LIGHT = { key: [-0.8, -0.9], rim: [1, -0.6] };
const SHEET_LIGHT = { key: [-1, -0.55], rim: [1, -0.85] };
const EXPRS = ['talk', 'think', 'surprised'];

/** a 2D head crop as a standalone svg: headFrac = head height / tile, dy = shift of the frame centre in head heights */
function head2D(style, { expr = 'talk', yaw = -0.22, mouth, likeness, size = 520, pose = 'stand', headFrac = 0.5, dy = 0.12 } = {}) {
  const S = STYLE[style];
  const H = (size * headFrac) / S.headH;
  const f = figureSVG({ style, pose, expr, yaw, height: H, x: 0, floor: 0, mouth, likeness, light: SHEET_LIGHT });
  const hc = f.P.p(f.fig.headC);
  const hpx = f.fig.hs.H * f.sc;
  const vb = `${(hc[0] - size / 2).toFixed(1)} ${(hc[1] + dy * hpx - size * 0.5).toFixed(1)} ${size} ${size}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${vb}">${finish(f.svg)}</svg>`;
}
function body2D(style, { yaw = 0, pose = 'stand', expr = 'neutral', likeness, w = 560, h = 900 } = {}) {
  const f = figureSVG({ style, pose, expr, yaw, height: h * 0.86, x: w / 2, floor: h * 0.95, likeness, light: SHEET_LIGHT });
  return doc(w, h, f.svg);
}
const BG_TILE = '#161D44';
function tileHTML(inner, w, h, bg = `radial-gradient(circle at 50% 40%,#212a5e,#111637 75%)`) { return `<!doctype html><html><head><style>html,body{margin:0;background:transparent}#t{width:${w}px;height:${h}px;background:${bg};overflow:hidden;position:relative}#t svg{display:block}</style></head><body><div id="t">${inner}</div></body></html>`; }

async function buildIshu() {
  const t0 = timer();
  const sky = await roofSky();
  const ivRoof = await shot3d({ ...ROOF_CAM, bg: 'none', ivai: IV_ROOF }, out('src', '.cache', 'iv-roof.png'));
  const times = {};
  for (const [k, o] of Object.entries(OPTIONS)) {
    const t1 = timer();
    const D = (...p) => out('ishu', o.dir, ...p);
    // 1. hero on the rooftop with IV-AI
    if (k === 'B') {
      const r = await shot3d({ ...ROOF_CAM, bg: 'none', ishu: { pose: 'hero', expr: 'gesture', yaw: -0.55, pos: [0.48, 0, 0.2] }, ivai: IV_ROOF }, out('src', '.cache', 'b-roof.png'));
      times.B_heroFrameMs = r.ms;
      await renderRoof(D('hero-rooftop.png'), { sky, ivai: out('src', '.cache', 'b-roof.png'), glow: [r.screenPx[0], r.screenPx[1], 100] });
    } else {
      const tt = Date.now();
      const f = figureSVG({ style: k, pose: 'hero', expr: 'gesture', yaw: -0.55, height: 720, x: 1340, floor: 1050, light: ROOF_LIGHT });
      await renderRoof(D('hero-rooftop.png'), { sky, ishu: doc(1920, 1080, f.svg), ivai: out('src', '.cache', 'iv-roof.png'), glow: [ivRoof.screenPx[0], ivRoof.screenPx[1], 100] });
      times[`${k}_heroFrameMs`] = Date.now() - tt;
    }
    // 2. head close-ups: 3 expressions, and the 9 mouths
    for (const e of EXPRS) {
      if (k === 'B') await shot3dHead(D(`head-${e}.png`), { expr: e, yaw: -0.22, headFrac: 0.5, dy: 0.12 });
      else await htmlToPng(tileHTML(head2D(k, { expr: e }), 520, 520), D(`head-${e}.png`), 520, 520);
    }
    for (const v of VISEMES) {
      if (k === 'B') await shot3dHead(D('mouths', `mouth-${v}.png`), { expr: 'neutral', mouth: v, yaw: 0, size: 300, headFrac: 0.92, dy: 0.06 });
      else await htmlToPng(tileHTML(head2D(k, { expr: 'neutral', mouth: v, yaw: 0, size: 300, headFrac: 0.92, dy: 0.06 }), 300, 300), D('mouths', `mouth-${v}.png`), 300, 300);
    }
    // 3. turnaround: front, 3/4, side
    for (const [n, yaw] of [['front', 0], ['three-quarter', 0.62], ['side', Math.PI / 2]]) {
      if (k === 'B') await shot3d({ light: 'studio', bg: 'none', cam: [0, 0.46, 2.9], target: [0, 0.46, 0], fov: 22, w: 560, h: 900, ishu: { pose: 'stand', expr: 'neutral', yaw } }, D('turnaround', `${n}.png`));
      else await svgToPng(body2D(k, { yaw }), D('turnaround', `${n}.png`), 560, 900);
    }
    times[k] = t1();
    console.log('option', k, t1());
  }
  report.times.ishu = t0(); report.ishuTimes = times;
}
async function shot3dHead(file, { expr, yaw = 0, mouth, size = 520, headFrac = 0.5, dy = 0.12, likeness }) {
  const { buildFigure } = await import('./rig.mjs');
  const fig = buildFigure({ style: 'B', pose: 'stand', expr, likeness });
  const c = fig.headC, vis = fig.hs.H / headFrac, dist = vis / (2 * Math.tan((30 / 2) * Math.PI / 180));
  const cy = c[1] - dy * fig.hs.H;
  await shot3d({ light: 'studio', bg: 'none', cam: [0, cy, dist + 0.06], target: [0, cy, 0], fov: 30, w: size, h: size, ishu: { pose: 'stand', expr, mouth, yaw, likeness } }, out('src', '.cache', 'head.png'));
  const inner = `<img src="${rel(out('src', '.cache', 'head.png'))}" style="width:${size}px;height:${size}px;display:block">`;
  await htmlToPng(tileHTML(inner, size, size), file, size, size);
}

// ======================= run =======================
if (want('ivai')) await buildIVAI();
if (want('ishu')) await buildIshu();
if (want('page')) { const t0 = timer(); await buildPage(report); report.times.page = t0(); }
if (want('sheet')) { const { buildSheets } = await import('./sheets.mjs'); const t0 = timer(); await buildSheets(report, { sheet, rel }); report.times.sheet = t0(); }
report.times.total = T();
write(out('build-report.json'), JSON.stringify(report, null, 2));
await closeBrowser();
console.log('build done', T());
