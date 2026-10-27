// Ishu: one parametric rig for every style option (A painted, B 3D toy, C flat vector, D comic).
// The character is described in 3D (joints, capsules, lofted torso, a head built from cross-sections),
// so the 2D styles can project it at any turn (front, 3/4, side) and the 3D style can build meshes from
// the same numbers. Plain ES module: runs in Node (2D build) and in the browser (three.js stage).
//
// LIKENESS holds everything a photo of Ishan would set. It is a neutral designed face until his photo
// arrives; nothing here describes his real appearance.

export const LIKENESS = {
  skin: '#A86F4C',          // skin tone (base); shade and lit tones are derived
  face: { width: 1.0, jaw: 0.55, chin: 0.4, cheek: 1.0, length: 1.0 }, // face shape (0..1 dials)
  hair: { style: 'side-part', color: '#1C1620', volume: 1.0, hairline: 0.0 }, // styles: side-part, quiff, crop, wavy, receding, buzz
  brows: { weight: 1.0, arch: 0.25, color: '#1A1218' },
  beard: 'none',            // none, stubble, short, full
  moustache: false,
  glasses: 'none',          // none, round, rect
  eyes: { size: 1.0, spacing: 1.0, color: '#2A1A14' },
  nose: { width: 1.0, length: 1.0 },
  ears: 1.0,
};

// One outfit across all options: open teal overshirt with rolled sleeves over a marigold tee,
// indigo jeans, white sneakers. Teal and marigold carry over from the brand; Ishan decides.
export const OUTFIT = {
  shirt: '#2F8F8A', shirtShade: '#17504F', shirtLit: '#5BB8A6',
  tee: '#FFB547', teeShade: '#C9782A', teeLit: '#FFE0A0',
  jeans: '#34437F', jeansShade: '#1E2752', jeansLit: '#5466A8',
  shoe: '#ECE7DD', shoeShade: '#9A93A8', sole: '#C9C2D2',
  pin: '#FFB547',
};

// ---------- colour helpers ----------
const hx = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (c) => '#' + c.map((v) => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
export const mix = (a, b, k) => { const A = hx(a), B = hx(b); return toHex(A.map((v, i) => v + (B[i] - v) * k)); };
export function skinTones(base) {
  return { base, shade: mix(mix(base, '#3A1A2A', 0.42), '#2A2050', 0.12), lit: mix(base, '#FFC890', 0.38), blush: mix(base, '#E0685A', 0.35), lip: mix(base, '#6E2A2A', 0.4) };
}

// ---------- proportions per style (units: the A-style figure is about 1.0 tall) ----------
export const STYLE = {
  A: { name: 'Lit painted 2D', headH: 0.165, headWk: 0.40, neck: 0.034, neckR: 0.026, shoulder: 0.112, chestD: 0.062, torso: 0.30, hip: 0.084, leg: 0.47, upperArm: 0.162, foreArm: 0.15, rUA: 0.029, rFA: 0.023, rTh: 0.043, rSh: 0.032, hand: 0.025, shoe: [0.034, 0.026, 0.062], angular: 0 },
  B: { name: 'Stylised 3D toy', headH: 0.27, headWk: 0.44, neck: 0.018, neckR: 0.034, shoulder: 0.118, chestD: 0.08, torso: 0.25, hip: 0.098, leg: 0.32, upperArm: 0.13, foreArm: 0.115, rUA: 0.04, rFA: 0.034, rTh: 0.052, rSh: 0.045, hand: 0.036, shoe: [0.045, 0.034, 0.075], angular: 0 },
  C: { name: 'Flat vector', headH: 0.235, headWk: 0.45, neck: 0.024, neckR: 0.022, shoulder: 0.098, chestD: 0.058, torso: 0.28, hip: 0.08, leg: 0.39, upperArm: 0.145, foreArm: 0.13, rUA: 0.026, rFA: 0.022, rTh: 0.035, rSh: 0.029, hand: 0.024, shoe: [0.03, 0.022, 0.055], angular: 0 },
  D: { name: 'Comic line', headH: 0.142, headWk: 0.385, neck: 0.04, neckR: 0.027, shoulder: 0.126, chestD: 0.066, torso: 0.31, hip: 0.08, leg: 0.5, upperArm: 0.172, foreArm: 0.158, rUA: 0.031, rFA: 0.024, rTh: 0.043, rSh: 0.031, hand: 0.026, shoe: [0.034, 0.026, 0.066], angular: 1 },
};

// ---------- small maths ----------
export const V = {
  add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
  sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
  mul: (a, k) => [a[0] * k, a[1] * k, a[2] * k],
  len: (a) => Math.hypot(a[0], a[1], a[2]),
  lerp: (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k],
};
/** catmull-rom resample of [t, value] control points (t descending or ascending), returns f(t) */
export function curve(pts) {
  const P = pts.slice().sort((a, b) => a[0] - b[0]);
  const dense = [];
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)];
    for (let s = 0; s < 12; s++) {
      const u = s / 12, u2 = u * u, u3 = u2 * u;
      const f = (k) => 0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * u + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * u3);
      dense.push([f(0), f(1)]);
    }
  }
  dense.push(P[P.length - 1]);
  return (t) => {
    if (t <= dense[0][0]) return dense[0][1];
    for (let i = 1; i < dense.length; i++) if (t <= dense[i][0]) { const a = dense[i - 1], b = dense[i]; const k = (t - a[0]) / (b[0] - a[0] || 1); return a[1] + (b[1] - a[1]) * k; }
    return dense[dense.length - 1][1];
  };
}

