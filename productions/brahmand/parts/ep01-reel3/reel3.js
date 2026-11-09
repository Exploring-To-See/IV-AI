// IV-AI Brahmand, Reel 3 ("IV-AI's log", LOG 003, WEEK1.md draft 3): These shouldn't get past 660 m. A mystery shape.
// Kit timeline: setup(kit, {voices, mouth}) and frame(kit, S, t). Structure, look and motion follow Reel 1 v9
// (parts/ep01-reel1-v9/reel1.js, approved by Ishan on 9 Nov): fx.mjs type and cuts, word-keyed cues with S.at(word, s.t0).
// Shots follow WEEK1.md "Reel 3" rows 1 to 18 and production/PRODUCTION-PLAN.md "Reel 3" (T11 brief, team 2026-11-08-brahmand-week1).
// Paid clips used (production/clips-w1/, frames in work/clips/<name>/): limb (row 2), bench (rows 7 and 13), ooty (row 14),
// chai (row 16), hills (row 1b: frames 1 to 24 only, the first 1.0 s, because the model added an aurora later in the clip).
// Frame 0 = the cover: kit only (night sky, painted Nilgiri ridges, IV-AI with LOG 003, a falling muon and its 2.2 µs
// timer, the 660 m ruler, the hook card). Timings come from work/voices.json (ESTIMATED until the voice exists).
import { C, ease, clamp01 } from "/templates/brahmand-kit/kit/core.js";
import { earth } from "/templates/brahmand-kit/kit/props.js";
import * as fx from "/templates/brahmand-kit/kit/fx.mjs";

const ART = "/productions/brahmand/style-frame/assets/art";
const loadImg = (src) => new Promise((r, e) => { const i = new Image(); i.onload = () => r(i); i.onerror = e; i.src = src; });
const norm = (s) => s.replace(/[,.:?!]+$/, "").toLowerCase(); // trailing punctuation only, so "2.2" and "4.6" stay themselves

// how each shot is entered (the cut INTO that shot): whip, zoom (through), rise, sweep (light), none (continuous)
const CUT = { hills: "zoom", limb: "rise", shower: "zoom", timer: "whip", ruler: "sweep", gone: "none", bench: "whip", alt: "rise", evidence: "none",
  speed: "whip", key: "zoom", stretch: "sweep", timers: "whip", verdict: "rise", ooty: "zoom", grid: "zoom", chai: "sweep", sulk: "rise", tease: "none" };
const NAME = { 1: "hook", 2: "limb", 3: "shower", 4: "timer", 5: "ruler", 6: "gone", 7: "bench", 8: "evidence", 9: "speed", 10: "key", 11: "stretch",
  12: "timers", 13: "verdict", 14: "ooty", 15: "grid", 16: "chai", 17: "sulk", 18: "tease" };
// shots that start inside a line, on a word: [name, line, word]
const SPLIT = [["hills", 1, "phir"], ["alt", 7, "pahaad"]];

// seeded randomness only (memory: deterministic frames)
function rng(seed) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let x = a; x = Math.imul(x ^ (x >>> 15), x | 1); x ^= x + Math.imul(x ^ (x >>> 7), x | 61); return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }

export async function setup(kit, { voices, mouth }) {
  const S = { ...voices, mouth: mouth.ivai || [] };
  S.earth = await earth(kit.envs.space, "/templates/brahmand-kit/assets/textures"); kit.scene.add(S.earth); kit.props.earth = S.earth;
  S.earth.children[3].visible = false; // the kit Earth's orbit ray is Reel 1's; not used here
  S.grain = await loadImg(`${ART}/grain.png`);
  S.w = (word, nth = 0) => { const xs = voices.words.filter((x) => norm(x.w) === word.toLowerCase()); return (xs[nth] || xs[0] || { at: 0 }).at; };
  /** the first time `word` is spoken at or after `from` (robust to re-timing: no nth counting) */
  S.at = (word, from = 0) => { const x = voices.words.find((x) => x.at >= from - 0.05 && norm(x.w) === word.toLowerCase()); return x ? x.at : S.w(word); };
  const L = voices.lines; const order = Object.keys(L).map(Number).sort((a, b) => a - b);
  const starts = order.map((n, i) => ({ name: NAME[n], t0: i === 0 ? 0 : L[n] - 0.1 }));
  for (const [name, n, word] of SPLIT) starts.push({ name, t0: S.at(word, L[n]) - 0.1 });
  starts.sort((a, b) => a.t0 - b.t0);
  S.secs = starts.map((s, i) => ({ ...s, t1: i + 1 < starts.length ? starts[i + 1].t0 : voices.total }));
  S.secs.forEach((s, i) => { s.next = S.secs[i + 1] || null; s.prev = S.secs[i - 1] || null; });
  S.cuts = S.secs.slice(1).filter((s) => CUT[s.name] !== "none").map((s) => ({ at: s.t0, type: CUT[s.name], dir: s.name === "speed" || s.name === "bench" ? -1 : 1 }));
  S.end = voices.words[voices.words.length - 1].end; S.cache = new Map();
  // painted Nilgiri ridges (far to near) and the sky's stars, all seeded
  const R = rng(303); S.stars = Array.from({ length: 190 }, () => [R() * 540, R() * 620, 0.5 + R() * 1.2, R() * 6.28, 0.35 + R() * 0.65]);
  S.lights = Array.from({ length: 46 }, () => [150 + R() * 200, 6 + R() * 34, 0.7 + R() * 0.9, R()]);
  S.city = Array.from({ length: 14 }, (_, i) => [300 + i * 15 + R() * 6, 26 + R() * 60, 10 + R() * 6]);
  S.rain = Array.from({ length: 40 }, () => [R(), R(), R()]);
  return S;
}

// ---------- clips (frames extracted at 24 fps into work/clips/<name>/), played with frame blending when slowed ----------
const CLIPDIR = new URL("./work/clips/", import.meta.url).pathname;
const CLIP = { hills: ["hills", 1, 24], limb: ["limb", 1, 126], bench: ["bench", 1, 126], verdict: ["bench", 60, 126], ooty: ["ooty", 1, 126], chai: ["chai", 1, 126] }; // [clip, first, last frame]
const sec = (S, t) => S.secs.find((s) => t >= s.t0 && t < s.t1) || S.secs[S.secs.length - 1];
function clipPos(S, t) {
  const s = sec(S, t), c = CLIP[s.name]; if (!c) return null;
  const len = Math.max(0.01, s.t1 - s.t0), rate = Math.min(1, ((c[2] - c[1]) / 24) / len);
  const p = Math.min(c[2], c[1] + Math.max(0, t - s.t0) * rate * 24); const a = Math.floor(p);
  return { clip: c[0], a, b: Math.min(c[2], a + 1), k: p - a };
}
const src = (clip, n) => `${CLIPDIR}${clip}/f${String(n).padStart(5, "0")}.jpg`;
export async function prepare(kit, S, t) {
  const p = clipPos(S, t); if (!p) return;
  for (const n of [p.a, p.b]) { const u = src(p.clip, n); if (S.cache.has(u)) continue; if (S.cache.size > 10) S.cache.delete(S.cache.keys().next().value); S.cache.set(u, await loadImg(u)); }
}
function clipShot(kit, S, t, zoom = 1) {
  const p = clipPos(S, t); if (!p) return false; const A = S.cache.get(src(p.clip, p.a)), Bm = S.cache.get(src(p.clip, p.b)); if (!A) return false;
  const g = kit.g, W = kit.w, H = kit.h; const s = Math.max(W / A.width, H / A.height) * zoom;
  const draw = (img) => g.drawImage(img, (W - img.width * s) / 2, (H - img.height * s) / 2, img.width * s, img.height * s);
  draw(A); if (Bm && p.k > 0.02) { g.save(); g.globalAlpha = p.k; draw(Bm); g.restore(); } return true;
}

