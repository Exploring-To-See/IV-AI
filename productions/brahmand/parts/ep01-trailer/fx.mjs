// IV-AI Brahmand motion-graphics module (fx), built for Reel 1 v9 and meant for Reels 2 to 7.
// It replaces the pill and chip tags with designed type: kinetic headlines, rolling counters, leader-line callouts,
// a series ID readout, map rings and reticles, and designed cuts (whip, zoom-through, rise, light sweep).
//
// Why .mjs and not fx.js: the kit renderer (templates/brahmand-kit/kit/render.mjs) loads the FIRST *.js file in the
// part folder as the timeline, and "fx.js" sorts before "reel1.js". Keep this file .mjs (or move it into the kit).
//
// USE (Canvas 2D overlay of the brahmand kit; every function is a pure function of t, so any frame can be rendered alone):
//   import * as fx from "/productions/brahmand/parts/ep01-reel1-v9/fx.mjs";
//   fx.headline(g, { x, y, size, lines: ["TIME × SPEED OF LIGHT", "= *DISTANCE*"], t, t0 });  // *word* = Marigold
//   fx.counter(g, { x, y, size, t, t0, to: 20200, unit: "km", sub: "2 ORBITS A DAY", subT0 });
//   fx.callout(g, { pts: [[ax, ay], [ex, ey]], side: "right", label: "UP HERE", t, t0 });
//   fx.tag(g, { x, y, t, t0, code: "LOG 001", label: "SEASON 1 · TIME" });                      // the series ID (telemetry plate)
//   fx.kicker(g, { x, y, t, t0, text: "THE FIX", color: C.marigold });                         // a dimension-line kicker
//   fx.cutFx(kit, t, cuts) after the shot is drawn and before captions; fx.pushZoom(...) for camera pushes.
// Units: pass pixel values (multiply by kit.U yourself); U is read from the canvas height for line widths.
//
// HOUSE MOTION RULES (brand section 6, motion-design "Premium", emil-design-eng):
//   - text enters with ease-out quart, 350 to 600 ms, through a mask (it rises out of its own line), never bounces;
//     exits are shorter (250 ms) and ease-in. Text may "punch" (scale settles from 1.16 down to 1), never overshoot.
//   - one Marigold thing per frame: only the *key* word, the key number, or a callout's label set to C.marigold.
//   - min text size 15 px at 540 x 960 (= 11 px on a 390 px phone); labels are Mukta 800 tracked, numbers Anek 800.
//   - a dark halo (Abyss) under every glyph instead of boxes, so text reads on bright clips without a chip.
//   - springs (overshoot) are for physical things only: IV-AI, clock hands, the paper page.

export const C = { night: "#0B1026", abyss: "#060915", panel: "#161D44", line: "#2A3366", star: "#F5F0E6", mist: "#A9B1D6", marigold: "#FFB547", cyan: "#7FE3FF" };
const HALO = "rgba(6,9,21,0.82)";

// ---------- time and easing ----------
export const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
export const prog = (t, t0, dur) => clamp01((t - t0) / Math.max(1e-6, dur));
export const outQuart = (x) => 1 - Math.pow(1 - clamp01(x), 4);
export const outExpo = (x) => (x >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp01(x)));
export const inQuart = (x) => Math.pow(clamp01(x), 4);
export const inCubic = (x) => Math.pow(clamp01(x), 3);
export const inOutCubic = (x) => { x = clamp01(x); return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
export const inOutSine = (x) => -(Math.cos(Math.PI * clamp01(x)) - 1) / 2;
/** damped spring step response at tau seconds (0 -> 1, overshoots by exp(-zeta*pi/sqrt(1-zeta^2))). Physical things only. */
export function spring(tau, omega = 9, zeta = 0.55) {
  if (tau <= 0) return 0; const wd = omega * Math.sqrt(1 - zeta * zeta);
  return 1 - Math.exp(-zeta * omega * tau) * (Math.cos(wd * tau) + (zeta * omega / wd) * Math.sin(wd * tau));
}
/** visibility with an entry at t0 and an optional exit at t1: returns [kIn 0..1 (ease-out), kOut 0..1 (ease-in)] */
export const env = (t, t0, inDur = 0.45, t1 = Infinity, outDur = 0.25) => [outQuart(prog(t, t0, inDur)), inQuart(prog(t, t1, outDur))];

// ---------- type ----------
export function font(g, { size, face = "Mukta", weight = 800, track = 0, stretch = "normal" }) {
  g.font = `${weight} ${size}px ${face}`; g.letterSpacing = `${(track * size).toFixed(2)}px`; g.fontStretch = stretch;
}
export function measure(g, s, o) { font(g, o); return g.measureText(s).width - (o.track || 0) * o.size; }
/** one run of text with a dark halo; align left/center/right; returns its width */
export function text(g, s, x, y, o) {
  const w = measure(g, s, o); const x0 = o.align === "center" ? x - w / 2 : o.align === "right" ? x - w : x;
  g.textAlign = "left"; g.textBaseline = "alphabetic";
  if (o.halo !== false) { g.lineJoin = "round"; g.strokeStyle = o.haloColor || HALO; g.lineWidth = o.size * (o.haloW || 0.22); g.strokeText(s, x0, y); }
  g.fillStyle = o.color || C.star; g.fillText(s, x0, y); return w;
}
const fmt = (v, dec = 0) => { const s = Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: dec, maximumFractionDigits: dec }); return (v < 0 ? "−" : "") + s; };

