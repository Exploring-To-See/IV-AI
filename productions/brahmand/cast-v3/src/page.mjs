// IV-AI Brahmand channel page design (English only). 27 Oct, later: the logo is the IV-AI satellite (Ishan); Ishu stays
// the v3 3D toy (Ishan rejected the anime v4: "change back to what it was"). Earlier: the cast-v2 page kit renamed to "IV-AI Brahmand" (Ishan,
// 27 Oct 2026: every channel is "IV-AI <name>") and re-shot with the new 3D-toy Ishu modelled on his photos.
// Mark, wordmark, lockups, profile picture, YouTube banner, watermark, thumbnails, reel covers, Instagram grid,
// caption style frame, and static mocks of the YouTube channel page and the Instagram profile.
import fs from 'fs';
import path from 'path';
import { write, htmlToPng, svgToPng, FONTS_CSS } from '../../cast-v2/src/util.mjs';
import { out, shot as shot3d } from './lib.mjs';
import { textPath } from '../../brand/src/text.mjs';

const C = { night: '#0B1026', abyss: '#060915', panel: '#161D44', line: '#2A3366', starlight: '#F5F0E6', mist: '#A9B1D6', marigold: '#FFB547', deep: '#E8912A' };
const P = (...p) => out('page', ...p);
const rel = (p) => '/cast-v3/' + path.relative(out(), p).split(path.sep).join('/');
const f2 = (n) => (Math.round(n * 100) / 100).toString();
export const TAGLINE = 'THE UNIVERSE, TOLD AS A STORY';

