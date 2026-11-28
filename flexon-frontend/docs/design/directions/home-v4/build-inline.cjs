// Writes home-v4-inline.html: home-v4.html with the four stills and four loops inlined as base64 data URIs,
// for hosts that cannot load relative files (the claude.ai artifact host). The loops are re-encoded smaller
// for this file (540 px wide, H.264 CRF 31, no audio) with ffmpeg. Run from anywhere:
//   node docs/design/directions/home-v4/build-inline.cjs
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const dir = __dirname;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'home-v4-inline-'));
let html = fs.readFileSync(path.join(dir, 'home-v4.html'), 'utf8');
const swap = (rel, mime, file) => {
  if (!html.includes(`'${rel}'`)) throw new Error(`missing ${rel} in home-v4.html`);
  const uri = `data:${mime};base64,` + fs.readFileSync(file).toString('base64');
  html = html.split(`'${rel}'`).join(`'${uri}'`);
  return fs.statSync(file).size;
};
let bytes = 0;
for (const key of ['play', 'builds', 'events', 'venues']) {
  bytes += swap(`photos/${key}-night.webp`, 'image/webp', path.join(dir, 'photos', `${key}-night.webp`));
  const small = path.join(tmp, `${key}.mp4`);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', path.join(dir, 'loops', `${key}-night-loop.mp4`), '-vf', 'scale=540:-2,format=yuv420p', '-an',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '31', '-profile:v', 'high', '-movflags', '+faststart', small]);
  bytes += swap(`loops/${key}-night-loop.mp4`, 'video/mp4', small);
}
html = html.replace('<title>FLEXON home v4</title>', '<title>FLEXON home v4</title>\n<!-- Built by build-inline.cjs from home-v4.html: edit that file, not this one. -->');
fs.writeFileSync(path.join(dir, 'home-v4-inline.html'), html);
fs.rmSync(tmp, { recursive: true, force: true });
console.log('media', (bytes / 1024).toFixed(0), 'KB; home-v4-inline.html', (Buffer.byteLength(html) / 1024 / 1024).toFixed(2), 'MB');