/** split "a *b c* d" into words with a key flag */
function tokens(line) {
  const out = []; let key = false;
  for (const seg of line.split("*")) { for (const w of seg.split(/\s+/)) if (w) out.push({ s: w, key }); key = !key; }
  return out;
}

/**
 * Kinetic headline: each word rises out of a mask on its own line (stagger 60 ms, 450 ms ease-out quart).
 * lines: ["LINE ONE", "LINE *TWO*"] or [{ s, t0, size, color }]; *key* words take `key` colour (Marigold).
 * out: time the lines leave (rise out through the top of the mask, 250 ms, ease-in). maxW shrinks the size to fit.
 */
export function headline(g, { x, y, size, lines, t, t0, face = "Anek", weight = 800, track = 0.01, color = C.star, key = C.marigold, align = "center", lh = 1.08, stagger = 0.06, dur = 0.45, out = Infinity, outDur = 0.25, maxW = Infinity, alpha = 1, stretch }) {
  if (t < t0) return 0;
  const L = lines.map((ln) => (typeof ln === "string" ? { s: ln } : ln));
  let sz = size; const o = { size: sz, face, weight, track, stretch };
  const sp = (z) => measure(g, " ", { ...o, size: z }) + 2 * track * z; // the space glyph plus the tracking measure() trims
  const widths = (z) => L.map((ln) => tokens(ln.s).reduce((a, w) => a + measure(g, w.s, { ...o, size: ln.size || z }), 0) + sp(ln.size || z) * (tokens(ln.s).length - 1));
  const wmax = Math.max(...widths(sz)); if (wmax > maxW) sz *= maxW / wmax;
  let idx = 0, yy = y;
  g.save(); g.globalAlpha *= alpha;
  L.forEach((ln, li) => {
    const z = ln.size ? ln.size * (sz / size) : sz, oo = { ...o, size: z };
    const toks = tokens(ln.s); const ws = toks.map((w) => measure(g, w.s, oo)); const space = sp(z);
    const tw = ws.reduce((a, b) => a + b, 0) + space * (toks.length - 1);
    let xx = align === "center" ? x - tw / 2 : align === "right" ? x - tw : x;
    if (li > 0) yy += z * lh;
    g.save(); g.beginPath(); g.rect(-g.canvas.width, yy - z * 1.02, g.canvas.width * 3, z * 1.38); g.clip();
    const lt0 = ln.t0 != null ? ln.t0 : null;
    toks.forEach((w, i) => {
      const tw0 = (lt0 != null ? lt0 + i * stagger : t0 + idx * stagger); idx++;
      const kin = outQuart(prog(t, tw0, dur)), kout = inQuart(prog(t, out + i * 0.03, outDur));
      if (kin > 0 && kout < 1) {
        const dy = (1 - kin) * z * 1.15 - kout * z * 1.15;
        g.save(); g.globalAlpha *= clamp01(kin * 2.5) * (1 - kout * 0.6);
        text(g, w.s, xx, yy + dy, { ...oo, color: w.key ? key : ln.color || color });
        g.restore();
      }
      xx += ws[i] + space;
    });
    g.restore();
  });
  g.restore();
  return yy - y + sz;
}

/** a thin rule that draws on from the left, the right or the centre */
export function rule(g, x0, y, x1, t, t0, { dur = 0.4, color = "rgba(169,177,214,0.7)", width, from = "left", out = Infinity } = {}) {
  const U = g.canvas.height / 960; const [k, ko] = env(t, t0, dur, out, 0.25); if (k <= 0 || ko >= 1) return;
  let a = x0, b = x1; const m = (x0 + x1) / 2;
  if (from === "left") b = x0 + (x1 - x0) * k * (1 - ko); else if (from === "right") a = x1 - (x1 - x0) * k * (1 - ko); else { a = m - (m - x0) * k * (1 - ko); b = m + (x1 - m) * k * (1 - ko); }
  g.save(); g.strokeStyle = HALO; g.lineWidth = (width || 1.5 * U) + 2.5 * U; g.lineCap = "round"; g.beginPath(); g.moveTo(a, y); g.lineTo(b, y); g.stroke();
  g.strokeStyle = color; g.lineWidth = width || 1.5 * U; g.stroke(); g.restore();
}

/**
 * Rolling counter with a clear hierarchy: big number (Anek), small unit beside it, Mist sub-label under a rule.
 * from/to/dec, or value(t) to drive it yourself. hit: time of a "punch" (scale settles 1.16 -> 1, no overshoot).
 */
