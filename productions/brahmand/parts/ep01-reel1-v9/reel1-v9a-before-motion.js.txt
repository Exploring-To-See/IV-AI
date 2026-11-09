// IV-AI Brahmand, Reel 1 v9 ("IV-AI's log", draft 5 script): You time travel every day.
// Kit timeline: setup(kit, {voices, mouth}) and frame(kit, S, t). Shots follow production/PRODUCTION-PLAN.md (Reel 1)
// and the frame-0 rule (bible v2: frame 0 = the cover, IV-AI is our own layer with "LOG 001" on its screen).
// Paid clips used: d1 (IV-AI beside a GPS satellite, Gate 5 take 2); free clips reused: c06-phone, c05-lab.
// Timings come from work/voices.json (estimated until the voice exists; tools/est_voices.py swaps in the real take).
import { C, ease, clamp01, richText, pill } from "/templates/brahmand-kit/kit/core.js";
import { clock, earth } from "/templates/brahmand-kit/kit/props.js";

const ART = "/productions/brahmand/style-frame/assets/art";
const loadImg = (src) => new Promise((r, e) => { const i = new Image(); i.onload = () => r(i); i.onerror = e; i.src = src; });

export async function setup(kit, { voices, mouth }) {
  const S = { ...voices, mouth: mouth.ivai || [] };
  S.earth = await earth(kit.envs.space, "/templates/brahmand-kit/assets/textures"); kit.scene.add(S.earth); kit.props.earth = S.earth;
  S.big = clock(kit.envs.space, { r: 0.8 }); kit.scene.add(S.big); kit.props.big = S.big;
  S.ground = clock(kit.envs.space, { r: 0.8 }); kit.scene.add(S.ground); kit.props.ground = S.ground;
  S.grain = await loadImg(`${ART}/grain.png`);
  const L = voices.lines; const order = Object.keys(L).map(Number).sort((a, b) => a - b);
  const NAME = { 1: "hook", 2: "intro", 3: "gps", 4: "rays", 5: "circles", 6: "jitter", 7: "einstein", 8: "gravity", 9: "speed", 10: "net", 11: "km", 13: "lab", 14: "navic", 15: "lamps", 16: "lost", 17: "future", 18: "tease" };
  S.secs = order.map((n, i) => ({ n, name: NAME[n], t0: i === 0 ? 0 : L[n] - 0.1, t1: i + 1 < order.length ? L[order[i + 1]] - 0.1 : voices.total }));
  S.end = voices.words[voices.words.length - 1].end; S.cache = new Map();
  S.w = (word, nth = 0) => { const xs = voices.words.filter((x) => x.w.replace(/[,.:?!]/g, "").toLowerCase() === word.toLowerCase()); return (xs[nth] || xs[0] || { at: 0 }).at; };
  return S;
}

// ---------- clips (frames extracted at 24 fps into work/clips/<name>/) ----------
const CLIPDIR = new URL("./work/clips/", import.meta.url).pathname;
const CLIP = { hook: ["phone", 0], gps: ["d1", 0], km: ["phone", 60], lab: ["lab", 0] }; // [clip, first frame]
const NF = { phone: 160, lab: 160, d1: 126 };
const sec = (S, t) => S.secs.find((s) => t >= s.t0 && t < s.t1) || S.secs[S.secs.length - 1];
function clipSrc(S, t) {
  const s = sec(S, t), c = CLIP[s.name]; if (!c) return null;
  const n = NF[c[0]], avail = n - c[1], len = Math.max(0.01, s.t1 - s.t0), rate = Math.min(1, (avail / 24) / len);
  const fr = Math.min(n, c[1] + Math.max(1, Math.floor((t - s.t0) * rate * 24) + 1));
  return `${CLIPDIR}${c[0]}/f${String(fr).padStart(5, "0")}.jpg`;
}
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

