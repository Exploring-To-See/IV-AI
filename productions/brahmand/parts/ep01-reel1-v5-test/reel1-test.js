// IV-AI Brahmand, Reel 1 v5, style test (first 25 s): the faceless explainer look Ishan chose on 5 Nov 2026.
// No talking faces. Full-screen visuals that change every 2 to 3 s, big word-by-word captions, a sound effect on every cut,
// a music bed (tools/audio_mix.py). IV-AI appears only as the channel's satellite mascot in the corner and at the end.
// Voice: a stand-in narrator from voice-test/round4 (swap after Ishan picks); timings in work/voices.json.
import { C, ease, clamp01, richText, pill } from "/templates/brahmand-kit/kit/core.js";
import { partyRoom, clock, earth } from "/templates/brahmand-kit/kit/props.js";

const loadImg = (src) => new Promise((r, e) => { const i = new Image(); i.onload = () => r(i); i.onerror = () => e(new Error(src)); i.src = src; });
const at = (S, w, n = 0) => { const xs = S.words.filter((x) => x.w.replace(/[,.:]/g, "") === w); return (xs[n] || xs[0]).at; };

// cuts: [start time, name]; every cut gets a whoosh in the audio mix (tools/audio_mix.py reads the same list from work/cuts.json)
export const CUTS = [[0, "date"], [3.3, "hawking"], [7.0, "flutes"], [7.85, "balloons"], [8.75, "cakes"], [9.6, "invite"], [16.05, "empty"], [17.4, "earth"], [21.6, "proof"], [25.2, "outro"]];

export async function setup(kit, { voices }) {
  const S = { ...voices };
  S.party = partyRoom(kit.envs.party); kit.scene.add(S.party); kit.props.party = S.party;
  S.earth = await earth(kit.envs.space, "/templates/brahmand-kit/assets/textures"); kit.scene.add(S.earth); kit.props.earth = S.earth;
  S.clock = clock(kit.envs.party, { r: 0.22 }); S.clock.position.set(0, 1.55, -1.45); kit.scene.add(S.clock); kit.props.clock = S.clock;
  S.hawking = await loadImg("/templates/brahmand-kit/assets/photos/hawking-200804210009HQ.jpg");
  S.cuts = CUTS.map(([t0, name], i) => ({ t0, name, t1: i + 1 < CUTS.length ? CUTS[i + 1][0] : voices.total }));
  return S;
}

