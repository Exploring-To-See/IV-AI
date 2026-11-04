// Turns Hindi + Latin text into SVG paths, shaped by HarfBuzz (harfbuzzjs), so Devanagari
// conjuncts, matras and reph come out right and the SVGs need no installed fonts.
// opentype.js (used by the Chai Pe AI kit) does not shape Devanagari; that is why this kit uses HarfBuzz.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import * as hb from 'harfbuzzjs';

const FONT_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'fonts');
export const FAMILIES = {
  display: { file: 'AnekDevanagari-VF.ttf', axes: { wght: 800, wdth: 100 } },
  displayWide: { file: 'AnekDevanagari-VF.ttf', axes: { wght: 800, wdth: 118 } },
  displayCond: { file: 'AnekDevanagari-VF.ttf', axes: { wght: 800, wdth: 82 } },
  displaySemi: { file: 'AnekDevanagari-VF.ttf', axes: { wght: 600, wdth: 100 } },
  body: { file: 'Mukta-Medium.ttf' },
  bodySemi: { file: 'Mukta-SemiBold.ttf' },
  bodyBold: { file: 'Mukta-ExtraBold.ttf' },
};
const faces = {};
function fontFor(name) {
  const fam = FAMILIES[name] || FAMILIES.display;
  const key = name;
  if (!faces[key]) {
    const blob = new hb.Blob(fs.readFileSync(path.join(FONT_DIR, fam.file)));
    const face = new hb.Face(blob, 0);
    const font = new hb.Font(face);
    if (fam.axes) font.setVariations(Object.entries(fam.axes).map(([tag, value]) => new hb.Variation(tag, value)));
    faces[key] = { font, upem: face.upem };
  }
  return faces[key];
}

// Shape `str` and return { d, x1, y1, x2, y2, width, glyphs } with the baseline starting at (x, y).
// glyphs: [{ gid, cluster, char, d, box }] so callers can swap one glyph (the logo's anusvara dot).
export function textPath(str, { family = 'display', size = 100, x = 0, y = 0, tracking = 0 } = {}) {
  const { font, upem } = fontFor(family);
  const s = size / upem;
  const buf = new hb.Buffer();
  buf.addText(str);
  buf.guessSegmentProperties();
  hb.shape(font, buf);
  const infos = buf.getGlyphInfos();
  const pos = buf.getGlyphPositions();
  let pen = 0, d = '';
  const box = { x1: Infinity, y1: Infinity, x2: -Infinity, y2: -Infinity };
  const glyphs = [];
  infos.forEach((g, i) => {
    const p = pos[i];
    const ox = x + (pen + p.xOffset) * s, oy = y - p.yOffset * s;
    const cmds = font.glyphToJson(g.codepoint);
    let gd = '';
    const gb = { x1: Infinity, y1: Infinity, x2: -Infinity, y2: -Infinity };
    for (const c of cmds) {
      const v = c.values;
      const pts = [];
      for (let k = 0; k < v.length; k += 2) pts.push([ox + v[k] * s, oy - v[k + 1] * s]);
      gd += c.type + pts.map(([a, b]) => `${a.toFixed(2)},${b.toFixed(2)}`).join(' ');
      for (const [a, b] of pts) { gb.x1 = Math.min(gb.x1, a); gb.y1 = Math.min(gb.y1, b); gb.x2 = Math.max(gb.x2, a); gb.y2 = Math.max(gb.y2, b); }
    }
    if (gd) {
      d += gd;
      box.x1 = Math.min(box.x1, gb.x1); box.y1 = Math.min(box.y1, gb.y1); box.x2 = Math.max(box.x2, gb.x2); box.y2 = Math.max(box.y2, gb.y2);
    }
    glyphs.push({ gid: g.codepoint, cluster: g.cluster, d: gd, box: gb });
    pen += p.xAdvance + (i < infos.length - 1 ? tracking / s : 0);
  });
  if (buf.destroy) buf.destroy();
  return { d, ...box, width: pen * s, glyphs };
}

// Text drawn with its ink box at (0, 0). Returns { svg, w, h }.
export function line(str, size, fill, family = 'body', tracking = 0) {
  const p = textPath(str, { family, size, tracking });
  return { svg: `<g transform="translate(${(-p.x1).toFixed(2)},${(-p.y1).toFixed(2)})"><path d="${p.d}" fill="${fill}"/></g>`, w: p.x2 - p.x1, h: p.y2 - p.y1, p };
}
