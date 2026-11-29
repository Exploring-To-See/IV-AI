/* Screenshots and checks for the style pages and the founder presentation.
   Run from flexon-frontend:  node docs/design/directions/styles-v5/shoot.cjs [style-n] [--noshots]
   Uses the preinstalled Playwright (never `playwright install`). Writes shots/<style>__<screen>.png at 1x
   (phones at 2x), then report.json. Quantise afterwards with quantise.py. */
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');
const { SCREENS } = require('./src/common.cjs');

const dir = __dirname;
const out = path.join(dir, 'shots');
fs.mkdirSync(out, { recursive: true });
const only = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const noShots = process.argv.includes('--noshots');
const files = fs.readdirSync(dir).filter((f) => /^style-\d-.*\.html$/.test(f) && (!only.length || only.some((o) => f.startsWith(o))));

/* In the page: every text node's element, its clipping, and its contrast against the colour behind it. */
function audit(screen) {
  const parse = (c) => {
    if (!c) return null;
    let m = c.match(/rgba?\(([^)]+)\)/);
    if (m) { const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p[3] === undefined ? 1 : p[3]]; }
    m = c.match(/color\(srgb ([^)]+)\)/);
    if (m) { const p = m[1].split(/[ /]+/).filter(Boolean).map(Number); return [p[0] * 255, p[1] * 255, p[2] * 255, p[3] === undefined ? 1 : p[3]]; }
    return null;
  };
  const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const blend = (top, under) => { const a = top[3]; return [top[0] * a + under[0] * (1 - a), top[1] * a + under[1] * (1 - a), top[2] * a + under[2] * (1 - a), 1]; };
  const frame = document.querySelector('.fig[data-screen="' + screen + '"] .frame');
  const fr = frame.getBoundingClientRect();
  const issues = [], contrast = [];
  const els = new Set();
  const walker = document.createTreeWalker(frame, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) { const t = walker.currentNode; if (t.textContent.trim() && t.parentElement) els.add(t.parentElement); }
  for (const el of els) {
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity === 0) continue;
    if (el.closest('[aria-hidden="true"]')) continue;
    const r = el.getBoundingClientRect();
    if (r.width === 0 || r.height === 0) continue;
    const label = (el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : el.tagName) + ' "' + el.textContent.trim().slice(0, 40) + '"';
    // own overflow
    if (cs.overflowX !== 'visible' && el.scrollWidth > el.clientWidth + 1) issues.push('own overflow-x: ' + label);
    if (cs.textOverflow === 'ellipsis' && el.scrollWidth > el.clientWidth + 1) issues.push('ellipsis: ' + label);
    // clipped by an ancestor (partially): peeking rails [data-peek] and scroll viewports [data-scroll] are allowed
    let visible = true;
    for (let a = el.parentElement; a && a !== frame.parentElement; a = a.parentElement) {
      const ac = getComputedStyle(a);
      const ar = a.getBoundingClientRect();
      const hx = ac.overflowX !== 'visible', hy = ac.overflowY !== 'visible';
      if (hx && (r.right > ar.right + 1 || r.left < ar.left - 1)) {
        const fully = r.left >= ar.right || r.right <= ar.left;
        if (fully) { visible = false; break; }
        if (!el.closest('[data-peek]') || !a.contains(el.closest('[data-peek]')) && !a.matches('[data-peek]')) issues.push('h-clip by ' + (a.className || a.tagName).toString().split(' ')[0] + ': ' + label);
        break;
      }
      if (hy && (r.bottom > ar.bottom + 1 || r.top < ar.top - 1)) {
        const fully = r.top >= ar.bottom || r.bottom <= ar.top;
        if (fully) { visible = false; break; }
        if (!a.matches('[data-scroll]') && !el.closest('[data-peek]')) issues.push('v-clip by ' + (a.className || a.tagName).toString().split(' ')[0] + ': ' + label);
        break;
      }
    }
    if (!visible) continue;
    if (r.right > fr.right + 1 || r.left < fr.left - 1) { if (!el.closest('[data-peek]')) issues.push('outside frame: ' + label); }
    // contrast: first solid colour behind (an image or gradient behind needs data-bg on an ancestor)
    let fg = parse(cs.color);
    let bg = null, img = false;
    const layers = [];
    for (let a = el; a; a = a.parentElement) {
      const ac = getComputedStyle(a);
      if (a.dataset && a.dataset.bg) { bg = parse(a.dataset.bg) || hex(a.dataset.bg); break; }
      if (ac.backgroundImage && ac.backgroundImage !== 'none' && !(a.dataset && a.dataset.bgIgnore !== undefined)) { img = true; break; }
      const c = parse(ac.backgroundColor);
      if (c && c[3] > 0) { if (c[3] >= 1) { bg = c; break; } layers.push(c); }
    }
    function hex(h) { const m = h.replace('#', ''); return [parseInt(m.slice(0, 2), 16), parseInt(m.slice(2, 4), 16), parseInt(m.slice(4, 6), 16), 1]; }
    if (!bg && !img) bg = [255, 255, 255, 1];
    if (img) { contrast.push({ label, ratio: null, note: 'on image or gradient (no data-bg)' }); continue; }
    for (let i = layers.length - 1; i >= 0; i--) bg = blend(layers[i], bg);
    if (fg[3] < 1) fg = blend(fg, bg);
    const L1 = lum(fg), L2 = lum(bg);
    const ratio = (Math.max(L1, L2) + 0.05) / (Math.min(L1, L2) + 0.05);
    const size = parseFloat(cs.fontSize), weight = parseInt(cs.fontWeight, 10);
    const large = size >= 24 || (size >= 18.66 && weight >= 700);
    contrast.push({ label, ratio: Math.round(ratio * 100) / 100, need: large ? 3 : 4.5, size });
  }
  return { issues: [...new Set(issues)], contrast };
}