// ---------- IV-AI (Ishan's render, live face; same helpers as Reel 1) ----------
function blink(t, seed) { let s = seed * 1.7, at = 0.8 + (seed % 1) * 1.5; while (at < t + 1) { if (t >= at && t < at + 0.13) return true; s = (s * 9301 + 49297) % 233280; at += 2.6 + (s / 233280) * 1.8; } return false; }
function ivaiFace(S, t, extra = {}) {
  const m = S.mouth[Math.floor(t * 30)] || "X"; const talking = t < S.end && m !== "X";
  return { eyes: blink(t, 7.1) ? "closed" : extra.eyes || "oval", brows: extra.brows, spark: extra.spark, mouth: talking ? m : extra.rest || "X", look: extra.look || (talking ? [0, 0] : [0.4, 0.1]) };
}
/** IV-AI. log: show "LOG 003" on its screen instead of the face (frame-0 rule). */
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
/** A -> B ([x, y, size]) as a spring (the character only) or a glide; returns [x, y, size, rot] */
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
function captions(kit, S, t) {
  const g = kit.g, U = kit.U, W = kit.w; const c0 = S.chunks.find((c) => t >= c.at && t < c.until); if (!c0 || t > S.end + 0.3) return;
  const c = { ...c0, words: c0.words.filter((x) => !/^kal\W*$/i.test(x.w)) }; if (!c.words.length) return; // house rule: never "Kal" on screen
  const y = 770 * U, size = 40 * U; g.save(); g.font = `800 ${size}px Mukta`; g.letterSpacing = "0px"; g.textBaseline = "middle";
  const sp = g.measureText(" ").width, ws = c.words.map((x) => g.measureText(x.w).width); const total = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1);
  const sc = Math.min(1, (W * 0.86) / total); g.translate(W / 2, y); g.scale(sc, sc); let x = -total / 2;
  c.words.forEach((wd, i) => {
    const on = t >= wd.at, pop = on ? 1 + 0.1 * (1 - fx.outQuart((t - wd.at) / 0.18)) : 1; // a settle, not a bounce
    g.save(); g.translate(x + ws[i] / 2, 0); g.scale(pop, pop); g.textAlign = "center";
    g.lineWidth = size * 0.2; g.strokeStyle = "rgba(6,9,21,0.9)"; g.lineJoin = "round"; g.strokeText(wd.w, 0, 0);
    g.fillStyle = on ? (wd.key ? C.marigold : C.star) : "rgba(245,240,230,0.5)"; g.fillText(wd.w, 0, 0); g.restore(); x += ws[i] + sp;
  });
  g.restore();
}
/** the hook card (cover words, launch/kit-v2/src/cover-words.json "cover-r3-muons"); leaves at 2.8 s into its masks */
function hookCard(kit, t) {
  const g = kit.g, U = kit.U, W = kit.w, OUT = 2.8; const a = t < OUT ? 1 : 1 - fx.outQuart(fx.prog(t, OUT, 0.55)); if (a <= 0) return;
  g.save(); g.globalAlpha = a; const gr = g.createLinearGradient(0, 470 * U, 0, 700 * U); gr.addColorStop(0, "rgba(6,9,21,0)"); gr.addColorStop(0.4, "rgba(6,9,21,0.62)"); gr.addColorStop(0.75, "rgba(6,9,21,0.55)"); gr.addColorStop(1, "rgba(6,9,21,0)");
  g.fillStyle = gr; g.fillRect(0, 470 * U, W, 230 * U); g.restore();
  [["THESE SHOULDN’T", 572], ["GET PAST *660 M*", 628]].forEach(([s, y], i) => {
    const k = t < OUT ? 0 : fx.inQuart(fx.prog(t, OUT + i * 0.07, 0.34)); if (k >= 1) return;
    g.save(); g.beginPath(); g.rect(0, (y - 54) * U, W, 72 * U); g.clip();
    fx.headline(g, { x: W / 2, y: (y + k * 64) * U, size: 48 * U, lines: [s], t: 99, t0: 0, maxW: 404 * U }); g.restore(); // inside the middle 3:4 (frame-0 rule)
  });
}
/** a tracked kicker with a short rule either side */
function kicker(kit, t, t0, s, y, { color = C.mist, size = 16, out = Infinity } = {}) {
  const g = kit.g, U = kit.U, W = kit.w; if (t < t0) return;
  const w = fx.measure(g, s, { size: size * U, track: 0.2 }) / 2 + 14 * U;
  fx.rule(g, W / 2 - w - 46 * U, (y - size * 0.32) * U, W / 2 - w, t, t0, { from: "right", out }); fx.rule(g, W / 2 + w, (y - size * 0.32) * U, W / 2 + w + 46 * U, t, t0, { from: "left", out });
  fx.headline(g, { x: W / 2, y: y * U, size: size * U, lines: [s], t, t0: t0 + 0.08, face: "Mukta", track: 0.2, color, out });
}
/** a small tracked label with no motion (ILLUSTRATION, credits) */
function note(g, s, x, y, { size, align = "right", color = "rgba(169,177,214,0.85)", track = 0.16 } = {}) { fx.text(g, s, x, y, { size, face: "Mukta", weight: 800, track, color, align, haloW: 0.28 }); }

// ---------- the world: night sky, painted Nilgiri ridges (all in 540 x 960 units) ----------
const RIDGE = { base: [592, 640, 690, 752, 830], amp: [58, 66, 60, 50, 40], col: ["#34437e", "#26336a", "#1b2756", "#121b44", "#0a102b"] };
function ridgeY(i, x) { return RIDGE.base[i] - RIDGE.amp[i] * (0.55 * Math.sin(x * 0.011 + i * 1.7) + 0.3 * Math.sin(x * 0.027 + i * 2.9) + 0.15 * Math.sin(x * 0.061 + i * 0.7)); }
function nightSky(kit, S, t, { horizon = 600, stars = 1 } = {}) {
  const g = kit.g, U = kit.U, W = kit.w, H = kit.h;
  const gr = g.createLinearGradient(0, 0, 0, horizon * U); gr.addColorStop(0, "#03050d"); gr.addColorStop(0.55, "#0B1026"); gr.addColorStop(1, "#22305f");
  g.fillStyle = gr; g.fillRect(-W * 0.1, -H * 0.1, W * 1.2, H * 1.2);
  const hz = g.createRadialGradient(W * 0.55, horizon * U, 0, W * 0.55, horizon * U, 360 * U); hz.addColorStop(0, "rgba(255,170,110,0.16)"); hz.addColorStop(1, "rgba(255,170,110,0)"); g.fillStyle = hz; g.fillRect(-W * 0.1, 0, W * 1.2, H);
  g.save(); for (const [x, y, r, ph, b] of S.stars) { if (y > horizon - 20) continue; g.globalAlpha = stars * b * (0.65 + 0.35 * Math.sin(t * 2.1 + ph)); g.fillStyle = C.star; g.beginPath(); g.arc(x * U, y * U, r * U, 0, Math.PI * 2); g.fill(); } g.restore();
}
function ridges(kit, S, t, { par = 0, from = 0 } = {}) {
  const g = kit.g, U = kit.U, W = kit.w, H = kit.h;
  for (let i = from; i < 5; i++) {
    const off = par * (i + 1) * 5; g.beginPath(); g.moveTo(-30 * U, H + 10 * U);
    for (let x = -30; x <= 570; x += 6) g.lineTo(x * U, ridgeY(i, x + off) * U);
    g.lineTo(570 * U, H + 10 * U); g.closePath(); g.fillStyle = RIDGE.col[i]; g.fill();
    g.save(); g.strokeStyle = `rgba(150,175,255,${0.16 - i * 0.025})`; g.lineWidth = 1.4 * U; g.beginPath(); for (let x = -30; x <= 570; x += 6) (x === -30 ? g.moveTo : g.lineTo).call(g, x * U, ridgeY(i, x + off) * U); g.stroke(); g.restore();
    if (i === 2) { // Ooty's lights on the middle ridge (small warm dots)
      g.save(); for (const [lx, dy, r, ph] of S.lights) { const x = lx - off * 0.2; g.globalAlpha = 0.55 + 0.35 * Math.sin(t * 1.3 + ph * 9); g.fillStyle = "#FFC27A"; g.beginPath(); g.arc(x * U, (ridgeY(2, x + off) + dy) * U, r * U, 0, Math.PI * 2); g.fill(); } g.restore();
    }
    if (i === 1 || i === 2) { // mist in the valleys, drifting
      const y = (RIDGE.base[i] + 22) * U, m = g.createLinearGradient(0, y - 26 * U, 0, y + 34 * U); m.addColorStop(0, "rgba(169,177,214,0)"); m.addColorStop(0.5, "rgba(169,177,214,0.10)"); m.addColorStop(1, "rgba(169,177,214,0)");
      g.save(); g.fillStyle = m; g.translate(((t * 6 * (i + 1)) % 60) * U - 30 * U, 0); g.fillRect(-W * 0.2, y - 26 * U, W * 1.4, 60 * U); g.restore();
    }
  }
}

