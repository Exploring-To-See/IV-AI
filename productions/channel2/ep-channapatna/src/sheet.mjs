// Builds ../storyboard-sheet.html, ../thumbnail-concept.html and renders .png with Playwright.
// Input: ep.src.json + timing.json (run gen.py first). Maps: geoBoundaries ADM2 Karnataka districts (ODbL, boundary year 2021).
// No India outline is drawn anywhere; every map is Karnataka-interior, a corridor, or a schematic frame.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { geoMercator, geoPath } from 'd3-geo';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');
const src = JSON.parse(fs.readFileSync(path.join(here, 'ep.src.json'), 'utf8'));
const timing = JSON.parse(fs.readFileSync(path.join(here, 'timing.json'), 'utf8'));
const kar = JSON.parse(fs.readFileSync(path.join(root, 'data/karnataka-adm2.json'), 'utf8'));
// d3-geo wants exterior rings clockwise and holes counter-clockwise (the reverse of RFC 7946); rewind or fills select the complement.
const area = (r) => r.reduce((a, p, i) => { const q = r[(i + 1) % r.length]; return a + (p[0] * q[1] - q[0] * p[1]); }, 0) / 2;
const fixRing = (r, exterior) => ((area(r) < 0) === exterior ? r : [...r].reverse());
for (const f of kar.features) {
  const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  polys.forEach((poly) => poly.forEach((ring, i) => { const fixed = fixRing(ring, i === 0); ring.splice(0, ring.length, ...fixed); }));
}

// ---------- look: paper and ink, with the IV-AI Bharat tokens (ivai-cast/brand/tokens.json) ----------
const C = {
  paper: '#F3EEE4', ink: '#171B23', slate: '#222833', mist: '#5A6475', line: '#C9C1AE', land: '#E4DCC8', white: '#FFFDF8',
  beam: '#19D3C5', teal: '#0B6E73', kesar: '#F2792C', kesarDk: '#A8480F', grey: '#8C929C', warm: '#FFC46B', night: '#0E1117'
};
const KIND = {
  pakka: { t: 'पक्का', fill: C.teal, ink: '#FFFFFF', stroke: C.teal },
  daava: { t: 'दावा', fill: '#FFF1E4', ink: C.kesarDk, stroke: C.kesar, dash: '5 3' },
  pata: { t: 'पता नहीं', fill: 'url(#hatch)', ink: C.ink, stroke: C.grey }
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.size || 12}" font-weight="${o.w || 400}" fill="${o.fill || C.ink}" text-anchor="${o.anchor || 'start'}" font-family="${o.serif ? 'Tiro' : 'Hind'}"${o.rot ? ` transform="rotate(${o.rot} ${x} ${y})"` : ''}${o.op ? ` opacity="${o.op}"` : ''}>${esc(s)}</text>`;
const R = (x, y, w, h, o = {}) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.rx ?? 6}" fill="${o.fill || 'none'}" stroke="${o.stroke || 'none'}" stroke-width="${o.sw || 1.5}"${o.dash ? ` stroke-dasharray="${o.dash}"` : ''}${o.op ? ` opacity="${o.op}"` : ''}/>`;
const L = (x1, y1, x2, y2, col = C.ink, sw = 2, dash = '') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${sw}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const lines = (x, y, arr, o = {}) => arr.map((s, i) => T(x, y + i * (o.lh || 15), s, o)).join('');
function stamp(x, y, kind, o = {}) {
  const k = KIND[kind], w = o.w || 92, h = o.h || 28, rot = o.rot ?? -5, size = o.size || 15, text = o.text || k.t;
  return `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="5" fill="${k.fill}" stroke="${k.stroke}" stroke-width="2.4"${k.dash ? ` stroke-dasharray="${k.dash}"` : ''}/>
    <text x="0" y="${size * 0.36}" font-size="${size}" font-family="Tiro" fill="${k.ink}" text-anchor="middle">${esc(text)}</text></g>`;
}
const arrowHead = (x, y, ang, col = C.ink, s = 7) => `<path d="M ${x} ${y} l ${-s * 1.4} ${-s * 0.8} v ${s * 1.6} z" fill="${col}" transform="rotate(${ang} ${x} ${y})"/>`;
const pin = (x, y, col = C.kesar, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 C -9 -12 -11 -17 -11 -22 a 11 11 0 1 1 22 0 c 0 5 -2 10 -11 22 z" fill="${col}" stroke="${C.ink}" stroke-width="1.8"/><circle cx="0" cy="-22" r="4" fill="${C.white}"/></g>`;
const dot = (x, y, r = 4, col = C.ink, fill = C.white) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${col}" stroke-width="2"/>`;
const IMG = (name, x, y, w, h) => `<image href="../../ivai-cast/cast/${name}" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="xMidYMid meet"/>`;
const ISHU = (pose, x, y, s) => IMG(`ishu/${pose}.png`, x, y, s, s);
const IVAI = (pose, x, y, s) => IMG(`ivai/${pose}.png`, x, y, s, s);
const card = (x, y, w, h, o = {}) => R(x, y, w, h, { fill: C.white, stroke: o.dash ? C.kesar : C.ink, sw: o.sw || 2, dash: o.dash, rx: 7 });
const page = (inner, bg = C.paper) => `${R(0, 0, 480, 270, { fill: bg, rx: 0 })}${inner}`;
const tag = (s, dark = false) => T(12, 262, s, { size: 9.5, fill: dark ? '#A9B2C0' : C.mist });

// ---------- maps ----------
const merc = (lat) => Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360));
function kproj(lon0, lon1, lat0, lat1, x, y, w, h) {
  const k = Math.min(w / ((lon1 - lon0) * Math.PI / 180), h / (merc(lat1) - merc(lat0)));
  return geoMercator().center([(lon0 + lon1) / 2, (lat0 + lat1) / 2]).scale(k).translate([x + w / 2, y + h / 2]);
}
const WIN_KAR = [74.0, 78.7, 11.5, 18.6];
const WIN_COR = [76.35, 77.95, 12.05, 13.5];
function districts(proj, style = () => ({}), clipId = '') {
  const gp = geoPath(proj).digits(1);
  const body = kar.features.map((f) => {
    const s = { fill: C.land, stroke: '#B9AE96', sw: 0.7, ...style(f.properties.name) };
    return `<path d="${gp(f)}" fill="${s.fill}" stroke="${s.stroke}" stroke-width="${s.sw}" stroke-linejoin="round"/>`;
  }).join('');
  return clipId ? `<g clip-path="url(#${clipId})">${body}</g>` : body;
}
const CHAN = [77.205, 12.653], BLR = [77.59, 12.97], MYS = [76.64, 12.30];
const clip = (id, x, y, w, h) => `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6"/></clipPath>`;
const place = (proj, ll, label, o = {}) => {
  const [x, y] = proj(ll);
  return `${dot(x, y, o.r || 4, C.ink, o.fill || C.white)}${T(x + (o.dx ?? 7), y + (o.dy ?? 4), label, { size: o.size || 11, w: 700, anchor: o.anchor || 'start' })}`;
};

// ---------- panels (viewBox 0 0 480 270) ----------
const P = {};

