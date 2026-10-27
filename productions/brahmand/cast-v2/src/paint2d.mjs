// Ishu in 2D: projects the 3D rig (rig.mjs) at any turn and paints it in one of three styles.
//   A  lit painted 2D (the style-frame rooftop repaint: no outlines, soft form shadow, warm lit side, cool rim, grain)
//   C  clean flat vector (Kurzgesagt-like: flat fills, one hard shadow shape, a crisp rim line, simple dot eyes)
//   D  bold comic line (ink outlines, cel shadow with halftone, lit colour, inked features)
import { buildFigure, headPoint, MOUTH, EXPR, mix, V } from './rig.mjs';

// ---------- svg helpers (defs collected per document, flushed by finish) ----------
const defs = [];
let uid = 0;
export const id = (p) => `${p}${++uid}`;
export const f1 = (n) => (Math.round(n * 10) / 10).toString();
export function finish(body) { const d = defs.splice(0); return (d.length ? `<defs>${d.join('')}</defs>` : '') + body; }
export function addDef(s) { defs.push(s); }
export function blurFilter(s) { const k = id('b'); defs.push(`<filter id="${k}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${s}"/></filter>`); return k; }
export function crescent(d, dx, dy, color, blur = 0, opacity = 1) {
  const c = id('c'), m = id('m');
  const grow = 2 * blur + 1.2, n = Math.hypot(dx, dy) || 1;
  dx += (dx / n) * grow; dy += (dy / n) * grow;
  const bf = blur ? ` filter="url(#${blurFilter(blur)})"` : '';
  defs.push(`<clipPath id="${c}"><path d="${d}"/></clipPath>`);
  defs.push(`<mask id="${m}" maskUnits="userSpaceOnUse" x="-4000" y="-4000" width="9000" height="9000"><rect x="-4000" y="-4000" width="9000" height="9000" fill="#fff"/><path d="${d}" transform="translate(${f1(dx)} ${f1(dy)})" fill="#000" stroke="#000" stroke-width="${f1(grow * 2)}" stroke-linejoin="round"${bf}/></mask>`);
  return `<g clip-path="url(#${c})"><g mask="url(#${m})"><path d="${d}" fill="${color}" opacity="${opacity}"/></g></g>`;
}
export function grainFilter(seed, amount = 0.09, freq = 0.9) {
  const k = id('g');
  defs.push(`<filter id="${k}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="2" seed="${seed}" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 ${amount * 4} -${amount * 2}" result="g"/><feComposite in="g" in2="SourceAlpha" operator="in" result="gm"/><feBlend in="SourceGraphic" in2="gm" mode="overlay"/></filter>`);
  return k;
}
function halftone(color, size) {
  const k = id('h');
  defs.push(`<pattern id="${k}" patternUnits="userSpaceOnUse" width="${f1(size)}" height="${f1(size)}" patternTransform="rotate(30)"><circle cx="${f1(size / 2)}" cy="${f1(size / 2)}" r="${f1(size * 0.3)}" fill="${color}"/></pattern>`);
  return `url(#${k})`;
}
export function smooth(pts, k = 1, closed = true) {
  const n = pts.length; if (n < 2) return '';
  let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  const N = closed ? n : n - 1;
  for (let i = 0; i < N; i++) {
    const p0 = pts[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[closed ? (i + 2) % n : Math.min(n - 1, i + 2)];
    const c1 = [p1[0] + ((p2[0] - p0[0]) / 6) * k, p1[1] + ((p2[1] - p0[1]) / 6) * k];
    const c2 = [p2[0] - ((p3[0] - p1[0]) / 6) * k, p2[1] - ((p3[1] - p1[1]) / 6) * k];
    d += ` C${f1(c1[0])} ${f1(c1[1])} ${f1(c2[0])} ${f1(c2[1])} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d + (closed ? ' Z' : '');
}
const poly = (pts) => 'M' + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join(' L') + ' Z';
export function capsule2([x1, y1], [x2, y2], r1, r2) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1e-3, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const pts = [], N = 12;
  for (let i = 0; i <= N; i++) { const a = -Math.PI / 2 + (Math.PI * i) / N; const c = Math.cos(a), s = Math.sin(a); pts.push([x2 + (ux * c + nx * s) * r2, y2 + (uy * c + ny * s) * r2]); }
  for (let i = 0; i <= N; i++) { const a = Math.PI / 2 + (Math.PI * i) / N; const c = Math.cos(a), s = Math.sin(a); pts.push([x1 + (ux * c + nx * s) * r1, y1 + (uy * c + ny * s) * r1]); }
  return poly(pts);
}
/** one smooth outline through a joint chain (2D points, radii), round caps at both ends */
export function limb2(pts, rs, flatEnd = false) {
  const n = pts.length, nrm = [];
  for (let i = 0; i < n; i++) {
    const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
    nrm.push([-dy, dx]);
  }
  // subdivide for a smoother outline
  const P2 = [], R2 = [], N2 = [];
  for (let i = 0; i < n - 1; i++) for (let k = 0; k < 3; k++) {
    const u = k / 3, q = [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u];
    const nn = [nrm[i][0] * (1 - u) + nrm[i + 1][0] * u, nrm[i][1] * (1 - u) + nrm[i + 1][1] * u]; const l = Math.hypot(...nn) || 1;
    P2.push(q); R2.push(rs[i] + (rs[i + 1] - rs[i]) * u); N2.push([nn[0] / l, nn[1] / l]);
  }
  P2.push(pts[n - 1]); R2.push(rs[n - 1]); N2.push(nrm[n - 1]);
  const left = P2.map((p, i) => [p[0] + N2[i][0] * R2[i], p[1] + N2[i][1] * R2[i]]);
  const right = P2.map((p, i) => [p[0] - N2[i][0] * R2[i], p[1] - N2[i][1] * R2[i]]);
  const cap = (p, nn, tt, r) => { const out = []; for (let k = 1; k < 6; k++) { const a = Math.PI * k / 6; out.push([p[0] + (nn[0] * Math.cos(a) + tt[0] * Math.sin(a)) * r, p[1] + (nn[1] * Math.cos(a) + tt[1] * Math.sin(a)) * r]); } return out; };
  const m = P2.length - 1;
  const tan = (i, j) => { const dx = P2[j][0] - P2[i][0], dy = P2[j][1] - P2[i][1], l = Math.hypot(dx, dy) || 1; return [dx / l, dy / l]; };
  const tE = tan(m - 1, m), tS = tan(0, 1);
  const endCap = flatEnd ? [] : cap(P2[m], N2[m], tE, R2[m]);
  const startCap = cap(P2[0], [-N2[0][0], -N2[0][1]], [-tS[0], -tS[1]], R2[0]);
  return smooth(left.concat(endCap, right.reverse(), startCap), 0.9);
}
function hull(points) {
  const p = points.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cr = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lo = [], up = [];
  for (const q of p) { while (lo.length >= 2 && cr(lo[lo.length - 2], lo[lo.length - 1], q) <= 0) lo.pop(); lo.push(q); }
  for (let i = p.length - 1; i >= 0; i--) { const q = p[i]; while (up.length >= 2 && cr(up[up.length - 2], up[up.length - 1], q) <= 0) up.pop(); up.push(q); }
  return lo.slice(0, -1).concat(up.slice(0, -1));
}

// ---------- style looks ----------
export const LOOK = {
  A: { grain: true, outline: 0, blur: 1, rim: '#9FB4FF', rimOp: 0.85, eye: 'painted' },
  C: { grain: false, outline: 0, blur: 0, rim: '#B9C8FF', rimOp: 0.9, eye: 'dot' },
  D: { grain: false, outline: 1, blur: 0, rim: '#FFC46B', rimOp: 1, eye: 'ink', ink: '#140D1C' },
};

/** paint one lit part in a style. key, rim: directions TOWARD the lights (2D, y down). sc: pixels per unit */
function partS(style, d, m, o = {}) {
  const L = LOOK[style];
  const { key = [-1, -0.6], rimDir = [1, -0.8], w = 30, rimW = 4, noRim = false, noLit = false, litOp = 0.5 } = o;
  const kn = Math.hypot(...key), rn = Math.hypot(...rimDir);
  const kx = key[0] / kn, ky = key[1] / kn, rx = rimDir[0] / rn, ry = rimDir[1] / rn;
  let s = `<path d="${d}" fill="${m.base}"/>`;
  if (style === 'A') {
    s += crescent(d, kx * w, ky * w, m.shade, w * 0.45, 0.9);
    if (!noLit && m.lit) s += crescent(d, -kx * w * 0.6, -ky * w * 0.6, m.lit, w * 0.3, litOp);
    if (!noRim) s += crescent(d, -rx * rimW, -ry * rimW, L.rim, 0.6, L.rimOp);
  } else if (style === 'C') {
    s += crescent(d, kx * w * 0.32, ky * w * 0.32, m.shade, 0, 0.5);
    if (!noRim) s += crescent(d, -rx * rimW * 0.8, -ry * rimW * 0.8, L.rim, 0, 0.75);
  } else if (style === 'D') {
    s += crescent(d, kx * w * 0.5, ky * w * 0.5, m.shade, 0, 0.92);
    s += crescent(d, kx * w * 0.8, ky * w * 0.8, halftone(mix(m.shade, '#000000', 0.35), Math.max(4, w * 0.16)), 0, 0.8);
    if (!noRim) s += crescent(d, -rx * rimW * 0.9, -ry * rimW * 0.9, L.rim, 0, 0.95);
    s += `<path d="${d}" fill="none" stroke="${L.ink}" stroke-width="${f1(o.ink ?? Math.max(2.4, w * 0.13))}" stroke-linejoin="round"/>`;
  }
  return s;
}

// ---------- projection ----------
export function projector(yaw, sc, ox, oy) {
  const c = Math.cos(yaw), s = Math.sin(yaw);
  return {
    yaw, sc, c, s,
    p: (q) => [ox + (q[0] * c + q[2] * s) * sc, oy - q[1] * sc],
    depth: (q) => -q[0] * s + q[2] * c,
    nz: (n) => -n[0] * s + n[2] * c,
    xr: (q) => q[0] * c + q[2] * s,
  };
}

// ---------- the head ----------
export function hairLine(style, a) { // hairline height t at angle a (cyclic)
  const A = Math.abs(((a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI);
  const pts = style === 'receding' ? [[0, 0.74], [0.45, 0.62], [0.75, 0.66], [1.1, 0.4], [1.5, 0.18], [1.95, -0.08], [2.6, -0.36], [Math.PI, -0.44]]
    : style === 'buzz' || style === 'crop' ? [[0, 0.6], [0.6, 0.56], [1.05, 0.36], [1.5, 0.2], [1.95, -0.05], [2.6, -0.34], [Math.PI, -0.42]]
      : [[0, 0.5], [0.5, 0.48], [0.95, 0.36], [1.3, 0.24], [1.42, -0.1], [1.56, -0.12], [1.7, 0.1], [2.0, -0.02], [2.6, -0.36], [Math.PI, -0.46]];
  for (let i = 1; i < pts.length; i++) if (A <= pts[i][0]) { const p = pts[i - 1], q = pts[i], k = (A - p[0]) / (q[0] - p[0]); return p[1] + (q[1] - p[1]) * k; }
  return pts[pts.length - 1][1];
}
const sstep = (e0, e1, x) => { const k = Math.max(0, Math.min(1, (x - e0) / (e1 - e0))); return k * k * (3 - 2 * k); };
function interpA(pts, a) { // piecewise-linear in signed angle a (pts sorted by angle, wraps at +-PI)
  for (let i = 1; i < pts.length; i++) if (a <= pts[i][0]) { const p = pts[i - 1], q = pts[i], k = (a - p[0]) / (q[0] - p[0]); return p[1] + (q[1] - p[1]) * k; }
  return pts[pts.length - 1][1];
}
/** the longer top hair: its lower boundary (a scalloped fringe at the front, higher than the faded sides) */
export function topLine(style, a) {
  if (style === 'buzz' || style === 'crop') return hairLine(style, a);
  const base = style === 'receding'
    ? [[-Math.PI, 0.16], [-2.2, 0.26], [-1.4, 0.5], [-0.75, 0.66], [-0.4, 0.62], [0, 0.72], [0.4, 0.62], [0.75, 0.66], [1.4, 0.5], [2.2, 0.26], [Math.PI, 0.16]]
    : [[-Math.PI, 0.12], [-2.2, 0.22], [-1.5, 0.36], [-1.0, 0.44], [-0.55, 0.57], [-0.32, 0.5], [0, 0.46], [0.45, 0.43], [0.95, 0.4], [1.5, 0.33], [2.2, 0.22], [Math.PI, 0.12]];
  let t = interpA(base, a);
  if (Math.abs(a) < 1.25 && style !== 'receding') t -= 0.045 * Math.pow(Math.abs(Math.sin((a + 0.32) * 5.2)), 0.6) * (1 - Math.abs(a) / 1.25); // fringe clumps
  return t;
}
export function hairOut(hairP, hs, a, t) { // shell offset (volume) of the top hair at angle a, height t
  const v = hairP.volume ?? 1, hw = hs.hw;
  let o = hw * (0.05 + 0.15 * sstep(0.25, 0.85, t)) * v;
  o *= 1 + 0.22 * Math.sin(a * 6 + 0.8) * sstep(0.55, 0.95, t);            // clumps on the crown silhouette
  if (hairP.style === 'side-part') o += hw * 0.09 * sstep(-0.6, 0.6, a) * sstep(0.45, 0.8, t) * v; // swept over to one side
  if (hairP.style === 'quiff') o += hw * 0.3 * Math.exp(-Math.pow(a / 0.75, 2)) * sstep(0.4, 0.85, t) * v;
  if (hairP.style === 'wavy') o += hw * (0.06 + 0.04 * Math.sin(a * 9 + t * 11)) * v;
  if (hairP.style === 'crop') o = hw * (0.035 + 0.04 * sstep(0.3, 0.9, t));
  if (hairP.style === 'buzz') o = hw * 0.018;
  if (hairP.style === 'receding') o *= 0.7;
  return o;
}
export function beardLine(a) {
  const A = Math.abs(((a + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI) - Math.PI);
  const pts = [[0, -0.74], [0.3, -0.66], [0.62, -0.4], [1.1, -0.25], [1.48, 0.02], [1.62, 0.0], [1.9, -0.6], [2.4, -1.0], [Math.PI, -1.0]];
  for (let i = 1; i < pts.length; i++) if (A <= pts[i][0]) { const p = pts[i - 1], q = pts[i], k = (A - p[0]) / (q[0] - p[0]); return p[1] + (q[1] - p[1]) * k; }
  return -1;
}

/** region on the head shell between a boundary loop and the crown (dir=+1) or the chin (dir=-1), as a 2D polygon */
function shellRegion(P, hs, boundary, out, dir) {
  const N = 180, ring = [];
  for (let i = 0; i < N; i++) {
    const a = -Math.PI + (2 * Math.PI * i) / N, t = boundary(a);
    const hp = headPoint(hs, a, t, out(a, t));
    ring.push({ a, t, q: hp.p, vis: P.nz(hp.n) > 0.0 && t > -0.999 && t < 0.999 });
  }
  // longest cyclic run of visible samples
  let best = null;
  for (let i = 0; i < N; i++) {
    if (!ring[i].vis || ring[(i - 1 + N) % N].vis) continue;
    let j = i; while (ring[(j + 1) % N].vis && (j - i) < N) j++;
    if (!best || j - i > best[1] - best[0]) best = [i, j];
  }
  if (!best) { if (ring.every((r) => r.vis)) best = [0, N - 1]; else return null; }
  const seg = []; for (let k = best[0]; k <= best[1]; k++) seg.push(ring[k % N]);
  const sil = (t, side) => { // shell silhouette x' at height t
    let mx = side > 0 ? -1e9 : 1e9;
    for (let i = 0; i < 64; i++) { const a = -Math.PI + (2 * Math.PI * i) / 64; const hp = headPoint(hs, a, t, out(a, t)); const x = P.xr(hp.p); mx = side > 0 ? Math.max(mx, x) : Math.min(mx, x); }
    return [mx, hs.y(t)];
  };
  const E1 = seg[0], E2 = seg[seg.length - 1];
  const x1 = P.xr(E1.q), x2 = P.xr(E2.q);
  const sideE2 = x2 >= x1 ? 1 : -1;
  const pts = seg.map((r) => [P.xr(r.q), r.q[1]]);
  const tEnd = dir > 0 ? 0.999 : -0.999, steps = 26;
  for (let k = 1; k <= steps; k++) { const t = E2.t + (tEnd - E2.t) * (k / steps); pts.push(sil(t, sideE2)); }
  for (let k = steps; k >= 1; k--) { const t = E1.t + (tEnd - E1.t) * (k / steps); pts.push(sil(t, -sideE2)); }
  return pts; // in head-local units: [x', y]
}

export function mouthShapes(m, W) {
  // returns local paths (origin at the mouth centre, y down), W = full mouth width in px
  const sh = MOUTH[m] || MOUTH.X, hw = (W * sh.w) / 2, Hh = W * sh.h * 0.5;
  const sx = (sh.side || 0) * W, lift = (sh.lift || 0) * W;
  const out = {};
  if (!sh.h) {
    const cy = lift * 0.25;
    out.line = sh.press
      ? `M${f1(sx - hw)} 0 Q${f1(sx)} ${f1(W * 0.02)} ${f1(sx + hw)} 0`
      : `M${f1(sx - hw)} ${f1(-lift + (sh.tilt || 0) * W)} Q${f1(sx)} ${f1(cy + W * 0.05)} ${f1(sx + hw)} ${f1(-lift - (sh.tilt || 0) * W)}`;
    out.closed = true;
    return out;
  }
  if (sh.round) {
    out.inner = `M${f1(sx - hw)} ${f1(Hh * 0.2)} a${f1(hw)} ${f1(Hh)} 0 1 0 ${f1(2 * hw)} 0 a${f1(hw)} ${f1(Hh)} 0 1 0 ${f1(-2 * hw)} 0 Z`;
    out.cy = Hh * 0.2; out.top = -Hh * 0.8; out.bot = Hh * 1.2;
  } else {
    const c = -lift, topK = sh.smile ? 0.15 : 0.45;
    out.inner = `M${f1(sx - hw)} ${f1(c)} Q${f1(sx)} ${f1(c - Hh * topK - (sh.smile ? 0 : Hh * 0.1))} ${f1(sx + hw)} ${f1(c)} Q${f1(sx + hw * 0.55)} ${f1(Hh * 1.55)} ${f1(sx)} ${f1(Hh * 1.6)} Q${f1(sx - hw * 0.55)} ${f1(Hh * 1.55)} ${f1(sx - hw)} ${f1(c)} Z`;
    out.top = c - Hh * topK; out.bot = Hh * 1.6;
  }
  if (sh.teeth) out.teeth = { y: out.top - 2, h: (out.bot - out.top) * 0.32 * sh.teeth + 2 };
  if (sh.tongue) out.tongue = { y: out.bot, rx: hw * 0.62, ry: (out.bot - out.top) * sh.tongue };
  if (sh.tongueUp) out.tongueUp = true;
  if (sh.lipUnder) out.lipUnder = true;
  out.sx = sx;
  return out;
}

/** paint the head. P: projector for the head's own yaw; returns svg in absolute pixels */
function paintHead(style, h, mats, P, light, opts = {}) {
  const { hs, L, S } = h, E = h.expr || EXPR.neutral;
  const sc = P.sc, sk = mats.skin, LK = LOOK[style];
  const C0 = P.p(h.c);
  const toPx = (q) => P.p(V.add(h.c, q));
  const local2px = ([x, y]) => [C0[0] + x * sc, C0[1] - y * sc];
  const key = light.key, rimDir = light.rim;
  let s = '';
  // ears
  const ear = (sideSign) => {
    const hp = headPoint(hs, sideSign * Math.PI / 2, -0.06, 0);
    const nz = P.nz(hp.n);
    const c = toPx(hp.p);
    const er = hs.hw * 0.2 * L.ears * sc;
    const ex = er * (0.42 + 0.58 * Math.abs(Math.sin(Math.acos(Math.max(-1, Math.min(1, nz))))) * 0.5 + 0.25 * (1 - Math.abs(nz)));
    const off = P.xr(hp.n) > 0 ? 1 : -1;
    const d = smooth([[c[0] - ex * 0.2 * off, c[1] - er], [c[0] + ex * off, c[1] - er * 0.82], [c[0] + ex * 1.25 * off, c[1] - er * 0.1], [c[0] + ex * 0.8 * off, c[1] + er * 0.8], [c[0] - ex * 0.1 * off, c[1] + er * 0.95]]);
    let e = partS(style, d, sk, { key, rimDir, w: er * 0.8, rimW: 2.5, ink: 2.5 });
    e += `<path d="M${f1(c[0] + ex * 0.15 * off)} ${f1(c[1] - er * 0.5)} Q${f1(c[0] + ex * 0.85 * off)} ${f1(c[1] - er * 0.2)} ${f1(c[0] + ex * 0.2 * off)} ${f1(c[1] + er * 0.5)}" stroke="${style === 'D' ? LK.ink : sk.shade}" stroke-width="${f1(Math.max(1.6, er * 0.12))}" fill="none" stroke-linecap="round" opacity="0.8"/>`;
    return { svg: e, depth: P.depth(hp.p) };
  };
  const ears = [ear(-1), ear(1)];
  for (const e of ears) if (e.depth < 0) s += e.svg; // the far ear goes behind the skull
  // skull silhouette
  const R = [], Lf = [];
  for (let i = 0; i <= 44; i++) {
    const t = -1 + (2 * i) / 44; let mx = -1e9, mn = 1e9;
    for (let j = 0; j < 72; j++) { const a = -Math.PI + (2 * Math.PI * j) / 72; const x = P.xr(headPoint(hs, a, t, 0).p); mx = Math.max(mx, x); mn = Math.min(mn, x); }
    R.push([mx, hs.y(t)]); Lf.push([mn, hs.y(t)]);
  }
  const skull = R.concat(Lf.reverse()).map(local2px);
  const skullD = smooth(skull.filter((_, i) => i % 2 === 0), 1);
  s += partS(style, skullD, sk, { key, rimDir, w: hs.hw * sc * 0.42, rimW: style === 'A' ? 3.5 : 3, litOp: 0.55 });
  // cheek warmth and jaw shade (A and B looks)
  const vis = (a, t) => { const hp = headPoint(hs, a, t, 0); return { px: toPx(hp.p), nz: P.nz(hp.n) }; };
  if (style !== 'D') {
    for (const sg of [-1, 1]) { const c = vis(sg * 0.62, -0.32); if (c.nz > 0.2) s += `<ellipse cx="${f1(c.px[0])}" cy="${f1(c.px[1])}" rx="${f1(hs.hw * 0.2 * sc * c.nz)}" ry="${f1(hs.hw * 0.12 * sc)}" fill="${mix(sk.base, '#E0685A', 0.45)}" opacity="${style === 'C' ? 0.35 : 0.28}"/>`; }
  }
  // beard / stubble
  if (L.beard && L.beard !== 'none') {
    const bout = L.beard === 'full' ? 0.1 : L.beard === 'short' ? 0.045 : 0.004;
    const pts = shellRegion(P, hs, beardLine, () => hs.hw * bout, -1);
    if (pts) {
      const d = smooth(pts.map(local2px).filter((_, i) => i % 2 === 0), 1);
      if (L.beard === 'stubble') s += `<path d="${d}" fill="${mix(L.hair.color, sk.base, 0.45)}" opacity="0.42"/>`;
      else s += partS(style, d, mats.hair, { key, rimDir, w: hs.hw * sc * 0.25, rimW: 2.5 });
    }
  }
  // hair: the short faded sides first, then the longer top with volume
  const hairP = L.hair;
  const fadeCol = mix(L.hair.color, sk.base, style === 'C' ? 0.3 : 0.38);
  let hairD = '';
  if (hairP.style !== 'bald') {
    const fpts = shellRegion(P, hs, (a) => hairLine(hairP.style, a) - (hairP.hairline || 0) * 0.2, () => hs.hw * 0.022, 1);
    if (fpts) {
      const fd = smooth(fpts.map(local2px).filter((_, i) => i % 2 === 0), 1);
      s += partS(style, fd, { base: fadeCol, shade: mix(fadeCol, '#000', 0.35), lit: mix(fadeCol, '#fff', 0.12) }, { key, rimDir, w: hs.hw * sc * 0.25, rimW: 2.5, litOp: 0.3 });
    }
    if (hairP.style !== 'buzz') {
      const hpts = shellRegion(P, hs, (a) => topLine(hairP.style, a) - (hairP.hairline || 0) * 0.2, (a, t) => hairOut(hairP, hs, a, t), 1);
      if (hpts) {
        hairD = smooth(hpts.map(local2px).filter((_, i) => i % 2 === 0), 1);
        s += partS(style, hairD, mats.hair, { key, rimDir, w: hs.hw * sc * 0.32, rimW: style === 'A' ? 4.5 : 3.4, litOp: 0.5 });
        // flowing strands from the part toward the sweep, and a sheen band
        const strands = [];
        const k0 = hairP.style === 'side-part' ? -0.42 : 0;
        for (let i = 0; i < 7; i++) {
          const a0 = k0 + (i - 3) * 0.1, a1 = a0 + 0.5 + 0.12 * i, t0 = 0.97 - 0.02 * Math.abs(i - 3), t1 = 0.52 + 0.04 * Math.abs(i - 3);
          const pts = []; let ok = true;
          for (let k = 0; k <= 8; k++) { const u = k / 8, a = a0 + (a1 - a0) * u, t = t0 + (t1 - t0) * Math.pow(u, 1.3); const hp = headPoint(hs, a, t, hairOut(hairP, hs, a, t) * 0.92); if (P.nz(hp.n) < 0.15) { ok = false; break; } pts.push(toPx(hp.p)); }
          if (ok && pts.length > 3) strands.push(smooth(pts, 1, false));
        }
        const sc2 = style === 'D' ? LK.ink : mats.hair.lit;
        strands.forEach((d, i) => { s += `<path d="${d}" stroke="${sc2}" stroke-width="${f1(Math.max(1.2, hs.hw * sc * (style === 'D' ? 0.022 : 0.03)))}" fill="none" stroke-linecap="round" opacity="${style === 'D' ? 0.75 : i % 2 ? 0.35 : 0.55}"/>`; });
      }
    }
  }
  for (const e of ears) if (e.depth >= 0) s += e.svg;

  // ---- face features ----
  const ink = style === 'D' ? LK.ink : '#1A0F14';
  const eyeT = 0.03, eyeA = 0.4 * (L.eyes.spacing || 1);
  const ew = hs.hw * sc * (style === 'C' ? 0.115 : 0.155) * L.eyes.size, eh = ew * (style === 'C' ? 1.4 : 1.12);
  const lookPx = [E.look[0] * ew * 0.38, -E.look[1] * eh * 0.32];
  const feats = [];
  // brows
  for (const sg of [-1, 1]) {
    const br = sg < 0 ? E.browR : E.browL; // character's right = viewer's left = -x
    const pts = [];
    let ok = true;
    for (let k = 0; k <= 4; k++) {
      const u = k / 4, a = sg * (0.16 + 0.5 * u) * (L.eyes.spacing || 1);
      const raise = br[0] * (1 - u) + br[1] * u;
      const t = 0.25 + raise * 0.11 + L.brows.arch * 0.08 * Math.sin(u * Math.PI) + (style === 'D' ? -0.02 * u : 0);
      const hp = headPoint(hs, a, t, hs.hw * 0.02);
      if (P.nz(hp.n) < 0.05) ok = false;
      pts.push(toPx(hp.p));
    }
    if (!ok && pts.length) continue;
    const bw = hs.hw * sc * 0.085 * L.brows.weight * (style === 'C' ? 0.8 : 1);
    if (style === 'D') {
      // tapered inked brow
      const a = pts[0], b = pts[4];
      const top = pts.map((p, i) => [p[0], p[1] - bw * (0.9 - 0.5 * i / 4)]), bot = pts.slice().reverse().map((p, i) => [p[0], p[1] + bw * (0.2 + 0.25 * (4 - i) / 4)]);
      feats.push(`<path d="${smooth(top.concat(bot), 0.6)}" fill="${L.brows.color}" stroke="${ink}" stroke-width="1.5"/>`);
      void a; void b;
    } else feats.push(`<path d="${smooth(pts, 1, false)}" stroke="${L.brows.color}" stroke-width="${f1(bw)}" fill="none" stroke-linecap="round"/>`);
  }
  // eyes
  const eyeInfo = [];
  for (const sg of [-1, 1]) {
    const hp = headPoint(hs, sg * eyeA, eyeT, 0);
    const nz = P.nz(hp.n);
    if (nz < 0.12) continue;
    const c = toPx(hp.p), sq = Math.max(0.25, Math.min(1, nz * 1.05));
    const lid = sg < 0 ? E.lidR : E.lidL;
    eyeInfo.push({ c, sq, lid, sg });
    const rx = ew * sq, ry = eh * Math.min(lid, 1.3);
    if (lid < 0.15) { // closed: a lid curve
      feats.push(`<path d="M${f1(c[0] - rx)} ${f1(c[1])} Q${f1(c[0])} ${f1(c[1] + eh * 0.45)} ${f1(c[0] + rx)} ${f1(c[1])}" stroke="${ink}" stroke-width="${f1(Math.max(2, ew * 0.22))}" fill="none" stroke-linecap="round"/>`);
      continue;
    }
    if (style === 'C') {
      feats.push(`<ellipse cx="${f1(c[0] + lookPx[0] * sq)}" cy="${f1(c[1] + lookPx[1])}" rx="${f1(rx * 0.62)}" ry="${f1(ry * 0.62)}" fill="#1C1220"/>`);
      feats.push(`<circle cx="${f1(c[0] + lookPx[0] * sq + rx * 0.2)}" cy="${f1(c[1] + lookPx[1] - ry * 0.28)}" r="${f1(Math.max(1.2, ew * 0.14))}" fill="#FFFFFF" opacity="0.9"/>`);
      continue;
    }
    const k = id('e');
    const eyeD = `M${f1(c[0] - rx)} ${f1(c[1] + ry * 0.05)} Q${f1(c[0] - rx * 0.2)} ${f1(c[1] - ry * 1.15)} ${f1(c[0] + rx)} ${f1(c[1] - ry * 0.1)} Q${f1(c[0] + rx * 0.1)} ${f1(c[1] + ry * 1.0)} ${f1(c[0] - rx)} ${f1(c[1] + ry * 0.05)} Z`;
    addDef(`<clipPath id="${k}"><path d="${eyeD}"/></clipPath>`);
    let e = `<path d="${eyeD}" fill="#F3ECE4"/>`;
    const ir = ew * 0.62;
    e += `<g clip-path="url(#${k})"><ellipse cx="${f1(c[0] + lookPx[0] * sq)}" cy="${f1(c[1] + lookPx[1] + ry * 0.05)}" rx="${f1(ir * sq)}" ry="${f1(ir)}" fill="${L.eyes.color}"/><ellipse cx="${f1(c[0] + lookPx[0] * sq)}" cy="${f1(c[1] + lookPx[1] + ry * 0.05)}" rx="${f1(ir * 0.5 * sq)}" ry="${f1(ir * 0.5)}" fill="#0A0608"/>`;
    e += `<path d="M${f1(c[0] - rx * 1.2)} ${f1(c[1] - ry * 1.4)} H${f1(c[0] + rx * 1.2)} V${f1(c[1] - ry * 0.45)} Q${f1(c[0])} ${f1(c[1] - ry * 0.75)} ${f1(c[0] - rx * 1.2)} ${f1(c[1] - ry * 0.4)} Z" fill="${mix(sk.shade, '#000', 0.1)}" opacity="0.28"/></g>`;
    e += `<circle cx="${f1(c[0] + lookPx[0] * sq + ir * 0.35)}" cy="${f1(c[1] + lookPx[1] - ir * 0.3)}" r="${f1(Math.max(1.2, ir * 0.24))}" fill="#FFFFFF"/>`;
    // upper lid line, heavier toward the outer corner
    e += `<path d="M${f1(c[0] - rx * 1.02)} ${f1(c[1] + ry * 0.05)} Q${f1(c[0] - rx * 0.2)} ${f1(c[1] - ry * 1.15)} ${f1(c[0] + rx * 1.02)} ${f1(c[1] - ry * 0.1)}" stroke="${ink}" stroke-width="${f1(Math.max(1.8, ew * (style === 'D' ? 0.26 : 0.2)))}" fill="none" stroke-linecap="round"/>`;
    if (style === 'D') e += `<path d="M${f1(c[0] - rx * 0.7)} ${f1(c[1] + ry * 0.62)} Q${f1(c[0] + rx * 0.1)} ${f1(c[1] + ry * 0.95)} ${f1(c[0] + rx * 0.85)} ${f1(c[1] + ry * 0.3)}" stroke="${ink}" stroke-width="1.4" fill="none" opacity="0.7"/>`;
    feats.push(e);
  }
  // nose
  {
    const nl = L.nose.length, nwid = L.nose.width;
    const tipT = -0.3 * nl, bridgeT = 0.02;
    const tip = headPoint(hs, 0, tipT, hs.hw * 0.17 * nl);
    const tipPx = toPx(tip.p);
    const side = P.s >= 0 ? 1 : -1; // which way the face turns
    const turn = Math.abs(P.s);
    const nw = hs.hw * sc * 0.2 * nwid;
    if (turn > 0.85) { // profile: the nose sticks out of the silhouette
      const br = toPx(headPoint(hs, 0, bridgeT, hs.hw * 0.01).p), base = toPx(headPoint(hs, 0, tipT - 0.1, 0).p);
      const d = smooth([[br[0], br[1]], [tipPx[0] + side * nw * 0.15, tipPx[1] - nw * 0.2], [tipPx[0] + side * nw * 0.05, tipPx[1] + nw * 0.45], [base[0] - side * nw * 0.2, base[1] + nw * 0.15], [base[0] - side * nw * 0.9, base[1] - nw * 0.6]], 0.8);
      feats.unshift(partS(style, d, sk, { key, rimDir, w: nw * 0.6, rimW: 2, noRim: false, ink: 2.4 }));
    } else if (style === 'C') {
      feats.push(`<path d="M${f1(tipPx[0] - nw * 0.55)} ${f1(tipPx[1] + nw * 0.15)} Q${f1(tipPx[0] + side * nw * 0.2)} ${f1(tipPx[1] + nw * 0.65)} ${f1(tipPx[0] + nw * 0.55)} ${f1(tipPx[1] + nw * 0.15)}" stroke="${sk.shade}" stroke-width="${f1(Math.max(2, nw * 0.3))}" fill="none" stroke-linecap="round" opacity="0.8"/>`);
    } else {
      // a soft nose: shadow under the tip, side plane on the shadow side, a highlight on the bridge
      const br = toPx(headPoint(hs, 0, bridgeT, hs.hw * 0.02).p);
      const sideX = tipPx[0] + side * nw * 0.55 * (0.4 + turn);
      if (style === 'A') {
        const k = blurFilter(Math.max(1.2, nw * 0.14));
        const shadeC = mix(sk.shade, '#000', 0.1);
        // bridge side plane on the shadow side
        feats.push(`<path d="M${f1(br[0] + side * nw * 0.28)} ${f1(br[1] - nw * 0.2)} Q${f1(sideX + side * nw * 0.05)} ${f1((br[1] + tipPx[1]) / 2)} ${f1(sideX + side * nw * 0.05)} ${f1(tipPx[1] + nw * 0.1)}" stroke="${shadeC}" stroke-width="${f1(nw * 0.42)}" fill="none" stroke-linecap="round" opacity="0.38" filter="url(#${k})"/>`);
        // the soft shadow under the tip
        feats.push(`<path d="M${f1(tipPx[0] - nw * 0.85)} ${f1(tipPx[1] + nw * 0.35)} Q${f1(tipPx[0] + side * nw * 0.1)} ${f1(tipPx[1] + nw * 1.05)} ${f1(tipPx[0] + nw * 0.85)} ${f1(tipPx[1] + nw * 0.35)} Q${f1(tipPx[0])} ${f1(tipPx[1] + nw * 0.6)} ${f1(tipPx[0] - nw * 0.85)} ${f1(tipPx[1] + nw * 0.35)} Z" fill="${shadeC}" opacity="0.6" filter="url(#${k})"/>`);
        // wings and nostrils
        for (const sg of [-1, 1]) {
          const wx = tipPx[0] + sg * nw * 0.72 * (sg === side ? 1 - turn * 0.3 : 1 - turn * 0.6);
          feats.push(`<path d="M${f1(wx - sg * nw * 0.05)} ${f1(tipPx[1] - nw * 0.25)} Q${f1(wx + sg * nw * 0.22)} ${f1(tipPx[1] + nw * 0.2)} ${f1(wx - sg * nw * 0.12)} ${f1(tipPx[1] + nw * 0.48)}" stroke="${shadeC}" stroke-width="${f1(Math.max(1.4, nw * 0.13))}" fill="none" stroke-linecap="round" opacity="0.75"/>`);
          feats.push(`<ellipse cx="${f1(tipPx[0] + sg * nw * 0.32 * (1 - turn * 0.5))}" cy="${f1(tipPx[1] + nw * 0.5)}" rx="${f1(nw * 0.16)}" ry="${f1(nw * 0.08)}" fill="${mix(sk.shade, '#000', 0.45)}" opacity="0.8"/>`);
        }
        // the lit tip
        feats.push(`<ellipse cx="${f1(tipPx[0] - side * nw * 0.12)}" cy="${f1(tipPx[1] - nw * 0.02)}" rx="${f1(nw * 0.42)}" ry="${f1(nw * 0.3)}" fill="${sk.lit}" opacity="0.45" filter="url(#${k})"/>`);
        feats.push(`<ellipse cx="${f1(tipPx[0] - side * nw * 0.18)}" cy="${f1(tipPx[1] - nw * 0.1)}" rx="${f1(nw * 0.12)}" ry="${f1(nw * 0.08)}" fill="#FFE6CC" opacity="0.6"/>`);
      } else { // D: an inked hook
        feats.push(`<path d="M${f1(br[0] + side * nw * 0.2)} ${f1(br[1] + nw * 0.4)} Q${f1(sideX + side * nw * 0.2)} ${f1(tipPx[1] - nw * 0.2)} ${f1(sideX)} ${f1(tipPx[1] + nw * 0.35)} Q${f1(tipPx[0])} ${f1(tipPx[1] + nw * 0.7)} ${f1(tipPx[0] - side * nw * 0.5)} ${f1(tipPx[1] + nw * 0.35)}" stroke="${ink}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`);
      }
    }
  }
  // moustache
  if (L.moustache) {
    const pts = [];
    for (let k = 0; k <= 8; k++) { const a = -0.42 + 0.84 * k / 8; const hp = headPoint(hs, a, -0.45 - 0.08 * Math.abs(a) / 0.42, hs.hw * 0.03); if (P.nz(hp.n) > 0.05) pts.push(toPx(hp.p)); }
    for (let k = 8; k >= 0; k--) { const a = -0.4 + 0.8 * k / 8; const hp = headPoint(hs, a, -0.5 - 0.1 * Math.abs(a) / 0.4, hs.hw * 0.03); if (P.nz(hp.n) > 0.05) pts.push(toPx(hp.p)); }
    if (pts.length > 6) feats.push(`<path d="${smooth(pts, 0.8)}" fill="${mats.hair.base}"${style === 'D' ? ` stroke="${ink}" stroke-width="1.5"` : ''}/>`);
  }
  // mouth
  {
    const mp = headPoint(hs, 0, -0.58, hs.hw * 0.01);
    const nzM = P.nz(mp.n);
    const c = toPx(mp.p);
    const W = hs.hw * sc * (style === 'C' ? 0.52 : 0.6);
    const sq = Math.max(0.35, Math.min(1, Math.cos(P.yaw) * 1.05));
    const side = P.s >= 0 ? 1 : -1;
    const cx = c[0] - side * (1 - sq) * W * 0.18;
    const sh = mouthShapes(opts.mouth || E.mouth, W);
    const prof = Math.abs(P.s) > 0.85;
    const tf = prof ? `translate(${f1(c[0] - side * W * 0.22)} ${f1(c[1])}) scale(0.42 1)` : `translate(${f1(cx)} ${f1(c[1])}) scale(${f1(sq * 100) / 100} 1)`;
    let mm = '';
    if (sh.closed) mm += `<path d="${sh.line}" stroke="${style === 'D' ? ink : '#3A1520'}" stroke-width="${f1(Math.max(2, W * 0.07))}" fill="none" stroke-linecap="round"/>`;
    else {
      const k = id('mc');
      addDef(`<clipPath id="${k}"><path d="${sh.inner}"/></clipPath>`);
      mm += `<path d="${sh.inner}" fill="#3B1424"/>`;
      mm += `<g clip-path="url(#${k})">`;
      if (sh.tongue) mm += `<ellipse cx="${f1(sh.sx || 0)}" cy="${f1(sh.tongue.y)}" rx="${f1(sh.tongue.rx)}" ry="${f1(sh.tongue.ry)}" fill="#D46A78"/>`;
      if (sh.tongueUp) mm += `<ellipse cx="${f1(sh.sx || 0)}" cy="${f1(sh.top + W * 0.08)}" rx="${f1(W * 0.16)}" ry="${f1(W * 0.1)}" fill="#D46A78"/>`;
      if (sh.teeth) mm += `<rect x="${f1(-W)}" y="${f1(sh.teeth.y)}" width="${f1(2 * W)}" height="${f1(sh.teeth.h)}" fill="#F6F1EA"/>`;
      mm += `</g>`;
      if (sh.lipUnder) mm += `<path d="M${f1(-W * 0.36)} ${f1(sh.bot - W * 0.02)} Q0 ${f1(sh.bot + W * 0.12)} ${f1(W * 0.36)} ${f1(sh.bot - W * 0.02)}" stroke="${skinLip(sk)}" stroke-width="${f1(W * 0.1)}" fill="none" stroke-linecap="round"/>`;
      if (style === 'D') mm += `<path d="${sh.inner}" fill="none" stroke="${ink}" stroke-width="2"/>`;
    }
    // lower-lip shade
    if (style === 'A' && !(MOUTH[opts.mouth || E.mouth] || {}).round) mm += `<ellipse cx="0" cy="${f1(W * 0.28 + (sh.bot || 0))}" rx="${f1(W * 0.22)}" ry="${f1(W * 0.06)}" fill="${sk.shade}" opacity="0.35"/>`;
    if (nzM > -0.2) feats.push(`<g transform="${tf}">${mm}</g>`);
  }
  // glasses
  if (L.glasses && L.glasses !== 'none' && eyeInfo.length) {
    const gw = ew * 1.75, gh = eh * 1.35, fr = style === 'D' ? ink : '#1B1626';
    for (const e of eyeInfo) {
      const rx = gw * e.sq, ry = gh;
      const d = L.glasses === 'round' ? `M${f1(e.c[0] - rx)} ${f1(e.c[1])} a${f1(rx)} ${f1(ry)} 0 1 0 ${f1(2 * rx)} 0 a${f1(rx)} ${f1(ry)} 0 1 0 ${f1(-2 * rx)} 0 Z`
        : `M${f1(e.c[0] - rx)} ${f1(e.c[1] - ry * 0.85)} H${f1(e.c[0] + rx)} V${f1(e.c[1] + ry * 0.55)} Q${f1(e.c[0] + rx)} ${f1(e.c[1] + ry)} ${f1(e.c[0] + rx * 0.6)} ${f1(e.c[1] + ry)} H${f1(e.c[0] - rx * 0.6)} Q${f1(e.c[0] - rx)} ${f1(e.c[1] + ry)} ${f1(e.c[0] - rx)} ${f1(e.c[1] + ry * 0.55)} Z`;
      feats.push(`<path d="${d}" fill="#BDE4FF" fill-opacity="0.12" stroke="${fr}" stroke-width="${f1(Math.max(2, ew * 0.2))}"/>`);
    }
    if (eyeInfo.length === 2) { const a = eyeInfo[0], b = eyeInfo[1]; feats.push(`<path d="M${f1(a.c[0] + gw * a.sq)} ${f1(a.c[1] - gh * 0.2)} Q${f1((a.c[0] + b.c[0]) / 2)} ${f1(a.c[1] - gh * 0.45)} ${f1(b.c[0] - gw * b.sq)} ${f1(b.c[1] - gh * 0.2)}" stroke="${fr}" stroke-width="${f1(Math.max(2, ew * 0.18))}" fill="none"/>`); }
    if (eyeInfo.length === 1 || Math.abs(P.s) > 0.3) { // temple arm to the visible ear
      const e = eyeInfo[eyeInfo.length - 1];
      const earSide = P.s >= 0 ? -1 : 1;
      const ep = toPx(headPoint(hs, earSide * Math.PI / 2, 0.02, 0).p);
      const sx = e.c[0] - Math.sign(e.c[0] - ep[0]) * gw * e.sq;
      feats.push(`<path d="M${f1(sx)} ${f1(e.c[1] - gh * 0.3)} L${f1(ep[0])} ${f1(ep[1])}" stroke="${fr}" stroke-width="${f1(Math.max(2, ew * 0.18))}"/>`);
    }
  }
  s += feats.join('');
  const pv = P.p(h.pivot);
  return { svg: `<g transform="rotate(${f1(-(h.roll || 0))} ${f1(pv[0])} ${f1(pv[1])})">${s}</g>`, skullD, hairD };
}
const skinLip = (sk) => mix(sk.base, '#7A3A3A', 0.35);

