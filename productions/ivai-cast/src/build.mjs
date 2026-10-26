// Builds the whole IV-AI channel-2 kit from code: cast (Ishu + IV-AI) poses, 9-mouth layers, blinks, rig, sheets,
// brand (wordmark, lockup, profile picture, banner, watermark, thumbnail template, tokens) and the contact sheet.
// Run (PowerShell, from the repo root):  node productions/ivai-cast/src/build.mjs
// Needs `npm install --prefix productions/ivai-cast/src` (harfbuzzjs + playwright, pinned).
import fs from 'fs';
import path from 'path';
import os from 'os';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';
import { color as C, art as A, motion as M } from './tokens.mjs';
import { finish, svgDoc as docWrap, rng, f1 as f, blurFilter } from './lit.mjs';
import { ISHU, POSES, MOUTHS } from './cast-ishu.mjs';
import { IVAI, FS as IVAI_FS } from './cast-ivai.mjs';
import { CAST, FULL, placeCast, pinMark, wordmark, devLine, at, svgWrap, mapPlane, mapTable, MAP } from './art.mjs';
import { optionsSheet } from './options.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const SRC = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(SRC, '..');
const out = (...p) => path.join(ROOT, ...p);
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'ivai-'));
const write = (file, s) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, s); };
const files = []; // [svgPath, pngPath, w, h, transparent]
const add = (svgPath, svg, pngPath, w, h, transparent) => { write(svgPath, svg); if (pngPath) files.push([svgPath, pngPath, w, h, transparent]); };
const WHO = ['ishu', 'ivai'];
const NAME = { ishu: 'Ishu', ivai: 'IV-AI' };
const VOICE = {
  ishu: { kokoroVoice: 'hm_psi', speed: 1.04, fallback: 'hm_psi at 1.0' },
  ivai: { kokoroVoice: 'hf_beta', speed: 1.0, fallback: 'hf_beta at 0.95', fx: 'ffmpeg: +1.5 semitone shimmer (asetrate) is NOT used; see cast/ivai/CHARACTER.md for the optional light radio chorus' },
};
const bd = (who, pose, opts = {}) => finish(CAST[who].draw(pose, opts));

