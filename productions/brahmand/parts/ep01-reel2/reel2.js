// IV-AI Brahmand, Reel 2 "The clocks came back disagreeing" (LOG 002). Script: scripts/ep01-parts/v6-ivai-log/WEEK1.md,
// section "Reel 2" (draft 3, claims-audit fixes applied). Shots: production/PRODUCTION-PLAN.md, section "Reel 2".
// Built to match the approved Reel 1 v9 (parts/ep01-reel1-v9/reel1.js): same kit, same fx motion system, same captions.
// Kit timeline: setup(kit, {voices, mouth}) and frame(kit, S, t). Frame 0 = the cover (IV-AI large, LOG 002 on its
// screen, the hook card with the cover words of cover-r2-flying-clocks).
// Paid clips (production/clips-w1): r2-lab (frame 0 world and row 10), r2-jet (row 2), r2-ivai-wing (row 2b),
// r2-cabin (row 3), r2-ivai-loop (row 17). Free clip: c04-plane (row 15). Frames live in work/clips/<name>/ (24 fps).
// Timings: work/voices.json from tools/est_voices.py (ESTIMATED until the voice exists). Every cue is keyed to a spoken
// word with S.at(word, s.t0), so the real take re-times everything.
// No pills or rectangle tags: all type is ../../../../templates/brahmand-kit/kit/fx.mjs. The only pill is the transparent
// Earth credit line (as in Reel 1).
import { C, ease, clamp01, richText, pill } from "/templates/brahmand-kit/kit/core.js";
import { clock, earth } from "/templates/brahmand-kit/kit/props.js";
import * as fx from "/templates/brahmand-kit/kit/fx.mjs";

const ART = "/productions/brahmand/style-frame/assets/art";
const loadImg = (src) => new Promise((r, e) => { const i = new Image(); i.onload = () => r(i); i.onerror = e; i.src = src; });
const norm = (s) => s.replace(/[,.:?!]/g, "").toLowerCase();
const HALO = "rgba(6,9,21,0.82)";

// how each shot is entered (the cut INTO that shot): whip, zoom (through), rise, sweep (light), none (continuous)
const CUT = { jet: "whip", wing: "sweep", cabin: "zoom", sr1905: "whip", sr1915: "rise", catch: "zoom", twist: "zoom", planes: "none", bet: "sweep", lab2: "whip", reveal: "zoom", billion: "zoom", timeline: "whip", flight: "sweep", watch: "zoom", loop: "rise", tease: "sweep" };
const DIR = { jet: -1, lab2: -1, timeline: 1 }; // whips: -1 = rewind (back in time)
// line number -> shot; line 2 splits at "Main" (the wing), line 12 continues line 11 (same shot, no cut)
const NAME = { 1: "hook", 2: "jet", 3: "cabin", 4: "sr1905", 5: "sr1915", 6: "catch", 7: "twist", 8: "planes", 9: "bet", 10: "lab2", 11: "reveal", 13: "billion", 14: "timeline", 15: "flight", 16: "watch", 17: "loop", 18: "tease" };
// caption display swaps: house rule "never Kal on screen" (Ishan, 9 Nov)
const CAP_SWAP = { "Kal:": "Tomorrow:" };

export async function setup(kit, { voices, mouth }) {
  const S = { ...voices, mouth: mouth.ivai || [] };
  S.earth = await earth(kit.envs.space, "/templates/brahmand-kit/assets/textures"); kit.scene.add(S.earth); kit.props.earth = S.earth;
  S.big = clock(kit.envs.space, { r: 0.8 }); kit.scene.add(S.big); kit.props.big = S.big;
  S.ground = clock(kit.envs.space, { r: 0.8 }); kit.scene.add(S.ground); kit.props.ground = S.ground;
  S.grain = await loadImg(`${ART}/grain.png`);
  S.end = voices.words[voices.words.length - 1].end; S.cache = new Map();
  S.w = (word, nth = 0) => { const xs = voices.words.filter((x) => norm(x.w) === word.toLowerCase()); return (xs[nth] || xs[0] || { at: 0 }).at; };
  /** the first time `word` is spoken at or after `from` (robust to re-timing: no nth counting) */
  S.at = (word, from = 0) => { const x = voices.words.find((x) => x.at >= from - 0.05 && norm(x.w) === word.toLowerCase()); return x ? x.at : S.w(word); };
  const L = voices.lines; const marks = [];
  Object.keys(L).map(Number).sort((a, b) => a - b).forEach((n) => { if (NAME[n]) marks.push({ name: NAME[n], at: n === 1 ? 0 : L[n] - 0.1 }); if (n === 2) marks.push({ name: "wing", at: S.at("main", L[2]) - 0.1 }); });
  S.secs = marks.map((m, i) => ({ n: i, name: m.name, t0: m.at, t1: i + 1 < marks.length ? marks[i + 1].at : voices.total }));
  S.secs.forEach((s, i) => { s.next = S.secs[i + 1] || null; s.prev = S.secs[i - 1] || null; });
  S.cuts = S.secs.slice(1).filter((s) => CUT[s.name] !== "none").map((s) => ({ at: s.t0, type: CUT[s.name], dir: DIR[s.name] || 1 }));
  return S;
}

// ---------- clips (frames extracted at 24 fps into work/clips/<name>/) ----------
const CLIPDIR = new URL("./work/clips/", import.meta.url).pathname;
const CLIP = { hook: ["lab", 0], jet: ["jet", 0], wing: ["wing", 0], cabin: ["cabin", 0], lab2: ["lab", 40], flight: ["plane", 0], loop: ["loop", 0] }; // [clip, first frame]
const NF = { lab: 126, jet: 126, wing: 126, cabin: 126, loop: 126, plane: 160 };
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
/** a point tracked in a clip by keyframes [frame, x, y] (540 x 960 clip pixels), mapped through clipShot's zoom */
function track(kit, S, t, K, zoom) {
  const f = clipFrame(S, t)[1]; let i = 0; while (i < K.length - 2 && f > K[i + 1][0]) i++;
  const k = clamp01((f - K[i][0]) / (K[i + 1][0] - K[i][0])), x = K[i][1] + (K[i + 1][1] - K[i][1]) * k, y = K[i][2] + (K[i + 1][2] - K[i][2]) * k;
  return [(270 + (x - 270) * zoom) * kit.U, (480 + (y - 480) * zoom) * kit.U];
}
// measured on lab frames 20, 40, 63, 95, 126: the wheeled-in clock box's readout, and the lab rack's green readout
const LAB_BOX = [[20, 35, 360], [40, 194, 362], [63, 254, 362], [95, 297, 354], [126, 297, 335]];
const LAB_RACK = [[20, 319, 250], [40, 319, 246], [63, 329, 238], [95, 324, 227], [126, 324, 211]];
// cabin frames 1 and 63: the window IV-AI peers through, and the front clock box's status lights
const CAB_WIN = [[1, 356, 454], [63, 367, 432], [126, 376, 412]];
const CAB_BOX = [[1, 281, 626], [63, 313, 648], [126, 340, 668]];

