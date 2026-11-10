// IV-AI Brahmand, Reel 1 v9 ("IV-AI's log", draft 5 script): You time travel every day.
// Kit timeline: setup(kit, {voices, mouth}) and frame(kit, S, t). Shots follow production/PRODUCTION-PLAN.md (Reel 1)
// and the frame-0 rule (bible v2: frame 0 = the cover, IV-AI is our own layer with "LOG 001" on its screen).
// Paid clips used: d1 (IV-AI beside a GPS satellite, Gate 5 take 2); free clips reused: c06-phone, c05-lab.
// Timings come from work/voices.json (estimated until the voice exists; tools/est_voices.py swaps in the real take).
// v9c (T9b, 10 Nov): no burned-in captions (work/captions.srt instead), the telemetry LOG plate, real voice cues.
// v9b motion pass (T9, 9 Nov): every pill/chip tag is replaced by ./fx.mjs (kinetic type, rolling counters, leader-line
// callouts, the LOG readout, designed cuts). Cues are keyed to words with S.at(word, from) = the first time that word
// is spoken at or after `from` (the shot's start), so a new voice take re-times everything. The v9a file is kept as
// reel1-v9a-before-motion.js.txt.
import { C, ease, clamp01, richText, pill } from "/templates/brahmand-kit/kit/core.js";
import { clock, earth } from "/templates/brahmand-kit/kit/props.js";
import * as fx from "/templates/brahmand-kit/kit/fx.mjs"; // the shared kit copy (./fx.mjs is kept identical)

const ART = "/productions/brahmand/style-frame/assets/art";
const loadImg = (src) => new Promise((r, e) => { const i = new Image(); i.onload = () => r(i); i.onerror = e; i.src = src; });
const norm = (s) => s.replace(/[,.:?!]/g, "").toLowerCase();

// how each shot is entered (the cut INTO that shot): whip, zoom (through), rise, sweep (light), none (continuous)
const CUT = { intro: "rise", gps: "zoom", rays: "sweep", circles: "zoom", jitter: "none", einstein: "whip", gravity: "sweep", speed: "whip", net: "none", km: "zoom", lab: "whip", navic: "sweep", lamps: "zoom", lost: "sweep", future: "rise", tease: "none" };

export async function setup(kit, { voices, mouth }) {
  const S = { ...voices, mouth: mouth.ivai || [] };
  S.earth = await earth(kit.envs.space, "/templates/brahmand-kit/assets/textures"); kit.scene.add(S.earth); kit.props.earth = S.earth;
  S.big = clock(kit.envs.space, { r: 0.8 }); kit.scene.add(S.big); kit.props.big = S.big;
  S.ground = clock(kit.envs.space, { r: 0.8 }); kit.scene.add(S.ground); kit.props.ground = S.ground;
  S.grain = await loadImg(`${ART}/grain.png`);
  const L = voices.lines; const order = Object.keys(L).map(Number).sort((a, b) => a - b);
  const NAME = { 1: "hook", 2: "intro", 3: "gps", 4: "rays", 5: "circles", 6: "jitter", 7: "einstein", 8: "gravity", 9: "speed", 10: "net", 11: "km", 13: "lab", 14: "navic", 15: "lamps", 16: "lost", 17: "future", 18: "tease" };
  S.secs = order.map((n, i) => ({ n, name: NAME[n], t0: i === 0 ? 0 : L[n] - 0.1, t1: i + 1 < order.length ? L[order[i + 1]] - 0.1 : voices.total }));
  S.secs.forEach((s, i) => { s.next = S.secs[i + 1] || null; s.prev = S.secs[i - 1] || null; });
  S.cuts = S.secs.slice(1).filter((s) => CUT[s.name] !== "none").map((s) => ({ at: s.t0, type: CUT[s.name], dir: s.name === "speed" || s.name === "einstein" ? -1 : 1 }));
  S.end = voices.words[voices.words.length - 1].end; S.cache = new Map();
  S.w = (word, nth = 0) => { const xs = voices.words.filter((x) => norm(x.w) === norm(word)); return (xs[nth] || xs[0] || { at: 0 }).at; };
  /** the first time `word` is spoken at or after `from` (robust to re-timing: no nth counting) */
  S.at = (word, from = 0) => { const x = voices.words.find((x) => x.at >= from - 0.05 && norm(x.w) === norm(word)); return x ? x.at : S.w(word); };
  return S;
}

// ---------- clips (frames extracted at 24 fps into work/clips/<name>/) ----------
const CLIPDIR = new URL("./work/clips/", import.meta.url).pathname;
const CLIP = { hook: ["phone", 0], gps: ["d1", 0], km: ["phone", 60], lab: ["lab", 0] }; // [clip, first frame]
const NF = { phone: 160, lab: 160, d1: 126 };
const sec = (S, t) => S.secs.find((s) => t >= s.t0 && t < s.t1) || S.secs[S.secs.length - 1];
function clipFrame(S, t) {
  const s = sec(S, t), c = CLIP[s.name]; if (!c) return null;
  const n = NF[c[0]], avail = n - c[1], len = Math.max(0.01, s.t1 - s.t0), rate = Math.min(1, (avail / 24) / len);
  return [c[0], Math.min(n, c[1] + Math.max(1, Math.floor((t - s.t0) * rate * 24) + 1))];
}
function clipSrc(S, t) { const f = clipFrame(S, t); return f && `${CLIPDIR}${f[0]}/f${String(f[1]).padStart(5, "0")}.jpg`; }
export async function prepare(kit, S, t) {
  const src = clipSrc(S, t); if (!src || S.cache.has(src)) return;
  if (S.cache.size > 8) S.cache.delete(S.cache.keys().next().value);
  S.cache.set(src, await loadImg(src));
}
function clipShot(kit, S, t, zoom = 1) {
  const img = S.cache.get(clipSrc(S, t)); if (!img) return false;
  const g = kit.g, W = kit.w, H = kit.h; const s = Math.max(W / img.width, H / img.height) * zoom;
  g.drawImage(img, (W - img.width * s) / 2, (H - img.height * s) / 2, img.width * s, img.height * s); return true;
}
/** the GPS satellite's body in clip d1 (measured on frames 1, 63, 126; 540 x 960 clip pixels), mapped through clipShot's zoom */
function gpsSat(kit, S, t, zoom) {
  const f = clipFrame(S, t)[1], K = [[1, 160, 265], [63, 213, 240], [126, 232, 225]];
  const i = f < 63 ? 0 : 1, k = clamp01((f - K[i][0]) / (K[i + 1][0] - K[i][0]));
  const x = K[i][1] + (K[i + 1][1] - K[i][1]) * k, y = K[i][2] + (K[i + 1][2] - K[i][2]) * k;
  return [(270 + (x - 270) * zoom) * kit.U, (480 + (y - 480) * zoom) * kit.U];
}