// ---------- muons, timers, the ruler ----------
/** a muon: a bright core with a trail behind its motion (ang = 0 is straight down) */
function muon(g, U, x, y, { trail = 80, a = 1, ang = 0, r = 5 } = {}) {
  if (a <= 0) return; const dx = Math.sin(ang), dy = Math.cos(ang); g.save(); g.globalAlpha *= a; g.lineCap = "round";
  const tl = g.createLinearGradient(x - dx * trail * U, y - dy * trail * U, x, y); tl.addColorStop(0, "rgba(127,227,255,0)"); tl.addColorStop(1, "rgba(210,248,255,0.9)");
  g.strokeStyle = tl; g.lineWidth = 3 * U; g.beginPath(); g.moveTo(x - dx * trail * U, y - dy * trail * U); g.lineTo(x, y); g.stroke();
  const c = g.createRadialGradient(x, y, 0, x, y, r * 4 * U); c.addColorStop(0, "rgba(255,255,255,1)"); c.addColorStop(0.25, "rgba(160,236,255,0.9)"); c.addColorStop(1, "rgba(127,227,255,0)");
  g.fillStyle = c; g.fillRect(x - r * 4 * U, y - r * 4 * U, r * 8 * U, r * 8 * U); g.restore();
}
/** a muon's end: a small cyan burst with sparks */
function pop(g, U, x, y, t, t0) {
  if (t < t0 || t > t0 + 0.6) return; fx.shock(g, x, y, t, t0, { color: "127,227,255", r1: 46 * U, dur: 0.55 });
  const k = fx.outQuart(fx.prog(t, t0, 0.5)); g.save(); g.strokeStyle = `rgba(200,245,255,${0.9 * (1 - k)})`; g.lineWidth = 2 * U; g.lineCap = "round";
  for (let i = 0; i < 7; i++) { const a = i * 0.9 + 0.3, r0 = 6 + 22 * k, r1 = r0 + 8 * (1 - k); g.beginPath(); g.moveTo(x + Math.cos(a) * r0 * U, y + Math.sin(a) * r0 * U); g.lineTo(x + Math.cos(a) * r1 * U, y + Math.sin(a) * r1 * U); g.stroke(); }
  g.restore();
}
/** a ring timer: frac = time left (1 = full); optional label to the right */
function timerRing(g, U, x, y, r, frac, { label, size = 15, color = C.cyan, hand = null } = {}) {
  g.save(); g.lineCap = "round"; g.strokeStyle = "rgba(6,9,21,0.8)"; g.lineWidth = 6 * U; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.stroke();
  g.strokeStyle = "rgba(127,227,255,0.22)"; g.lineWidth = 2 * U; g.stroke();
  if (frac > 0.001) { g.strokeStyle = color; g.lineWidth = 3 * U; g.shadowColor = color; g.shadowBlur = 8 * U; g.beginPath(); g.arc(x, y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp01(frac)); g.stroke(); g.shadowBlur = 0; }
  if (hand != null) { g.strokeStyle = C.star; g.lineWidth = 2.4 * U; g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.sin(hand) * r * 0.78, y - Math.cos(hand) * r * 0.78); g.stroke(); g.fillStyle = C.star; g.beginPath(); g.arc(x, y, 3 * U, 0, Math.PI * 2); g.fill(); }
  g.restore();
  if (label) fx.text(g, label, x + r + 8 * U, y + size * 0.36 * U, { size: size * U, face: "Mukta", weight: 800, track: 0.08, color: C.star });
}
/** the ruler: a vertical tape with ticks from y0 down to y1 (pixels) */
function ruler(g, U, x, y0, y1, { a = 1 } = {}) {
  if (a <= 0 || y1 - y0 < 1) return; g.save(); g.globalAlpha *= a; g.lineCap = "round";
  for (const pass of [0, 1]) {
    g.strokeStyle = pass ? "rgba(245,240,230,0.9)" : "rgba(6,9,21,0.8)"; g.lineWidth = (pass ? 2 : 5) * U;
    g.beginPath(); g.moveTo(x, y0); g.lineTo(x, y1); g.moveTo(x - 9 * U, y0); g.lineTo(x + 9 * U, y0); g.moveTo(x - 14 * U, y1); g.lineTo(x + 14 * U, y1);
    for (let k = 1, yy = y0 + 14 * U; yy < y1 - 4 * U; k++, yy += 14 * U) { const l = k % 5 === 0 ? 11 : 5; g.moveTo(x - l * U, yy); g.lineTo(x, yy); }
    g.stroke();
  }
  g.restore();
}

