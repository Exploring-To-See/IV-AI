// The Brahmand cast, drawn in code on a 1024 x 1024 art board.
//   Tara   (the curious one): a 27-year-old software tester who stargazes from her terrace.
//   Pathik (the one who knows): a small, battered deep-space probe that has "been there".
// Every pose is a set of parameters (head tilt, gaze, brows, arms...). The face (eyes, blink, mouth)
// lives inside the head group, so a mouth layer drawn with the same head transform lines up in every pose.
// Mouth shapes follow Rhubarb Lip Sync letters: X rest, A M/B/P, B teeth, C open, D wide, E round,
// F "oo", G F/V, H L.
import { art as A } from './tokens.mjs';
import { textPath } from './text.mjs';

export const POSES = ['talk', 'think', 'surprised', 'point'];
export const MOUTHS = ['X', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
// The demo pipeline's loudness letters (chai-pe-ai talking-characters) -> Rhubarb letters
export const AMPLITUDE_TO_RHUBARB = { X: 'X', A: 'B', B: 'C', C: 'D', O: 'F' };
const OL = A.outline;
const f = (n) => +n.toFixed(1);

// ---------------------------------------------------------------- shared mouth set
// Local coordinates: (0,0) is the mouth anchor. Tara draws a dark mouth on skin; Pathik draws light on his screen.
function mouthTara(L) {
  const dark = (d) => `<path d="${d}" fill="${A.mouth}"/>`;
  const teeth = (w, y = -4) => `<path d="M${-w},${y} Q0,${y - 5} ${w},${y} L${w - 1},${y + 5} Q0,${y + 1} ${-w + 1},${y + 5} Z" fill="${A.teeth}"/>`;
  const open = (w, h) => `M${-w},-4 Q0,-11 ${w},-4 Q${w - 4},${h * 0.9} 0,${h} Q${-w + 4},${h * 0.9} ${-w},-4 Z`;
  const tongue = (y, rx, ry) => `<ellipse cx="0" cy="${y}" rx="${rx}" ry="${ry}" fill="${A.tongue}"/>`;
  const lowerLip = (w, y) => `<path d="M${-w},${y} Q0,${y + 5} ${w},${y}" fill="none" stroke="${A.skinShade}" stroke-width="4" stroke-linecap="round"/>`;
  switch (L) {
    case 'X': return `<path d="M-24,-2 Q0,9 24,-2" fill="none" stroke="${A.mouth}" stroke-width="6" stroke-linecap="round"/>`;
    case 'A': return `<path d="M-23,0 Q0,3 23,0" fill="none" stroke="${A.mouth}" stroke-width="8" stroke-linecap="round"/>` + lowerLip(13, 9);
    case 'B': return dark(open(25, 13)) + teeth(21);
    case 'C': return dark(open(26, 26)) + tongue(17, 13, 6) + teeth(22);
    case 'D': return dark(open(30, 40)) + tongue(29, 16, 8) + teeth(25);
    case 'E': return `<ellipse cx="0" cy="8" rx="18" ry="17" fill="${A.mouth}"/>` + tongue(17, 9, 4);
    case 'F': return `<ellipse cx="0" cy="6" rx="14" ry="15" fill="none" stroke="${A.skinShade}" stroke-width="5"/><ellipse cx="0" cy="6" rx="9" ry="10" fill="${A.mouth}"/>`;
    case 'G': return dark(open(23, 12)) + teeth(18, -3) + lowerLip(15, 11);
    case 'H': return dark(open(26, 26)) + tongue(6, 13, 9) + teeth(22);
  }
}
function mouthPathik(L) {
  const g = A.glow;
  const shape = (w, h, extra = '') => `<path d="M${-w},-4 Q0,-9 ${w},-4 Q${w - 3},${h * 0.9} 0,${h} Q${-w + 3},${h * 0.9} ${-w},-4 Z" fill="${g}" fill-opacity="0.22" stroke="${g}" stroke-width="6" stroke-linejoin="round"/>` + extra;
  const bar = (w, y) => `<path d="M${-w},${y} L${w},${y}" stroke="${g}" stroke-width="6" stroke-linecap="round"/>`;
  switch (L) {
    case 'X': return `<path d="M-22,0 Q0,6 22,0" fill="none" stroke="${g}" stroke-width="7" stroke-linecap="round"/>`;
    case 'A': return bar(24, 0) + bar(10, 9);
    case 'B': return shape(24, 12, bar(17, 1));
    case 'C': return shape(26, 26, bar(18, 2));
    case 'D': return shape(30, 40, bar(20, 2));
    case 'E': return `<ellipse cx="0" cy="8" rx="17" ry="17" fill="${g}" fill-opacity="0.22" stroke="${g}" stroke-width="6"/>`;
    case 'F': return `<ellipse cx="0" cy="6" rx="10" ry="12" fill="${g}" fill-opacity="0.22" stroke="${g}" stroke-width="6"/>`;
    case 'G': return shape(22, 12, `<path d="M-15,-3 L15,-3 L15,4 L-15,4 Z" fill="${g}"/>`);
    case 'H': return shape(26, 26, `<ellipse cx="0" cy="5" rx="11" ry="7" fill="${g}"/>`);
  }
}

// ---------------------------------------------------------------- TARA
const TARA = {
  neck: [512, 470],
  mouthAt: [0, -82],
  eyes: [[-42, -150], [42, -150]],
  poses: {
    talk: { tilt: 4, dy: 0, gaze: [3, 0], brows: 'neutral', eyeScale: 1, mouth: 'C',
      arms: { l: [[-118, 50], [-172, 170], [-148, 268], 'fist'], r: [[118, 50], [220, 200], [192, 84], 'open'] } },
    think: { tilt: -8, dy: 0, gaze: [6, -7], brows: 'think', eyeScale: 1, mouth: 'A',
      arms: { l: [[-118, 50], [-130, 200], [86, 176], 'fist'], r: [[118, 50], [190, 170], [36, -2], 'fist'] } },
    surprised: { tilt: 0, dy: -10, gaze: [5, -3], brows: 'raised', eyeScale: 1.22, mouth: 'E',
      arms: { l: [[-118, 50], [-236, 130], [-206, -24], 'open'], r: [[118, 50], [236, 130], [206, -24], 'open'] } },
    point: { tilt: 6, dy: 0, gaze: [9, 0], brows: 'up', eyeScale: 1, mouth: 'B',
      arms: { l: [[-118, 50], [-172, 170], [-148, 268], 'fist'], r: [[118, 50], [230, 60], [318, 34], 'point'] } },
  },
};

function taraHand(x, y, kind, dir = [1, 0]) {
  const s = `fill="${A.skin}" stroke="${OL}" stroke-width="7"`;
  if (kind === 'open') {
    // palm with four finger bumps and a thumb, facing the viewer
    return `<g transform="translate(${f(x)},${f(y)})">` +
      [-21, -7, 7, 21].map((fx, i) => `<rect x="${fx - 8}" y="${-64 + Math.abs(i - 1.5) * 6}" width="16" height="50" rx="8" ${s}/>`).join('') +
      `<ellipse cx="-32" cy="0" rx="10" ry="20" transform="rotate(-35 -32 0)" ${s}/>` +
      `<rect x="-29" y="-26" width="58" height="50" rx="22" ${s}/>` +
      `<rect x="-24" y="-24" width="48" height="10" rx="5" fill="${A.skin}"/></g>`;
  }
  if (kind === 'point') {
    const a = Math.atan2(dir[1], dir[0]) * 180 / Math.PI;
    return `<g transform="translate(${f(x)},${f(y)}) rotate(${f(a)})">` +
      `<rect x="10" y="-23" width="62" height="18" rx="9" ${s}/>` +
      `<circle cx="0" cy="0" r="30" ${s}/>` +
      `<ellipse cx="12" cy="-6" rx="12" ry="10" fill="${A.skin}"/></g>`;
  }
  return `<circle cx="${f(x)}" cy="${f(y)}" r="30" ${s}/><path d="M${f(x - 14)},${f(y - 6)} Q${f(x)},${f(y - 16)} ${f(x + 14)},${f(y - 6)}" fill="none" stroke="${A.skinShade}" stroke-width="5" stroke-linecap="round"/>`;
}
function taraArm([S, C, H, kind], cls) {
  const d = `M${S[0]},${S[1]} Q${C[0]},${C[1]} ${H[0]},${H[1]}`;
  const dir = [H[0] - C[0], H[1] - C[1]];
  // sleeve ends a little before the hand
  return `<g class="${cls}"><path d="${d}" fill="none" stroke="${OL}" stroke-width="66" stroke-linecap="round"/>` +
    `<path d="${d}" fill="none" stroke="${A.teal}" stroke-width="52" stroke-linecap="round"/>` +
    taraHand(H[0], H[1], kind, dir) + `</g>`;
}
function taraEyes(p) {
  const [gx, gy] = p.gaze, k = p.eyeScale;
  return TARA.eyes.map(([x, y], i) =>
    `<g transform="translate(${x},${y}) scale(${k})">` +
    `<ellipse cx="${gx * 0.6}" cy="${gy * 0.6}" rx="13" ry="17" fill="#1A1222"/>` +
    `<circle cx="${gx * 0.6 - 4}" cy="${gy * 0.6 - 6}" r="4.5" fill="#FFFFFF"/>` +
    `<path d="M-19,-13 Q0,-24 19,-13" fill="none" stroke="${A.hair}" stroke-width="5" stroke-linecap="round"/></g>`).join('');
}
function taraBrows(kind) {
  const b = (x, y, rot, curve = 6) => `<path d="M${x - 24},${y + 4} Q${x},${y - curve} ${x + 24},${y + 4}" transform="rotate(${rot} ${x} ${y})" fill="none" stroke="${A.hair}" stroke-width="10" stroke-linecap="round"/>`;
  switch (kind) {
    case 'raised': return b(-44, -206, -6, 12) + b(44, -206, 6, 12);
    case 'think': return b(-44, -196, 8, 4) + b(44, -204, -4, 10);
    case 'up': return b(-44, -194, -3, 8) + b(44, -196, 3, 8);
    default: return b(-44, -190, -2, 6) + b(44, -190, 2, 6);
  }
}
function taraBlink(p) {
  const k = p.eyeScale;
  return TARA.eyes.map(([x, y]) => `<g transform="translate(${x},${y}) scale(${k})"><ellipse cx="0" cy="-2" rx="22" ry="24" fill="${A.skin}"/>` +
    `<path d="M-17,0 Q0,9 17,0" fill="none" stroke="${A.hair}" stroke-width="6" stroke-linecap="round"/></g>`).join('');
}
const star = (cx, cy, r, fill) => {
  let d = '';
  for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.45 : r; d += (i ? 'L' : 'M') + f(cx + Math.cos(a) * rr) + ',' + f(cy + Math.sin(a) * rr); }
  return `<path d="${d}Z" fill="${fill}" stroke="${OL}" stroke-width="3" stroke-linejoin="round"/>`;
};
function taraHeadTransform(p) { return `translate(${TARA.neck[0]},${TARA.neck[1] + p.dy}) rotate(${p.tilt})`; }
function tara(poseName, { mouth = null, blink = false } = {}) {
  const p = TARA.poses[poseName];
  const ht = taraHeadTransform(p);
  const hairBack = `<g transform="${ht}" class="rig-hair-back">` +
    `<circle cx="10" cy="-318" r="66" fill="${A.hair}" stroke="${OL}" stroke-width="8"/>` +
    `<path d="M-30,-350 Q0,-380 40,-360" fill="none" stroke="${A.hairHi}" stroke-width="9" stroke-linecap="round"/>` +
    `<path d="M-140,-150 C-150,-300 150,-310 140,-150 L134,-30 Q130,0 100,0 L-100,0 Q-130,0 -134,-30 Z" fill="${A.hair}" stroke="${OL}" stroke-width="8"/>` +
    // rim light so the dark hair reads on deep space
    `<path d="M128,-210 Q146,-150 138,-40" fill="none" stroke="${A.hairHi}" stroke-width="10" stroke-linecap="round"/>` +
    `<path d="M50,-372 Q80,-352 74,-310" fill="none" stroke="${A.hairHi}" stroke-width="9" stroke-linecap="round"/>` +
    `</g>`;
  // body (fixed on the board)
  const body = `<g transform="translate(${TARA.neck[0]},${TARA.neck[1]})" class="rig-body">` +
    `<ellipse cx="0" cy="512" rx="190" ry="16" fill="${A.outline}" fill-opacity="0.35"/>` +
    // legs + shoes
    `<path d="M-98,300 L-92,470 L-18,470 L-10,300 Z M10,300 L18,470 L92,470 L98,300 Z" fill="${A.denim}" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/>` +
    `<path d="M-60,330 L-56,460" stroke="${A.denimShade}" stroke-width="8" stroke-linecap="round"/>` +
    `<path d="M-104,468 Q-104,452 -88,452 L-18,452 Q-4,452 -4,470 L-4,488 Q-4,500 -18,500 L-104,500 Q-118,500 -118,486 Z" fill="${A.white}" stroke="${OL}" stroke-width="8"/>` +
    `<path d="M104,468 Q104,452 88,452 L18,452 Q4,452 4,470 L4,488 Q4,500 18,500 L104,500 Q118,500 118,486 Z" fill="${A.white}" stroke="${OL}" stroke-width="8"/>` +
    // hoodie
    `<path d="M-62,0 C-112,0 -134,30 -136,84 L-122,300 Q-120,322 -98,322 L98,322 Q120,322 122,300 L136,84 C134,30 112,0 62,0 Z" fill="${A.teal}" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/>` +
    `<path d="M-120,260 L120,260" stroke="${A.tealShade}" stroke-width="14"/>` +
    `<path d="M-44,0 L0,96 L44,0 Z" fill="${A.white}"/>` +
    `<path d="M0,96 L0,300" stroke="${A.tealShade}" stroke-width="7"/>` +
    // binoculars on a strap (stargazer)
    `<path d="M-46,4 L-40,128 M46,4 L40,128" stroke="${OL}" stroke-width="5"/>` +
    `<g transform="translate(0,150)"><rect x="-58" y="-26" width="50" height="62" rx="14" fill="#232A55" stroke="${OL}" stroke-width="6"/><rect x="8" y="-26" width="50" height="62" rx="14" fill="#232A55" stroke="${OL}" stroke-width="6"/>` +
    `<rect x="-10" y="-14" width="20" height="18" fill="#232A55" stroke="${OL}" stroke-width="5"/>` +
    `<circle cx="-33" cy="24" r="13" fill="${A.blue}" stroke="${OL}" stroke-width="4"/><circle cx="33" cy="24" r="13" fill="${A.blue}" stroke="${OL}" stroke-width="4"/>` +
    `<circle cx="-37" cy="20" r="4" fill="#FFFFFF"/><circle cx="29" cy="20" r="4" fill="#FFFFFF"/></g>` +
    // marigold scarf (the warm accent sits next to her face)
    `<path d="M-74,-6 Q0,34 74,-6 L78,22 Q0,62 -78,22 Z" fill="#FFB547" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>` +
    `<path d="M40,26 L78,190 L46,198 L20,40 Z" fill="#FFB547" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>` +
    `<path d="M50,190 L52,212 M62,188 L66,210 M74,186 L78,206" stroke="#FFB547" stroke-width="5" stroke-linecap="round"/>` +
    `</g>`;
  const head = `<g transform="${ht}" class="rig-head" data-pivot="${TARA.neck.join(' ')}">` +
    `<rect x="-30" y="-74" width="60" height="84" rx="16" fill="${A.skinShade}" stroke="${OL}" stroke-width="8"/>` +
    `<ellipse cx="-110" cy="-140" rx="20" ry="26" fill="${A.skin}" stroke="${OL}" stroke-width="7"/><ellipse cx="110" cy="-140" rx="20" ry="26" fill="${A.skin}" stroke="${OL}" stroke-width="7"/>` +
    star(-114, -104, 12, '#FFB547') + star(114, -104, 12, '#FFB547') +
    `<ellipse cx="0" cy="-150" rx="106" ry="122" fill="${A.skin}" stroke="${OL}" stroke-width="8"/>` +
    // side-swept fringe
    `<path d="M-112,-140 C-128,-262 40,-306 112,-222 C122,-204 118,-170 114,-148 C84,-212 16,-224 -36,-206 C-74,-194 -100,-172 -112,-140 Z" fill="${A.hair}" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/>` +
    `<path d="M-60,-238 Q10,-270 70,-236" fill="none" stroke="${A.hairHi}" stroke-width="9" stroke-linecap="round"/>` +
    // scrunchie on the bun
    `<rect x="-26" y="-270" width="72" height="22" rx="11" transform="rotate(-4 10 -259)" fill="#FFB547" stroke="${OL}" stroke-width="6"/>` +
    `<ellipse cx="-64" cy="-104" rx="20" ry="11" fill="${A.blush}" fill-opacity="0.6"/><ellipse cx="64" cy="-104" rx="20" ry="11" fill="${A.blush}" fill-opacity="0.6"/>` +
    `<path d="M-4,-134 Q-14,-112 4,-108" fill="none" stroke="${A.skinShade}" stroke-width="6" stroke-linecap="round"/>` +
    taraBrows(p.brows) + `<g class="rig-eyes">${taraEyes(p)}</g>` +
    `<g class="rig-blink-slot">${blink ? taraBlink(p) : ''}</g>` +
    `<g class="rig-mouth-slot" transform="translate(${TARA.mouthAt.join(',')})">${mouth ? mouthTara(mouth) : ''}</g>` +
    `</g>`;
  const arms = `<g transform="translate(${TARA.neck[0]},${TARA.neck[1]})">` + taraArm(p.arms.l, 'rig-arm-l') + taraArm(p.arms.r, 'rig-arm-r') + `</g>`;
  return hairBack + body + head + arms;
}