// p01 cold open: macro of the lathe
P.p01 = () => {
  const bands = [['#E8A33D', 54], ['#C8401F', 46], ['#0B6E73', 38], ['#F2792C', 30]];
  let top = `<ellipse cx="170" cy="204" rx="64" ry="9" fill="#000" opacity=".35"/>`;
  bands.forEach(([c, w], i) => { top += `<ellipse cx="170" cy="${190 - i * 20}" rx="${w + 14}" ry="${13}" fill="${c}"/><rect x="${170 - w - 14}" y="${190 - i * 20 - 0}" width="${(w + 14) * 2}" height="20" fill="${c}"/><ellipse cx="170" cy="${190 - i * 20 + 20}" rx="${w + 14}" ry="13" fill="${c}"/>`; });
  top = `<g>${bands.map(([c, w], i) => `<path d="M ${170 - w - 14} ${196 - i * 21} q ${w + 14} 24 ${(w + 14) * 2} 0 v -21 q ${-(w + 14)} 24 ${-(w + 14) * 2} 0 z" fill="${c}" stroke="${C.night}" stroke-width="1.5"/>`).join('')}<ellipse cx="170" cy="${196 - 3 * 21 - 21}" rx="${bands[3][1] + 14}" ry="9" fill="#FFD58A" opacity=".75"/></g>`;
  const glow = `<radialGradient id="g1"><stop offset="0" stop-color="#FFF3D0"/><stop offset=".4" stop-color="#FFC46B" stop-opacity=".8"/><stop offset="1" stop-color="#FFC46B" stop-opacity="0"/></radialGradient>`;
  return `${R(0, 0, 480, 270, { fill: C.night, rx: 0 })}<defs>${glow}</defs>
   ${L(30, 218, 450, 218, '#3A4352', 3)}${R(20, 218, 440, 22, { fill: '#222833', rx: 2 })}
   ${top}
   <g transform="rotate(-20 330 120)">${R(250, 112, 190, 16, { fill: '#C8401F', rx: 4 })}${R(250, 112, 40, 16, { fill: '#F2792C', rx: 4 })}</g>
   <circle cx="232" cy="120" r="34" fill="url(#g1)"/><circle cx="232" cy="120" r="5" fill="#FFF3D0"/>
   ${[0, 1, 2].map((i) => `<path d="M ${150 + i * 18} ${158 - i * 6} q 22 10 44 0" stroke="#FFC46B" stroke-width="3" fill="none" opacity="${0.9 - i * 0.25}"/>`).join('')}
   ${T(270, 66, 'रंग पिघलता है', { size: 30, serif: true, fill: C.paper, anchor: 'middle' })}
   ${T(52, 30, '0.1 · पहले 3 सेकंड · 7 शब्द', { size: 11, fill: '#A9B2C0', w: 600 })}
   ${T(240, 262, 'रगड़ से गर्मी, गर्मी से लाख पिघलती है [S1, S3]', { size: 10.5, fill: '#A9B2C0', anchor: 'middle' })}`;
};

// p02: Karnataka, pin, Bengaluru-Mysuru line
P.p02 = () => {
  const [a, b, c, d] = WIN_KAR; const proj = kproj(a, b, c, d, 250, 10, 220, 248);
  const [px, py] = proj(CHAN), [bx, by] = proj(BLR), [mx, my] = proj(MYS);
  return page(`${districts(proj)}
   ${L(bx, by, px, py, C.teal, 2.6)}${L(px, py, mx, my, C.teal, 2.6)}${dot(bx, by, 3.5)}${dot(mx, my, 3.5)}
   ${T(bx + 6, by - 4, 'बेंगलुरु', { size: 10.5, w: 700 })}${T(mx - 6, my + 14, 'मैसूरु', { size: 10.5, w: 700, anchor: 'end' })}
   ${pin(px, py, C.kesar, 1.1)}${T(px - 10, py - 30, 'चन्नपटना', { size: 12, w: 700, anchor: 'end' })}
   ${R(250, 232, 90, 20, { fill: C.white, stroke: C.ink, rx: 4 })}${T(295, 246, '~60 km (S1)', { size: 11, w: 700, anchor: 'middle' })}
   ${ISHU('talk', 6, 30, 220)}${T(12, 262, 'आकृतियाँ: geoBoundaries 2021, ODbL [S11] · योजनाबद्ध', { size: 9, fill: C.mist })}`);
};

// p03: IV-AI and five export labels
P.p03 = () => {
  const proj = kproj(...WIN_KAR, 20, 40, 120, 190);
  const [px, py] = proj(CHAN);
  const names = ['USA', 'UK', 'Germany', 'Italy', 'Netherlands'];
  let s = districts(proj) + pin(px, py, C.kesar, 0.9);
  names.forEach((n, i) => {
    const y = 56 + i * 38, x = 190;
    s += `<path d="M ${px} ${py - 10} C ${px + 50} ${py - 40}, ${x - 40} ${y + 8}, ${x} ${y + 8}" fill="none" stroke="${C.teal}" stroke-width="1.8"/>${R(x, y - 8, 100, 28, { fill: C.white, stroke: C.ink, rx: 6 })}${T(x + 50, y + 11, n, { size: 13, w: 700, anchor: 'middle' })}`;
  });
  s += IVAI('point', 296, 50, 190) + T(190, 250, '2005 के आवेदन में निर्यात के देश [S1]', { size: 11, w: 600 });
  return page(s);
};

// p04: legend + title
P.p04 = () => page(`${T(240, 34, 'नक्शा खोलो, सच देखो।', { size: 22, serif: true, anchor: 'middle' })}
  ${card(30, 54, 420, 126)}
  ${L(52, 84, 130, 84, C.teal, 3.2)}${T(146, 89, 'पन्ना खुला, पक्का', { size: 15, w: 700 })}${T(300, 89, 'जैसे: तारीख़, प्रक्रिया', { size: 12, fill: C.mist })}
  ${L(52, 118, 130, 118, C.kesar, 3.2, '7 5')}${T(146, 123, 'दावा या कहानी', { size: 15, w: 700 })}${T(300, 123, 'जैसे: किसने शुरू किया', { size: 12, fill: C.mist })}
  ${stamp(91, 152, 'pata', { w: 78, h: 24, size: 13, rot: -2 })}${T(146, 157, 'जो पन्ना नहीं खुला', { size: 15, w: 700 })}${T(300, 157, 'जैसे: आज के रंग', { size: 12, fill: C.mist })}
  ${R(30, 196, 420, 50, { fill: C.ink, rx: 8 })}${T(240, 230, 'चन्नपटना के खिलौने', { size: 28, serif: true, fill: C.paper, anchor: 'middle' })}
  ${tag('IV-AI की आदत: हर एपिसोड में तीन चिह्न (BRAND.md नक्शा-नियम)')}`);

// p05: corridor map with taluk card
P.p05 = () => {
  const proj = kproj(...WIN_COR, 8, 8, 300, 244);
  const hi = { 'Bangalore Rural': '#E8D9A8', Ramanagara: '#F6CFA8', Mandya: '#E4DCC8', Mysore: '#E4DCC8', Bangalore: '#D9D1BC' };
  const [px, py] = proj(CHAN), [bx, by] = proj(BLR), [mx, my] = proj(MYS);
  return page(`${clip('c5', 8, 8, 300, 244)}${districts(proj, (n) => (hi[n] ? { fill: hi[n] } : {}), 'c5')}${R(8, 8, 300, 244, { stroke: C.ink, sw: 2, rx: 6 })}
   ${L(bx, by, px, py, C.teal, 2.6)}${L(px, py, mx, my, C.teal, 2.6)}${place(proj, BLR, 'बेंगलुरु', { dx: 6, dy: -5 })}${place(proj, MYS, 'मैसूरु', { dx: 6, dy: 14 })}${pin(px, py, C.kesar)}
   ${card(320, 24, 150, 150)}${T(330, 46, 'चन्नपटना तालुक', { size: 13, w: 700 })}${T(330, 74, '534 वर्ग किमी', { size: 17, serif: true })}${T(330, 94, 'आबादी 2.52 लाख', { size: 13, w: 600 })}${T(330, 112, '(जनगणना 2001)', { size: 11, fill: C.mist })}${T(330, 138, 'तालुक मुख्यालय,', { size: 11.5 })}${T(330, 154, 'बेंगलुरु से ~60 किमी', { size: 11.5 })}
   ${stamp(395, 208, 'pakka', { w: 120, h: 28, size: 14, text: 'पक्का · S1 (2005)' })}
   ${tag('S1 · S11 · नक्शा योजनाबद्ध, सीमा-रेखा नहीं')}`);
};

