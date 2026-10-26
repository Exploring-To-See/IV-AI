// Brahmand style frame: paints the rooftop layers (night city, roof, chai, Tara) as SVG,
// then rasterises each to a 1920x1080 transparent PNG in ../assets/art/ with Playwright.
// Lit, textured 2D: every part gets a base colour, a soft form shadow away from the key light,
// a crisp rim from the sky behind, contact shadows, and baked grain. No outlines (brand v2).
// Run from the repo root:  node productions/brahmand/style-frame/src/paint.mjs
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, "..", "assets", "art");
const SVGOUT = path.join(HERE, "..", "src", "svg");
fs.mkdirSync(OUT, { recursive: true });
fs.mkdirSync(SVGOUT, { recursive: true });
const require = createRequire(path.join(HERE, "..", "..", "brand", "src", "package.json"));
const { chromium } = require("playwright");

const W = 1920, H = 1080;
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
const f1 = (n) => (Math.round(n * 10) / 10).toString();

// ---------- palette (brand tokens + illustration tints, evolved for lit scenes) ----------
const P = {
  night: "#0B1026", abyss: "#060915", marigold: "#FFB547", starlight: "#F5F0E6",
  skin: "#B97A55", skinShade: "#7E4C33", skinLit: "#E3A170",
  hair: "#2E2448", hairShade: "#1B1530", hairRim: "#8C7BD6",
  hoodie: "#2F8F8A", hoodieShade: "#17504F", hoodieLit: "#5BB8A6",
  denim: "#3A4A8C", denimShade: "#222C5A", denimLit: "#5A6BB0",
  scarf: "#FFB547", scarfShade: "#C9782A",
  shoe: "#E9E4DA", shoeShade: "#9A93A8",
  binoc: "#1E2440", binocLit: "#4A5585",
  rimSky: "#9FB4FF", warm: "#FFC46B",
};

