// Builds compare.png: the old flat kit (left) against the new style frame (right), same two moments.
// Needs the stills first: stills/frame-01.5s.png and stills/frame-14.5s.png (see README "Rebuild").
// Run from the repo root:  node productions/brahmand/style-frame/src/compare.mjs
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, "..");
const require = createRequire(path.join(ROOT, "..", "brand", "src", "package.json"));
const { chromium } = require("playwright");

const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
for (const m of ["roof", "space"]) {
  await p.goto("file://" + path.join(HERE, "old-flat.html") + "?m=" + m);
  await p.waitForTimeout(400);
  await p.screenshot({ path: path.join(ROOT, "stills", `old-flat-${m}.png`) });
}
const S = (f) => "file://" + path.join(ROOT, "stills", f);
const html = `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face { font-family: Mukta; font-weight: 800; src: url("file://${path.join(ROOT, "assets/fonts/Mukta-ExtraBold.ttf")}"); }
@font-face { font-family: Mukta; font-weight: 500; src: url("file://${path.join(ROOT, "assets/fonts/Mukta-Medium.ttf")}"); }
body { margin: 0; background: #060915; font-family: Mukta, sans-serif; color: #F5F0E6; }
.w { width: 1960px; padding: 28px 0 24px; }
h1 { margin: 0 0 4px 0; padding: 0 20px; font-weight: 800; font-size: 40px; }
p { margin: 0 0 18px 0; padding: 0 20px; color: #A9B1D6; font-weight: 500; font-size: 22px; }
.g { display: grid; grid-template-columns: 960px 960px; gap: 16px 16px; padding: 0 12px; }
.h { font-weight: 800; font-size: 24px; letter-spacing: 0.06em; color: #A9B1D6; }
.h.new { color: #FFB547; }
img { width: 960px; height: 540px; display: block; border-radius: 10px; }
</style></head><body><div class="w">
<h1>Brahmand style frame: flat kit vs new look</h1>
<p>Same two moments. Left: the 26 Oct flat brand kit as it stands. Right: the T15 style frame (painted, lit 2D rooftop; three.js and shader cosmos).</p>
<div class="g">
<div class="h">BEFORE: FLAT KIT</div><div class="h new">AFTER: STYLE FRAME</div>
<img src="${S("old-flat-roof.png")}"><img src="${S("frame-01.5s.png")}">
<img src="${S("old-flat-space.png")}"><img src="${S("frame-14.5s.png")}">
</div></div></body></html>`;
fs.writeFileSync(path.join(HERE, ".compare.html"), html);
const c = await b.newPage({ viewport: { width: 1960, height: 1300 } });
await c.goto("file://" + path.join(HERE, ".compare.html"));
await c.waitForTimeout(600);
const h = await c.evaluate(() => document.querySelector(".w").getBoundingClientRect().height);
await c.screenshot({ path: path.join(ROOT, "compare.png"), clip: { x: 0, y: 0, width: 1960, height: Math.ceil(h) } });
fs.unlinkSync(path.join(HERE, ".compare.html"));
await b.close();
console.log("compare.png written");
