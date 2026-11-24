// IV-AI Brahmand, Episode 1 Part 1 (Short, 9:16): "Hawking's party that nobody came to".
// Shots follow scripts/ep01-parts/STORYBOARD.md (1.01 to 1.11); timing comes from work/voices.json (Sarvam voices),
// lip sync from work/mouth.json. Everything on screen is English (Roman letters).
import { C, ease, clamp01, richText, pill, bridgeCard, bridgeLine, POSES } from "/templates/brahmand-kit/kit/core.js";
import { partyRoom, clock, earth } from "/templates/brahmand-kit/kit/props.js";

const FPS_MOUTH = 30;
// the end card's day and hour come from the week's pack (long.day, long.slot), never typed here: check-pack.mjs fails a
// Part module that hard-codes them, and a moved slot rewrites the card on the next render
const PACK = "/productions/brahmand/launch/week-01/pack.json", PART_N = 1;
// an extra pose: Ishu lifts his left wrist to look at his watch
POSES.watch = { R: { u: [0.18, -1, 0.05], f: [0.1, -1, 0.2], hand: "relaxed" }, L: { u: [0.42, -0.72, 0.55], f: [-0.62, 0.62, 0.48], hand: "relaxed" }, head: [0.12, 0.25, 0], lean: 0 };

// per line: what each character does (line indices as in voice/part1.short.json)
const ISHU = { 2: ["shrug", "surprised"], 4: ["shrug", "surprised"], 5: ["think", "think"], 7: ["present", "surprised"], 8: ["watch", "talk"], 12: ["think", "think"], 14: ["present", "surprised"] };
const IVAI_ARM = { 3: "present", 6: "point", 13: "point", 15: "present", 16: "talk" };
// shots: [first line, last line, name]
const SHOTS = [[0, 1, "party"], [2, 2, "two"], [3, 3, "envelope"], [4, 5, "ishu"], [6, 7, "icons"], [8, 8, "watch"], [9, 10, "clocks"], [11, 11, "einstein"], [12, 13, "rule"], [14, 15, "earth"], [16, 16, "tease"]];

export async function setup(kit, { voices, mouth }) {
  const S = { voices, mouth, lines: voices.lines };
  S.party = partyRoom(kit.envs.party); kit.scene.add(S.party); kit.props.party = S.party;
  S.big = clock(kit.envs.space, { r: 0.9 }); S.big.position.set(0, 1.5, 0); kit.scene.add(S.big); kit.props.big = S.big;
  S.small = [];
  for (let i = 0; i < 6; i++) { const c = clock(kit.envs.space, { r: 0.32 }); c.position.set(-0.8 + (i % 3) * 0.8, -0.05 - Math.floor(i / 3) * 0.82, 0.2); kit.scene.add(c); kit.props[`small${i}`] = c; S.small.push(c); }
  S.earth = await earth(kit.envs.space, "/templates/brahmand-kit/assets/textures"); kit.scene.add(S.earth); kit.props.earth = S.earth;
  const pack = await fetch(PACK).then((r) => { if (!r.ok) throw new Error(`part1: ${PACK} ${r.status}`); return r.json(); });
  S.bridge = bridgeLine(pack.long, (pack.parts.find((p) => p.part === PART_N) || {}).day);
  S.hawking = await loadImg("/templates/brahmand-kit/assets/photos/hawking-card.jpg");
  // shot boundaries: each shot starts a beat before its first line
  S.shots = SHOTS.map(([a, b, name], i) => ({ a, b, name, t0: i ? Math.max(0, voices.lines[a].start - 0.18) : 0 }));
  S.shots.forEach((s, i) => { s.t1 = i + 1 < S.shots.length ? S.shots[i + 1].t0 : voices.total; });
  return S;
}
const loadImg = (src) => new Promise((r) => { const i = new Image(); i.onload = () => r(i); i.src = src; });