// ---------- the mark: a marigold ringed planet on an orbit, with one star ----------
let mk = 0;
export function markSVG(cx, cy, R, { orbit = true, star = true, ink = C.starlight, ringCol = C.starlight } = {}) {
  const id = `m${++mk}`;
  const r = R * 0.5, tilt = -22;
  const rx = r * 1.78, ry = r * 0.5;
  let s = `<defs>
    <radialGradient id="${id}p" cx="0.36" cy="0.32" r="0.78"><stop offset="0" stop-color="#FFE3A3"/><stop offset="0.45" stop-color="${C.marigold}"/><stop offset="1" stop-color="#B8641E"/></radialGradient>
    <clipPath id="${id}f"><rect x="${f2(cx - R * 2)}" y="${f2(cy)}" width="${f2(R * 4)}" height="${f2(R * 2)}" transform="rotate(${tilt} ${cx} ${cy})"/></clipPath>
    <clipPath id="${id}b"><rect x="${f2(cx - R * 2)}" y="${f2(cy - R * 2)}" width="${f2(R * 4)}" height="${f2(R * 2)}" transform="rotate(${tilt} ${cx} ${cy})"/></clipPath>
  </defs>`;
  if (orbit) s += `<circle cx="${cx}" cy="${cy}" r="${f2(R * 0.96)}" fill="none" stroke="${C.mist}" stroke-opacity="0.55" stroke-width="${f2(R * 0.035)}"/>`;
  const ring = (clip) => `<g clip-path="url(#${id}${clip})"><ellipse cx="${cx}" cy="${cy}" rx="${f2(rx)}" ry="${f2(ry)}" transform="rotate(${tilt} ${cx} ${cy})" fill="none" stroke="${ringCol}" stroke-width="${f2(r * 0.16)}"/></g>`;
  s += ring('b');
  s += `<circle cx="${cx}" cy="${cy}" r="${f2(r)}" fill="url(#${id}p)"/>`;
  s += `<path d="M${f2(cx - r * 0.98)} ${f2(cy + r * 0.12)} A${f2(r)} ${f2(r)} 0 0 0 ${f2(cx + r * 0.6)} ${f2(cy + r * 0.8)}" fill="none" stroke="#8A4512" stroke-opacity="0.35" stroke-width="${f2(r * 0.12)}"/>`;
  s += ring('f');
  if (star) {
    const sx = cx + R * 0.96 * Math.cos(-0.72), sy = cy + R * 0.96 * Math.sin(-0.72), k = R * 0.09;
    s += `<path d="M${f2(sx)} ${f2(sy - k)} Q${f2(sx + k * 0.16)} ${f2(sy - k * 0.16)} ${f2(sx + k)} ${f2(sy)} Q${f2(sx + k * 0.16)} ${f2(sy + k * 0.16)} ${f2(sx)} ${f2(sy + k)} Q${f2(sx - k * 0.16)} ${f2(sy + k * 0.16)} ${f2(sx - k)} ${f2(sy)} Q${f2(sx - k * 0.16)} ${f2(sy - k * 0.16)} ${f2(sx)} ${f2(sy - k)} Z" fill="${ink}"/>`;
  }
  return s;
}
/** outlined text at baseline origin; returns {svg, w, h, x1, y1} */
function txt(str, size, fill, family = 'displayWide', tracking = 0) {
  const p = textPath(str, { family, size, tracking: tracking * size });
  return { svg: `<path d="${p.d}" fill="${fill}"/>`, w: p.x2 - p.x1, h: p.y2 - p.y1, x1: p.x1, y1: p.y1, y2: p.y2, adv: p.width };
}
function placeText(t, x, y) { return `<g transform="translate(${f2(x - t.x1)} ${f2(y - t.y1)})">${t.svg}</g>`; }
/** the wordmark: IV-AI (the family name, marigold) over BRAHMAND; ink box from (0,0); returns {svg, w, h} */
export function wordmark(size, ink = C.starlight, fam = C.marigold) {
  const a = txt('IV-AI', size * 0.42, fam, 'displayWide', 0.32), b = txt('BRAHMAND', size, ink, 'displayWide', 0.06), gap = size * 0.16;
  return { svg: placeText(a, 2, 0) + placeText(b, 0, a.h + gap), w: Math.max(a.w, b.w), h: a.h + gap + b.h };
}
export function lockupH(height, { ink = C.starlight, sub = C.mist, tagline = true } = {}) {
  const R = height / 2, wm = wordmark(height * 0.52, ink);
  const tg = txt(TAGLINE, height * 0.13, sub, 'bodySemi', 0.16);
  const x0 = height * 1.12;
  const totalH = wm.h + (tagline ? tg.h + height * 0.12 : 0);
  const y0 = R - totalH / 2;
  let s = logoSVG(R, R, R) + `<g transform="translate(${f2(x0)} ${f2(y0)})">${wm.svg}</g>`;
  if (tagline) s += placeText(tg, x0 + 4, y0 + wm.h + height * 0.12);
  return { svg: s, w: x0 + Math.max(wm.w, tagline ? tg.w : 0), h: height };
}
export function lockupV(width, { ink = C.starlight, sub = C.mist } = {}) {
  const wm = wordmark(width * 0.17, ink), R = width * 0.22;
  const tg = txt(TAGLINE, width * 0.04, sub, 'bodySemi', 0.16);
  const W = Math.max(wm.w, tg.w, R * 2);
  let s = logoSVG(W / 2, R, R);
  s += `<g transform="translate(${f2((W - wm.w) / 2)} ${f2(R * 2 + width * 0.06)})">${wm.svg}</g>`;
  s += placeText(tg, (W - tg.w) / 2, R * 2 + width * 0.06 + wm.h + width * 0.045);
  return { svg: s, w: W, h: R * 2 + width * 0.06 + wm.h + width * 0.045 + tg.h };
}
/** the logo (IV-AI satellite) as an embedded image once rendered; the old planet mark before that */
let LOGO = null;
export function logoSVG(cx, cy, R) { return LOGO ? `<image href="${LOGO}" x="${f2(cx - R)}" y="${f2(cy - R)}" width="${f2(2 * R)}" height="${f2(2 * R)}"/>` : markSVG(cx, cy, R); }
const svgDoc = (w, h, inner, bg) => `<svg xmlns="http://www.w3.org/2000/svg" width="${Math.ceil(w)}" height="${Math.ceil(h)}" viewBox="0 0 ${f2(w)} ${f2(h)}">${bg ? `<rect width="100%" height="100%" fill="${bg}"/>` : ''}${inner}</svg>`;
function stars(w, h, n, seed = 3, maxR = 2.2) {
  let a = seed; const r = () => { a = (a * 16807) % 2147483647; return a / 2147483647; };
  let s = ''; for (let i = 0; i < n; i++) s += `<circle cx="${f2(r() * w)}" cy="${f2(r() * h)}" r="${f2(0.4 + Math.pow(r(), 4) * maxR)}" fill="${r() < 0.85 ? C.starlight : '#FFD9A0'}" opacity="${f2(0.25 + r() * 0.7)}"/>`;
  return s;
}

const CSS = `${FONTS_CSS}
html,body{margin:0;background:transparent} *{box-sizing:border-box}
.disp{font-family:'Anek',sans-serif;font-weight:800;font-stretch:112%;letter-spacing:.01em}
.out{-webkit-text-stroke:var(--st,16px) ${C.abyss};paint-order:stroke fill}
.key{color:${C.marigold}}
.chip{display:inline-block;font:800 26px/1 'Mukta';letter-spacing:.08em;color:${C.night};background:${C.marigold};border-radius:999px;padding:12px 20px}
.pill{display:inline-block;font:800 22px/1 'Mukta';letter-spacing:.1em;color:${C.starlight};background:rgba(11,16,38,.82);border:2px solid ${C.line};border-radius:999px;padding:10px 18px}
`;
const html = (body, extra = '') => `<!doctype html><html><head><meta charset="utf-8"><style>${CSS}${extra}</style></head><body>${body}</body></html>`;