// ---------- IV-AI ----------
function blink(t, seed) { let s = seed * 1.7, at = 0.8 + (seed % 1) * 1.5; while (at < t + 1) { if (t >= at && t < at + 0.13) return true; s = (s * 9301 + 49297) % 233280; at += 2.6 + (s / 233280) * 1.8; } return false; }
function ivaiFace(S, t, extra = {}) {
  const m = S.mouth[Math.floor(t * 30)] || "X"; const talking = t < S.end && m !== "X";
  return { eyes: blink(t, 7.1) ? "closed" : extra.eyes || "oval", brows: extra.brows, mouth: talking ? m : extra.rest || "X", look: extra.look || (talking ? [0, 0] : [0.4, 0.1]) };
}
/** IV-AI (Ishan's render, live face). log: show "LOG 001" on its screen instead of the face (frame-0 rule). */
function drawIvai(kit, S, t, x, y, size, extra = {}) {
  const g = kit.g, U = kit.U; const cv = kit.ivaiCanvas(ivaiFace(S, t, extra), t);
  g.save(); g.translate(x, y + Math.sin(t * 1.7) * 6 * U); g.rotate(0.04 * Math.sin(t * 1.1) + (extra.rot || 0));
  const glow = g.createRadialGradient(0, 0, 0, 0, 0, size * 0.6); glow.addColorStop(0, "rgba(255,190,110,0.16)"); glow.addColorStop(1, "rgba(255,190,110,0)");
  g.fillStyle = glow; g.fillRect(-size, -size, size * 2, size * 2);
  g.drawImage(cv, -size / 2, -size / 2, size, size);
  if (extra.log) { // the screen dome sits at (690, 632) of the 1254 px render
    const sx = (690 / 1254 - 0.5) * size, sy = (632 / 1254 - 0.5) * size, r = size * 0.108;
    g.save(); g.translate(sx, sy); g.rotate(-0.1); g.fillStyle = "rgba(4,8,20,0.96)"; g.beginPath(); g.ellipse(0, 0, r, r * 1.05, 0, 0, Math.PI * 2); g.fill();
    g.letterSpacing = "0px"; g.fillStyle = C.cyan; g.shadowColor = C.cyan; g.shadowBlur = r * 0.4; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = `800 ${r * 0.42}px Mukta`; g.fillText("LOG", 0, -r * 0.36); g.font = `800 ${r * 0.78}px Anek`; g.fillText(extra.log, 0, r * 0.26); g.restore();
  }
  g.restore();
}
/**
 * IV-AI's moves: A -> B ([x, y, size]) as a spring (entries: one damped overshoot, allowed on the character only)
 * or a glide (ease-in-out, for travel on screen). Returns [x, y, size, rot]; rot leans into the travel (secondary motion).
 */
function move(kit, t, t0, A, B, { kind = "spring", dur = 0.7, omega = 8, zeta = 0.55, lean = 0.05 } = {}) {
  const P = (tt) => (kind === "spring" ? fx.spring(tt - t0, omega, zeta) : fx.inOutCubic(fx.prog(tt, t0, dur)));
  const p = P(t), v = (p - P(t - 1 / 48)) * 48; const L = (i) => A[i] + (B[i] - A[i]) * p;
  const rot = Math.max(-0.2, Math.min(0.2, (lean * v * (B[0] - A[0])) / kit.w));
  return [L(0), L(1), L(2), rot];
}

// ---------- looks ----------
function grainVignette(kit, S, t, vig = 0.55) {
  const g = kit.g, W = kit.w, H = kit.h;
  const v = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.78); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, `rgba(0,0,0,${vig})`); g.fillStyle = v; g.fillRect(-W * 0.1, -H * 0.1, W * 1.2, H * 1.2);
  const k = Math.floor(t * 15); g.save(); g.globalAlpha = 0.07; g.globalCompositeOperation = "overlay";
  const ox = (k * 137) % 512, oy = (k * 251) % 512; for (let x = -ox; x < W; x += 512) for (let y = -oy; y < H; y += 512) g.drawImage(S.grain, x, y); g.restore();
}
// no burned-in captions (Ishan, 10 Nov): closed captions ship as work/captions.srt; muted viewers follow the English on-screen lines.
/** the hook card: big English words in the cover style, one Marigold phrase. Frame 0 = exactly the v9 cover; it leaves
 *  at 2.6 s by sinking into its own line masks (no fade-only exit). */