// p06: old highway vs expressway, claim card
P.p06 = () => {
  const proj = kproj(...WIN_COR, 8, 8, 300, 244);
  const [px, py] = proj(CHAN), [bx, by] = proj(BLR), [mx, my] = proj(MYS);
  const off = (x, y, dx, dy) => [x + dx, y + dy];
  const [b2x, b2y] = off(bx, by, -6, 8), [p2x, p2y] = off(px, py, -8, 10), [m2x, m2y] = off(mx, my, -4, 8);
  return page(`${clip('c6', 8, 8, 300, 244)}${districts(proj, () => ({}), 'c6')}${R(8, 8, 300, 244, { stroke: C.ink, sw: 2, rx: 6 })}
   ${L(bx, by, px, py, C.grey, 3)}${L(px, py, mx, my, C.grey, 3)}${L(b2x, b2y, p2x, p2y, C.teal, 3)}${L(p2x, p2y, m2x, m2y, C.teal, 3)}${pin(px, py, C.kesar)}
   ${R(14, 214, 220, 32, { fill: C.white, op: .9, rx: 5 })}${T(22, 228, 'पुरानी सड़क (ग्रे)', { size: 11, w: 700, fill: C.mist })}${T(22, 242, 'एक्सप्रेसवे (हरा-नीला): खुला 12 मार्च 2023', { size: 11, w: 700, fill: C.teal })}
   ${card(320, 22, 152, 118, { dash: '6 4' })}${T(330, 42, 'एक दुकानदार का दावा', { size: 12, w: 700, fill: C.kesarDk })}${T(330, 66, 'सप्ताहांत बिक्री', { size: 11.5 })}${T(330, 88, '₹40-50 हज़ार → ~₹25 हज़ार', { size: 12.5, w: 700 })}${T(330, 110, 'एक व्यक्ति, जनवरी 2024', { size: 10.5, fill: C.mist })}${T(330, 126, 'औसत नहीं', { size: 10.5, fill: C.mist })}
   ${stamp(396, 176, 'pakka', { w: 120, h: 26, size: 13, text: 'तारीख़: S10 (द्वितीयक)' })}${stamp(396, 214, 'daava', { w: 120, h: 26, size: 13, text: 'बिक्री: S6' })}
   ${tag('S10 (Wikipedia, The Telegraph का हवाला) · S6 Mongabay India · रेखाएँ योजनाबद्ध')}`);
};

// p07: three mini-maps, naming timeline
P.p07 = () => {
  const win = [76.95, 78.0, 12.55, 13.55]; // Bangalore Rural + Ramanagara area
  const boxes = [[10, 'सन 2005', 'बैंगलोर रूरल (8 तालुक)', 'one'], [168, 'सन 2007', 'रामनगर अलग ज़िला', 'split'], [326, 'मई 2025', 'नाम: बेंगलुरु साउथ', 'renamed']];
  let s = '';
  boxes.forEach(([x, date, label, mode], i) => {
    const proj = kproj(win[0], win[1], win[2], win[3], x, 36, 144, 158);
    const st = (n) => {
      if (mode === 'one') return n === 'Bangalore Rural' || n === 'Ramanagara' ? { fill: '#E8D9A8', stroke: '#E8D9A8', sw: 0.8 } : {};
      if (mode === 'split') return n === 'Bangalore Rural' ? { fill: '#E8D9A8' } : n === 'Ramanagara' ? { fill: '#F6CFA8' } : {};
      return n === 'Bangalore Rural' ? { fill: '#E8D9A8' } : n === 'Ramanagara' ? { fill: '#F6CFA8', stroke: C.kesar, sw: 2 } : {};
    };
    s += `${clip('c7' + i, x, 36, 144, 158)}${districts(proj, st, 'c7' + i)}${R(x, 36, 144, 158, { stroke: C.ink, sw: 2, rx: 6 })}
     <rect x="${x}" y="10" width="78" height="22" rx="4" fill="${C.ink}"/>${T(x + 39, 26, date, { size: 13, w: 700, fill: C.paper, anchor: 'middle' })}
     ${T(x + 72, 214, label, { size: 11, w: 700, anchor: 'middle' })}`;
    if (mode === 'renamed') { const [cx, cy] = proj([77.3, 12.7]); s += T(cx, cy, 'Bengaluru South', { size: 9.5, w: 700, anchor: 'middle', fill: C.kesarDk }); }
    const [px, py] = proj(CHAN); s += pin(px, py, C.kesar, 0.55);
  });
  s += `${arrowHead(160, 115, 0)}${arrowHead(318, 115, 0)}${L(150, 115, 156, 115)}${L(308, 115, 314, 115)}`;
  s += T(240, 240, 'हर नक्शे के कोने में तारीख़ और स्रोत · राजनीतिक मतभेद: हम पक्ष नहीं लेते', { size: 11, w: 600, anchor: 'middle' });
  return page(s + tag('S1 (2005), S8 + S9 (23 मई 2025), आकृतियाँ S11 (2021) · मूल आकृति वही, सिर्फ़ लेबल बदलते हैं'));
};

// p08: three inputs
P.p08 = () => {
  const items = [['1', 'लकड़ी', 'हाला (Wrightia tinctoria)', (x, y) => `${R(x - 7, y - 10, 14, 52, { fill: '#8A5A33', rx: 3 })}<circle cx="${x}" cy="${y - 18}" r="26" fill="#3F8F5A"/><circle cx="${x - 16}" cy="${y - 6}" r="18" fill="#4FA56B"/><circle cx="${x + 17}" cy="${y - 8}" r="17" fill="#2F7A49"/>`],
    ['2', 'लाख', 'कीड़े का स्राव → छड़', (x, y) => `${R(x - 38, y - 6, 76, 14, { fill: '#C8401F', rx: 5 })}${R(x - 38, y - 6, 20, 14, { fill: '#F2792C', rx: 5 })}${R(x - 30, y + 14, 60, 12, { fill: '#0B6E73', rx: 5 })}`],
    ['3', 'पत्ता', 'चमक के लिए', (x, y) => `<path d="M ${x - 34} ${y + 20} Q ${x - 10} ${y - 40} ${x + 36} ${y - 28} Q ${x + 14} ${y + 8} ${x - 34} ${y + 20} z" fill="#6BAF5E" stroke="#2F7A49" stroke-width="2"/><path d="M ${x - 30} ${y + 18} Q ${x} ${y - 6} ${x + 30} ${y - 26}" stroke="#2F7A49" stroke-width="1.5" fill="none"/>`]];
  let s = T(240, 34, 'खिलौने के तीन कच्चे माल', { size: 20, serif: true, anchor: 'middle' });
  items.forEach(([n, a, b, art], i) => {
    const x = 18 + i * 156;
    s += card(x, 54, 136, 170) + `<circle cx="${x + 20}" cy="74" r="13" fill="${C.ink}"/>` + T(x + 20, 79, n, { size: 14, w: 700, fill: C.paper, anchor: 'middle' }) + art(x + 68, 124) + T(x + 68, 190, a, { size: 18, serif: true, anchor: 'middle' }) + T(x + 68, 208, b, { size: 10.5, anchor: 'middle', fill: C.mist });
  });
  return page(s + tag('S1, S3 · तीन कच्चे माल, एक के बाद एक आते हैं'));
};

// p09: hale districts
P.p09 = () => {
  const proj = kproj(...WIN_KAR, 6, 6, 232, 258);
  const hi = new Set(['Ramanagara', 'Mysore', 'Shimoga', 'Chikmagalur', 'Hassan', 'Kodagu']);
  const [px, py] = proj(CHAN);
  return page(`${districts(proj, (n) => (hi.has(n) ? { fill: '#8FCB9B', stroke: '#2F7A49', sw: 1.2 } : {}))}${pin(px, py, C.kesar, 0.9)}
   ${card(250, 22, 222, 128)}${T(262, 46, 'हाला · aale mara', { size: 17, serif: true })}${T(262, 66, 'ivory-wood · Wrightia tinctoria', { size: 11.5, w: 600 })}
   ${lines(262, 90, ['FAO 1991: यहाँ मिलता है:', 'चन्नपटना, रामनगर, मैसूरु, शिमोगा,', 'चिकमगलूरु, हासन, कोडगु'], { size: 11, lh: 15 })}
   ${stamp(361, 186, 'pakka', { w: 130, h: 26, size: 13, text: 'पक्का · S3 (1991)' })}
   ${T(250, 216, 'हरे ज़िले = FAO की सूची (2021 के नाम)', { size: 10.5, fill: C.mist })}${T(250, 232, '"आज कितना बचा है": पता नहीं', { size: 10.5, fill: C.mist })}
   ${tag('S3 · आकृतियाँ S11 · हरा रंग घनत्व नहीं, सिर्फ़ उपस्थिति बताता है')}`);
};