// ---------- 1. cast: poses, faces, layers, rig ----------
const rig = { board: 1024, mouthLetters: MOUTHS, motion: M, characters: {} };
for (const who of WHO) {
  const c = CAST[who];
  rig.characters[who] = { name: NAME[who], voice: VOICE[who], poses: {},
    pivots: who === 'ishu'
      ? { '.rig-head': 'svgOrigin 512 456 (board): tilt 3 to 5 deg toward IV-AI', '.rig-body': 'svgOrigin 512 966 (feet): breathe scale 1 -> 1.012', '.rig-arm-l / .rig-arm-r': 'shoulders at 388 468 and 636 468 (board)', '.rig-eyes': 'iris moves are baked per pose; for live gaze swap pose' }
      : { '.rig-head': 'svgOrigin 512 400 (board)', '.rig-body': 'svgOrigin 512 930 (floor shadow): hover y +/- 8', '.rig-ring-back / .rig-ring-front': 'svgOrigin 512 400: rotate +/- 4 deg out of phase', '.rig-arm-l / .rig-arm-r': 'shoulders at 316 566 and 708 566', '.rig-hand-r': 'fingertip: orbit a 5 px circle while drawing' } };
  const poseList = who === 'ishu' ? ['talk', 'think', 'surprised', 'point'] : ['talk', 'think', 'surprised', 'point'];
  for (const pose of poseList) {
    const P = c.rig.poses[pose];
    add(out('cast', who, `${pose}.svg`), docWrap(bd(who, pose, { mouth: P.mouth }), { title: `${NAME[who]}, ${pose}` }), out('cast', who, `${pose}.png`), 1024, 1024, true);
    const fb = c.faceBox(pose);
    const fbr = { x: f(fb.x), y: f(fb.y), w: fb.w, h: fb.h };
    add(out('cast', who, `face-${pose}.svg`), docWrap(bd(who, pose, { mouth: P.mouth }), { viewBox: `${fbr.x} ${fbr.y} ${fbr.w} ${fbr.h}`, width: fbr.w * 2, height: fbr.h * 2, title: `${NAME[who]}, face, ${pose}` }),
      out('cast', who, `face-${pose}.png`), fbr.w * 2, fbr.h * 2, true);
    const blinkMarkup = () => (who === 'ivai' ? c.blinkDefs : '') + finish(c.blink(P));
    const layers = { base: docWrap(bd(who, pose, { mouth: null }), { title: `${NAME[who]}, ${pose}, base (no mouth)` }),
      blink: docWrap(`<g transform="${c.blinkTransform(pose)}">${blinkMarkup()}</g>`, { title: `${NAME[who]}, ${pose}, blink` }) };
    for (const m of MOUTHS) layers[`mouth-${m}`] = docWrap(`<g transform="${c.mouthTransform(pose)}">${finish(c.mouth(m))}</g>`, { title: `${NAME[who]}, ${pose}, mouth ${m}` });
    for (const [name, svg] of Object.entries(layers)) add(out('cast', who, 'layers', pose, `${name}.svg`), svg, out('cast', who, 'layers', pose, `${name}.png`), 1024, 1024, true);
    rig.characters[who].poses[pose] = {
      defaultMouth: P.mouth, faceBox: fbr,
      headTransform: c.headTransform(pose), mouthTransform: c.mouthTransform(pose), blinkTransform: c.blinkTransform(pose),
      base: bd(who, pose, { mouth: null }), blink: blinkMarkup(),
      mouths: Object.fromEntries(MOUTHS.map((m) => [m, finish(c.mouth(m))])),
    };
  }
}
// Ishu's clothing variation: site visit (hard hat + hi-vis vest). Same head, so the everyday mouth and blink layers fit it unchanged.
for (const pose of POSES) {
  add(out('cast', 'ishu', 'site', `${pose}.svg`), docWrap(bd('ishu', pose, { mouth: ISHU.rig.poses[pose].mouth, outfit: 'site' }), { title: `Ishu, site visit, ${pose}` }), out('cast', 'ishu', 'site', `${pose}.png`), 1024, 1024, true);
  add(out('cast', 'ishu', 'site', 'layers', pose, 'base.svg'), docWrap(bd('ishu', pose, { mouth: null, outfit: 'site' }), { title: `Ishu, site visit, ${pose}, base` }), out('cast', 'ishu', 'site', 'layers', pose, 'base.png'), 1024, 1024, true);
  rig.characters.ishu.poses[pose].siteBase = bd('ishu', pose, { mouth: null, outfit: 'site' });
}
write(out('cast', 'rig.json'), JSON.stringify(rig));
write(out('cast', 'rig.js'), '// Generated by src/build.mjs. IV-AI cast rig: base art per pose (mouth-less, with empty .rig-mouth-slot and .rig-blink-slot groups),\n' +
  '// mouth shapes X A-H (Rhubarb letters, drawn at the mouth anchor), blink overlays, transforms and voice picks. See cast/README.md.\nwindow.IVAI_RIG = ' + JSON.stringify(rig) + ';\n');

// ---------- 2. IV-AI options sheet (3 options, 1 pick) ----------
const opt = optionsSheet();

// ---------- 3. brand: logos ----------
const TAG = 'नक्शा खोलो, सच देखो।', TAG_LAT = 'Naksha kholo, sach dekho.';
const logos = {};
{
  const pad = 40;
  const wm = wordmark(260);
  logos.wordmark = { W: Math.round(wm.w + pad * 2), H: Math.round(wm.h + pad * 2), inner: at(pad, pad, wm) };
  const wmL = wordmark(260, { ink: C.ink, accent: '#0E9A8F', devColor: '#4A5568' });
  logos['wordmark-on-light'] = { W: logos.wordmark.W, H: logos.wordmark.H, inner: at(pad, pad, wmL) };
  const tg = devLine(TAG, 56, C.mist, 'body');
  const r = (wm.h + 36 + tg.h) * 0.62;
  const W = Math.round(pad + r * 1.7 + 70 + Math.max(wm.w, tg.w) + pad), H = Math.round(pad * 2 + r * 2.1);
  const ty = pad + r * 1.05 - (wm.h + 36 + tg.h) / 2;
  logos['logo-horizontal'] = { W, H, inner: finish(pinMark(pad + r * 0.85, pad + r * 0.62, r * 0.62)) + at(pad + r * 1.7 + 70, ty, wm) + at(pad + r * 1.7 + 74, ty + wm.h + 36, tg) };
  const r2 = 230, W2 = Math.round(Math.max(wm.w, tg.w, r2 * 2) + pad * 2), H2 = Math.round(pad + r2 * 3.1 + 40 + wm.h + 40 + tg.h + pad);
  logos['logo-stacked'] = { W: W2, H: H2, inner: finish(pinMark(W2 / 2, pad + r2, r2)) + at((W2 - wm.w) / 2, pad + r2 * 3.1 + 40, wm) + at((W2 - tg.w) / 2, pad + r2 * 3.1 + 40 + wm.h + 40, tg) };
}
for (const [name, l] of Object.entries(logos)) add(out('brand', 'logo', `${name}.svg`), svgWrap(l.W, l.H, l.inner, `IV-AI ${name.replace(/-/g, ' ')}`), out('brand', 'logo', `${name}.png`), l.W * 2, l.H * 2, true);
// pin mark alone + watermark
add(out('brand', 'logo', 'pin-mark.svg'), svgWrap(520, 760, pinMark(260, 260, 220), 'IV-AI pin mark'), out('brand', 'logo', 'pin-mark.png'), 1040, 1520, true);
add(out('brand', 'youtube-watermark.svg'), svgWrap(150, 150, pinMark(75, 52, 38), 'IV-AI watermark'), out('brand', 'youtube-watermark.png'), 150, 150, true);