// ---------------------------------------------------------------- PATHIK
const PATHIK = {
  center: [512, 560], scale: 1.18,
  mouthAt: [0, 36],
  eyes: [[-34, -28], [34, -28]],
  poses: {
    talk: { tilt: 4, dx: 0, dy: 0, dish: -4, panel: 0, gaze: [3, 0], eyes: 'normal', brows: 'none', mouth: 'C', boom: [[150, 70], [250, 40], [300, -40]], tool: 'open' },
    think: { tilt: -6, dx: 0, dy: 0, dish: 10, panel: 4, gaze: [-8, -9], eyes: 'think', brows: 'think', mouth: 'A', boom: [[150, 70], [210, 160], [70, 108]], tool: 'tap' },
    surprised: { tilt: -3, dx: 0, dy: -14, dish: -12, panel: -16, gaze: [0, -2], eyes: 'wide', brows: 'raised', mouth: 'E', boom: [[150, 70], [260, 10], [280, -110]], tool: 'open', sparks: true },
    point: { tilt: 5, dx: -30, dy: 0, dish: -6, panel: 2, gaze: [10, 0], eyes: 'normal', brows: 'none', mouth: 'B', boom: [[150, 70], [260, 70], [372, 34]], tool: 'point' },
  },
};
function pathikTransform(p) { return `translate(${PATHIK.center[0] + p.dx},${PATHIK.center[1] + p.dy}) scale(${PATHIK.scale}) rotate(${p.tilt})`; }
function pathikEyes(p) {
  const [gx, gy] = p.gaze;
  return PATHIK.eyes.map(([x, y], i) => {
    const X = x + gx, Y = y + gy;
    if (p.eyes === 'wide') return `<circle cx="${X}" cy="${Y}" r="20" fill="none" stroke="${A.glow}" stroke-width="7"/><circle cx="${X}" cy="${Y}" r="8" fill="${A.glow}"/>`;
    if (p.eyes === 'think' && i === 0) return `<rect x="${X - 11}" y="${Y - 6}" width="22" height="14" rx="7" fill="${A.glow}"/>`;
    return `<rect x="${X - 11}" y="${Y - 18}" width="22" height="36" rx="11" fill="${A.glow}"/>`;
  }).join('');
}
function pathikBrows(kind) {
  const s = `fill="none" stroke="${A.glow}" stroke-width="6" stroke-linecap="round"`;
  if (kind === 'raised') return `<path d="M-52,-70 Q-34,-82 -16,-72" ${s}/><path d="M16,-72 Q34,-82 52,-70" ${s}/>`;
  if (kind === 'think') return `<path d="M-50,-52 L-18,-58" ${s}/><path d="M18,-66 Q34,-74 50,-64" ${s}/>`;
  return '';
}
function pathikBlink(p) {
  const [gx, gy] = p.gaze;
  return PATHIK.eyes.map(([x, y]) => `<rect x="${x + gx - 24}" y="${y + gy - 26}" width="48" height="52" fill="${A.screen}"/>` +
    `<path d="M${x + gx - 13},${y + gy + 2} Q${x + gx},${y + gy + 8} ${x + gx + 13},${y + gy + 2}" fill="none" stroke="${A.glow}" stroke-width="6" stroke-linecap="round"/>`).join('');
}
let stencil = null;
function pathik(poseName, { mouth = null, blink = false, bare = false } = {}) {
  const p = PATHIK.poses[poseName];
  const t = pathikTransform(p);
  if (!stencil) { const s = textPath('पथिक-१', { family: 'displayCond', size: 34 }); stencil = s; }
  const crinkle = (d) => `<path d="${d}" fill="none" stroke="${A.foilShade}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`;
  // solar panel (good one, viewer's left)
  const cells = [];
  for (let c = 0; c < 4; c++) for (let r = 0; r < 2; r++) cells.push(`<rect x="${-372 + c * 44}" y="${-56 + r * 56}" width="40" height="52" rx="4" fill="${A.cell}" stroke="${A.cellLine}" stroke-width="2"/>`);
  const panel = `<g class="rig-panel" transform="rotate(${p.panel} -150 0)">` +
    `<path d="M-150,0 L-196,0" stroke="${A.metalShade}" stroke-width="14"/>` +
    `<rect x="-378" y="-64" width="184" height="124" rx="8" fill="${A.metalShade}" stroke="${OL}" stroke-width="7"/>${cells.join('')}</g>`;
  // broken panel stub (viewer's right, top), patched with tape
  const broken = `<g class="rig-broken-panel" transform="rotate(${18 - p.panel * 0.5} 150 -70)">` +
    `<path d="M150,-70 L186,-70" stroke="${A.metalShade}" stroke-width="12"/>` +
    `<path d="M184,-112 L256,-112 L244,-88 L262,-70 L240,-48 L250,-30 L184,-30 Z" fill="${A.cell}" stroke="${OL}" stroke-width="7" stroke-linejoin="round"/>` +
    `<path d="M210,-112 L210,-30 M184,-72 L240,-72" stroke="${A.cellLine}" stroke-width="2"/>` +
    `<rect x="176" y="-82" width="30" height="22" rx="3" transform="rotate(-12 191 -71)" fill="${A.metal}" stroke="${OL}" stroke-width="4"/></g>`;
  // boom arm with sensor tool
  const [S, C, H] = p.boom;
  const bd = `M${S[0]},${S[1]} Q${C[0]},${C[1]} ${H[0]},${H[1]}`;
  const ang = Math.atan2(H[1] - C[1], H[0] - C[0]) * 180 / Math.PI;
  let tool = `<circle cx="0" cy="0" r="16" fill="${A.metal}" stroke="${OL}" stroke-width="6"/>`;
  if (p.tool === 'open' || p.tool === 'tap') tool += `<path d="M10,-10 L34,-24 M10,10 L34,24" stroke="${OL}" stroke-width="15" stroke-linecap="round"/><path d="M10,-10 L34,-24 M10,10 L34,24" stroke="${A.metal}" stroke-width="7" stroke-linecap="round"/>`;
  if (p.tool === 'point') tool += `<path d="M12,0 L52,0" stroke="${OL}" stroke-width="16" stroke-linecap="round"/><path d="M12,0 L52,0" stroke="${A.metal}" stroke-width="8" stroke-linecap="round"/><circle cx="58" cy="0" r="9" fill="${A.glow}" stroke="${OL}" stroke-width="4"/>`;
  const boom = `<g class="rig-boom"><circle cx="${S[0]}" cy="${S[1]}" r="20" fill="${A.metalShade}" stroke="${OL}" stroke-width="6"/><path d="${bd}" fill="none" stroke="${OL}" stroke-width="30" stroke-linecap="round"/><path d="${bd}" fill="none" stroke="${A.metal}" stroke-width="17" stroke-linecap="round" stroke-dasharray="34 7"/>` +
    `<circle cx="${C[0] * 0.25 + S[0] * 0.75}" cy="${C[1] * 0.25 + S[1] * 0.75}" r="0"/>` +
    `<g transform="translate(${H[0]},${H[1]}) rotate(${f(ang)})">${tool}</g></g>`;
  // dish antenna on a mast
  const dish = `<g class="rig-dish" transform="translate(0,-150) rotate(${p.dish})" data-pivot="0 -150">` +
    `<path d="M-8,26 L-8,-30 L8,-30 L8,26 Z" fill="${A.metalShade}" stroke="${OL}" stroke-width="6"/>` +
    `<path d="M-138,-40 Q0,74 138,-40 Z" fill="${A.white}" stroke="${OL}" stroke-width="8" stroke-linejoin="round"/>` +
    `<ellipse cx="0" cy="-40" rx="138" ry="26" fill="${A.metal}" stroke="${OL}" stroke-width="8"/>` +
    `<path d="M-120,-34 Q0,-6 120,-34 Q0,-20 -120,-34 Z" fill="${A.metalShade}"/>` +
    `<path d="M104,-58 L118,-36 L132,-50" fill="${A.night || '#0B1026'}" stroke="${OL}" stroke-width="5" stroke-linejoin="round"/>` +
    `<path d="M-90,-36 L0,-118 L90,-36" fill="none" stroke="${A.metal}" stroke-width="6"/>` +
    `<circle cx="0" cy="-122" r="13" fill="${A.metal}" stroke="${OL}" stroke-width="6"/>` +
    `<path d="M-70,0 Q0,30 70,0" fill="none" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round" stroke-opacity="0.8"/></g>`;
  const body = `<g class="rig-bus">` +
    `<path d="M-70,150 L-60,174 L-30,174 L-20,150 Z M20,150 L30,174 L60,174 L70,150 Z" fill="${A.metalShade}" stroke="${OL}" stroke-width="6" stroke-linejoin="round"/>` +
    `<rect x="-150" y="-120" width="300" height="276" rx="28" fill="${A.foil}" stroke="${OL}" stroke-width="8"/>` +
    `<path d="M-126,-100 L-60,-104" stroke="${A.foilHi}" stroke-width="10" stroke-linecap="round"/>` +
    crinkle('M-140,40 L-112,62 L-130,96 L-110,118') + crinkle('M118,10 L136,40 L114,70') + crinkle('M60,140 L84,120 L110,142') +
    // dents and scorch: it has been there
    `<path d="M112,96 Q124,110 112,124" fill="none" stroke="${A.foilShade}" stroke-width="5" stroke-linecap="round"/>` +
    `<ellipse cx="-118" cy="128" rx="30" ry="20" fill="${A.scorch}" fill-opacity="0.45"/>` +
    `<g transform="rotate(7 120 -96)"><rect x="96" y="-116" width="46" height="36" rx="4" fill="${A.metal}" stroke="${OL}" stroke-width="5"/><path d="M101,-110 L137,-110 M101,-86 L137,-86" stroke="${A.metalShade}" stroke-width="3" stroke-dasharray="5 4"/></g>` +
    `<path d="${stencil.d}" fill="${A.foilShade}" transform="translate(${f(-(stencil.x1 + stencil.x2) / 2)},${f(146 - stencil.y2)})"/>` +
    `</g>`;
  const face = `<g class="rig-face">` +
    `<circle cx="0" cy="0" r="104" fill="${A.metal}" stroke="${OL}" stroke-width="8"/>` +
    `<circle cx="0" cy="0" r="88" fill="${A.screen}" stroke="${OL}" stroke-width="5"/>` +
    `<path d="M-62,-48 Q-40,-72 -6,-80" fill="none" stroke="#FFFFFF" stroke-opacity="0.22" stroke-width="10" stroke-linecap="round"/>` +
    [-1, 1].map((s) => `<circle cx="${s * 96}" cy="${-30}" r="5" fill="${A.metalShade}"/><circle cx="${s * 96}" cy="30" r="5" fill="${A.metalShade}"/>`).join('') +
    pathikBrows(p.brows) + `<g class="rig-eyes">${pathikEyes(p)}</g>` +
    `<g class="rig-blink-slot">${blink ? pathikBlink(p) : ''}</g>` +
    `<g class="rig-mouth-slot" transform="translate(${PATHIK.mouthAt.join(',')})">${mouth ? mouthPathik(mouth) : ''}</g></g>`;
  const sparks = p.sparks ? `<g stroke="#FFB547" stroke-width="8" stroke-linecap="round"><path d="M-200,-150 L-236,-182"/><path d="M-214,-100 L-262,-104"/><path d="M200,-176 L232,-212"/></g>` : '';
  const glow = `<ellipse cx="0" cy="240" rx="110" ry="14" fill="${A.outline}" fill-opacity="0.35"/>` +
    '';
  return `<g transform="${t}" class="rig-root" data-pivot="${PATHIK.center.join(' ')}">` + (bare ? dish + body : glow + panel + broken + dish + body + boom) + `<g transform="translate(0,4)">${face}</g>` + sparks + `</g>`;
}

