// Shared build utilities: Playwright (pinned in ../../brand/src), a tiny static server for module pages,
// SVG/HTML to PNG, timing.
import fs from 'fs';
import path from 'path';
import http from 'http';
import { fileURLToPath } from 'url';
import { createRequire } from 'module';

export const SRC = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(SRC, '..');               // productions/brahmand/cast-v2
export const PROD = path.resolve(ROOT, '..');              // productions/brahmand
const require = createRequire(path.join(PROD, 'brand', 'src', 'package.json'));
export const { chromium } = require('playwright');

export const write = (file, s) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, s); };
export const out = (...p) => path.join(ROOT, ...p);

let browser = null;
export async function getBrowser() {
  if (!browser) browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  return browser;
}
export async function closeBrowser() { if (browser) await browser.close(); browser = null; stagePage = null; if (server) server.close(); server = null; }

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.ttf': 'font/ttf', '.json': 'application/json', '.css': 'text/css' };
let server = null, port = 0;
/** serves productions/brahmand/ (so pages can import ../style-frame/assets/vendor/three) */
export async function serve() {
  if (server) return `http://127.0.0.1:${port}`;
  server = http.createServer((req, res) => {
    const u = decodeURIComponent(req.url.split('?')[0]);
    const f = path.join(PROD, u);
    if (!f.startsWith(PROD) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    fs.createReadStream(f).pipe(res);
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  port = server.address().port;
  return `http://127.0.0.1:${port}`;
}

/** render an HTML string (written next to the cast-v2 folder so relative urls resolve) to a PNG */
export async function htmlToPng(html, png, w, h, { transparent = false, scale = 1, wait = 0 } = {}) {
  const base = await serve();
  const tmp = out('src', '.tmp', `p${Math.random().toString(36).slice(2)}.html`);
  write(tmp, html);
  const b = await getBrowser();
  const page = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: scale });
  await page.goto(`${base}/cast-v2/src/.tmp/${path.basename(tmp)}`);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => Array.from(document.images).every((i) => i.complete));
  if (wait) await page.waitForTimeout(wait);
  fs.mkdirSync(path.dirname(png), { recursive: true });
  await page.screenshot({ path: png, omitBackground: transparent, clip: { x: 0, y: 0, width: w, height: h } });
  await page.close();
  fs.unlinkSync(tmp);
}
export const svgPage = (svg, bg = 'transparent') => `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;background:${bg}}svg{display:block}</style></head><body>${svg}</body></html>`;
export async function svgToPng(svg, png, w, h, opts = {}) { return htmlToPng(svgPage(svg, opts.bg), png, w, h, { transparent: !opts.bg, ...opts }); }

export const FONTS_CSS = `
@font-face { font-family: 'Anek'; src: url('/brand/fonts/AnekDevanagari-VF.ttf'); font-weight: 100 800; font-stretch: 75% 125%; }
@font-face { font-family: 'Mukta'; src: url('/brand/fonts/Mukta-Medium.ttf'); font-weight: 500; }
@font-face { font-family: 'Mukta'; src: url('/brand/fonts/Mukta-SemiBold.ttf'); font-weight: 600; }
@font-face { font-family: 'Mukta'; src: url('/brand/fonts/Mukta-ExtraBold.ttf'); font-weight: 800; }`;
export const timer = () => { const t0 = Date.now(); return () => ((Date.now() - t0) / 1000).toFixed(1) + ' s'; };

/** the 3D stage: one page load (sky bake, foil textures, env maps), then many shots */
let stagePage = null;
export async function openStage() {
  if (stagePage) return stagePage;
  const base = await serve();
  const b = await getBrowser();
  stagePage = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  stagePage.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('[stage]', m.type(), m.text().slice(0, 300)); });
  stagePage.on('pageerror', (e) => console.log('[stage] pageerror', e.message));
  await stagePage.goto(`${base}/cast-v2/src/stage.html`);
  await stagePage.waitForFunction(() => window.stage && window.stage.ready, null, { timeout: 300000 });
  return stagePage;
}
export async function shot3d(params, png) {
  const page = await openStage();
  const r = await page.evaluate((p) => window.stage.shot(p), params);
  if (png) { fs.mkdirSync(path.dirname(png), { recursive: true }); fs.writeFileSync(png, Buffer.from(r.png.split(',')[1], 'base64')); }
  return { screenPx: r.screenPx, ms: r.ms };
}