// ---------- 4. profile picture (1080; checked at 110 px) ----------
{
  const S = 1080;
  const inner = `<defs><radialGradient id="pfbg" cx="0.5" cy="0.38" r="0.75"><stop offset="0" stop-color="#2B3442"/><stop offset="1" stop-color="${C.ink}"/></radialGradient></defs>` +
    `<rect width="${S}" height="${S}" fill="url(#pfbg)"/><circle cx="540" cy="540" r="486" fill="none" stroke="${C.beam}" stroke-width="10" opacity="0.5"/>` +
    `<circle cx="540" cy="540" r="470" fill="none" stroke="${C.kesar}" stroke-width="26"/>` + pinMark(540, 450, 300) +
    `<ellipse cx="540" cy="1000" rx="170" ry="16" fill="${C.beam}" opacity="0.25" filter="url(#${blurFilter(10)})"/>`;
  add(out('brand', 'profile-picture.svg'), svgWrap(S, S, inner, 'IV-AI profile picture'), out('brand', 'profile-picture.png'), S, S, false);
}

// ---------- 5. YouTube banner 2560 x 1440, text inside the 1546 x 423 safe area ----------
const SAFE = { x: (2560 - 1546) / 2, y: (1440 - 423) / 2, w: 1546, h: 423 };
function backdrop(W, H) {
  const r = rng(5);
  let s = `<rect width="${W}" height="${H}" fill="${C.ink}"/>`;
  // contour lines of a made-up landscape: nested wobbly rings around two hills
  for (const [cx, cy, n, k] of [[420, 330, 9, 1], [2140, 1120, 10, 1.1], [1300, 1340, 7, 0.9]]) {
    for (let i = 1; i <= n; i++) {
      const rr = i * 62 * k, pts = [];
      for (let a = 0; a < 24; a++) { const t = (a / 24) * Math.PI * 2; const w = 1 + Math.sin(t * 3 + i * 0.6) * 0.07 + Math.sin(t * 5 + cx) * 0.04; pts.push([cx + Math.cos(t) * rr * 1.35 * w, cy + Math.sin(t) * rr * w]); }
      s += `<path d="${pts.map((p, j) => (j ? 'L' : 'M') + p.map(f).join(' ')).join(' ')} Z" fill="none" stroke="${C.line}" stroke-width="3" opacity="0.8" stroke-linejoin="round"/>`;
    }
  }
  s += `<path d="M-40,1010 C380,1060 640,930 980,980 S1700,1110 2600,820" fill="none" stroke="${C.beam}" stroke-width="14" opacity="0.55" stroke-linecap="round"/>`;          // a river (decoration)
  s += `<path d="M-40,260 C500,330 920,150 1500,250 S2200,180 2600,360" fill="none" stroke="${C.kesar}" stroke-width="12" stroke-dasharray="40 30" opacity="0.6" stroke-linecap="round"/>`; // a proposed corridor (decoration)
  for (const [x, y] of [[420, 330], [1500, 250], [980, 980], [2140, 1120]]) s += `<circle cx="${x}" cy="${y}" r="16" fill="${C.ink}" stroke="${C.paper}" stroke-width="6"/>`;
  return s;
}
{
  const W = 2560, H = 1440;
  const wm = wordmark(176, { devScale: 0.44 });
  const tg = devLine(TAG, 54, C.mist, 'body');
  const tH = SAFE.h - 6;
  const ish = placeCast('ishu', 'point', 0, 0, tH), iv = placeCast('ivai', 'point', 0, 0, tH * 0.98, { flip: true });
  const blockW = Math.max(wm.w, tg.w), blockH = wm.h + 40 + tg.h;
  const gap = 70, contentW = ish.w + gap + blockW + gap + iv.w;
  const x0 = SAFE.x + (SAFE.w - contentW) / 2, bx = x0 + ish.w + gap, by = SAFE.y + (SAFE.h - blockH) / 2;
  const I2 = placeCast('ishu', 'point', x0, SAFE.y + 3, tH), V2 = placeCast('ivai', 'point', bx + blockW + gap, SAFE.y + (SAFE.h - tH * 0.98) / 2, tH * 0.98, { flip: true });
  const inner = backdrop(W, H) + I2.svg + V2.svg + at(bx + (blockW - wm.w) / 2, by, wm, 'text') + at(bx + (blockW - tg.w) / 2, by + wm.h + 40, tg, 'text');
  add(out('brand', 'youtube-banner.svg'), svgWrap(W, H, inner, 'IV-AI YouTube banner'), out('brand', 'youtube-banner.png'), W, H, false);
  const guide = inner + `<rect x="${SAFE.x}" y="${SAFE.y}" width="${SAFE.w}" height="${SAFE.h}" fill="none" stroke="#FF4D4D" stroke-width="6" stroke-dasharray="24 14"/><rect x="0" y="${SAFE.y}" width="${W}" height="${SAFE.h}" fill="none" stroke="#3DDC84" stroke-width="4" stroke-dasharray="10 10"/>`;
  add(path.join(TMP, 'banner-guide.svg'), svgWrap(W, H, guide, 'guide'), out('brand', 'youtube-banner-safe-area-guide.png'), W, H, false);
}

