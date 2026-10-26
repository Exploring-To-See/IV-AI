// Brahmand style frame: the cosmos layer (three.js r181, MIT, vendored in assets/vendor/three).
// Everything here renders from one number, the composition time t, so every frame is deterministic.
// Shader parts: sky (Milky Way, nebula, faint stars) baked once into a cube map by a fragment shader;
// Saturn surface (terminator, ring shadow, limb darkening, atmosphere rim); rings (planet shadow,
// lit vs back-lit side); twinkling point stars. three.js parts: camera, Pathik (built from primitives,
// physically based gold foil), lights, bloom (UnrealBloomPass) and tone mapping.
import * as THREE from "three";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export const W = 1920;
export const H = 1080;
export const FOV = 32; // vertical, degrees
export const FOCAL = H / 2 / Math.tan((FOV / 2) * Math.PI / 180); // px, 1883 at 1080
export const P0 = 8 * Math.PI / 180; // pitch on the rooftop (just above the horizon)
export const P1 = 62 * Math.PI / 180; // pitch in deep space

// ---------- seeded random (no Math.random anywhere) ----------
export function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const smooth = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };

// ---------- shared GLSL ----------
const NOISE = /* glsl */ `
float hash13(vec3 p){ p = fract(p*0.1031); p += dot(p, p.zyx+31.32); return fract((p.x+p.y)*p.z); }
float vnoise(vec3 p){
  vec3 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  float n000=hash13(i), n100=hash13(i+vec3(1,0,0)), n010=hash13(i+vec3(0,1,0)), n110=hash13(i+vec3(1,1,0));
  float n001=hash13(i+vec3(0,0,1)), n101=hash13(i+vec3(1,0,1)), n011=hash13(i+vec3(0,1,1)), n111=hash13(i+vec3(1,1,1));
  return mix(mix(mix(n000,n100,f.x),mix(n010,n110,f.x),f.y), mix(mix(n001,n101,f.x),mix(n011,n111,f.x),f.y), f.z);
}
float fbm(vec3 p){ float v=0.0, a=0.5; for(int i=0;i<6;i++){ v+=a*vnoise(p); p=p*2.03+vec3(1.7,9.2,3.1); a*=0.5; } return v; }
`;

