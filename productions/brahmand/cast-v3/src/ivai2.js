// IV-AI v2: the satellite rebuilt to match Ishan's reference render (4 Nov 2026, "iv_ai_satellite_hero.png":
// "see if it helps make it better"; he chose a 3D rebuild). Same API as cast-v2's makeIVAI (root, body, dish, screen,
// screenMat, setFace, setArm) so every scene keeps working. Look: polished machined gold body with bolts, four corner
// gauges and amber lights; a chrome porthole with a glossy black screen and a glowing white-blue face; framed blue
// solar panels; a white dish on a turntable with a tripod feed; a silver cable arm with gold bands ending in a glowing
// lamp; a mechanical base with a glowing thruster. Units: the body is 1.0 wide (the old arm poses still fit).
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
export { IVAI_EXPR, ARM } from "/productions/brahmand/cast-v2/src/three/ivai.js";
import { ARM } from "/productions/brahmand/cast-v2/src/three/ivai.js";

const FACE_GLOW = "#E8F7FF", FACE_HALO = "#6FBFFF";

// ---------- the screen face: black glass, soft white-blue light (eyes are tall rounded pills, as in the reference) ----------
export function faceCanvas2(face, S = 512) {
  const c = document.createElement("canvas"); c.width = c.height = S;
  const g = c.getContext("2d"); g.scale(S / 512, S / 512);
  const bg = g.createRadialGradient(230, 200, 20, 256, 256, 270); bg.addColorStop(0, "#10131c"); bg.addColorStop(0.6, "#05070c"); bg.addColorStop(1, "#000000");
  g.fillStyle = bg; g.fillRect(0, 0, 512, 512);
  drawFace2(g, face);
  return c;
}
/** the face glyphs alone, in a 512 x 512 frame (eyes near y 214, mouth near y 322), on any canvas: the image-based IV-AI draws it onto its screen */
export function drawFace2(g, face, glowScale = 1) {
  g.save();
  g.fillStyle = FACE_GLOW; g.strokeStyle = FACE_GLOW; g.lineCap = "round"; g.lineJoin = "round";
  g.shadowColor = FACE_HALO; g.shadowBlur = 26 * glowScale;
  const lx = (face.look || [0, 0])[0] * 18, ly = (face.look || [0, 0])[1] * -16;
  const eye = (x, kind) => {
    const ex = x + lx, ey = 214 + ly;
    g.lineWidth = 15;
    if (kind === "closed") { g.beginPath(); g.moveTo(ex - 26, ey + 8); g.quadraticCurveTo(ex, ey + 20, ex + 26, ey + 8); g.stroke(); }
    else if (kind === "happy") { g.beginPath(); g.moveTo(ex - 26, ey + 14); g.quadraticCurveTo(ex, ey - 30, ex + 26, ey + 14); g.stroke(); }
    else if (kind === "squint") { g.beginPath(); g.roundRect(ex - 24, ey - 2, 48, 18, 9); g.fill(); }
    else if (kind === "round") { g.lineWidth = 10; g.beginPath(); g.ellipse(ex, ey - 4, 30, 38, 0, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.arc(ex, ey - 2, 10, 0, Math.PI * 2); g.fill(); }
    else { g.beginPath(); g.roundRect(ex - 15, ey - 38, 30, 76, 15); g.fill(); }
  };
  const eyes = face.eyes || "oval";
  eye(206, typeof eyes === "string" ? eyes : eyes[0]); eye(306, typeof eyes === "string" ? eyes : eyes[1]);
  g.lineWidth = 11;
  const brow = (x0, y0, x1, y1, bend) => { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 - bend, x1, y1); g.stroke(); };
  if (face.brows === "up") { brow(178, 146, 232, 138, 10); brow(280, 138, 334, 146, 10); }
  if (face.brows === "think") { brow(178, 154, 234, 140, 8); brow(280, 164, 334, 170, -4); }
  if (face.brows === "worry") { brow(178, 156, 232, 144, -6); brow(280, 144, 334, 156, -6); }
  const m = face.mouth || "X", cx = 256, cy = 322;
  const inner = (fn) => { g.save(); g.shadowBlur = 0; g.fillStyle = "#03050a"; fn(); g.restore(); };
  const dShape = (w, h, top) => { g.beginPath(); g.moveTo(cx - w / 2, cy + top); g.quadraticCurveTo(cx, cy + top - 6, cx + w / 2, cy + top); g.quadraticCurveTo(cx + w / 2 - 4, cy + top + h, cx, cy + top + h); g.quadraticCurveTo(cx - w / 2 + 4, cy + top + h, cx - w / 2, cy + top); g.closePath(); };
  g.lineWidth = 13;
  switch (m) {
    case "X": g.beginPath(); g.moveTo(204, 314); g.quadraticCurveTo(256, 340, 308, 312); g.stroke(); break;
    case "A": g.beginPath(); g.moveTo(220, 326); g.lineTo(292, 326); g.stroke(); break;
    case "B": g.beginPath(); g.roundRect(204, 312, 104, 26, 12); g.fill(); inner(() => g.fillRect(214, 323, 84, 4)); break;
    case "C": dShape(92, 40, -14); g.fill(); inner(() => { g.beginPath(); g.ellipse(cx, cy + 18, 22, 6, 0, 0, Math.PI * 2); g.fill(); }); break;
    case "D": dShape(104, 64, -20); g.fill(); inner(() => { g.beginPath(); g.ellipse(cx, cy + 26, 30, 12, 0, 0, Math.PI * 2); g.fill(); }); break;
    case "E": g.beginPath(); g.ellipse(cx, cy + 4, 30, 26, 0, 0, Math.PI * 2); g.fill(); inner(() => { g.beginPath(); g.ellipse(cx, cy + 8, 14, 12, 0, 0, Math.PI * 2); g.fill(); }); break;
    case "F": g.lineWidth = 11; g.beginPath(); g.ellipse(cx, cy + 4, 16, 15, 0, 0, Math.PI * 2); g.stroke(); break;
    case "G": g.beginPath(); g.roundRect(214, 310, 84, 16, 8); g.fill(); g.lineWidth = 10; g.beginPath(); g.moveTo(226, 340); g.quadraticCurveTo(256, 348, 286, 340); g.stroke(); break;
    case "H": dShape(88, 46, -16); g.fill(); inner(() => { g.beginPath(); g.ellipse(cx, cy - 2, 20, 10, 0, 0, Math.PI * 2); g.fill(); }); break;
    case "smile": g.beginPath(); g.moveTo(206, 310); g.quadraticCurveTo(256, 318, 306, 310); g.quadraticCurveTo(298, 362, 256, 362); g.quadraticCurveTo(214, 362, 206, 310); g.closePath(); g.fill(); inner(() => { g.beginPath(); g.ellipse(cx, cy + 26, 28, 9, 0, 0, Math.PI * 2); g.fill(); }); break;
    case "hmm": g.beginPath(); g.moveTo(232, 332); g.quadraticCurveTo(262, 326, 292, 318); g.stroke(); break;
    case "o": g.beginPath(); g.ellipse(cx, cy + 6, 20, 26, 0, 0, Math.PI * 2); g.fill(); inner(() => { g.beginPath(); g.ellipse(cx, cy + 8, 9, 14, 0, 0, Math.PI * 2); g.fill(); }); break;
    default: break;
  }
  if (face.dots) { for (let i = 0; i < 3; i++) { g.globalAlpha = 0.5 + 0.2 * i; g.beginPath(); g.arc(352 + i * 26, 112 - i * 10, 7 + i * 1.5, 0, Math.PI * 2); g.fill(); } g.globalAlpha = 1; }
  if (face.spark) { g.lineWidth = 8; for (const [x, y, a] of [[396, 120, 0.4], [418, 168, 0.0], [380, 84, 0.8]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 22 * Math.cos(a), y - 22 * Math.sin(a)); g.stroke(); } }
  g.restore();
}
function faceTexture(face) { const t = new THREE.CanvasTexture(faceCanvas2(face)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }

function solarTexture() {
  const c = document.createElement("canvas"); c.width = 512; c.height = 384; const g = c.getContext("2d");
  g.fillStyle = "#D9DEE8"; g.fillRect(0, 0, 512, 384);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
    const x = 14 + i * 122, y = 14 + j * 121;
    const gr = g.createLinearGradient(x, y, x + 116, y + 114); gr.addColorStop(0, "#4C7BF2"); gr.addColorStop(0.55, "#2A50C8"); gr.addColorStop(1, "#1A348F");
    g.fillStyle = gr; g.fillRect(x, y, 114, 112);
    g.strokeStyle = "rgba(210,225,255,0.35)"; g.lineWidth = 2;
    for (let k = 1; k < 3; k++) { g.beginPath(); g.moveTo(x + k * 38, y); g.lineTo(x + k * 38, y + 112); g.stroke(); g.beginPath(); g.moveTo(x, y + k * 37); g.lineTo(x + 114, y + k * 37); g.stroke(); }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
}
/** machined panel lines and screw heads baked into a roughness/bump-style detail map for the gold */
function goldDetail() {
  const c = document.createElement("canvas"); c.width = c.height = 1024; const g = c.getContext("2d");
  g.fillStyle = "#808080"; g.fillRect(0, 0, 1024, 1024);
  g.strokeStyle = "#2a2a2a"; g.lineWidth = 6;
  for (const [x, y, w, h] of [[60, 60, 904, 904], [120, 130, 300, 220], [600, 640, 300, 240], [130, 640, 200, 260]]) { g.beginPath(); g.roundRect(x, y, w, h, 26); g.stroke(); }
  g.lineWidth = 3; g.strokeStyle = "#555"; for (let k = 0; k < 6; k++) { g.beginPath(); g.moveTo(640, 150 + k * 26); g.lineTo(900, 150 + k * 26); g.stroke(); }
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8; return t;
}

export function makeIVAI(env) {
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const detail = goldDetail();
  const gold = new THREE.MeshPhysicalMaterial({ color: "#E08E18", metalness: 1, roughness: 0.2, bumpMap: detail, bumpScale: 0.6, clearcoat: 0.6, clearcoatRoughness: 0.15, emissive: new THREE.Color("#FF7A10"), emissiveIntensity: 0.07, envMap: env, envMapIntensity: 1.25 });
  const goldDark = new THREE.MeshPhysicalMaterial({ color: "#B06A12", metalness: 1, roughness: 0.32, envMap: env, envMapIntensity: 1.2 });
  const chrome = new THREE.MeshPhysicalMaterial({ color: "#E6E9EF", metalness: 1, roughness: 0.14, envMap: env, envMapIntensity: 1.5 });
  const steel = new THREE.MeshPhysicalMaterial({ color: "#7B808C", metalness: 0.9, roughness: 0.35, envMap: env, envMapIntensity: 1.1 });
  const dark = new THREE.MeshPhysicalMaterial({ color: "#2B2E36", metalness: 0.8, roughness: 0.45, envMap: env, envMapIntensity: 0.8 });
  const amber = new THREE.MeshStandardMaterial({ color: "#FFB04A", emissive: new THREE.Color("#FF9A2A"), emissiveIntensity: 2.4, roughness: 0.3 });
  const add = (m, p, parent = body) => { if (p) m.position.set(...p); parent.add(m); return m; };

  // body: a rounded machined box with a raised front frame
  add(new THREE.Mesh(new RoundedBoxGeometry(1.0, 0.9, 0.78, 6, 0.09), gold));
  add(new THREE.Mesh(new RoundedBoxGeometry(0.94, 0.84, 0.05, 4, 0.04), goldDark), [0, 0, 0.385]);
  add(new THREE.Mesh(new RoundedBoxGeometry(0.88, 0.78, 0.05, 4, 0.035), gold), [0, 0, 0.405]);
  // bolts round the front frame and the edges
  const boltG = new THREE.SphereGeometry(0.018, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2);
  const bolt = (x, y, z, rx = Math.PI / 2) => { const b = new THREE.Mesh(boltG, chrome); b.position.set(x, y, z); b.rotation.x = rx; body.add(b); };
  for (const x of [-0.4, -0.2, 0.2, 0.4]) { bolt(x, 0.37, 0.43); bolt(x, -0.37, 0.43); }
  for (const y of [-0.2, 0.2]) { bolt(-0.42, y, 0.43); bolt(0.42, y, 0.43); }
  // four corner gauges: chrome bezel, amber glass
  for (const [x, y] of [[-0.33, 0.28], [0.33, 0.28], [-0.33, -0.28], [0.33, -0.28]]) {
    add(new THREE.Mesh(new THREE.TorusGeometry(0.055, 0.014, 12, 40), chrome), [x, y, 0.435]);
    add(new THREE.Mesh(new THREE.CircleGeometry(0.048, 32), new THREE.MeshPhysicalMaterial({ color: "#3a2a12", metalness: 0.4, roughness: 0.1, clearcoat: 1, emissive: new THREE.Color("#FF9A2A"), emissiveIntensity: 0.6, envMap: env })), [x, y, 0.432]);
  }
  // amber light strips beside the porthole
  for (const s of [-1, 1]) for (const y of [-0.08, 0.08]) add(new THREE.Mesh(new RoundedBoxGeometry(0.035, 0.07, 0.02, 2, 0.008), amber), [s * 0.4, y, 0.435]);

  // the porthole: a thick chrome bezel with bolts, a black glass screen, a glossy dome over it
  add(new THREE.Mesh(new THREE.TorusGeometry(0.29, 0.045, 24, 120), chrome), [0, 0.0, 0.44]);
  add(new THREE.Mesh(new THREE.TorusGeometry(0.335, 0.012, 12, 120), steel), [0, 0.0, 0.43]);
  for (let i = 0; i < 10; i++) { const a = (i / 10) * Math.PI * 2; bolt(Math.cos(a) * 0.29, Math.sin(a) * 0.29, 0.48); }
  const rest = faceTexture({});
  const screenMat = new THREE.MeshPhysicalMaterial({ color: "#000000", emissive: 0xffffff, emissiveMap: rest, emissiveIntensity: 1.6, metalness: 0, roughness: 0.08, clearcoat: 0.6, clearcoatRoughness: 0.05, envMap: env, envMapIntensity: 0.25 });
  const screen = add(new THREE.Mesh(new THREE.CircleGeometry(0.27, 96), screenMat), [0, 0.0, 0.442]);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.4, 64, 24, 0, Math.PI * 2, 0, 0.74), new THREE.MeshPhysicalMaterial({ color: "#ffffff", metalness: 0, roughness: 0.02, transparent: true, opacity: 0.035, envMap: env, envMapIntensity: 1.0, depthWrite: false }));
  dome.rotation.x = Math.PI / 2; dome.position.set(0, 0, 0.442 - 0.4 * Math.cos(0.74)); body.add(dome);

  // left side: gears and cylinders (the machinery)
  const mech = new THREE.Group(); mech.position.set(-0.5, 0, 0); body.add(mech);
  for (const [y, z, r] of [[0.12, 0.12, 0.09], [-0.1, -0.08, 0.07], [0.2, -0.18, 0.05]]) {
    const gear = new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.04, 18), steel); gear.rotation.z = Math.PI / 2; gear.position.set(-0.02, y, z); mech.add(gear);
    const hub = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.4, r * 0.4, 0.06, 16), chrome); hub.rotation.z = Math.PI / 2; hub.position.set(-0.03, y, z); mech.add(hub);
  }
  for (const y of [-0.22, -0.16]) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.5, 12), chrome); p.rotation.x = Math.PI / 2; p.position.set(-0.03, y, 0); mech.add(p); }

  // solar panels: framed blue cells on struts (big one left, small one upper right)
  const solar = solarTexture();
  const panel = (w, h, pos, rot, strutFrom) => {
    const g = new THREE.Group(); g.position.set(...pos); g.rotation.set(...rot); body.add(g);
    g.add(new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.018), [steel, steel, steel, steel, new THREE.MeshPhysicalMaterial({ map: solar, metalness: 0.3, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.05, emissive: new THREE.Color("#1d3fbf"), emissiveIntensity: 0.25, envMap: env }), steel]));
    const frame = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 6, 4), chrome); frame.rotation.z = Math.PI / 4; frame.scale.set(w * 0.71, h * 0.71, 1); g.add(frame);
    const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 1, 10), chrome); const a = new THREE.Vector3(...strutFrom), b = new THREE.Vector3(...pos);
    strut.position.copy(a).lerp(b, 0.5); strut.scale.y = a.distanceTo(b); strut.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); body.add(strut);
    const hinge = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.07, 16), steel); hinge.position.copy(a); hinge.rotation.z = Math.PI / 2; body.add(hinge);
  };
  panel(0.6, 0.46, [-1.0, -0.02, 0.02], [0, 0.25, 0.05], [-0.56, -0.02, 0]);
  panel(0.42, 0.32, [0.86, 0.3, -0.04], [0, -0.3, -0.06], [0.52, 0.22, -0.04]);

  // dish on top: turntable, white bowl, tripod feed with a gold tip
  const dish = new THREE.Group(); dish.position.set(0, 0.47, 0); body.add(dish);
  dish.add(new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.06, 32), dark));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.012, 8, 48), chrome); ring.rotation.x = Math.PI / 2; ring.position.y = 0.03; dish.add(ring);
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.12, 14), chrome); post.position.y = 0.1; dish.add(post);
  const bowlPts = []; for (let i = 0; i <= 24; i++) { const r = (i / 24) * 0.46; bowlPts.push(new THREE.Vector2(r, r * r * 0.75)); }
  const bowl = new THREE.Mesh(new THREE.LatheGeometry(bowlPts, 72), new THREE.MeshPhysicalMaterial({ color: "#EEF1F6", metalness: 0.25, roughness: 0.22, clearcoat: 0.6, side: THREE.DoubleSide, envMap: env, envMapIntensity: 1.2 }));
  bowl.position.y = 0.16; dish.add(bowl);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.012, 8, 96), chrome); lip.rotation.x = Math.PI / 2; lip.position.y = 0.16 + 0.46 * 0.46 * 0.75; dish.add(lip);
  const tipY = 0.16 + 0.34; const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.34, 10), chrome); rod.position.y = 0.16 + 0.17; dish.add(rod);
  const ball = new THREE.Mesh(new THREE.SphereGeometry(0.035, 20, 14), goldDark); ball.position.y = tipY; dish.add(ball);
  for (let i = 0; i < 3; i++) { const a = (i / 3) * Math.PI * 2 + 0.3; const p0 = new THREE.Vector3(Math.cos(a) * 0.44, lip.position.y, Math.sin(a) * 0.44), p1 = new THREE.Vector3(0, tipY, 0); const w = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.004, 1, 6), goldDark); w.position.copy(p0).lerp(p1, 0.5); w.scale.y = p0.distanceTo(p1); w.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), p1.clone().sub(p0).normalize()); dish.add(w); }

  // base and thruster
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.08, 32), dark), [0, -0.49, 0]);
  add(new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.015, 8, 48), chrome), [0, -0.49, 0]).rotation.x = Math.PI / 2;
  add(new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.12, 32, 1, true), chrome), [0, -0.58, 0]).material = chrome;
  const glow = add(new THREE.Mesh(new THREE.CircleGeometry(0.13, 32), new THREE.MeshBasicMaterial({ color: "#FFB45A" })), [0, -0.64, 0]); glow.rotation.x = Math.PI / 2;
  glow.material.color.multiplyScalar(2.2);

  // the cable arm with gold bands and a glowing lamp (rebuilt per pose)
  const boomG = new THREE.Group(); body.add(boomG);
  function setArm(name) {
    while (boomG.children.length) { const c = boomG.children.pop(); c.traverse((o) => o.geometry && o.geometry.dispose()); }
    const P = (ARM[name] || ARM.rest).map((p) => new THREE.Vector3(...p));
    const curve = new THREE.CatmullRomCurve3(P);
    boomG.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 0.032, 14, false), chrome));
    for (const u of [0.15, 0.45, 0.75]) { const band = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.009, 8, 24), goldDark); band.position.copy(curve.getPoint(u)); band.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), curve.getTangent(u)); boomG.add(band); }
    const tip = curve.getPoint(1), tan = curve.getTangent(1).normalize();
    const lamp = new THREE.Group(); lamp.position.copy(tip); lamp.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan); boomG.add(lamp);
    lamp.add(new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.05, 0.08, 24), goldDark)).position.y = 0.03;
    const rim = new THREE.Mesh(new THREE.TorusGeometry(0.058, 0.012, 10, 32), chrome); rim.rotation.x = Math.PI / 2; rim.position.y = 0.07; lamp.add(rim);
    const lens = new THREE.Mesh(new THREE.CircleGeometry(0.048, 24), new THREE.MeshBasicMaterial({ color: new THREE.Color("#FFC46A").multiplyScalar(2.4) })); lens.rotation.x = -Math.PI / 2; lens.position.y = 0.072; lamp.add(lens);
  }
  setArm("rest");
  const faceCache = new Map();
  function setFace(face) {
    const key = JSON.stringify(face || {});
    if (!faceCache.has(key)) faceCache.set(key, faceTexture(face || {}));
    const t = faceCache.get(key); screenMat.emissiveMap = t; screenMat.needsUpdate = true;
  }
  return { root, body, dish, screen, screenMat, setFace, setArm };
}
