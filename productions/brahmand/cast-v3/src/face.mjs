// likeness check: head close-ups of Ishu (front and 3/4, smile and neutral). node face.mjs <outdir>
import { shot, done } from './lib.mjs';
const [dir] = process.argv.slice(2);
const cy = 0.835;
for (const [n, expr, yaw] of [['smile-front', 'smile', 0], ['neutral-front', 'neutral', 0], ['smile-34', 'smile', 0.45]])
  await shot({ light: 'studio', bg: 'none', cam: [0, cy, 0.78], target: [0, cy, 0], fov: 30, w: 400, h: 500, ishu: { pose: 'stand', expr, yaw } }, `${dir}/${n}.png`);
await done();
