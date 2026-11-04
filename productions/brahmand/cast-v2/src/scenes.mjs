// The rooftop hero plate: the style frame's painted city and roof (style-frame/assets/art, unchanged),
// raised 230 px so a standing Ishu fits, with a new painted roof floor, the live bulb glows, a 3D sky from the
// stage, grain and vignette. Ishu (2D SVG or a 3D render) and IV-AI (3D render, transparent) go on top.
import fs from 'fs';
import { out, write, shot3d, htmlToPng } from './util.mjs';

export const RAISE = 230;
export const FLOOR_Y = 850; // where the parapet wall meets the roof floor
export const BULBS = [[368, 537], [474, 560], [580, 578], [686, 591], [792, 598], [898, 599], [1004, 596], [1110, 587], [1216, 573], [1322, 553], [1428, 528], [1534, 498], [1640, 462], [1746, 421]];

export function floorSVG() {
  const W = 1920, H = 1080, y0 = FLOOR_Y;
  let s = '';
  s += `<linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b2a38"/><stop offset="0.35" stop-color="#2a1d2c"/><stop offset="1" stop-color="#140e1c"/></linearGradient>`;
  s += `<radialGradient id="pool"><stop offset="0" stop-color="#ffb35c" stop-opacity="0.26"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient>`;
  s += `<filter id="gr" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="5" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0.5 -0.25" result="g"/><feComposite in="g" in2="SourceAlpha" operator="in" result="gm"/><feBlend in="SourceGraphic" in2="gm" mode="overlay"/></filter>`;
  let g = `<rect x="0" y="${y0}" width="${W}" height="${H - y0}" fill="url(#fl)"/>`;
  // tile seams converging on a vanishing point behind the wall
  const vx = 1000, vy = 520;
  for (let i = -14; i <= 14; i++) { const xb = vx + i * 190; g += `<path d="M${xb} ${H} L${vx + (xb - vx) * ((y0 - vy) / (H - vy))} ${y0}" stroke="#0d0914" stroke-width="2" opacity="0.35"/>`; }
  for (const yy of [872, 902, 942, 996, 1066]) g += `<path d="M0 ${yy} H${W}" stroke="#0d0914" stroke-width="2" opacity="${0.18 + (yy - y0) / 900}"/>`;
  // warm pools from the bulbs above
  for (const [x] of BULBS) g += `<ellipse cx="${x}" cy="${y0 + 70}" rx="190" ry="60" fill="url(#pool)"/>`;
  g += `<rect x="0" y="${y0 - 2}" width="${W}" height="18" fill="#0a0710" opacity="0.6"/>`; // contact shade at the wall foot
  // a few stains
  for (const [x, y, rx] of [[260, 930, 70], [820, 1010, 110], [1500, 960, 80], [1760, 1040, 120], [560, 1050, 90]]) g += `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${rx * 0.22}" fill="#0d0914" opacity="0.18"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><defs>${s}</defs><g filter="url(#gr)">${g}</g></svg>`;
}

/** the sky behind the rooftop: a 3D render (stars + faint Milky Way), cached */
export async function roofSky() {
  const f = out('src', '.cache', 'roof-sky.png');
  if (!fs.existsSync(f)) await shot3d({ w: 1920, h: 1080, light: 'space', cam: [0, 0, 0], target: [0.25, 0.35, -1], skyGain: 0.5, starGain: 0.85, noBloom: false }, f);
  return f;
}

/**
 * the full rooftop frame as HTML (1920 x 1080). layers: { ishu: svg string or {img, x, y, w, h}, ivai: png path, glow: [x, y, r] }
 */
export function roofHTML({ ishu = '', ivai = null, glow = null, extra = '', sky }) {
  const art = '/style-frame/assets/art';
  const bulbs = BULBS.map(([x, y], i) => `<div class="bulb" style="left:${x}px;top:${y - RAISE}px;opacity:${(0.78 + 0.18 * Math.sin(i * 2.4)).toFixed(2)}"></div>`).join('');
  const ishuLayer = typeof ishu === 'string' ? ishu : `<img src="${ishu.img}" style="position:absolute;left:${ishu.x}px;top:${ishu.y}px;width:${ishu.w}px;height:${ishu.h}px">`;
  const rel = (p) => p.startsWith('/') && !p.startsWith('/style') && !p.startsWith('/brand') && !p.startsWith('/cast') ? '/' + p.split('/productions/brahmand/')[1] : p;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
  html,body{margin:0;background:#060915} #f{position:relative;width:1920px;height:1080px;overflow:hidden;background:#060915}
  .L{position:absolute;left:0;top:0;width:1920px;height:1080px}
  .up{transform:translateY(-${RAISE}px)}
  .bulb{position:absolute;width:90px;height:90px;margin:-45px 0 0 -45px;border-radius:50%;background:radial-gradient(circle,rgba(255,236,190,.95) 0 4%,rgba(255,190,90,.55) 9%,rgba(255,160,60,.18) 28%,rgba(255,140,40,0) 62%);mix-blend-mode:screen}
  #grain{position:absolute;inset:-64px;background-image:url('${art}/grain.png');background-size:512px 512px;opacity:.075;mix-blend-mode:overlay}
  #vig{position:absolute;inset:0;background:radial-gradient(120% 95% at 50% 48%,rgba(0,0,0,0) 55%,rgba(3,5,14,.55) 100%)}
  .glow{position:absolute;border-radius:50%;mix-blend-mode:screen;pointer-events:none}
  </style></head><body><div id="f">
  <img class="L" src="${rel(sky)}">
  <img class="L up" src="${art}/sky-glow.png"><img class="L up" src="${art}/city-far.png"><img class="L up" src="${art}/city-mid.png">
  <div class="L">${floorSVG()}</div>
  <img class="L up" src="${art}/roof.png">
  <div class="L">${bulbs}</div>
  <div class="L">${ishuLayer}</div>
  ${ivai ? `<img class="L" src="${rel(ivai)}">` : ''}
  ${glow ? `<div class="glow" style="left:${glow[0] - glow[2]}px;top:${glow[1] - glow[2]}px;width:${glow[2] * 2}px;height:${glow[2] * 2}px;background:radial-gradient(circle,rgba(127,227,255,.32),rgba(127,227,255,.08) 45%,rgba(127,227,255,0) 70%)"></div>` : ''}
  ${extra}
  <div id="grain"></div><div id="vig"></div>
  </div></body></html>`;
}
export async function renderRoof(png, opts) { await htmlToPng(roofHTML(opts), png, 1920, 1080); }
export { write };
