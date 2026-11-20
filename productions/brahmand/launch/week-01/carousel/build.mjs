// IV-AI Brahmand week-1 carousels: render every slide of every deck in ../carousels.json. One command from the repo root:
//   node productions/brahmand/launch/week-01/carousel/build.mjs          (add --png to also keep lossless PNG masters)
// Writes out/<deck>-<nn>.jpg (1080x1350, deviceScaleFactor 1, JPEG quality 90: the posting files; 14 PNGs were 11 MB, too heavy to commit),
// out/<deck>-<nn>.png only with --png (gitignore-free but not committed by default), out/<deck>-sheet-390.png (each slide 390 px wide, as on a phone),
// out/<deck>-grid-3x4.png (Instagram profile grid: the centre 3:4 crop of slide 1), out/before-after-540.png (26 Oct template vs v3).
// Exits 1 if a text box overflows, leaves the safe area, touches the footer, is covered by a character, holds Devanagari,
// or if slide 1 of a deck renders differently twice (sha256).
import fs from 'fs';
import path from 'path';
import http from 'http';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

const DIR = path.dirname(fileURLToPath(import.meta.url));          // .../launch/week-01/carousel
const PROD = path.resolve(DIR, '../../..');                         // productions/brahmand (served as /)
const OUT = path.join(DIR, 'out');
const rel = (f) => path.relative(PROD, f).split(path.sep).join('/');
const URLDIR = '/' + rel(DIR) + '/';
const BEFORE = 'brand/templates/carousel-example-fact1.png';
const BEFORE_AFTER = { deck: 'c1', slide: 2 };                      // the GPS fact
const KEEP_PNG = process.argv.includes('--png');
const JPG_Q = 90;

