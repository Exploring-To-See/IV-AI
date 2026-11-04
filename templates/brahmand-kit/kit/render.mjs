// IV-AI Brahmand kit: render one part to video. Run from the repo root (PowerShell):
//   node templates/brahmand-kit/kit/render.mjs productions/brahmand/parts/ep01-part1 --w 540 --h 960 --fps 24 [--from 0 --to 10] [--still 12.5]
// Reads <part>/part1.js-style module (<part>/part.js or the first *.js), <part>/work/voices.json, mouth.json, voice-mix.wav.
// Writes <part>/work/frames-<w>x<h>/ (JPEG, gitignored) and <part>/renders/<id>-<w>x<h>.mp4 (H.264 + AAC).
import fs from 'fs';
import path from 'path';
import http from 'http';
import { execFileSync } from 'child_process';
import { createRequire } from 'module';

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../..');
const require = createRequire(path.join(ROOT, 'productions/brahmand/brand/src/package.json'));
const { chromium } = require('playwright');
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const partDir = path.resolve(args[0]);
const W = +opt('w', 540), H = +opt('h', 960), FPS = +opt('fps', 24);
const id = path.basename(partDir);
const mod = fs.readdirSync(partDir).find((f) => f.endsWith('.js'));
const rel = (p) => '/' + path.relative(ROOT, p).split(path.sep).join('/');

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.json': 'application/json', '.ttf': 'font/ttf', '.svg': 'image/svg+xml' };
const server = http.createServer((req, res) => {
  const f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); fs.createReadStream(f).pipe(res);
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = `http://127.0.0.1:${server.address().port}`;
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 400, height: 300 } });
page.on('console', (m) => { if (m.type() === 'error') console.log('[page]', m.text().slice(0, 300)); });
page.on('pageerror', (e) => console.log('[page] error', e.message));
await page.goto(`${base}/templates/brahmand-kit/kit/stage.html?part=${encodeURIComponent(rel(path.join(partDir, mod)))}&work=${encodeURIComponent(rel(path.join(partDir, 'work')))}&w=${W}&h=${H}`);
await page.waitForFunction(() => window.ready === true, null, { timeout: 600000 });
const total = await page.evaluate(() => window.total);
const save = (file, dataURL) => fs.writeFileSync(file, Buffer.from(dataURL.split(',')[1], 'base64'));

const still = opt('still', null);
if (still !== null) {
  const outDir = path.join(partDir, 'work', 'stills'); fs.mkdirSync(outDir, { recursive: true });
  for (const s of still.split(',')) { const t0 = Date.now(); save(path.join(outDir, `t${(+s).toFixed(2)}-${W}x${H}.jpg`), await page.evaluate((t) => window.render(t), +s)); console.log('still', s, Date.now() - t0, 'ms'); }
} else {
  const from = +opt('from', 0), to = Math.min(+opt('to', total), total);
  const frames = path.join(partDir, 'work', `frames-${W}x${H}`); fs.mkdirSync(frames, { recursive: true });
  const n0 = Math.round(from * FPS), n1 = Math.round(to * FPS);
  const t0 = Date.now();
  for (let n = n0; n < n1; n++) {
    const f = path.join(frames, `f${String(n).padStart(5, '0')}.jpg`);
    if (!fs.existsSync(f)) save(f, await page.evaluate((t) => window.render(t), n / FPS));
    if ((n - n0) % 48 === 0) console.log(`frame ${n}/${n1} ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  }
  const secPerFrame = (Date.now() - t0) / 1000 / Math.max(1, n1 - n0);
  const outDir = path.join(partDir, 'renders'); fs.mkdirSync(outDir, { recursive: true });
  const mp4 = path.join(outDir, `${id}-${W}x${H}${from || to < total ? `-${from}-${to}` : ''}.mp4`);
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-framerate', String(FPS), '-start_number', String(n0), '-i', path.join(frames, 'f%05d.jpg'), '-ss', String(from), '-t', String(to - from), '-i', path.join(partDir, 'work', 'voice-mix.wav'),
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', '-movflags', '+faststart', mp4]);
  console.log(JSON.stringify({ mp4, frames: n1 - n0, secPerFrame: +secPerFrame.toFixed(2), total }));
}
await browser.close(); server.close();