// ---------- IV-AI, overlays ----------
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
    g.fillStyle = C.cyan; g.shadowColor = C.cyan; g.shadowBlur = r * 0.4; g.textAlign = "center"; g.textBaseline = "middle";
    g.font = `800 ${r * 0.42}px Mukta`; g.fillText("LOG", 0, -r * 0.36); g.font = `800 ${r * 0.78}px Anek`; g.fillText(extra.log, 0, r * 0.26); g.restore();
  }
  g.restore();
}
function grainVignette(kit, S, t, vig = 0.55) {
  const g = kit.g, W = kit.w, H = kit.h;
  const v = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.78); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, `rgba(0,0,0,${vig})`); g.fillStyle = v; g.fillRect(0, 0, W, H);
  const k = Math.floor(t * 15); g.save(); g.globalAlpha = 0.07; g.globalCompositeOperation = "overlay";
  const ox = (k * 137) % 512, oy = (k * 251) % 512; for (let x = -ox; x < W; x += 512) for (let y = -oy; y < H; y += 512) g.drawImage(S.grain, x, y); g.restore();
}
function captions(kit, S, t) {
  const g = kit.g, U = kit.U, W = kit.w; const c = S.chunks.find((c) => t >= c.at && t < c.until); if (!c || t > S.end + 0.3) return;
  const y = 770 * U, size = 40 * U; g.save(); g.font = `800 ${size}px Mukta`; g.textBaseline = "middle";
  const sp = g.measureText(" ").width, ws = c.words.map((x) => g.measureText(x.w).width); const total = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1);
  const sc = Math.min(1, (W * 0.86) / total); g.translate(W / 2, y); g.scale(sc, sc); let x = -total / 2;
  c.words.forEach((wd, i) => {
    const on = t >= wd.at, pop = on ? 1 + 0.12 * Math.max(0, 1 - (t - wd.at) / 0.15) : 1;
    g.save(); g.translate(x + ws[i] / 2, 0); g.scale(pop, pop); g.textAlign = "center";
    g.lineWidth = size * 0.2; g.strokeStyle = "rgba(6,9,21,0.9)"; g.lineJoin = "round"; g.strokeText(wd.w, 0, 0);
    g.fillStyle = on ? (wd.key ? C.marigold : C.star) : "rgba(245,240,230,0.5)"; g.fillText(wd.w, 0, 0); g.restore(); x += ws[i] + sp;
  });
  g.restore();
}
function slam(kit, text, x, y, t, t0, { size = 60, color = C.star, font = "Anek" } = {}) {
  if (t < t0) return; const g = kit.g, U = kit.U; const k = clamp01((t - t0) / 0.12), s = 1.6 - 0.6 * ease(k);
  g.save(); g.globalAlpha = k; g.translate(x, y); g.scale(s, s); g.font = `800 ${size * U}px ${font}`; g.textAlign = "center"; g.textBaseline = "middle";
  g.lineWidth = size * U * 0.12; g.strokeStyle = "rgba(6,9,21,0.85)"; g.lineJoin = "round"; g.strokeText(text, 0, 0); g.fillStyle = color; g.fillText(text, 0, 0); g.restore();
}
function chip(kit, text, y, t, t0, { size = 15, bg = "rgba(11,16,38,0.88)", fg = C.star } = {}) {
  const a = ease(clamp01((t - t0) / 0.25)); if (a > 0) pill(kit.g, text, kit.w / 2, y * kit.U, { size: size * kit.U, bg, fg, alpha: a });
}
/** the hook card: big English words in the cover style, one Marigold phrase */
function hookCard(kit, t, a) {
  const g = kit.g, U = kit.U, W = kit.w; if (a <= 0) return;
  g.save(); g.globalAlpha = a; const gr = g.createLinearGradient(0, 470 * U, 0, 720 * U); gr.addColorStop(0, "rgba(6,9,21,0)"); gr.addColorStop(0.45, "rgba(6,9,21,0.72)"); gr.addColorStop(1, "rgba(6,9,21,0.8)");
  g.fillStyle = gr; g.fillRect(0, 470 * U, W, 260 * U);
  richText(g, "YOU TIME TRAVEL", W / 2, 590 * U, { size: 52 * U, font: "Anek" }); richText(g, "*EVERY DAY*", W / 2, 645 * U, { size: 52 * U, font: "Anek" });
  g.restore();
}
function satellite(kit, x, y, s, lamps, t) { // a simple drawn navigation satellite with 3 clock lamps
  const g = kit.g, U = kit.U; g.save(); g.translate(x, y); g.scale(s * U, s * U);
  g.fillStyle = "#1d2c66"; g.strokeStyle = "#7fa0ff"; g.lineWidth = 2;
  for (const dx of [-150, 70]) { g.fillRect(dx, -22, 80, 44); for (let i = 1; i < 4; i++) { g.beginPath(); g.moveTo(dx + i * 20, -22); g.lineTo(dx + i * 20, 22); g.stroke(); } }
  g.fillStyle = "#C9A24A"; g.fillRect(-70, -45, 140, 90); g.strokeStyle = "#8a6a20"; g.strokeRect(-70, -45, 140, 90);
  lamps.forEach((on, i) => { const lx = -40 + i * 40; g.beginPath(); g.arc(lx, 0, 13, 0, Math.PI * 2); g.fillStyle = on ? "#7FE3FF" : "#202638"; g.shadowColor = on ? "#7FE3FF" : "transparent"; g.shadowBlur = on ? 18 + 6 * Math.sin(t * 6 + i) : 0; g.fill(); g.shadowBlur = 0; });
  g.restore();
}
function mapPanel(kit, t, { dot = [0, 0], jitter = 0, circles = 0, ring = false } = {}) { // a dark city map with a blue location dot
  const g = kit.g, U = kit.U, W = kit.w; const cx = W / 2, cy = 400 * U;
  g.save(); g.fillStyle = "#0c1430"; g.fillRect(0, 0, W, kit.h);
  g.strokeStyle = "rgba(127,160,255,0.16)"; g.lineWidth = 6 * U; for (let i = -6; i < 8; i++) { g.beginPath(); g.moveTo(cx - 400 * U + i * 80 * U, 0); g.lineTo(cx - 200 * U + i * 80 * U, kit.h); g.stroke(); }
  g.lineWidth = 3 * U; for (let i = 0; i < 14; i++) { g.beginPath(); g.moveTo(0, i * 75 * U); g.lineTo(W, i * 75 * U + 60 * U); g.stroke(); }
  const pts = [[-170, -230], [180, -210], [-200, 170], [190, 200]];
  if (circles > 0) pts.forEach(([px, py], i) => { const k = ease(clamp01(circles * 4 - i)); if (k <= 0) return; const r = Math.hypot(px, py) * U * k; g.strokeStyle = `rgba(255,181,71,${0.75 * k})`; g.lineWidth = 2.5 * U; g.beginPath(); g.arc(cx + px * U, cy + py * U, r, 0, Math.PI * 2); g.stroke(); g.fillStyle = C.marigold; g.beginPath(); g.arc(cx + px * U, cy + py * U, 7 * U, 0, Math.PI * 2); g.fill(); });
  const jx = jitter * Math.sin(t * 31) * 10 * U, jy = jitter * Math.cos(t * 27) * 10 * U;
  const dx = cx + dot[0] * U + jx, dy = cy + dot[1] * U + jy;
  if (ring) { g.strokeStyle = "rgba(47,143,255,0.35)"; g.lineWidth = 2 * U; g.beginPath(); g.arc(dx, dy, (22 + 8 * Math.sin(t * 5)) * U, 0, Math.PI * 2); g.stroke(); }
  g.fillStyle = "#2F8FFF"; g.shadowColor = "#2F8FFF"; g.shadowBlur = 20 * U; g.beginPath(); g.arc(dx, dy, 11 * U, 0, Math.PI * 2); g.fill(); g.shadowBlur = 0;
  g.strokeStyle = "#fff"; g.lineWidth = 3 * U; g.stroke(); g.restore();
}