// ---------- IV-AI ----------
function blink(t, seed) { let s = seed * 1.7, at = 0.8 + (seed % 1) * 1.5; while (at < t + 1) { if (t >= at && t < at + 0.13) return true; s = (s * 9301 + 49297) % 233280; at += 2.6 + (s / 233280) * 1.8; } return false; }
function ivaiFace(S, t, extra = {}) {
  const m = S.mouth[Math.floor(t * 30)] || "X"; const talking = t < S.end && m !== "X";
  return { eyes: blink(t, 7.1) ? "closed" : extra.eyes || "oval", brows: extra.brows, mouth: talking ? m : extra.rest || "X", look: extra.look || (talking ? [0, 0] : [0.4, 0.1]) };
}
/** IV-AI (Ishan's render, live face). log: show "LOG 002" on its screen instead of the face (frame-0 rule). */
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
  if (extra.glint != null && t > extra.glint && t < extra.glint + 0.7) { // eye-glint: a four-point star on the screen
    const k = fx.prog(t, extra.glint, 0.7), a = Math.sin(Math.PI * k), sx = (800 / 1254 - 0.5) * size, sy = (560 / 1254 - 0.5) * size, r = size * 0.09 * a;
    g.save(); g.translate(sx, sy); g.rotate(k * 1.2); g.globalCompositeOperation = "lighter"; g.fillStyle = `rgba(255,248,230,${0.95 * a})`;
    g.beginPath(); for (let i = 0; i < 8; i++) { const rr = i % 2 ? r * 0.16 : r, an = (i * Math.PI) / 4; g.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } g.closePath(); g.fill(); g.restore();
  }
  g.restore();
}
/** IV-AI's moves: spring (one damped overshoot, character only) or glide (ease-in-out). Returns [x, y, size, rot]. */
function move(kit, t, t0, A, B, { kind = "spring", dur = 0.7, omega = 8, zeta = 0.55, lean = 0.05 } = {}) {
  const P = (tt) => (kind === "spring" ? fx.spring(tt - t0, omega, zeta) : fx.inOutCubic(fx.prog(tt, t0, dur)));
  const p = P(t), v = (p - P(t - 1 / 48)) * 48; const L = (i) => A[i] + (B[i] - A[i]) * p;
  const rot = Math.max(-0.2, Math.min(0.2, (lean * v * (B[0] - A[0])) / kit.w));
  return [L(0), L(1), L(2), rot];
}

// ---------- looks and type helpers (as in Reel 1 v9) ----------
function grainVignette(kit, S, t, vig = 0.55) {
  const g = kit.g, W = kit.w, H = kit.h;
  const v = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.78); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, `rgba(0,0,0,${vig})`); g.fillStyle = v; g.fillRect(-W * 0.1, -H * 0.1, W * 1.2, H * 1.2);
  const k = Math.floor(t * 15); g.save(); g.globalAlpha = 0.07; g.globalCompositeOperation = "overlay";
  const ox = (k * 137) % 512, oy = (k * 251) % 512; for (let x = -ox; x < W; x += 512) for (let y = -oy; y < H; y += 512) g.drawImage(S.grain, x, y); g.restore();
}
function captions(kit, S, t) {
  const g = kit.g, U = kit.U, W = kit.w; const c = S.chunks.find((c) => t >= c.at && t < c.until); if (!c || t > S.end + 0.3) return;
  const y = 770 * U, size = 40 * U; g.save(); g.font = `800 ${size}px Mukta`; g.letterSpacing = "0px"; g.textBaseline = "middle";
  const words = c.words.map((x) => CAP_SWAP[x.w] || x.w);
  const sp = g.measureText(" ").width, ws = words.map((s) => g.measureText(s).width); const total = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1);
  const sc = Math.min(1, (W * 0.86) / total); g.translate(W / 2, y); g.scale(sc, sc); let x = -total / 2;
  c.words.forEach((wd, i) => {
    const on = t >= wd.at, pop = on ? 1 + 0.1 * (1 - fx.outQuart((t - wd.at) / 0.18)) : 1; // a settle, not a bounce
    g.save(); g.translate(x + ws[i] / 2, 0); g.scale(pop, pop); g.textAlign = "center";
    g.lineWidth = size * 0.2; g.strokeStyle = "rgba(6,9,21,0.9)"; g.lineJoin = "round"; g.strokeText(words[i], 0, 0);
    g.fillStyle = on ? (wd.key ? C.marigold : C.star) : "rgba(245,240,230,0.5)"; g.fillText(words[i], 0, 0); g.restore(); x += ws[i] + sp;
  });
  g.restore();
}
/** the hook card: the cover words of cover-r2-flying-clocks, one Marigold word. Frame 0 = the cover; it leaves at
 *  2.6 s by sinking into its own line masks. */
