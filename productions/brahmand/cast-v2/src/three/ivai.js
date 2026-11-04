// IV-AI: the gold-foil probe from the Brahmand style frame (the one who said "Namaste"), renamed IV-AI.
// Same build as style-frame/scene.js makePathik (rounded foil box with a Voronoi crinkle normal map,
// round screen face, dish with a dent on three struts, one good panel, one broken taped stub, boom arm,
// riveted patch, scorch), with: an English "IV-AI" stencil on the foil, a screen face with expressions
// and the 9 lip-sync mouths (X, A to H), screen brows, and a poseable boom arm with a gripper.
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { rng } from "./cosmos.js";

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
export const GLOW = "#BDF2FF";

// ---------- foil (unchanged look), with the IV-AI stencil ----------
function foilTextures() {
  const S = 1024;
  const r = rng(99);
  const NS = 150;
  const seeds = [];
  for (let i = 0; i < NS; i++) seeds.push([r() * S, r() * S, (r() * 2 - 1) * 0.34, (r() * 2 - 1) * 0.34, 0.93 + r() * 0.12]);
  const G = 8, cell = S / G, grid = Array.from({ length: G * G }, () => []);
  seeds.forEach((s, i) => grid[Math.floor(s[1] / cell) * G + Math.floor(s[0] / cell)].push(i));
  const mkc = () => { const c = document.createElement("canvas"); c.width = c.height = S; return c; };
  const nCan = mkc(), cCan = mkc(), rCan = mkc();
  const nCtx = nCan.getContext("2d"), cCtx = cCan.getContext("2d"), rCtx = rCan.getContext("2d");
  const nImg = nCtx.createImageData(S, S), cImg = cCtx.createImageData(S, S), rImg = rCtx.createImageData(S, S);
  for (let y = 0; y < S; y++) {
    for (let x = 0; x < S; x++) {
      const gx = Math.floor(x / cell), gy = Math.floor(y / cell);
      let best = 1e9, second = 1e9, bi = 0;
      for (let oy = -1; oy <= 1; oy++) for (let ox = -1; ox <= 1; ox++) {
        const cx = (gx + ox + G) % G, cy = (gy + oy + G) % G;
        for (const i of grid[cy * G + cx]) {
          let dx = seeds[i][0] - x, dy = seeds[i][1] - y;
          if (dx > S / 2) dx -= S; if (dx < -S / 2) dx += S; if (dy > S / 2) dy -= S; if (dy < -S / 2) dy += S;
          const d = dx * dx + dy * dy;
          if (d < best) { second = best; best = d; bi = i; } else if (d < second) second = d;
        }
      }
      const s = seeds[bi];
      const edge = Math.sqrt(second) - Math.sqrt(best);
      const crease = Math.exp(-edge * 0.28);
      const nx = s[2] * (1 - 0.5 * crease), ny = s[3] * (1 - 0.5 * crease);
      const nz = Math.sqrt(Math.max(0.05, 1 - nx * nx - ny * ny));
      const k = (y * S + x) * 4;
      nImg.data[k] = (nx * 0.5 + 0.5) * 255; nImg.data[k + 1] = (ny * 0.5 + 0.5) * 255; nImg.data[k + 2] = (nz * 0.5 + 0.5) * 255; nImg.data[k + 3] = 255;
      const v = s[4] * (1 - 0.35 * crease);
      cImg.data[k] = clamp(232 * v, 0, 255); cImg.data[k + 1] = clamp(172 * v, 0, 255); cImg.data[k + 2] = clamp(78 * v, 0, 255); cImg.data[k + 3] = 255;
      const rough = 0.3 + 0.25 * (s[4] - 0.93) + 0.3 * crease;
      rImg.data[k] = rImg.data[k + 1] = rImg.data[k + 2] = clamp(rough * 255, 0, 255); rImg.data[k + 3] = 255;
    }
  }
  nCtx.putImageData(nImg, 0, 0); cCtx.putImageData(cImg, 0, 0); rCtx.putImageData(rImg, 0, 0);
  // front face: scorch, riveted patch, and the stencil "IV-AI" (English, sprayed through a stencil: bridged letters)
  const fCan = mkc(); const f = fCan.getContext("2d");
  f.drawImage(cCan, 0, 0);
  const sg = f.createRadialGradient(170, 840, 10, 170, 840, 230);
  sg.addColorStop(0, "rgba(40,22,10,0.85)"); sg.addColorStop(0.5, "rgba(60,32,12,0.45)"); sg.addColorStop(1, "rgba(60,32,12,0)");
  f.fillStyle = sg; f.fillRect(0, 0, S, S);
  f.save(); f.translate(860, 130); f.rotate(0.12);
  f.fillStyle = "#c9cedc"; f.fillRect(-70, -50, 140, 100);
  f.fillStyle = "#8a90a6"; [[-55, -36], [55, -36], [-55, 36], [55, 36]].forEach(([a, b]) => { f.beginPath(); f.arc(a, b, 8, 0, 7); f.fill(); });
  f.restore();
  stencil(f, "IV-AI", 560, 958, 92, "rgba(62,34,10,0.82)");
  const mk = (c, srgb) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  return { normal: mk(nCan), color: mk(cCan, true), front: mk(fCan, true), rough: mk(rCan) };
}
/** stencil lettering: heavy caps with the bridges a real stencil needs, a little overspray */
export function stencil(g, text, x, y, size, color) {
  g.save();
  g.font = `800 ${size}px "Anek"`;
  g.textAlign = "center"; g.textBaseline = "alphabetic";
  try { g.letterSpacing = `${Math.round(size * 0.08)}px`; } catch (e) { /* older canvas */ }
  g.shadowColor = color; g.shadowBlur = size * 0.06;
  g.fillStyle = color; g.fillText(text, x, y);
  // bridges: thin horizontal gaps cut through the letters
  g.shadowBlur = 0;
  g.globalCompositeOperation = "destination-out";
  const w = g.measureText(text).width;
  g.fillRect(x - w / 2 - 10, y - size * 0.42, w + 20, size * 0.07);
  g.restore();
}