// ---------- the frame ----------
const FLAT = { mode: "flat", cam: { pos: [0, 0, 5], target: [0, 0, 0], bg: "#000" }, bloomStrength: 0 };
// India (78°E) faces the camera at rotation.y = pi/2 - phi(78°) = -2.93; a slow drift keeps it alive
const INDIA = Math.PI / 2 - ((78 + 180) / 360) * Math.PI * 2;
const spaceEarth = (kit, S, t, cam, rot = INDIA) => { kit.begin({ mode: "space", cam, starGain: 1.1 }); S.earth.visible = true; S.earth.userData.update(t); const r = rot + 0.08 * Math.sin(t * 0.07); S.earth.children[0].rotation.y = r; S.earth.children[1].rotation.y = r + 0.02 * Math.sin(t * 0.05); };
export function frame(kit, S, t) {
  const s = sec(S, t), st = clamp01((t - s.t0) / Math.max(0.01, s.t1 - s.t0)), U = kit.U, g = kit.g, W = kit.w, H = kit.h, w = S.w;
  switch (s.name) {
    case "hook": { // frame 0 = the cover: a phone map on a busy Indian street at night; IV-AI above with LOG 001; the hook card
      kit.begin(FLAT); clipShot(kit, S, t, 1.04 + 0.04 * ease(st)); grainVignette(kit, S, t, 0.5);
      const glide = ease(clamp01(t / 4)); drawIvai(kit, S, t, W * (0.5 + 0.06 * Math.sin(t * 0.4)), 210 * U - 10 * U * glide, 0.52 * W, { log: t < 2.2 ? "001" : null, look: [0, 0.3] });
      hookCard(kit, t, t < 2.6 ? 1 : 1 - ease(clamp01((t - 2.6) / 0.5)));
      if (t > w("10") - 0.05) { slam(kit, "+10 KM / DAY", W / 2, 120 * U, t, w("10"), { size: 40, color: C.marigold }); chip(kit, "IF NOBODY CORRECTS IT", 160, t, w("10") + 0.2); }
      break;
    }
    case "intro": { // pull up into orbit; IV-AI turns to camera
      const k = ease(st); spaceEarth(kit, S, t, { pos: [0, 0.6 + 0.4 * k, 6.2 - 0.6 * k], target: [0, -0.6, 0], fov: 36 });
      grainVignette(kit, S, t, 0.45); drawIvai(kit, S, t, W / 2, 330 * U, (0.45 + 0.2 * k) * W, { log: t < s.t0 + 0.6 ? "001" : null, eyes: t > w("family") ? "happy" : undefined });
      chip(kit, "IV-AI'S LOG 001 · SEASON 1: TIME", 92, t, s.t0 + 0.3);
      break;
    }
    case "gps": { // paid clip D1: IV-AI beside a GPS satellite
      kit.begin(FLAT); clipShot(kit, S, t, 1.02); grainVignette(kit, S, t, 0.4);
      slam(kit, "20,200 KM UP", W / 2, 110 * U, t, w("20,200"), { size: 42, color: C.marigold });
      chip(kit, "2 ORBITS A DAY · ATOMIC CLOCKS ON BOARD", 152, t, w("round") );
      break;
    }
    case "rays": { // four signals from four satellites to one phone
      spaceEarth(kit, S, t, { pos: [0, 1.4, 5.0], target: [0, -0.4, 0], fov: 40 }); grainVignette(kit, S, t, 0.45);
      const sats = [[0.16, 0.12], [0.84, 0.1], [0.08, 0.34], [0.92, 0.3]], target = [W / 2, 640 * U];
      sats.forEach(([sx, sy], i) => { const t0 = s.t0 + 0.4 + i * 0.5; if (t < t0) return; const k = ease(clamp01((t - t0) / 0.7)); const x0 = sx * W, y0 = sy * H;
        satellite(kit, x0, y0, 0.32, [1, 1, 1], t); g.save(); g.strokeStyle = "rgba(255,248,225,0.9)"; g.shadowColor = "#FFE9B0"; g.shadowBlur = 14 * U; g.lineWidth = 3 * U; g.setLineDash([10 * U, 8 * U]); g.lineDashOffset = -t * 60 * U;
        g.beginPath(); g.moveTo(x0, y0); g.lineTo(x0 + (target[0] - x0) * k, y0 + (target[1] - y0) * k); g.stroke(); g.restore(); });
      g.save(); g.fillStyle = "#2F8FFF"; g.shadowColor = "#2F8FFF"; g.shadowBlur = 24 * U; g.beginPath(); g.arc(target[0], target[1], 12 * U, 0, Math.PI * 2); g.fill(); g.restore();
      chip(kit, "4 OR MORE SIGNALS · HOW LONG EACH TOOK", 470, t, w("check"));
      break;
    }
    case "circles": { // time × speed of light = distance; four circles meet at you
      kit.begin(FLAT); mapPanel(kit, t, { circles: clamp01((t - w("Chaar") + 0.3) / 2.2), ring: t > w("point", 1) });
      grainVignette(kit, S, t, 0.4); slam(kit, "TIME × SPEED OF LIGHT = DISTANCE", W / 2, 105 * U, t, s.t0 + 0.2, { size: 22, color: C.star });
      if (t > w("tum")) slam(kit, "THAT POINT IS YOU", W / 2, 690 * U, t, w("tum"), { size: 34, color: C.marigold });
      break;
    }
    case "jitter": { // 1 ns off = 30 cm off
      kit.begin(FLAT); mapPanel(kit, t, { jitter: t > w("galat") ? 1 : 0.15, ring: true }); grainVignette(kit, S, t, 0.4);
      slam(kit, "1 ns = 30 cm", W / 2, 120 * U, t, w("nanosecond"), { size: 46, color: C.marigold });
      drawIvai(kit, S, t, W * 0.78, 620 * U, 0.34 * W, { brows: "up", rot: -0.12 });
      break;
    }
    case "einstein": { // 20 to 30 ns accuracy; Einstein's 1915 page
      kit.begin({ mode: "space", cam: { pos: [0, 0.2, 8], target: [0, 0.3, 0], fov: 38 }, starGain: 1.0 }); grainVignette(kit, S, t, 0.5);
      chip(kit, "NEEDED: ACCURATE TO 20-30 ns", 110, t, s.t0 + 0.2, { size: 17, bg: C.marigold, fg: C.night });
      const k = ease(clamp01((t - w("Einstein") + 0.2) / 0.4));
      if (k > 0) { g.save(); g.globalAlpha = k; g.translate(W / 2, 380 * U); g.rotate(-0.05 + 0.03 * Math.sin(t)); g.fillStyle = "#F2EAD8"; g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 20 * U; g.fillRect(-150 * U, -110 * U, 300 * U, 220 * U); g.shadowBlur = 0;
        g.fillStyle = "#3a3226"; g.font = `800 ${22 * U}px Mukta`; g.textAlign = "center"; g.fillText("1915", 0, -70 * U); g.font = `600 ${15 * U}px Mukta`; g.fillText("GENERAL RELATIVITY", 0, -44 * U);
        g.strokeStyle = "rgba(58,50,38,0.35)"; g.lineWidth = 2 * U; for (let i = 0; i < 6; i++) { g.beginPath(); g.moveTo(-120 * U, (-14 + i * 20) * U); g.lineTo((90 - (i % 3) * 30) * U, (-14 + i * 20) * U); g.stroke(); } g.restore(); }
      drawIvai(kit, S, t, W * 0.24, 640 * U, 0.36 * W, { eyes: "narrow" });
      break;
    }
    case "gravity": { // less gravity up there: the satellite clock runs fast, +45 µs a day
      kit.begin({ mode: "space", cam: { pos: [0, 0, 7], target: [0, 0, 0], fov: 40 }, starGain: 1.0 });
      S.big.visible = true; S.big.position.set(0, 1.25, 0); S.big.userData.set(t * 1.6 + 30);
      S.ground.visible = true; S.ground.position.set(0, -1.25, 0); S.ground.userData.set(t + 30); grainVignette(kit, S, t, 0.5);
      pill(g, "UP HERE", W / 2, 120 * U, { size: 15 * U, bg: "rgba(11,16,38,0.88)", fg: C.cyan }); pill(g, "ON THE GROUND", W / 2, 890 * U, { size: 15 * U, bg: "rgba(11,16,38,0.88)", fg: C.star });
      slam(kit, "GRAVITY: +45 µs / DAY", W / 2, 480 * U, t, w("45"), { size: 34, color: C.marigold });
      break;
    }
    case "speed": { // but speed slows the clock: −7 µs a day
      kit.begin({ mode: "space", cam: { pos: [0, 0, 7], target: [0, 0, 0], fov: 40 }, starGain: 1.4 }); grainVignette(kit, S, t, 0.45);
      g.save(); g.strokeStyle = "rgba(220,235,255,0.55)"; g.lineWidth = 2 * U; for (let i = 0; i < 26; i++) { const y = ((i * 97) % 900) * U + 30 * U, x = ((t * 900 + i * 211) % (W + 400 * U)) - 200 * U; g.beginPath(); g.moveTo(W - x, y); g.lineTo(W - x + 140 * U, y); g.stroke(); } g.restore();
      drawIvai(kit, S, t, W * 0.5, 400 * U, 0.5 * W, { rot: -0.08, eyes: "narrow" });
      slam(kit, "14,000 KM/H", W / 2, 120 * U, t, w("14,000"), { size: 36, color: C.star });
      slam(kit, "SPEED: −7 µs / DAY", W / 2, 640 * U, t, w("7"), { size: 34, color: "#7FE3FF" });
      break;
    }
    case "net": { // the key number
      kit.begin({ mode: "space", cam: { pos: [0, 0, 7], target: [0, 0, 0], fov: 40 }, starGain: 1.2 }); grainVignette(kit, S, t, 0.5);
      drawIvai(kit, S, t, W / 2, 300 * U, 0.46 * W, { eyes: t > w("38") + 0.2 ? "happy" : undefined });
      slam(kit, "+38 µs", W / 2, 560 * U, t, w("38"), { size: 96, color: C.marigold }); slam(kit, "EVERY DAY", W / 2, 640 * U, t, w("38") + 0.25, { size: 34, color: C.star });
      break;
    }
    case "km": { // the callback: 300 m per µs → the 10 km a day from the hook
      kit.begin(FLAT); clipShot(kit, S, t, 1.1); g.fillStyle = "rgba(6,9,21,0.35)"; g.fillRect(0, 0, W, H); grainVignette(kit, S, t, 0.5);
      slam(kit, "1 µs = 300 m", W / 2, 130 * U, t, w("300"), { size: 44, color: C.star });
      slam(kit, "+10 KM / DAY", W / 2, 470 * U, t, w("10", 1), { size: 54, color: C.marigold }); chip(kit, "REMEMBER THE 10 KM?", 520, t, w("10", 1) + 0.2);
      break;
    }
    case "lab": { // engineers set the clocks slow before launch
      kit.begin(FLAT); clipShot(kit, S, t, 1.05); grainVignette(kit, S, t, 0.5);
      chip(kit, "THE FIX: CLOCKS SET SLOW BEFORE LAUNCH", 110, t, w("engineers"), { size: 16, bg: C.marigold, fg: C.night });
      chip(kit, "YOUR PHONE DOES THE REST", 150, t, w("phone", 1));
      break;
    }
    case "navic": { // India: ISRO's NavIC
      const k = ease(st); spaceEarth(kit, S, t, { pos: [0.6, 0.9, 4.2 - 0.3 * k], target: [0, 0.1, 0], fov: 38 }); grainVignette(kit, S, t, 0.45);
      [[0.2, 0.18], [0.5, 0.1], [0.8, 0.2]].forEach(([x, y], i) => satellite(kit, x * W, y * H, 0.26, [1, 1, 1], t + i));
      drawIvai(kit, S, t, W * 0.74, 640 * U, 0.34 * W);
      chip(kit, "ISRO · NavIC · INDIA'S OWN NAVIGATION SYSTEM", 330, t, w("ISRO"), { size: 14, bg: C.marigold, fg: C.night });
      break;
    }
    case "lamps": { // IRNSS-1A: three atomic clocks go dark
      kit.begin({ mode: "space", cam: { pos: [0, 0, 7], target: [0, 0, 0], fov: 40 }, starGain: 1.0 }); grainVignette(kit, S, t, 0.5);
      const d0 = w("teeno"), lamps = [t < d0 + 0.3, t < d0 + 0.9, t < d0 + 1.5];
      satellite(kit, W / 2, 380 * U, 1.05, lamps, t);
      chip(kit, "IRNSS-1A · 3 ATOMIC CLOCKS FAILED", 560, t, w("IRNSS-1A"), { size: 16 });
      chip(kit, "REPORTED IN 2017", 600, t, w("2017"), { size: 13, bg: "rgba(11,16,38,0.88)", fg: C.mist });
      break;
    }
    case "lost": { // the satellite lives on, but its location job is gone
      kit.begin(FLAT); mapPanel(kit, t, { jitter: 0.6 }); g.fillStyle = "rgba(6,9,21,0.5)"; g.fillRect(0, 0, W, H);
      satellite(kit, W / 2, 200 * U, 0.7, [0, 0, 0], t); const a = 1 - ease(clamp01((t - w("gaya")) / 1)); g.save(); g.globalAlpha = a; g.strokeStyle = C.cyan; g.lineWidth = 3 * U; g.setLineDash([8 * U, 8 * U]); g.beginPath(); g.moveTo(W / 2, 240 * U); g.lineTo(W / 2, 400 * U); g.stroke(); g.restore();
      grainVignette(kit, S, t, 0.5); slam(kit, "NO CLOCK, NO LOCATION", W / 2, 640 * U, t, w("gaya"), { size: 34, color: C.marigold });
      break;
    }
    case "future": { // back up to orbit: you, a little into the future
      const k = ease(st); spaceEarth(kit, S, t, { pos: [0, 0.4, 5.4 - 0.4 * k], target: [0, -0.5, 0], fov: 38 }); grainVignette(kit, S, t, 0.45);
      drawIvai(kit, S, t, W / 2, 290 * U, 0.44 * W, { look: [0, 0.8] });
      slam(kit, "YOU: 38 µs A DAY", W / 2, 560 * U, t, w("38", 1), { size: 40, color: C.marigold }); slam(kit, "INTO THE FUTURE", W / 2, 612 * U, t, w("future", 1), { size: 30, color: C.star });
      break;
    }
    case "tease": { // sign-off; tomorrow's story
      const k = ease(st); spaceEarth(kit, S, t, { pos: [0, 0.3, 6 + 0.5 * k], target: [0, -0.4, 0], fov: 38 }); grainVignette(kit, S, t, 0.45);
      drawIvai(kit, S, t, W / 2, 330 * U, 0.42 * W, { eyes: "happy", rot: 0.12 * Math.sin(t * 3) });
      const a = ease(clamp01((t - w("Kal:") + 0.1) / 0.4));
      if (a > 0) { pill(g, "KAL · LOG 002", W / 2, 120 * U, { size: 20 * U, alpha: a }); pill(g, "1971: FOUR CLOCKS FLY ROUND THE WORLD", W / 2, 164 * U, { size: 14 * U, bg: "rgba(11,16,38,0.88)", fg: C.star, alpha: a }); }
      if (t > S.end + 0.2) { const b = ease(clamp01((t - S.end - 0.2) / 0.8)); g.save(); g.globalAlpha = b; richText(g, "*IV-AI* BRAHMAND", W / 2, 640 * U, { size: 42 * U, font: "Anek" }); g.restore(); pill(g, "+ FOLLOW", W / 2, 700 * U, { size: 18 * U, bg: C.star, fg: C.night, alpha: b }); }
      break;
    }
  }
  pill(g, "Earth maps: Solar System Scope, CC BY 4.0", W - 12 * U, 945 * U, { size: 7 * U, align: "right", bg: "rgba(0,0,0,0)", fg: "rgba(169,177,214,0.55)" });
  captions(kit, S, t);
  return kit.finish();
}
