// IV-AI Brahmand kit props, built in three.js in the lit toy style: the empty party room, brass clocks, the lit Earth
// with a light ray. Each returns a THREE.Group plus a small update(t, params) for animation.
import * as THREE from "three";

const phys = (env, o) => new THREE.MeshPhysicalMaterial({ envMap: env, envMapIntensity: 0.6, ...o });
function canvasTex(w, h, draw) { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; }

// ---------------- the empty party room (Hawking's party, 28 June 2009: an illustration) ----------------
export function partyRoom(env) {
  const g = new THREE.Group();
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(8, 4.5), phys(env, { color: "#1C2350", roughness: 0.9 })); wall.position.set(0, 2.0, -1.6); g.add(wall);
  // wainscot and a picture rail for depth
  const rail = new THREE.Mesh(new THREE.BoxGeometry(8, 0.05, 0.05), phys(env, { color: "#2B3570", roughness: 0.6 })); rail.position.set(0, 2.6, -1.57); g.add(rail);
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(8, 1.0), phys(env, { color: "#151B40", roughness: 0.85 })); panel.position.set(0, 0.5, -1.59); g.add(panel);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(8, 6), phys(env, { color: "#3A2A24", roughness: 0.55, clearcoat: 0.4, clearcoatRoughness: 0.4 })); floor.rotation.x = -Math.PI / 2; floor.position.z = 0.8; g.add(floor);
  // the banner, hand lettered
  const banner = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 0.62), phys(env, { map: canvasTex(1300, 310, (c, w, h) => {
    c.fillStyle = "#F4EBDD"; c.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 54) { c.fillStyle = (x / 54) % 2 ? "#FFB547" : "#7FC8C0"; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 54, 0); c.lineTo(x + 27, 30); c.fill(); }
    c.fillStyle = "#1E2A5C"; c.font = "800 92px Anek"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("WELCOME", w / 2, h * 0.42);
    c.font = "800 70px Anek"; c.fillStyle = "#C2552E"; c.fillText("TIME TRAVELLERS", w / 2, h * 0.75);
  }), roughness: 0.85, side: THREE.DoubleSide }));
  banner.position.set(0, 2.15, -1.5); banner.rotation.z = -0.015; g.add(banner);
  for (const s of [-1, 1]) { const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.5, 6), phys(env, { color: "#ddd" })); cord.position.set(s * 1.25, 2.6, -1.52); g.add(cord); }
  // the table with a white cloth
  const top = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.06, 1.0), phys(env, { color: "#FAF7F0", roughness: 0.8, sheen: 0.6, sheenColor: new THREE.Color("#ffffff") })); top.position.set(0, 0.76, -0.45); g.add(top);
  const skirt = new THREE.Mesh(new THREE.BoxGeometry(2.42, 0.62, 1.02), phys(env, { color: "#F1ECE2", roughness: 0.85 })); skirt.position.set(0, 0.45, -0.45); g.add(skirt);
  // untouched champagne flutes, small plates, cupcakes
  const glass = phys(env, { color: "#E8F4FF", roughness: 0.05, metalness: 0, transparent: true, opacity: 0.35, envMapIntensity: 1.4 });
  const fizz = phys(env, { color: "#F2C35A", roughness: 0.2, transparent: true, opacity: 0.85, emissive: new THREE.Color("#5a3a08"), emissiveIntensity: 0.4 });
  const flutePts = [[0.0, 0], [0.035, 0.004], [0.006, 0.012], [0.005, 0.11], [0.022, 0.15], [0.03, 0.22], [0.032, 0.28]].map(([x, y]) => new THREE.Vector2(x, y));
  for (let i = 0; i < 6; i++) {
    const x = -0.9 + i * 0.36, z = -0.25 - (i % 2) * 0.12;
    const fl = new THREE.Mesh(new THREE.LatheGeometry(flutePts, 24), glass); fl.position.set(x, 0.79, z); g.add(fl);
    const liq = new THREE.Mesh(new THREE.CylinderGeometry(0.027, 0.02, 0.1, 18), fizz); liq.position.set(x, 0.79 + 0.18, z); g.add(liq);
    const plate = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.09, 0.012, 32), phys(env, { color: "#ffffff", roughness: 0.3, clearcoat: 0.8 })); plate.position.set(x + 0.12, 0.795, z - 0.2); g.add(plate);
    const cake = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.028, 0.045, 18), phys(env, { color: "#C98A4E", roughness: 0.7 })); cake.position.set(x + 0.12, 0.825, z - 0.2); g.add(cake);
    const icing = new THREE.Mesh(new THREE.SphereGeometry(0.036, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), phys(env, { color: ["#F7B6C8", "#B9E6D6", "#FFF1C9"][i % 3], roughness: 0.5 })); icing.position.set(x + 0.12, 0.846, z - 0.2); g.add(icing);
  }
  // empty chairs
  for (const x of [-1.5, -0.6, 0.6, 1.5]) {
    const cg = new THREE.Group(); cg.position.set(x, 0, 0.45); cg.rotation.y = Math.PI + (x > 0 ? 0.25 : -0.25);
    const wood = phys(env, { color: "#5A3A2C", roughness: 0.6 });
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.42), wood); seat.position.y = 0.46; cg.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.5, 0.04), wood); back.position.set(0, 0.72, -0.19); cg.add(back);
    for (const [a, b] of [[-1, -1], [-1, 1], [1, -1], [1, 1]]) { const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.46, 8), wood); leg.position.set(a * 0.18, 0.23, b * 0.18); cg.add(leg); }
    g.add(cg);
  }
  // balloons
  const bcol = ["#F7A8C0", "#9ED9C9", "#FFE29A", "#C7B8F2", "#FFB547"];
  const balloons = [];
  for (let i = 0; i < 9; i++) {
    const b = new THREE.Group(); const x = (i % 2 ? 1 : -1) * (1.25 + (i * 0.37) % 0.7), y = 1.55 + (i * 0.53) % 0.8, z = -1.2 + (i * 0.29) % 0.5;
    b.position.set(x, y, z); b.userData.y0 = y;
    const ball = new THREE.Mesh(new THREE.SphereGeometry(0.17, 28, 20), phys(env, { color: bcol[i % bcol.length], roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.15 })); ball.scale.set(1, 1.18, 1); b.add(ball);
    const knot = new THREE.Mesh(new THREE.ConeGeometry(0.02, 0.04, 10), ball.material); knot.position.y = -0.21; knot.rotation.x = Math.PI; b.add(knot);
    const pts = []; for (let k = 0; k <= 10; k++) pts.push(new THREE.Vector3(0.02 * Math.sin(k * 0.9), -0.23 - k * 0.09, 0.015 * Math.cos(k * 1.3)));
    b.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.003, 5), phys(env, { color: "#eeeeee" })));
    g.add(b); balloons.push(b);
  }
  // one warm practical lamp
  const lamp = new THREE.Group(); lamp.position.set(-1.05, 0.79, -0.75);
  lamp.add(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, 0.32, 16), phys(env, { color: "#B78A4A", metalness: 0.8, roughness: 0.3 }))).position.y = 0.16;
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.17, 0.18, 24, 1, true), new THREE.MeshStandardMaterial({ color: "#FFE6B8", emissive: new THREE.Color("#FFB45A"), emissiveIntensity: 1.6, side: THREE.DoubleSide })); shade.position.y = 0.4; lamp.add(shade);
  g.add(lamp);
  // the bob is a pure function of t. It used to accumulate (y += 0.0005 sin(0.8 t + 2i) on every rendered frame), so
  // a still depended on every frame the session rendered before it. bobY is that running sum in closed form for a
  // 24 fps render with update called on every frame from t = 0; Part 1's 24 fps preview keeps its old balloon heights
  // (after the "two" shot, which skips update, they differ but are off camera). At other fps the bob keeps its 24 fps size.
  const D = 0.8 / 24, bobY = (t, i) => { const n = t * 24; return 0.0005 * Math.sin((n + 1) * D / 2) * Math.sin(i * 2 + n * D / 2) / Math.sin(D / 2); };
  g.userData.update = (t) => { balloons.forEach((b, i) => { b.rotation.z = 0.05 * Math.sin(t * 0.6 + i); b.position.y = b.userData.y0 + bobY(t, i); }); };
  return g;
}

