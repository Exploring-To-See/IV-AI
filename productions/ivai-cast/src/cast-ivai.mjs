// IV-AI (the AI who knows everything and draws the maps): a glass orb head over a V of light,
// the silhouette of a map pin. Face = brows + eyes + an "I" for the nose + a "V" for the mouth, ink on lit glass.
// Two arms of light end in glowing fingertips that sketch maps in the air. Drawn in the lit style (no outlines).
import { art as A, color as C } from './tokens.mjs';
import { part, finish, f1, blurFilter, capsule, smooth, id, linear, radial } from './lit.mjs';

export const POSES = ['talk', 'think', 'surprised', 'point'];
export const MOUTHS = ['X', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const INK = A.inkFace;
const R = 180;                          // orb radius
const ORB = [512, 400];                 // orb centre on the 1024 board
const MOUTH_AT = [0, 64];
export const FS = 1.14;                       // face features are drawn at 1.0 and scaled as one group               // mouth anchor in head-local coordinates
const KEY = [-0.8, -0.9], RIMDIR = [1, -0.3];
// the orb colour field, in head-local user space so a blink patch drawn in another file matches it exactly
const ORB_GRAD = (name) => `<radialGradient id="${name}" gradientUnits="userSpaceOnUse" cx="0" cy="44" r="206"><stop offset="0" stop-color="${A.core}"/><stop offset="0.32" stop-color="#C6FBF2"/><stop offset="0.6" stop-color="${A.glass}"/><stop offset="0.86" stop-color="${C.beam}"/><stop offset="1" stop-color="#0E9A9A"/></radialGradient>`;

const POSE = {
  talk: { tilt: 3, dy: 0, k: 1, gaze: [4, 0], brows: 'friendly', eyes: 'normal', mouth: 'C', ring: -10,
    armL: { S: [316, 566], C: [190, 590], H: [196, 470], hand: 'open' }, armR: { S: [708, 566], C: [850, 590], H: [826, 456], hand: 'open' } },
  think: { tilt: -8, dy: 2, k: 1, gaze: [-9, -10], brows: 'think', eyes: 'normal', mouth: 'A', ring: -16,
    armL: { S: [316, 566], C: [220, 640], H: [250, 700], hand: 'rest' }, armR: { S: [708, 566], C: [800, 650], H: [650, 536], hand: 'tap' } },
  surprised: { tilt: 0, dy: -26, k: 1.05, gaze: [0, -3], brows: 'raised', eyes: 'wide', mouth: 'E', ring: 16,
    armL: { S: [316, 566], C: [170, 520], H: [150, 400], hand: 'open' }, armR: { S: [708, 566], C: [854, 520], H: [874, 400], hand: 'open' }, sparks: true },
  point: { tilt: 6, dy: 0, k: 1, gaze: [11, 0], brows: 'up', eyes: 'normal', mouth: 'B', ring: -6,
    armL: { S: [316, 566], C: [210, 620], H: [230, 690], hand: 'rest' }, armR: { S: [708, 566], C: [830, 520], H: [926, 478], hand: 'point' } },
};

// ---------------------------------------------------------------- mouths: all built from the V
// Local coords: (0,0) is the mouth anchor. Ink on lit glass.
export function mouth(L) { return `<g transform="scale(1.22)">${mouthShape(L)}</g>`; }
function mouthShape(L) {
  const v = (hw, top, bot, extra = '') => `<path d="M${-hw},${top} C${-hw * 0.72},${top + (bot - top) * 0.88} ${-hw * 0.2},${bot} 0,${bot} C${hw * 0.2},${bot} ${hw * 0.72},${top + (bot - top) * 0.88} ${hw},${top} Q0,${top - 12} ${-hw},${top} Z" fill="${INK}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>${extra}`;
  const tongue = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#FF9A7A"/>`;
  const lip = (hw, y) => `<path d="M${-hw},${y} L${hw},${y}" stroke="${A.core}" stroke-width="8" stroke-linecap="round" opacity="0.95"/>`;
  switch (L) {
    case 'X': return `<path d="M-50,-8 L0,16 L50,-8" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>`;
    case 'A': return `<path d="M-46,0 L0,7 L46,0" fill="none" stroke="${INK}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>`;
    case 'B': return v(46, -10, 24);
    case 'C': return v(52, -12, 34, tongue(0, 36, 17, 8));
    case 'D': return v(54, -14, 44, tongue(0, 45, 19, 9));
    case 'E': return `<ellipse cx="0" cy="12" rx="27" ry="31" fill="${INK}"/>` + tongue(0, 30, 13, 6);
    case 'F': return `<ellipse cx="0" cy="10" rx="19" ry="23" fill="${INK}"/><ellipse cx="0" cy="10" rx="19" ry="23" fill="none" stroke="${A.core}" stroke-width="5" opacity="0.7"/>`;
    case 'G': return v(44, -8, 18, lip(34, -2));
    case 'H': return v(52, -12, 34, tongue(0, 20, 17, 11));
  }
}
// ---------------------------------------------------------------- face parts
function eyes(p) {
  const [gx, gy] = p.gaze, wide = p.eyes === 'wide';
  const rx = wide ? 30 : 24, ry = wide ? 43 : 33;
  return [-68, 68].map((x) => `<g transform="translate(${x},-26)"><ellipse cx="${gx * 0.5}" cy="${gy * 0.5}" rx="${rx}" ry="${ry}" fill="${INK}"/>` +
    `<circle cx="${gx * 0.5 - 9}" cy="${gy * 0.5 - 12}" r="${wide ? 10 : 8}" fill="#fff"/><circle cx="${gx * 0.5 + 8}" cy="${gy * 0.5 + 12}" r="3.4" fill="#fff" opacity="0.8"/></g>`).join('');
}
function brows(kind) {
  const b = (x, y, rot, curve) => `<path d="M${x - 33},${y + 7} Q${x},${y - curve} ${x + 33},${y + 7}" transform="rotate(${rot} ${x} ${y})" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`;
  switch (kind) {
    case 'raised': return b(-68, -108, -6, 16) + b(68, -108, 6, 16);
    case 'think': return b(-68, -76, 12, 4) + b(68, -98, -4, 14);
    case 'up': return b(-68, -90, -3, 10) + b(68, -94, 3, 12);
    default: return b(-68, -84, -2, 8) + b(68, -92, 3, 12); // friendly, the right one a little higher (cheeky)
  }
}
export function blink(p) {
  // a patch of the orb's own colour field over each eye, then a closed-lid arc
  return [-68, 68].map((x) => `<g transform="translate(${x},-26)"><ellipse cx="0" cy="0" rx="${p.eyes === 'wide' ? 40 : 34}" ry="${p.eyes === 'wide' ? 54 : 46}" fill="url(#ivaiOrb)" filter="url(#${blurFilter(3)})"/><path d="M-22,0 Q0,13 22,0" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/></g>`).join('');
}
// ---------------------------------------------------------------- body
function headTransform(pose) { const p = POSE[pose]; return `translate(${ORB[0]},${ORB[1] + p.dy}) rotate(${p.tilt}) scale(${p.k})`; }
const ringPath = (cy, rx, ry) => ({
  back: `M${-rx},${cy} A${rx},${ry} 0 0 1 ${rx},${cy}`, front: `M${-rx},${cy} A${rx},${ry} 0 0 0 ${rx},${cy}`,
});
function arm(a, side) {
  const { S, C: Cc, H } = a;
  const pts = []; // sample the quad curve into a tapered ribbon
  for (let i = 0; i <= 14; i++) { const t = i / 14, x = (1 - t) ** 2 * S[0] + 2 * (1 - t) * t * Cc[0] + t * t * H[0], y = (1 - t) ** 2 * S[1] + 2 * (1 - t) * t * Cc[1] + t * t * H[1]; pts.push([x, y, 26 - 12 * t]); }
  const L = [], Rr = [];
  pts.forEach(([x, y, w], i) => { const n = pts[Math.min(i + 1, pts.length - 1)], q = pts[Math.max(i - 1, 0)]; let dx = n[0] - q[0], dy = n[1] - q[1]; const m = Math.hypot(dx, dy) || 1; dx /= m; dy /= m; L.push([x - dy * w, y + dx * w]); Rr.push([x + dy * w, y - dx * w]); });
  const d = 'M' + L.map((p) => p.map(f1).join(' ')).join(' L') + ' L' + Rr.reverse().map((p) => p.map(f1).join(' ')).join(' L') + ' Z';
  return part(d, { base: linear([[0, A.glass, 0.9], [1, C.beam, 0.75]], { x1: 0, y1: 0, x2: 1, y2: 1 }), shade: A.beamDeep, lit: '#FFFFFF', rim: A.glassHi, key: KEY, rimDir: RIMDIR, shadowW: 10, rimW: 3, litOp: 0.35 });
}
function hand(a, p, side) {
  const [x, y] = a.H;
  const halo = `<circle cx="${x}" cy="${y}" r="58" fill="${radial([[0, A.core, 0.85], [1, A.core, 0]])}"/>`;
  const core = `<circle cx="${x}" cy="${y}" r="26" fill="${radial([[0, '#FFFFFF'], [0.55, A.core], [1, A.coreWarm]])}"/>`;
  let extra = '';
  const star = (cx, cy, r) => `<path d="M${cx},${cy - r} Q${cx},${cy} ${cx + r},${cy} Q${cx},${cy} ${cx},${cy + r} Q${cx},${cy} ${cx - r},${cy} Q${cx},${cy} ${cx},${cy - r} Z" fill="#fff"/>`;
  if (a.hand === 'open') extra = star(x + (side === 'r' ? 34 : -34), y - 38, 15) + `<circle cx="${x + (side === 'r' ? -30 : 30)}" cy="${y - 52}" r="5" fill="#fff" opacity="0.85"/>`;
  if (a.hand === 'tap') extra = star(x + 28, y - 30, 12);
  if (a.hand === 'point') {
    // the beam: a thin line of light drawing a route in the air, dotted where it is still being drawn
    extra = `<path d="M${x + 14},${y - 4} L${x + 82},${y - 26}" stroke="${A.core}" stroke-width="7" stroke-linecap="round"/><path d="M${x + 14},${y - 4} L${x + 82},${y - 26}" stroke="#fff" stroke-width="3" stroke-linecap="round"/>` + star(x + 90, y - 30, 17);
  }
  return `<g class="rig-hand-${side}">${halo}${core}${extra}</g>`;
}
export function draw(poseName, { mouth: m = null, blink: bl = false } = {}) {
  const p = POSE[poseName];
  const ht = headTransform(poseName);
  let s = `<defs>${ORB_GRAD('ivaiOrb')}</defs>`;
  s += `<ellipse cx="512" cy="930" rx="140" ry="20" fill="${C.beam}" opacity="0.3" filter="url(#${blurFilter(14)})"/>`;
  // floating body group: the V of light + arms
  const bodyDy = p.dy * 0.4;
  s += `<g class="rig-body" transform="translate(0,${f1(bodyDy)})">`;
  // arms behind the V on the far side are not needed (front view): draw arms first, V over their roots
  const vShape = 'M312,560 L398,560 L512,782 L626,560 L712,560 L548,884 Q512,922 476,884 Z';
  s += part(vShape, { base: linear([[0, '#BFF7EE', 0.95], [0.5, C.beam, 0.8], [1, C.beam, 0.22]]), shade: A.beamDeep, lit: '#FFFFFF', rim: A.glassHi, key: KEY, rimDir: RIMDIR, shadowW: 26, rimW: 4, litOp: 0.4 });
  s += `<path d="M404,578 L512,780 L620,578" fill="none" stroke="${A.core}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" opacity="0.85"/>`;
  s += `<path d="M512,796 L512,886" stroke="${A.core}" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`;
  s += `<g class="rig-arm-l">${arm(p.armL, 'l')}${hand(p.armL, p, 'l')}</g><g class="rig-arm-r">${arm(p.armR, 'r')}${hand(p.armR, p, 'r')}</g>`;
  s += `</g>`;
  // ring (back half), orb, ring (front half): ring pivots on the orb
  const ringT = `translate(${ORB[0]},${ORB[1] + p.dy}) rotate(${p.ring}) scale(${p.k})`;
  const rp = ringPath(96, 252, 54);
  s += `<g class="rig-ring-back" transform="${ringT}"><path d="${rp.back}" fill="none" stroke="${C.beam}" stroke-width="10" stroke-linecap="round" opacity="0.55"/></g>`;
  s += `<g class="rig-head" transform="${ht}" data-pivot="${ORB[0]} ${ORB[1]}">`;
  const orb = `M${-R},0 A${R},${R} 0 1 0 ${R},0 A${R},${R} 0 1 0 ${-R},0 Z`;
  s += `<defs>${ORB_GRAD('ivaiOrbHead')}</defs>`;
  s += part(orb, { base: 'url(#ivaiOrbHead)', shade: '#0B6E73', lit: '#FFE9B0', rim: '#D5FFFA', key: KEY, rimDir: RIMDIR, shadowW: 46, rimW: 6, litOp: 0.5, rimOp: 0.95 });
  s += `<ellipse cx="-72" cy="-112" rx="62" ry="30" transform="rotate(-30 -72 -112)" fill="#fff" opacity="0.5" filter="url(#${blurFilter(5)})"/>`;
  s += `<ellipse cx="-96" cy="42" rx="30" ry="18" fill="${A.coreWarm}" opacity="0.4" filter="url(#${blurFilter(10)})"/><ellipse cx="96" cy="42" rx="30" ry="18" fill="${A.coreWarm}" opacity="0.4" filter="url(#${blurFilter(10)})"/>`;
  s += `<g class="rig-face" transform="scale(${FS})">`;
  s += brows(p.brows);
  s += `<g class="rig-eyes">${eyes(p)}</g>`;
  s += `<rect x="-9" y="-46" width="18" height="70" rx="9" fill="${INK}"/>`; // the I
  s += `<g class="rig-blink-slot">${bl ? blink(p) : ''}</g>`;
  s += `<g class="rig-mouth-slot" transform="translate(${MOUTH_AT.join(',')})">${m ? mouth(m) : ''}</g>`; // the V
  s += `</g></g>`;
  s += `<g class="rig-ring-front" transform="${ringT}"><path d="${rp.front}" fill="none" stroke="${A.glassHi}" stroke-width="10" stroke-linecap="round" opacity="0.9"/><path d="${rp.front}" fill="none" stroke="${C.beam}" stroke-width="3" stroke-linecap="round" opacity="0.9"/></g>`;
  if (p.sparks) s += `<g stroke="${A.core}" stroke-width="8" stroke-linecap="round"><path d="M250,230 L214,196"/><path d="M230,300 L180,296"/><path d="M774,230 L810,196"/><path d="M794,300 L844,296"/></g>`;
  return finish(s);
}
export const IVAI = {
  name: 'IV-AI', draw, mouth, blink,
  rig: { poses: POSE, mouthAt: MOUTH_AT, defs: `<defs>${ORB_GRAD('ivaiOrb')}</defs>` },
  headTransform: (pose) => headTransform(pose),
  mouthTransform: (pose) => `${headTransform(pose)} scale(${FS}) translate(${MOUTH_AT.join(',')})`,
  blinkTransform: (pose) => `${headTransform(pose)} scale(${FS})`,
  blinkDefs: `<defs>${ORB_GRAD('ivaiOrb')}</defs>`,
  faceBox: (pose) => { const p = POSE[pose]; return { x: ORB[0] - 230, y: ORB[1] + p.dy - 230, w: 460, h: 460 }; },
};