// ---------- shading helpers ----------
let uid = 0;
const id = (p) => `${p}${++uid}`;
const defs = [];
function blurFilter(s) { const k = id("b"); defs.push(`<filter id="${k}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${s}"/></filter>`); return k; }
/** a crescent of `color` inside shape d, on the side opposite the offset (dx,dy); blur softens it */
function crescent(d, dx, dy, color, blur = 0, opacity = 1, tf = "") {
  const c = id("c"), m = id("m");
  // the mask shape is grown by a stroke so its blurred edge never leaks along the sides parallel to the offset
  const grow = 2 * blur + 1.2, n = Math.hypot(dx, dy) || 1;
  dx += (dx / n) * grow; dy += (dy / n) * grow;
  const bf = blur ? ` filter="url(#${blurFilter(blur)})"` : "";
  defs.push(`<clipPath id="${c}"><path d="${d}" ${tf ? `transform="${tf}"` : ""}/></clipPath>`);
  defs.push(`<mask id="${m}" maskUnits="userSpaceOnUse" x="-4000" y="-4000" width="8000" height="8000"><rect x="-4000" y="-4000" width="8000" height="8000" fill="#fff"/><g ${tf ? `transform="${tf}"` : ""}><path d="${d}" transform="translate(${f1(dx)} ${f1(dy)})" fill="#000" stroke="#000" stroke-width="${f1(grow * 2)}" stroke-linejoin="round"${bf}/></g></mask>`);
  return `<g clip-path="url(#${c})"><g mask="url(#${m})"><path d="${d}" ${tf ? `transform="${tf}"` : ""} fill="${color}" opacity="${opacity}"/></g></g>`;
}
/** a lit part: base, soft shadow away from key, warm bounce, crisp sky rim */
function part(d, o) {
  const { base, shade, lit, rim = P.rimSky, key = [-1, -0.6], rimDir = [1, -0.8], shadowW = 26, rimW = 4, rimOp = 0.85, litOp = 0.55, tf = "" } = o;
  const kn = Math.hypot(...key), rn = Math.hypot(...rimDir);
  const kx = key[0] / kn, ky = key[1] / kn, rx = rimDir[0] / rn, ry = rimDir[1] / rn;
  let s = `<path d="${d}" fill="${base}" ${tf ? `transform="${tf}"` : ""}/>`;
  s += crescent(d, kx * shadowW, ky * shadowW, shade, shadowW * 0.45, 0.9, tf); // side away from the key light
  if (lit) s += crescent(d, -kx * shadowW * 0.6, -ky * shadowW * 0.6, lit, shadowW * 0.3, litOp, tf); // side facing it
  if (rim) s += crescent(d, -rx * rimW, -ry * rimW, rim, 0.6, rimOp, tf); // crisp rim from the sky
  return s;
}
function grainFilter(seed, amount = 0.09, freq = 0.9) {
  const k = id("g");
  defs.push(`<filter id="${k}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="2" seed="${seed}" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 ${amount * 4} -${amount * 2}" result="g"/><feComposite in="g" in2="SourceAlpha" operator="in" result="gm"/><feBlend in="SourceGraphic" in2="gm" mode="overlay"/></filter>`);
  return k;
}
function svgDoc(body) {
  const s = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${defs.join("")}</defs>${body}</svg>`;
  defs.length = 0;
  return s;
}

// ---------- sky glow (light pollution over the city) ----------
function skyGlow() {
  return svgDoc(`
    <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#141a46" stop-opacity="0"/>
      <stop offset="0.38" stop-color="#1b2156" stop-opacity="0.22"/>
      <stop offset="0.62" stop-color="#3a2f6a" stop-opacity="0.45"/>
      <stop offset="0.76" stop-color="#9a5a6a" stop-opacity="0.55"/>
      <stop offset="0.84" stop-color="#e08a62" stop-opacity="0.62"/>
      <stop offset="1" stop-color="#f0a070" stop-opacity="0.7"/>
    </linearGradient>
    <rect width="${W}" height="${H}" fill="url(#sg)"/>
    <radialGradient id="sgh" cx="0.62" cy="0.78" r="0.6"><stop offset="0" stop-color="#ffb070" stop-opacity="0.32"/><stop offset="1" stop-color="#ffb070" stop-opacity="0"/></radialGradient>
    <rect width="${W}" height="${H}" fill="url(#sgh)"/>`);
}

// ---------- far city (hazy, blurred: depth of field) ----------
function cityFar() {
  const r = rng(11);
  let towers = "", wins = "";
  const HZ = 805;
  let x = -20;
  while (x < W + 20) {
    const w = 26 + r() * 70;
    const cluster = Math.exp(-Math.pow((x - 1250) / 260, 2)) * 1.0 + Math.exp(-Math.pow((x - 420) / 200, 2)) * 0.55;
    const h = 40 + r() * 70 + cluster * (120 + r() * 120);
    const top = HZ - h;
    const tone = 0.5 + r() * 0.5;
    towers += `<rect x="${f1(x)}" y="${f1(top)}" width="${f1(w + 1)}" height="${f1(H - top)}" fill="url(#farG)" opacity="${f1(0.75 + tone * 0.25)}"/>`;
    if (h > 190 && r() < 0.5) towers += `<rect x="${f1(x + w / 2 - 1.5)}" y="${f1(top - 26)}" width="3" height="26" fill="#3a3a70"/>`;
    for (let wy = top + 8; wy < HZ + 60; wy += 9) for (let wx = x + 4; wx < x + w - 5; wx += 7) {
      if (r() < 0.16) wins += `<rect x="${f1(wx)}" y="${f1(wy)}" width="3.2" height="4" fill="${r() < 0.8 ? "#ffd58a" : "#bfe0ff"}" opacity="${f1(0.35 + r() * 0.5)}"/>`;
    }
    x += w + (r() < 0.25 ? r() * 18 : -2);
  }
  // two construction cranes, a city that is still being built
  const crane = (cx, base, h, arm, flip) => {
    const s = flip ? -1 : 1;
    let g = `<g stroke="#2c2f63" stroke-width="5" fill="none">`;
    g += `<path d="M${cx} ${base} V${base - h}"/><path d="M${cx - s * arm * 0.28} ${base - h + 6} H${cx + s * arm}"/>`;
    g += `<path d="M${cx} ${base - h - 30} L${cx + s * arm * 0.6} ${base - h + 4} M${cx} ${base - h - 30} L${cx - s * arm * 0.26} ${base - h + 4}"/>`;
    g += `<path d="M${cx + s * arm * 0.7} ${base - h + 6} V${base - h + 70}" stroke-width="2"/></g>`;
    return g;
  };
  const blur = blurFilter(2.4);
  return svgDoc(`
    <linearGradient id="farG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#262a5c"/><stop offset="0.55" stop-color="#3a3168"/><stop offset="1" stop-color="#4a3466"/></linearGradient>
    <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f09a70" stop-opacity="0"/><stop offset="1" stop-color="#f09a70" stop-opacity="0.38"/></linearGradient>
    <g filter="url(#${blur})">${towers}${crane(980, 760, 250, 190, false)}${crane(1580, 770, 205, 150, true)}${wins}
      <rect x="0" y="600" width="${W}" height="${H - 600}" fill="url(#haze)"/></g>`);
}

