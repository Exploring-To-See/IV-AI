// Ishu v3: the stylised 3D toy host of IV-AI Brahmand, modelled on Ishan's reference photos (27 Oct 2026).
// Likeness notes (from the photos, see ../LIKENESS.md): thick dark-brown hair, full on top, swept from a part on
// his right across the forehead to his left; full cheeks and a soft rounded jaw; thick straight brows; warm brown,
// slightly hooded eyes; a broad open smile showing the upper teeth; short trimmed stubble with a moustache and a
// darker chin; a thin silver chain, a silver kada on the right wrist, a black watch on the left; open-collar
// short-sleeve printed shirts. Units: the figure stands about 1.0 tall, feet at y = 0, facing +z.
import * as THREE from "three";

const v3 = (x, y, z) => new THREE.Vector3(x, y, z);
const sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const gs = (x, m, s) => Math.exp(-((x - m) * (x - m)) / (2 * s * s));
const lerp = (a, b, k) => a + (b - a) * k;
function rng(seed) { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
/** piecewise-linear lookup in [[x, y], ...] (x ascending) */
const pw = (pts) => (x) => { if (x <= pts[0][0]) return pts[0][1]; for (let i = 1; i < pts.length; i++) if (x <= pts[i][0]) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i]; const k = (x - x0) / (x1 - x0); const e = k * k * (3 - 2 * k); return y0 + (y1 - y0) * e; } return pts[pts.length - 1][1]; };

// ---------------- the likeness (set from the photos) ----------------
export const ISHU = {
  skin: "#CF9674", skinShade: "#9A5E45", lip: "#A8615A",
  hair: "#1A120E", hairHi: "#3A2A22",
  stubble: "rgba(38,26,22,", // alpha appended
  iris: "#4A2C1A",
  brow: "#1C130F",
  shirt: "#17675F", shirtPrint: "#CFEAD9", shirtDark: "#0F4A44",
  jeans: "#24262F", shoe: "#F1EEE8", sole: "#DAD4CB", accent: "#FFB547",
  silver: "#D9DCE2", watch: "#141418",
};
// head half sizes (m), centre height
const HX = 0.114, HY = 0.152, HZ = 0.128, HEADY = 0.83;

// ---------------- the head surface ----------------
const wxProfile = pw([[-1, 0.42], [-0.9, 0.62], [-0.7, 0.83], [-0.42, 0.98], [-0.1, 1.04], [0.3, 1.02], [0.7, 0.96], [1, 0.92]]); // his face: an oval, widest at the cheekbones, tapering to a rounded chin
const zfProfile = pw([[-1, 0.8], [-0.8, 0.94], [-0.5, 1.03], [-0.2, 1.0], [0.2, 0.97], [0.6, 0.97], [1, 1]]);
const zbProfile = pw([[-1, 0.62], [-0.6, 0.8], [-0.2, 1.02], [0.3, 1.1], [0.8, 1.04], [1, 1]]);
/** unit direction -> point on the head (head local, metres) */
export function headPoint(d) {
  const x = d.x, y = d.y, z = d.z;
  const az = Math.atan2(x, z), el = Math.asin(Math.max(-1, Math.min(1, y)));
  const front = sm(0.0, 0.6, z);
  let X = x * wxProfile(y), Y = y, Z = z * lerp(zbProfile(y), zfProfile(y), sm(-0.3, 0.3, z));
  // brow ridge, eye sockets, muzzle, cheeks
  let bump = 0;
  bump += 0.035 * gs(el, 0.25, 0.07) * gs(az, 0, 0.55) * front;
  for (const s of [-1, 1]) bump -= 0.045 * gs(az, s * 0.36, 0.15) * gs(el, 0.05, 0.1) * front;
  bump += 0.035 * gs(el, -0.5, 0.2) * gs(az, 0, 0.45) * front;
  const r = 1 + bump;
  return v3(X * r * HX, Y * r * HY, Z * r * HZ);
}
const headNormal = (d) => { const e = 0.004; const p = headPoint(d); const t1 = new THREE.Vector3().crossVectors(d, Math.abs(d.y) < 0.9 ? v3(0, 1, 0) : v3(1, 0, 0)).normalize(); const t2 = new THREE.Vector3().crossVectors(d, t1).normalize(); const a = headPoint(d.clone().addScaledVector(t1, e).normalize()).sub(p), b = headPoint(d.clone().addScaledVector(t2, e).normalize()).sub(p); const n = new THREE.Vector3().crossVectors(a, b).normalize(); return n.dot(d) < 0 ? n.negate() : n; };
const dirAE = (az, el) => v3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
/** point on the face at (az, el), lifted by `lift` metres along the normal */
export function facePoint(az, el, lift = 0) { const d = dirAE(az, el); return headPoint(d).addScaledVector(headNormal(d), lift); }

// hairline elevation by |az| (0 = middle of the forehead, pi = nape)
const hairlineEl = pw([[0, 0.56], [0.45, 0.53], [0.85, 0.42], [1.08, 0.2], [1.2, -0.08], [1.32, -0.06], [1.42, 0.3], [1.75, 0.34], [2.1, 0.0], [2.5, -0.45], [Math.PI, -0.55]]);

// ---------------- a swept tube with an elliptical, tapering section ----------------
/** pts: Vector3[]; rad(t) -> [width, thickness]; ups: optional Vector3[] (the section's thickness axis) */
function sweep(pts, rad, ups = null, seg = 10, caps = true) {
  const n = pts.length, pos = [], idx = [], uv = [];
  let prevN = null;
  for (let i = 0; i < n; i++) {
    const T = pts[Math.min(n - 1, i + 1)].clone().sub(pts[Math.max(0, i - 1)]).normalize();
    let U = ups ? ups[i].clone() : (prevN ? prevN.clone() : (Math.abs(T.y) < 0.9 ? v3(0, 1, 0) : v3(1, 0, 0)));
    const B = new THREE.Vector3().crossVectors(T, U).normalize();
    const N = new THREE.Vector3().crossVectors(B, T).normalize(); prevN = N;
    const [w, th] = rad(i / (n - 1));
    for (let k = 0; k <= seg; k++) {
      const a = (k / seg) * Math.PI * 2;
      const p = pts[i].clone().addScaledVector(B, Math.cos(a) * w).addScaledVector(N, Math.sin(a) * th);
      pos.push(p.x, p.y, p.z); uv.push(k / seg, i / (n - 1));
    }
  }
  for (let i = 0; i < n - 1; i++) for (let k = 0; k < seg; k++) { const a = i * (seg + 1) + k, b = a + seg + 1; idx.push(a, b, a + 1, a + 1, b, b + 1); }
  // caps
  if (caps) for (const [i, flip] of [[0, true], [n - 1, false]]) { const c = pos.length / 3; pos.push(pts[i].x, pts[i].y, pts[i].z); uv.push(0.5, i / (n - 1)); for (let k = 0; k < seg; k++) { const a = i * (seg + 1) + k; flip ? idx.push(c, a + 1, a) : idx.push(c, a, a + 1); } }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals(); return g;
}
const curvePts = (ctrl, n = 24) => new THREE.CatmullRomCurve3(ctrl, false, "centripetal").getPoints(n);
function capsule(a, b, ra, rb, mat) { const pts = curvePts([a, a.clone().lerp(b, 0.5), b], 8); const g = new THREE.Group(); g.add(new THREE.Mesh(sweep(pts, (t) => { const r = lerp(ra, rb, t); return [r, r]; }, null, 24, false), mat)); for (const [p, r] of [[a, ra], [b, rb]]) { const s = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 14), mat); s.position.copy(p); g.add(s); } return g; }