function hookCard(kit, t) {
  const g = kit.g, U = kit.U, W = kit.w; const a = t < 2.6 ? 1 : 1 - fx.outQuart(fx.prog(t, 2.6, 0.55)); if (a <= 0) return;
  g.save(); g.globalAlpha = a; const gr = g.createLinearGradient(0, 470 * U, 0, 820 * U); gr.addColorStop(0, "rgba(6,9,21,0)"); gr.addColorStop(0.34, "rgba(6,9,21,0.74)"); gr.addColorStop(0.62, "rgba(6,9,21,0.8)"); gr.addColorStop(1, "rgba(6,9,21,0)"); // fades out below too (no edge once captions are gone)
  g.fillStyle = gr; g.fillRect(-W * 0.1, 470 * U, W * 1.2, 350 * U); g.restore();
  [["YOU TIME TRAVEL", 590], ["*EVERY DAY*", 645]].forEach(([s, y], i) => {
    const k = t < 2.6 ? 0 : fx.inQuart(fx.prog(t, 2.6 + i * 0.07, 0.34)); if (k >= 1) return;
    g.save(); g.beginPath(); g.rect(0, (y - 54) * U, W, 72 * U); g.clip(); g.letterSpacing = "0px";
    richText(g, s, W / 2, (y + k * 64) * U, { size: 52 * U, font: "Anek" }); g.restore();
  });
}
/** a kicker between dimension-line rules ("THE FIX", "REPORTED IN 2017"): fx.kicker */
function kicker(kit, t, t0, s, y, { color = C.mist, size = 16, out = Infinity } = {}) { fx.kicker(kit.g, { x: kit.w / 2, y: y * kit.U, t, t0, text: s, color, size: size * kit.U, out }); }
/** a one-line equation whose parts arrive on their own words: parts = [{ s, t0 }] (*key* = Marigold) */
function equation(kit, t, parts, y, size) {
  const g = kit.g, U = kit.U, W = kit.w; const o = { size: size * U, face: "Anek", track: 0.01 }, sp = fx.measure(g, " ", o);
  const ws = parts.map((p) => fx.measure(g, p.s.replace(/\*/g, ""), o)); let x = W / 2 - (ws.reduce((a, b) => a + b, 0) + sp * (parts.length - 1)) / 2;
  parts.forEach((p, i) => { fx.headline(g, { x, y: y * U, size: size * U, lines: [p.s], t, t0: p.t0, align: "left", out: p.out ?? Infinity }); x += ws[i] + sp; });
}
function satellite(kit, x, y, s, lamps, t, { alive = false } = {}) { // a simple drawn navigation satellite with 3 clock lamps
  const g = kit.g, U = kit.U; g.save(); g.translate(x, y); g.scale(s * U, s * U);
  g.fillStyle = "#1d2c66"; g.strokeStyle = "#7fa0ff"; g.lineWidth = 2;
  for (const dx of [-150, 70]) { g.fillRect(dx, -22, 80, 44); for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(dx + i * 20, -22); g.lineTo(dx + i * 20, 22); g.stroke(); } }
  g.fillStyle = "#C9A24A"; g.fillRect(-70, -45, 140, 90); g.strokeStyle = "#8a6a20"; g.strokeRect(-70, -45, 140, 90);
  lamps.forEach((on, i) => { const lx = -40 + i * 40; g.beginPath(); g.arc(lx, 0, 13, 0, Math.PI * 2); g.fillStyle = on ? "#7FE3FF" : "#202638"; g.shadowColor = on ? "#7FE3FF" : "transparent"; g.shadowBlur = on ? 18 + 6 * Math.sin(t * 6 + i) : 0; g.fill(); g.shadowBlur = 0; });
  if (alive) { const on = (t % 1) < 0.18; g.fillStyle = on ? "#BFFFD0" : "#2a3a30"; g.shadowColor = "#BFFFD0"; g.shadowBlur = on ? 14 : 0; g.beginPath(); g.arc(52, -30, 6, 0, Math.PI * 2); g.fill(); g.shadowBlur = 0; }
  g.restore();
}
/** a dark city map (roads), drawn under the dot and rings */
function mapBg(kit, t) {
  const g = kit.g, U = kit.U, W = kit.w; const cx = W / 2;
  g.save(); g.fillStyle = "#0c1430"; g.fillRect(-W * 0.1, -kit.h * 0.1, W * 1.2, kit.h * 1.2);
  g.strokeStyle = "rgba(127,160,255,0.16)"; g.lineWidth = 6 * U; for (let i = -6; i < 8; i++) { g.beginPath(); g.moveTo(cx - 400 * U + i * 80 * U, -40 * U); g.lineTo(cx - 200 * U + i * 80 * U, kit.h + 40 * U); g.stroke(); }
  g.lineWidth = 3 * U; for (let i = -1; i < 15; i++) { g.beginPath(); g.moveTo(-40 * U, i * 75 * U); g.lineTo(W + 40 * U, i * 75 * U + 60 * U); g.stroke(); } g.restore();
}
const MAP = { cy: 400, pts: [[-170, -230], [180, -210], [-200, 170], [190, 200]] }; // the dot and the four satellites' circle centres
/** the map's satellites' circles: k[i] = how much of circle i is drawn (0..1), grow = circle 0 growing as a radius */
function mapCircles(kit, t, ks, { alpha = 0.75, grow = null } = {}) {
  const g = kit.g, U = kit.U, W = kit.w; const cx = W / 2, cy = MAP.cy * U;
  MAP.pts.forEach(([px, py], i) => {
    const k = ks[i]; if (k <= 0 && !(i === 0 && grow != null && grow > 0)) return; const x = cx + px * U, y = cy + py * U, R = Math.hypot(px, py) * U, a0 = Math.atan2(-py, -px);
    if (i === 0 && grow != null && k <= 0) { // time × c = distance: the radius grows out to the dot
      const r = R * fx.outQuart(grow); g.save(); g.strokeStyle = "rgba(6,9,21,0.8)"; g.lineWidth = 5 * U; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = `rgba(245,240,230,${alpha})`; g.lineWidth = 2.4 * U; g.stroke(); g.setLineDash([6 * U, 6 * U]); g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a0) * r, y + Math.sin(a0) * r); g.stroke(); g.restore();
    } else fx.arcOn(g, x, y, R, k, { a0, alpha });
    g.save(); g.globalAlpha = Math.min(1, (grow != null && i === 0 ? Math.max(grow, k) : k) * 3); g.fillStyle = C.star; g.strokeStyle = "rgba(6,9,21,0.9)"; g.lineWidth = 3 * U;
    g.beginPath(); g.arc(x, y, 5.5 * U, 0, Math.PI * 2); g.stroke(); g.fill(); g.restore();
  });
}
/** the blue "you" dot: glow, ripples, a jitter with a ghost trail */
function youDot(kit, t, { jitter = 0, rip = 1, lost = 0 } = {}) {
  const g = kit.g, U = kit.U, W = kit.w; const J = (tt) => [jitter * Math.sin(tt * 31) * 12 * U, jitter * Math.cos(tt * 27) * 12 * U];
  const [jx, jy] = J(t), x = W / 2 + jx, y = MAP.cy * U + jy;
  if (jitter > 0.3) for (let i = 4; i >= 1; i--) { const [gx, gy] = J(t - i * 0.035); g.save(); g.globalAlpha = 0.16 * (5 - i) / 4 * jitter; g.fillStyle = "#2F8FFF"; g.beginPath(); g.arc(W / 2 + gx, MAP.cy * U + gy, 10 * U, 0, Math.PI * 2); g.fill(); g.restore(); }
  if (rip > 0) fx.ripple(g, W / 2, MAP.cy * U, t, { alpha: 0.7 * rip });
  if (jitter > 0.3 || lost > 0) { g.save(); g.setLineDash([5 * U, 6 * U]); g.lineDashOffset = -t * 20 * U; g.strokeStyle = `rgba(169,177,214,${0.55})`; g.lineWidth = 1.6 * U; g.beginPath(); g.arc(W / 2, MAP.cy * U, (34 + 60 * lost) * U * (1 + 0.06 * Math.sin(t * 4)), 0, Math.PI * 2); g.stroke(); g.restore(); }
  fx.glowDot(g, x, y, { color: lost > 0.5 ? "#5b6a9a" : "#2F8FFF", glow: 1 - 0.7 * lost });
  return [x, y];
}
/** clock hands that tick and settle (one damped overshoot: a physical hand, not text) */
function tickClock(c, s) {
  c.userData.set(s); const k = fx.spring(s - Math.floor(s), 38, 0.4);
  c.children[5].rotation.z = -((Math.floor(s) - 1 + k) / 60) * Math.PI * 2;
}
/** the running sum: GRAVITY +45 / SPEED −7 (build-up for the key number) */
function ledger(kit, t, { y, sc = 1, rows }) {
  const g = kit.g, U = kit.U, W = kit.w; const x = W / 2 + 6 * U;
  rows.forEach((r, i) => {
    if (t < r.t0) return; const yy = (y + i * 40 * sc) * U;
    fx.headline(g, { x: x - 14 * U, y: yy - 4 * U * sc, size: 16 * U, lines: [r.label], t, t0: r.t0, face: "Mukta", track: 0.2, color: C.mist, align: "right" });
    fx.counter(g, { x, y: yy, size: 32 * U * sc, t, t0: r.t0, dur: 0.6, from: r.from, to: r.to, prefix: r.to > 0 ? "+" : "", unit: "µs", unitScale: 0.5, color: r.color, unitColor: r.color, align: "left" });
  });
}

