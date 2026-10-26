// Brand art for the IV-AI channel-2 kit: the pin mark, wordmark, Devanagari lockup, the sample map plane and the hologram map table.
import { color as C, art as A } from './tokens.mjs';
import { textPath } from './text.mjs';
import { f1, finish, linear, radial, blurFilter, part, rng, id } from './lit.mjs';
import { ISHU } from './cast-ishu.mjs';
import { IVAI } from './cast-ivai.mjs';

export const CAST = { ishu: ISHU, ivai: IVAI };
// tight content boxes on the 1024 board (for placing full figures)
export const FULL = { ishu: { x: 130, y: 70, w: 830, h: 925 }, ivai: { x: 90, y: 160, w: 860, h: 800 } };
export const f = f1;

/** place a full figure into a box of height h at (x, y); flip mirrors it */
export function placeCast(who, pose, x, y, h, { mouth = null, flip = false, outfit = 'everyday', blink = false } = {}) {
  const b = FULL[who], w = (b.w * h) / b.h;
  const inner = CAST[who].draw(pose, { mouth: mouth ?? CAST[who].rig.poses[pose].mouth, blink, outfit });
  return { w, h, svg: `<svg x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" viewBox="${b.x} ${b.y} ${b.w} ${b.h}" overflow="visible"><g${flip ? ` transform="translate(${b.x * 2 + b.w},0) scale(-1,1)"` : ''}>${inner}</g></svg>` };
}
/** head-and-orb crop of IV-AI or head-and-shoulders crop of Ishu */
export function placeFace(who, pose, x, y, size, { mouth = 'X' } = {}) {
  const box = CAST[who].faceBox(pose);
  const inner = CAST[who].draw(pose, { mouth, outfit: 'everyday' });
  return `<svg x="${f(x)}" y="${f(y)}" width="${f(size)}" height="${f((size * box.h) / box.w)}" viewBox="${box.x} ${box.y} ${box.w} ${box.h}" overflow="hidden">${inner}</svg>`;
}

