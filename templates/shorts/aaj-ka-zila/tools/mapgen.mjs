// District map for "Aaj ka Zila": GeoJSON districts -> SVG paths with d3-geo (Mercator).
//   import { buildMap } from "./mapgen.mjs";   const m = buildMap(zila, baseDir);
// Draws only the districts in the file (a state or a region). It never draws a national outline:
// the source file must hold districts of one state or region, and the template keeps India's external boundary off the screen
// (Survey of India rule, productions/channel2/CHANNEL.md section 6).
import { readFileSync, existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { geoMercator, geoPath } from "d3-geo";

const SIZE = 1000; // the map lives in a 1000 x 1000 box

// Exterior rings clockwise, holes anticlockwise, as d3-geo expects (the file's own winding is not trusted).
function area(r) { let a = 0; for (let i = 0; i < r.length; i++) { const [x1, y1] = r[i], [x2, y2] = r[(i + 1) % r.length]; a += x1 * y2 - x2 * y1; } return a / 2; }
function rewind(g) {
  const fix = (poly) => poly.map((ring, i) => { const a = area(ring); const wantCW = i === 0; return (a > 0) === wantCW ? ring.slice().reverse() : ring; });
  if (g.type === "Polygon") return { type: "Polygon", coordinates: fix(g.coordinates) };
  return { type: "MultiPolygon", coordinates: g.coordinates.map(fix) };
}

export function buildMap(zila, baseDir) {
  const m = zila.map;
  const file = resolve(baseDir, m.source);
  if (!existsSync(file)) throw new Error(`map source not found: ${file}. For a state other than Karnataka run: node tools/fetch_geo.mjs <State name> (see template.md).`);
  const gj = JSON.parse(readFileSync(file, "utf8"));
  const feats = gj.features.map((f) => ({ name: f.properties.name, geometry: rewind(f.geometry) }));

  // fit: project every vertex with a unit Mercator, then scale and centre the box
  const unit = geoMercator().scale(1).translate([0, 0]);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  const walk = (c) => { if (typeof c[0] === "number") { const p = unit(c); x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } else c.forEach(walk); };
  feats.forEach((f) => walk(f.geometry.coordinates));
  const k = (SIZE * 0.94) / Math.max(x1 - x0, y1 - y0);
  const proj = geoMercator().scale(k).translate([SIZE / 2 - ((x0 + x1) / 2) * k, SIZE / 2 - ((y0 + y1) / 2) * k]);
  const path = geoPath(proj).digits(1);

  const districts = feats.map((f) => {
    const d = path(f.geometry);
    const pts = []; const w = (c) => { if (typeof c[0] === "number") pts.push(proj(c)); else c.forEach(w); }; w(f.geometry.coordinates);
    const bx = [Math.min(...pts.map((p) => p[0])), Math.max(...pts.map((p) => p[0]))], by = [Math.min(...pts.map((p) => p[1])), Math.max(...pts.map((p) => p[1]))];
    return { name: f.name, d, bbox: [bx[0], by[0], bx[1], by[1]], highlight: f.name === m.highlight };
  });
  if (!districts.some((d) => d.highlight)) throw new Error(`highlight district "${m.highlight}" is not in ${m.source}`);

  const pin = proj([zila.place.lon, zila.place.lat]);
  // zoom window: the bbox of the named districts, shown at the centre of the box
  const zs = districts.filter((d) => (m.zoomTo || []).includes(d.name));
  const zb = zs.length ? [Math.min(...zs.map((d) => d.bbox[0])), Math.min(...zs.map((d) => d.bbox[1])), Math.max(...zs.map((d) => d.bbox[2])), Math.max(...zs.map((d) => d.bbox[3]))] : [0, 0, SIZE, SIZE];
  const zscale = Math.min(SIZE * 0.86 / (zb[2] - zb[0]), SIZE * 0.86 / (zb[3] - zb[1]));
  const zoom = { scale: +zscale.toFixed(3), cx: +((zb[0] + zb[2]) / 2).toFixed(1), cy: +((zb[1] + zb[3]) / 2).toFixed(1) };
  const hl = districts.find((d) => d.highlight);
  const sx = districts.flatMap((d) => [d.bbox[0], d.bbox[2]]), sy = districts.flatMap((d) => [d.bbox[1], d.bbox[3]]);
  const labels = m.labels || {};
  const names = districts.filter((d) => !d.highlight && (m.zoomTo || []).includes(d.name)).map((d) => ({ text: labels[d.name] || d.name, x: +((d.bbox[0] + d.bbox[2]) / 2).toFixed(1), y: +((d.bbox[1] + d.bbox[3]) / 2).toFixed(1) }));
  const cities = (m.cities || []).map((c) => { const q = proj([c.lon, c.lat]); return { name: c.name, x: +q[0].toFixed(1), y: +q[1].toFixed(1) }; });
  return {
    size: SIZE, names, cities, stateLabel: m.stateLabel || "", note: m.note || "",
    districts: districts.map(({ name, d, highlight }) => ({ name, d, highlight })),
    pin: pin.map((v) => +v.toFixed(1)),
    zoom,
    highlightBox: hl.bbox.map((v) => +v.toFixed(1)),
    stateBox: [Math.min(...sx), Math.min(...sy), Math.max(...sx), Math.max(...sy)].map((v) => +v.toFixed(1)),
    attribution: gj.attribution || "",
  };
}

if (import.meta.url === `file://${process.argv[1]}` || process.argv[1]?.endsWith("mapgen.mjs")) {
  const f = process.argv[2];
  if (f) {
    const z = JSON.parse(readFileSync(f, "utf8"));
    const m = buildMap(z, dirname(resolve(f)).replace(/[\\/]example$/, ""));
    console.log(JSON.stringify({ districts: m.districts.length, pin: m.pin, zoom: m.zoom, bytes: JSON.stringify(m).length, stateBox: m.stateBox }));
  }
}