// ---------- the frame ----------
const FLAT = { mode: "flat", cam: { pos: [0, 0, 5], target: [0, 0, 0], bg: "#000" }, bloomStrength: 0 };
// India (78°E) faces the camera at rotation.y = pi/2 - phi(78°) = -2.93; a slow drift keeps it alive
const INDIA = Math.PI / 2 - ((78 + 180) / 360) * Math.PI * 2;
function spaceEarth(B, S, t, cam, rot = INDIA) { B({ mode: "space", cam, starGain: 1.1 }); S.earth.visible = true; S.earth.userData.update(t); const r = rot + 0.08 * Math.sin(t * 0.07); S.earth.children[0].rotation.y = r; S.earth.children[1].rotation.y = r + 0.02 * Math.sin(t * 0.05); }
/** a lat/lon on the Earth to overlay pixels (null when it faces away) */
function onEarth(kit, S, lat, lon) {
  const T = kit.THREE, p = S.earth.children[0]; p.updateMatrixWorld(true); const phi = ((lon + 180) / 360) * Math.PI * 2, la = (lat * Math.PI) / 180;
  const v = new T.Vector3(-Math.cos(phi) * Math.cos(la), Math.sin(la), Math.sin(phi) * Math.cos(la)); const n = v.clone().applyMatrix3(new T.Matrix3().getNormalMatrix(p.matrixWorld));
  const w = v.applyMatrix4(p.matrixWorld); if (n.dot(kit.camera.position.clone().sub(w)) <= 0) return null;
  const [x, y] = kit.toScreen([w.x, w.y, w.z]); return [kit.w / 2 + (x - kit.w / 2) / S.zz, kit.h / 2 + (y - kit.h / 2) / S.zz];
}