export function counter(g, { x, y, size, t, t0, dur = 0.8, from = 0, to, dec = 0, value, prefix = "", unit = "", unitScale = 0.42, color = C.star, unitColor = C.star, align = "center", sub, subT0, subColor = C.mist, subSize, hit, out = Infinity, slot }) {
  if (t < t0) return;
  const U = g.canvas.height / 960; const o = { size, face: "Anek", weight: 800, track: 0.0 };
  const v = value ? value(t) : from + (to - from) * outExpo(prog(t, t0, dur));
  const sNum = prefix + fmt(v, dec), sFinal = slot || prefix + fmt(to != null ? to : v, dec);
  const wN = Math.max(measure(g, sFinal, o), measure(g, sNum, o)), uo = { size: size * unitScale, face: "Mukta", weight: 800, track: 0.04 };
  const wU = unit ? measure(g, unit, uo) : 0, gap = unit ? size * 0.1 : 0, tot = wN + gap + wU;
  const x0 = align === "center" ? x - tot / 2 : align === "right" ? x - tot : x;
  const [kin, kout] = env(t, t0, 0.45, out, 0.25); const [kin2] = env(t, t0 + 0.08, 0.45);
  g.save();
  g.beginPath(); g.rect(-g.canvas.width, y - size * 1.0, g.canvas.width * 3, size * 1.32); g.clip();
  let sc = 1; if (hit != null && t >= hit) sc = 1 + 0.16 * (1 - outQuart(prog(t, hit, 0.4)));
  const cx = x0 + wN / 2, cy = y - size * 0.35;
  g.save(); g.translate(cx, cy); g.scale(sc, sc); g.translate(-cx, -cy);
  g.globalAlpha *= clamp01(kin * 2.5) * (1 - kout);
  text(g, sNum, x0 + wN, y + (1 - kin) * size * 1.15 - kout * size * 1.15, { ...o, color, align: "right" });
  g.restore();
  if (unit) { g.globalAlpha *= clamp01(kin2 * 2.5) * (1 - kout); text(g, unit, x0 + wN + gap, y + (1 - kin2) * size * 0.8 - kout * size * 1.15, { ...uo, color: unitColor }); }
  g.restore();
  if (sub) {
    const st0 = subT0 != null ? subT0 : t0 + 0.25, ss = subSize || Math.max(15 * U, size * 0.24);
    const ry = y + size * 0.3, half = Math.min(tot, measure(g, sub, { size: ss, track: 0.12 })) / 2 + 6 * U;
    const mx = align === "center" ? x : align === "right" ? x - half : x + half;
    rule(g, mx - half, ry, mx + half, t, st0, { from: "center", out });
    headline(g, { x: align === "center" ? x : align === "right" ? x : x, y: ry + ss * 1.45, size: ss, lines: [sub], t, t0: st0 + 0.1, face: "Mukta", weight: 800, track: 0.12, color: subColor, align, out });
  }
}

/**
 * Callout with a leader line: an anchor dot on the thing, a stroke-on line (anchor -> via points -> end),
 * then the label rising out of a mask beside the line's end. No box. side: right | left | above | below.
 */
export function callout(g, { pts, t, t0, label, sub, side = "right", color = C.star, lineColor = "rgba(245,240,230,0.85)", size, subSize, out = Infinity, dot = true }) {
  if (t < t0) return; const U = g.canvas.height / 960; size = size || 17 * U; subSize = subSize || 15 * U;
  const [kin, kout] = env(t, t0, 0.25, out, 0.25); const a = 1 - kout;
  const [ax, ay] = pts[0], [ex, ey] = pts[pts.length - 1];
  // anchor: a dot and a ring that settles in, then breathes
  if (dot) {
    g.save(); g.globalAlpha *= a * clamp01(kin * 2);
    const r = (7 + 3 * Math.sin(t * 3.2)) * U * (0.6 + 0.4 * kin);
    g.strokeStyle = HALO; g.lineWidth = 4 * U; g.beginPath(); g.arc(ax, ay, r, 0, Math.PI * 2); g.stroke();
    g.strokeStyle = lineColor; g.lineWidth = 1.6 * U; g.stroke();
    g.fillStyle = lineColor; g.beginPath(); g.arc(ax, ay, 2.6 * U, 0, Math.PI * 2); g.fill();
    g.lineWidth = 1.2 * U; g.strokeStyle = lineColor; for (let q = 0; q < 4; q++) { const an = (q * Math.PI) / 2, r0 = r + 2.5 * U, r1 = r + 6 * U; g.beginPath(); g.moveTo(ax + Math.cos(an) * r0, ay + Math.sin(an) * r0); g.lineTo(ax + Math.cos(an) * r1, ay + Math.sin(an) * r1); g.stroke(); } // crosshair ticks
    g.restore();
  }
  // the line, drawn on by length (and retracted on exit)
  const seg = []; let L = 0; for (let i = 1; i < pts.length; i++) { const l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; }
  const kl = outQuart(prog(t, t0 + 0.08, 0.42)) * (1 - kout);
  const dr = L * kl; if (dr > 0.5) {
    const path = () => { g.beginPath(); g.moveTo(ax, ay); let left = dr; for (let i = 1; i < pts.length && left > 0; i++) { const f = Math.min(1, left / seg[i - 1]); g.lineTo(pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f); left -= seg[i - 1]; } };
    g.save(); g.lineCap = "round"; g.lineJoin = "round"; path(); g.strokeStyle = HALO; g.lineWidth = 4.2 * U; g.stroke(); path(); g.strokeStyle = lineColor; g.lineWidth = 1.4 * U; g.stroke();
    if (kl > 0.98 && pts.length > 1) { const [px, py] = pts[pts.length - 2], an = Math.atan2(ey - py, ex - px) + Math.PI / 2; g.beginPath(); g.moveTo(ex + Math.cos(an) * 4 * U, ey + Math.sin(an) * 4 * U); g.lineTo(ex - Math.cos(an) * 4 * U, ey - Math.sin(an) * 4 * U); g.stroke(); } // end tick
    g.restore();
  }
  if (!label) return;
  const lt0 = t0 + 0.38; let lx = ex, ly = ey, al = "left";
  if (side === "right") { lx = ex + 8 * U; ly = ey + size * 0.36; al = "left"; }
  else if (side === "left") { lx = ex - 8 * U; ly = ey + size * 0.36; al = "right"; }
  else if (side === "below") { ly = ey + size * 1.15; al = "center"; }
  else if (side === "above") { ly = ey - 8 * U - (sub ? subSize * 1.35 : 0); al = "center"; }
  else if (side === "under") { ly = ey + size * 1.3; al = ex >= pts[pts.length - 2][0] ? "right" : "left"; }
  else if (side === "tail") { // label sits ON the last (horizontal) segment, sub under it: the classic leader-line label
    const [px] = pts[pts.length - 2]; const right = ex >= px; lx = right ? px + 2 * U : px - 2 * U; al = right ? "left" : "right"; ly = ey - 7 * U;
    const lines = Array.isArray(label) ? label : [label];
    headline(g, { x: lx, y: ly - (lines.length - 1) * size * 1.15, size, lines, t, t0: lt0, face: "Mukta", weight: 800, track: 0.08, color, align: al, out, lh: 1.15 });
    if (sub) headline(g, { x: lx, y: ey + subSize * 1.35, size: subSize, lines: [sub], t, t0: lt0 + 0.12, face: "Mukta", weight: 800, track: 0.1, color: C.mist, align: al, out });
    return;
  }
  const lines = Array.isArray(label) ? label : [label];
  const h = headline(g, { x: lx, y: ly, size, lines, t, t0: lt0, face: "Mukta", weight: 800, track: 0.08, color, align: al, out, lh: 1.15 });
  if (sub) headline(g, { x: lx, y: ly + h - size + subSize * 1.4, size: subSize, lines: [sub], t, t0: lt0 + 0.12, face: "Mukta", weight: 800, track: 0.1, color: C.mist, align: al, out });
}