// ---------- 2D helpers ----------
function vignette(kit, a = 0.55) { const g = kit.g, W = kit.w, H = kit.h; const v = g.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, H * 0.78); v.addColorStop(0, "rgba(0,0,0,0)"); v.addColorStop(1, `rgba(0,0,0,${a})`); g.fillStyle = v; g.fillRect(0, 0, W, H); }
function navy(kit) { const g = kit.g, W = kit.w, H = kit.h; const b = g.createLinearGradient(0, 0, 0, H); b.addColorStop(0, "#060A1E"); b.addColorStop(1, "#111A4A"); g.fillStyle = b; g.fillRect(0, 0, W, H); }
function shake(kit, t, t0, amp = 6) { const k = Math.max(0, 1 - (t - t0) / 0.25); if (t < t0 || k <= 0) return [0, 0]; return [amp * k * Math.sin(t * 90) * kit.U, amp * k * Math.cos(t * 77) * kit.U]; }
function slam(kit, text, x, y, t, t0, { size = 96, color = C.star, font = "Anek" } = {}) {
  if (t < t0) return; const g = kit.g, U = kit.U; const k = clamp01((t - t0) / 0.12); const s = 1.6 - 0.6 * ease(k);
  g.save(); g.globalAlpha = k; g.translate(x, y); g.scale(s, s);
  g.font = `800 ${size * U}px ${font}`; g.textAlign = "center"; g.textBaseline = "middle";
  g.lineWidth = size * U * 0.12; g.strokeStyle = "rgba(6,9,21,0.85)"; g.lineJoin = "round"; g.strokeText(text, 0, 0);
  g.fillStyle = color; g.fillText(text, 0, 0); g.restore();
}
function captions(kit, S, t) { // big word-by-word captions, the spoken word in marigold
  const g = kit.g, U = kit.U, W = kit.w; const c = S.chunks.find((c) => t >= c.at && t < c.until); if (!c) return;
  const y = 742 * U, size = 46 * U; g.save(); g.font = `800 ${size}px Mukta`; g.textBaseline = "middle";
  const parts = c.words.map((x) => x.w); const sp = g.measureText(" ").width;
  const ws = parts.map((p) => g.measureText(p).width); let total = ws.reduce((a, b) => a + b, 0) + sp * (parts.length - 1);
  const sc = Math.min(1, (W * 0.9) / total); g.translate(W / 2, y); g.scale(sc, sc); let x = -total / 2;
  c.words.forEach((wd, i) => {
    const on = t >= wd.at; const pop = on ? 1 + 0.12 * Math.max(0, 1 - (t - wd.at) / 0.15) : 1;
    g.save(); g.translate(x + ws[i] / 2, 0); g.scale(pop, pop); g.textAlign = "center";
    g.lineWidth = size * 0.2; g.strokeStyle = "rgba(6,9,21,0.9)"; g.lineJoin = "round"; g.strokeText(wd.w, 0, 0);
    g.fillStyle = on ? (wd.key ? C.marigold : C.star) : "rgba(245,240,230,0.55)"; g.fillText(wd.w, 0, 0); g.restore();
    x += ws[i] + sp;
  });
  g.restore();
}
function mascot(kit, t, { x, y, size, face = { eyes: "oval", mouth: "smile" }, a = 1 }) { // IV-AI, the channel's satellite, never lip-synced
  const g = kit.g; const cv = kit.ivaiCanvas(face, t);
  g.save(); g.globalAlpha = a; g.translate(x, y + Math.sin(t * 1.8) * 4 * kit.U); g.rotate(0.05 * Math.sin(t * 1.1)); g.drawImage(cv, -size / 2, -size / 2, size, size); g.restore();
}
function icon(kit, kind, x, y, t, t0, label, sub) {
  const g = kit.g, U = kit.U; const k = ease(clamp01((t - t0) / 0.22)); if (k <= 0) return;
  const s = 0.6 + 0.4 * k + 0.08 * Math.sin(clamp01((t - t0) / 0.4) * Math.PI);
  g.save(); g.globalAlpha = k; g.translate(x, y); g.scale(s, s);
  g.fillStyle = "rgba(11,16,38,0.85)"; g.strokeStyle = C.marigold; g.lineWidth = 3 * U; g.beginPath(); g.roundRect(-74 * U, -74 * U, 148 * U, 148 * U, 26 * U); g.fill(); g.stroke();
  g.strokeStyle = C.marigold; g.lineWidth = 5 * U; g.lineCap = "round"; g.lineJoin = "round"; g.shadowColor = "#FFB547"; g.shadowBlur = 14 * U; g.beginPath();
  if (kind === "plane") { g.moveTo(-40 * U, 8 * U); g.lineTo(40 * U, -8 * U); g.moveTo(0, 0); g.lineTo(-16 * U, -34 * U); g.moveTo(0, 0); g.lineTo(10 * U, 28 * U); g.moveTo(-34 * U, 6 * U); g.lineTo(-42 * U, -12 * U); }
  if (kind === "lab") { g.arc(0, 0, 34 * U, 0, Math.PI * 2); g.moveTo(0, 0); g.lineTo(0, -22 * U); g.moveTo(0, 0); g.lineTo(16 * U, 10 * U); }
  if (kind === "phone") { g.roundRect(-20 * U, -38 * U, 40 * U, 76 * U, 8 * U); g.moveTo(0, -12 * U); g.arc(0, -8 * U, 9 * U, Math.PI, 0); g.lineTo(0, 10 * U); g.lineTo(-9 * U, -8 * U); }
  g.stroke(); g.shadowBlur = 0;
  g.font = `800 ${18 * U}px Mukta`; g.textAlign = "center"; g.lineWidth = 5 * U; g.strokeStyle = "rgba(6,9,21,0.9)"; g.strokeText(label, 0, -88 * U); g.fillStyle = C.star; g.fillText(label, 0, -88 * U);
  g.font = `700 ${13 * U}px Mukta`; g.strokeText(sub, 0, 96 * U); g.fillStyle = C.marigold; g.fillText(sub, 0, 96 * U); g.restore();
}

