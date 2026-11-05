// IV-AI Brahmand, Week 1 Reel 1 (v3, 9:16): "Nobody came to the party". The new style (5 Nov 2026):
// - Ishu speaks in his lip-synced motion clip (HeyGen image-to-video from the hero image, one lipsync job for all his lines;
//   tools/ishu_lipsync_prep.py, frames in work/clips/ishu/).
// - IV-AI is Ishan's satellite render with a live face (cast-final/src/ivai-image.js), drawn in 2D on the studio backdrop,
//   or as a small picture-in-picture while the B-roll (party room, envelope, clocks, Earth) plays.
// - The end beat is the library clip ivai-01-playful-spin (frames in work/clips/spin/).
// Timing from work/voices.json (tools/voices_build.py), IV-AI's mouth from work/mouth.json. On-screen text is English.
import { C, ease, clamp01, richText, pill } from "/templates/brahmand-kit/kit/core.js";
import { partyRoom, clock, earth } from "/templates/brahmand-kit/kit/props.js";

const FPS_MOUTH = 30, CLIP_FPS = 24;
const CLIPS = new URL("./work/clips/", import.meta.url).pathname;
// shots: [first line, last line, name]; Ishu's lines are always his own shot
const SHOTS = [[0, 0, "party"], [1, 1, "ishu"], [2, 2, "envelope"], [3, 3, "ishu"], [4, 4, "future"], [5, 5, "ishu"], [6, 6, "ivai"], [7, 7, "ishu"],
  [8, 8, "ivai"], [9, 9, "ishu"], [10, 10, "clocks"], [11, 11, "ishu"], [12, 13, "rule"], [14, 14, "ishu"], [15, 15, "earth"], [16, 16, "ishu"],
  [17, 18, "ivai"], [19, 19, "ishu"], [20, 20, "tease"]];
// IV-AI's expression per line (eyes, brows); mouth comes from the voice
const EXPR = { 0: { brows: "up" }, 8: { brows: "up" }, 12: { brows: "up" }, 15: { eyes: "round" }, 17: { eyes: "happy" }, 20: { eyes: "happy" } };

export async function setup(kit, { voices, mouth }) {
  const S = { voices, mouth, lines: voices.lines };
  S.party = partyRoom(kit.envs.party); kit.scene.add(S.party); kit.props.party = S.party;
  S.big = clock(kit.envs.space, { r: 0.9 }); S.big.position.set(0, 1.5, 0); kit.scene.add(S.big); kit.props.big = S.big;
  S.small = [];
  for (let i = 0; i < 6; i++) { const c = clock(kit.envs.space, { r: 0.32 }); c.position.set(-0.8 + (i % 3) * 0.8, -0.05 - Math.floor(i / 3) * 0.82, 0.2); kit.scene.add(c); kit.props[`small${i}`] = c; S.small.push(c); }
  S.earth = await earth(kit.envs.space, "/templates/brahmand-kit/assets/textures"); kit.scene.add(S.earth); kit.props.earth = S.earth;
  S.hawking = await loadImg("/templates/brahmand-kit/assets/photos/hawking-card.jpg");
  S.map = await fetch(CLIPS + "ishu-map.json").then((r) => r.json());
  S.shots = SHOTS.map(([a, b, name], i) => ({ a, b, name, t0: i ? Math.max(0, voices.lines[a].start - 0.18) : 0 }));
  S.shots.forEach((s, i) => { s.t1 = i + 1 < S.shots.length ? S.shots[i + 1].t0 : voices.total; });
  S.spinAt = voices.lines[20].end + 0.35;
  S.frameCache = new Map();
  return S;
}
const loadImg = (src) => new Promise((r, e) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => e(new Error("missing " + src)); i.src = src; });
const shotAt = (S, t) => S.shots.find((s) => t >= s.t0 && t < s.t1) || S.shots[S.shots.length - 1];

