// IV-AI (image look) expression and mouth stills: node productions/brahmand/cast-final/src/sheet.mjs
import fs from 'fs'; import path from 'path'; import http from 'http'; import { execFileSync } from 'child_process'; import { createRequire } from 'module';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../../..');
const require = createRequire(path.join(ROOT, 'productions/brahmand/brand/src/package.json')); const { chromium } = require('playwright');
const OUT = path.join(ROOT, 'productions/brahmand/cast-final/ivai/stills'); fs.mkdirSync(OUT, { recursive: true });
const T = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png' };
const srv = http.createServer((q, res) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': T[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(res); });
await new Promise((r) => srv.listen(0, '127.0.0.1', r));
const b = await chromium.launch(); const p = await b.newPage();
await p.goto(`http://127.0.0.1:${srv.address().port}/productions/brahmand/cast-final/src/sheet.html`); await p.waitForFunction(() => window.ready);
const shots = { neutral: { eyes: 'oval', mouth: 'X' }, happy: { eyes: 'happy', mouth: 'smile' }, talk: { eyes: 'oval', mouth: 'C' }, surprised: { eyes: 'round', brows: 'up', mouth: 'o', spark: true }, think: { eyes: ['squint', 'oval'], look: [-0.7, 0.8], brows: 'think', mouth: 'hmm', dots: true }, blink: { eyes: 'closed', mouth: 'X' } };
for (const v of ['X', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']) shots[`mouth-${v}`] = { eyes: 'oval', mouth: v };
for (const [k, f] of Object.entries(shots)) { const d = await p.evaluate((ff) => window.faceShot(ff), f); fs.writeFileSync(path.join(OUT, `${k}.png`), Buffer.from(d.split(',')[1], 'base64')); }
await b.close(); srv.close();
const tile = (names, file) => execFileSync('convert', [...names.map((n) => path.join(OUT, `${n}.png`)), '-background', '#0B1026', '-flatten', '+append', '-resize', 'x420', file]);
console.log(Object.keys(shots).length, 'stills');