// ---------- timing helpers ----------
const lineAt = (S, t) => S.lines.findIndex((l) => t >= l.start && t <= l.end + 0.05);
const speaking = (S, who, t) => { const i = lineAt(S, t); return i >= 0 && S.lines[i].who === who ? i : -1; };
const mouthOf = (S, who, t) => (S.mouth[who] || [])[Math.floor(t * FPS_MOUTH)] || "X";
const wordT = (S, i, w) => { const ws = S.lines[i].words; const k = ws.findIndex((x) => x.w.replace(/\*/g, "").toLowerCase().startsWith(w.toLowerCase())); return k >= 0 ? ws[k].at : S.lines[i].start; };
// when a word stops: the next word's start, or the line's voiced end for its last word
const wordEnd = (S, i, w) => { const ws = S.lines[i].words; const k = ws.findIndex((x) => x.w.replace(/\*/g, "").toLowerCase().startsWith(w.toLowerCase())); return k >= 0 && k + 1 < ws.length ? ws[k + 1].at : S.lines[i].end; };
function blinkAt(t, seed) { // a blink every 2.6 to 4.4 s, 0.13 s long
  let s = seed * 1.7; let at = 0.8 + (seed % 1) * 1.5;
  while (at < t + 1) { if (t >= at && t < at + 0.13) return true; s = (s * 9301 + 49297) % 233280; at += 2.6 + (s / 233280) * 1.8; }
  return false;
}
/** Ishu's pose and expression at t (holds the last line's state; 0.3 s blends between poses) */
function ishuState(S, t) {
  let cur = ["stand", "smile"], prev = ["stand", "smile"], since = 99;
  for (let i = 0; i < S.lines.length; i++) {
    const l = S.lines[i]; if (l.start - 0.15 > t) break;
    const st = ISHU[i] || (l.who === "ishu" ? ["stand", "talk"] : ["stand", "smile"]);
    if (st[0] !== cur[0] || st[1] !== cur[1]) { prev = cur; cur = st; since = t - (l.start - 0.15); }
  }
  const sp = speaking(S, "ishu", t);
  return { pose: cur[0], poseFrom: since < 0.3 ? prev[0] : null, k: since / 0.3, expr: cur[1], mouth: sp >= 0 ? mouthOf(S, "ishu", t) : null, blink: blinkAt(t, 3.3), talk: sp >= 0 ? 1 : 0, t };
}
function ivaiState(S, t, extra = {}) {
  const sp = speaking(S, "ivai", t); const li = lineAt(S, t);
  const blink = blinkAt(t, 7.1);
  const face = sp >= 0 ? { eyes: blink ? "closed" : "oval", mouth: mouthOf(S, "ivai", t) } : { eyes: blink ? "closed" : "oval", mouth: "X", look: [-0.5, 0] };
  let arm = "rest"; for (let i = 0; i <= Math.max(li, 0); i++) if (S.lines[i].who === "ivai" && S.lines[i].start <= t) arm = IVAI_ARM[i] || "talk";
  if (sp < 0 && li >= 0 && S.lines[li].who === "ishu") arm = "rest";
  return { face, arm, t, ...extra };
}

