// Botu, the Chai Pe AI mascot, drawn as plain SVG (1024 x 1024 art board).
// A round robot whose head is a cutting-chai glass, steam curls on top.
// botuSVG(pose, opts) returns a full <svg> string; botuGroup(pose) returns the inner art only.
// Poses: wave, thinking, surprised, pointing, face (head only, for avatars).

const T = require('./tokens.cjs');
const C = T.color;
const I = T.illustration;
const SW = 14; // outline width on the 1024 board

// Glass geometry (front view, tapered: wide at the rim, narrow at the base)
const GLASS = 'M318,300 L706,300 L655,592 Q652,610 634,610 L390,610 Q372,610 369,592 Z';

function steamStroke(d, w = 20) {
  // Ink outline, Paper under-layer, then white at 80% (the Steam token) so it reads on any background
  return `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="${w + 16}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="${C.paper}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="${d}" fill="none" stroke="#FFFFFF" stroke-opacity="0.8" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function steamDot(cx, cy, r) {
  return `<circle cx="${cx}" cy="${cy}" r="${r + 8}" fill="${C.ink}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${C.paper}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#FFFFFF" fill-opacity="0.8"/>`;
}

function sparkle(cx, cy, s, fill = C.masala) {
  const d = `M${cx},${cy - s} Q${cx + s * 0.18},${cy - s * 0.18} ${cx + s},${cy} Q${cx + s * 0.18},${cy + s * 0.18} ${cx},${cy + s} Q${cx - s * 0.18},${cy + s * 0.18} ${cx - s},${cy} Q${cx - s * 0.18},${cy - s * 0.18} ${cx},${cy - s} Z`;
  return `<path d="${d}" fill="${fill}" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/>`;
}

const STEAM = {
  normal: [
    'M438,262 C404,226 474,204 444,166 C424,140 438,116 458,104',
    'M512,256 C478,218 548,194 514,148 C492,118 510,90 532,76',
    'M586,262 C556,230 618,206 590,170 C572,146 586,122 606,110',
  ].map(d => steamStroke(d)).join(''),
  big: [
    // two tall curling wisps and a steam question mark between them
    'M404,270 C350,222 448,186 400,128 C368,88 318,104 326,144 C333,178 380,170 378,138',
    'M620,270 C674,222 576,186 624,128 C656,88 706,104 698,144 C691,178 644,170 646,138',
  ].map(d => steamStroke(d, 22)).join('') +
    steamStroke('M456,104 C456,26 572,20 572,92 C572,146 512,148 512,200', 26) + steamDot(512, 250, 18),
  short: [
    'M444,262 C420,236 466,220 446,190',
    'M512,258 C486,228 538,208 512,170',
    'M580,262 C556,236 602,220 584,190',
  ].map(d => steamStroke(d, 24)).join(''),
  pop: [
    'M450,262 C432,232 466,214 450,184',
    'M512,256 C492,220 532,196 512,150',
    'M574,262 C556,232 590,214 574,184',
  ].map(d => steamStroke(d)).join('') +
    // surprise burst lines
    `<g stroke="${C.masala}" stroke-width="16" stroke-linecap="round">` +
    '<path d="M262,300 L222,268"/><path d="M250,370 L198,366"/><path d="M762,300 L802,268"/><path d="M774,370 L826,366"/></g>' +
    sparkle(330, 170, 34) + sparkle(700, 150, 26),
};

function arm(sx, sy, cx, cy, hx, hy, finger) {
  let s = `<path d="M${sx},${sy} Q${cx},${cy} ${hx},${hy}" fill="none" stroke="${C.ink}" stroke-width="62" stroke-linecap="round"/>` +
    `<path d="M${sx},${sy} Q${cx},${cy} ${hx},${hy}" fill="none" stroke="${C.chai}" stroke-width="38" stroke-linecap="round"/>`;
  if (finger) {
    const [fx, fy] = finger;
    s += `<path d="M${hx},${hy} L${fx},${fy}" fill="none" stroke="${C.ink}" stroke-width="48" stroke-linecap="round"/>` +
      `<path d="M${hx},${hy} L${fx},${fy}" fill="none" stroke="${C.chai}" stroke-width="26" stroke-linecap="round"/>`;
  }
  s += `<circle cx="${hx}" cy="${hy}" r="38" fill="${C.chai}" stroke="${C.ink}" stroke-width="${SW - 2}"/>`;
  // knuckle highlight
  s += `<path d="M${hx - 16},${hy - 14} Q${hx - 4},${hy - 24} ${hx + 10},${hy - 20}" fill="none" stroke="${I.chaiLight}" stroke-width="7" stroke-linecap="round"/>`;
  return s;
}

const ARMS = {
  wave: {
    back: arm(372, 760, 300, 790, 296, 862) + arm(650, 724, 770, 712, 792, 560),
    front: `<g fill="none" stroke="${C.masala}" stroke-width="14" stroke-linecap="round"><path d="M846,500 Q880,540 868,594"/><path d="M884,470 Q930,530 912,604"/></g>`,
  },
  thinking: {
    back: arm(372, 760, 300, 790, 296, 862),
    front: arm(672, 790, 790, 760, 650, 652),
  },
  surprised: {
    back: arm(380, 730, 290, 700, 266, 590) + arm(644, 730, 734, 700, 758, 590),
    front: '',
  },
  pointing: {
    back: arm(372, 760, 300, 790, 296, 862) + arm(656, 744, 770, 742, 852, 712, [922, 700]),
    front: '',
  },
};

function face(kind) {
  const eye = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.ink}"/><circle cx="${x - r * 0.32}" cy="${y - r * 0.34}" r="${r * 0.3}" fill="#FFFFFF"/>`;
  const cheeks = `<ellipse cx="414" cy="494" rx="26" ry="16" fill="${C.masala}" fill-opacity="0.75"/><ellipse cx="610" cy="494" rx="26" ry="16" fill="${C.masala}" fill-opacity="0.75"/>`;
  const smile = (d) => `<path d="${d}" fill="none" stroke="${C.ink}" stroke-width="13" stroke-linecap="round"/>`;
  switch (kind) {
    case 'thinking':
      return eye(462, 438, 25) + eye(578, 438, 25) + cheeks +
        smile('M486,516 Q512,506 540,508');
    case 'surprised':
      return `<g fill="none" stroke="${C.ink}" stroke-width="11" stroke-linecap="round"><path d="M424,398 Q452,380 480,396"/><path d="M544,396 Q572,380 600,398"/></g>` +
        eye(452, 452, 30) + eye(572, 452, 30) + cheeks +
        `<ellipse cx="512" cy="530" rx="22" ry="27" fill="${C.ink}"/>`;
    case 'pointing':
      return eye(452, 450, 25) + eye(572, 450, 25) + cheeks +
        `<path d="M470,496 Q512,556 554,496 Z" fill="${C.ink}" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/>` +
        `<path d="M492,526 Q512,512 532,526 Q522,542 512,542 Q502,542 492,526 Z" fill="${C.masala}"/>`;
    case 'avatar':
      return eye(448, 448, 33) + eye(576, 448, 33) + cheeks + `<path d="M470,500 Q512,546 554,500" fill="none" stroke="${C.ink}" stroke-width="17" stroke-linecap="round"/>`;
    default:
      return eye(452, 450, 25) + eye(572, 450, 25) + cheeks + smile('M476,500 Q512,536 548,500');
  }
}

