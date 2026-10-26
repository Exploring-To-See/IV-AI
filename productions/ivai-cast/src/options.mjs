// Three IV-AI options on one sheet (T17). Rough but clean: each is a candidate silhouette + face idea.
import { art as A, color as C } from './tokens.mjs';
import { part, radial, linear, blurFilter, finish, capsule, smooth, f1, rrect } from './lit.mjs';

const KEY = [-0.8, -0.9], RIM = [1, -0.5];
const glow = (s) => `filter="url(#${blurFilter(s)})"`;

// ---- A: Pin Orb: glass orb head (map-pin silhouette), V light-skirt, I+V face, beam hand
function optA(ox, oy) {
  let s = `<g transform="translate(${ox},${oy})">`;
  s += `<ellipse cx="350" cy="840" rx="150" ry="22" fill="${C.beam}" opacity="0.28" ${glow(14)}/>`;
  // V skirt (the V of IV-AI and the point of a map pin)
  const v = 'M170,500 Q350,560 530,500 L372,810 Q350,838 328,810 Z';
  s += `<path d="${v}" fill="${linear([[0, A.glass, 0.85], [0.6, C.beam, 0.45], [1, C.beam, 0.05]])}"/>`;
  s += `<path d="M232,520 L350,742 L468,520" fill="none" stroke="${A.glassHi}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="0.8"/>`;
  // orbit ring behind
  s += `<ellipse cx="350" cy="350" rx="260" ry="62" transform="rotate(-8 350 350)" fill="none" stroke="${C.beam}" stroke-width="9" opacity="0.5"/>`;
  // orb
  s += `<circle cx="350" cy="340" r="190" fill="${radial([[0, A.core], [0.45, A.glass], [0.85, C.beam], [1, A.beamDeep]], { cx: 0.5, cy: 0.58, r: 0.55 })}"/>`;
  s += `<ellipse cx="288" cy="236" rx="74" ry="38" transform="rotate(-28 288 236)" fill="#fff" opacity="0.55" ${glow(6)}/>`;
  s += `<path d="M452,242 Q520,330 470,440" fill="none" stroke="${A.rimBeam}" stroke-width="7" stroke-linecap="round" opacity="0.9"/>`;
  // face: eyes, I nose, V mouth (ink on lit glass: friendly, not a screen)
  const ink = A.inkFace;
  s += `<ellipse cx="282" cy="318" rx="24" ry="32" fill="${ink}"/><ellipse cx="418" cy="318" rx="24" ry="32" fill="${ink}"/><circle cx="274" cy="306" r="8" fill="#fff"/><circle cx="410" cy="306" r="8" fill="#fff"/>`;
  s += `<path d="M250,262 Q282,240 314,258 M386,258 Q418,240 450,262" stroke="${ink}" stroke-width="11" fill="none" stroke-linecap="round"/>`;
  s += `<rect x="341" y="296" width="18" height="76" rx="9" fill="${ink}"/>`;
  s += `<path d="M298,404 L350,452 L402,404" stroke="${ink}" stroke-width="18" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  // ring front
  s += `<path d="M90,380 Q350,440 612,300" transform="rotate(-8 350 350) translate(0,40)" fill="none" stroke="${A.glassHi}" stroke-width="9" opacity="0.85" stroke-linecap="round"/>`;
  // beam hand
  s += `<path d="M520,430 Q600,470 620,540 Q630,590 600,640" fill="none" stroke="${C.beam}" stroke-width="22" stroke-linecap="round" opacity="0.8"/><circle cx="600" cy="644" r="22" fill="${A.core}"/><circle cx="600" cy="644" r="44" fill="${A.core}" opacity="0.35" ${glow(8)}/>`;
  s += `<path d="M600,644 q60,30 110,10 t90,-26" stroke="${C.beam}" stroke-width="6" fill="none" stroke-dasharray="2 12" stroke-linecap="round"/>`;
  return s + '</g>';
}
// ---- B: Glyph Sprite: head is a capsule "I", body a chunky V cloak with arms, face on the I
function optB(ox, oy) {
  let s = `<g transform="translate(${ox},${oy})">`;
  s += `<ellipse cx="350" cy="850" rx="130" ry="18" fill="${C.beam}" opacity="0.25" ${glow(12)}/>`;
  const body = 'M110,430 L250,430 L350,650 L450,430 L590,430 L410,830 Q350,880 290,830 Z';
  s += `<path d="${body}" fill="${linear([[0, C.beam], [1, A.beamDeep]])}"/>`;
  s += `<path d="M110,430 L250,430 L290,520 Z" fill="${A.glassHi}" opacity="0.4"/>`;
  s += `<path d="M236,438 L350,672 L464,438" fill="none" stroke="${A.core}" stroke-width="10" stroke-linecap="round" opacity="0.8"/>`;
  s += `<path d="${capsule([350, 150], [350, 330], 98, 98)}" fill="${radial([[0, A.core], [0.6, A.glass], [1, C.beam]], { cx: 0.5, cy: 0.6, r: 0.6 })}"/>`;
  const ink = A.inkFace;
  s += `<circle cx="312" cy="226" r="17" fill="${ink}"/><circle cx="388" cy="226" r="17" fill="${ink}"/><circle cx="307" cy="219" r="5" fill="#fff"/><circle cx="383" cy="219" r="5" fill="#fff"/>`;
  s += `<path d="M308,292 Q350,328 392,292" stroke="${ink}" stroke-width="13" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M300,190 q12,-12 26,-4 M374,186 q14,-8 26,4" stroke="${ink}" stroke-width="8" fill="none" stroke-linecap="round"/>`;
  s += `<circle cx="590" cy="420" r="18" fill="${A.core}"/><circle cx="590" cy="420" r="40" fill="${A.core}" opacity="0.35" ${glow(8)}/>`;
  return s + '</g>';
}
// ---- C: Dividers: map-maker's compass, hinge head, V legs, I line between
function optC(ox, oy) {
  let s = `<g transform="translate(${ox},${oy})">`;
  s += `<ellipse cx="350" cy="850" rx="200" ry="20" fill="#000" opacity="0.3" ${glow(10)}/>`;
  const leg = (x1, y1, x2, y2, w, c) => `<path d="${capsule([x1, y1], [x2, y2], w, w * 0.45)}" fill="${c}"/>`;
  s += leg(350, 330, 180, 820, 34, '#6D7A8E') + leg(350, 330, 520, 820, 34, '#8B98AC');
  s += `<path d="M180,820 L176,860" stroke="#C9D2E0" stroke-width="6" stroke-linecap="round"/><circle cx="520" cy="826" r="14" fill="${A.core}"/><circle cx="520" cy="826" r="30" fill="${A.core}" opacity="0.35" ${glow(6)}/>`;
  s += `<path d="M350,360 L350,830" stroke="${C.beam}" stroke-width="7" stroke-dasharray="3 12" stroke-linecap="round" opacity="0.8"/>`;
  s += `<circle cx="350" cy="250" r="118" fill="${radial([[0, A.core], [0.6, A.glass], [1, C.beam]], { cx: 0.45, cy: 0.4, r: 0.6 })}"/>`;
  s += `<rect x="332" y="110" width="36" height="52" rx="12" fill="#8B98AC"/><circle cx="350" cy="106" r="22" fill="#6D7A8E"/>`;
  const ink = A.inkFace;
  s += `<circle cx="312" cy="240" r="15" fill="${ink}"/><circle cx="388" cy="240" r="15" fill="${ink}"/><path d="M312,296 Q350,328 388,296" stroke="${ink}" stroke-width="12" fill="none" stroke-linecap="round"/>`;
  return s + '</g>';
}
export function optionsSheet() {
  const W = 2400, H = 1500;
  let s = `<rect width="${W}" height="${H}" fill="${C.ink}"/>`;
  s += optA(40, 170) + optB(840, 170) + optC(1640, 170);
  const t = (x, y, str, size, fill, weight = 700) => `<text x="${x}" y="${y}" font-family="Hind" font-weight="${weight}" font-size="${size}" fill="${fill}">${str}</text>`;
  s += t(60, 90, 'IV-AI: three options, one pick', 56, C.paper);
  const col = [['A', 'Pin Orb', 'glass orb head over a V skirt = a map pin; face is ink on lit glass (eyes + I nose + V mouth); beam hand draws maps', 40], ['B', 'Glyph Sprite', 'capsule head is the I, chunky V cloak is the body; face is two dots and a smile; beam from the V\'s arm tip', 840], ['C', 'Dividers', 'a map-maker\'s compass: hinge-ball head, V legs, a dotted I line between them; draws circles, not maps', 1640]];
  for (const [k, n, d, x] of col) {
    s += t(x + 20, 1230, `${k}  ${n}`, 44, k === 'A' ? C.beam : C.paper);
    d.match(/.{1,56}(\s|$)/g).forEach((ln, i) => { s += t(x + 20, 1280 + i * 32, ln.trim(), 24, C.mist, 400); });
  }
  return { W, H, svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${finish(s)}</svg>` };
}
