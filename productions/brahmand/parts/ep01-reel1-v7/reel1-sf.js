// IV-AI Brahmand, Week 1 Reel 1 (script v5) in the style-frame look (Ishan, 7 Nov 2026: "the first video was the best,
// where the satellite came and said Tara... continue with that style"). The 26 Oct style frame's language, in 9:16:
// - the painted, lit night rooftop (string lights, chai, the city) with Ishu painted the way Tara was
//   (style-frame/src/paint-ishu.mjs: lookup, point, phone, think, surprised), small in frame, reacting, never lip-synced;
// - IV-AI's satellite gliding in like Pathik did, its screen-face talking with the narration (Manav's voice);
// - the camera tilting up from the roof into the three.js and shader cosmos (stars, Saturn), the lit 3D party room,
//   clocks and Earth from the brahmand kit; grain and vignette on every frame.
// Timing: work/voices.json (the Reel 1 narration, word timings), IV-AI's mouth: work/mouth.json.
import { C, ease, clamp01, richText, pill } from "/templates/brahmand-kit/kit/core.js";
import { partyRoom, clock, earth } from "/templates/brahmand-kit/kit/props.js";

const loadImg = (src) => new Promise((r, e) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => e(new Error(src)); i.src = src; });
const ART = "/productions/brahmand/style-frame/assets/art";
const POSES = ["lookup", "point", "phone", "think", "surprised"];
const SPRITE = { x: 900, y: 1100, w: 760, h: 860 }; // where the Ishu sprite sits on the 1920 x 2160 rooftop plate
const SEAT = [1370, 1900];

export async function setup(kit, { voices, mouth }) {
  const S = { ...voices, mouth: mouth.ivai || [] };
  S.at = (w, n = 0) => { const xs = S.words.filter((x) => x.w.replace(/[,.:?]/g, "").toLowerCase() === w.toLowerCase()); return (xs[n] || xs[0]).at; };
  S.party = partyRoom(kit.envs.party); kit.scene.add(S.party); kit.props.party = S.party;
  S.big = clock(kit.envs.space, { r: 0.9 }); S.big.position.set(0, 1.5, 0); kit.scene.add(S.big); kit.props.big = S.big;
  S.small = [];
  for (let i = 0; i < 6; i++) { const c = clock(kit.envs.space, { r: 0.32 }); c.position.set(-0.8 + (i % 3) * 0.8, -0.05 - Math.floor(i / 3) * 0.82, 0.2); kit.scene.add(c); kit.props[`small${i}`] = c; S.small.push(c); }
  S.earth = await earth(kit.envs.space, "/templates/brahmand-kit/assets/textures"); kit.scene.add(S.earth); kit.props.earth = S.earth;
  S.plate = await loadImg("/templates/brahmand-kit/assets/plates/roof-tall-1920x2160.png");
  S.grain = await loadImg(`${ART}/grain.png`);
  S.hawking = await loadImg("/templates/brahmand-kit/assets/photos/hawking-card.jpg");
  S.ishu = {}; for (const p of POSES) S.ishu[p] = await loadImg(`${ART}/ishu/${p}.png`);
  const A = S.at;
  // [start, name]; each section runs to the next one's start
  const SEC = [[0, "roofOpen"], [A("Stephen") - 0.1, "party"], [A("Invitation") - 0.1, "envelope"], [A("Koi") - 0.15, "empty"], [A("Par") - 0.12, "roofProof"],
    [A("Agle") - 0.15, "tilt"], [A("Newton") - 0.2, "clocks"], [A("1905") - 0.12, "einstein"], [A("light") - 0.15, "roofRule"], [A("lagbhag") - 0.12, "earth"],
    [A("Ab") - 0.12, "roofTrain"], [A("Speed", 3) - 0.12, "roofIdea"], [A("Kal") - 0.12, "tease"]];
  S.secs = SEC.map(([t0, name], i) => ({ t0, name, t1: i + 1 < SEC.length ? SEC[i + 1][0] : voices.total }));
  S.end = 76.35; S.cache = new Map();
  return S;
}