function hookCard(kit, t) {
  const g = kit.g, U = kit.U, W = kit.w; const a = t < 2.6 ? 1 : 1 - fx.outQuart(fx.prog(t, 2.6, 0.55)); if (a <= 0) return;
  g.save(); g.globalAlpha = a; const gr = g.createLinearGradient(0, 470 * U, 0, 720 * U); gr.addColorStop(0, "rgba(6,9,21,0)"); gr.addColorStop(0.45, "rgba(6,9,21,0.72)"); gr.addColorStop(1, "rgba(6,9,21,0.8)");
  g.fillStyle = gr; g.fillRect(0, 470 * U, W, 260 * U); g.restore();
  [["THE CLOCKS CAME", 590], ["BACK *DISAGREEING*", 645]].forEach(([s, y], i) => {
    const k = t < 2.6 ? 0 : fx.inQuart(fx.prog(t, 2.6 + i * 0.07, 0.34)); if (k >= 1) return;
    g.save(); g.beginPath(); g.rect(0, (y - 54) * U, W, 72 * U); g.clip(); g.letterSpacing = "0px";
    richText(g, s, W / 2, (y + k * 64) * U, { size: 50 * U, font: "Anek", maxW: 500 * U }); g.restore();
  });
}
/** a tracked kicker with a short rule either side ("THE PLAN", "THE TWIST") */
function kicker(kit, t, t0, s, y, { color = C.mist, size = 16, out = Infinity } = {}) {
  const g = kit.g, U = kit.U, W = kit.w; if (t < t0) return;
  const w = fx.measure(g, s, { size: size * U, track: 0.2 }) / 2 + 14 * U;
  fx.rule(g, W / 2 - w - 46 * U, (y - size * 0.32) * U, W / 2 - w, t, t0, { from: "right", out }); fx.rule(g, W / 2 + w, (y - size * 0.32) * U, W / 2 + w + 46 * U, t, t0, { from: "left", out });
  fx.headline(g, { x: W / 2, y: y * U, size: size * U, lines: [s], t, t0: t0 + 0.08, face: "Mukta", track: 0.2, color, out });
}
/** a drawn "not equal" sign (no font has it in the brand faces): two bars and a slash that strokes on */
function notEqual(g, x, y, s, t, t0, { color = C.marigold, blink = true, out = Infinity } = {}) {
  if (t < t0) return; const U = g.canvas.height / 960; const [k, ko] = fx.env(t, t0, 0.4, out, 0.25); if (ko >= 1) return;
  const on = !blink || t < t0 + 0.6 || Math.floor((t - t0) * 2.4) % 2 === 0; // a slow blink, like a readout alarm
  g.save(); g.translate(x, y); g.globalAlpha *= (on ? 1 : 0.35) * (1 - ko); g.lineCap = "round";
  const w = s * 0.42, gap = s * 0.15, kb = fx.outQuart(k), ks = fx.outQuart(fx.prog(t, t0 + 0.15, 0.35));
  for (const pass of [0, 1]) {
    g.strokeStyle = pass ? color : HALO; g.lineWidth = pass ? s * 0.1 : s * 0.1 + 5 * U;
    g.beginPath(); g.moveTo(-w * kb, -gap); g.lineTo(w * kb, -gap); g.moveTo(-w * kb, gap); g.lineTo(w * kb, gap); g.stroke();
    if (ks > 0) { g.beginPath(); g.moveTo(-s * 0.2, s * 0.42); g.lineTo(-s * 0.2 + s * 0.4 * ks, s * 0.42 - s * 0.84 * ks); g.stroke(); }
  }
  g.restore();
}
/** a drawn plus or minus (strokes, not a glyph: a glyph with a halo reads as a chip); the bars stroke on from the centre */
function sign(g, x, y, s, kind, t, t0, { color = C.star, out = Infinity } = {}) {
  if (t < t0) return; const U = g.canvas.height / 960; const [k, ko] = fx.env(t, t0, 0.45, out, 0.25); if (ko >= 1) return;
  const kh = fx.outQuart(k), kv = fx.outQuart(fx.prog(t, t0 + 0.1, 0.4)), w = s * 0.5;
  g.save(); g.translate(x, y); g.globalAlpha *= 1 - ko; g.lineCap = "round";
  for (const pass of [0, 1]) {
    g.strokeStyle = pass ? color : HALO; g.lineWidth = pass ? s * 0.085 : s * 0.085 + 4 * U;
    g.beginPath(); g.moveTo(-w * kh, 0); g.lineTo(w * kh, 0); if (kind === "+" && kv > 0) { g.moveTo(0, -w * kv); g.lineTo(0, w * kv); } g.stroke();
  }
  g.restore();
}
/** a year that rolls from `from` to `to` (no thousands comma), rising out of its mask; the heist's timeline stamps */
function yearRoll(g, { x, y, size, t, t0, from, to, dur = 0.9, color = C.star, align = "center", prefix = "" }) {
  if (t < t0) return; const k = fx.outExpo(fx.prog(t, t0, dur)), kin = fx.outQuart(fx.prog(t, t0, 0.45));
  const num = typeof from === "number" && typeof to === "number";
  const v = num ? Math.round(from + (to - from) * k) : to, o = { size, face: "Anek", weight: 800, track: 0.01 };
  const wFinal = fx.measure(g, prefix + to, o);
  const x0 = align === "center" ? x - wFinal / 2 : align === "right" ? x - wFinal : x;
  g.save(); g.beginPath(); g.rect(-g.canvas.width, y - size * 1.02, g.canvas.width * 3, size * 1.38); g.clip();
  g.globalAlpha *= clamp01(kin * 2.5); fx.text(g, prefix + v, x0, y + (1 - kin) * size * 1.15, { ...o, color }); g.restore();
}
/** a side-view airliner silhouette (nose to +x), length ~ s * 100 px */
function plane(g, x, y, s, { rot = 0, color = C.star, flip = false, alpha = 1 } = {}) {
  const U = g.canvas.height / 960;
  g.save(); g.translate(x, y); g.rotate(rot); g.scale(s * (flip ? -1 : 1), s); g.globalAlpha *= alpha;
  const body = () => { g.beginPath(); g.moveTo(50, 0); g.quadraticCurveTo(46, -7, 34, -7); g.lineTo(-36, -7); g.lineTo(-48, -24); g.lineTo(-56, -24); g.lineTo(-50, -4); g.lineTo(-52, 2); g.lineTo(-30, 6); g.lineTo(34, 6); g.quadraticCurveTo(48, 6, 50, 0); g.closePath();
    g.moveTo(10, 2); g.lineTo(-16, 22); g.lineTo(-24, 22); g.lineTo(-10, 2); g.closePath(); };
  body(); g.strokeStyle = HALO; g.lineWidth = 6 * U / s; g.lineJoin = "round"; g.stroke(); body(); g.fillStyle = color; g.fill();
  g.fillStyle = "rgba(11,16,38,0.55)"; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(28 - i * 7, -2, 1.4, 0, Math.PI * 2); g.fill(); }
  g.restore();
}
/** streaks behind a moving thing: n lines of length len, flowing against the direction dir (1 = moving right) */
function speedLines(g, x, y, len, t, { dir = 1, n = 5, spread = 26, alpha = 0.8, speed = 3 } = {}) {
  const U = g.canvas.height / 960; g.save(); g.lineCap = "round";
  for (let i = 0; i < n; i++) {
    const ph = ((t * speed + i * 0.37) % 1 + 1) % 1, yy = y + (i - (n - 1) / 2) * (spread / n) * U, a = alpha * Math.sin(Math.PI * ph);
    const x0 = x - dir * (10 * U + ph * len * 0.5), x1 = x0 - dir * len * (0.6 + 0.4 * ((i * 0.53) % 1));
    g.strokeStyle = HALO; g.lineWidth = 4.5 * U; g.globalAlpha = a; g.beginPath(); g.moveTo(x0, yy); g.lineTo(x1, yy); g.stroke();
    g.strokeStyle = "rgba(220,235,255,1)"; g.lineWidth = 2 * U; g.stroke();
  }
  g.restore();
}
/** a semicircle meter (SPEED / HEIGHT) with a needle; v in -1..1 */
function meter(g, x, y, r, v, { label, sign: signKind, t, t0, color = C.star, signColor = C.star }) {
  if (t < t0) return; const U = g.canvas.height / 960, k = fx.outQuart(fx.prog(t, t0, 0.5));
  g.save(); g.globalAlpha *= clamp01(k * 2); g.lineCap = "round";
  fx.arcOn(g, x, y, r, 0.5 * k, { a0: Math.PI, color: "245,240,230", alpha: 0.85, width: 3 * U, head: false });
  for (let i = 0; i <= 10; i++) { const a = Math.PI + (i / 10) * Math.PI, l = i % 5 ? 8 : 15; g.strokeStyle = `rgba(245,240,230,${0.7 * k})`; g.lineWidth = (i % 5 ? 1.5 : 2.5) * U; g.beginPath(); g.moveTo(x + Math.cos(a) * (r - 6 * U), y + Math.sin(a) * (r - 6 * U)); g.lineTo(x + Math.cos(a) * (r - (6 + l) * U), y + Math.sin(a) * (r - (6 + l) * U)); g.stroke(); }
  const a = -Math.PI / 2 + v * Math.PI * 0.42 * k;
  for (const pass of [0, 1]) { g.strokeStyle = pass ? color : HALO; g.lineWidth = pass ? 3.5 * U : 8 * U; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * (r - 18 * U), y + Math.sin(a) * (r - 18 * U)); g.stroke(); }
  g.fillStyle = color; g.beginPath(); g.arc(x, y, 7 * U, 0, Math.PI * 2); g.fill();
  g.restore();
  sign(g, x, y - r - 34 * U, r * 0.36, signKind, t, t0 + 0.2, { color: signColor });
  fx.headline(g, { x, y: y + 34 * U, size: 17 * U, lines: [label], t, t0: t0 + 0.25, face: "Mukta", track: 0.2, color: C.mist });
}
/** clock hands that tick and settle (one damped overshoot: a physical hand, not text) */
function tickClock(c, s) {
  c.userData.set(s); const k = fx.spring(s - Math.floor(s), 38, 0.4);
  c.children[5].rotation.z = -((Math.floor(s) - 1 + k) / 60) * Math.PI * 2;
}

// ---------- the frame ----------
const FLAT = { mode: "flat", cam: { pos: [0, 0, 5], target: [0, 0, 0], bg: "#000" }, bloomStrength: 0 };
const INDIA = Math.PI / 2 - ((78 + 180) / 360) * Math.PI * 2;
function spaceEarth(B, S, t, cam, rot = INDIA, { ray = false, spin = 0 } = {}) {
  B({ mode: "space", cam, starGain: 1.1 }); S.earth.visible = true; S.earth.userData.update(t); const r = rot + 0.08 * Math.sin(t * 0.07) + spin;
  S.earth.children[0].rotation.y = r; S.earth.children[1].rotation.y = r + 0.02 * Math.sin(t * 0.05); S.earth.children[3].visible = ray;
}

