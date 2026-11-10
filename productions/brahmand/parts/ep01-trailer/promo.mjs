// IV-AI Brahmand launch promos (teaser "Meet IV-AI", trailer "7 days of TIME"): helpers shared by both parts.
// Copied from ep01-reel1-v9/reel1.js (IV-AI layer, captions, grain, Earth) so the promos match Reel 1 v9 exactly;
// the same file sits in ep01-teaser/ and ep01-trailer/ (identical copies). It is .mjs on purpose: the kit renderer
// loads the FIRST *.js in a part folder as the timeline.
import { C, clamp01 } from "/templates/brahmand-kit/kit/core.js";
import * as fx from "./fx.mjs"; // the kit fx.mjs, copied in before each render (see README)

export const ART = "/productions/brahmand/style-frame/assets/art";
export const COVERS = "/productions/brahmand/launch/kit-v2/out";
export const loadImg = (src) => new Promise((r, e) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => e(new Error("image " + src)); i.src = src; });
const norm = (s) => s.replace(/[,.:?!]/g, "").toLowerCase();

/** shots from a spec [[name, startWord | seconds, cutIn]]; adds S.at, S.sec, S.cuts */
export function timeline(S, voices, spec) {
  S.w = (word, nth = 0) => { const xs = voices.words.filter((x) => norm(x.w) === word.toLowerCase()); return (xs[nth] || xs[0] || { at: 0 }).at; };
  /** the first time `word` is spoken at or after `from` (robust to re-timing: no nth counting) */
  S.at = (word, from = 0) => { const x = voices.words.find((x) => x.at >= from - 0.05 && norm(x.w) === word.toLowerCase()); return x ? x.at : S.w(word); };
  let from = 0;
  S.secs = spec.map(([name, start, cut, extra]) => { const t0 = typeof start === "number" ? start : Math.max(0, S.at(start, from) - 0.1); from = t0 + 0.05; return { name, t0, cut: cut || "none", ...(extra || {}) }; });
  S.secs.forEach((s, i) => { s.t1 = i + 1 < S.secs.length ? S.secs[i + 1].t0 : voices.total; s.next = S.secs[i + 1] || null; s.prev = S.secs[i - 1] || null; });
  S.cuts = S.secs.slice(1).filter((s) => s.cut !== "none").map((s) => ({ at: s.t0, type: s.cut, dir: s.dir || 1 }));
  S.sec = (t) => S.secs.find((s) => t >= s.t0 && t < s.t1) || S.secs[S.secs.length - 1];
  S.end = voices.words[voices.words.length - 1].end;
}

// ---------- clips (frames extracted at 24 fps into work/clips/<name>/, 540 x 960 cover-crop) ----------
/** frame src for shot s with clip {clip, from, n} at time t (plays at 24 fps from `from`, holds the last frame) */
export function clipSrc(base, s, t) {
  if (!s.clip) return null; const n = s.n || 126, f = Math.min(n, (s.from || 1) + Math.max(0, Math.floor((t - s.t0) * 24 * (s.rate || 1))));
  return `${base}${s.clip}/f${String(f).padStart(5, "0")}.jpg`;
}
export async function cache(S, src) {
  if (!src || S.cache.has(src)) return; if (S.cache.size > 10) S.cache.delete(S.cache.keys().next().value);
  S.cache.set(src, await loadImg(src));
}
/** draw an image cover-fit, zoomed about (cx, cy) in 0..1 of the frame */
export function cover(kit, img, zoom = 1, cx = 0.5, cy = 0.5) {
  if (!img) return false; const g = kit.g, W = kit.w, H = kit.h; const s = Math.max(W / img.width, H / img.height) * zoom;
  const w = img.width * s, h = img.height * s; g.drawImage(img, W * cx - w * cx, H * cy - h * cy, w, h); return true;
}

