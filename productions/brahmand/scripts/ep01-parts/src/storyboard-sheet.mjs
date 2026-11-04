// Brahmand Ep 01 week-1 storyboard sheet: key frames of all 7 parts as 9:16 panels (the daily Short).
// Reads src/storyboard-data.json (written by gen_parts.py), writes storyboard-sheet.html and, with Playwright, storyboard-sheet.png.
// Ishu and IV-AI are simple labelled silhouettes: their final designs are not approved yet (Ishan, 27 Oct).
// Run from the repo root:  node productions/brahmand/scripts/ep01-parts/src/storyboard-sheet.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const OUT = dirname(HERE);
const data = JSON.parse(readFileSync(join(HERE, 'storyboard-data.json'), 'utf8'));
const C = { night: '#0B1026', abyss: '#060915', panel: '#161D44', line: '#2A3366', star: '#F5F0E6', mist: '#A9B1D6', mari: '#FFB547',
  foil: '#C9963A', foilHi: '#E8C06A', screen: '#0F1636', glow: '#BDF2FF', blue: '#4FA3FF', coral: '#FF7A5C', teal: '#2F8F8A', sky1: '#141B45', sky2: '#26245A' };

// seeded random so the sheet is identical on every run
let seed = 7;
const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function stars(n = 70, yMax = 1100) {
  let s = '';
  for (let i = 0; i < n; i++) s += `<circle cx="${(rnd() * 1080).toFixed(0)}" cy="${(rnd() * yMax).toFixed(0)}" r="${(1.5 + rnd() * 3.5).toFixed(1)}" fill="${C.star}" opacity="${(0.3 + rnd() * 0.6).toFixed(2)}"/>`;
  return s;
}
const sky = () => `<rect width="1080" height="1920" fill="url(#sky)"/>${stars()}`;
const roof = () => `<rect x="0" y="1520" width="1080" height="400" fill="#1a1530"/><rect x="0" y="1500" width="1080" height="40" fill="#2a2246"/>
  <rect x="70" y="1290" width="230" height="210" rx="14" fill="#100c1f"/><rect x="60" y="1270" width="250" height="40" rx="10" fill="#17122b"/>
  <path d="M0 1180 Q540 1260 1080 1170" stroke="#5a4a2a" stroke-width="4" fill="none"/>
  ${Array.from({ length: 14 }, (_, i) => { const x = 40 + i * 75; const y = 1180 + Math.sin((x / 1080) * Math.PI) * 70; return `<circle cx="${x}" cy="${y.toFixed(0)}" r="12" fill="${C.mari}" opacity="0.9"/>`; }).join('')}
  <rect x="860" y="1440" width="34" height="60" rx="6" fill="${C.mari}" opacity="0.6"/>`;
const city = (y = 1500) => `<path d="M0 ${y} V${y - 160} H120 V${y - 240} H220 V${y - 120} H330 V${y - 300} H420 V${y - 180} H560 V${y - 260} H660 V${y - 140} H780 V${y - 320} H880 V${y - 200} H1080 V${y} Z" fill="#120e26"/>
  ${Array.from({ length: 26 }, () => `<rect x="${(rnd() * 1040).toFixed(0)}" y="${(y - 40 - rnd() * 220).toFixed(0)}" width="14" height="18" fill="${C.mari}" opacity="${(0.3 + rnd() * 0.5).toFixed(2)}"/>`).join('')}`;