// ---------- 3D assets used by the page designs (transparent renders, cached) ----------
async function assets(report) {
  const A = (...p) => P('assets', ...p);
  const t = {};
  const HEAD = { c: 0.85, H: 0.28 }; // Ishu v3 head centre and a framing height matching the cast-v2 busts
  const bust = (expr, file, { yaw = -0.3, pose = 'stand', w = 900, h = 900, frac = 0.36 } = {}) => {
    const vis = HEAD.H / frac, dist = vis / (2 * Math.tan(15 * Math.PI / 180));
    const cy = HEAD.c - HEAD.H * 0.55;
    return shot3d({ light: 'studio', bg: 'none', cam: [0, cy, dist], target: [0, cy, 0], fov: 30, w, h, ishu: { pose, expr, yaw } }, A(file));
  };
  t.ishuSurprised = (await bust('surprised', 'ishu-surprised.png', { pose: 'shrug', yaw: -0.2 })).ms;
  await bust('talk', 'ishu-talk.png', { pose: 'present', yaw: -0.35 });
  await bust('think', 'ishu-think.png', { pose: 'think', yaw: -0.3 });
  await bust('smile', 'ishu-gesture.png', { pose: 'wave', yaw: -0.4 });
  await bust('talk', 'ishu-talk-right.png', { pose: 'present', yaw: 0.4 });
  await bust('smile', 'ishu-smile.png', { pose: 'stand', yaw: -0.25 });
  const iv = (expr, file, ry, extra = {}) => shot3d({ light: 'space', bg: 'none', cam: [0.05, 0.03, 1.55], target: [0.05, 0.03, 0], fov: 30, w: 900, h: 900, ivai: { pos: [0, 0, 0], ry, expr, scale: 0.36, ...extra } }, A(file));
  await shot3d({ light: 'space', bg: 'none', cam: [0.02, 0.05, 1.8], target: [0.02, 0.035, 0], fov: 30, w: 1024, h: 1024, ivai: { pos: [0, 0, 0], ry: 0.42, rx: 0.05, rz: 0.06, expr: 'rest', face: { eyes: 'happy', mouth: 'smile' }, scale: 0.36 } }, A('ivai-logo-render.png'));
  await iv('point', 'ivai-point.png', 0.45);
  await iv('surprised', 'ivai-surprised.png', 0.3);
  await iv('talk', 'ivai-talk.png', -0.35, { rz: -0.05 });
  await iv('present', 'ivai-present.png', 0.5);
  // backgrounds
  t.banner = (await shot3d({ light: 'space', saturn: true, saturnPos: [-2.75, 0.25, -6.6], saturnScale: 0.8, cam: [0, 0, 0], target: [0.05, 0.02, -1], fov: 34, w: 2560, h: 1440, skyGain: 0.85 }, A('bg-banner.png'))).ms;
  await shot3d({ light: 'space', saturn: true, saturnPos: [0.55, 1.45, -6.6], saturnScale: 0.8, cam: [0, 0, 0], target: [0, 0.2, -1], fov: 40, w: 1080, h: 1920, skyGain: 0.9 }, A('bg-portrait-saturn.png'));
  await shot3d({ light: 'space', cam: [0, 0, 0], target: [-0.6, -0.5, -0.6], fov: 40, w: 1080, h: 1920, skyGain: 1.0 }, A('bg-portrait-milkyway.png'));
  await shot3d({ light: 'space', cam: [0, 0, 0], target: [0.7, 0.5, 0.4], fov: 40, w: 1080, h: 1920, skyGain: 1.0 }, A('bg-portrait-deep.png'));
  await shot3d({ light: 'space', saturn: true, saturnPos: [1.15, 0.25, -6.4], cam: [0, 0, 0], target: [0.12, 0.03, -1], fov: 32, w: 1280, h: 720 }, A('bg-thumb-saturn.png'));
  fs.copyFileSync(out('..', 'style-frame', 'stills', 'black-hole-3.0s-half-res.png'), A('black-hole-plate.png'));
  report.pageAssetMs = t;
}

// ---------- thumbnail template (URL-editable) ----------
const THUMB_TEMPLATE = () => html(`
<div id="t"><img id="bg" alt=""><div id="vig"></div>
  <div id="txt"><div class="disp out l1" id="l1"></div><div class="disp out l2 key" id="l2"></div><div id="chipw"><span class="chip" id="chip"></span></div></div>
  <img id="ishu" alt=""><img id="ivai" alt="">
  <span class="pill" id="hindi">HINDI</span>
</div>
<script>
const q = new URLSearchParams(location.search);
const $ = (i) => document.getElementById(i);
$('l1').textContent = q.get('l1') || 'TIME TRAVEL:'; $('l2').textContent = q.get('l2') || 'REAL?';
const chip = q.get('chip'); if (chip) $('chip').textContent = chip; else $('chipw').remove();
$('bg').src = q.get('bg') || '../assets/black-hole-plate.png';
if (q.get('zoom')) $('bg').style.setProperty('--z', q.get('zoom'));
$('ishu').src = q.get('ishu') || '../assets/ishu-surprised.png';
$('ivai').src = q.get('ivai') || '../assets/ivai-point.png';
if (q.get('noivai')) $('ivai').remove();
if (q.get('mirror')) $('ishu').style.transform = 'scaleX(-1)';
// shrink the big words until they fit their box
for (const id of ['l1', 'l2']) { const e = $(id); let s = 150; e.style.fontSize = s + 'px'; while (e.scrollWidth > 700 && s > 60) { s -= 4; e.style.fontSize = s + 'px'; } }
document.title = 'ready';
</script>`, `
#t{position:relative;width:1280px;height:720px;overflow:hidden;background:${C.night}}
#bg{position:absolute;left:0;top:0;width:100%;height:100%;object-fit:cover;transform-origin:60% 30%;transform:scale(var(--z,1))}
#vig{position:absolute;inset:0;background:linear-gradient(90deg,rgba(6,9,21,.88) 0,rgba(6,9,21,.55) 42%,rgba(6,9,21,0) 70%)}
#txt{position:absolute;left:56px;top:70px;width:720px}
.l1,.l2{font-size:150px;line-height:.92;color:${C.starlight};white-space:nowrap;width:max-content;--st:18px}
.l2{margin-top:6px}
#chipw{margin-top:22px}
#ishu{position:absolute;left:330px;bottom:-40px;width:520px;filter:drop-shadow(0 10px 30px rgba(0,0,0,.6))}
#ivai{position:absolute;right:200px;top:300px;width:330px;filter:drop-shadow(0 0 30px rgba(127,227,255,.25))}
#hindi{position:absolute;left:56px;bottom:40px}
`);

