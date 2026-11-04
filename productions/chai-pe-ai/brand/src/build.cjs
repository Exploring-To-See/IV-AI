// Builds the Chai Pe AI brand kit: SVG sources + PNG exports.
// Run from anywhere:  node productions/chai-pe-ai/brand/src/build.cjs
// Needs: playwright (with its Chromium) and opentype.js@1.3.4 on the module path.
const fs = require('fs');
const path = require('path');
const os = require('os');
const { chromium } = require('playwright');
const { botuSVG, botuGroup, POSES } = require('./botu.cjs');
const { textPath } = require('./text.cjs');
const T = require('./tokens.cjs');
const C = T.color;

const BRAND = path.resolve(__dirname, '..');
const out = (...p) => path.join(BRAND, ...p);
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'chaipeai-'));
const write = (file, s) => { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, s); };
const svgDoc = (w, h, inner, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${title}"><title>${title}</title>${inner}</svg>\n`;

// Botu art-board bounds (1024 board) used for cropping
const BOUNDS = {
  face: { x: 294, y: 50, w: 436, h: 590 },     // steam top to collar
  avatar: { x: 294, y: 150, w: 436, h: 490 },  // short steam, big eyes
  full: { x: 250, y: 50, w: 524, h: 964 },     // hands to shadow, centred on the body (x 512)
};
// Place Botu so that a bounds box lands at (x, y) with height h. Returns <g>.
function placeBotu(pose, b, x, y, h, flip = false) {
  const s = h / b.h;
  const tx = x - b.x * s;
  if (flip) {
    // mirror around the bounds box centre
    const cx = x + (b.w * s) / 2;
    return `<g transform="translate(${cx},0) scale(-1,1) translate(${-cx},0) translate(${tx},${y - b.y * s}) scale(${s})">${botuGroup(pose)}</g>`;
  }
  return `<g transform="translate(${tx},${y - b.y * s}) scale(${s})">${botuGroup(pose)}</g>`;
}

// Text helpers: returns { svg, w, h } drawn with its ink box at (0,0)
function word(str, opts, fill) {
  const p = textPath(str, { ...opts, x: 0, y: 0 });
  return { d: p.d, x1: p.x1, y1: p.y1, w: p.x2 - p.x1, h: p.y2 - p.y1, adv: p.width, fill };
}
function wordmark(size, { ink = C.ink, accent = C.masala } = {}) {
  const a = textPath('Chai Pe ', { family: 'Baloo2-ExtraBold', size, x: 0, y: 0, tracking: -size * 0.01 });
  const b = textPath('AI', { family: 'Baloo2-ExtraBold', size, x: a.width + size * 0.02, y: 0 });
  const x1 = Math.min(a.x1, b.x1), y1 = Math.min(a.y1, b.y1), x2 = Math.max(a.x2, b.x2), y2 = Math.max(a.y2, b.y2);
  const g = `<g transform="translate(${-x1},${-y1})"><path d="${a.d}" fill="${ink}"/><path d="${b.d}" fill="${accent}"/></g>`;
  return { svg: g, w: x2 - x1, h: y2 - y1 };
}
function line(str, size, fill, family = 'Inter-SemiBold') {
  const p = textPath(str, { family, size, x: 0, y: 0 });
  return { svg: `<g transform="translate(${-p.x1},${-p.y1})"><path d="${p.d}" fill="${fill}"/></g>`, w: p.x2 - p.x1, h: p.y2 - p.y1 };
}
const at = (x, y, el, cls = '') => `<g class="${cls}" transform="translate(${x.toFixed(1)},${y.toFixed(1)})">${el.svg}</g>`;

const TAGLINE = 'AI seekho, chai ke time mein.';

// ---------- 1. Botu poses ----------
const files = []; // [svgPath, pngPath, w, h, transparent]
for (const pose of POSES) {
  write(out('botu', `${pose}.svg`), botuSVG(pose));
  files.push([out('botu', `${pose}.svg`), out('botu', `${pose}.png`), 1024, 1024, true]);
}
// head-only crop, used by avatars and templates
{
  const b = BOUNDS.face;
  write(out('botu', 'face.svg'), botuSVG('face', { viewBox: `${b.x} ${b.y} ${b.w} ${b.h}`, width: b.w * 2, height: b.h * 2, title: 'Botu, face' }));
  files.push([out('botu', 'face.svg'), out('botu', 'face.png'), b.w * 2, b.h * 2, true]);
}

// ---------- 2. Logo ----------
function logoHorizontal({ ink = C.ink, sub = C.chai } = {}) {
  const wm = wordmark(220, { ink });
  const tg = line(TAGLINE, 64, sub);
  const gap = 46, pad = 48;
  const blockH = wm.h + gap + tg.h;
  const faceH = blockH * 1.42;
  const faceW = BOUNDS.face.w * faceH / BOUNDS.face.h;
  const W = Math.round(pad + faceW + 56 + Math.max(wm.w, tg.w) + pad);
  const H = Math.round(pad + faceH + pad);
  const tx = pad + faceW + 56, ty = pad + (faceH - blockH) / 2 + faceH * 0.04;
  const inner = placeBotu('face', BOUNDS.face, pad, pad, faceH) + at(tx, ty, wm) + at(tx + 4, ty + wm.h + gap, tg);
  return { W, H, inner };
}
function logoStacked() {
  const wm = wordmark(220);
  const tg = line(TAGLINE, 64, C.chai);
  const pad = 56;
  const botH = 760, botW = BOUNDS.full.w * botH / BOUNDS.full.h;
  const W = Math.round(Math.max(wm.w, tg.w, botW) + pad * 2);
  const H = Math.round(pad + botH + 36 + wm.h + 40 + tg.h + pad);
  const inner = placeBotu('wave', BOUNDS.full, (W - botW) / 2, pad, botH) +
    at((W - wm.w) / 2, pad + botH + 36, wm) + at((W - tg.w) / 2, pad + botH + 36 + wm.h + 40, tg);
  return { W, H, inner };
}
function wordmarkOnly(opts) {
  const wm = wordmark(220, opts); const pad = 24;
  return { W: Math.round(wm.w + pad * 2), H: Math.round(wm.h + pad * 2), inner: at(pad, pad, wm) };
}
const logos = {
  'logo-horizontal': logoHorizontal(),
  'logo-horizontal-reverse': logoHorizontal({ ink: C.paper, sub: C.paper }),
  'logo-stacked': logoStacked(),
  'wordmark': wordmarkOnly(),
  'wordmark-reverse': wordmarkOnly({ ink: C.paper }),
};
for (const [name, l] of Object.entries(logos)) {
  write(out('logo', `${name}.svg`), svgDoc(l.W, l.H, l.inner, `Chai Pe AI ${name.replace(/-/g, ' ')}`));
  files.push([out('logo', `${name}.svg`), out('logo', `${name}.png`), l.W * 2, l.H * 2, true]);
}

// ---------- 3. Profile picture ----------
{
  const S = 1080, h = 860, w = BOUNDS.avatar.w * h / BOUNDS.avatar.h;
  const inner = `<rect width="${S}" height="${S}" fill="${C.masala}"/>` +
    `<circle cx="540" cy="540" r="480" fill="${C.paper}" fill-opacity="0.16"/>` +
    placeBotu('avatar', BOUNDS.avatar, (S - w) / 2, (S - h) / 2 + 10, h);
  write(out('profile-picture.svg'), svgDoc(S, S, inner, 'Chai Pe AI profile picture'));
  files.push([out('profile-picture.svg'), out('profile-picture.png'), S, S, false]);
}

// ---------- 4. YouTube banner + watermark ----------
const SAFE = { x: (2560 - 1546) / 2, y: (1440 - 423) / 2, w: 1546, h: 423 };
{
  const W = 2560, H = 1440;
  const sparkle = (cx, cy, s, fill = C.masala) => `<path d="M${cx},${cy - s} Q${cx + s * 0.18},${cy - s * 0.18} ${cx + s},${cy} Q${cx + s * 0.18},${cy + s * 0.18} ${cx},${cy + s} Q${cx - s * 0.18},${cy + s * 0.18} ${cx - s},${cy} Q${cx - s * 0.18},${cy - s * 0.18} ${cx},${cy - s} Z" fill="${fill}" stroke="${C.ink}" stroke-width="7" stroke-linejoin="round"/>`;
  const glass = (cx, cy, s, rot) => `<g transform="translate(${cx},${cy}) rotate(${rot}) scale(${s})"><path d="M-60,-70 L60,-70 L44,62 Q42,72 32,72 L-32,72 Q-42,72 -44,62 Z" fill="#FFFBF3" stroke="${C.ink}" stroke-width="9" stroke-linejoin="round"/><path d="M-55,-30 L55,-30 L44,62 Q42,72 32,72 L-32,72 Q-42,72 -44,62 Z" fill="#D98E4A" stroke="${C.ink}" stroke-width="9" stroke-linejoin="round"/><rect x="-68" y="-82" width="136" height="18" rx="9" fill="#FFFBF3" stroke="${C.ink}" stroke-width="9"/><path d="M-22,-100 C-34,-120 -10,-130 -22,-150 M22,-100 C10,-120 34,-130 22,-150" fill="none" stroke="${C.chai}" stroke-width="9" stroke-linecap="round"/></g>`;
  // decorative band edges (outside the safe area, seen on desktop/TV only)
  const deco =
    `<path d="M0,0 H${W} V300 C2100,380 1800,250 1280,320 C760,390 460,260 0,330 Z" fill="${C.masala}"/>` +
    `<path d="M0,${H} H${W} V1130 C2140,1060 1820,1190 1280,1120 C740,1050 420,1180 0,1100 Z" fill="${C.chai}"/>` +
    `<g fill="${C.chai}" fill-opacity="0.13">${Array.from({ length: 9 }, (_, r) => Array.from({ length: 6 }, (_, c) => `<circle cx="${70 + c * 64}" cy="${470 + r * 60}" r="9"/><circle cx="${W - 70 - c * 64}" cy="${470 + r * 60}" r="9"/>`).join('')).join('')}</g>` +
    glass(300, 720, 1.25, -10) + glass(2270, 700, 1.25, 10) +
    sparkle(150, 560, 40) + sparkle(420, 900, 28) + sparkle(2400, 560, 34) + sparkle(2130, 905, 26, C.paper);

  const wm = wordmark(196);
  const tg = line(TAGLINE, 64, C.chai);
  const pillText = line('Shorts Mon–Fri  ·  AI ki Pathshala har Sunday', 40, C.paper, 'Inter-Bold');
  const botH = SAFE.h - 24, botW = BOUNDS.full.w * botH / BOUNDS.full.h;
  const contentW = botW + 130 + Math.max(wm.w, tg.w, pillText.w + 72);
  const x0 = SAFE.x + (SAFE.w - contentW) / 2;
  const tx = x0 + botW + 130;
  const blockH = wm.h + 34 + tg.h + 44 + (pillText.h + 44);
  const ty = SAFE.y + (SAFE.h - blockH) / 2;
  const pillY = ty + wm.h + 34 + tg.h + 44;
  const pillW = pillText.w + 72, pillH = pillText.h + 44;
  const inner = `<rect width="${W}" height="${H}" fill="${C.paper}"/>` + deco +
    placeBotu('wave', BOUNDS.full, x0, SAFE.y + 12, botH) +
    at(tx, ty, wm, 'text') + at(tx + 3, ty + wm.h + 34, tg, 'text') +
    `<g class="text"><rect x="${tx}" y="${pillY}" width="${pillW}" height="${pillH}" rx="${pillH / 2}" fill="${C.ink}"/>${at(tx + 36, pillY + 22, pillText).replace('class=""', '')}</g>`;
  write(out('youtube-banner.svg'), svgDoc(W, H, inner, 'Chai Pe AI YouTube banner'));
  files.push([out('youtube-banner.svg'), out('youtube-banner.png'), W, H, false]);
  // guide copy with the safe area drawn (for checking only)
  const guide = inner + `<rect x="${SAFE.x}" y="${SAFE.y}" width="${SAFE.w}" height="${SAFE.h}" fill="none" stroke="${C.ai}" stroke-width="6" stroke-dasharray="24 14"/>` +
    `<rect x="0" y="${SAFE.y}" width="${W}" height="${SAFE.h}" fill="none" stroke="${C.sahi}" stroke-width="4" stroke-dasharray="10 10"/>`;
  write(path.join(TMP, 'banner-guide.svg'), svgDoc(W, H, guide, 'guide'));
  files.push([path.join(TMP, 'banner-guide.svg'), out('youtube-banner-safe-area-guide.png'), W, H, false]);
}
{
  const S = 150, h = 104, w = BOUNDS.avatar.w * h / BOUNDS.avatar.h;
  const inner = `<circle cx="75" cy="75" r="72" fill="${C.masala}" stroke="${C.ink}" stroke-width="4"/>` +
    placeBotu('avatar', BOUNDS.avatar, (S - w) / 2, (S - h) / 2 + 2, h);
  write(out('youtube-watermark.svg'), svgDoc(S, S, inner, 'Chai Pe AI watermark'));
  files.push([out('youtube-watermark.svg'), out('youtube-watermark.png'), S, S, true]);
}

// ---------- 5. Highlight covers ----------
{
  const W = 1080, H = 1920, cx = 540, cy = 960;
  const ol = `stroke="${C.ink}" stroke-width="16" stroke-linejoin="round" stroke-linecap="round"`;
  const sparkle = (x, y, s) => `<path d="M${x},${y - s} Q${x + s * 0.18},${y - s * 0.18} ${x + s},${y} Q${x + s * 0.18},${y + s * 0.18} ${x},${y + s} Q${x - s * 0.18},${y + s * 0.18} ${x - s},${y} Q${x - s * 0.18},${y - s * 0.18} ${x},${y - s} Z" fill="${C.masala}" stroke="${C.ink}" stroke-width="12" stroke-linejoin="round"/>`;
  const icons = {
    start: (() => { const h = 560, w = BOUNDS.face.w * h / BOUNDS.face.h; return placeBotu('face', BOUNDS.face, cx - w / 2, cy - h / 2 - 6, h); })(),
    'ai-ya-asli':
      `<g transform="translate(442,972) rotate(-10)"><rect x="-120" y="-160" width="240" height="320" rx="40" fill="${C.sahi}" ${ol}/>` +
      `<path d="M-62,0 L-16,48 L66,-52" fill="none" stroke="${C.ink}" stroke-width="58" stroke-linecap="round" stroke-linejoin="round"/><path d="M-62,0 L-16,48 L66,-52" fill="none" stroke="#FFFFFF" stroke-width="32" stroke-linecap="round" stroke-linejoin="round"/></g>` +
      `<g transform="translate(638,948) rotate(10)"><rect x="-120" y="-160" width="240" height="320" rx="40" fill="${C.ai}" ${ol}/>` +
      `<path d="M-52,-52 L52,52 M52,-52 L-52,52" fill="none" stroke="${C.ink}" stroke-width="58" stroke-linecap="round"/><path d="M-52,-52 L52,52 M52,-52 L-52,52" fill="none" stroke="#FFFFFF" stroke-width="32" stroke-linecap="round"/></g>` +
      sparkle(316, 760, 46),
    prompts:
      `<path d="M330,790 Q330,740 380,740 L700,740 Q750,740 750,790 L750,1010 Q750,1060 700,1060 L470,1060 L380,1150 L396,1060 L380,1060 Q330,1060 330,1010 Z" fill="${C.chai}" ${ol}/>` +
      `<g stroke="${C.paper}" stroke-width="34" stroke-linecap="round"><path d="M398,830 L660,830"/><path d="M398,900 L682,900"/><path d="M398,970 L560,970"/></g>` +
      `<rect x="590" y="948" width="16" height="46" rx="4" fill="${C.masala}"/>` +
      sparkle(752, 742, 70) + sparkle(820, 860, 34),
    'scam-pakdo':
      `<path d="M626,1024 L760,1158" stroke="${C.ink}" stroke-width="78" stroke-linecap="round"/><path d="M640,1038 L760,1158" stroke="${C.chai}" stroke-width="46" stroke-linecap="round"/>` +
      `<circle cx="500" cy="900" r="186" fill="#FFFFFF" stroke="${C.ink}" stroke-width="22"/><circle cx="500" cy="900" r="160" fill="none" stroke="${C.masala}" stroke-width="14"/>` +
      `<path d="M500,784 L604,966 L396,966 Z" fill="${C.ai}" stroke="${C.ink}" stroke-width="14" stroke-linejoin="round"/>` +
      `<rect x="488" y="842" width="24" height="70" rx="12" fill="#FFFFFF"/><circle cx="500" cy="936" r="13" fill="#FFFFFF"/>`,
    sawaal:
      `<path d="M430,830 C430,700 650,700 650,830 C650,930 540,930 540,1030" fill="none" stroke="${C.ink}" stroke-width="122" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<path d="M430,830 C430,700 650,700 650,830 C650,930 540,930 540,1030" fill="none" stroke="${C.masala}" stroke-width="90" stroke-linecap="round" stroke-linejoin="round"/>` +
      `<circle cx="540" cy="1146" r="58" fill="${C.masala}" stroke="${C.ink}" stroke-width="16"/>` + sparkle(756, 760, 44),
  };
  for (const [name, icon] of Object.entries(icons)) {
    const inner = `<rect width="${W}" height="${H}" fill="${C.masala}"/>` +
      `<circle cx="${cx}" cy="${cy}" r="400" fill="${C.paper}" stroke="${C.ink}" stroke-width="14"/>` + icon;
    write(out('highlights', `${name}.svg`), svgDoc(W, H, inner, `Highlight cover ${name}`));
    files.push([out('highlights', `${name}.svg`), out('highlights', `${name}.png`), W, H, false]);
  }
}

// ---------- render ----------
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  for (const [svg, png, w, h, transparent] of files) {
    const src = fs.readFileSync(svg, 'utf8').replace(/<svg ([^>]*?)width="[^"]+" height="[^"]+"/, `<svg $1width="${w}" height="${h}"`);
    await page.setViewportSize({ width: w, height: h });
    await page.setContent(`<!doctype html><html><body style="margin:0;background:transparent">${src}</body></html>`);
    await page.screenshot({ path: png, omitBackground: transparent, clip: { x: 0, y: 0, width: w, height: h } });
  }
  // banner safe-area check
  await page.setViewportSize({ width: 2560, height: 1440 });
  await page.setContent(`<!doctype html><html><body style="margin:0">${fs.readFileSync(out('youtube-banner.svg'), 'utf8')}</body></html>`);
  const boxes = await page.$$eval('g.text', els => els.map(e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }));
  const ok = boxes.every(([l, t, r, b]) => l >= SAFE.x && t >= SAFE.y && r <= SAFE.x + SAFE.w && b <= SAFE.y + SAFE.h);
  console.log('banner text boxes', JSON.stringify(boxes.map(b => b.map(Math.round))), 'safe', JSON.stringify(SAFE), ok ? 'INSIDE' : 'OUTSIDE');

  // HTML templates -> example PNGs
  const shots = [
    ['thumbnail-template/template.html', '', 'thumbnail-template/example-chatgpt-pehli-baar.png', 1280, 720, '#thumb'],
    ...['cover', 'content', 'answer', 'cta'].map(sl => ['carousel/template.html', `?slide=${sl}`, `carousel/example-${sl}.png`, 1080, 1350, '.slide']),
    ['src/caption-sample.html', '', 'caption-style.png', 1080, 1920, '#frame'],
  ];
  for (const [html, q, png, w, h, sel] of shots) {
    await page.setViewportSize({ width: w, height: h });
    await page.goto('file://' + out(html) + q);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => !document.getElementById('thumb') || document.body.dataset.ready === '1');
    await page.waitForTimeout(150);
    await (await page.$(sel)).screenshot({ path: out(png) });
  }

  // contact sheet of everything
  const sheet = [
    ['Botu', POSES.map(p => `botu/${p}.png`).concat('botu/face.png'), 230, 'checker'],
    ['Logo', ['logo/logo-horizontal.png', 'logo/logo-stacked.png', 'logo/wordmark.png'], 220, 'checker'],
    ['Logo, reverse', ['logo/logo-horizontal-reverse.png', 'logo/wordmark-reverse.png'], 160, 'dark'],
    ['Profile picture (1080, then 110 px circle as Instagram shows it)', ['profile-picture.png', 'profile-picture.png#110', 'youtube-watermark.png'], 300, 'plain'],
    ['YouTube banner (and safe-area guide)', ['youtube-banner.png', 'youtube-banner-safe-area-guide.png'], 300, 'plain'],
    ['Highlight covers', ['start', 'ai-ya-asli', 'prompts', 'scam-pakdo', 'sawaal'].map(n => `highlights/${n}.png`), 340, 'plain'],
    ['Thumbnail, carousel, caption style', ['thumbnail-template/example-chatgpt-pehli-baar.png', 'carousel/example-cover.png', 'carousel/example-content.png', 'carousel/example-answer.png', 'carousel/example-cta.png', 'caption-style.png'], 300, 'plain'],
  ];
  const tile = (f, h) => {
    if (f.endsWith('#110')) return `<figure><img src="file://${out(f.replace('#110', ''))}" style="width:110px;height:110px;border-radius:50%"><figcaption>110 px circle</figcaption></figure>`;
    return `<figure><img src="file://${out(f)}" style="height:${h}px"><figcaption>${f}</figcaption></figure>`;
  };
  const sheetHtml = `<!doctype html><html><head><style>
    @font-face { font-family: 'Inter'; font-weight: 700; src: url('file://${out('fonts/Inter-Bold.ttf')}'); }
    @font-face { font-family: 'Baloo 2'; font-weight: 800; src: url('file://${out('fonts/Baloo2-ExtraBold.ttf')}'); }
    body { margin: 0; padding: 48px; width: 2400px; background: ${C.paper}; font-family: 'Inter'; color: ${C.ink}; }
    h1 { font-family: 'Baloo 2'; font-size: 72px; margin: 0 0 8px; } h1 b { color: ${C.masala}; }
    h2 { font-size: 26px; margin: 40px 0 14px; color: ${C.chai}; }
    .row { display: flex; flex-wrap: wrap; gap: 22px; align-items: flex-end; }
    figure { margin: 0; } figcaption { font-size: 15px; color: ${C.chai}; margin-top: 6px; }
    .checker img { background: repeating-conic-gradient(#e9e2d6 0 25%, #fff 0 50%) 0 0 / 24px 24px; }
    .dark img { background: ${C.ink}; padding: 0; }
    .plain img { box-shadow: 0 0 0 2px ${C.ink}22; }
    .sw { display: flex; gap: 12px; } .sw div { width: 150px; font-size: 15px; } .sw i { display: block; height: 70px; border-radius: 12px; border: 2px solid ${C.ink}22; margin-bottom: 6px; }
  </style></head><body><h1>Chai Pe <b>AI</b> brand kit</h1>
  <div class="sw">${Object.entries(C).map(([k, v]) => `<div><i style="background:${v}"></i>${k} ${v}</div>`).join('')}</div>
  ${sheet.map(([t, fs_, h, cls]) => `<h2>${t}</h2><div class="row ${cls}">${fs_.map(f => tile(f, h)).join('')}</div>`).join('')}
  </body></html>`;
  fs.writeFileSync(path.join(TMP, 'sheet.html'), sheetHtml);
  await page.setViewportSize({ width: 2496, height: 1000 });
  await page.goto('file://' + path.join(TMP, 'sheet.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(300);
  await page.screenshot({ path: out('contact-sheet.png'), fullPage: true });

  await browser.close();
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log(`rendered ${files.length} SVG exports, ${shots.length} template exports and the contact sheet`);
})();
