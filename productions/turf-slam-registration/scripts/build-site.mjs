// Builds site/index.html (the deployed page) from site/page.html (the same page, published as the Claude artifact).
// page.html carries no document skeleton; everything before the first <svg> moves into <head>,
// and the trailing inline <script> becomes site/app.js.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../site/", import.meta.url));
const page = readFileSync(root + "page.html", "utf8");
const cut = page.indexOf("<svg");
// The deployed site self-hosts its fonts (site/fonts/), so a slow Google Fonts fetch never swaps in a wider fallback.
const head = page.slice(0, cut).trim()
  .replace(/<link rel="preconnect"[^>]*>\n?/g, "")
  .replace(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis\.com[^>]*>/, '<link rel="preload" href="fonts/big-shoulders-display-latin-8a3351.woff2" as="font" type="font/woff2" crossorigin>\n<link rel="stylesheet" href="fonts/fonts.css">');
if (head.includes("fonts.googleapis.com")) throw new Error("Google Fonts link not replaced");
let body = page.slice(cut).trim();

// The live site's CSP is script-src 'self', so the inline script moves to site/app.js.
const m = body.match(/<script>([\s\S]*?)<\/script>\s*$/);
if (!m) throw new Error("page.html must end with its inline <script>");
writeFileSync(root + "app.js", m[1].trim() + "\n");
body = body.slice(0, m.index).trimEnd() + '\n<script src="app.js"></script>';

const html = `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#08112a">
<link rel="icon" type="image/png" href="assets/turf-slam-logo-1200.png">
<script src="config.js"></script>
${head}
</head>
<body>
${body}
</body>
</html>
`;
writeFileSync(root + "index.html", html);
console.log("site/index.html written");
