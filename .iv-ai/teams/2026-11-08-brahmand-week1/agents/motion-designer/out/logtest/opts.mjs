// LOG readout design options (T9b, 10 Nov). A: telemetry plate, B: orbit dial, C: data rail. Test only; the winner
// moves into templates/brahmand-kit/kit/fx.mjs as tag().
import * as fx from "/templates/brahmand-kit/kit/fx.mjs";
const { C } = fx;
const HALO = "rgba(6,9,21,0.82)";

/** fixed-cell (tabular) text: every glyph centred in a cell of the digit width; ':' '.' ' ' get a narrow cell */
export function mono(g, s, x, y, { size, face = "Mukta", weight = 800, color = C.star, align = "left", halo = true } = {}) {
  fx.font(g, { size, face, weight, track: 0 }); const cw = g.measureText("0").width * 1.02, nw = cw * 0.55;
  const cells = [...s].map((c) => (/[0-9A-Z+\-−]/.test(c) ? cw : nw)); const w = cells.reduce((a, b) => a + b, 0);
  let xx = align === "center" ? x - w / 2 : align === "right" ? x - w : x; g.textAlign = "center"; g.textBaseline = "alphabetic";
  [...s].forEach((c, i) => { const cx = xx + cells[i] / 2; if (halo) { g.lineJoin = "round"; g.strokeStyle = HALO; g.lineWidth = size * 0.2; g.strokeText(c, cx, y); } g.fillStyle = color; g.fillText(c, cx, y); xx += cells[i]; });
  return w;
}
export function monoW(g, s, size, face = "Mukta") { fx.font(g, { size, face, weight: 800, track: 0 }); const cw = g.measureText("0").width * 1.02; return [...s].reduce((a, c) => a + (/[0-9A-Z+\-−]/.test(c) ? cw : cw * 0.55), 0); }
/** odometer: each digit rolls one full turn plus its value, staggered; clip to the digit's cell */
export function odometer(g, s, x, y, t, t0, { size, face = "Anek", color = C.star, stagger = 0.07, dur = 0.7 } = {}) {
  fx.font(g, { size, face, weight: 800, track: 0 }); const cw = g.measureText("0").width * 1.04; const sp = size * 1.08;
  [...s].forEach((c, i) => {
    const cx = x + cw * (i + 0.5); g.save(); g.beginPath(); g.rect(cx - cw, y - size * 0.95, cw * 2, size * 1.25); g.clip();
    if (!/[0-9]/.test(c)) { g.textAlign = "center"; g.fillStyle = color; g.fillText(c, cx, y); g.restore(); return; }
    const d = +c, L = 10 + d, e = fx.outQuart(fx.prog(t, t0 + i * stagger, dur)), pos = e * L; // glyph index under the window
    for (const k of [Math.floor(pos), Math.floor(pos) + 1]) { const gy = y + (k - pos) * sp; if (k > L) continue; g.textAlign = "center"; g.lineJoin = "round"; g.strokeStyle = HALO; g.lineWidth = size * 0.16; g.strokeText(String(k % 10), cx, gy); g.fillStyle = color; g.fillText(String(k % 10), cx, gy); }
    g.restore();
  });
  return cw * s.length;
}
/** IV-AI glyph: a tiny satellite (body, two panels, a dish stalk) in hairlines */
export function glyph(g, x, y, s, color = C.cyan) {
  g.save(); g.translate(x, y); g.strokeStyle = color; g.lineWidth = Math.max(1, s * 0.09); g.lineJoin = "round";
  g.strokeRect(-s * 0.22, -s * 0.22, s * 0.44, s * 0.44); g.strokeRect(-s * 0.62, -s * 0.12, s * 0.3, s * 0.24); g.strokeRect(s * 0.32, -s * 0.12, s * 0.3, s * 0.24);
  g.beginPath(); g.moveTo(0, -s * 0.22); g.lineTo(0, -s * 0.38); g.moveTo(-s * 0.16, -s * 0.44); g.quadraticCurveTo(0, -s * 0.3, s * 0.16, -s * 0.44); g.stroke();
  g.fillStyle = color; g.beginPath(); g.arc(0, 0, s * 0.07, 0, Math.PI * 2); g.fill(); g.restore();
}
const tc = (t) => { const m = Math.floor(t / 60), s = t - m * 60; return `T+${String(m).padStart(2, "0")}:${s.toFixed(1).padStart(4, "0")}`; };
const corner = (g, x, y, dx, dy, l) => { g.beginPath(); g.moveTo(x + dx * l, y); g.lineTo(x, y); g.lineTo(x, y + dy * l); g.stroke(); };

