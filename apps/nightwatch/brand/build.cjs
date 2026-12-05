// Writes every Nightwatch logo file from brand/logo.cjs. Run: node brand/build.cjs
const fs = require("fs"), path = require("path"), N = require("./logo.cjs"), WM = require("./wordmark.json"), C = N.C;
const out = (f, s) => { fs.writeFileSync(path.join(__dirname, "..", f), s.trim() + "\n"); console.log("wrote", f); };
const svg = (vb, inner, title = "Nightwatch") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="${title}">${inner}</svg>`;
const L = (o) => N.lockup(o, WM);
const dark = L({ rays: 1 }), light = L({ rays: 1, ink: C.mid, outline: C.mid }), white = L({ rays: 1, acc: C.paper, sclera: C.paper }), stacked = L({ layout: "stacked", rays: 1 });
out("public/brand/nightwatch-logo.svg", svg(dark.vb, dark.svg));
out("public/brand/nightwatch-logo-on-light.svg", svg(light.vb, light.svg));
out("public/brand/nightwatch-logo-stacked.svg", svg(stacked.vb, stacked.svg));
const m = N.mark({ rays: 1 }); out("public/brand/nightwatch-mark.svg", svg(m.vb.join(" "), m.svg, "Nightwatch eye"));
out("public/brand/nightwatch-icon.svg", N.icon({ rays: 1 }, 512));
out("app/icon.svg", N.icon({ rays: 0 }, 32));
