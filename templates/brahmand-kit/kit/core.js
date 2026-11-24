// IV-AI Brahmand kit: one persistent three.js stage for a whole part. Characters are built once per pose and
// expression (lip sync swaps textures per frame), backgrounds are the style-frame rooftop plate or the 3D cosmos,
// and a 2D overlay (captions, chips, cards) is drawn on top. kit.frame() returns one finished JPEG frame.
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { makeSky, makeStars, makeSaturn, makeEnv } from "/productions/brahmand/cast-v2/src/three/cosmos.js";
import { makeIVAI, IVAI_EXPR } from "/productions/brahmand/cast-v2/src/three/ivai.js";
import { makeIshu, POSES } from "/productions/brahmand/cast-v3/src/ishu.js";

export { THREE, POSES, IVAI_EXPR };
export { bridgeLine } from "./bridge.js";
export const C = { night: "#0B1026", abyss: "#060915", panel: "#161D44", star: "#F5F0E6", mist: "#A9B1D6", marigold: "#FFB547", teal: "#2F8F8A", cyan: "#7FE3FF" };
export const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
export const clamp01 = (x) => Math.max(0, Math.min(1, x));
const lerp = (a, b, k) => a + (b - a) * k;
const lerp3 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));

/** plate: { url, frame: [v0, v1] } = where the style frame's own 16:9 picture sits inside the (taller) plate image */
export async function createKit({ w, h, plate }) {
  const glCanvas = document.createElement("canvas");
  const gl = glCanvas.getContext("webgl2", { antialias: true, preserveDrawingBuffer: true, alpha: false });
  const renderer = new THREE.WebGLRenderer({ canvas: glCanvas, context: gl, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1); renderer.setSize(w, h, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, w / h, 0.05, 2000);
  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4 }));
  composer.setPixelRatio(1); composer.setSize(w, h);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(w, h), 0.45, 0.5, 0.9); composer.addPass(bloom);
  composer.addPass(new OutputPass());

  // the cosmos (same frame as the style frame's final shot)
  const fwd = new THREE.Vector3(0, 0, -1), up = new THREE.Vector3(0, 1, 0), right = new THREE.Vector3(1, 0, 0);
  const bandDir = right.clone().multiplyScalar(0.78).addScaledVector(up, -0.62).normalize();
  const galN = fwd.clone().cross(bandDir).normalize();
  const core = fwd.clone().multiplyScalar(0.55).addScaledVector(bandDir, -0.85).normalize();
  const sky = makeSky(renderer, { galN, core });
  const stars = makeStars({ galN }); stars.material.uniforms.uTime.value = 3.0; scene.add(stars);
  const planetLocal = new THREE.Vector3(1.2, 0.22, -6.4);
  const SUN = { space: new THREE.Vector3(-0.86, 0.36, 0.2).normalize(), roof: new THREE.Vector3(-0.55, 0.45, 0.7).normalize() };
  function roofEnv() {
    const sc = new THREE.Scene();
    const mat = new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: { sky: { value: sky } },
      vertexShader: `varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `uniform samplerCube sky; varying vec3 vD;
        void main(){ vec3 d = normalize(vD); vec3 c = textureCube(sky, d).rgb * 0.8 + vec3(0.05, 0.06, 0.14) * smoothstep(0.0, 0.8, d.y);
          float hz = exp(-pow((d.y - 0.02) / 0.16, 2.0)); c += vec3(1.0, 0.55, 0.32) * hz * 0.55;
          c += vec3(1.0, 0.72, 0.36) * pow(max(dot(d, normalize(vec3(-0.5, 0.35, 0.8))), 0.0), 18.0) * 3.0;
          c += vec3(1.0, 0.75, 0.42) * pow(max(dot(d, normalize(vec3(0.6, 0.3, 0.75))), 0.0), 24.0) * 2.0;
          c += vec3(0.42, 0.26, 0.2) * smoothstep(0.0, -0.5, d.y) * 0.6; gl_FragColor = vec4(c, 1.0); }` });
    sc.add(new THREE.Mesh(new THREE.SphereGeometry(10, 64, 32), mat));
    const pm = new THREE.PMREMGenerator(renderer); const e = pm.fromScene(sc, 0, 0.1, 100).texture; pm.dispose(); return e;
  }
  const envs = { roof: roofEnv(), space: makeEnv(renderer, sky, SUN.space, planetLocal.clone().normalize()) };
  envs.party = envs.roof; envs.studio = envs.roof;

  // lights: one rig per mode, switched by visibility
  const rigs = {};
  const rig = (name, build) => { const g = new THREE.Group(); build(g); g.visible = false; scene.add(g); rigs[name] = g; };
  rig("space", (g) => { const k = new THREE.DirectionalLight(0xfff1dc, 3.2); k.position.copy(SUN.space).multiplyScalar(10); g.add(k);
    const b = new THREE.PointLight(0xffb866, 6.0, 0, 1.4); b.position.set(planetLocal.x - 0.68, planetLocal.y, planetLocal.z + 2.2); g.add(b);
    const r = new THREE.DirectionalLight(0x7f9cff, 1.2); r.position.set(0.6, 0.5, -1).multiplyScalar(10); g.add(r); g.add(new THREE.HemisphereLight(0x2a3a7a, 0x120c08, 0.35)); });
  rig("roof", (g) => { const k = new THREE.DirectionalLight(0xffc46b, 2.3); k.position.copy(SUN.roof).multiplyScalar(10); g.add(k);
    const f = new THREE.PointLight(0xffb35c, 2.2, 0, 1.6); f.position.set(-1.5, 1.4, 1.2); g.add(f);
    const r = new THREE.DirectionalLight(0x9fb4ff, 2.4); r.position.set(0.8, 0.9, -1.0).multiplyScalar(10); g.add(r);
    const r2 = new THREE.DirectionalLight(0x9fb4ff, 0.9); r2.position.set(-0.9, 0.6, -0.8).multiplyScalar(10); g.add(r2);
    g.add(new THREE.HemisphereLight(0x33407a, 0x3a2418, 0.55)); });
  rig("party", (g) => { const lamp = new THREE.PointLight(0xffc27a, 9, 0, 1.6); lamp.position.set(-1.1, 1.6, 0.6); g.add(lamp);
    const fill = new THREE.DirectionalLight(0x8ea4ff, 0.7); fill.position.set(1, 1.2, 1.5); g.add(fill);
    const rim = new THREE.DirectionalLight(0x9fb4ff, 1.4); rim.position.set(0.5, 1.5, -2); g.add(rim);
    g.add(new THREE.HemisphereLight(0x2a3366, 0x1a1020, 0.6)); });

  // the rooftop plate as the background (cropped to the frame's aspect and zoom)
  const plateTex = await new THREE.TextureLoader().loadAsync(plate.url); const [pv0, pv1] = plate.frame || [0, 1];
  plateTex.colorSpace = THREE.SRGBColorSpace; plateTex.minFilter = THREE.LinearFilter;
  const ROOF = { cam: [0, 0.651, 2.605], fov: 32, plateAspect: 16 / 9 };
  const loader = new THREE.TextureLoader();
  const [satTex, ringTex] = await Promise.all([loader.loadAsync("/productions/brahmand/style-frame/assets/textures/saturn-2k.jpg"), loader.loadAsync("/productions/brahmand/style-frame/assets/textures/saturn-ring-alpha-2k.png")]);
  satTex.colorSpace = THREE.SRGBColorSpace; satTex.wrapS = THREE.RepeatWrapping; ringTex.colorSpace = THREE.SRGBColorSpace;
  const saturn = makeSaturn(satTex, ringTex, SUN.space); saturn.group.rotation.set(0.3, 0, -0.37, "ZXY"); saturn.group.visible = false; scene.add(saturn.group);

  // ---------- characters ----------
  const ishuCache = new Map(); // key -> model
  let ishuNow = null;
  const poseKey = (p) => JSON.stringify(p);
  function blendPose(a, b, k) {
    const A = typeof a === "string" ? POSES[a] : a, B = typeof b === "string" ? POSES[b] : b;
    if (k <= 0) return A; if (k >= 1) return B;
    const side = (s) => ({ u: lerp3(A[s].u, B[s].u, k), f: lerp3(A[s].f, B[s].f, k), hand: k < 0.5 ? A[s].hand : B[s].hand });
    return { R: side("R"), L: side("L"), head: lerp3(A.head, B.head, k), lean: lerp(A.lean || 0, B.lean || 0, k) };
  }
  function getIshu(pose, expr, blink, env) {
    const key = `${poseKey(pose)}|${expr}|${blink ? 1 : 0}`;
    if (!ishuCache.has(key)) {
      if (ishuCache.size > 10) { const [k0, m0] = ishuCache.entries().next().value; scene.remove(m0.root); m0.root.traverse((o) => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose && o.material.dispose(); } }); ishuCache.delete(k0); }
      const m = makeIshu(env, { pose, expr, blink });
      m.baseHead = m.headPivot.rotation.clone(); m.root.visible = false; scene.add(m.root);
      ishuCache.set(key, m);
    }
    return ishuCache.get(key);
  }
  const ivais = {};
  const getIvai = (mode) => { if (!ivais[mode]) { ivais[mode] = makeIVAI(envs[mode] || envs.roof); ivais[mode].root.visible = false; scene.add(ivais[mode].root); } return ivais[mode]; };
  let armNow = {};

  // ---------- 2D overlay ----------
  const out = document.createElement("canvas"); out.width = w; out.height = h; const og = out.getContext("2d");
  const ov = document.createElement("canvas"); ov.width = w; ov.height = h; const g = ov.getContext("2d");
  const U = h / 960; // overlay unit: 1 at 540 x 960

  const props = {};
  const kit = {
    THREE, scene, camera, renderer, w, h, U, g, props, envs, saturn, sky, stars, C,
    /** start a frame: background, lights, camera */
    begin({ mode = "roof", cam, bloomStrength = 0.45, exposure = 1.0, starGain = 1.0, skyGain = 1.0 }) {
      for (const k in rigs) rigs[k].visible = k === (mode === "studio" ? "roof" : mode);
      for (const k in props) props[k].visible = false;
      for (const k in ivais) ivais[k].root.visible = false;
      for (const m of ishuCache.values()) m.root.visible = false;
      saturn.group.visible = false; stars.visible = false;
      bloom.strength = bloomStrength; renderer.toneMappingExposure = exposure;
      camera.aspect = w / h;
      if (mode === "roof") {
        // pure zoom and a small truck from the plate's own camera, with the plate cropped to match
        const c = cam || {}; const fov = c.fov || ROOF.fov, px = c.pan ? c.pan[0] : 0, py = c.pan ? c.pan[1] : 0;
        camera.fov = fov; camera.position.set(ROOF.cam[0] + px, ROOF.cam[1] + py, ROOF.cam[2]); camera.lookAt(px, ROOF.cam[1] + py, 0);
        const z = Math.tan((fov / 2) * Math.PI / 180) / Math.tan((ROOF.fov / 2) * Math.PI / 180);
        const hF = z, wF = z * (w / h) / ROOF.plateAspect;
        const visH0 = 2 * ROOF.cam[2] * Math.tan((ROOF.fov / 2) * Math.PI / 180), visW0 = visH0 * ROOF.plateAspect;
        const cu = 0.5 + px / visW0, cv = 0.5 + py / visH0;
        plateTex.repeat.set(wF, hF * (pv1 - pv0)); plateTex.offset.set(cu - wF / 2, pv0 + (cv - hF / 2) * (pv1 - pv0)); plateTex.needsUpdate = true;
        scene.background = plateTex; scene.backgroundIntensity = 1.0;
      } else if (mode === "space") {
        scene.background = sky; scene.backgroundIntensity = skyGain; stars.visible = true; stars.material.uniforms.uGain.value = starGain;
        camera.fov = cam.fov || 32; camera.position.set(...cam.pos); camera.lookAt(new THREE.Vector3(...cam.target));
      } else {
        scene.background = new THREE.Color(cam.bg || "#0a0d1f");
        camera.fov = cam.fov || 32; camera.position.set(...cam.pos); camera.lookAt(new THREE.Vector3(...cam.target));
      }
      camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
      g.clearRect(0, 0, w, h);
      kit.mode = mode;
    },
    showSaturn(pos, scale = 1) {
      saturn.group.visible = true; saturn.group.position.set(...pos); saturn.group.scale.setScalar(scale); saturn.group.updateMatrixWorld(true);
      const c = new THREE.Vector3(); saturn.group.getWorldPosition(c); saturn.uniforms.center.value.copy(c); saturn.uniforms.R.value = scale;
      saturn.uniforms.axis.value.set(0, 1, 0).applyQuaternion(saturn.group.getWorldQuaternion(new THREE.Quaternion())); saturn.uniforms.camPos.value.copy(camera.position);
    },
    /** Ishu: pose (name or object), poseFrom + k for a blend, expr, mouth letter, blink, transform, idle motion */
    ishu({ pose = "stand", poseFrom = null, k = 1, expr = "neutral", mouth = null, blink = false, pos = [0, 0, 0], yaw = 0, scale = 1, t = 0, talk = 0 }) {
      const kq = poseFrom ? Math.round(clamp01(k) * 4) / 4 : 1;
      const P = poseFrom ? blendPose(poseFrom, pose, kq) : (typeof pose === "string" ? POSES[pose] : pose);
      const m = getIshu(P, expr, blink, envs[kit.mode] || envs.roof);
      m.root.visible = true; m.setMouth(mouth);
      m.root.position.set(...pos); m.root.rotation.set(0, yaw + 0.03 * Math.sin(t * 0.7), 0.008 * Math.sin(t * 1.1)); m.root.scale.setScalar(scale);
      const nod = talk * (0.035 * Math.sin(t * 7.3) + 0.02 * Math.sin(t * 3.1));
      m.headPivot.rotation.set(m.baseHead.x + nod + 0.012 * Math.sin(t * 0.9), m.baseHead.y + 0.02 * Math.sin(t * 0.6), m.baseHead.z, "YXZ");
      ishuNow = m; return m;
    },
    /** IV-AI: face, arm, body pose, hover bob */
    ivai({ face, arm = "rest", pos = [0, 0, 0], ry = 0.3, rx = 0, rz = 0, scale = 0.32, dish = 0, t = 0 }) {
      const iv = getIvai(kit.mode === "space" ? "space" : "roof");
      iv.root.visible = true; iv.setFace(face);
      if (armNow[kit.mode] !== arm) { iv.setArm(arm); armNow[kit.mode] = arm; }
      iv.root.position.set(pos[0], pos[1] + 0.012 * Math.sin(t * 1.7), pos[2]); iv.root.scale.setScalar(scale);
      iv.body.rotation.set(rx + 0.03 * Math.sin(t * 1.3), ry + 0.04 * Math.sin(t * 0.8), rz + 0.02 * Math.sin(t * 1.1));
      iv.dish.rotation.set(0.12 + dish, 0, -0.08);
      iv.screenMat.envMapIntensity = kit.mode === "space" ? 0.9 : 0.25; iv.screenMat.emissiveIntensity = kit.mode === "space" ? 1.35 : 1.15;
      return iv;
    },
    /** project a world point to overlay pixels */
    toScreen(p) { const v = new THREE.Vector3(...p).project(camera); return [(v.x * 0.5 + 0.5) * w, (1 - (v.y * 0.5 + 0.5)) * h]; },
    finish() {
      composer.render();
      og.drawImage(glCanvas, 0, 0); og.drawImage(ov, 0, 0);
      return out.toDataURL("image/jpeg", 0.93);
    },
  };
  return kit;
}

// ---------- overlay helpers (2D) ----------
/** text with *key* words in marigold; returns width. style: font size px, stroke */
export function richText(g, text, x, y, { size, font = "Mukta", weight = 800, fill = C.star, key = C.marigold, stroke = C.night, strokeW = 0.16, align = "center", maxW = 1e9 } = {}) {
  g.font = `${weight} ${size}px ${font}`; g.textBaseline = "alphabetic"; g.lineJoin = "round";
  // a '*' opens a key span at a word start, closes it at a word end, toggles when it stands alone (same rule as
  // tools/captions.py star_roles), so an unbalanced chunk such as "nahi* aaya." or "*Kal," never inverts
  const parts = []; let k = false, seg = "";
  for (let i = 0; i < text.length; i++) {
    const ch = text[i]; if (ch !== "*") { seg += ch; continue; }
    const prev = i > 0 ? text[i - 1] : " ", next = i + 1 < text.length ? text[i + 1] : " ", sp = (c) => /\s/.test(c);
    if (seg) parts.push({ s: seg, key: k }); seg = "";
    k = sp(prev) && !sp(next) ? true : !sp(prev) ? false : !k;
  }
  if (seg) parts.push({ s: seg, key: k });
  // "nahi* aaya.": a closing star with no opener means the chunk began inside a span
  const first = text.indexOf("*");
  if (first > 0 && !/\s/.test(text[first - 1]) && parts.length) parts[0].key = true;
  // wrap into lines by words
  const words = []; for (const p of parts) for (const wd of p.s.split(/(\s+)/)) if (wd) words.push({ s: wd, key: p.key });
  const lines = [[]]; let lw = 0;
  for (const wd of words) { const ww = g.measureText(wd.s).width; if (lw + ww > maxW && lines[lines.length - 1].length && wd.s.trim()) { lines.push([]); lw = 0; if (!wd.s.trim()) continue; } lines[lines.length - 1].push(wd); lw += ww; }
  const lh = size * 1.12;
  lines.forEach((ln, i) => {
    while (ln.length && !ln[ln.length - 1].s.trim()) ln.pop();
    const tw = ln.reduce((a, wd) => a + g.measureText(wd.s).width, 0);
    let cx = align === "center" ? x - tw / 2 : align === "right" ? x - tw : x; const cy = y + i * lh;
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = size * strokeW; let xx = cx; for (const wd of ln) { g.strokeText(wd.s, xx, cy); xx += g.measureText(wd.s).width; } }
    let xx = cx; for (const wd of ln) { g.fillStyle = wd.key ? key : fill; g.fillText(wd.s, xx, cy); xx += g.measureText(wd.s).width; }
  });
  return lines.length * lh;
}
/** "Poori kahani" end card: a quiet English line ("Full story: Saturday, 7 pm IST", worded by kit/bridge.js
 * bridgeLine() from pack.json, never typed into a part) that eases in at `at` and holds to the last frame.
 * Calm ease-out quart over `dur` s with a small rise, no overshoot; a pure function of t. The text before the first
 * ": " is marigold, the rest star. Centred at x, inside Instagram's safe box at the 540x960 overlay scale (top band
 * ends ~125 U, bottom band starts ~785 U, right rail past ~480 U): it shrinks to fit 30 to 480 U and never below
 * 18 U, and throws if it still cannot, so a render never ships a card under the rail. Sets its own textAlign and
 * textBaseline. Returns the card's box in overlay pixels (or null before `at`). */
export function bridgeCard(kit, t, { text, at, x = null, y = 372, size = 19, dur = 0.6, rise = 8 } = {}) {
  if (!text) throw new Error("bridgeCard: no text (word it with bridgeLine(pack.long))");
  const g = kit.g, U = kit.U, cx = x === null ? kit.w / 2 : x;
  if (y < 125 + size || y > 785 - size) throw new Error(`bridgeCard: y ${y} U is inside Instagram's top or bottom band`);
  const k = clamp01((t - at) / dur); if (k <= 0) return null;
  const e = 1 - Math.pow(1 - k, 4); // ease-out quart: settles, never overshoots (no bounce on text)
  const i = text.indexOf(": "), head = i >= 0 ? text.slice(0, i + 1) : "", tail = i >= 0 ? text.slice(i + 1) : text;
  g.save(); let s = size;
  const widthAt = (sz) => { g.font = `800 ${sz * U}px Mukta`; return g.measureText(head + tail).width + sz * U * 1.6; };
  while (s > 18 && (widthAt(s) > 2 * Math.min(cx - 30 * U, 480 * U - cx))) s -= 0.5;
  const pw = widthAt(s), ph = s * U * 1.7;
  if (pw > 2 * Math.min(cx - 30 * U, 480 * U - cx) + 0.5) { g.restore(); throw new Error(`bridgeCard: "${text}" does not fit inside x 30 to 480 U at 18 U`); }
  const yy = y * U + (1 - e) * rise * U, x0 = cx - pw / 2;
  g.globalAlpha = e; g.textAlign = "left"; g.textBaseline = "middle";
  g.fillStyle = "rgba(11,16,38,0.82)"; g.strokeStyle = "rgba(255,181,71,0.55)"; g.lineWidth = 1.5 * U;
  g.beginPath(); g.roundRect(x0, yy - ph / 2, pw, ph, ph / 2); g.fill(); g.stroke();
  g.font = `800 ${s * U}px Mukta`; let tx = x0 + s * U * 0.8; const ty = yy + s * U * 0.06;
  if (head) { g.fillStyle = C.marigold; g.fillText(head, tx, ty); tx += g.measureText(head).width; }
  g.fillStyle = C.star; g.fillText(tail, tx, ty); g.restore();
  return { x0, y0: yy - ph / 2, x1: x0 + pw, y1: yy + ph / 2, size: s };
}
// pill text is drawn from the pill's left edge, so it sets textAlign itself (a caller's "center" cut "ONE SIMPLE RULE" to "MPLE RULE", 19 Nov 2026).
export function pill(g, text, x, y, { size, bg = C.marigold, fg = C.night, align = "center", font = "Mukta", weight = 800, alpha = 1, pad = 0.55 } = {}) {
  g.save(); g.globalAlpha = alpha; g.font = `${weight} ${size}px ${font}`;
  const tw = g.measureText(text).width, ph = size * 1.55, pw = tw + size * pad * 2 * 1.4;
  const x0 = align === "center" ? x - pw / 2 : align === "right" ? x - pw : x;
  g.fillStyle = bg; g.beginPath(); g.roundRect(x0, y - ph / 2, pw, ph, ph / 2); g.fill();
  g.fillStyle = fg; g.textBaseline = "middle"; g.textAlign = "left"; g.fillText(text, x0 + size * pad * 1.4, y + size * 0.06); g.restore();
  return pw;
}