// Playwright: the pinned copy in brand/src (BRAND.md section 10), else any installed one
function loadPlaywright() {
  for (const base of [path.join(PROD, 'brand/src/package.json'), fileURLToPath(import.meta.url)]) {
    try { return createRequire(base)('playwright'); } catch {}
  }
  throw new Error('playwright not found: npm install --prefix productions/brahmand/brand/src');
}
const { chromium } = loadPlaywright();

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ttf': 'font/ttf', '.json': 'application/json', '.css': 'text/css' };
const server = http.createServer((req, res) => {
  const f = path.join(PROD, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(PROD) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch();
const sha = (buf) => crypto.createHash('sha256').update(buf).digest('hex');
const pad = (n) => String(n).padStart(2, '0');
fs.mkdirSync(OUT, { recursive: true });

async function renderSlide(deck, n, file, pngFile) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('requestfailed', (r) => errors.push('request failed: ' + r.url()));
  page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  await page.goto(`${BASE}${URLDIR}carousel.html?deck=${deck}&slide=${n}`);
  await page.waitForFunction(() => document.body.dataset.ready, null, { timeout: 60000 });
  const check = await page.evaluate(() => window.slideCheck);
  const clip = { x: 0, y: 0, width: 1080, height: 1350 };
  const buf = await page.screenshot({ clip });                       // lossless render: hashed for the determinism check
  if (pngFile) fs.writeFileSync(pngFile, buf);
  if (file) await page.screenshot({ path: file, clip, type: 'jpeg', quality: JPG_Q });
  await page.close();
  check.problems = [...(check.problems || []), ...errors];
  return { check, hash: sha(buf) };
}
async function htmlShot(html, file, w, h = 0) {
  const tmp = path.join(DIR, '.tmp-' + path.basename(file, '.png') + '.html');
  fs.writeFileSync(tmp, html);
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await page.goto(BASE + URLDIR + path.basename(tmp));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => Array.from(document.images).every((i) => i.complete && i.naturalWidth > 0));
  if (!h) { h = await page.evaluate(() => Math.ceil(document.documentElement.scrollHeight)); await page.setViewportSize({ width: w, height: h }); }
  await page.screenshot({ path: file, clip: { x: 0, y: 0, width: w, height: h } });
  await page.close();
  fs.unlinkSync(tmp);
}
const FONTS = `@font-face{font-family:'Mukta';src:url('/brand/fonts/Mukta-ExtraBold.ttf');font-weight:800}@font-face{font-family:'Mukta';src:url('/brand/fonts/Mukta-Medium.ttf');font-weight:500}`;
const SHEET_CSS = `${FONTS}html,body{margin:0;background:#E9E6DF;font-family:'Mukta',sans-serif;color:#111}h1{margin:0 0 4px;font:800 26px/1.2 'Mukta'}p{margin:0 0 18px;font:500 16px/1.3 'Mukta';color:#555}
.lab{font:800 15px/1 'Mukta';margin:0 0 6px;color:#333}img{display:block;border-radius:6px}`;

const data = JSON.parse(fs.readFileSync(path.join(DIR, '../carousels.json'), 'utf8'));
let failed = false;
const results = {};
for (const deck of data.decks) {
  results[deck.id] = [];
  for (const s of deck.slides) {
    const file = path.join(OUT, `${deck.id}-${pad(s.n)}.jpg`);
    const r = await renderSlide(deck.id, s.n, file, KEEP_PNG ? file.replace(/\.jpg$/, '.png') : null);
    results[deck.id].push({ n: s.n, kind: s.kind, file, ...r });
    const p = r.check.problems;
    if (p.length) failed = true;
    console.log(`${deck.id}-${pad(s.n)} ${s.kind.padEnd(8)} ${s.speaker}.${s.pose.padEnd(9)} sizes ${JSON.stringify(r.check.sizes)}${p.length ? '\n   FAIL ' + p.join('\n   FAIL ') : ''}`);
  }
  // phone contact sheet: every slide 390 px wide (390 x 488), 4 to a row
  const W = 390, H = Math.round(1350 * W / 1080), cols = 4, gap = 24;
  const rows = Math.ceil(deck.slides.length / cols);
  const sw = cols * W + (cols + 1) * gap, sh = 90 + rows * (H + 28 + gap);
  await htmlShot(`<!doctype html><html><head><meta charset="utf-8"><style>${SHEET_CSS}.g{display:grid;grid-template-columns:repeat(${cols},${W}px);gap:${gap}px}</style></head><body style="padding:${gap}px">
    <h1>${deck.id}: ${deck.title}</h1><p>Each slide at 390 px wide, the width of a phone feed (1 sheet px = 1 CSS px on the phone).</p>
    <div class="g">${deck.slides.map((s) => `<div><div class="lab">${s.n}/${deck.slides.length} ${s.kind}</div><img src="out/${deck.id}-${pad(s.n)}.jpg" style="width:${W}px;height:${H}px"></div>`).join('')}</div></body></html>`,
    path.join(OUT, `${deck.id}-sheet-390.png`), sw, sh);
  // profile grid: Instagram shows the centre 3:4 of a 4:5 post (1012.5 x 1350: 34 px off each side)
  const cw = 1350 * 3 / 4, cx = (1080 - cw) / 2;
  const crop = (w) => { const k = w / cw; return `<div style="position:relative;overflow:hidden;width:${w}px;height:${Math.round(1350 * k)}px;border-radius:2px"><img src="out/${deck.id}-01.jpg" style="position:absolute;border-radius:0;width:${1080 * k}px;left:${-cx * k}px;top:0"></div>`; };
  await htmlShot(`<!doctype html><html><head><meta charset="utf-8"><style>${SHEET_CSS}.r{display:flex;gap:28px;align-items:flex-start}</style></head><body style="padding:24px">
    <h1>${deck.id} cover in the Instagram profile grid</h1><p>The grid shows the centre 3:4 of the 4:5 post (34 px cut each side). Left: the full post with the crop lines. Middle: the 3:4 crop at 390 px. Right: a grid tile at 128 px (a third of a 390 px phone).</p>
    <div class="r"><div><div class="lab">full 4:5, crop dashed</div><div style="position:relative"><img src="out/${deck.id}-01.jpg" style="width:390px"><i style="position:absolute;top:0;bottom:0;left:${cx * 390 / 1080}px;right:${cx * 390 / 1080}px;border-left:2px dashed #FF5A4A;border-right:2px dashed #FF5A4A"></i></div></div>
    <div><div class="lab">3:4 grid crop at 390</div>${crop(390)}</div><div><div class="lab">grid tile at 128</div>${crop(128)}</div></div></body></html>`,
    path.join(OUT, `${deck.id}-grid-3x4.png`), 24 * 2 + 390 + 28 + 390 + 28 + 128);
}

// before / after at 540 wide
fs.copyFileSync(path.join(PROD, BEFORE), path.join(DIR, '.tmp-before.png'));
await htmlShot(`<!doctype html><html><head><meta charset="utf-8"><style>${SHEET_CSS}.r{display:flex;gap:24px}.lab{font-size:24px;margin:0 0 10px}.lab small{font:500 16px 'Mukta';color:#555;margin-left:8px}</style></head><body style="padding:24px">
  <div class="r"><div><div class="lab">BEFORE<small>26 Oct template: Hinglish, retired cast, Devanagari wordmark</small></div><img src=".tmp-before.png" style="width:540px;height:675px"></div>
  <div><div class="lab">AFTER<small>v3: English, IV-AI satellite logo, v3 cast, Ep 01 data</small></div><img src="out/${BEFORE_AFTER.deck}-${pad(BEFORE_AFTER.slide)}.jpg" style="width:540px;height:675px"></div></div></body></html>`,
  path.join(OUT, 'before-after-540.png'), 24 * 3 + 540 * 2, 24 * 2 + 34 + 675);
fs.unlinkSync(path.join(DIR, '.tmp-before.png'));

// determinism: slide 1 of each deck rendered again in a fresh page must match the file byte for byte
console.log('\ndeterminism (slide 1, rendered twice, sha256):');
for (const deck of data.decks) {
  const first = results[deck.id][0].hash, again = (await renderSlide(deck.id, 1, null)).hash;
  const ok = first === again;
  if (!ok) failed = true;
  console.log(`  ${deck.id}-01  ${first}\n         ${again}  ${ok ? 'same' : 'DIFFERENT'}`);
}

await browser.close();
server.close();
const files = fs.readdirSync(OUT).filter((f) => /\.(png|jpg)$/.test(f)).sort();
const bytes = files.reduce((a, f) => a + fs.statSync(path.join(OUT, f)).size, 0);
console.log(`\n${files.length} files in ${rel(OUT)}: ${(bytes / 1048576).toFixed(2)} MB`);
console.log(failed ? 'FAILED: see FAIL lines above' : 'OK: no overflow, nothing outside the safe area or in the footer, no character over text, no Devanagari, deterministic');
process.exit(failed ? 1 : 0);