// ---------- telemetry type: tabular numerals, the odometer, the IV-AI glyph ----------
const TAB = /[0-9A-Z+\-−]/;
/** fixed-cell (tabular) text: digits and capitals sit in cells of one digit width, ':' '.' ' ' in a narrow cell, so a
 *  running number never jiggles. Returns the width. */
export function mono(g, s, x, y, { size, face = "Mukta", weight = 800, color = C.star, align = "left", halo = true } = {}) {
  font(g, { size, face, weight, track: 0 }); const cw = g.measureText("0").width * 1.02;
  const cells = [...s].map((c) => (TAB.test(c) ? cw : cw * 0.55)), w = cells.reduce((a, b) => a + b, 0);
  let xx = align === "center" ? x - w / 2 : align === "right" ? x - w : x; g.textAlign = "center"; g.textBaseline = "alphabetic";
  [...s].forEach((c, i) => { const cx = xx + cells[i] / 2; if (halo) { g.lineJoin = "round"; g.strokeStyle = HALO; g.lineWidth = size * 0.2; g.strokeText(c, cx, y); } g.fillStyle = color; g.fillText(c, cx, y); xx += cells[i]; });
  g.textAlign = "left"; return w;
}
export function monoW(g, s, size, face = "Mukta") { font(g, { size, face, weight: 800, track: 0 }); const cw = g.measureText("0").width * 1.02; return [...s].reduce((a, c) => a + (TAB.test(c) ? cw : cw * 0.55), 0); }
/** odometer digits: each digit rolls one full turn plus its value through a masked window (staggered, ease-out quart) */
export function odometer(g, s, x, y, t, t0, { size, face = "Anek", color = C.star, stagger = 0.07, dur = 0.75 } = {}) {
  font(g, { size, face, weight: 800, track: 0 }); const cw = g.measureText("0").width * 1.04, sp = size * 1.08;
  [...s].forEach((c, i) => {
    const cx = x + cw * (i + 0.5); g.save(); g.beginPath(); g.rect(cx - cw * 0.6, y - size * 0.92, cw * 1.2, size * 1.1); g.clip(); g.textAlign = "center"; g.lineJoin = "round";
    const draw = (ch, yy, a = 1) => { g.globalAlpha = a; g.strokeStyle = HALO; g.lineWidth = size * 0.16; g.strokeText(ch, cx, yy); g.fillStyle = color; g.fillText(ch, cx, yy); };
    if (!/[0-9]/.test(c)) { draw(c, y); g.restore(); return; }
    const d = +c, L = 10 + d, pos = outQuart(prog(t, t0 + i * stagger, dur)) * L;
    for (const k of [Math.floor(pos), Math.floor(pos) + 1]) { if (k > L) continue; const off = k - pos; draw(String(k % 10), y + off * sp, 1 - Math.min(1, Math.abs(off)) * 0.6); }
    g.restore();
  });
  g.textAlign = "left"; return cw * s.length;
}
/** IV-AI's glyph: a tiny satellite (body, two panels, dish) in hairlines, for readouts */
export function glyph(g, x, y, s, color = C.cyan) {
  g.save(); g.translate(x, y); g.strokeStyle = color; g.fillStyle = color; g.lineWidth = Math.max(1, s * 0.085); g.lineJoin = "round";
  g.strokeRect(-s * 0.2, -s * 0.18, s * 0.4, s * 0.4);
  for (const k of [-1, 1]) { const x0 = k < 0 ? -s * 0.64 : s * 0.3; g.strokeRect(x0, -s * 0.08, s * 0.34, s * 0.2); g.beginPath(); g.moveTo(x0 + s * 0.17, -s * 0.08); g.lineTo(x0 + s * 0.17, s * 0.12); g.stroke(); }
  g.beginPath(); g.moveTo(0, -s * 0.18); g.lineTo(0, -s * 0.32); g.moveTo(-s * 0.17, -s * 0.42); g.quadraticCurveTo(0, -s * 0.26, s * 0.17, -s * 0.42); g.stroke();
  g.beginPath(); g.arc(0, s * 0.02, s * 0.07, 0, Math.PI * 2); g.fill(); g.restore();
}
/** mission-elapsed time readout: T+MM:SS.s */
export const timecode = (t) => { const m = Math.floor(Math.max(0, t) / 60), s = Math.max(0, t) - m * 60; return `T+${String(m).padStart(2, "0")}:${s.toFixed(1).padStart(4, "0")}`; };