function head(kind, uid) {
  const clip = `glass-${uid}`;
  const facets = [0.18, 0.34, 0.5, 0.66, 0.82].map(t => {
    const tx = 318 + 388 * t, bx = 372 + 280 * t;
    const y1 = 552, y2 = 612;
    const x1 = tx + (bx - tx) * ((y1 - 300) / 310), x2 = bx;
    return `<path d="M${x1.toFixed(1)},${y1} L${x2.toFixed(1)},${y2}" stroke="#FFFFFF" stroke-opacity="0.35" stroke-width="10" stroke-linecap="round"/>`;
  }).join('');
  return `<defs><clipPath id="${clip}"><path d="${GLASS}"/></clipPath></defs>` +
    `<path d="${GLASS}" fill="${I.glass}"/>` +
    `<g clip-path="url(#${clip})">` +
    `<rect x="300" y="352" width="424" height="270" fill="${I.froth}"/>` +
    `<path d="M300,384 Q340,368 380,382 T460,382 T540,382 T620,382 T700,382 T780,382 V640 H300 Z" fill="${I.liquid}"/>` +
    facets +
    `<path d="M352,330 L380,560" stroke="#FFFFFF" stroke-opacity="0.75" stroke-width="16" stroke-linecap="round"/>` +
    `<path d="M664,334 L656,384" stroke="#FFFFFF" stroke-opacity="0.6" stroke-width="10" stroke-linecap="round"/>` +
    `</g>` +
    face(kind) +
    `<path d="${GLASS}" fill="none" stroke="${C.ink}" stroke-width="${SW}" stroke-linejoin="round"/>` +
    // rim (the thick lip of the glass)
    `<rect x="302" y="282" width="420" height="38" rx="19" fill="${I.glass}" stroke="${C.ink}" stroke-width="${SW}"/>` +
    `<path d="M326,296 L520,296" stroke="#FFFFFF" stroke-width="8" stroke-linecap="round"/>`;
}