// ---------- IV-AI (Ishan's render, live face) ----------
export function blink(t, seed) { let s = seed * 1.7, at = 0.8 + (seed % 1) * 1.5; while (at < t + 1) { if (t >= at && t < at + 0.13) return true; s = (s * 9301 + 49297) % 233280; at += 2.6 + (s / 233280) * 1.8; } return false; }
export function ivaiFace(S, t, extra = {}) {
  const m = S.mouth[Math.floor(t * 30)] || "X"; const talking = t < S.end && m !== "X";
  return { eyes: blink(t, 7.1) ? "closed" : extra.eyes || "oval", brows: extra.brows, mouth: talking ? m : extra.rest || "X", look: extra.look || (talking ? [0, 0] : [0.4, 0.1]) };
}
/**
 * IV-AI at (x, y), size px. extra.log: "LOG <log>" on its screen instead of the face (frame-0 rule).
 * extra.boot (0..1): mid-boot: a cyan progress ring round the screen and a scan line; the LOG text stays steady so
 * frame 0 reads, only a soft flicker on the glow.
 */
export function drawIvai(kit, S, t, x, y, size, extra = {}) {
  const g = kit.g, U = kit.U; const cv = kit.ivaiCanvas(ivaiFace(S, t, extra), t);
  g.save(); g.translate(x, y + Math.sin(t * 1.7) * 6 * U); g.rotate(0.04 * Math.sin(t * 1.1) + (extra.rot || 0));
  const glow = g.createRadialGradient(0, 0, 0, 0, 0, size * 0.6); glow.addColorStop(0, "rgba(255,190,110,0.16)"); glow.addColorStop(1, "rgba(255,190,110,0)");
  g.fillStyle = glow; g.fillRect(-size, -size, size * 2, size * 2);
  g.drawImage(cv, -size / 2, -size / 2, size, size);
  if (extra.log) { // the screen dome sits at (690, 632) of the 1254 px render
    const sx = (690 / 1254 - 0.5) * size, sy = (632 / 1254 - 0.5) * size, r = size * 0.108, boot = extra.boot;
    g.save(); g.translate(sx, sy); g.rotate(-0.1); g.fillStyle = "rgba(4,8,20,0.96)"; g.beginPath(); g.ellipse(0, 0, r, r * 1.05, 0, 0, Math.PI * 2); g.fill();
    const fl = boot != null ? 0.75 + 0.25 * Math.abs(Math.sin(t * 23) * Math.sin(t * 7.3)) : 1;
    g.letterSpacing = "0px"; g.fillStyle = C.cyan; g.shadowColor = C.cyan; g.shadowBlur = r * 0.4 * fl; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = `800 ${r * 0.42}px Mukta`; g.fillText("LOG", 0, -r * 0.36); g.font = `800 ${r * 0.78}px Anek`; g.fillText(extra.log, 0, r * 0.26);
    if (boot != null) {
      g.shadowBlur = 0; g.save(); g.beginPath(); g.ellipse(0, 0, r, r * 1.05, 0, 0, Math.PI * 2); g.clip();
      const sy2 = -r + ((t * 0.9) % 1) * r * 2.1; const gr = g.createLinearGradient(0, sy2 - r * 0.25, 0, sy2 + r * 0.05);
      gr.addColorStop(0, "rgba(127,227,255,0)"); gr.addColorStop(1, "rgba(127,227,255,0.28)"); g.fillStyle = gr; g.fillRect(-r, sy2 - r * 0.25, r * 2, r * 0.3); g.restore();
      g.lineCap = "round"; g.strokeStyle = "rgba(127,227,255,0.22)"; g.lineWidth = r * 0.1; g.beginPath(); g.ellipse(0, 0, r * 1.18, r * 1.23, 0, 0, Math.PI * 2); g.stroke();
      g.strokeStyle = C.cyan; g.shadowColor = C.cyan; g.shadowBlur = r * 0.3; g.beginPath(); g.ellipse(0, 0, r * 1.18, r * 1.23, 0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * clamp01(boot)); g.stroke();
    }
    g.restore();
  }
  g.restore();
}
/** IV-AI's moves: A -> B ([x, y, size]) as a spring (entries) or a glide (travel). Returns [x, y, size, rot]. */
export function move(kit, t, t0, A, B, { kind = "spring", dur = 0.7, omega = 8, zeta = 0.55, lean = 0.05 } = {}) {
  const P = (tt) => (kind === "spring" ? fx.spring(tt - t0, omega, zeta) : fx.inOutCubic(fx.prog(tt, t0, dur)));
  const p = P(t), v = (p - P(t - 1 / 48)) * 48; const L = (i) => A[i] + (B[i] - A[i]) * p;
  const rot = Math.max(-0.2, Math.min(0.2, (lean * v * (B[0] - A[0])) / kit.w));
  return [L(0), L(1), L(2), rot];
}