/**
 * The series ID: IV-AI's telemetry plate (T9b, 10 Nov; option A of three, see the team's log-options.jpg).
 * A typographic lockup inside four hairline corner ticks (no box): IV-AI's glyph, "LOG" in spaced Mist caps, the log
 * number on an odometer (Anek), a hairline divider and a live mission clock (T+MM:SS.s, tabular, cyan); the label
 * ("SEASON 1 · TIME") on a second row. Motion: the corners open from the centre (500 ms, ease-out quart), a cyan scan
 * line sweeps left to right and reveals the type behind it (ease-in-out), the digits roll in; on exit the scan sweeps
 * back and the corners close (300 ms, ease-in). A soft elliptical wash, not a box, keeps it readable on bright plates.
 *   tag(g, { x, y, t, t0, code: "LOG 001", label: "SEASON 1 · TIME", out })          two rows, with the clock
 *   tag(g, { x, y, t, t0, code: "TOMORROW · LOG 002", label: "" })                    end card: one row, no clock
 * y is the plate's top line (as before: 58 for the opening, 74 for the end card). clock: force the T+ readout on/off;
 * t: the reel time also drives the clock (T+ = time since the Reel started).
 */
export function tag(g, { x, y, t, t0, code, label, align = "center", size, out = Infinity, color = C.cyan, clock }) {
  if (t < t0) return; const U = g.canvas.height / 960, k = (size || 17 * U) / (17 * U);
  const parts = code.split("·").map((p) => p.trim()).filter(Boolean), main = parts.pop() || "", prefix = parts.join(" · ");
  const m = main.match(/^(.*?)\s*(\d+)$/), word = m ? m[1] : main, num = m ? m[2] : "", two = !!label;
  if (clock === undefined) clock = two;
  const sNum = 34 * U * k, sSm = 15 * U * k, sTc = 16 * U * k, gap = 9 * U * k, div = 26 * U * k;
  const wG = 20 * U * k, wPre = prefix ? measure(g, prefix, { size: sSm, track: 0.24 }) : 0, wWord = word ? measure(g, word, { size: sSm, track: 0.26 }) : 0;
  const wNum = num ? (font(g, { size: sNum, face: "Anek", weight: 800 }), g.measureText("0").width * 1.04 * num.length) : 0, wTc = clock ? monoW(g, timecode(0), sTc) : 0;
  const row = wG + gap + (prefix ? wPre + div : 0) + wWord + (num ? 7 * U * k + wNum : 0) + (clock ? div + wTc : 0);
  const wLab = two ? measure(g, label, { size: sSm, track: 0.22 }) : 0, pw = Math.max(row, wLab) + 40 * U * k;
  const cx = align === "center" ? x : align === "right" ? x - pw / 2 : x + pw / 2, x0 = cx - pw / 2;
  const ry = y + (two ? 8 : 6) * U * k, top = y - 26 * U * k, bot = y + (two ? 42 : 18) * U * k;
  const kin = outQuart(prog(t, t0, 0.5)), kout = inQuart(prog(t, out, 0.32)); if (kout >= 1) return; const open = kin * (1 - kout);
  g.save();
  // soft elliptical wash (reads on bright frames without becoming a box)
  g.save(); g.translate(cx, (top + bot) / 2); g.scale(pw * 0.62, (bot - top) * 0.9); const wsh = g.createRadialGradient(0, 0, 0, 0, 0, 1);
  wsh.addColorStop(0, `rgba(6,9,21,${0.5 * open})`); wsh.addColorStop(0.6, `rgba(6,9,21,${0.32 * open})`); wsh.addColorStop(1, "rgba(6,9,21,0)"); g.fillStyle = wsh; g.fillRect(-1, -1, 2, 2); g.restore();
  // four corner ticks that slide out from the centre
  const hw = (pw / 2) * (0.22 + 0.78 * open), l = 9 * U * k; g.lineCap = "square";
  const corner = (px, py, dx, dy) => { g.beginPath(); g.moveTo(px + dx * l, py); g.lineTo(px, py); g.lineTo(px, py + dy * l); g.stroke(); };
  for (const pass of [0, 1]) { g.strokeStyle = pass ? `rgba(169,177,214,${0.9 * open})` : `rgba(6,9,21,${0.55 * open})`; g.lineWidth = (pass ? 1.3 : 3.6) * U;
    corner(cx - hw, top, 1, 1); corner(cx + hw, top, -1, 1); corner(cx - hw, bot, 1, -1); corner(cx + hw, bot, -1, -1); }
  // the scan reveal: everything left of the scan line is shown
  const sIn = inOutCubic(prog(t, t0 + 0.12, 0.55)), sOut = inCubic(prog(t, out, 0.3)), sx = x0 + pw * sIn * (1 - sOut);
  g.save(); g.beginPath(); g.rect(x0, top - 12 * U, Math.max(0, sx - x0), bot - top + 24 * U); g.clip();
  let xx = cx - row / 2; glyph(g, xx + wG / 2, ry - 9 * U * k, wG, color); xx += wG + gap;
  const vline = (px) => { g.strokeStyle = "rgba(169,177,214,0.6)"; g.lineWidth = 1 * U; g.beginPath(); g.moveTo(px, ry - 24 * U * k); g.lineTo(px, ry + 3 * U * k); g.stroke(); };
  if (prefix) { text(g, prefix, xx, ry, { size: sSm, track: 0.24, color: C.star }); xx += wPre; vline(xx + div / 2); xx += div; }
  if (word) { text(g, word, xx, ry, { size: sSm, track: 0.26, color: C.mist }); xx += wWord + 7 * U * k; }
  if (num) { g.save(); g.shadowColor = "rgba(127,227,255,0.35)"; g.shadowBlur = 8 * U; odometer(g, num, xx, ry, t, t0 + 0.25, { size: sNum, color: C.star }); g.restore(); xx += wNum; }
  if (clock) { vline(xx + div / 2); xx += div; g.save(); g.shadowColor = color; g.shadowBlur = 5 * U; mono(g, timecode(t), xx, ry, { size: sTc, color }); g.restore(); }
  if (two) text(g, label, cx, y + 31 * U * k, { size: sSm, track: 0.22, color: C.mist, align: "center" });
  g.restore();
  const sw = sOut > 0 ? sOut : sIn; if (sw > 0 && sw < 1) { const a = Math.sin(Math.PI * sw); g.strokeStyle = `rgba(127,227,255,${0.9 * a})`; g.shadowColor = color; g.shadowBlur = 10 * U; g.lineWidth = 1.6 * U; g.beginPath(); g.moveTo(sx, top - 4 * U); g.lineTo(sx, bot + 4 * U); g.stroke(); }
  g.restore();
}