// ---------- 6. props: the hologram map table ----------
{
  { const t = mapTable(); add(out('brand', 'props', 'map-table.svg'), svgWrap(t.w, t.h, t.svg, 'Hologram map table, sample map'), out('brand', 'props', 'map-table.png'), 2000, 1200, true); }
  { const t = mapTable(); add(out('brand', 'templates', 'visuals', 'map-table.svg'), svgWrap(t.w, t.h, t.svg, 'Hologram map table'), out('brand', 'templates', 'visuals', 'map-table.png'), 1500, 900, true); }
  // IV-AI holding the table: the table in front, IV-AI behind it, both hands of light on the rim
  const hold = `<rect width="1400" height="1000" fill="none"/>` + placeCast('ivai', 'talk', 320, 10, 640, { mouth: 'C' }).svg + `<g transform="translate(100,330) scale(1.2)">${mapTable().svg}</g>`;
  add(out('brand', 'props', 'ivai-with-map-table.svg'), svgWrap(1400, 1000, hold, 'IV-AI with the hologram map table'), out('brand', 'props', 'ivai-with-map-table.png'), 1400, 1000, true);
}
const sizeOf = (p) => { const b = fs.readFileSync(p); return [b.readUInt32BE(16), b.readUInt32BE(20)]; };

// ---------- templates (HTML) ----------
write(out('brand', 'templates', 'thumbnail.html'), fs.readFileSync(path.join(SRC, 'thumbnail.template.html'), 'utf8'));

// ---------- render everything ----------
const browser = await chromium.launch();
const page = await browser.newPage();
const url = (p) => 'file://' + out(p);
const fontCss = `@font-face{font-family:'Hind';src:url('${url('fonts/Hind-Regular.ttf')}');font-weight:400}
@font-face{font-family:'Hind';src:url('${url('fonts/Hind-SemiBold.ttf')}');font-weight:600}
@font-face{font-family:'Hind';src:url('${url('fonts/Hind-Bold.ttf')}');font-weight:700}`;
for (const [svg, png, w, h, transparent] of files) {
  const src = fs.readFileSync(svg, 'utf8').replace(/<svg ([^>]*?)width="[^"]+" height="[^"]+"/, `<svg $1width="${w}" height="${h}"`);
  await page.setViewportSize({ width: w, height: h });
  await page.setContent(`<!doctype html><html><body style="margin:0;background:transparent">${src}</body></html>`);
  await page.screenshot({ path: png, omitBackground: transparent, clip: { x: 0, y: 0, width: w, height: h } });
}
console.log(`rendered ${files.length} SVG exports`);
// options sheet PNG (needs the font)
await page.setViewportSize({ width: opt.W, height: opt.H });
fs.writeFileSync(path.join(TMP, 'options.html'), `<style>${fontCss}</style><body style="margin:0">${opt.svg}</body>`);
await page.goto('file://' + path.join(TMP, 'options.html'));
await page.evaluate(() => Promise.all([document.fonts.load('700 20px Hind'), document.fonts.load('400 20px Hind')])); await page.waitForTimeout(200);
await page.screenshot({ path: out('cast', 'ivai', 'options-sheet.png') });