// ---------- the sky, a fragment shader baked into a cube map once ----------
function makeSky(renderer, frame) {
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      galN: { value: frame.galN },
      core: { value: frame.core },
    },
    vertexShader: /* glsl */ `varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: /* glsl */ `
      precision highp float;
      varying vec3 vDir; uniform vec3 galN; uniform vec3 core;
      ${NOISE}
      void main(){
        vec3 d = normalize(vDir);
        float b = dot(d, galN);
        float coreK = pow(max(dot(d, core), 0.0), 6.0);
        float band = exp(-b*b/(2.0*0.13*0.13));
        float bandTight = exp(-b*b/(2.0*0.05*0.05));
        float n1 = fbm(d*2.6);
        float n2 = fbm(d*7.0 + 3.1);
        float n3 = fbm(d*18.0 + 9.4);
        // dark dust lanes along the middle of the band
        float lanes = smoothstep(0.42, 0.68, fbm(d*5.0 + vec3(7.0,1.0,4.0) + n2*0.8)) * exp(-b*b/(2.0*0.06*0.06));
        vec3 base = vec3(0.0030, 0.0042, 0.0115);
        vec3 mwCol = mix(vec3(0.10, 0.12, 0.26), vec3(0.62, 0.50, 0.36), clamp(coreK*1.6 + bandTight*0.25, 0.0, 1.0));
        vec3 mw = mwCol * band * (0.35 + 0.9*n2*n2 + 0.5*n3) * (1.0 - 0.85*lanes) * 0.55;
        mw += vec3(0.95, 0.72, 0.45) * coreK * bandTight * 0.35 * (1.0 - 0.7*lanes);
        // faint tonal nebulosity: indigo and a little teal, never rainbow
        float neb = pow(n1, 3.2);
        vec3 nebCol = vec3(0.11, 0.08, 0.30)*neb*0.55 + vec3(0.02, 0.10, 0.14)*pow(fbm(d*1.7+11.0), 4.0)*0.9;
        vec3 col = base + mw + nebCol;
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const scene = new THREE.Scene();
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(50, 64, 32), mat));
  const rt = new THREE.WebGLCubeRenderTarget(1024, { type: THREE.HalfFloatType, generateMipmaps: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
  const cam = new THREE.CubeCamera(0.1, 100, rt);
  cam.update(renderer, scene);
  return rt.texture;
}

// ---------- point stars with real twinkle ----------
function makeStars(frame) {
  const r = rng(7);
  const N1 = 9000, N2 = 9000;
  const pos = new Float32Array((N1 + N2) * 3), col = new Float32Array((N1 + N2) * 3), siz = new Float32Array(N1 + N2), ph = new Float32Array(N1 + N2);
  const v = new THREE.Vector3();
  const tint = (k) => { // k 0 cool blue-white .. 1 warm
    if (k < 0.25) return [0.75, 0.85, 1.0];
    if (k < 0.75) return [1.0, 0.97, 0.92];
    if (k < 0.93) return [1.0, 0.86, 0.66];
    return [1.0, 0.72, 0.52];
  };
  const gn = frame.galN;
  const a1 = new THREE.Vector3(1, 0, 0).cross(gn).normalize();
  const a2 = gn.clone().cross(a1).normalize();
  for (let i = 0; i < N1 + N2; i++) {
    if (i < N1) {
      const z = r() * 2 - 1, th = r() * Math.PI * 2, s = Math.sqrt(1 - z * z);
      v.set(s * Math.cos(th), z, s * Math.sin(th));
    } else { // concentrated in the Milky Way band
      const th = r() * Math.PI * 2;
      const g = (r() + r() + r() - 1.5) * 0.16;
      v.copy(a1).multiplyScalar(Math.cos(th)).addScaledVector(a2, Math.sin(th)).addScaledVector(gn, g).normalize();
    }
    v.multiplyScalar(400);
    pos.set([v.x, v.y, v.z], i * 3);
    const m = Math.pow(r(), i < N1 ? 9.0 : 12.0); // most stars faint, a few bright
    const c = tint(r());
    const bright = (i < N1 ? 0.10 : 0.07) + 3.2 * m;
    col.set([c[0] * bright, c[1] * bright, c[2] * bright], i * 3);
    siz[i] = 1.1 + 3.6 * Math.pow(m, 0.7);
    ph[i] = r() * 6.2832;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  g.setAttribute("size", new THREE.BufferAttribute(siz, 1));
  g.setAttribute("phase", new THREE.BufferAttribute(ph, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: { value: 0 }, uGain: { value: 1 } },
    vertexShader: /* glsl */ `
      attribute vec3 color; attribute float size; attribute float phase;
      uniform float uTime; uniform float uGain; varying vec3 vCol;
      void main(){
        float tw = 0.78 + 0.22*sin(uTime*(1.3 + fract(phase*3.7)*2.4) + phase);
        vCol = color * tw * uGain;
        vec4 mv = modelViewMatrix*vec4(position,1.0);
        gl_PointSize = size; gl_Position = projectionMatrix*mv;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vCol;
      void main(){ vec2 q = gl_PointCoord*2.0-1.0; float r2 = dot(q,q); if(r2>1.0) discard;
        float a = exp(-r2*4.0); gl_FragColor = vec4(vCol*a, 1.0); }`,
  });
  const pts = new THREE.Points(g, mat);
  pts.frustumCulled = false;
  return pts;
}

// ---------- drifting dust motes close to the camera: parallax, depth ----------
function makeDust() {
  const r = rng(21);
  const N = 260;
  const pos = new Float32Array(N * 3), siz = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    pos.set([(r() * 2 - 1) * 4.2, (r() * 2 - 1) * 2.6, -1.2 - r() * 9], i * 3);
    siz[i] = 1.0 + r() * 2.2;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  g.setAttribute("size", new THREE.BufferAttribute(siz, 1));
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uGain: { value: 0 } },
    vertexShader: /* glsl */ `attribute float size; uniform float uGain; varying float vA;
      void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); float d = -mv.z;
        gl_PointSize = size * 6.0 / max(d, 0.5); vA = uGain * smoothstep(0.6, 2.5, d) * (1.0 - smoothstep(6.0, 11.0, d));
        gl_Position = projectionMatrix*mv; }`,
    fragmentShader: /* glsl */ `varying float vA; void main(){ vec2 q = gl_PointCoord*2.0-1.0; float r2 = dot(q,q); if(r2>1.0) discard;
      gl_FragColor = vec4(vec3(1.0,0.86,0.62)*exp(-r2*3.0)*vA*0.35, 1.0); }`,
  });
  const pts = new THREE.Points(g, mat);
  pts.frustumCulled = false;
  return pts;
}