// ---------------- a brass clock (Newton's one big clock; the small ones) ----------------
export function clock(env, { r = 1 } = {}) {
  const g = new THREE.Group();
  const brass = phys(env, { color: "#C9973F", metalness: 1, roughness: 0.28, envMapIntensity: 1.2 });
  const face = new THREE.Mesh(new THREE.CircleGeometry(r, 64), phys(env, { map: canvasTex(1024, 1024, (c, w) => {
    const R = w / 2; const gr = c.createRadialGradient(R, R, R * 0.1, R, R, R); gr.addColorStop(0, "#FBF3E2"); gr.addColorStop(1, "#E4D3AE"); c.fillStyle = gr; c.fillRect(0, 0, w, w);
    c.strokeStyle = "#2A2238"; c.fillStyle = "#2A2238";
    for (let i = 0; i < 60; i++) { const a = (i / 60) * Math.PI * 2; const l = i % 5 ? 0.04 : 0.09; c.lineWidth = i % 5 ? 4 : 10; c.beginPath(); c.moveTo(R + Math.sin(a) * R * 0.9, R - Math.cos(a) * R * 0.9); c.lineTo(R + Math.sin(a) * R * (0.9 - l), R - Math.cos(a) * R * (0.9 - l)); c.stroke(); }
    c.font = "700 92px Anek"; c.textAlign = "center"; c.textBaseline = "middle";
    ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"].forEach((s, i) => { const a = (i / 12) * Math.PI * 2; c.fillText(s, R + Math.sin(a) * R * 0.68, R - Math.cos(a) * R * 0.68); });
  }), roughness: 0.6 }));
  g.add(face);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(r * 1.02, r * 0.07, 20, 96), brass); g.add(rim);
  const back = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.02, r * 1.02, r * 0.12, 64), brass); back.rotation.x = Math.PI / 2; back.position.z = -r * 0.07; g.add(back);
  const handMat = phys(env, { color: "#1E1830", metalness: 0.4, roughness: 0.4 });
  const hour = new THREE.Mesh(new THREE.BoxGeometry(r * 0.07, r * 0.5, r * 0.02), handMat); hour.geometry.translate(0, r * 0.22, 0); hour.position.z = r * 0.03; g.add(hour);
  const minute = new THREE.Mesh(new THREE.BoxGeometry(r * 0.045, r * 0.75, r * 0.02), handMat); minute.geometry.translate(0, r * 0.34, 0); minute.position.z = r * 0.05; g.add(minute);
  const sec = new THREE.Mesh(new THREE.BoxGeometry(r * 0.018, r * 0.82, r * 0.01), phys(env, { color: "#C2552E", roughness: 0.4 })); sec.geometry.translate(0, r * 0.3, 0); sec.position.z = r * 0.07; g.add(sec);
  const pin = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.05, r * 0.05, r * 0.06, 20), brass); pin.rotation.x = Math.PI / 2; pin.position.z = r * 0.08; g.add(pin);
  /** s = clock time in seconds (ticks: the second hand jumps once a second) */
  g.userData.set = (s) => { const tick = Math.floor(s) + Math.min(1, (s % 1) * 8) ** 0.5; sec.rotation.z = -(tick / 60) * Math.PI * 2; minute.rotation.z = -(s / 3600) * Math.PI * 2 - 1.1; hour.rotation.z = -(s / 43200) * Math.PI * 2 - 0.6; };
  g.userData.set(0);
  return g;
}

