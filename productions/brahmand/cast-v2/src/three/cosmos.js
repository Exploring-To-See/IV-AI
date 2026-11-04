// Brahmand cast v2: the cosmos pieces of the style frame (sky shader, point stars, Saturn shaders, environment map),
// lifted unchanged from ../../../style-frame/scene.js so IV-AI is lit exactly like the shot Ishan liked.
// three.js r181 (MIT), vendored in style-frame/assets/vendor/three.
import * as THREE from "three";
export function rng(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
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
export function makeSky(renderer, frame) {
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
export function makeStars(frame) {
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

// ---------- Saturn ----------
export const SAT = { R: 1.0, rIn: 1.239, rOut: 2.27 }; // ring radii in planet radii (texture spans C ring to A ring edge)
export function makeSaturn(tex, ringTex, sunDir) {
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

export function makeEnv(renderer, sky, sunDir, planetDir) {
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