// ---------- Saturn ----------
const SAT = { R: 1.0, rIn: 1.239, rOut: 2.27 }; // ring radii in planet radii (texture spans C ring to A ring edge)
function makeSaturn(tex, ringTex, sunDir) {
  const group = new THREE.Group();
  const shared = {
    sunDir: { value: sunDir },
    center: { value: new THREE.Vector3() },
    axis: { value: new THREE.Vector3(0, 1, 0) },
    camPos: { value: new THREE.Vector3() },
    R: { value: SAT.R }, rIn: { value: SAT.rIn }, rOut: { value: SAT.rOut },
    ringMap: { value: ringTex },
  };
  const planetMat = new THREE.ShaderMaterial({
    uniforms: { ...shared, map: { value: tex }, rot: { value: 0 } },
    vertexShader: /* glsl */ `varying vec3 vW; varying vec2 vUv; void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform sampler2D map; uniform sampler2D ringMap; uniform vec3 sunDir, center, axis, camPos; uniform float R, rIn, rOut, rot;
      varying vec3 vW; varying vec2 vUv;
      void main(){
        vec3 N = normalize(vW - center); vec3 V = normalize(camPos - vW);
        vec3 alb = texture2D(map, vec2(vUv.x + rot, vUv.y)).rgb;
        alb = pow(alb, vec3(1.35)) * vec3(1.22, 1.1, 0.92); // deeper bands, warmer gold
        float ndl = dot(N, sunDir);
        float diff = smoothstep(-0.10, 0.55, ndl);
        float shadow = 1.0;
        float den = dot(sunDir, axis);
        if (abs(den) > 1e-4) {
          float t = dot(center - vW, axis) / den;
          if (t > 0.0) {
            float r = length(vW + sunDir*t - center) / R;
            float u = (r - rIn) / (rOut - rIn);
            if (u > 0.0 && u < 1.0) shadow = 1.0 - 0.88*texture2D(ringMap, vec2(u, 0.5)).a;
          }
        }
        float mu = max(dot(N, V), 0.0);
        vec3 sun = vec3(1.0, 0.95, 0.86);
        vec3 col = alb * diff * shadow * sun * 1.0;
        float term = exp(-pow((ndl - 0.03)/0.11, 2.0));
        col += alb * term * vec3(0.55, 0.20, 0.05) * 0.35 * shadow;
        col *= mix(0.5, 1.0, pow(mu, 0.4));
        col += alb * vec3(0.9, 0.8, 0.6) * 0.012; // ringshine on the night side
        float fres = pow(1.0 - mu, 3.5);
        col += vec3(1.0, 0.82, 0.55) * fres * smoothstep(-0.2, 0.6, ndl) * 0.22;
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  const planet = new THREE.Mesh(new THREE.SphereGeometry(SAT.R, 160, 96), planetMat);
  group.add(planet);

  const atmoMat = new THREE.ShaderMaterial({
    side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { sunDir: shared.sunDir },
    vertexShader: /* glsl */ `varying vec3 vN; varying vec3 vNW; void main(){ vN = normalize(normalMatrix*normal); vNW = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: /* glsl */ `uniform vec3 sunDir; varying vec3 vN; varying vec3 vNW;
      void main(){ float i = pow(smoothstep(0.0, 0.30, -vN.z), 2.2);
        float lit = smoothstep(-0.35, 0.7, dot(-vNW, sunDir));
        gl_FragColor = vec4(vec3(1.0, 0.80, 0.52) * i * lit * 0.45, 1.0); }`,
  });
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(SAT.R * 1.05, 96, 64), atmoMat);
  group.add(atmo);

  const ringGeo = new THREE.RingGeometry(SAT.R * SAT.rIn, SAT.R * SAT.rOut, 384, 4);
  ringGeo.rotateX(-Math.PI / 2);
  const ringMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    uniforms: { ...shared },
    vertexShader: /* glsl */ `varying vec3 vW; varying vec3 vL; void main(){ vL = position; vec4 w = modelMatrix*vec4(position,1.0); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: /* glsl */ `
      precision highp float;
      uniform sampler2D ringMap; uniform vec3 sunDir, center, axis, camPos; uniform float R, rIn, rOut;
      varying vec3 vW; varying vec3 vL;
      void main(){
        float r = length(vL.xz) / R;
        float u = (r - rIn) / (rOut - rIn);
        if (u < 0.0 || u > 1.0) discard;
        vec4 tex = texture2D(ringMap, vec2(u, 0.5));
        vec3 oc = vW - center; float b = dot(oc, sunDir);
        float d = sqrt(max(dot(oc, oc) - b*b, 0.0));
        float sh = (b < 0.0) ? mix(0.05, 1.0, smoothstep(R*0.985, R*1.02, d)) : 1.0;
        float ls = dot(axis, sunDir); float vs = dot(axis, normalize(camPos - vW));
        float side = (ls*vs > 0.0) ? 1.0 : 0.3;
        vec3 col = tex.rgb * (0.22 + 1.25*abs(ls)) * side * sh * vec3(1.0, 0.95, 0.86) * 1.1;
        gl_FragColor = vec4(col, tex.a * 0.96);
      }`,
  });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  group.add(ring);
  return { group, planet, ring, atmo, uniforms: shared, planetMat };
}

// ---------- Pathik, built from primitives ----------
function foilTextures(fontReady) {
  const S = 1024;
  const r = rng(99);
  // Voronoi facets: each crinkle facet gets its own tilt -> faceted normal map, the look of crumpled foil
  const NS = 150;
  const seeds = [];
  for (let i = 0; i < NS; i++) seeds.push([r() * S, r() * S, (r() * 2 - 1) * 0.34, (r() * 2 - 1) * 0.34, 0.93 + r() * 0.12]);
  const G = 8, cell = S / G, grid = Array.from({ length: G * G }, () => []);
  seeds.forEach((s, i) => grid[Math.floor(s[1] / cell) * G + Math.floor(s[0] / cell)].push(i));
  const nCan = document.createElement("canvas"); nCan.width = nCan.height = S;
  const cCan = document.createElement("canvas"); cCan.width = cCan.height = S;
  const rCan = document.createElement("canvas"); rCan.width = rCan.height = S;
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
      const edge = Math.sqrt(second) - Math.sqrt(best); // distance to the facet's edge
      const crease = Math.exp(-edge * 0.28);
      let nx = s[2] * (1 - 0.5 * crease), ny = s[3] * (1 - 0.5 * crease);
      const nz = Math.sqrt(Math.max(0.05, 1 - nx * nx - ny * ny));
      const k = (y * S + x) * 4;
      nImg.data[k] = (nx * 0.5 + 0.5) * 255; nImg.data[k + 1] = (ny * 0.5 + 0.5) * 255; nImg.data[k + 2] = (nz * 0.5 + 0.5) * 255; nImg.data[k + 3] = 255;
      // gold albedo, a little different per facet; creases darker
      const v = s[4] * (1 - 0.35 * crease);
      cImg.data[k] = clamp(232 * v, 0, 255); cImg.data[k + 1] = clamp(172 * v, 0, 255); cImg.data[k + 2] = clamp(78 * v, 0, 255); cImg.data[k + 3] = 255;
      const rough = 0.3 + 0.25 * (s[4] - 0.93) + 0.3 * crease;
      rImg.data[k] = rImg.data[k + 1] = rImg.data[k + 2] = clamp(rough * 255, 0, 255); rImg.data[k + 3] = 255;
    }
  }
  nCtx.putImageData(nImg, 0, 0); cCtx.putImageData(cImg, 0, 0); rCtx.putImageData(rImg, 0, 0);
  // front face colour: scorch mark, a riveted patch, the stencil पथिक-१
  const fCan = document.createElement("canvas"); fCan.width = fCan.height = S;
  const f = fCan.getContext("2d");
  f.drawImage(cCan, 0, 0);
  const sg = f.createRadialGradient(170, 840, 10, 170, 840, 230);
  sg.addColorStop(0, "rgba(40,22,10,0.85)"); sg.addColorStop(0.5, "rgba(60,32,12,0.45)"); sg.addColorStop(1, "rgba(60,32,12,0)");
  f.fillStyle = sg; f.fillRect(0, 0, S, S);
  f.save(); f.translate(860, 130); f.rotate(0.12);
  f.fillStyle = "#c9cedc"; f.fillRect(-70, -50, 140, 100);
  f.fillStyle = "#8a90a6"; [[-55, -36], [55, -36], [-55, 36], [55, 36]].forEach(([a, b]) => { f.beginPath(); f.arc(a, b, 8, 0, 7); f.fill(); });
  f.restore();
  f.save();
  f.font = '800 78px "Anek Devanagari"';
  f.fillStyle = "rgba(70,40,12,0.78)"; f.textAlign = "center";
  f.fillText("पथिक-१", 560, 960);
  f.restore();
  const mk = (c, srgb) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 4; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  return { normal: mk(nCan), color: mk(cCan, true), front: mk(fCan, true), rough: mk(rCan) };
}

function faceTexture(state) { // the screen: eyes and mouth glow #BDF2FF on #0F1636
  const S = 512, c = document.createElement("canvas"); c.width = c.height = S;
  const g = c.getContext("2d");
  const bg = g.createRadialGradient(S / 2, S / 2, 40, S / 2, S / 2, S / 2);
  bg.addColorStop(0, "#18224a"); bg.addColorStop(1, "#070b1e");
  g.fillStyle = bg; g.fillRect(0, 0, S, S);
  g.globalAlpha = 0.08; g.fillStyle = "#BDF2FF";
  for (let y = 0; y < S; y += 6) g.fillRect(0, y, S, 2);
  g.globalAlpha = 1;
  g.fillStyle = "#BDF2FF"; g.strokeStyle = "#BDF2FF"; g.lineCap = "round";
  g.shadowColor = "#7fe3ff"; g.shadowBlur = 18;
  const eye = (x) => {
    if (state === "blink") { g.lineWidth = 16; g.beginPath(); g.moveTo(x - 30, 222); g.quadraticCurveTo(x, 236, x + 30, 222); g.stroke(); }
    else { g.beginPath(); g.ellipse(x, 214, 24, 40, 0, 0, Math.PI * 2); g.fill(); }
  };
  eye(196); eye(316);
  g.lineWidth = 15;
  if (state === "open") { // mouth for "namaste"
    g.beginPath(); g.ellipse(256, 330, 34, 26, 0, 0, Math.PI * 2); g.fill();
  } else {
    g.beginPath(); g.moveTo(206, 318); g.quadraticCurveTo(256, 352, 306, 318); g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

function solarTexture(broken) {
  const c = document.createElement("canvas"); c.width = 512; c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#c9cedc"; g.fillRect(0, 0, 512, 256);
  const cols = 6, rows = 3;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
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

function makePathik(env) {
  const foil = foilTextures();
  const root = new THREE.Group(); // position + glide
  const body = new THREE.Group(); // turn + roll
  root.add(body);
  const foilMat = (front) => new THREE.MeshPhysicalMaterial({
    color: 0xffffff, map: front ? foil.front : foil.color, metalness: 1.0, roughness: 1.0, roughnessMap: foil.rough,
    normalMap: foil.normal, normalScale: new THREE.Vector2(1.0, 1.0), envMap: env, envMapIntensity: 1.25,
  });
  const side = foilMat(false), front = foilMat(true);
  // BoxGeometry groups: +x, -x, +y, -y, +z (front), -z
  const box = new THREE.Mesh(new RoundedBoxGeometry(1.0, 0.92, 0.72, 4, 0.07), [side, side, side, side, front, side]);
  body.add(box);
  const metal = new THREE.MeshPhysicalMaterial({ color: 0xaab0c0, metalness: 0.9, roughness: 0.38, envMap: env, envMapIntensity: 1.1 });
  const darkMetal = new THREE.MeshPhysicalMaterial({ color: 0x5a6078, metalness: 0.85, roughness: 0.45, envMap: env });
  // screen face: bezel + glowing glass
  const bezel = new THREE.Mesh(new THREE.TorusGeometry(0.315, 0.035, 20, 96), metal);
  bezel.position.set(0, 0.04, 0.365); body.add(bezel);
  const faces = { rest: faceTexture("rest"), blink: faceTexture("blink"), open: faceTexture("open") };
  const screenMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f1636, emissive: 0xffffff, emissiveMap: faces.rest, emissiveIntensity: 1.35, map: faces.rest,
    metalness: 0.0, roughness: 0.08, clearcoat: 1.0, clearcoatRoughness: 0.05, envMap: env, envMapIntensity: 0.9,
  });
  const screen = new THREE.Mesh(new THREE.CircleGeometry(0.3, 96), screenMat);
  screen.position.set(0, 0.04, 0.368); body.add(screen);
  // dish on a mast with three struts
  const dishPts = [];
  for (let i = 0; i <= 24; i++) { const rr = (i / 24) * 0.42; dishPts.push(new THREE.Vector2(rr, rr * rr * 0.9)); }
  const dishGeo = new THREE.LatheGeometry(dishPts, 72);
  { // a dent on one side of the rim
    const p = dishGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const d = Math.hypot(x - 0.3, z - 0.18);
      p.setY(i, y - 0.05 * Math.exp(-d * d * 60));
    }
    dishGeo.computeVertexNormals();
  }
  const dish = new THREE.Group();
  const dishMesh = new THREE.Mesh(dishGeo, new THREE.MeshPhysicalMaterial({ color: 0xd6dae6, metalness: 0.75, roughness: 0.28, side: THREE.DoubleSide, envMap: env, envMapIntensity: 1.2 }));
  dish.add(dishMesh);
  const horn = new THREE.Mesh(new THREE.SphereGeometry(0.035, 16, 12), metal); horn.position.y = 0.34; dish.add(horn);
  for (let k = 0; k < 3; k++) {
    const a = (k / 3) * Math.PI * 2;
    const s = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.42, 6), darkMetal);
    const p0 = new THREE.Vector3(Math.cos(a) * 0.36, 0.12, Math.sin(a) * 0.36), p1 = new THREE.Vector3(0, 0.34, 0);
    s.position.copy(p0).add(p1).multiplyScalar(0.5);
    s.lookAt(p1); s.rotateX(Math.PI / 2); dish.add(s);
  }
  const mast = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.04, 0.16, 12), darkMetal);
  mast.position.y = 0.52; body.add(mast);
  dish.position.set(0, 0.58, 0); dish.rotation.set(0.12, 0, -0.08); body.add(dish);
  // good solar panel on the left, on an arm
  const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.22, 8), darkMetal);
  arm.rotation.z = Math.PI / 2; arm.position.set(-0.6, 0.02, 0); body.add(arm);
  const panelMat = new THREE.MeshPhysicalMaterial({ map: solarTexture(false), metalness: 0.4, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.08, envMap: env, envMapIntensity: 1.0 });
  const panel = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.38, 0.018), [darkMetal, darkMetal, darkMetal, darkMetal, panelMat, darkMetal]);
  panel.position.set(-1.06, 0.02, 0); panel.rotation.y = 0.25; body.add(panel);
  // broken, taped stub on the right, high
  const stub = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.17, 0.016), [darkMetal, darkMetal, darkMetal, darkMetal, new THREE.MeshPhysicalMaterial({ map: solarTexture(true), metalness: 0.35, roughness: 0.3, clearcoat: 1, envMap: env }), darkMetal]);
  stub.position.set(0.68, 0.3, 0.02); stub.rotation.set(0.1, -0.3, 0.35); body.add(stub);
  const stubArm = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.12, 8), darkMetal);
  stubArm.rotation.z = Math.PI / 2; stubArm.position.set(0.55, 0.28, 0.02); body.add(stubArm);
  // boom arm with a gripper, curving out on the right
  const boomCurve = new THREE.CatmullRomCurve3([new THREE.Vector3(0.5, -0.12, 0.08), new THREE.Vector3(0.78, -0.2, 0.14), new THREE.Vector3(1.0, -0.06, 0.18), new THREE.Vector3(1.12, 0.2, 0.16)]);
  const boom = new THREE.Mesh(new THREE.TubeGeometry(boomCurve, 40, 0.026, 10, false), metal); body.add(boom);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.04, 16, 12), metal); tip.position.set(1.12, 0.2, 0.16); body.add(tip);
  [-1, 1].forEach((s) => { const fng = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.008, 0.11, 6), metal); fng.position.set(1.13 + s * 0.03, 0.27, 0.16); fng.rotation.z = -s * 0.45; body.add(fng); });
  // feet / thrusters
  [-0.26, 0.26].forEach((x) => { const n = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.075, 0.08, 16), darkMetal); n.position.set(x, -0.5, 0); body.add(n); });
  root.scale.setScalar(0.36);
  return { root, body, screenMat, faces, dish };
}

function makeEnv(renderer, sky, sunDir, planetDir) {
  const scene = new THREE.Scene();
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: { sky: { value: sky }, sunDir: { value: sunDir }, planetDir: { value: planetDir } },
    vertexShader: /* glsl */ `varying vec3 vD; void main(){ vD = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: /* glsl */ `uniform samplerCube sky; uniform vec3 sunDir, planetDir; varying vec3 vD;
      void main(){ vec3 d = normalize(vD);
        vec3 c = textureCube(sky, d).rgb * 2.0;
        c += vec3(1.0, 0.72, 0.38) * pow(max(dot(d, planetDir), 0.0), 3.0) * 0.9;   // warm bounce from Saturn
        c += vec3(1.0, 0.95, 0.85) * pow(max(dot(d, sunDir), 0.0), 400.0) * 30.0; // the Sun, small and very bright
        c += vec3(1.0, 0.9, 0.75) * pow(max(dot(d, sunDir), 0.0), 12.0) * 0.6;
        c += vec3(0.10, 0.14, 0.32) * (0.5 + 0.5*d.y) * 0.25;                      // cool space fill
        gl_FragColor = vec4(c, 1.0); }`,
  });
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(10, 64, 32), mat));
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(scene, 0, 0.1, 100).texture;
  pm.dispose();
  return env;
}