// ---------- looks ----------
export function grainVignette(kit, S, t, vig = 0.55) {
  const g = kit.g, W = kit.w, H = kit.h;
  const v = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.78); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, `rgba(0,0,0,${vig})`); g.fillStyle = v; g.fillRect(-W * 0.1, -H * 0.1, W * 1.2, H * 1.2);
  const k = Math.floor(t * 15); g.save(); g.globalAlpha = 0.07; g.globalCompositeOperation = "overlay";
  const ox = (k * 137) % 512, oy = (k * 251) % 512; for (let x = -ox; x < W; x += 512) for (let y = -oy; y < H; y += 512) g.drawImage(S.grain, x, y); g.restore();
}
/** word-by-word captions in the band y 740 to 800 (Reel 1 v9 style) */
export function captions(kit, S, t) {
  const g = kit.g, U = kit.U, W = kit.w; const c = S.chunks.find((c) => t >= c.at && t < c.until); if (!c || t > S.end + 0.3) return;
  const y = 770 * U, size = 40 * U; g.save(); g.font = `800 ${size}px Mukta`; g.letterSpacing = "0px"; g.textBaseline = "middle";
  const sp = g.measureText(" ").width, ws = c.words.map((x) => g.measureText(x.w).width); const total = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1);
  const sc = Math.min(1, (W * 0.86) / total); g.translate(W / 2, y); g.scale(sc, sc); let x = -total / 2;
  c.words.forEach((wd, i) => {
    const on = t >= wd.at, pop = on ? 1 + 0.1 * (1 - fx.outQuart((t - wd.at) / 0.18)) : 1;
    g.save(); g.translate(x + ws[i] / 2, 0); g.scale(pop, pop); g.textAlign = "center";
    g.lineWidth = size * 0.2; g.strokeStyle = "rgba(6,9,21,0.9)"; g.lineJoin = "round"; g.strokeText(wd.w, 0, 0);
    g.fillStyle = on ? (wd.key ? C.marigold : C.star) : "rgba(245,240,230,0.5)"; g.fillText(wd.w, 0, 0); g.restore(); x += ws[i] + sp;
  });
  g.restore();
}
/** the Earth texture credit (Solar System Scope, CC BY 4.0): drawn on every shot that shows the kit Earth */
export function earthCredit(kit) {
  const g = kit.g, U = kit.U; g.save(); g.letterSpacing = "0px"; g.font = `500 ${9 * U}px Mukta`; g.textAlign = "right"; g.textBaseline = "middle";
  g.fillStyle = "rgba(169,177,214,0.72)"; g.fillText("Earth maps: Solar System Scope, CC BY 4.0", kit.w - 14 * U, 942 * U); g.restore();
}

/** a big two-line hook in the cover style (Anek 800, one Marigold phrase), with a scrim under it. Leaves at `out`
 *  by sinking into its own line masks (Reel 1's hook card exit). lines: [[text, y]] in 540 x 960 units. */
