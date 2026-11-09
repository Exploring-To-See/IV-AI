// Run after build.cjs and tools/previews.py, from the repo root:
//   node .iv-ai/teams/2026-11-08-brahmand-week1/agents/designer/out/tools/sheet.cjs
// Builds before-after.html (relative paths, phone-scrollable) and renders before-after.jpg. Arg: designer out folder.
const { chromium } = require('playwright');
const path = require('path'); const fs = require('fs');
const OUT = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const REPO = path.resolve(__dirname, '../../../../../../..');
const fontDir = path.relative(OUT, path.join(REPO, 'productions/brahmand/brand/fonts')).split(path.sep).join('/');
const covers = ['cover-0a-meet-ivai','cover-0b-trailer','cover-r1-gps','cover-r2-flying-clocks','cover-r3-muons','cover-r4-head-feet','cover-r5-black-hole','cover-r6-astronauts','cover-r7-past'];
const names = ['Teaser','Trailer','Reel 1','Reel 2','Reel 3','Reel 4','Reel 5','Reel 6','Reel 7'];
const thumbs = { before: ['thumb-a-is-time-travel-real','thumb-b-every-day','thumb-c-time-bends'], after: ['thumb-a-future-yes-past','thumb-b-time-bends','thumb-c-36-min-younger'] };
const order = [8,7,6,5,4,3,2,1,0]; // newest first, as the profile grid shows them
const P = (tag, f) => `render/preview/${tag}/${f}`;
const k = 390 / 1080;
const coverRow = (tag) => covers.map((c, i) => `<figure><div class="cv"><img src="${P(tag, c + '@390.jpg')}" width="390" height="693">
  <i class="crop" style="top:${240 * k}px;height:${1440 * k}px"></i>${tag === 'after' ? `<i class="safe" style="left:${80 * k}px;width:${860 * k}px;top:${280 * k}px;height:${1160 * k}px"></i>` : ''}</div><figcaption>${names[i]}</figcaption></figure>`).join('');
const grid = (tag) => `<div class="grid">${order.map((i) => `<img src="${P(tag, covers[i] + '@grid129.jpg')}" width="129" height="172">`).join('')}</div>`;
const thumbRow = (tag) => thumbs[tag].map((t) => `<figure><img src="${P(tag, t + '@320.jpg')}" width="320" height="180"><img class="s168" src="${P(tag, t + '@168.jpg')}" width="168" height="94"><figcaption>${t}</figcaption></figure>`).join('');
const small = (tag) => `<figure><img class="round" src="${P(tag, 'profile@110.png')}" width="110"><figcaption>110 px</figcaption></figure>
  <figure><img class="round" src="${P(tag, 'profile@32.png')}" width="32"><figcaption>32 px</figcaption></figure>
  <figure><img class="round" src="${P(tag, 'highlight-start@64.png')}" width="64"><figcaption>Start here, 64 px</figcaption></figure>
  <figure><img src="${P(tag, 'banner@640.jpg')}" width="640" height="360"><figcaption>Banner (TV/desktop)</figcaption></figure>
  <figure><img src="${P(tag, 'banner-mobile@390.jpg')}" width="390" height="107"><figcaption>Banner, phone safe area at 390 px</figcaption></figure>`;
const block = (tag, label) => `<section><h2>${label}</h2>
  <h3>Reel covers at 390 px wide (a phone). Dashed blue = Instagram 3:4 grid crop (y 240 to 1680)${tag === 'after' ? '; dotted green = text-safe box for the Short\'s first frame (x 80 to 940, y 280 to 1440)' : ''}</h3>
  <div class="row">${coverRow(tag)}</div>
  <div class="row"><div><h3>Profile grid on a 390 px phone (tiles 129 x 172)</h3>${grid(tag)}</div>
  <div><h3>Long-video thumbnails at 320 px and at 168 x 94</h3><div class="row">${thumbRow(tag)}</div>
  <h3>Profile picture, highlight, banner</h3><div class="row">${small(tag)}</div></div></div></section>`;
const html = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Brahmand covers: before and after</title><style>
@font-face{font-family:Mukta;font-weight:500;src:url(${fontDir}/Mukta-Medium.ttf)}@font-face{font-family:Mukta;font-weight:800;src:url(${fontDir}/Mukta-ExtraBold.ttf)}
body{margin:0;padding:32px;background:#0B1026;color:#F5F0E6;font:500 22px/1.35 Mukta}h1{font:800 44px Mukta;margin:0 0 6px}h2{font:800 34px Mukta;margin:28px 0 4px;color:#FFB547}
h3{font:500 20px Mukta;color:#A9B1D6;margin:14px 0 8px}.row{display:flex;flex-wrap:wrap;gap:12px;align-items:flex-start}figure{margin:0}figcaption{font-size:18px;color:#A9B1D6;margin-top:4px}
.cv{position:relative;width:390px;height:693px}.cv img{display:block}.crop{position:absolute;left:0;right:0;border-top:2px dashed #6CB4FF;border-bottom:2px dashed #6CB4FF}
.safe{position:absolute;border:2px dotted #5DE08A}.grid{display:grid;grid-template-columns:repeat(3,129px);gap:1px;width:389px;background:#000;padding:0}
.round{border-radius:50%}.s168{display:block;margin-top:8px}section{border-top:2px solid #2A3366;margin-top:22px}img{max-width:100%;height:auto}.cv img{height:693px}
</style></head><body><h1>IV-AI Brahmand Week 1: covers and thumbnails, before (kit v2) and after (v3)</h1>
<div style="color:#A9B1D6">Every image below is a true downscale (Lanczos) to the size a viewer sees. Words: T4's final table (cover-words.json). Built by build.cjs; checks in render/check-report.json.</div>
${block('before', 'Before: launch/kit-v2/out (8 Nov)')}${block('after', 'After: agents/designer/out/render (v3)')}</body></html>`;
fs.writeFileSync(path.join(OUT, 'before-after.html'), html);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 3700, height: 1000 } });
  await p.goto('file://' + path.join(OUT, 'before-after.html')); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(500);
  await p.screenshot({ path: path.join(OUT, 'before-after.jpg'), type: 'jpeg', quality: 86, fullPage: true }); await b.close();
  console.log('ok');
})();
