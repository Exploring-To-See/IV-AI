// Ishu (ईशु): a young Indian man in everyday clothes, friendly, curious, a little cheeky; his eyebrows do the acting.
// A designed character, NOT a likeness of Ishan (no photo was supplied). Lit style, built from joints, no outlines.
// Board 1024 x 1024, front view. Head group pivots at the neck (512, 456); face features live inside it.
import { art as A, color as C } from './tokens.mjs';
import { part, finish, f1, blurFilter, capsule, smooth, id } from './lit.mjs';

export const POSES = ['talk', 'think', 'surprised', 'point'];
export const MOUTHS = ['X', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
const NECK = [512, 456];
const MOUTH_AT = [0, -104];
const EYES = [[-52, -190], [52, -190]];
const KEY = [-0.7, -0.8], RIMDIR = [1, -0.45];   // warm key up-left, cool beam-teal rim from IV-AI's side (right)
const HK = KEY, HR = RIMDIR;

const POSE = {
  talk: { tilt: 3, dy: 0, gaze: [4, 0], brows: 'cheeky', eyes: 'normal', mouth: 'C',
    L: { E: [352, 590], H: [350, 706], hand: 'fist' }, R: { E: [704, 584], H: [756, 500], hand: 'open' } },
  think: { tilt: -6, dy: 0, gaze: [-9, -9], brows: 'think', eyes: 'normal', mouth: 'A',
    L: { E: [356, 596], H: [566, 610], hand: 'fist' }, R: { E: [660, 600], H: [578, 404], hand: 'chin' } },
  surprised: { tilt: 0, dy: -14, gaze: [0, -3], brows: 'raised', eyes: 'wide', mouth: 'E',
    L: { E: [292, 560], H: [244, 424], hand: 'open' }, R: { E: [732, 560], H: [780, 424], hand: 'open' } },
  point: { tilt: 5, dy: 0, gaze: [11, 0], brows: 'up', eyes: 'normal', mouth: 'B',
    L: { E: [340, 596], H: [412, 690], hand: 'fist' }, R: { E: [770, 492], H: [884, 438], hand: 'point' } },
};
const SH = { L: [388, 468], R: [636, 468] };

// ---------------------------------------------------------------- mouths (anchor 0,0 = mouth centre; lit, no outlines)
export function mouth(L) {
  const dark = (d) => `<path d="${d}" fill="${A.mouth}"/>`;
  const teeth = (w, y = -6, h = 7) => `<path d="M${-w},${y} Q0,${y - 6} ${w},${y} L${w - 2},${y + h} Q0,${y + h - 4} ${-w + 2},${y + h} Z" fill="${A.teeth}"/>`;
  const open = (w, h) => `M${-w},-5 Q0,-13 ${w},-5 Q${w - 5},${h * 0.9} 0,${h} Q${-w + 5},${h * 0.9} ${-w},-5 Z`;
  const tongue = (y, rx, ry) => `<ellipse cx="0" cy="${y}" rx="${rx}" ry="${ry}" fill="${A.tongue}"/>`;
  const lip = (w, y, c = A.skinShade, o = 0.9) => `<path d="M${-w},${y} Q0,${y + 6} ${w},${y}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round" opacity="${o}"/>`;
  const hi = (w, y) => `<path d="M${-w},${y} Q0,${y + 5} ${w},${y}" fill="none" stroke="${A.skinLit}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>`;
  switch (L) {
    case 'X': return `<path d="M-30,-2 Q0,9 30,-2" fill="none" stroke="#5A2A1C" stroke-width="7" stroke-linecap="round"/>` + hi(18, 12);
    case 'A': return `<path d="M-28,0 Q0,3 28,0" fill="none" stroke="#5A2A1C" stroke-width="9" stroke-linecap="round"/>` + lip(16, 11) + hi(14, 14);
    case 'B': return dark(open(30, 15)) + teeth(26) + hi(16, 20);
    case 'C': return dark(open(32, 30)) + tongue(20, 15, 7) + teeth(27);
    case 'D': return dark(open(36, 46)) + tongue(34, 19, 9) + teeth(30);
    case 'E': return `<ellipse cx="0" cy="9" rx="21" ry="20" fill="${A.mouth}"/>` + tongue(19, 11, 5) + `<ellipse cx="0" cy="9" rx="24" ry="23" fill="none" stroke="${A.skinShade}" stroke-width="3" opacity="0.5"/>`;
    case 'F': return `<ellipse cx="0" cy="7" rx="16" ry="17" fill="none" stroke="${A.skinShade}" stroke-width="6" opacity="0.9"/><ellipse cx="0" cy="7" rx="10" ry="11" fill="${A.mouth}"/>`;
    case 'G': return dark(open(28, 14)) + teeth(23, -5, 6) + `<path d="M-16,12 Q0,20 16,12" fill="none" stroke="${A.skin}" stroke-width="8" stroke-linecap="round"/>` + lip(15, 14);
    case 'H': return dark(open(32, 30)) + tongue(7, 15, 10) + teeth(27);
  }
}
// ---------------------------------------------------------------- face
function eyes(p) {
  const [gx, gy] = p.gaze, wide = p.eyes === 'wide';
  const rx = wide ? 28 : 24, ry = wide ? 26 : 18, ir = wide ? 14.5 : 12.5;
  return EYES.map(([x, y]) => `<g transform="translate(${x},${y})">` +
    `<ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="${A.eyeWhite}"/>` +
    `<ellipse cx="0" cy="-${ry * 0.55}" rx="${rx}" ry="${ry * 0.5}" fill="${A.skinShade}" opacity="0.25" clip-path="none"/>` +
    `<circle cx="${gx * 0.8}" cy="${gy * 0.7}" r="${ir}" fill="${A.iris}"/><circle cx="${gx * 0.8}" cy="${gy * 0.7}" r="${ir * 0.5}" fill="#0b0605"/>` +
    `<circle cx="${gx * 0.8 - 4.5}" cy="${gy * 0.7 - 5}" r="3.6" fill="#fff"/>` +
    `<path d="M${-rx - 2},-2 Q0,${-ry * 1.7} ${rx + 2},-2" fill="none" stroke="${A.hair}" stroke-width="5.5" stroke-linecap="round"/></g>`).join('');
}
function brow(x, y, rot, curve, thick = 15, half = 36) {
  return `<path d="M${x - half},${y + 6} Q${x},${y - curve} ${x + half},${y + 5}" transform="rotate(${rot} ${x} ${y})" fill="none" stroke="${A.hair}" stroke-width="${thick}" stroke-linecap="round"/>` +
    `<path d="M${x - half + 4},${y + 1} Q${x},${y - curve - 4} ${x + half - 4},${y}" transform="rotate(${rot} ${x} ${y})" fill="none" stroke="${A.hairLit}" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>`;
}
function brows(kind) {
  switch (kind) {
    case 'raised': return brow(-52, -250, -8, 20) + brow(52, -250, 8, 20);
    case 'think': return brow(-52, -224, 14, 4, 17) + brow(52, -248, -6, 20);        // one down and in, one up
    case 'up': return brow(-52, -236, -4, 14) + brow(52, -240, 4, 14);
    default: return brow(-52, -228, -3, 8) + brow(52, -248, 5, 20);                 // cheeky: right brow cocked
  }
}
export function blink(p) {
  const wide = p.eyes === 'wide';
  return EYES.map(([x, y]) => `<g transform="translate(${x},${y})"><ellipse cx="0" cy="-2" rx="${wide ? 34 : 31}" ry="${wide ? 32 : 26}" fill="${A.skin}" filter="url(#${blurFilter(1.2)})"/>` +
    `<path d="M-26,0 Q0,15 26,0" fill="none" stroke="${A.hair}" stroke-width="7" stroke-linecap="round"/></g>`).join('');
}
// ---------------------------------------------------------------- body
const headTransform = (pose) => { const p = POSE[pose]; return `translate(${NECK[0]},${NECK[1] + p.dy}) rotate(${p.tilt})`; };
const L = (d, base, shade, lit, extra = {}) => part(d, { base, shade, lit, key: KEY, rimDir: RIMDIR, rim: A.rimBeam, ...extra });
const H = (d, base, shade, lit, extra = {}) => part(d, { base, shade, lit, key: HK, rimDir: HR, rim: A.rimBeam, ...extra });

function handShape(kind, x, y, ang, flip) {
  // fingers point toward -y in local space; rotate so they continue the forearm direction
  const sk = (d, extra = {}) => part(d, { base: A.skin, shade: A.skinShade, lit: A.skinLit, key: KEY, rimDir: RIMDIR, rim: A.rimBeam, shadowW: 10, rimW: 2.5, litOp: 0.5, ...extra });
  let g = '';
  const palm = smooth([[-28, 4], [-32, -26], [-22, -50], [0, -56], [24, -50], [32, -26], [28, 4], [0, 14]]);
  if (kind === 'fist') {
    g += sk(palm);
    g += `<path d="M-18,-36 Q0,-30 20,-36 M-20,-22 Q0,-16 22,-22" stroke="${A.skinShade}" stroke-width="2.8" fill="none" stroke-linecap="round" opacity="0.8"/>`;
    g += sk(smooth([[-34, -8], [-46, -26], [-34, -40], [-20, -30], [-22, -14]]), { shadowW: 6 });
  } else if (kind === 'open') {
    g += sk(capsule([-36, -14], [-58, -44], 9.5, 8), { shadowW: 6 });
    for (const [fx, top] of [[-22, 92], [-7, 100], [9, 96], [24, 80]]) g += sk(capsule([fx, -30], [fx + (fx > 0 ? 2 : -1), -top], 8.5, 8), { shadowW: 6, rimW: 2 });
    g += sk(smooth([[-30, 6], [-34, -26], [-24, -44], [0, -48], [26, -44], [34, -26], [30, 6], [0, 14]]));
  } else { // point / chin: fist with the index finger out
    g += sk(palm);
    g += sk(capsule([14, -42], [16, kind === 'chin' ? -78 : -104], 9.5, 8), { shadowW: 6, rimW: 2 });
    g += sk(smooth([[-34, -8], [-46, -26], [-34, -40], [-20, -30], [-22, -14]]), { shadowW: 6 });
  }
  return `<g transform="translate(${f1(x)},${f1(y)}) rotate(${f1(ang)})${flip ? ' scale(-1,1)' : ''}">${g}</g>`;
}
const angleOf = (a, b) => (Math.atan2(b[1] - a[1], b[0] - a[0]) * 180) / Math.PI + 90;
function arm(side, p, outfit) {
  const a = p[side], S = SH[side];
  const sleeveC = outfit === 'site' ? [A.tee, A.teeShade, '#fff'] : [A.shirt, A.shirtShade, A.shirtLit];
  let s = `<g class="rig-arm-${side.toLowerCase()}">`;
  const up = capsule(S, a.E, 36, 31), lo = capsule(a.E, a.H, 29, 24);
  if (outfit === 'site') {
    s += L(lo, A.skin, A.skinShade, A.skinLit, { shadowW: 20, rimW: 4 });
    s += L(capsule(S, [S[0] + (a.E[0] - S[0]) * 0.5, S[1] + (a.E[1] - S[1]) * 0.5], 35, 31), ...sleeveC, { shadowW: 22, rimW: 4 });
  } else {
    s += L(up, ...sleeveC, { shadowW: 24, rimW: 4 });
    s += L(lo, ...sleeveC, { shadowW: 20, rimW: 4 });
    // rolled cuff
    const t = 0.84, cx = a.E[0] + (a.H[0] - a.E[0]) * t, cy = a.E[1] + (a.H[1] - a.E[1]) * t;
    s += L(capsule([cx - (a.H[0] - a.E[0]) * 0.12, cy - (a.H[1] - a.E[1]) * 0.12], [cx + (a.H[0] - a.E[0]) * 0.08, cy + (a.H[1] - a.E[1]) * 0.08], 30, 29), A.shirtLit, A.shirtShade, '#fff', { shadowW: 8, rimW: 3, litOp: 0.3 });
  }
  // elbow fold
  s += `<path d="M${f1(a.E[0] - 16)},${f1(a.E[1] + 4)} q16,12 32,0" stroke="${outfit === 'site' ? A.skinShade : A.shirtShade}" stroke-width="3" fill="none" opacity="0.5"/>`;
  const ang = angleOf(a.E, a.H);
  s += handShape(a.hand, a.H[0], a.H[1], ang, side === 'L' && a.hand !== 'open' ? false : false);
  if (side === 'L' && a.hand === 'fist' && p === POSE.talk) s += `<g transform="translate(${a.H[0]},${a.H[1] - 6})"><rect x="-8" y="-34" width="0" height="0"/></g>`;
  return s + '</g>';
}
export function draw(poseName, { mouth: m = null, blink: bl = false, outfit = 'everyday' } = {}) {
  const p = POSE[poseName];
  const site = outfit === 'site';
  let s = '';
  const dy = p.dy;
  s += `<ellipse cx="512" cy="966" rx="${dy ? 150 : 190}" ry="${dy ? 14 : 18}" fill="#000" opacity="${dy ? 0.28 : 0.45}" filter="url(#${blurFilter(10)})"/>`;
  s += `<g class="rig-body" transform="translate(0,${dy})">`;
  // legs
  for (const side of [-1, 1]) {
    const cx = 512 + side * 64;
    s += L(capsule([cx, 690], [cx + side * 4, 826], 56, 40), A.jeans, A.jeansShade, A.jeansLit, { shadowW: 34, rimW: 4.5 });
    s += L(capsule([cx + side * 4, 826], [cx + side * 6, 936], 40, 35), A.jeans, A.jeansShade, A.jeansLit, { shadowW: 26, rimW: 4.5 });
    s += `<path d="M${cx + side * 6 - 34},900 q34,10 68,0" stroke="${A.jeansShade}" stroke-width="3" fill="none" opacity="0.6"/>`; // hem fold
    // sneakers
    const sx = cx + side * 8;
    const shoe = smooth([[-46, 934], [-26, 916], [20, 916], [56, 942], [66, 968], [-48, 976]].map(([x, y]) => [sx + side * x, y]));
    s += L(shoe, A.shoe, A.shoeShade, '#fff', { shadowW: 14, rimW: 3 });
    s += `<path d="M${sx - side * 48},972 H${sx + side * 66}" stroke="${A.sole}" stroke-width="9" stroke-linecap="round"/>`;
    s += `<path d="M${sx - 8},926 l10,-3 m-10,10 l10,-3" stroke="${A.shoeShade}" stroke-width="2.6"/>`;
  }
  // torso base (tee)
  const torso = smooth([[372, 450], [512, 438], [652, 450], [678, 504], [668, 644], [654, 706], [512, 720], [370, 706], [356, 644], [346, 504]]);
  s += L(torso, A.tee, A.teeShade, '#ffffff', { shadowW: 44, rimW: 5 });
  // belt line hint + hips
  s += `<path d="M372,704 Q512,730 652,704" stroke="${A.jeansShade}" stroke-width="10" fill="none" opacity="0.8"/>`;
  if (!site) {
    // open overshirt: two panels, tee showing between
    const pl = smooth([[372, 450], [440, 452], [452, 520], [458, 716], [372, 706], [358, 644], [348, 504]]);
    const pr = smooth([[652, 450], [584, 452], [572, 520], [566, 716], [652, 706], [666, 644], [676, 504]]);
    s += L(pl, A.shirt, A.shirtShade, A.shirtLit, { shadowW: 36, rimW: 4 });
    s += L(pr, A.shirt, A.shirtShade, A.shirtLit, { shadowW: 36, rimW: 4 });
    s += `<path d="M392,560 h52 v56 q-26,12 -52,0 z" fill="${A.shirtShade}" opacity="0.35"/>`; // chest pocket
    s += `<path d="M396,566 h44" stroke="${A.shirtLit}" stroke-width="2.5" opacity="0.7"/>`;
    // collar flaps
    s += L(smooth([[440, 446], [486, 440], [474, 486], [452, 500]]), A.shirt, A.shirtShade, A.shirtLit, { shadowW: 10, rimW: 3 });
    s += L(smooth([[584, 446], [538, 440], [550, 486], [572, 500]]), A.shirt, A.shirtShade, A.shirtLit, { shadowW: 10, rimW: 3 });
    // tee neckline
    s += `<path d="M478,442 Q512,486 546,442" fill="${A.skin}"/>`;
  } else {
    const vl = smooth([[376, 452], [452, 448], [474, 470], [470, 720], [372, 706], [358, 644], [350, 504]]);
    const vr = smooth([[648, 452], [572, 448], [550, 470], [554, 720], [652, 706], [666, 644], [674, 504]]);
    s += L(vl, A.vest, A.vestShade, '#FFC98A', { shadowW: 36, rimW: 4 });
    s += L(vr, A.vest, A.vestShade, '#FFC98A', { shadowW: 36, rimW: 4 });
    for (const [x1, x2] of [[392, 424], [600, 632]]) s += `<path d="M${x1},456 V712 h${x2 - x1} V456 Z" fill="${A.reflect}" opacity="0.85"/>`;
    s += `<path d="M360,640 Q512,664 664,640 v26 Q512,690 360,666 Z" fill="${A.reflect}" opacity="0.85"/>`;
    s += `<path d="M478,442 Q512,486 546,442" fill="${A.skin}"/>`;
  }
  // neck
  s += L(capsule([512, 392], [512, 450], 38, 40), A.skin, A.skinShade, A.skinLit, { shadowW: 22, rimW: 4 });
  s += `<path d="M478,444 Q512,484 546,444 L546,440 Q512,462 478,440 Z" fill="${A.skinShade}" opacity="0.55"/>`;
  s += `</g>`;
  // arms (front of the body)
  s += `<g transform="translate(0,${dy})">${arm('L', p, outfit)}${arm('R', p, outfit)}</g>`;

  // head group
  const face = smooth([[0, -300], [62, -296], [104, -262], [116, -212], [112, -160], [94, -104], [56, -62], [0, -48], [-56, -62], [-94, -104], [-112, -160], [-116, -212], [-104, -262], [-62, -296]]);
  let h = `<g class="rig-head" transform="${headTransform(poseName)}" data-pivot="${NECK.join(' ')}">`;
  // ears first (behind the face) and the pen behind the right ear
  for (const sd of [-1, 1]) h += H(smooth([[sd * 108, -222], [sd * 134, -216], [sd * 138, -176], [sd * 116, -150], [sd * 104, -170]]), A.skin, A.skinShade, A.skinLit, { shadowW: 10, rimW: 3 });
  h += `<path d="M114,-186 q18,-4 14,-20" stroke="${A.skinShade}" stroke-width="4" fill="none" opacity="0.6"/>`;
  h += H(capsule([108, -236], [124, -196], 5.5, 5.5), A.pen, '#0E8B84', '#CFFFF9', { shadowW: 5, rimW: 2, rim: null });
  h += H(face, A.skin, A.skinShade, A.skinLit, { shadowW: 40, rimW: 5, litOp: 0.6 });
  // stubble on the lower face + eye sockets + cheeks + nose
  const clip = id('fc');
  h += `<clipPath id="${clip}"><path d="${face}"/></clipPath><g clip-path="url(#${clip})"><rect x="-130" y="-132" width="260" height="110" fill="${A.hair}" opacity="0.16" filter="url(#${blurFilter(5)})"/>` +
    `<ellipse cx="-52" cy="-206" rx="38" ry="14" fill="${A.skinShade}" opacity="0.28" filter="url(#${blurFilter(5)})"/><ellipse cx="52" cy="-206" rx="38" ry="14" fill="${A.skinShade}" opacity="0.28" filter="url(#${blurFilter(5)})"/></g>`;
  h += `<ellipse cx="-72" cy="-132" rx="22" ry="13" fill="${A.blush}" opacity="0.3" filter="url(#${blurFilter(6)})"/><ellipse cx="72" cy="-132" rx="22" ry="13" fill="${A.blush}" opacity="0.3" filter="url(#${blurFilter(6)})"/>`;
  h += `<ellipse cx="-4" cy="-160" rx="12" ry="17" fill="${A.skinLit}" opacity="0.5" filter="url(#${blurFilter(4)})"/>`;
  h += `<path d="M-16,-140 Q0,-128 16,-140" fill="none" stroke="${A.skinShade}" stroke-width="5" stroke-linecap="round" opacity="0.7"/><path d="M12,-176 Q22,-152 14,-142" fill="none" stroke="${A.skinShade}" stroke-width="3.5" stroke-linecap="round" opacity="0.5"/>`;
  h += brows(p.brows);
  h += `<g class="rig-eyes">${eyes(p)}</g>`;
  h += `<g class="rig-blink-slot">${bl ? blink(p) : ''}</g>`;
  h += `<g class="rig-mouth-slot" transform="translate(${MOUTH_AT.join(',')})">${m ? mouth(m) : ''}</g>`;
  // hair: short, black, a quiff swept to the viewer's right; sideburns
  const hair = smooth([[-118, -190], [-126, -248], [-100, -306], [-44, -354], [30, -368], [96, -346], [126, -272], [122, -204], [108, -232], [74, -262], [14, -274], [-52, -262], [-98, -232]]);
  if (!site) {
    h += H(hair, A.hair, A.hairShade, A.hairLit, { shadowW: 26, rimW: 5, litOp: 0.7 });
    h += `<path d="M-90,-300 Q-20,-338 70,-318" stroke="${A.hairLit}" stroke-width="5" fill="none" stroke-linecap="round" opacity="0.75"/><path d="M-60,-282 Q10,-312 90,-290" stroke="${A.hairLit}" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.5"/>`;
  } else {
    h += H(hair, A.hair, A.hairShade, A.hairLit, { shadowW: 26, rimW: 5 });
    // hard hat
    const hat = smooth([[-126, -238], [-124, -300], [-80, -346], [0, -366], [80, -346], [124, -300], [126, -238], [60, -246], [-60, -246]]);
    h += H(hat, A.helmet, A.helmetShade, '#ffffff', { shadowW: 40, rimW: 5 });
    h += `<path d="M-140,-236 Q0,-262 140,-236 Q142,-224 130,-222 Q0,-244 -130,-222 Q-142,-224 -140,-236 Z" fill="${A.helmetShade}"/><path d="M-138,-238 Q0,-264 138,-238" stroke="#fff" stroke-width="3" fill="none" opacity="0.7"/>`;
    h += `<path d="M-14,-364 Q0,-370 14,-364 L18,-250 L-18,-250 Z" fill="${A.sole}" opacity="0.95"/>`;
    h += `<circle cx="0" cy="-292" r="13" fill="${C.beam}"/><path d="M-6,-296 L-6,-288 M-6,-292 L4,-292 M4,-296 L4,-288" stroke="${C.ink}" stroke-width="2.5" opacity="0"/>`;
  }
  for (const sd of [-1, 1]) h += H(capsule([sd * 108, -224], [sd * 108, -166], 8, 6), A.hair, A.hairShade, A.hairLit, { shadowW: 5, rimW: 2 }); // sideburns
  h += `</g>`;
  s += h;
  return finish(s);
}
export const ISHU = {
  name: 'Ishu', draw, mouth, blink,
  rig: { poses: POSE, mouthAt: MOUTH_AT, eyes: EYES },
  headTransform,
  mouthTransform: (pose) => `${headTransform(pose)} translate(${MOUTH_AT.join(',')})`,
  blinkTransform: (pose) => headTransform(pose),
  faceBox: (pose) => { const p = POSE[pose]; return { x: NECK[0] - 190, y: NECK[1] + p.dy - 400, w: 380, h: 440 }; },
};