// ---------------- the skin texture: stubble, lips, blush and the mouth ----------------
const TW = 3072, TH = 1536;
const tp = (az, el) => [(az / (2 * Math.PI) + 0.5) * TW, (0.5 - el / Math.PI) * TH];
const PX = TW / (2 * Math.PI); // pixels per radian
export const VISEMES = ["X", "A", "B", "C", "D", "E", "F", "G", "H"];
// mouth shapes: w = half width (rad), open = gap (rad), corners lift, round = pucker, teeth: top/bottom show, tongue
const MOUTHS = {
  X: { w: 0.2, open: 0, lift: 0.025 }, A: { w: 0.19, open: 0, lift: 0.0, press: true },
  B: { w: 0.22, open: 0.035, lift: 0.02, teeth: [1, 1] }, C: { w: 0.21, open: 0.07, lift: 0.015, teeth: [1, 0] },
  D: { w: 0.23, open: 0.12, lift: 0.01, teeth: [1, 0], tongue: true }, E: { w: 0.16, open: 0.09, lift: 0, round: 0.4, tongue: true },
  F: { w: 0.1, open: 0.05, lift: 0, round: 1 }, G: { w: 0.2, open: 0.03, lift: 0.01, teeth: [1, 0], lipUnder: true },
  H: { w: 0.2, open: 0.08, lift: 0.01, teeth: [1, 0], tongueUp: true },
  smile: { w: 0.32, open: 0.09, lift: 0.06, teeth: [1, 0], grin: true }, smirk: { w: 0.21, open: 0, lift: 0.03, side: 0.035 },
  hmm: { w: 0.15, open: 0, lift: -0.01, side: -0.03 }, o: { w: 0.12, open: 0.11, lift: 0, round: 1, tongue: true },
};
const MOUTH_EL = -0.5;
function drawMouth(g, m) {
  const M = typeof m === "string" ? MOUTHS[m] : m;
  const [cx, cy] = tp(0, MOUTH_EL);
  const w = M.w * PX, op = M.open * PX * 0.5, lift = M.lift * PX, side = (M.side || 0) * PX, round = M.round || 0;
  const L = [cx - w, cy - lift + side * 0.6], R = [cx + w, cy - lift - side * 0.6];
  g.save();
  g.lineCap = "round"; g.lineJoin = "round";
  if (!M.open) {
    // closed: one lip line with soft corners, a lower-lip shade
    g.beginPath(); g.moveTo(...L); g.bezierCurveTo(cx - w * 0.4, cy + lift * 0.5 + 2, cx + w * 0.4, cy + lift * 0.5 + 2, ...R);
    g.strokeStyle = "#5A2222"; g.lineWidth = M.press ? w * 0.09 : w * 0.06; g.stroke();
    g.beginPath(); g.ellipse(cx, cy + w * 0.2, w * 0.45, w * 0.1, 0, 0, Math.PI * 2); g.fillStyle = "rgba(150,70,70,0.22)"; g.fill();
    for (const c of [L, R]) { g.beginPath(); g.arc(c[0], c[1], w * 0.05, 0, Math.PI * 2); g.fillStyle = "rgba(80,30,30,0.5)"; g.fill(); }
    g.restore(); return;
  }
  const topY = cy - op * (M.grin ? 0.35 : 0.6), botY = cy + op * (M.grin ? 1.65 : 1.2);
  const ww = w * (1 - round * 0.35);
  const path = new Path2D();
  const Lc = [cx - ww, cy - lift + side * 0.6], Rc = [cx + ww, cy - lift - side * 0.6];
  path.moveTo(...Lc);
  path.bezierCurveTo(cx - ww * (0.7 - round * 0.2), topY - op * 0.15, cx + ww * (0.7 - round * 0.2), topY - op * 0.15, ...Rc);
  path.bezierCurveTo(cx + ww * (0.8 - round * 0.1), botY + op * 0.2, cx - ww * (0.8 - round * 0.1), botY + op * 0.2, ...Lc);
  path.closePath();
  // lips
  g.save(); g.translate(0, 0); g.lineWidth = w * (0.1 + round * 0.12); g.strokeStyle = ISHU.lip; g.stroke(path); g.restore();
  g.fillStyle = "#3A1418"; g.fill(path);
  g.save(); g.clip(path);
  if (M.tongue || M.tongueUp) { g.beginPath(); g.ellipse(cx, M.tongueUp ? topY + op * 0.7 : botY - op * 0.15, ww * 0.55, op * 0.75, 0, 0, Math.PI * 2); g.fillStyle = "#C85A64"; g.fill(); }
  if (M.teeth && M.teeth[0]) { const h = M.grin ? op * 1.15 : op * 0.75; g.beginPath(); g.ellipse(cx, topY - op * 0.4, ww * 0.95, h, 0, 0, Math.PI); g.fillStyle = "#FBF6EE"; g.fill(); g.strokeStyle = "rgba(170,150,140,0.5)"; g.lineWidth = 1.2; for (const k of [-0.5, -0.17, 0.17, 0.5]) { g.beginPath(); g.moveTo(cx + ww * k, topY); g.lineTo(cx + ww * k * 1.02, topY - op * 0.4 + h * 0.85); g.stroke(); } }
  if (M.teeth && M.teeth[1]) { g.fillStyle = "#EFE8DE"; g.fillRect(cx - ww, botY - op * 0.5, ww * 2, op); }
  g.restore();
  g.lineWidth = w * 0.035; g.strokeStyle = "rgba(60,20,24,0.7)"; g.stroke(path);
  if (M.lipUnder) { g.beginPath(); g.ellipse(cx, botY + op * 0.1, ww * 0.6, op * 0.6, 0, 0, Math.PI); g.fillStyle = ISHU.lip; g.fill(); }
  // smile creases
  if (M.grin) for (const s of [-1, 1]) { g.beginPath(); g.moveTo(cx + s * (ww + w * 0.12), cy - lift - w * 0.25); g.quadraticCurveTo(cx + s * (ww + w * 0.22), cy - lift + w * 0.1, cx + s * (ww + w * 0.1), cy - lift + w * 0.32); g.strokeStyle = "rgba(110,50,40,0.35)"; g.lineWidth = w * 0.05; g.stroke(); }
  g.restore();
}
/** the skin canvas for one expression; stubble is drawn once and cached */
let stubbleCache = null;
function stubbleLayer() {
  if (stubbleCache) return stubbleCache;
  const c = document.createElement("canvas"); c.width = TW; c.height = TH; const g = c.getContext("2d");
  // beard region: below a line from the sideburns across the cheeks, round the mouth; denser on chin and moustache
  const beardTop = pw([[0, -0.35], [0.22, -0.36], [0.42, -0.33], [0.62, -0.26], [0.85, -0.14], [1.05, 0.0], [1.25, 0.04], [1.45, -0.12], [1.6, -0.3]]);
  const R = rng(7);
  const density = (az, el) => {
    const a = Math.abs(az); if (a > 1.75) return 0;
    let d = sm(beardTop(a) + 0.02, beardTop(a) - 0.1, el) * 0.42 * sm(1.72, 1.4, a);
    d *= 1 - 0.55 * gs(a, 0.0, 0.12) * gs(el, -0.33, 0.04);              // gap under the nose
    d += 0.5 * gs(el, -0.41, 0.035) * sm(0.3, 0.12, a);                    // moustache
    d += 0.45 * gs(el, -0.72, 0.14) * sm(0.42, 0.1, a);                    // the darker chin
    d *= 1 - 0.95 * gs(el, MOUTH_EL, 0.05) * sm(0.26, 0.18, a);            // keep the lips clear
    d *= sm(-1.15, -0.95, el) + 0.3;                                       // fade down the neck
    return Math.max(0, Math.min(1, d));
  };
  // soft base tint + many short dark flecks
  for (let y = 0; y < TH; y += 6) for (let x = TW * 0.25; x < TW * 0.75; x += 6) {
    const az = (x / TW - 0.5) * 2 * Math.PI, el = (0.5 - y / TH) * Math.PI; const d = density(az, el); if (d <= 0.01) continue;
    g.fillStyle = `rgba(52,36,30,${(d * 0.32).toFixed(3)})`; g.fillRect(x, y, 6, 6);
  }
  for (let i = 0; i < 90000; i++) {
    const az = (R() - 0.5) * 2.8, el = -1.25 + R() * 1.35; const d = density(az, el); if (R() > d) continue;
    const [x, y] = tp(az, el); g.fillStyle = `rgba(28,18,15,${(0.25 + 0.35 * R()).toFixed(2)})`; g.fillRect(x, y, 1.6 + R() * 1.4, 1.6 + R() * 1.4);
  }
  stubbleCache = c; return c;
}
/** skin textures cached by mouth (lip sync swaps them per frame) */
const skinCache = new Map();
function skinTex(mouth) { const k = typeof mouth === "string" ? mouth : JSON.stringify(mouth); if (!skinCache.has(k)) skinCache.set(k, skinTexture(mouth)); return skinCache.get(k); }
function skinTexture(mouth) {
  const c = document.createElement("canvas"); c.width = TW; c.height = TH; const g = c.getContext("2d");
  g.fillStyle = ISHU.skin; g.fillRect(0, 0, TW, TH);
  // warm cheeks, a little shade under the brow and at the temples
  for (const s of [-1, 1]) { const [x, y] = tp(s * 0.62, -0.22); const r = 0.26 * PX; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, "rgba(214,110,96,0.28)"); gr.addColorStop(1, "rgba(214,110,96,0)"); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  for (const s of [-1, 1]) { const [x, y] = tp(s * 0.37, -0.06); const r = 0.12 * PX; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, "rgba(120,60,50,0.16)"); gr.addColorStop(1, "rgba(120,60,50,0)"); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
  g.drawImage(stubbleLayer(), 0, 0);
  drawMouth(g, mouth);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}