export function hookCard(kit, t, lines, { t0 = -1, out = Infinity, size = 50, align = "center", x, scrim = [470, 720], stagger = 0.07 } = {}) {
  const g = kit.g, U = kit.U, W = kit.w; if (t < t0) return;
  const kin = t0 < 0 ? 1 : fx.outQuart(fx.prog(t, t0, 0.45)); const a = t < out ? kin : 1 - fx.outQuart(fx.prog(t, out, 0.55)); if (a <= 0) return;
  if (scrim) { g.save(); g.globalAlpha = a; const gr = g.createLinearGradient(0, scrim[0] * U, 0, scrim[1] * U); gr.addColorStop(0, "rgba(6,9,21,0)"); gr.addColorStop(0.38, "rgba(6,9,21,0.72)"); gr.addColorStop(0.72, "rgba(6,9,21,0.78)"); gr.addColorStop(1, "rgba(6,9,21,0)"); // fades out both ways: no hard edge
    g.fillStyle = gr; g.fillRect(-W * 0.1, scrim[0] * U, W * 1.2, (scrim[1] - scrim[0]) * U); g.restore(); }
  lines.forEach(([s, y], i) => {
    const kIn = t0 < 0 ? 1 : fx.outQuart(fx.prog(t, t0 + i * stagger, 0.45)), kOut = t < out ? 0 : fx.inQuart(fx.prog(t, out + i * stagger, 0.34)); if (kOut >= 1 || kIn <= 0) return;
    g.save(); g.beginPath(); g.rect(-W, (y - size * 1.04) * U, W * 3, size * 1.4 * U); g.clip();
    const dy = (1 - kIn) * size * 1.15 + kOut * size * 1.25;
    fx.headline(g, { x: x != null ? x * U : W / 2, y: (y + dy) * U, size: size * U, lines: [s], t: 1e9, t0: 0, align, maxW: W - 2 * (x != null ? x : 30) * U });
    g.restore();
  });
}
/** a tracked kicker with a short rule either side ("IN HINDI", "1971") */
export function kicker(kit, t, t0, s, y, { color = C.mist, size = 16, out = Infinity, x } = {}) {
  const g = kit.g, U = kit.U, W = kit.w; if (t < t0) return; const cx = x != null ? x * U : W / 2;
  const w = fx.measure(g, s, { size: size * U, track: 0.2 }) / 2 + 14 * U;
  fx.rule(g, cx - w - 46 * U, (y - size * 0.32) * U, cx - w, t, t0, { from: "right", out }); fx.rule(g, cx + w, (y - size * 0.32) * U, cx + w + 46 * U, t, t0, { from: "left", out });
  fx.headline(g, { x: cx, y: y * U, size: size * U, lines: [s], t, t0: t0 + 0.08, face: "Mukta", track: 0.2, color, out });
}

// ---------- Earth (the kit's lit Earth turned to India, as Reel 1 does) ----------
export const INDIA = Math.PI / 2 - ((78 + 180) / 360) * Math.PI * 2;
export function spaceEarth(B, S, t, cam, rot = INDIA, starGain = 1.1) { B({ mode: "space", cam, starGain }); S.earth.visible = true; S.earth.userData.update(t); const r = rot + 0.08 * Math.sin(t * 0.07); S.earth.children[0].rotation.y = r; S.earth.children[1].rotation.y = r + 0.02 * Math.sin(t * 0.05); }
/** a lat/lon on the Earth to overlay pixels (pre-push 2D coordinates; null when it faces away). Also returns the camera distance. */
export function onEarth(kit, S, lat, lon) {
  const T = kit.THREE, p = S.earth.children[0]; p.updateMatrixWorld(true); const phi = ((lon + 180) / 360) * Math.PI * 2, la = (lat * Math.PI) / 180;
  const v = new T.Vector3(-Math.cos(phi) * Math.cos(la), Math.sin(la), Math.sin(phi) * Math.cos(la)); const n = v.clone().applyMatrix3(new T.Matrix3().getNormalMatrix(p.matrixWorld));
  const w = v.applyMatrix4(p.matrixWorld); if (n.dot(kit.camera.position.clone().sub(w)) <= 0) return null;
  const [x, y] = kit.toScreen([w.x, w.y, w.z]); return [kit.w / 2 + (x - kit.w / 2) / S.zz, kit.h / 2 + (y - kit.h / 2) / S.zz, kit.camera.position.distanceTo(w)];
}
/** the world point `dist` from the camera that lands on 2D overlay point (x, y) (pre-push coordinates) */
export function worldAt(kit, S, x, y, dist) {
  const T = kit.THREE, W = kit.w, H = kit.h; const fxp = W / 2 + (x - W / 2) * S.zz, fyp = H / 2 + (y - H / 2) * S.zz;
  const v = new T.Vector3((fxp / W) * 2 - 1, -((fyp / H) * 2 - 1), 0.5).unproject(kit.camera); const d = v.sub(kit.camera.position).normalize();
  return kit.camera.position.clone().addScaledVector(d, dist);
}
/** place a kit brass clock (r = 0.8) so it shows at overlay point (x, y) with a radius of rpx overlay pixels, facing the camera */
export function placeClock(kit, S, c, x, y, rpx, dist) {
  const p = worldAt(kit, S, x, y, dist); c.visible = true; c.position.copy(p);
  const visH = 2 * dist * Math.tan((kit.camera.fov * Math.PI) / 360); // world units across the frame height at that distance
  c.scale.setScalar(((rpx * S.zz) / kit.h) * visH / 0.8); c.lookAt(kit.camera.position); c.updateMatrixWorld(true);
}
/** clock hands that tick and settle (one damped overshoot: a physical hand) */
export function tickClock(c, s) {
  c.userData.set(s); const k = fx.spring(s - Math.floor(s), 38, 0.4);
  c.children[5].rotation.z = -((Math.floor(s) - 1 + k) / 60) * Math.PI * 2;
}

