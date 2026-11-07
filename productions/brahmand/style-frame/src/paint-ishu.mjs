// Ishu, painted like Tara in the style frame (Ishan, 7 Nov 2026: "the first video was the best... continue with that
// style", with Ishu in Tara's place). Same rig and lighting code as paint.mjs (capsule limbs, smooth blobs, a lit part =
// base + form shadow away from the warm key + warm lit side + crisp cool sky rim, baked grain, no outlines).
// Ishu from the approved hero render: about 30, swept dark quiff, stubble, green floral half-sleeve shirt, silver
// chain, kada, watch, black trousers, white sneakers. Seated on the ledge, knees up, facing left (towards the sky).
// Writes ../assets/art/ishu/<pose>.png (transparent, 760 x 860) and the SVGs to ../src/svg/ishu-<pose>.svg.
// Run from the repo root:  node productions/brahmand/style-frame/src/paint-ishu.mjs [pose ...]
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(HERE, "..", "assets", "art", "ishu");
const SVGOUT = path.join(HERE, "..", "src", "svg");
fs.mkdirSync(OUT, { recursive: true });
const require = createRequire(path.join(HERE, "..", "..", "brand", "src", "package.json"));
const { chromium } = require("playwright");
const W = 760, H = 860;
const f1 = (n) => (Math.round(n * 10) / 10).toString();

const P = {
  marigold: "#FFB547", rimSky: "#9FB4FF",
  skin: "#A86B49", skinShade: "#6A3E27", skinLit: "#D99460",
  hair: "#1B1616", hairShade: "#0A0808", hairLit: "#3A2E2C", hairRim: "#8C93D6",
  shirt: "#2F7A4A", shirtShade: "#163F27", shirtLit: "#5FAE70", dot: "#E8DFC6",
  pant: "#23242F", pantShade: "#111219", pantLit: "#41445A",
  shoe: "#ECE7DE", shoeShade: "#9A93A8", phone: "#15182A", screen: "#7FD3FF",
};