// ---------- hands ----------
function paintHand(style, pr, P, mats, light) {
  const c = P.p(pr.c), dpx = P.p(V.add(pr.c, pr.dir));
  let ux = dpx[0] - c[0], uy = dpx[1] - c[1]; const n = Math.hypot(ux, uy) || 1; ux /= n; uy /= n;
  const nx = -uy, ny = ux, r = pr.r * P.sc;
  const at = (a, b) => [c[0] + ux * a * r + nx * b * r, c[1] + uy * a * r + ny * b * r];
  const sk = mats.skin;
  // thumb side: toward the body's midline
  const mid = P.p([0, pr.c[1], 0]);
  const ts = ((mid[0] - c[0]) * nx + (mid[1] - c[1]) * ny) >= 0 ? 1 : -1;
  const o = { key: light.key, rimDir: light.rim, w: r * 0.7, rimW: 2.2, ink: 2.2 };
  let s = '';
  const finger = (base, tip, rr) => partS(style, capsule2(at(...base), at(...tip), rr * r, rr * r * 0.85), sk, { ...o, w: r * 0.3 });
  const shape = pr.shape;
  if (shape === 'open' || shape === 'wave') {
    s += partS(style, smooth([at(-0.9, -0.75), at(0.5, -0.95), at(0.85, 0), at(0.5, 0.95), at(-0.9, 0.8)], 1), sk, o);
    const spread = [[-0.62, -0.22], [-0.2, -0.07], [0.22, 0.07], [0.62, 0.2]];
    spread.forEach(([b, ang], i) => { const L0 = i === 0 || i === 3 ? 1.2 : 1.45; s += finger([0.55, b], [0.55 + L0 * Math.cos(ang), b + L0 * Math.sin(ang) * 1.6], 0.27); });
    s += finger([-0.3, ts * 0.75], [0.45, ts * 1.55], 0.3);
  } else if (shape === 'point') {
    s += partS(style, smooth([at(-0.9, -0.8), at(0.6, -0.85), at(0.95, 0), at(0.6, 0.85), at(-0.9, 0.8)], 1), sk, o);
    s += finger([0.5, -ts * 0.45], [2.4, -ts * 0.4], 0.28);
    s += finger([-0.2, ts * 0.7], [0.6, ts * 0.8], 0.3);
  } else if (shape === 'fist' || shape === 'chin') {
    s += partS(style, smooth([at(-0.85, -0.85), at(0.75, -0.9), at(1.0, 0), at(0.75, 0.9), at(-0.85, 0.85)], 1), sk, o);
    for (const b of [-0.5, 0, 0.5]) s += `<path d="M${f1(at(0.55, b - 0.2)[0])} ${f1(at(0.55, b - 0.2)[1])} Q${f1(at(0.9, b)[0])} ${f1(at(0.9, b)[1])} ${f1(at(0.55, b + 0.2)[0])} ${f1(at(0.55, b + 0.2)[1])}" stroke="${style === 'D' ? LOOK.D.ink : sk.shade}" stroke-width="${f1(Math.max(1.2, r * 0.07))}" fill="none" opacity="0.8"/>`;
    s += finger([-0.1, ts * 0.75], [0.55, ts * 0.55], 0.32);
  } else { // relaxed: a soft mitten with a thumb
    s += partS(style, smooth([at(-0.85, -0.7), at(0.6, -0.8), at(1.25, -0.1), at(1.05, 0.65), at(-0.85, 0.75)], 1), sk, o);
    s += finger([-0.3, ts * 0.7], [0.45, ts * 1.05], 0.3);
  }
  return s;
}