// ---------- the week: SUN to SAT ----------
export const DAYS = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
export const COVER_FILES = ["cover-r1-gps", "cover-r2-flying-clocks", "cover-r3-muons", "cover-r4-head-feet", "cover-r5-black-hole", "cover-r6-astronauts", "cover-r7-past"];
/**
 * Seven day tiles: each a small 9:16 window onto that day's cover, a day label over it and a hairline frame (no
 * pills, no fills). lit(i) 0..1 brings a tile from dim to full with a cyan frame and glow. Returns tile rects.
 */
export function tiles(kit, S, t, { y, w, gap = 7, lit = () => 0, label = 15, alpha = 1, rise = null }) {
  const g = kit.g, U = kit.U, W = kit.w; const h = w * 16 / 9, tot = 7 * w + 6 * gap, x0 = (W - tot * U) / 2; const out = [];
  for (let i = 0; i < 7; i++) {
    const x = x0 + i * (w + gap) * U, k = clamp01(lit(i)), r = rise ? rise(i) : 1; if (r <= 0) continue;
    const yy = y * U + (1 - fx.outQuart(r)) * 30 * U;
    g.save(); g.globalAlpha *= alpha * clamp01(r * 2);
    const img = S.covers[i]; g.save(); g.beginPath(); g.rect(x, yy, w * U, h * U); g.clip();
    const s = Math.max((w * U) / img.width, (h * U) / img.height) * (1.0 + 0.04 * k); g.drawImage(img, x + (w * U - img.width * s) / 2, yy + (h * U - img.height * s) * 0.32, img.width * s, img.height * s);
    g.fillStyle = `rgba(6,9,21,${0.62 * (1 - k)})`; g.fillRect(x, yy, w * U, h * U); g.restore();
    if (k > 0) { g.save(); g.shadowColor = C.cyan; g.shadowBlur = 14 * U * k; g.strokeStyle = `rgba(127,227,255,${0.9 * k})`; g.lineWidth = 2 * U; g.strokeRect(x, yy, w * U, h * U); g.restore(); }
    g.strokeStyle = `rgba(169,177,214,${0.5 * (1 - k)})`; g.lineWidth = 1 * U; g.strokeRect(x, yy, w * U, h * U);
    fx.text(g, DAYS[i], x + (w * U) / 2, yy - 8 * U, { size: label * U, face: "Mukta", weight: 800, track: 0.16, align: "center", color: k > 0.5 ? C.cyan : C.mist });
    g.restore(); out.push([x, yy, w * U, h * U]);
  }
  return out;
}
/** the day strip at the top of each flash: SUN ... SAT, today's day lit cyan with a rule, past days white, the rest dim */
export function dayStrip(kit, t, day, t0, { y = 50, out = Infinity } = {}) {
  const g = kit.g, U = kit.U, W = kit.w; const k = fx.outQuart(fx.prog(t, t0, 0.3)), ko = fx.inQuart(fx.prog(t, out, 0.25)); if (k <= 0 || ko >= 1) return;
  const step = 62 * U, x0 = W / 2 - 3 * step;
  g.save(); g.globalAlpha *= k * (1 - ko);
  DAYS.forEach((d, i) => {
    const on = i === day, x = x0 + i * step; const col = on ? C.cyan : i < day ? "rgba(245,240,230,0.85)" : "rgba(169,177,214,0.55)";
    g.save(); if (on) { g.shadowColor = C.cyan; g.shadowBlur = 10 * U; } fx.text(g, d, x, y * U, { size: (on ? 17 : 15) * U, face: "Mukta", weight: 800, track: 0.16, align: "center", color: col }); g.restore();
  });
  fx.rule(g, x0 + day * step - 18 * U, (y + 9) * U, x0 + day * step + 18 * U, t, t0 + 0.1, { from: "center", color: C.cyan, width: 2 * U, out });
  g.restore();
}
