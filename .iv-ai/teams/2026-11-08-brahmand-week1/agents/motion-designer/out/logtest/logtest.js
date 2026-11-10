// LOG readout comparison: three designs over Reel 1's intro look (Earth, IV-AI). 0-10 s = A, 10-20 = B, 20-30 = C.
import { earth } from "/templates/brahmand-kit/kit/props.js";
import * as fx from "/templates/brahmand-kit/kit/fx.mjs";
import * as P from "/productions/brahmand/parts/ep01-teaser/promo.mjs";
import * as O from "./opts.mjs";

export async function setup(kit, { voices, mouth }) {
  const S = { ...voices, mouth: [], cache: new Map(), end: 0 };
  S.earth = await earth(kit.envs.space, "/templates/brahmand-kit/assets/textures"); kit.scene.add(S.earth); kit.props.earth = S.earth;
  S.grain = await P.loadImg(`${P.ART}/grain.png`); return S;
}
export function frame(kit, S, t) {
  const g = kit.g, U = kit.U, W = kit.w, i = Math.floor(t / 10), T = i * 10;
  const B = (o) => { kit.begin(o); S.zz = 1; g.save(); };
  P.spaceEarth(B, S, t, { pos: [0, 0.9, 5.7], target: [0, -0.6, 0], fov: 36 }); P.grainVignette(kit, S, t, 0.45);
  P.drawIvai(kit, S, t, W / 2, 330 * U, 0.6 * W, { eyes: "happy" });
  fx.scrim(g, 0, 170 * U, 0.6);
  const o = { x: W / 2, y: 74 * U, t, t0: T + 1, out: T + 5, code: "LOG 001", label: "SEASON 1 · TIME" };
  [O.optA, O.optB, O.optC][i](g, o);
  // the end-card variant under it, for the same design (TOMORROW · LOG 002)
  [O.optA, O.optB, O.optC][i](g, { ...o, y: 640 * U, t0: T + 1.3, code: "LOG 002", label: "TOMORROW", clock: false });
  g.restore(); return kit.finish();
}
