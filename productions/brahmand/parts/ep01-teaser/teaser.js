// IV-AI Brahmand, launch teaser "Meet IV-AI" (LOG 000), about 20 s. Script: launch/kit-v2/LAUNCH-KIT.md section 6
// (hook H1). Kit timeline: setup(kit, {voices, mouth}), prepare(kit, S, t), frame(kit, S, t), built on Reel 1 v9
// (structure, fx.mjs motion system, IV-AI layer, captions, end card). Cues are keyed to spoken words with
// S.at(word, from) (first occurrence at or after the shot's start), so the real voice take re-times everything.
// Timings: work/voices.json from tools/est_voices.py (ESTIMATED until the voice exists).
// Shots:
//   hook     frame 0 = the cover: IV-AI mid-boot with LOG 000 on its screen, its brass clock ticking ahead of a
//            clock over India's coast (kit Earth turned to India); hook card MY CLOCK RUNS AHEAD OF YOURS
//   intro    pull back to orbit; boot completes, IV-AI's face comes on; LOG 000 · MEET IV-AI; "up here, time runs
//            a little differently"
//   stories  four fast cuts of IV-AI in the week's worlds (paid clips, already generated): GPS (Reel 1 d1), the 1971
//            wing (r2-ivai-wing), the atmosphere's edge (r3-ivai-limb), Ooty (r3-ivai-ooty); TRUE STORIES OF THE UNIVERSE
//   source   EVERY FACT / WITH ITS SOURCE
//   end      Reel 1's end-card style: SEASON 1: TIME · STARTS SUNDAY, then IV-AI BRAHMAND and + FOLLOW
import { C, ease, clamp01 } from "/templates/brahmand-kit/kit/core.js";
import { clock, earth } from "/templates/brahmand-kit/kit/props.js";
import * as fx from "/templates/brahmand-kit/kit/fx.mjs";
import * as P from "./promo.mjs";

const CLIPDIR = new URL("./work/clips/", import.meta.url).pathname;

export async function setup(kit, { voices, mouth }) {
  const S = { ...voices, mouth: mouth.ivai || [], cache: new Map() };
  S.earth = await earth(kit.envs.space, "/templates/brahmand-kit/assets/textures"); kit.scene.add(S.earth); kit.props.earth = S.earth;
  S.mine = clock(kit.envs.space, { r: 0.8 }); kit.scene.add(S.mine); kit.props.mine = S.mine;
  S.yours = clock(kit.envs.space, { r: 0.8 }); kit.scene.add(S.yours); kit.props.yours = S.yours;
  S.grain = await P.loadImg(`${P.ART}/grain.png`);
  const L = voices.lines;
  P.timeline(S, voices, [
    ["hook", 0, "none"],
    ["intro", L[3] - 0.1, "rise"],
    ["gps", L[5] - 0.1, "zoom", { clip: "d1", from: 20 }],
    // the four world flashes split the line evenly (the real take's word times inside it are too bunched to cut on)
    ["wing", L[5] - 0.1 + (L[6] - L[5]) * 0.25, "whip", { clip: "r2-ivai-wing", from: 30 }],
    ["limb", L[5] - 0.1 + (L[6] - L[5]) * 0.5, "whip", { clip: "r3-ivai-limb", from: 20, dir: -1 }],
    ["ooty", L[5] - 0.1 + (L[6] - L[5]) * 0.75, "whip", { clip: "r3-ivai-ooty", from: 40 }],
    ["source", L[6] - 0.1, "zoom"],
    ["end", L[7] - 0.1, "rise"],
  ]);
  S.storiesT0 = S.secs.find((s) => s.name === "gps").t0;
  return S;
}

export async function prepare(kit, S, t) { await P.cache(S, P.clipSrc(CLIPDIR, S.sec(t), t)); }