// ---------- the frame ----------
export function frame(kit, S, t) {
  const cut = S.cuts.find((c) => t >= c.t0 && t < c.t1) || S.cuts[S.cuts.length - 1];
  const st = (t - cut.t0) / Math.max(0.01, cut.t1 - cut.t0), U = kit.U, g = kit.g, W = kit.w, H = kit.h;
  switch (cut.name) {
    case "date": { // the date slams in word by word over the dark party room
      kit.begin({ mode: "party", cam: { pos: [0, 1.5, 5.2 - 0.6 * st], target: [0, 1.5, -1.5], fov: 42, bg: "#05070f" }, bloomStrength: 0.3, exposure: 0.45 });
      S.party.visible = true; S.party.userData.update(t);
      const last = ["June", "2009", "Cambridge"].map((w) => at(S, w)).filter((x) => x <= t).pop() ?? -1; const [sx, sy] = shake(kit, t, last);
      g.save(); g.translate(sx, sy);
      slam(kit, "28 JUNE", W / 2, 470 * U, t, at(S, "June"), { size: 78 });
      slam(kit, "2009", W / 2, 560 * U, t, at(S, "2009"), { size: 110, color: C.marigold });
      slam(kit, "CAMBRIDGE", W / 2, 640 * U, t, at(S, "Cambridge"), { size: 40 });
      g.restore(); vignette(kit, 0.7);
      richText(g, "Nobody came to *this party*", W / 2, 150 * U, { size: 40 * U, font: "Anek" });
      pill(g, "PART 1 / 7 · TIME TRAVEL", W / 2, 198 * U, { size: 14 * U });
      return finish(kit, S, t, { noCaption: true });
    }
    case "hawking": { // NASA photo, slow push and drift
      kit.begin({ mode: "flat", cam: { pos: [0, 0, 5], target: [0, 0, 0], bg: "#000" }, bloomStrength: 0 });
      const img = S.hawking; const s = Math.max(W / img.width, H / img.height) * (1.08 + 0.1 * st);
      g.drawImage(img, (W - img.width * s) / 2 + 12 * U * (0.5 - st), (H - img.height * s) * 0.35, img.width * s, img.height * s);
      g.fillStyle = "rgba(255,170,90,0.08)"; g.fillRect(0, 0, W, H); vignette(kit, 0.6);
      slam(kit, "STEPHEN HAWKING", W / 2, 150 * U, t, at(S, "Hawking"), { size: 40 });
      g.fillStyle = "rgba(245,240,230,0.7)"; g.font = `500 ${10 * U}px Mukta`; g.textAlign = "right"; g.fillText("Photo: NASA/Paul E. Alers", W - 14 * U, H - 14 * U);
      if (t > at(S, "party")) slam(kit, "A PARTY FOR TIME TRAVELLERS", W / 2, 196 * U, t, at(S, "party"), { size: 22, color: C.marigold });
      break;
    }
    case "flutes": case "balloons": case "cakes": { // three quick close-ups, one per word
      const cams = { flutes: { pos: [0.0, 1.02, 0.42], target: [-0.18, 0.95, -0.25] }, balloons: { pos: [0.9, 1.85, 0.9], target: [1.45, 1.95, -1.0] }, cakes: { pos: [0.36, 1.02, -0.12], target: [0.30, 0.83, -0.57] } }[cut.name];
      const p = cams.pos.map((v, i) => v + (cams.target[i] - v) * 0.12 * st);
      kit.begin({ mode: "party", cam: { pos: p, target: cams.target, fov: 30, bg: "#0a0d1f" }, bloomStrength: 0.4, exposure: 0.9 });
      S.party.visible = true; S.party.userData.update(t); vignette(kit, 0.5);
      const lab = { flutes: "CHAMPAGNE", balloons: "BALLOONS", cakes: "FOOD" }[cut.name];
      slam(kit, lab, W / 2, 160 * U, t, cut.t0 + 0.05, { size: 44, color: C.marigold });
      break;
    }
    case "invite": { // a clean timeline: party, then the invitations, then the loop from the future
      kit.begin({ mode: "flat", cam: { pos: [0, 0, 5], target: [0, 0, 0], bg: "#000" }, bloomStrength: 0 }); navy(kit);
      const y = 520 * U, x0 = 70 * U, x1 = W - 70 * U, k = ease(clamp01((t - cut.t0) / 0.5));
      g.strokeStyle = "rgba(169,177,214,0.5)"; g.lineWidth = 3 * U; g.beginPath(); g.moveTo(x0, y); g.lineTo(x0 + (x1 - x0) * k, y); g.stroke();
      const dot = (x, label, sub, col, a) => { if (a <= 0) return; g.save(); g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.arc(x, y, 11 * U, 0, Math.PI * 2); g.fill(); g.fillStyle = C.star; g.font = `800 ${24 * U}px Mukta`; g.textAlign = "center"; g.fillText(label, x, y + 46 * U); g.fillStyle = C.mist; g.font = `600 ${17 * U}px Mukta`; g.fillText(sub, x, y + 70 * U); g.restore(); };
      dot(x0 + 40 * U, "PARTY", "28 June 2009", "#C2552E", k);
      const tA = at(S, "khatam"); const ka = ease(clamp01((t - tA) / 0.35));
      dot(x1 - 40 * U, "INVITATIONS", "sent after", C.marigold, ka);
      if (ka > 0) { // envelope drops onto the second dot
        const ey = y - 120 * U + 70 * U * ease(clamp01((t - tA) / 0.45)); g.save(); g.globalAlpha = ka; g.translate(x1 - 40 * U, ey - 30 * U); g.rotate(-0.08);
        g.fillStyle = "#F4EBDD"; g.fillRect(-46 * U, -30 * U, 92 * U, 60 * U); g.strokeStyle = "#C9B79A"; g.lineWidth = 2 * U; g.beginPath(); g.moveTo(-46 * U, -30 * U); g.lineTo(0, 4 * U); g.lineTo(46 * U, -30 * U); g.stroke(); g.restore();
      }
      const tF = at(S, "future"); const kf = clamp01((t - tF + 0.3) / 0.9);
      if (kf > 0) { // the only guest who could come: one from the future, looping back
        g.save(); g.strokeStyle = C.cyan; g.lineWidth = 4 * U; g.setLineDash([2 * U, 10 * U]); g.lineCap = "round"; g.shadowColor = C.cyan; g.shadowBlur = 12 * U; g.beginPath();
        const N = 50; for (let i = 0; i <= N * ease(kf); i++) { const u = i / N; const xx = x1 - 40 * U + (x0 + 30 * U - (x1 - 40 * U)) * u; const yy = y - 260 * U * Math.sin(Math.PI * u) - 60 * U * (1 - u) * 0; i ? g.lineTo(xx, yy) : g.moveTo(xx, yy); } g.stroke(); g.restore();
        slam(kit, "FROM THE FUTURE?", W / 2, y - 290 * U, t, tF, { size: 30, color: C.cyan });
        if (t > tF + 0.6) slam(kit, "ONLY A TIME TRAVELLER COULD COME", W / 2, y + 130 * U, t, tF + 0.6, { size: 21, color: C.star });
      }
      break;
    }
    case "empty": { // nobody came: the empty room, a ticking clock, silence in the music
      kit.begin({ mode: "party", cam: { pos: [0, 1.25, 3.4 - 0.5 * st], target: [0, 1.1, -1.5], fov: 40, bg: "#05070f" }, bloomStrength: 0.25, exposure: 0.6 });
      S.party.visible = true; S.party.userData.update(t); S.clock.visible = true; S.clock.userData.set(t * 1.0 + 30);
      g.fillStyle = "rgba(10,14,30,0.25)"; g.fillRect(0, 0, W, H); vignette(kit, 0.75);
      break;
    }
    case "earth": case "proof": { // hard cut to space: one kind of time travel is real
      const k = ease(clamp01((t - 17.4) / 6));
      kit.begin({ mode: "space", cam: { pos: [0, 0.6, 9.5 - 2.2 * k], target: [0, -0.2, 0], fov: 34 }, starGain: 1.2 });
      S.earth.visible = true; S.earth.userData.update(t, { laps: 0 }); vignette(kit, 0.5);
      const tT = at(S, "time", 1);
      slam(kit, "TIME TRAVEL", W / 2, 130 * U, t, tT, { size: 56, color: C.marigold });
      slam(kit, "IS REAL", W / 2, 186 * U, t, at(S, "roz"), { size: 40 });
      slam(kit, "INTO THE FUTURE · AND MEASURED", W / 2, 228 * U, t, at(S, "roz") + 0.3, { size: 17, color: C.cyan });
      if (cut.name === "proof") {
        icon(kit, "plane", W * 0.2, 560 * U, t, at(S, "hawai"), "PLANES", "1971 flights");
        icon(kit, "lab", W * 0.5, 560 * U, t, at(S, "labs"), "LABS", "atomic clocks");
        icon(kit, "phone", W * 0.8, 560 * U, t, at(S, "phone"), "YOUR PHONE", "GPS");
      }
      break;
    }
    case "outro": {
      kit.begin({ mode: "space", cam: { pos: [0, 0.6, 7.3], target: [0, -0.2, 0], fov: 34 }, starGain: 1.2 });
      S.earth.visible = true; S.earth.userData.update(t, { laps: 0 }); vignette(kit, 0.55);
      const k = ease(clamp01((t - cut.t0) / 0.5));
      mascot(kit, t, { x: W / 2, y: 430 * U + (1 - k) * 200 * U, size: 300 * U, face: { eyes: "happy", mouth: "smile" } });
      slam(kit, "IV-AI BRAHMAND", W / 2, 640 * U, t, cut.t0 + 0.35, { size: 34, color: C.marigold });
      return finish(kit, S, t, { noCaption: true, noMascot: true });
    }
  }
  return finish(kit, S, t);
}
function finish(kit, S, t, { noCaption = false, noMascot = false } = {}) {
  const U = kit.U, W = kit.w;
  if (!noMascot) mascot(kit, t, { x: W - 46 * U, y: 64 * U, size: 78 * U, a: 0.95 });
  if (!noCaption) captions(kit, S, t);
  return kit.finish();
}
