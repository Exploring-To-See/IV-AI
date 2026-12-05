/* Nightwatch logo source. One file draws every version, so every asset rebuilds from here. */
const NW = (() => {
  const C = { mid: "#0E1430", paper: "#F4F0E7", sig: "#FF5938", gold: "#FFC387", rec: "#141016" };
  const ALM = "M4 60Q50 14 96 60Q50 106 4 60Z";
  let uid = 0;
  // the eye, drawn in a 100-wide box, eye centre at (50,60)
  function eye(o = {}) {
    const id = "nw" + (++uid), ink = o.ink || C.paper, ground = o.ground || C.mid, acc = o.acc || C.sig;
    const line = o.style === "line";
    const rays = o.rays ? [-48, -24, 0, 24, 48].map(a => { const r = a * Math.PI / 180, x = Math.sin(r), y = -Math.cos(r);
      return `<line x1="${(50 + x * 35).toFixed(2)}" y1="${(60 + y * 35).toFixed(2)}" x2="${(50 + x * (o.rays === "long" ? 50 : 46)).toFixed(2)}" y2="${(60 + y * (o.rays === "long" ? 50 : 46)).toFixed(2)}" stroke="${acc}" stroke-width="${line ? 4 : 6.5}" stroke-linecap="round"/>`; }).join("") : "";
    const grooves = [13.5, 16.8, 19.8].map(r => `<circle cx="50" cy="60" r="${r}" fill="none" stroke="${line ? ink : C.paper}" stroke-opacity="${line ? .55 : .2}" stroke-width="${line ? 1.6 : 1.1}"/>`).join("");
    const iris = `<g class="nw-iris">${line ? "" : `<circle cx="50" cy="60" r="22" fill="${C.rec}"/>`}${grooves}<circle cx="50" cy="60" r="8.6" fill="${acc}"/><circle cx="50" cy="60" r="1.9" fill="${line ? ground : C.rec}"/>${line ? "" : `<ellipse cx="42.5" cy="52.5" rx="4.2" ry="2.6" transform="rotate(-35 42.5 52.5)" fill="${C.paper}" fill-opacity=".9"/>`}</g>`;
    const lid = o.lid ? `<path d="M2 60Q50 12 98 60Q50 36 2 60Z" fill="${acc}"/>` : "";
    const sclera = line ? "" : `<path d="${ALM}" fill="${o.sclera || C.paper}"/>`;
    const outline = (line || o.outline) ? `<path d="${ALM}" fill="none" stroke="${o.outline || ink}" stroke-width="${line ? 4.5 : 5}" stroke-linejoin="round"/>` : "";
    return `<defs><clipPath id="${id}"><path d="${ALM}"/></clipPath></defs>${rays}<g class="nw-lid">${sclera}<g clip-path="url(#${id})">${iris}${lid}</g>${outline}</g>`;
  }
  const BOX = { rays: [0, 6, 100, 84], plain: [0, 32, 100, 56] };
  function mark(o = {}) {
    const [x, y, w, h] = o.rays ? BOX.rays : BOX.plain;
    let inner = eye(o), vb = [x, y, w, h];
    if (o.badge) { inner = `<circle cx="50" cy="50" r="50" fill="${o.badgeFill || C.sig}"/><g transform="translate(9 -4) scale(.82)">${eye({ ...o, rays: false, outline: C.mid, sclera: C.paper, acc: C.mid })}</g>`; vb = [0, 0, 100, 100]; }
    return { svg: inner, vb };
  }
  // full lockup; wm = wordmark data {d,width,top,bottom} from wm.json
  function lockup(o, WM) {
    const ink = o.ink || C.paper, m = mark(o), cap = 77;
    if (o.layout === "stacked") {
      const n = WM.night, w = WM.watch, lw = Math.max(n.width, w.width), s = lw * .42 / m.vb[2], mh = m.vb[3] * s, gap = 22;
      const W = lw, H = mh + gap + cap * 2 + 18;
      return { vb: `0 0 ${W} ${H}`, svg: `<g transform="translate(${(W - m.vb[2] * s) / 2} 0) scale(${s}) translate(${-m.vb[0]} ${-m.vb[1]})">${m.svg}</g><path transform="translate(${(W - n.width) / 2} ${mh + gap + cap})" d="${n.d}" fill="${ink}"/><path transform="translate(${(W - w.width) / 2} ${mh + gap + cap * 2 + 18})" d="${w.d}" fill="${ink}"/>` };
    }
    if (o.layout === "ticket") {
      const f = WM.full, pad = 40, stub = 150, H = 170, W = stub + f.width + pad * 2, r = 16, s = 120 / m.vb[2];
      const shape = `M${r} 0H${W - r}A${r} ${r} 0 0 1 ${W} ${r}V${H / 2 - 18}A18 18 0 0 0 ${W} ${H / 2 + 18}V${H - r}A${r} ${r} 0 0 1 ${W - r} ${H}H${r}A${r} ${r} 0 0 1 0 ${H - r}V${H / 2 + 18}A18 18 0 0 0 0 ${H / 2 - 18}V${r}A${r} ${r} 0 0 1 ${r} 0Z`;
      return { vb: `0 0 ${W} ${H}`, svg: `<path d="${shape}" fill="${o.ticket || C.sig}"/><line x1="${stub}" y1="16" x2="${stub}" y2="${H - 16}" stroke="${C.mid}" stroke-opacity=".5" stroke-width="3" stroke-dasharray="8 8"/><g transform="translate(${(stub - 120) / 2 + 4} ${(H - m.vb[3] * s) / 2}) scale(${s}) translate(${-m.vb[0]} ${-m.vb[1]})">${m.svg}</g><path transform="translate(${stub + pad} ${H / 2 + cap / 2})" d="${f.d}" fill="${C.mid}"/>` };
    }
    const f = WM.full, s = (o.rays ? 1.62 : 1.5), mw = m.vb[2] * s, mh = m.vb[3] * s, gap = 26, H = Math.max(mh, cap), eyeC = (60 - m.vb[1]) * s;
    const base = o.badge ? mh / 2 + cap / 2 : eyeC + cap / 2;
    return { vb: `0 0 ${mw + gap + f.width} ${Math.max(mh, base)}`, svg: `<g transform="scale(${s}) translate(${-m.vb[0]} ${-m.vb[1]})">${m.svg}</g><path transform="translate(${mw + gap} ${base})" d="${f.d}" fill="${ink}"/>` };
  }
  function icon(o = {}, size = 100) {
    const m = mark({ ...o, rays: o.rays }), s = 70 / m.vb[2];
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="${size}" height="${size}"><rect width="100" height="100" rx="${o.square ? 0 : 22}" fill="${o.ground || C.mid}"/><g transform="translate(15 ${(100 - m.vb[3] * s) / 2}) scale(${s}) translate(${-m.vb[0]} ${-m.vb[1]})">${m.svg}</g></svg>`;
  }
  return { C, eye, mark, lockup, icon };
})();
if (typeof module !== "undefined") module.exports = NW;