/**
 * Kicker: a small label in spaced caps between two dimension-line rules (hairline, an end tick, a small square node in
 * the kicker's colour by the text). Text rises out of its mask; rules extend outward; on exit both retract.
 *   kicker(g, { x, y, t, t0, text: "THE FIX", color: C.marigold, size, out })
 */
export function kicker(g, { x, y, t, t0, text: s, color = C.mist, size, out = Infinity, rule: rl }) {
  if (t < t0) return; const U = g.canvas.height / 960; size = size || 16 * U; rl = rl || 40 * U;
  const half = measure(g, s, { size, track: 0.22 }) / 2 + 13 * U, ry = y - size * 0.34;
  const k = outQuart(prog(t, t0, 0.5)) * (1 - inQuart(prog(t, out, 0.25)));
  if (k > 0) { g.save(); g.lineCap = "butt";
    for (const sg of [-1, 1]) { const a = x + sg * half, b = x + sg * (half + rl * k);
      for (const pass of [0, 1]) { g.strokeStyle = pass ? `rgba(169,177,214,${0.8 * k})` : `rgba(6,9,21,${0.6 * k})`; g.lineWidth = (pass ? 1.2 : 3.4) * U; g.beginPath(); g.moveTo(a, ry); g.lineTo(b, ry); g.moveTo(b, ry - 3.5 * U); g.lineTo(b, ry + 3.5 * U); g.stroke(); }
      g.fillStyle = color; g.globalAlpha = k; g.fillRect(a - 2 * U - sg * 1 * U, ry - 2 * U, 4 * U, 4 * U); g.globalAlpha = 1; }
    g.restore(); }
  headline(g, { x, y, size, lines: [s], t, t0: t0 + 0.08, face: "Mukta", track: 0.22, color, out });
}

