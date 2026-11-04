// Ishu v4: the anime-style 3D host of IV-AI Brahmand. Ishan, 27 Oct 2026: "make it look like a proper anime 3D
// character, sharp like the IV-AI satellite". The likeness from his photos carries over from v3 (../../cast-v3/
// LIKENESS.md): the fringe swept from a part on his right across the forehead, thick straight brows, warm brown eyes,
// full cheeks, stubble with a darker chin, the broad smile, a thin silver chain, a silver kada on the right wrist,
// a black watch on the left, an open-collar printed shirt. New here: toon shading in hard bands with an anime rim,
// ink outlines, painted anime eyes and mouth, sharp pointed hair locks, and anime proportions (about 5.5 heads).
// Units: the figure stands about 1.0 tall, feet at y = 0, facing +z.
import * as THREE from "three";

const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const gs = (x, m, s) => Math.exp(-((x - m) * (x - m)) / (2 * s * s));
const lerp = (a, b, k) => a + (b - a) * k;
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const pw = (pts) => (x) => { if (x <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; const k = (x - x0) / (x1 - x0); const e = k * k * (3 - 2 * k); return y0 + (y1 - y0) * e; } return pts[pts.length - 1][1]; };

export const ISHU = {
  skin: "#DC9A72", lip: "#B8665E", ink: "#1A0F14",
  hair: "#2C2131", hairHi: "#7A6A90", iris: "#6A3E22", irisDark: "#24120A", brow: "#1E1418",
  shirt: "#13716A", shirtPrint: "#D6F0E2", jeans: "#262A3A", shoe: "#F4F1EA", sole: "#D8D1C6", accent: "#FFB547",
  silver: "#DDE2EA", watch: "#16161C",
};
const HX = 0.084, HY = 0.102, HZ = 0.09, HEADY = 0.9;

// ---------------- toon materials, rim, outlines ----------------
const grads = {};
/** soft = two tones for skin (anime faces stay clean); cloth = three tones */
function gradient(kind = "cloth") {
  if (grads[kind]) return grads[kind];
  const v = kind === "soft" ? [200, 255, 255] : [120, 196, 255];
  const g = new THREE.DataTexture(new Uint8Array(v.flatMap((x) => [x, x, x, 255])), 3, 1, THREE.RGBAFormat);
  g.minFilter = g.magFilter = THREE.NearestFilter; g.generateMipmaps = false; g.needsUpdate = true; return (grads[kind] = g);
}
/** toon material with an anime rim light (upper right in view space) */
function toon({ color = "#ffffff", map = null, rim = 0.35, rimColor = "#BFD4FF", side = THREE.FrontSide, kind = "cloth", band = 0, bandColor = "#6E5C80" } = {}) {
  const m = new THREE.MeshToonMaterial({ color, map, gradientMap: gradient(kind), side });
  m.onBeforeCompile = (sh) => {
    sh.uniforms.uRim = { value: rim }; sh.uniforms.uRimColor = { value: new THREE.Color(rimColor) };
    sh.uniforms.uBand = { value: band }; sh.uniforms.uBandColor = { value: new THREE.Color(bandColor) };
    sh.fragmentShader = sh.fragmentShader.replace("void main() {", "uniform float uRim; uniform vec3 uRimColor; uniform float uBand; uniform vec3 uBandColor;\nvoid main() {")
      .replace("#include <dithering_fragment>", `#include <dithering_fragment>
      { vec3 vd = normalize(vViewPosition); vec3 nn = normalize(normal); float f = 1.0 - clamp(dot(nn, vd), 0.0, 1.0);
        float side = clamp(nn.x * 0.75 + nn.y * 0.45, 0.0, 1.0);
        gl_FragColor.rgb += uRimColor * uRim * smoothstep(0.55, 0.62, f) * side;
        // the anime "angel ring" on hair: a crisp band where the surface faces up at a set angle
        float b = smoothstep(0.3, 0.34, nn.y) * (1.0 - smoothstep(0.58, 0.62, nn.y)) * smoothstep(0.15, 0.4, dot(nn, vd));
        gl_FragColor.rgb = mix(gl_FragColor.rgb, uBandColor, b * uBand); }`);
  };
  m.customProgramCacheKey = () => `toon-${rim}-${band}-${kind}`;
  return m;
}
const outlineMats = {};
function outlineMat(w, color = ISHU.ink) {
  const k = `${w}-${color}`; if (outlineMats[k]) return outlineMats[k];
  const m = new THREE.MeshBasicMaterial({ color, side: THREE.BackSide });
  m.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace("#include <begin_vertex>", `vec3 transformed = vec3(position) + normalize(normal) * ${w.toFixed(5)};`); };
  m.customProgramCacheKey = () => `outline-${k}`;
  return (outlineMats[k] = m);
}

// ---------------- head ----------------
const wxProfile = pw([[-1, 0.36], [-0.88, 0.56], [-0.66, 0.8], [-0.4, 0.97], [-0.1, 1.03], [0.4, 1.0], [0.8, 0.95], [1, 0.92]]);
const zfProfile = pw([[-1, 0.92], [-0.8, 1.0], [-0.5, 1.0], [-0.1, 0.96], [0.3, 0.95], [0.7, 0.97], [1, 1]]);
const zbProfile = pw([[-1, 0.62], [-0.6, 0.82], [-0.2, 1.04], [0.3, 1.1], [0.8, 1.04], [1, 1]]);
export function headPoint(d) {
  const x = d.x, y = d.y, z = d.z;
  const az = Math.atan2(x, z), el = Math.asin(Math.max(-1, Math.min(1, y)));
  const front = sm(0.0, 0.6, z);
  const X = x * wxProfile(y), Y = y, Z = z * lerp(zbProfile(y), zfProfile(y), sm(-0.3, 0.3, z));
  let bump = 0;
  bump += 0.075 * gs(az, 0, 0.055) * gs(el, -0.13, 0.085) * front;                 // nose ridge (small, sharp)
  bump += 0.015 * gs(el, -0.5, 0.2) * gs(az, 0, 0.45) * front;                     // a little muzzle
  const r = 1 + bump;
  return v3(X * r * HX, Y * r * HY, Z * r * HZ);
}
const headNormal = (d) => { const e = 0.004; const p = headPoint(d); const t1 = new THREE.Vector3().crossVectors(d, Math.abs(d.y) < 0.9 ? v3(0, 1, 0) : v3(1, 0, 0)).normalize(); const t2 = new THREE.Vector3().crossVectors(d, t1).normalize(); const a = headPoint(d.clone().addScaledVector(t1, e).normalize()).sub(p), b = headPoint(d.clone().addScaledVector(t2, e).normalize()).sub(p); const n = new THREE.Vector3().crossVectors(a, b).normalize(); return n.dot(d) < 0 ? n.negate() : n; };
const dirAE = (az, el) => v3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
export function facePoint(az, el, lift = 0) { const d = dirAE(az, el); return headPoint(d).addScaledVector(headNormal(d), lift); }
const hairlineEl = pw([[0, 0.56], [0.45, 0.53], [0.85, 0.42], [1.08, 0.2], [1.2, -0.05], [1.32, -0.03], [1.42, 0.3], [1.75, 0.34], [2.1, 0.0], [2.5, -0.45], [Math.PI, -0.55]]);