// ---------- the screen face ----------
// face: { eyes: oval|round|happy|squint|closed|look, look: [dx, dy], brows: none|up|think|worry, mouth: X|A..H|smile|hmm|o, dots }
export function faceCanvas(face, S = 512) {
  const c = document.createElement("canvas"); c.width = c.height = S;
  const g = c.getContext("2d");
  g.scale(S / 512, S / 512);
  const bg = g.createRadialGradient(256, 256, 40, 256, 256, 256);
  bg.addColorStop(0, "#18224a"); bg.addColorStop(1, "#070b1e");
  g.fillStyle = bg; g.fillRect(0, 0, 512, 512);
  g.globalAlpha = 0.08; g.fillStyle = GLOW;
  for (let y = 0; y < 512; y += 6) g.fillRect(0, y, 512, 2);
  g.globalAlpha = 1;
  g.fillStyle = GLOW; g.strokeStyle = GLOW; g.lineCap = "round"; g.lineJoin = "round";
  g.shadowColor = "#7fe3ff"; g.shadowBlur = 18;
  const lx = (face.look || [0, 0])[0] * 18, ly = (face.look || [0, 0])[1] * -16;
  const eye = (x, kind, side) => {
    const ex = x + lx, ey = 214 + ly;
    g.lineWidth = 16;
    if (kind === "closed") { g.beginPath(); g.moveTo(ex - 30, ey + 8); g.quadraticCurveTo(ex, ey + 22, ex + 30, ey + 8); g.stroke(); }
    else if (kind === "happy") { g.beginPath(); g.moveTo(ex - 30, ey + 16); g.quadraticCurveTo(ex, ey - 34, ex + 30, ey + 16); g.stroke(); }
    else if (kind === "squint") { g.beginPath(); g.ellipse(ex, ey + 6, 26, 13, 0, 0, Math.PI * 2); g.fill(); }
    else if (kind === "round") { g.lineWidth = 11; g.beginPath(); g.ellipse(ex, ey - 4, 34, 40, 0, 0, Math.PI * 2); g.stroke(); g.beginPath(); g.arc(ex, ey - 2, 11, 0, Math.PI * 2); g.fill(); }
    else { g.beginPath(); g.ellipse(ex, ey, 24, 40, 0, 0, Math.PI * 2); g.fill(); }
    void side;
  };
  const eyes = face.eyes || "oval";
  eye(196, typeof eyes === "string" ? eyes : eyes[0], -1);
  eye(316, typeof eyes === "string" ? eyes : eyes[1], 1);
  // brows
  g.lineWidth = 12;
  const brow = (x0, y0, x1, y1, bend) => { g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 - bend, x1, y1); g.stroke(); };
  if (face.brows === "up") { brow(166, 142, 222, 134, 12); brow(290, 134, 346, 142, 12); }
  if (face.brows === "think") { brow(166, 150, 224, 136, 10); brow(290, 160, 346, 168, -4); }
  if (face.brows === "worry") { brow(166, 152, 222, 140, -6); brow(290, 140, 346, 152, -6); }
  // mouth (centre 256, 330)
  const m = face.mouth || "X";
  const cx = 256, cy = 330;
  const dShape = (w, h, top) => { g.beginPath(); g.moveTo(cx - w / 2, cy + top); g.quadraticCurveTo(cx, cy + top - 6, cx + w / 2, cy + top); g.quadraticCurveTo(cx + w / 2 - 4, cy + top + h, cx, cy + top + h); g.quadraticCurveTo(cx - w / 2 + 4, cy + top + h, cx - w / 2, cy + top); g.closePath(); };
  const inner = (fn) => { g.save(); g.shadowBlur = 0; g.fillStyle = "#0b1230"; fn(); g.restore(); };
  g.lineWidth = 15;
  switch (m) {
    case "X": g.beginPath(); g.moveTo(206, 318); g.quadraticCurveTo(256, 352, 306, 318); g.stroke(); break;
    case "A": g.beginPath(); g.moveTo(214, 330); g.lineTo(298, 330); g.stroke(); break;
    case "B": g.beginPath(); g.roundRect(196, 316, 120, 30, 13); g.fill(); inner(() => g.fillRect(206, 329, 100, 4)); break;
    case "C": dShape(104, 44, -16); g.fill(); inner(() => { g.beginPath(); g.ellipse(cx, cy + 20, 26, 7, 0, 0, Math.PI * 2); g.fill(); }); break;
    case "D": dShape(118, 74, -22); g.fill(); inner(() => { g.beginPath(); g.ellipse(cx, cy + 30, 36, 14, 0, 0, Math.PI * 2); g.fill(); }); break;
    case "E": g.beginPath(); g.ellipse(cx, cy + 4, 34, 30, 0, 0, Math.PI * 2); g.fill(); inner(() => { g.beginPath(); g.ellipse(cx, cy + 8, 16, 14, 0, 0, Math.PI * 2); g.fill(); }); break;
    case "F": g.lineWidth = 12; g.beginPath(); g.ellipse(cx, cy + 4, 18, 17, 0, 0, Math.PI * 2); g.stroke(); break;
    case "G": g.beginPath(); g.roundRect(208, 314, 96, 18, 8); g.fill(); g.lineWidth = 11; g.beginPath(); g.moveTo(222, 346); g.quadraticCurveTo(256, 356, 290, 346); g.stroke(); break;
    case "H": dShape(100, 52, -18); g.fill(); inner(() => { g.beginPath(); g.ellipse(cx, cy - 2, 22, 11, 0, 0, Math.PI * 2); g.fill(); }); break;
    case "smile": g.beginPath(); g.moveTo(198, 314); g.quadraticCurveTo(256, 322, 314, 314); g.quadraticCurveTo(306, 372, 256, 372); g.quadraticCurveTo(206, 372, 198, 314); g.closePath(); g.fill(); inner(() => { g.beginPath(); g.ellipse(cx, cy + 30, 30, 9, 0, 0, Math.PI * 2); g.fill(); }); break;
    case "hmm": g.beginPath(); g.moveTo(232, 336); g.quadraticCurveTo(262, 330, 296, 322); g.stroke(); break;
    case "o": g.beginPath(); g.ellipse(cx, cy + 6, 22, 28, 0, 0, Math.PI * 2); g.fill(); inner(() => { g.beginPath(); g.ellipse(cx, cy + 8, 10, 15, 0, 0, Math.PI * 2); g.fill(); }); break;
    default: break;
  }
  if (face.dots) { g.lineWidth = 0; for (let i = 0; i < 3; i++) { g.globalAlpha = 0.5 + 0.2 * i; g.beginPath(); g.arc(352 + i * 26, 112 - i * 10, 7 + i * 1.5, 0, Math.PI * 2); g.fill(); } g.globalAlpha = 1; }
  if (face.spark) { g.lineWidth = 8; for (const [x, y, a] of [[396, 120, 0.4], [418, 168, 0.0], [380, 84, 0.8]]) { g.beginPath(); g.moveTo(x, y); g.lineTo(x + 22 * Math.cos(a), y - 22 * Math.sin(a)); g.stroke(); } }
  return c;
}
export function faceTexture(face) { const t = new THREE.CanvasTexture(faceCanvas(face)); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }

