// IV-AI Brahmand, trailer v2 "Welcome to the Brahmand" (orchestrator, 10 Nov; replaces "7 days of TIME").
// A channel intro, and also the YouTube channel trailer, so it carries no date. Script: launch/kit-v2/LAUNCH-KIT.md
// section 6, "Trailer v2". Voice: Manav (production/voice/out/trailer-manav.mp3), real word timings in work/voices.json.
// No burned-in captions (Ishan, 10 Nov): short English kinetic type from fx.mjs carries the words; work/captions.srt is the
// closed-caption file. IV-AI is shown telling the stories; no on-screen word says what its role is.
// Built on Reel 1 v9 (timeline structure, fx.mjs motion system, IV-AI layer, end card). Cues: S.at(word, shotStart).
// Shots (a new picture about every 2 s):
//   hook      frame 0 = the cover: IV-AI (LOG 000 on its screen) over night-side Earth, city lights, stars beyond;
//             WELCOME TO THE BRAHMAND
//   intro     IV-AI turns to camera; LOG 000 readout; I'M IV-AI
//   orbit     an orbit line draws twice round Earth; 2 ORBITS A DAY (F24, IV-AI at GPS height is series canon)
//   ask       three glowing question marks drop into IV-AI's screen; I COLLECT QUESTIONS
//   time      the kit's brass clock, close and low, pushing in on the sweeping hands: HOW DOES TIME FLOW?
//   stars     the Cat's Paw Nebula (NASA/JPL-Caltech, Spitzer): HOW ARE STARS BORN?
//   bh        our black-hole plate (launch/kit-v2/plates/r5.png): WHAT'S INSIDE A BLACK HOLE?
//   india     IV-AI swings over night India: FROM ARYABHATA / TO CHANDRAYAAN (names only)
//   moon      the Moon (NASA Goddard visualization from LRO data): INDIA'S OWN SPACE STORIES TOO
//   brahmand  a big pull-back: Earth shrinks, the starfield opens, IV-AI small: THIS IS THE BRAHMAND
//   universe  IV-AI beside Saturn: TRUE STORIES OF THE UNIVERSE · IN HINDI
//   source    fact lines get citation marks: EVERY FACT, SOURCED
//   season    a brass clock ticking: SEASON 1: TIME
//   daily     Earth turns through a day: A NEW STORY EVERY DAY
//   end       IV-AI rises out of frame towards the stars; IV-AI BRAHMAND + FOLLOW (no date)
import { C, ease, clamp01 } from "/templates/brahmand-kit/kit/core.js";
import { clock, earth } from "/templates/brahmand-kit/kit/props.js";
import * as fx from "./fx.mjs";
import * as P from "./promo.mjs";

const CLIPDIR = new URL("./work/clips/", import.meta.url).pathname;
const ASSETS = new URL("./assets/", import.meta.url).pathname;
const BH = "/productions/brahmand/launch/kit-v2/plates/r5.png";
// the night side: the kit's sun shines from (-0.86, 0.36, 0.2), so the camera sits roughly opposite it; India is turned to face it
const D = (() => { const v = [0.95, 0.15, -0.25], l = Math.hypot(...v); return v.map((x) => x / l); })();
const NIGHT = P.INDIA + Math.atan2(D[0], D[2]);
const camAt = (dist, up = 0) => [D[0] * dist, D[1] * dist + up, D[2] * dist];
const MOON = { cx: 1206 / 2400, cy: 1208 / 2400, r: 1048 / 2400 }; // the disc in the NASA image (measured)