// ---------------- geometry helpers ----------------
function sweep(pts, rad, ups = null, seg = 10, caps = true) {
  const n = pts.length, pos = [], idx = [], uv = [];
  let prevN = null;
  for (let i = 0; i < n; i++) {
    const T = pts[Math.min(n - 1, i + 1)].clone().sub(pts[Math.max(0, i - 1)]).normalize();
    const U = ups ? ups[i].clone() : (prevN ? prevN.clone() : (Math.abs(T.y) < 0.9 ? v3(0, 1, 0) : v3(1, 0, 0)));
    const B = new THREE.Vector3().crossVectors(T, U).normalize();
    const N = new THREE.Vector3().crossVectors(B, T).normalize(); prevN = N;
    const [w, th] = rad(i / (n - 1));
    for (let k = 0; k <= seg; k++) { const a = (k / seg) * Math.PI * 2; const p = pts[i].clone().addScaledVector(B, Math.cos(a) * w).addScaledVector(N, Math.sin(a) * th); pos.push(p.x, p.y, p.z); uv.push(k / seg, i / (n - 1)); }
  }
  for (let i = 0; i < n - 1; i++) for (let k = 0; k < seg; k++) { const a = i * (seg + 1) + k, b = a + seg + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  if (caps) for (const [i, flip] of [[0, true], [n - 1, false]]) { const c = pos.length / 3; pos.push(pts[i].x, pts[i].y, pts[i].z); uv.push(0.5, i / (n - 1)); for (let k = 0; k < seg; k++) { const a = i * (seg + 1) + k; flip ? idx.push(c, a + 1, a) : idx.push(c, a, a + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
const curvePts = (ctrl, n = 24) => new THREE.CatmullRomCurve3(ctrl, false, "centripetal").getPoints(n);
function capsule(a, b, ra, rb, mat) { const pts = curvePts([a, a.clone().lerp(b, 0.5), b], 8); const g = new THREE.Group(); g.add(new THREE.Mesh(sweep(pts, (t) => { const r = lerp(ra, rb, t); return [r, r]; }, null, 24, false), mat)); for (const [p, r] of [[a, ra], [b, rb]]) { const s = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 16), mat); s.position.copy(p); g.add(s); } return g; }
function loft(rings, { N = 72, gap = null, uvRep = [1, 1] } = {}) {
  const R = [];
  for (let i = 0; i < rings.length - 1; i++) for (let s = 0; s < 6; s++) { const u = s / 6, e = u * u * (3 - 2 * u), a = rings[i], b = rings[i + 1]; R.push({ y: lerp(a.y, b.y, u), w: lerp(a.w, b.w, e), df: lerp(a.df, b.df, e), db: lerp(a.db, b.db, e), cx: lerp(a.cx || 0, b.cx || 0, u), cz: lerp(a.cz || 0, b.cz || 0, u) }); }
  R.push({ cx: 0, cz: 0, ...rings[rings.length - 1] });
  const pos = [], uv = [], idx = [];
  const P = (r, a) => { const c = Math.cos(a); const sq = Math.sign(c) * Math.pow(Math.abs(c), 0.85); return [r.cx + Math.sin(a) * r.w, r.y, r.cz + (c >= 0 ? sq * r.df : sq * r.db)]; };
  const cols = N + 1;
  R.forEach((r) => { for (let j = 0; j <= N; j++) { const a = -Math.PI + (2 * Math.PI * j) / N; pos.push(...P(r, a)); uv.push((j / N) * uvRep[0], (r.y / 0.3) * uvRep[1]); } });
  for (let i = 0; i < R.length - 1; i++) for (let j = 0; j < N; j++) {
    if (gap) { const a = -Math.PI + (2 * Math.PI * (j + 0.5)) / N; if (Math.abs(a) < Math.max(gap(R[i].y), gap(R[i + 1].y))) continue; }
    const p = i * cols + j, q = p + 1, r = p + cols, s = r + 1; idx.push(p, q, r, q, s, r);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return { geo: g, P };
}

// ---------------- the face: painted anime eyes, brows, nose shade, mouth, stubble ----------------
const TW = 4096, TH = 2048;
const tp = (az, el) => [(az / (2 * Math.PI) + 0.5) * TW, (0.5 - el / Math.PI) * TH];
const PX = TW / (2 * Math.PI);
export const VISEMES = ["X", "A", "B", "C", "D", "E", "F", "G", "H"];
const MOUTHS = {
  X: { w: 0.15, open: 0, lift: 0.02 }, A: { w: 0.14, open: 0, lift: 0.0, press: true },
  B: { w: 0.17, open: 0.03, lift: 0.015, teeth: [1, 1] }, C: { w: 0.16, open: 0.06, lift: 0.012, teeth: [1, 0] },
  D: { w: 0.18, open: 0.1, lift: 0.008, teeth: [1, 0], tongue: true }, E: { w: 0.12, open: 0.08, lift: 0, round: 0.4, tongue: true },
  F: { w: 0.08, open: 0.045, lift: 0, round: 1 }, G: { w: 0.15, open: 0.025, lift: 0.008, teeth: [1, 0], lipUnder: true },
  H: { w: 0.15, open: 0.07, lift: 0.008, teeth: [1, 0], tongueUp: true },
  smile: { w: 0.22, open: 0.085, lift: 0.055, teeth: [1, 0], grin: true }, smirk: { w: 0.16, open: 0, lift: 0.025, side: 0.03 },
  hmm: { w: 0.11, open: 0, lift: -0.01, side: -0.025 }, o: { w: 0.09, open: 0.09, lift: 0, round: 1, tongue: true },
};
const MOUTH_EL = -0.5;
function drawMouth(g, m) {
  const M = typeof m === "string" ? MOUTHS[m] : m;
  const [cx, cy] = tp(0, MOUTH_EL);
  const w = M.w * PX, op = M.open * PX * 0.5, lift = M.lift * PX, side = (M.side || 0) * PX, round = M.round || 0;
  g.save(); g.lineCap = "round"; g.lineJoin = "round";
  if (!M.open) {
    g.beginPath(); g.moveTo(cx - w, cy - lift + side * 0.6); g.bezierCurveTo(cx - w * 0.4, cy + lift * 0.4 + 3, cx + w * 0.4, cy + lift * 0.4 + 3, cx + w, cy - lift - side * 0.6);
    g.strokeStyle = ISHU.ink; g.lineWidth = M.press ? w * 0.08 : w * 0.06; g.stroke();
    g.restore(); return;
  }
  const ww = w * (1 - round * 0.35);
  const topY = cy - op * (M.grin ? 0.3 : 0.6), botY = cy + op * (M.grin ? 1.75 : 1.2);
  const Lc = [cx - ww, cy - lift + side * 0.6], Rc = [cx + ww, cy - lift - side * 0.6];
  const path = new Path2D();
  path.moveTo(...Lc);
  path.bezierCurveTo(cx - ww * (0.6 - round * 0.2), topY - op * (M.grin ? -0.1 : 0.15), cx + ww * (0.6 - round * 0.2), topY - op * (M.grin ? -0.1 : 0.15), ...Rc);
  path.bezierCurveTo(cx + ww * (0.75 - round * 0.1), botY + op * 0.25, cx - ww * (0.75 - round * 0.1), botY + op * 0.25, ...Lc);
  path.closePath();
  g.fillStyle = "#4A1620"; g.fill(path);
  g.save(); g.clip(path);
  if (M.tongue || M.tongueUp || M.grin) { g.beginPath(); g.ellipse(cx, M.tongueUp ? topY + op * 0.8 : botY + op * 0.1, ww * 0.6, op * 0.7, 0, 0, Math.PI * 2); g.fillStyle = "#D8707A"; g.fill(); }
  if (M.teeth && M.teeth[0]) { const h = M.grin ? op * 0.75 : op * 0.6; g.fillStyle = "#FFFDF8"; g.fillRect(cx - ww, topY - op, ww * 2, op + h); }
  if (M.teeth && M.teeth[1]) { g.fillStyle = "#F2EEE6"; g.fillRect(cx - ww, botY - op * 0.45, ww * 2, op); }
  g.restore();
  g.lineWidth = w * 0.05; g.strokeStyle = ISHU.ink; g.stroke(path);
  if (M.lipUnder) { g.beginPath(); g.ellipse(cx, botY + op * 0.1, ww * 0.55, op * 0.6, 0, 0, Math.PI); g.fillStyle = ISHU.lip; g.fill(); }
  if (M.grin) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * (ww + w * 0.06), cy - lift - w * 0.16); g.quadraticCurveTo(cx + s * (ww + w * 0.14), cy - lift + w * 0.02, cx + s * (ww + w * 0.04), cy - lift + w * 0.16); g.strokeStyle = "rgba(90,40,40,0.55)"; g.lineWidth = w * 0.035; g.stroke(); }
  g.restore();
}
/** one anime eye. s = -1 for his right eye (left in the texture), E = expression, k = eye index */
function drawEye(g, s, E, k) {
  const [cx, cy] = tp(s * 0.36, -0.03);
  const w = 0.21 * PX, h = 0.175 * PX;
  const open = E.lid[k], low = E.lower[k];
  const inner = cx - s * w, outer = cx + s * w;
  const lx = E.look[0] * w * 0.28, ly = -E.look[1] * h * 0.22;
  g.save(); g.lineCap = "round"; g.lineJoin = "round";
  if (open < 0.08) { // closed: a happy arch with a little wing
    g.beginPath(); g.moveTo(inner, cy + h * 0.2); g.quadraticCurveTo(cx, cy - h * 0.55, outer + s * w * 0.12, cy + h * 0.1);
    g.strokeStyle = ISHU.ink; g.lineWidth = h * 0.16; g.stroke(); g.restore(); return;
  }
  const topPeak = cy - h * (0.15 + 0.85 * open), lowY = cy + h * (0.62 - 0.45 * low);
  const upper = new Path2D(); // upper lid from inner corner over the peak to the outer corner
  upper.moveTo(inner, cy - h * 0.05);
  upper.bezierCurveTo(cx - s * w * 0.55, topPeak - h * 0.05, cx + s * w * 0.35, topPeak - h * 0.08, outer, cy - h * (0.12 + 0.2 * open));
  const eyeShape = new Path2D(upper);
  eyeShape.bezierCurveTo(outer - s * w * 0.15, lowY - h * 0.1, cx + s * w * 0.2, lowY + h * 0.05, cx - s * w * 0.25, lowY);
  eyeShape.quadraticCurveTo(inner + s * w * 0.15, lowY - h * 0.3, inner, cy - h * 0.05);
  eyeShape.closePath();
  g.fillStyle = "#FFFFFF"; g.fill(eyeShape);
  g.save(); g.clip(eyeShape);
  // iris: tall, warm brown, darker at the top, lighter at the bottom; pupil; two highlights
  const ix = cx + lx + s * w * 0.04, iy = cy + h * 0.08 + ly, rx = w * 0.46, ry = h * 0.88;
  const gr = g.createLinearGradient(0, iy - ry, 0, iy + ry); gr.addColorStop(0, ISHU.irisDark); gr.addColorStop(0.45, ISHU.iris); gr.addColorStop(1, "#C08850");
  g.beginPath(); g.ellipse(ix, iy, rx, ry, 0, 0, Math.PI * 2); g.fillStyle = gr; g.fill();
  g.lineWidth = rx * 0.1; g.strokeStyle = ISHU.irisDark; g.stroke();
  g.beginPath(); g.ellipse(ix, iy + ry * 0.05, rx * 0.42, ry * 0.5, 0, 0, Math.PI * 2); g.fillStyle = "#120806"; g.fill();
  // the lid's shadow on the eye
  const sh = g.createLinearGradient(0, topPeak, 0, topPeak + h * 0.6); sh.addColorStop(0, "rgba(40,20,40,0.55)"); sh.addColorStop(1, "rgba(40,20,40,0)");
  g.fillStyle = sh; g.fillRect(cx - w * 1.2, topPeak - h, w * 2.4, h * 1.7);
  g.beginPath(); g.ellipse(ix - s * rx * 0.05 - rx * 0.32, iy - ry * 0.38, rx * 0.34, ry * 0.26, -0.3, 0, Math.PI * 2); g.fillStyle = "#FFFFFF"; g.fill();
  g.beginPath(); g.ellipse(ix + rx * 0.35, iy + ry * 0.42, rx * 0.15, ry * 0.11, 0, 0, Math.PI * 2); g.fillStyle = "rgba(255,255,255,0.85)"; g.fill();
  g.restore();
  // upper lash line: thick, heavier at the outer end, with a short wing
  g.save(); g.strokeStyle = ISHU.ink; g.lineWidth = h * 0.15; g.stroke(upper);
  g.beginPath(); g.moveTo(outer - s * w * 0.35, cy - h * (0.12 + 0.2 * open) - h * 0.2); g.quadraticCurveTo(outer, cy - h * (0.1 + 0.2 * open), outer + s * w * 0.16, cy - h * 0.02); g.lineWidth = h * 0.13; g.stroke();
  // lower lash (outer half), thin
  g.beginPath(); g.moveTo(outer - s * w * 0.12, lowY - h * 0.22); g.quadraticCurveTo(cx + s * w * 0.35, lowY + h * 0.02, cx, lowY + h * 0.03); g.lineWidth = h * 0.05; g.strokeStyle = "rgba(26,15,20,0.75)"; g.stroke();
  // crease above (his slightly hooded lids)
  g.beginPath(); g.moveTo(cx - s * w * 0.45, topPeak - h * 0.28); g.quadraticCurveTo(cx + s * w * 0.25, topPeak - h * 0.4, outer - s * w * 0.05, cy - h * (0.3 + 0.25 * open)); g.lineWidth = h * 0.04; g.strokeStyle = "rgba(120,60,50,0.55)"; g.stroke();
  // smile: the lower lid pushes up as a soft curve
  if (low > 0.4) { g.beginPath(); g.moveTo(inner, lowY + h * 0.02); g.quadraticCurveTo(cx, lowY - h * 0.25 * low, outer, lowY - h * 0.05); g.lineWidth = h * 0.05; g.strokeStyle = "rgba(150,70,60,0.6)"; g.stroke(); }
  g.restore();
}
function drawBrow(g, s, br) {
  // thick, nearly straight, a small taper at the outer end; br = [inner raise, outer raise]
  const pts = [];
  for (let k = 0; k <= 12; k++) { const u = k / 12; const az = s * lerp(0.14, 0.6, u); const el = 0.215 + lerp(br[0], br[1], u) * 0.08 + 0.012 * Math.sin(u * Math.PI) - 0.012 * u * u; pts.push([tp(az, el), lerp(0.062, 0.03, Math.pow(u, 1.5)) * PX * (u < 0.06 ? 0.7 + 5 * u : 1)]); }
  g.beginPath();
  pts.forEach(([[x, y], t], i) => (i ? g.lineTo(x, y - t / 2) : g.moveTo(x, y - t / 2)));
  for (let i = pts.length - 1; i >= 0; i--) { const [[x, y], t] = pts[i]; g.lineTo(x, y + t / 2); }
  g.closePath(); g.fillStyle = ISHU.brow; g.fill();
}
let stubbleCache = null;
function stubbleLayer() {
  if (stubbleCache) return stubbleCache;
  const c = document.createElement("canvas"); c.width = TW; c.height = TH; const g = c.getContext("2d");
  const beardTop = pw([[0, -0.36], [0.3, -0.42], [0.6, -0.48], [0.9, -0.42], [1.15, -0.2], [1.25, 0.02], [1.45, -0.2], [1.6, -0.35]]);
  const density = (az, el) => {
    const a = Math.abs(az); if (a > 1.75) return 0;
    let d = sm(beardTop(a) + 0.015, beardTop(a) - 0.06, el) * 0.5 * sm(1.72, 1.4, a);
    d *= 1 - 0.6 * gs(a, 0.0, 0.1) * gs(el, -0.32, 0.04);
    d += 0.35 * gs(el, -0.4, 0.03) * sm(0.25, 0.1, a);
    d += 0.35 * gs(el, -0.72, 0.12) * sm(0.36, 0.08, a);
    d *= 1 - gs(el, MOUTH_EL, 0.045) * sm(0.2, 0.14, a);
    d *= sm(-1.15, -0.95, el) + 0.25;
    return Math.max(0, Math.min(1, d));
  };
  // anime stubble: a smooth cool shadow tone, no flecks
  for (let y = 0; y < TH; y += 4) for (let x = TW * 0.25; x < TW * 0.75; x += 4) {
    const az = (x / TW - 0.5) * 2 * Math.PI, el = (0.5 - y / TH) * Math.PI; const d = density(az, el); if (d <= 0.01) continue;
    g.fillStyle = `rgba(96,72,92,${(Math.min(1, d * 1.6) * 0.24).toFixed(3)})`; g.fillRect(x, y, 4, 4);
  }
  stubbleCache = c; return c;
}
function faceTexture(E, mouth) {
  const c = document.createElement("canvas"); c.width = TW; c.height = TH; const g = c.getContext("2d");
  g.fillStyle = ISHU.skin; g.fillRect(0, 0, TW, TH);
  g.drawImage(stubbleLayer(), 0, 0);
  for (const s of [-1, 1]) { const [x, y] = tp(s * 0.56, -0.2); const r = 0.14 * PX; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, "rgba(240,120,110,0.35)"); gr.addColorStop(1, "rgba(240,120,110,0)"); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  // nose: a small shade on the side away from the key light, and the nostril hint
  { g.save(); const [x0, y0] = tp(0.035, -0.06), [x1, y1] = tp(0.07, -0.24); const gr = g.createLinearGradient(x0, 0, x1, 0); gr.addColorStop(0, "rgba(150,80,70,0.35)"); gr.addColorStop(1, "rgba(150,80,70,0)"); g.fillStyle = gr; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.lineTo(x0, y1 + 8); g.closePath(); g.fill();
    const [nx, ny] = tp(0.0, -0.245); g.beginPath(); g.moveTo(nx - 0.05 * PX, ny); g.quadraticCurveTo(nx, ny + 0.018 * PX, nx + 0.05 * PX, ny); g.strokeStyle = "rgba(110,50,45,0.7)"; g.lineWidth = 0.012 * PX; g.lineCap = "round"; g.stroke(); g.restore(); }
  for (const s of [-1, 1]) drawEye(g, s, E, s < 0 ? 0 : 1);
  drawBrow(g, -1, E.browR); drawBrow(g, 1, E.browL);
  drawMouth(g, mouth || E.mouth);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

// ---------------- expressions and poses ----------------
export const EXPR = {
  neutral: { browR: [0, 0], browL: [0, 0], lid: [0.85, 0.85], lower: [0.1, 0.1], look: [0, 0], mouth: "X" },
  smile: { browR: [0.25, 0.1], browL: [0.25, 0.1], lid: [0.72, 0.72], lower: [0.6, 0.6], look: [0, 0], mouth: "smile" },
  talk: { browR: [0.35, 0.2], browL: [0.35, 0.2], lid: [0.92, 0.92], lower: [0.2, 0.2], look: [0, 0], mouth: "C" },
  think: { browR: [-0.25, -0.1], browL: [0.5, 0.7], lid: [0.65, 0.9], lower: [0.3, 0.1], look: [0.6, 0.6], mouth: "hmm" },
  surprised: { browR: [0.95, 0.75], browL: [0.95, 0.75], lid: [1.05, 1.05], lower: [0, 0], look: [0, 0], mouth: "o" },
  wink: { browR: [0.25, 0.1], browL: [-0.1, -0.15], lid: [0.85, 0.0], lower: [0.5, 0.6], look: [0, 0], mouth: "smirk" },
};
export const POSES = {
  stand: { R: { u: [0.18, -1, 0.03], f: [0.14, -1, 0.28], hand: "relaxed" }, L: { u: [0.18, -1, 0.03], f: [0.14, -1, 0.28], hand: "relaxed" }, head: [0, 0, 0], lean: 0 },
  present: { R: { u: [0.2, -1, 0.08], f: [0.06, -1, 0.25], hand: "relaxed" }, L: { u: [0.55, -0.6, 0.45], f: [0.55, 0.15, 0.9], hand: "open" }, head: [0.0, 0.12, -0.04], lean: 0.02 },
  wave: { R: { u: [0.16, -1, 0.05], f: [0.08, -1, 0.18], hand: "relaxed" }, L: { u: [0.85, -0.25, 0.1], f: [0.2, 1, 0.12], hand: "wave" }, head: [0, 0.1, 0.06], lean: 0 },
  point: { R: { u: [0.16, -1, 0.05], f: [0.08, -1, 0.18], hand: "relaxed" }, L: { u: [0.5, -0.15, 0.75], f: [0.45, 0.3, 0.85], hand: "point" }, head: [0, 0.25, 0], lean: 0.02 },
  think: { R: { u: [0.2, -0.55, 0.8], f: [-0.45, 0.9, -0.05], hand: "fist" }, L: { u: [0.12, -1, 0.15], f: [-0.55, 0.05, 0.85], hand: "relaxed" }, head: [0.1, -0.12, 0.06], lean: 0 },
  shrug: { R: { u: [0.5, -0.85, 0.15], f: [0.5, 0.2, 0.8], hand: "open" }, L: { u: [0.5, -0.85, 0.15], f: [0.5, 0.2, 0.8], hand: "open" }, head: [0, 0, 0.1], lean: 0 },
};

// ---------------- textures ----------------
let printTex = null, hairTex = null;
function shirtPrint() {
  if (printTex) return printTex;
  const S = 1024, c = document.createElement("canvas"); c.width = S; c.height = S; const g = c.getContext("2d");
  g.fillStyle = ISHU.shirt; g.fillRect(0, 0, S, S);
  const R = rng(11);
  const sprig = (x, y, a, s) => { g.save(); g.translate(x, y); g.rotate(a); g.strokeStyle = ISHU.shirtPrint; g.fillStyle = ISHU.shirtPrint; g.lineWidth = 2.6 * s; g.lineCap = "round";
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(4 * s, -14 * s, 0, -30 * s); g.stroke();
    for (const [t, sd] of [[0.3, -1], [0.55, 1], [0.8, -1]]) { const yy = -30 * s * t; g.beginPath(); g.ellipse(sd * 7 * s, yy - 3 * s, 6 * s, 3 * s, sd * 0.6, 0, Math.PI * 2); g.fill(); }
    g.restore(); };
  for (let i = 0; i < 46; i++) { const x = R() * S, y = R() * S, a = (R() - 0.5) * 1.2, s = 1.1 + R() * 0.5; for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) sprig(x + dx, y + dy, a, s); }
  printTex = new THREE.CanvasTexture(c); printTex.colorSpace = THREE.SRGBColorSpace; printTex.wrapS = printTex.wrapT = THREE.RepeatWrapping; printTex.anisotropy = 8;
  return printTex;
}
function hairTexture() {
  if (hairTex) return hairTex;
  // along each lock (v = 0 root .. 1 tip): dark base, one sharp highlight band (the anime sheen), dark again
  const c = document.createElement("canvas"); c.width = 16; c.height = 512; const g = c.getContext("2d");
  const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, ISHU.hair); gr.addColorStop(0.18, ISHU.hair); gr.addColorStop(0.2, ISHU.hairHi); gr.addColorStop(0.3, ISHU.hairHi); gr.addColorStop(0.32, ISHU.hair); gr.addColorStop(1, ISHU.hair);
  g.fillStyle = gr; g.fillRect(0, 0, 16, 512);
  hairTex = new THREE.CanvasTexture(c); hairTex.colorSpace = THREE.SRGBColorSpace; hairTex.flipY = false; return hairTex;
}

// ---------------- hands ----------------
function makeHand(mat, shape, side, r = 0.019) {
  const g = new THREE.Group();
  const palm = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), mat); palm.scale.set(r * 0.9, r * 1.1, r * 0.5); palm.position.set(0, -r * 0.8, 0); g.add(palm);
  const finger = (x, len, curl, spread = 0, rr = 0.2) => {
    const base = v3(x * r, -r * 1.65, 0); const pts = [base]; let dir = v3(spread, -1, 0).normalize(), p = base.clone();
    for (let k = 0; k < 3; k++) { p = p.clone().addScaledVector(dir, (len * r) / 3); pts.push(p); dir.applyAxisAngle(v3(1, 0, 0), curl / 3); }
    g.add(new THREE.Mesh(sweep(curvePts(pts, 10), (t) => [r * rr * (1 - 0.2 * t), r * rr * (1 - 0.2 * t)], null, 10), mat));
  };
  const thumb = (curl, out) => { const base = v3(side * r * 0.7, -r * 0.8, r * 0.12); const pts = [base, base.clone().add(v3(side * r * (0.35 + out * 0.3), -r * 0.5, r * (0.3 + curl * 0.3))), base.clone().add(v3(side * r * (0.4 + out * 0.4), -r * 1.05, r * (0.45 + curl * 0.45)))]; g.add(new THREE.Mesh(sweep(curvePts(pts, 10), (t) => [r * 0.24 * (1 - 0.2 * t), r * 0.24], null, 10), mat)); };
  const xs = [-0.6, -0.2, 0.2, 0.58].map((x) => x * side);
  if (shape === "open" || shape === "wave") { [1.3, 1.5, 1.45, 1.15].forEach((l, i) => finger(xs[i], l, -0.12, (i - 1.5) * 0.12 * side)); thumb(-0.2, 1); }
  else if (shape === "point") { finger(xs[0], 0.75, 2.6); finger(xs[1], 0.75, 2.6); finger(xs[2], 0.8, 2.5); finger(xs[3], 1.6, -0.05); thumb(0.8, 0.2); }
  else if (shape === "fist") { [0.8, 0.85, 0.85, 0.75].forEach((l, i) => finger(xs[i], l, 2.7)); thumb(1, 0); }
  else { [1.05, 1.2, 1.15, 0.95].forEach((l, i) => finger(xs[i], l, 0.8 + i * 0.05)); thumb(0.4, 0.2); }
  return g;
}