// ---------------- expressions ----------------
// brows: [inner raise, outer raise] per side (R = his right = -x), lids: upper opening 0..1, lower lift 0..1, look: [x, y]
export const EXPR = {
  neutral: { browR: [0, 0], browL: [0, 0], lid: [0.82, 0.82], lower: [0.32, 0.32], look: [0, 0], mouth: "X" },
  smile: { browR: [0.15, 0.08], browL: [0.15, 0.08], lid: [0.78, 0.78], lower: [0.78, 0.78], look: [0, 0], mouth: "smile" },
  talk: { browR: [0.3, 0.15], browL: [0.3, 0.15], lid: [0.88, 0.88], lower: [0.32, 0.32], look: [0, 0], mouth: "C" },
  think: { browR: [-0.15, -0.05], browL: [0.45, 0.6], lid: [0.6, 0.78], lower: [0.45, 0.32], look: [0.55, 0.55], mouth: "hmm" },
  surprised: { browR: [0.8, 0.6], browL: [0.8, 0.6], lid: [0.98, 0.98], lower: [0.15, 0.15], look: [0, 0], mouth: "o" },
  wink: { browR: [0.2, 0.1], browL: [-0.1, -0.1], lid: [0.92, 0.0], lower: [0.5, 0.6], look: [0, 0], mouth: "smirk" },
};

// ---------------- poses ----------------
// arm: upper arm direction and forearm direction (character space, R side mirrored by x), hand shape and palm normal
export const POSES = {
  stand: { R: { u: [0.18, -1, 0.02], f: [0.12, -1, 0.15], hand: "relaxed" }, L: { u: [0.18, -1, 0.02], f: [0.12, -1, 0.15], hand: "relaxed" }, head: [0, 0, 0], lean: 0 },
  present: { R: { u: [0.25, -1, 0.1], f: [0.08, -1, 0.3], hand: "relaxed" }, L: { u: [0.6, -0.55, 0.45], f: [0.55, 0.15, 0.9], hand: "open" }, head: [0.0, 0.12, -0.04], lean: 0.02 },
  wave: { R: { u: [0.18, -1, 0.05], f: [0.1, -1, 0.2], hand: "relaxed" }, L: { u: [0.85, -0.2, 0.1], f: [0.25, 1, 0.15], hand: "wave" }, head: [0, 0.1, 0.06], lean: 0 },
  point: { R: { u: [0.18, -1, 0.05], f: [0.1, -1, 0.2], hand: "relaxed" }, L: { u: [0.55, -0.15, 0.7], f: [0.5, 0.35, 0.85], hand: "point" }, head: [0, 0.25, 0], lean: 0.02 },
  think: { R: { u: [0.2, -0.55, 0.8], f: [-0.45, 0.9, -0.1], hand: "fist" }, L: { u: [0.15, -1, 0.15], f: [-0.55, 0.05, 0.85], hand: "relaxed" }, head: [0.1, -0.12, 0.06], lean: 0 },
  shrug: { R: { u: [0.55, -0.85, 0.15], f: [0.55, 0.2, 0.8], hand: "open" }, L: { u: [0.55, -0.85, 0.15], f: [0.55, 0.2, 0.8], hand: "open" }, head: [0, 0, 0.1], lean: 0 },
};

