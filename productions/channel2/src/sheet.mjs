// Builds ../storyboard-sheet.html and ../thumbnail-concept.html from video1.src.json + timing.json,
// then renders storyboard-sheet.png and thumbnail-concept.png with Playwright.
// Maps: d3-geo + Natural Earth land (merged land, coast only). No country borders are drawn anywhere,
// and India's external boundary is never drawn.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { geoMercator, geoEqualEarth, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const src = JSON.parse(fs.readFileSync(path.join(here, 'video1.src.json'), 'utf8'));
const timing = JSON.parse(fs.readFileSync(path.join(here, 'timing.json'), 'utf8'));
const land50 = feature(JSON.parse(fs.readFileSync(path.join(root, 'data/land-50m.json'), 'utf8')), JSON.parse(fs.readFileSync(path.join(root, 'data/land-50m.json'), 'utf8')).objects.land);
const land110 = feature(JSON.parse(fs.readFileSync(path.join(root, 'data/land-110m.json'), 'utf8')), JSON.parse(fs.readFileSync(path.join(root, 'data/land-110m.json'), 'utf8')).objects.land);

// ---------- look: "Paper and Ink status board" ----------
const C = {
  paper: '#F4EFE6', ink: '#17202E', grid: '#DDD4C2', land: '#E2D9C6', sea: '#EAF0F1',
  sindoor: '#C8401F', green: '#0E7C66', amber: '#E3A21A', slate: '#5B6B86', grey: '#8C929C', white: '#FFFDF8'
};
const KIND = {
  chalu: { c: C.green, t: 'चालू', fill: C.green, ink: '#FFFFFF' },
  ban: { c: C.amber, t: 'बन रहा है', fill: C.amber, ink: C.ink },
  manzoor: { c: C.slate, t: 'सिर्फ़ मंज़ूर', fill: C.slate, ink: '#FFFFFF' },
  pata: { c: C.grey, t: 'पता नहीं', fill: 'url(#hatch)', ink: C.ink }
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 12}" font-weight="${o.w || 400}" fill="${o.fill || C.ink}" text-anchor="${o.anchor || 'start'}" font-family="${o.serif ? 'Tiro' : 'Hind'}"${o.rot ? ` transform="rotate(${o.rot} ${x} ${y})"` : ''}${o.op ? ` opacity="${o.op}"` : ''}>${esc(s)}</text>`;
const R = (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 6}" fill="${o.fill || 'none'}" stroke="${o.stroke || 'none'}" stroke-width="${o.sw || 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.op ? ` opacity="${o.op}"` : ''}/>`;
function stamp(x, y, kind, o = {}) {
  const k = KIND[kind], w = o.w || 92, h = o.h || 30, rot = o.rot ?? -6, size = o.size || 16;
  return `<g transform="translate(${x} ${y}) rotate(${rot})"${o.op ? ` opacity="${o.op}"` : ''}>
    <rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="5" fill="${k.fill}" stroke="${kind === 'pata' ? C.grey : k.c}" stroke-width="2.5"/>
    <text x="0" y="${size * 0.36}" font-size="${size}" font-family="Tiro" fill="${k.ink}" text-anchor="middle" font-weight="400">${k.t}</text></g>`;
}
const chip = (x, y, s = 40, fill = C.ink) => `<g><rect x="${x}" y="${y}" width="${s}" height="${s}" rx="4" fill="${fill}"/>${[0.2, 0.4, 0.6, 0.8].map((f) => `<line x1="${x + f * s}" y1="${y - 6}" x2="${x + f * s}" y2="${y}" stroke="${fill}" stroke-width="2.5"/><line x1="${x + f * s}" y1="${y + s}" x2="${x + f * s}" y2="${y + s + 6}" stroke="${fill}" stroke-width="2.5"/><line x1="${x - 6}" y1="${y + f * s}" x2="${x}" y2="${y + f * s}" stroke="${fill}" stroke-width="2.5"/><line x1="${x + s}" y1="${y + f * s}" x2="${x + s + 6}" y2="${y + f * s}" stroke="${fill}" stroke-width="2.5"/>`).join('')}<rect x="${x + s * 0.25}" y="${y + s * 0.25}" width="${s * 0.5}" height="${s * 0.5}" rx="2" fill="${C.paper}" opacity="0.9"/></g>`;
const wafer = (cx, cy, r, grid = 0) => {
  let g = '';
  if (grid) {
    const id = 'wc' + Math.round(cx * 7 + cy * 3 + r);
    g += `<clipPath id="${id}"><circle cx="${cx}" cy="${cy}" r="${r - 2}"/></clipPath><g clip-path="url(#${id})" stroke="${C.ink}" stroke-width="0.6" opacity="0.55">`;
    for (let x = cx - r; x <= cx + r; x += grid) g += `<line x1="${x}" y1="${cy - r}" x2="${x}" y2="${cy + r}"/>`;
    for (let y = cy - r; y <= cy + r; y += grid) g += `<line x1="${cx - r}" y1="${y}" x2="${cx + r}" y2="${y}"/>`;
    g += '</g>';
  }
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#CBD2DC" stroke="${C.ink}" stroke-width="2"/>${g}<path d="M ${cx - r * 0.18} ${cy + r - 1} h ${r * 0.36}" stroke="${C.ink}" stroke-width="2"/>`;
};
const arrow = (x1, y1, x2, y2, col = C.ink) => `<line x1="${x1}" y1="${y1}" x2="${x2 - 6}" y2="${y2}" stroke="${col}" stroke-width="2.2"/><path d="M ${x2} ${y2} l -9 -5 v 10 z" fill="${col}"/>`;

// ---------- maps ----------
function mapSVG(landFC, proj, W, H, pins = [], extra = '') {
  const path_ = geoPath(proj);
  const d = path_(landFC) || '';
  const pts = pins.map((p) => ({ ...p, xy: proj(p.ll) }));
  return { d, pts, body: `<rect width="${W}" height="${H}" fill="${C.sea}"/><path d="${d}" fill="${C.land}" stroke="#B9AE96" stroke-width="0.8"/>${extra}` };
}
const SANAND = [72.3833, 22.9833], DHOLERA = [72.195, 22.2481], VELD = [5.405, 51.42], TAIWAN = [121.0, 23.7];
function gujaratMap(W, H, lon0, lon1, lat0, lat1) {
  // centre-and-scale fit (a polygon fit is wound the wrong way for d3 and would select the complement)
  const k = Math.min(W / ((lon1 - lon0) * Math.PI / 180), H / ((Math.log(Math.tan(Math.PI / 4 + lat1 * Math.PI / 360)) - Math.log(Math.tan(Math.PI / 4 + lat0 * Math.PI / 360)))));
  const proj = geoMercator().center([(lon0 + lon1) / 2, (lat0 + lat1) / 2]).scale(k).translate([W / 2, H / 2]).clipExtent([[-4, -4], [W + 4, H + 4]]);
  return { proj, ...mapSVG(land50, proj, W, H) };
}

