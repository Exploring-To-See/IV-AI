// Ishu, option B: a stylised 3D toy built in three.js from the same rig numbers as the 2D options
// (rig.mjs), so he shares IV-AI's light and environment. Soft vinyl skin, sheen cloth, painted face decal
// (eyes, brows, mouth on a canvas wrapped round the face, so every expression and the 9 mouths are textures).
import * as THREE from "three";
import { buildFigure, headPoint, EXPR, MOUTH, mix } from "../rig.mjs";
import { hairLine, topLine, hairOut, beardLine, mouthShapes } from "../paint2d.mjs";

const v3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);

function segMesh(a, b, ra, rb, mat) { // a tapered cylinder between two points with balls at the ends
  const g = new THREE.Group();
  const A = v3(a), B = v3(b), d = B.clone().sub(A), L = d.length();
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(rb, ra, L, 28, 1, true), mat);
  cyl.position.copy(A).addScaledVector(d, 0.5);
  cyl.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.clone().normalize());
  g.add(cyl);
  for (const [p, r] of [[A, ra], [B, rb]]) { const s = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 18), mat); s.position.copy(p); g.add(s); }
  return g;
}
function ringPoint(r, a, k = 1) { const c = Math.cos(a); return [r.cx + Math.sin(a) * r.w * k, r.y, c >= 0 ? c * r.df * k : c * r.db * k]; }
function loftGeo(rings, N = 56, aMin = 0, aMax = Math.PI * 2, k = 1, capEnds = true) {
  const pos = [], idx = [], uv = [];
  const M = rings.length;
  const full = aMax - aMin >= Math.PI * 2 - 1e-6;
  const cols = full ? N : N + 1;
  // densify rings vertically (linear between given rings, smoothstep blend) for a softer form
  const R = [];
  for (let i = 0; i < M - 1; i++) for (let s = 0; s < 4; s++) {
    const u = s / 4, e = u * u * (3 - 2 * u), a = rings[i], b = rings[i + 1];
    R.push({ y: a.y + (b.y - a.y) * u, w: a.w + (b.w - a.w) * e, df: a.df + (b.df - a.df) * e, db: a.db + (b.db - a.db) * e, cx: a.cx + (b.cx - a.cx) * u });
  }
  R.push(rings[M - 1]);
  R.forEach((r, i) => { for (let j = 0; j < cols; j++) { const a = aMin + (aMax - aMin) * j / N; pos.push(...ringPoint(r, a, k)); uv.push(j / N, i / (R.length - 1)); } });
  for (let i = 0; i < R.length - 1; i++) for (let j = 0; j < (full ? N : N); j++) {
    const j2 = full ? (j + 1) % N : j + 1;
    const p = i * cols + j, q = i * cols + j2, r = (i + 1) * cols + j, s = (i + 1) * cols + j2;
    idx.push(p, q, r, q, s, r);
  }
  if (capEnds && full) for (const [ri, flip] of [[0, true], [R.length - 1, false]]) {
    const c = pos.length / 3; const r = R[ri]; pos.push(r.cx, r.y, 0); uv.push(0.5, 0.5);
    for (let j = 0; j < N; j++) { const a = ri * cols + j, b = ri * cols + (j + 1) % N; if (flip) idx.push(c, b, a); else idx.push(c, a, b); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}
/** a surface on the head between t = lo(a) and t = 1 (crown), pushed out by out(a, t) */
function shellGeo(hs, lo, out, hi = () => 0.999, NA = 96, NT = 22) {
  const pos = [], idx = [], uv = [];
  for (let j = 0; j <= NA; j++) {
    const a = -Math.PI + (2 * Math.PI * j) / NA;
    const t0 = lo(a), t1 = hi(a);
    for (let i = 0; i <= NT; i++) {
      const t = t0 + (t1 - t0) * (i / NT);
      const p = headPoint(hs, a, t, out(a, t)).p; pos.push(p[0], p[1], p[2]); uv.push(j / NA, i / NT);
    }
  }
  for (let j = 0; j < NA; j++) for (let i = 0; i < NT; i++) {
    const p = j * (NT + 1) + i, q = (j + 1) * (NT + 1) + i;
    idx.push(p, q, p + 1, p + 1, q, q + 1);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

// ---------- the face decal ----------
const A0 = -1.45, A1 = 1.45, T0 = -0.98, T1 = 0.56;
function faceDecal(hs, L, expr, mouthOverride) {
  const W = 1024, kx = W / ((A1 - A0) * hs.hw), H = Math.round(((T1 - T0) * hs.H / 2) * kx);
  const c = document.createElement("canvas"); c.width = W; c.height = H;
  const g = c.getContext("2d");
  const P = (a, t) => [(a - A0) / (A1 - A0) * W, (1 - (t - T0) / (T1 - T0)) * H];
  const E = typeof expr === "string" ? EXPR[expr] : expr;
  const U = kx * hs.hw; // pixels per head half-width
  // cheeks
  for (const sg of [-1, 1]) { const [x, y] = P(sg * 0.62, -0.3); const gr = g.createRadialGradient(x, y, 0, x, y, U * 0.26); gr.addColorStop(0, "rgba(224,104,90,0.32)"); gr.addColorStop(1, "rgba(224,104,90,0)"); g.fillStyle = gr; g.fillRect(x - U * 0.3, y - U * 0.3, U * 0.6, U * 0.6); }
  // stubble / beard (painted)
  if (L.beard && L.beard !== "none") {
    g.save(); g.beginPath();
    for (let k = 0; k <= 60; k++) { const a = A0 + (A1 - A0) * k / 60; const [x, y] = P(a, beardLine(a)); k ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.lineTo(W, H); g.lineTo(0, H); g.closePath();
    g.fillStyle = L.beard === "stubble" ? "rgba(40,28,36,0.35)" : L.hair.color; g.fill(); g.restore();
  }
  // brows
  for (const sg of [-1, 1]) {
    const br = sg < 0 ? E.browR : E.browL;
    g.beginPath();
    for (let k = 0; k <= 8; k++) { const u = k / 8, a = sg * (0.16 + 0.5 * u) * (L.eyes.spacing || 1); const raise = br[0] * (1 - u) + br[1] * u; const t = 0.25 + raise * 0.11 + L.brows.arch * 0.08 * Math.sin(u * Math.PI); const [x, y] = P(a, t); k ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.strokeStyle = L.brows.color; g.lineWidth = U * 0.1 * L.brows.weight; g.lineCap = "round"; g.stroke();
  }
  // eyes
  const ew = U * 0.17 * L.eyes.size, eh = ew * 1.15;
  for (const sg of [-1, 1]) {
    const lid = sg < 0 ? E.lidR : E.lidL;
    const [x, y] = P(sg * 0.4 * (L.eyes.spacing || 1), 0.03);
    if (lid < 0.15) { g.beginPath(); g.moveTo(x - ew, y); g.quadraticCurveTo(x, y + eh * 0.5, x + ew, y); g.strokeStyle = "#1A0F14"; g.lineWidth = ew * 0.22; g.stroke(); continue; }
    const ry = eh * Math.min(lid, 1.3);
    g.save();
    g.beginPath(); g.ellipse(x, y, ew, ry, 0, 0, Math.PI * 2); g.fillStyle = "#F6F0E8"; g.fill(); g.clip();
    const lx = E.look[0] * ew * 0.38, ly = -E.look[1] * ry * 0.3;
    g.beginPath(); g.arc(x + lx, y + ly + ry * 0.05, ew * 0.66, 0, Math.PI * 2); g.fillStyle = L.eyes.color; g.fill();
    g.beginPath(); g.arc(x + lx, y + ly + ry * 0.05, ew * 0.34, 0, Math.PI * 2); g.fillStyle = "#08050A"; g.fill();
    g.fillStyle = "rgba(60,30,30,0.25)"; g.fillRect(x - ew, y - ry, ew * 2, ry * 0.4);
    g.restore();
    g.beginPath(); g.arc(x + lx + ew * 0.24, y + ly - ew * 0.22, ew * 0.17, 0, Math.PI * 2); g.fillStyle = "#FFFFFF"; g.fill();
    g.beginPath(); g.ellipse(x, y, ew * 1.04, ry * 1.04, 0, Math.PI * 1.05, Math.PI * 1.95); g.strokeStyle = "#1A0F14"; g.lineWidth = ew * 0.2; g.lineCap = "round"; g.stroke();
  }
  // moustache (painted)
  if (L.moustache) {
    g.beginPath();
    for (let k = 0; k <= 12; k++) { const a = -0.44 + 0.88 * k / 12; const [x, y] = P(a, -0.43 - 0.08 * Math.abs(a) / 0.44); k ? g.lineTo(x, y) : g.moveTo(x, y); }
    for (let k = 12; k >= 0; k--) { const a = -0.42 + 0.84 * k / 12; const [x, y] = P(a, -0.51 - 0.1 * Math.abs(a) / 0.42); g.lineTo(x, y); }
    g.closePath(); g.fillStyle = L.hair.color; g.fill();
  }
  // mouth (the same shapes as the 2D options, drawn with Path2D)
  {
    const m = mouthOverride || E.mouth, Wm = U * 0.62;
    const sh = mouthShapes(m, Wm);
    const [x, y] = P(0, -0.58);
    g.save(); g.translate(x, y);
    if (sh.closed) { g.strokeStyle = "#3A1520"; g.lineWidth = Wm * 0.075; g.lineCap = "round"; g.stroke(new Path2D(sh.line)); }
    else {
      const inner = new Path2D(sh.inner);
      g.fillStyle = "#3B1424"; g.fill(inner);
      g.save(); g.clip(inner);
      if (sh.tongue) { g.beginPath(); g.ellipse(sh.sx || 0, sh.tongue.y, sh.tongue.rx, sh.tongue.ry, 0, 0, Math.PI * 2); g.fillStyle = "#D46A78"; g.fill(); }
      if (sh.tongueUp) { g.beginPath(); g.ellipse(sh.sx || 0, sh.top + Wm * 0.08, Wm * 0.16, Wm * 0.1, 0, 0, Math.PI * 2); g.fillStyle = "#D46A78"; g.fill(); }
      if (sh.teeth) { g.fillStyle = "#F6F1EA"; g.fillRect(-Wm, sh.teeth.y, 2 * Wm, sh.teeth.h); }
      g.restore();
      if (sh.lipUnder) { g.beginPath(); g.moveTo(-Wm * 0.36, sh.bot - Wm * 0.02); g.quadraticCurveTo(0, sh.bot + Wm * 0.12, Wm * 0.36, sh.bot - Wm * 0.02); g.strokeStyle = mix(L.skin, "#7A3A3A", 0.35); g.lineWidth = Wm * 0.1; g.stroke(); }
    }
    g.restore();
  }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return tex;
}

export function makeIshu3D(env, { pose = "stand", expr = "neutral", likeness, mouth } = {}) {
  const fig = buildFigure({ style: "B", pose, expr, likeness });
  const L = fig.L, m = fig.mats;
  const root = new THREE.Group();
  const cloth = (hex, sheen) => new THREE.MeshPhysicalMaterial({ color: hex, roughness: 0.82, sheen: 1.0, sheenRoughness: 0.6, sheenColor: new THREE.Color(sheen), envMap: env, envMapIntensity: 0.55 });
  const MAT = {
    skin: new THREE.MeshPhysicalMaterial({ color: m.skin.base, roughness: 0.5, sheen: 0.4, sheenColor: new THREE.Color("#FFB08A"), clearcoat: 0.12, clearcoatRoughness: 0.5, envMap: env, envMapIntensity: 0.45 }),
    shirt: cloth(m.shirt.base, m.shirt.lit), tee: cloth(m.tee.base, m.tee.lit), jeans: cloth(m.jeans.base, m.jeans.lit),
    shoe: new THREE.MeshPhysicalMaterial({ color: m.shoe.base, roughness: 0.55, clearcoat: 0.2, envMap: env, envMapIntensity: 0.6 }),
    sole: new THREE.MeshPhysicalMaterial({ color: m.shoe.sole, roughness: 0.7, envMap: env, envMapIntensity: 0.4 }),
    hair: new THREE.MeshPhysicalMaterial({ color: m.hair.base, roughness: 0.45, sheen: 0.6, sheenColor: new THREE.Color("#6A5A9C"), clearcoat: 0.25, clearcoatRoughness: 0.4, envMap: env, envMapIntensity: 0.7 }),
    fade: new THREE.MeshPhysicalMaterial({ color: mix(L.hair.color, L.skin, 0.38), roughness: 0.75, envMap: env, envMapIntensity: 0.4 }),
    pin: new THREE.MeshPhysicalMaterial({ color: "#FFB547", metalness: 0.8, roughness: 0.3, envMap: env }),
  };
  for (const pr of fig.prims) {
    if (pr.k === "cap") root.add(segMesh(pr.a, pr.b, pr.ra, pr.rb, MAT[pr.mat]));
    else if (pr.k === "limb") {
      for (let i = 0; i < pr.pts.length - 1; i++) root.add(segMesh(pr.pts[i], pr.pts[i + 1], pr.r[i], pr.r[i + 1], MAT[pr.mat]));
      const n = pr.pts.length, e = v3(pr.pts[n - 1]), b = v3(pr.pts[n - 2]), d = e.clone().sub(b).normalize();
      if (pr.cuff || pr.hem) {
        const r = pr.r[n - 1] * (pr.cuff ? 1.12 : 1.08), h = pr.r[n - 1] * (pr.cuff ? 0.9 : 0.5);
        const band = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 28), pr.cuff ? MAT.shirt : MAT.jeans);
        band.position.copy(e).addScaledVector(d, -h * 0.45); band.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d); root.add(band);
      }
    } else if (pr.k === "ell") {
      const [rx, ry, rz] = pr.r;
      const geo = new THREE.SphereGeometry(1, 40, 24);
      const p = geo.attributes.position;
      for (let i = 0; i < p.count; i++) { let x = p.getX(i), y = p.getY(i), z = p.getZ(i); const heel = z < -0.2 ? 1.25 : 1; p.setXYZ(i, x * rx, Math.max(0, (y * 0.5 + 0.5)) * ry * 1.5 * heel, z * rz); }
      geo.computeVertexNormals();
      const shoe = new THREE.Mesh(geo, MAT.shoe); shoe.position.set(pr.c[0], 0.004, pr.c[2]); root.add(shoe);
      const sole = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 40), MAT.sole); sole.scale.set(rx * 1.04, ry * 0.32, rz * 1.02); sole.position.set(pr.c[0], ry * 0.16, pr.c[2]); root.add(sole);
    } else if (pr.k === "loft") {
      root.add(new THREE.Mesh(loftGeo(pr.rings), MAT[pr.mat]));
      if (pr.open) { // the tee shows through the open front
        const rings = pr.rings.slice(0, -1).map((r) => ({ ...r }));
        root.add(new THREE.Mesh(loftGeo(rings, 24, -pr.open.a, pr.open.a, 1.035, false), MAT.tee));
        // placket edges
        for (const sg of [-1, 1]) {
          const pts = rings.map((r) => v3(ringPoint(r, sg * pr.open.a, 1.02)));
          root.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.006, 8, false), MAT.shirt));
        }
      }
    } else if (pr.k === "collar") {
      const at3 = (a, dy, k = 1.06) => [pr.at[0] + Math.sin(a) * pr.w * k, pr.at[1] + dy, Math.cos(a) * pr.d * k];
      const back = new THREE.Mesh(new THREE.CylinderGeometry(pr.w * 1.02, pr.w * 1.08, pr.h * 0.6, 40, 1, true, Math.PI * 0.3, Math.PI * 1.4), MAT.shirt);
      back.material.side = THREE.DoubleSide; back.scale.z = pr.d / pr.w; back.position.set(pr.at[0], pr.at[1] + pr.h * 0.25, 0); root.add(back);
      for (const sg of [-1, 1]) {
        const q = [at3(sg * 0.42, pr.h * 0.25), at3(sg * 1.05, pr.h * 0.5), at3(sg * 1.45, pr.h * 0.05), at3(sg * 0.85, -pr.h * 0.65), at3(sg * 0.46, -pr.h * 1.35)];
        const pos = []; const c = q.reduce((s, p) => [s[0] + p[0] / q.length, s[1] + p[1] / q.length, s[2] + p[2] / q.length], [0, 0, 0]);
        for (let i = 0; i < q.length; i++) { const a = q[i], b = q[(i + 1) % q.length]; pos.push(...c, ...a, ...b); }
        const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals();
        const flap = new THREE.Mesh(g, MAT.shirt.clone()); flap.material.side = THREE.DoubleSide; root.add(flap);
      }
    } else if (pr.k === "pin") {
      const r = pr.ring, a = pr.a, q = ringPoint(r, a, 1.03);
      const shape = new THREE.Shape(); for (let i = 0; i < 10; i++) { const ang = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? pr.r * 0.45 : pr.r; const x = Math.cos(ang) * rr, y = -Math.sin(ang) * rr; i ? shape.lineTo(x, y) : shape.moveTo(x, y); }
      const star = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: pr.r * 0.3, bevelEnabled: false }), MAT.pin);
      star.position.set(q[0], pr.y, q[2]); star.rotation.y = a; root.add(star);
    } else if (pr.k === "hand") {
      const g = new THREE.Group();
      const u = v3(pr.dir).normalize();
      const side = new THREE.Vector3(0, 0, 1).cross(u).normalize(); if (side.lengthSq() < 0.01) side.set(1, 0, 0);
      const r = pr.r, c = v3(pr.c);
      const palm = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 18), MAT.skin);
      palm.scale.set(r * 0.95, r * 1.15, r * 0.7); palm.position.copy(c).addScaledVector(u, r * 0.5);
      palm.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), u); g.add(palm);
      const base = c.clone().addScaledVector(u, r * 1.2);
      const finger = (off, len, bend = 0) => { const a = base.clone().addScaledVector(side, off * r); const dir = u.clone().addScaledVector(side, bend).normalize(); g.add(segMesh(a.toArray(), a.clone().addScaledVector(dir, len * r).toArray(), r * 0.26, r * 0.22, MAT.skin)); };
      if (pr.shape === "open" || pr.shape === "wave") { finger(-0.6, 1.0, -0.35); finger(-0.2, 1.25, -0.1); finger(0.2, 1.25, 0.1); finger(0.6, 1.0, 0.3); finger(1.0, 0.8, 1.2); }
      else if (pr.shape === "point") { finger(-0.2, 1.6, 0); finger(0.6, 0.6, 0.6); }
      else if (pr.shape === "relaxed") { finger(-0.35, 0.8, -0.05); finger(0.1, 0.85, 0.05); finger(0.9, 0.55, 0.9); }
      else { finger(0.7, 0.45, 1.3); }
      root.add(g);
    } else if (pr.k === "head") {
      const hs = pr.hs;
      const head = new THREE.Group();
      head.position.set(...pr.c);
      // skull
      const skullG = shellGeo(hs, () => -0.999, () => 0, () => 0.999, 120, 48);
      head.add(new THREE.Mesh(skullG, MAT.skin));
      // nose and ears
      const tip = headPoint(hs, 0, -0.3 * L.nose.length, hs.hw * 0.08).p;
      const nose = new THREE.Mesh(new THREE.SphereGeometry(hs.hw * 0.15 * L.nose.width, 24, 16), MAT.skin); nose.scale.set(1, 0.78, 0.62); nose.position.set(tip[0], tip[1], tip[2] - hs.hw * 0.06); head.add(nose);
      for (const sg of [-1, 1]) {
        const e = headPoint(hs, sg * Math.PI / 2, -0.06, 0).p;
        const ear = new THREE.Mesh(new THREE.SphereGeometry(hs.hw * 0.2 * L.ears, 20, 14), MAT.skin); ear.scale.set(0.45, 1.0, 0.7); ear.position.set(e[0] + sg * hs.hw * 0.02, e[1], e[2] - hs.hw * 0.03); head.add(ear);
      }
      // hair: faded sides, then the longer top
      head.add(new THREE.Mesh(shellGeo(hs, (a) => hairLine(L.hair.style, a), () => hs.hw * 0.025), MAT.fade));
      if (L.hair.style !== "buzz") head.add(new THREE.Mesh(shellGeo(hs, (a) => topLine(L.hair.style, a), (a, t) => hairOut(L.hair, hs, a, t) * 0.92), MAT.hair));
      // face decal
      const decal = faceDecal(hs, L, pr.expr, mouth);
      const NA = 80, NT = 40, pos = [], uv = [], idx = [];
      for (let j = 0; j <= NA; j++) for (let i = 0; i <= NT; i++) { const a = A0 + (A1 - A0) * j / NA, t = T0 + (T1 - T0) * i / NT; const p = headPoint(hs, a, t, hs.hw * 0.006).p; pos.push(...p); uv.push(j / NA, i / NT); }
      for (let j = 0; j < NA; j++) for (let i = 0; i < NT; i++) { const p = j * (NT + 1) + i, q = (j + 1) * (NT + 1) + i; idx.push(p, q, p + 1, p + 1, q, q + 1); }
      const dg = new THREE.BufferGeometry(); dg.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); dg.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2)); dg.setIndex(idx); dg.computeVertexNormals();
      head.add(new THREE.Mesh(dg, new THREE.MeshPhysicalMaterial({ map: decal, transparent: true, roughness: 0.4, clearcoat: 0.3, envMap: env, envMapIntensity: 0.4, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 })));
      // glasses: two rims, a bridge, temple arms back to the ears
      if (L.glasses && L.glasses !== "none") {
        const frame = new THREE.MeshPhysicalMaterial({ color: 0x1b1626, roughness: 0.3, clearcoat: 0.6, envMap: env });
        const glass = new THREE.MeshPhysicalMaterial({ color: 0xbde4ff, roughness: 0.05, transparent: true, opacity: 0.18, envMap: env, envMapIntensity: 1.2 });
        const rr = hs.hw * 0.17 * L.eyes.size * 1.6, rims = [];
        for (const sg of [-1, 1]) {
          const ep = headPoint(hs, sg * 0.4 * (L.eyes.spacing || 1), 0.03, hs.hw * 0.16);
          const rim = new THREE.Group(); rim.position.set(...ep.p);
          rim.lookAt(new THREE.Vector3(...ep.p).add(new THREE.Vector3(ep.n[0] * 0.3, 0, 1).normalize()));
          const tor = new THREE.Mesh(new THREE.TorusGeometry(rr, rr * 0.11, 10, 48), frame);
          const lens = new THREE.Mesh(new THREE.CircleGeometry(rr, 40), glass);
          if (L.glasses === "rect") { tor.scale.set(1.15, 0.8, 1); lens.scale.set(1.15, 0.8, 1); }
          rim.add(tor, lens); head.add(rim); rims.push(rim);
          const earP = headPoint(hs, sg * Math.PI / 2, 0.05, hs.hw * 0.02).p;
          const side = new THREE.Vector3(...ep.p).add(new THREE.Vector3(sg * rr * 1.1, 0, -rr * 0.2));
          head.add(segMesh(side.toArray(), earP, rr * 0.08, rr * 0.07, frame));
        }
        head.add(segMesh([rims[0].position.x + rr * 0.95, rims[0].position.y + rr * 0.15, rims[0].position.z], [rims[1].position.x - rr * 0.95, rims[1].position.y + rr * 0.15, rims[1].position.z], rr * 0.09, rr * 0.09, frame));
      }
      // roll about the neck pivot, plus any extra head yaw
      const pivot = new THREE.Group(); pivot.position.set(...pr.pivot);
      head.position.sub(v3(pr.pivot));
      pivot.add(head); pivot.rotation.z = (pr.roll || 0) * Math.PI / 180; pivot.rotation.y = pr.yaw || 0;
      root.add(pivot);
    }
  }
  root.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { root, fig };
}