// ---------------- the shirt print ----------------
let printTex = null;
function shirtPrint() {
  if (printTex) return printTex;
  const S = 1024, c = document.createElement("canvas"); c.width = S; c.height = S; const g = c.getContext("2d");
  g.fillStyle = ISHU.shirt; g.fillRect(0, 0, S, S);
  const R = rng(11);
  // small pale sprigs (a nod to his teal floral shirt), tiled seamlessly
  const sprig = (x, y, a, s) => { g.save(); g.translate(x, y); g.rotate(a); g.strokeStyle = ISHU.shirtPrint; g.fillStyle = ISHU.shirtPrint; g.lineWidth = 2.2 * s; g.lineCap = "round";
    g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(4 * s, -14 * s, 0, -30 * s); g.stroke();
    for (const [t, sd] of [[0.3, -1], [0.5, 1], [0.72, -1], [0.95, 1]]) { const yy = -30 * s * t; g.beginPath(); g.moveTo(1 * s, yy); g.lineTo(sd * 9 * s, yy - 5 * s); g.stroke(); for (let k = 0; k < 5; k++) { const ang = k / 5 * Math.PI * 2; g.beginPath(); g.arc(sd * 9 * s + Math.cos(ang) * 3 * s, yy - 5 * s + Math.sin(ang) * 3 * s, 2.1 * s, 0, Math.PI * 2); g.fill(); } }
    g.restore(); };
  for (let i = 0; i < 70; i++) { const x = R() * S, y = R() * S, a = (R() - 0.5) * 1.2, s = 0.8 + R() * 0.5; for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) sprig(x + dx, y + dy, a, s); }
  printTex = new THREE.CanvasTexture(c); printTex.colorSpace = THREE.SRGBColorSpace; printTex.wrapS = printTex.wrapT = THREE.RepeatWrapping; printTex.anisotropy = 8;
  return printTex;
}

// ---------------- lofts (torso, shirt, pelvis) ----------------
/** rings: {y, w, df, db, cx?}; gap(y) -> half angle of an opening at the front (radians) */
function loft(rings, { N = 72, gap = null, uvRep = [1, 1] } = {}) {
  const R = [];
  for (let i = 0; i < rings.length - 1; i++) for (let s = 0; s < 6; s++) { const u = s / 6, e = u * u * (3 - 2 * u), a = rings[i], b = rings[i + 1]; R.push({ y: lerp(a.y, b.y, u), w: lerp(a.w, b.w, e), df: lerp(a.df, b.df, e), db: lerp(a.db, b.db, e), cx: lerp(a.cx || 0, b.cx || 0, u), cz: lerp(a.cz || 0, b.cz || 0, u) }); }
  R.push({ cx: 0, cz: 0, ...rings[rings.length - 1] });
  const pos = [], uv = [], idx = [];
  const P = (r, a) => { const c = Math.cos(a), s = Math.sin(a); const sq = Math.sign(c) * Math.pow(Math.abs(c), 0.85); return [r.cx + Math.sin(a) * r.w, r.y, r.cz + (c >= 0 ? sq * r.df : sq * r.db)]; };
  const cols = N + 1;
  R.forEach((r, i) => { for (let j = 0; j <= N; j++) { const a = -Math.PI + (2 * Math.PI * j) / N; pos.push(...P(r, a)); uv.push((j / N) * uvRep[0], (r.y / 0.3) * uvRep[1]); } });
  for (let i = 0; i < R.length - 1; i++) for (let j = 0; j < N; j++) {
    if (gap) { const a = -Math.PI + (2 * Math.PI * (j + 0.5)) / N; const gy = Math.max(gap(R[i].y), gap(R[i + 1].y)); if (Math.abs(a) < gy) continue; }
    const p = i * cols + j, q = p + 1, r = p + cols, s = r + 1; idx.push(p, r, q, q, r, s);
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
  return { geo: g, P, R };
}

// ---------------- hands ----------------
function makeHand(mat, shape, side) {
  // built pointing down -y, palm facing +z... then oriented by the caller; side: -1 right, +1 left
  const g = new THREE.Group(); const r = 0.03;
  const palm = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), mat); palm.scale.set(r * 0.95, r * 1.05, r * 0.55); palm.position.set(0, -r * 0.75, 0); g.add(palm);
  const finger = (x, len, curl, spread = 0, rr = 0.24) => {
    const base = v3(x * r, -r * 1.55, 0);
    const pts = [base]; let dir = v3(spread, -1, 0).normalize(), p = base.clone();
    for (let k = 0; k < 3; k++) { p = p.clone().addScaledVector(dir, (len * r) / 3); pts.push(p); dir.applyAxisAngle(v3(1, 0, 0), curl / 3); }
    g.add(new THREE.Mesh(sweep(curvePts(pts, 10), (t) => [r * rr * (1 - 0.15 * t), r * rr * (1 - 0.15 * t)], null, 12), mat));
    const tip = new THREE.Mesh(new THREE.SphereGeometry(r * rr * 0.85, 12, 10), mat); tip.position.copy(p); g.add(tip);
  };
  const thumb = (curl, out) => { const base = v3(side * r * 0.75, -r * 0.8, r * 0.15); const pts = [base, base.clone().add(v3(side * r * (0.35 + out * 0.3), -r * 0.45, r * (0.3 + curl * 0.3))), base.clone().add(v3(side * r * (0.4 + out * 0.4), -r * 0.95, r * (0.45 + curl * 0.45)))]; g.add(new THREE.Mesh(sweep(curvePts(pts, 10), (t) => [r * 0.27 * (1 - 0.15 * t), r * 0.27], null, 12), mat)); const tip = new THREE.Mesh(new THREE.SphereGeometry(r * 0.23, 12, 10), mat); tip.position.copy(pts[2]); g.add(tip); };
  const xs = [-0.62, -0.2, 0.2, 0.6].map((x) => x * side);
  if (shape === "open" || shape === "wave") { [1.15, 1.35, 1.3, 1.05].forEach((l, i) => finger(xs[i], l, -0.15, (i - 1.5) * 0.12 * side)); thumb(-0.2, 1); }
  else if (shape === "point") { finger(xs[0], 0.7, 2.6); finger(xs[1], 0.7, 2.6); finger(xs[2], 0.75, 2.5); finger(xs[3], 1.45, -0.05); thumb(0.8, 0.2); }
  else if (shape === "fist") { [0.75, 0.8, 0.8, 0.7].forEach((l, i) => finger(xs[i], l, 2.7)); thumb(1, 0); }
  else { [0.95, 1.1, 1.05, 0.85].forEach((l, i) => finger(xs[i], l, 0.9 + i * 0.05)); thumb(0.4, 0.2); }
  return g;
}