/** which video frame a time needs: Ishu's joined lipsync clip, or the spin clip at the end */
function clipFrame(S, t) {
  const shot = shotAt(S, t);
  if (shot.name === "ishu") {
    const m = S.map.lines.find((x) => x.line === shot.a); const l = S.lines[shot.a];
    const jt = Math.min(Math.max(m.joined_at + m.pre + (t - l.start), m.joined_at), m.joined_at + m.len - 1 / CLIP_FPS);
    return `${CLIPS}ishu/f${String(Math.floor(jt * CLIP_FPS) + 1).padStart(5, "0")}.jpg`;
  }
  if (shot.name === "tease" && t >= S.spinAt) return `${CLIPS}spin/f${String(Math.min(191, Math.floor((t - S.spinAt) * CLIP_FPS) + 1)).padStart(5, "0")}.jpg`;
  return null;
}
export async function prepare(kit, S, t) {
  const src = clipFrame(S, t); if (!src || S.frameCache.has(src)) return;
  if (S.frameCache.size > 8) S.frameCache.delete(S.frameCache.keys().next().value);
  S.frameCache.set(src, await loadImg(src));
}

// ---------- timing helpers ----------
const lineAt = (S, t) => S.lines.findIndex((l) => t >= l.start && t <= l.end + 0.05);
const speaking = (S, who, t) => { const i = lineAt(S, t); return i >= 0 && S.lines[i].who === who ? i : -1; };
const mouthOf = (S, who, t) => (S.mouth[who] || [])[Math.floor(t * FPS_MOUTH)] || "X";
const wordT = (S, i, w) => { const ws = S.lines[i].words; const k = ws.findIndex((x) => x.w.replace(/[*,.!?:]/g, "").toLowerCase().startsWith(w.toLowerCase())); return k >= 0 ? ws[k].at : S.lines[i].start; };
function blinkAt(t, seed) { let s = seed * 1.7; let at = 0.8 + (seed % 1) * 1.5; while (at < t + 1) { if (t >= at && t < at + 0.13) return true; s = (s * 9301 + 49297) % 233280; at += 2.6 + (s / 233280) * 1.8; } return false; }
function ivaiFace(S, t) {
  let last = 0; for (let i = 0; i < S.lines.length; i++) if (S.lines[i].who === "ivai" && S.lines[i].start - 0.2 <= t) last = i;
  const e = EXPR[last] || {}; const sp = speaking(S, "ivai", t) >= 0;
  const eyes = blinkAt(t, 7.1) && e.eyes !== "happy" ? "closed" : e.eyes || "oval";
  return { eyes, brows: e.brows, mouth: sp ? mouthOf(S, "ivai", t) : e.eyes === "happy" ? "smile" : "X", look: sp ? [0, 0] : [-0.4, 0] };
}