// ---------- panels (viewBox 0 0 480 270) ----------
const P = {};
P.p01 = () => `${R(0, 0, 480, 270, { fill: C.paper, rx: 0 })}
  <rect x="62" y="28" width="112" height="214" rx="18" fill="${C.white}" stroke="${C.ink}" stroke-width="3"/><rect x="100" y="36" width="36" height="7" rx="3.5" fill="${C.ink}"/>${chip(98, 116, 40, C.sindoor)}
  ${T(205, 130, '99.2%', { size: 84, serif: true, fill: C.ink })}${T(208, 160, 'भारत में चलने वाले फ़ोन, देश में ही बने', { size: 15, w: 600 })}${T(208, 181, 'सरकार का आँकड़ा, 14 अगस्त 2026', { size: 12, fill: C.slate })}
  ${T(14, 260, 'PIB [S1]', { size: 10, fill: C.slate })}`;

P.p02 = () => {
  const W = 480, H = 270, g = gujaratMap(W, H, 71.2, 73.8, 21.2, 23.3);
  const [x, y] = g.proj(SANAND);
  return `${g.body}<circle cx="${x}" cy="${y}" r="16" fill="${C.green}" opacity="0.25"/><circle cx="${x}" cy="${y}" r="6" fill="${C.green}" stroke="${C.ink}" stroke-width="2"/>${T(x + 12, y - 10, 'सानंद', { size: 15, w: 700 })}
  ${R(50, 14, 118, 28, { fill: C.ink, rx: 4 })}${T(109, 33, '28 FEB 2026', { size: 15, w: 700, fill: C.paper, anchor: 'middle' })}
  ${R(150, 168, 322, 88, { fill: C.white, stroke: C.ink, rx: 6 })}${T(162, 188, 'कंपनी के शब्द (Micron, 28 Feb 2026):', { size: 11, w: 600, fill: C.slate })}
  ${T(162, 208, '"…converts advanced DRAM and NAND wafers from', { size: 12, w: 600 })}${T(162, 225, "Micron's global manufacturing network into finished", { size: 12, w: 600 })}${T(162, 242, 'memory and storage products."', { size: 12, w: 600 })}
  ${T(14, 262, 'तट-रेखा: Natural Earth. कोई देश-सीमा नहीं खींची गई [S3, S14]', { size: 9, fill: C.slate })}`;
};

P.p03 = () => {
  let s = `${R(0, 0, 480, 270, { fill: C.paper, rx: 0 })}${T(240, 30, 'बारह प्रोजेक्ट. हर एक पर एक मुहर.', { size: 20, serif: true, anchor: 'middle' })}`;
  for (let i = 0; i < 12; i++) { const cx = 54 + (i % 4) * 100, cy = 54 + Math.floor(i / 4) * 52; s += R(cx, cy, 88, 40, { stroke: C.ink, dash: '5 4', rx: 5 }) + T(cx + 44, cy + 26, String(i + 1), { size: 18, anchor: 'middle', fill: C.grid, w: 700 }); }
  s += stamp(78, 238, 'chalu', { w: 84, h: 28, size: 14, rot: -4 }) + stamp(190, 238, 'ban', { w: 100, h: 28, size: 14, rot: 3 }) + stamp(312, 238, 'manzoor', { w: 104, h: 28, size: 14, rot: -3 }) + stamp(420, 238, 'pata', { w: 84, h: 28, size: 14, rot: 4 });
  return s;
};

P.p04 = () => {
  const cards = [['1', 'डिज़ाइन', 'चिप का ब्लूप्रिंट', C.slate], ['2', 'फ़ैब', 'वेफ़र पर सर्किट\n(फ़्रंट-एंड)', C.ink], ['3', 'पैकेजिंग + टेस्ट', 'काटना, लगाना, जाँचना\n(बैक-एंड)', C.green]];
  let s = `${R(0, 0, 480, 270, { fill: C.paper, rx: 0 })}${T(240, 32, 'चिप का सफ़र: तीन पड़ाव', { size: 20, serif: true, anchor: 'middle' })}`;
  cards.forEach((c, i) => {
    const x = 18 + i * 156;
    s += R(x, 62, 136, 150, { fill: C.white, stroke: c[3], sw: 3, rx: 8 }) + `<circle cx="${x + 22}" cy="${84}" r="14" fill="${c[3]}"/>` + T(x + 22, 90, c[0], { size: 16, w: 700, fill: '#fff', anchor: 'middle' }) + T(x + 68, 132, c[1], { size: 18, serif: true, anchor: 'middle' });
    c[2].split('\n').forEach((l, j) => (s += T(x + 68, 158 + j * 17, l, { size: 12, anchor: 'middle', fill: C.slate, w: 600 })));
    if (i < 2) s += arrow(x + 138, 137, x + 154, 137);
  });
  return s + T(14, 258, 'चरण-नाम: SIA [S7]', { size: 10, fill: C.slate });
};

P.p05 = () => {
  let s = `${R(0, 0, 480, 270, { fill: '#E9EEF2', rx: 0 })}`;
  for (let x = 0; x <= 480; x += 20) s += `<line x1="${x}" y1="0" x2="${x}" y2="270" stroke="#C5D1DC" stroke-width="${x % 100 === 0 ? 1.2 : 0.6}"/>`;
  for (let y = 0; y <= 270; y += 20) s += `<line x1="0" y1="${y}" x2="480" y2="${y}" stroke="#C5D1DC" stroke-width="${y % 100 === 0 ? 1.2 : 0.6}"/>`;
  s += R(30, 46, 170, 170, { stroke: C.ink, sw: 2.5, rx: 3 });
  [[44, 60, 60, 40], [112, 60, 76, 22], [112, 90, 76, 30], [44, 108, 60, 50], [112, 128, 76, 24], [44, 166, 144, 36], [196 - 10, 60, 0, 0]].forEach((b) => (s += R(b[0], b[1], b[2], b[3], { stroke: C.ink, sw: 1.5, rx: 2, fill: 'rgba(255,255,255,.55)' })));
  const cx = 360, cy = 128, r = 54, a = 2 * Math.PI * 0.2;
  s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.grid}" stroke-width="14"/><path d="M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx + r * Math.sin(a)} ${cy - r * Math.cos(a)}" fill="none" stroke="${C.sindoor}" stroke-width="14"/>`;
  s += T(cx, cy + 12, '~20%', { size: 34, serif: true, anchor: 'middle' }) + T(cx, cy + 86, 'दुनिया के चिप-डिज़ाइन', { size: 13, w: 600, anchor: 'middle' }) + T(cx, cy + 103, 'इंजीनियर भारत में (उद्योग का अनुमान)', { size: 12, anchor: 'middle', fill: C.slate });
  return s + T(14, 260, 'Rajya Sabha Q.1496, 12 Dec 2025 [S20]', { size: 10, fill: C.slate }) + T(54, 36, 'DESIGN = BLUEPRINT', { size: 12, w: 700, fill: C.slate });
};