// ---------- mid city: apartment blocks, lit windows, rooftop tanks, trees ----------
function cityMid() {
  const r = rng(23);
  let g = "";
  const blocks = [];
  let x = -40;
  while (x < W + 40) {
    const w = 150 + r() * 170;
    const top = 650 + r() * 120;
    blocks.push([x, w, top]);
    x += w + 10 + r() * 40;
  }
  for (const [bx, bw, top] of blocks) {
    const d = `M${f1(bx)} ${f1(top)} H${f1(bx + bw)} V${H} H${f1(bx)} Z`;
    g += `<path d="${d}" fill="url(#midG)"/>`;
    g += `<rect x="${f1(bx)}" y="${f1(top)}" width="${f1(bw)}" height="3" fill="#6f78c8" opacity="0.55"/>`; // sky rim on the parapet
    // windows in a grid, some lit warm, some TV-blue, most dark
    const cols = Math.floor((bw - 24) / 30), rows = Math.floor((H - top - 30) / 38);
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
      const wx = bx + 14 + i * 30, wy = top + 22 + j * 38;
      const k = r();
      if (k < 0.2) g += `<rect x="${f1(wx)}" y="${f1(wy)}" width="17" height="20" rx="1.5" fill="#ffc978" opacity="${f1(0.55 + r() * 0.4)}"/><rect x="${f1(wx - 3)}" y="${f1(wy - 3)}" width="23" height="26" fill="#ffb15c" opacity="0.12"/>`;
      else if (k < 0.26) g += `<rect x="${f1(wx)}" y="${f1(wy)}" width="17" height="20" rx="1.5" fill="#8fc4ff" opacity="${f1(0.4 + r() * 0.3)}"/>`;
      else g += `<rect x="${f1(wx)}" y="${f1(wy)}" width="17" height="20" rx="1.5" fill="#0d1030" opacity="0.6"/>`;
      if (j % 2 === 1 && r() < 0.3) g += `<rect x="${f1(wx - 4)}" y="${f1(wy + 20)}" width="25" height="4" fill="#2a2e5e"/>`; // balcony ledge
    }
    // a black water tank on many roofs (the Indian skyline's signature)
    if (r() < 0.75) {
      const tx = bx + 20 + r() * (bw - 80), tw = 34 + r() * 16, th = 30 + r() * 10;
      g += `<rect x="${f1(tx)}" y="${f1(top - th)}" width="${f1(tw)}" height="${f1(th)}" rx="6" fill="#10132e"/><rect x="${f1(tx + 3)}" y="${f1(top - th)}" width="${f1(tw - 6)}" height="2.5" fill="#6f78c8" opacity="0.6"/>`;
    }
    if (r() < 0.35) g += `<path d="M${f1(bx + bw * 0.7)} ${f1(top)} v-46 m-12 0 h24" stroke="#1a1d40" stroke-width="3" fill="none"/>`; // antenna
  }
  // trees between blocks: dark canopies
  let trees = "";
  for (let i = 0; i < 9; i++) {
    const tx = r() * W, ty = 830 + r() * 60, tr = 50 + r() * 50;
    trees += `<g fill="#0b0e26"><circle cx="${f1(tx)}" cy="${f1(ty)}" r="${f1(tr)}"/><circle cx="${f1(tx + tr * 0.7)}" cy="${f1(ty + 12)}" r="${f1(tr * 0.75)}"/><circle cx="${f1(tx - tr * 0.6)}" cy="${f1(ty + 16)}" r="${f1(tr * 0.7)}"/></g>`;
  }
  const blur = blurFilter(1.3);
  return svgDoc(`
    <linearGradient id="midG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1a1e48"/><stop offset="0.6" stop-color="#14173a"/><stop offset="1" stop-color="#0e1030"/></linearGradient>
    <linearGradient id="mh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e0906a" stop-opacity="0"/><stop offset="1" stop-color="#e0906a" stop-opacity="0.16"/></linearGradient>
    <g filter="url(#${blur})">${g}${trees}<rect x="0" y="640" width="${W}" height="${H - 640}" fill="url(#mh)"/></g>`);
}

// ---------- the string lights path (shared with the composition for the bulb glows) ----------
export const LIGHTS = (() => {
  const a = [262, 486], b = [1852, 352], sag = 150, n = 15;
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    pts.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t + sag * 4 * t * (1 - t)]);
  }
  return { a, b, sag, pts: pts.slice(1, -1) };
})();