// ---------- marks: rings, reticles, glows ----------
/** expanding rings (n of them, staggered) around a point: the "you are here" pulse */
export function ripple(g, x, y, t, { color = "47,143,255", r0, r1, period = 1.6, n = 3, alpha = 0.7, width } = {}) {
  const U = g.canvas.height / 960; r0 = r0 || 10 * U; r1 = r1 || 48 * U;
  g.save(); g.lineWidth = width || 2 * U;
  for (let i = 0; i < n; i++) { const k = ((t / period + i / n) % 1 + 1) % 1, e = outQuart(k); g.strokeStyle = `rgba(${color},${alpha * (1 - k) * (1 - k)})`; g.beginPath(); g.arc(x, y, r0 + (r1 - r0) * e, 0, Math.PI * 2); g.stroke(); }
  g.restore();
}
/** four corner brackets that close in and lock onto a point (a lock-on reticle) */
export function reticle(g, x, y, t, t0, { r, color = C.star, dur = 0.5, out = Infinity } = {}) {
  if (t < t0) return; const U = g.canvas.height / 960; r = r || 26 * U;
  const [k, ko] = env(t, t0, dur, out, 0.25); const rr = r * (1 + 1.4 * (1 - k)), rot = 0.7 * (1 - k), l = r * 0.42;
  g.save(); g.translate(x, y); g.rotate(rot); g.globalAlpha *= clamp01(k * 2) * (1 - ko); g.lineCap = "round";
  for (const pass of [0, 1]) {
    g.strokeStyle = pass ? color : HALO; g.lineWidth = pass ? 2 * U : 4.5 * U;
    for (let q = 0; q < 4; q++) { g.save(); g.rotate((q * Math.PI) / 2); g.beginPath(); g.moveTo(-rr, -rr + l); g.lineTo(-rr, -rr); g.lineTo(-rr + l, -rr); g.stroke(); g.restore(); }
  }
  g.restore();
}
/** a glowing dot (map location) with a white rim */
export function glowDot(g, x, y, { r, color = "#2F8FFF", glow = 1 } = {}) {
  const U = g.canvas.height / 960; r = r || 11 * U;
  g.save(); const gr = g.createRadialGradient(x, y, 0, x, y, r * 4); gr.addColorStop(0, `rgba(47,143,255,${0.55 * glow})`); gr.addColorStop(1, "rgba(47,143,255,0)");
  g.fillStyle = gr; g.fillRect(x - r * 4, y - r * 4, r * 8, r * 8);
  g.fillStyle = color; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); g.strokeStyle = "#fff"; g.lineWidth = 3 * U; g.stroke(); g.restore();
}
/** one shockwave ring and a soft bloom for a hit (the key number landing) */
export function shock(g, x, y, t, t0, { color = "255,181,71", r1, dur = 0.7 } = {}) {
  if (t < t0 || t > t0 + dur) return; const U = g.canvas.height / 960; r1 = r1 || 260 * U; const k = prog(t, t0, dur), e = outQuart(k);
  g.save(); g.globalCompositeOperation = "lighter";
  const gr = g.createRadialGradient(x, y, 0, x, y, r1 * 0.8); gr.addColorStop(0, `rgba(${color},${0.35 * (1 - k)})`); gr.addColorStop(1, `rgba(${color},0)`); g.fillStyle = gr; g.fillRect(x - r1, y - r1, r1 * 2, r1 * 2);
  g.globalCompositeOperation = "source-over"; g.strokeStyle = `rgba(${color},${0.55 * (1 - k) * (1 - k)})`; g.lineWidth = (4 * (1 - k) + 1) * U; g.beginPath(); g.arc(x, y, r1 * (0.15 + 0.85 * e), 0, Math.PI * 2); g.stroke(); g.restore();
}
/** a soft vertical scrim (dark at y0 side) behind type on bright clips; replaces the boxes */
export function scrim(g, y0, y1, a = 0.75) {
  const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, `rgba(6,9,21,${a})`); gr.addColorStop(1, "rgba(6,9,21,0)");
  g.save(); g.fillStyle = gr; g.fillRect(0, Math.min(y0, y1), g.canvas.width, Math.abs(y1 - y0)); g.restore();
}
/** a soft horizontal band (clear at y0 and y1, dark in the middle) behind lower-third type; no hard edge anywhere */
export function band(g, y0, y1, a = 0.72) {
  const gr = g.createLinearGradient(0, y0, 0, y1); gr.addColorStop(0, "rgba(6,9,21,0)"); gr.addColorStop(0.38, `rgba(6,9,21,${a})`); gr.addColorStop(0.68, `rgba(6,9,21,${a})`); gr.addColorStop(1, "rgba(6,9,21,0)");
  g.save(); g.fillStyle = gr; g.fillRect(-g.canvas.width * 0.1, y0, g.canvas.width * 1.2, y1 - y0); g.restore();
}
/** draw an arc on by angle with a bright head (a circle being drawn) */
export function arcOn(g, x, y, r, k, { a0 = -Math.PI / 2, color = "245,240,230", alpha = 0.75, width, head = true } = {}) {
  if (k <= 0) return; const U = g.canvas.height / 960; const a1 = a0 + Math.PI * 2 * clamp01(k);
  g.save(); g.lineCap = "round"; g.strokeStyle = HALO; g.lineWidth = (width || 2.4 * U) + 2.5 * U; g.beginPath(); g.arc(x, y, r, a0, a1); g.stroke();
  g.strokeStyle = `rgba(${color},${alpha})`; g.lineWidth = width || 2.4 * U; g.stroke();
  if (head && k < 1) { const hx = x + Math.cos(a1) * r, hy = y + Math.sin(a1) * r; const gr = g.createRadialGradient(hx, hy, 0, hx, hy, 14 * U); gr.addColorStop(0, `rgba(${color},0.95)`); gr.addColorStop(1, `rgba(${color},0)`); g.fillStyle = gr; g.fillRect(hx - 14 * U, hy - 14 * U, 28 * U, 28 * U); }
  g.restore();
}

// ---------- camera pushes and designed cuts ----------
/**
 * Velocity-matched push for a cut-based edit (hyperframes-animation techniques, "velocity-matched transitions"):
 * the outgoing shot accelerates into a push (ease-in, last 0.3 s), the incoming one lands from a push and settles
 * (ease-out quart, first 0.55 s). Returns a zoom factor for the whole picture (apply to the 2D layer and to the fov).
 * cutIn / cutOut: the transition type at the shot's start / end ("none" or "match" = no push).
 */
