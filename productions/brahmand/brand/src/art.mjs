// Shared artwork for the brand kit: starfields, the ringed planet, the black hole + clock,
// the wordmark (with the anusvara dot of ब्रह्मांड turned into a marigold planet), and helpers.
import { color as C, art as A } from './tokens.mjs';
import { textPath } from './text.mjs';
import { CAST } from './cast.mjs';

export const f = (n) => +(+n).toFixed(1);
export const svgDoc = (w, h, inner, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}"><title>${title}</title>${inner}</svg>\n`;
export const at = (x, y, el, cls = '') => `<g${cls ? ` class="${cls}"` : ''} transform="translate(${f(x)},${f(y)})">${el.svg}</g>`;

// Deterministic random so every rebuild is identical
export function rng(seed) { let s = seed >>> 0; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }
export function starfield(w, h, n, seed = 7, { avoid = null } = {}) {
  const r = rng(seed); let out = '';
  for (let i = 0; i < n; i++) {
    const x = r() * w, y = r() * h, s = r();
    if (avoid && x > avoid.x && x < avoid.x + avoid.w && y > avoid.y && y < avoid.y + avoid.h && s < 0.9) continue;
    const rad = s > 0.97 ? 3.2 : s > 0.85 ? 2.2 : 1.3;
    const op = 0.35 + r() * 0.6;
    if (s > 0.985) out += sparkle(x, y, 9 + r() * 6, C.starlight, op);
    else out += `<circle cx="${f(x)}" cy="${f(y)}" r="${rad}" fill="${C.starlight}" fill-opacity="${op.toFixed(2)}"/>`;
  }
  return out;
}
export function sparkle(cx, cy, s, fill = C.marigold, op = 1) {
  const q = 0.16;
  return `<path d="M${f(cx)},${f(cy - s)} Q${f(cx + s * q)},${f(cy - s * q)} ${f(cx + s)},${f(cy)} Q${f(cx + s * q)},${f(cy + s * q)} ${f(cx)},${f(cy + s)} Q${f(cx - s * q)},${f(cy + s * q)} ${f(cx - s)},${f(cy)} Q${f(cx - s * q)},${f(cy - s * q)} ${f(cx)},${f(cy - s)} Z" fill="${fill}" fill-opacity="${op}"/>`;
}
// A ringed gas giant. (cx, cy) centre, r radius, tilt of the ring in degrees.
export function ringedPlanet(cx, cy, r, tilt = -18, uid = 'p') {
  const ringBack = `<ellipse cx="0" cy="0" rx="${r * 1.85}" ry="${r * 0.42}" fill="none" stroke="${C.marigold}" stroke-opacity="0.55" stroke-width="${r * 0.12}"/>`;
  const ringFront = `<path d="M${-r * 1.85},0 A${r * 1.85},${r * 0.42} 0 0 0 ${r * 1.85},0" fill="none" stroke="${C.marigold}" stroke-width="${r * 0.12}"/>` +
    `<path d="M${-r * 1.62},${r * 0.06} A${r * 1.62},${r * 0.33} 0 0 0 ${r * 1.62},${r * 0.06}" fill="none" stroke="${C.marigold}" stroke-opacity="0.5" stroke-width="${r * 0.04}"/>`;
  return `<g transform="translate(${f(cx)},${f(cy)}) rotate(${tilt})">` + ringBack +
    `<defs><clipPath id="clip-${uid}"><circle cx="0" cy="0" r="${r}"/></clipPath></defs>` +
    `<circle cx="0" cy="0" r="${r}" fill="${A.violet}"/>` +
    `<g clip-path="url(#clip-${uid})">` +
    `<rect x="${-r}" y="${-r * 0.55}" width="${r * 2}" height="${r * 0.22}" fill="#8466E8"/>` +
    `<rect x="${-r}" y="${r * 0.05}" width="${r * 2}" height="${r * 0.3}" fill="#5A3CC0"/>` +
    `<rect x="${-r}" y="${r * 0.55}" width="${r * 2}" height="${r * 0.14}" fill="#8466E8"/>` +
    `<circle cx="${r * 0.55}" cy="${r * 0.35}" r="${r * 1.05}" fill="${C.abyss}" fill-opacity="0.35"/>` +
    `</g>` + ringFront + `</g>`;
}
// Black hole with a lensed accretion disk and a clock being stretched into it (time topics).
export function blackHoleClock(cx, cy, r) {
  const disk = (rx, ry, w, op, col) => `<ellipse cx="0" cy="0" rx="${rx}" ry="${ry}" fill="none" stroke="${col}" stroke-opacity="${op}" stroke-width="${w}"/>`;
  const clock = (x, y, s, rot, sx) => {
    let ticks = '';
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; ticks += `<path d="M${f(Math.cos(a) * 0.78 * s)},${f(Math.sin(a) * 0.78 * s)} L${f(Math.cos(a) * 0.9 * s)},${f(Math.sin(a) * 0.9 * s)}" stroke="${C.night}" stroke-width="${f(s * 0.06)}" stroke-linecap="round"/>`; }
    return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${sx},1)">` +
      `<circle r="${s * 1.08}" fill="${C.marigold}" stroke="${C.abyss}" stroke-width="${s * 0.06}"/>` +
      `<circle r="${s}" fill="${C.starlight}"/>` + ticks +
      `<path d="M0,0 L0,${-s * 0.62}" stroke="${C.night}" stroke-width="${s * 0.08}" stroke-linecap="round"/>` +
      `<path d="M0,0 L${s * 0.45},${s * 0.18}" stroke="${C.night}" stroke-width="${s * 0.08}" stroke-linecap="round"/>` +
      `<circle r="${s * 0.08}" fill="${C.night}"/>` +
      `<rect x="${-s * 0.16}" y="${-s * 1.36}" width="${s * 0.32}" height="${s * 0.22}" rx="${s * 0.06}" fill="${C.marigold}" stroke="${C.abyss}" stroke-width="${s * 0.05}"/></g>`;
  };
  // the clock's trail: smaller, fainter, more stretched copies toward the hole
  const trail = [[0.62, -0.95, 0.30, 0.25, 0.55], [0.45, -0.68, 0.22, 0.45, 0.38]]
    .map(([px, py, s, op, sx]) => `<g opacity="${op}">${clock(f(px * r), f(py * r), f(s * r), 35, sx)}</g>`).join('');
  return `<g transform="translate(${f(cx)},${f(cy)})">` +
    `<circle r="${r * 1.9}" fill="${C.marigold}" fill-opacity="0.06"/><circle r="${r * 1.45}" fill="${C.marigold}" fill-opacity="0.08"/>` +
    `<g transform="rotate(-14)">` +
    disk(r * 1.75, r * 0.42, r * 0.22, 0.35, '#FF8A3D') + disk(r * 1.55, r * 0.36, r * 0.16, 0.9, C.marigold) +
    // lensed top arc of the far side of the disk
    `<path d="M${-r * 1.08},${r * 0.05} A${r * 1.08},${r * 1.08} 0 0 1 ${r * 1.08},${r * 0.05}" fill="none" stroke="${C.marigold}" stroke-width="${r * 0.13}" stroke-opacity="0.85"/>` +
    // photon ring: the bright halo all round the shadow, thickest on top where the far disk is lensed over it
    `<circle r="${r * 1.13}" fill="none" stroke="${C.marigold}" stroke-width="${r * 0.2}"/>` +
    `<path d="M${-r * 1.2},${-r * 0.05} A${r * 1.2},${r * 1.25} 0 0 1 ${r * 1.2},${-r * 0.05}" fill="none" stroke="#FFD58A" stroke-width="${r * 0.12}"/>` +
    `<circle r="${r}" fill="#000000"/><circle r="${r * 1.02}" fill="none" stroke="#FFF1D2" stroke-width="${r * 0.035}"/>` +
    // near side of the disk passes in front of the hole
    `<path d="M${-r * 1.55},0 A${r * 1.55},${r * 0.36} 0 0 0 ${r * 1.55},0" fill="none" stroke="${C.marigold}" stroke-width="${r * 0.16}"/>` +
    `<path d="M${-r * 1.75},0 A${r * 1.75},${r * 0.42} 0 0 0 ${r * 1.75},0" fill="none" stroke="#FFD58A" stroke-width="${r * 0.05}"/>` +
    `</g>` + trail + clock(f(r * 0.95), f(-r * 1.32), f(r * 0.42), 20, 0.82) + `</g>`;
}

