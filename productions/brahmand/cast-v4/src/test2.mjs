// expressions and poses grid: node test2.mjs <outdir>
import { shot, done } from './lib.mjs';
const [dir] = process.argv.slice(2);
const HY = 0.9;
for (const e of ['neutral', 'smile', 'talk', 'think', 'surprised', 'wink'])
  await shot({ light: 'studio', bg: 'none', cam: [0, HY - 0.01, 0.5], target: [0, HY - 0.01, 0], fov: 30, w: 420, h: 420, ishu: { pose: 'stand', expr: e, yaw: 0.25 } }, `${dir}/e-${e}.png`);
for (const p of ['present', 'wave', 'point', 'think', 'shrug'])
  await shot({ light: 'studio', bg: 'none', cam: [0, 0.52, 3.1], target: [0, 0.52, 0], fov: 22, w: 420, h: 640, ishu: { pose: p, expr: p === 'think' ? 'think' : 'smile', yaw: 0.3 } }, `${dir}/p-${p}.png`);
await done();
