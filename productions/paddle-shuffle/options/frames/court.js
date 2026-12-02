// Flat top-down pickleball court (44 x 20 ft) drawn as SVG, horizontal: baselines left and right, net in the middle.
// Colours come from window.PAL so each style sets its own look.
window.Court = {
  svg({ x, y, w, glow = false, label = "" }) {
    const P = window.PAL;
    const s = w / 44, h = 20 * s;
    const lw = Math.max(3, s * 0.35);
    const k1 = 15 * s, k2 = 29 * s, n = 22 * s;
    return `
    <g transform="translate(${x},${y})">
      ${glow ? `<rect x="-14" y="-14" width="${w + 28}" height="${h + 28}" rx="18" fill="none" stroke="${P.hl}" stroke-width="6"/>` : ""}
      <rect width="${w}" height="${h}" fill="${P.surface}"/>
      <rect x="${k1}" width="${k2 - k1}" height="${h}" fill="${P.kitchen}"/>
      <g stroke="${P.line}" stroke-width="${lw}" fill="none">
        <rect width="${w}" height="${h}"/>
        <line x1="${k1}" y1="0" x2="${k1}" y2="${h}"/>
        <line x1="${k2}" y1="0" x2="${k2}" y2="${h}"/>
        <line x1="0" y1="${h / 2}" x2="${k1}" y2="${h / 2}"/>
        <line x1="${k2}" y1="${h / 2}" x2="${w}" y2="${h / 2}"/>
      </g>
      <line x1="${n}" y1="${-s * 1.2}" x2="${n}" y2="${h + s * 1.2}" stroke="${P.net}" stroke-width="${lw * 2.2}" stroke-linecap="round"/>
      ${label ? `<text x="${8}" y="${-16}" font-family="Barlow Condensed" font-weight="800" font-size="${Math.max(30, s * 2.4)}" fill="${P.label}" letter-spacing="2">${label}</text>` : ""}
    </g>`;
  },
  at({ x, y, w }, fx, fy) { const s = w / 44; return [x + fx * s, y + fy * s]; },
  token(cx, cy, num, { r = 36, fill, ink = "#16161a", ring = "", tag = "", ghost = false } = {}) {
    const P = window.PAL; fill = fill || P.token;
    return `
    <g transform="translate(${cx},${cy})" ${ghost ? 'opacity=".45"' : ""}>
      <circle r="${r + 5}" fill="rgba(0,0,0,.3)" cy="5"/>
      ${ring ? `<circle r="${r + 9}" fill="none" stroke="${ring}" stroke-width="6"/>` : ""}
      <circle r="${r}" fill="${fill}" stroke="#ffffff" stroke-width="4"/>
      <text y="${r * 0.36}" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="${r * 1.15}" fill="${ink}">${num}</text>
      ${tag ? `<g transform="translate(0,${-r - 34})"><rect x="-44" y="-22" width="88" height="40" rx="8" fill="${P.hl}"/><text y="10" text-anchor="middle" font-family="Barlow Condensed" font-weight="800" font-size="30" fill="#ffffff">${tag}</text></g>` : ""}
    </g>`;
  },
};
