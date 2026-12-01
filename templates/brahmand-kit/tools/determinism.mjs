// IV-AI Brahmand kit: determinism check. A frame must be a pure function of t: the same still has to come out
// byte-identical whatever the session rendered before it. Run from the repo root (PowerShell):
//   node templates/brahmand-kit/tools/determinism.mjs productions/brahmand/parts/ep01-part1 [--still 1,2.733,4,19,91.5] [--w 540 --h 960] [--json out.json]
// Renders the still list in four orders (forward and reverse in one session each, each still alone in a fresh page,
// each still twice in a row in one session), prints the md5 of every JPEG and exits 1 if any still's md5 differs.
// Free and local: never runs master.mjs, never writes into the part folder.
import fs from 'fs';
import path from 'path';
import http from 'http';
import crypto from 'crypto';
import { execFileSync } from 'child_process';
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import { openStage, exitStageFailure } from '../kit/stage-ready.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const loadPlaywright = () => { try { return createRequire(path.join(ROOT, 'productions/brahmand/brand/src/package.json'))('playwright'); } catch { const g = execFileSync('npm', ['root', '-g'], { encoding: 'utf8', shell: process.platform === 'win32' }).trim(); return createRequire(path.join(g, 'noop.js'))('playwright'); } };
const { chromium } = loadPlaywright();
const args = process.argv.slice(2);
const opt = (k, d) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : d; };
if (!args[0] || args[0].startsWith('--')) { console.error('usage: node templates/brahmand-kit/tools/determinism.mjs <part> [--still 1,2.733,4,19,91.5] [--w 540 --h 960] [--json out.json] [--save dir]'); process.exit(2); }
const partDir = path.resolve(args[0]);
const W = +opt('w', 540), H = +opt('h', 960);
const STILLS = opt('still', '1,2.733,4,19,91.5').split(',').map(Number);
const saveDir = opt('save', null); // optional: write the forward-order JPEGs here (for diff images)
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
const url = `${base}/templates/brahmand-kit/kit/stage.html?part=${encodeURIComponent(rel(path.join(partDir, mod)))}&work=${encodeURIComponent(rel(path.join(partDir, 'work')))}&w=${W}&h=${H}`;

async function session() {
  const page = await browser.newPage({ viewport: { width: 400, height: 300 } });
  page.on('pageerror', (e) => console.log('[page] error', e.message));
  // Fails fast (exit 1, the cause and the part path) on the first page error or failed request before window.ready: kit/stage-ready.mjs.
  await openStage(page, url, { part: rel(path.join(partDir, mod)), timeout: 600000 }).catch((e) => exitStageFailure(e, async () => { await browser.close(); server.close(); }));
  return page;
}
const md5 = (dataURL) => crypto.createHash('md5').update(Buffer.from(dataURL.split(',')[1], 'base64')).digest('hex');
const render = (page, t) => page.evaluate((x) => window.render(x), t);

const runs = {}; // order -> { t: md5 }
const t0 = Date.now();
{ const p = await session(); runs.forward = {}; for (const t of STILLS) { const d = await render(p, t); runs.forward[t] = md5(d);
    if (saveDir) { fs.mkdirSync(saveDir, { recursive: true }); fs.writeFileSync(path.join(saveDir, `t${t.toFixed(3)}-${W}x${H}.jpg`), Buffer.from(d.split(',')[1], 'base64')); } } await p.close(); }
{ const p = await session(); runs.reverse = {}; for (const t of [...STILLS].reverse()) runs.reverse[t] = md5(await render(p, t)); await p.close(); }
runs.alone = {}; for (const t of STILLS) { const p = await session(); runs.alone[t] = md5(await render(p, t)); await p.close(); }
{ const p = await session(); runs.twice = {}; for (const t of STILLS) { await render(p, t); runs.twice[t] = md5(await render(p, t)); } await p.close(); }
await browser.close(); server.close();

const orders = Object.keys(runs);
let bad = 0;
console.log(['t'.padEnd(8), ...orders.map((o) => o.padEnd(10))].join(' ') + ' same');
for (const t of STILLS) {
  const hs = orders.map((o) => runs[o][t]); const same = hs.every((x) => x === hs[0]); if (!same) bad++;
  console.log([String(t).padEnd(8), ...hs.map((x) => x.slice(0, 10))].join(' ') + (same ? ' yes' : ' NO'));
}
console.log(`${STILLS.length - bad}/${STILLS.length} stills identical in ${orders.length} orders (${W}x${H}, ${((Date.now() - t0) / 1000).toFixed(0)} s)`);
if (opt('json', null)) fs.writeFileSync(opt('json'), JSON.stringify({ w: W, h: H, stills: STILLS, runs, identical: bad === 0 }, null, 2));
process.exit(bad ? 1 : 0);