// ---------- animated painted shots (HeyGen image-to-video of our painted frames, 7 Nov) ----------
const CLIPDIR = new URL("./work/clips/", import.meta.url).pathname;
// Ishu as Ishan's approved render (7 Nov: "the painted Ishu looks bad, use this"): HeyGen reference_to_video with the
// hero render, IV-AI's satellite render and our empty rooftop as references (render-ishu/README.md)
const CLIP = { roofOpen: ["r1-lookup", 1], roofProof: ["r3-phone", 1], roofRule: ["r2-point", 1], roofTrain: ["r4-think", 1], roofIdea: ["r5-surprised", 1] }; // [clip, how much of it to use]
const NF = { "r1-lookup": 160, "r2-point": 194, "r3-phone": 194, "r4-think": 194, "r5-surprised": 160 };
function clipSrc(S, t) {
  const s = sec(S, t); let name = s.name, t0 = s.t0, len = s.t1 - s.t0;
  if (name === "tilt" && t - s.t0 < 1.3) { const pv = S.secs[S.secs.indexOf(s) - 1]; name = pv.name; t0 = pv.t0; len = pv.t1 - pv.t0; } // the previous roof clip keeps running into the tilt
  const c = CLIP[name]; if (!c) return null;
  const n = NF[c[0]], dur = (n / 24) * c[1], rate = Math.min(1, dur / Math.max(0.01, len));
  const fr = Math.min(n, Math.max(1, Math.floor((t - t0) * rate * 24) + 1));
  return `${CLIPDIR}${c[0]}/f${String(fr).padStart(5, "0")}.jpg`;
}
export async function prepare(kit, S, t) {
  const src = clipSrc(S, t); if (!src || S.cache.has(src)) return;
  if (S.cache.size > 6) S.cache.delete(S.cache.keys().next().value);
  S.cache.set(src, await loadImg(src));
}
function clipShot(kit, S, t, zoom = 1) { // draw the animated shot to cover the 9:16 frame (a slow extra push)
  const img = S.cache.get(clipSrc(S, t)); if (!img) return false;
  const g = kit.g, W = kit.w, H = kit.h; const s = Math.max(W / img.width, H / img.height) * zoom;
  g.drawImage(img, (W - img.width * s) / 2, (H - img.height * s) / 2, img.width * s, img.height * s); return true;
}

