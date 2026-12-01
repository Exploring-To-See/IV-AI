// IV-AI Brahmand kit: render one part to video. Run from the repo root (PowerShell):
//   node templates/brahmand-kit/kit/render.mjs productions/brahmand/parts/ep01-part1 --w 540 --h 960 --fps 24 [--from 0 --to 10] [--still 12.5]
// Reads <part>/part1.js-style module (<part>/part.js or the first *.js), <part>/work/voices.json, mouth.json, voice-mix.wav (mastered dual-mono stereo by tools/master.mjs; run automatically when missing).
// Writes <part>/work/frames-<w>x<h>/ (JPEG, gitignored) and <part>/renders/<id>-<w>x<h>.mp4 (H.264 + AAC stereo; exactly the range's frames, no -shortest, which dropped Part 1's last frame). Check the final: node templates/brahmand-kit/tools/master.mjs <part> --check <mp4>
import fs from 'fs';
import path from 'path';
import http from 'http';
import crypto from 'crypto';
import { execFileSync } from 'child_process';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import { openStage, exitStageFailure } from './stage-ready.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
// Playwright is pinned in productions/brahmand/brand/src; without its node_modules, fall back to a global install.
const loadPlaywright = () => { try { return createRequire(path.join(ROOT, 'productions/brahmand/brand/src/package.json'))('playwright'); } catch { const g = execFileSync('npm', ['root', '-g'], { encoding: 'utf8', shell: process.platform === 'win32' }).trim(); return createRequire(path.join(g, 'noop.js'))('playwright'); } };
const { chromium } = loadPlaywright();
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
const partDir = path.resolve(args[0]);
const W = +opt('w', 540), H = +opt('h', 960), FPS = +opt('fps', 24);
const id = path.basename(partDir);
const mod = fs.readdirSync(partDir).find((f) => f.endsWith('.js'));
const voiceWav = path.join(partDir, 'work', 'voice-mix.wav');
// voice-mix.wav is gitignored; master it from the committed voice-mix.mp3 (free, local): tools/master.mjs. Also re-master when
// the local wav is not the one loudness.json records (an older master, e.g. from before a work/cuts.json edit).
const loudRec = path.join(partDir, 'work', 'loudness.json');
const wavStale = () => { try { const r = JSON.parse(fs.readFileSync(loudRec, 'utf8')); return r.output.sha256 !== crypto.createHash('sha256').update(fs.readFileSync(voiceWav)).digest('hex'); } catch { return false; } };
if (opt('still', null) === null && (!fs.existsSync(voiceWav) || wavStale())) {
  const stale = fs.existsSync(voiceWav);
  // Move a stale master aside (never delete it) so master.mjs can't mistake an old output for new voices and cut it twice.
  if (stale) fs.renameSync(voiceWav, path.join(partDir, 'work', 'voice-mix.stale.wav'));
  console.log((stale ? 'work/voice-mix.wav differs from loudness.json (moved to voice-mix.stale.wav)' : 'no work/voice-mix.wav') + ': running node templates/brahmand-kit/tools/master.mjs ' + path.relative(ROOT, partDir));
  try { execFileSync(process.execPath, [path.join(ROOT, 'templates/brahmand-kit/tools/master.mjs'), partDir], { stdio: 'inherit', cwd: ROOT }); }
  catch { console.error('mastering failed: run node templates/brahmand-kit/tools/master.mjs <part> and read its output'); process.exit(1); }
}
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
// Fails fast (exit 1, the cause and the part path) on the first page error or failed request before window.ready: kit/stage-ready.mjs.
await openStage(page, `${base}/templates/brahmand-kit/kit/stage.html?part=${encodeURIComponent(rel(path.join(partDir, mod)))}&work=${encodeURIComponent(rel(path.join(partDir, 'work')))}&w=${W}&h=${H}`, { part: rel(path.join(partDir, mod)), timeout: 600000 })
  .catch((e) => exitStageFailure(e, async () => { await browser.close(); server.close(); }));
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
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-framerate', String(FPS), '-start_number', String(n0), '-i', path.join(frames, 'f%05d.jpg'), '-ss', String(from), '-t', String(to - from), '-i', voiceWav,
    '-c:v', 'libx264', '-preset', 'medium', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-ac', '2', '-frames:v', String(n1 - n0), '-movflags', '+faststart', mp4]);
  console.log(JSON.stringify({ mp4, frames: n1 - n0, secPerFrame: +secPerFrame.toFixed(2), total }));
}
await browser.close(); server.close();