function solarTexture(broken) {
  const c = document.createElement("canvas"); c.width = 512; c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#c9cedc"; g.fillRect(0, 0, 512, 256);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 3; j++) {
    const x = 10 + i * 83.5, y = 10 + j * 79;
    const gr = g.createLinearGradient(x, y, x + 80, y + 75);
    gr.addColorStop(0, "#3a68d0"); gr.addColorStop(1, "#1d3f96");
    g.fillStyle = gr; g.fillRect(x, y, 78, 73);
    g.strokeStyle = "rgba(200,215,255,0.25)"; g.lineWidth = 1.5;
    for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(x + k * 19.5, y); g.lineTo(x + k * 19.5, y + 73); g.stroke(); }
  }
  if (broken) {
    g.strokeStyle = "#0a0f22"; g.lineWidth = 4;
    g.beginPath(); g.moveTo(300, 0); g.lineTo(250, 90); g.lineTo(330, 150); g.lineTo(290, 256); g.stroke();
    g.fillStyle = "#e9e1cf"; g.save(); g.translate(260, 128); g.rotate(-0.5); g.fillRect(-150, -22, 300, 44); g.restore();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}

// boom arm poses: control points in body space (the box is 1.0 wide), the gripper follows the last segment
export const ARM = {
  rest: [[0.5, -0.12, 0.08], [0.78, -0.2, 0.14], [1.0, -0.06, 0.18], [1.12, 0.2, 0.16]],
  talk: [[0.5, -0.12, 0.08], [0.8, -0.22, 0.2], [1.02, -0.05, 0.3], [1.1, 0.22, 0.34]],
  point: [[0.5, -0.1, 0.1], [0.82, -0.12, 0.22], [1.18, 0.0, 0.3], [1.56, 0.1, 0.34]],
  present: [[0.5, -0.12, 0.1], [0.78, -0.28, 0.3], [1.1, -0.2, 0.45], [1.36, -0.02, 0.5]],
  think: [[0.5, -0.16, 0.12], [0.72, -0.46, 0.34], [0.42, -0.5, 0.56], [0.16, -0.33, 0.52]],
  surprised: [[0.5, -0.06, 0.08], [0.76, 0.12, 0.12], [0.9, 0.44, 0.12], [0.93, 0.74, 0.06]],
};