(async () => {
  const browser = await chromium.launch();
  const report = {};
  for (const f of files) {
    const id = f.replace(/\.html$/, '');
    report[id] = { errors: [], screens: {} };
    for (const s of SCREENS) {
      const phone = s.kind === 'phone';
      const ctx = await browser.newContext({ viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 }, deviceScaleFactor: phone ? 2 : 1, reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') report[id].errors.push(`${s.id}: ${m.text()}`); });
      page.on('pageerror', (e) => report[id].errors.push(`${s.id}: ${e.message}`));
      page.on('requestfailed', (r) => report[id].errors.push(`${s.id}: request failed ${r.url().slice(0, 80)}`));
      await page.goto('file://' + path.join(dir, f) + '?only=' + s.id, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode().catch(() => {}))));
      const fontsOk = await page.evaluate(() => [...document.fonts].filter((x) => x.status === 'loaded').map((x) => x.family));
      const a = await page.evaluate(audit, s.id);
      const failing = a.contrast.filter((c) => c.ratio !== null && c.ratio < c.need);
      const ratios = a.contrast.filter((c) => c.ratio !== null).map((c) => c.ratio);
      report[id].screens[s.id] = { clip: a.issues, contrastFails: failing, minContrast: Math.min(...ratios), lowest: a.contrast.filter((c) => c.ratio !== null).sort((x, y) => x.ratio - y.ratio).slice(0, 3), onImage: a.contrast.filter((c) => c.ratio === null).map((c) => c.label), fonts: [...new Set(fontsOk)] };
      if (!noShots) await page.screenshot({ path: path.join(out, `${id}__${s.id}.png`), clip: { x: 0, y: 0, width: phone ? 390 : 1440, height: phone ? 844 : 900 } });
      await ctx.close();
    }
    const r = report[id];
    const clips = Object.entries(r.screens).flatMap(([k, v]) => v.clip.map((c) => k + ': ' + c));
    const fails = Object.entries(r.screens).flatMap(([k, v]) => v.contrastFails.map((c) => `${k}: ${c.label} ${c.ratio} < ${c.need}`));
    const imgs = Object.entries(r.screens).flatMap(([k, v]) => v.onImage.map((c) => k + ': ' + c));
    console.log(`\n${id}\n  errors: ${r.errors.length ? r.errors.join('\n    ') : 'none'}\n  clipped: ${clips.length ? '\n    ' + clips.join('\n    ') : 'none'}\n  contrast fails: ${fails.length ? '\n    ' + fails.join('\n    ') : 'none'}\n  lowest: ${Object.entries(r.screens).map(([k, v]) => k + ' ' + v.minContrast).join(', ')}\n  text on image/gradient without data-bg: ${imgs.length ? '\n    ' + imgs.join('\n    ') : 'none'}`);
  }
  // The founder presentation, both builds: errors, sideways scroll, frames loaded; shots of index.html only.
  if (!only.length) {
    for (const f of ['index.html', 'index-inline.html']) {
      for (const [w, h] of [[1440, 900], [390, 844]]) {
        const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
        const page = await ctx.newPage();
        const errs = [];
        page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()); });
        page.on('pageerror', (e) => errs.push(e.message));
        await page.goto('file://' + path.join(dir, f), { waitUntil: 'load' });
        await page.waitForTimeout(2500);
        const sideways = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
        const tag = `${f.replace('.html', '')}-${w}`;
        if (!noShots && f === 'index.html') await page.screenshot({ path: path.join(out, `${tag}.png`), fullPage: w === 1440 });
        await page.click('[data-mode="compare"]');
        await page.waitForTimeout(2500);
        let frames = 0;
        for (const fr of page.frames().slice(1)) if (await fr.evaluate(() => !!document.querySelector('html[data-only] .frame')).catch(() => false)) frames += 1;
        if (!noShots && f === 'index.html') await page.screenshot({ path: path.join(out, `${tag}-compare.png`) });
        report[tag] = { errors: errs, sideways, framesLoaded: frames };
        console.log(`${tag}: errors ${errs.length ? errs.join('; ') : 'none'}, sideways scroll ${sideways}, frames loaded ${frames}`);
        await ctx.close();
      }
    }
  }
  fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 1));
  await browser.close();
})();