P.p06 = () => `${R(0, 0, 480, 270, { fill: C.paper, rx: 0 })}${wafer(150, 135, 100, 9)}
  ${T(290, 112, 'एक वेफ़र से', { size: 16, w: 600 })}${T(290, 150, 'दसियों हज़ार', { size: 34, serif: true })}${T(290, 176, 'तक तैयार चिप', { size: 16, w: 600 })}${T(290, 204, '"as many as tens of thousands of', { size: 10.5, fill: C.slate })}${T(290, 218, 'ready-to-use chips"', { size: 10.5, fill: C.slate })}${T(14, 260, 'SIA back-end page [S9]', { size: 10, fill: C.slate })}`;

P.p07 = () => {
  const steps = [['जमाना', 'deposit'], ['छापना', 'litho'], ['उकेरना', 'etch'], ['मिलाना', 'dope']];
  let s = `${R(0, 0, 480, 270, { fill: C.paper, rx: 0 })}<circle cx="140" cy="135" r="70" fill="none" stroke="${C.grid}" stroke-width="3" stroke-dasharray="6 6"/>`;
  steps.forEach((st, i) => {
    const ang = -Math.PI / 2 + (i * Math.PI) / 2, x = 140 + 70 * Math.cos(ang), y = 135 + 70 * Math.sin(ang);
    s += `<circle cx="${x}" cy="${y}" r="24" fill="${C.white}" stroke="${C.ink}" stroke-width="2.5"/>` + T(x, y + 5, st[0], { size: 13, anchor: 'middle', w: 700 }) + T(x + (i === 1 ? 6 : i === 3 ? -6 : 0), y + (i === 0 ? -30 : i === 2 ? 40 : i === 1 ? 40 : -30), st[1], { size: 9.5, anchor: i === 1 ? 'start' : i === 3 ? 'end' : 'middle', fill: C.slate });
  });
  s += T(140, 140, '× कई सौ', { size: 19, serif: true, anchor: 'middle' });
  const cols = [C.slate, C.amber, C.green, C.sindoor, '#7A5C99', C.grey];
  for (let i = 0; i < 6; i++) s += R(272, 218 - i * 28, 180, 22, { fill: cols[i], rx: 2, op: 0.9 }) + (i % 2 ? '' : R(290 + i * 8, 218 - i * 28, 34, 22, { fill: C.paper, rx: 1, op: 0.6 }));
  s += R(262, 226, 200, 14, { fill: '#CBD2DC', stroke: C.ink, rx: 2 }) + T(362, 256, 'वेफ़र पर परतें (साइड व्यू)', { size: 11, anchor: 'middle', fill: C.slate });
  return s + T(14, 262, 'SIA front-end page [S8]', { size: 10, fill: C.slate });
};

P.p08 = () => {
  const proj = geoEqualEarth().fitExtent([[10, 40], [470, 240]], { type: 'Sphere' });
  const m = mapSVG(land110, proj, 480, 270);
  const [x, y] = proj(VELD);
  return `${m.body}<circle cx="${x}" cy="${y}" r="18" fill="${C.sindoor}" opacity="0.22"/><circle cx="${x}" cy="${y}" r="6" fill="${C.sindoor}" stroke="${C.ink}" stroke-width="2"/>
  ${R(50, 8, 300, 30, { fill: C.ink, rx: 4 })}${T(62, 29, 'EUV मशीन बनाने वाली: एक ही कंपनी', { size: 15, w: 700, fill: C.paper })}
  ${T(x + 12, y - 12, 'ASML, Veldhoven', { size: 12, w: 700 })}
  ${R(226, 205, 246, 50, { fill: C.white, stroke: C.ink })}${T(236, 224, '"currently the world\'s only manufacturer', { size: 11, w: 600 })}${T(236, 240, 'of EUV lithography systems" (ASML FY2024)', { size: 11, w: 600 })}
  ${T(14, 264, 'ज़मीन: Natural Earth (जुड़ी हुई, कोई देश-सीमा नहीं) [S5, S14]', { size: 9, fill: C.slate })}`;
};

P.p09 = () => {
  const proj = geoEqualEarth().fitExtent([[10, 40], [220, 150]], { type: 'Sphere' });
  const m = mapSVG(land110, proj, 480, 270);
  const [x, y] = proj(TAIWAN);
  return `<rect width="480" height="270" fill="${C.paper}"/><g transform="translate(0 40)"><path d="${m.d}" fill="${C.land}" stroke="#B9AE96" stroke-width="0.6" transform="translate(0 -40)"/></g>
  <circle cx="${x}" cy="${y}" r="5" fill="${C.sindoor}" stroke="${C.ink}" stroke-width="1.8"/>${T(x - 4, y - 10, 'ताइवान', { size: 12, w: 700, anchor: 'end' })}
  ${T(250, 52, 'अकेला ताइवान', { size: 18, serif: true })}
  ${T(250, 86, 'दुनिया के सेमीकंडक्टर', { size: 12, w: 600 })}${R(250, 94, 210, 22, { fill: C.grid, rx: 3 })}${R(250, 94, 130, 22, { fill: C.sindoor, rx: 3 })}${T(256, 110, '60% से ज़्यादा', { size: 13, w: 700, fill: '#fff' })}
  ${T(250, 150, 'सबसे उन्नत चिप', { size: 12, w: 600 })}${R(250, 158, 210, 22, { fill: C.grid, rx: 3 })}${R(250, 158, 188, 22, { fill: C.sindoor, rx: 3 })}${T(256, 174, 'लगभग 90%', { size: 13, w: 700, fill: '#fff' })}
  ${T(14, 236, 'पैमाना: दोनों पट्टियाँ 100% की चौड़ाई पर', { size: 9.5, fill: C.slate })}${T(14, 258, 'भारत सरकार का अपना नोट (PIB, 7 Feb 2026) [S2]', { size: 10, fill: C.slate })}`;
};

