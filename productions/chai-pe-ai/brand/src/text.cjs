// Turns Baloo 2 / Inter text into SVG paths (so logo and banner SVGs need no installed fonts).
// Needs opentype.js: `npm i opentype.js@1.3.4` (see BRAND.md, "Rebuild").
const path = require('path');
const opentype = require('opentype.js');

const FONT_DIR = path.join(__dirname, '..', 'fonts');
const cache = {};
function font(name) {
  if (!cache[name]) cache[name] = opentype.loadSync(path.join(FONT_DIR, `${name}.ttf`));
  return cache[name];
}

// Returns { d, x1, y1, x2, y2, width } for text whose baseline starts at (x, y).
function textPath(str, { family = 'Baloo2-ExtraBold', size = 100, x = 0, y = 0, tracking = 0 } = {}) {
  const f = font(family);
  let d = '', cx = x;
  let box = { x1: Infinity, y1: Infinity, x2: -Infinity, y2: -Infinity };
  const glyphs = f.stringToGlyphs(str);
  glyphs.forEach((g, i) => {
    const p = g.getPath(cx, y, size);
    d += p.toPathData(2);
    const b = p.getBoundingBox();
    if (b.x1 !== 0 || b.x2 !== 0) {
      box = { x1: Math.min(box.x1, b.x1), y1: Math.min(box.y1, b.y1), x2: Math.max(box.x2, b.x2), y2: Math.max(box.y2, b.y2) };
    }
    let adv = g.advanceWidth * size / f.unitsPerEm;
    if (i < glyphs.length - 1) adv += f.getKerningValue(g, glyphs[i + 1]) * size / f.unitsPerEm;
    cx += adv + tracking;
  });
  return { d, ...box, width: cx - x - tracking };
}

// Places text so its ink box starts at left = x and its cap/x top = top. Returns path + box.
function placed(str, opts, left, top) {
  const probe = textPath(str, { ...opts, x: 0, y: 0 });
  return textPath(str, { ...opts, x: left - probe.x1, y: top - probe.y1 });
}

module.exports = { textPath, placed, font };