// ---------------- eyes ----------------
let eyeTex = null;
function eyeTexture() {
  if (eyeTex) return eyeTex;
  const S = 512, c = document.createElement("canvas"); c.width = S; c.height = S; const g = c.getContext("2d");
  g.fillStyle = "#F7F2EC"; g.fillRect(0, 0, S, S);
  // equirect: the front (+z) sits at u = 0.5, v = 0.5 for a SphereGeometry rotated so its +z is the iris
  const cx = S / 2, cy = S / 2, R = S * 0.155;
  const gr = g.createRadialGradient(cx, cy, R * 0.2, cx, cy, R); gr.addColorStop(0, "#7A4A28"); gr.addColorStop(0.55, ISHU.iris); gr.addColorStop(0.92, "#2A170E"); gr.addColorStop(1, "#1A0E08");
  g.fillStyle = gr; g.beginPath(); g.ellipse(cx, cy, R * 0.5, R, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = "#0A0605"; g.beginPath(); g.ellipse(cx, cy, R * 0.24, R * 0.48, 0, 0, Math.PI * 2); g.fill();
  eyeTex = new THREE.CanvasTexture(c); eyeTex.colorSpace = THREE.SRGBColorSpace; return eyeTex;
}

// ---------------- the whole figure ----------------
/** pose: a name from POSES or a pose object (the kit blends two poses for transitions); returns setMouth(m) for lip sync */
export function makeIshu(env, { pose = "stand", expr = "neutral", mouth = null, look = null, blink = false } = {}) {
  const P = typeof pose === "string" ? (POSES[pose] || POSES.stand) : pose, E = { ...(EXPR[expr] || EXPR.neutral) };
  let skinMat = null;
  if (look) E.look = look;
  const root = new THREE.Group();
  const phys = (o) => new THREE.MeshPhysicalMaterial({ envMap: env, ...o });
  const MAT = {
    skinBody: phys({ color: ISHU.skin, roughness: 0.55, sheen: 0.5, sheenColor: new THREE.Color("#FFB596"), sheenRoughness: 0.5, clearcoat: 0.08, clearcoatRoughness: 0.6, envMapIntensity: 0.4 }),
    hair: phys({ color: ISHU.hair, roughness: 0.56, sheen: 0.45, sheenRoughness: 0.5, sheenColor: new THREE.Color("#6A5560"), clearcoat: 0.1, clearcoatRoughness: 0.5, envMapIntensity: 0.5 }),
    brow: phys({ color: ISHU.brow, roughness: 0.6, envMapIntensity: 0.3 }),
    shirt: phys({ map: shirtPrint(), roughness: 0.78, sheen: 1, sheenRoughness: 0.5, sheenColor: new THREE.Color("#7FD6C2"), envMapIntensity: 0.5, side: THREE.DoubleSide }),
    jeans: phys({ color: ISHU.jeans, roughness: 0.85, sheen: 0.8, sheenRoughness: 0.6, sheenColor: new THREE.Color("#5B6385"), envMapIntensity: 0.45 }),
    shoe: phys({ color: ISHU.shoe, roughness: 0.5, clearcoat: 0.25, envMapIntensity: 0.6 }),
    sole: phys({ color: ISHU.sole, roughness: 0.7, envMapIntensity: 0.4 }),
    accent: phys({ color: ISHU.accent, roughness: 0.5, envMapIntensity: 0.5 }),
    silver: phys({ color: ISHU.silver, metalness: 1, roughness: 0.22, envMapIntensity: 1.3 }),
    watch: phys({ color: ISHU.watch, roughness: 0.35, clearcoat: 0.6, envMapIntensity: 0.6 }),
    eye: phys({ map: eyeTexture(), roughness: 0.15, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 0.9 }),
    lash: phys({ color: "#120B09", roughness: 0.5, envMapIntensity: 0.2 }),
    mouthIn: phys({ color: "#4A2020", roughness: 0.6 }),
  };
  const add = (m, parent = root) => { parent.add(m); return m; };

  // ---- legs and shoes ----
  const hipY = 0.355, ankleY = 0.055;
  for (const s of [-1, 1]) {
    const hip = v3(s * 0.052, hipY, 0), knee = v3(s * 0.056, 0.2, 0.012), ankle = v3(s * 0.058, ankleY + 0.02, 0);
    add(new THREE.Mesh(sweep(curvePts([hip, knee, ankle], 16), (t) => { const r = lerp(0.053, 0.045, t) * (1 + 0.04 * Math.sin(t * Math.PI)); return [r, r * 1.02]; }, null, 24), MAT.jeans));
    const hem = new THREE.Mesh(new THREE.CylinderGeometry(0.049, 0.05, 0.022, 28), MAT.jeans); hem.position.set(s * 0.058, ankleY + 0.025, 0); add(hem);
    // sneaker
    const sg = new THREE.SphereGeometry(1, 40, 24); const p = sg.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const toe = sm(0.2, 1, z); p.setXYZ(i, x * 0.05 * (1 - 0.12 * toe), Math.max(0, y) * 0.052 * (1 - 0.35 * toe) + (y < 0 ? y * 0.004 : 0), z * 0.078); }
    sg.computeVertexNormals();
    const shoe = new THREE.Mesh(sg, MAT.shoe); shoe.position.set(s * 0.06, 0.016, 0.025); add(shoe);
    const sole = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 40), MAT.sole); sole.scale.set(0.053, 0.018, 0.081); sole.position.set(s * 0.06, 0.009, 0.025); add(sole);
    const tab = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), MAT.accent); tab.scale.set(0.022, 0.024, 0.012); tab.position.set(s * 0.06, 0.05, -0.05); add(tab);
  }

  // ---- torso: skin underneath (shows in the open collar), shirt over it ----
  const lean = P.lean || 0;
  const ring = (y, w, df, db, cz = 0) => ({ y, w, df, db: db ?? df, cx: Math.sin(lean) * (y - hipY), cz: cz + Math.sin(lean * 0.6) * (y - hipY) * 0.3 });
  const shY = 0.655;
  add(new THREE.Mesh(loft([ring(hipY - 0.06, 0.088, 0.064), ring(hipY + 0.02, 0.092, 0.066), ring(hipY + 0.05, 0.09, 0.064)]).geo, MAT.jeans));
  add(new THREE.Mesh(loft([ring(0.5, 0.098, 0.068), ring(0.6, 0.112, 0.072), ring(shY - 0.01, 0.1, 0.065), ring(shY + 0.03, 0.045, 0.042)]).geo, MAT.skinBody));
  const shirtRings = [ring(hipY - 0.05, 0.108, 0.078, 0.074), ring(hipY + 0.04, 0.106, 0.076), ring(0.48, 0.108, 0.078), ring(0.58, 0.12, 0.08), ring(shY - 0.022, 0.125, 0.074, 0.07), ring(shY + 0.004, 0.11, 0.062), ring(shY + 0.018, 0.07, 0.05), ring(shY + 0.026, 0.05, 0.046)];
  const vBottom = 0.535; // the open collar reaches down to here
  const gap = (y) => y < vBottom ? 0 : 0.06 + 0.42 * sm(vBottom, shY + 0.01, y);
  const shirt = loft(shirtRings, { gap, uvRep: [3, 2.5] });
  add(new THREE.Mesh(shirt.geo, MAT.shirt));
  // hem: a slightly flared band
  const hemR = { ...shirtRings[0], y: hipY - 0.05 };
  add(new THREE.Mesh(loft([{ ...hemR, y: hipY - 0.058, w: hemR.w * 1.03, df: hemR.df * 1.04, db: hemR.db * 1.04 }, { ...hemR, y: hipY - 0.04, w: hemR.w * 1.025, df: hemR.df * 1.035, db: hemR.db * 1.035 }]).geo, MAT.shirt));
  // buttons below the collar opening
  for (const y of [0.38, 0.44, 0.5]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.003, 16), phys({ color: "#EDE6D6", roughness: 0.4 })); const p = shirt.P(ring(y, 0.108, 0.078), 0); b.position.set(p[0], p[1], p[2] + 0.002); b.rotation.x = Math.PI / 2; add(b); }
  // the camp collar: two lapels folded flat over the chest along the opening, and the band round the back of the neck
  for (const s of [-1, 1]) {
    const edge = [];
    for (let k = 0; k <= 10; k++) { const y = lerp(vBottom + 0.005, shY + 0.012, k / 10); const a = s * (gap(y) + 0.005); const rr = shirtRings.findIndex((r) => r.y > y); const r0 = shirtRings[Math.max(0, rr - 1)], r1 = shirtRings[Math.max(0, rr)]; const u = (y - r0.y) / Math.max(1e-4, r1.y - r0.y); const R = { y, w: lerp(r0.w, r1.w, u), df: lerp(r0.df, r1.df, u), db: lerp(r0.db, r1.db, u), cx: lerp(r0.cx, r1.cx, u), cz: lerp(r0.cz, r1.cz, u) }; edge.push({ p: v3(...shirt.P(R, a)), R, a }); }
    // lapel: from each edge point outward along the surface by a width that peaks near the top (the notch)
    const pos = [], idx = [];
    edge.forEach(({ R, a }, k) => { const t = k / 10; const wA = 0.05 + 0.32 * sm(0.0, 0.75, t) - 0.18 * sm(0.85, 1, t); const lift = 0.006 + 0.004 * t; for (const da of [0, wA]) { const q = shirt.P({ ...R, w: R.w + lift, df: R.df + lift, db: R.db + lift }, a + s * da); pos.push(...q); } });
    for (let k = 0; k < 10; k++) { const a = k * 2, b = a + 2; s > 0 ? idx.push(a, a + 1, b, b, a + 1, b + 1) : idx.push(a, b, a + 1, b, b + 1, a + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    add(new THREE.Mesh(g, MAT.shirt));
    // lapel edge roll
    add(new THREE.Mesh(sweep(edge.map((e) => e.p.clone().add(v3(0, 0, 0.002))), () => [0.004, 0.004], null, 8), MAT.shirt));
  }
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.058, 0.03, 40, 1, true, Math.PI * 0.62, Math.PI * 0.76), MAT.shirt); band.position.set(Math.sin(lean) * (shY - hipY), shY + 0.02, -0.004); band.scale.z = 0.95; add(band);

  // ---- neck, chain ----
  const neckTop = v3(Math.sin(lean) * (HEADY - hipY) * 0.9, HEADY - HY * 0.6, -0.012);
  add(capsule(v3(Math.sin(lean) * (shY - hipY), shY - 0.01, -0.006), neckTop, 0.048, 0.045, MAT.skinBody));
  { const pts = []; for (let k = 0; k <= 48; k++) { const a = -Math.PI + (2 * Math.PI * k) / 48; const dip = Math.pow(Math.max(0, Math.cos(a)), 2.2); pts.push(v3(Math.sin(a) * (0.05 + 0.006 * dip) + Math.sin(lean) * (shY - hipY), shY + 0.012 - 0.06 * dip, Math.cos(a) * (Math.cos(a) > 0 ? 0.05 + 0.017 * dip : 0.046) - 0.004)); }
    add(new THREE.Mesh(sweep(pts, () => [0.0018, 0.0018], null, 8), MAT.silver)); }

  // ---- arms with short sleeves ----
  for (const s of [-1, 1]) {
    const A = P[s < 0 ? "R" : "L"];
    const sh = v3(s * 0.112 + Math.sin(lean) * (shY - hipY), shY - 0.032, -0.004);
    const U = v3(s * A.u[0], A.u[1], A.u[2]).normalize(), F = v3(s * A.f[0], A.f[1], A.f[2]).normalize();
    const el = sh.clone().addScaledVector(U, 0.135), wr = el.clone().addScaledVector(F, 0.118);
    add(capsule(sh, el, 0.036, 0.031, MAT.skinBody));
    add(capsule(el, wr, 0.031, 0.026, MAT.skinBody));
    // sleeve: a wide short tube from the shoulder to 60 % of the upper arm
    const se = sh.clone().addScaledVector(U, 0.085);
    { const pts = curvePts([sh.clone().add(v3(-s * 0.03, 0.012, 0)), sh.clone().addScaledVector(U, 0.035), se], 10); add(new THREE.Mesh(sweep(pts, (t) => { const r = lerp(0.054, 0.047, t); return [r, r * 0.96]; }, null, 28), MAT.shirt)); const cap = new THREE.Mesh(new THREE.SphereGeometry(0.054, 28, 20), MAT.shirt); cap.position.copy(pts[0]); add(cap); }
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.005, 10, 36), MAT.shirt); cuff.position.copy(se); cuff.quaternion.setFromUnitVectors(v3(0, 0, 1), U); add(cuff);
    // wrist accessories: kada on the right, watch on the left
    const wq = new THREE.Quaternion().setFromUnitVectors(v3(0, 0, 1), F);
    if (s < 0) { const k = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.0042, 14, 48), MAT.silver); k.position.copy(wr).addScaledVector(F, -0.014); k.quaternion.copy(wq); add(k); }
    else { const strap = new THREE.Mesh(new THREE.TorusGeometry(0.0285, 0.0055, 10, 40), MAT.watch); strap.scale.z = 1.6; strap.position.copy(wr).addScaledVector(F, -0.016); strap.quaternion.copy(wq); add(strap);
      const face = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.007, 28), MAT.watch); const out = new THREE.Vector3().crossVectors(F, v3(0, 0, 1)).normalize(); if (out.lengthSq() < 0.01) out.set(1, 0, 0); if (out.x < 0) out.negate(); face.position.copy(wr).addScaledVector(F, -0.016).addScaledVector(out, 0.03); face.quaternion.setFromUnitVectors(v3(0, 1, 0), out); add(face); }
    // hand: oriented so its -y runs along the forearm; palm faces the body unless the pose opens it
    const hand = makeHand(MAT.skinBody, A.hand, s);
    const down = F.clone();
    const palmOut = A.hand === "open" || A.hand === "wave" ? v3(0, 0, 1) : v3(-s, 0, 0.35).normalize();
    const yA = down.clone().negate(), zA = palmOut.clone().sub(yA.clone().multiplyScalar(palmOut.dot(yA))).normalize(), xA = new THREE.Vector3().crossVectors(yA, zA);
    hand.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(xA, yA, zA)); hand.position.copy(wr).addScaledVector(F, -0.004); add(hand);
  }

  // ---- head ----
  const headPivot = new THREE.Group(); headPivot.position.copy(neckTop); add(headPivot);
  const head = new THREE.Group(); head.position.set(0, HEADY - neckTop.y + 0.01, 0.012); head.scale.setScalar(1.07); headPivot.add(head);
  headPivot.rotation.set(P.head[0], P.head[1], P.head[2], "YXZ");
  // skull with the skin texture (u, v = az, el so the face paint lines up with facePoint)
  {
    // turning three's sphere by -90 degrees puts its uv seam at the back and makes its own uv equal (az, el)
    const g = new THREE.SphereGeometry(1, 160, 110); g.rotateY(-Math.PI / 2); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const d = v3(p.getX(i), p.getY(i), p.getZ(i)).normalize(); const q = headPoint(d); p.setXYZ(i, q.x, q.y, q.z); }
    g.computeVertexNormals();
    skinMat = phys({ map: skinTex(mouth || E.mouth), roughness: 0.52, sheen: 0.5, sheenColor: new THREE.Color("#FFB596"), sheenRoughness: 0.5, clearcoat: 0.08, clearcoatRoughness: 0.6, envMapIntensity: 0.4 });
    head.add(new THREE.Mesh(g, skinMat));
  }
  // ears
  for (const s of [-1, 1]) {
    const e = facePoint(s * 1.5, 0.02, -0.004);
    const ear = new THREE.Group(); ear.position.copy(e); ear.rotation.set(0, s * 0.35, s * -0.08);
    const outer = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), MAT.skinBody); outer.scale.set(0.012, 0.032, 0.022); ear.add(outer);
    const inner = new THREE.Mesh(new THREE.TorusGeometry(0.014, 0.004, 10, 28, Math.PI * 1.4), MAT.skinBody); inner.rotation.set(0, s * Math.PI / 2, Math.PI * 0.35); inner.scale.set(1, 1.6, 1); inner.position.x = s * 0.006; ear.add(inner);
    head.add(ear);
  }
  // nose: bridge, round tip, wings, nostrils
  {
    const top = facePoint(0, 0.1, -0.003), mid = facePoint(0, -0.06, 0.006), tip = facePoint(0, -0.2, 0.013);
    head.add(new THREE.Mesh(sweep(curvePts([top, mid, tip], 12), (t) => { const r = lerp(0.006, 0.0105, t); return [r, r * 0.85]; }, null, 16), MAT.skinBody));
    const tipM = new THREE.Mesh(new THREE.SphereGeometry(0.0125, 32, 22), MAT.skinBody); tipM.position.copy(tip).add(v3(0, -0.002, -0.002)); tipM.scale.set(1.28, 0.88, 0.82); head.add(tipM);
    for (const s of [-1, 1]) {
      const n = new THREE.Mesh(new THREE.SphereGeometry(0.0036, 12, 10), MAT.mouthIn); n.position.copy(facePoint(s * 0.05, -0.252, 0.009)); n.scale.set(1.3, 0.5, 1); head.add(n); }
  }
  // eyes: glossy eyeballs, skin lids with a dark lash line, so blinks and squints are real geometry
  const RE = 0.0205;
  for (const s of [-1, 1]) {
    const k = s < 0 ? 0 : 1; // R = index 0
    const c = facePoint(s * 0.36, 0.04, -RE * 0.62);
    const eye = new THREE.Group(); eye.position.copy(c); eye.rotation.y = s * 0.12; head.add(eye);
    const ball = new THREE.Mesh(new THREE.SphereGeometry(RE, 40, 30), MAT.eye);
    ball.rotation.set(-E.look[1] * 0.35, -Math.PI / 2 + E.look[0] * 0.4, 0); // three's sphere uv centre faces -x; turn it to +z
    eye.add(ball);
    // upper lid: a cap that closes downward; tilt so the outer corner sits a little lower (almond, slightly hooded)
    const open = blink ? 0 : E.lid[k];
    const T = lerp(Math.PI * 0.98, Math.PI * 0.2, Math.min(1.08, open)); // cap covers 0..T from the top
    const lid = new THREE.Group(); lid.rotation.set(-0.18, 0, -s * 0.03); eye.add(lid);
    lid.add(new THREE.Mesh(new THREE.SphereGeometry(RE * 1.035, 40, 20, Math.PI * 0.02, Math.PI * 0.96, 0, T), MAT.skinBody));
    if (open < 0.08) { // closed: a curved lash line on a flush lid
      const pts = []; for (let k = 0; k <= 14; k++) { const az = lerp(-0.8, 0.8, k / 14), el = 0.28 * (1 - (az / 0.8) ** 2) - 0.08; pts.push(v3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el)).multiplyScalar(RE * 1.05)); }
      eye.add(new THREE.Mesh(sweep(pts, (t) => { const r = RE * 0.085 * (0.5 + 0.5 * Math.sin(Math.PI * t)); return [r, r]; }, null, 8), MAT.lash));
    }
    // lash line along the lid edge (front half)
    const lr = RE * 1.045 * Math.sin(T), ly = RE * 1.045 * Math.cos(T);
    const lash = new THREE.Mesh(new THREE.TorusGeometry(lr, RE * 0.075, 8, 40, Math.PI), MAT.lash); lash.rotation.x = Math.PI / 2; lash.position.y = ly; lid.add(lash);
    // lower lid: rises with a smile
    const low = E.lower[k];
    const B = lerp(Math.PI * 0.76, Math.PI * 0.5, low);
    const lower = new THREE.Mesh(new THREE.SphereGeometry(RE * 1.03, 40, 12, Math.PI * 0.05, Math.PI * 0.9, B, Math.PI - B), MAT.skinBody); lower.rotation.x = 0.4; eye.add(lower);
  }
  // brows: thick, nearly straight, tapering outward; raise per expression
  for (const s of [-1, 1]) {
    const br = s < 0 ? E.browR : E.browL;
    const pts = [], ups = [];
    for (let k = 0; k <= 10; k++) { const u = k / 10; const az = s * lerp(0.13, 0.62, u); const el = 0.205 + lerp(br[0], br[1], u) * 0.09 + 0.035 * Math.sin(u * Math.PI * 0.85) - 0.03 * u * u; const d = dirAE(az, el); pts.push(headPoint(d).addScaledVector(headNormal(d), 0.006)); ups.push(headNormal(d)); }
    head.add(new THREE.Mesh(sweep(pts, (t) => [lerp(0.0088, 0.0048, t) * (1 - 0.35 * Math.pow(t, 3)) * (t < 0.08 ? 0.75 + 3 * t : 1), 0.0035], ups, 14), MAT.brow));
  }
  // hair
  head.add(makeHair(MAT));
  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  const setMouth = (m) => { const t = skinTex(m || E.mouth); if (skinMat.map !== t) { skinMat.map = t; skinMat.needsUpdate = true; } };
  return { root, head, headPivot, setMouth };
}