// p10: lac origin, dashed arrows in
P.p10 = () => {
  const proj = kproj(...WIN_KAR, 170, 40, 120, 190);
  const [px, py] = proj(CHAN);
  const states = ['बिहार', 'मध्य प्रदेश', 'महाराष्ट्र', 'ओडिशा', 'उत्तर प्रदेश', 'पश्चिम बंगाल'];
  let s = districts(proj) + pin(px, py, C.kesar, 0.9);
  states.forEach((n, i) => {
    const y = 40 + i * 31;
    s += R(14, y - 12, 96, 24, { fill: '#FFF1E4', stroke: C.kesar, dash: '5 3', rx: 5 }) + T(62, y + 5, n, { size: 12, w: 700, anchor: 'middle', fill: C.kesarDk }) + L(112, y, 168, 52 + i * 26 + (i > 2 ? 10 : 0), C.kesar, 2, '6 4');
  });
  s += `${card(306, 40, 160, 104)}${T(316, 62, 'लाख = कीड़े का स्राव', { size: 12.5, w: 700 })}${lines(316, 82, ['कुसुम जैसे पेड़ों पर जमता है', '1991: ज़्यादातर मध्य प्रदेश से'], { size: 11 })}${T(316, 124, '(FAO; "बंगाल से": एक कारीगर, S5)', { size: 9.5, fill: C.mist })}
   ${stamp(386, 176, 'pata', { w: 140, h: 30, size: 14, text: 'आज: पता नहीं' })}${T(306, 214, 'राज्यों के नक्शे नहीं, सिर्फ़ नाम की पट्टी', { size: 10, fill: C.mist })}`;
  return page(s + tag('S3 (1991), S5 · बिंदीदार = दावा/पुरानी रिपोर्ट'));
};

// p11: hand lathe vs power lathe
P.p11 = () => {
  const half = (x, title, hand) => `${card(x, 40, 222, 176)}${T(x + 111, 62, title, { size: 15, serif: true, anchor: 'middle' })}
    ${R(x + 24, 150, 174, 10, { fill: '#8A5A33', rx: 3 })}${R(x + 70, 118, 82, 32, { fill: '#C8A874', rx: 14 })}${L(x + 56, 134, x + 166, 134, C.ink, 2)}
    ${hand ? `<path d="M ${x + 34} 98 Q ${x + 111} 70 ${x + 188} 98" fill="none" stroke="${C.ink}" stroke-width="2.4"/><path d="M ${x + 34} 98 Q ${x + 111} 104 ${x + 188} 98" fill="none" stroke="${C.mist}" stroke-width="1.6" stroke-dasharray="4 3"/>${T(x + 111, 84, 'धनुष की डोरी', { size: 10, anchor: 'middle', fill: C.mist })}`
      : `${R(x + 150, 90, 40, 30, { fill: C.ink, rx: 4 })}<circle cx="${x + 170}" cy="105" r="9" fill="${C.beam}"/>${L(x + 150, 105, x + 120, 128, C.ink, 2)}${T(x + 111, 84, 'बिजली की मोटर, पट्टा', { size: 10, anchor: 'middle', fill: C.mist })}`}
    ${T(x + 111, 184, hand ? 'पत्री (हाथ का खराद)' : 'बिजली का खराद', { size: 12, w: 700, anchor: 'middle' })}${T(x + 111, 202, hand ? 'पूरी तरह हाथ: ~150 कारीगर (2024)' : 'छोटे कारख़ाने, दोनों हाथ खाली', { size: 10, anchor: 'middle', fill: C.mist })}`;
  return page(half(12, 'हाथ से', true) + half(246, 'बिजली से', false) + tag('S3 (1991), S6 (जनवरी 2024) · चित्र योजनाबद्ध'));
};

// p12: lac stick prep
P.p12 = () => {
  const steps = [['1', 'गरम करो,', 'नरम करो'], ['2', 'सफ़ेद पाउडर', '+ रंग मिलाओ'], ['3', '15-20 सेमी', 'की छड़ें काटो']];
  let s = T(240, 32, 'लाख की छड़', { size: 20, serif: true, anchor: 'middle' });
  steps.forEach((st, i) => {
    const x = 16 + i * 156;
    s += card(x, 50, 136, 130) + `<circle cx="${x + 20}" cy="70" r="13" fill="${C.ink}"/>` + T(x + 20, 75, st[0], { size: 14, w: 700, fill: C.paper, anchor: 'middle' }) + T(x + 68, 146, st[1], { size: 14, w: 700, anchor: 'middle' }) + T(x + 68, 164, st[2], { size: 14, w: 700, anchor: 'middle' });
    s += i === 0 ? `<path d="M ${x + 40} 118 q 28 -26 56 0" fill="none" stroke="${C.kesar}" stroke-width="4"/><path d="M ${x + 46} 108 q 22 -22 44 0" fill="none" stroke="${C.kesar}" stroke-width="3" opacity=".6"/>${R(x + 38, 118, 60, 12, { fill: '#C8401F', rx: 6 })}`
      : i === 1 ? `<circle cx="${x + 50}" cy="108" r="16" fill="#F1F1EE" stroke="${C.ink}" stroke-width="2"/><circle cx="${x + 88}" cy="108" r="16" fill="#C8401F" stroke="${C.ink}" stroke-width="2"/>${T(x + 69, 114, '+', { size: 18, w: 700, anchor: 'middle' })}`
        : `${[0, 1, 2].map((k) => R(x + 26, 88 + k * 14, 84 - k * 8, 9, { fill: ['#0B6E73', '#F2792C', '#C8401F'][k], rx: 4 })).join('')}`;
    if (i < 2) s += L(x + 138, 115, x + 152, 115) + arrowHead(x + 156, 115, 0);
  });
  s += `${R(16, 196, 140, 26, { fill: C.white, stroke: C.ink, rx: 5 })}${T(86, 214, 'छड़ की उम्र: ~1 महीना', { size: 12, w: 700, anchor: 'middle' })}${stamp(340, 208, 'pakka', { w: 150, h: 28, size: 13, text: 'FAO 1991 के मुताबिक़' })}`;
  return page(s + tag('S3 (c. 1991): "आज भी वैसे ही?" जाँचा नहीं गया'));
};

// p13: friction cross-section
P.p13 = () => `${page(`${T(240, 32, 'घर्षण → गर्मी → पिघलना', { size: 20, serif: true, anchor: 'middle' })}
   <defs><radialGradient id="g13"><stop offset="0" stop-color="#FFF3D0"/><stop offset=".5" stop-color="#FFC46B" stop-opacity=".8"/><stop offset="1" stop-color="#FFC46B" stop-opacity="0"/></radialGradient></defs>
   ${R(60, 112, 250, 56, { fill: '#C8A874', stroke: C.ink, sw: 2, rx: 24 })}${R(60, 112, 250, 56, { fill: 'none', stroke: C.ink, rx: 24 })}
   ${[0, 1, 2, 3].map((i) => `<path d="M ${100 + i * 50} 112 q 12 28 0 56" fill="none" stroke="${C.teal}" stroke-width="5" opacity="${0.9 - i * 0.18}"/>`).join('')}
   <g transform="rotate(-28 372 90)">${R(300, 82, 170, 16, { fill: '#C8401F', rx: 4 })}</g><circle cx="262" cy="112" r="30" fill="url(#g13)"/><circle cx="262" cy="112" r="4" fill="#FFF3D0"/>
   ${T(262, 94, 'संपर्क-बिंदु', { size: 11, w: 700, anchor: 'middle' })}${L(44, 140, 56, 140, C.ink, 2)}<path d="M 38 120 q -14 20 0 40" fill="none" stroke="${C.ink}" stroke-width="2"/>${arrowHead(38, 160, 60)}${T(30, 186, 'घूमता है', { size: 11, w: 600 })}
   ${card(24, 206, 432, 40)}${T(240, 231, 'लाख की छड़ घूमती लकड़ी पर दबती है; रगड़ की गर्मी से लाख पिघलकर फैलती है', { size: 12, w: 600, anchor: 'middle' })}`)}
   ${R(330, 38, 140, 24, { fill: C.ink, rx: 4 })}${T(400, 55, 'चुप्पी: 3 सेकंड, सिर्फ़ खराद की आवाज़', { size: 8.6, fill: C.paper, anchor: 'middle', w: 600 })}${tag('S1 (2005 आवेदन), S3 (1991) · दोनों एक ही बात लिखते हैं')}`;

