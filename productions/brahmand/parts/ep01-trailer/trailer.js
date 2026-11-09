// IV-AI Brahmand, launch trailer "7 days of TIME", about 30 s at the trailer's own read (Reel 1's pace gives ~38 s:
// see README). Script: launch/kit-v2/LAUNCH-KIT.md section 6 (hook H10). Kit timeline built on Reel 1 v9 (structure,
// fx.mjs motion system, IV-AI layer, captions, end card). Cues are keyed to spoken words with S.at(word, from), so the
// real voice take re-times everything. Timings: work/voices.json from tools/est_voices.py (ESTIMATED until the voice).
// Shots:
//   open   frame 0 = the cover: seven tiles SUN to SAT (each a window onto that day's v3 cover), IV-AI above,
//          7 DAYS. 7 TRUE STORIES OF TIME
//   flashes, one per story, each lighting its day on the SUN..SAT strip:
//     SUN r1a/r1b  Reel 1 frames (phone street, with IV-AI's LOG 001 layer) + the GPS clip (d1)   YOU TIME TRAVEL EVERY DAY
//     MON r2a-c    r2-jet, r2-cabin, r2-lab (paid clips, already generated)                       THE CLOCKS CAME BACK DISAGREEING
//     TUE r3a/r3b  r3-ivai-limb, r3-chai + falling muon streaks                                    THESE SHOULDN'T GET PAST 660 M
//     WED..SAT     the v3 covers r4..r7 with a slow push and a light sweep (their words are on them); r5 keeps
//                  "NASA's calculation" and underlines it when NASA is said (claims audit, top fix 9)
//   end    Reel 1's end-card style: SEASON 1: TIME · STARTS SUNDAY, the seven tiles all lit, IV-AI BRAHMAND, + FOLLOW
import { C, ease, clamp01 } from "/templates/brahmand-kit/kit/core.js";
import { earth } from "/templates/brahmand-kit/kit/props.js";
import * as fx from "/templates/brahmand-kit/kit/fx.mjs";
import * as P from "./promo.mjs";

const CLIPDIR = new URL("./work/clips/", import.meta.url).pathname;
// the cover words (launch/kit-v2/src/cover-words.json) for the three flashes built from clips
const HOOK = { 0: ["YOU TIME TRAVEL", "*EVERY DAY*"], 1: ["THE CLOCKS CAME", "BACK *DISAGREEING*"], 2: ["THESE SHOULDN’T", "GET PAST *660 M*"] };

export async function setup(kit, { voices, mouth }) {
  const S = { ...voices, mouth: mouth.ivai || [], cache: new Map() };
  S.earth = await earth(kit.envs.space, "/templates/brahmand-kit/assets/textures"); kit.scene.add(S.earth); kit.props.earth = S.earth;
  S.grain = await P.loadImg(`${P.ART}/grain.png`);
  S.covers = await Promise.all(P.COVER_FILES.map((f) => P.loadImg(`${P.COVERS}/${f}.jpg`)));
  const L = voices.lines;
  P.timeline(S, voices, [
    ["open", 0, "none"],
    ["r1a", L[4] - 0.1, "zoom", { day: 0, clip: "phone", from: 1, n: 160 }],
    ["r1b", "travel", "whip", { day: 0, clip: "d1", from: 30 }],
    ["r2a", L[5] - 0.1, "whip", { day: 1, clip: "r2-jet", from: 1 }],
    ["r2b", "chaar", "whip", { day: 1, clip: "r2-cabin", from: 10, dir: -1 }],
    ["r2c", "aur", "whip", { day: 1, clip: "r2-lab", from: 10 }],
    ["r3a", L[6] - 0.1, "zoom", { day: 2, clip: "r3-ivai-limb", from: 1 }],
    ["r3b", "zameen", "rise", { day: 2, clip: "r3-chai", from: 1 }],
    ["r4", L[7] - 0.1, "sweep", { day: 3, cover: 3 }],
    ["r5", L[8] - 0.1, "whip", { day: 4, cover: 4 }],
    ["r6", L[9] - 0.1, "sweep", { day: 5, cover: 5 }],
    ["r7", L[10] - 0.1, "whip", { day: 6, cover: 6, dir: -1 }],
    ["end", L[11] - 0.1, "rise"],
  ]);
  S.flash = {}; for (const s of S.secs) if (s.day != null) { const f = S.flash[s.day] || (S.flash[s.day] = { t0: s.t0 }); f.t1 = s.t1; }
  return S;
}