// ---------- wordmark ----------
// Hindi ब्रह्मांड in Anek Devanagari 800 with the anusvara dot swapped for a marigold planet; BRAHMAND under it.
export function wordmark(size, { ink = C.starlight, sub = C.mist, accent = C.marigold, latin = true } = {}) {
  const hi = textPath('ब्रह्मांड', { family: 'display', size });
  // find the dot: the small contour highest on the line
  let best = null;
  hi.glyphs.forEach((g, gi) => g.d.split(/(?=M)/).forEach((c, ci) => {
    const n = c.match(/-?[0-9.]+/g).map(Number); const xs = n.filter((_, i) => i % 2 === 0), ys = n.filter((_, i) => i % 2 === 1);
    const b = { x1: Math.min(...xs), y1: Math.min(...ys), x2: Math.max(...xs), y2: Math.max(...ys) };
    if (b.x2 - b.x1 < size * 0.3 && b.y2 - b.y1 < size * 0.3 && (!best || b.y1 < best.b.y1)) best = { gi, ci, b };
  }));
  let d = '';
  hi.glyphs.forEach((g, gi) => g.d.split(/(?=M)/).forEach((c, ci) => { if (!(best && gi === best.gi && ci === best.ci)) d += c; }));
  const dot = best.b, dcx = (dot.x1 + dot.x2) / 2, dcy = (dot.y1 + dot.y2) / 2, dr = (dot.x2 - dot.x1) * 0.62;
  const planet = `<g transform="translate(${f(dcx)},${f(dcy - dr * 0.15)})"><ellipse rx="${f(dr * 2.1)}" ry="${f(dr * 0.62)}" transform="rotate(-20)" fill="none" stroke="${accent}" stroke-width="${f(dr * 0.32)}"/>` +
    `<circle r="${f(dr)}" fill="${accent}"/>` +
    `<path d="M${f(-dr * 2.1 * Math.cos(0.35))},${f(dr * 0.2)} A${f(dr * 2.1)},${f(dr * 0.62)} 0 0 0 ${f(dr * 2.0)},${f(-dr * 0.55)}" transform="rotate(-20)" fill="none" stroke="${accent}" stroke-width="${f(dr * 0.32)}"/></g>`;
  const x1 = Math.min(hi.x1, dcx - dr * 2.1), y1 = Math.min(hi.y1, dcy - dr * 1.4), x2 = Math.max(hi.x2, dcx + dr * 2.1);
  let inner = `<path d="${d}" fill="${ink}"/>` + planet;
  let w = x2 - x1, h = hi.y2 - y1;
  if (latin) {
    const ls = size * 0.25;
    const lat = textPath('BRAHMAND', { family: 'displayWide', size: ls, tracking: ls * 0.42 });
    const lw = lat.x2 - lat.x1;
    const lx = x1 + (w - lw) / 2 - lat.x1, ly = hi.y2 + size * 0.2 - lat.y1;
    inner += `<path d="${lat.d}" fill="${sub}" transform="translate(${f(lx)},${f(ly)})"/>`;
    h = (ly + lat.y2) - y1;
  }
  return { svg: `<g transform="translate(${f(-x1)},${f(-y1)})">${inner}</g>`, w, h };
}
export function textLine(str, size, fill, family = 'body', tracking = 0) {
  const p = textPath(str, { family, size, tracking });
  return { svg: `<g transform="translate(${f(-p.x1)},${f(-p.y1)})"><path d="${p.d}" fill="${fill}"/></g>`, w: p.x2 - p.x1, h: p.y2 - p.y1 };
}

// Place a cast drawing so that its crop box lands at (x, y) with height h
export function placeCast(who, pose, box, x, y, h, opts = {}) {
  const s = h / box.h;
  const inner = CAST[who].draw(pose, { mouth: opts.mouth ?? CAST[who].rig.poses[pose].mouth, blink: !!opts.blink, bare: !!opts.bare });
  const flip = opts.flip ? `translate(${f(x + box.w * s / 2)},0) scale(-1,1) translate(${f(-(x + box.w * s / 2))},0) ` : '';
  return `<g transform="${flip}translate(${f(x - box.x * s)},${f(y - box.y * s)}) scale(${f(s * 1000) / 1000})">${inner}</g>`;
}
export const FULL = { tara: { x: 262, y: 70, w: 500, h: 920 }, pathik: { x: 40, y: 220, w: 944, h: 620 } };
// Pathik's head for avatars: dish + screen, no panels
export const PATHIK_AVATAR = { x: 312, y: 212, w: 400, h: 548 };