// silhouettes
function ishu(x, y, s = 1, grey = false) {
  const f = '#B9C0E0';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <ellipse cx="0" cy="520" rx="150" ry="22" fill="#000" opacity="0.35"/>
    <rect x="-70" y="250" width="58" height="260" rx="26" fill="${f}" opacity="0.88"/><rect x="12" y="250" width="58" height="260" rx="26" fill="${f}" opacity="0.88"/>
    <path d="M-120 280 Q-130 70 0 60 Q130 70 120 280 Z" fill="${f}"/>
    <rect x="-160" y="90" width="50" height="190" rx="25" fill="${f}" transform="rotate(12 -135 100)"/><rect x="110" y="90" width="50" height="190" rx="25" fill="${f}" transform="rotate(-12 135 100)"/>
    <circle cx="0" cy="-20" r="78" fill="${f}"/>
    <path d="M-80 -40 Q-70 -110 0 -105 Q75 -110 82 -40 Q40 -80 -80 -40Z" fill="${grey ? '#E5E7F0' : '#2b2440'}"/>
    <text x="0" y="200" text-anchor="middle" font-size="58" font-weight="800" fill="${C.night}">${grey ? 'TWIN' : 'ISHU'}</text>
  </g>`;
}
function ivai(x, y, s = 1) {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <line x1="0" y1="-120" x2="-40" y2="-230" stroke="${C.foilHi}" stroke-width="10"/>
    <ellipse cx="-50" cy="-250" rx="95" ry="40" fill="#cfd4e2" transform="rotate(-18 -50 -250)"/>
    <rect x="-150" y="-60" width="70" height="170" fill="#2B55B8" stroke="#7FA6FF" stroke-width="5"/>
    <rect x="80" y="-60" width="40" height="70" fill="#2B55B8" opacity="0.7"/>
    <rect x="-90" y="-130" width="180" height="250" rx="26" fill="${C.foil}" stroke="${C.foilHi}" stroke-width="6"/>
    <circle cx="0" cy="-15" r="62" fill="${C.screen}" stroke="${C.glow}" stroke-width="4"/>
    <circle cx="-22" cy="-25" r="9" fill="${C.glow}"/><circle cx="22" cy="-25" r="9" fill="${C.glow}"/><path d="M-20 10 Q0 24 20 10" stroke="${C.glow}" stroke-width="6" fill="none"/>
    <line x1="90" y1="40" x2="200" y2="-30" stroke="#C9CEDC" stroke-width="12" stroke-linecap="round"/>
    <text x="0" y="95" text-anchor="middle" font-size="40" font-weight="800" fill="${C.night}">IV-AI</text>
  </g>`;
}
const clock = (x, y, r = 60, col = C.star) => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="none" stroke="${col}" stroke-width="${r / 8}"/><line x1="0" y1="0" x2="0" y2="${-r * 0.65}" stroke="${col}" stroke-width="${r / 10}" stroke-linecap="round"/><line x1="0" y1="0" x2="${r * 0.45}" y2="0" stroke="${col}" stroke-width="${r / 10}" stroke-linecap="round"/></g>`;
const chip = (x, y, t, col = C.mari, fs = 50) => { const w = t.length * fs * 0.56 + 60; return `<g><rect x="${x - w / 2}" y="${y - fs}" width="${w}" height="${fs * 1.5}" rx="${fs * 0.75}" fill="${C.abyss}" opacity="0.85" stroke="${col}" stroke-width="4"/><text x="${x}" y="${y + fs * 0.12}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${col}">${esc(t)}</text></g>`; };
const big = (x, y, t, col = C.star, fs = 96) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="800" fill="${col}">${esc(t)}</text>`;
const plane = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M-70 0 L60 -8 Q80 0 60 8 Z" fill="${C.star}"/><path d="M-10 -4 L-40 -50 L-20 -50 L20 -4Z M-10 4 L-40 50 L-20 50 L20 4Z" fill="${C.star}"/><path d="M-62 -3 L-78 -26 L-68 -26 L-50 -3Z" fill="${C.star}"/></g>`;
const phoneShape = (x, y, w, h, inner = '') => `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${w / 9}" fill="#1b2350" stroke="${C.mist}" stroke-width="10"/><g>${inner}</g></g>`;
const pin = (x, y, s = 1, col = C.blue) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 C-40 -50 -40 -100 0 -100 C40 -100 40 -50 0 0Z" fill="${col}"/><circle cx="0" cy="-68" r="14" fill="${C.star}"/></g>`;
const earth = (x, y, r) => `<g><circle cx="${x}" cy="${y}" r="${r}" fill="#1f5fae"/><path d="M${x - r * 0.6} ${y - r * 0.3} q${r * 0.3} -${r * 0.4} ${r * 0.6} -${r * 0.1} t${r * 0.4} ${r * 0.3} q-${r * 0.2} ${r * 0.4} -${r * 0.5} ${r * 0.3}Z M${x - r * 0.2} ${y + r * 0.3} q${r * 0.4} -${r * 0.1} ${r * 0.5} ${r * 0.3} q-${r * 0.3} ${r * 0.3} -${r * 0.5} 0Z" fill="#3f9a5e"/><circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#9FB4FF" stroke-width="${r / 18}" opacity="0.7"/></g>`;