// ---------------- the figure ----------------
export function makeIshu(env, { pose = "stand", expr = "neutral", mouth = null, look = null, blink = false, outline = 0.0024 } = {}) {
  const P = POSES[pose] || POSES.stand, E = { ...(EXPR[expr] || EXPR.neutral) };
  if (look) E.look = look;
  if (blink) E.lid = [0, 0];
  const root = new THREE.Group();
  const MAT = {
    skin: toon({ color: ISHU.skin, rim: 0.25, rimColor: "#FFE2CC", kind: "soft" }),
    shirt: toon({ map: shirtPrint(), rim: 0.3, side: THREE.DoubleSide }),
    jeans: toon({ color: ISHU.jeans, rim: 0.35 }),
    shoe: toon({ color: ISHU.shoe, rim: 0.2 }), sole: toon({ color: ISHU.sole, rim: 0.1 }), accent: toon({ color: ISHU.accent, rim: 0.2 }),
    silver: new THREE.MeshPhysicalMaterial({ color: ISHU.silver, metalness: 1, roughness: 0.2, envMap: env, envMapIntensity: 1.4 }),
    watch: toon({ color: ISHU.watch, rim: 0.4 }),
    hair: toon({ color: ISHU.hair, rim: 0.32, rimColor: "#8FA6FF", band: 0.9, bandColor: ISHU.hairHi }),
  };
  const add = (m, parent = root) => { parent.add(m); return m; };

  // legs and shoes
  const hipY = 0.46, ankleY = 0.045;
  for (const s of [-1, 1]) {
    const hip = v3(s * 0.047, hipY, 0), knee = v3(s * 0.048, 0.255, 0.008), ankle = v3(s * 0.049, ankleY + 0.015, 0);
    add(new THREE.Mesh(sweep(curvePts([hip, knee, ankle], 16), (t) => { const r = lerp(0.044, 0.031, t) * (1 + 0.05 * Math.sin(t * Math.PI)); return [r, r]; }, null, 24), MAT.jeans));
    const hem = new THREE.Mesh(new THREE.CylinderGeometry(0.033, 0.034, 0.016, 24), MAT.jeans); hem.position.set(s * 0.049, ankleY + 0.02, 0); add(hem);
    const sg = new THREE.SphereGeometry(1, 36, 22); const p = sg.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const toe = sm(0.2, 1, z); p.setXYZ(i, x * 0.034 * (1 - 0.15 * toe), Math.max(0, y) * 0.036 * (1 - 0.4 * toe), z * 0.056); }
    sg.computeVertexNormals();
    const shoe = new THREE.Mesh(sg, MAT.shoe); shoe.position.set(s * 0.05, 0.012, 0.018); add(shoe);
    const sole = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 36), MAT.sole); sole.scale.set(0.036, 0.013, 0.058); sole.position.set(s * 0.05, 0.0065, 0.018); add(sole);
    const tab = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), MAT.accent); tab.scale.set(0.014, 0.017, 0.008); tab.position.set(s * 0.05, 0.034, -0.036); add(tab);
  }
  // torso
  const lean = P.lean || 0;
  const ring = (y, w, df, db) => ({ y, w, df, db: db ?? df, cx: Math.sin(lean) * (y - hipY), cz: 0 });
  const shY = 0.775;
  add(new THREE.Mesh(loft([ring(hipY - 0.05, 0.074, 0.05), ring(hipY + 0.02, 0.078, 0.052), ring(hipY + 0.05, 0.076, 0.05)]).geo, MAT.jeans));
  add(new THREE.Mesh(loft([ring(0.62, 0.08, 0.052), ring(0.7, 0.092, 0.056), ring(shY - 0.01, 0.085, 0.05), ring(shY + 0.02, 0.032, 0.03)]).geo, MAT.skin));
  const shirtRings = [ring(hipY - 0.045, 0.09, 0.062, 0.058), ring(hipY + 0.04, 0.086, 0.058), ring(0.6, 0.09, 0.06), ring(0.69, 0.106, 0.064), ring(shY - 0.02, 0.112, 0.058, 0.055), ring(shY + 0.002, 0.096, 0.048), ring(shY + 0.014, 0.05, 0.038), ring(shY + 0.02, 0.036, 0.034)];
  const vBottom = 0.655;
  const gap = (y) => (y < vBottom ? 0 : 0.06 + 0.42 * sm(vBottom, shY + 0.01, y));
  const shirt = loft(shirtRings, { gap, uvRep: [3.5, 3] });
  add(new THREE.Mesh(shirt.geo, MAT.shirt));
  for (const y of [0.5, 0.56, 0.62]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.0042, 0.0042, 0.002, 14), toon({ color: "#EDE6D6", rim: 0 })); const p = shirt.P(ring(y, 0.09, 0.061), 0); b.position.set(p[0], p[1], p[2] + 0.0015); b.rotation.x = Math.PI / 2; b.userData.noOutline = true; add(b); }
  // camp collar lapels
  for (const s of [-1, 1]) {
    const edge = [];
    for (let k = 0; k <= 10; k++) { const y = lerp(vBottom + 0.004, shY + 0.01, k / 10); const a = s * (gap(y) + 0.005); const rr = shirtRings.findIndex((r) => r.y > y); const r0 = shirtRings[Math.max(0, rr - 1)], r1 = shirtRings[Math.max(0, rr)]; const u = (y - r0.y) / Math.max(1e-4, r1.y - r0.y); const R = { y, w: lerp(r0.w, r1.w, u), df: lerp(r0.df, r1.df, u), db: lerp(r0.db, r1.db, u), cx: lerp(r0.cx, r1.cx, u), cz: 0 }; edge.push({ R, a }); }
    const pos = [], idx = [];
    edge.forEach(({ R, a }, k) => { const t = k / 10; const wA = 0.05 + 0.34 * sm(0.0, 0.75, t) - 0.18 * sm(0.85, 1, t); const lift = 0.004 + 0.003 * t; for (const da of [0, wA]) pos.push(...shirt.P({ ...R, w: R.w + lift, df: R.df + lift, db: R.db + lift }, a + s * da)); });
    for (let k = 0; k < 10; k++) { const a = k * 2, b = a + 2; s > 0 ? idx.push(a, a + 1, b, b, a + 1, b + 1) : idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const lap = new THREE.Mesh(g, MAT.shirt); lap.userData.noOutline = true; add(lap);
    // lapel edge line (ink)
    const ePts = edge.map(({ R, a }) => v3(...shirt.P({ ...R, w: R.w + 0.008, df: R.df + 0.008, db: R.db + 0.008 }, a)));
    const el = new THREE.Mesh(sweep(ePts, () => [0.0011, 0.0011], null, 6), new THREE.MeshBasicMaterial({ color: ISHU.ink })); el.userData.noOutline = true; add(el);
  }
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.04, 0.02, 36, 1, true, Math.PI * 0.62, Math.PI * 0.76), MAT.shirt); band.position.set(Math.sin(lean) * (shY - hipY), shY + 0.016, -0.003); band.userData.noOutline = true; add(band);
  // neck and chain
  const neckTop = v3(Math.sin(lean) * (HEADY - hipY) * 0.9, HEADY - HY * 0.62, -0.008);
  add(capsule(v3(Math.sin(lean) * (shY - hipY), shY - 0.01, -0.004), neckTop, 0.026, 0.024, MAT.skin));
  { const pts = []; for (let k = 0; k <= 48; k++) { const a = -Math.PI + (2 * Math.PI * k) / 48; const dip = Math.pow(Math.max(0, Math.cos(a)), 2.2); pts.push(v3(Math.sin(a) * (0.033 + 0.004 * dip) + Math.sin(lean) * (shY - hipY), shY + 0.01 - 0.045 * dip, Math.cos(a) * (Math.cos(a) > 0 ? 0.033 + 0.013 * dip : 0.03) - 0.003)); }
    const ch = new THREE.Mesh(sweep(pts, () => [0.0013, 0.0013], null, 8), MAT.silver); ch.userData.noOutline = true; add(ch); }
  // arms
  for (const s of [-1, 1]) {
    const A = P[s < 0 ? "R" : "L"];
    const sh = v3(s * 0.103 + Math.sin(lean) * (shY - hipY), shY - 0.026, -0.003);
    const U = v3(s * A.u[0], A.u[1], A.u[2]).normalize(), F = v3(s * A.f[0], A.f[1], A.f[2]).normalize();
    const el = sh.clone().addScaledVector(U, 0.15), wr = el.clone().addScaledVector(F, 0.135);
    add(capsule(sh, el, 0.027, 0.023, MAT.skin));
    add(capsule(el, wr, 0.023, 0.018, MAT.skin));
    const se = sh.clone().addScaledVector(U, 0.09);
    { const pts = curvePts([sh.clone().add(v3(-s * 0.02, 0.008, 0)), sh.clone().addScaledVector(U, 0.035), se], 10); add(new THREE.Mesh(sweep(pts, (t) => { const r = lerp(0.039, 0.035, t); return [r, r * 0.96]; }, null, 24), MAT.shirt)); const cap = new THREE.Mesh(new THREE.SphereGeometry(0.039, 24, 16), MAT.shirt); cap.position.copy(pts[0]); cap.userData.noOutline = true; add(cap); }
    const wq = new THREE.Quaternion().setFromUnitVectors(v3(0, 0, 1), F);
    if (s < 0) { const k = new THREE.Mesh(new THREE.TorusGeometry(0.0195, 0.0028, 12, 40), MAT.silver); k.position.copy(wr).addScaledVector(F, -0.01); k.quaternion.copy(wq); k.userData.noOutline = true; add(k); }
    else { const strap = new THREE.Mesh(new THREE.TorusGeometry(0.0185, 0.0038, 10, 36), MAT.watch); strap.scale.z = 1.6; strap.position.copy(wr).addScaledVector(F, -0.011); strap.quaternion.copy(wq); add(strap);
      const face = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.005, 24), MAT.watch); const out = new THREE.Vector3().crossVectors(F, v3(0, 0, 1)).normalize(); if (out.lengthSq() < 0.01) out.set(1, 0, 0); if (out.x < 0) out.negate(); face.position.copy(wr).addScaledVector(F, -0.011).addScaledVector(out, 0.02); face.quaternion.setFromUnitVectors(v3(0, 1, 0), out); add(face); }
    const hand = makeHand(MAT.skin, A.hand, s);
    const palmOut = A.hand === "open" || A.hand === "wave" ? v3(0, 0, 1) : v3(-s, 0, 0.35).normalize();
    const yA = F.clone().negate(), zA = palmOut.clone().sub(yA.clone().multiplyScalar(palmOut.dot(yA))).normalize(), xA = new THREE.Vector3().crossVectors(yA, zA);
    hand.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xA, yA, zA)); hand.position.copy(wr).addScaledVector(F, -0.003); add(hand);
  }
  // head
  const headPivot = new THREE.Group(); headPivot.position.copy(neckTop); add(headPivot);
  const head = new THREE.Group(); head.position.set(0, HEADY - neckTop.y, 0.008); headPivot.add(head);
  headPivot.rotation.set(P.head[0], P.head[1], P.head[2], "YXZ");
  {
    const g = new THREE.SphereGeometry(1, 160, 110); g.rotateY(-Math.PI / 2); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const d = v3(p.getX(i), p.getY(i), p.getZ(i)).normalize(); const q = headPoint(d); p.setXYZ(i, q.x, q.y, q.z); }
    g.computeVertexNormals();
    head.add(new THREE.Mesh(g, toon({ map: faceTexture(E, mouth), rim: 0.25, rimColor: "#FFE2CC", kind: "soft" })));
  }
  for (const s of [-1, 1]) {
    const e = facePoint(s * 1.5, 0.0, -0.002);
    const ear = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), MAT.skin); ear.scale.set(0.007, 0.02, 0.013); ear.position.copy(e); ear.rotation.set(0, s * 0.35, s * -0.1); head.add(ear);
  }
  head.add(makeHair(MAT));
  // ink outlines (inverted hull) on everything except small details
  const meshes = []; root.traverse((o) => { if (o.isMesh && !o.userData.noOutline && !o.userData.isOutline) meshes.push(o); });
  for (const m of meshes) { const ol = new THREE.Mesh(m.geometry, outlineMat(outline * (m.userData.outlineScale || 1) / Math.max(1e-4, Math.max(m.scale.x, m.scale.y, m.scale.z)))); ol.userData.isOutline = true; m.add(ol); }
  return { root, head, headPivot };
}