// ---------- shading helpers (as in paint.mjs) ----------
let uid = 0;
const id = (p) => `${p}${++uid}`;
let defs = [];
function blurFilter(s) { const k = id("b"); defs.push(`<filter id="${k}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="${s}"/></filter>`); return k; }
function crescent(d, dx, dy, color, blur = 0, opacity = 1) {
  const c = id("c"), m = id("m");
  const grow = 2 * blur + 1.2, n = Math.hypot(dx, dy) || 1;
  dx += (dx / n) * grow; dy += (dy / n) * grow;
  const bf = blur ? ` filter="url(#${blurFilter(blur)})"` : "";
  defs.push(`<clipPath id="${c}"><path d="${d}"/></clipPath>`);
  defs.push(`<mask id="${m}" maskUnits="userSpaceOnUse" x="-4000" y="-4000" width="8000" height="8000"><rect x="-4000" y="-4000" width="8000" height="8000" fill="#fff"/><path d="${d}" transform="translate(${f1(dx)} ${f1(dy)})" fill="#000" stroke="#000" stroke-width="${f1(grow * 2)}" stroke-linejoin="round"${bf}/></mask>`);
  return `<g clip-path="url(#${c})"><g mask="url(#${m})"><path d="${d}" fill="${color}" opacity="${opacity}"/></g></g>`;
}
function part(d, o) {
  const { base, shade, lit, rim = P.rimSky, key = [-1, -0.6], rimDir = [1, -0.8], shadowW = 26, rimW = 4, rimOp = 0.85, litOp = 0.55 } = o;
  const kn = Math.hypot(...key), rn = Math.hypot(...rimDir);
  const kx = key[0] / kn, ky = key[1] / kn, rx = rimDir[0] / rn, ry = rimDir[1] / rn;
  let s = `<path d="${d}" fill="${base}"/>`;
  s += crescent(d, kx * shadowW, ky * shadowW, shade, shadowW * 0.45, 0.9);
  if (lit) s += crescent(d, -kx * shadowW * 0.6, -ky * shadowW * 0.6, lit, shadowW * 0.3, litOp);
  if (rim) s += crescent(d, -rx * rimW, -ry * rimW, rim, 0.6, rimOp);
  return s;
}
function capsule([x1, y1], [x2, y2], r1, r2) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const pts = [], N = 10;
  for (let i = 0; i <= N; i++) { const a = -Math.PI / 2 + (Math.PI * i) / N; const c = Math.cos(a), s = Math.sin(a); pts.push([x2 + (ux * c + nx * s) * r2, y2 + (uy * c + ny * s) * r2]); }
  for (let i = 0; i <= N; i++) { const a = Math.PI / 2 + (Math.PI * i) / N; const c = Math.cos(a), s = Math.sin(a); pts.push([x1 + (ux * c + nx * s) * r1, y1 + (uy * c + ny * s) * r1]); }
  return "M" + pts.map((p) => p.map(f1).join(" ")).join(" L") + " Z";
}
function smooth(pts, k = 1) {
  const n = pts.length; let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + ((p2[0] - p0[0]) / 6) * k, p1[1] + ((p2[1] - p0[1]) / 6) * k];
    const c2 = [p2[0] - ((p3[0] - p1[0]) / 6) * k, p2[1] - ((p3[1] - p1[1]) / 6) * k];
    d += ` C${f1(c1[0])} ${f1(c1[1])} ${f1(c2[0])} ${f1(c2[1])} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d + " Z";
}
function grainFilter(seed, amount = 0.1, freq = 1.1) {
  const k = id("g");
  defs.push(`<filter id="${k}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="2" seed="${seed}" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 ${amount * 4} -${amount * 2}" result="g"/><feComposite in="g" in2="SourceAlpha" operator="in" result="gm"/><feBlend in="SourceGraphic" in2="gm" mode="overlay"/></filter>`);
  return k;
}
/** a hand: a soft blob at (x, y) pointing along angle a (radians) */
const hand = (x, y, a, sz = 1, fist = false) => {
  const c = Math.cos(a), s = Math.sin(a), R = (u, v) => [x + (u * c - v * s) * sz, y + (u * s + v * c) * sz];
  return smooth(fist ? [R(-14, -14), R(10, -16), R(22, -4), R(20, 12), R(2, 16), R(-14, 10)] : [R(-14, -14), R(12, -16), R(34, -8), R(34, 6), R(14, 14), R(-12, 12)]);
};

// ---------- poses ----------
// near = his left arm (towards camera), far = his right arm (behind). Head: tilt about the neck (+ = face up).
const POSES = {
  lookup: { head: 26, eye: [-2, -3], brow: -2, mouth: "smile",
    near: { el: [-62, -150], ha: [-116, -168], ang: -2.6 }, far: { el: [96, -132], ha: [116, -26], ang: 1.6, fist: true } },
  point: { head: 30, eye: [-2, -4], brow: -4, mouth: "open",
    near: { el: [-58, -300], ha: [-118, -392], ang: -2.1, point: true }, far: { el: [96, -132], ha: [116, -26], ang: 1.6, fist: true } },
  phone: { head: -16, eye: [0, 3], brow: 0, mouth: "smile", glow: true,
    near: { el: [-58, -150], ha: [-112, -196], ang: -2.2 }, far: { el: [-20, -150], ha: [-100, -186], ang: -2.4 } },
  think: { head: 4, eye: [-1, -2], brow: -5, mouth: "flat",
    near: { el: [-104, -172], ha: [-60, -262], ang: -1.2, fist: true }, far: { el: [96, -132], ha: [116, -26], ang: 1.6, fist: true } },
  surprised: { head: 14, eye: [0, -1], brow: -8, mouth: "o",
    near: { el: [-44, -292], ha: [-86, -366], ang: -1.9 }, far: { el: [70, -296], ha: [58, -372], ang: -1.4 } },
};

function ishu(name) {
  const p = POSES[name];
  const KEY = [-1, -0.5], RIM = [1, -1];
  const L = (d, base, shade, lit, extra = {}) => part(d, { base, shade, lit, key: KEY, rimDir: RIM, ...extra });
  const hr = (p.head * Math.PI) / 180; const HK = [-Math.cos(hr) + 0, -0.5 + Math.sin(hr) * 0.8], HR = [Math.sin(hr) * 0.3 + 0.15, -1];
  const Hd = (d, base, shade, lit, extra = {}) => part(d, { base, shade, lit, key: HK, rimDir: HR, ...extra });
  const SH = { near: [18, -224], far: [52, -232] };
  let s = `<ellipse cx="-70" cy="1" rx="210" ry="11" fill="#0c0810" opacity="0.6"/>`;

  // far arm behind the body (lean / or raised)
  const arm = (side, dim) => {
    const a = p[side], sh = SH[side];
    const sleeve = capsule(sh, [sh[0] + (a.el[0] - sh[0]) * 0.55, sh[1] + (a.el[1] - sh[1]) * 0.55], 30, 26);
    const upper = capsule(sh, a.el, 24, 20), fore = capsule(a.el, a.ha, 20, 16);
    const sk = dim ? [P.skinShade, "#3e2416", P.skin] : [P.skin, P.skinShade, P.skinLit];
    const sl = dim ? [P.shirtShade, "#0d2618", P.shirt] : [P.shirt, P.shirtShade, P.shirtLit];
    let r = L(upper, ...sk, { shadowW: 18, rimW: 3, litOp: dim ? 0.35 : 0.5, rimOp: dim ? 0.55 : 0.85 });
    r += L(sleeve, ...sl, { shadowW: 20, rimW: 3.5, litOp: dim ? 0.35 : 0.55, rimOp: dim ? 0.55 : 0.85 });
    r += L(fore, ...sk, { shadowW: 16, rimW: 3, litOp: dim ? 0.35 : 0.5, rimOp: dim ? 0.55 : 0.85 });
    r += L(hand(a.ha[0], a.ha[1], a.ang, 1, a.fist), ...sk, { shadowW: 10, rimW: 2.5 });
    if (a.point) { const c = Math.cos(a.ang), sn = Math.sin(a.ang); r += L(capsule([a.ha[0] + c * 26, a.ha[1] + sn * 26], [a.ha[0] + c * 62, a.ha[1] + sn * 62], 7, 5.5), ...sk, { shadowW: 6, rimW: 2 }); }
    if (side === "near" && !dim) { // kada and watch on the wrists
      const w = [a.el[0] + (a.ha[0] - a.el[0]) * 0.88, a.el[1] + (a.ha[1] - a.el[1]) * 0.88];
      r += `<ellipse cx="${f1(w[0])}" cy="${f1(w[1])}" rx="13" ry="5" transform="rotate(${f1((Math.atan2(a.ha[1] - a.el[1], a.ha[0] - a.el[0]) * 180) / Math.PI + 90)} ${f1(w[0])} ${f1(w[1])})" fill="none" stroke="#C9CCD6" stroke-width="5"/>`;
    }
    return r;
  };
  if (name !== "surprised") s += arm("far", true);

  // far leg (in shadow), shoe
  s += L(capsule([0, -60], [-104, -178], 36, 30), P.pantShade, "#08090d", P.pant, { shadowW: 26, rimOp: 0.5, litOp: 0.3 });
  s += L(capsule([-104, -178], [-128, -30], 28, 21), P.pantShade, "#08090d", P.pant, { shadowW: 22, rimOp: 0.5, litOp: 0.3 });
  s += L(smooth([[-190, -3], [-186, -26], [-150, -38], [-112, -31], [-104, -12], [-112, -2]]), P.shoeShade, "#4f4960", "#c9c3d0", { shadowW: 10, rimW: 2.5 });

  // torso: the green floral half-sleeve shirt, untucked
  const torso = smooth([[-30, -6], [-46, -92], [-50, -170], [-32, -228], [8, -252], [58, -250], [86, -214], [94, -140], [86, -56], [66, -8], [20, 2]]);
  s += L(torso, P.shirt, P.shirtShade, P.shirtLit, { shadowW: 70, rimW: 5 });
  // floral print: small cream flowers and dots (seeded), clipped to the shirt
  const clip = id("t"); defs.push(`<clipPath id="${clip}"><path d="${torso}"/></clipPath>`);
  let fl = ""; let seed = 11; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  for (let i = 0; i < 70; i++) { const x = -60 + rnd() * 160, y = -250 + rnd() * 250, r = 1.6 + rnd() * 2.6; fl += rnd() < 0.3 ? `<g opacity="0.85">${[0, 1, 2, 3, 4].map((k) => `<circle cx="${f1(x + Math.cos(k * 1.26) * r * 1.4)}" cy="${f1(y + Math.sin(k * 1.26) * r * 1.4)}" r="${f1(r * 0.8)}" fill="${P.dot}"/>`).join("")}<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.6)}" fill="${P.marigold}"/></g>` : `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r * 0.6)}" fill="${P.dot}" opacity="0.6"/>`; }
  s += `<g clip-path="url(#${clip})">${fl}</g>`;
  s += `<path d="M-4 -246 L-14 -10" stroke="${P.shirtShade}" stroke-width="3" opacity="0.6"/>`; // placket
  for (const y of [-200, -150, -100, -50]) s += `<circle cx="${f1(-4 - (y + 246) * 0.042)}" cy="${y}" r="3" fill="#d9d2bf" opacity="0.85"/>`;
  s += `<path d="M-40 -70 C-10 -60 30 -62 72 -72" stroke="${P.shirtShade}" stroke-width="4" fill="none" opacity="0.5"/>`; // hem fold
  // open collar
  s += L(smooth([[-22, -250], [6, -232], [30, -250], [56, -262], [20, -270], [-10, -266]]), P.shirt, P.shirtShade, P.shirtLit, { shadowW: 10, rimW: 3 });

  // near leg: thigh up to the knee, shin down to the foot
  s += L(capsule([16, -48], [-124, -156], 42, 33), P.pant, P.pantShade, P.pantLit, { shadowW: 34, rimW: 4.5 });
  s += L(capsule([-124, -156], [-162, -30], 31, 23), P.pant, P.pantShade, P.pantLit, { shadowW: 28, rimW: 4.5 });
  s += `<path d="M-150 -176 C-140 -160 -128 -150 -112 -148" stroke="${P.pantShade}" stroke-width="3" fill="none" opacity="0.7"/>`;
  s += L(smooth([[-238, -3], [-234, -27], [-198, -40], [-150, -35], [-140, -14], [-146, -2]]), P.shoe, P.shoeShade, "#ffffff", { shadowW: 12, rimW: 3 });
  s += `<path d="M-240 -3 H-144" stroke="#b9b2c4" stroke-width="6" stroke-linecap="round"/>`;
  s += `<path d="M-212 -32 l10 -6 m-2 10 l10 -6" stroke="${P.shoeShade}" stroke-width="2.5"/>`;

  // neck and chain
  s += L(capsule([18, -236], [22, -270], 18, 17), P.skin, P.skinShade, P.skinLit, { shadowW: 14, rimW: 3 });
  s += `<path d="M2 -262 C6 -238 30 -236 40 -258" stroke="#C9CCD6" stroke-width="3" fill="none" opacity="0.9"/>`;

  // head: profile facing left, tilted about the neck
  s += `<g transform="translate(20 -266) rotate(${p.head}) scale(0.93) translate(-12 -56)">`;
  const head = "M32 50 C54 34 66 6 62 -20 C58 -50 32 -68 0 -68 C-30 -68 -54 -50 -58 -22 C-59 -14 -60 -8 -62 -4 C-66 2 -74 10 -74 16 C-72 20 -66 21 -62 22 C-64 27 -62 31 -59 33 C-62 36 -61 40 -57 43 C-56 52 -50 60 -40 62 C-24 66 -4 62 8 58 C16 56 24 54 32 50 Z";
  s += Hd(head, P.skin, P.skinShade, P.skinLit, { shadowW: 30, rimW: 3, litOp: 0.6 });
  // stubble on the jaw and chin
  const jaw = id("j"); defs.push(`<clipPath id="${jaw}"><path d="${head}"/></clipPath>`);
  s += `<g clip-path="url(#${jaw})"><path d="M-64 26 C-60 48 -46 64 -24 66 C0 66 22 58 38 46 C30 40 20 34 8 30 C-10 32 -30 36 -48 32 C-54 30 -60 28 -64 26 Z" fill="#3a241b" opacity="0.42"/></g>`;
  s += `<path d="M-58 22 C-50 18 -42 18 -36 22" stroke="#2c1a14" stroke-width="3" fill="none" opacity="0.6" stroke-linecap="round"/>`; // moustache
  if (p.glow) s += `<path d="${head}" fill="${P.screen}" opacity="0.1"/>`; // phone light on the face
  // mouth
  if (p.mouth === "smile") s += `<path d="M-58 36 C-53 41 -46 41 -42 37" stroke="#5a2a20" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  if (p.mouth === "flat") s += `<path d="M-58 38 C-53 38 -48 38 -44 37" stroke="#5a2a20" stroke-width="2.6" fill="none" stroke-linecap="round"/>`;
  if (p.mouth === "open") s += `<path d="M-58 34 C-54 44 -46 44 -42 36 Z" fill="#4a1d18"/><path d="M-56 35 L-44 36" stroke="#f3ece4" stroke-width="2.4"/>`;
  if (p.mouth === "o") s += `<ellipse cx="-52" cy="39" rx="6" ry="8" fill="#4a1d18"/>`;
  s += `<path d="M-65 18 c2 1 4 1 5 0" stroke="${P.skinShade}" stroke-width="2" fill="none"/>`; // nostril
  // eye (almond, dark iris, a catch light) and a thick brow
  s += `<path d="M-46 -6 C-40 -12 -30 -12 -24 -6 C-30 -2 -40 -2 -46 -6 Z" fill="#f2ece4"/>`;
  s += `<circle cx="${f1(-37 + p.eye[0] * 2)}" cy="${f1(-6 + p.eye[1])}" r="4.4" fill="#1a0f0c"/><circle cx="${f1(-35.6 + p.eye[0] * 2)}" cy="${f1(-7.6 + p.eye[1])}" r="1.4" fill="#fff"/>`;
  s += `<path d="M-46 -7 C-40 -13 -30 -13 -24 -7" stroke="#1a0f0c" stroke-width="2" fill="none"/>`;
  s += `<path d="M-52 ${-22 + p.brow} C-44 ${-30 + p.brow} -32 ${-31 + p.brow} -20 ${-26 + p.brow}" stroke="#1a1212" stroke-width="6.5" fill="none" stroke-linecap="round"/>`;
  // ear
  s += `<ellipse cx="10" cy="12" rx="9" ry="13" fill="${P.skinShade}"/><ellipse cx="8" cy="11" rx="5" ry="9" fill="${P.skin}"/>`;
  // hair: short sides, a tall swept quiff
  // hair: short faded sides and back, a tall quiff swept up and back from the forehead
  const hair = "M-58 -22 C-68 -48 -62 -92 -32 -112 C-6 -128 36 -120 56 -94 C72 -72 72 -40 66 -16 C62 4 54 20 46 28 C40 20 34 8 30 -2 C26 -14 16 -22 4 -24 C-14 -26 -32 -22 -46 -20 C-50 -20 -54 -20 -58 -22 Z";
  s += Hd(hair, P.hair, P.hairShade, P.hairLit, { shadowW: 22, rimW: 4.5, rim: P.hairRim, rimOp: 0.95 });
  // faded side above the ear (shorter hair, lighter)
  s += `<path d="M2 -24 C20 -24 30 -12 34 2 C38 14 44 22 48 26 C40 30 30 26 24 18 C16 6 10 -8 2 -24 Z" fill="#4b3d38" opacity="0.55"/>`;
  // swept strands on the quiff
  s += `<path d="M-56 -30 C-60 -70 -40 -104 -4 -112" stroke="#4a3f3c" stroke-width="3" fill="none" opacity="0.75"/>`;
  s += `<path d="M-46 -26 C-46 -64 -22 -96 18 -104" stroke="#4a3f3c" stroke-width="2.5" fill="none" opacity="0.6"/>`;
  s += `<path d="M-30 -24 C-24 -58 4 -86 42 -88" stroke="#4a3f3c" stroke-width="2" fill="none" opacity="0.5"/>`;
  s += `<path d="M-60 -30 C-66 -52 -60 -84 -38 -104" stroke="${P.hairRim}" stroke-width="2.5" fill="none" opacity="0.85"/>`;
  s += `</g>`;

  if (name === "surprised") s += arm("far", false);
  s += arm("near", false);
  if (name === "phone") { // the phone in both hands, its screen lighting his face
    s += `<g transform="translate(-118 -204) rotate(-28)"><rect x="-26" y="-44" width="52" height="88" rx="9" fill="${P.phone}"/><rect x="-21" y="-38" width="42" height="76" rx="6" fill="${P.screen}" opacity="0.9"/><path d="M-12 18 L-2 -6 L8 4 L14 -18" stroke="#1d4a8c" stroke-width="3" fill="none"/><circle cx="14" cy="-18" r="4" fill="#ffffff"/></g>`;
    s += `<ellipse cx="-118" cy="-230" rx="90" ry="60" fill="${P.screen}" opacity="0.12" filter="url(#${blurFilter(18)})"/>`;
  }
  const grain = grainFilter(9, 0.1, 1.1);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${defs.join("")}</defs><g filter="url(#${grain})"><g transform="translate(470 800) scale(1.45)">${s}</g></g></svg>`;
}

const only = process.argv.slice(2);
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: W, height: H } });
for (const name of Object.keys(POSES)) {
  if (only.length && !only.includes(name)) continue;
  defs = [];
  const svg = ishu(name);
  fs.writeFileSync(path.join(SVGOUT, `ishu-${name}.svg`), svg);
  await page.setContent(`<html><body style="margin:0;background:transparent">${svg}</body></html>`);
  await page.screenshot({ path: path.join(OUT, `${name}.png`), omitBackground: true, clip: { x: 0, y: 0, width: W, height: H } });
  console.log("painted", name);
}
await browser.close();