// ---------- reel cover template (1080 x 1920, text inside the 4:5 crop) ----------
const COVER_TEMPLATE = () => html(`
<div id="c"><img id="bg" alt=""><div id="shade"></div>
  <div id="top"><span class="pill" id="series"></span><span class="pill" id="part"></span></div>
  <div id="txt" class="disp out"></div>
  <img id="ishu" alt=""><img id="ivai" alt="">
  <div id="brand"></div>
  <div id="guide"><div class="g45"><span>4:5 feed crop (1080 x 1350)</span></div><div class="g34"><span>3:4 profile grid crop (1080 x 1440)</span></div><div class="safe"><span>text safe</span></div></div>
</div>
<script>
const q = new URLSearchParams(location.search);
const $ = (i) => document.getElementById(i);
$('series').textContent = q.get('series') || 'TIME TRAVEL';
$('part').textContent = q.get('part') || 'PART 1 / 7';
const words = (q.get('text') || 'The party nobody came to').toUpperCase();
const key = (q.get('key') || '').toUpperCase();
$('txt').innerHTML = key && words.includes(key) ? words.replace(key, '<span class="key">' + key + '</span>') : words;
$('bg').src = q.get('bg') || '../assets/bg-portrait-saturn.png';
$('ishu').src = q.get('ishu') || '../assets/ishu-surprised.png';
$('ivai').src = q.get('ivai') || '../assets/ivai-point.png';
if (q.get('noishu')) $('ishu').remove(); if (q.get('noivai')) $('ivai').remove();
if (!q.get('guide')) $('guide').remove();
if (q.get('flip')) document.getElementById('c').classList.add('flip');
let s = 132; const t = $('txt'); t.style.fontSize = s + 'px'; while (t.scrollHeight > 470 && s > 70) { s -= 4; t.style.fontSize = s + 'px'; }
document.title = 'ready';
</script>`, `
#c{position:relative;width:1080px;height:1920px;overflow:hidden;background:${C.night}}
#bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
#shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,9,21,.15) 0,rgba(6,9,21,.55) 30%,rgba(6,9,21,.15) 55%,rgba(6,9,21,.7) 100%)}
#top{position:absolute;left:72px;right:72px;top:330px;display:flex;justify-content:space-between}
#txt{position:absolute;left:72px;right:72px;top:420px;font-size:132px;line-height:.98;color:${C.starlight};--st:18px;text-align:left}
#ishu{position:absolute;left:-40px;bottom:180px;width:760px;transform:scaleX(-1);filter:drop-shadow(0 10px 30px rgba(0,0,0,.6))}
#ivai{position:absolute;right:-30px;top:920px;width:520px;filter:drop-shadow(0 0 30px rgba(127,227,255,.2))}
#c.flip #ishu{left:auto;right:-60px;transform:none} #c.flip #ivai{right:auto;left:-10px;top:860px}
#brand{position:absolute;left:0;right:0;bottom:300px;height:0}
#guide .g45{position:absolute;left:0;right:0;top:285px;height:1350px;border-top:6px dashed #FF5A4A;border-bottom:6px dashed #FF5A4A}
#guide .g34{position:absolute;left:0;right:0;top:240px;height:1440px;border-top:4px dashed #7FE3FF;border-bottom:4px dashed #7FE3FF}
#guide .safe{position:absolute;left:72px;right:72px;top:330px;height:1210px;border:3px solid rgba(255,255,255,.5)}
#guide span{position:absolute;right:12px;top:8px;font:800 24px 'Mukta';color:#fff;background:rgba(0,0,0,.6);padding:4px 10px}
#guide .g34 span{top:auto;bottom:-44px;right:auto;left:12px}
#guide .safe span{left:auto;right:12px;top:auto;bottom:8px}
`);