// ---------------------------------------------------------------- the pin mark: orb + V point, face = eyes + I + V
export function pinPath(cx, cy, r) {
  return `M${f(cx - r * 0.87)},${f(cy + r * 0.5)} A${r},${r} 0 1 1 ${f(cx + r * 0.87)},${f(cy + r * 0.5)} Q${f(cx + r * 0.5)},${f(cy + r * 1.12)} ${cx},${f(cy + r * 2.02)} Q${f(cx - r * 0.5)},${f(cy + r * 1.12)} ${f(cx - r * 0.87)},${f(cy + r * 0.5)} Z`;
}
/** the mark centred on (cx,cy) of the orb, radius r; height of pin = about 3 r */
export function pinMark(cx, cy, r, { face = true, ring = false } = {}) {
  const g = radial([[0, A.core], [0.35, '#C6FBF2'], [0.62, A.glass], [0.9, C.beam], [1, '#0E9A9A']], { cx: 0.5, cy: 0.42, r: 0.62 });
  let s = part(pinPath(cx, cy, r), { base: g, shade: '#0B6E73', lit: '#FFE9B0', rim: '#D5FFFA', key: [-0.8, -0.9], rimDir: [1, -0.3], shadowW: r * 0.24, rimW: Math.max(2, r * 0.04), litOp: 0.45 });
  s += `<ellipse cx="${f(cx - r * 0.38)}" cy="${f(cy - r * 0.58)}" rx="${f(r * 0.34)}" ry="${f(r * 0.17)}" transform="rotate(-30 ${f(cx - r * 0.38)} ${f(cy - r * 0.58)})" fill="#fff" opacity="0.5" filter="url(#${blurFilter(r * 0.03)})"/>`;
  if (face) {
    const k = r / 180, ink = A.inkFace;
    s += `<g transform="translate(${f(cx)},${f(cy)}) scale(${f(k * 1.1)})"><ellipse cx="-68" cy="-26" rx="26" ry="35" fill="${ink}"/><ellipse cx="68" cy="-26" rx="26" ry="35" fill="${ink}"/><circle cx="-76" cy="-40" r="9" fill="#fff"/><circle cx="60" cy="-40" r="9" fill="#fff"/>` +
      `<rect x="-10" y="-46" width="20" height="74" rx="10" fill="${ink}"/><path d="M-50,58 L0,86 L50,58" fill="none" stroke="${ink}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  }
  return s;
}
// ---------------------------------------------------------------- wordmark: custom I and V (the face's nose and mouth) + "-AI" in Hind Bold
export function wordmark(size = 200, { ink = C.paper, accent = C.beam, devanagari = true, devColor = C.mist, devScale = 0.4 } = {}) {
  const fam = 'display';
  const ai = textPath('AI', { family: fam, size });
  const iGlyph = textPath('I', { family: fam, size });
  const cap = ai.y2 - ai.y1, stem = iGlyph.x2 - iGlyph.x1;
  const gap = stem * 0.55;
  let x = 0, s = '';
  // I: a rounded bar (the nose)
  s += `<rect x="0" y="0" width="${f(stem * 1.05)}" height="${f(cap)}" rx="${f(stem * 0.5)}" fill="${accent}"/>`;
  x += stem * 1.05 + gap;
  // V: a rounded chevron (the mouth)
  const vw = cap * 0.92, sw = stem * 1.05;
  s += `<path d="M${f(x + sw / 2)},${f(sw / 2)} L${f(x + vw / 2)},${f(cap - sw / 2)} L${f(x + vw - sw / 2)},${f(sw / 2)}" fill="none" stroke="${accent}" stroke-width="${f(sw)}" stroke-linecap="round" stroke-linejoin="round"/>`;
  x += vw + gap * 1.1;
  // hyphen
  s += `<rect x="${f(x)}" y="${f(cap * 0.5 - stem * 0.32)}" width="${f(cap * 0.28)}" height="${f(stem * 0.64)}" rx="${f(stem * 0.2)}" fill="${ink}"/>`;
  x += cap * 0.28 + gap * 1.1;
  s += `<g transform="translate(${f(x - ai.x1)},${f(-ai.y1)})"><path d="${ai.d}" fill="${ink}"/></g>`;
  const W = x + (ai.x2 - ai.x1);
  let H = cap, dev = '';
  if (devanagari) {
    const d = textPath('आईवी-एआई', { family: 'display', size: size * devScale });
    const dh = d.y2 - d.y1, gapY = cap * 0.2;
    dev = `<g transform="translate(${f((W - (d.x2 - d.x1)) / 2 - d.x1)},${f(cap + gapY - d.y1)})"><path d="${d.d}" fill="${devColor}"/></g>`;
    H = cap + gapY + dh;
  }
  return { svg: s + dev, w: W, h: H, cap, stem };
}
export function devLine(str, size, fill, family = 'display') {
  const p = textPath(str, { family, size });
  return { svg: `<g transform="translate(${f(-p.x1)},${f(-p.y1)})"><path d="${p.d}" fill="${fill}"/></g>`, w: p.x2 - p.x1, h: p.y2 - p.y1 };
}
export const at = (x, y, o, cls = '') => `<g${cls ? ` class="${cls}"` : ''} transform="translate(${f(x)},${f(y)})">${o.svg}</g>`;
export function svgWrap(w, h, inner, title) { return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${title}"><title>${title}</title>${finish(inner)}</svg>\n`; }

// ---------------------------------------------------------------- the sample map (schematic: NOT a real place, no India border)
export const MAP = {
  R: 400,
  coast: 'M-300,-400 C-250,-300 -300,-200 -330,-130 C-340,-60 -260,-40 -290,20 C-320,60 -390,70 -360,110 C-330,170 -270,190 -300,240 C-330,300 -290,360 -330,400',
  river: 'M340,-400 C300,-320 340,-240 250,-170 C190,-120 230,-60 140,-30 C60,-4 30,60 -40,70 C-110,80 -150,30 -210,52 C-270,74 -300,110 -344,100',
  railProposed: 'M58,8 C130,-30 200,-80 250,-170 C290,-230 330,-250 372,-300',
  railBuilt: 'M30,-400 C46,-250 70,-120 58,8 C48,110 22,250 -24,400',
  stations: [[58, 8], [250, -170], [372, -300], [44, -190], [-14, 240]],
  city: [40, 14],
};
export function blocks(seed = 7) {
  const r = rng(seed), out = [];
  const [cx, cy] = MAP.city;
  for (let i = 0; i < 46; i++) {
    const a = r() * Math.PI * 2, d = Math.pow(r(), 0.8) * 150;
    const x = cx + Math.cos(a) * d * 1.1, y = cy + Math.sin(a) * d * 0.85;
    if (x < -280) continue;
    out.push({ x, y, w: 10 + r() * 16, h: 6 + (1 - d / 150) * 46 * r() + r() * 8 });
  }
  return out.sort((a, b) => a.y - b.y);
}
/** flat plane content, radius 400, clipped to a disc. `draw` 0..1 draws the river and rail in light (for animation use the ids) */
export function mapPlane({ animated = false, ids = false } = {}) {
  const R = MAP.R, clip = id('mp');
  const grid = Array.from({ length: 11 }, (_, i) => -R + i * (R / 5)).map((v) => `M${v},${-R} V${R} M${-R},${v} H${R}`).join(' ');
  let s = `<clipPath id="${clip}"><circle r="${R}"/></clipPath><g clip-path="url(#${clip})">`;
  s += `<rect x="${-R}" y="${-R}" width="${2 * R}" height="${2 * R}" fill="#0B4E5C"/>`; // sea
  s += `<path d="${MAP.coast} L${R},${R} L${R},${-R} Z" fill="#22394B"/>`;                 // land
  s += `<path d="${MAP.coast}" fill="none" stroke="${C.beam}" stroke-width="5" opacity="0.7"/>`;
  s += `<path d="${grid}" stroke="${C.beam}" stroke-width="1.6" opacity="0.18" fill="none"/>`;
  // built-up area: soft glow + street grid
  const [cx, cy] = MAP.city;
  s += `<ellipse cx="${cx}" cy="${cy}" rx="190" ry="150" fill="${radial([[0, A.coreWarm, 0.45], [1, A.coreWarm, 0]])}"/>`;
  for (let i = -5; i <= 5; i++) s += `<path d="M${cx + i * 30},${cy - 140} V${cy + 140} M${cx - 170},${cy + i * 25} H${cx + 170}" stroke="${C.paper}" stroke-width="1.8" opacity="0.2"/>`;
  // river and rails
  const riverAttr = ids ? ' id="map-river" pathLength="1"' : '', builtAttr = ids ? ' id="map-rail-built" pathLength="1"' : '';
  s += `<path${builtAttr} d="${MAP.railBuilt}" fill="none" stroke="${C.paper}" stroke-width="7" opacity="0.85"/><path d="${MAP.railBuilt}" fill="none" stroke="${C.ink}" stroke-width="3" stroke-dasharray="3 22" opacity="0.9"/>`;
  if (animated) {
    s += `<path id="m-river-glow" d="${MAP.river}" pathLength="1" fill="none" stroke="${C.beam}" stroke-width="22" opacity="0.32" stroke-dasharray="1 1" stroke-dashoffset="1" filter="url(#${blurFilter(8)})"/><path id="m-river" d="${MAP.river}" pathLength="1" fill="none" stroke="${C.beam}" stroke-width="9" stroke-linecap="round" stroke-dasharray="1 1" stroke-dashoffset="1"/>`;
    s += `<mask id="m-rail-mask" maskUnits="userSpaceOnUse" x="-420" y="-420" width="840" height="840"><path id="m-rail-reveal" d="${MAP.railProposed}" pathLength="1" fill="none" stroke="#fff" stroke-width="70" stroke-dasharray="1 1" stroke-dashoffset="1"/></mask>`;
    s += `<g mask="url(#m-rail-mask)"><path d="${MAP.railProposed}" fill="none" stroke="${C.kesar}" stroke-width="24" opacity="0.34" filter="url(#${blurFilter(8)})"/><path d="${MAP.railProposed}" fill="none" stroke="${C.kesar}" stroke-width="12" stroke-linecap="round" stroke-dasharray="30 24"/></g>`;
  } else {
    s += `<path d="${MAP.river}" fill="none" stroke="${C.beam}" stroke-width="20" opacity="0.28" filter="url(#${blurFilter(8)})"/><path${riverAttr} d="${MAP.river}" fill="none" stroke="${C.beam}" stroke-width="9" stroke-linecap="round"/>`;
    s += `<path d="${MAP.railProposed}" fill="none" stroke="${C.kesar}" stroke-width="22" opacity="0.3" filter="url(#${blurFilter(8)})"/><path d="${MAP.railProposed}" fill="none" stroke="${C.kesar}" stroke-width="12" stroke-linecap="round" stroke-dasharray="30 24"/>`;
  }
  for (const [x, y] of MAP.stations) s += `<circle cx="${x}" cy="${y}" r="11" fill="${C.ink}" stroke="${C.paper}" stroke-width="4"/>`;
  return `${s}</g><circle r="${R}" fill="none" stroke="${C.beam}" stroke-width="6" opacity="0.9"/>`;
}
/** the hologram map table, front view, in a 1000 x 600 box. Transparent. */
export function mapTable({ plane = mapPlane(), tall = true, only = 'all' } = {}) {
  const cx = 500, cy = 250, K = 0.26, R = 400;
  let s = '';
  // hologram fog above the plane
  if (tall) s += `<path d="M${cx - R},${cy} L${cx - R * 0.8},${cy - 210} L${cx + R * 0.8},${cy - 210} L${cx + R},${cy} Z" fill="none"/><path d="M${cx - R},${cy} L${cx - R * 0.82},${cy - 230} L${cx + R * 0.82},${cy - 230} L${cx + R},${cy} Z" fill="${linear([[0, C.beam, 0.2], [1, C.beam, 0]], { x1: 0, y1: 1, x2: 0, y2: 0 })}"/>`;
  // light spill on the floor
  s += `<ellipse cx="${cx}" cy="560" rx="470" ry="40" fill="${C.beam}" opacity="0.18" filter="url(#${blurFilter(18)})"/>`;
  // pedestal
  s += part(`M${cx - 130},${cy + 70} L${cx + 130},${cy + 70} L${cx + 190},560 Q${cx},590 ${cx - 190},560 Z`, { base: C.slate, shade: C.abyss, lit: '#566178', rim: A.rimBeam, key: [-0.7, -0.8], rimDir: [1, -0.2], shadowW: 50, rimW: 5, litOp: 0.6 });
  s += `<path d="M${cx - 120},470 H${cx + 120}" stroke="${C.beam}" stroke-width="5" opacity="0.7"/>`;
  // slab thickness
  const slab = `M${cx - R - 26},${cy} A${R + 26},${(R + 26) * K} 0 0 0 ${cx + R + 26},${cy} L${cx + R + 26},${cy + 34} A${R + 26},${(R + 26) * K} 0 0 1 ${cx - R - 26},${cy + 34} Z`;
  s += part(slab, { base: '#2C3340', shade: C.abyss, lit: '#6B7790', rim: A.rimBeam, key: [-0.7, -0.5], rimDir: [1, 0], shadowW: 30, rimW: 4 });
  s += `<ellipse cx="${cx}" cy="${cy}" rx="${R + 26}" ry="${(R + 26) * K}" fill="#3A4352"/>`;
  s += `<ellipse cx="${cx}" cy="${cy}" rx="${R + 12}" ry="${(R + 12) * K}" fill="none" stroke="${C.beam}" stroke-width="3" opacity="0.8"/>`;
  // the map plane (flattened)
  if (only !== 'back-only') s += `<g transform="translate(${cx},${cy}) scale(1,${K})">${plane}</g>`;
  // extruded buildings standing on the plane
  if (only !== 'back-only') for (const b of blocks()) {
    const px = cx + b.x, py = cy + b.y * K;
    s += `<rect x="${f(px - b.w / 2)}" y="${f(py - b.h)}" width="${f(b.w)}" height="${f(b.h)}" fill="${A.glass}" opacity="0.55"/><rect x="${f(px - b.w / 2)}" y="${f(py - b.h - b.w * K * 0.7)}" width="${f(b.w)}" height="${f(b.w * K * 1.4)}" fill="${A.core}" opacity="0.8"/><rect x="${f(px - b.w / 2)}" y="${f(py - b.h)}" width="${f(b.w * 0.34)}" height="${f(b.h)}" fill="#fff" opacity="0.25"/>`;
  }
  return { svg: s, w: 1000, h: 600 };
}