// ---------------------------------------------------------------- public API
export const CAST = {
  tara: { name: 'Tara', draw: tara, mouth: mouthTara, blink: taraBlink, rig: TARA,
    headTransform: (pose) => taraHeadTransform(TARA.poses[pose]),
    mouthTransform: (pose) => `${taraHeadTransform(TARA.poses[pose])} translate(${TARA.mouthAt.join(',')})`,
    blinkTransform: (pose) => taraHeadTransform(TARA.poses[pose]),
    // face crop box (board coords) per pose, for thumbnails and avatars
    faceBox: (pose) => { const p = TARA.poses[pose]; const a = p.tilt * Math.PI / 180; const lx = 0, ly = -170;
      const cx = TARA.neck[0] + lx * Math.cos(a) - ly * Math.sin(a), cy = TARA.neck[1] + p.dy + lx * Math.sin(a) + ly * Math.cos(a);
      return { x: cx - 160, y: cy - 230, w: 320, h: 420 }; } },
  pathik: { name: 'Pathik', draw: pathik, mouth: mouthPathik, blink: pathikBlink, rig: PATHIK,
    headTransform: (pose) => `${pathikTransform(PATHIK.poses[pose])} translate(0,4)`,
    mouthTransform: (pose) => `${pathikTransform(PATHIK.poses[pose])} translate(0,4) translate(${PATHIK.mouthAt.join(',')})`,
    blinkTransform: (pose) => `${pathikTransform(PATHIK.poses[pose])} translate(0,4)`,
    faceBox: (pose) => { const p = PATHIK.poses[pose]; const cx = PATHIK.center[0] + p.dx, cy = PATHIK.center[1] + p.dy;
      return { x: cx - 210, y: cy - 330, w: 420, h: 470 }; } },
};