// ---------------- hair: sharp anime locks ----------------
function makeHair(MAT) {
  const g = new THREE.Group();
  const K = HX / 0.12; // v3 hair numbers were tuned for a head 0.12 wide
  {
    const geo = new THREE.SphereGeometry(1, 140, 100); const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const d = v3(p.getX(i), p.getY(i), p.getZ(i)).normalize(); const az = Math.atan2(d.x, d.z), el = Math.asin(d.y), a = Math.abs(az);
      const hl = hairlineEl(a); const inside = sm(hl - 0.02, hl + 0.05, el);
      const top = sm(0.2, 1.2, el), sides = a > 1.0 && a < 2.2 ? 1 : 0;
      const lift = lerp(-0.004, (0.005 + 0.01 * top * (1 - 0.5 * sides) + 0.003 * (a > 2.2 ? 1 : 0)) * K, inside);
      const q = headPoint(d).addScaledVector(headNormal(d), lift); p.setXYZ(i, q.x, q.y, q.z);
    }
    geo.computeVertexNormals();
    const cap = new THREE.Mesh(geo, MAT.hair); g.add(cap);
  }
  const R = rng(1993);
  const tang = (d, v) => v.sub(d.clone().multiplyScalar(v.dot(d))).normalize();
  const grow = (d0, { len, flowFn, lift, w0, flat = 0.32, stopFront = 0.3, steps = 16, flick = 0 }) => {
    const pts = [], ups = []; const d = d0.clone().normalize();
    for (let k = 0; k <= steps; k++) {
      const t = k / steps; const n = headNormal(d);
      pts.push(headPoint(d).addScaledVector(n, lift(t, d) * K)); ups.push(n);
      const az = Math.atan2(d.x, d.z), el = Math.asin(d.y);
      const stop = d.z > 0.45 ? stopFront : hairlineEl(Math.abs(az)) + 0.03;
      if (el < stop && k > 4) break;
      d.addScaledVector(flowFn(d), len / steps).normalize();
    }
    if (pts.length < 5) return;
    if (flick) { const nL = pts.length; pts[nL - 1].addScaledVector(ups[nL - 1], flick * K); pts[nL - 2].addScaledVector(ups[nL - 2], flick * 0.4 * K); }
    // sharp: widest near the root, straight taper to a point
    const geo = sweep(pts, (t) => { const w = w0 * K * (t < 0.1 ? 0.6 + 4 * t : 1) * Math.pow(1 - t, 0.95) + 0.0002; return [w, w * flat]; }, ups, 8);
    const lock = new THREE.Mesh(geo, MAT.hair); lock.userData.outlineScale = 1.5; g.add(lock);
  };
  const topFlow = (d) => tang(d, v3(1.25, 0.0, 0.95).add(v3(0, -0.9 * sm(0.45, 0.85, d.z), 0)));
  const topLift = (t, d) => (lerp(0.016, 0.007, Math.pow(t, 1.3)) + 0.008 * Math.sin(Math.PI * Math.min(1, t * 1.25)) * (1 - 0.7 * sm(0.5, 0.9, d.z))) * (1 - 0.35 * sm(0.0, -0.8, d.z));
  for (let row = 0; row < 2; row++) for (let i = 0; i < 7; i++) {
    const u = i / 6; const el = lerp(0.66, 1.25, u) + row * 0.1; const az = lerp(-0.42, -2.3, u * u) + row * 0.3;
    grow(el > 1.5 ? v3(0, 1, 0) : dirAE(az, el), { len: lerp(1.25, 1.55, u) + R() * 0.2, flowFn: topFlow, lift: (t, d) => topLift(t, d) * (1 + 0.25 * row), w0: 0.052 + R() * 0.012, flat: 0.42, flick: 0.006 });
  }
  // the fringe: sharp locks falling across the forehead to his left, tips flicking out
  for (let i = 0; i < 6; i++) {
    grow(dirAE(-0.32 + i * 0.16, 0.8 + R() * 0.08), { len: 1.0 + R() * 0.2, flowFn: (d) => tang(d, v3(1.0, -1.15, 0.4)), lift: (t) => lerp(0.024, 0.008, t) + 0.007 * Math.sin(Math.PI * t), w0: 0.04 + R() * 0.008, flat: 0.4, stopFront: 0.26 + i * 0.015, flick: 0.006 });
  }
  // part side (his right): swept back and down
  for (let i = 0; i < 5; i++) grow(dirAE(-0.75 - i * 0.32, 0.6 - i * 0.02), { len: 0.5 + R() * 0.15, flowFn: (d) => tang(d, v3(-0.4, -0.8, -0.5)), lift: (t) => lerp(0.013, 0.004, t), w0: 0.04 + R() * 0.006, flat: 0.32, flick: 0.004 });
  // his left side and the back: spiky locks
  for (let i = 0; i < 12; i++) { const az = lerp(0.9, 2.95, i / 11) * (i % 2 ? 1 : -1); grow(dirAE(az, lerp(0.55, 0.2, Math.min(1, Math.abs(az) / 3)) + R() * 0.15), { len: 0.45 + R() * 0.25, flowFn: (d) => tang(d, v3(0.15 * Math.sign(d.x), -1, -0.25)), lift: (t) => lerp(0.014, 0.004, t), w0: 0.042 + R() * 0.006, flat: 0.34, flick: 0.007 }); }
  return g;
}