export function pushZoom(t, t0, t1, cutIn, cutOut) {
  const amt = (c) => (!c || c === "none" || c === "match" ? 0 : c === "whip" ? 0.03 : 0.07);
  return (1 + amt(cutIn) * (1 - outQuart(prog(t, t0, 0.55)))) * (1 + amt(cutOut) * 0.85 * inQuart(prog(t, t1 - 0.3, 0.3)));
}
/** a fov (degrees) that matches a 2D zoom z about the centre */
export const fovFor = (fov, z) => (2 * Math.atan(Math.tan((fov * Math.PI) / 360) / z) * 180) / Math.PI;

let tmp = null;
/** snapshot the frame so far (3D render + the 2D layer) into a scratch canvas */
function snapshot(kit) {
  const W = kit.w, H = kit.h, g = kit.g; if (!tmp || tmp.width !== W) { tmp = document.createElement("canvas"); tmp.width = W; tmp.height = H; }
  const tg = tmp.getContext("2d"); tg.globalCompositeOperation = "source-over"; tg.globalAlpha = 1;
  if (kit.mode === "flat") { tg.fillStyle = "#000"; tg.fillRect(0, 0, W, H); } else { kit.renderer.render(kit.scene, kit.camera); tg.drawImage(kit.renderer.domElement, 0, 0); }
  tg.drawImage(g.canvas, 0, 0); return tmp;
}
/**
 * Designed cuts. cuts = [{ at, type: "whip" | "zoom" | "rise" | "sweep", dir: 1 | -1 }]. Call once per frame after the
 * shot is drawn and before captions. whip = directional smear + streaks; zoom = radial zoom-through smear + flash;
 * rise = vertical smear (pull up / drop down); sweep = a soft diagonal band of light that crosses the cut.
 * The smear is a real multi-tap blur of the finished picture, so it reads as camera motion, not as an overlay.
 */
export function cutFx(kit, t, cuts, { win = 0.15 } = {}) {
  const g = kit.g, W = kit.w, H = kit.h, U = kit.U;
  for (const c of cuts) {
    if (c.type === "sweep") { // light band from bottom-left to top-right over 0.6 s, peak brightness at the cut
      const k = prog(t, c.at - 0.3, 0.6); if (k <= 0 || k >= 1) continue;
      const p = inOutSine(k), peak = 1 - Math.abs(k - 0.5) * 2;
      g.save(); g.globalCompositeOperation = "lighter"; g.translate(W / 2, H / 2); g.rotate(-0.5);
      const bx = (-1.2 + 2.4 * p) * H * 0.6, bw = 160 * U;
      const gr = g.createLinearGradient(bx - bw, 0, bx + bw, 0); gr.addColorStop(0, "rgba(255,236,200,0)"); gr.addColorStop(0.5, `rgba(255,236,200,${0.42 * peak + 0.08})`); gr.addColorStop(1, "rgba(255,236,200,0)");
      g.fillStyle = gr; g.fillRect(-H, -H, H * 2, H * 2); g.restore();
      g.save(); g.fillStyle = `rgba(255,240,220,${0.16 * peak * peak})`; g.globalCompositeOperation = "lighter"; g.fillRect(0, 0, W, H); g.restore();
      continue;
    }
    const d = Math.abs(t - c.at); if (d >= win) continue;
    const amt = Math.pow(1 - d / win, 1.5), src = snapshot(kit), dir = c.dir || 1;
    g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.globalCompositeOperation = "source-over"; g.clearRect(0, 0, W, H);
    const N = 12; // taps: fewer show as visible steps at 0.16 H of travel
    for (let i = 0; i < N; i++) {
      const f = i / (N - 1) - 0.5; g.globalAlpha = 1 / (i + 1);
      if (c.type === "whip") g.drawImage(src, f * amt * W * 0.22 * dir, 0);
      else if (c.type === "rise") g.drawImage(src, 0, f * amt * H * 0.13 * dir);
      else { const s = 1 + (f + 0.5) * amt * 0.12; g.drawImage(src, (W - W * s) / 2, (H - H * s) / 2, W * s, H * s); }
    }
    g.globalAlpha = 1;
    if (c.type === "whip" || c.type === "rise") { // streaks along the motion
      g.globalCompositeOperation = "lighter"; g.strokeStyle = `rgba(230,236,255,${0.22 * amt})`; g.lineWidth = 2 * U;
      for (let i = 0; i < 22; i++) { const a = ((i * 137.5) % 100) / 100, b = ((i * 61.8) % 100) / 100, len = (120 + 220 * b) * U * amt;
        g.beginPath(); if (c.type === "whip") { const y = a * H, x = b * W; g.moveTo(x - len / 2, y); g.lineTo(x + len / 2, y); } else { const x = a * W, y = b * H; g.moveTo(x, y - len / 2); g.lineTo(x, y + len / 2); } g.stroke(); }
    } else { g.globalCompositeOperation = "lighter"; const gr = g.createRadialGradient(W / 2, H / 2, 0, W / 2, H / 2, H * 0.6); gr.addColorStop(0, `rgba(255,240,220,${0.28 * amt})`); gr.addColorStop(1, "rgba(255,240,220,0)"); g.fillStyle = gr; g.fillRect(0, 0, W, H); }
    g.restore();
  }
}