const SCENES = {
  party: () => `<rect width="1080" height="1920" fill="#2b1d24"/><rect y="1300" width="1080" height="620" fill="#3a2a22"/>
    ${[120, 300, 820, 960, 220].map((x, i) => `<line x1="${x}" y1="${520 + i * 30}" x2="${x + 10}" y2="${900 + i * 20}" stroke="#ddd" stroke-width="3"/><ellipse cx="${x}" cy="${470 + i * 30}" rx="62" ry="76" fill="${['#f7a8c4', '#a8d8f7', '#f7e3a8', '#c4f7a8', '#d2b4f7'][i]}" opacity="0.9"/>`).join('')}
    <rect x="160" y="680" width="760" height="130" rx="10" fill="#f4ead8"/><text x="540" y="762" text-anchor="middle" font-size="52" font-weight="800" fill="#7a2e2e">WELCOME TIME TRAVELLERS</text>
    <rect x="120" y="1180" width="840" height="60" fill="#f5f0e6"/><rect x="160" y="1240" width="40" height="200" fill="#5a3e2e"/><rect x="880" y="1240" width="40" height="200" fill="#5a3e2e"/>
    ${[260, 380, 500, 620, 740].map((x) => `<path d="M${x} 1100 l-22 -80 h44 z M${x} 1100 v60" stroke="#f5f0e6" stroke-width="5" fill="#ffe9a8" opacity="0.85"/>`).join('')}
    <circle cx="930" cy="300" r="110" fill="${C.mari}" opacity="0.18"/>`,
  envelope: () => `<rect width="1080" height="1920" fill="#2b1d24"/><rect y="1250" width="1080" height="670" fill="#f5f0e6" opacity="0.15"/>
    <path d="M300 300 C 1000 300 1000 1400 540 1400" stroke="${C.mari}" stroke-width="10" stroke-dasharray="26 22" fill="none"/>
    ${chip(300, 330, 'FUTURE', C.mist, 56)}<path d="M520 1380 l40 20 -40 20z" fill="${C.mari}"/>
    <rect x="240" y="560" width="600" height="380" rx="16" fill="#f4ead8"/><path d="M240 560 L540 770 L840 560" stroke="#c9b89a" stroke-width="10" fill="none"/>
    <g transform="rotate(-10 540 810)"><rect x="310" y="770" width="460" height="100" rx="8" fill="none" stroke="#b83232" stroke-width="8"/><text x="540" y="838" text-anchor="middle" font-size="46" font-weight="800" fill="#b83232">SENT AFTER THE PARTY</text></g>
    ${chip(540, 1560, '28 June 2009', C.star, 54)}`,
  icons: () => `${sky()}${roof()}
    ${plane(330, 400, 1.8)}${clock(330, 640, 85, C.mari)}
    ${phoneShape(330, 860, 150, 230, pin(0, 40, 0.8, C.blue))}`,
  'earth-ray': () => `${sky()}${earth(540, 700, 300)}
    <ellipse cx="540" cy="700" rx="430" ry="150" fill="none" stroke="${C.star}" stroke-width="10" opacity="0.85" transform="rotate(-18 540 700)"/>
    <circle cx="930" cy="580" r="26" fill="#fff"/><circle cx="930" cy="580" r="60" fill="#fff" opacity="0.25"/>
    ${big(540, 1500, '1 → 7.5', C.mari, 150)}`,
  rooftop: () => `${sky()}${city(1400)}${roof()}`,
  'rooftop-plane': () => `${sky()}${city(1400)}${roof()}${plane(560, 420, 1.6, -8)}<circle cx="640" cy="404" r="14" fill="#ff5050"/>${clock(470, 300, 40, C.mari)}`,
  'rooftop-tower': () => `${sky()}<rect x="420" y="380" width="240" height="1100" fill="#1d1838"/>${Array.from({ length: 12 }, (_, i) => `<rect x="450" y="${420 + i * 88}" width="180" height="40" fill="${C.mari}" opacity="${i === 0 ? 0.9 : 0.25}"/>`).join('')}${clock(540, 330, 46, C.mari)}${roof()}`,
  'train-clock': () => `${sky()}<rect y="1530" width="1080" height="20" fill="${C.mist}"/>
    <rect x="-40" y="1340" width="1160" height="190" rx="30" fill="#2f4f8f"/>${[60, 280, 500, 720, 940].map((x) => `<rect x="${x}" y="1370" width="120" height="80" rx="10" fill="${C.mari}" opacity="0.5"/>`).join('')}
    <rect x="340" y="420" width="400" height="22" rx="8" fill="${C.mist}"/><rect x="340" y="960" width="400" height="22" rx="8" fill="${C.mist}"/>
    <line x1="540" y1="445" x2="540" y2="955" stroke="#fff" stroke-width="8" stroke-dasharray="20 14"/><circle cx="540" cy="640" r="26" fill="#fff"/><circle cx="540" cy="640" r="70" fill="#fff" opacity="0.2"/>`,
  'train-torch': () => `${sky()}<rect x="-40" y="1300" width="1160" height="190" rx="30" fill="#2f4f8f"/>
    <path d="M300 1360 L1080 1250 L1080 1470 Z" fill="#fff6c8" opacity="0.35"/>
    ${big(300, 600, 'c', C.star, 200)}${big(780, 600, 'c', C.star, 200)}${big(540, 600, '+', C.coral, 200)}
    <line x1="470" y1="460" x2="610" y2="640" stroke="${C.abyss}" stroke-width="18"/>
    <text x="300" y="700" text-anchor="middle" font-size="44" fill="${C.mist}">TRAIN</text><text x="780" y="700" text-anchor="middle" font-size="44" fill="${C.mist}">PLATFORM</text>`,
  zigzag: () => `<rect width="1080" height="1920" fill="${C.night}"/>
    <text x="540" y="300" text-anchor="middle" font-size="48" font-weight="700" fill="${C.mist}">INSIDE</text>
    <rect x="390" y="330" width="300" height="16" fill="${C.mist}"/><rect x="390" y="580" width="300" height="16" fill="${C.mist}"/><line x1="540" y1="346" x2="540" y2="580" stroke="#fff" stroke-width="8"/>
    <text x="540" y="680" text-anchor="middle" font-size="48" font-weight="700" fill="${C.mist}">OUTSIDE</text>
    <rect x="60" y="710" width="960" height="16" fill="${C.mist}"/><rect x="60" y="950" width="960" height="16" fill="${C.mist}"/>
    <polyline points="80,726 280,950 480,726 680,950 880,726 1000,860" fill="none" stroke="#fff" stroke-width="8"/>`,
  globe: () => `${sky()}${earth(540, 820, 280)}
    <ellipse cx="540" cy="820" rx="440" ry="130" fill="none" stroke="${C.blue}" stroke-width="8" stroke-dasharray="24 16" transform="rotate(-14 540 820)"/>
    <ellipse cx="540" cy="820" rx="440" ry="130" fill="none" stroke="${C.mari}" stroke-width="8" stroke-dasharray="24 16" transform="rotate(14 540 820)"/>
    ${plane(140, 720, 0.9, -30)}${plane(950, 720, 0.9, 150)}${clock(140, 640, 26, C.mari)}${clock(950, 640, 26, C.mari)}`,
  readout: () => `<rect width="1080" height="1920" fill="${C.night}"/>
    <rect x="90" y="420" width="900" height="260" rx="28" fill="${C.panel}" stroke="${C.blue}" stroke-width="6"/>${big(540, 580, 'EAST −59 ns', C.blue, 110)}<text x="540" y="650" text-anchor="middle" font-size="40" fill="${C.mist}">Einstein's prediction −40 ±23</text>
    <rect x="90" y="740" width="900" height="260" rx="28" fill="${C.panel}" stroke="${C.mari}" stroke-width="6"/>${big(540, 900, 'WEST +273 ns', C.mari, 110)}<text x="540" y="970" text-anchor="middle" font-size="40" fill="${C.mist}">Einstein's prediction +275 ±21</text>
    <text x="540" y="1500" text-anchor="middle" font-size="44" fill="${C.mist}">1 ns = one billionth of a second</text>`,
  'sky-rays': () => `${sky()}${Array.from({ length: 16 }, () => { const x = 80 + rnd() * 920; const l = 300 + rnd() * 700; return `<line x1="${x.toFixed(0)}" y1="${(40 + rnd() * 120).toFixed(0)}" x2="${(x + (rnd() - 0.5) * 120).toFixed(0)}" y2="${(160 + l).toFixed(0)}" stroke="${C.glow}" stroke-width="5" opacity="0.65"/>`; }).join('')}
    <rect y="0" width="1080" height="70" fill="${C.blue}" opacity="0.25"/>${city(1500)}${roof()}`,
  muon: () => `<rect width="1080" height="1920" fill="${C.night}"/>
    <line x1="180" y1="200" x2="180" y2="1500" stroke="${C.mist}" stroke-width="6"/>${[0, 1, 2, 3, 4, 5].map((i) => `<line x1="160" y1="${200 + i * 260}" x2="200" y2="${200 + i * 260}" stroke="${C.mist}" stroke-width="6"/>`).join('')}
    <text x="210" y="190" font-size="40" fill="${C.mist}">top of the atmosphere</text>
    <line x1="560" y1="230" x2="560" y2="520" stroke="${C.coral}" stroke-width="10" stroke-dasharray="20 16"/><text x="600" y="530" font-size="44" fill="${C.coral}">~660 m: gone?</text>
    <line x1="760" y1="230" x2="760" y2="1450" stroke="${C.glow}" stroke-width="10"/><circle cx="760" cy="1450" r="22" fill="${C.glow}"/>
    <path d="M0 1500 L250 1260 L420 1500 Z" fill="#1d1838"/><path d="M600 1500 V1400 H680 V1360 H760 V1420 H860 V1380 H1080 V1500Z" fill="#1d1838"/>
    <text x="210" y="1560" font-size="38" fill="${C.mist}">Echo Lake 3,240 m · Denver 1,616 m</text>`,
  headfeet: () => `${sky()}${roof()}${ishu(540, 760, 1.35)}${clock(820, 620, 50, C.mari)}<text x="890" y="560" font-size="50" font-weight="800" fill="${C.mari}">+ns</text>${clock(820, 1460, 50, C.mist)}`,
  grid: () => `<rect width="1080" height="1920" fill="${C.night}"/>${Array.from({ length: 11 }, (_, i) => { const y = 300 + i * 62; const d = 200 * Math.exp(-((i - 5) ** 2) / 6); return `<path d="M60 ${y} Q540 ${y + d} 1020 ${y}" stroke="${C.line}" stroke-width="5" fill="none"/>`; }).join('')}
    ${Array.from({ length: 9 }, (_, i) => { const x = 140 + i * 100; const d = 220 * Math.exp(-((i - 4) ** 2) / 4); return `<path d="M${x} 290 Q${x} ${620 + d} ${x} 940" stroke="${C.line}" stroke-width="5" fill="none"/>`; }).join('')}
    ${earth(540, 700, 110)}${clock(190, 380, 40, C.mist)}${clock(890, 380, 40, C.mist)}${clock(540, 880, 40, C.coral)}`,
  tower: () => `${sky()}<rect x="330" y="220" width="420" height="1380" fill="#1d1838" stroke="${C.line}" stroke-width="6"/>${Array.from({ length: 14 }, (_, i) => `<line x1="330" y1="${300 + i * 92}" x2="750" y2="${300 + i * 92}" stroke="${C.line}" stroke-width="4"/>`).join('')}
    ${clock(540, 260, 44, C.mari)}<text x="620" y="280" font-size="48" font-weight="800" fill="${C.mari}">+</text>${clock(540, 1540, 44, C.mist)}<rect y="1600" width="1080" height="320" fill="#120e26"/>`,
  'pocket-phone': () => `${sky()}${city(1400)}${roof()}${phoneShape(540, 760, 260, 440, pin(0, 60, 1.2, C.blue))}`,
  phone: () => `<rect width="1080" height="1920" fill="${C.night}"/>${phoneShape(540, 900, 640, 1180, `
    <path d="M-280 -300 L280 -100 M-280 200 L280 0 M-100 -560 L60 560" stroke="${C.mist}" stroke-width="22" opacity="0.5"/>
    <path d="M-40 -20 C 40 120 120 180 220 330" stroke="${C.coral}" stroke-width="12" stroke-dasharray="22 14" fill="none"/>${pin(220, 360, 1.3, C.blue)}`)}`,
  rings: () => `${sky()}${[150, 400, 680, 930].map((x) => `<rect x="${x - 34}" y="200" width="68" height="48" fill="${C.foil}"/><rect x="${x - 90}" y="212" width="50" height="24" fill="#2B55B8"/><rect x="${x + 40}" y="212" width="50" height="24" fill="#2B55B8"/>
    ${[260, 520, 800].map((r) => `<circle cx="${x}" cy="224" r="${r}" fill="none" stroke="${C.glow}" stroke-width="4" opacity="0.35"/>`).join('')}`).join('')}
    <rect x="80" y="1320" width="920" height="360" rx="20" fill="#1b2350"/>${pin(560, 1520, 1.2, C.blue)}<line x1="560" y1="1600" x2="700" y2="1600" stroke="${C.mari}" stroke-width="10"/>`,
  balance: () => `<rect width="1080" height="1920" fill="${C.night}"/><line x1="540" y1="420" x2="540" y2="960" stroke="${C.mist}" stroke-width="16"/><path d="M440 960 h200 l-40 -60 h-120z" fill="${C.mist}"/>
    <g transform="rotate(-9 540 460)"><line x1="200" y1="460" x2="880" y2="460" stroke="${C.mist}" stroke-width="16"/>
    <path d="M200 460 L110 720 H290 Z" fill="none" stroke="${C.mist}" stroke-width="5"/><path d="M880 460 L790 720 H970 Z" fill="none" stroke="${C.mist}" stroke-width="5"/>
    <text x="200" y="800" text-anchor="middle" font-size="44" font-weight="700" fill="${C.blue}">SPEED −7</text><text x="880" y="800" text-anchor="middle" font-size="44" font-weight="700" fill="${C.mari}">GRAVITY +45</text></g>
    ${big(540, 1480, '+38 µs / day', C.mari, 110)}`,
  ticket: () => `${sky()}${roof()}<g transform="rotate(-8 540 620)"><rect x="200" y="480" width="680" height="280" rx="24" fill="#f4ead8"/><line x1="380" y1="480" x2="380" y2="760" stroke="#c9b89a" stroke-width="6" stroke-dasharray="14 10"/>
    <text x="630" y="650" text-anchor="middle" font-size="84" font-weight="800" fill="${C.night}">→ FUTURE</text></g>`,
  calendars: () => `${sky()}${[[290, 'ROCKET', '1 YEAR', C.blue, '#fff'], [790, 'EARTH', '10 YEARS', C.mari, C.night]].map(([x, h, v, c, t]) => `<rect x="${x - 220}" y="520" width="440" height="400" rx="22" fill="#f4ead8"/><rect x="${x - 220}" y="520" width="440" height="90" rx="22" fill="${c}"/><text x="${x}" y="583" text-anchor="middle" font-size="46" font-weight="800" fill="${t}">${h}</text>${big(x, 820, v, C.night, 92)}`).join('')}
    <g transform="translate(760 1500) rotate(-40)"><path d="M0 -120 Q40 -60 40 60 H-40 Q-40 -60 0 -120Z" fill="${C.mist}"/><path d="M-20 60 L0 160 L20 60Z" fill="${C.mari}"/></g>`,
  iss: () => `${sky()}<rect x="140" y="520" width="800" height="26" fill="${C.mist}"/>${[160, 300, 680, 820].map((x) => `<rect x="${x}" y="380" width="110" height="300" fill="#2B55B8" stroke="#7FA6FF" stroke-width="4"/>`).join('')}<rect x="460" y="480" width="160" height="110" rx="20" fill="#d9dce8"/>
    <text x="540" y="780" text-anchor="middle" font-size="40" fill="${C.mist}">(NASA photo: credit on screen)</text>
    ${clock(540, 1420, 100, C.mari)}${big(540, 1640, '≈ 0.0045 s', C.mari, 90)}`,
  twins: () => `${sky()}${roof()}${ishu(340, 1400, 0.72)}${ishu(760, 1400, 0.72, true)}${big(540, 820, '+9 YEARS', C.mari, 120)}`,
  door: () => `<rect width="1080" height="1920" fill="${C.night}"/><rect x="300" y="380" width="480" height="1120" fill="#050712" stroke="${C.mari}" stroke-width="10"/>
    <path d="M300 380 L180 450 V1430 L300 1500Z" fill="#3a2a22"/><text x="540" y="340" text-anchor="middle" font-size="64" font-weight="800" fill="${C.mari}">PAST</text>
    <g transform="rotate(8 540 700)"><rect x="380" y="620" width="320" height="140" rx="16" fill="#f4ead8"/><text x="540" y="712" text-anchor="middle" font-size="56" font-weight="800" fill="${C.night}">← PAST ?</text></g>`,
  milkyway: () => `${sky()}<ellipse cx="540" cy="520" rx="760" ry="170" fill="#c9c2ff" opacity="0.22" transform="rotate(-35 540 520)"/><ellipse cx="540" cy="520" rx="620" ry="70" fill="#fff" opacity="0.16" transform="rotate(-35 540 520)"/>${stars(120, 1100)}${roof()}`,
  wormhole: () => `<rect width="1080" height="1920" fill="${C.night}"/>
    <path d="M140 300 Q540 360 940 300 Q620 420 600 700 V1200 Q620 1480 940 1600 Q540 1540 140 1600 Q460 1480 480 1200 V700 Q460 420 140 300Z" fill="#26245A" stroke="${C.glow}" stroke-width="5" opacity="0.9"/>
    <ellipse cx="540" cy="300" rx="400" ry="60" fill="none" stroke="${C.glow}" stroke-width="6"/><ellipse cx="540" cy="1600" rx="400" ry="60" fill="none" stroke="${C.glow}" stroke-width="6"/>
    ${big(540, 860, 'IF', C.mari, 240)}`,
  stamp: () => `<rect width="1080" height="1920" fill="${C.night}"/><g transform="rotate(-12 540 520)"><rect x="140" y="390" width="800" height="260" rx="20" fill="none" stroke="${C.coral}" stroke-width="14"/>${big(540, 560, 'CONJECTURE', C.coral, 120)}</g>
    <text x="540" y="840" text-anchor="middle" font-size="50" fill="${C.star}">an educated guess, not proof</text>${chip(540, 930, 'Hawking, 1992', C.mist, 46)}`,
  sun: () => `<rect width="1080" height="1920" fill="${C.abyss}"/>${stars(60, 1900)}<circle cx="540" cy="340" r="200" fill="#ffcf5a"/><circle cx="540" cy="340" r="290" fill="#ffcf5a" opacity="0.18"/>
    <line x1="540" y1="560" x2="540" y2="1380" stroke="#fff" stroke-width="6" stroke-dasharray="18 18"/><circle cx="540" cy="900" r="20" fill="#fff"/>${earth(540, 1500, 90)}${big(780, 920, '≈ 8.3 min', C.mari, 70)}`,
  'sun-out': () => `<rect width="1080" height="1920" fill="${C.abyss}"/>${stars(80, 1900)}<circle cx="540" cy="560" r="220" fill="none" stroke="#ffcf5a" stroke-width="8" stroke-dasharray="26 22" opacity="0.7"/>${big(540, 620, '?', '#ffcf5a', 200)}${roof()}`,
  andromeda: () => `<rect width="1080" height="1920" fill="${C.abyss}"/>${stars(110, 1900)}
    <g transform="rotate(-38 540 560)"><ellipse cx="540" cy="560" rx="460" ry="120" fill="#b9a8ff" opacity="0.25"/><ellipse cx="540" cy="560" rx="300" ry="70" fill="#e8dcff" opacity="0.35"/><ellipse cx="540" cy="560" rx="90" ry="34" fill="#fff8e8" opacity="0.9"/></g>
    <line x1="900" y1="1330" x2="900" y2="1680" stroke="${C.mist}" stroke-width="6"/><text x="880" y="1345" text-anchor="end" font-size="40" fill="${C.mist}">today</text><text x="880" y="1680" text-anchor="end" font-size="40" fill="${C.mari}">2.5 million years ago</text>`,
};