const report = {};
// banner safe-area check
await page.setViewportSize({ width: 2560, height: 1440 });
await page.setContent(`<!doctype html><html><body style="margin:0">${fs.readFileSync(out('brand', 'youtube-banner.svg'), 'utf8')}</body></html>`);
const boxes = await page.$$eval('g.text', (els) => els.map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round); }));
const figBoxes = await page.$$eval('svg svg', (els) => els.map((e) => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round); }));
const inSafe = ([l, t, r, b]) => l >= SAFE.x && t >= SAFE.y && r <= SAFE.x + SAFE.w && b <= SAFE.y + SAFE.h;
report.bannerText = { boxes, figures: figBoxes, safe: SAFE, textInside: boxes.every(inSafe), figuresInside: figBoxes.every(inSafe) };

// mouth alignment: separate layer lands where the in-head mouth lands; every shape stays inside the face
report.mouths = [];
await page.setViewportSize({ width: 1024, height: 1024 });
for (const who of WHO) for (const pose of POSES) for (const m of MOUTHS) {
  const c = CAST[who];
  const inHead = bd(who, pose, { mouth: m });
  const layer = docWrap(`<g transform="${c.mouthTransform(pose)}">${finish(c.mouth(m))}</g>`);
  await page.setContent(`<!doctype html><body style="margin:0"><div id="a"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">${inHead}</svg></div><div id="b" style="position:absolute;left:0;top:0">${layer}</div></body>`);
  const res = await page.evaluate(() => {
    const slot = document.querySelector('#a .rig-mouth-slot'), a = slot.getBoundingClientRect(), b = document.querySelector('#b svg > g').getBoundingClientRect(), bb = slot.getBBox();
    return { a: [a.x, a.y, a.width, a.height], b: [b.x, b.y, b.width, b.height], local: [bb.x, bb.y, bb.width, bb.height] };
  });
  const diff = Math.max(...res.a.map((v, i) => Math.abs(v - res.b[i])));
  const [lx, ly, lw, lh] = res.local, an = c.rig.mouthAt;
  const corners = [[lx, ly], [lx + lw, ly], [lx, ly + lh], [lx + lw, ly + lh]].map(([x, y]) => [x + an[0], y + an[1]]);
  const inside = who === 'ishu' ? corners.every(([x, y]) => (x / 112) ** 2 + ((y + 175) / 126) ** 2 <= 1)
    : corners.every(([x, y]) => Math.hypot(x * IVAI_FS, y * IVAI_FS) <= 180 * 0.94);
  report.mouths.push({ who, pose, m, layerVsInHeadPx: +diff.toFixed(2), insideFace: inside });
}
report.mouthSummary = { checks: report.mouths.length, maxOffsetPx: Math.max(...report.mouths.map((r) => r.layerVsInHeadPx)), allInsideFace: report.mouths.every((r) => r.insideFace), failing: report.mouths.filter((r) => !r.insideFace).map((r) => `${r.who}/${r.pose}/${r.m}`) };
// blink check: blink layer + base must cover the eyes without a visible patch edge (counted as: patch drawn inside the head)
report.blinkLayers = WHO.flatMap((w) => POSES.map((p) => `${w}/${p}`)).length;