// p14: toys shelf, no deity figures
P.p14 = () => {
  const top = (x, y, c1, c2) => `<path d="M ${x - 20} ${y} h 40 l -20 34 z" fill="${c1}" stroke="${C.ink}" stroke-width="1.5"/><rect x="${x - 22}" y="${y - 10}" width="44" height="12" rx="5" fill="${c2}" stroke="${C.ink}" stroke-width="1.5"/><rect x="${x - 3}" y="${y - 22}" width="6" height="14" fill="${c1}" stroke="${C.ink}" stroke-width="1.2"/>`;
  const elephant = (x, y) => `<ellipse cx="${x}" cy="${y}" rx="30" ry="20" fill="#9AA0AB" stroke="${C.ink}" stroke-width="1.8"/><circle cx="${x + 28}" cy="${y - 8}" r="14" fill="#9AA0AB" stroke="${C.ink}" stroke-width="1.8"/><path d="M ${x + 38} ${y - 2} q 8 14 0 24" fill="none" stroke="${C.ink}" stroke-width="5" stroke-linecap="round"/><rect x="${x - 22}" y="${y + 12}" width="9" height="16" fill="#9AA0AB" stroke="${C.ink}"/><rect x="${x + 8}" y="${y + 12}" width="9" height="16" fill="#9AA0AB" stroke="${C.ink}"/><rect x="${x - 10}" y="${y - 14}" width="30" height="10" rx="4" fill="#C8401F"/>`;
  const fruit = (x, y, c) => `<circle cx="${x}" cy="${y}" r="13" fill="${c}" stroke="${C.ink}" stroke-width="1.6"/><path d="M ${x} ${y - 13} q 6 -8 12 -6" fill="none" stroke="#2F7A49" stroke-width="3"/>`;
  const beads = (x, y) => ['#C8401F', '#0B6E73', '#E8A33D', '#F2792C', '#6B3FA0', '#2F7A49'].map((c, i) => `<circle cx="${x + i * 15}" cy="${y + Math.sin(i / 1.2) * 6}" r="8" fill="${c}" stroke="${C.ink}" stroke-width="1.3"/>`).join('');
  return page(`${T(240, 30, 'दिखाए जाने वाले खिलौने', { size: 18, serif: true, anchor: 'middle' })}
   ${R(20, 168, 440, 8, { fill: '#8A5A33', rx: 3 })}${elephant(86, 138)}${top(176, 134, '#0B6E73', '#E8A33D')}${top(222, 134, '#C8401F', '#F2792C')}${fruit(278, 156, '#F2792C')}${fruit(306, 156, '#6BAF5E')}${fruit(334, 156, '#C8401F')}${beads(366, 150)}
   ${card(20, 192, 440, 52, { dash: '6 4' })}${T(34, 214, 'नियम: देवी-देवताओं के रूप वाले खिलौने स्क्रीन पर नहीं।', { size: 13, w: 700 })}${T(34, 232, 'FAO की सूची में पौराणिक किरदारों वाली गुड़ियाँ हैं; हम उन्हें नहीं चुनते [S3]', { size: 10.5, fill: C.mist })}
   ${tag('फ़ोटो चुनने का नियम: SOURCES-IMAGES.md · यहाँ चित्र योजनाबद्ध हैं')}`);
};

// p15: three sources on colour
P.p15 = () => {
  const cs = [['1991', 'FAO', 'एनिलीन रंग (रोडामीन, ऑरामीन…)', '+ लिथोपोन (सफ़ेद पाउडर)'], ['2005', 'GI आवेदन', 'लिथोपोन का ज़िक्र;', '"सल्फ़र की जगह"'], ['बिना तारीख़', 'पर्यटन पन्ना', '"वनस्पति रंग"', '(vegetal dyes)']];
  let s = T(240, 28, 'रंग किस चीज़ के? तीन पन्ने', { size: 19, serif: true, anchor: 'middle' });
  cs.forEach((c, i) => {
    const x = 14 + i * 157;
    s += card(x, 44, 142, 126) + R(x + 8, 52, 70, 20, { fill: C.ink, rx: 4 }) + T(x + 43, 67, c[0], { size: 11.5, w: 700, fill: C.paper, anchor: 'middle' }) + T(x + 71, 96, c[1], { size: 14, serif: true, anchor: 'middle' }) + lines(x + 71, 122, [c[2], c[3]], { size: 10.2, anchor: 'middle', lh: 16, w: 600 });
  });
  s += stamp(240, 208, 'pata', { w: 240, h: 40, size: 22, rot: -2, text: 'आज के रंग: पता नहीं' }) + T(240, 246, 'कारीगर: "ग़ैर-रासायनिक रंग, ख़ुद बनाते हैं" (S5) = दावा', { size: 10.5, anchor: 'middle', fill: C.mist });
  return page(s + tag('S3, S1, S4, S5 · कोई जाँच-रिपोर्ट नहीं खुली'));
};

// p16: empty timeline
P.p16 = () => {
  const x = (yr) => 30 + (yr - 1700) / 330 * 420;
  let s = T(240, 32, 'शुरुआत किसने की? तीन जवाब', { size: 19, serif: true, anchor: 'middle' }) + L(30, 140, 450, 140, C.ink, 3);
  [1700, 1800, 1900, 2000].forEach((y) => { s += L(x(y), 134, x(y), 146, C.ink, 2) + T(x(y), 164, String(y), { size: 11, w: 700, anchor: 'middle' }); });
  [[x(1790), '1'], [x(1895), '2'], [x(1910), '3']].forEach(([cx, n], i) => { s += `<circle cx="${cx}" cy="${i === 2 ? 108 : 118}" r="14" fill="none" stroke="${C.ink}" stroke-width="2.2" stroke-dasharray="4 3"/>` + T(cx, (i === 2 ? 108 : 118) + 5, n, { size: 14, w: 700, anchor: 'middle' }); });
  s += ISHU('think', 14, 168, 100) + T(130, 214, 'ईशु: "मैंने तीन जवाब सुने हैं।"', { size: 13, w: 600 }) + T(130, 236, 'तीनों को एक ही रेखा पर रखेंगे: ठोस = दस्तावेज़, बिंदीदार = दावा', { size: 10.5, fill: C.mist });
  return page(s + tag('अक्ष 1700 से 2026; यहाँ सिर्फ़ ढाँचा'));
};

// p17: first answer, dashed
P.p17 = () => {
  const x = (yr) => 30 + (yr - 1700) / 330 * 420;
  return page(`${L(30, 200, 450, 200, C.ink, 3)}${[1700, 1800, 1900, 2000].map((y) => L(x(y), 194, x(y), 206) + T(x(y), 222, String(y), { size: 10.5, w: 700, anchor: 'middle' })).join('')}
   ${T(240, 28, 'पहला जवाब: 18वीं सदी', { size: 18, serif: true, anchor: 'middle' })}
   ${card(40, 44, 400, 72, { dash: '7 4' })}${T(54, 68, 'पर्यटन पन्ना (भारत सरकार, बिना तारीख़): टीपू सुल्तान ने', { size: 12, w: 700 })}${T(54, 86, 'फ़ारस के कारीगरों को स्थानीय कारीगर सिखाने बुलाया', { size: 12, w: 700 })}${T(54, 105, 'दावा · S4', { size: 10.5, fill: C.kesarDk, w: 700 })}
   ${card(40, 126, 400, 52, { dash: '7 4' })}${T(54, 148, 'सहापीडिया में बात करने वाले बँटे हैं: कुछ कहते हैं कारीगर आए,', { size: 11.5, w: 600 })}${T(54, 166, 'कुछ कहते हैं सुल्तान ने फ़ारसी व्यापारियों को ख़रीदने बुलाया · S5', { size: 11.5, w: 600 })}
   ${L(x(1790), 180, x(1790), 196, C.kesar, 2.4, '4 3')}${dot(x(1790), 200, 5, C.kesar, '#FFF1E4')}
   ${tag('कोई चित्र या मूर्ति नहीं: सिर्फ़ पाठ-कार्ड · S4, S5')}`);
};

// p18: second answer, solid
P.p18 = () => {
  const x = (yr) => 30 + (yr - 1850) / 200 * 420;
  return page(`${L(30, 200, 450, 200, C.ink, 3)}${[1850, 1900, 1950, 2000].map((y) => L(x(y), 194, x(y), 206) + T(x(y), 222, String(y), { size: 10.5, w: 700, anchor: 'middle' })).join('')}
   ${T(240, 28, 'दूसरा जवाब: बीसवीं सदी के शुरू में', { size: 18, serif: true, anchor: 'middle' })}
   ${card(24, 44, 208, 108)}${T(36, 68, '1892: चित्रगार कारीगर', { size: 13, w: 700 })}${T(36, 88, 'लकड़ी की खराद का काम', { size: 12, w: 600 })}${stamp(128, 128, 'pakka', { w: 150, h: 24, size: 12, text: 'FAO 1991 · S3' })}
   ${card(248, 44, 208, 108)}${T(260, 68, 'सन 1900 के आसपास', { size: 13, w: 700 })}${lines(260, 88, ['गज़ेटियर (2005 आवेदन में उद्धृत):', 'लकड़ी के खिलौनों का उद्योग', 'बीसवीं सदी के शुरू में उभरा'], { size: 11, w: 600, lh: 15 })}${stamp(352, 138, 'pakka', { w: 150, h: 24, size: 12, text: 'S1 (गज़ेटियर S15 नहीं खुला)' })}
   ${L(x(1892), 160, x(1892), 196, C.teal, 2.4)}${dot(x(1892), 200, 5, C.teal, C.white)}${L(x(1905), 160, x(1905), 196, C.teal, 2.4)}${dot(x(1905), 200, 5, C.teal, C.white)}
   ${tag('S1, S3, (S15) · पर्यटन पन्ना भी यही लिखता है: लाख का उत्पादन 20वीं सदी में')}`);
};

