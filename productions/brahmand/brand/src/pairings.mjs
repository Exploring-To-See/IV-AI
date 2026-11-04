// The first step of the cast brief: three pairings sketched on one sheet, before picking one.
// Rough line sketches on purpose (silhouette and idea, not finished art). The pick is A; reasons in cast/README.md.
import { color as C } from './tokens.mjs';
import { textLine, at, svgDoc, starfield, f } from './art.mjs';

const ink = `fill="none" stroke="${C.starlight}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"`;
const acc = `fill="none" stroke="${C.marigold}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"`;
const fillA = `fill="${C.marigold}" fill-opacity="0.25" stroke="${C.marigold}" stroke-width="6" stroke-linejoin="round"`;

// A: Tara (stargazer) + Pathik (battered probe)
const sketchA = `<g transform="translate(150,330)">` +
  `<circle cx="0" cy="-200" r="38" ${ink}/><circle cx="0" cy="-130" r="72" ${ink}/>` +
  `<path d="M-72,-150 C-70,-220 70,-220 72,-150" ${ink}/><circle cx="-24" cy="-130" r="6" fill="${C.starlight}"/><circle cx="24" cy="-130" r="6" fill="${C.starlight}"/><path d="M-14,-100 Q0,-92 14,-100" ${ink}/>` +
  `<path d="M-60,-50 Q0,-30 60,-50" ${acc}/><path d="M40,-40 L60,40" ${acc}/>` +
  `<path d="M-80,-40 L-90,160 L90,160 L80,-40 Z" ${ink}/><rect x="-36" y="0" width="30" height="36" rx="8" ${ink}/><rect x="6" y="0" width="30" height="36" rx="8" ${ink}/>` +
  `<path d="M80,-30 Q140,10 120,-80" ${ink}/><path d="M-50,160 L-50,270 M50,160 L50,270" ${ink}/></g>` +
  `<g transform="translate(470,300)">` +
  `<rect x="-90" y="-80" width="180" height="170" rx="20" ${ink}/><circle cx="0" cy="0" r="62" ${ink}/>` +
  `<rect x="-26" y="-22" width="14" height="26" rx="7" fill="${C.starlight}"/><rect x="12" y="-22" width="14" height="26" rx="7" fill="${C.starlight}"/><path d="M-18,24 Q0,32 18,24" ${ink}/>` +
  `<path d="M-80,-150 Q0,-90 80,-150 Z" ${ink}/><path d="M0,-80 L0,-110" ${ink}/>` +
  `<rect x="-250" y="-40" width="120" height="80" ${ink}/><path d="M-130,0 L-90,0" ${ink}/><path d="M90,-60 L120,-60 L150,-90 L140,-40 L120,-30" ${ink}/>` +
  `<path d="M60,60 L70,80 M-60,60 L-70,80" ${ink}/><path d="M100,40 Q160,40 180,-20" ${acc}/><path d="M-60,70 L-30,50 M40,-70 L60,-50" ${ink} stroke-opacity="0.6"/></g>`;
// B: Kishore (chaiwala turned astronomer) + Doorbeen (a talking telescope)
const sketchB = `<g transform="translate(160,330)">` +
  `<circle cx="0" cy="-130" r="72" ${ink}/><path d="M-30,-104 Q-15,-92 0,-104 Q15,-92 30,-104" ${ink}/><circle cx="-24" cy="-140" r="6" fill="${C.starlight}"/><circle cx="24" cy="-140" r="6" fill="${C.starlight}"/>` +
  `<path d="M-72,-150 Q0,-230 72,-150" ${ink}/><path d="M-80,-40 L-90,160 L90,160 L80,-40 Z" ${ink}/><path d="M-50,-30 L-50,150 L50,150 L50,-30" ${acc}/>` +
  `<path d="M90,20 Q130,20 140,60" ${ink}/><path d="M120,60 L170,60 L160,110 L130,110 Z" ${fillA}/><path d="M-50,160 L-50,270 M50,160 L50,270" ${ink}/></g>` +
  `<g transform="translate(480,330)"><path d="M-40,-160 L120,-260 L150,-210 L-10,-110 Z" ${ink}/><circle cx="60" cy="-190" r="10" fill="${C.starlight}"/><circle cx="90" cy="-208" r="10" fill="${C.starlight}"/><path d="M70,-160 Q90,-160 100,-176" ${ink}/>` +
  `<path d="M-25,-135 L-25,0 M-25,0 L-90,240 M-25,0 L40,240 M-25,0 L-25,250" ${ink}/><ellipse cx="135" cy="-235" rx="18" ry="30" transform="rotate(-32 135 -235)" ${ink}/></g>`;