// ---------- the roof: parapet, water tank, pole, wire, bulbs, chai ----------
function roof() {
  const r = rng(31);
  const grain = grainFilter(4, 0.12, 0.75);
  let s = "";
  // parapet wall + ledge
  const ledgeY = 902;
  s += `<rect x="0" y="${ledgeY + 18}" width="${W}" height="${H - ledgeY}" fill="url(#wallG)"/>`;
  s += `<rect x="0" y="${ledgeY}" width="${W}" height="22" fill="url(#ledgeG)"/>`;
  s += `<rect x="0" y="${ledgeY}" width="${W}" height="3" fill="#c7a0a0" opacity="0.55"/>`;
  s += `<rect x="0" y="${ledgeY + 20}" width="${W}" height="10" fill="#140f1f" opacity="0.55"/>`;
  // warm pools of light from the bulbs on the wall
  for (const [x] of LIGHTS.pts) s += `<ellipse cx="${f1(x)}" cy="${ledgeY + 90}" rx="150" ry="110" fill="url(#pool)"/>`;
  // stains and chips
  for (let i = 0; i < 40; i++) { const x = r() * W, y = ledgeY + 34 + r() * 150; s += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(8 + r() * 30)}" ry="${f1(3 + r() * 10)}" fill="#1a1222" opacity="${f1(0.06 + r() * 0.1)}"/>`; }
  
  // pole on the right (holds the far end of the wire)
  s += part(`M1844 330 h14 V${H} h-14 Z`, { base: "#3a3040", shade: "#1a1420", lit: "#8a6a5a", key: [-1, 0.2], rimDir: [1, -0.3], shadowW: 8, rimW: 2.5 });

  // the black water tank (Sintex-style), close to camera on the left
  const tx = -40, tw = 330, ttop = 458;
  const tank = `M${tx} ${ttop + 30} Q${tx} ${ttop} ${tx + 30} ${ttop - 4} H${tx + tw - 30} Q${tx + tw} ${ttop} ${tx + tw} ${ttop + 30} V${H} H${tx} Z`;
  s += part(tank, { base: "#1b1a26", shade: "#0b0a12", lit: "#6a4a3a", key: [1, -0.15], rimDir: [-0.6, -1], shadowW: 120, rimW: 4, rimOp: 0.7, litOp: 0.75 });
  for (let i = 0; i < 9; i++) { // ribs
    const y = ttop + 60 + i * 58;
    s += `<path d="M${tx} ${y} Q${tx + tw / 2} ${y + 12} ${tx + tw} ${y}" stroke="#0a0910" stroke-width="7" fill="none" opacity="0.8"/>`;
    s += `<path d="M${tx} ${y - 5} Q${tx + tw / 2} ${y + 7} ${tx + tw} ${y - 5}" stroke="#7a5a48" stroke-width="2" fill="none" opacity="0.35"/>`;
  }
  s += `<rect x="${tx + tw - 70}" y="${ttop + 10}" width="28" height="${H - ttop}" fill="url(#sheen)" opacity="0.5"/>`; // warm specular sheen
  s += `<ellipse cx="${tx + tw / 2}" cy="${ttop - 2}" rx="${tw / 2 - 24}" ry="16" fill="#2a2836"/><ellipse cx="${tx + tw / 2}" cy="${ttop - 6}" rx="62" ry="10" fill="#14131c"/><ellipse cx="${tx + tw / 2}" cy="${ttop - 9}" rx="62" ry="7" fill="#3b3a4e"/>`;
  s += `<path d="M${tx + tw / 2 - 150} ${ttop - 4} Q${tx + tw / 2} ${ttop - 20} ${tx + tw / 2 + 150} ${ttop - 4}" stroke="${P.rimSky}" stroke-width="2.5" fill="none" opacity="0.6"/>`;
  // an overflow pipe
  s += `<path d="M${tx + tw - 10} ${ttop + 70} h40 v420" stroke="#2a2830" stroke-width="12" fill="none"/><path d="M${tx + tw - 10} ${ttop + 66} h44" stroke="#8a6a5a" stroke-width="2" fill="none" opacity="0.6"/>`;

  // the wire + bulbs (the glow is added live in the composition)
  const { a, b, sag } = LIGHTS;
  s += `<path d="M${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2 + sag * 2} ${b[0]} ${b[1]}" stroke="#0d0b14" stroke-width="3" fill="none"/>`;
  s += `<path d="M${b[0]} ${b[1]} Q1890 420 1930 400" stroke="#0d0b14" stroke-width="3" fill="none"/>`;
  for (const [x, y] of LIGHTS.pts) {
    s += `<path d="M${f1(x)} ${f1(y)} v10" stroke="#0d0b14" stroke-width="3"/><rect x="${f1(x - 4)}" y="${f1(y + 8)}" width="8" height="7" fill="#2a2430"/>`;
    s += `<ellipse cx="${f1(x)}" cy="${f1(y + 23)}" rx="8" ry="10" fill="#ffe2a6"/><ellipse cx="${f1(x - 2)}" cy="${f1(y + 20)}" rx="3" ry="4" fill="#fffaf0"/>`;
  }

  // chai: a cutting-chai glass on the ledge, lit from the bulbs
  const cx = 1150, cy = ledgeY + 1;
  s += `<ellipse cx="${cx}" cy="${cy + 2}" rx="30" ry="5" fill="#0c0810" opacity="0.6"/>`;
  const glass = `M${cx - 21} ${cy - 54} L${cx + 21} ${cy - 54} L${cx + 15} ${cy} L${cx - 15} ${cy} Z`;
  const tea = `M${cx - 19.5} ${cy - 42} L${cx + 19.5} ${cy - 42} L${cx + 15} ${cy - 2} L${cx - 15} ${cy - 2} Z`;
  s += `<path d="${glass}" fill="#d8e6f0" opacity="0.22"/>`;
  s += `<path d="${tea}" fill="url(#teaG)"/>`;
  s += `<ellipse cx="${cx}" cy="${cy - 42}" rx="19.5" ry="3.5" fill="#e8b98a"/>`;
  for (let i = -3; i <= 3; i++) s += `<path d="M${cx + i * 6} ${cy - 53} L${cx + i * 4.4} ${cy - 1}" stroke="#ffffff" stroke-width="1.6" opacity="0.18"/>`;
  s += `<path d="M${cx - 17} ${cy - 50} L${cx - 12.5} ${cy - 4}" stroke="#ffffff" stroke-width="3" opacity="0.55"/>`;
  s += `<path d="M${cx + 16} ${cy - 50} L${cx + 12} ${cy - 6}" stroke="${P.rimSky}" stroke-width="2" opacity="0.6"/>`;
  s += `<ellipse cx="${cx}" cy="${cy - 54}" rx="21" ry="3.5" fill="none" stroke="#ffffff" stroke-width="1.4" opacity="0.45"/>`;

  return svgDoc(`
    <linearGradient id="wallG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a3646"/><stop offset="1" stop-color="#1c1426"/></linearGradient>
    <linearGradient id="ledgeG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a6466"/><stop offset="1" stop-color="#4a3442"/></linearGradient>
    <radialGradient id="pool"><stop offset="0" stop-color="#ffb35c" stop-opacity="0.35"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient>
    <linearGradient id="sheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffb877" stop-opacity="0"/><stop offset="0.5" stop-color="#ffb877" stop-opacity="0.8"/><stop offset="1" stop-color="#ffb877" stop-opacity="0"/></linearGradient>
    <linearGradient id="teaG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#7a3a14"/><stop offset="0.45" stop-color="#c8762e"/><stop offset="1" stop-color="#5a2a10"/></linearGradient>
    <g filter="url(#${grain})">${s}</g>`);
}

