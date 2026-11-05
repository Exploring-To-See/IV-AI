// Markdown -> phone-friendly PDF (pandoc for the HTML, Playwright's Chromium for the PDF). Run from the repo root:
//   node productions/brahmand/plan-pdf/md2pdf.mjs <in.md> <out.pdf> ["Title"]
// Relative image links resolve against the Markdown file's folder.
import fs from 'fs';
import path from 'path';
import { execFileSync } from 'child_process';
import { createRequire } from 'module';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../..');
const { chromium } = createRequire(path.join(ROOT, 'productions/brahmand/brand/src/package.json'))('playwright');
const [inp, out, title] = process.argv.slice(2);
const body = execFileSync('pandoc', ['-f', 'gfm', '-t', 'html5', inp], { encoding: 'utf8' });
const font = (f) => 'file://' + path.join(ROOT, 'productions/brahmand/brand/fonts', f);
const html = `<!doctype html><html><head><meta charset="utf-8"><title>${title || path.basename(inp)}</title><base href="file://${path.resolve(path.dirname(inp))}/">
<style>
@font-face { font-family: Mukta; src: url("${font('Mukta-Medium.ttf')}"); font-weight: 500; }
@font-face { font-family: Mukta; src: url("${font('Mukta-ExtraBold.ttf')}"); font-weight: 800; }
@font-face { font-family: Anek; src: url("${font('AnekDevanagari-VF.ttf')}"); font-weight: 100 800; }
@page { size: A4; margin: 16mm 14mm; }
body { font: 500 11.5pt/1.5 Mukta, sans-serif; color: #141832; }
h1 { font: 800 24pt/1.15 Anek, sans-serif; color: #0B1026; border-bottom: 4px solid #FFB547; padding-bottom: 6px; }
h2 { font: 800 16pt/1.2 Anek, sans-serif; color: #1D2A63; margin-top: 22px; break-after: avoid; }
h3 { font: 800 13pt Anek, sans-serif; color: #2F8F8A; break-after: avoid; }
strong { font-weight: 800; }
a { color: #1D5FB0; word-break: break-all; }
table { border-collapse: collapse; width: 100%; font-size: 9.5pt; margin: 8px 0; }
th { background: #0B1026; color: #F5F0E6; text-align: left; } th, td { border: 1px solid #ccd; padding: 4px 6px; vertical-align: top; }
tr { break-inside: avoid; }
code, pre { font-size: 9.5pt; background: #F3F0E8; } pre { padding: 8px; white-space: pre-wrap; border-left: 3px solid #FFB547; }
img { max-width: 100%; } blockquote { border-left: 3px solid #2F8F8A; margin-left: 0; padding-left: 10px; color: #333; }
li { margin: 2px 0; }
</style></head><body>${body}</body></html>`;
const tmp = out.replace(/\.pdf$/, '.tmp.html'); fs.writeFileSync(tmp, html);
const b = await chromium.launch(); const p = await b.newPage();
await p.goto('file://' + path.resolve(tmp)); await p.evaluate(() => document.fonts.ready);
await p.pdf({ path: out, format: 'A4', printBackground: true, margin: { top: '16mm', bottom: '16mm', left: '14mm', right: '14mm' } });
await b.close(); fs.unlinkSync(tmp); console.log('wrote', out);