// C: Raju (auto-rickshaw driver) + Ketu (a comet)
const sketchC = `<g transform="translate(160,330)">` +
  `<circle cx="0" cy="-130" r="72" ${ink}/><path d="M-80,-170 L80,-170 L60,-215 L-60,-215 Z" ${ink}/><circle cx="-24" cy="-130" r="6" fill="${C.starlight}"/><circle cx="24" cy="-130" r="6" fill="${C.starlight}"/>` +
  `<path d="M-30,-98 Q0,-84 30,-98" ${ink}/><path d="M-80,-40 L-90,160 L90,160 L80,-40 Z" ${ink}/><path d="M-200,170 Q-200,40 -60,20" ${acc}/><path d="M-220,170 L180,170" ${acc}/>` +
  `<circle cx="-150" cy="200" r="30" ${ink}/><circle cx="130" cy="200" r="30" ${ink}/></g>` +
  `<g transform="translate(470,220)"><circle cx="0" cy="0" r="66" ${fillA}/><circle cx="-20" cy="-8" r="7" fill="${C.starlight}"/><circle cx="20" cy="-8" r="7" fill="${C.starlight}"/><path d="M-16,22 Q0,32 16,22" ${ink}/>` +
  `<path d="M50,-40 Q180,-70 260,-160 M60,0 Q200,0 300,-80 M50,40 Q190,70 290,10" ${acc}/></g>`;

const notes = {
  A: { t: 'A · Tara + Pathik (picked)', who: 'Stargazer (curious) + battered probe (knows)', l: ['+ fits all 3 pillars: cosmos, tech, AI', '+ two very different silhouettes, read at 64 px', '+ screen face = clean lip sync; adult, warm, funny', '- a probe with a face must not claim real missions'] },
  B: { t: 'B · Kishore + Doorbeen', who: 'Chaiwala-astronomer (knows) + telescope (curious)', l: ['+ very Indian, warm, a story of a self-taught man', '- chai overlaps Chai Pe AI (Botu, Kulhad Dadi)', '- telescope is a static prop: weak poses, no point', '- cosmos only; tech and AI feel forced'] },
  C: { t: 'C · Raju + Ketu', who: 'Auto-rickshaw driver (curious) + a comet (knows)', l: ['+ funny, street-level, instantly Indian', '- comet has no hands, tail breaks small sizes', '- reads younger and more comic than the brief', '- cosmos only; a comet explaining UPI is odd'] },
};
export function pairingsSVG() {
  const W = 2400, H = 1350, PW = 760;
  let inner = `<rect width="${W}" height="${H}" fill="${C.night}"/>` + starfield(W, H, 160, 21);
  const title = textLine('Cast: three pairings, one sheet (sketch)', 56, C.starlight, 'display');
  inner += at(40, 36, title);
  ['A', 'B', 'C'].forEach((k, i) => {
    const x = 40 + i * (PW + 20), y = 130;
    const pick = k === 'A';
    inner += `<rect x="${x}" y="${y}" width="${PW}" height="1180" rx="28" fill="${C.panel}" stroke="${pick ? C.marigold : C.line}" stroke-width="${pick ? 8 : 3}"/>`;
    inner += `<g transform="translate(${x + 40},${y + 60})">${{ A: sketchA, B: sketchB, C: sketchC }[k]}</g>`;
    const n = notes[k];
    inner += at(x + 40, y + 720, textLine(n.t, 44, pick ? C.marigold : C.starlight, 'display'));
    inner += at(x + 40, y + 800, textLine(n.who, 26, C.mist, 'body'));
    n.l.forEach((s, j) => { inner += at(x + 40, y + 870 + j * 62, textLine(s, 30, s.startsWith('+') ? C.starlight : C.mist, 'body')); });
  });
  return svgDoc(W, H, inner, 'Brahmand cast pairings sketch');
}