// ---------- shared pieces ----------
const sec = (S, t) => S.secs.find((s) => t >= s.t0 && t < s.t1) || S.secs[S.secs.length - 1];
function blink(t, seed) { let s = seed * 1.7, at = 0.8 + (seed % 1) * 1.5; while (at < t + 1) { if (t >= at && t < at + 0.13) return true; s = (s * 9301 + 49297) % 233280; at += 2.6 + (s / 233280) * 1.8; } return false; }
function ivaiFace(S, t, extra = {}) {
  const m = S.mouth[Math.floor(t * 30)] || "X"; const talking = t < S.end && m !== "X";
  return { eyes: blink(t, 7.1) ? "closed" : extra.eyes || "oval", brows: extra.brows, mouth: talking ? m : extra.rest || "X", look: talking ? [0, 0] : [0.4, 0.1] };
}
function drawIvai(kit, S, t, x, y, size, extra = {}) {
  const g = kit.g; const cv = kit.ivaiCanvas(ivaiFace(S, t, extra), t);
  g.save(); g.translate(x, y + Math.sin(t * 1.7) * 6 * kit.U); g.rotate(0.04 * Math.sin(t * 1.1) + (extra.rot || 0));
  const glow = g.createRadialGradient(0, 0, 0, 0, 0, size * 0.6); glow.addColorStop(0, "rgba(255,190,110,0.18)"); glow.addColorStop(1, "rgba(255,190,110,0)");
  g.fillStyle = glow; g.fillRect(-size, -size, size * 2, size * 2);
  g.drawImage(cv, -size / 2, -size / 2, size, size); g.restore();
}
function grainVignette(kit, t, vig = 0.55) {
  const g = kit.g, W = kit.w, H = kit.h;
  const v = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.78); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, `rgba(0,0,0,${vig})`); g.fillStyle = v; g.fillRect(0, 0, W, H);
  const k = Math.floor(t * 15); g.save(); g.globalAlpha = 0.07; g.globalCompositeOperation = "overlay";
  const ox = (k * 137) % 512, oy = (k * 251) % 512; for (let x = -ox; x < W; x += 512) for (let y = -oy; y < H; y += 512) g.drawImage(S_GRAIN, x, y); g.restore();
}
let S_GRAIN = null;
/** the painted rooftop plate seen through a camera: centre (cx, cy) in plate px, zoom 1 = full plate height */
function roofCam(kit, S, cx, cy, zoom) {
  const ch = 2160 / zoom, cw = ch * (kit.w / kit.h);
  cx = Math.min(1920 - cw / 2, Math.max(cw / 2, cx)); cy = Math.min(2160 - ch / 2, Math.max(ch / 2, cy));
  const x0 = cx - cw / 2, y0 = cy - ch / 2, k = kit.w / cw;
  kit.g.drawImage(S.plate, x0, y0, cw, ch, 0, 0, kit.w, kit.h);
  return (px, py) => [(px - x0) * k, (py - y0) * k, k];
}
function ishu(kit, S, t, map, pose, from = null, fromT = 0) {
  const g = kit.g; const [sx, sy, k] = map(SPRITE.x, SPRITE.y);
  const [ax, ay] = map(...SEAT); const br = 1 + 0.007 * Math.sin(t * 1.6);
  const draw = (p, a) => { g.save(); g.globalAlpha = a; g.translate(ax, ay); g.scale(1, br); g.translate(-ax, -ay); g.drawImage(S.ishu[p], sx, sy, SPRITE.w * k, SPRITE.h * k); g.restore(); };
  const kx = from ? clamp01((t - fromT) / 0.18) : 1;
  if (from && kx < 1) draw(from, 1 - kx);
  draw(pose, kx);
}
function captions(kit, S, t) {
  const g = kit.g, U = kit.U, W = kit.w; const c = S.chunks.find((c) => t >= c.at && t < c.until); if (!c || t > S.end) return;
  const y = 760 * U, size = 44 * U; g.save(); g.font = `800 ${size}px Mukta`; g.textBaseline = "middle";
  const sp = g.measureText(" ").width, ws = c.words.map((x) => g.measureText(x.w).width); const total = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1);
  const sc = Math.min(1, (W * 0.9) / total); g.translate(W / 2, y); g.scale(sc, sc); let x = -total / 2;
  c.words.forEach((wd, i) => {
    const on = t >= wd.at, pop = on ? 1 + 0.12 * Math.max(0, 1 - (t - wd.at) / 0.15) : 1;
    g.save(); g.translate(x + ws[i] / 2, 0); g.scale(pop, pop); g.textAlign = "center";
    g.lineWidth = size * 0.2; g.strokeStyle = "rgba(6,9,21,0.9)"; g.lineJoin = "round"; g.strokeText(wd.w, 0, 0);
    g.fillStyle = on ? (wd.key ? C.marigold : C.star) : "rgba(245,240,230,0.5)"; g.fillText(wd.w, 0, 0); g.restore(); x += ws[i] + sp;
  });
  g.restore();
}
function slam(kit, text, x, y, t, t0, { size = 60, color = C.star } = {}) {
  if (t < t0) return; const g = kit.g, U = kit.U; const k = clamp01((t - t0) / 0.12), s = 1.6 - 0.6 * ease(k);
  g.save(); g.globalAlpha = k; g.translate(x, y); g.scale(s, s); g.font = `800 ${size * U}px Anek`; g.textAlign = "center"; g.textBaseline = "middle";
  g.lineWidth = size * U * 0.12; g.strokeStyle = "rgba(6,9,21,0.85)"; g.lineJoin = "round"; g.strokeText(text, 0, 0); g.fillStyle = color; g.fillText(text, 0, 0); g.restore();
}
/** the rooftop shots' text, kept in a slim strip at the very top so it never covers IV-AI or Ishu: rows of pills */
function strip(kit, t, rows) {
  const g = kit.g, U = kit.U, W = kit.w;
  g.save(); const k = ease(clamp01((t - rows[0][0].at + 0.05) / 0.3)); if (k > 0) { const gr = g.createLinearGradient(0, 0, 0, 150 * U); gr.addColorStop(0, `rgba(4,6,18,${0.75 * k})`); gr.addColorStop(1, "rgba(4,6,18,0)"); g.fillStyle = gr; g.fillRect(0, 0, W, 150 * U); } g.restore();
  rows.forEach((row, ri) => {
    const y = (40 + ri * 40) * U; const vis = row.filter((p) => t >= p.at);
    if (!vis.length) return;
    g.save(); const sizes = row.map((p) => (p.size || 15) * U); g.font = `800 ${sizes[0]}px Mukta`;
    const ws = row.map((p, i) => { g.font = `800 ${sizes[i]}px Mukta`; return g.measureText(p.text).width + sizes[i] * 1.2; }); const gap = 10 * U;
    const tot = ws.reduce((a, b) => a + b, 0) + gap * (row.length - 1); let x = W / 2 - tot / 2; g.restore();
    row.forEach((p, i) => { const a = ease(clamp01((t - p.at) / 0.25)); if (a > 0) pill(kit.g, p.text, x + ws[i] / 2, y, { size: sizes[i], bg: p.bg || C.marigold, fg: p.fg || C.night, alpha: a }); x += ws[i] + gap; });
  });
}
function card(kit, x, y, w, lines, t, t0, { tilt = -0.04 } = {}) { // a cream paper card with lines of text, popping in
  const g = kit.g, U = kit.U; const k = ease(clamp01((t - t0) / 0.25)); if (k <= 0) return;
  g.save(); g.globalAlpha = k; g.translate(x, y); g.rotate(tilt); g.scale(0.85 + 0.15 * k, 0.85 + 0.15 * k);
  const h = 22 * U + lines.length * 34 * U; g.fillStyle = "#F5EFE6"; g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 18 * U; g.beginPath(); g.roundRect(-w / 2, -h / 2, w, h, 12 * U); g.fill(); g.shadowBlur = 0;
  lines.forEach((ln, i) => { g.fillStyle = ln.color || C.night; g.font = `800 ${(ln.size || 22) * U}px Mukta`; g.textAlign = "center"; g.fillText(ln.text, 0, -h / 2 + 34 * U + i * 34 * U); });
  g.restore();
}
function photoCard(kit, img, t, t0, credit, name) {
  const g = kit.g, U = kit.U; const k = ease(clamp01((t - t0) / 0.35)); if (k <= 0) return;
  const cw = 168 * U, ch = cw * img.height / img.width, x = kit.w / 2 - cw / 2, y = 262 * U - (1 - k) * 30 * U;
  g.save(); g.globalAlpha = k; g.translate(x + cw / 2, y + ch / 2); g.rotate(-0.035); g.translate(-(x + cw / 2), -(y + ch / 2));
  g.shadowColor = "rgba(0,0,0,0.55)"; g.shadowBlur = 24 * U; g.fillStyle = C.star; g.fillRect(x - 8 * U, y - 8 * U, cw + 16 * U, ch + 40 * U);
  g.shadowBlur = 0; g.drawImage(img, x, y, cw, ch);
  g.fillStyle = C.night; g.font = `800 ${17 * U}px Mukta`; g.textAlign = "center"; g.fillText(name, x + cw / 2, y + ch + 22 * U);
  g.font = `500 ${10 * U}px Mukta`; g.fillStyle = "#555"; g.fillText(credit, x + cw / 2, y + ch + 34 * U); g.restore();
}
function iconPop(kit, label, kind, x, y, t, t0) {
  const g = kit.g, U = kit.U; const k = ease(clamp01((t - t0) / 0.25)); if (k <= 0) return;
  g.save(); g.globalAlpha = k; g.translate(x, y); g.scale(0.7 + 0.3 * k, 0.7 + 0.3 * k);
  g.shadowColor = "#FFB547"; g.shadowBlur = 26 * U; g.fillStyle = "rgba(11,16,38,0.6)"; g.beginPath(); g.arc(0, 0, 44 * U, 0, Math.PI * 2); g.fill();
  g.shadowBlur = 10 * U; g.strokeStyle = C.marigold; g.lineWidth = 3.2 * U; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath();
  if (kind === "plane") { g.moveTo(-26 * U, 4 * U); g.lineTo(26 * U, -6 * U); g.moveTo(0, -1 * U); g.lineTo(-10 * U, -22 * U); g.moveTo(0, -1 * U); g.lineTo(6 * U, 18 * U); }
  if (kind === "lab") { g.arc(0, 0, 22 * U, 0, Math.PI * 2); g.moveTo(0, 0); g.lineTo(0, -14 * U); g.moveTo(0, 0); g.lineTo(10 * U, 6 * U); }
  if (kind === "phone") { g.roundRect(-13 * U, -24 * U, 26 * U, 48 * U, 5 * U); }
  g.stroke(); g.shadowBlur = 0; g.fillStyle = C.star; g.font = `800 ${13 * U}px Mukta`; g.textAlign = "center"; g.fillText(label, 0, 66 * U); g.restore();
}
function ghostTrain(kit, t, t0, dur, y) {
  const g = kit.g, U = kit.U, W = kit.w; const k = clamp01((t - t0) / dur); if (k <= 0 || k >= 1) return; const x = W * 1.2 - k * W * 2.0;
  g.save(); g.globalAlpha = 0.55 * Math.sin(Math.PI * k); g.strokeStyle = C.cyan; g.lineWidth = 2 * U; g.shadowColor = C.cyan; g.shadowBlur = 14 * U;
  for (let i = 0; i < 4; i++) { const cx = x + i * 130 * U; g.strokeRect(cx, y, 120 * U, 52 * U); for (let j = 0; j < 3; j++) g.strokeRect(cx + 12 * U + j * 36 * U, y + 10 * U, 24 * U, 18 * U); g.beginPath(); g.arc(cx + 24 * U, y + 58 * U, 7 * U, 0, Math.PI * 2); g.arc(cx + 96 * U, y + 58 * U, 7 * U, 0, Math.PI * 2); g.stroke(); }
  g.restore();
}
function lightRay(kit, t, t0, y0, y1) {
  const g = kit.g, U = kit.U, W = kit.w; if (t < t0) return; const k = clamp01((t - t0) / 0.6);
  const x0 = -40 * U, x1 = W + 40 * U, hx = x0 + (x1 - x0) * k, hy = y0 + (y1 - y0) * k;
  const gr = g.createLinearGradient(x0, y0, hx, hy); gr.addColorStop(0, "rgba(255,240,200,0)"); gr.addColorStop(1, "rgba(255,248,225,1)");
  g.save(); g.shadowColor = "#FFE9B0"; g.shadowBlur = 22 * U; g.strokeStyle = gr; g.lineWidth = 5 * U; g.lineCap = "round"; g.beginPath(); g.moveTo(x0, y0); g.lineTo(hx, hy); g.stroke(); g.restore();
}
function stretchClock(kit, t, t0, x, y) {
  const g = kit.g, U = kit.U; if (t < t0 - 0.5) return; const k = ease(clamp01((t - t0) / 0.7)); const a = ease(clamp01((t - t0 + 0.5) / 0.3));
  g.save(); g.globalAlpha = a; g.translate(x, y); g.scale(1 + 0.9 * k, 1 / Math.sqrt(1 + 0.9 * k)); g.strokeStyle = C.marigold; g.lineWidth = 4 * U; g.shadowColor = "#FFB547"; g.shadowBlur = 16 * U;
  g.beginPath(); g.arc(0, 0, 34 * U, 0, Math.PI * 2); g.moveTo(0, 0); g.lineTo(0, -22 * U); g.moveTo(0, 0); g.lineTo(15 * U, 9 * U); g.stroke(); g.restore();
}

