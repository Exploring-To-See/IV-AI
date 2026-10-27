// IV-AI Brahmand cast v4: builds the anime-style Ishu (Ishan, 27 Oct: "a proper anime 3D character, sharp like the IV-AI
// satellite"), the page kit with the IV-AI satellite logo, and the approval sheet.
// Run from the repo root (PowerShell):  node productions/brahmand/cast-v4/src/build.mjs [ishu] [page] [sheet]
// (no argument = everything). Needs `npm install --prefix productions/brahmand/brand/src` (playwright, pinned) once.
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { out, shot, done, htmlToPng, write, FONTS_CSS, timer, getBrowser, serve } from './lib.mjs';
const VISEMES = ['X', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']; // as in ishu.js (browser-only module)
import { roofSky, renderRoof } from '../../cast-v2/src/scenes.mjs';
import { buildPage, wordmark, lockupH } from './page.mjs';

const args = process.argv.slice(2);
const want = (k) => !args.length || args.includes(k);
const T = timer();
const rel = (p) => '/cast-v4/' + path.relative(out(), p).split(path.sep).join('/');
const report = { times: {} };

export const SHEET_CSS = `${FONTS_CSS}
html,body{margin:0;background:#0B1026;color:#F5F0E6;font-family:'Mukta',sans-serif}
.sheet{padding:56px 64px;box-sizing:border-box}
h1{font:800 64px/1 'Anek',sans-serif;margin:0 0 10px;letter-spacing:.01em} h1 .k{color:#FFB547}
h2{font:800 30px/1.1 'Anek',sans-serif;color:#FFB547;margin:44px 0 18px;letter-spacing:.04em;text-transform:uppercase}
p.sub{font:500 24px/1.4 'Mukta';color:#A9B1D6;margin:0;max-width:1700px}
.row{display:flex;gap:22px;align-items:flex-start;flex-wrap:wrap}
.cell{display:flex;flex-direction:column;gap:8px}
.cell img{display:block;border-radius:14px;background:radial-gradient(circle at 50% 40%,#212a5e,#111637 75%)}
.lab{font:600 20px/1.3 'Mukta';color:#A9B1D6} .lab b{color:#F5F0E6}
.box{background:#161D44;border-radius:18px;padding:22px 26px;font:500 23px/1.45 Mukta;color:#D8DDF5}
.box b{color:#FFB547}
table{border-collapse:collapse;font:500 22px/1.35 Mukta} td,th{padding:10px 14px;border-bottom:1px solid #2A3366;text-align:left;vertical-align:top} th{color:#FFB547;font-weight:800}
`;
/** render a tall HTML page to one PNG (strips stitched with ImageMagick: very tall screenshots repeat tiles) */
export async function sheet(file, w, body) {
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>${SHEET_CSS} body{width:${w}px}</style></head><body>${body}</body></html>`;
  const tmp = out('src', '.tmp', 'sheet.html'); write(tmp, html);
  const b = await getBrowser(); const base = await serve();
  const pg = await b.newPage({ viewport: { width: w, height: 800 } });
  await pg.goto(`${base}/cast-v4/src/.tmp/sheet.html`); await pg.evaluate(() => document.fonts.ready);
  await pg.waitForFunction(() => Array.from(document.images).every((i) => i.complete));
  const h = await pg.evaluate(() => Math.ceil(document.body.scrollHeight));
  const STRIP = 3000, parts = [];
  await pg.evaluate(() => { document.documentElement.style.overflow = 'hidden'; });
  for (let y = 0, i = 0; y < h; y += STRIP, i++) {
    const hh = Math.min(STRIP, h - y);
    await pg.setViewportSize({ width: w, height: hh });
    await pg.evaluate((yy) => { document.body.style.transform = `translateY(${-yy}px)`; }, y);
    const f = out('src', '.tmp', `strip-${i}.png`); await pg.screenshot({ path: f }); parts.push(f);
  }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  execFileSync('convert', [...parts, '-append', '+repage', file]);
  parts.forEach((f) => fs.unlinkSync(f)); await pg.close(); fs.unlinkSync(tmp);
  return h;
}
const img = (f, w, lab) => `<div class="cell"><img src="${rel(f)}" style="width:${w}px">${lab ? `<div class="lab">${lab}</div>` : ''}</div>`;

// ======================= Ishu =======================
const I = (...p) => out('ishu', ...p);
const ROOF_CAM = { cam: [0, 0.651, 2.605], target: [0, 0.651, 0], fov: 32, light: 'roof', w: 1920, h: 1080 };
const IV_ROOF = { pos: [-0.64, 1.05, -0.4], ry: 0.55, rz: 0.08, expr: 'present', scale: 0.32 };
const HEAD = { c: 0.9, H: 0.24 };
const EXPRS = ['smile', 'talk', 'think', 'surprised', 'wink', 'neutral'];
const POSES = [['present', 'talk', 'present'], ['wave', 'smile', 'wave hello'], ['point', 'talk', 'point'], ['think', 'think', 'think'], ['shrug', 'surprised', 'shrug'], ['stand', 'smile', 'stand']];
async function head(file, { expr = 'smile', mouth, yaw = 0.25, size = 520, frac = 0.8 }) {
  const vis = HEAD.H / frac, dist = vis / (2 * Math.tan(15 * Math.PI / 180)), cy = HEAD.c - 0.03;
  return shot({ light: 'studio', bg: 'none', cam: [0, cy, dist], target: [0, cy, 0], fov: 30, w: size, h: size, ishu: { pose: 'stand', expr, mouth, yaw } }, file);
}
async function buildIshu() {
  const t0 = timer(), ms = {};
  // 1. heroes on the style-frame rooftop with IV-AI (the 3D layer is rendered here, the plate by cast-v2's scenes.mjs)
  const sky = await roofSky();
  for (const [name, q] of [['hero-rooftop', { pose: 'present', expr: 'smile', yaw: -0.55, pos: [0.48, 0, 0.2] }], ['hero-rooftop-wave', { pose: 'wave', expr: 'smile', yaw: -0.35, pos: [0.42, 0, 0.25] }]]) {
    const r = await shot({ ...ROOF_CAM, bg: 'none', ishu: q, ivai: IV_ROOF }, out('src', '.cache', `${name}.png`));
    ms[name] = r.ms;
    await renderRoof(I(`${name}.png`), { sky, ivai: out('src', '.cache', `${name}.png`), glow: [r.screenPx[0], r.screenPx[1], 100] });
  }
  // 2. turnaround
  for (const [n, yaw] of [['front', 0], ['three-quarter', 0.62], ['side', Math.PI / 2], ['back', Math.PI]]) ms[`turn-${n}`] = (await shot({ light: 'studio', bg: 'none', cam: [0, 0.52, 3.0], target: [0, 0.52, 0], fov: 22, w: 560, h: 900, ishu: { pose: 'stand', expr: 'smile', yaw } }, I('turnaround', `${n}.png`))).ms;
  // 3. expressions, mouths, poses
  for (const e of EXPRS) await head(I('expressions', `${e}.png`), { expr: e });
  for (const v of [...VISEMES, 'smile']) await head(I('mouths', `mouth-${v}.png`), { expr: 'neutral', mouth: v, yaw: 0, size: 300, frac: 0.95 });
  for (const [p, e] of POSES) await shot({ light: 'studio', bg: 'none', cam: [0, 0.52, 3.0], target: [0, 0.52, 0], fov: 22, w: 480, h: 720, ishu: { pose: p, expr: e, yaw: 0.3 } }, I('poses', `${p}.png`));
  // 4. the details that carry the likeness: collar, chain, kada, watch
  await shot({ light: 'studio', bg: 'none', cam: [0.1, 0.74, 1.25], target: [0.02, 0.72, 0], fov: 30, w: 1000, h: 760, ishu: { pose: 'shrug', expr: 'smile', yaw: 0.12 } }, I('details', 'upper-body.png'));
  report.times.ishu = t0(); report.ishuShotMs = ms;
  console.log('ishu done', t0());
}
async function ishuSheet() {
  const exprLab = { smile: 'smile (his signature grin)', talk: 'talk', think: 'think', surprised: 'surprised', wink: 'wink', neutral: 'neutral' };
  const body = `<div class="sheet"><h1>Ishu <span class="k">v4: anime 3D, from your photos</span></h1>
  <p class="sub">Restyled after your note on v3: "a proper anime 3D character, sharp like the IV-AI satellite". Toon shading in hard bands with an anime rim light, ink outlines, painted anime eyes and mouth, sharp pointed hair locks, anime proportions (about 5.5 heads). The likeness from your photos stays: the fringe swept from your right across the forehead, thick straight brows, warm brown eyes, full cheeks, soft stubble with a darker chin, the broad smile, the silver chain, the kada on the right wrist, the black watch on the left, a teal open-collar printed shirt.</p>
  <h2>Hero: on the rooftop with IV-AI</h2>
  <div class="row">${img(I('hero-rooftop.png'), 1880)}</div>
  <div class="row" style="margin-top:22px">${img(I('hero-rooftop-wave.png'), 1880)}</div>
  <h2>Expressions</h2>
  <div class="row" style="flex-wrap:nowrap">${EXPRS.map((e) => img(I('expressions', `${e}.png`), 294, `<b>${exprLab[e]}</b>`)).join('')}</div>
  <h2>Mouth set for lip sync (Rhubarb letters) + the smile</h2>
  <div class="row" style="flex-wrap:nowrap;gap:18px">${[...VISEMES, 'smile'].map((v) => img(I('mouths', `mouth-${v}.png`), 166, `<b>${v}</b>`)).join('')}</div>
  <h2>Poses</h2>
  <div class="row" style="flex-wrap:nowrap">${POSES.map(([p, , l]) => img(I('poses', `${p}.png`), 294, `<b>${l}</b>`)).join('')}</div>
  <h2>Turnaround</h2>
  <div class="row">${['front', 'three-quarter', 'side', 'back'].map((n) => img(I('turnaround', `${n}.png`), 450, `<b>${n.replace('-', ' ')}</b>`)).join('')}</div>
  <h2>Details</h2>
  <div class="row">${img(I('details', 'upper-body.png'), 1000, '<b>camp collar and silver chain, silver kada on the right wrist, black watch on the left</b>')}</div>
  </div>`;
  await sheet(I('ISHU-SHEET.png'), 2008, body);
}

// ======================= run =======================
if (want('ishu')) { await buildIshu(); await ishuSheet(); }
if (want('page')) { const t0 = timer(); await buildPage(report); report.times.page = t0(); console.log('page done', report.times.page); }
if (want('sheet')) { const { approvalSheet } = await import('./sheets.mjs'); await approvalSheet({ sheet, rel, img }); }
report.times.total = T();
write(out('build-report.json'), JSON.stringify(report, null, 2));
await done();
console.log('build done', T());
