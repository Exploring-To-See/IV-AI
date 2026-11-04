// quick look: node productions/brahmand/cast-v3/src/test.mjs <outdir> [expr] [pose]
import { shot, done } from './lib.mjs';
const [dir, expr = 'smile', pose = 'stand'] = process.argv.slice(2);
const HY = 0.842;
const t = Date.now();
await shot({ light: 'studio', bg: 'none', cam: [0, HY - 0.01, 0.62], target: [0, HY - 0.01, 0], fov: 30, w: 700, h: 700, ishu: { pose, expr } }, `${dir}/head-front.png`);
await shot({ light: 'studio', bg: 'none', cam: [0, HY - 0.01, 0.62], target: [0, HY - 0.01, 0], fov: 30, w: 700, h: 700, ishu: { pose, expr, yaw: 0.6 } }, `${dir}/head-34.png`);
await shot({ light: 'studio', bg: 'none', cam: [0, 0.5, 3.0], target: [0, 0.5, 0], fov: 22, w: 600, h: 900, ishu: { pose, expr, yaw: 0.25 } }, `${dir}/body.png`);
console.log('ms', Date.now() - t);
await done();