// ---------------- A: telemetry plate ----------------
export function optA(g, { x, y, t, t0, code = "LOG 001", label = "SEASON 1 · TIME", out = Infinity, clock = true }) {
  if (t < t0) return; const U = g.canvas.height / 960; const m = code.match(/^(.*?)(\d+)$/); const word = m ? m[1].trim() : code, num = m ? m[2] : "";
  const sNum = 34 * U, sSm = 15 * U, sTc = 16 * U;
  const wG = 20 * U, wWord = fx.measure(g, word, { size: sSm, track: 0.24 }), wNum = (fx.font(g, { size: sNum, face: "Anek", weight: 800 }), g.measureText("0").width * 1.04 * num.length);
  const wTc = clock ? monoW(g, tc(0), sTc) : 0, wDiv = clock ? 30 * U : 0;
  const row1 = wG + 10 * U + wWord + 8 * U + wNum + wDiv + wTc, wLab = fx.measure(g, label, { size: sSm, track: 0.22 });
  const pw = Math.max(row1, wLab) + 36 * U, x0 = x - pw / 2, top = y - 44 * U, bot = y + 38 * U;
  const kin = fx.outQuart(fx.prog(t, t0, 0.5)), kout = fx.inQuart(fx.prog(t, out, 0.32)); if (kout >= 1) return;
  const open = kin * (1 - kout);
  // the frame: four corner ticks that slide out from the centre (no box)
  g.save(); g.lineCap = "square"; const hw = (pw / 2) * (0.25 + 0.75 * open), l = 9 * U;
  for (const pass of [0, 1]) { g.strokeStyle = pass ? `rgba(169,177,214,${0.85 * open})` : `rgba(6,9,21,${0.6 * open})`; g.lineWidth = pass ? 1.3 * U : 3.5 * U;
    corner(g, x - hw, top, 1, 1, l); corner(g, x + hw, top, -1, 1, l); corner(g, x - hw, bot, 1, -1, l); corner(g, x + hw, bot, -1, -1, l); }
  // a faint plate wash so it reads on bright frames (fades both ways, not a box)
  const wash = g.createLinearGradient(x0, 0, x0 + pw, 0); wash.addColorStop(0, "rgba(6,9,21,0)"); wash.addColorStop(0.2, `rgba(6,9,21,${0.45 * open})`); wash.addColorStop(0.8, `rgba(6,9,21,${0.45 * open})`); wash.addColorStop(1, "rgba(6,9,21,0)");
  g.fillStyle = wash; g.fillRect(x0, top + 2 * U, pw, bot - top - 4 * U); g.restore();
  // the scan: a cyan hairline sweeps left to right and reveals the content behind it; on exit it sweeps back
  const sIn = fx.inOutCubic(fx.prog(t, t0 + 0.12, 0.55)), sOut = fx.inCubic(fx.prog(t, out, 0.3)), sx = x0 + pw * (sIn - sOut * sIn);
  g.save(); g.beginPath(); g.rect(x0, top - 10 * U, Math.max(0, sx - x0), bot - top + 20 * U); g.clip();
  let xx = x - row1 / 2; glyph(g, xx + wG / 2, y - 9 * U, wG, C.cyan); xx += wG + 10 * U;
  fx.text(g, word, xx, y, { size: sSm, track: 0.24, color: C.mist }); xx += wWord + 8 * U;
  g.save(); g.shadowColor = "rgba(127,227,255,0.35)"; g.shadowBlur = 8 * U; odometer(g, num, xx, y, t, t0 + 0.25, { size: sNum, color: C.star }); g.restore(); xx += wNum;
  if (clock) { g.strokeStyle = "rgba(169,177,214,0.6)"; g.lineWidth = 1 * U; g.beginPath(); g.moveTo(xx + wDiv / 2, y - 26 * U); g.lineTo(xx + wDiv / 2, y + 4 * U); g.stroke(); xx += wDiv;
    mono(g, tc(t), xx, y, { size: sTc, color: C.cyan }); }
  fx.text(g, label, x, y + 26 * U, { size: sSm, track: 0.22, color: C.mist, align: "center" });
  g.restore();
  if (sIn > 0 && sIn < 1 || (sOut > 0 && sOut < 1)) { g.save(); const a = Math.sin(Math.PI * (sOut > 0 ? sOut : sIn)); g.strokeStyle = `rgba(127,227,255,${0.9 * a})`; g.shadowColor = C.cyan; g.shadowBlur = 10 * U; g.lineWidth = 1.6 * U; g.beginPath(); g.moveTo(sx, top - 4 * U); g.lineTo(sx, bot + 4 * U); g.stroke(); g.restore(); }
}