export async function prepare(kit, S, t) { await P.cache(S, P.clipSrc(CLIPDIR, S.sec(t), t)); }

/** a soft diagonal band of light that crosses a still once (the covers' "light sweep") */
function lightSweep(kit, t, t0, dur = 1.2) {
  const g = kit.g, W = kit.w, H = kit.h, U = kit.U; const k = fx.prog(t, t0, dur); if (k <= 0 || k >= 1) return;
  const p = fx.inOutSine(k), a = Math.sin(Math.PI * k);
  g.save(); g.globalCompositeOperation = "lighter"; g.translate(W / 2, H / 2); g.rotate(-0.42);
  const bx = (-1.1 + 2.2 * p) * H * 0.55, bw = 120 * U; const gr = g.createLinearGradient(bx - bw, 0, bx + bw, 0);
  gr.addColorStop(0, "rgba(255,236,200,0)"); gr.addColorStop(0.5, `rgba(255,236,200,${0.2 * a})`); gr.addColorStop(1, "rgba(255,236,200,0)");
  g.fillStyle = gr; g.fillRect(-H, -H, H * 2, H * 2); g.restore();
}
/** muons: thin bright streaks falling through the frame (seeded, a pure function of t) */
function muons(kit, t, a = 1) {
  const g = kit.g, W = kit.w, H = kit.h, U = kit.U;
  g.save(); g.globalCompositeOperation = "lighter"; g.lineCap = "round";
  for (let i = 0; i < 9; i++) {
    const sp = (900 + ((i * 271) % 500)) * U, x = (((i * 197) % 520) + 10) * U + Math.sin(i) * 20 * U, y = ((t * sp + i * 413 * U) % (H + 300 * U)) - 150 * U, len = (90 + (i % 3) * 40) * U, dx = -0.18 * len;
    const gr = g.createLinearGradient(x - dx, y - len, x, y); gr.addColorStop(0, "rgba(180,225,255,0)"); gr.addColorStop(1, `rgba(220,240,255,${0.85 * a})`);
    g.strokeStyle = gr; g.lineWidth = 2.2 * U; g.beginPath(); g.moveTo(x - dx, y - len); g.lineTo(x, y); g.stroke();
    const hg = g.createRadialGradient(x, y, 0, x, y, 9 * U); hg.addColorStop(0, `rgba(230,245,255,${0.9 * a})`); hg.addColorStop(1, "rgba(230,245,255,0)"); g.fillStyle = hg; g.fillRect(x - 9 * U, y - 9 * U, 18 * U, 18 * U);
  }
  g.restore();
}