// ---------- 2D pieces ----------
function studio(kit, t) { // the studio backdrop both motion clips use: deep navy, a soft spot, a warm floor glow
  const g = kit.g, W = kit.w, H = kit.h;
  const bg = g.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#070B24"); bg.addColorStop(0.55, "#16206A"); bg.addColorStop(0.8, "#121A55"); bg.addColorStop(1, "#090D2C");
  g.fillStyle = bg; g.fillRect(0, 0, W, H);
  const sp = g.createRadialGradient(W / 2, H * 0.42, 0, W / 2, H * 0.42, W * 0.75); sp.addColorStop(0, "rgba(70,95,230,0.38)"); sp.addColorStop(1, "rgba(70,95,230,0)");
  g.fillStyle = sp; g.fillRect(0, 0, W, H);
  g.save(); g.translate(W / 2, H * 0.8); g.scale(1, 0.16); const fl = g.createRadialGradient(0, 0, 0, 0, 0, W * 0.6);
  fl.addColorStop(0, `rgba(255,170,70,${0.42 + 0.04 * Math.sin(t * 2)})`); fl.addColorStop(1, "rgba(255,150,50,0)"); g.fillStyle = fl; g.fillRect(-W, -W, 2 * W, 2 * W); g.restore();
}
function drawIvai(kit, S, t, cx, cy, size, { flip = false } = {}) {
  const g = kit.g; const cv = kit.ivaiCanvas(ivaiFace(S, t), t);
  const bob = Math.sin(t * 1.7) * 8 * kit.U, tilt = 0.035 * Math.sin(t * 1.1) + 0.02 * Math.sin(t * 0.43);
  const sp = speaking(S, "ivai", t) >= 0 ? 1 : 0; const pulse = 1 + sp * 0.012 * Math.sin(t * 13);
  g.save(); g.translate(cx, cy + bob); g.rotate(tilt); g.scale((flip ? -1 : 1) * pulse, pulse);
  g.drawImage(cv, -size / 2, -size / 2, size, size); g.restore();
}
function cover(kit, img, scale = 1, ax = 0.5, ay = 0.5) { // draw an image to cover the frame
  const g = kit.g, W = kit.w, H = kit.h; const s = Math.max(W / img.width, H / img.height) * scale;
  const w = img.width * s, h = img.height * s; g.drawImage(img, (W - w) * ax, (H - h) * ay, w, h);
}
function vignette(kit) { const g = kit.g, W = kit.w, H = kit.h; const v = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.75); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, "rgba(0,0,0,0.45)"); g.fillStyle = v; g.fillRect(0, 0, W, H); }
function pip(kit, S, t, t0) { // IV-AI narrating over B-roll: a small floating satellite, lower right
  const k = ease(clamp01((t - t0) / 0.3)); if (k <= 0) return; const U = kit.U;
  kit.g.save(); kit.g.globalAlpha = k; drawIvai(kit, S, t, kit.w - 92 * U, 640 * U + (1 - k) * 30 * U, 170 * U, { flip: true }); kit.g.restore();
}
function caption(kit, S, t) {
  const g = kit.g, U = kit.U, W = kit.w;
  for (const l of S.lines) for (const c of l.chunks) if (t >= c.at && t < c.until) {
    const k = ease(clamp01((t - c.at) / 0.12)); const y = 760 * U;
    g.save(); g.globalAlpha = k; g.translate(W / 2, y); g.scale(0.92 + 0.08 * k, 0.92 + 0.08 * k); g.translate(-W / 2, -y);
    pill(g, l.who === "ishu" ? "ISHU" : "IV-AI", W / 2, y - 46 * U, { size: 15 * U, bg: l.who === "ishu" ? "#2F8F8A" : "#1D2A63", fg: l.who === "ishu" ? C.star : C.cyan });
    richText(g, c.text, W / 2, y, { size: 40 * U, maxW: W * 0.88 });
    g.restore(); return;
  }
}
function hook(kit, t) {
  if (t > 2.8) return; const g = kit.g, U = kit.U, a = 1 - ease(clamp01((t - 2.4) / 0.4));
  g.save(); g.globalAlpha = a;
  pill(g, "TIME TRAVEL", 40 * U, 120 * U, { size: 15 * U, align: "left", bg: "rgba(11,16,38,0.75)", fg: C.star });
  pill(g, "PART 1 / 7", kit.w - 40 * U, 120 * U, { size: 15 * U, align: "right", bg: "rgba(11,16,38,0.75)", fg: C.marigold });
  richText(g, "Nobody came to *the party*", kit.w / 2, 176 * U, { size: 44 * U, font: "Anek", weight: 800 });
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
function iconPop(kit, label, draw, x, y, t, t0, scale = 1) {
  const g = kit.g, U = kit.U; const k = ease(clamp01((t - t0) / 0.25)); if (k <= 0) return;
  g.save(); g.globalAlpha = k; g.translate(x, y); g.scale((0.7 + 0.3 * k) * scale, (0.7 + 0.3 * k) * scale);
  g.shadowColor = "#FFB547"; g.shadowBlur = 26 * U; g.fillStyle = "rgba(255,181,71,0.16)"; g.beginPath(); g.arc(0, 0, 46 * U, 0, Math.PI * 2); g.fill();
  g.shadowBlur = 10 * U; g.strokeStyle = C.marigold; g.lineWidth = 3.2 * U; g.lineCap = "round"; g.lineJoin = "round"; draw(g, U);
  g.shadowBlur = 0; g.fillStyle = C.star; g.font = `800 ${13 * U}px Mukta`; g.textAlign = "center"; if (label) g.fillText(label, 0, 68 * U); g.restore();
}
const ICONS = {
  clock: (g, U) => { g.beginPath(); g.arc(0, 0, 22 * U, 0, Math.PI * 2); g.moveTo(0, 0); g.lineTo(0, -14 * U); g.moveTo(0, 0); g.lineTo(10 * U, 6 * U); g.stroke(); },
  phone: (g, U) => { g.beginPath(); g.roundRect(-13 * U, -24 * U, 26 * U, 48 * U, 5 * U); g.stroke(); g.beginPath(); g.arc(0, -4 * U, 6 * U, Math.PI, 0); g.lineTo(0, 8 * U); g.closePath(); g.stroke(); },
};

// ---------- the frame ----------
const FLAT = { mode: "flat", cam: { pos: [0, 0, 5], target: [0, 0, 0], bg: "#000" }, bloomStrength: 0 };
export function frame(kit, S, t) {
  const shot = shotAt(S, t);
  const st = (t - shot.t0) / Math.max(0.01, shot.t1 - shot.t0);
  const U = kit.U, g = kit.g, W = kit.w;
  switch (shot.name) {
    case "ishu": {
      kit.begin(FLAT);
      const img = S.frameCache.get(clipFrame(S, t));
      if (img) cover(kit, img, 1.06 + 0.03 * ease(st), 0.5, 0.15);
      vignette(kit); break;
    }
    case "party": {
      const k = ease(st);
      kit.begin({ mode: "party", cam: { pos: [0, 1.4 + 0.2 * k, 5.6 - 1.6 * k], target: [0, 1.45 + 0.3 * k, -1.5], fov: 40, bg: "#0a0d1f" }, bloomStrength: 0.35 });
      S.party.visible = true; S.party.userData.update(t);
      photoCard(kit, S.hawking, t, wordT(S, 0, "Stephen"), "Photo: NASA/Paul E. Alers, 2008", "Stephen Hawking");
      pill(g, "ILLUSTRATION", W - 30 * U, 900 * U, { size: 10 * U, align: "right", bg: "rgba(11,16,38,0.6)", fg: C.mist });
      pip(kit, S, t, 0.3); hook(kit, t); break;
    }
    case "envelope": case "future": {
      kit.begin({ mode: "party", cam: { pos: [0.1, 1.1, 1.3], target: [0, 0.82, -0.4], fov: 34, bg: "#0a0d1f" }, bloomStrength: 0.3, exposure: 0.8 });
      S.party.visible = true; S.party.userData.update(t);
      envelope(kit, S, t, shot); pip(kit, S, t, shot.t0); break;
    }
    case "ivai": {
      kit.begin(FLAT); studio(kit, t);
      const k = ease(clamp01((t - shot.t0) / 0.35));
      drawIvai(kit, S, t, W / 2, 470 * U + (1 - k) * 40 * U, 400 * U * (0.94 + 0.06 * k));
      if (shot.a === 6) iconPop(kit, "YOUR PHONE", ICONS.phone, W / 2, 175 * U, t, wordT(S, 6, "phone"));
      if (shot.a === 8) { const a = ease(clamp01((t - wordT(S, 8, "Batao")) / 0.3)); if (a > 0) pill(g, "SAME TIME FOR EVERYONE?", W / 2, 190 * U, { size: 20 * U, alpha: a }); }
      if (shot.a === 17) { stretchClock(kit, S, t); const a = ease(clamp01((t - S.lines[17].start) / 0.3)) * (1 - ease(clamp01((t - S.lines[18].start + 0.2) / 0.3)));
        if (a > 0) pill(g, "NO TRAFFIC FOR LIGHT", W / 2, 190 * U, { size: 18 * U, bg: "rgba(11,16,38,0.85)", fg: C.star, alpha: a }); }
      break;
    }
    case "clocks": {
      const tP = wordT(S, 10, "Phir");
      if (t < tP - 0.1) {
        const k = ease(clamp01((t - shot.t0) / (tP - shot.t0)));
        kit.begin({ mode: "space", cam: { pos: [0, 0.55, 8.2 - 0.9 * k], target: [0, 0.6, 0], fov: 40 }, starGain: 1.1 });
        S.big.visible = true; S.big.userData.set(t + 10); S.small.forEach((c) => { c.visible = true; c.userData.set(t + 10); });
        pill(g, "NEWTON: ONE CLOCK FOR THE WHOLE UNIVERSE", W / 2, 95 * U, { size: 14 * U, alpha: ease(clamp01((t - shot.t0) / 0.4)) });
      } else {
        kit.begin({ mode: "space", cam: { pos: [0.4, 0.2, 0], target: [0.9, 0.3, -1], fov: 36 }, starGain: 1.0 });
        kit.showSaturn([2.2, 0.8, -7.0], 0.9); einsteinCard(kit, S, t, tP - 0.1);
      }
      pip(kit, S, t, shot.t0); break;
    }
    case "rule": {
      kit.begin(FLAT); studio(kit, t);
      drawIvai(kit, S, t, W / 2, 610 * U, 250 * U);
      const r = ease(clamp01((t - wordT(S, 12, "niyam")) / 0.3)); if (r > 0) pill(g, "ONE SIMPLE RULE", W / 2, 120 * U, { size: 16 * U, alpha: r });
      lightRule(kit, S, t); break;
    }
    case "earth": {
      kit.begin({ mode: "space", cam: { pos: [0, 1.0, 8.4], target: [0, -0.35, 0], fov: 34 } });
      S.earth.visible = true;
      const t0 = wordT(S, 15, "dharti"); const lapT = Math.max(0, t - t0);
      const laps = lapT < 1 ? lapT * 7.5 : 7.5 + (lapT - 1) * 0.6; // 7.5 laps in exactly one second, then slow
      S.earth.userData.update(t, { laps });
      const n = Math.min(7.5, lapT * 7.5);
      pill(g, `${n.toFixed(1)} laps`, W / 2, 150 * U, { size: 30 * U, alpha: ease(clamp01((t - shot.t0) / 0.3)) });
      pill(g, lapT < 1.05 ? "IN 1 SECOND" : "LIGHT: 1 SECOND = 7.5 LAPS OF EARTH", W / 2, 205 * U, { size: 13 * U, bg: "rgba(11,16,38,0.8)", fg: C.star, alpha: ease(clamp01((t - shot.t0) / 0.3)) });
      pip(kit, S, t, shot.t0); break;
    }
    case "tease": {
      kit.begin(FLAT);
      if (t >= S.spinAt) { const img = S.frameCache.get(clipFrame(S, t)); if (img) cover(kit, img, 1.0, 0.5, 0.5); vignette(kit); }
      else { studio(kit, t); drawIvai(kit, S, t, W / 2, 520 * U, 330 * U); ghostTrain(kit, S, t, shot); }
      const a = ease(clamp01((t - wordT(S, 20, "Kal")) / 0.4));
      if (a > 0) { pill(g, "PART 2 · TOMORROW", W / 2, 140 * U, { size: 22 * U, alpha: a }); pill(g, "A train, a torch and a clock that slows down", W / 2, 186 * U, { size: 13 * U, bg: "rgba(11,16,38,0.85)", fg: C.star, alpha: a }); }
      if (t >= S.spinAt) { const b = ease(clamp01((t - S.spinAt - 0.2) / 0.4)); if (b > 0) pill(g, "FOLLOW · IV-AI BRAHMAND", W / 2, 760 * U, { size: 16 * U, bg: C.star, fg: C.night, alpha: b }); }
      break;
    }
  }
  caption(kit, S, t);
  return kit.finish();
}

function envelope(kit, S, t, shot) {
  const g = kit.g, U = kit.U, W = kit.w; const k = shot.name === "future" ? 1 : ease(clamp01((t - shot.t0) / 0.5));
  const cx = W / 2, cy = 330 * U;
  g.save(); g.globalAlpha = k;
  const loopK = shot.name === "future" ? ease(clamp01((t - wordT(S, 4, "future")) / 0.9)) : 0;
  const card = (x, y, top, big, col) => { g.fillStyle = C.star; g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 16 * U; g.beginPath(); g.roundRect(x - 62 * U, y - 52 * U, 124 * U, 104 * U, 10 * U); g.fill(); g.shadowBlur = 0; g.fillStyle = col; g.beginPath(); g.roundRect(x - 62 * U, y - 52 * U, 124 * U, 30 * U, [10 * U, 10 * U, 0, 0]); g.fill(); g.fillStyle = C.star; g.font = `800 ${13 * U}px Mukta`; g.textAlign = "center"; g.fillText(top, x, y - 32 * U); g.fillStyle = C.night; g.font = `800 ${26 * U}px Anek`; g.fillText(big, x, y + 26 * U); };
  if (shot.name === "future") {
    const a = ease(clamp01((t - shot.t0) / 0.35)); g.globalAlpha = a;
    card(cx - 110 * U, 175 * U, "THE FUTURE", "?", "#5B6BC4");
    card(cx + 110 * U, 470 * U, "28 JUNE 2009", "PARTY", "#C2552E");
    g.setLineDash([3 * U, 9 * U]); g.lineCap = "round"; g.strokeStyle = C.marigold; g.lineWidth = 4 * U;
    g.beginPath(); const N = 60; for (let i = 0; i <= N * loopK; i++) { const u = i / N; const x = cx - 110 * U + 220 * U * u + 130 * U * Math.sin(u * Math.PI); const y = 230 * U + (470 - 52 - 230) * U * u; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.setLineDash([]);
    g.restore(); return;
  }
  const flip = ease(clamp01((t - wordT(S, 2, "party")) / 0.5));
  g.translate(cx, cy); g.scale(1, Math.abs(Math.cos(flip * Math.PI)) * 0.98 + 0.02);
  g.fillStyle = "#F4EBDD"; g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 20 * U; g.fillRect(-120 * U, -70 * U, 240 * U, 140 * U); g.shadowBlur = 0;
  g.strokeStyle = "#D9C9AE"; g.lineWidth = 3 * U; g.beginPath(); g.moveTo(-120 * U, -70 * U); g.lineTo(0, 10 * U); g.lineTo(120 * U, -70 * U); g.stroke();
  if (flip > 0.5) { g.save(); g.rotate(-0.12); g.strokeStyle = "#C2552E"; g.lineWidth = 4 * U; g.strokeRect(-100 * U, -14 * U, 200 * U, 44 * U); g.fillStyle = "#C2552E"; g.font = `800 ${17 * U}px Mukta`; g.textAlign = "center"; g.fillText("SENT AFTER THE PARTY", 0, 15 * U); g.restore(); }
  else { g.fillStyle = C.night; g.font = `800 ${16 * U}px Mukta`; g.textAlign = "center"; g.fillText("YOU ARE INVITED", 0, 40 * U); }
  g.restore();
}
function lightRule(kit, S, t) {
  const g = kit.g, U = kit.U, W = kit.w; const t0 = wordT(S, 12, "Light"); if (t < t0) return;
  const k = clamp01((t - t0) / 0.6);
  const x0 = -40 * U, y0 = 185 * U, x1 = W + 40 * U, y1 = 300 * U, hx = x0 + (x1 - x0) * k, hy = y0 + (y1 - y0) * k;
  const gr = g.createLinearGradient(x0, y0, hx, hy); gr.addColorStop(0, "rgba(255,240,200,0)"); gr.addColorStop(1, "rgba(255,248,225,1)");
  g.save(); g.shadowColor = "#FFE9B0"; g.shadowBlur = 22 * U; g.strokeStyle = gr; g.lineWidth = 5 * U; g.lineCap = "round"; g.beginPath(); g.moveTo(x0, y0); g.lineTo(hx, hy); g.stroke(); g.restore();
  const tags = [["STANDING", wordT(S, 13, "Khade"), 0.27], ["IN A ROCKET", wordT(S, 13, "rocket"), 0.73]];
  for (const [lab, at, fx] of tags) { const a = ease(clamp01((t - at) / 0.3)); if (a <= 0) continue; pill(g, lab, W * fx, 360 * U, { size: 12 * U, bg: "rgba(11,16,38,0.85)", fg: C.star, alpha: a }); pill(g, "light = c", W * fx, 392 * U, { size: 14 * U, alpha: a }); }
  const a = ease(clamp01((t - wordT(S, 13, "lagbhag")) / 0.3));
  if (a > 0) pill(g, "c = 299,792,458 m/s (exact)", W / 2, 440 * U, { size: 15 * U, bg: C.star, fg: C.night, alpha: a });
}
function stretchClock(kit, S, t) { // line 18: "yahi niyam time ko kheench deta hai": the clock stretches
  const t0 = wordT(S, 18, "kheench"); if (t < S.lines[18].start - 0.1) return;
  const U = kit.U; const s = 1 + 0.9 * ease(clamp01((t - t0) / 0.7)) + 0.05 * Math.sin(Math.max(0, t - t0) * 9) * Math.exp(-Math.max(0, t - t0) * 3);
  const g = kit.g; g.save(); g.translate(kit.w / 2, 190 * U); g.scale(s, 1 / Math.sqrt(s)); g.translate(-kit.w / 2, -190 * U);
  iconPop(kit, null, ICONS.clock, kit.w / 2, 190 * U, t, S.lines[18].start - 0.1, 1.5); g.restore();
  const a = ease(clamp01((t - t0) / 0.3)); if (a > 0) pill(g, "TIME STRETCHES", kit.w / 2, 290 * U, { size: 16 * U, alpha: a });
}
function ghostTrain(kit, S, t, shot) {
  const g = kit.g, U = kit.U, W = kit.w;
  const k = clamp01((t - shot.t0 - 0.3) / 4.5); const x = W * 1.2 - k * W * 1.9, y = 255 * U;
  g.save(); g.globalAlpha = 0.4 * Math.sin(Math.PI * k); g.strokeStyle = C.cyan; g.lineWidth = 2 * U; g.shadowColor = C.cyan; g.shadowBlur = 14 * U;
  for (let i = 0; i < 4; i++) { const cx = x + i * 130 * U; g.strokeRect(cx, y, 120 * U, 52 * U); for (let j = 0; j < 3; j++) g.strokeRect(cx + 12 * U + j * 36 * U, y + 10 * U, 24 * U, 18 * U); g.beginPath(); g.arc(cx + 24 * U, y + 58 * U, 7 * U, 0, Math.PI * 2); g.arc(cx + 96 * U, y + 58 * U, 7 * U, 0, Math.PI * 2); g.stroke(); }
  g.restore();
}
function einsteinCard(kit, S, t, t0) {
  const g = kit.g, U = kit.U, W = kit.w; const a = ease(clamp01((t - t0) / 0.4));
  g.save(); g.globalAlpha = a; g.fillStyle = "rgba(11,16,38,0.82)"; g.strokeStyle = C.marigold; g.lineWidth = 2 * U;
  g.beginPath(); g.roundRect(W / 2 - 200 * U, 170 * U, 400 * U, 230 * U, 18 * U); g.fill(); g.stroke();
  richText(g, "*1905*", W / 2, 250 * U, { size: 64 * U, font: "Anek", stroke: null });
  richText(g, "Albert Einstein", W / 2, 305 * U, { size: 30 * U, stroke: null });
  g.fillStyle = C.mist; g.font = `600 ${14 * U}px Mukta`; g.textAlign = "center";
  g.fillText("“On the Electrodynamics of Moving Bodies”", W / 2, 345 * U); g.fillText("Annalen der Physik, 1905", W / 2, 368 * U);
  g.restore();
}