// ---------------- hair: a scalp cap plus swept clumps ----------------
function makeHair(MAT) {
  const g = new THREE.Group();
  // scalp cap: the head surface pushed out inside the hair region, pulled under the skin outside it (soft edge)
  {
    const geo = new THREE.SphereGeometry(1, 140, 100); const p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const d = v3(p.getX(i), p.getY(i), p.getZ(i)).normalize(); const az = Math.atan2(d.x, d.z), el = Math.asin(d.y), a = Math.abs(az);
      const hl = hairlineEl(a);
      const inside = sm(hl - 0.02, hl + 0.05, el);
      const top = sm(0.2, 1.2, el), sides = a > 1.0 && a < 2.2 ? 1 : 0;
      const lift = lerp(-0.006, 0.006 + 0.026 * top * (1 - 0.5 * sides) + 0.004 * (a > 2.2 ? 1 : 0), inside);
      const q = headPoint(d).addScaledVector(headNormal(d), lift); p.setXYZ(i, q.x, q.y, q.z);
    }
    geo.computeVertexNormals(); g.add(new THREE.Mesh(geo, MAT.hair));
  }
  // clumps: big soft locks. Top locks start on the part (his right) and sweep forward and across to his left,
  // the front ones draping over the forehead; the sides and back get short flat locks for texture.
  const R = rng(1993);
  const mats = [MAT.hair, MAT.hair.clone(), MAT.hair.clone()]; mats[1].color = new THREE.Color("#21160F"); mats[2].color = new THREE.Color("#2C1F17");
  const tang = (d, v) => v.sub(d.clone().multiplyScalar(v.dot(d))).normalize();
  const grow = (d0, { len, flowFn, lift, w0, flat = 0.38, stopFront = 0.32, steps = 16 }) => {
    const pts = [], ups = []; const d = d0.clone().normalize();
    for (let k = 0; k <= steps; k++) {
      const t = k / steps; const n = headNormal(d);
      pts.push(headPoint(d).addScaledVector(n, lift(t, d))); ups.push(n);
      const az = Math.atan2(d.x, d.z), el = Math.asin(d.y);
      const stop = d.z > 0.45 ? stopFront : hairlineEl(Math.abs(az)) + 0.03;
      if (el < stop && k > 4) break;
      d.addScaledVector(flowFn(d), len / steps).normalize();
    }
    if (pts.length < 5) return;
    const geo = sweep(pts, (t) => { const w = w0 * (t < 0.12 ? 0.55 + 3.75 * t : 1) * (1 - 0.78 * Math.pow(t, 2.2)); return [w, w * flat]; }, ups, 12);
    g.add(new THREE.Mesh(geo, mats[Math.floor(R() * 3)]));
  };
  const topFlow = (d) => tang(d, v3(1.25, 0.0, 0.95).add(v3(0, -0.9 * sm(0.45, 0.85, d.z), 0)));
  const topLift = (t, d) => (lerp(0.017, 0.007, Math.pow(t, 1.3)) + 0.012 * Math.sin(Math.PI * Math.min(1, t * 1.25)) * (1 - 0.7 * sm(0.5, 0.9, d.z))) * (1 - 0.35 * sm(0.0, -0.8, d.z));
  // seeds along the part line (from the front hairline back over the crown), in two rows
  for (let row = 0; row < 2; row++) for (let i = 0; i < 10; i++) {
    const u = i / 9; // 0 = front, 1 = crown
    const el = lerp(0.66, 1.25, u) + row * 0.08; const az = lerp(-0.42, -2.3, u * u) + row * 0.22;
    const d0 = el > 1.5 ? v3(0, 1, 0) : dirAE(az, el);
    grow(d0, { len: lerp(1.25, 1.55, u) + R() * 0.2, flowFn: topFlow, lift: topLift, w0: 0.038 + R() * 0.01, flat: 0.45 });
  }
  // the fringe: locks from the front of the top that fall across the forehead to his left
  for (let i = 0; i < 9; i++) {
    const d0 = dirAE(-0.35 + i * 0.12, 0.78 + R() * 0.1);
    // diagonal like his: short near the part, longest over his left brow
    grow(d0, { len: 0.65 + i * 0.05 + R() * 0.15, flowFn: (d) => tang(d, v3(1.2, -0.85, 0.4)), lift: (t) => lerp(0.02, 0.006, t) + 0.006 * Math.sin(Math.PI * t), w0: 0.024 + R() * 0.008, stopFront: lerp(0.5, 0.22, i / 8) + R() * 0.03 });
  }
  // part side (his right): combed back and down, close to the head
  for (let i = 0; i < 6; i++) { const d0 = dirAE(-0.75 - i * 0.26, 0.6 - i * 0.02); grow(d0, { len: 0.45 + R() * 0.15, flowFn: (d) => tang(d, v3(-0.4, -0.8, -0.5)), lift: (t) => lerp(0.012, 0.004, t), w0: 0.026 + R() * 0.006, flat: 0.28 }); }
  // his left side and the back: short flat locks
  for (let i = 0; i < 18; i++) { const az = lerp(0.9, 2.9, i / 25) * (i % 2 ? 1 : -1) * (i < 6 && i % 2 === 0 ? 1.0 : 1); const d0 = dirAE(az, lerp(0.5, 0.15, Math.min(1, Math.abs(az) / 3)) + R() * 0.15);
    grow(d0, { len: 0.4 + R() * 0.2, flowFn: (d) => tang(d, v3(0.15 * Math.sign(d.x), -1, -0.25)), lift: (t) => lerp(0.012, 0.004, t), w0: 0.026 + R() * 0.006, flat: 0.28 }); }
  return g;
}