// ---------- the frame ----------
const FLAT = { mode: "flat", cam: { pos: [0, 0, 5], target: [0, 0, 0], bg: "#000" }, bloomStrength: 0 };
export function frame(kit, S, t) {
  S_GRAIN = S.grain;
  const s = sec(S, t), st = (t - s.t0) / Math.max(0.01, s.t1 - s.t0), U = kit.U, g = kit.g, W = kit.w, A = S.at;
  switch (s.name) {
    case "roofOpen": { // the style frame's opening: the rooftop at night, then IV-AI glides in and turns to camera
      kit.begin(FLAT);
      if (!clipShot(kit, S, t)) {
      const m = roofCam(kit, S, 1300 - 40 * ease(st), 1296, 1.26 + 0.06 * ease(st));
      ishu(kit, S, t, m, "lookup");
      const k = ease(clamp01((t - 0.2) / 1.4)); const [ix, iy] = m(1000, 1300);
      drawIvai(kit, S, t, ix - (1 - k) * 360 * U, iy - (1 - k) * 60 * U, 190 * U, { rot: -0.15 * (1 - k) });
      }
      grainVignette(kit, t, 0.6);
      strip(kit, t, [[{ text: "NOBODY CAME TO THIS PARTY", at: 0, size: 19 }], [{ text: "PART 1 / 7 · TIME TRAVEL", at: 0, size: 13, bg: "rgba(11,16,38,0.88)", fg: C.star }, { text: "28 JUNE 2009 · CAMBRIDGE", at: A("June"), size: 13, bg: "rgba(11,16,38,0.88)", fg: C.marigold }]]);
      break;
    }
    case "party": case "empty": { // the lit 3D party room; Hawking's photo card; then nobody came
      const k = ease(st), empty = s.name === "empty";
      const cam = empty ? { pos: [0, 1.3, 3.2 + 1.8 * k], target: [0, 1.15, -1.5], fov: 42 } : { pos: [0, 1.4 + 0.2 * k, 5.6 - 1.6 * k], target: [0, 1.45 + 0.3 * k, -1.5], fov: 40 };
      kit.begin({ mode: "party", cam: { ...cam, bg: "#0a0d1f" }, bloomStrength: 0.35, exposure: empty ? 0.6 : 1.0 });
      S.party.visible = true; S.party.userData.update(t);
      if (!empty) {
        if (t < A("champagne") + 0.1) photoCard(kit, S.hawking, t, A("Stephen"), "Photo: NASA/Paul E. Alers, 2008", "Stephen Hawking");
        else { slam(kit, "CHAMPAGNE", W / 2, 230 * U, t, A("champagne"), { size: 34, color: C.marigold }); slam(kit, "BALLOONS", W / 2, 278 * U, t, A("gubbare"), { size: 34, color: C.marigold }); slam(kit, "FOOD", W / 2, 326 * U, t, A("khaana"), { size: 34, color: C.marigold }); }
      } else {
        g.fillStyle = "rgba(8,10,24,0.25)"; g.fillRect(0, 0, W, kit.h);
        slam(kit, "NOBODY CAME", W / 2, 640 * U, t, A("Koi"), { size: 56, color: "#E86A5A" });
        card(kit, W / 2, 470 * U, 400 * U, [{ text: "HAWKING:", size: 16, color: "#8a5a2a" }, { text: "“experimental evidence that", size: 20 }, { text: "time travel is not possible”", size: 20 }], t, A("kaha"));
      }
      pill(g, "ILLUSTRATION", W - 30 * U, 900 * U, { size: 10 * U, align: "right", bg: "rgba(11,16,38,0.6)", fg: C.mist });
      grainVignette(kit, t, 0.45);
      break;
    }
    case "envelope": {
      kit.begin({ mode: "party", cam: { pos: [0.1, 1.1, 1.3], target: [0, 0.82, -0.4], fov: 34, bg: "#0a0d1f" }, bloomStrength: 0.3, exposure: 0.8 });
      S.party.visible = true; S.party.userData.update(t);
      envelope(kit, S, t, s); grainVignette(kit, t, 0.45);
      break;
    }
    case "roofProof": { // back on the roof: one kind of time travel is real, and measured
      kit.begin(FLAT);
      if (!clipShot(kit, S, t)) {
      const m = roofCam(kit, S, 1290, 1296, 1.3 + 0.05 * ease(st));
      const tp = A("phone") - 0.35; ishu(kit, S, t, m, t < tp ? "lookup" : "phone", t < tp ? null : "lookup", tp);
      const [ix, iy] = m(1000, 1330); drawIvai(kit, S, t, ix, iy, 190 * U, { eyes: t > A("roz") && t < A("roz") + 1.2 ? "happy" : undefined });
      }
      grainVignette(kit, t, 0.6);
      strip(kit, t, [[{ text: "TIME TRAVEL IS REAL", at: A("time", 2), size: 19 }, { text: "INTO THE FUTURE · MEASURED", at: A("roz") + 0.3, size: 13, bg: "rgba(11,16,38,0.88)", fg: C.cyan }],
        [{ text: "PLANES", at: A("hawai"), size: 14, bg: C.star }, { text: "LABS", at: A("labs"), size: 14, bg: C.star }, { text: "YOUR PHONE", at: A("phone"), size: 14, bg: C.star }]]);
      break;
    }
    case "tilt": case "tease": { // the style frame's tilt: from the roof up into the stars, Saturn drifts in
      const tilt = 1.3, tk = (t - s.t0) / tilt;
      if (tk < 1) {
        kit.begin(FLAT); const e = ease(tk);
        if (s.name === "tilt" && clipShot(kit, S, t, 1 + 0.25 * e)) { g.fillStyle = `rgba(4,6,16,${0.8 * e})`; g.fillRect(0, 0, W, kit.h); }
        else { const m = roofCam(kit, S, 1290, 1296 - 760 * e, 1.3 - 0.1 * e); ishu(kit, S, t, m, "lookup"); const [ix, iy] = m(1000, 1300); drawIvai(kit, S, t, ix, iy, 190 * U); }
        grainVignette(kit, t, 0.6);
      } else {
        const k = ease(clamp01((t - s.t0 - tilt) / 3.5));
        kit.begin({ mode: "space", cam: { pos: [0, 0.2, 9], target: [0, 0.4 - 0.4 * k, 0], fov: 36 }, starGain: 1.1 });
        kit.showSaturn([1.1, 2.6 - 1.4 * k, -4.5], 1.0);
        drawIvai(kit, S, t, W * 0.3, 620 * U, 200 * U);
        grainVignette(kit, t, 0.5);
        if (s.name === "tilt") {
          const a1 = ease(clamp01((t - A("din")) / 0.3)), a2 = ease(clamp01((t - A("sawaal")) / 0.3));
          if (a1 > 0) pill(g, "7 DAYS", W * 0.32, 170 * U, { size: 22 * U, alpha: a1 }); if (a2 > 0) pill(g, "7 QUESTIONS", W * 0.68, 170 * U, { size: 22 * U, alpha: a2 });
          slam(kit, "WHAT IS TIME?", W / 2, 250 * U, t, A("time", 3), { size: 54, color: C.marigold });
        } else {
          ghostTrain(kit, t, s.t0 + 1.0, 4.0, 300 * U);
          const a = ease(clamp01((t - A("Kal")) / 0.4)); if (a > 0) { pill(g, "PART 2 · TOMORROW", W / 2, 150 * U, { size: 22 * U, alpha: a }); pill(g, "A moving clock runs slow", W / 2, 196 * U, { size: 14 * U, bg: "rgba(11,16,38,0.85)", fg: C.star, alpha: a }); }
          if (t > S.end) { // the wordmark glows in, as at the end of the style frame
            const b = ease(clamp01((t - S.end) / 0.8)); g.save(); g.globalAlpha = b; g.shadowColor = "#FFB547"; g.shadowBlur = 30 * U * b;
            richText(g, "*IV-AI* BRAHMAND", W / 2, 780 * U, { size: 44 * U, font: "Anek" }); g.restore();
            pill(g, "+ FOLLOW", W / 2, 840 * U, { size: 18 * U, bg: C.star, fg: C.night, alpha: b });
          }
        }
      }
      break;
    }
    case "clocks": {
      const k = ease(st);
      kit.begin({ mode: "space", cam: { pos: [0, 0.55, 8.2 - 0.9 * k], target: [0, 0.6, 0], fov: 40 }, starGain: 1.1 });
      S.big.visible = true; S.big.userData.set(t + 10); S.small.forEach((c) => { c.visible = true; c.userData.set(t + 10); });
      grainVignette(kit, t, 0.5);
      pill(g, "NEWTON: ONE CLOCK FOR THE WHOLE UNIVERSE", W / 2, 95 * U, { size: 14 * U, alpha: ease(clamp01((t - s.t0) / 0.4)) });
      if (t > A("ghadi")) slam(kit, "SAME TIME FOR EVERYONE", W / 2, 700 * U, t, A("ghadi"), { size: 30, color: C.marigold });
      break;
    }
    case "einstein": {
      kit.begin({ mode: "space", cam: { pos: [0.4, 0.2, 0], target: [0.9, 0.3, -1], fov: 36 }, starGain: 1.0 });
      kit.showSaturn([2.2, 0.8, -7.0], 0.9); grainVignette(kit, t, 0.5);
      einsteinCard(kit, t, s.t0); const r = ease(clamp01((t - A("niyam")) / 0.3)); if (r > 0) pill(g, "ONE SIMPLE RULE", W / 2, 455 * U, { size: 16 * U, alpha: r });
      break;
    }
    case "roofRule": { // Ishu points at the sky as the light rule crosses it
      kit.begin(FLAT);
      if (!clipShot(kit, S, t)) {
      const m = roofCam(kit, S, 1290, 1296, 1.28 + 0.04 * ease(st));
      ishu(kit, S, t, m, "point");
      const [ix, iy] = m(980, 1330); drawIvai(kit, S, t, ix, iy, 180 * U);
      }
      grainVignette(kit, t, 0.6);
      lightRay(kit, t, A("light"), 128 * U, 190 * U);
      strip(kit, t, [[{ text: "LIGHT'S SPEED = SAME FOR EVERYONE", at: A("light"), size: 17 }],
        [{ text: "STANDING: c", at: A("khade"), size: 13, bg: "rgba(11,16,38,0.88)", fg: C.star }, { text: "IN A ROCKET: c", at: A("rocket"), size: 13, bg: "rgba(11,16,38,0.88)", fg: C.star }]]);
      break;
    }
    case "earth": {
      kit.begin({ mode: "space", cam: { pos: [0, 1.0, 8.4], target: [0, -0.35, 0], fov: 34 } });
      S.earth.visible = true; const lapT = Math.max(0, t - A("dharti")); const laps = lapT < 1 ? lapT * 7.5 : 7.5 + (lapT - 1) * 0.6;
      S.earth.userData.update(t, { laps }); grainVignette(kit, t, 0.45);
      slam(kit, "3 LAKH KM/S", W / 2, 150 * U, t, A("lagbhag"), { size: 50, color: C.marigold });
      const c = ease(clamp01((t - A("second") - 0.2) / 0.3)); if (c > 0) pill(g, "c = 299,792,458 m/s (exact)", W / 2, 200 * U, { size: 14 * U, bg: C.star, fg: C.night, alpha: c });
      if (t >= A("dharti")) { const n = Math.min(7.5, lapT * 7.5); pill(g, `${n.toFixed(1)} laps`, W / 2, 680 * U, { size: 30 * U }); pill(g, lapT < 1.05 ? "IN 1 SECOND" : "1 SECOND = 7.5 LAPS OF EARTH", W / 2, 728 * U, { size: 13 * U, bg: "rgba(11,16,38,0.8)", fg: C.star }); }
      break;
    }
    case "roofTrain": { // the puzzle: a ball's speed adds on a train, light's doesn't
      kit.begin(FLAT);
      if (!clipShot(kit, S, t)) {
      const m = roofCam(kit, S, 1290, 1296, 1.3);
      ishu(kit, S, t, m, "think");
      const [ix, iy] = m(980, 1330); drawIvai(kit, S, t, ix, iy, 180 * U, { brows: "up" });
      }
      grainVignette(kit, t, 0.6);
      ghostTrain(kit, t, A("gadbad") - 0.2, 5.5, 118 * U);
      strip(kit, t, [[{ text: "BALL ON A TRAIN: SPEEDS ADD", at: A("gend"), size: 15, bg: C.star }], [{ text: "LIGHT ON A TRAIN: ALWAYS c", at: A("light", 2), size: 15 }]]);
      break;
    }
    case "roofIdea": { // the big idea: speed can't change, so time does
      kit.begin(FLAT);
      if (!clipShot(kit, S, t)) {
      const m = roofCam(kit, S, 1290, 1296, 1.3 + 0.06 * ease(st));
      ishu(kit, S, t, m, "surprised");
      const [ix, iy] = m(980, 1330); drawIvai(kit, S, t, ix, iy, 180 * U, { eyes: t > A("time", 5) ? "round" : undefined });
      }
      grainVignette(kit, t, 0.6);
      strip(kit, t, [[{ text: "THE BIG IDEA", at: s.t0, size: 13, bg: "rgba(11,16,38,0.88)", fg: C.marigold }], [{ text: "SPEED: FIXED", at: A("badal"), size: 17, bg: "#8a8f9e", fg: C.night }, { text: "TIME: STRETCHES", at: A("time", 5), size: 19 }]]);
      break;
    }
  }
  captions(kit, S, t);
  return kit.finish();
}

