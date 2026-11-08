// Renders the black-hole cover plate. First make style-frame/black-hole/_poster.html (the plate page with
// ?w=&h=&z= size and zoom; see launch/kit-v2/README.md), run from productions/brahmand, then delete _poster.html.
const { chromium } = require('playwright');
const path = require('path');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader'] });
  const base = 'file://' + path.resolve('style-frame/black-hole/_poster.html');
  for (const [name, w, h, z, t] of [['r5', 1080, 1920, 1.45, 3.0]]) {
    const p = await b.newPage({ viewport: { width: w, height: h } }); await p.addInitScript(() => { window.__timelines = {}; });
    await p.goto(`${base}?w=${w}&h=${h}&z=${z}`);
    await p.addStyleTag({content:'html,body{height:100%}'}); await p.waitForTimeout(1500);
    await p.evaluate((t) => { const tl = window.__timelines['brahmand-black-hole']; tl.seek(t); }, t);
    await p.waitForTimeout(800);
    await p.screenshot({ path: `launch/kit-v2/plates/${name}.png` });
    await p.close();
  }
  await b.close();
})();