async function shotPage(file, rel0, w, h, query) {
  const { getBrowser, serve } = await import('../../cast-v2/src/util.mjs');
  const b = await getBrowser(); const base = await serve();
  const pg = await b.newPage({ viewport: { width: w, height: h } });
  await pg.goto(`${base}${rel0}?${new URLSearchParams(query)}`);
  await pg.waitForFunction(() => document.title === 'ready'); await pg.evaluate(() => document.fonts.ready);
  await pg.waitForFunction(() => Array.from(document.images).every((i) => i.complete));
  fs.mkdirSync(path.dirname(file), { recursive: true });
  await pg.screenshot({ path: file, clip: { x: 0, y: 0, width: w, height: h } }); await pg.close();
}

export const COVERS = [ // week 1 cover texts from scripts/ep01-parts/POSTING.md, newest first in the grid
  { part: 'PART 7 / 7', text: 'Every star is old light', key: 'old light', bg: '../assets/bg-portrait-milkyway.png', ishu: '../assets/ishu-think.png', ivai: '../assets/ivai-talk.png' },
  { flip: 1, part: 'PART 6 / 7', text: 'A ticket to the future', key: 'future', bg: '../assets/bg-portrait-deep.png', ishu: '../assets/ishu-surprised.png', ivai: '../assets/ivai-present.png' },
  { part: 'PART 5 / 7', text: 'Your phone runs on Einstein', key: 'Einstein', bg: '../assets/bg-portrait-saturn.png', ishu: '../assets/ishu-surprised.png', ivai: '../assets/ivai-point.png' },
  { flip: 1, part: 'PART 4 / 7', text: 'Your head ages faster', key: 'faster', bg: '../assets/bg-portrait-milkyway.png', ishu: '../assets/ishu-think.png', ivai: '../assets/ivai-surprised.png' },
  { part: 'PART 3 / 7', text: 'Clocks that flew and changed', key: 'changed', bg: '../assets/bg-portrait-deep.png', ishu: '../assets/ishu-talk.png', ivai: '../assets/ivai-point.png' },
  { flip: 1, part: 'PART 2 / 7', text: 'Why moving clocks run slow', key: 'slow', bg: '../assets/bg-portrait-saturn.png', ishu: '../assets/ishu-think.png', ivai: '../assets/ivai-talk.png' },
  { part: 'PART 1 / 7', text: 'The party nobody came to', key: 'nobody', bg: '../assets/bg-portrait-milkyway.png', ishu: '../assets/ishu-surprised.png', ivai: '../assets/ivai-surprised.png' },
  { series: 'MEET THE CAST', part: 'HELLO', text: 'Meet Ishu and IV-AI', key: 'IV-AI', bg: '../assets/bg-portrait-saturn.png', ishu: '../assets/ishu-gesture.png', ivai: '../assets/ivai-present.png' },
  { flip: 1, series: 'COMING SOON', part: 'IV-AI BRAHMAND', text: 'The universe, told as a story', key: 'story', bg: '../assets/bg-portrait-deep.png', ishu: '../assets/ishu-talk.png', ivai: '../assets/ivai-point.png' },
];