P.p10 = () => `${R(0, 0, 480, 270, { fill: C.paper, rx: 0 })}${R(24, 24, 432, 222, { fill: C.white, stroke: C.ink, sw: 3, rx: 10 })}
  ${T(44, 58, 'मोहाली · सेमीकंडक्टर लैबोरेटरी (SCL)', { size: 17, serif: true })}
  ${T(44, 120, '180 nm', { size: 56, serif: true, fill: C.sindoor })}${T(44, 146, 'वह नोड जिस पर चिप बनीं', { size: 13, w: 600, fill: C.slate })}
  ${T(290, 120, '56', { size: 56, serif: true })}${T(290, 146, 'चिप, छोटे पैमाने पर', { size: 13, w: 600, fill: C.slate })}
  ${R(44, 168, 392, 52, { fill: C.paper, rx: 6 })}${T(56, 190, 'विश्वविद्यालयों (46 से ज़्यादा) के डिज़ाइन. पढ़ाई और शोध के लिए,', { size: 12.5, w: 600 })}${T(56, 208, 'बड़ी व्यावसायिक फ़ैब नहीं (योजना की 12 यूनिट से अलग).', { size: 12.5, w: 600 })}
  ${T(14, 262, 'PIB, 7 Feb 2026 [S2]', { size: 10, fill: C.slate })}`;

P.p11 = () => {
  const st = [['काटना', 'dicing'], ['चिपकाना', 'die attach'], ['तार जोड़ना', 'bonding'], ['खोल बंद', 'encapsulation'], ['जाँचना', 'testing']];
  let s = `${R(0, 0, 480, 270, { fill: C.paper, rx: 0 })}${T(240, 32, 'पैकेजिंग: पाँच क़दम', { size: 20, serif: true, anchor: 'middle' })}`;
  st.forEach((a, i) => {
    const x = 12 + i * 94;
    s += R(x, 66, 84, 134, { fill: C.white, stroke: C.green, sw: 2.5, rx: 8 }) + `<circle cx="${x + 14}" cy="${80}" r="9" fill="${C.green}"/>` + T(x + 14, 84, String(i + 1), { size: 11, w: 700, fill: '#fff', anchor: 'middle' });
    const cx = x + 42, cy = 130;
    if (i === 0) s += `<rect x="${cx - 22}" y="${cy - 22}" width="44" height="44" fill="#CBD2DC" stroke="${C.ink}"/><line x1="${cx - 22}" y1="${cy}" x2="${cx + 22}" y2="${cy}" stroke="${C.sindoor}" stroke-width="2.5" stroke-dasharray="4 3"/><line x1="${cx}" y1="${cy - 22}" x2="${cx}" y2="${cy + 22}" stroke="${C.sindoor}" stroke-width="2.5" stroke-dasharray="4 3"/>`;
    if (i === 1) s += R(cx - 28, cy + 4, 56, 14, { fill: C.slate, rx: 2 }) + R(cx - 14, cy - 14, 28, 18, { fill: '#CBD2DC', stroke: C.ink, rx: 2 });
    if (i === 2) s += R(cx - 28, cy + 8, 56, 12, { fill: C.slate, rx: 2 }) + R(cx - 12, cy - 6, 24, 14, { fill: '#CBD2DC', stroke: C.ink, rx: 2 }) + `<path d="M ${cx - 10} ${cy - 6} q -14 -16 -18 20 M ${cx + 10} ${cy - 6} q 14 -16 18 20" fill="none" stroke="${C.amber}" stroke-width="2.5"/>`;
    if (i === 3) s += R(cx - 28, cy - 18, 56, 36, { fill: C.ink, rx: 5 });
    if (i === 4) s += R(cx - 26, cy - 18, 52, 36, { fill: C.ink, rx: 5 }) + `<path d="M ${cx - 12} ${cy} l 8 9 l 16 -18" fill="none" stroke="#7FE0B8" stroke-width="4"/>`;
    s += T(x + 42, 176, a[0], { size: 13, w: 700, anchor: 'middle' }) + T(x + 42, 192, a[1], { size: 9.5, anchor: 'middle', fill: C.slate });
    if (i < 4) s += arrow(x + 86, 133, x + 93, 133);
  });
  return s + T(14, 250, 'SIA back-end page [S9]. ATMP / OSAT = Assembly, Testing, Marking, Packaging', { size: 10, fill: C.slate });
};