// ---------- overlay pieces ----------
function caption(kit, S, t) {
  const g = kit.g, U = kit.U, W = kit.w;
  for (const l of S.lines) for (const c of l.chunks) if (t >= c.at && t < c.until) {
    const k = ease(clamp01((t - c.at) / 0.12));
    g.save(); g.globalAlpha = k; const y = 560 * U;
    g.translate(W / 2, y); g.scale(0.92 + 0.08 * k, 0.92 + 0.08 * k); g.translate(-W / 2, -y);
    pill(g, l.who === "ishu" ? "ISHU" : "IV-AI", W / 2, y - 48 * U, { size: 18 * U, bg: l.who === "ishu" ? "#2F8F8A" : "#1D2A63", fg: l.who === "ishu" ? C.star : C.cyan });
    richText(g, c.text, W / 2, y, { size: 38 * U, maxW: W * 0.77 });
    g.restore(); return;
  }
}
function hook(kit, S, t) {
  // the hook holds until its promise is spoken ("... ek bhi mehmaan nahi aaya."), then fades over 0.4 s while line 1 begins
  const f0 = wordEnd(S, 0, "aaya") + 0.05; if (t > f0 + 0.4) return;
  const g = kit.g, U = kit.U, a = 1 - ease(clamp01((t - f0) / 0.4));
  g.save(); g.globalAlpha = a;
  // Instagram's top ~250 px (125 U) is UI: pills sit at y 150 U; headline 35 U spans x 66 to 474 U (safe box 30 to 480 U)
  pill(g, "TIME TRAVEL", 66 * U, 150 * U, { size: 18 * U, align: "left", bg: "rgba(11,16,38,0.75)", fg: C.star });
  pill(g, "PART 1 / 7", kit.w - 66 * U, 150 * U, { size: 18 * U, align: "right", bg: "rgba(11,16,38,0.75)", fg: C.marigold });
  richText(g, "Nobody came to *the party*", kit.w / 2, 206 * U, { size: 35 * U, font: "Anek", weight: 800 });
  pill(g, "HINDI", kit.w / 2, 236 * U, { size: 18 * U, bg: C.marigold, fg: C.night });
  g.restore();
}
function photoCard(kit, img, t, t0, credit, name) {
  const g = kit.g, U = kit.U; const k = ease(clamp01((t - t0) / 0.35)); if (k <= 0) return;
  const cw = 156 * U, ch = cw * img.height / img.width, x = kit.w / 2 - cw / 2, y = 272 * U - (1 - k) * 30 * U;
  g.save(); g.globalAlpha = k; g.translate(x + cw / 2, y + ch / 2); g.rotate(-0.035); g.translate(-(x + cw / 2), -(y + ch / 2));
  g.shadowColor = "rgba(0,0,0,0.55)"; g.shadowBlur = 24 * U; g.fillStyle = C.star; g.fillRect(x - 10 * U, y - 8 * U, cw + 20 * U, ch + 52 * U);
  g.shadowBlur = 0; g.drawImage(img, x, y, cw, ch);
  g.fillStyle = C.night; g.font = `800 ${17 * U}px Mukta`; g.textAlign = "center"; g.fillText(name, x + cw / 2, y + ch + 22 * U);
  g.font = `500 ${12 * U}px Mukta`; g.fillStyle = "#555"; g.fillText(credit, x + cw / 2, y + ch + 38 * U); g.restore();
}
function iconPop(kit, label, draw, x, y, t, t0) {
  const g = kit.g, U = kit.U; const k = ease(clamp01((t - t0) / 0.25)); if (k <= 0) return;
  g.save(); g.globalAlpha = k; g.translate(x, y); g.scale(0.7 + 0.3 * k, 0.7 + 0.3 * k);
  g.shadowColor = "#FFB547"; g.shadowBlur = 26 * U; g.fillStyle = "rgba(255,181,71,0.16)"; g.beginPath(); g.arc(0, 0, 46 * U, 0, Math.PI * 2); g.fill();
  g.shadowBlur = 10 * U; g.strokeStyle = C.marigold; g.lineWidth = 3.2 * U; g.lineCap = "round"; g.lineJoin = "round"; draw(g, U);
  g.shadowBlur = 0; g.fillStyle = C.star; g.font = `800 ${18 * U}px Mukta`; g.textAlign = "center"; g.fillText(label, 0, 72 * U); g.restore();
}
const ICONS = {
  plane: (g, U) => { g.beginPath(); g.moveTo(-26 * U, 4 * U); g.lineTo(26 * U, -6 * U); g.moveTo(0, -1 * U); g.lineTo(-10 * U, -22 * U); g.moveTo(0, -1 * U); g.lineTo(6 * U, 18 * U); g.moveTo(-22 * U, 4 * U); g.lineTo(-28 * U, -8 * U); g.stroke(); },
  clock: (g, U) => { g.beginPath(); g.arc(0, 0, 22 * U, 0, Math.PI * 2); g.moveTo(0, 0); g.lineTo(0, -14 * U); g.moveTo(0, 0); g.lineTo(10 * U, 6 * U); g.stroke(); },
  phone: (g, U) => { g.beginPath(); g.roundRect(-13 * U, -24 * U, 26 * U, 48 * U, 5 * U); g.stroke(); g.beginPath(); g.arc(0, -4 * U, 6 * U, Math.PI, 0); g.lineTo(0, 8 * U); g.closePath(); g.stroke(); },
};