function envelope(kit, S, t, s) {
  const g = kit.g, U = kit.U, W = kit.w, A = S.at; const k = ease(clamp01((t - s.t0) / 0.5));
  const cx = W / 2, cy = 330 * U;
  g.save(); g.globalAlpha = k;
  const loopK = ease(clamp01((t - A("future")) / 0.9));
  const cardBox = (x, y, top, big, col) => { g.fillStyle = C.star; g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 16 * U; g.beginPath(); g.roundRect(x - 62 * U, y - 52 * U, 124 * U, 104 * U, 10 * U); g.fill(); g.shadowBlur = 0; g.fillStyle = col; g.beginPath(); g.roundRect(x - 62 * U, y - 52 * U, 124 * U, 30 * U, [10 * U, 10 * U, 0, 0]); g.fill(); g.fillStyle = C.star; g.font = `800 ${13 * U}px Mukta`; g.textAlign = "center"; g.fillText(top, x, y - 32 * U); g.fillStyle = C.night; g.font = `800 ${26 * U}px Anek`; g.fillText(big, x, y + 26 * U); };
  if (t > A("future") - 0.3) {
    cardBox(cx - 110 * U, 175 * U, "THE FUTURE", "?", "#5B6BC4"); cardBox(cx + 110 * U, 470 * U, "28 JUNE 2009", "PARTY", "#C2552E");
    g.setLineDash([3 * U, 9 * U]); g.lineCap = "round"; g.strokeStyle = C.marigold; g.lineWidth = 4 * U;
    g.beginPath(); const N = 60; for (let i = 0; i <= N * loopK; i++) { const u = i / N; const x = cx - 110 * U + 220 * U * u + 130 * U * Math.sin(u * Math.PI); const y = 230 * U + (470 - 52 - 230) * U * u; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.setLineDash([]);
    g.restore(); return;
  }
  const flip = ease(clamp01((t - A("khatam")) / 0.5));
  g.translate(cx, cy); g.scale(1, Math.abs(Math.cos(flip * Math.PI)) * 0.98 + 0.02);
  g.fillStyle = "#F4EBDD"; g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 20 * U; g.fillRect(-120 * U, -70 * U, 240 * U, 140 * U); g.shadowBlur = 0;
  g.strokeStyle = "#D9C9AE"; g.lineWidth = 3 * U; g.beginPath(); g.moveTo(-120 * U, -70 * U); g.lineTo(0, 10 * U); g.lineTo(120 * U, -70 * U); g.stroke();
  if (flip > 0.5) { g.save(); g.rotate(-0.12); g.strokeStyle = "#C2552E"; g.lineWidth = 4 * U; g.strokeRect(-100 * U, -14 * U, 200 * U, 44 * U); g.fillStyle = "#C2552E"; g.font = `800 ${17 * U}px Mukta`; g.textAlign = "center"; g.fillText("SENT AFTER THE PARTY", 0, 15 * U); g.restore(); }
  else { g.fillStyle = C.night; g.font = `800 ${16 * U}px Mukta`; g.textAlign = "center"; g.fillText("YOU ARE INVITED", 0, 40 * U); }
  g.restore();
}
function einsteinCard(kit, t, t0) {
  const g = kit.g, U = kit.U, W = kit.w; const a = ease(clamp01((t - t0) / 0.4));
  g.save(); g.globalAlpha = a; g.fillStyle = "rgba(11,16,38,0.82)"; g.strokeStyle = C.marigold; g.lineWidth = 2 * U;
  g.beginPath(); g.roundRect(W / 2 - 200 * U, 170 * U, 400 * U, 240 * U, 18 * U); g.fill(); g.stroke();
  richText(g, "*1905*", W / 2, 250 * U, { size: 64 * U, font: "Anek", stroke: null });
  richText(g, "Albert Einstein", W / 2, 305 * U, { size: 30 * U, stroke: null });
  g.fillStyle = C.mist; g.font = `600 ${14 * U}px Mukta`; g.textAlign = "center";
  g.fillText("“On the Electrodynamics of Moving Bodies”", W / 2, 345 * U); g.fillText("Annalen der Physik, 1905", W / 2, 368 * U);
  g.restore();
}