// ---------- the head: cross-sections over t in [-1 (chin), 1 (crown)] ----------
export function headShape(L, S) {
  const f = L.face, ang = S.angular;
  const jawW = 0.56 + 0.34 * f.jaw + 0.06 * ang, chinW = 0.22 + 0.3 * f.chin + 0.06 * ang;
  const width = curve([[1, 0], [0.95, 0.42], [0.82, 0.76], [0.58, 0.95], [0.3, 1.0], [0.02, 0.985 * f.cheek], [-0.3, (0.93 - 0.03 * ang) * f.cheek], [-0.58, jawW + (ang ? 0.04 : 0)], [-0.84, chinW + (ang ? 0.08 : 0)], [-0.96, chinW * 0.72], [-1, 0]]);
  const front = curve([[1, 0], [0.92, 0.42], [0.72, 0.8], [0.42, 0.93], [0.18, 0.9], [0.0, 0.93], [-0.3, 0.98], [-0.55, 0.93], [-0.78, 0.82], [-0.93, 0.6], [-1, 0]]);
  const back = curve([[1, 0], [0.9, 0.6], [0.62, 1.02], [0.25, 1.1], [-0.15, 0.98], [-0.5, 0.62], [-0.8, 0.36], [-1, 0]]);
  const H = S.headH * f.length, hw = S.headH * S.headWk * f.width;
  return { H, hw, width: (t) => width(t) * hw, front: (t) => front(t) * hw * 0.98, back: (t) => back(t) * hw * 1.02, y: (t) => t * H / 2 };
}
/** a point on the head surface at horizontal angle a (0 = front, + = character's left, viewer's right) and height t, pushed out by `out` */
export function headPoint(hs, a, t, out = 0) {
  const w = hs.width(t), d = Math.cos(a) >= 0 ? hs.front(t) : hs.back(t);
  const x = Math.sin(a) * (w + out), z = Math.cos(a) * (d + out), y = hs.y(t);
  let nx = Math.sin(a) / Math.max(w, 1e-4), nz = Math.cos(a) / Math.max(d, 1e-4);
  const n = Math.hypot(nx, nz) || 1; nx /= n; nz /= n;
  return { p: [x, y, z], n: [nx, 0, nz] };
}