// ---------- Tara: seated on the ledge, knees up, binoculars raised to the sky ----------
// Built from joints: capsules for limbs, smooth blobs for torso and hair, so proportions stay sane.
// Local frame: origin at the seat on the ledge; she faces left (-x); y up is negative.
function capsule([x1, y1], [x2, y2], r1, r2) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const pts = [];
  const N = 10;
  for (let i = 0; i <= N; i++) { const a = -Math.PI / 2 + (Math.PI * i) / N; const c = Math.cos(a), s = Math.sin(a); pts.push([x2 + (ux * c + nx * s) * r2, y2 + (uy * c + ny * s) * r2]); }
  for (let i = 0; i <= N; i++) { const a = Math.PI / 2 + (Math.PI * i) / N; const c = Math.cos(a), s = Math.sin(a); pts.push([x1 + (ux * c + nx * s) * r1, y1 + (uy * c + ny * s) * r1]); }
  return "M" + pts.map((p) => p.map(f1).join(" ")).join(" L") + " Z";
}
function smooth(pts, k = 1) { // closed Catmull-Rom through the points
  const n = pts.length; let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + ((p2[0] - p0[0]) / 6) * k, p1[1] + ((p2[1] - p0[1]) / 6) * k];
    const c2 = [p2[0] - ((p3[0] - p1[0]) / 6) * k, p2[1] - ((p3[1] - p1[1]) / 6) * k];
    d += ` C${f1(c1[0])} ${f1(c1[1])} ${f1(c2[0])} ${f1(c2[1])} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d + " Z";
}
function tara() {
  const KEY = [-1, -0.5]; // warm key from the string lights, front-left and above
  const RIM = [1, -1]; // cool sky rim from behind-above
  const L = (d, base, shade, lit, extra = {}) => part(d, { base, shade, lit, key: KEY, rimDir: RIM, ...extra });
  const HK = [-1, 0.16], HR = [0.15, -1]; // the same lights, seen from inside the tilted head
  const H = (d, base, shade, lit, extra = {}) => part(d, { base, shade, lit, key: HK, rimDir: HR, ...extra });
  let s = "";
  s += `<ellipse cx="-70" cy="1" rx="200" ry="10" fill="#0c0810" opacity="0.6"/>`; // contact shadow

  // far leg (her right), in shadow
  s += L(capsule([0, -60], [-104, -178], 36, 30), P.denimShade, "#121735", P.denim, { shadowW: 26, rimOp: 0.55, litOp: 0.35 });
  s += L(capsule([-104, -178], [-128, -30], 28, 20), P.denimShade, "#121735", P.denim, { shadowW: 22, rimOp: 0.55, litOp: 0.35 });
  s += L(smooth([[-188, -3], [-184, -24], [-150, -36], [-112, -30], [-104, -12], [-112, -2]]), P.shoeShade, "#4f4960", "#c9c3d0", { shadowW: 10, rimW: 2.5 });

  // torso: the teal hoodie, leaning back a little
  const torso = smooth([[-28, -10], [-44, -92], [-48, -170], [-30, -226], [10, -250], [56, -248], [84, -214], [92, -140], [84, -60], [64, -12], [20, -2]]);
  s += L(torso, P.hoodie, P.hoodieShade, P.hoodieLit, { shadowW: 70, rimW: 5 });
  s += `<path d="M-40 -150 C-20 -140 10 -142 30 -150" stroke="${P.hoodieShade}" stroke-width="3" fill="none" opacity="0.5"/>`;
  s += `<path d="M-38 -70 C-10 -60 30 -62 70 -72" stroke="${P.hoodieShade}" stroke-width="5" fill="none" opacity="0.55"/>`; // hem band
  s += `<path d="M-44 -100 C-26 -96 -6 -98 6 -104 L8 -150" stroke="${P.hoodieShade}" stroke-width="3" fill="none" opacity="0.5"/>`; // pocket
  // hood bunched behind the neck
  s += L(smooth([[30, -262], [62, -276], [92, -258], [96, -224], [74, -208], [44, -222]]), P.hoodie, P.hoodieShade, P.hoodieLit, { shadowW: 22, rimW: 4 });
  s += `<path d="M44 -248 C60 -258 78 -252 84 -232" stroke="${P.hoodieShade}" stroke-width="4" fill="none" opacity="0.7"/>`;

  // near leg (her left): thigh up to the knee, shin down to the foot on the ledge
  s += L(capsule([16, -48], [-124, -156], 42, 33), P.denim, P.denimShade, P.denimLit, { shadowW: 34, rimW: 4.5 });
  s += L(capsule([-124, -156], [-162, -30], 31, 22), P.denim, P.denimShade, P.denimLit, { shadowW: 28, rimW: 4.5 });
  s += `<path d="M-150 -176 C-140 -160 -128 -150 -112 -148" stroke="${P.denimShade}" stroke-width="3" fill="none" opacity="0.7"/>`; // knee fold
  s += `<path d="M-150 -60 C-160 -56 -172 -56 -182 -60" stroke="${P.denimShade}" stroke-width="3" fill="none" opacity="0.6"/>`; // hem
  s += L(smooth([[-236, -3], [-232, -26], [-196, -38], [-150, -34], [-140, -14], [-146, -2]]), P.shoe, P.shoeShade, "#ffffff", { shadowW: 12, rimW: 3 });
  s += `<path d="M-238 -3 H-144" stroke="#b9b2c4" stroke-width="6" stroke-linecap="round"/>`;
  s += `<path d="M-210 -30 l10 -6 m-2 10 l10 -6" stroke="${P.shoeShade}" stroke-width="2.5"/>`; // laces

  // scarf end trailing behind in the breeze
  s += L(smooth([[30, -250], [80, -252], [126, -236], [150, -214], [142, -206], [112, -220], [70, -232], [34, -234]]), P.scarf, P.scarfShade, "#FFE0A0", { shadowW: 10, rimW: 3 });
  s += `<path d="M146 -212 l10 4 M142 -206 l8 7 M136 -204 l5 9" stroke="${P.scarfShade}" stroke-width="2.5"/>`;
  // neck
  s += L(capsule([16, -236], [20, -268], 17, 16), P.skin, P.skinShade, P.skinLit, { shadowW: 14, rimW: 3 });

  // far arm: forearm up behind the binoculars (in shadow)
  s += L(capsule([-40, -262], [-58, -394], 19, 15), P.hoodieShade, "#0e3434", P.hoodie, { shadowW: 14, rimW: 3, rimOp: 0.6, litOp: 0.4 });

  // head, tilted back 36 degrees about the neck, face up-left
  s += `<g transform="translate(18 -262) rotate(36) translate(-12 -54)">`;
  const head = "M30 50 C52 34 64 6 60 -20 C56 -50 30 -66 0 -66 C-30 -66 -52 -48 -56 -22 C-57 -14 -58 -8 -60 -4 C-64 2 -72 10 -72 16 C-70 20 -64 21 -60 22 C-62 27 -60 31 -57 33 C-60 36 -59 40 -55 43 C-54 50 -50 56 -42 58 C-26 62 -6 60 6 56 C14 54 22 52 30 50 Z";
  s += H(head, P.skin, P.skinShade, P.skinLit, { shadowW: 30, rimW: 3, litOp: 0.6 });
  s += `<ellipse cx="-36" cy="24" rx="12" ry="7" fill="#e07f68" opacity="0.32"/>`; // cheek warmth
  s += `<path d="M-57 38 C-53 40 -49 40 -46 37" stroke="#6e3328" stroke-width="2.4" fill="none" stroke-linecap="round"/>`; // a small open smile
  s += `<path d="M-63 18 c2 1 4 1 5 0" stroke="${P.skinShade}" stroke-width="2" fill="none"/>`; // nostril
  // the bun first (it sits behind the hair mass)
  s += H(smooth([[10, -74], [16, -98], [36, -106], [58, -96], [62, -74], [46, -58], [22, -60]]), P.hair, P.hairShade, "#4a3d72", { shadowW: 16, rimW: 4, rim: P.hairRim, rimOp: 0.95 });
  // bob hair with a side fringe
  const hair = "M-56 -26 C-52 -58 -22 -78 10 -76 C46 -74 72 -42 70 0 C68 30 58 56 42 72 C32 64 26 52 22 40 C18 24 12 10 2 2 C-8 -6 -20 -16 -30 -20 C-40 -22 -50 -20 -56 -26 Z";
  s += H(hair, P.hair, P.hairShade, "#4a3d72", { shadowW: 24, rimW: 4.5, rim: P.hairRim, rimOp: 0.95 });
  s += `<path d="M-44 -46 C-20 -66 20 -68 52 -44" stroke="#5B4A8C" stroke-width="3" fill="none" opacity="0.75"/>`;
  s += `<path d="M-30 -30 C-10 -50 26 -54 50 -30" stroke="#5B4A8C" stroke-width="2" fill="none" opacity="0.5"/>`;
  s += `<path d="M18 -74 C28 -82 42 -82 52 -73" stroke="${P.marigold}" stroke-width="10" fill="none" stroke-linecap="round"/>`; // scrunchie
  s += `<path d="M22 -78 C31 -84 41 -84 49 -78" stroke="#fff0c8" stroke-width="2" fill="none" opacity="0.6"/>`;
  // ear + star stud
  s += `<ellipse cx="8" cy="14" rx="8" ry="12" fill="${P.skinShade}"/><ellipse cx="6" cy="13" rx="4.5" ry="8" fill="${P.skin}"/>`;
  s += `<path d="M8 30 l2 4.2 4.6 .6 -3.4 3.1 .9 4.6 -4.1 -2.3 -4.1 2.3 .9 -4.6 -3.4 -3.1 4.6 -.6 z" fill="${P.marigold}"/>`;
  // eyebrow, raised (she is looking hard)
  s += `<path d="M-52 -26 C-46 -32 -38 -33 -30 -30" stroke="#22192f" stroke-width="4.5" fill="none" stroke-linecap="round"/>`;
  // binoculars at her eyes, along the gaze
  const bino = "M-46 -20 H-146 C-152 -20 -156 -16 -156 -10 V12 C-156 18 -152 22 -146 22 H-46 C-40 22 -38 18 -38 12 V-12 C-38 -18 -40 -20 -46 -20 Z";
  s += H(bino, P.binoc, "#0b0e20", P.binocLit, { shadowW: 16, rimW: 3, rimOp: 0.9 });
  s += `<rect x="-168" y="-26" width="20" height="54" rx="6" fill="#2a3158"/><rect x="-168" y="-26" width="20" height="4" fill="${P.rimSky}" opacity="0.7"/>`;
  s += `<ellipse cx="-169" cy="1" rx="4" ry="23" fill="#6fc2ff" opacity="0.7"/>`; // lens glint
  s += `<rect x="-104" y="-24" width="18" height="50" rx="3" fill="#121630"/><rect x="-104" y="-24" width="18" height="3" fill="${P.rimSky}" opacity="0.5"/>`;
  s += `<rect x="-60" y="-22" width="10" height="46" rx="3" fill="#121630"/>`;
  // far hand's fingers over the top of the binoculars
  s += H(smooth([[-132, -18], [-126, -32], [-108, -36], [-94, -28], [-96, -18]]), P.skinShade, "#5a3422", P.skin, { shadowW: 8, rimW: 2.5, litOp: 0.4 });
  s += `</g>`;

  // scarf wrap and the end hanging down her front
  s += L(smooth([[-26, -262], [10, -276], [48, -268], [56, -250], [30, -238], [-6, -236], [-30, -244]]), P.scarf, P.scarfShade, "#FFE0A0", { shadowW: 14, rimW: 3 });
  s += L(smooth([[-30, -250], [-14, -248], [-18, -200], [-24, -158], [-40, -156], [-40, -200]]), P.scarf, P.scarfShade, "#FFE0A0", { shadowW: 10, rimW: 3 });
  s += `<path d="M-40 -158 l-2 12 M-33 -157 l0 13 M-26 -158 l2 12" stroke="${P.scarfShade}" stroke-width="2.5"/>`;

  // near arm: upper arm forward to the elbow, forearm up to the binoculars, hand on the barrel
  s += L(capsule([18, -224], [-100, -250], 31, 25), P.hoodie, P.hoodieShade, P.hoodieLit, { shadowW: 26, rimW: 4 });
  s += L(capsule([-100, -250], [-68, -350], 25, 20), P.hoodie, P.hoodieShade, P.hoodieLit, { shadowW: 22, rimW: 4 });
  s += `<path d="M-86 -338 L-50 -350" stroke="${P.hoodieShade}" stroke-width="7" stroke-linecap="round" opacity="0.8"/>`; // cuff
  s += L(smooth([[-88, -350], [-90, -372], [-76, -386], [-54, -388], [-44, -372], [-52, -352]]), P.skin, P.skinShade, P.skinLit, { shadowW: 10, rimW: 2.5 });
  for (const [a, b] of [[-82, -366], [-74, -372], [-64, -376]]) s += `<path d="M${a} ${b} c4 -8 12 -12 18 -10" stroke="${P.skinShade}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M-90 -362 C-92 -372 -88 -380 -80 -384" stroke="${P.skinLit}" stroke-width="2" fill="none" opacity="0.7"/>`; // thumb highlight
  // binocular strap down to her chest
  s += `<path d="M-74 -392 C-60 -330 -30 -280 -8 -262" stroke="#151a33" stroke-width="4" fill="none"/>`;

  const grain = grainFilter(9, 0.1, 1.1);
  return svgDoc(`<g filter="url(#${grain})"><g transform="translate(1450 902) scale(1.12)">${s}</g></g>`);
}

// ---------- grain tile for the live overlay ----------
function grainTile() {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="3"/><feColorMatrix type="saturate" values="0"/></filter><rect width="512" height="512" filter="url(#n)"/></svg>`;
}

const LAYERS = { "sky-glow": skyGlow, "city-far": cityFar, "city-mid": cityMid, roof, tara };
const only = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H } });
for (const [name, fn] of Object.entries(LAYERS)) {
  if (only.length && !only.includes(name)) continue;
  const svg = fn();
  fs.writeFileSync(path.join(SVGOUT, `${name}.svg`), svg);
  await page.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
  await page.screenshot({ path: path.join(OUT, `${name}.png`), omitBackground: true, clip: { x: 0, y: 0, width: W, height: H } });
  console.log("painted", name);
}
if (!only.length || only.includes("grain")) {
  const gp = await browser.newPage({ viewport: { width: 512, height: 512 } });
  await gp.setContent(`<html><body style="margin:0">${grainTile()}</body></html>`);
  await gp.screenshot({ path: path.join(OUT, "grain.png") });
  console.log("painted grain");
}
fs.writeFileSync(path.join(OUT, "lights.json"), JSON.stringify(LIGHTS.pts.map(([x, y]) => [Math.round(x), Math.round(y + 23)])));
await browser.close();