export function frame(kit, S, t) {
  const s = sec(S, t), st = clamp01((t - s.t0) / Math.max(0.01, s.t1 - s.t0)), U = kit.U, g = kit.g, W = kit.w, H = kit.h, at = (word) => S.at(word, s.t0);
  const z = s.name === "hook" ? fx.pushZoom(t, -99, s.t1, "none", s.next && CUT[s.next.name]) : fx.pushZoom(t, s.t0, s.t1, CUT[s.name], s.next ? CUT[s.next.name] : "none");
  /** begin the shot with the camera push applied to both the 3D camera (fov) and the 2D layer (scale about the centre) */
  const B = (o, extra = 1) => {
    const zz = z * extra, oo = { ...o }; if (oo.mode !== "flat" && oo.cam) oo.cam = { ...oo.cam, fov: fx.fovFor(oo.cam.fov || 32, zz) };
    kit.begin(oo); S.zz = zz; g.save(); g.translate(W / 2, H / 2); g.scale(zz, zz); g.translate(-W / 2, -H / 2);
  };
  const scr = (p) => { const [x, y] = kit.toScreen(p); return [W / 2 + (x - W / 2) / S.zz, H / 2 + (y - H / 2) / S.zz]; };
  switch (s.name) {
    case "hook": { // frame 0 = the cover: a phone map on a busy Indian street at night; IV-AI above with LOG 001; the hook card
      B(FLAT); clipShot(kit, S, t, 1.04 + 0.04 * ease(st)); grainVignette(kit, S, t, 0.5);
      const glide = ease(clamp01(t / 4)); drawIvai(kit, S, t, W * (0.5 + 0.06 * Math.sin(t * 0.4)), 210 * U - 10 * U * glide, 0.52 * W, { log: t < 2.2 ? "001" : null, look: [0, 0.3] });
      hookCard(kit, t);
      const w10 = at("10");
      if (t > w10 - 0.4) {
        fx.band(g, 520 * U, 800 * U, 0.72 * fx.outQuart(fx.prog(t, w10 - 0.4, 0.5)));
        fx.counter(g, { x: W / 2, y: 652 * U, size: 88 * U, t, t0: w10, dur: 0.75, to: 10, prefix: "+", unit: "KM / DAY", unitScale: 0.36, color: C.marigold, sub: "IF NOBODY CORRECTS IT", subT0: w10 + 0.3, subSize: 16 * U });
      }
      break;
    }
    case "intro": { // pull up into orbit; IV-AI stays the anchor through the cut (match move), turns to camera
      const k = ease(st); spaceEarth(B, S, t, { pos: [0, 0.6 + 0.4 * k, 6.2 - 0.6 * k], target: [0, -0.6, 0], fov: 36 });
      grainVignette(kit, S, t, 0.45);
      const [x, y, sz, rot] = move(kit, t, s.t0, [W * (0.5 + 0.06 * Math.sin(s.t0 * 0.4)), 200 * U, 0.52 * W], [W / 2, 330 * U, (0.45 + 0.2 * k) * W], { kind: "glide", dur: 0.9 });
      drawIvai(kit, S, t, x, y, sz, { rot, log: t < s.t0 + 0.6 ? "001" : null, eyes: t > at("family") ? "happy" : undefined });
      fx.scrim(g, 0, 180 * U, 0.6 * fx.outQuart(fx.prog(t, s.t0 + 0.2, 0.5))); fx.tag(g, { x: W / 2, y: 58 * U, t, t0: s.t0 + 0.35, code: "LOG 001", label: "SEASON 1 · TIME", out: s.t1 - 0.3 });
      kicker(kit, t, s.t0 + 0.8, "I'M IV-AI, A SATELLITE", 136, { color: C.star, out: s.t1 - 0.3 }); // the muted view (after IV-AI has glided clear)
      break;
    }
    case "gps": { // paid clip D1: IV-AI beside a GPS satellite
      B(FLAT); clipShot(kit, S, t, 1.02); grainVignette(kit, S, t, 0.4); fx.scrim(g, 0, 210 * U, 0.6);
      fx.counter(g, { x: W / 2, y: 112 * U, size: 60 * U, t, t0: at("20,200"), dur: 1.3, to: 20200, unit: "KM UP", unitScale: 0.36, color: C.marigold, sub: "2 ORBITS A DAY", subT0: at("round"), subSize: 16 * U });
      const [sx, sy] = gpsSat(kit, S, t, 1.02);
      fx.callout(g, { pts: [[sx, sy], [352 * U, 292 * U], [512 * U, 292 * U]], side: "under", label: "GPS SATELLITE", sub: "MY COUSIN", t, t0: s.t0 + 0.35, out: at("atomic") - 0.45 });
      fx.callout(g, { pts: [[sx, sy], [352 * U, 292 * U], [512 * U, 292 * U]], side: "under", label: ["ATOMIC CLOCKS", "ON BOARD"], t, t0: at("atomic") - 0.15 });
      break;
    }
    case "rays": { // four (or more) signals from the satellites to one phone; each one's travel time is measured
      spaceEarth(B, S, t, { pos: [0, 1.4, 5.0], target: [0, -0.4, 0], fov: 40 }); grainVignette(kit, S, t, 0.45);
      const sats = [[0.16, 0.12], [0.84, 0.1], [0.08, 0.34], [0.92, 0.3]], target = [W / 2, 640 * U], tc = at("check");
      sats.forEach(([sx, sy], i) => {
        const t0 = s.t0 + 0.4 + i * 0.5; if (t < t0 - 0.3) return; const ks = fx.outQuart(fx.prog(t, t0 - 0.3, 0.4)); const x0 = sx * W, y0 = sy * H;
        satellite(kit, x0, y0 - (1 - ks) * 40 * U, 0.32, [1, 1, 1], t);
        if (t < t0) return; const k = fx.inOutCubic(fx.prog(t, t0, 0.8)), hx = x0 + (target[0] - x0) * k, hy = y0 + (target[1] - y0) * k;
        g.save(); g.strokeStyle = "rgba(255,248,225,0.85)"; g.lineWidth = 2.6 * U; g.setLineDash([10 * U, 8 * U]); g.lineDashOffset = -t * 60 * U;
        g.beginPath(); g.moveTo(x0, y0); g.lineTo(hx, hy); g.stroke(); g.restore();
        if (k < 1) { const gr = g.createRadialGradient(hx, hy, 0, hx, hy, 18 * U); gr.addColorStop(0, "rgba(255,244,220,1)"); gr.addColorStop(1, "rgba(255,244,220,0)"); g.fillStyle = gr; g.fillRect(hx - 18 * U, hy - 18 * U, 36 * U, 36 * U); }
        else fx.shock(g, target[0], target[1], t, t0 + 0.8, { color: "127,227,255", r1: 70 * U, dur: 0.6 });
        // the stopwatch: a cyan ring that fills to a different amount for each signal (how long each took)
        if (t > tc + i * 0.12) { const f = [0.62, 0.8, 0.45, 0.93][i] * fx.outQuart(fx.prog(t, tc + i * 0.12, 1.1)), cx = x0 + (sx < 0.5 ? 1 : -1) * 34 * U, cy = y0 + 36 * U;
          g.save(); g.lineCap = "round"; g.strokeStyle = "rgba(6,9,21,0.8)"; g.lineWidth = 6 * U; g.beginPath(); g.arc(cx, cy, 10 * U, 0, Math.PI * 2); g.stroke();
          g.strokeStyle = "rgba(127,227,255,0.35)"; g.lineWidth = 2 * U; g.stroke(); g.strokeStyle = C.cyan; g.lineWidth = 3 * U; g.beginPath(); g.arc(cx, cy, 10 * U, -Math.PI / 2, -Math.PI / 2 + f * Math.PI * 2); g.stroke(); g.restore(); }
      });
      fx.ripple(g, target[0], target[1], t, { alpha: 0.6 }); fx.glowDot(g, target[0], target[1], { r: 12 * U });
      fx.headline(g, { x: W / 2, y: 132 * U, size: 38 * U, lines: ["*4 OR MORE* SIGNALS"], t, t0: at("chaar"), maxW: 250 * U });
      fx.headline(g, { x: W / 2, y: 162 * U, size: 16 * U, lines: ["HOW LONG EACH TOOK"], t, t0: tc, face: "Mukta", track: 0.14, color: C.mist });
      break;
    }
    case "circles": { // time × speed of light = distance; four circles meet at you
      B(FLAT); mapBg(kit, t);
      const tm = at("multiply"), tc = at("chaar"), tp = at("point"), ty = at("wo");
      mapCircles(kit, t, [0, 1, 2, 3].map((i) => (i === 0 ? fx.prog(t, tc - 0.2, 0.01) : fx.outQuart(fx.prog(t, tc + (i - 1) * 0.28, 0.9)))), { grow: fx.prog(t, tm, 1.4) });
      youDot(kit, t, { rip: t > tp ? 1 : 0.4 });
      fx.reticle(g, W / 2, MAP.cy * U, t, tp, { color: C.star });
      fx.shock(g, W / 2, MAP.cy * U, t, tp, { color: "47,143,255", r1: 120 * U, dur: 0.6 });
      grainVignette(kit, S, t, 0.4);
      fx.headline(g, { x: W / 2, y: 92 * U, size: 28 * U, lines: [{ s: "TIME × SPEED OF LIGHT", t0: s.t0 + 0.2 }, { s: "= DISTANCE", t0: at("distance") }], t, t0: s.t0 + 0.2 });
      fx.callout(g, { pts: [[W / 2, MAP.cy * U + 34 * U], [W / 2, 590 * U]], side: "below", label: "THAT POINT IS YOU", color: C.marigold, size: 24 * U, t, t0: ty, dot: false });
      break;
    }
    case "jitter": { // 1 ns off = 30 cm off; the circles stay (same map, no cut)
      B(FLAT); mapBg(kit, t); mapCircles(kit, t, [1, 1, 1, 1], { alpha: 0.22 });
      const wg = at("galat"); youDot(kit, t, { jitter: 0.15 + 0.85 * fx.outQuart(fx.prog(t, wg, 0.4)), rip: 1 - fx.prog(t, wg, 0.4) });
      grainVignette(kit, S, t, 0.4);
      kicker(kit, t, s.t0 + 0.1, "ONE PROBLEM", 76);
      equation(kit, t, [{ s: "1 ns", t0: at("nanosecond") }, { s: "=", t0: at("30") - 0.1 }, { s: "*30 cm*", t0: at("30") }], 136, 54);
      fx.headline(g, { x: W / 2, y: 176 * U, size: 17 * U, lines: ["LIGHT'S TRAVEL IN ONE NANOSECOND"], t, t0: at("30") + 0.3, face: "Mukta", track: 0.12, color: C.mist, maxW: 490 * U });
      fx.headline(g, { x: W / 2, y: 204 * U, size: 17 * U, lines: ["CLOCK 1 ns OFF = YOU 30 cm OFF"], t, t0: wg, face: "Mukta", track: 0.12, color: C.star });
      const [x, y, sz, rot] = move(kit, t, s.t0 + 0.1, [W * 1.25, 640 * U, 0.34 * W], [W * 0.78, 620 * U, 0.34 * W]);
      drawIvai(kit, S, t, x, y, sz, { brows: "up", rot: -0.12 + rot });
      break;
    }
    case "einstein": { // 20 to 30 ns accuracy; Einstein's 1915 page flutters in
      B({ mode: "space", cam: { pos: [0, 0.2, 8], target: [0, 0.3, 0], fov: 38 }, starGain: 1.0 }); grainVignette(kit, S, t, 0.5);
      kicker(kit, t, s.t0 + 0.2, "NEEDED: ACCURATE TO", 86);
      fx.headline(g, { x: W / 2, y: 158 * U, size: 64 * U, lines: ["*20–30 ns*"], t, t0: at("20") });
      const tp = at("einstein") - 0.25, p = fx.spring(t - tp, 6.5, 0.6);
      if (t > tp) { g.save(); g.translate(W / 2 + (1 - p) * W * 0.75, (380 + 14 * Math.sin(t * 1.3)) * U); g.rotate(-0.05 + 0.6 * (1 - p) + 0.03 * Math.sin(t)); g.fillStyle = "#F2EAD8"; g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 20 * U; g.fillRect(-150 * U, -110 * U, 300 * U, 220 * U); g.shadowBlur = 0;
        g.fillStyle = "#3a3226"; g.font = `800 ${22 * U}px Mukta`; g.letterSpacing = "0px"; g.textAlign = "center"; g.fillText("1915", 0, -70 * U); g.font = `600 ${15 * U}px Mukta`; g.fillText("GENERAL RELATIVITY", 0, -44 * U);
        g.strokeStyle = "rgba(58,50,38,0.35)"; g.lineWidth = 2 * U; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-120 * U, (-14 + i * 20) * U); g.lineTo((90 - (i % 3) * 30) * U, (-14 + i * 20) * U); g.stroke(); } g.restore(); }
      const [x, y, sz, rot] = move(kit, t, s.t0 + 0.15, [W * 0.24, 900 * U, 0.36 * W], [W * 0.24, 640 * U, 0.36 * W]);
      drawIvai(kit, S, t, x, y, sz, { eyes: "narrow", rot });
      break;
    }
    case "gravity": { // less gravity up there: the satellite clock runs fast, +45 µs a day
      B({ mode: "space", cam: { pos: [0, 0, 7], target: [0, 0, 0], fov: 40 }, starGain: 1.0 });
      S.big.visible = true; S.big.position.set(0, 1.25, 0); tickClock(S.big, t * 1.6 + 30);
      S.ground.visible = true; S.ground.position.set(0, -1.25, 0); tickClock(S.ground, t + 30); grainVignette(kit, S, t, 0.5);
      const [bx, by] = scr([0, 1.25, 0]), br = scr([0.8, 1.25, 0])[0] - bx, [gx, gy] = scr([0, -1.25, 0]);
      const d = 0.72 * br * 1.04;
      fx.callout(g, { pts: [[bx + d, by - d], [bx + d + 34 * U, by - d - 34 * U], [W - 22 * U, by - d - 34 * U]], side: "tail", label: "UP HERE", color: C.cyan, t, t0: s.t0 + 0.35 });
      fx.callout(g, { pts: [[gx - d, gy - d], [gx - d - 34 * U, gy - d - 34 * U], [22 * U, gy - d - 34 * U]], side: "tail", label: ["ON THE", "GROUND"], t, t0: s.t0 + 0.6 });
      fx.headline(g, { x: W / 2, y: 452 * U, size: 17 * U, lines: ["LESS GRAVITY, FASTER CLOCK"], t, t0: at("gravity"), face: "Mukta", track: 0.2, color: C.star, maxW: 300 * U });
      fx.counter(g, { x: W / 2, y: 520 * U, size: 66 * U, t, t0: at("45"), dur: 0.8, to: 45, prefix: "+", unit: "µs / DAY", unitScale: 0.34, color: C.marigold });
      break;
    }
    case "speed": { // but speed slows the clock: −7 µs a day
      B({ mode: "space", cam: { pos: [0, 0, 7], target: [0, 0, 0], fov: 40 }, starGain: 1.4 }); grainVignette(kit, S, t, 0.45);
      const ks = fx.outQuart(fx.prog(t, s.t0, 0.6));
      g.save(); g.strokeStyle = `rgba(220,235,255,${0.55 * ks})`; g.lineWidth = 2 * U; for (let i = 0; i < 26; i++) { const y = ((i * 97) % 900) * U + 30 * U, x = ((t * 900 + i * 211) % (W + 400 * U)) - 200 * U; g.beginPath(); g.moveTo(W - x, y); g.lineTo(W - x + 140 * U, y); g.stroke(); } g.restore();
      const [x, y, sz, rot] = move(kit, t, s.t0, [W * 1.3, 400 * U, 0.5 * W], [W * 0.5, 400 * U, 0.5 * W], { omega: 7 });
      drawIvai(kit, S, t, x, y, sz, { rot: -0.08 + rot, eyes: "narrow" });
      fx.counter(g, { x: W / 2, y: 118 * U, size: 58 * U, t, t0: at("14,000"), dur: 1.1, to: 14000, unit: "KM/H", unitScale: 0.36, color: C.star });
      ledger(kit, t, { y: 612, rows: [{ label: "GRAVITY", from: 45, to: 45, color: C.star, t0: at("speed") }, { label: "SPEED", from: 0, to: -7, color: C.cyan, t0: at("7") }] });
      break;
    }
    case "net": { // the key number: build-up (+45 −7 ticks down), hit (+38 lands), hold
      const w38 = at("38"), tn = at("net");
      B({ mode: "space", cam: { pos: [0, 0, 7], target: [0, 0, 0], fov: 40 }, starGain: 1.2 }, 1 + 0.035 * fx.outQuart(fx.prog(t, w38, 1.4))); grainVignette(kit, S, t, 0.5);
      const [x, y, sz, rot] = move(kit, t, s.t0, [W * 0.5, 400 * U, 0.5 * W], [W / 2, 290 * U, 0.42 * W], { kind: "glide", dur: 0.6 });
      drawIvai(kit, S, t, x, y, sz, { rot: -0.08 * (1 - fx.prog(t, s.t0, 0.6)) + rot, eyes: t > w38 + 0.15 ? "happy" : undefined });
      const m = fx.inOutCubic(fx.prog(t, s.t0, 0.55)), ly = 612 + (452 - 612) * m, lsc = 1 - 0.18 * m;
      ledger(kit, t, { y: ly, sc: lsc, rows: [{ label: "GRAVITY", from: 45, to: 45, color: C.star, t0: -1 }, { label: "SPEED", from: -7, to: -7, color: C.cyan, t0: -1 }] });
      fx.rule(g, W / 2 - 92 * U, (ly + 40 * lsc + 16) * U, W / 2 + 92 * U, t, tn, { dur: 0.45, color: "rgba(245,240,230,0.8)", width: 2 * U });
      const v = (tt) => (tt >= w38 ? 38 : 45 - Math.floor(7 * fx.inOutSine(fx.prog(tt, w38 - 1.05, 1.05))));
      fx.shock(g, W / 2, 570 * U, t, w38, { r1: 165 * U });
      fx.counter(g, { x: W / 2, y: 612 * U, size: 112 * U, t, t0: tn + 0.25, value: v, slot: "+38", prefix: "+", unit: "µs", unitScale: 0.4, color: C.marigold, hit: w38, sub: "EVERY DAY", subT0: w38 + 0.12, subColor: C.star, subSize: 22 * U });
      break;
    }
    case "km": { // the callback: 300 m per µs → the 10 km a day from the hook (same place, same type as the hook)
      B(FLAT); clipShot(kit, S, t, 1.1); g.fillStyle = "rgba(6,9,21,0.35)"; g.fillRect(-W * 0.1, -H * 0.1, W * 1.2, H * 1.2); grainVignette(kit, S, t, 0.5);
      fx.scrim(g, 0, 220 * U, 0.6); const w300 = at("300"), w10 = at("10");
      fx.headline(g, { x: W / 2, y: 118 * U, size: 40 * U, lines: ["*+38 µs* EVERY DAY"], t, t0: s.t0 + 0.2, out: w300 - 0.4 });
      equation(kit, t, [{ s: "1 µs", t0: w300 - 0.15 }, { s: "=", t0: w300 - 0.05 }, { s: "300 m", t0: w300 }], 120, 50);
      if (t > w10 - 0.4) {
        fx.band(g, 520 * U, 800 * U, 0.72 * fx.outQuart(fx.prog(t, w10 - 0.4, 0.5)));
        fx.counter(g, { x: W / 2, y: 652 * U, size: 88 * U, t, t0: w10, dur: 0.75, to: 10, prefix: "+", unit: "KM / DAY", unitScale: 0.36, color: C.marigold, sub: "REMEMBER THE 10 KM?", subT0: w10 + 0.3, subSize: 16 * U });
      }
      break;
    }
    case "lab": { // engineers set the clocks slow before launch
      B(FLAT); clipShot(kit, S, t, 1.05); grainVignette(kit, S, t, 0.5); fx.scrim(g, 0, 300 * U, 0.82);
      const te = at("engineers"); kicker(kit, t, te, "THE FIX", 80, { color: C.marigold, size: 17 });
      fx.headline(g, { x: W / 2, y: 132 * U, size: 42 * U, lines: ["CLOCKS SET SLOW", "BEFORE LAUNCH"], t, t0: te + 0.2, maxW: 480 * U });
      fx.headline(g, { x: W / 2, y: 222 * U, size: 17 * U, lines: ["YOUR PHONE DOES THE REST"], t, t0: at("phone"), face: "Mukta", track: 0.16, color: C.mist });
      break;
    }
    case "navic": { // India: ISRO's NavIC
      const k = ease(st); spaceEarth(B, S, t, { pos: [0.6, 0.9, 4.2 - 0.3 * k], target: [0, 0.1, 0], fov: 38 }); grainVignette(kit, S, t, 0.45);
      const wi = at("isro"), SAT = [[0.2, 0.18], [0.5, 0.1], [0.8, 0.2]].map(([x, y], i) => [x * W, y * H + 5 * U * Math.sin(t * 1.2 + i)]);
      SAT.forEach(([x, y], i) => satellite(kit, x, y, 0.26, [1, 1, 1], t + i));
      const ind = onEarth(kit, S, 22, 79);
      if (ind) fx.callout(g, { pts: [ind, [ind[0] - 46 * U, ind[1] + 46 * U], [ind[0] - 150 * U, ind[1] + 46 * U]], side: "tail", label: "INDIA", t, t0: at("india") - 0.1, out: wi - 0.1 });
      const hub = [W / 2, 270 * U];
      SAT.forEach(([x, y], i) => { const kk = fx.outQuart(fx.prog(t, wi + i * 0.08, 0.5)); if (kk <= 0) return; g.save(); g.strokeStyle = "rgba(127,227,255,0.7)"; g.lineWidth = 1.6 * U; g.setLineDash([4 * U, 5 * U]); g.beginPath(); g.moveTo(x, y + 14 * U); g.lineTo(x + (hub[0] - x) * kk, y + 14 * U + (hub[1] - y - 14 * U) * kk); g.stroke(); g.restore(); });
      fx.headline(g, { x: W / 2, y: 304 * U, size: 17 * U, lines: ["ISRO"], t, t0: wi + 0.25, face: "Mukta", track: 0.3, color: C.mist });
      fx.headline(g, { x: W / 2, y: 362 * U, size: 62 * U, lines: ["NavIC"], t, t0: wi + 0.35, color: C.marigold });
      fx.headline(g, { x: W / 2, y: 394 * U, size: 16 * U, lines: ["INDIA'S OWN NAVIGATION SYSTEM"], t, t0: wi + 0.55, face: "Mukta", track: 0.12, color: C.star });
      const [x, y, sz, rot] = move(kit, t, s.t0 + 0.1, [W * 1.25, 640 * U, 0.34 * W], [W * 0.74, 640 * U, 0.34 * W]);
      drawIvai(kit, S, t, x, y, sz, { rot });
      break;
    }
    case "lamps": { // IRNSS-1A: three atomic clocks go dark (each flickers, then dies)
      B({ mode: "space", cam: { pos: [0, 0, 7], target: [0, 0, 0], fov: 40 }, starGain: 1.0 }); grainVignette(kit, S, t, 0.5);
      const d0 = at("teeno"), die = [d0 + 0.3, d0 + 0.9, d0 + 1.5], lamps = die.map((d) => t < d - 0.22 || (t < d && Math.floor(t * 30) % 3 !== 0));
      const sIn = fx.outQuart(fx.prog(t, s.t0, 0.6)); satellite(kit, W / 2, (380 + 30 * (1 - sIn)) * U, 1.05 * (0.92 + 0.08 * sIn), lamps, t);
      kicker(kit, t, at("2017"), "REPORTED IN 2017", 112);
      const wi = at("irnss-1a");
      fx.callout(g, { pts: [[W / 2, 430 * U], [W / 2, 492 * U]], side: "below", label: "IRNSS-1A", size: 30 * U, t, t0: wi - 0.1 });
      if (t > wi + 0.3) { // a cyan readout of the clocks, one dot per lamp
        const a = fx.outQuart(fx.prog(t, wi + 0.3, 0.4)); g.save(); g.globalAlpha = a; fx.text(g, "CLOCKS", W / 2 - 12 * U, 566 * U, { size: 16 * U, track: 0.2, color: C.mist, align: "right" });
        lamps.forEach((on, i) => { const cx = W / 2 + (8 + i * 22) * U; g.beginPath(); g.arc(cx, 560 * U, 7 * U, 0, Math.PI * 2); g.fillStyle = on ? C.cyan : "#2a3150"; g.shadowColor = C.cyan; g.shadowBlur = on ? 10 * U : 0; g.fill(); g.shadowBlur = 0; });
        g.restore();
      }
      fx.headline(g, { x: W / 2, y: 624 * U, size: 30 * U, lines: ["3 ATOMIC CLOCKS *FAILED*"], t, t0: at("fail"), maxW: 470 * U });
      break;
    }
    case "lost": { // the satellite lives on, but its location job is gone: the thread to the map frays
      B(FLAT); mapBg(kit, t); g.fillStyle = "rgba(6,9,21,0.5)"; g.fillRect(-W * 0.1, -H * 0.1, W * 1.2, H * 1.2);
      const wg = at("gaya"), [sx, sy, ss] = move(kit, t, s.t0, [W / 2, 380 * U, 1.05], [W / 2, 200 * U, 0.7], { kind: "glide", dur: 0.8 });
      const lost = fx.outQuart(fx.prog(t, wg, 1.2)); youDot(kit, t, { jitter: 0.6 * lost, rip: 1 - lost, lost });
      // the thread: dashes flow down from the satellite; at "gaya" it breaks into pieces that drift and fade
      const y0 = sy + 45 * ss * U, y1 = (MAP.cy - 16) * U, N = 8;
      for (let i = 0; i < N; i++) {
        const e = fx.outQuart(fx.prog(t, wg + i * 0.05, 1.1)); if (e >= 1) continue; const a = y0 + ((y1 - y0) * i) / N, b = y0 + ((y1 - y0) * (i + 0.8)) / N, hx = (((i * 73) % 10) / 10 - 0.5) * 70 * U * e;
        g.save(); g.globalAlpha = 1 - e; g.strokeStyle = C.cyan; g.lineWidth = 3 * U; g.lineCap = "round"; g.translate(W / 2 + hx, (a + b) / 2 + 20 * U * e); g.rotate((((i * 37) % 10) / 10 - 0.5) * 1.2 * e); g.beginPath(); g.moveTo(0, -(b - a) / 2); g.lineTo(0, (b - a) / 2); g.stroke(); g.restore();
      }
      satellite(kit, sx, sy, ss, [0, 0, 0], t, { alive: true });
      fx.callout(g, { pts: [[sx + 52 * ss * U, sy - 30 * ss * U], [sx + 100 * U, sy - 70 * U], [W - 26 * U, sy - 70 * U]], side: "tail", label: "STILL ALIVE", t, t0: at("satellite") + 0.1, out: wg - 0.2 });
      grainVignette(kit, S, t, 0.5);
      fx.headline(g, { x: W / 2, y: 628 * U, size: 40 * U, lines: [{ s: "NO CLOCK,", t0: wg }, { s: "*NO LOCATION.*", t0: at("location") }], t, t0: wg });
      break;
    }
    case "future": { // back up to orbit: you, a little into the future
      const k = ease(st); spaceEarth(B, S, t, { pos: [0, 0.4, 5.4 - 0.4 * k], target: [0, -0.5, 0], fov: 38 }); grainVignette(kit, S, t, 0.45);
      const [x, y, sz, rot] = move(kit, t, s.t0, [W / 2, 640 * U, 0.4 * W], [W / 2, 290 * U, 0.44 * W], { omega: 7 });
      drawIvai(kit, S, t, x, y, sz, { look: [0, 0.8], rot });
      kicker(kit, t, s.t0 + 0.2, "COMPARED WITH ME", 474, { size: 15 });
      fx.headline(g, { x: W / 2, y: 514 * U, size: 18 * U, lines: ["YOU, EVERY DAY"], t, t0: at("tum"), face: "Mukta", track: 0.26, color: C.star });
      fx.counter(g, { x: W / 2, y: 598 * U, size: 92 * U, t, t0: at("38"), dur: 0.9, to: 38, unit: "µs", unitScale: 0.4, color: C.marigold });
      fx.headline(g, { x: W / 2, y: 652 * U, size: 32 * U, lines: ["INTO THE FUTURE"], t, t0: at("kam") });
      break;
    }
    case "tease": { // sign-off; tomorrow's story; the end card
      const k = ease(st); spaceEarth(B, S, t, { pos: [0, 0.3, 6 + 0.5 * k], target: [0, -0.4, 0], fov: 38 }); grainVignette(kit, S, t, 0.45);
      const [x, y, sz] = move(kit, t, s.t0, [W / 2, 290 * U, 0.44 * W], [W / 2, 330 * U, 0.42 * W], { kind: "glide", dur: 0.9 });
      drawIvai(kit, S, t, x, y, sz, { eyes: "happy", rot: 0.12 * Math.sin(t * 3) });
      const wk = at("tomorrow"); fx.scrim(g, 0, 240 * U, 0.62 * fx.outQuart(fx.prog(t, wk - 0.3, 0.5)));
      fx.tag(g, { x: W / 2, y: 74 * U, t, t0: wk - 0.05, code: "TOMORROW · LOG 002", label: "" });
      fx.headline(g, { x: W / 2, y: 124 * U, size: 30 * U, lines: ["1971: FOUR CLOCKS", "FLY ROUND THE WORLD"], t, t0: wk + 0.3, maxW: 480 * U });
      fx.headline(g, { x: W / 2, y: 196 * U, size: 16 * U, lines: ["THEY CAME BACK. THE TIMES DIDN'T MATCH."], t, t0: at("wapas"), face: "Mukta", track: 0.12, color: C.star, maxW: 490 * U });
      const e0 = S.end + 0.2;
      fx.headline(g, { x: W / 2, y: 640 * U, size: 44 * U, lines: ["*IV-AI* BRAHMAND"], t, t0: e0 });
      fx.headline(g, { x: W / 2, y: 700 * U, size: 20 * U, lines: ["+ FOLLOW"], t, t0: e0 + 0.35, face: "Mukta", track: 0.26, color: C.star });
      fx.rule(g, W / 2 - 58 * U, 712 * U, W / 2 + 58 * U, t, e0 + 0.5, { from: "center", color: C.star, width: 2 * U });
      break;
    }
  }
  g.restore(); // the camera push
  fx.cutFx(kit, t, S.cuts);
  g.letterSpacing = "0px"; pill(g, "Earth maps: Solar System Scope, CC BY 4.0", W - 14 * U, 942 * U, { size: 9 * U, align: "right", bg: "rgba(0,0,0,0)", fg: "rgba(169,177,214,0.72)" }); // the credit line: the only pill left (transparent)
  return kit.finish();
}