P.p12 = () => `${R(0, 0, 480, 270, { fill: C.paper, rx: 0 })}
  ${R(10, 90, 96, 80, { fill: C.white, stroke: C.slate, sw: 2.5, rx: 6 })}${wafer(58, 124, 24, 6)}${T(58, 162, 'वेफ़र', { size: 12, w: 700, anchor: 'middle' })}${T(58, 82, 'बाहर से: Micron', { size: 10.5, anchor: 'middle', fill: C.slate, w: 600 })}${T(58, 70, 'global network', { size: 10.5, anchor: 'middle', fill: C.slate, w: 600 })}
  ${arrow(110, 130, 146, 130)}
  ${R(150, 52, 180, 168, { fill: C.white, stroke: C.green, sw: 3.5, rx: 10 })}${T(240, 80, 'सानंद', { size: 20, serif: true, anchor: 'middle', fill: C.green })}${T(240, 98, 'असेंबली + टेस्ट', { size: 12, w: 600, anchor: 'middle' })}
  ${['काटना', 'लगाना', 'जाँचना'].map((a, i) => R(168 + i * 52, 118, 46, 44, { fill: C.paper, stroke: C.ink, rx: 5 }) + T(191 + i * 52, 145, a, { size: 11.5, w: 700, anchor: 'middle' })).join('')}
  ${T(240, 190, 'ISO 9001:2015 · 28 Feb 2026 खुला', { size: 10.5, anchor: 'middle', fill: C.slate })}
  ${arrow(334, 130, 368, 130)}
  ${R(372, 90, 96, 80, { fill: C.white, stroke: C.ink, sw: 2.5, rx: 6 })}${R(392, 112, 56, 20, { fill: C.ink, rx: 2 })}${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${394 + i * 9}" y="134" width="5" height="8" fill="${C.amber}"/>`).join('')}${T(420, 158, 'मेमोरी मॉड्यूल', { size: 11, w: 700, anchor: 'middle' })}${T(420, 80, 'पहली खेप: Dell', { size: 10.5, anchor: 'middle', fill: C.slate, w: 600 })}
  ${T(14, 262, 'Micron release [S3]; PMO "first made-in-India memory modules" [S4]', { size: 10, fill: C.slate })}`;

P.p13 = () => `${R(0, 0, 480, 270, { fill: C.paper, rx: 0 })}${T(240, 34, 'सानंद: चिप बनाता है?', { size: 21, serif: true, anchor: 'middle' })}
  ${R(40, 60, 400, 62, { fill: C.white, stroke: C.ink, sw: 2.5, rx: 8 })}${T(58, 98, 'वेफ़र यहीं बना?', { size: 19, w: 700 })}<g stroke="${C.sindoor}" stroke-width="7" stroke-linecap="round"><line x1="372" y1="78" x2="402" y2="108"/><line x1="402" y1="78" x2="372" y2="108"/></g>
  ${R(40, 134, 400, 62, { fill: C.white, stroke: C.ink, sw: 2.5, rx: 8 })}${T(58, 172, 'पैकेज और टेस्ट यहीं हुआ?', { size: 19, w: 700 })}<path d="M 372 168 l 14 16 l 28 -34" fill="none" stroke="${C.green}" stroke-width="8" stroke-linecap="round"/>
  ${stamp(112, 232, 'chalu', { w: 70, h: 26, size: 13, rot: -4, op: 0.55 }).replace('चालू', 'हाँ')}${stamp(210, 232, 'pata', { w: 70, h: 26, size: 13, rot: 4, op: 0.55 }).replace('पता नहीं', 'नहीं')}${T(300, 238, 'दोनों जवाब सही', { size: 14, w: 700 })}`;

P.p14 = () => {
  const blocks = [['amber', 'सिलिकॉन फ़ैब'], ['slate', 'SiC फ़ैब'], ['purple', 'GaN माइक्रो-LED डिस्प्ले फ़ैब']];
  let s = `${R(0, 0, 480, 270, { fill: C.paper, rx: 0 })}${T(240, 32, '12 यूनिट · ₹1.64 लाख करोड़ से ज़्यादा', { size: 19, serif: true, anchor: 'middle' })}`;
  const cols = [C.amber, C.slate, '#7A5C99'];
  for (let i = 0; i < 12; i++) { const x = 28 + (i % 6) * 70, y = 56 + Math.floor(i / 6) * 70; s += R(x, y, 60, 60, { fill: i < 3 ? cols[i] : C.white, stroke: i < 3 ? C.ink : C.green, sw: i < 3 ? 2 : 3, rx: 7 }) + T(x + 30, y + 38, i < 3 ? '1' : 'P', { size: 24, serif: true, anchor: 'middle', fill: i < 3 ? (i === 0 ? C.ink : '#fff') : C.green }); }
  s += T(28, 214, 'फ़ैब: 1 + 1 + 1', { size: 13, w: 700 }) + T(28, 232, 'पैकेजिंग यूनिट: 9', { size: 13, w: 700, fill: C.green });
  s += T(250, 214, 'जुलाई 2026 तक की स्थिति (14 अगस्त का दस्तावेज़)', { size: 10, fill: C.slate }) + T(250, 232, '(P = पैकेजिंग)', { size: 10.5, fill: C.slate });
  return s + T(14, 262, 'PIB Research, 14 Aug 2026 [S1]', { size: 10, fill: C.slate });
};

P.p15 = () => {
  const x0 = 28, w = 424, y = 96, h = 54, g = 0.2037, a = 0.5571, rest = 1 - g - a;
  return `${R(0, 0, 480, 270, { fill: C.paper, rx: 0 })}${T(240, 32, 'मंज़ूर निवेश किसके पास?', { size: 20, serif: true, anchor: 'middle' })}
  ${R(x0, y, w * g, h, { fill: C.green, rx: 0 })}${R(x0 + w * g, y, w * a, h, { fill: C.amber, rx: 0 })}${R(x0 + w * (g + a), y, w * rest, h, { fill: 'url(#hatch)', stroke: C.grey, rx: 0 })}${R(x0, y, w, h, { stroke: C.ink, sw: 2.5, rx: 0 })}
  ${T(x0 + w * g / 2, y + 34, '~20%', { size: 20, serif: true, anchor: 'middle', fill: '#fff' })}${T(x0 + w * g + w * a / 2, y + 34, '~56%', { size: 24, serif: true, anchor: 'middle' })}${T(x0 + w * (g + a) + w * rest / 2, y + 34, '~24%', { size: 18, serif: true, anchor: 'middle' })}
  ${T(x0, y + 78, 'तीन चालू', { size: 13, w: 700, fill: C.green })}${T(x0, y + 94, 'Micron + Kaynes + CG', { size: 10.5, fill: C.slate })}${T(x0 + w * 0.5, y + 78, 'धोलेरा फ़ैब (बन रहा है)', { size: 13, w: 700, anchor: 'middle' })}${T(x0 + w * 0.5, y + 94, '₹91,526 करोड़', { size: 10.5, fill: C.slate, anchor: 'middle' })}${T(x0 + w, y + 78, 'बाक़ी 8 + 2', { size: 13, w: 700, anchor: 'end', fill: C.slate })}
  ${T(240, 232, 'यह मंज़ूर निवेश है, ख़र्च हुआ पैसा नहीं. मेरी गणना.', { size: 12, anchor: 'middle', w: 600 })}${T(14, 262, 'रक़में PIB [S2]; कुल PIB [S1]; हिसाब [CALC]', { size: 10, fill: C.slate })}`;
};

const BOARD = [
  ['Micron · Sanand', 'गुजरात', '22,516', 'chalu', 'S1,S3'], ['Kaynes · Sanand', 'गुजरात', '3,307', 'chalu', 'S1'], ['CG Semi', 'गुजरात', '7,584', 'chalu', 'S1'],
  ['Tata fab · Dholera', 'गुजरात', '91,526', 'ban', 'S11'], ['Tata · OSAT', 'असम', '27,120', 'pata', ''], ['Vama Sundari', 'उ.प्र.', '3,706', 'pata', ''],
  ['3D Glass Solutions', 'ओडिशा', '1,943', 'pata', ''], ['SiCSem', 'ओडिशा', '2,066', 'pata', ''], ['CDIL (विस्तार)', 'पंजाब', '117', 'pata', ''],
  ['ASIP', 'आंध्र प्र.', '480', 'pata', ''], ['Crystal Matrix · Dholera', 'गुजरात', '~3,936 दोनों', 'pata', 'S15'], ['Suchi Semicon · Surat', 'गुजरात', '(मई 2026)', 'pata', 'S15']
];
P.p16 = () => {
  let s = `${R(0, 0, 480, 270, { fill: C.paper, rx: 0 })}${T(50, 26, 'स्थिति-बोर्ड · 26 अक्टूबर 2026', { size: 14, serif: true })}${T(466, 26, '₹ करोड़', { size: 10, anchor: 'end', fill: C.slate })}`;
  BOARD.forEach((r, i) => {
    const y = 42 + i * 18.2;
    s += R(10, y, 460, 16.5, { fill: i % 2 ? '#EFE9DC' : C.white, rx: 3 }) + T(16, y + 13, r[0], { size: 11.5, w: 600 }) + T(188, y + 13, r[1], { size: 11, fill: C.slate }) + T(262, y + 13, r[2], { size: 11, w: 600 });
    const k = KIND[r[3]];
    s += `<rect x="352" y="${y + 1.5}" width="84" height="14.5" rx="3" fill="${k.fill}" stroke="${k.c}" stroke-width="1.2"/><text x="394" y="${y + 12.4}" font-size="10.5" font-family="Tiro" fill="${k.ink}" text-anchor="middle">${k.t}</text>` + T(442, y + 13, r[4], { size: 8.5, fill: C.slate });
  });
  return s;
};

P.p17 = () => {
  const W = 300, H = 270, g = gujaratMap(W, H, 71.6, 73.3, 21.9, 23.5);
  const [sx, sy] = g.proj(SANAND), [dx, dy] = g.proj(DHOLERA);
  return `<rect width="480" height="270" fill="${C.paper}"/><g>${g.body}
  <line x1="${sx}" y1="${sy}" x2="${dx}" y2="${dy}" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 5"/>
  <circle cx="${sx}" cy="${sy}" r="16" fill="${C.green}" opacity="0.22"/><circle cx="${sx - 7}" cy="${sy + 3}" r="6" fill="${C.green}" stroke="${C.ink}" stroke-width="2"/><circle cx="${sx + 2}" cy="${sy - 6}" r="6" fill="${C.green}" stroke="${C.ink}" stroke-width="2"/><circle cx="${sx + 9}" cy="${sy + 4}" r="6" fill="${C.green}" stroke="${C.ink}" stroke-width="2"/>${T(sx + 18, sy - 10, 'सानंद: Micron + 2*', { size: 13, w: 700 })}
  <circle cx="${dx}" cy="${dy}" r="9" fill="${C.amber}" stroke="${C.ink}" stroke-width="2.5"/>${T(dx + 14, dy + 5, 'धोलेरा', { size: 13, w: 700 })}
  ${R((sx + dx) / 2 + 8, (sy + dy) / 2 - 12, 120, 24, { fill: C.white, stroke: C.ink, rx: 4 })}${T((sx + dx) / 2 + 68, (sy + dy) / 2 + 4, '~84 km (सीधी रेखा)', { size: 11, w: 700, anchor: 'middle' })}</g>
  ${R(312, 20, 158, 214, { fill: C.white, stroke: C.ink, rx: 8 })}${T(322, 44, 'बाक़ी राज्य (नक़्शा नहीं)', { size: 11.5, w: 700 })}
  ${['असम · Tata OSAT', 'उत्तर प्रदेश', 'ओडिशा × 2', 'पंजाब', 'आंध्र प्रदेश', 'सूरत (गुजरात)'].map((a, i) => R(322, 56 + i * 28, 138, 22, { fill: '#EFE9DC', rx: 4 }) + T(330, 71 + i * 28, a, { size: 11.5, w: 600 })).join('')}
  ${T(14, 262, '*Kaynes, CG: सानंद (प्रेस के मुताबिक़, [VERIFY]). तट: Natural Earth, देश-सीमा नहीं. दूरी: हमारी गणना', { size: 8.5, fill: C.slate })}`;
};

P.p18 = () => `${R(0, 0, 480, 270, { fill: C.paper, rx: 0 })}${T(240, 30, 'धोलेरा: वादा और आज', { size: 20, serif: true, anchor: 'middle' })}
  <line x1="30" y1="150" x2="450" y2="150" stroke="${C.ink}" stroke-width="3"/>
  <circle cx="70" cy="150" r="9" fill="${C.ink}"/><circle cx="240" cy="150" r="9" fill="${C.amber}" stroke="${C.ink}" stroke-width="2"/><circle cx="410" cy="150" r="9" fill="none" stroke="${C.sindoor}" stroke-width="3" stroke-dasharray="4 3"/>
  ${T(70, 178, 'MAR 2024', { size: 12, w: 700, anchor: 'middle' })}${T(240, 178, 'SEP 2026', { size: 12, w: 700, anchor: 'middle' })}${T(410, 178, 'DEC 2026 ?', { size: 12, w: 700, anchor: 'middle', fill: C.sindoor })}
  ${R(18, 62, 112, 62, { fill: C.white, stroke: C.ink, rx: 6 })}${T(26, 82, '"The first chip from', { size: 10.5, w: 600 })}${T(26, 96, 'Dholera plant will be', { size: 10.5, w: 600 })}${T(26, 110, 'out in December 2026"', { size: 10.5, w: 600 })}${T(74, 138, 'PTI, 13 Mar 2024', { size: 9, anchor: 'middle', fill: C.slate })}
  ${R(176, 62, 128, 62, { fill: C.white, stroke: C.ink, rx: 6 })}${T(184, 82, 'Tata + Kelington:', { size: 10.5, w: 700 })}${T(184, 96, '"operational readiness', { size: 10.5, w: 600 })}${T(184, 110, 'for silicon wafer production"', { size: 10.5, w: 600 })}
  ${R(350, 62, 112, 62, { fill: 'none', stroke: C.sindoor, dash: '5 4', rx: 6 })}${T(406, 90, 'नई आधिकारिक', { size: 11, w: 700, anchor: 'middle', fill: C.sindoor })}${T(406, 106, 'तारीख़? [VERIFY]', { size: 11, w: 700, anchor: 'middle', fill: C.sindoor })}
  ${T(14, 240, 'आज की पुष्टि-रहित अटकलें स्क्रीन पर नहीं दिखाई जातीं.', { size: 11, w: 600 })}${T(14, 262, 'PTI/The Week [S12]; Tata release via BIS Infotech, 24 Sep 2026 [S11]', { size: 10, fill: C.slate })}`;

P.p19 = () => `${R(0, 0, 480, 270, { fill: C.paper, rx: 0 })}${R(40, 40, 400, 150, { fill: C.white, stroke: C.ink, sw: 3, rx: 10 })}
  ${T(60, 76, 'TATA ELECTRONICS + PSMC · धोलेरा', { size: 14, w: 700 })}${T(60, 108, '₹91,526 करोड़', { size: 30, serif: true })}${T(60, 134, 'योजना: 50,000 वेफ़र/माह · US$11bn (कंपनी)', { size: 12, w: 600, fill: C.slate })}${T(60, 160, 'पहली चिप की आधिकारिक तारीख़: ____', { size: 12, w: 600, fill: C.sindoor })}
  ${stamp(376, 228, 'ban', { w: 170, h: 46, size: 24, rot: -6 })}
  ${wafer(70, 226, 22, 6)}${wafer(120, 226, 22, 6)}${T(160, 232, '(अभी कोई वेफ़र बाहर नहीं)', { size: 11, fill: C.slate })}`;

P.p20 = () => `${R(0, 0, 480, 270, { fill: C.paper, rx: 0 })}${T(240, 34, 'अगली बार कोई कहे "भारत में चिप बनी"', { size: 16, serif: true, anchor: 'middle' })}
  ${['वेफ़र कहाँ बना?', 'पैकेजिंग कहाँ हुई?', 'स्रोत कौन-सा है?'].map((q, i) => R(40, 56 + i * 52, 400, 42, { fill: C.white, stroke: C.ink, sw: 2.5, rx: 8 }) + `<circle cx="64" cy="${77 + i * 52}" r="14" fill="${C.sindoor}"/>` + T(64, 83 + i * 52, String(i + 1), { size: 16, w: 700, fill: '#fff', anchor: 'middle' }) + T(92, 84 + i * 52, q, { size: 19, w: 700 })).join('')}
  ${stamp(72, 242, 'chalu', { w: 76, h: 24, size: 12, rot: -3 })}${stamp(166, 242, 'ban', { w: 92, h: 24, size: 12, rot: 2 })}${stamp(280, 242, 'manzoor', { w: 100, h: 24, size: 12, rot: -2 })}${stamp(386, 242, 'pata', { w: 76, h: 24, size: 12, rot: 3 })}`;

P.p21 = () => `${R(0, 0, 480, 270, { fill: C.paper, rx: 0 })}
  ${R(24, 24, 270, 152, { fill: C.ink, rx: 10 })}${T(40, 54, 'अगला वीडियो', { size: 13, w: 600, fill: C.grid })}${T(40, 98, 'नदी · बाँध · नहर', { size: 30, serif: true, fill: C.paper })}${T(40, 132, 'बनी, या सिर्फ़ मंज़ूर?', { size: 18, w: 600, fill: C.amber })}${T(40, 160, '(नाम और तारीख़ तय होने पर)', { size: 10.5, fill: C.grid })}
  ${R(310, 24, 146, 70, { stroke: C.slate, dash: '5 4', rx: 8 })}${T(383, 64, 'end-screen: वीडियो', { size: 11, anchor: 'middle', fill: C.slate })}${R(310, 106, 146, 70, { stroke: C.slate, dash: '5 4', rx: 8 })}${T(383, 146, 'end-screen: subscribe', { size: 11, anchor: 'middle', fill: C.slate })}
  ${stamp(70, 214, 'chalu', { w: 76, h: 24, size: 12, rot: -3 })}${stamp(164, 214, 'ban', { w: 92, h: 24, size: 12, rot: 2 })}${stamp(278, 214, 'manzoor', { w: 100, h: 24, size: 12, rot: -2 })}${stamp(384, 214, 'pata', { w: 76, h: 24, size: 12, rot: 3 })}
  ${T(24, 252, 'निवेश की सलाह नहीं · आवाज़ कंप्यूटर-जनित · सारे स्रोत डिस्क्रिप्शन में', { size: 11, w: 600, fill: C.slate })}`;

// ---------- sheet assembly ----------
const shotById = Object.fromEntries(src.shots.map((s) => [s.id, s]));
const timeById = Object.fromEntries(timing.shots.map((s) => [s.id, s]));
const mmss = (x) => { x = Math.round(x); return `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`; };
const clip = (s, n) => { if (s.length <= n) return s; const cut = s.slice(0, n); const i = cut.lastIndexOf(' '); return cut.slice(0, i > n * 0.6 ? i : n).trimEnd() + '…'; };
const panels = Object.keys(P).sort();
const defs = `<defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#DCDDE0"/><line x1="0" y1="0" x2="0" y2="6" stroke="${C.grey}" stroke-width="2.2"/></pattern></defs>`;
const cards = panels.map((pid, i) => {
  const sh = src.shots.find((s) => s.panel === pid);
  const t = timeById[sh.id];
  const codes = [...new Set(sh.nums.map((n) => n[1]))].join(', ');
  return `<figure class="card"><div class="badge">${i + 1}</div><svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg">${P[pid]()}</svg>
  <figcaption><div class="meta"><b>Shot ${sh.id}</b> · ${mmss(t.start)} · ${Math.round(t.dur)} s · ${esc(src.chapters[sh.ch].roman.split(':')[0])}</div>
  <div class="vo">${esc(clip(sh.vo, 150))}</div><div class="rom">${esc(clip(sh.cap, 130))}</div>
  <div class="src">Tool: ${esc(sh.tool)}${codes ? ` · Sources: ${esc(codes)}` : ''}${sh.beat ? ` · <i>${esc(clip(sh.beat, 46))}</i>` : ''}</div></figcaption></figure>`;
}).join('\n');