// templates -> PNGs
const shots = [
  ['brand/templates/thumbnail.html', '', 'brand/templates/thumbnail-example-map.png', 1280, 720, '#thumb'],
  ['brand/templates/thumbnail.html', '?l1=नक्शे पर&l2=सच क्या है?&lang=hi&ishu=think&ivai=talk', 'brand/templates/thumbnail-example-hindi.png', 1280, 720, '#thumb'],
];
for (const [html, q, png, w, h, sel] of shots) {
  await page.setViewportSize({ width: w, height: h });
  await page.goto('file://' + out(html) + q);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => document.body.dataset.ready === '1');
  await page.waitForTimeout(250);
  await (await page.$(sel)).screenshot({ path: out(png) });
}
await page.setViewportSize({ width: 400, height: 200 });
await page.setContent(`<body style="margin:0;background:#fff"><img src="${url('brand/templates/thumbnail-example-map.png')}" style="width:168px;height:94px"></body>`);
await page.waitForTimeout(120);
await page.screenshot({ path: out('brand', 'templates', 'thumbnail-example-at-168px.png'), clip: { x: 0, y: 0, width: 168, height: 94 } });
// profile at 110 px (circle crop) and 48
await page.setContent(`<body style="margin:0;background:${C.ink}"><img src="${url('brand/profile-picture.png')}" style="width:110px;height:110px;border-radius:50%"><img src="${url('brand/profile-picture.png')}" style="width:48px;height:48px;border-radius:50%;margin-left:12px"></body>`);
await page.waitForTimeout(120);
await page.screenshot({ path: out('brand', 'profile-picture-at-110px.png'), clip: { x: 0, y: 0, width: 180, height: 110 } });