// ---------- canvas 2D fallback (no WebGL): gradient sky, seeded stars, a shaded disc ----------
function fallback2D(canvas) {
  const g = canvas.getContext("2d");
  const r = rng(5), stars = Array.from({ length: 900 }, () => [r() * W, r() * H * 3, 0.3 + r() * 1.4, r() * 6]);
  return {
    render(t, s) {
      const sky = g.createLinearGradient(0, 0, 0, H);
      sky.addColorStop(0, "#060915"); sky.addColorStop(1, "#0B1026");
      g.fillStyle = sky; g.fillRect(0, 0, W, H);
      const off = s.tiltPx;
      for (const [x, y, rad, ph] of stars) { const yy = y - H * 2 + off * 0.4; if (yy < -4 || yy > H + 4) continue; g.globalAlpha = 0.5 + 0.4 * Math.sin(t * 2 + ph); g.fillStyle = "#F5F0E6"; g.beginPath(); g.arc(x, yy, rad, 0, 7); g.fill(); }
      g.globalAlpha = 1;
      const py = 470 - (1 - s.u) * 1400;
      const pg = g.createRadialGradient(1250, py - 90, 20, 1300, py, 300);
      pg.addColorStop(0, "#F2D7A0"); pg.addColorStop(0.7, "#C9963A"); pg.addColorStop(1, "#2a1a08");
      g.fillStyle = pg; g.beginPath(); g.arc(1300, py, 290, 0, 7); g.fill();
    },
  };
}