// ---------- the frame ----------
export function frame(kit, S, t) {
  const shot = S.shots.find((s) => t >= s.t0 && t < s.t1) || S.shots[S.shots.length - 1];
  const st = (t - shot.t0) / Math.max(0.01, shot.t1 - shot.t0); // 0..1 through the shot
  const U = kit.U, g = kit.g;
  switch (shot.name) {
    case "party": {
      const k = ease(st);
      kit.begin({ mode: "party", cam: { pos: [0, 1.4 + 0.2 * k, 5.6 - 1.6 * k], target: [0, 1.45 + 0.3 * k, -1.5], fov: 40, bg: "#0a0d1f" }, bloomStrength: 0.35 });
      S.party.visible = true; S.party.userData.update(t);
      const tn = wordT(S, 0, "Stephen"); if (t < S.lines[1].start + 0.4) { g.save(); g.globalAlpha = 1 - ease(clamp01((t - S.lines[1].start) / 0.4)); photoCard(kit, S.hawking, t, tn, "Photo: NASA/Paul E. Alers, 2008", "Stephen Hawking"); g.restore(); }
      if (t > S.lines[1].start) pill(g, "28 June 2009 · Cambridge", kit.w / 2, 690 * U, { size: 18 * U, alpha: ease(clamp01((t - S.lines[1].start) / 0.3)) });
      pill(g, "ILLUSTRATION", 36 * U, 762 * U, { size: 14 * U, align: "left", bg: "rgba(11,16,38,0.7)", fg: C.mist });
      hook(kit, S, t); break;
    }
    case "envelope": {
      kit.begin({ mode: "party", cam: { pos: [0.1, 1.1, 1.3], target: [0, 0.82, -0.4], fov: 34, bg: "#0a0d1f" }, bloomStrength: 0.3, exposure: 0.8 });
      S.party.visible = true; S.party.userData.update(t);
      envelope(kit, S, t, shot); break;
    }
    case "two": case "icons": case "rule": case "tease": {
      const push = ease(st) * 1.2;
      kit.begin({ mode: "roof", cam: { fov: 34 - push, pan: [0.0, 0.4] } });
      const is = ishuState(S, t);
      kit.ishu({ ...is, pos: [-0.06, 0, 0.95], yaw: 0.4 });
      kit.ivai({ ...ivaiState(S, t), pos: [0.13, 1.62, -0.2], ry: -0.55, rz: 0.06, scale: 0.28 });
      if (shot.name === "icons") {
        const items = [["plane", "PLANES", "hawai"], ["clock", "LABS", "lab"], ["phone", "YOUR PHONE", "phone"]];
        items.forEach(([ic, lab, w], i) => iconPop(kit, lab, ICONS[ic], kit.w * (0.22 + 0.28 * i), 230 * U, t, wordT(S, 6, w)));
      }
      if (shot.name === "rule") lightRule(kit, S, t);
      if (shot.name === "tease") tease(kit, S, t, shot);
      break;
    }
    case "ishu": case "watch": {
      const close = shot.name === "ishu" ? 25 : 27;
      kit.begin({ mode: "roof", cam: { fov: close - ease(st) * 1.2, pan: [-0.08, shot.name === "ishu" ? 0.02 : 0.08] } });
      kit.ishu({ ...ishuState(S, t), pos: [-0.12, 0, 0.42], yaw: 0.25 });
      if (shot.name === "watch") kit.ivai({ ...ivaiState(S, t), pos: [0.2, 1.1, -0.05], ry: -0.55, rz: 0.06, scale: 0.3 });
      break;
    }
    case "clocks": {
      const k = ease(st);
      kit.begin({ mode: "space", cam: { pos: [0, 0.55, 8.2 - 0.9 * k], target: [0, 0.6, 0], fov: 40 }, starGain: 1.1 });
      const desyncAt = S.lines[10].start; const base = t * 1.0;
      S.big.visible = true; S.big.userData.set(base + 10);
      S.small.forEach((c, i) => { c.visible = true; const drift = t > desyncAt ? (t - desyncAt) * (0.6 + i * 0.37) * (i % 2 ? 1 : -1) : 0; c.userData.set(base + 10 + drift); });
      pill(g, "NEWTON: ONE CLOCK FOR THE WHOLE UNIVERSE", kit.w / 2, 146 * U, { size: 18 * U, alpha: ease(clamp01((t - shot.t0) / 0.4)) });
      if (t > desyncAt) pill(g, "WRONG?", kit.w / 2, 720 * U, { size: 20 * U, bg: "#C2552E", fg: C.star, alpha: ease(clamp01((t - desyncAt) / 0.3)) });
      break;
    }
    case "einstein": {
      kit.begin({ mode: "space", cam: { pos: [0.4, 0.2, 0], target: [0.9, 0.3, -1], fov: 36 }, starGain: 1.0 });
      kit.showSaturn([2.2, 0.8, -7.0], 0.9);
      einsteinCard(kit, S, t, shot); break;
    }
    case "earth": {
      kit.begin({ mode: "space", cam: { pos: [0, 1.0, 8.4], target: [0, -0.35, 0], fov: 34 } });
      S.earth.visible = true;
      const t15 = S.lines[15].start; const lapT = t >= t15 ? (t - t15) : 0;
      const laps = lapT < 1 ? lapT * 7.5 : 7.5 + (lapT - 1) * 0.6; // 7.5 laps in exactly one second, then slow
      S.earth.userData.update(t, { laps });
      if (t >= t15) { const n = Math.min(7.5, lapT * 7.5); pill(g, `${n.toFixed(1)} laps`, kit.w / 2, 680 * U, { size: 30 * U }); pill(g, lapT < 1.05 ? "IN 1 SECOND" : "1 SECOND = 7.5 LAPS OF EARTH", kit.w / 2, 735 * U, { size: 18 * U, bg: "rgba(11,16,38,0.8)", fg: C.star }); }
      else pill(g, "300,000 km in 1 second?", kit.w / 2, 690 * U, { size: 18 * U, bg: "rgba(11,16,38,0.8)", fg: C.star, alpha: ease(clamp01((t - shot.t0) / 0.3)) });
      break;
    }
  }
  caption(kit, S, t);
  return kit.finish();
}