function panel(p, part) {
  const draw = SCENES[p.draw];
  if (!draw) throw new Error(`no scene for draw=${p.draw} (${p.id})`);
  let chars = '';
  const ch = p.chars || [];
  const low = ['ticket', 'pocket-phone', 'sun-out', 'rooftop-plane', 'rooftop-tower'].includes(p.draw);
  if (ch.includes('ivai') && ch.includes('ishu')) chars = (low ? ivai(860, 1480, 0.6) : ivai(760, 640, 0.95)) + ishu(low ? 240 : 300, 1450, 0.55);
  else if (ch.includes('ivai')) chars = ivai(540, 1540, 0.85);
  else if (ch.includes('ishu') && !['headfeet', 'twins'].includes(p.draw)) chars = ishu(p.draw === 'door' ? 540 : 230, p.draw === 'door' ? 1200 : 1450, 0.5);
  const hook = p.hook ? `<rect x="40" y="70" width="1000" height="${p.hook.length > 24 ? 270 : 170}" rx="26" fill="${C.abyss}" opacity="0.82"/>
     ${wrap(p.hook, 22).map((l, i) => `<text x="540" y="${165 + i * 96}" text-anchor="middle" font-size="84" font-weight="800" fill="${C.star}">${esc(l)}</text>`).join('')}
     <rect x="60" y="${p.hook.length > 24 ? 360 : 260}" width="190" height="64" rx="32" fill="${C.mari}"/><text x="155" y="${p.hook.length > 24 ? 405 : 305}" text-anchor="middle" font-size="40" font-weight="800" fill="${C.night}">HINDI</text>` : '';
  const label = p.text && !p.tease ? chip(540, p.hook ? 1380 : 150, p.text, C.mari, 44) : '';
  const cap = wrap(p.caption, 26).slice(0, 2);
  const capSvg = `<rect x="40" y="985" width="1000" height="300" rx="30" fill="${C.abyss}" opacity="0.62"/><text x="540" y="1040" text-anchor="middle" font-size="40" font-weight="800" fill="${C.mari}" letter-spacing="3">${esc(p.speaker.toUpperCase())}</text>
    ${cap.map((l, i) => `<text x="540" y="${1130 + i * 80}" text-anchor="middle" font-size="64" font-weight="800" fill="${C.star}" stroke="${C.abyss}" stroke-width="14" paint-order="stroke">${esc(l)}${i === 1 && wrap(p.caption, 26).length > 2 ? '…' : ''}</text>`).join('')}`;
  const pill = p.tease ? `<rect x="240" y="1745" width="600" height="96" rx="48" fill="${C.mari}"/><text x="540" y="1809" text-anchor="middle" font-size="48" font-weight="800" fill="${C.night}">${esc(p.text)}</text>` : '';
  const partChip = `<rect x="860" y="${p.hook ? 470 : 60}" width="180" height="60" rx="30" fill="${C.abyss}" opacity="0.8" stroke="${C.line}" stroke-width="3"/><text x="950" y="${p.hook ? 512 : 102}" text-anchor="middle" font-size="36" font-weight="700" fill="${C.mist}">PART ${part}/7</text>`;
  return `<figure class="panel"><svg viewBox="0 0 1080 1920" width="216" height="384">${draw()}${chars}${hook}${label}${capSvg}${pill}${partChip}
    </svg>
    <figcaption><b>${esc(p.id)}</b> · ${p.t.toFixed(1)} s<br>${esc(p.label)}</figcaption></figure>`;
}
function wrap(s, n) {
  const out = []; let cur = '';
  for (const w of String(s).split(/\s+/)) { if ((cur + ' ' + w).trim().length > n && cur) { out.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); }
  if (cur) out.push(cur); return out;
}

