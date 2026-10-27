// cast-v3 build helpers: reuse cast-v2's browser, static server and HTML-to-PNG; open the v3 stage (new Ishu).
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { getBrowser, serve, closeBrowser, htmlToPng, write, FONTS_CSS, timer } from '../../cast-v2/src/util.mjs';
export { getBrowser, serve, closeBrowser, htmlToPng, write, FONTS_CSS, timer };
export const SRC = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(SRC, '..');
export const out = (...p) => path.join(ROOT, ...p);
let stage = null;
export async function openStage() {
  if (stage) return stage;
  const base = await serve(); const b = await getBrowser();
  stage = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  stage.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') console.log('[stage]', m.type(), m.text().slice(0, 300)); });
  stage.on('pageerror', (e) => console.log('[stage] pageerror', e.message));
  await stage.goto(`${base}/cast-v4/src/stage.html`);
  await stage.waitForFunction(() => window.stage && window.stage.ready, null, { timeout: 300000 });
  return stage;
}
export async function shot(params, png) {
  const page = await openStage();
  const r = await page.evaluate((p) => window.stage.shot(p), params);
  if (png) { fs.mkdirSync(path.dirname(png), { recursive: true }); fs.writeFileSync(png, Buffer.from(r.png.split(',')[1], 'base64')); }
  return { screenPx: r.screenPx, ms: r.ms };
}
export async function done() { stage = null; await closeBrowser(); }