export function svgDoc(inner, { viewBox = '0 0 1024 1024', width = 1024, height = 1024, title = '' } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${width}" height="${height}" role="img" aria-label="${title}"><title>${title}</title>${inner}</svg>\n`;
}
// Full figure with a mouth and eyes open (for thumbnails, Wan2GP reference stills)
export function poseSVG(who, pose, opts = {}) {
  const c = CAST[who];
  return svgDoc(c.draw(pose, { mouth: opts.mouth ?? c.rig.poses[pose].mouth, blink: !!opts.blink }), { title: `${c.name}, ${pose}`, ...opts.doc });
}
// Layers on the same 1024 board: base (no mouth), blink only, one mouth only
export function layerSVG(who, pose, layer) {
  const c = CAST[who];
  if (layer === 'base') return svgDoc(c.draw(pose, { mouth: null }), { title: `${c.name}, ${pose}, base (no mouth)` });
  if (layer === 'blink') return svgDoc(`<g transform="${c.blinkTransform(pose)}">${c.blink(c.rig.poses[pose])}</g>`, { title: `${c.name}, ${pose}, blink` });
  return svgDoc(`<g transform="${c.mouthTransform(pose)}">${c.mouth(layer)}</g>`, { title: `${c.name}, ${pose}, mouth ${layer}` });
}