const fontCss = `@font-face{font-family:Hind;font-weight:400;src:url(../fonts/Hind-Regular.ttf)}
@font-face{font-family:Hind;font-weight:600;src:url(../fonts/Hind-SemiBold.ttf)}
@font-face{font-family:Hind;font-weight:700;src:url(../fonts/Hind-Bold.ttf)}
@font-face{font-family:Tiro;font-weight:400;src:url(../fonts/TiroDevanagariHindi-Regular.ttf)}`;
const html = `<!doctype html><html lang="hi"><head><meta charset="utf-8"><title>Channel 2, video 1: storyboard sheet</title><meta name="viewport" content="width=device-width,initial-scale=1">
<style>
${fontCss.replaceAll('../fonts/', 'fonts/')}
:root{--paper:${C.paper};--ink:${C.ink};--grid:${C.grid};--slate:${C.slate};--green:${C.green};--amber:${C.amber};--sindoor:${C.sindoor}}
*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font-family:Hind,sans-serif}
header{padding:28px 32px 10px;display:flex;gap:28px;align-items:flex-end;justify-content:space-between;flex-wrap:wrap}
h1{font-family:Tiro,serif;font-weight:400;font-size:34px;margin:0 0 4px}.sub{color:#3A4658;font-size:14px;max-width:840px;line-height:1.45}
.key{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.pill{font-family:Tiro;padding:4px 12px;border-radius:5px;font-size:15px;border:2px solid}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;padding:12px 32px 28px}
.card{margin:0;background:#FFFDF8;border:2px solid var(--ink);border-radius:10px;position:relative;overflow:hidden}
.card svg{display:block;width:100%;height:auto;border-bottom:2px solid var(--ink)}
.badge{position:absolute;left:8px;top:8px;z-index:2;background:var(--ink);color:var(--paper);width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:14px}
figcaption{padding:10px 12px 12px}.meta{font-size:12px;color:var(--slate);margin-bottom:5px}.vo{font-size:14px;line-height:1.45;font-weight:600}.rom{font-size:12px;color:#3A4658;line-height:1.4;margin-top:4px}.src{font-size:10.5px;color:var(--slate);margin-top:6px;line-height:1.35}
footer{padding:0 32px 30px;font-size:12px;color:#3A4658;line-height:1.5;max-width:1200px}
.thumb{margin:6px 32px 8px}
</style></head><body>
<header><div><h1>चैनल 2, वीडियो 1: स्टोरीबोर्ड शीट</h1>
<div class="sub">${esc(src.meta.id)} · ${timing.total_mmss} (गणना) · ${timing.words} बोले जाने वाले शब्द · ${src.shots.length} शॉट · ${panels.length} मुख्य फ़्रेम. स्थिति-आधार तिथि: ${esc(src.meta.status_asof)}. हर फ़्रेम रफ़ है: असली रंग, मोशन और फ़ॉन्ट HyperFrames में बनेंगे. नक़्शे: d3-geo + Natural Earth की जुड़ी हुई ज़मीन (सिर्फ़ तट-रेखा); कोई देश-सीमा या भारत की बाहरी सीमा नहीं खींची गई.</div></div>
<div class="key"><span class="pill" style="background:${C.green};border-color:${C.green};color:#fff">चालू</span><span class="pill" style="background:${C.amber};border-color:${C.amber}">बन रहा है</span><span class="pill" style="background:${C.slate};border-color:${C.slate};color:#fff">सिर्फ़ मंज़ूर</span><span class="pill" style="background:repeating-linear-gradient(45deg,#DCDDE0 0 4px,${C.grey} 4px 6px);border-color:${C.grey}">पता नहीं</span></div></header>
<svg width="0" height="0" style="position:absolute">${defs}</svg>
<div class="grid">${cards}</div>
<footer>Frames are numbered in video order. Time = start of the shot in the computed 9:27 timeline (words ÷ 2.45 per second, plus 0.3 s per line, plus silent holds). Source codes (S1, S2, …) are listed in FACT-CHECK.md. Fonts: Hind and Tiro Devanagari Hindi (SIL OFL 1.1), vendored in productions/channel2/fonts.</footer>
</body></html>`;
// the html is written into productions/channel2 so relative font path is fonts/...
fs.writeFileSync(path.join(root, 'storyboard-sheet.html'), html, 'utf8');