// p19: Bavas Miyan fork
P.p19 = () => {
  const x = (yr) => 30 + (yr - 1880) / 60 * 420;
  return page(`${L(30, 130, 450, 130, C.ink, 3)}${[1880, 1900, 1920, 1940].map((y) => L(x(y), 124, x(y), 136) + T(x(y), 152, String(y), { size: 10.5, w: 700, anchor: 'middle' })).join('')}
   ${T(240, 28, 'तीसरा जवाब: बावस मियाँ', { size: 18, serif: true, anchor: 'middle' })}
   <path d="M ${x(1900)} 130 C ${x(1902)} 100, ${x(1903)} 84, ${x(1904)} 70" fill="none" stroke="${C.kesar}" stroke-width="3" stroke-dasharray="7 5"/><path d="M ${x(1900)} 130 C ${x(1902)} 160, ${x(1903)} 176, ${x(1904)} 190" fill="none" stroke="${C.kesar}" stroke-width="3" stroke-dasharray="7 5"/>
   ${card(x(1905), 48, 190, 44, { dash: '6 4' })}${T(x(1905) + 10, 68, 'जापान, सन 1904 और 1909', { size: 12.5, w: 700 })}${T(x(1905) + 10, 84, 'वंशज, सहापीडिया (S5)', { size: 10.5, fill: C.kesarDk, w: 700 })}
   ${card(x(1905), 168, 190, 44, { dash: '6 4' })}${T(x(1905) + 10, 188, 'पंजाब में लाख सीखा', { size: 12.5, w: 700 })}${T(x(1905) + 10, 204, 'FAO 1991 (S3)', { size: 10.5, fill: C.kesarDk, w: 700 })}
   ${T(x(1914), 126, '†1914 (S5)', { size: 10, anchor: 'middle', fill: C.mist, w: 600 })}
   ${stamp(88, 232, 'pata', { w: 150, h: 26, size: 12.5, text: 'दस्तावेज़ नहीं खुला' })}
   ${tag('S3 और S5 असहमत: हम चुनते नहीं · 1960 के दशक में जापानी सलाहकार: FAO S3')}`);
};

// p20: solid dates timeline
P.p20 = () => {
  const x = (yr) => 28 + (yr - 1890) / 140 * 424;
  const m = [[1902, 'कलाकार प्रशिक्षण\nकेंद्र, चन्नपटना', 'S3', -1], [1964, 'राज्य हस्तशिल्प\nविकास निगम', 'S1', 1], [1977, 'अखिल भारतीय\nहस्तशिल्प बोर्ड', 'S3', -1], [2005, 'GI आवेदन\n14 मार्च', 'S1', 1], [2006, 'GI मान्यता', 'S2', -1], [2021, 'SFURTI क्लस्टर\nस्वीकृत 9 फ़र', 'S7', 1]];
  let s = T(240, 26, 'जिनके दस्तावेज़ खुले', { size: 18, serif: true, anchor: 'middle' }) + L(28, 142, 452, 142, C.ink, 3);
  s += `<g opacity=".4">${dot(x(1790 > 1890 ? 1890 : 1890), 142, 0.1)}${R(30, 218, 190, 24, { fill: 'none', stroke: C.kesar, dash: '5 3', rx: 5 })}${T(125, 235, 'टीपू · जापान · पंजाब: बिंदीदार, पीछे', { size: 10, anchor: 'middle', fill: C.kesarDk })}</g>`;
  m.forEach(([yr, lab, src_, side], i) => {
    const cx = x(yr), up = side < 0, y0 = up ? 70 : 168;
    s += L(cx, 142, cx, up ? y0 + 28 : y0 - 6, C.teal, 2) + dot(cx, 142, 5, C.teal, C.white) + T(cx, up ? y0 - 14 : y0 + 56, String(yr), { size: 12, w: 700, anchor: 'middle' });
    s += lab.split('\n').map((l, k) => T(cx, (up ? y0 + 6 : y0 + 8) + k * 13 + (up ? 0 : 0), l, { size: 9.6, w: 600, anchor: 'middle' })).join('') + T(cx, (up ? y0 + 34 : y0 + 40), '', { size: 8 });
  });
  return page(s + tag('S1, S2, S3, S7 · ठोस = खुले पन्ने; 2005 और 2006 के बीच एक साल का फ़र्क़ आवेदन बनाम मान्यता है'));
};

// p21: dot chart of five counts
P.p21 = () => {
  const xs = (v) => 30 + v / 4200 * 410;
  const pts = [['252', 252, 'SFURTI क्लस्टर\n2022 (S7)', 0], ['868', 868, 'निगम में पंजीकृत\n2005 (S1)', 1], ['1,500+', 1500, 'रामनगर ज़िला\nबिना तारीख़ (S4)', 0], ['1,597', 1597, '1984 सर्वे\n= 1,247 + 350 (S1)', 1], ['4,000', 4000, 'एक 2021 अध्ययन\nMongabay (S6)', 0]];
  let s = T(240, 26, 'कारीगर कितने? पाँच संख्याएँ, पाँच अलग चीज़ें', { size: 16, serif: true, anchor: 'middle' }) + L(30, 140, 440, 140, C.ink, 2.4);
  [0, 1000, 2000, 3000, 4000].forEach((v) => (s += L(xs(v), 135, xs(v), 145) + T(xs(v), 160, String(v), { size: 9.5, anchor: 'middle', fill: C.mist })));
  pts.forEach(([lab, v, desc, lvl]) => {
    const cx = xs(v), up = lvl === 0;
    s += L(cx, 140, cx, up ? 100 : 180, C.ink, 1.2) + `<circle cx="${cx}" cy="140" r="7" fill="${C.teal}" stroke="${C.ink}" stroke-width="2"/>` + T(cx, up ? 62 : 218, lab, { size: 15, serif: true, anchor: 'middle' });
    s += desc.split('\n').map((l, k) => T(cx, (up ? 76 : 232) + k * 12, l, { size: 9, anchor: 'middle', fill: C.slate, w: 600 })).join('');
  });
  return page(s + tag('बिंदु = एक गिनती, एक तारीख़। कोई रेखा नहीं। 1,597 हमारा जोड़ है; 252 में 42 महिलाएँ (S7)'));
};

// p22: refused trend line
P.p22 = () => {
  const xs = (v) => 40 + v / 4200 * 400;
  const dots = [[252, 190], [868, 150], [1500, 118], [1597, 170], [4000, 70]];
  let s = T(240, 28, 'रेखा नहीं, बिंदु', { size: 22, serif: true, anchor: 'middle' }) + R(24, 44, 432, 190, { fill: C.white, stroke: C.ink, rx: 8 });
  dots.forEach(([v, y]) => (s += `<circle cx="${xs(v)}" cy="${y + 20}" r="7" fill="${C.teal}" stroke="${C.ink}" stroke-width="2"/>`));
  s += `<path d="M ${xs(252)} 210 L ${xs(868)} 170 L ${xs(1500)} 138 L ${xs(1597)} 190 L ${xs(4000)} 90" fill="none" stroke="${C.kesar}" stroke-width="3" stroke-dasharray="7 5"/>`;
  s += `<g stroke="${C.sindoor || '#C8401F'}" stroke-width="10" stroke-linecap="round" opacity=".92"><line x1="140" y1="70" x2="360" y2="220"/><line x1="360" y1="70" x2="140" y2="220"/></g>`;
  s += T(240, 258, '"घट रहे हैं / बढ़ रहे हैं": ये संख्याएँ यह नहीं कह सकतीं', { size: 11.5, w: 600, anchor: 'middle' });
  return page(s);
};