export async function setup(kit, { voices, mouth }) {
  const S = { ...voices, mouth: mouth.ivai || [], cache: new Map() };
  S.earth = await earth(kit.envs.space, "/templates/brahmand-kit/assets/textures"); kit.scene.add(S.earth); kit.props.earth = S.earth;
  S.earth.children[3].visible = false; // the kit Earth's light-ray tube (Reel 1's lap) is not wanted here
  S.lights = (k) => { S.earth.children[0].material.emissiveIntensity = k; }; // city lights: brighter on the night side
  S.big = clock(kit.envs.space, { r: 0.8 }); kit.scene.add(S.big); kit.props.big = S.big;
  S.grain = await P.loadImg(`${P.ART}/grain.png`);
  [S.nebula, S.moon, S.bh] = await Promise.all([P.loadImg(`${ASSETS}nasa-PIA22568/PIA22568-orig.jpg`), P.loadImg(`${ASSETS}nasa-GSFC_20171208_Archive_e001862/GSFC_20171208_Archive_e001862-2400.jpg`), P.loadImg(BH)]);
  const L = voices.lines;
  P.timeline(S, voices, [
    ["hook", 0, "none"],
    ["intro", L[2] - 0.1, "none"],
    ["orbit", L[3] - 0.1, "zoom"],
    ["ask", "aur", "whip"],
    ["time", L[4] - 0.1, "whip"],
    ["stars", L[5] - 0.1, "zoom"],
    ["bh", L[6] - 0.1, "whip", { dir: -1 }],
    ["india", L[7] - 0.1, "sweep"],
    ["moon", "india", "whip"],
    ["brahmand", L[8] - 0.1, "zoom"],
    ["universe", "universe", "sweep"],
    ["source", L[10] - 0.1, "whip"],
    ["season", L[11] - 0.1, "zoom"],
    ["daily", L[12] - 0.1, "whip", { dir: -1 }],
    ["end", L[13] - 0.1, "rise"],
  ]);
  return S;
}

export async function prepare(kit, S, t) { await P.cache(S, P.clipSrc(CLIPDIR, S.sec(t), t)); }

/** a soft dark band behind type that fades at both ends (no hard edge on plain star backgrounds) */
function band(kit, y0, y1, a) {
  const g = kit.g, U = kit.U, gr = g.createLinearGradient(0, y0 * U, 0, y1 * U);
  gr.addColorStop(0, "rgba(6,9,21,0)"); gr.addColorStop(0.4, `rgba(6,9,21,${a})`); gr.addColorStop(0.7, `rgba(6,9,21,${a * 0.9})`); gr.addColorStop(1, "rgba(6,9,21,0)");
  g.save(); g.fillStyle = gr; g.fillRect(-kit.w * 0.1, y0 * U, kit.w * 1.2, (y1 - y0) * U); g.restore();
}
/** a small credit line, bottom left (NASA images) */
function credit(kit, s) {
  const g = kit.g, U = kit.U; g.save(); g.letterSpacing = "0px"; g.font = `500 ${9.5 * U}px Mukta`; g.textAlign = "left"; g.textBaseline = "middle";
  g.lineJoin = "round"; g.strokeStyle = "rgba(6,9,21,0.7)"; g.lineWidth = 3 * U; g.strokeText(s, 16 * U, 942 * U);
  g.fillStyle = "rgba(200,206,232,0.85)"; g.fillText(s, 16 * U, 942 * U); g.restore();
}
/** a still image, cover-fit with a slow push and pan (cx, cy: the focus in 0..1 of the image) */
function still(kit, img, zoom, cx = 0.5, cy = 0.5) {
  const g = kit.g, W = kit.w, H = kit.h; const s = Math.max(W / img.width, H / img.height) * zoom, w = img.width * s, h = img.height * s;
  const x = Math.min(0, Math.max(W - w, W / 2 - cx * w)), y = Math.min(0, Math.max(H - h, H / 2 - cy * h)); g.drawImage(img, x, y, w, h);
}
/** the left-aligned question / statement block in the cover style (bottom, inside the Shorts text-safe box) */
function block(kit, t, lines, t0, out, { size = 56, y = 612 } = {}) {
  P.hookCard(kit, t, lines.map((s, i) => [s, y + i * size * 1.04]), { t0, out, size, align: "left", x: 40, scrim: [y - size * 2.4, y + size * 2.6] });
}
/** where IV-AI's screen sits for an IV-AI drawn at (x, y, size) */
const screenAt = (x, y, size) => [x + (690 / 1254 - 0.5) * size, y + (632 / 1254 - 0.5) * size];