// ---------- expressions ----------
// brows: [inner, outer] raise in -1..1 per side; lids: 0 closed .. 1 open .. 1.3 wide; look: [x, y] in -1..1
export const EXPR = {
  neutral: { browL: [0, 0], browR: [0, 0], lidL: 1, lidR: 1, look: [0, 0], mouth: 'X' },
  talk: { browL: [0.35, 0.45], browR: [0.1, 0.15], lidL: 1.02, lidR: 1, look: [0, 0], mouth: 'smile' },
  think: { browL: [0.6, 0.3], browR: [-0.45, -0.15], lidL: 0.95, lidR: 0.7, look: [-0.65, 0.7], mouth: 'think' },
  surprised: { browL: [0.95, 0.75], browR: [0.95, 0.75], lidL: 1.3, lidR: 1.3, look: [0, 0], mouth: 'O' },
  gesture: { browL: [0.3, 0.55], browR: [0.25, 0.4], lidL: 1.05, lidR: 1.05, look: [-0.5, 0.15], mouth: 'C' },
  blink: { browL: [0, 0], browR: [0, 0], lidL: 0, lidR: 0, look: [0, 0], mouth: 'X' },
};
export const VISEMES = ['X', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
export const VISEME_LABEL = { X: 'X rest', A: 'A  M B P', B: 'B  K S T EE', C: 'C  EH AE', D: 'D  AA', E: 'E  AO ER', F: 'F  OO W', G: 'G  F V', H: 'H  L' };
/** mouth geometry in unit space (width 1 = full mouth width): open height, width factor, teeth, tongue, corner lift, round */
export const MOUTH = {
  X: { w: 0.78, h: 0, lift: 0.09 },
  A: { w: 0.66, h: 0, lift: 0.0, press: true },
  B: { w: 0.92, h: 0.16, teeth: 0.85, lift: 0.06 },
  C: { w: 0.86, h: 0.34, teeth: 0.35, tongue: 0.25, lift: 0.04 },
  D: { w: 0.9, h: 0.62, teeth: 0.22, tongue: 0.4, lift: 0.02 },
  E: { w: 0.6, h: 0.44, teeth: 0.15, tongue: 0.3, round: 0.7 },
  F: { w: 0.4, h: 0.28, round: 1, lips: true },
  G: { w: 0.8, h: 0.16, teeth: 1, lipUnder: true, lift: 0.0 },
  H: { w: 0.84, h: 0.4, teeth: 0.25, tongueUp: true, lift: 0.03 },
  smile: { w: 0.98, h: 0.3, teeth: 0.5, tongue: 0.2, lift: 0.22, smile: true },
  think: { w: 0.55, h: 0, lift: -0.05, side: -0.22, tilt: 0.12 },
  O: { w: 0.5, h: 0.5, round: 1, teeth: 0.1, tongue: 0.25 },
};

// ---------- poses ----------
// Each arm: elbow and hand as offsets from the shoulder in units of the full arm length (x out from the body side,
// y up, z forward). Legs: knee and ankle offsets from the hip in units of leg length. lean: body roll (deg),
// headRoll (deg), headYaw (rad, added to the body turn), hand shapes: open, point, fist, chin, relaxed, wave.
export const POSE = {
  stand: { armR: { e: [0.16, -0.48, 0.02], h: [0.2, -0.95, 0.06], hand: 'relaxed' }, armL: { e: [0.16, -0.48, 0.02], h: [0.2, -0.95, 0.06], hand: 'relaxed' },
    legR: { k: [0.03, -0.5, 0.02], a: [0.05, -0.98, 0] }, legL: { k: [0.03, -0.5, 0.02], a: [0.05, -0.98, 0] }, lean: 0, headRoll: 0, headYaw: 0 },
  talk: { armR: { e: [0.18, -0.46, 0.06], h: [0.22, -0.92, 0.1], hand: 'relaxed' }, armL: { e: [0.32, -0.36, 0.12], h: [0.42, 0.06, 0.32], hand: 'open' },
    legR: { k: [0.05, -0.5, 0.02], a: [0.09, -0.98, 0] }, legL: { k: [0.0, -0.5, 0.04], a: [0.0, -0.98, 0.02] }, lean: -2, headRoll: -4, headYaw: 0 },
  hero: { armR: { e: [0.3, -0.34, 0.16], h: [0.66, -0.1, 0.5], hand: 'open' }, armL: { e: [0.22, -0.46, 0.04], h: [0.12, -0.6, 0.34], hand: 'fist' },
    legR: { k: [0.07, -0.5, 0.03], a: [0.15, -0.98, 0.02] }, legL: { k: [-0.01, -0.5, 0.06], a: [-0.02, -0.98, 0.02] }, lean: 3, headRoll: 5, headYaw: 0 },
  think: { armR: { e: [0.06, -0.42, 0.3], h: [-0.2, -0.36, 0.42], hand: 'fist' }, armL: { e: [0.2, -0.44, 0.2], h: [0.02, 0.18, 0.4], hand: 'chin' },
    legR: { k: [0.04, -0.5, 0.02], a: [0.06, -0.98, 0] }, legL: { k: [0.02, -0.5, 0.03], a: [0.03, -0.98, 0.02] }, lean: 2, headRoll: 6, headYaw: 0 },
  surprised: { armR: { e: [0.45, -0.18, 0.12], h: [0.56, 0.3, 0.2], hand: 'open' }, armL: { e: [0.45, -0.18, 0.12], h: [0.56, 0.3, 0.2], hand: 'open' },
    legR: { k: [0.05, -0.5, 0.0], a: [0.1, -0.98, -0.02] }, legL: { k: [0.05, -0.5, 0.0], a: [0.1, -0.98, -0.02] }, lean: 0, headRoll: 0, headYaw: 0 },
};

// ---------- build: the full figure as 3D primitives ----------
// Coordinates: y up from the floor, x to the viewer's right when the figure faces the viewer (+z).
// The character's right side is -x.
export function buildFigure({ style = 'A', pose = 'stand', expr = 'neutral', likeness = LIKENESS } = {}) {
  const S = STYLE[style], P = POSE[pose], L = likeness;
  const sk = skinTones(L.skin), O = OUTFIT;
  const prims = [];
  const legLen = S.leg, ankleY = S.shoe[1] * 1.2;
  const hipY = legLen + ankleY * 0.4;
  const shoulderY = hipY + S.torso;
  const lean = (P.lean || 0) * Math.PI / 180;
  const sway = (y) => Math.sin(lean) * (y - hipY); // lean moves the upper body sideways
  const neckBase = [sway(shoulderY), shoulderY + 0.006, 0];
  const chinY = shoulderY + S.neck;
  const hs = headShape(L, S);
  const headC = [sway(chinY + hs.H / 2), chinY + hs.H / 2 - 0.012, 0.004];

  // legs (hip sockets at +-0.55 of hip half-width)
  const legs = {};
  for (const side of ['R', 'L']) {
    const sx = side === 'R' ? -1 : 1, lg = P['leg' + side];
    const hip = [sx * S.hip * 0.52, hipY, 0];
    const knee = V.add(hip, [sx * lg.k[0] * legLen, lg.k[1] * legLen, lg.k[2] * legLen]);
    const ankle = V.add(hip, [sx * lg.a[0] * legLen, lg.a[1] * legLen + 0.0, lg.a[2] * legLen]);
    ankle[1] = Math.max(ankle[1], ankleY);
    legs[side] = { hip, knee, ankle };
    prims.push({ k: 'limb', name: 'leg' + side, pts: [hip, knee, [ankle[0], ankle[1] + S.shoe[1] * 0.2, ankle[2]]], r: [S.rTh, S.rSh * 1.02, S.rSh * 1.06], mat: 'jeans', group: 'leg' + side, hem: true });
    prims.push({ k: 'ell', name: 'shoe' + side, c: [ankle[0] + sx * 0.004, S.shoe[1], ankle[2] + S.shoe[2] * 0.42], r: S.shoe, mat: 'shoe', group: 'leg' + side, sole: true });
  }
  // pelvis (jeans) and torso (overshirt) as lofts: rings {y, w (half width), df, db, cx}
  const ring = (y, w, df, db) => ({ y, w, df, db: db ?? df, cx: sway(y) });
  prims.push({ k: 'loft', name: 'pelvis', mat: 'jeans', rings: [ring(hipY - 0.07, S.hip * 0.82, S.chestD * 0.8), ring(hipY - 0.03, S.hip * 1.0, S.chestD * 0.88), ring(hipY + 0.03, S.hip * 1.02, S.chestD * 0.86)] });
  const torsoRings = [
    ring(hipY - 0.045, S.hip * 1.08, S.chestD * 0.92), ring(hipY + 0.02, S.hip * 1.06, S.chestD * 0.9),
    ring(hipY + S.torso * 0.38, S.hip * 1.0 + (S.shoulder - S.hip) * 0.35, S.chestD * 0.92),
    ring(hipY + S.torso * 0.7, S.shoulder * 0.98, S.chestD * 1.02),
    ring(shoulderY - 0.012, S.shoulder * 0.9, S.chestD * 0.86), ring(shoulderY + 0.012, S.shoulder * 0.42, S.chestD * 0.5),
  ];
  prims.push({ k: 'loft', name: 'torso', mat: 'shirt', rings: torsoRings, open: { a: 0.36, from: hipY - 0.045, to: shoulderY - 0.004, mat: 'tee' } });
  // collar: two lapel flaps around the neck opening
  prims.push({ k: 'collar', name: 'collar', at: neckBase, w: S.shoulder * 0.48, d: S.chestD * 0.62, h: 0.03 + S.torso * 0.08, mat: 'shirt' });
  // a small star pin on the left chest (the character's left = +x)
  prims.push({ k: 'pin', name: 'pin', ring: torsoRings[3], a: 0.62, y: hipY + S.torso * 0.74, r: 0.0085 * (S.headH / 0.165) ** 0.4, mat: 'pin' });
  // neck
  prims.push({ k: 'cap', name: 'neck', a: [neckBase[0], shoulderY - 0.02, -hs.hw * 0.12], b: [headC[0], chinY + hs.H * 0.14, -hs.hw * 0.3], ra: S.neckR, rb: S.neckR * 0.95, mat: 'skin', group: 'neck' });

  // arms
  const armLen = S.upperArm + S.foreArm;
  for (const side of ['R', 'L']) {
    const sx = side === 'R' ? -1 : 1, ar = P['arm' + side];
    const sh = [sway(shoulderY) + sx * (S.shoulder - S.rUA * 0.55), shoulderY - S.rUA * 0.7, -0.004];
    const elbow = V.add(sh, [sx * ar.e[0] * armLen, ar.e[1] * armLen, ar.e[2] * armLen]);
    let hand = V.add(sh, [sx * ar.h[0] * armLen, ar.h[1] * armLen, ar.h[2] * armLen]);
    // keep segment lengths honest: scale the elbow and hand offsets onto the bone lengths
    const fix = (a, b, L0) => { const d = V.sub(b, a), l = V.len(d) || 1; return V.add(a, V.mul(d, L0 / l)); };
    const el2 = fix(sh, elbow, S.upperArm);
    hand = fix(el2, hand, S.foreArm);
    const cuffEnd = V.lerp(el2, hand, 0.3);
    prims.push({ k: 'cap', name: 'fore' + side, a: el2, b: hand, ra: S.rFA, rb: S.rFA * 0.8, mat: 'skin', group: 'arm' + side });
    prims.push({ k: 'limb', name: 'sleeve' + side, pts: [sh, el2, cuffEnd], r: [S.rUA * 1.08, S.rUA * 0.98, S.rFA * 1.22], mat: 'shirt', group: 'arm' + side, cuff: true });
    prims.push({ k: 'hand', name: 'hand' + side, c: hand, dir: V.sub(hand, el2), r: S.hand, shape: ar.hand, side, mat: 'skin', group: 'arm' + side });
  }
  // the head
  prims.push({ k: 'head', name: 'head', c: headC, hs, roll: (P.headRoll || 0) + (P.lean || 0) * 0.5, yaw: P.headYaw || 0, expr: typeof expr === 'string' ? EXPR[expr] : expr, L, S, pivot: [neckBase[0], chinY, 0], group: 'head' });

  const mats = {
    skin: { base: sk.base, shade: sk.shade, lit: sk.lit },
    shirt: { base: O.shirt, shade: O.shirtShade, lit: O.shirtLit },
    tee: { base: O.tee, shade: O.teeShade, lit: O.teeLit },
    jeans: { base: O.jeans, shade: O.jeansShade, lit: O.jeansLit },
    shoe: { base: O.shoe, shade: O.shoeShade, lit: '#FFFFFF', sole: O.sole },
    pin: { base: O.pin, shade: '#C9782A', lit: '#FFF0C8' },
    hair: { base: L.hair.color, shade: mix(L.hair.color, '#000000', 0.45), lit: mix(L.hair.color, '#6A5A8C', 0.35) },
  };
  const height = headC[1] + hs.H / 2 + (L.hair.style === 'quiff' ? 0.02 : 0.01) * (S.headH / 0.165);
  return { prims, mats, skinT: sk, S, L, hs, headC, height, hipY, shoulderY, legs };
}

/** the parameters a photo sets, for the README and the likeness strip */
export const LIKENESS_DIALS = [
  ['skin', 'skin tone (one colour; shade, lit side and blush are derived)'],
  ['face.width / face.length', 'face width and length'],
  ['face.jaw / face.chin / face.cheek', 'jaw width (round to square), chin, cheekbones'],
  ['hair.style / color / volume / hairline', 'side-part, quiff, crop, wavy, receding, buzz; colour; volume; hairline height'],
  ['brows.weight / arch / color', 'eyebrow thickness, arch, colour'],
  ['beard / moustache', 'none, stubble, short, full; moustache on or off'],
  ['glasses', 'none, round, rect'],
  ['eyes.size / spacing / color', 'eye size, spacing, iris colour'],
  ['nose.width / length', 'nose width and length'],
  ['ears', 'ear size'],
];
