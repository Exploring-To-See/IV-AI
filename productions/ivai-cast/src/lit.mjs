// Shared painting helpers for the lit style (BRAND.md section 11 of Brahmand, kept here for channel 2):
// no outlines; every part gets a base, a soft form shadow away from the key, a lit side, a crisp rim, baked grain.
// Direction vectors point TOWARD the light. All helpers append their <defs> to one list that `finish()` flushes.
const defs = [];
let uid = 0;
export const id = (p) => `${p}${++uid}`;
export const f1 = (n) => (Math.round(n * 10) / 10).toString();

export function blurFilter(s) { const k = id('b'); defs.push(`<filter id="${k}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${s}"/></filter>`); return k; }
export function crescent(d, dx, dy, color, blur = 0, opacity = 1, tf = '') {
  const c = id('c'), m = id('m');
  const grow = 2 * blur + 1.2, n = Math.hypot(dx, dy) || 1;
  dx += (dx / n) * grow; dy += (dy / n) * grow;
  const bf = blur ? ` filter="url(#${blurFilter(blur)})"` : '';
  defs.push(`<clipPath id="${c}"><path d="${d}" ${tf ? `transform="${tf}"` : ''}/></clipPath>`);
  defs.push(`<mask id="${m}" maskUnits="userSpaceOnUse" x="-3000" y="-3000" width="6000" height="6000"><rect x="-3000" y="-3000" width="6000" height="6000" fill="#fff"/><g ${tf ? `transform="${tf}"` : ''}><path d="${d}" transform="translate(${f1(dx)} ${f1(dy)})" fill="#000" stroke="#000" stroke-width="${f1(grow * 2)}" stroke-linejoin="round"${bf}/></g></mask>`);
  return `<g clip-path="url(#${c})"><g mask="url(#${m})"><path d="${d}" ${tf ? `transform="${tf}"` : ''} fill="${color}" opacity="${opacity}"/></g></g>`;
}
/** a lit part: base, soft shadow away from the key, warm lit side, crisp rim */
export function part(d, o) {
  const { base, shade, lit, rim = '#9FB4FF', key = [-1, -0.6], rimDir = [1, -0.8], shadowW = 26, rimW = 4, rimOp = 0.85, litOp = 0.55, tf = '' } = o;
  const kn = Math.hypot(...key), rn = Math.hypot(...rimDir);
  const kx = key[0] / kn, ky = key[1] / kn, rx = rimDir[0] / rn, ry = rimDir[1] / rn;
  let s = `<path d="${d}" fill="${base}" ${tf ? `transform="${tf}"` : ''}/>`;
  if (shade) s += crescent(d, kx * shadowW, ky * shadowW, shade, shadowW * 0.45, 0.9, tf);
  if (lit) s += crescent(d, -kx * shadowW * 0.6, -ky * shadowW * 0.6, lit, shadowW * 0.3, litOp, tf);
  if (rim) s += crescent(d, -rx * rimW, -ry * rimW, rim, 0.6, rimOp, tf);
  return s;
}
export function grainFilter(seed, amount = 0.09, freq = 0.9) {
  const k = id('g');
  defs.push(`<filter id="${k}" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="2" seed="${seed}" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 ${amount * 4} -${amount * 2}" result="g"/><feComposite in="g" in2="SourceAlpha" operator="in" result="gm"/><feBlend in="SourceGraphic" in2="gm" mode="overlay"/></filter>`);
  return k;
}
export function radial(stops, { cx = 0.5, cy = 0.5, r = 0.5, fx, fy } = {}) {
  const k = id('r');
  defs.push(`<radialGradient id="${k}" cx="${cx}" cy="${cy}" r="${r}"${fx != null ? ` fx="${fx}" fy="${fy}"` : ''}>${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</radialGradient>`);
  return `url(#${k})`;
}
export function linear(stops, { x1 = 0, y1 = 0, x2 = 0, y2 = 1 } = {}) {
  const k = id('l');
  defs.push(`<linearGradient id="${k}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(([o, c, a = 1]) => `<stop offset="${o}" stop-color="${c}" stop-opacity="${a}"/>`).join('')}</linearGradient>`);
  return `url(#${k})`;
}
/** flush the collected defs in front of `body` */
export function finish(body) { const d = defs.splice(0); return (d.length ? `<defs>${d.join('')}</defs>` : '') + body; }
export function svgDoc(inner, { viewBox = '0 0 1024 1024', width = 1024, height = 1024, title = '' } = {}) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" width="${width}" height="${height}" role="img" aria-label="${title}"><title>${title}</title>${inner}</svg>\n`;
}
// shapes
export function capsule([x1, y1], [x2, y2], r1, r2) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const pts = [], N = 10;
  for (let i = 0; i <= N; i++) { const a = -Math.PI / 2 + (Math.PI * i) / N; const c = Math.cos(a), s = Math.sin(a); pts.push([x2 + (ux * c + nx * s) * r2, y2 + (uy * c + ny * s) * r2]); }
  for (let i = 0; i <= N; i++) { const a = Math.PI / 2 + (Math.PI * i) / N; const c = Math.cos(a), s = Math.sin(a); pts.push([x1 + (ux * c + nx * s) * r1, y1 + (uy * c + ny * s) * r1]); }
  return 'M' + pts.map((p) => p.map(f1).join(' ')).join(' L') + ' Z';
}
export function smooth(pts, k = 1) {
  const n = pts.length; let d = `M${f1(pts[0][0])} ${f1(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    const c1 = [p1[0] + ((p2[0] - p0[0]) / 6) * k, p1[1] + ((p2[1] - p0[1]) / 6) * k];
    const c2 = [p2[0] - ((p3[0] - p1[0]) / 6) * k, p2[1] - ((p3[1] - p1[1]) / 6) * k];
    d += ` C${f1(c1[0])} ${f1(c1[1])} ${f1(c2[0])} ${f1(c2[1])} ${f1(p2[0])} ${f1(p2[1])}`;
  }
  return d + ' Z';
}
export function ellipsePath(cx, cy, rx, ry) { return `M${f1(cx - rx)} ${f1(cy)} a${f1(rx)} ${f1(ry)} 0 1 0 ${f1(2 * rx)} 0 a${f1(rx)} ${f1(ry)} 0 1 0 ${f1(-2 * rx)} 0 Z`; }
export function rrect(x, y, w, h, r) { return `M${f1(x + r)} ${f1(y)} H${f1(x + w - r)} Q${f1(x + w)} ${f1(y)} ${f1(x + w)} ${f1(y + r)} V${f1(y + h - r)} Q${f1(x + w)} ${f1(y + h)} ${f1(x + w - r)} ${f1(y + h)} H${f1(x + r)} Q${f1(x)} ${f1(y + h)} ${f1(x)} ${f1(y + h - r)} V${f1(y + r)} Q${f1(x)} ${f1(y)} ${f1(x + r)} ${f1(y)} Z`; }
export function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
