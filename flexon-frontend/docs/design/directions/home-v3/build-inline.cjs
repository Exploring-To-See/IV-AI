// Writes home-v3-inline.html: home-v3.html with the four tile photos inlined as base64 data URIs,
// for hosts that cannot load relative files. Run: node docs/design/directions/home-v3/build-inline.cjs
const fs = require('fs');
const path = require('path');

const dir = __dirname;
let html = fs.readFileSync(path.join(dir, 'home-v3.html'), 'utf8');
for (const key of ['play', 'builds', 'events', 'venues']) {
  const rel = `photos/${key}.webp`;
  if (!html.includes(`'${rel}'`)) throw new Error(`missing ${rel} in home-v3.html`);
  const uri = 'data:image/webp;base64,' + fs.readFileSync(path.join(dir, rel)).toString('base64');
  html = html.split(`'${rel}'`).join(`'${uri}'`);
}
html = html.replace('<title>FLEXON home v3</title>', '<title>FLEXON home v3</title>\n<!-- Built by build-inline.cjs from home-v3.html: edit that file, not this one. -->');
fs.writeFileSync(path.join(dir, 'home-v3-inline.html'), html);
console.log('home-v3-inline.html', (Buffer.byteLength(html) / 1024).toFixed(0), 'KB');