// ---------------- the lit Earth and a light ray lapping it ----------------
export async function earth(env, base) {
  const g = new THREE.Group();
  const L = new THREE.TextureLoader();
  const [day, night, clouds] = await Promise.all(["earth-day-2k.jpg", "earth-night-2k.jpg", "earth-clouds-2k.jpg"].map((f) => L.loadAsync(`${base}/${f}`)));
  for (const t of [day, night, clouds]) t.colorSpace = THREE.SRGBColorSpace;
  const planet = new THREE.Mesh(new THREE.SphereGeometry(1, 96, 64), new THREE.MeshStandardMaterial({ map: day, roughness: 0.85, metalness: 0, emissiveMap: night, emissive: new THREE.Color("#ffcf8a"), emissiveIntensity: 0.55 }));
  g.add(planet);
  const cl = new THREE.Mesh(new THREE.SphereGeometry(1.012, 96, 64), new THREE.MeshStandardMaterial({ map: clouds, transparent: true, opacity: 0.55, depthWrite: false })); g.add(cl);
  const atm = new THREE.Mesh(new THREE.SphereGeometry(1.06, 64, 48), new THREE.ShaderMaterial({ transparent: true, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false,
    vertexShader: `varying vec3 vN; varying vec3 vV; void main(){ vN = normalize(normalMatrix*normal); vec4 mv = modelViewMatrix*vec4(position,1.0); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `varying vec3 vN; varying vec3 vV; void main(){ float f = pow(1.0 - abs(dot(vN, vV)), 2.2); gl_FragColor = vec4(vec3(0.35, 0.6, 1.0) * f * 1.6, f); }` }));
  g.add(atm);
  // the ray: a bright tube along a tilted orbit, revealed by drawRange (a comet head + fading tail)
  const N = 512; const pts = []; for (let i = 0; i <= N; i++) { const a = (i / N) * Math.PI * 2; pts.push(new THREE.Vector3(Math.cos(a) * 1.22, 0, Math.sin(a) * 1.22)); }
  const rayG = new THREE.Group(); rayG.rotation.set(0.35, 0, 0.25); g.add(rayG);
  const tube = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts, true), N, 0.012, 8, true);
  const rayMat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, uniforms: { head: { value: 0 }, len: { value: 0.35 } },
    vertexShader: `varying float vU; void main(){ vU = uv.x; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `uniform float head; uniform float len; varying float vU; void main(){ float d = mod(head - vU + 1.0, 1.0); float a = d < len ? pow(1.0 - d / len, 2.0) : 0.0; gl_FragColor = vec4(vec3(1.0, 0.95, 0.8) * (0.6 + 2.6 * a), a); }` });
  rayG.add(new THREE.Mesh(tube, rayMat));
  g.userData.update = (t, { laps = 0 } = {}) => { planet.rotation.y = t * 0.05; cl.rotation.y = t * 0.06; rayMat.uniforms.head.value = laps % 1; };
  return g;
}