// ---------- the 1940 diagram: Echo Lake on a mountain, Denver in the plain ----------
const ECHO = [150, 352], DENVER = [392, 640];
function altWorld(kit, S, t) {
  const g = kit.g, U = kit.U, W = kit.w, H = kit.h; nightSky(kit, S, t, { horizon: 700, stars: 0.7 });
  g.save(); g.beginPath(); g.moveTo(-20 * U, 720 * U); g.lineTo(40 * U, 520 * U); g.lineTo(96 * U, 420 * U); g.lineTo(ECHO[0] * U, 330 * U); g.lineTo(196 * U, 392 * U); g.lineTo(250 * U, 470 * U); g.lineTo(300 * U, 600 * U); g.lineTo(340 * U, 690 * U); g.lineTo(-20 * U, 720 * U); g.closePath();
  const mg = g.createLinearGradient(0, 330 * U, 0, 720 * U); mg.addColorStop(0, "#2a3770"); mg.addColorStop(1, "#0d1435"); g.fillStyle = mg; g.fill();
  g.beginPath(); g.moveTo(112 * U, 392 * U); g.lineTo(ECHO[0] * U, 330 * U); g.lineTo(186 * U, 382 * U); g.lineTo(166 * U, 372 * U); g.lineTo(150 * U, 386 * U); g.lineTo(132 * U, 376 * U); g.closePath(); g.fillStyle = "rgba(220,228,255,0.55)"; g.fill(); g.restore();
  g.save(); g.fillStyle = "#0a1030"; g.fillRect(-20 * U, 690 * U, W + 40 * U, H); // the plain
  for (const [x, h, w] of S.city) { g.fillStyle = "#151d48"; g.fillRect(x * U, (690 - h) * U, w * U, h * U); g.fillStyle = "rgba(255,194,122,0.7)"; for (let yy = 690 - h + 6; yy < 684; yy += 9) for (let xx = x + 2; xx < x + w - 2; xx += 5) if (((xx * 7 + yy * 13) | 0) % 3 === 0) g.fillRect(xx * U, yy * U, 1.6 * U, 2.4 * U); }
  g.restore();
}
/** muon rain onto the two detectors; each arrival flashes its detector. Returns arrival counts so far at Denver */
function detectorRain(kit, S, t, t0, { denverOnly = false } = {}) {
  const g = kit.g, U = kit.U; let nD = 0;
  const sites = denverOnly ? [[DENVER, 0.62, 1]] : [[ECHO, 0.4, 0], [DENVER, 0.62, 1]];
  for (const [[sx, sy], per, id] of sites) {
    for (let i = 0; i < 40; i++) {
      const arr = t0 + 0.3 + i * per + S.rain[i][id] * per * 0.6; const k = (t - (arr - 0.5)) / 0.5; if (k < 0) break;
      if (id === 1 && t >= arr) nD++;
      if (k <= 1) { const x0 = sx + (S.rain[i][2] - 0.5) * 120, y0 = sy - 330; muon(g, U, (x0 + (sx - x0) * k) * U, (y0 + (sy - 6 - y0) * k) * U, { trail: 60, ang: Math.atan2(sx - x0, sy - y0), r: 3.5 }); }
      pop(g, U, sx * U, (sy - 6) * U, t, arr);
    }
    fx.ripple(g, sx * U, (sy - 6) * U, t, { color: "127,227,255", r0: 6 * U, r1: 26 * U, alpha: 0.5 });
    g.save(); g.fillStyle = C.cyan; g.shadowColor = C.cyan; g.shadowBlur = 10 * U; g.beginPath(); g.arc(sx * U, (sy - 6) * U, 4.5 * U, 0, Math.PI * 2); g.fill(); g.restore();
  }
  return nD;
}

// ---------- the GRAPES-3 counter hall (an illustration): rows of tubes in perspective lighting in ripples ----------
function tubeHall(kit, S, t, hits) {
  const g = kit.g, U = kit.U, W = kit.w, H = kit.h, HZ = 330, ROWS = 16, COLS = 9;
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#05070f"); bg.addColorStop(0.34, "#0c1330"); bg.addColorStop(1, "#070b1c"); g.fillStyle = bg; g.fillRect(-W * 0.1, -H * 0.1, W * 1.2, H * 1.2);
  g.save(); g.strokeStyle = "rgba(127,160,255,0.08)"; g.lineWidth = 1.2 * U; for (let i = -6; i <= 6; i++) { g.beginPath(); g.moveTo(W / 2 + i * 6 * U, HZ * U); g.lineTo(W / 2 + i * 160 * U, H); g.stroke(); } g.restore();
  for (let r = ROWS - 1; r >= 0; r--) {
    const z = 1 + r * 0.42, s = 1 / z, y = (HZ + 560 * s) * U, rowW = W * 1.7 * s, tw = (rowW / COLS) * 0.86, th = 24 * s * U;
    for (let c = 0; c < COLS; c++) {
      const x = W / 2 - rowW / 2 + (c + 0.5) * (rowW / COLS); let lit = 0, hue = 0;
      for (const h of hits) { const d = Math.hypot(c - h.c, (r - h.r) * 1.3), dt = t - h.at - d * 0.07; if (dt < 0) continue; const e = Math.exp(-dt * 1.8) * Math.max(0, 1 - d / h.reach) * (dt < 0.08 ? dt / 0.08 : 1); if (e > lit) { lit = e; hue = h.ivai && d < 0.5 ? 1 : 0; } }
      const base = g.createLinearGradient(0, y - th, 0, y + th); base.addColorStop(0, "#5a6aa0"); base.addColorStop(0.45, "#2b3666"); base.addColorStop(1, "#111838");
      g.save(); g.fillStyle = base; g.beginPath(); g.roundRect(x - tw / 2, y - th / 2, tw, th, th / 2); g.fill();
      if (lit > 0.02) { g.globalCompositeOperation = "lighter"; g.globalAlpha = Math.min(1, lit * 1.4); g.fillStyle = hue ? C.cyan : "#FFE7C2"; g.shadowColor = hue ? C.cyan : "#FFD08A"; g.shadowBlur = 16 * s * U; g.beginPath(); g.roundRect(x - tw / 2, y - th / 2, tw, th, th / 2); g.fill(); }
      g.restore();
    }
  }
}

// ---------- the frame ----------
const FLAT = { mode: "flat", cam: { pos: [0, 0, 5], target: [0, 0, 0], bg: "#000" }, bloomStrength: 0 };