export function frame(kit, S, t) {
  const s = S.sec(t), st = clamp01((t - s.t0) / Math.max(0.01, s.t1 - s.t0)), U = kit.U, g = kit.g, W = kit.w, H = kit.h, at = (word) => S.at(word, s.t0);
  const z = s.name === "open" ? fx.pushZoom(t, -99, s.t1, "none", s.next && s.next.cut) : fx.pushZoom(t, s.t0, s.t1, s.cut, s.next ? s.next.cut : "none");
  const B = (o, extra = 1) => {
    const zz = z * extra, oo = { ...o }; if (oo.mode !== "flat" && oo.cam) oo.cam = { ...oo.cam, fov: fx.fovFor(oo.cam.fov || 32, zz) };
    kit.begin(oo); S.zz = zz; g.save(); g.translate(W / 2, H / 2); g.scale(zz, zz); g.translate(-W / 2, -H / 2);
  };
  const FLAT = { mode: "flat", cam: { pos: [0, 0, 5], target: [0, 0, 0], bg: "#000" }, bloomStrength: 0 };
  let earthShown = false;
  if (s.name === "open") { // frame 0 = the cover: the week as seven tiles
    B({ mode: "space", cam: { pos: [0, 0, 7], target: [0, 0.4, 0], fov: 40 }, starGain: 1.25 }, 1 + 0.03 * ease(st)); P.grainVignette(kit, S, t, 0.5);
    P.drawIvai(kit, S, t, W / 2, 176 * U, 0.4 * W, { eyes: t < 0.35 ? "happy" : undefined, look: [0, 0.4] });
    P.tiles(kit, S, t, { y: 322, w: 64, lit: () => 0 });
    lightSweep(kit, t, at("true") - 0.2, 1.0);
    P.hookCard(kit, t, [["7 DAYS. 7 TRUE", 562], ["STORIES OF *TIME*", 620]], { size: 54, scrim: [450, 790] });
  } else if (s.day != null) {
    const f = S.flash[s.day], k = st;
    if (s.clip) {
      B(FLAT); P.cover(kit, S.cache.get(P.clipSrc(CLIPDIR, s, t)), 1.03 + 0.05 * k); P.grainVignette(kit, S, t, 0.45);
      if (s.name === "r1a") P.drawIvai(kit, S, t, W * (0.5 + 0.04 * Math.sin(t * 0.4)), 222 * U, 0.46 * W, { log: "001", look: [0, 0.3] });
      if (s.day === 2) muons(kit, t, fx.outQuart(fx.prog(t, f.t0, 0.3)));
      P.hookCard(kit, t, HOOK[s.day].map((ln, i) => [ln, 616 + i * 54]), { t0: f.t0 + 0.12, out: f.t1 - 0.32, size: 46, align: "left", x: 40, scrim: [490, 830] });
    } else { // the v3 covers: a slow push and a light sweep (the words are on the cover)
      const w36 = s.day === 4 ? at("36") : Infinity, punch = 1 + 0.025 * (t >= w36 ? 1 - fx.outQuart(fx.prog(t, w36, 0.45)) : 0);
      const zc = (1.0 + 0.07 * ease(k)) * punch;
      B(FLAT); P.cover(kit, S.covers[s.cover], zc, 0.5, 0.45); P.grainVignette(kit, S, t, 0.35);
      lightSweep(kit, t, s.t0 + 0.3, 1.3);
      if (s.day === 4) { // "NASA's calculation" on the cover (540-scale x 40..226, y 715) gets a rule when NASA is said
        const m = (x, y) => [W * 0.5 + (x * U - W * 0.5) * zc, H * 0.45 + (y * U - H * 0.45) * zc];
        const [a, y] = m(40, 722), [b] = m(226, 722);
        fx.rule(g, a, y, b, t, at("nasa"), { from: "left", dur: 0.45, color: C.star, width: 2.2 * U });
      }
    }
    fx.scrim(g, 0, 110 * U, 0.55);
    P.dayStrip(kit, t, s.day, S.flash[0].t0 + 0.1);
  } else { // end: Reel 1's end-card style
    const k = ease(st); P.spaceEarth(B, S, t, { pos: [0, 0.3, 6 + 0.5 * k], target: [0, -0.4, 0], fov: 38 }); earthShown = true; P.grainVignette(kit, S, t, 0.45);
    const [x, y, sz] = P.move(kit, t, s.t0, [W / 2, 520 * U, 0.3 * W], [W / 2, 312 * U, 0.4 * W], { omega: 7 });
    P.drawIvai(kit, S, t, x, y, sz, { eyes: "happy", rot: 0.1 * Math.sin(t * 3) });
    P.tiles(kit, S, t, { y: 472, w: 46, gap: 6, label: 15, lit: (i) => fx.outQuart(fx.prog(t, s.t0 + 0.25 + i * 0.09, 0.3)), rise: (i) => fx.prog(t, s.t0 + 0.1 + i * 0.05, 0.4) });
    fx.scrim(g, 0, 210 * U, 0.6 * fx.outQuart(fx.prog(t, s.t0, 0.4)));
    fx.headline(g, { x: W / 2, y: 112 * U, size: 46 * U, lines: ["SEASON 1: TIME"], t, t0: at("season") + 0.05, maxW: 470 * U });
    P.kicker(kit, t, at("sunday") - 0.05, "STARTS SUNDAY", 158, { color: C.cyan, size: 20 });
    fx.headline(g, { x: W / 2, y: 640 * U, size: 44 * U, lines: ["*IV-AI* BRAHMAND"], t, t0: at("iv-ai") });
    const e0 = S.end + 0.2;
    fx.headline(g, { x: W / 2, y: 700 * U, size: 20 * U, lines: ["+ FOLLOW"], t, t0: e0, face: "Mukta", track: 0.26, color: C.star });
    fx.rule(g, W / 2 - 58 * U, 712 * U, W / 2 + 58 * U, t, e0 + 0.15, { from: "center", color: C.star, width: 2 * U });
  }
  g.restore(); // the camera push
  fx.cutFx(kit, t, S.cuts);
  if (earthShown) P.earthCredit(kit);
  P.captions(kit, S, t);
  return kit.finish();
}