export function frame(kit, S, t) {
  // plate mode (render.mjs --still -1): frame 0's picture without IV-AI, words or credits, for the cover build (build.cjs)
  const plate = t < 0; if (plate) t = 0;
  const s = S.sec(t), st = clamp01((t - s.t0) / Math.max(0.01, s.t1 - s.t0)), U = kit.U, g = kit.g, W = kit.w, H = kit.h, at = (word) => S.at(word, s.t0);
  const z = s.name === "hook" ? fx.pushZoom(t, -99, s.t1, "none", s.next && s.next.cut) : fx.pushZoom(t, s.t0, s.t1, s.cut, s.next ? s.next.cut : "none");
  const B = (o, extra = 1) => {
    const zz = z * extra, oo = { ...o }; if (oo.mode !== "flat" && oo.cam) oo.cam = { ...oo.cam, fov: fx.fovFor(oo.cam.fov || 32, zz) };
    kit.begin(oo); S.zz = zz; g.save(); g.translate(W / 2, H / 2); g.scale(zz, zz); g.translate(-W / 2, -H / 2);
  };
  const FLAT = { mode: "flat", cam: { pos: [0, 0, 5], target: [0, 0, 0], bg: "#000" }, bloomStrength: 0 };
  const night = (dist, up, target, fov = 38, rot = NIGHT, gain = 1.2) => { S.lights(2.3); P.spaceEarth(B, S, t, { pos: camAt(dist, up), target, fov }, rot, gain); };
  S.lights(0.55);
  /** a small spaced-caps label: the kit's redesigned kicker when it exists, else the promo one */
  const label = (s0, x, y, t0, color = C.star, size = 18) => (fx.kicker ? fx.kicker(g, { x: x * U, y: y * U, t, t0, text: s0, color, size: size * U }) : P.kicker(kit, t, t0, s0, y, { color, size, x }));
  let earthShown = false, nasaCredit = null;
  switch (s.name) {
    case "hook": case "intro": { // one continuous shot: night-side Earth below, IV-AI above
      const k = ease(clamp01(t / (S.at("hoon") + 0.3))); night(3.05 - 0.25 * k, 1.35, [0, 0.95, 0], 38); earthShown = true;
      P.grainVignette(kit, S, t, 0.5);
      if (s.name === "hook" && plate) break;
      if (s.name === "hook") {
        P.drawIvai(kit, S, t, W * (0.5 + 0.02 * Math.sin(t * 0.5)), 282 * U, 0.56 * W, { log: "000", look: [0.8, 0.25] });
        P.hookCard(kit, t, [["WELCOME", 552], ["TO THE", 630], ["*BRAHMAND*", 708]], { size: 78, align: "left", x: 40, scrim: [400, 800], out: s.t1 - 0.12 });
      } else { // turns to camera: the LOG leaves the screen, the eyes come round
        const on = s.t0 + 0.12, turn = fx.spring(t - on, 7, 0.6);
        const [x, y, sz, rot] = P.move(kit, t, s.t0, [W * 0.5, 282 * U, 0.56 * W], [W * 0.5, 300 * U, 0.6 * W], { kind: "glide", dur: 0.8 });
        P.drawIvai(kit, S, t, x, y, sz, { rot: rot + 0.08 * (1 - turn), log: t < on ? "000" : null, look: [0.8 * (1 - turn), 0.25 * (1 - turn)] });
        if (t > on && t < on + 0.5) { const [sx, sy] = screenAt(x, y, sz); fx.shock(g, sx, sy, t, on, { color: "127,227,255", r1: 0.3 * sz, dur: 0.45 }); }
        band(kit, 470, 920, 0.75 * fx.outQuart(fx.prog(t, s.t0, 0.3)));
        fx.tag(g, { x: W / 2, y: 548 * U, t, t0: s.t0 + 0.15, code: "LOG 000", label: "" });
        fx.headline(g, { x: W / 2, y: 632 * U, size: 62 * U, lines: ["I'M *IV-AI*"], t, t0: at("iv-ai") - 0.05 });
      }
      break;
    }
    case "orbit": { // two laps round Earth = 2 orbits a day
      night(10.5, 1.4, [0, -1.1, 0], 38, NIGHT - 0.5); earthShown = true; P.grainVignette(kit, S, t, 0.45);
      const T = kit.THREE; const c = kit.toScreen([0, 0, 0]), e = kit.toScreen([0, 1, 0]);
      const cx = W / 2 + (c[0] - W / 2) / S.zz, cy = H / 2 + (c[1] - H / 2) / S.zz, R = Math.abs(e[1] - c[1]) / S.zz;
      const rx = R * 1.78, ry = R * 0.46, tilt = -0.22, k = 2 * fx.inOutSine(fx.prog(t, s.t0 + 0.15, 1.85)), a0 = Math.PI * 0.5;
      const pt = (a) => { const x = Math.cos(a) * rx, y = Math.sin(a) * ry; return [cx + x * Math.cos(tilt) - y * Math.sin(tilt), cy + x * Math.sin(tilt) + y * Math.cos(tilt)]; };
      const hidden = (a) => { const [x, y] = pt(a); return Math.sin(a) < 0 && Math.hypot(x - cx, y - cy) < R * 1.02; }; // behind the planet
      g.save(); g.lineCap = "round";
      const N = 240, aHead = a0 + k * Math.PI * 2;
      for (let i = 0; i < N; i++) {
        const a = a0 + (i / N) * Math.PI * 2 * Math.min(k, 2), b = a0 + ((i + 1) / N) * Math.PI * 2 * Math.min(k, 2); if (k <= 0 || hidden((a + b) / 2)) continue;
        const lap2 = (a - a0) > Math.PI * 2; const [x0, y0] = pt(a), [x1, y1] = pt(b);
        g.strokeStyle = lap2 ? "rgba(127,227,255,0.95)" : "rgba(127,227,255,0.5)"; g.lineWidth = (lap2 ? 2.6 : 1.8) * U; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
      }
      g.restore();
      const [hx, hy] = pt(aHead); const behind = hidden(aHead);
      if (!behind) P.drawIvai(kit, S, t, hx, hy - 14 * U, 0.17 * W, { rot: -0.1 });
      fx.counter(g, { x: W / 2, y: 662 * U, size: 92 * U, t, t0: s.t0 + 0.2, value: (tt) => Math.max(1, Math.min(2, Math.ceil(2 * fx.inOutSine(fx.prog(tt, s.t0 + 0.15, 1.85)) - 1e-6))), slot: "2", unit: "ORBITS A DAY", unitScale: 0.26, color: C.marigold });
      break;
    }
    case "ask": { // questions drop into IV-AI's screen
      night(2.25, 0.05, [0, 1.75, 0], 40, NIGHT + 0.25); earthShown = true; P.grainVignette(kit, S, t, 0.45);
      const [x, y, sz, rot] = P.move(kit, t, s.t0, [W * 0.5, 420 * U, 0.5 * W], [W * 0.5, 350 * U, 0.66 * W], { omega: 7 });
      const ts = at("sawaal"), [sx, sy] = screenAt(x, y, sz), land = [ts + 0.5, ts + 0.68, ts + 0.86];
      const done = land.filter((l) => t >= l).length;
      P.drawIvai(kit, S, t, x, y, sz, { rot, eyes: done === 3 ? "happy" : t > ts ? "narrow" : undefined, look: t > ts && done < 3 ? [0, -0.6] : undefined });
      land.forEach((l, i) => {
        const x0 = W / 2 + (i - 1) * 120 * U, k = fx.inCubic(fx.prog(t, l - 0.5, 0.5));
        if (t < l - 0.5) return;
        if (t < l) { const qx = x0 + (sx - x0) * k, qy = -40 * U + (sy + 10 * U) * k, sc = 1 - 0.65 * k;
          g.save(); g.translate(qx, qy); g.rotate((1 - k) * (i - 1) * 0.4); g.scale(sc, sc); g.shadowColor = C.cyan; g.shadowBlur = 16 * U;
          fx.text(g, "?", 0, 18 * U, { size: 54 * U, face: "Anek", align: "center", color: C.cyan }); g.restore(); }
        else fx.shock(g, sx, sy, t, l, { color: "127,227,255", r1: 0.16 * sz, dur: 0.4 });
      });
      if (done > 0) { // the questions stay, small, glowing on the screen
        g.save(); g.shadowColor = C.cyan; g.shadowBlur = 8 * U;
        for (let i = 0; i < done; i++) fx.text(g, "?", sx + (i - (done - 1) / 2) * 13 * U, sy + 7 * U + Math.sin(t * 5 + i) * 1.5 * U, { size: 20 * U, face: "Anek", align: "center", color: C.cyan, halo: false });
        g.restore();
      }
      band(kit, 520, 900, 0.7);
      fx.headline(g, { x: W / 2, y: 650 * U, size: 46 * U, lines: ["I COLLECT *QUESTIONS*"], t, t0: ts - 0.05, maxW: 480 * U });
      break;
    }
    case "time": { // the kit's brass clock, close and low: a push in on the hands while the second hand sweeps smoothly
      // (the SEASON 1: TIME shot later is wide, square-on and ticking, so the two never read as a repeat)
      const k = fx.inOutSine(st), dt = t - s.t0;
      B({ mode: "space", cam: { pos: [0.95 - 0.25 * k, -0.85 + 0.15 * k, 2.75 - 0.55 * k], target: [0.08, -0.32, 0], fov: 36 }, starGain: 0.7 });
      S.big.visible = true; S.big.scale.setScalar(1); S.big.position.set(0, 0, 0); S.big.rotation.set(0.1, -0.3, 0.05);
      S.big.userData.set(37 * 60 + dt * 40); S.big.children[5].rotation.z = -((12 + dt * 14) / 60) * Math.PI * 2; // minute hand creeps, second hand sweeps
      P.grainVignette(kit, S, t, 0.5);
      block(kit, t, ["HOW DOES", "*TIME* FLOW?"], s.t0 + 0.06, s.t1 - 0.2);
      break;
    }
    case "stars": { // a star-forming region (NASA/JPL-Caltech, Spitzer)
      B(FLAT); still(kit, S.nebula, 1.0 + 0.08 * ease(st), 0.37 + 0.02 * st, 0.45); P.grainVignette(kit, S, t, 0.4);
      block(kit, t, ["HOW ARE", "*STARS* BORN?"], s.t0 + 0.06, s.t1 - 0.2);
      nasaCredit = "The Cat's Paw Nebula, a star-forming region, in infrared (Spitzer). Image: NASA/JPL-Caltech";
      break;
    }
    case "bh": { // our black-hole plate
      B(FLAT); still(kit, S.bh, 1.04 + 0.08 * ease(st), 0.5, 0.36); P.grainVignette(kit, S, t, 0.4);
      block(kit, t, ["WHAT'S INSIDE", "A *BLACK HOLE?*"], s.t0 + 0.06, s.t1 - 0.2);
      break;
    }
    case "india": { // IV-AI swings over night India
      const k = ease(st); night(2.05 - 0.15 * k, 0.55, [0, 0.62, 0], 40, NIGHT + 0.06 - 0.1 * k); earthShown = true; P.grainVignette(kit, S, t, 0.45);
      const [x, y, sz, rot] = P.move(kit, t, s.t0, [W * 1.35, 190 * U, 0.42 * W], [W * 0.36, 250 * U, 0.42 * W], { kind: "glide", dur: 1.3, lean: 0.12 });
      P.drawIvai(kit, S, t, x, y, sz, { rot: rot - 0.06, look: [-0.5, 0.6] });
      const tc = at("chandrayaan");
      // one Marigold name at a time: ARYABHATA until "Chandrayaan" is said, then CHANDRAYAAN
      const kk = fx.prog(t, tc, 0.3), mix = (a, b) => `rgb(${[0, 2, 4].map((i) => Math.round(parseInt(a.substr(1 + i, 2), 16) * (1 - kk) + parseInt(b.substr(1 + i, 2), 16) * kk)).join(",")})`;
      band(kit, 470, 920, 0.75);
      fx.headline(g, { x: 40 * U, y: 612 * U, size: 54 * U, lines: ["FROM *ARYABHATA*"], t, t0: at("aryabhata") - 0.05, align: "left", key: t < tc ? C.marigold : mix(C.marigold, C.star), maxW: 460 * U });
      fx.headline(g, { x: 40 * U, y: 670 * U, size: 54 * U, lines: ["TO *CHANDRAYAAN*"], t, t0: tc - 0.05, align: "left", maxW: 460 * U });
      break;
    }
    case "moon": { // the Moon (NASA Goddard visualization from LRO data); IV-AI glides past
      B({ mode: "space", cam: { pos: [0, 0, 7], target: [0, 0.2, 0], fov: 40 }, starGain: 1.2 }); P.grainVignette(kit, S, t, 0.4);
      const mr = (250 + 22 * ease(st)) * U, mx = W * 0.56, my = 330 * U, img = S.moon, sc = mr / (MOON.r * img.width);
      g.save(); g.beginPath(); g.arc(mx, my, mr * 1.004, 0, Math.PI * 2); g.clip(); g.drawImage(img, mx - MOON.cx * img.width * sc, my - MOON.cy * img.height * sc, img.width * sc, img.height * sc); g.restore();
      const [x, y, sz, rot] = P.move(kit, t, s.t0, [-W * 0.3, 470 * U, 0.3 * W], [W * 0.24, 430 * U, 0.3 * W], { kind: "glide", dur: 1.4, lean: 0.1 });
      P.drawIvai(kit, S, t, x + 14 * U * Math.sin(t), y, sz, { rot: rot + 0.05, look: [0.7, -0.3] });
      block(kit, t, ["INDIA'S OWN", "*SPACE STORIES* TOO"], at("india") - 0.05, s.t1 - 0.2, { size: 50, y: 636 });
      nasaCredit = "The Moon, visualized from Lunar Reconnaissance Orbiter data. Image: NASA's Goddard Space Flight Center";
      break;
    }
    case "brahmand": { // a big pull-back: Earth shrinks, the starfield opens, IV-AI small against it
      const k = fx.inOutCubic(fx.prog(t, s.t0, 1.35)), dist = 2.6 * Math.pow(60 / 2.6, k);
      B({ mode: "space", cam: { pos: [D[0] * dist, D[1] * dist + 0.4 * dist * 0.1, D[2] * dist], target: [0, 0.05 * dist, 0], fov: 40 }, starGain: 1.1 + 0.7 * k });
      S.earth.visible = true; S.earth.userData.update(t); S.earth.children[0].rotation.y = NIGHT + 0.3; S.earth.children[1].rotation.y = NIGHT + 0.32; earthShown = true;
      P.grainVignette(kit, S, t, 0.45);
      const c = kit.toScreen([0, 0, 0]), e = kit.toScreen([0, 1, 0]); const cx = W / 2 + (c[0] - W / 2) / S.zz, cy = H / 2 + (c[1] - H / 2) / S.zz, R = Math.abs(e[1] - c[1]) / S.zz;
      P.drawIvai(kit, S, t, cx + R * 0.9, cy - R * 1.25, Math.max(0.05 * W, R * 0.75), { rot: -0.08, look: [0, -0.8] });
      band(kit, 480, 900, 0.6);
      label("THIS IS THE", 270, 572, at("ye") - 0.05, C.star, 20);
      const hb = at("brahmand"), pop = 1 + 0.12 * (1 - fx.outQuart(fx.prog(t, hb, 0.5)));
      g.save(); g.translate(W / 2, 640 * U); g.scale(pop, pop); g.translate(-W / 2, -640 * U);
      fx.headline(g, { x: W / 2, y: 672 * U, size: 104 * U, lines: ["*BRAHMAND*"], t, t0: hb - 0.08, maxW: 480 * U, track: 0.04 });
      g.restore();
      break;
    }
    case "universe": { // IV-AI beside Saturn
      const k = ease(st); B({ mode: "space", cam: { pos: [0.3 - 0.3 * k, 0.1, 7.4 - 0.3 * k], target: [0, 0.4, 0], fov: 36 }, starGain: 1.3 });
      kit.showSaturn([0.7, 1.15, -2.4], 1.15); P.grainVignette(kit, S, t, 0.45);
      const [x, y, sz, rot] = P.move(kit, t, s.t0, [W * 0.1, 520 * U, 0.34 * W], [W * 0.27, 470 * U, 0.38 * W], { kind: "glide", dur: 1.0 });
      P.drawIvai(kit, S, t, x, y, sz, { rot, look: [0.7, -0.5] });
      band(kit, 480, 920, 0.7);
      fx.headline(g, { x: 40 * U, y: 610 * U, size: 50 * U, lines: [{ s: "TRUE STORIES", t0: s.t0 + 0.05 }, { s: "OF THE *UNIVERSE*", t0: at("universe") - 0.05 }], t, t0: s.t0 + 0.05, align: "left", maxW: 460 * U, lh: 1.04 });
      label("IN HINDI", 150, 704, at("hindi") - 0.05, C.cyan, 18);
      break;
    }
    case "source": { // every fact, sourced: fact lines get citation marks
      B({ mode: "space", cam: { pos: [0, 0.2, 7], target: [0, 0.2, 0], fov: 38 }, starGain: 1.15 }); P.grainVignette(kit, S, t, 0.5);
      const [x, y, sz, rot] = P.move(kit, t, s.t0, [-W * 0.2, 300 * U, 0.42 * W], [W * 0.27, 290 * U, 0.42 * W], { omega: 7.5 });
      P.drawIvai(kit, S, t, x, y, sz, { rot, eyes: t > at("source") + 0.3 ? "happy" : "narrow" });
      const tf = at("fact"), tsrc = at("source"), lens = [150, 120, 160, 100];
      lens.forEach((len, i) => { // a fact (a line of text, drawn as a rule) and its citation mark [n]
        const ly = (232 + i * 36) * U, x0 = 300 * U, t0 = tf - 0.2 + i * 0.1;
        fx.rule(g, x0, ly, x0 + len * U, t, t0, { color: "rgba(245,240,230,0.7)", width: 4 * U, dur: 0.35 });
        const kc = fx.outQuart(fx.prog(t, tsrc + i * 0.14, 0.3)); if (kc > 0) { g.save(); g.globalAlpha *= kc; g.shadowColor = C.cyan; g.shadowBlur = 8 * U;
          fx.text(g, `[${i + 1}]`, x0 + (len + 10) * U, ly + 6 * U + (1 - kc) * 10 * U, { size: 17 * U, face: "Mukta", track: 0.06, color: C.cyan }); g.restore(); }
      });
      block(kit, t, ["EVERY FACT,", "*SOURCED*"], tf - 0.1, s.t1 - 0.2, { size: 60, y: 606 });
      break;
    }
    case "season": { // a brass clock ticking: Season 1 is TIME
      B({ mode: "space", cam: { pos: [0, 0, 7], target: [0, 0, 0], fov: 40 }, starGain: 1.0 }, 1 + 0.04 * ease(st));
      S.big.visible = true; S.big.position.set(0, 1.05, 0); S.big.rotation.set(0, -0.25 + 0.15 * st, 0); P.tickClock(S.big, 40 + t * 2.5); P.grainVignette(kit, S, t, 0.5);
      band(kit, 470, 920, 0.75);
      fx.headline(g, { x: W / 2, y: 572 * U, size: 40 * U, lines: ["SEASON 1:"], t, t0: at("pehla") - 0.05, face: "Mukta", track: 0.2 });
      fx.headline(g, { x: W / 2, y: 690 * U, size: 128 * U, lines: ["*TIME*"], t, t0: at("time") - 0.12, track: 0.04 });
      break;
    }
    case "daily": { // Earth turns through a day
      const k = ease(st); B({ mode: "space", cam: { pos: [-1.5, 0.9, 3.2], target: [0, 0.35, 0], fov: 40 }, starGain: 1.1 });
      S.earth.visible = true; S.earth.userData.update(t); const r = P.INDIA - 1.2 + 1.6 * k; S.earth.children[0].rotation.y = r; S.earth.children[1].rotation.y = r + 0.03; earthShown = true;
      P.grainVignette(kit, S, t, 0.45);
      band(kit, 480, 920, 0.75);
      fx.headline(g, { x: W / 2, y: 616 * U, size: 54 * U, lines: [{ s: "A NEW STORY", t0: s.t0 + 0.05 }, { s: "EVERY DAY", t0: at("ek") - 0.05 }], t, t0: s.t0 + 0.05, lh: 1.06 });
      break;
    }
    case "end": { // IV-AI rises out of frame towards the stars; end card
      const k = ease(fx.prog(t, s.t0, 2.0)); night(3.4, 1.4 + 1.6 * k, [0, 1.0 + 3.2 * k, 0], 38, NIGHT, 1.2 + 0.4 * k); earthShown = true; P.grainVignette(kit, S, t, 0.45);
      const up = fx.inCubic(fx.prog(t, s.t0 + 0.25, 1.15)), x = W / 2 + 10 * U * Math.sin(t * 2), y = 380 * U - up * 620 * U, sz = (0.44 - 0.14 * up) * W;
      if (y > -sz) { // a soft thrust trail under it as it climbs
        g.save(); g.globalCompositeOperation = "lighter"; const gr = g.createLinearGradient(x, y, x, y + 260 * U * up); gr.addColorStop(0, `rgba(255,190,110,${0.5 * up})`); gr.addColorStop(1, "rgba(255,190,110,0)");
        g.fillStyle = gr; g.fillRect(x - 6 * U, y + 0.2 * sz, 12 * U, 260 * U * up); g.restore();
        P.drawIvai(kit, S, t, x, y, sz, { eyes: "happy", look: [0, -0.9], rot: 0.04 * Math.sin(t * 3) });
      }
      const e0 = Math.max(s.t0 + 1.2, S.end + 0.1);
      fx.headline(g, { x: W / 2, y: 470 * U, size: 58 * U, lines: ["*IV-AI* BRAHMAND"], t, t0: e0, maxW: 480 * U });
      fx.headline(g, { x: W / 2, y: 540 * U, size: 22 * U, lines: ["+ FOLLOW"], t, t0: e0 + 0.35, face: "Mukta", track: 0.26, color: C.star });
      fx.rule(g, W / 2 - 62 * U, 553 * U, W / 2 + 62 * U, t, e0 + 0.5, { from: "center", color: C.star, width: 2 * U });
      break;
    }
  }
  g.restore(); // the camera push
  if (plate) return kit.finish();
  fx.cutFx(kit, t, S.cuts);
  if (earthShown) P.earthCredit(kit);
  if (nasaCredit) credit(kit, nasaCredit);
  return kit.finish();
}