export function frame(kit, S, t) {
  const s = sec(S, t), st = clamp01((t - s.t0) / Math.max(0.01, s.t1 - s.t0)), U = kit.U, g = kit.g, W = kit.w, H = kit.h, at = (word) => S.at(word, s.t0);
  const z = s.name === "hook" ? fx.pushZoom(t, -99, s.t1, "none", s.next && CUT[s.next.name]) : fx.pushZoom(t, s.t0, s.t1, CUT[s.name], s.next ? CUT[s.next.name] : "none");
  /** begin the shot with the camera push applied to both the 3D camera (fov) and the 2D layer (scale about the centre) */
  const B = (o, extra = 1) => {
    const zz = z * extra, oo = { ...o }; if (oo.mode !== "flat" && oo.cam) oo.cam = { ...oo.cam, fov: fx.fovFor(oo.cam.fov || 32, zz) };
    kit.begin(oo); S.zz = zz; g.save(); g.translate(W / 2, H / 2); g.scale(zz, zz); g.translate(-W / 2, -H / 2);
  };
  let earthShown = false;
  switch (s.name) {
    case "hook": { // frame 0 = the cover (kit only): a muon falls past IV-AI, its 2.2 µs running out; the 660 m ruler stops far above the hills
      B(FLAT); nightSky(kit, S, t); ridges(kit, S, t, { par: t * 0.6 }); grainVignette(kit, S, t, 0.5);
      const RX = 60 * U, Y0 = 74 * U, Y1 = 412 * U; ruler(g, U, RX, Y0, Y1);
      fx.text(g, "660 m", RX + 20 * U, Y1 + 8 * U, { size: 26 * U, face: "Anek", weight: 800, color: C.star });
      const P = 3.0, ph = (t + 1.45) % P, cyc = Math.floor((t + 1.45) / P), fall = 2.6, k = Math.min(1, ph / fall), mx = 92 * U, my = Y0 + (Y1 - Y0) * k;
      if (ph < fall) { muon(g, U, mx, my, { trail: 110, r: 7 }); timerRing(g, U, mx, my, 16 * U, 1 - k, { label: "2.2 µs", size: 16 }); }
      pop(g, U, mx, Y1, t, cyc * P - 1.45 + fall);
      drawIvai(kit, S, t, W * 0.62, 236 * U, 0.6 * W, { log: t < 2.2 ? "003" : null, look: [-0.6, -0.5] });
      hookCard(kit, t);
      break;
    }
    case "hills": { // "Phir bhi ye Ooty mein...": the hills clip (first 1.0 s only, slowed), the sky's colour cast taken out; streaks reach the hills
      B(FLAT); clipShot(kit, S, t, 1.04 + 0.03 * ease(st));
      g.save(); g.globalCompositeOperation = "saturation"; const sg = g.createLinearGradient(0, 0, 0, 470 * U); sg.addColorStop(0, "rgba(128,128,128,0.95)"); sg.addColorStop(0.8, "rgba(128,128,128,0.85)"); sg.addColorStop(1, "rgba(128,128,128,0)"); g.fillStyle = sg; g.fillRect(0, 0, W, 470 * U); g.restore();
      g.save(); g.globalCompositeOperation = "multiply"; g.fillStyle = "rgba(60,72,140,0.55)"; g.fillRect(0, 0, W, 470 * U); g.restore();
      for (let i = 0; i < 9; i++) { const R = S.rain[i], t0 = s.t0 + 0.1 + i * 0.36 + R[0] * 0.2, k = fx.prog(t, t0, 0.9); if (k <= 0 || k >= 1) continue; const x = (60 + R[1] * 420) * U, y = (-40 + 640 * fx.inCubic(0.35 + 0.65 * k) ) * U; muon(g, U, x, y, { trail: 110, a: 1 - fx.inQuart(fx.prog(t, t0 + 0.75, 0.15)) }); }
      grainVignette(kit, S, t, 0.45); fx.scrim(g, 0, 240 * U, 0.6);
      fx.headline(g, { x: W / 2, y: 126 * U, size: 40 * U, lines: [{ s: "YET IN OOTY THEY", t0: at("ooty") - 0.2 }, { s: "REACH *THE GROUND*", t0: at("zameen") }], t, t0: at("ooty") - 0.2, maxW: 470 * U });
      break;
    }
    case "limb": { // paid clip (row 2): IV-AI at the atmosphere's edge
      B(FLAT); clipShot(kit, S, t, 1.02); grainVignette(kit, S, t, 0.4); fx.scrim(g, 0, 150 * U, 0.6);
      fx.tag(g, { x: W / 2, y: 58 * U, t, t0: s.t0 + 0.3, code: "LOG 003", label: "SEASON 1 · TIME", out: s.t1 - 0.3 });
      const te = at("einstein"); if (t > te - 0.4) { fx.scrim(g, 720 * U, 560 * U, 0.7 * fx.outQuart(fx.prog(t, te - 0.4, 0.5))); fx.headline(g, { x: W / 2, y: 662 * U, size: 34 * U, lines: ["*EINSTEIN* HAS THE ANSWER"], t, t0: te, maxW: 480 * U }); }
      break;
    }
    case "shower": { // cosmic rays hit the top of the atmosphere; a spray of muons (kit Earth limb)
      B({ mode: "space", cam: { pos: [0, 0.55, 2.9], target: [0, 1.25, 0], fov: 34 }, starGain: 1.1 }); earthShown = true;
      S.earth.visible = true; S.earth.userData.update(t); S.earth.children[0].rotation.y = -2.6 + 0.01 * t; S.earth.children[1].rotation.y = -2.58 + 0.012 * t;
      grainVignette(kit, S, t, 0.45);
      const th = at("hit"), H0 = [300 * U, 548 * U], ts = th - 1.4;
      for (let i = 0; i < 3; i++) { const t0 = at("particles") + i * 0.5, k = fx.prog(t, t0, 0.7); if (k > 0 && k < 1) muon(g, U, (120 + i * 150 + 200 * k) * U, (-30 + 380 * k) * U, { trail: 140, ang: -0.5, r: 4, a: 0.8 * (1 - k) }); }
      if (t > ts) { // the hero ray: in from the top right, hits at "hit"
        const k = fx.inOutCubic(fx.prog(t, ts, th - ts)), x0 = 520 * U, y0 = -40 * U, hx = x0 + (H0[0] - x0) * k, hy = y0 + (H0[1] - y0) * k;
        if (t < th + 0.05) { g.save(); g.strokeStyle = "rgba(255,236,200,0.85)"; g.lineWidth = 3 * U; g.lineCap = "round"; const tail = 0.35; g.beginPath(); g.moveTo(hx - (H0[0] - x0) * tail, hy - (H0[1] - y0) * tail); g.lineTo(hx, hy); g.stroke(); g.restore(); muon(g, U, hx, hy, { trail: 0, r: 6 }); }
        if (t < th) fx.callout(g, { pts: [[hx, hy], [hx - 40 * U, hy - 40 * U], [hx - 150 * U, hy - 40 * U]], side: "tail", label: "COSMIC RAY", t, t0: at("cosmic"), out: at("atmosphere") - 0.25 });
      }
      fx.shock(g, H0[0], H0[1], t, th, { color: "255,236,200", r1: 140 * U, dur: 0.8 });
      if (t > th) for (let i = 0; i < 11; i++) { const a = -0.55 + (i / 10) * 1.1 + 0.05 * Math.sin(i * 7), sp = 300 + 140 * ((i * 37) % 10) / 10, k = t - th - i * 0.03; if (k <= 0) continue; const d = sp * k * U; if (d > 520 * U) continue; muon(g, U, H0[0] + Math.sin(a) * d, H0[1] + Math.cos(a) * d, { trail: 50, ang: a, r: 3.5 }); }
      fx.callout(g, { pts: [[H0[0] - 60 * U, H0[1] + 6 * U], [H0[0] - 100 * U, H0[1] - 60 * U], [40 * U, H0[1] - 60 * U]], side: "tail", label: ["TOP OF THE", "ATMOSPHERE"], t, t0: at("atmosphere"), out: th - 0.1 });
      fx.headline(g, { x: W / 2, y: 690 * U, size: 42 * U, lines: ["*MUONS* ARE BORN"], t, t0: at("muons"), maxW: 470 * U });
      const [x, y, sz, rot] = move(kit, t, s.t0, [W * 0.22, 60 * U, 0.3 * W], [W * 0.24, 170 * U, 0.3 * W], { omega: 7 });
      drawIvai(kit, S, t, x, y, sz, { rot, look: [0.6, -0.6] });
      break;
    }
    case "timer": { // one muon close up; its 2.2 µs runs out
      B(FLAT); nightSky(kit, S, t, { horizon: 900, stars: 0.6 }); grainVignette(kit, S, t, 0.55);
      const ta = at("average"), tk = at("khatam"), my = (300 + 90 * st) * U;
      const left = 1 - fx.prog(t, ta, tk - ta);
      if (t < tk) { muon(g, U, W / 2, my, { trail: 190, r: 8 }); timerRing(g, U, W / 2, my, 64 * U, left); }
      pop(g, U, W / 2, (300 + 90 * clamp01((tk - s.t0) / (s.t1 - s.t0))) * U, t, tk);
      fx.counter(g, { x: W / 2, y: 610 * U, size: 96 * U, t, t0: at("2.2"), dur: 0.7, from: 0, to: 2.2, dec: 1, unit: "µs", unitScale: 0.42, color: C.marigold, sub: "AVERAGE LIFE", subT0: at("2.2") + 0.3, subSize: 16 * U });
      break;
    }
    case "ruler": case "gone": { // light speed; even so, only 660 m; the ruler stops far above the hills, the muon's clock hits zero
      B(FLAT); nightSky(kit, S, t); ridges(kit, S, t, { par: t * 0.6 }); grainVignette(kit, S, t, 0.5);
      const RX = W / 2, Y0 = 236 * U, Y1 = 470 * U;
      if (s.name === "ruler") {
        fx.headline(g, { x: W / 2, y: 92 * U, size: 16 * U, lines: ["SPEED OF LIGHT"], t, t0: s.t0 + 0.2, face: "Mukta", track: 0.2, color: C.mist });
        fx.counter(g, { x: W / 2, y: 156 * U, size: 56 * U, t, t0: at("3"), dur: 1.0, to: 300000, unit: "KM/S", unitScale: 0.36, color: C.star });
        const t6 = at("660"), td = at("muon"), k = fx.outQuart(fx.prog(t, td, t6 - td));
        if (t > td) { ruler(g, U, RX, Y0, Y0 + (Y1 - Y0) * k); muon(g, U, RX + 22 * U, Y0 + (Y1 - Y0) * k, { trail: 90 }); }
        if (t > t6 - 0.1) fx.counter(g, { x: RX + 24 * U, y: Y1 + 12 * U, size: 40 * U, t, t0: t6 - 0.1, dur: 0.01, from: 660, to: 660, unit: "m", unitScale: 0.5, color: C.marigold, align: "left" });
      } else {
        const tk = at("khatam"), k = fx.prog(t, s.t0 + 0.2, tk - s.t0 - 0.2), my = Y0 + (Y1 - Y0) * fx.inOutSine(k);
        fx.headline(g, { x: W / 2, y: 92 * U, size: 16 * U, lines: ["SPEED OF LIGHT"], t: 99, t0: 0, face: "Mukta", track: 0.2, color: C.mist, out: s.t0, outDur: 0.3 });
        ruler(g, U, RX, Y0, Y1); fx.text(g, "660 m", RX + 24 * U, Y1 + 12 * U, { size: 40 * U * 0.5 * 1.6, face: "Anek", weight: 800, color: C.star });
        if (t < tk) { muon(g, U, RX + 22 * U, my, { trail: 80 }); timerRing(g, U, RX + 22 * U, my, 13 * U, 1 - k, { label: "2.2 µs" }); }
        pop(g, U, RX + 22 * U, Y1, t, tk);
        if (t > at("zameen")) { // the gap: dashes from the ruler's end down to the hills, nothing on them
          const a = fx.outQuart(fx.prog(t, at("zameen"), 0.5)); g.save(); g.globalAlpha = a * 0.7; g.setLineDash([4 * U, 7 * U]); g.strokeStyle = C.mist; g.lineWidth = 1.6 * U; g.beginPath(); g.moveTo(RX, Y1 + 30 * U); g.lineTo(RX, ridgeY(1, 270 + t * 0.6 * 10) * U); g.stroke(); g.restore();
        }
        fx.headline(g, { x: W / 2, y: 130 * U, size: 40 * U, lines: ["GONE LONG BEFORE", "*THE GROUND*"], t, t0: at("pehle") - 0.2, maxW: 470 * U });
      }
      break;
    }
    case "bench": { // paid clip (row 7): the 1940 bench and its counter (hands only)
      B(FLAT); clipShot(kit, S, t, 1.03); grainVignette(kit, S, t, 0.45); fx.scrim(g, 0, 260 * U, 0.82);
      kicker(kit, t, at("1940") - 0.1, "1940", 84, { color: C.marigold, size: 20 });
      fx.headline(g, { x: W / 2, y: 148 * U, size: 46 * U, lines: ["ROSSI & HALL"], t, t0: at("rossi") });
      fx.headline(g, { x: W / 2, y: 190 * U, size: 17 * U, lines: ["COUNTED MUONS"], t, t0: at("count"), face: "Mukta", track: 0.16, color: C.mist });
      break;
    }
    case "alt": case "evidence": { // a mountain, then a city; muons reach both counters; Denver keeps clicking
      B(FLAT); altWorld(kit, S, t); grainVignette(kit, S, t, 0.45);
      const ta = sec(S, t).name === "alt" ? s.t0 : s.prev.t0;
      const nD = detectorRain(kit, S, t, ta);
      fx.callout(g, { pts: [[ECHO[0] * U, (ECHO[1] - 6) * U], [(ECHO[0] + 44) * U, (ECHO[1] - 50) * U], [(ECHO[0] + 170) * U, (ECHO[1] - 50) * U]], side: "tail", label: "ECHO LAKE", sub: "3,240 M", t, t0: S.at("echo", ta) - 0.1, dot: false });
      fx.callout(g, { pts: [[DENVER[0] * U, (DENVER[1] - 6) * U], [(DENVER[0] - 40) * U, (DENVER[1] - 70) * U], [(DENVER[0] - 150) * U, (DENVER[1] - 70) * U]], side: "tail", label: "DENVER", sub: "1,616 M", t, t0: S.at("denver", ta) - 0.1, dot: false });
      if (s.name === "evidence") {
        fx.scrim(g, 0, 230 * U, 0.7);
        fx.headline(g, { x: W / 2, y: 110 * U, size: 40 * U, lines: ["MUONS REACHED", "*DENVER* TOO"], t, t0: s.t0 + 0.1, maxW: 470 * U });
        fx.headline(g, { x: W / 2, y: 205 * U, size: 16 * U, lines: ["COUNTS ROUGHLY MATCHED TIME DILATION"], t, t0: at("roughly") - 0.1, face: "Mukta", track: 0.1, color: C.mist, maxW: 480 * U });
        // the counter's clicks: one tally mark per arrival at Denver (no invented counts, just clicks)
        g.save(); g.strokeStyle = C.star; g.lineWidth = 2.4 * U; g.lineCap = "round"; const n = Math.max(0, nD - 2);
        for (let i = 0; i < Math.min(n, 15); i++) { const grp = Math.floor(i / 5), j = i % 5, bx = (DENVER[0] - 30 + grp * 34) * U, by = (DENVER[1] + 28) * U;
          g.beginPath(); if (j < 4) { g.moveTo(bx + j * 6 * U, by); g.lineTo(bx + j * 6 * U, by + 18 * U); } else { g.moveTo(bx - 3 * U, by + 15 * U); g.lineTo(bx + 21 * U, by + 3 * U); } g.stroke(); }
        g.restore();
      }
      break;
    }
    case "speed": { // faster than 99% of light; speed slows its clock
      B(FLAT); nightSky(kit, S, t, { horizon: 900, stars: 0.5 }); grainVignette(kit, S, t, 0.5);
      const ks = fx.outQuart(fx.prog(t, s.t0, 0.5)); g.save(); g.strokeStyle = `rgba(220,235,255,${0.5 * ks})`; g.lineWidth = 2 * U;
      for (let i = 0; i < 26; i++) { const x = ((i * 97) % 520 + 10) * U, y = ((t * 1100 + i * 211) % (H / U + 400)) * U - 200 * U; g.beginPath(); g.moveTo(x, H - y); g.lineTo(x, H - y - 150 * U); g.stroke(); } g.restore();
      const tsl = at("slow"), rate = (tt) => (tt < tsl ? 7 : 7 - 6 * fx.outQuart(fx.prog(tt, tsl, 0.8)));
      let ang = 0; const dt = 1 / 24; for (let tt = s.t0; tt < t; tt += dt) ang += rate(tt) * dt; // integrate the hand (deterministic: fixed steps from the shot start)
      muon(g, U, W / 2 - 70 * U, 430 * U, { trail: 260, r: 8 });
      timerRing(g, U, W / 2 + 60 * U, 430 * U, 46 * U, 1, { hand: ang });
      fx.callout(g, { pts: [[W / 2 + 60 * U, 480 * U], [W / 2 + 60 * U, 540 * U]], side: "below", label: "ITS CLOCK SLOWS", t, t0: tsl - 0.1, dot: false });
      fx.headline(g, { x: W / 2, y: 126 * U, size: 40 * U, lines: ["FASTER THAN", "*99%* OF LIGHT SPEED"], t, t0: at("99%") - 0.1, maxW: 480 * U });
      break;
    }
    case "key": { // the key number: ×7 slower lands big; eye-glint
      const w7 = at("7");
      B({ mode: "space", cam: { pos: [0, 0, 7], target: [0, 0, 0], fov: 40 }, starGain: 1.2 }, 1 + 0.035 * fx.outQuart(fx.prog(t, w7, 1.4))); grainVignette(kit, S, t, 0.5);
      const [x, y, sz, rot] = move(kit, t, s.t0, [W / 2, 640 * U, 0.4 * W], [W / 2, 260 * U, 0.42 * W], { omega: 7 });
      drawIvai(kit, S, t, x, y, sz, { rot, eyes: t > w7 + 0.1 ? "happy" : undefined, spark: t > w7 + 0.1 && t < w7 + 1.6 });
      fx.headline(g, { x: W / 2, y: 470 * U, size: 17 * U, lines: ["AT 99% OF LIGHT SPEED"], t, t0: at("99%"), face: "Mukta", track: 0.2, color: C.mist });
      const v = (tt) => (tt >= w7 ? 7 : 1 + Math.floor(6 * fx.inOutSine(fx.prog(tt, w7 - 0.9, 0.9))));
      fx.shock(g, W / 2, 560 * U, t, w7, { r1: 170 * U });
      fx.counter(g, { x: W / 2, y: 610 * U, size: 118 * U, t, t0: at("clock") - 0.1, value: v, slot: "×7", prefix: "×", unit: "SLOWER", unitScale: 0.3, color: C.marigold, hit: w7, sub: "THE MUON'S CLOCK", subT0: w7 + 0.15, subColor: C.star, subSize: 18 * U });
      if (t > w7 + 0.5) note(g, "OUR ARITHMETIC: 1 ÷ √(1 − 0.99²) = 7.09", W / 2, 706 * U, { size: 15 * U, align: "center", track: 0.06 });
      break;
    }
    case "stretch": { // the ruler stretches past 660 m, down to the hills: at least 4.6 km
      B(FLAT); nightSky(kit, S, t); ridges(kit, S, t, { par: t * 0.6 }); grainVignette(kit, S, t, 0.5);
      const RX = W / 2, Y0 = 236 * U, Y1 = 470 * U, YG = ridgeY(2, 270 + t * 0.6 * 15) * U + 6 * U, t46 = at("4.6"), tg = t46 - 1.0;
      const k = fx.inOutCubic(fx.prog(t, tg, 1.3)), ye = Y1 + (YG - Y1) * k;
      ruler(g, U, RX, Y0, ye);
      g.save(); g.globalAlpha = 1 - 0.55 * fx.prog(t, tg, 0.4); fx.text(g, "660 m", RX + 24 * U, Y1 + 12 * U, { size: 32 * U, face: "Anek", weight: 800, color: C.star }); g.restore();
      if (t > at("jagah") - 0.1) { const kx = fx.outQuart(fx.prog(t, at("jagah") - 0.1, 0.3)); g.save(); g.strokeStyle = "rgba(245,240,230,0.85)"; g.lineWidth = 2.4 * U; g.beginPath(); g.moveTo(RX + 20 * U, Y1 + 2 * U); g.lineTo(RX + (20 + 84 * kx) * U, Y1 + 2 * U); g.stroke(); g.restore(); }
      if (t < tg + 1.3) muon(g, U, RX - 20 * U, Math.max(Y1, ye), { trail: 120 }); else fx.ripple(g, RX, YG, t, { color: "127,227,255", r0: 6 * U, r1: 40 * U, alpha: 0.7 });
      fx.shock(g, RX, YG, t, tg + 1.3, { color: "127,227,255", r1: 90 * U, dur: 0.6 });
      fx.scrim(g, 0, 220 * U, 0.6);
      fx.counter(g, { x: W / 2, y: 150 * U, size: 80 * U, t, t0: t46 - 0.15, dur: 0.6, from: 0.7, to: 4.6, dec: 1, unit: "KM", unitScale: 0.4, color: C.marigold, hit: t46 + 0.45, sub: "AT LEAST · FASTER MUONS GO FURTHER", subT0: at("kam") - 0.1 > t46 ? at("kam") : t46 + 0.35, subSize: 15 * U });
      break;
    }
    case "timers": { // the muon's clock and ours, side by side
      B(FLAT); nightSky(kit, S, t, { horizon: 900, stars: 0.5 }); grainVignette(kit, S, t, 0.5);
      const t0 = s.t0 + 0.3, t22 = at("2.2"), lap = Math.max(0.6, t22 - t0), A = [W * 0.28, 420 * U], Bp = [W * 0.72, 420 * U], R0 = 72 * U;
      const km = fx.prog(t, t0, lap), ko = Math.max(0, t - t0) / lap * 7;
      fx.headline(g, { x: A[0], y: 300 * U, size: 16 * U, lines: ["MUON’S CLOCK"], t, t0: s.t0 + 0.15, face: "Mukta", track: 0.16, color: C.mist });
      fx.headline(g, { x: Bp[0], y: 300 * U, size: 16 * U, lines: ["OUR CLOCK"], t, t0: at("hamare") - 0.1, face: "Mukta", track: 0.16, color: C.mist });
      timerRing(g, U, A[0], A[1], R0, km, { hand: km * Math.PI * 2 });
      if (t > at("hamare") - 0.1 || t > t0) { const laps = Math.floor(ko), f = ko - laps; timerRing(g, U, Bp[0], Bp[1], R0, laps >= 1 ? 1 : f, { hand: ko * Math.PI * 2 });
        g.save(); g.globalAlpha = 0.5; for (let i = 0; i < Math.min(laps, 12); i++) { g.strokeStyle = "rgba(127,227,255,0.35)"; g.lineWidth = 1.6 * U; g.beginPath(); g.arc(Bp[0], Bp[1], R0 + (8 + i * 6) * U, 0, Math.PI * 2); g.stroke(); } g.restore(); }
      fx.counter(g, { x: A[0], y: 580 * U, size: 46 * U, t, t0: t22 - 0.1, dur: 0.01, from: 2.2, to: 2.2, dec: 1, unit: "µs", unitScale: 0.45, color: C.star });
      fx.headline(g, { x: Bp[0], y: 580 * U, size: 32 * U, lines: ["*MUCH LONGER*"], t, t0: at("kaafi") - 0.1, maxW: 230 * U });
      break;
    }
    case "verdict": { // kit typography (no chip): Rossi & Hall, counts matched time dilation, roughly
      B(FLAT); g.save(); g.filter = `blur(${7 * U}px)`; clipShot(kit, S, t, 1.12); g.restore(); g.fillStyle = "rgba(6,9,21,0.62)"; g.fillRect(-W * 0.1, -H * 0.1, W * 1.2, H * 1.2); grainVignette(kit, S, t, 0.55);
      kicker(kit, t, s.t0 + 0.2, "1940 · ROSSI & HALL", 300, { size: 16 });
      fx.headline(g, { x: W / 2, y: 392 * U, size: 46 * U, lines: [{ s: "COUNTS MATCHED", t0: s.t0 + 0.4 }, { s: "*TIME DILATION*", t0: s.t0 + 0.55 }], t, t0: s.t0 + 0.4, maxW: 480 * U });
      fx.rule(g, W / 2 - 60 * U, 478 * U, W / 2 + 60 * U, t, at("rough") - 0.1, { from: "center" });
      fx.headline(g, { x: W / 2, y: 520 * U, size: 26 * U, lines: ["ROUGHLY"], t, t0: at("rough"), face: "Mukta", track: 0.3, color: C.star });
      fx.headline(g, { x: W / 2, y: 590 * U, size: 16 * U, lines: ["THE DIRECTION WAS CLEAR"], t, t0: at("direction"), face: "Mukta", track: 0.16, color: C.mist });
      break;
    }
    case "ooty": { // paid clip (row 14): IV-AI over Ooty's hills into a tube hall. An illustration, not the real building.
      B(FLAT); clipShot(kit, S, t, 1.02); grainVignette(kit, S, t, 0.4); fx.scrim(g, 0, 270 * U, 0.75);
      const tg = at("grapes-3");
      kicker(kit, t, at("ooty") - 0.1, "OOTY · TIFR", 74, { size: 16 });
      fx.headline(g, { x: W / 2, y: 146 * U, size: 58 * U, lines: ["*GRAPES-3*"], t, t0: tg - 0.1 });
      fx.headline(g, { x: W / 2, y: 194 * U, size: 17 * U, lines: ["WORLD’S LARGEST MUON TELESCOPE"], t, t0: at("duniya") - 0.1, face: "Mukta", track: 0.12, color: C.star, maxW: 490 * U });
      fx.headline(g, { x: W / 2, y: 222 * U, size: 15 * U, lines: ["TIFR, 2021"], t, t0: at("duniya") + 0.2, face: "Mukta", track: 0.16, color: C.mist });
      note(g, "ILLUSTRATION", 18 * U, 34 * U, { size: 15 * U, align: "left" });
      break;
    }
    case "grid": { // row 15: GRAPES-3's counter rows as a kit grid of tubes lighting in a ripple; one lights for IV-AI's muon
      B(FLAT);
      const tp = at("pakadne"), hits = [];
      for (let i = 0; i < 18; i++) { const R = S.rain[i + 10]; hits.push({ at: s.t0 + 0.1 + i * 0.26 + R[0] * 0.2, r: Math.floor(R[1] * 12), c: Math.floor(R[2] * 9), reach: 3.6 }); }
      hits.push({ at: tp, r: 3, c: 6, reach: 4.5, ivai: true });
      tubeHall(kit, S, t, hits); grainVignette(kit, S, t, 0.5);
      // IV-AI's muon: from IV-AI down to its tube (row 3, column 6)
      const zr = 1 + 3 * 0.42, sr = 1 / zr, rowW = W * 1.7 * sr, tx = W / 2 - rowW / 2 + 6.5 * (rowW / 9), ty = (330 + 560 * sr) * U, IV = [W * 0.8, 250 * U];
      const km = fx.prog(t, tp - 0.7, 0.7); if (km > 0 && km < 1) muon(g, U, IV[0] + (tx - IV[0]) * fx.inCubic(km), IV[1] + (ty - IV[1]) * fx.inCubic(km), { trail: 90, ang: Math.atan2(tx - IV[0], ty - IV[1]) });
      const [x, y, sz, rot] = move(kit, t, s.t0, [W * 1.2, 250 * U, 0.26 * W], [IV[0], IV[1], 0.26 * W], { omega: 7 });
      drawIvai(kit, S, t, x, y, sz, { rot, look: [-0.4, -0.7], eyes: t > tp + 0.1 ? "happy" : undefined });
      fx.scrim(g, 0, 210 * U, 0.6);
      kicker(kit, t, at("lagbhag") - 0.1, "NEARLY", 72, { size: 16 });
      fx.counter(g, { x: W / 2, y: 148 * U, size: 64 * U, t, t0: at("4,000") - 0.1, dur: 0.9, to: 4000, unit: "COUNTERS", unitScale: 0.3, color: C.marigold });
      note(g, "ILLUSTRATION", 18 * U, 34 * U, { size: 15 * U, align: "left" });
      break;
    }
    case "chai": { // paid clip (row 16): a hill-station balcony, chai, a falling streak; IV-AI peeks in (kit layer)
      B(FLAT); clipShot(kit, S, t, 1.02); grainVignette(kit, S, t, 0.4); fx.scrim(g, 0, 230 * U, 0.65);
      const [x, y, sz, rot] = move(kit, t, s.t0 + 0.6, [W * 1.25, 400 * U, 0.3 * W], [W * 0.86, 400 * U, 0.3 * W], { omega: 7 });
      drawIvai(kit, S, t, x, y, sz, { rot: -0.18 + rot, look: [-0.8, -0.4] });
      fx.headline(g, { x: W / 2, y: 84 * U, size: 16 * U, lines: ["EVERY MUON CAUGHT IN OOTY"], t, t0: at("har") - 0.2, face: "Mukta", track: 0.16, color: C.mist, maxW: 480 * U });
      fx.headline(g, { x: W / 2, y: 146 * U, size: 42 * U, lines: ["A TINY *TIME TRAVELLER*"], t, t0: at("time") - 0.1, maxW: 490 * U });
      break;
    }
    case "sulk": { // another muon streaks past IV-AI; IV-AI sulks
      B(FLAT); nightSky(kit, S, t); ridges(kit, S, t, { par: t * 0.6 }); grainVignette(kit, S, t, 0.5);
      const tz = at("tez"), k = fx.prog(t, tz - 0.5, 0.6), mx = (-40 + 640 * k) * U, my = (120 + 520 * k) * U;
      const look = t < tz - 0.5 ? [-0.7, 0.5] : [-0.7 + 1.5 * fx.outQuart(k), 0.5 - 1.1 * fx.outQuart(k)];
      if (k > 0 && k < 1) muon(g, U, mx, my, { trail: 220, ang: Math.atan2(640, 520), r: 6 });
      const [x, y, sz, rot] = move(kit, t, s.t0, [W / 2, 330 * U, 0.46 * W], [W / 2, 360 * U, 0.5 * W], { kind: "glide", dur: 0.8 });
      const sulky = t > at("jealousy") - 0.2;
      drawIvai(kit, S, t, x, y, sz, { rot: rot + (sulky ? -0.08 : 0), look, eyes: sulky ? "squint" : undefined, brows: sulky ? "worry" : t > tz ? "up" : undefined, rest: "hmm" });
      break;
    }
    case "tease": { // sign-off; tomorrow's log; the end card
      B(FLAT); nightSky(kit, S, t); ridges(kit, S, t, { par: t * 0.6 }); grainVignette(kit, S, t, 0.5);
      const [x, y, sz] = move(kit, t, s.t0, [W / 2, 360 * U, 0.5 * W], [W / 2, 360 * U, 0.44 * W], { kind: "glide", dur: 0.9 });
      drawIvai(kit, S, t, x, y, sz, { eyes: "happy", rot: 0.1 * Math.sin(t * 3) });
      const wk = at("tomorrow"); // the spoken sign-off is "Tomorrow:" (orchestrator, 9 Nov: no "Kal")
      fx.scrim(g, 0, 210 * U, 0.6);
      fx.tag(g, { x: W / 2, y: 74 * U, t, t0: wk - 0.05, code: "TOMORROW · LOG 004", label: "" });
      fx.headline(g, { x: W / 2, y: 124 * U, size: 30 * U, lines: ["YOUR HEAD IS OLDER", "THAN YOUR FEET"], t, t0: wk + 0.3, maxW: 480 * U });
      const e0 = S.end + 0.2;
      fx.headline(g, { x: W / 2, y: 610 * U, size: 44 * U, lines: ["*IV-AI* BRAHMAND"], t, t0: e0 });
      fx.headline(g, { x: W / 2, y: 668 * U, size: 20 * U, lines: ["+ FOLLOW"], t, t0: e0 + 0.35, face: "Mukta", track: 0.26, color: C.star });
      fx.rule(g, W / 2 - 58 * U, 680 * U, W / 2 + 58 * U, t, e0 + 0.5, { from: "center", color: C.star, width: 2 * U });
      break;
    }
  }
  g.restore(); // the camera push
  fx.cutFx(kit, t, S.cuts);
  if (earthShown) { g.save(); g.letterSpacing = "0px"; g.font = `800 ${9 * U}px Mukta`; g.textAlign = "right"; g.textBaseline = "middle"; g.fillStyle = "rgba(169,177,214,0.72)"; g.fillText("Earth maps: Solar System Scope, CC BY 4.0", W - 14 * U, 942 * U); g.restore(); }
  captions(kit, S, t);
  return kit.finish();
}