function body() {
  return `<ellipse cx="512" cy="990" rx="210" ry="20" fill="${C.ink}" fill-opacity="0.14"/>` +
    `<ellipse cx="446" cy="958" rx="56" ry="30" fill="${C.ink}"/><ellipse cx="578" cy="958" rx="56" ry="30" fill="${C.ink}"/>` +
    `<circle cx="512" cy="772" r="182" fill="${C.chai}" stroke="${C.ink}" stroke-width="${SW}"/>` +
    `<path d="M380,700 Q420,632 500,620" fill="none" stroke="${I.chaiLight}" stroke-width="14" stroke-linecap="round"/>` +
    `<ellipse cx="512" cy="810" rx="108" ry="88" fill="${C.paper}" stroke="${C.ink}" stroke-width="${SW - 4}"/>` +
    `<path d="M512,848 C452,812 466,760 512,786 C558,760 572,812 512,848 Z" fill="${C.masala}" stroke="${C.ink}" stroke-width="8" stroke-linejoin="round"/>`;
}

function collar() {
  // the wire chai-glass holder, in Masala
  return `<rect x="384" y="590" width="256" height="40" rx="20" fill="${C.masala}" stroke="${C.ink}" stroke-width="${SW - 2}"/>` +
    `<circle cx="420" cy="610" r="6" fill="${C.ink}"/><circle cx="604" cy="610" r="6" fill="${C.ink}"/>`;
}

let counter = 0;
function botuGroup(pose = 'wave') {
  const uid = `${pose}-${++counter}`;
  if (pose === 'avatar') {
    return STEAM.short + head('avatar', uid) + collar();
  }
  if (pose === 'face') {
    return STEAM.normal + head('wave', uid) + collar();
  }
  const steam = pose === 'thinking' ? STEAM.big : pose === 'surprised' ? STEAM.pop : STEAM.normal;
  const a = ARMS[pose];
  return steam + a.back + body() + head(pose, uid) + collar() + a.front;
}

function botuSVG(pose = 'wave', { viewBox = '0 0 1024 1024', width = 1024, height = 1024, title } = {}) {
  const t = title || `Botu, ${pose}`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${width}" height="${height}" role="img" aria-label="${t}"><title>${t}</title>${botuGroup(pose)}</svg>\n`;
}

module.exports = { botuSVG, botuGroup, POSES: ['wave', 'thinking', 'surprised', 'pointing'] };