// p23: GI application and recognition
P.p23 = () => page(`${T(240, 28, 'जी-आई: तारीख़ें', { size: 19, serif: true, anchor: 'middle' })}
  ${card(24, 44, 200, 150)}${T(124, 70, 'GEOGRAPHICAL INDICATION', { size: 9.5, w: 700, anchor: 'middle', fill: C.mist })}${T(124, 84, 'REGISTRY, चेन्नई', { size: 9.5, w: 700, anchor: 'middle', fill: C.mist })}
  ${R(52, 100, 144, 52, { fill: 'none', stroke: C.teal, sw: 2.4, rx: 5 })}${T(124, 122, '14 MAR 2005', { size: 17, w: 700, anchor: 'middle', fill: C.teal })}${T(124, 142, 'आवेदन पर मुहर (S1)', { size: 10, anchor: 'middle', fill: C.teal, w: 600 })}${T(124, 180, 'आवेदक: KSHDC, Form GI-1', { size: 10, anchor: 'middle', fill: C.mist })}
  ${arrowHead(248, 120, 0)}${L(228, 120, 244, 120)}
  ${card(262, 44, 194, 150)}${T(359, 74, '2006', { size: 34, serif: true, anchor: 'middle' })}${T(359, 96, 'GI मान्यता', { size: 14, w: 700, anchor: 'middle' })}${lines(359, 120, ['PIB: "सिर्फ़ चन्नपटना क्षेत्र के', 'लकड़ी के खिलौने, लाख-कला से"', '(4 अगस्त 2026, S2)'], { size: 10.5, anchor: 'middle', lh: 14, w: 600 })}
  ${stamp(240, 222, 'pakka', { w: 220, h: 28, size: 13, text: 'रजिस्ट्री का पन्ना: S1 में नहीं, S2 में हाँ' })}
  ${tag('S1, S2, S4 · रजिस्ट्री की अपनी प्रविष्टि (क्रमांक, तारीख़) NOT-OPENED')}`);

// p24: GI area question
P.p24 = () => {
  const proj = kproj(76.9, 77.7, 12.35, 13.05, 8, 8, 300, 244);
  const [px, py] = proj(CHAN), [nx, ny] = proj([77.26, 12.62]);
  return page(`${clip('c24', 8, 8, 300, 244)}${districts(proj, (n) => (n === 'Ramanagara' ? { fill: '#F6E3CC' } : {}), 'c24')}${R(8, 8, 300, 244, { stroke: C.ink, sw: 2, rx: 6 })}
   <circle cx="${px}" cy="${py}" r="24" fill="rgba(242,121,44,.12)" stroke="${C.kesar}" stroke-width="2.4" stroke-dasharray="6 4"/>${pin(px, py, C.kesar, 0.8)}
   ${dot(nx + 22, ny + 10, 4.5, C.ink, C.warm)}${T(nx + 30, ny + 14, 'नीलासंद्रा', { size: 10.5, w: 700 })}${L(px + 12, py + 4, nx + 18, ny + 9, C.kesar, 1.8, '4 3')}${T(px - 4, py + 40, '~6 किमी (S5)', { size: 9.5, fill: C.mist, w: 600 })}
   ${card(320, 22, 152, 100, { dash: '6 4' })}${T(330, 42, 'आवेदन में माँगा गया', { size: 11.5, w: 700, fill: C.kesarDk })}${lines(330, 62, ['"चन्नपटना शहर,', 'नगरपालिका सीमा के भीतर"', '(2005, S1)'], { size: 11, lh: 15, w: 600 })}
   ${stamp(396, 164, 'pata', { w: 140, h: 38, size: 15, text: 'मंज़ूर इलाक़ा: पता नहीं' })}${T(320, 206, 'हम नहीं कह रहे कि कोई बाहर है;', { size: 10, fill: C.mist })}${T(320, 220, 'रजिस्ट्री की प्रविष्टि नहीं खुली।', { size: 10, fill: C.mist })}
   ${tag('S1, S5 · वृत्त और बिंदु योजनाबद्ध हैं, सीमा नहीं')}`);
};

// p25: recap map with three kinds of marks
P.p25 = () => {
  const proj = kproj(...WIN_COR, 8, 8, 280, 244);
  const [px, py] = proj(CHAN), [bx, by] = proj(BLR), [mx, my] = proj(MYS);
  return page(`${clip('c25', 8, 8, 280, 244)}${districts(proj, () => ({}), 'c25')}${R(8, 8, 280, 244, { stroke: C.ink, sw: 2, rx: 6 })}
   ${L(bx, by, px, py, C.teal, 3)}${L(px, py, mx, my, C.teal, 3)}${L(px, py, px - 60, py + 70, C.kesar, 2.6, '7 5')}${L(px, py, px - 20, py - 70, C.kesar, 2.6, '7 5')}${pin(px, py, C.kesar)}
   ${stamp(px - 110, py + 90, 'pata', { w: 96, h: 22, size: 11, rot: -3 })}
   ${card(300, 22, 172, 62)}${L(310, 40, 350, 40, C.teal, 3)}${T(358, 44, 'पक्का', { size: 13, w: 700 })}${T(310, 68, 'तारीख़ें · प्रक्रिया · GI की मुहर', { size: 10.5 })}
   ${card(300, 94, 172, 62, { dash: '6 4' })}${L(310, 112, 350, 112, C.kesar, 3, '7 5')}${T(358, 116, 'दावा', { size: 13, w: 700 })}${T(310, 140, 'टीपू · जापान · पंजाब', { size: 10.5 })}
   ${card(300, 166, 172, 62)}${stamp(334, 188, 'pata', { w: 52, h: 18, size: 10, rot: 0 })}${T(364, 192, 'पता नहीं', { size: 13, w: 700 })}${T(310, 216, 'आज के रंग · लाख · GI इलाक़ा', { size: 10.5 })}
   ${tag('S1 · S2 · S3 · S5 · S11 · तारीख़: 27 अक्टू 2026')}`);
};

// p26: next three and sign-off
P.p26 = () => page(`${T(240, 30, 'अगला नक्शा किसका?', { size: 20, serif: true, anchor: 'middle' })}
  ${['कोल्हापुरी चप्पल', 'मिथिला मखाना', 'मैसूर सिल्क'].map((n, i) => card(20 + i * 112, 48, 102, 74) + T(71 + i * 112, 80, n, { size: 13, w: 700, anchor: 'middle' }) + T(71 + i * 112, 100, 'उम्मीदवार', { size: 10, anchor: 'middle', fill: C.mist }) + T(71 + i * 112, 114, '(तय नहीं)', { size: 10, anchor: 'middle', fill: C.mist })).join('')}
  <g>${R(362, 48, 100, 74, { fill: C.ink, rx: 12 })}${T(412, 80, 'मेरा ज़िला!', { size: 15, serif: true, fill: C.paper, anchor: 'middle' })}${T(412, 100, 'कमेंट में लिखो', { size: 10, fill: '#A9B2C0', anchor: 'middle' })}</g>
  ${ISHU('talk', 10, 130, 130)}${IVAI('talk', 336, 130, 130)}${R(150, 170, 176, 48, { fill: C.ink, rx: 10 })}${T(238, 200, 'नक्शा खोलो, सच देखो।', { size: 16, serif: true, fill: C.paper, anchor: 'middle' })}
  ${tag('जानकारी है, सलाह नहीं · आवाज़ें कंप्यूटर-जनित · सारे स्रोत डिस्क्रिप्शन में')}`);

// ---------- sheet assembly ----------
const timeById = Object.fromEntries(timing.shots.map((s) => [s.id, s]));
const mmss = (x) => { x = Math.round(x); return `${Math.floor(x / 60)}:${String(x % 60).padStart(2, '0')}`; };
const clipT = (s, n) => { if (s.length <= n) return s; const cut = s.slice(0, n); const i = cut.lastIndexOf(' '); return cut.slice(0, i > n * 0.6 ? i : n).trimEnd() + '…'; };
const panelIds = Object.keys(P).sort();
const defs = `<defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="#DCDDE0"/><line x1="0" y1="0" x2="0" y2="6" stroke="${C.grey}" stroke-width="2.2"/></pattern></defs>`;
const cards = panelIds.map((pid, i) => {
  const sh = src.shots.find((s) => s.panel === pid);
  if (!sh) throw new Error('no shot for panel ' + pid);
  const t = timeById[sh.id];
  const codes = [...new Set(sh.nums.flatMap((n) => n[1].split(',').map((x) => x.trim())))].join(', ');
  return `<figure class="card"><div class="badge">${i + 1}</div><svg viewBox="0 0 480 270" xmlns="http://www.w3.org/2000/svg">${P[pid]()}</svg>
  <figcaption><div class="meta"><b>Shot ${sh.id}</b> · ${esc(sh.who)} · ${mmss(t.start)} · ${Math.round(t.dur)} s · ${esc(src.chapters[sh.ch].roman.split(':')[0])}</div>
  <div class="vo">${esc(clipT(sh.vo, 150))}</div><div class="rom">${esc(clipT(sh.cap, 130))}</div>
  <div class="src">Tool: ${esc(clipT(sh.tool, 48))}${codes ? ` · Sources: ${esc(codes)}` : ''}${sh.beat ? ` · <i>${esc(clipT(sh.beat, 46))}</i>` : ''}</div></figcaption></figure>`;
}).join('\n');