// ---------- thumbnail concept ----------
const thumb = `<!doctype html><html><head><meta charset="utf-8"><title>Thumbnail concept</title><style>
${fontCss.replaceAll('../fonts/', 'fonts/')}
html,body{margin:0;background:${C.paper}}svg{display:block}
</style></head><body><svg width="1280" height="720" viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">${defs}
<rect width="1280" height="720" fill="${C.paper}"/>
${Array.from({ length: 33 }, (_, i) => `<line x1="${i * 40}" y1="0" x2="${i * 40}" y2="720" stroke="${C.grid}" stroke-width="1"/>`).join('')}${Array.from({ length: 19 }, (_, i) => `<line x1="0" y1="${i * 40}" x2="1280" y2="${i * 40}" stroke="${C.grid}" stroke-width="1"/>`).join('')}
<g transform="translate(700 70)"><rect width="500" height="580" rx="22" fill="${C.white}" stroke="${C.ink}" stroke-width="7"/>
 <rect x="70" y="90" width="360" height="360" rx="16" fill="${C.ink}"/><rect x="130" y="150" width="240" height="240" rx="10" fill="${C.paper}"/>
 ${[0.15, 0.3, 0.45, 0.6, 0.75, 0.9].map((f) => `<rect x="${70 + f * 360 - 8}" y="62" width="16" height="28" fill="${C.ink}"/><rect x="${70 + f * 360 - 8}" y="450" width="16" height="28" fill="${C.ink}"/><rect x="42" y="${90 + f * 360 - 8}" width="28" height="16" fill="${C.ink}"/><rect x="430" y="${90 + f * 360 - 8}" width="28" height="16" fill="${C.ink}"/>`).join('')}
 <line x1="250" y1="130" x2="250" y2="410" stroke="${C.sindoor}" stroke-width="9" stroke-dasharray="22 14"/>
 <text x="190" y="285" font-size="44" font-family="Hind" font-weight="700" fill="${C.slate}" text-anchor="middle">वेफ़र</text><text x="190" y="332" font-size="52" font-family="Hind" font-weight="700" fill="${C.slate}" text-anchor="middle">?</text>
 <text x="312" y="285" font-size="38" font-family="Hind" font-weight="700" fill="${C.green}" text-anchor="middle">पैकेज</text><path d="M 280 318 l 22 26 l 48 -62" fill="none" stroke="${C.green}" stroke-width="16" stroke-linecap="round"/>
 <text x="250" y="535" font-size="30" font-family="Hind" font-weight="600" fill="${C.slate}" text-anchor="middle">सानंद · धोलेरा</text></g>
<text x="60" y="210" font-size="190" font-family="Tiro" fill="${C.green}">3</text><text x="190" y="205" font-size="104" font-family="Tiro" fill="${C.ink}">चालू</text>
<text x="60" y="400" font-size="190" font-family="Tiro" fill="#B97F00">1</text><text x="190" y="395" font-size="104" font-family="Tiro" fill="${C.ink}">बन रहा</text>
<g transform="translate(60 470) rotate(-3)"><rect width="520" height="96" rx="12" fill="url(#hatch)" stroke="${C.grey}" stroke-width="5"/><text x="260" y="66" font-size="62" font-family="Tiro" text-anchor="middle" fill="${C.ink}">8 का पता नहीं</text></g>
<text x="62" y="650" font-size="40" font-family="Hind" font-weight="700" fill="${C.slate}">भारत की चिप फ़ैक्टरियाँ · अक्टूबर 2026</text></svg></body></html>`;
fs.writeFileSync(path.join(root, 'thumbnail-concept.html'), thumb, 'utf8');

// ---------- render ----------
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(path.join(process.env.NODE_PATH || '/opt/node22/lib/node_modules', 'playwright'))); }
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1500, height: 900 }, deviceScaleFactor: 1.5 });
await page.goto('file://' + path.join(root, 'storyboard-sheet.html'));
await page.evaluate(() => document.fonts.ready);
await page.waitForTimeout(400);
await page.screenshot({ path: path.join(root, 'storyboard-sheet.png'), fullPage: true });
const p2 = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
await p2.goto('file://' + path.join(root, 'thumbnail-concept.html'));
await p2.evaluate(() => document.fonts.ready);
await p2.waitForTimeout(300);
await p2.screenshot({ path: path.join(root, 'thumbnail-concept.png') });
await browser.close();
console.log('built', panels.length, 'panels');