export function frame(kit, S, t) {
  const s = S.sec(t), st = clamp01((t - s.t0) / Math.max(0.01, s.t1 - s.t0)), U = kit.U, g = kit.g, W = kit.w, H = kit.h, at = (word) => S.at(word, s.t0);
  const z = s.name === "hook" ? fx.pushZoom(t, -99, s.t1, "none", s.next && s.next.cut) : fx.pushZoom(t, s.t0, s.t1, s.cut, s.next ? s.next.cut : "none");
  const B = (o, extra = 1) => {
    const zz = z * extra, oo = { ...o }; if (oo.mode !== "flat" && oo.cam) oo.cam = { ...oo.cam, fov: fx.fovFor(oo.cam.fov || 32, zz) };
    kit.begin(oo); S.zz = zz; g.save(); g.translate(W / 2, H / 2); g.scale(zz, zz); g.translate(-W / 2, -H / 2);
  };
  const FLAT = { mode: "flat", cam: { pos: [0, 0, 5], target: [0, 0, 0], bg: "#000" }, bloomStrength: 0 };
  let earthShown = false;
  switch (s.name) {
    case "hook": { // frame 0 = the cover
      P.spaceEarth(B, S, t, { pos: [0, 1.15, 4.3], target: [0, 0.62, 0], fov: 40 }, P.INDIA + 0.12); earthShown = true;
      const coast = P.onEarth(kit, S, 19.0, 72.8); // India's west coast (Mumbai)
      // the two clocks: IV-AI's (up here) runs ahead of the one over India's coast, and keeps gaining
      const mx = W * 0.8, my = 300 * U; P.placeClock(kit, S, S.mine, mx, my, 40 * U, 2.6); P.tickClock(S.mine, 33 + t * 1.25);
      let yx = W * 0.46, yy = 470 * U; if (coast) { yx = coast[0]; yy = coast[1] - 50 * U; P.placeClock(kit, S, S.yours, yx, yy, 32 * U, coast[2] - 0.25); P.tickClock(S.yours, 30 + t); }
      P.grainVignette(kit, S, t, 0.45);
      if (coast) {
        fx.callout(g, { pts: [[coast[0], coast[1]], [coast[0], yy + 34 * U]], t, t0: 0.5, dot: true, lineColor: "rgba(245,240,230,0.7)" });
        fx.callout(g, { pts: [[yx + 30 * U, yy - 14 * U], [yx + 60 * U, yy - 44 * U], [yx + 150 * U, yy - 44 * U]], side: "tail", label: "YOURS", sub: "INDIA", t, t0: at("tumhare") - 0.1, dot: false });
      }
      fx.callout(g, { pts: [[mx - 6 * U, my + 40 * U], [mx - 6 * U, my + 76 * U], [mx - 60 * U, my + 76 * U]], side: "tail", label: "MINE", color: C.cyan, lineColor: "rgba(127,227,255,0.85)", t, t0: at("mera") - 0.05, dot: false });
      const glide = ease(clamp01(t / 4));
      P.drawIvai(kit, S, t, W * (0.36 + 0.03 * Math.sin(t * 0.4)), 350 * U - 10 * U * glide, 0.46 * W, { log: "000", boot: 0.18 + 0.6 * clamp01(t / (s.t1 + 0.6)), look: [0, 0.3] });
      P.hookCard(kit, t, [["MY CLOCK RUNS", 118], ["*AHEAD* OF YOURS", 174]], { scrim: [280, -120], out: at("nikal") });
      break;
    }
    case "intro": { // pull back into orbit; IV-AI finishes booting and turns to camera
      const k = ease(st); P.spaceEarth(B, S, t, { pos: [0, 0.6 + 0.4 * k, 6.2 - 0.6 * k], target: [0, -0.6, 0], fov: 36 }); earthShown = true;
      P.grainVignette(kit, S, t, 0.45);
      const booted = s.t0 + 0.55, [x, y, sz, rot] = P.move(kit, t, s.t0, [W * 0.36, 340 * U, 0.46 * W], [W / 2, 320 * U, 0.6 * W], { kind: "glide", dur: 0.9 });
      P.drawIvai(kit, S, t, x, y, sz, { rot, log: t < booted ? "000" : null, boot: t < booted ? 0.8 + 0.2 * fx.prog(t, s.t0, 0.5) : null, eyes: t > at("satellite") ? "happy" : undefined });
      if (t >= booted && t < booted + 0.25) fx.shock(g, x, y, t, booted, { color: "127,227,255", r1: 0.5 * sz, dur: 0.5 });
      fx.scrim(g, 0, 150 * U, 0.6 * fx.outQuart(fx.prog(t, s.t0 + 0.2, 0.5))); fx.tag(g, { x: W / 2, y: 58 * U, t, t0: s.t0 + 0.35, code: "LOG 000", label: "MEET IV-AI", out: s.t1 - 0.3 });
      const tu = at("upar");
      if (t > tu - 0.4) fx.band(g, 500 * U, 800 * U, 0.7 * fx.outQuart(fx.prog(t, tu - 0.4, 0.5)));
      fx.headline(g, { x: W / 2, y: 616 * U, size: 40 * U, lines: [{ s: "UP HERE, TIME RUNS", t0: tu }, { s: "*A LITTLE DIFFERENTLY*", t0: at("alag") }], t, t0: tu, maxW: 480 * U });
      break;
    }
    case "gps": case "wing": case "limb": case "ooty": { // IV-AI in the week's worlds: fast cuts, one title over all four
      B(FLAT); P.cover(kit, S.cache.get(P.clipSrc(CLIPDIR, s, t)), 1.03 + 0.04 * st); P.grainVignette(kit, S, t, 0.45); fx.scrim(g, 0, 250 * U, 0.72);
      const t0 = S.storiesT0 + 0.15;
      fx.headline(g, { x: W / 2, y: 104 * U, size: 46 * U, lines: [{ s: "TRUE STORIES", t0 }, { s: "OF THE *UNIVERSE*", t0: S.at("universe", t0) }], t, t0, maxW: 480 * U });
      P.kicker(kit, t, S.at("hindi", t0), "IN HINDI", 196, { color: C.star, size: 17 });
      break;
    }
    case "source": { // every fact, with its source
      B({ mode: "space", cam: { pos: [0, 0.2, 7], target: [0, 0.2, 0], fov: 38 }, starGain: 1.15 }); P.grainVignette(kit, S, t, 0.5);
      const [x, y, sz, rot] = P.move(kit, t, s.t0 + 0.05, [-W * 0.3, 330 * U, 0.46 * W], [W / 2, 320 * U, 0.46 * W], { omega: 7.5 });
      P.drawIvai(kit, S, t, x, y, sz, { rot, eyes: "narrow" });
      const tf = at("fact");
      fx.reticle(g, W / 2 + (690 / 1254 - 0.5) * 0.46 * W, 320 * U + (632 / 1254 - 0.5) * 0.46 * W, t, tf, { r: 34 * U, color: C.cyan });
      P.kicker(kit, t, tf - 0.15, "EVERY FACT", 566, { color: C.star, size: 20 });
      fx.headline(g, { x: W / 2, y: 640 * U, size: 54 * U, lines: ["WITH ITS *SOURCE*"], t, t0: at("source"), maxW: 480 * U });
      break;
    }
    case "end": { // Reel 1's end card: Earth, IV-AI happy, the season line, then the wordmark and + FOLLOW
      const k = ease(st); P.spaceEarth(B, S, t, { pos: [0, 0.3, 6 + 0.5 * k], target: [0, -0.4, 0], fov: 38 }); earthShown = true; P.grainVignette(kit, S, t, 0.45);
      const [x, y, sz] = P.move(kit, t, s.t0, [W / 2, 330 * U, 0.46 * W], [W / 2, 340 * U, 0.42 * W], { kind: "glide", dur: 0.9 });
      P.drawIvai(kit, S, t, x, y, sz, { eyes: "happy", rot: 0.1 * Math.sin(t * 3) });
      fx.scrim(g, 0, 210 * U, 0.6 * fx.outQuart(fx.prog(t, s.t0, 0.4)));
      fx.headline(g, { x: W / 2, y: 112 * U, size: 46 * U, lines: ["SEASON 1: TIME"], t, t0: at("pehla") + 0.05, maxW: 470 * U });
      P.kicker(kit, t, at("sunday") - 0.05, "STARTS SUNDAY", 158, { color: C.cyan, size: 20 });
      fx.headline(g, { x: W / 2, y: 194 * U, size: 17 * U, lines: ["ONE STORY EVERY DAY"], t, t0: at("roz") - 0.05, face: "Mukta", track: 0.16, color: C.star });
      const e0 = S.end + 0.2;
      fx.headline(g, { x: W / 2, y: 640 * U, size: 44 * U, lines: ["*IV-AI* BRAHMAND"], t, t0: e0 });
      fx.headline(g, { x: W / 2, y: 700 * U, size: 20 * U, lines: ["+ FOLLOW"], t, t0: e0 + 0.35, face: "Mukta", track: 0.26, color: C.star });
      fx.rule(g, W / 2 - 58 * U, 712 * U, W / 2 + 58 * U, t, e0 + 0.5, { from: "center", color: C.star, width: 2 * U });
      break;
    }
  }
  g.restore(); // the camera push
  fx.cutFx(kit, t, S.cuts);
  if (earthShown) P.earthCredit(kit);
  // no burned-in captions (Ishan, 10 Nov): closed captions ship as work/captions.srt
  return kit.finish();
}