export function makeIVAI(env) {
  const foil = foilTextures();
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);
  const foilMat = (front) => new THREE.MeshPhysicalMaterial({
    color: 0xffffff, map: front ? foil.front : foil.color, metalness: 1.0, roughness: 1.0, roughnessMap: foil.rough,
    normalMap: foil.normal, normalScale: new THREE.Vector2(1.0, 1.0), envMap: env, envMapIntensity: 1.25,
  });
  const side = foilMat(false), front = foilMat(true);
  const box = new THREE.Mesh(new RoundedBoxGeometry(1.0, 0.92, 0.72, 4, 0.07), [side, side, side, side, front, side]);
  body.add(box);
  const metal = new THREE.MeshPhysicalMaterial({ color: 0xaab0c0, metalness: 0.9, roughness: 0.38, envMap: env, envMapIntensity: 1.1 });
  const darkMetal = new THREE.MeshPhysicalMaterial({ color: 0x5a6078, metalness: 0.85, roughness: 0.45, envMap: env });
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.315, 0.035, 20, 96), metal);
  bezel.position.set(0, 0.04, 0.365); body.add(bezel);
  const rest = faceTexture({});
  const screenMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f1636, emissive: 0xffffff, emissiveMap: rest, emissiveIntensity: 1.35, map: rest,
    metalness: 0.0, roughness: 0.08, clearcoat: 1.0, clearcoatRoughness: 0.05, envMap: env, envMapIntensity: 0.9,
  });
  const screen = new THREE.Mesh(new THREE.CircleGeometry(0.3, 96), screenMat);
  screen.position.set(0, 0.04, 0.368); body.add(screen);
  // dish with a dent, horn, three struts
  const dishPts = [];
  for (let i = 0; i <= 24; i++) { const rr = (i / 24) * 0.42; dishPts.push(new THREE.Vector2(rr, rr * rr * 0.9)); }
  const dishGeo = new THREE.LatheGeometry(dishPts, 72);
  { const p = dishGeo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i); const d = Math.hypot(x - 0.3, z - 0.18); p.setY(i, y - 0.05 * Math.exp(-d * d * 60)); } dishGeo.computeVertexNormals(); }
  const dish = new THREE.Group();
  dish.add(new THREE.Mesh(dishGeo, new THREE.MeshPhysicalMaterial({ color: 0xd6dae6, metalness: 0.75, roughness: 0.28, side: THREE.DoubleSide, envMap: env, envMapIntensity: 1.2 })));
  const horn = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), metal); horn.position.y = 0.34; dish.add(horn);
  for (let k = 0; k < 3; k++) {
    const a = (k / 3) * Math.PI * 2;
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.42, 6), darkMetal);
    const p0 = new THREE.Vector3(Math.cos(a) * 0.36, 0.12, Math.sin(a) * 0.36), p1 = new THREE.Vector3(0, 0.34, 0);
    s.position.copy(p0).add(p1).multiplyScalar(0.5); s.lookAt(p1); s.rotateX(Math.PI / 2); dish.add(s);
  }
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.16, 12), darkMetal); mast.position.y = 0.52; body.add(mast);
  dish.position.set(0, 0.58, 0); dish.rotation.set(0.12, 0, -0.08); body.add(dish);
  // good panel (left), broken taped stub (right, high)
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 8), darkMetal); arm.rotation.z = Math.PI / 2; arm.position.set(-0.6, 0.02, 0); body.add(arm);
  const panelMat = new THREE.MeshPhysicalMaterial({ map: solarTexture(false), metalness: 0.4, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08, envMap: env, envMapIntensity: 1.0 });
  const panel = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.38, 0.018), [darkMetal, darkMetal, darkMetal, darkMetal, panelMat, darkMetal]);
  panel.position.set(-1.06, 0.02, 0); panel.rotation.y = 0.25; body.add(panel);
  const stub = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.17, 0.016), [darkMetal, darkMetal, darkMetal, darkMetal, new THREE.MeshPhysicalMaterial({ map: solarTexture(true), metalness: 0.35, roughness: 0.3, clearcoat: 1, envMap: env }), darkMetal]);
  stub.position.set(0.68, 0.3, 0.02); stub.rotation.set(0.1, -0.3, 0.35); body.add(stub);
  const stubArm = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.12, 8), darkMetal); stubArm.rotation.z = Math.PI / 2; stubArm.position.set(0.55, 0.28, 0.02); body.add(stubArm);
  // boom arm (rebuilt per pose)
  const boomG = new THREE.Group(); body.add(boomG);
  function setArm(name) {
    while (boomG.children.length) { const c = boomG.children.pop(); c.geometry && c.geometry.dispose(); c.traverse && c.traverse((o) => o.geometry && o.geometry.dispose()); }
    const P = (ARM[name] || ARM.rest).map((p) => new THREE.Vector3(...p));
    const curve = new THREE.CatmullRomCurve3(P);
    boomG.add(new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.026, 10, false), metal));
    const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.045, 16, 12), darkMetal); shoulder.position.copy(P[0]); boomG.add(shoulder);
    const tipP = P[P.length - 1], tan = curve.getTangent(1).normalize();
    const grip = new THREE.Group(); grip.position.copy(tipP);
    grip.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
    grip.add(new THREE.Mesh(new THREE.SphereGeometry(0.04, 16, 12), metal));
    [-1, 1].forEach((s) => { const fng = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.008, 0.11, 6), metal); fng.position.set(s * 0.03, 0.07, 0); fng.rotation.z = -s * 0.45; grip.add(fng); });
    boomG.add(grip);
  }
  setArm("rest");
  [-0.26, 0.26].forEach((x) => { const n = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.075, 0.08, 16), darkMetal); n.position.set(x, -0.5, 0); body.add(n); });
  const faceCache = new Map();
  function setFace(face) {
    const key = JSON.stringify(face);
    if (!faceCache.has(key)) faceCache.set(key, faceTexture(face));
    const t = faceCache.get(key);
    screenMat.emissiveMap = t; screenMat.map = t; screenMat.needsUpdate = true;
  }
  return { root, body, dish, screen, screenMat, setFace, setArm };
}

// expression presets: face + body tilt + arm (radians); the four hero expressions and the gesture used on the roof
export const IVAI_EXPR = {
  talk: { face: { eyes: "oval", mouth: "C" }, rx: 0.04, rz: 0.06, arm: "talk", dish: 0.0 },
  think: { face: { eyes: ["squint", "oval"], look: [-0.7, 0.8], brows: "think", mouth: "hmm", dots: true }, rx: -0.12, rz: -0.14, arm: "think", dish: 0.1 },
  surprised: { face: { eyes: "round", brows: "up", mouth: "o", spark: true }, rx: -0.16, rz: 0.0, arm: "surprised", dish: -0.18 },
  point: { face: { eyes: "happy", mouth: "smile" }, rx: 0.02, rz: 0.1, arm: "point", dish: 0.05 },
  present: { face: { eyes: "oval", look: [0.5, 0.0], mouth: "smile" }, rx: 0.03, rz: 0.08, arm: "present", dish: 0.05 },
  rest: { face: { eyes: "oval", mouth: "X" }, rx: 0.0, rz: 0.0, arm: "rest", dish: 0.0 },
};