// sheets
async function shoot(html, png, width) {
  const file = path.join(TMP, path.basename(png) + '.html');
  fs.writeFileSync(file, `<!doctype html><html><head><meta charset="utf-8"><style>${fontCss}
  body{margin:0;padding:48px;width:${width - 96}px;background:${C.ink};color:${C.paper};font-family:Hind;font-weight:400}
  h1{font-weight:700;font-size:64px;margin:0 0 6px} h1 b{color:${C.beam}} h2{font-weight:700;font-size:26px;color:${C.kesar};margin:36px 0 12px;letter-spacing:.04em}
  .row{display:flex;flex-wrap:wrap;gap:18px;align-items:flex-end} figure{margin:0} figcaption{font-size:16px;color:${C.mist};margin-top:6px}
  .light img{background:${C.paper}} .chk img{background:repeating-conic-gradient(#232a36 0 25%,#171B23 0 50%) 0 0/24px 24px}
  p{font-size:20px;line-height:1.4;color:${C.mist};max-width:1500px;margin:6px 0} p b{color:${C.paper}}
  </style></head><body>${html}</body></html>`);
  await page.setViewportSize({ width, height: 900 });
  await page.goto('file://' + file);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(350);
  await page.screenshot({ path: png, fullPage: true });
}
const fig = (src, h, cap, style = '') => `<figure><img src="${url(src)}" style="height:${h}px;${style}"><figcaption>${cap}</figcaption></figure>`;
function crop(src, box, h, cap) {
  const s = h / box.h;
  return `<figure><div style="width:${f(box.w * s)}px;height:${h}px;overflow:hidden;position:relative;background:${C.slate};border-radius:12px">` +
    (Array.isArray(src) ? src : [src]).map((p) => `<img src="${url(p)}" style="position:absolute;width:${f(1024 * s)}px;left:${f(-box.x * s)}px;top:${f(-box.y * s)}px">`).join('') + `</div>${cap ? `<figcaption>${cap}</figcaption>` : ''}</figure>`;
}
const LETTER_NOTE = { X: 'rest', A: 'M B P', B: 'teeth: K S T EE', C: 'open: EH AE', D: 'wide: AA', E: 'round: AO ER', F: 'pucker: OO W', G: 'F V', H: 'L' };
const BLURB = { ishu: 'The curious one with the cheeky eyebrow. Asks what the viewer would ask, then gets it wrong in an interesting way.', ivai: 'The AI who knows, draws every map and diagram in light, and always says whether a thing is built or only proposed.' };
for (const who of WHO) {
  const c = CAST[who], talkBox = c.faceBox('talk');
  const base = (p) => `cast/${who}/layers/${p}/base.png`;
  const html = `<h1>${NAME[who]} <b>${who === 'ishu' ? 'ईशु' : 'आईवी-एआई'}</b></h1><p>${BLURB[who]} Voice: Kokoro <b>${VOICE[who].kokoroVoice}</b> at ${VOICE[who].speed}. Sheet: cast/${who}/CHARACTER.md</p>` +
    `<h2>POSES (talk, think, surprised, point)</h2><div class="row">${POSES.map((p) => fig(`cast/${who}/${p}.png`, 460, p)).join('')}</div>` +
    (who === 'ishu' ? `<h2>CLOTHING VARIATION: SITE VISIT (hard hat + hi-vis vest, same head, same mouth layers)</h2><div class="row">${POSES.map((p) => fig(`cast/ishu/site/${p}.png`, 360, `site, ${p}`)).join('')}</div>` : '') +
    `<h2>MOUTH SET (Rhubarb letters, on the talk pose) + BLINK</h2><div class="row">${MOUTHS.map((m) => crop([base('talk'), `cast/${who}/layers/talk/mouth-${m}.png`], talkBox, 210, `${m}: ${LETTER_NOTE[m]}`)).join('')}${crop([base('talk'), `cast/${who}/layers/talk/mouth-X.png`, `cast/${who}/layers/talk/blink.png`], talkBox, 210, 'blink')}</div>` +
    `<h2>SMALL-SIZE TEST (110, 64 and 40 px tall; face at 40 px) and on light paper</h2><div class="row">${fig(`cast/${who}/talk.png`, 110, '110 px')}${fig(`cast/${who}/talk.png`, 64, '64 px')}${fig(`cast/${who}/face-talk.png`, 40, '40 px face')}<span class="light">${fig(`cast/${who}/talk.png`, 300, 'on paper')}</span></div>`;
  await shoot(html, out('cast', who, 'sheet.png'), 2000);
}
{ // mouth alignment sheet
  let html = `<h1>Mouth alignment <b>check</b></h1><p>Every tile is the pose's base PNG with the separate mouth PNG laid on top, exactly how an editor stacks the layers. Rows: character and pose. Columns: X A B C D E F G H.</p>`;
  for (const who of WHO) for (const pose of POSES) {
    const box = CAST[who].faceBox(pose);
    html += `<h2>${NAME[who].toUpperCase()} · ${pose}</h2><div class="row">${MOUTHS.map((m) => crop([`cast/${who}/layers/${pose}/base.png`, `cast/${who}/layers/${pose}/mouth-${m}.png`], box, 150, m)).join('')}</div>`;
  }
  await shoot(html, out('cast', 'mouth-alignment-sheet.png'), 1800);
}
{ // pair sheet: the two together with the table
  const pair = `<rect width="2000" height="1100" fill="${C.ink}"/>` + placeCast('ishu', 'talk', 130, 70, 900).svg + placeCast('ivai', 'point', 1060, 170, 760, { flip: true }).svg + `<g transform="translate(230,520) scale(1.5)">${mapTable().svg}</g>`;
  add(out('cast', 'pair-sketch.svg'), svgWrap(2000, 1100, pair, 'Ishu and IV-AI at the hologram map table'), out('cast', 'pair-sketch.png'), 2000, 1100, false);
  const src = fs.readFileSync(out('cast', 'pair-sketch.svg'), 'utf8').replace(/<svg ([^>]*?)width="[^"]+" height="[^"]+"/, '<svg $1width="2000" height="1100"');
  await page.setViewportSize({ width: 2000, height: 1100 });
  await page.setContent(`<body style="margin:0">${src}</body>`);
  await page.screenshot({ path: out('cast', 'pair-sketch.png') });
}
// contact sheet
{
  const sw = Object.entries(C).map(([k, v]) => `<div style="width:150px;font-size:16px"><i style="display:block;height:64px;border-radius:12px;background:${v};border:2px solid ${C.line}"></i>${k} ${v}</div>`).join('');
  const html = `<h1>IV-AI <b>आईवी-एआई</b> cast + brand kit</h1><div class="row">${sw}</div>` +
    `<h2>IV-AI: THREE OPTIONS, A PICKED</h2><div class="row">${fig('cast/ivai/options-sheet.png', 520, 'cast/ivai/options-sheet.png')}</div>` +
    `<h2>CAST: ISHU + IV-AI (all poses)</h2><div class="row">${WHO.flatMap((w) => POSES.map((p) => fig(`cast/${w}/${p}.png`, 300, `${NAME[w]} ${p}`))).join('')}${fig('cast/ishu/site/talk.png', 300, 'Ishu site visit')}</div>` +
    `<h2>TOGETHER AT THE TABLE</h2><div class="row">${fig('cast/pair-sketch.png', 520, 'pair sketch')}${fig('brand/props/ivai-with-map-table.png', 520, 'IV-AI with the map table')}</div>` +
    `<h2>LOGO</h2><div class="row chk">${fig('brand/logo/logo-horizontal.png', 200, 'logo-horizontal')}${fig('brand/logo/wordmark.png', 200, 'wordmark')}${fig('brand/logo/logo-stacked.png', 380, 'logo-stacked')}${fig('brand/logo/pin-mark.png', 260, 'pin mark')}</div><div class="row light">${fig('brand/logo/wordmark-on-light.png', 160, 'wordmark-on-light')}</div>` +
    `<h2>PROFILE PICTURE (1080, 110 px circle, 48 px) + WATERMARK 150</h2><div class="row">${fig('brand/profile-picture.png', 360, '1080')}${fig('brand/profile-picture.png', 110, '110 px circle', 'border-radius:50%')}${fig('brand/profile-picture.png', 48, '48 px', 'border-radius:50%')}${fig('brand/youtube-watermark.png', 150, 'watermark 150', 'background:#2a3140')}</div>` +
    `<h2>YOUTUBE BANNER (and safe-area guide)</h2><div class="row">${fig('brand/youtube-banner.png', 400, 'banner')}${fig('brand/youtube-banner-safe-area-guide.png', 400, 'safe area: red = 1546 x 423')}</div>` +
    `<h2>THUMBNAIL TEMPLATE (Hinglish, Hindi, at 168 x 94)</h2><div class="row">${fig('brand/templates/thumbnail-example-map.png', 340, 'Hinglish')}${fig('brand/templates/thumbnail-example-hindi.png', 340, 'Hindi')}${fig('brand/templates/thumbnail-example-at-168px.png', 94, '168 x 94')}</div>` +
    `<h2>STYLE FRAME (15 s): stills</h2><div class="row" id="sf">${fs.existsSync(out('style-frame', 'stills', 'frame-02.0s.png')) ? ['02.0', '07.0', '13.6'].map((t) => fig(`style-frame/stills/frame-${t}s.png`, 300, `${t} s`)).join('') : '<p>(render the style frame, then rebuild)</p>'}</div>`;
  await shoot(html, out('contact-sheet.png'), 2400);
}
await browser.close();