// ---------- the figure ----------
/**
 * opts: style, pose, expr, likeness, yaw (rad), height (px of figure), x (centre), floor (y of the feet),
 * light {key, rim} (2D directions toward the lights), mouth (override viseme)
 */
export function figureSVG(opts) {
  const style = opts.style || 'A';
  const fig = buildFigure(opts);
  const sc = (opts.height || 800) / fig.height;
  const P = projector(opts.yaw || 0, sc, opts.x ?? 512, opts.floor ?? 980);
  const light = opts.light || { key: [-1, -0.55], rim: [1, -0.85] };
  const m = fig.mats;
  const items = [];
  const groupDepth = (pr) => {
    const g = pr.group || pr.name;
    if (g.startsWith('leg')) return (pr.pts ? P.depth(pr.pts[0]) : -9) - 0.04;
    if (g.startsWith('arm')) return P.depth(pr.k === 'hand' ? pr.c : pr.k === 'limb' ? pr.pts[1] : (pr.b || pr.c)) * 0.7 + 0.03;
    if (g === 'head') return 0.012;
    return 0;
  };
  const order = { fore: 2, hand: 4, shoe: 2 };
  const armDepth = {}, legDepth = {};
  for (const pr of fig.prims) {
    if (pr.group && pr.group.startsWith('arm')) armDepth[pr.group] = Math.max(armDepth[pr.group] ?? -9, groupDepth(pr));
    if (pr.group && pr.group.startsWith('leg')) legDepth[pr.group] = Math.max(legDepth[pr.group] ?? -9, groupDepth(pr));
  }
  const W = (w) => w * sc;
  for (const pr of fig.prims) {
    let svg = '', depth = 0, sub = 0;
    const kw = { key: light.key, rimDir: light.rim };
    if (pr.k === 'cap') {
      const a = P.p(pr.a), b = P.p(pr.b);
      const d = capsule2(a, b, W(pr.ra), W(pr.rb));
      svg = partS(style, d, m[pr.mat], { ...kw, w: W(Math.max(pr.ra, pr.rb)) * 0.9, rimW: 3.2 });
      if (pr.cuff) { // a rolled-up band at the cuff's end
        const e = P.p(pr.b), dd = [b[0] - a[0], b[1] - a[1]], nn = Math.hypot(...dd) || 1;
        const ux = dd[0] / nn, uy = dd[1] / nn;
        const r = W(pr.rb) * 1.08;
        const band = capsule2([e[0] - ux * r * 0.55, e[1] - uy * r * 0.55], [e[0] - ux * r * 0.05, e[1] - uy * r * 0.05], r, r);
        svg += partS(style, band, { base: mix(m.shirt.base, '#FFFFFF', 0.08), shade: m.shirt.shade, lit: m.shirt.lit }, { ...kw, w: r * 0.6, rimW: 2.5 });
      }
      if (pr.name === 'neck') { // shadow under the jaw
        const k = id('nk'); addDef(`<clipPath id="${k}"><path d="${d}"/></clipPath>`);
        const hc = P.p([fig.headC[0], fig.headC[1] - fig.hs.H * 0.42, 0]);
        svg += `<g clip-path="url(#${k})"><ellipse cx="${f1(hc[0])}" cy="${f1(hc[1])}" rx="${f1(W(fig.hs.hw) * 0.8)}" ry="${f1(W(fig.hs.H) * 0.16)}" fill="${m.skin.shade}" opacity="${style === 'C' ? 0.5 : 0.75}"${style === 'A' ? ` filter="url(#${blurFilter(W(0.006))})"` : ''}/></g>`;
      }
      depth = pr.group.startsWith('arm') ? armDepth[pr.group] : pr.group.startsWith('leg') ? legDepth[pr.group] : (pr.name === 'neck' ? 0.004 : 0);
      sub = order[pr.name.replace(/[RL]$/, '')] ?? 0;
    } else if (pr.k === 'limb') {
      const pts = pr.pts.map(P.p), rs = pr.r.map(W);
      const d = limb2(pts, rs, !!pr.hem);
      svg = partS(style, d, m[pr.mat], { ...kw, w: Math.max(...rs) * 0.95, rimW: 3.4 });
      const e = pts[pts.length - 1], b = pts[pts.length - 2], dd = [e[0] - b[0], e[1] - b[1]], nn = Math.hypot(...dd) || 1, ux = dd[0] / nn, uy = dd[1] / nn;
      const nx = -uy, ny = ux;
      const band = (r, h0, h1) => smooth([[e[0] + nx * r - ux * h0, e[1] + ny * r - uy * h0], [e[0] + nx * r * 1.02 - ux * h1, e[1] + ny * r * 1.02 - uy * h1], [e[0] - nx * r * 1.02 - ux * h1, e[1] - ny * r * 1.02 - uy * h1], [e[0] - nx * r - ux * h0, e[1] - ny * r - uy * h0]], 0.35);
      if (pr.cuff) { // the rolled-up band at the sleeve's end
        const r = rs[rs.length - 1] * 1.04;
        svg += partS(style, band(r, r * 0.9, -r * 0.15), { base: mix(m.shirt.base, '#FFFFFF', 0.1), shade: m.shirt.shade, lit: m.shirt.lit }, { ...kw, w: r * 0.5, rimW: 2.2 });
      }
      if (pr.hem) { // a turned-up hem at the ankle
        const r = rs[rs.length - 1] * 1.04;
        svg += partS(style, band(r, r * 0.55, 0), { base: mix(m.jeans.base, '#FFFFFF', 0.07), shade: m.jeans.shade, lit: m.jeans.lit }, { ...kw, w: r * 0.4, rimW: 2 });
      }
      depth = pr.group.startsWith('arm') ? armDepth[pr.group] : legDepth[pr.group];
      sub = pr.group.startsWith('arm') ? 3 : 1;
    } else if (pr.k === 'ball') {
      const c = P.p(pr.c);
      const d = capsule2([c[0], c[1] - 0.01], [c[0], c[1] + 0.01], W(pr.r), W(pr.r));
      svg = partS(style, d, m[pr.mat], { ...kw, w: W(pr.r) * 0.9, rimW: 3 });
      depth = armDepth[pr.group]; sub = 0;
    } else if (pr.k === 'ell') { // the sneaker: a hull of sole-flat cross sections along the foot
      const pts = [];
      const [rx, ry, rz] = pr.r;
      for (let i = 0; i <= 10; i++) {
        const u = i / 10, z = (u - 0.5) * 2 * rz;
        const w = rx * (0.78 + 0.22 * Math.sin(u * Math.PI)) * (u > 0.85 ? 0.9 : 1);
        const hgt = ry * (u < 0.25 ? 1.6 : u > 0.72 ? 0.8 + 0.3 * (1 - u) : 1.55 - 0.85 * (u - 0.25));
        for (const sx of [-1, 1]) for (const yy of [0, hgt * 0.75, hgt]) pts.push(P.p([pr.c[0] + sx * w * (yy > hgt * 0.9 ? 0.8 : 1), yy, pr.c[2] + z]));
      }
      const hp = hull(pts);
      const d = smooth(hp, 0.9);
      svg = partS(style, d, m.shoe, { ...kw, w: W(rx) * 0.8, rimW: 2.6 });
      // sole stripe
      const k = id('so'); addDef(`<clipPath id="${k}"><path d="${d}"/></clipPath>`);
      const yb = P.p([0, 0, 0])[1];
      svg += `<g clip-path="url(#${k})"><rect x="-9999" y="${f1(yb - W(ry) * 0.42)}" width="30000" height="${f1(W(ry))}" fill="${m.shoe.sole}"/><rect x="-9999" y="${f1(yb - W(ry) * 0.42)}" width="30000" height="${f1(Math.max(1.5, W(ry) * 0.08))}" fill="${style === 'D' ? LOOK.D.ink : '#8E879E'}" opacity="0.7"/></g>`;
      if (style === 'D') svg += `<path d="${d}" fill="none" stroke="${LOOK.D.ink}" stroke-width="2.6"/>`;
      // contact shadow
      svg = `<ellipse cx="${f1(P.p(pr.c)[0])}" cy="${f1(yb + 2)}" rx="${f1(W(rx) * 1.9)}" ry="${f1(W(ry) * 0.35)}" fill="#05060F" opacity="0.45"/>` + svg;
      depth = legDepth[pr.group]; sub = 2;
    } else if (pr.k === 'loft') {
      const right = [], left = [];
      for (const r of pr.rings) {
        let mx = -1e9, mn = 1e9;
        for (let j = 0; j < 48; j++) { const a = (2 * Math.PI * j) / 48; const q = [r.cx + Math.sin(a) * r.w, r.y, Math.cos(a) >= 0 ? Math.cos(a) * r.df : Math.cos(a) * r.db]; const x = P.xr(q); mx = Math.max(mx, x); mn = Math.min(mn, x); }
        right.push(P.p([mx * P.c, r.y, mx * P.s])); left.push(P.p([mn * P.c, r.y, mn * P.s]));
      }
      // silhouette points: x' -> world point on the view plane (P.p of [x'c, y, x's] gives x' back)
      const pts = right.concat(left.reverse());
      const d = smooth(pts, 0.9);
      svg = partS(style, d, m[pr.mat], { ...kw, w: W(pr.rings[2].w) * 0.55, rimW: 4 });
      depth = pr.name === 'pelvis' ? -0.006 : 0; sub = pr.name === 'pelvis' ? 0 : 1;
      if (pr.open) { // the open front of the overshirt shows the tee
        const ed = (r, a) => {
          const q = [r.cx + Math.sin(a) * r.w, r.y, Math.cos(a) * r.df];
          const nq = [Math.sin(a) / r.w, 0, Math.cos(a) / r.df];
          return { q, vis: P.nz(nq) > 0.02 };
        };
        const L1 = [], R1 = [];
        const rings = pr.rings.slice(0, -1);
        for (const r of rings) {
          for (const sg of [-1, 1]) {
            const e = ed(r, sg * pr.open.a * (r.y > fig.shoulderY - 0.05 ? 1.25 : 1));
            let x = P.xr(e.q);
            if (!e.vis) { // clamp to the silhouette
              let mx = -1e9, mn = 1e9;
              for (let j = 0; j < 48; j++) { const a = (2 * Math.PI * j) / 48; const xx = P.xr([r.cx + Math.sin(a) * r.w, r.y, Math.cos(a) * r.df]); mx = Math.max(mx, xx); mn = Math.min(mn, xx); }
              x = sg * P.c >= 0 ? mx : mn;
            }
            (sg < 0 ? L1 : R1).push(P.p([x * P.c, r.y, x * P.s]));
          }
        }
        const front = P.nz([0, 0, 1]) > -0.1;
        if (front) {
          const a0 = L1.slice(), b0 = R1.slice().reverse();
          const td = smooth(a0.concat(b0), 0.6);
          const k = id('to'); addDef(`<clipPath id="${k}"><path d="${d}"/></clipPath>`);
          svg += `<g clip-path="url(#${k})">${partS(style, td, m.tee, { ...kw, w: W(pr.rings[2].w) * 0.25, rimW: 2, noRim: true, ink: 2.2 })}</g>`;
          // placket shadows: the overshirt edges cast a soft shade on the tee
          for (const edge of [L1, R1]) svg += `<path d="${smooth(edge, 1, false)}" stroke="${m.tee.shade}" stroke-width="${f1(W(0.006))}" fill="none" opacity="0.55" stroke-linecap="round"/>`;
          if (style === 'D') for (const edge of [L1, R1]) svg += `<path d="${smooth(edge, 1, false)}" stroke="${LOOK.D.ink}" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
        }
        // hem shade under the overshirt (A only)
      }
    } else if (pr.k === 'collar') {
      const at3 = (a, dy, k = 1.06) => [pr.at[0] + Math.sin(a) * pr.w * k, pr.at[1] + dy, Math.cos(a) >= 0 ? Math.cos(a) * pr.d * k : Math.cos(a) * pr.d * k];
      // back band
      const band = [];
      for (let i = 0; i <= 16; i++) { const a = 1.0 + (2 * Math.PI - 2.0) * i / 16; band.push(P.p(at3(a, pr.h * 0.55, 1.0))); }
      for (let i = 16; i >= 0; i--) { const a = 1.0 + (2 * Math.PI - 2.0) * i / 16; band.push(P.p(at3(a, -0.004, 1.02))); }
      svg += partS(style, smooth(band, 0.8), m.shirt, { ...kw, w: W(pr.h) * 0.5, rimW: 2.4 });
      items.push({ svg, depth: 0.0005, sub: 2 });
      svg = '';
      for (const sg of [-1, 1]) {
        const q = [at3(sg * 0.42, pr.h * 0.25), at3(sg * 1.05, pr.h * 0.5), at3(sg * 1.45, pr.h * 0.05), at3(sg * 0.85, -pr.h * 0.65), at3(sg * 0.46, -pr.h * 1.35)];
        const nvis = P.nz([Math.sin(sg * 0.8), 0, Math.cos(sg * 0.8)]);
        if (nvis < -0.3) continue;
        svg += partS(style, smooth(q.map(P.p), 0.5), { base: mix(m.shirt.base, '#FFFFFF', 0.06), shade: m.shirt.shade, lit: m.shirt.lit }, { ...kw, w: W(pr.h) * 0.4, rimW: 2.2 });
      }
      depth = 0.006; sub = 3;
    } else if (pr.k === 'pin') {
      const r = pr.ring, a = pr.a;
      const q = [r.cx + Math.sin(a) * r.w * 1.02, pr.y, Math.cos(a) * r.df * 1.02];
      if (P.nz([Math.sin(a) / r.w, 0, Math.cos(a) / r.df]) > 0.15) {
        const c = P.p(q), R = W(pr.r);
        const sq = Math.max(0.3, P.nz([Math.sin(a), 0, Math.cos(a)]));
        let st = ''; for (let i = 0; i < 10; i++) { const ang = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? R * 0.45 : R; st += `${i ? 'L' : 'M'}${f1(c[0] + Math.cos(ang) * rr * sq)} ${f1(c[1] + Math.sin(ang) * rr)} `; }
        svg = `<path d="${st}Z" fill="${m.pin.base}"${style === 'D' ? ` stroke="${LOOK.D.ink}" stroke-width="1.5"` : ''}/><circle cx="${f1(c[0] - R * 0.2)}" cy="${f1(c[1] - R * 0.25)}" r="${f1(R * 0.18)}" fill="#FFF6DA"/>`;
      }
      depth = 0.007; sub = 4;
    } else if (pr.k === 'hand') {
      svg = paintHand(style, pr, P, m, light);
      depth = armDepth[pr.group]; sub = 4;
    } else if (pr.k === 'head') {
      const HP = projector((opts.yaw || 0) + (pr.yaw || 0), sc, opts.x ?? 512, opts.floor ?? 980);
      const hd = paintHead(style, pr, m, HP, light, { mouth: opts.mouth });
      svg = hd.svg; depth = 0.012; sub = 0;
    }
    if (svg) items.push({ svg, depth, sub, name: pr.name });
  }
  items.sort((a, b) => a.depth - b.depth || a.sub - b.sub);
  let body = items.map((i) => i.svg).join('');
  if (LOOK[style].grain) body = `<g filter="url(#${grainFilter(9, 0.1, 1.1)})">${body}</g>`;
  return { svg: body, fig, sc, P };
}

/** a complete standalone SVG document with one or more figures (each opts as figureSVG) plus extra svg */
export function doc(w, h, inner, bg) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${bg ? `<rect width="${w}" height="${h}" fill="${bg}"/>` : ''}${finish(inner)}</svg>`;
}