export function frame(kit, S, t) {
  const s = sec(S, t), st = clamp01((t - s.t0) / Math.max(0.01, s.t1 - s.t0)), U = kit.U, g = kit.g, W = kit.w, H = kit.h, at = (word) => S.at(word, s.t0);
  const z = s.name === "hook" ? fx.pushZoom(t, -99, s.t1, "none", s.next && CUT[s.next.name]) : fx.pushZoom(t, s.t0, s.t1, CUT[s.name], s.next ? CUT[s.next.name] : "none");
  const B = (o, extra = 1) => {
    const zz = z * extra, oo = { ...o }; if (oo.mode !== "flat" && oo.cam) oo.cam = { ...oo.cam, fov: fx.fovFor(oo.cam.fov || 32, zz) };
    kit.begin(oo); S.zz = zz; g.save(); g.translate(W / 2, H / 2); g.scale(zz, zz); g.translate(-W / 2, -H / 2);
  };
  const scr = (p) => { const [x, y] = kit.toScreen(p); return [W / 2 + (x - W / 2) / S.zz, H / 2 + (y - H / 2) / S.zz]; };
  switch (s.name) {
    case "hook": { // frame 0 = the cover: the 1970s lab, IV-AI large with LOG 002, the hook card; then the boxes roll in
      B(FLAT); clipShot(kit, S, t, 1.04 + 0.03 * ease(st)); grainVignette(kit, S, t, 0.5);
      const zc = 1.04 + 0.03 * ease(st), tm = at("match");
      // IV-AI: cover spot -> peeking in at the doorway edge (right), leaning in
      const [x, y, sz, rot] = move(kit, t, 2.5, [W * (0.5 + 0.05 * Math.sin(t * 0.4)), 215 * U, 0.52 * W], [W * 0.9, 560 * U, 0.36 * W], { kind: "glide", dur: 1.0 });
      if (t > tm - 0.6) { fx.scrim(g, 0, 190 * U, 0.7 * fx.outQuart(fx.prog(t, tm - 0.6, 0.5))); }
      const box = track(kit, S, t, LAB_BOX, zc), rack = track(kit, S, t, LAB_RACK, zc);
      fx.reticle(g, box[0], box[1], t, tm - 0.25, { r: 30 * U, color: C.star });
      fx.reticle(g, rack[0], rack[1], t, tm - 0.1, { r: 30 * U, color: C.cyan });
      if (t > tm) { // the leader between the two readouts, the "not equal" on it
        const k = fx.outQuart(fx.prog(t, tm, 0.4)), mx = box[0] + (rack[0] - box[0]) * k, my = box[1] + (rack[1] - box[1]) * k;
        g.save(); g.setLineDash([5 * U, 6 * U]); g.lineDashOffset = -t * 18 * U; g.strokeStyle = "rgba(245,240,230,0.75)"; g.lineWidth = 1.6 * U; g.beginPath(); g.moveTo(box[0], box[1]); g.lineTo(mx, my); g.stroke(); g.restore();
      }
      drawIvai(kit, S, t, x, y, sz, { log: t < 2.2 ? "002" : null, look: t < 2.5 ? [0, 0.3] : [-0.7, -0.2], rot: t < 2.5 ? rot : -0.22 + rot });
      // the readout: FLOWN (not equal) LAB, at the top
      const yy = 128 * U, o = { size: 40 * U, face: "Anek", track: 0.01 };
      const wa = fx.measure(g, "FLOWN", o), wb = fx.measure(g, "LAB", o), gap = 70 * U, x0 = W / 2 - (wa + gap + wb) / 2;
      fx.headline(g, { x: x0, y: yy, size: 40 * U, lines: ["FLOWN"], t, t0: tm - 0.2, align: "left" });
      notEqual(g, x0 + wa + gap / 2, yy - 14 * U, 46 * U, t, tm + 0.05);
      fx.headline(g, { x: x0 + wa + gap, y: yy, size: 40 * U, lines: ["LAB"], t, t0: tm + 0.15, align: "left", color: C.cyan });
      fx.headline(g, { x: W / 2, y: 160 * U, size: 16 * U, lines: ["THE TIMES DON'T MATCH"], t, t0: tm + 0.35, face: "Mukta", track: 0.16, color: C.mist });
      hookCard(kit, t);
      break;
    }
    case "jet": { // rewind to 1971: the airliner bursts out of the dawn clouds; the year rolls back
      B(FLAT); clipShot(kit, S, t, 1.04 + 0.04 * ease(st)); grainVignette(kit, S, t, 0.45); fx.scrim(g, 0, 260 * U, 0.62);
      yearRoll(g, { x: W / 2, y: 150 * U, size: 104 * U, t, t0: s.t0 + 0.05, from: 2026, to: 1971, dur: 1.0, color: C.marigold });
      fx.rule(g, W / 2 - 80 * U, 176 * U, W / 2 + 80 * U, t, at("hafele") - 0.1, { from: "center" });
      fx.headline(g, { x: W / 2, y: 208 * U, size: 20 * U, lines: ["HAFELE & KEATING"], t, t0: at("hafele"), face: "Mukta", track: 0.18, color: C.star });
      break;
    }
    case "wing": { // paid clip: IV-AI glides beside the wing; the series ID
      B(FLAT); clipShot(kit, S, t, 1.02); grainVignette(kit, S, t, 0.4); fx.scrim(g, 0, 210 * U, 0.6);
      fx.tag(g, { x: W / 2, y: 58 * U, t, t0: s.t0 + 0.2, code: "LOG 002", label: "SEASON 1 · TIME", out: s.t1 - 0.3 });
      fx.headline(g, { x: W / 2, y: 136 * U, size: 42 * U, lines: ["TOLD LIKE A *HEIST*"], t, t0: at("heist") - 0.15, maxW: 480 * U });
      break;
    }
    case "cabin": { // the plan, Oct 1971: four atomic clocks strapped into seats; IV-AI peers in through a window
      B(FLAT); clipShot(kit, S, t, 1.03); grainVignette(kit, S, t, 0.45);
      const wn = track(kit, S, t, CAB_WIN, 1.03), tq = at("sawaal");
      // IV-AI in the window: clipped to the window's glass, it drifts in and peers
      const pk = fx.spring(t - (s.t0 + 0.8), 6, 0.6);
      if (pk > 0) { g.save(); g.beginPath(); g.ellipse(wn[0], wn[1], 33 * U, 52 * U, 0, 0, Math.PI * 2); g.clip(); drawIvai(kit, S, t, wn[0] + (1 - pk) * 70 * U, wn[1] + 6 * U, 92 * U, { look: [-0.8, 0.2], rot: -0.15 }); g.restore(); }
      fx.scrim(g, 0, 330 * U, 0.8);
      const out1 = tq - 0.3;
      kicker(kit, t, s.t0 + 0.15, "THE PLAN", 78, { out: out1 });
      yearRoll(g, { x: W / 2, y: 150 * U, size: 58 * U, t, t0: s.t0 + 0.3, from: 1971, to: 1971, dur: 0.1, prefix: "OCT " });
      fx.counter(g, { x: W / 2, y: 240 * U, size: 68 * U, t, t0: at("chaar"), dur: 0.6, to: 4, unit: "ATOMIC CLOCKS", unitScale: 0.3, color: C.marigold, sub: "ON COMMERCIAL FLIGHTS", subT0: at("commercial"), subSize: 16 * U, out: out1 });
      fx.headline(g, { x: W / 2, y: 228 * U, size: 32 * U, lines: ["DOES A MOVING PLANE'S", "CLOCK KEEP *OTHER TIME?*"], t, t0: tq, maxW: 490 * U });
      const bx = track(kit, S, t, CAB_BOX, 1.03);
      fx.callout(g, { pts: [bx, [bx[0] - 70 * U, bx[1] - 70 * U], [28 * U, bx[1] - 70 * U]], side: "tail", label: "CESIUM CLOCK", sub: "STRAPPED IN", t, t0: at("atomic") + 0.1, out: tq - 0.2 });
      break;
    }
    case "sr1905": { // Einstein 1905: the plane's clock runs slow, next to a ground clock
      B({ mode: "space", cam: { pos: [0, 0, 7], target: [0, 0, 0], fov: 40 }, starGain: 1.3 });
      S.big.visible = true; S.big.scale.setScalar(1); S.big.position.set(0, 1.25, 0); tickClock(S.big, (t - s.t0) * 0.72 + 30);
      S.ground.visible = true; S.ground.position.set(0, -1.25, 0); tickClock(S.ground, (t - s.t0) + 30); grainVignette(kit, S, t, 0.5);
      const [bx, by] = scr([0, 1.25, 0]), br = scr([0.8, 1.25, 0])[0] - bx, [gx, gy] = scr([0, -1.25, 0]);
      speedLines(g, bx - br - 6 * U, by, 120 * U, t, { n: 7, spread: 120, alpha: 0.55 * fx.outQuart(fx.prog(t, s.t0, 0.6)) });
      const d = 0.72 * br * 1.04;
      fx.callout(g, { pts: [[bx + d, by - d], [bx + d + 34 * U, by - d - 34 * U], [W - 22 * U, by - d - 34 * U]], side: "tail", label: "IN THE PLANE", color: C.cyan, t, t0: s.t0 + 0.35 });
      fx.callout(g, { pts: [[gx - d, gy - d], [gx - d - 34 * U, gy - d - 34 * U], [22 * U, gy - d - 34 * U]], side: "tail", label: ["ON THE", "GROUND"], t, t0: s.t0 + 0.6 });
      fx.headline(g, { x: W / 2, y: 448 * U, size: 16 * U, lines: ["EINSTEIN, 1905"], t, t0: at("1905") - 0.1, face: "Mukta", track: 0.22, color: C.mist });
      fx.headline(g, { x: W / 2, y: 494 * U, size: 38 * U, lines: ["MOVING CLOCK: *SLOW*"], t, t0: at("slow") - 0.2, maxW: 470 * U });
      fx.headline(g, { x: W / 2, y: 522 * U, size: 15 * U, lines: ["AS SEEN FROM OUTSIDE"], t, t0: at("bahar"), face: "Mukta", track: 0.14, color: C.star });
      break;
    }
    case "sr1915": { // Einstein 1915: the plane climbs out of the gravity glow; higher up, the clock runs fast
      const k = ease(st); spaceEarth(B, S, t, { pos: [0, 0, 3.2], target: [0, 1.6 - 0.1 * k, 0], fov: 38 });
      grainVignette(kit, S, t, 0.45);
      const [ex, ey] = scr([0, 0, 0]), R = scr([0, 1, 0]); const rE = Math.abs(ey - R[1]);
      // gravity: rings above the limb, strongest near the ground, fading with height
      g.save(); for (let i = 0; i < 6; i++) { const rr = rE + (22 + i * 46) * U + 6 * U * Math.sin(t * 2 - i), a = 0.42 * Math.pow(0.66, i) * fx.outQuart(fx.prog(t, s.t0 + i * 0.08, 0.6));
        g.strokeStyle = `rgba(127,227,255,${a})`; g.lineWidth = (5 - i * 0.6) * U; g.beginPath(); g.arc(ex, ey, rr, Math.PI * 1.15, Math.PI * 1.85); g.stroke(); } g.restore();
      const kc = fx.inOutCubic(fx.prog(t, s.t0 + 0.3, Math.max(1, s.t1 - s.t0 - 0.6))), px = W * (0.24 + 0.4 * kc), py = (650 - 330 * kc) * U;
      speedLines(g, px - 30 * U, py + 4 * U, 60 * U, t, { n: 4, spread: 18, alpha: 0.6 });
      plane(g, px, py, 0.9 * U, { rot: -0.32 });
      // the plane's clock: a small cyan dial whose hand speeds up as it climbs
      const dx = px + 10 * U, dy = py - 46 * U, hand = (t - s.t0) * (2 + 5 * kc);
      g.save(); g.strokeStyle = HALO; g.lineWidth = 6 * U; g.beginPath(); g.arc(dx, dy, 16 * U, 0, Math.PI * 2); g.stroke(); g.strokeStyle = C.cyan; g.lineWidth = 2.4 * U; g.stroke();
      g.beginPath(); g.moveTo(dx, dy); g.lineTo(dx + Math.sin(hand) * 12 * U, dy - Math.cos(hand) * 12 * U); g.stroke(); g.restore();
      kicker(kit, t, at("1915") - 0.1, "EINSTEIN, 1915", 84);
      fx.headline(g, { x: W / 2, y: 140 * U, size: 38 * U, lines: ["HIGHER UP,", "CLOCK RUNS *FAST*"], t, t0: at("upar") });
      fx.headline(g, { x: W / 2, y: 232 * U, size: 16 * U, lines: ["WHERE GRAVITY IS WEAKER"], t, t0: at("gravity"), face: "Mukta", track: 0.14, color: C.mist });
      break;
    }
    case "catch": { // speed (-) and height (+) on two meters, the needles wrestling; IV-AI looks from one to the other
      B({ mode: "space", cam: { pos: [0, 0, 7], target: [0, 0, 0], fov: 40 }, starGain: 1.0 }); grainVignette(kit, S, t, 0.5);
      const tw = at("jeetega"), ta = at("atomic");
      const wr = Math.sin((t - s.t0) * 5.3) * 0.25 + Math.sin((t - s.t0) * 2.1) * 0.15; // the wrestle
      meter(g, W * 0.27, 400 * U, 92 * U, -0.55 + wr, { label: "SPEED", sign: "-", t, t0: s.t0 + 0.2, color: C.cyan });
      meter(g, W * 0.73, 400 * U, 92 * U, 0.55 + wr, { label: "HEIGHT", sign: "+", t, t0: at("height") - 0.1 });
      fx.headline(g, { x: W / 2, y: 140 * U, size: 54 * U, lines: ["WHO *WINS?*"], t, t0: tw - 0.1 });
      fx.headline(g, { x: W / 2, y: 182 * U, size: 16 * U, lines: ["A GAP ONLY ATOMIC CLOCKS CAN CATCH"], t, t0: ta, face: "Mukta", track: 0.12, color: C.mist, maxW: 500 * U });
      const [x, y, sz, rot] = move(kit, t, s.t0 + 0.1, [W * 0.5, 980 * U, 0.34 * W], [W * 0.5, 600 * U, 0.34 * W]);
      drawIvai(kit, S, t, x, y, sz, { look: [Math.sin((t - s.t0) * 1.6) * 0.8, -0.3], rot, brows: t > tw ? "up" : undefined });
      break;
    }
    case "twist": { // pull out: Earth spins west to east
      const k = ease(st); spaceEarth(B, S, t, { pos: [-3.4, 0.6, 8.0 - 0.4 * k], target: [0, 0, 0], fov: 38 }, INDIA, { spin: (t - s.t0) * 0.5 });
      grainVignette(kit, S, t, 0.45);
      const [ex, ey] = scr([0, 0, 0]), rE = Math.abs(scr([0, 1, 0])[1] - ey);
      const ka = fx.outQuart(fx.prog(t, at("west") - 0.2, 0.9)), rx = rE * 1.18, ry = rE * 0.26;
      if (ka > 0) { // the spin arrow: the front half of an ellipse round the globe, drawn on west -> east
        const a1 = Math.PI - Math.PI * ka;
        g.save(); g.lineCap = "round"; for (const pass of [0, 1]) { g.strokeStyle = pass ? C.star : HALO; g.lineWidth = pass ? 3 * U : 7 * U; g.beginPath(); g.ellipse(ex, ey + 18 * U, rx, ry, 0, Math.PI, a1, true); g.stroke(); }
        const hx = ex + Math.cos(a1) * rx, hy = ey + 18 * U + Math.sin(a1) * ry, ang = Math.atan2(Math.cos(a1) * ry, -Math.sin(a1) * rx) + Math.PI;
        g.translate(hx, hy); g.rotate(ang); g.fillStyle = C.star; g.strokeStyle = HALO; g.lineWidth = 3 * U; g.beginPath(); g.moveTo(10 * U, 0); g.lineTo(-8 * U, -8 * U); g.lineTo(-8 * U, 8 * U); g.closePath(); g.stroke(); g.fill(); g.restore();
      }
      fx.headline(g, { x: ex - rx * 0.62, y: ey + rE + 44 * U, size: 17 * U, lines: ["WEST"], t, t0: at("west"), face: "Mukta", track: 0.2, color: C.star });
      fx.headline(g, { x: ex + rx * 0.62, y: ey + rE + 44 * U, size: 17 * U, lines: ["EAST"], t, t0: at("east"), face: "Mukta", track: 0.2, color: C.star });
      kicker(kit, t, at("twist") - 0.1, "THE TWIST", 84, { color: C.marigold });
      fx.headline(g, { x: W / 2, y: 140 * U, size: 36 * U, lines: ["EARTH ITSELF SPINS,", "WEST TO EAST"], t, t0: at("earth") });
      break;
    }
    case "planes": { // seen from Earth's centre: the eastbound plane is faster than Earth, the westbound slower
      const sp = S.secs.find((x) => x.name === "twist"); const t0w = sp ? sp.t0 : s.t0;
      spaceEarth(B, S, t, { pos: [-3.4, 0.6, 7.6], target: [0, 0, 0], fov: 38 }, INDIA, { spin: (t - t0w) * 0.5 });
      grainVignette(kit, S, t, 0.45);
      const [ex, ey] = scr([0, 0, 0]), rE = Math.abs(scr([0, 1, 0])[1] - ey);
      const te = at("east"), tw = at("west");
      const pe = [ex + 30 * U + 6 * U * Math.sin(t * 2), ey - rE * 0.38], pw = [ex - 30 * U - 2 * U * Math.sin(t * 2), ey + rE * 0.36];
      const ke = fx.outQuart(fx.prog(t, te - 0.2, 0.5)), kw = fx.outQuart(fx.prog(t, tw - 0.2, 0.5));
      if (ke > 0) { speedLines(g, pe[0] - 34 * U, pe[1] + 2 * U, 120 * U, t, { n: 6, spread: 30, alpha: 0.9 * ke, speed: 3.2 }); plane(g, pe[0], pe[1], 0.62 * U, { alpha: ke }); }
      if (kw > 0) { speedLines(g, pw[0] + 34 * U, pw[1] + 2 * U, 26 * U, t, { dir: -1, n: 4, spread: 18, alpha: 0.8 * kw, speed: 1.2 }); plane(g, pw[0], pw[1], 0.62 * U, { flip: true, alpha: kw }); }
      fx.headline(g, { x: W / 2, y: 92 * U, size: 16 * U, lines: ["SEEN FROM EARTH'S CENTRE"], t, t0: s.t0 + 0.1, face: "Mukta", track: 0.2, color: C.mist });
      fx.callout(g, { pts: [[pe[0] - 8 * U, pe[1] - 14 * U], [250 * U, 196 * U], [24 * U, 196 * U]], side: "tail", label: "EASTBOUND", sub: "FASTER THAN EARTH", color: C.marigold, t, t0: te + 0.1 });
      fx.callout(g, { pts: [[pw[0] + 8 * U, pw[1] + 14 * U], [290 * U, 676 * U], [W - 24 * U, 676 * U]], side: "tail", label: "WESTBOUND", sub: "SLOWER THAN EARTH", t, t0: tw + 0.1 });
      break;
    }
    case "bet": { // the prediction: east loses, west gains
      B({ mode: "space", cam: { pos: [0, 0, 7], target: [0, 0, 0], fov: 40 }, starGain: 1.1 }); grainVignette(kit, S, t, 0.5);
      kicker(kit, t, at("prediction") - 0.1, "THE BET: PREDICTION", 92, { color: C.star });
      const te = at("east"), tw = at("west");
      [[W * 0.28, "EAST TRIP", "-", "CLOCKS LOSE TIME", te, C.cyan], [W * 0.72, "WEST TRIP", "+", "CLOCKS GAIN TIME", tw, C.marigold]].forEach(([x, a, sgn, b, t0, col]) => {
        fx.headline(g, { x, y: 196 * U, size: 18 * U, lines: [a], t, t0, face: "Mukta", track: 0.2, color: C.star });
        sign(g, x, 286 * U, 96 * U, sgn, t, t0 + 0.1, { color: col });
        fx.rule(g, x - 70 * U, 362 * U, x + 70 * U, t, t0 + 0.3, { from: "center" });
        fx.headline(g, { x, y: 392 * U, size: 15 * U, lines: [b], t, t0: t0 + 0.4, face: "Mukta", track: 0.12, color: C.mist });
      });
      const [x, y, sz, rot] = move(kit, t, s.t0 + 0.1, [W * 0.5, 1000 * U, 0.36 * W], [W * 0.5, 590 * U, 0.36 * W]);
      drawIvai(kit, S, t, x, y, sz, { look: t < tw ? [-0.7, -0.3] : [0.7, -0.3], rot });
      break;
    }
    case "lab2": { // result day: back to the frame-0 lab, the boxes compared with the US Naval Observatory's clocks
      B(FLAT); clipShot(kit, S, t, 1.06); grainVignette(kit, S, t, 0.5); fx.scrim(g, 0, 300 * U, 0.82);
      kicker(kit, t, s.t0 + 0.2, "RESULT DAY", 78, { color: C.star });
      fx.headline(g, { x: W / 2, y: 132 * U, size: 32 * U, lines: ["COMPARED WITH THE", "US NAVAL OBSERVATORY"], t, t0: at("compare") - 0.4, maxW: 490 * U });
      fx.headline(g, { x: W / 2, y: 206 * U, size: 16 * U, lines: ["THE REFERENCE TIME SCALE"], t, t0: at("compare") + 0.2, face: "Mukta", track: 0.12, color: C.mist });
      const box = track(kit, S, t, LAB_BOX, 1.06), rack = track(kit, S, t, LAB_RACK, 1.06), tr = at("din") - 0.2;
      fx.reticle(g, box[0], box[1], t, tr, { r: 30 * U, color: C.star }); fx.reticle(g, rack[0], rack[1], t, tr + 0.15, { r: 30 * U, color: C.cyan });
      notEqual(g, (box[0] + rack[0]) / 2 + 58 * U, (box[1] + rack[1]) / 2, 40 * U, t, at("compare"));
      const [x, y, sz, rot] = move(kit, t, s.t0 + 0.3, [W * 1.2, 560 * U, 0.34 * W], [W * 0.9, 560 * U, 0.34 * W]);
      drawIvai(kit, S, t, x, y, sz, { look: [-0.7, -0.2], rot: -0.22 + rot });
      break;
    }
    case "reveal": { // KEY: -59 ns and +273 ns land big; the predicted -40 / +275 slide in beside them
      const w273 = at("273");
      B({ mode: "space", cam: { pos: [0, 0, 7], target: [0, 0, 0], fov: 40 }, starGain: 1.2 }, 1 + 0.03 * fx.outQuart(fx.prog(t, w273, 1.4))); grainVignette(kit, S, t, 0.5);
      const w59 = at("59"), tp = at("prediction"), w40 = at("40"), w275 = at("275"), xL = 42 * U, xR = W - 34 * U;
      fx.headline(g, { x: xL, y: 96 * U, size: 16 * U, lines: ["MEASURED"], t, t0: s.t0 + 0.2, face: "Mukta", track: 0.22, color: C.star, align: "left" });
      fx.rule(g, xL, 108 * U, xL + 120 * U, t, s.t0 + 0.3, { from: "left" });
      // east row
      fx.headline(g, { x: xL, y: 168 * U, size: 16 * U, lines: ["EAST TRIP"], t, t0: at("east") - 0.1, face: "Mukta", track: 0.2, color: C.mist, align: "left" });
      fx.counter(g, { x: xL, y: 262 * U, size: 92 * U, t, t0: w59 - 0.1, dur: 0.7, from: 0, to: -59, unit: "ns", unitScale: 0.4, color: C.star, align: "left", hit: w59 + 0.6 });
      // west row: the key number
      fx.headline(g, { x: xL, y: 360 * U, size: 16 * U, lines: ["WEST TRIP"], t, t0: at("west") - 0.1, face: "Mukta", track: 0.2, color: C.mist, align: "left" });
      fx.shock(g, 150 * U, 420 * U, t, w273 + 0.55, { r1: 190 * U });
      fx.counter(g, { x: xL, y: 470 * U, size: 112 * U, t, t0: w273 - 0.1, dur: 0.8, from: 0, to: 273, prefix: "+", unit: "ns", unitScale: 0.4, color: C.marigold, unitColor: C.marigold, align: "left", hit: w273 + 0.55 });
      // predicted: slides in from the right beside each measured number
      const slide = (t0) => (1 - fx.outQuart(fx.prog(t, t0, 0.55))) * 80 * U;
      if (t > tp - 0.2) { g.save(); g.translate(slide(tp - 0.2), 0); fx.headline(g, { x: xR, y: 96 * U, size: 16 * U, lines: ["PREDICTED"], t, t0: tp - 0.2, face: "Mukta", track: 0.22, color: C.mist, align: "right" }); g.restore(); fx.rule(g, xR - 120 * U, 108 * U, xR, t, tp - 0.1, { from: "right" }); }
      if (t > w40 - 0.1) { g.save(); g.translate(slide(w40 - 0.1), 0); fx.counter(g, { x: xR, y: 252 * U, size: 46 * U, t, t0: w40 - 0.1, dur: 0.5, from: -40, to: -40, unit: "ns", unitScale: 0.42, color: C.mist, unitColor: C.mist, align: "right" }); g.restore(); }
      if (t > w275 - 0.1) { g.save(); g.translate(slide(w275 - 0.1), 0); fx.counter(g, { x: xR, y: 452 * U, size: 46 * U, t, t0: w275 - 0.1, dur: 0.5, from: 275, to: 275, prefix: "+", unit: "ns", unitScale: 0.42, color: C.mist, unitColor: C.mist, align: "right" }); g.restore(); }
      const [x, y, sz, rot] = move(kit, t, s.t0 + 0.2, [W * 0.5, 1000 * U, 0.3 * W], [W * 0.5, 620 * U, 0.3 * W]);
      drawIvai(kit, S, t, x, y, sz, { eyes: t > w273 + 0.6 ? "happy" : undefined, glint: w273 + 0.6, rot });
      break;
    }
    case "billion": { // a nanosecond = one billionth of a second: one second splits into slivers
      B({ mode: "space", cam: { pos: [0, 0, 7], target: [0, 0, 0], fov: 40 }, starGain: 1.0 }); grainVignette(kit, S, t, 0.5);
      const tn = at("nanosecond"), tb = at("one-billionth"), tc = at("itna");
      fx.headline(g, { x: W / 2, y: 150 * U, size: 76 * U, lines: ["1 ns"], t, t0: tn - 0.1 });
      fx.headline(g, { x: W / 2, y: 196 * U, size: 18 * U, lines: ["ONE BILLIONTH OF A SECOND"], t, t0: tb - 0.2, face: "Mukta", track: 0.14, color: C.mist });
      // the bar: 1 second; it splits 10, 100, 1,000 ... ways until it reads as a texture
      const x0 = 50 * U, x1 = W - 50 * U, y0 = 300 * U, h = 56 * U, kb = fx.outQuart(fx.prog(t, s.t0 + 0.2, 0.5));
      if (kb > 0) {
        fx.headline(g, { x: x0, y: y0 - 12 * U, size: 16 * U, lines: ["1 SECOND"], t, t0: s.t0 + 0.3, face: "Mukta", track: 0.2, color: C.star, align: "left" });
        g.save(); g.fillStyle = "rgba(245,240,230,0.92)"; g.fillRect(x0, y0, (x1 - x0) * kb, h); g.restore();
        const lv = 3 * fx.inOutCubic(fx.prog(t, tn + 0.2, Math.max(1.2, tb - tn + 0.6))); // 0..3 = 1 .. 1000 slices drawn
        for (let L = 1; L <= 3; L++) { const a = clamp01(lv - (L - 1)); if (a <= 0) continue; const n = Math.pow(10, L);
          g.save(); g.strokeStyle = `rgba(11,16,38,${0.85 * a})`; g.lineWidth = Math.max(0.6, (2.6 - L * 0.6)) * U; g.beginPath();
          for (let i = 1; i < n; i++) { if (L > 1 && i % 10 === 0) continue; const x = x0 + ((x1 - x0) * i) / n; g.moveTo(x, y0 + (L === 1 ? 0 : h * (0.15 * (L - 1)))); g.lineTo(x, y0 + h - (L === 1 ? 0 : h * (0.15 * (L - 1)))); } g.stroke(); g.restore(); }
        // the magnifier: one sliver pulled out and labelled
        const km = fx.outQuart(fx.prog(t, tb, 0.6));
        if (km > 0) { const sx = x0 + (x1 - x0) * 0.37, ty = y0 + h + 90 * U * km;
          g.save(); g.globalAlpha = km; g.fillStyle = C.marigold; g.fillRect(sx - 1.5 * U, y0 + h + 10 * U, 3 * U, (ty - y0 - h - 10 * U)); g.restore();
          fx.headline(g, { x: sx, y: ty + 34 * U, size: 26 * U, lines: ["1 / 1,000,000,000"], t, t0: tb + 0.2, color: C.marigold, align: "center" }); }
      }
      fx.headline(g, { x: W / 2, y: 590 * U, size: 30 * U, lines: ["TINY, YET CLOSE", "TO THE THEORY"], t, t0: tc, out: Infinity });
      break;
    }
    case "timeline": { // 1972 onward: the timeline stamps tick forward; a drawn journal page; newer clocks glow
      B({ mode: "space", cam: { pos: [0, 0, 7], target: [0, 0, 0], fov: 40 }, starGain: 1.0 }); grainVignette(kit, S, t, 0.5);
      const t72 = at("1972"), tl = at("baad"), tc = at("confirm");
      const nodes = [{ y: 150, yr: "OCT 1971", lab: "THE FLIGHTS", t0: s.t0 + 0.15 }, { y: 270, yr: "1972", lab: "PUBLISHED IN SCIENCE", t0: t72 - 0.1 },
        { y: 400, yr: "2010", lab: "NIST: CLOCKS 33 CM APART", t0: tl }, { y: 520, yr: "2022", lab: "JILA: ACROSS 1 MM", t0: tc - 0.3 }];
      const xr = 62 * U, cur = nodes.reduce((a, n, i) => (t >= n.t0 ? i : a), 0);
      // the spine draws down to the latest stamp
      const yEnd = (nodes[cur].y + 0) * U, kk = fx.outQuart(fx.prog(t, nodes[cur].t0, 0.5)), yPrev = (cur ? nodes[cur - 1].y : nodes[0].y - 30) * U;
      g.save(); g.lineCap = "round"; g.strokeStyle = HALO; g.lineWidth = 5 * U; g.beginPath(); g.moveTo(xr, (nodes[0].y - 30) * U); g.lineTo(xr, yPrev + (yEnd - yPrev) * kk); g.stroke(); g.strokeStyle = "rgba(169,177,214,0.75)"; g.lineWidth = 2 * U; g.stroke(); g.restore();
      nodes.forEach((n, i) => {
        if (t < n.t0) return; const y = n.y * U, k = fx.outQuart(fx.prog(t, n.t0, 0.4)), active = i === cur;
        g.save(); g.fillStyle = active ? C.marigold : C.star; g.strokeStyle = HALO; g.lineWidth = 4 * U; g.beginPath(); g.arc(xr, y - 12 * U, 7 * U * k, 0, Math.PI * 2); g.stroke(); g.fill(); g.restore();
        if (i >= 2) fx.ripple(g, xr, y - 12 * U, t, { color: "127,227,255", r0: 9 * U, r1: 30 * U, n: 2, alpha: 0.6 }); // newer clocks glow
        yearRoll(g, { x: xr + 24 * U, y, size: 40 * U, t, t0: n.t0, from: n.yr, to: n.yr, dur: 0.1, align: "left", color: active ? C.marigold : C.star });
        fx.headline(g, { x: xr + 26 * U, y: y + 26 * U, size: 16 * U, lines: [n.lab], t, t0: n.t0 + 0.15, face: "Mukta", track: 0.1, color: C.star, align: "left" });
      });
      // the journal page: drawn, only "Science, 1972" on it (no scan); it flutters in at 1972 and leaves at "baad"
      const pp = fx.spring(t - t72, 6.5, 0.6), po = fx.inQuart(fx.prog(t, tl - 0.2, 0.4));
      if (t > t72 && po < 1) { g.save(); g.translate(W * 0.74 + (1 - pp) * W * 0.6 + po * W * 0.6, (250 + 10 * Math.sin(t * 1.3)) * U); g.rotate(0.06 + 0.5 * (1 - pp) + 0.03 * Math.sin(t) + po * 0.5);
        g.fillStyle = "#F2EAD8"; g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 20 * U; g.fillRect(-82 * U, -108 * U, 164 * U, 216 * U); g.shadowBlur = 0;
        g.fillStyle = "#3a3226"; g.letterSpacing = "0px"; g.textAlign = "center"; g.font = `800 ${30 * U}px Anek`; g.fillText("Science", 0, -66 * U); g.font = `800 ${16 * U}px Mukta`; g.fillText("1972", 0, -42 * U);
        g.strokeStyle = "rgba(58,50,38,0.35)"; g.lineWidth = 2 * U; for (let i = 0; i < 8; i++) { g.beginPath(); g.moveTo(-64 * U, (-14 + i * 15) * U); g.lineTo((64 - (i % 3) * 22) * U, (-14 + i * 15) * U); g.stroke(); } g.restore(); }
      const [x, y, sz, rot] = move(kit, t, tl + 0.2, [W * 1.25, 640 * U, 0.3 * W], [W * 0.8, 640 * U, 0.3 * W]);
      drawIvai(kit, S, t, x, y, sz, { look: [-0.7, -0.2], rot });
      break;
    }
    case "flight": { // the getaway: your Delhi-Mumbai flight; IV-AI flies alongside, mirroring the 1971 shot
      B(FLAT); clipShot(kit, S, t, 1.05 + 0.03 * ease(st)); grainVignette(kit, S, t, 0.45); fx.scrim(g, 0, 250 * U, 0.66);
      fx.headline(g, { x: W / 2, y: 124 * U, size: 46 * U, lines: ["DELHI TO *MUMBAI*"], t, t0: at("delhi") - 0.1, maxW: 490 * U });
      fx.headline(g, { x: W / 2, y: 166 * U, size: 18 * U, lines: ["SAME KIND OF JET. SAME PHYSICS."], t, t0: at("wahi"), face: "Mukta", track: 0.12, color: C.star, maxW: 490 * U });
      const [x, y, sz, rot] = move(kit, t, s.t0 + 0.4, [W * 1.3, 330 * U, 0.26 * W], [W * 0.76, 300 * U, 0.26 * W], { omega: 6 });
      drawIvai(kit, S, t, x, y, sz, { look: [-0.6, 0.3], rot: -0.1 + rot });
      break;
    }
    case "watch": { // your wristwatch ticks on, unbothered: the gap is far too small for it
      B({ mode: "space", cam: { pos: [0, 0, 7], target: [0, 0, 0], fov: 40 }, starGain: 0.7 });
      const sIn = fx.outQuart(fx.prog(t, s.t0, 0.6)); S.big.visible = true; S.big.position.set(0, 0.45 - 0.1 * (1 - sIn), 0); S.big.scale.setScalar(0.85 + 0.15 * sIn); tickClock(S.big, t - s.t0 + 17);
      const [cx, cy] = scr([0, 0.45, 0]), r = (scr([0.8, 0.45, 0])[0] - cx) * S.big.scale.x;
      // the strap (drawn outside the case only): two leather bands with stitching
      g.save(); g.globalAlpha = sIn; const sw = r * 0.82;
      for (const dir of [-1, 1]) { const ya = cy + dir * r * 0.98, yb = cy + dir * (r + 96 * U); g.fillStyle = "#3b2416"; g.beginPath(); g.moveTo(cx - sw / 2, ya); g.lineTo(cx + sw / 2, ya); g.lineTo(cx + sw / 2 * 0.9, yb); g.lineTo(cx - sw / 2 * 0.9, yb); g.closePath(); g.fill();
        g.strokeStyle = "rgba(255,215,160,0.35)"; g.lineWidth = 1.2 * U; g.setLineDash([4 * U, 4 * U]); g.beginPath(); g.moveTo(cx - sw / 2 + 7 * U, ya); g.lineTo(cx - sw / 2 * 0.9 + 7 * U, yb); g.moveTo(cx + sw / 2 - 7 * U, ya); g.lineTo(cx + sw / 2 * 0.9 - 7 * U, yb); g.stroke(); g.setLineDash([]); }
      g.restore();
      grainVignette(kit, S, t, 0.55);
      fx.headline(g, { x: W / 2, y: 92 * U, size: 32 * U, lines: ["YOUR CLOCK RUNS", "A *LITTLE* DIFFERENT TOO"], t, t0: at("tumhara") - 0.1, maxW: 490 * U });
      fx.headline(g, { x: W / 2, y: 690 * U, size: 20 * U, lines: ["TOO SMALL FOR ANY WRISTWATCH"], t, t0: at("wristwatch") - 0.3, face: "Mukta", track: 0.12, color: C.star, maxW: 490 * U });
      break;
    }
    case "loop": { // paid clip: IV-AI loops round Earth and winks ("bina ticket ke")
      B(FLAT); clipShot(kit, S, t, 1.02); grainVignette(kit, S, t, 0.4); fx.scrim(g, 0, 230 * U, 0.6);
      const tm = at("main");
      fx.headline(g, { x: W / 2, y: 110 * U, size: 34 * U, lines: ["THE CLOCKS:", "*2 TRIPS* ROUND THE WORLD"], t, t0: s.t0 + 0.2, out: tm - 0.35, maxW: 490 * U });
      fx.headline(g, { x: W / 2, y: 110 * U, size: 34 * U, lines: ["ME: EVERY DAY.", "*NO TICKET.*"], t, t0: tm, maxW: 490 * U });
      break;
    }
    case "tease": { // tomorrow's story; the end card (headline style, no pill)
      const k = ease(st); spaceEarth(B, S, t, { pos: [0, 0.3, 6 + 0.5 * k], target: [0, -0.4, 0], fov: 38 }); grainVignette(kit, S, t, 0.45);
      const [x, y, sz] = move(kit, t, s.t0, [W / 2, 400 * U, 0.3 * W], [W / 2, 330 * U, 0.42 * W], { kind: "glide", dur: 0.9 });
      drawIvai(kit, S, t, x, y, sz, { eyes: "happy", rot: 0.12 * Math.sin(t * 3) });
      const wk = at("kal");
      fx.tag(g, { x: W / 2, y: 74 * U, t, t0: wk - 0.05, code: "TOMORROW · LOG 003", label: "" });
      fx.headline(g, { x: W / 2, y: 124 * U, size: 30 * U, lines: ["THE PARTICLES THAT", "SHOULDN'T REACH YOU"], t, t0: wk + 0.3, maxW: 480 * U });
      const e0 = S.end + 0.2;
      fx.headline(g, { x: W / 2, y: 640 * U, size: 44 * U, lines: ["*IV-AI* BRAHMAND"], t, t0: e0 });
      fx.headline(g, { x: W / 2, y: 700 * U, size: 20 * U, lines: ["+ FOLLOW"], t, t0: e0 + 0.35, face: "Mukta", track: 0.26, color: C.star });
      fx.rule(g, W / 2 - 58 * U, 712 * U, W / 2 + 58 * U, t, e0 + 0.5, { from: "center", color: C.star, width: 2 * U });
      break;
    }
  }
  g.restore(); // the camera push
  fx.cutFx(kit, t, S.cuts);
  g.letterSpacing = "0px"; pill(g, "Earth maps: Solar System Scope, CC BY 4.0", W - 14 * U, 942 * U, { size: 9 * U, align: "right", bg: "rgba(0,0,0,0)", fg: "rgba(169,177,214,0.72)" }); // the credit line: the only pill (transparent)
  captions(kit, S, t);
  return kit.finish();
}
