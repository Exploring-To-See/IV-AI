// IV-AI, exact look: Ishan's reference render (4 Nov 2026, "use this as reference, exact replica") cut out of its
// background (`../ivai/ivai-base.png`, the printed face removed and the screen rebuilt as a clean glossy dome), shown
// in the 3D scene on a camera-facing card. The face is drawn live on the screen (same glyphs as the 3D IV-AI:
// expressions, blinks, the 9 lip-sync mouths), the thruster and lights pulse, and the whole satellite floats and
// tilts. Same API as makeIVAI (root, body, dish, screen, screenMat, setFace, setArm) so every scene keeps working.
import * as THREE from "three";
import { drawFace2 } from "/productions/brahmand/cast-v3/src/ivai2.js";

const SRC = 1254;                                  // the reference image is 1254 x 1254
const FACE = { x: 690, y: 632, s: 0.8, rot: -0.1, squash: 0.96 }; // where the 512-unit face sits on the screen
const THRUSTER = [628, 938];                       // glow under the thruster
let baseImg = null;
export async function loadIVAIImage(url = "/productions/brahmand/cast-final/ivai/ivai-base.png") {
  if (!baseImg) baseImg = await new Promise((r, e) => { const i = new Image(); i.onload = () => r(i); i.onerror = e; i.src = url; });
  return baseImg;
}

export function makeIVAIImage({ size = 1024 } = {}) {
  if (!baseImg) throw new Error("call loadIVAIImage() first");
  const c = document.createElement("canvas"); c.width = c.height = size; const g = c.getContext("2d");
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false });
  const root = new THREE.Group(), body = new THREE.Group(); root.add(body);
  const card = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), mat); body.add(card);
  const k = size / SRC;
  let face = {}, t = 0, flip = false;
  function draw() {
    g.clearRect(0, 0, size, size);
    g.drawImage(baseImg, 0, 0, size, size);
    // live face on the screen
    g.save(); g.scale(k, k); g.translate(FACE.x, FACE.y); g.rotate(FACE.rot); g.scale(FACE.s * FACE.squash, FACE.s); g.translate(-256, -268);
    drawFace2(g, face, 1.1); g.restore();
    // thruster and light pulse
    const pulse = 0.75 + 0.25 * Math.sin(t * 9.1) * Math.sin(t * 3.7);
    g.save(); g.globalCompositeOperation = "lighter";
    const [tx, ty] = THRUSTER; const gr = g.createRadialGradient(tx * k, ty * k, 0, tx * k, ty * k, 70 * k);
    gr.addColorStop(0, `rgba(255,190,90,${0.55 * pulse})`); gr.addColorStop(1, "rgba(255,150,40,0)"); g.fillStyle = gr; g.fillRect(0, 0, size, size);
    g.restore();
    tex.needsUpdate = true;
  }
  draw();
  // api.canvas: the drawn satellite, for 2D shots (call update first)
  const api = {
    root, body, dish: new THREE.Group(), screen: card, canvas: c, screenMat: { envMapIntensity: 0, emissiveIntensity: 1 },
    setFace(f) { face = f || {}; },
    setArm() {},                                    // the cable arm is part of the picture
    /** per frame: time, facing (flip true = facing screen left), world size, tilt */
    update({ time = 0, camera, flip: fl = false, worldSize = 1 }) {
      t = time; flip = fl; draw();
      card.scale.set(worldSize * (flip ? -1 : 1), worldSize, 1);
      if (camera) card.quaternion.copy(camera.quaternion);
    },
  };
  return api;
}
