/* Builds the four style pages, the founder presentation (index.html) and its all-inline twin (index-inline.html).
   Run from flexon-frontend:  node docs/design/directions/styles-v5/build.cjs */
const fs = require('fs');
const path = require('path');
const { page } = require('./src/common.cjs');

const dir = __dirname;
const MODS = ['s1-original', 's2-broadcast', 's3-club', 's4-street'].filter((m) => fs.existsSync(path.join(dir, 'src', m + '.cjs')));
const styles = MODS.map((m) => require('./src/' + m + '.cjs'));

const files = {};
for (const s of styles) {
  const html = page(s);
  const name = `style-${s.style.n}-${s.style.slug}.html`;
  fs.writeFileSync(path.join(dir, name), html);
  files[s.style.id] = { name, html };
  console.log(name, (html.length / 1024).toFixed(0) + ' KB');
}

const pres = path.join(dir, 'src', 'present.cjs');
if (fs.existsSync(pres)) {
  const { presentation } = require(pres);
  const index = presentation(styles, files, false);
  fs.writeFileSync(path.join(dir, 'index.html'), index);
  console.log('index.html', (index.length / 1024).toFixed(0) + ' KB');
  // Inline: every photo once as a data URI; each style page as a string the presentation puts in iframe srcdoc.
  const photos = {};
  for (const f of fs.readdirSync(path.join(dir, 'photos'))) if (f.endsWith('.webp')) photos['photos/' + f] = 'data:image/webp;base64,' + fs.readFileSync(path.join(dir, 'photos', f)).toString('base64');
  const inline = presentation(styles, files, photos);
  fs.writeFileSync(path.join(dir, 'index-inline.html'), inline);
  console.log('index-inline.html', (inline.length / 1024 / 1024).toFixed(2) + ' MB');
}