// size check + contrast
const expect = {
  'brand/profile-picture.png': [1080, 1080], 'brand/youtube-banner.png': [2560, 1440], 'brand/youtube-watermark.png': [150, 150],
  'brand/templates/thumbnail-example-map.png': [1280, 720], 'brand/templates/thumbnail-example-hindi.png': [1280, 720],
  ...Object.fromEntries(WHO.flatMap((w) => POSES.map((p) => [`cast/${w}/${p}.png`, [1024, 1024]]))),
  ...Object.fromEntries(POSES.map((p) => [`cast/ishu/site/${p}.png`, [1024, 1024]])),
  ...Object.fromEntries(WHO.flatMap((w) => POSES.flatMap((p) => ['base', 'blink', ...MOUTHS.map((m) => 'mouth-' + m)].map((l) => [`cast/${w}/layers/${p}/${l}.png`, [1024, 1024]])))),
};
report.sizes = Object.entries(expect).map(([p, [w, h]]) => { const [aw, ah] = sizeOf(out(p)); return { p, ok: aw === w && ah === h, got: `${aw}x${ah}` }; });
report.sizeSummary = { checked: report.sizes.length, allOk: report.sizes.every((s) => s.ok), bad: report.sizes.filter((s) => !s.ok) };
const lum = (hex) => { const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return +((x + 0.05) / (y + 0.05)).toFixed(2); };
report.contrast = [['paper', 'ink'], ['mist', 'ink'], ['beam', 'ink'], ['kesar', 'ink'], ['paper', 'slate'], ['mist', 'slate'], ['beam', 'slate'], ['kesar', 'slate'], ['ink', 'beam'], ['ink', 'kesar'], ['ink', 'paper'], ['beam', 'paper'], ['kesar', 'paper']]
  .map(([fg, bg]) => ({ fg, bg, ratio: ratio(C[fg], C[bg]), aaBody: ratio(C[fg], C[bg]) >= 4.5, aaLarge: ratio(C[fg], C[bg]) >= 3 }));
write(out('brand', 'tokens.json'), JSON.stringify({ color: C, art: A, motion: M, contrast: report.contrast }, null, 2) + '\n');
write(out('build-report.json'), JSON.stringify(report, null, 2) + '\n');
console.log('banner text inside safe area:', report.bannerText.textInside, '| figures inside:', report.bannerText.figuresInside);
console.log('mouth checks:', JSON.stringify(report.mouthSummary));
console.log('sizes:', report.sizeSummary.checked, 'checked, all ok:', report.sizeSummary.allOk, JSON.stringify(report.sizeSummary.bad));
console.log('contrast:', report.contrast.map((c) => `${c.fg}/${c.bg} ${c.ratio}`).join(', '));
fs.rmSync(TMP, { recursive: true, force: true });