const rows = data.parts.map((pt) => `<section class="row"><div class="meta"><div class="pn">PART ${pt.num}</div><div class="ch">${esc(pt.chapter)}</div>
  <div class="len">Short ${pt.len.toFixed(0)} s</div><div class="ti">${esc(pt.title.split(' | ')[0])}</div><div class="hk">Hook: "${esc(pt.hook)}"</div></div>
  <div class="panels">${pt.panels.map((p) => panel(p, pt.num)).join('')}</div></section>`).join('');

const fontDir = '../../brand/fonts/';
const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Brahmand Week 1 Storyboard</title>
<style>
@font-face{font-family:Mukta;src:url(${fontDir}Mukta-ExtraBold.ttf);font-weight:800}
@font-face{font-family:Mukta;src:url(${fontDir}Mukta-SemiBold.ttf);font-weight:700}
@font-face{font-family:Mukta;src:url(${fontDir}Mukta-Medium.ttf);font-weight:500}
:root{--bg:${C.abyss};--card:${C.night};--ink:${C.star};--mute:${C.mist};--acc:${C.mari};--line:${C.line}}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font-family:Mukta,system-ui,sans-serif;width:1720px;padding:36px 40px}
svg text{font-family:Mukta,system-ui,sans-serif}
header{display:flex;justify-content:space-between;align-items:flex-end;border-bottom:2px solid var(--line);padding-bottom:16px;margin-bottom:20px}
h1{font-size:40px;margin:0;font-weight:800}h1 span{color:var(--acc)}.sub{color:var(--mute);font-size:18px;max-width:900px;line-height:1.35}
.legend{display:flex;gap:18px;align-items:center;color:var(--mute);font-size:16px}
.row{display:flex;gap:20px;padding:18px 0;border-bottom:1px solid var(--line)}
.meta{width:230px;flex:none}.pn{font-size:30px;font-weight:800;color:var(--acc)}.ch{font-size:20px;font-weight:700;line-height:1.2;margin:4px 0 8px}
.len{font-size:16px;color:var(--mute)}.ti{font-size:15px;margin-top:8px;line-height:1.3}.hk{font-size:15px;color:var(--mute);margin-top:6px}
.panels{display:flex;gap:18px;flex-wrap:nowrap}.panel{margin:0;width:216px}.panel svg{display:block;border-radius:14px;border:2px solid var(--line);background:${C.night}}
figcaption{font-size:14px;color:var(--mute);margin-top:6px;line-height:1.3}figcaption b{color:var(--ink)}
footer{color:var(--mute);font-size:15px;margin-top:18px;line-height:1.4}
</style></head><body>
<header><div><h1>Brahmand Ep 01 <span>· Time Travel</span> · week 1 storyboard</h1>
<div class="sub">Key frames of the 7 daily parts (9:16 Shorts and Reels; each also renders 16:9 as a chapter of the Saturday long video). Times are inside each Short, computed from the script, not measured. Hook text, labels and captions are English / Roman, as they will appear on screen; the dark band marks the caption zone (y 1060 to 1300 on 1920).</div></div>
<div class="legend"><svg viewBox="-200 -150 400 700" width="44" height="76">${ishu(0, 0, 0.8)}</svg>Ishu (placeholder)<svg viewBox="-250 -300 500 450" width="70" height="63">${ivai(0, 0, 0.9)}</svg>IV-AI (placeholder)</div></header>
${rows}
<footer>Silhouettes only: Ishu's and IV-AI's final designs are not approved yet (Ishan, 27 Oct). Every shot, line, kit asset and 9:16 note: STORYBOARD.md. Generated from src/parts.src by gen_parts.py and storyboard-sheet.mjs.</footer>
</body></html>`;
writeFileSync(join(OUT, 'storyboard-sheet.html'), html);

const require = createRequire(join(OUT, '../../brand/src/package.json'));
const { chromium } = require('playwright');
const exe = process.env.HYPERFRAMES_BROWSER_PATH || '/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell';
const browser = await chromium.launch({ executablePath: exe });
const page = await browser.newPage({ viewport: { width: 1720, height: 1000 }, deviceScaleFactor: 1.5 });
await page.goto(pathToFileURL(join(OUT, 'storyboard-sheet.html')).href);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: join(OUT, 'storyboard-sheet.png'), fullPage: true });
const size = await page.evaluate(() => [document.body.scrollWidth, document.body.scrollHeight]);
await browser.close();
console.log('storyboard-sheet.png', size.join(' x '), 'css px at 1.5x;', data.parts.map((p) => `P${p.num}:${p.panels.length}`).join(' '));