// ---------- build ----------
export async function buildCosmos(canvas) {
  let gl = null;
  try { gl = canvas.getContext("webgl2", { antialias: true, preserveDrawingBuffer: true, alpha: false }); } catch (e) { gl = null; }
  if (!gl) return { mode: "2d", ...fallback2D(canvas) };

  const renderer = new THREE.WebGLRenderer({ canvas, context: gl, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(1);
  renderer.setSize(W, H, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(FOV, W / H, 0.05, 2000);
  camera.rotation.order = "YXZ";

  // the "space rig": coordinates of the final framing (x right, y up, -z forward at pitch P1)
  const rig = new THREE.Group();
  rig.rotation.x = P1;
  scene.add(rig);
  rig.updateMatrixWorld(true);
  const toWorld = (v) => v.clone().applyQuaternion(rig.quaternion);

  const fwd = toWorld(new THREE.Vector3(0, 0, -1)), up = toWorld(new THREE.Vector3(0, 1, 0)), right = toWorld(new THREE.Vector3(1, 0, 0));
  const bandDir = right.clone().multiplyScalar(0.78).addScaledVector(up, -0.62).normalize();
  const galN = fwd.clone().cross(bandDir).normalize();
  const core = fwd.clone().multiplyScalar(0.55).addScaledVector(bandDir, -0.85).normalize();

  const sunLocal = new THREE.Vector3(-0.86, 0.36, 0.2).normalize();
  const sunDir = toWorld(sunLocal);

  const sky = makeSky(renderer, { galN, core });
  scene.background = sky;
  scene.backgroundIntensity = 0.3;

  const stars = makeStars({ galN });
  scene.add(stars);
  const dust = makeDust();
  rig.add(dust);

  const loader = new THREE.TextureLoader();
  const [satTex, ringTex] = await Promise.all([
    loader.loadAsync("assets/textures/saturn-2k.jpg"),
    loader.loadAsync("assets/textures/saturn-ring-alpha-2k.png"),
  ]);
  satTex.colorSpace = THREE.SRGBColorSpace; satTex.anisotropy = 8; satTex.wrapS = THREE.RepeatWrapping;
  ringTex.colorSpace = THREE.SRGBColorSpace;
  const saturn = makeSaturn(satTex, ringTex, sunDir);
  rig.add(saturn.group);
  // ring opening: axis tipped toward camera 17 degrees, rolled 21 degrees
  saturn.group.rotation.set(0.30, 0, -0.37, "ZXY");

  const planetLocal = new THREE.Vector3(1.2, 0.22, -6.4);
  const env = makeEnv(renderer, sky, sunDir, toWorld(planetLocal.clone().normalize()));
  if (document.fonts && document.fonts.load) { try { await document.fonts.load('800 78px "Anek Devanagari"', "पथिक"); } catch (e) {} }
  const pathik = makePathik(env);
  rig.add(pathik.root);

  const key = new THREE.DirectionalLight(0xfff1dc, 3.2); key.position.copy(sunDir).multiplyScalar(10); scene.add(key); scene.add(key.target);
  const bounce = new THREE.PointLight(0xffb866, 6.0, 0, 1.4); rig.add(bounce);
  const rim = new THREE.DirectionalLight(0x7f9cff, 1.2); rim.position.copy(toWorld(new THREE.Vector3(0.6, 0.5, -1))).multiplyScalar(10); scene.add(rim);
  scene.add(new THREE.HemisphereLight(0x2a3a7a, 0x120c08, 0.35));

  const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(W, H, { type: THREE.HalfFloatType, samples: 4 }));
  composer.setPixelRatio(1);
  composer.setSize(W, H);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new THREE.Vector2(W, H), 0.5, 0.5, 0.9);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());

  const tmpC = new THREE.Vector3(), tmpA = new THREE.Vector3();

  function render(t, s) {
    // s: { u (tilt 0..1), pitch, starGain, skyGain, dolly, pathik: {x,y,z,ry,rz,face}, planetX, dustGain }
    camera.rotation.set(s.pitch, s.yaw, 0);
    camera.position.copy(toWorld(new THREE.Vector3(s.dolly, s.lift, 0)));
    camera.updateMatrixWorld(true);
    scene.backgroundIntensity = s.skyGain;
    stars.material.uniforms.uTime.value = t;
    stars.material.uniforms.uGain.value = s.starGain;
    dust.material.uniforms.uGain.value = s.dustGain;

    saturn.group.position.set(planetLocal.x + s.planetDX, planetLocal.y, planetLocal.z);
    saturn.planetMat.uniforms.rot.value = t * 0.006;
    saturn.group.updateMatrixWorld(true);
    saturn.group.getWorldPosition(tmpC);
    tmpA.set(0, 1, 0).applyQuaternion(saturn.group.getWorldQuaternion(new THREE.Quaternion()));
    saturn.uniforms.center.value.copy(tmpC);
    saturn.uniforms.axis.value.copy(tmpA);
    saturn.uniforms.camPos.value.copy(camera.position);
    bounce.position.set(planetLocal.x + s.planetDX - 0.6, planetLocal.y, planetLocal.z + 2.2);

    const p = s.pathik;
    pathik.root.visible = p.visible;
    pathik.root.position.set(p.x, p.y, p.z);
    pathik.body.rotation.set(p.rx, p.ry, p.rz);
    pathik.dish.rotation.set(0.12 + p.dish, 0, -0.08);
    const face = pathik.faces[p.face] || pathik.faces.rest;
    if (pathik.screenMat.emissiveMap !== face) { pathik.screenMat.emissiveMap = face; pathik.screenMat.map = face; pathik.screenMat.needsUpdate = true; }
    composer.render();
  }
  return { mode: "webgl", render, renderer, camera };
}