function envelope(kit, S, t, shot) {
  const g = kit.g, U = kit.U, W = kit.w; const k = ease(clamp01((t - shot.t0) / 0.5));
  const cx = W / 2, cy = 312 * U; // envelope and PARTY card sit above the caption speaker pill (y 498 U)
  g.save(); g.globalAlpha = k;
  // the future calendar page (top) and the party date (bottom), a dotted loop between them
  const loopK = ease(clamp01((t - wordT(S, 3, "future")) / 0.9));
  const card = (x, y, top, big, col) => { g.fillStyle = C.star; g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 16 * U; g.beginPath(); g.roundRect(x - 75 * U, y - 52 * U, 150 * U, 104 * U, 10 * U); g.fill(); g.shadowBlur = 0; g.fillStyle = col; g.beginPath(); g.roundRect(x - 75 * U, y - 52 * U, 150 * U, 32 * U, [10 * U, 10 * U, 0, 0]); g.fill(); g.fillStyle = C.star; g.font = `800 ${18 * U}px Mukta`; g.textAlign = "center"; g.fillText(top, x, y - 30 * U); g.fillStyle = C.night; g.font = `800 ${26 * U}px Anek`; g.fillText(big, x, y + 26 * U); };
  card(cx - 110 * U, 175 * U, "THE FUTURE", "?", "#5B6BC4");
  card(cx + 110 * U, 438 * U, "28 JUNE 2009", "PARTY", "#C2552E");
  g.setLineDash([3 * U, 9 * U]); g.lineCap = "round"; g.strokeStyle = C.marigold; g.lineWidth = 4 * U;
  g.beginPath(); const N = 60; for (let i = 0; i <= N * loopK; i++) { const u = i / N; const x = cx - 110 * U + 220 * U * u + 130 * U * Math.sin(u * Math.PI); const y = 230 * U + (438 - 52 - 230) * U * u; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.setLineDash([]);
  // the envelope, stamped
  const flip = ease(clamp01((t - wordT(S, 3, "invitation")) / 0.5));
  g.translate(cx, cy); g.scale(1, Math.abs(Math.cos(flip * Math.PI)) * 0.98 + 0.02);
  g.fillStyle = "#F4EBDD"; g.shadowColor = "rgba(0,0,0,0.5)"; g.shadowBlur = 20 * U; g.fillRect(-120 * U, -70 * U, 240 * U, 140 * U); g.shadowBlur = 0;
  g.strokeStyle = "#D9C9AE"; g.lineWidth = 3 * U; g.beginPath(); g.moveTo(-120 * U, -70 * U); g.lineTo(0, 10 * U); g.lineTo(120 * U, -70 * U); g.stroke();
  if (flip > 0.5) { g.save(); g.rotate(-0.12); g.strokeStyle = "#C2552E"; g.lineWidth = 4 * U; g.strokeRect(-108 * U, -14 * U, 216 * U, 44 * U); g.fillStyle = "#C2552E"; g.font = `800 ${18 * U}px Mukta`; g.textAlign = "center"; g.fillText("SENT AFTER THE PARTY", 0, 15 * U); g.restore(); }
  else { g.fillStyle = C.night; g.font = `800 ${18 * U}px Mukta`; g.textAlign = "center"; g.fillText("YOU ARE INVITED", 0, 40 * U); }
  g.restore();
}
function lightRule(kit, S, t) {
  const g = kit.g, U = kit.U, W = kit.w; const t0 = wordT(S, 13, "Light"); if (t < t0) return;
  const k = clamp01((t - t0) / 0.6);
  const x0 = -40 * U, y0 = 205 * U, x1 = W + 40 * U, y1 = 330 * U, hx = x0 + (x1 - x0) * k, hy = y0 + (y1 - y0) * k;
  const gr = g.createLinearGradient(x0, y0, hx, hy); gr.addColorStop(0, "rgba(255,240,200,0)"); gr.addColorStop(1, "rgba(255,248,225,1)");
  g.save(); g.shadowColor = "#FFE9B0"; g.shadowBlur = 22 * U; g.strokeStyle = gr; g.lineWidth = 5 * U; g.lineCap = "round"; g.beginPath(); g.moveTo(x0, y0); g.lineTo(hx, hy); g.stroke(); g.restore();
  const tags = [["STANDING", wordT(S, 13, "Khade"), 0.27], ["IN A ROCKET", wordT(S, 13, "rocket"), 0.73]];
  for (const [lab, at, fx] of tags) { const a = ease(clamp01((t - at) / 0.3)); if (a <= 0) continue; pill(g, lab, W * fx, 396 * U, { size: 18 * U, bg: "rgba(11,16,38,0.85)", fg: C.star, alpha: a }); pill(g, "light = c", W * fx, 432 * U, { size: 18 * U, alpha: a }); }
  const ct = wordT(S, 13, "lagbhag"); const a = ease(clamp01((t - ct) / 0.3));
  if (a > 0) pill(g, "c = 299,792,458 m/s (exact)", W / 2, 470 * U, { size: 18 * U, bg: C.star, fg: C.night, alpha: a });
}
function tease(kit, S, t, shot) {
  const g = kit.g, U = kit.U, W = kit.w;
  // tomorrow's train, a ghost crossing the sky
  const k = clamp01((t - shot.t0 - 1.0) / 6.0); const x = W * 1.2 - k * W * 1.9, y = 340 * U;
  g.save(); g.globalAlpha = 0.28 * Math.sin(Math.PI * k); g.strokeStyle = C.cyan; g.lineWidth = 2 * U; g.shadowColor = C.cyan; g.shadowBlur = 14 * U;
  for (let i = 0; i < 4; i++) { const cx = x + i * 130 * U; g.strokeRect(cx, y, 120 * U, 52 * U); for (let j = 0; j < 3; j++) g.strokeRect(cx + 12 * U + j * 36 * U, y + 10 * U, 24 * U, 18 * U); g.beginPath(); g.arc(cx + 24 * U, y + 58 * U, 7 * U, 0, Math.PI * 2); g.arc(cx + 96 * U, y + 58 * U, 7 * U, 0, Math.PI * 2); g.stroke(); }
  g.restore();
  const a = ease(clamp01((t - wordT(S, 16, "Kal")) / 0.4));
  if (a > 0) { pill(g, "PART 2 · TOMORROW", W / 2, 428 * U, { size: 20 * U, alpha: a }); pill(g, "A train, a torch and a clock that slows down", W / 2, 470 * U, { size: 18 * U, bg: "rgba(11,16,38,0.85)", fg: C.star, alpha: a }); }
  // "Poori kahani" bridge: a quieter line above the tease, in the sky the ghost train has left (it fades out by
  // ~100.7 s), entering on "ghadi" (~100.8 s) so it holds 3.4 s to the last frame; clear of the caption's speaker pill
  // (y 498 U) and the PART 2 pills (y 428 and 470 U). The Part 2 tease stays the cliffhanger.
  bridgeCard(kit, t, { text: S.bridge, at: wordT(S, 16, "ghadi"), y: 372 });
}
function einsteinCard(kit, S, t, shot) {
  const g = kit.g, U = kit.U, W = kit.w; const a = ease(clamp01((t - shot.t0) / 0.4));
  g.save(); g.globalAlpha = a; g.fillStyle = "rgba(11,16,38,0.82)"; g.strokeStyle = C.marigold; g.lineWidth = 2 * U;
  g.beginPath(); g.roundRect(W / 2 - 200 * U, 170 * U, 400 * U, 270 * U, 18 * U); g.fill(); g.stroke();
  richText(g, "*1905*", W / 2, 250 * U, { size: 64 * U, font: "Anek", stroke: null });
  richText(g, "Albert Einstein", W / 2, 305 * U, { size: 30 * U, stroke: null });
  g.fillStyle = C.mist; g.font = `600 ${18 * U}px Mukta`; g.textAlign = "center";
  g.fillText("“On the Electrodynamics of Moving Bodies”", W / 2, 345 * U); g.fillText("Annalen der Physik, 1905", W / 2, 371 * U);
  const r = ease(clamp01((t - wordT(S, 11, "niyam")) / 0.4)); if (r > 0) pill(g, "ONE SIMPLE RULE", W / 2, 412 * U, { size: 18 * U, alpha: r });
  g.restore();
}