const fontCss = `@font-face{font-family:Hind;font-weight:400;src:url(fonts/Hind-Regular.ttf)}
@font-face{font-family:Hind;font-weight:600;src:url(fonts/Hind-SemiBold.ttf)}
@font-face{font-family:Hind;font-weight:700;src:url(fonts/Hind-Bold.ttf)}
@font-face{font-family:Tiro;font-weight:400;src:url(fonts/TiroDevanagariHindi-Regular.ttf)}`;
const html = `<!doctype html><html lang="hi"><head><meta charset="utf-8"><title>Channapatna episode: storyboard sheet</title><meta name="viewport" content="width=device-width,initial-scale=1">
<style>
${fontCss}
:root{--paper:${C.paper};--ink:${C.ink};--slate:${C.mist};--teal:${C.teal};--kesar:${C.kesar}}
*{box-sizing:border-box}body{margin:0;background:var(--paper);color:var(--ink);font-family:Hind,sans-serif}
header{padding:28px 32px 10px;display:flex;gap:28px;align-items:flex-end;justify-content:space-between;flex-wrap:wrap}
h1{font-family:Tiro,serif;font-weight:400;font-size:34px;margin:0 0 4px}.sub{color:#3A4658;font-size:14px;max-width:880px;line-height:1.45}
.key{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.pill{font-family:Tiro;padding:4px 12px;border-radius:5px;font-size:15px;border:2px solid}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;padding:12px 32px 28px}
.card{margin:0;background:#FFFDF8;border:2px solid var(--ink);border-radius:10px;position:relative;overflow:hidden}
.card svg{display:block;width:100%;height:auto;border-bottom:2px solid var(--ink)}
.badge{position:absolute;left:8px;top:8px;z-index:2;background:var(--ink);color:var(--paper);width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-weight:700;font-size:14px}
figcaption{padding:10px 12px 12px}.meta{font-size:12px;color:#5A6475;margin-bottom:5px}.vo{font-size:14px;line-height:1.45;font-weight:600}.rom{font-size:12px;color:#3A4658;line-height:1.4;margin-top:4px}.src{font-size:10.5px;color:#5A6475;margin-top:6px;line-height:1.35}
footer{padding:0 32px 30px;font-size:12px;color:#3A4658;line-height:1.5;max-width:1200px}
</style></head><body>
<header><div><h1>चन्नपटना: स्टोरीबोर्ड शीट (ज़िला और शहर, एपिसोड 1)</h1>
<div class="sub">${esc(src.meta.id)} · ${timing.total_mmss} (गणना) · ${timing.words} बोले जाने वाले शब्द · ${src.shots.length} शॉट · ${panelIds.length} मुख्य फ़्रेम. स्थिति-आधार तिथि: ${esc(src.meta.status_asof)}. फ़्रेम हाथ से बने ढाँचे हैं; असली फ़ोटो SOURCES-IMAGES.md की अनुमति-सूची से आएँगी. नक्शों में कोई भारत-रूपरेखा नहीं।</div></div>
<div class="key"><span class="pill" style="background:${C.teal};border-color:${C.teal};color:#fff">पक्का</span><span class="pill" style="background:#FFF1E4;border-color:${C.kesar};border-style:dashed;color:${C.kesarDk}">दावा</span><span class="pill" style="background:repeating-linear-gradient(45deg,#DCDDE0 0 4px,#8C929C 4px 6px);border-color:#8C929C">पता नहीं</span></div></header>
<svg width="0" height="0" style="position:absolute">${defs}</svg>
<div class="grid">${cards}</div>
<footer>Frames are numbered in video order. Time = start of the shot in the computed ${timing.total_mmss} timeline (words ÷ 2.45 per second, plus 0.3 s per line, plus silent holds). Source codes (S1, S2, ...) are listed in FACT-CHECK.md. District shapes: geoBoundaries (William &amp; Mary geoLab), ODbL 1.0, boundary year 2021; schematic, not current. Characters: ivai-cast Ishu and IV-AI. Fonts: Hind and Tiro Devanagari Hindi (SIL OFL 1.1).</footer>
</body></html>`;
fs.writeFileSync(path.join(root, 'storyboard-sheet.html'), html, 'utf8');

// ---------- thumbnail concept ----------
const tproj = kproj(...WIN_KAR, 880, 60, 260, 330);
const [tpx, tpy] = tproj(CHAN);
const thumb = `<!doctype html><html><head><meta charset="utf-8"><title>Thumbnail concept</title><style>${fontCss}html,body{margin:0;background:${C.night}}svg{display:block}</style></head><body>
<svg width="1280" height="720" viewBox="0 0 1280 720" xmlns="http://www.w3.org/2000/svg">${defs}
<defs><radialGradient id="tg"><stop offset="0" stop-color="#FFF3D0"/><stop offset=".35" stop-color="#FFC46B" stop-opacity=".85"/><stop offset="1" stop-color="#FFC46B" stop-opacity="0"/></radialGradient>
<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#171B23"/><stop offset="1" stop-color="#0E1117"/></linearGradient></defs>
<rect width="1280" height="720" fill="url(#bg)"/>
<g opacity=".95">${districts(tproj, () => ({ fill: '#222833', stroke: '#3A4352', sw: 1.2 }))}</g>
<g transform="translate(${tpx} ${tpy})"><circle r="46" fill="url(#tg)"/><circle r="9" fill="#FFF3D0"/></g>
<g transform="translate(120 330)">
  ${[['#E8A33D', 120], ['#C8401F', 104], ['#0B6E73', 88], ['#F2792C', 70]].map(([c, w], i) => `<path d="M ${-w} ${230 - i * 52} q ${w} 54 ${w * 2} 0 v -52 q ${-w} 54 ${-w * 2} 0 z" fill="${c}"/>`).join('')}
</g>
<g transform="rotate(-18 700 330)"><rect x="520" y="316" width="420" height="34" rx="9" fill="#C8401F"/><rect x="520" y="316" width="90" height="34" rx="9" fill="#F2792C"/></g>
<circle cx="500" cy="338" r="70" fill="url(#tg)"/><circle cx="500" cy="338" r="9" fill="#FFF3D0"/>
<text x="70" y="190" font-size="150" font-family="Tiro" fill="#F3EEE4">रंग</text>
<text x="70" y="330" font-size="150" font-family="Tiro" fill="#F3EEE4">पिघलता है</text>
<rect x="76" y="352" width="560" height="10" rx="5" fill="#19D3C5"/>
<text x="76" y="690" font-size="54" font-family="Hind" font-weight="700" fill="#FFC46B">चन्नपटना के खिलौने</text>
</svg></body></html>`;
fs.writeFileSync(path.join(root, 'thumbnail-concept.html'), thumb, 'utf8');

// ---------- render ----------
const require = createRequire(import.meta.url);
let chromium;
try { ({ chromium } = require('playwright')); } catch { ({ chromium } = require(path.join(process.env.NODE_PATH || '/opt/node22/lib/node_modules', 'playwright'))); }
const browser = await chromium.launch();
const pg = await browser.newPage({ viewport: { width: 1500, height: 900 }, deviceScaleFactor: 1.5 });
await pg.goto('file://' + path.join(root, 'storyboard-sheet.html'));
await pg.evaluate(() => document.fonts.ready);
await pg.waitForTimeout(500);
await pg.screenshot({ path: path.join(root, 'storyboard-sheet.png'), fullPage: true });
const p2 = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
await p2.goto('file://' + path.join(root, 'thumbnail-concept.html'));
await p2.evaluate(() => document.fonts.ready);
await p2.waitForTimeout(300);
await p2.screenshot({ path: path.join(root, 'thumbnail-concept.png') });
await browser.close();
console.log('built', panelIds.length, 'panels');