export async function buildPage(report) {
  await assets(report);
  // 1. logo files (outlined SVG + PNG)
  const L = (...p) => P('logo', ...p);
  // the logo: the IV-AI satellite in a marigold ring (also the profile picture)
  const logoHTML = (s) => html(`<div style="width:${s}px;height:${s}px;border-radius:50%;overflow:hidden;position:relative;background:radial-gradient(circle at 50% 42%,#22306A 0,#0B1026 62%,#060915 100%)">
    <svg style="position:absolute;inset:0" width="${s}" height="${s}">${stars(s, s, 40, 9, s / 400)}</svg>
    <img src="${rel(P('assets', 'ivai-logo-render.png'))}" style="position:absolute;left:${s * -0.2}px;top:${s * -0.24}px;width:${s * 1.42}px;height:${s * 1.42}px">
    <div style="position:absolute;inset:0;border-radius:50%;box-shadow:inset 0 0 0 ${Math.max(2, s * 0.035)}px ${C.marigold}"></div></div>`);
  await htmlToPng(logoHTML(1080), P('profile-picture-1080.png'), 1080, 1080, { transparent: true });
  await htmlToPng(logoHTML(1000), L('mark.png'), 1000, 1000, { transparent: true });
  LOGO = 'data:image/png;base64,' + fs.readFileSync(L('mark.png')).toString('base64');
  write(L('mark.svg'), svgDoc(1000, 1000, logoSVG(500, 500, 500)));
  const wm = wordmark(200); const wmS = svgDoc(wm.w, wm.h, wm.svg); write(L('wordmark.svg'), wmS); await svgToPng(wmS, L('wordmark.png'), Math.ceil(wm.w), Math.ceil(wm.h));
  const wl = wordmark(200, C.night); const wlS = svgDoc(wl.w, wl.h, wl.svg); write(L('wordmark-on-light.svg'), wlS);
  const lh = lockupH(300); const lhS = svgDoc(lh.w + 10, lh.h, lh.svg); write(L('lockup-horizontal.svg'), lhS); await svgToPng(lhS, L('lockup-horizontal.png'), Math.ceil(lh.w + 10), lh.h);
  const lv = lockupV(1000); const lvS = svgDoc(lv.w, lv.h, lv.svg); write(L('lockup-stacked.svg'), lvS); await svgToPng(lvS, L('lockup-stacked.png'), Math.ceil(lv.w), Math.ceil(lv.h));
  const lhl = lockupH(300, { ink: C.night, sub: '#4A5280' }); const lhlS = svgDoc(lhl.w + 10, lhl.h, lhl.svg); write(L('lockup-on-light.svg'), lhlS); await svgToPng(lhlS, L('lockup-on-light.png'), Math.ceil(lhl.w + 10), lhl.h, { bg: C.starlight });

  // 2. profile picture 1080 + size test
  write(P('profile-picture.svg'), svgDoc(1080, 1080, logoSVG(540, 540, 540)));
  const circ = (s, bg) => `<div style="width:${s}px;height:${s}px;border-radius:50%;overflow:hidden;background:${bg}"><img src="${rel(P('profile-picture-1080.png'))}" style="width:${s}px;height:${s}px;display:block"></div>`;
  await htmlToPng(html(`<div style="display:flex;gap:40px;align-items:flex-end;padding:40px;background:${C.night};width:1000px">${circ(400)}${circ(110)}${circ(48)}<div style="display:flex;gap:24px;align-items:flex-end;background:#FFFFFF;padding:24px;border-radius:16px">${circ(110)}${circ(48)}</div></div>`), P('profile-picture-size-test.png'), 1000, 480);
  for (const s of [110, 48]) await htmlToPng(html(circ(s)), P(`profile-picture-at-${s}px.png`), s, s, { transparent: true });

  // 3. YouTube banner 2560 x 1440, everything with words inside the 1546 x 423 safe area
  const SA = { x: 507, y: 508, w: 1546, h: 423 };
  const lk = lockupH(210);
  const bannerBody = (guide) => `<div style="position:relative;width:2560px;height:1440px;overflow:hidden;background:${C.night}">
    <img src="${rel(P('assets', 'bg-banner.png'))}" style="position:absolute;inset:0;width:2560px;height:1440px">
    <div style="position:absolute;left:0;top:0;width:2560px;height:1440px;background:radial-gradient(60% 40% at 50% 50%,rgba(6,9,21,.55),rgba(6,9,21,0) 70%)"></div>
    <img src="${rel(P('assets', 'ivai-point.png'))}" style="position:absolute;left:${SA.x - 40}px;top:${SA.y - 20}px;width:420px">
    <img src="${rel(P('assets', 'ishu-talk.png'))}" style="position:absolute;left:${SA.x + SA.w - 400}px;top:${SA.y - 30}px;width:450px;clip-path:inset(0 0 ${450 - (SA.h + 30)}px 0)">
    <svg style="position:absolute;left:${(2560 - lk.w) / 2 - 10}px;top:${SA.y + 60}px" width="${Math.ceil(lk.w)}" height="${lk.h}">${lk.svg}</svg>
    <div style="position:absolute;left:0;right:0;top:${SA.y + 312}px;text-align:center;padding-right:20px"><span class="chip" style="font-size:30px">NEW PART EVERY DAY &nbsp;·&nbsp; FULL EPISODE EVERY SATURDAY</span></div>
    ${guide ? `<div style="position:absolute;left:${SA.x}px;top:${SA.y}px;width:${SA.w}px;height:${SA.h}px;outline:6px dashed #FF5A4A"></div><div style="position:absolute;left:${SA.x}px;top:${SA.y - 52}px;font:800 34px Mukta;color:#FF5A4A">SAFE AREA 1546 x 423 (all devices)</div>
      <div style="position:absolute;left:0;top:${(1440 - 423) / 2}px;width:2560px;height:423px;outline:4px dashed #7FE3FF"></div><div style="position:absolute;left:20px;top:${(1440 - 423) / 2 + 430}px;font:800 30px Mukta;color:#7FE3FF">desktop shows about 2560 x 423</div>` : ''}
  </div>`;
  await htmlToPng(html(bannerBody(false)), P('youtube-banner-2560x1440.png'), 2560, 1440);
  await htmlToPng(html(bannerBody(true)), P('youtube-banner-safe-area-guide.png'), 2560, 1440);
  report.bannerSafeArea = { safe: SA, lockup: { x: (2560 - lk.w) / 2 - 10, y: SA.y + 60, w: lk.w, h: lk.h }, inside: (2560 - lk.w) / 2 - 10 >= SA.x && (2560 + lk.w) / 2 - 10 <= SA.x + SA.w && SA.y + 60 + lk.h <= SA.y + SA.h };

  // 4. watermark 150 (transparent)
  const wmk = svgDoc(150, 150, logoSVG(75, 75, 74));
  write(P('youtube-watermark.svg'), wmk); await htmlToPng(logoHTML(150), P('youtube-watermark-150.png'), 150, 150, { transparent: true });

  // 5. thumbnail template + 2 examples for episode 1 (+ the 168 px check)
  write(P('thumbnail', 'thumbnail.html'), THUMB_TEMPLATE());
  await shotPage(P('thumbnail', 'thumb-ep01-a-time-travel-real.png'), rel(P('thumbnail', 'thumbnail.html')), 1280, 720, { l1: 'TIME TRAVEL:', l2: 'REAL?', chip: 'EINSTEIN SAYS YES', bg: '../assets/bg-thumb-saturn.png', ishu: '../assets/ishu-surprised.png', ivai: '../assets/ivai-point.png' });
  await shotPage(P('thumbnail', 'thumb-ep01-b-time-runs-slow.png'), rel(P('thumbnail', 'thumbnail.html')), 1280, 720, { l1: 'TIME RUNS', l2: 'SLOWER HERE', chip: 'NEAR A BLACK HOLE', bg: '../assets/black-hole-plate.png', zoom: 1.12, mirror: 1, ishu: '../assets/ishu-think.png', ivai: '../assets/ivai-surprised.png' });
  await htmlToPng(html(`<div style="display:flex;gap:20px;padding:20px;background:#0f0f0f;width:420px"><img src="${rel(P('thumbnail', 'thumb-ep01-a-time-travel-real.png'))}" style="width:168px;height:94px;border-radius:8px"><img src="${rel(P('thumbnail', 'thumb-ep01-b-time-runs-slow.png'))}" style="width:168px;height:94px;border-radius:8px"></div>`), P('thumbnail', 'thumbs-at-168px.png'), 420, 134);

  // 6. reel cover template + example + guide, and the 9 covers for the grid
  write(P('reel-cover', 'reel-cover.html'), COVER_TEMPLATE());
  const cover = (file, c, guide) => shotPage(file, rel(P('reel-cover', 'reel-cover.html')), 1080, 1920, { ...c, ...(guide ? { guide: 1 } : {}) });
  await cover(P('reel-cover', 'reel-cover-example.png'), COVERS[6]);
  await cover(P('reel-cover', 'reel-cover-guide.png'), COVERS[6], true);
  for (let i = 0; i < COVERS.length; i++) await cover(P('reel-cover', 'grid', `cover-${i + 1}.png`), COVERS[i]);
  // the profile grid: Instagram shows 3:4 crops of the covers in the grid
  const tile = (i) => `<div style="width:358px;height:477px;overflow:hidden;position:relative"><img src="${rel(P('reel-cover', 'grid', `cover-${i + 1}.png`))}" style="position:absolute;left:0;top:${-240 * 358 / 1080}px;width:358px"></div>`;
  await htmlToPng(html(`<div style="display:grid;grid-template-columns:repeat(3,358px);gap:3px;background:#000;width:1080px">${COVERS.map((_, i) => tile(i)).join('')}</div>`), P('instagram-grid-mock.png'), 1080, 477 * 3 + 6);

  // 7. caption style frame (English captions over the cosmos)
  await htmlToPng(html(`<div style="position:relative;width:1080px;height:1920px;overflow:hidden;background:${C.night}">
    <img src="${rel(P('assets', 'bg-portrait-saturn.png'))}" style="position:absolute;inset:0;width:1080px;height:1920px">
    <img src="${rel(P('assets', 'ivai-talk.png'))}" style="position:absolute;right:-20px;top:430px;width:600px">
    <img src="${rel(P('assets', 'ishu-think.png'))}" style="position:absolute;left:-60px;bottom:0px;width:820px">
    <div style="position:absolute;left:72px;right:72px;top:1020px;text-align:center">
      <span class="chip">IV-AI</span>
      <div class="disp out" style="--st:18px;font-size:92px;line-height:1.06;color:${C.starlight};margin-top:22px">A moving clock<br>ticks <span class="key">slower.</span></div>
    </div>
    <div style="position:absolute;left:40px;top:40px;font:600 26px Mukta;color:${C.mist};background:rgba(6,9,21,.7);padding:10px 16px;border-radius:12px">Caption band y 1020 to 1300 · English only · one key word in Marigold · speaker chip</div>
  </div>`), P('caption-style-frame.png'), 1080, 1920);

  // 8. mocks: YouTube channel page (desktop) and Instagram profile (phone); generic UI, no platform logos
  const thumbs = [P('thumbnail', 'thumb-ep01-a-time-travel-real.png'), P('thumbnail', 'thumb-ep01-b-time-runs-slow.png')];
  const vid = (src, title, meta) => `<div style="width:410px"><img src="${rel(src)}" style="width:410px;height:231px;border-radius:12px;display:block;object-fit:cover"><div style="font:600 22px/1.3 Mukta;color:#f1f1f1;margin-top:10px">${title}</div><div style="font:500 18px Mukta;color:#aaa">${meta}</div></div>`;
  await htmlToPng(html(`<div style="width:1920px;height:1250px;background:#0f0f0f;position:relative;font-family:Mukta;color:#f1f1f1">
    <div style="height:64px;display:flex;align-items:center;padding:0 28px;gap:16px;border-bottom:1px solid #222"><div style="width:110px;height:24px;border-radius:6px;background:#2a2a2a"></div><div style="margin-left:420px;width:640px;height:40px;border-radius:20px;border:1px solid #333;background:#121212;color:#777;font-size:18px;display:flex;align-items:center;padding:0 18px">Search</div></div>
    <div style="margin:18px 120px 0;height:270px;border-radius:16px;overflow:hidden;position:relative"><img src="${rel(P('youtube-banner-2560x1440.png'))}" style="position:absolute;left:-${(2560 * 0.66 - 1680) / 2}px;top:-${508 * 0.66 + (423 * 0.66 - 270) / 2}px;width:${2560 * 0.66}px"></div>
    <div style="display:flex;gap:28px;margin:26px 120px 0;align-items:center"><img src="${rel(P('profile-picture-1080.png'))}" style="width:160px;height:160px;border-radius:50%">
      <div><div style="font:800 46px/1.1 Anek;font-stretch:105%">IV-AI Brahmand</div><div style="font:500 20px Mukta;color:#aaa;margin-top:6px">@IVAIBrahmand (handle not checked) · new channel</div>
      <div style="font:500 20px Mukta;color:#ccc;margin-top:6px">The universe, told as a story. Space and time explained in Hindi by Ishu and IV-AI.</div>
      <div style="margin-top:14px;display:flex;gap:10px"><span style="background:#f1f1f1;color:#0f0f0f;font:700 18px Mukta;padding:10px 18px;border-radius:20px">Subscribe</span></div></div></div>
    <div style="display:flex;gap:36px;margin:28px 120px 0;font:600 20px Mukta;color:#aaa;border-bottom:1px solid #333"><span style="color:#f1f1f1;border-bottom:3px solid #f1f1f1;padding-bottom:10px">Home</span><span>Videos</span><span>Shorts</span><span>Playlists</span></div>
    <div style="display:flex;gap:24px;margin:26px 120px 0">${vid(thumbs[0], 'Time Travel Is Real Physics: The Full Story | Hindi', 'Episode 1 · mock')}${vid(thumbs[1], 'Time Travel Is Real Physics (thumbnail B) | Hindi', 'Episode 1, A/B · mock')}
      <div style="display:flex;gap:16px">${[0, 1, 2].map((i) => `<div style="width:170px"><img src="${rel(P('reel-cover', 'grid', `cover-${i + 5}.png`))}" style="width:170px;height:302px;border-radius:12px;object-fit:cover;display:block"><div style="font:600 18px/1.3 Mukta;margin-top:8px">${COVERS[i + 4].text}</div></div>`).join('')}</div></div>
    <div style="position:absolute;right:24px;bottom:16px;font:600 18px Mukta;color:#666">Static mock for approval · generic UI, not the platform's own</div>
  </div>`), P('mock-youtube-channel.png'), 1920, 1250);
  const hl = (lab, img) => `<div style="display:flex;flex-direction:column;align-items:center;gap:8px"><div style="width:132px;height:132px;border-radius:50%;border:3px solid #444;padding:5px"><img src="${rel(img)}" style="width:116px;height:116px;border-radius:50%;object-fit:cover;background:${C.night}"></div><div style="font:500 24px Mukta;color:#f1f1f1">${lab}</div></div>`;
  await htmlToPng(html(`<div style="width:1080px;height:2340px;background:#000;font-family:Mukta;color:#f1f1f1;position:relative">
    <div style="height:110px;display:flex;align-items:center;padding:0 36px;font:700 40px Mukta">ivai.brahmand</div>
    <div style="display:flex;align-items:center;gap:60px;padding:10px 40px"><img src="${rel(P('profile-picture-1080.png'))}" style="width:230px;height:230px;border-radius:50%">
      <div style="display:flex;gap:70px;text-align:center">${[['9', 'posts'], ['0', 'followers'], ['0', 'following']].map(([a, b]) => `<div><div style="font:700 40px Mukta">${a}</div><div style="font:500 28px Mukta">${b}</div></div>`).join('')}</div></div>
    <div style="padding:20px 40px 0;font:500 30px/1.4 Mukta"><b>IV-AI Brahmand</b><br>The universe, told as a story.<br>Space and time explained in Hindi by Ishu and IV-AI.<br>New part every day, full episode every Saturday.<br><span style="color:#E0F1FF">youtube.com/@IVAIBrahmand</span> <span style="color:#777">(handles not checked)</span></div>
    <div style="display:flex;gap:16px;padding:30px 40px"><div style="flex:1;background:#262626;border-radius:16px;text-align:center;padding:18px;font:700 28px Mukta">Follow</div><div style="flex:1;background:#262626;border-radius:16px;text-align:center;padding:18px;font:700 28px Mukta">Message</div></div>
    <div style="display:flex;gap:34px;padding:0 40px 30px">${hl('Time', P('assets', 'bg-thumb-saturn.png'))}${hl('Meet us', P('assets', 'ivai-present.png'))}${hl('Black holes', P('assets', 'black-hole-plate.png'))}${hl('IV-AI', P('logo', 'mark.png'))}</div>
    <img src="${rel(P('instagram-grid-mock.png'))}" style="width:1080px;display:block">
    <div style="position:absolute;left:0;right:0;bottom:12px;text-align:center;font:600 22px Mukta;color:#666">Static mock for approval · generic UI, not the platform's own</div>
  </div>`), P('mock-instagram-profile.png'), 1080, 2340);
}
