// Builds site/index.html (the deployed page) from site/page.html (the same page, published as the Claude artifact).
// page.html carries no document skeleton; everything before the first <svg> moves into <head>.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../site/", import.meta.url));
const page = readFileSync(root + "page.html", "utf8");
const cut = page.indexOf("<svg");
const head = page.slice(0, cut).trim();
const body = page.slice(cut).trim();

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