// ---------------- B: orbit dial ----------------
export function optB(g, { x, y, t, t0, code = "LOG 001", label = "SEASON 1 · TIME", out = Infinity }) {
  if (t < t0) return; const U = g.canvas.height / 960; const m = code.match(/^(.*?)(\d+)$/); const word = m ? m[1].trim() : code, num = m ? m[2] : "";
  const kin = fx.outQuart(fx.prog(t, t0, 0.7)), kout = fx.inQuart(fx.prog(t, out, 0.3)); if (kout >= 1) return; const a = 1 - kout;
  const cy = y + 24 * U, rx = 150 * U, ry = 40 * U, A0 = Math.PI * 1.08, A1 = Math.PI * 1.92, ae = A0 + (A1 - A0) * kin;
  g.save(); g.globalAlpha *= a; g.lineCap = "round";
  for (const pass of [0, 1]) { g.strokeStyle = pass ? "rgba(169,177,214,0.7)" : HALO; g.lineWidth = pass ? 1.2 * U : 3.5 * U; g.beginPath(); g.ellipse(x, cy, rx, ry, 0, A0, ae); g.stroke(); }
  for (let i = 0; i <= 16; i++) { const an = A0 + (A1 - A0) * (i / 16); if (an > ae) break; const px = x + Math.cos(an) * rx, py = cy + Math.sin(an) * ry, len = (i % 4 ? 3 : 7) * U;
    g.strokeStyle = "rgba(169,177,214,0.7)"; g.lineWidth = 1 * U; g.beginPath(); g.moveTo(px, py); g.lineTo(px, py - len); g.stroke(); }
  const dotA = A0 + (A1 - A0) * (kin * 0.5 + 0.5 * kin * (0.5 + 0.5 * Math.sin((t - t0) * 0.6))), dx = x + Math.cos(dotA) * rx, dy = cy + Math.sin(dotA) * ry;
  if (kin > 0.05) { glyph(g, dx, dy - 2 * U, 16 * U, C.cyan); }
  g.restore();
  g.save(); g.globalAlpha *= a;
  const wWord = fx.measure(g, word, { size: 15 * U, track: 0.3 }); fx.font(g, { size: 44 * U, face: "Anek", weight: 800, stretch: "expanded" }); const wNum = g.measureText("0").width * 1.04 * num.length;
  const tot = wWord + 10 * U + wNum, xl = x - tot / 2;
  fx.headline(g, { x: xl, y: y - 2 * U, size: 15 * U, lines: [word], t, t0: t0 + 0.2, face: "Mukta", track: 0.3, color: C.mist, align: "left" });
  g.save(); g.fontStretch = "expanded"; odometer(g, num, xl + wWord + 10 * U, y + 4 * U, t, t0 + 0.25, { size: 44 * U, color: C.star }); g.restore();
  fx.headline(g, { x, y: y + 36 * U, size: 15 * U, lines: [label], t, t0: t0 + 0.4, face: "Mukta", track: 0.22, color: C.mist });
  g.restore();
}

// ---------------- C: data rail ----------------
export function optC(g, { x, y, t, t0, code = "LOG 001", label = "SEASON 1 · TIME", out = Infinity }) {
  if (t < t0) return; const U = g.canvas.height / 960, W = g.canvas.width; const kin = fx.outQuart(fx.prog(t, t0, 0.6)), kout = fx.inQuart(fx.prog(t, out, 0.3)); if (kout >= 1) return;
  const ry = y + 14 * U, half = (W / 2 - 24 * U) * kin * (1 - kout);
  g.save(); g.lineCap = "butt";
  for (const pass of [0, 1]) { g.strokeStyle = pass ? "rgba(169,177,214,0.65)" : HALO; g.lineWidth = pass ? 1 * U : 3 * U; g.beginPath(); g.moveTo(x - half, ry); g.lineTo(x + half, ry); g.stroke();
    for (let d = 0; d <= half; d += 12 * U) for (const sgn of [-1, 1]) { const big = Math.round(d / (12 * U)) % 5 === 0; g.beginPath(); g.moveTo(x + sgn * d, ry); g.lineTo(x + sgn * d, ry + (big ? 7 : 3) * U); g.stroke(); } }
  // the window bracket and its marker
  const bw = 120 * U * kin; g.strokeStyle = C.cyan; g.lineWidth = 1.6 * U; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(x + s * bw - s * 6 * U, ry - 8 * U); g.lineTo(x + s * bw, ry - 8 * U); g.lineTo(x + s * bw, ry + 8 * U); g.lineTo(x + s * bw - s * 6 * U, ry + 8 * U); g.stroke(); }
  g.fillStyle = C.marigold; g.beginPath(); g.moveTo(x, ry + 4 * U); g.lineTo(x - 5 * U, ry + 12 * U); g.lineTo(x + 5 * U, ry + 12 * U); g.closePath(); g.fill();
  g.restore();
  fx.headline(g, { x: x - 12 * U, y: y, size: 30 * U, lines: [code], t, t0: t0 + 0.2, align: "right", out });
  fx.headline(g, { x: x + 12 * U, y: y - 2 * U, size: 15 * U, lines: [label], t, t0: t0 + 0.3, face: "Mukta", track: 0.22, color: C.mist, align: "left", out });
  if (t > t0 + 0.4) { g.save(); g.globalAlpha *= fx.outQuart(fx.prog(t, t0 + 0.4, 0.3)) * (1 - kout); mono(g, tc(t), x + 12 * U, ry + 26 * U, { size: 15 * U, color: C.cyan }); glyph(g, x - 30 * U, ry + 20 * U, 16 * U); g.restore(); }
}
