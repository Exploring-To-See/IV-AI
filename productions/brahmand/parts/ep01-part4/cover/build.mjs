// Ep 01 Part 4 cover A/B ("Gravity slows time too"). One command, from the repo root:
//   node productions/brahmand/parts/ep01-part4/cover/build.mjs
// Reuses Part 1's template (parts/ep01-part1/cover/cover.html) through URL params, exactly as Parts 2 and 3 do; no fork,
// no new template param. Renders the 540x960 previews first, then cover-a/b at 1080x1920, a guide overlay, a surfaces
// sheet (before = no Part 4 cover, Part 3 A as the style reference, after = A and B at phone sizes), a 540 before/after
// sheet for the designer desk and build-report.json (title px, boxes, safe-box checks, tag vs title lines, faces and the
// cast's real pixels, eye-line and pupil check, A/B pixel-diff box, three determinism hashes).
import fs from 'fs';
import path from 'path';
import os from 'os';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { getBrowser, serve, closeBrowser } from '../../../cast-v2/src/util.mjs';

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = (f) => path.join(DIR, f);
const URLDIR = '/parts/ep01-part4/cover/';
const TEMPLATE = '/parts/ep01-part1/cover/cover.html';
const PART3 = '/parts/ep01-part3/cover/cover-a-1080x1920.png';
const DESK = path.resolve(DIR, '../../../../../.iv-ai/teams/2026-10-26-brahmand/agents/designer/out');
const ASSETS = '../../../cast-v3/page/assets/';             // relative to the template's folder

const SAFE = { x: 60, y: 600, w: 900, h: 720 };
const BAND32 = { x: 0, y: 600, w: 1080, h: 720 };
const UIWIN = { x: 60, y: 380, w: 900, h: 1160 };
const GRID34 = { x: 0, y: 240, w: 1080, h: 1440 };
const SHOW = { shelf: 200, grid: 128, phone: 390 };

// Shared by A and B: only text and key differ.
const SHARED = {
  part: 'PART 4 / 7', series: 'TIME TRAVEL', tag: 'HINDI',
  bg: ASSETS + 'bg-portrait-deep.png',  // same night sky as Parts 1 to 3 (series look); Saturn would compete with the title
  ishu: ASSETS + 'ishu-think.png',      // the only approved pose whose pupils are raised: he looks up, at the title
  ivai: ASSETS + 'ivai-present.png',    // the probe that explains ("Technically, haan"), as Parts 2 and 3
  tagx: 348, tagy: 380,                 // Part 3's checked spot: HINDI pill in the gap between the faces, clear of every title line, both faces, IV-AI's panel and dish
};
const COVERS = {
  a: { idea: 'the surprise about you, frame-0 hook', text: 'YOUR HEAD|AGES FASTER', key: 'AGES,FASTER' },
  b: { idea: 'the rule behind it', text: 'GRAVITY|SLOWS TIME', key: 'SLOWS,TIME' },
};
// ishu-think pupils, measured on the 900x900 PNG (iris centroid vs eye-opening centre; see README): px in the PNG
const EYES = { open: { x: 422, y: 274, iris_dx: -1, iris_dy: -6, open_w: 41, open_h: 25 }, squint: { x: 325, y: 291 } };
// face boxes in the 900x900 cast PNGs (forehead to chin; IV-AI = its screen face), checked on an overlay
const FACE = { ishu: { x: 250, y: 110, w: 360, h: 340 }, ivai: { x: 325, y: 330, w: 270, h: 270 } };

const sha = (f) => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const inside = (r, b) => r.x >= b.x && r.y >= b.y && r.x + r.w <= b.x + b.w && r.y + r.h <= b.y + b.h;
const overlap = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const round = (r) => Object.fromEntries(Object.entries(r).map(([k, v]) => [k, Math.round(v)]));

const base = await serve();
const browser = await getBrowser();

async function renderCover(params, png, scale = 1) {
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: scale });
  await page.goto(base + TEMPLATE + '?' + new URLSearchParams({ ...SHARED, ...params }).toString());
  await page.waitForFunction(() => document.title === 'ready', null, { timeout: 60000 });
  const info = await page.evaluate(() => {
    const R = (r) => ({ x: r.left, y: r.top, w: r.width, h: r.height });
    const box = (id) => R(document.getElementById(id).getBoundingClientRect());
    const lines = Array.from(document.querySelectorAll('#txt > div')).map((d) => R(d.getBoundingClientRect()));
    const ks = Array.from(document.querySelectorAll('#txt .key')).map((s) => s.getBoundingClientRect());
    const key = ks.length ? { x: Math.min(...ks.map((r) => r.left)), y: Math.min(...ks.map((r) => r.top)),
      w: Math.max(...ks.map((r) => r.right)) - Math.min(...ks.map((r) => r.left)), h: Math.max(...ks.map((r) => r.bottom)) - Math.min(...ks.map((r) => r.top)) } : null;
    // the tag against the cast's real pixels (alpha > 0.15), with a 16 px margin: panels, dish, hair, hands
    const g = document.getElementById('tag').getBoundingClientRect(), M = 16;
    const castHit = (id) => {
      const im = document.getElementById(id), r = im.getBoundingClientRect();
      const c = document.createElement('canvas'); c.width = 1080; c.height = 1920;
      const x = c.getContext('2d'); x.drawImage(im, r.left, r.top, r.width, r.height);
      const x0 = Math.max(0, Math.floor(g.left - M)), y0 = Math.max(0, Math.floor(g.top - M));
      const d = x.getImageData(x0, y0, Math.ceil(g.width + 2 * M), Math.ceil(g.height + 2 * M)).data;
      let n = 0; for (let p = 3; p < d.length; p += 4) if (d[p] > 38) n++;
      return n;
    };
    return { ...window.coverInfo, lines, key, ishuImg: box('ishu'), ivaiImg: box('ivai'), tagCastPixels: { ishu: castHit('ishu'), ivai: castHit('ivai'), margin_px: M } };
  });
  if (png) await page.screenshot({ path: png, clip: { x: 0, y: 0, width: 1080, height: 1920 } });
  await page.close();
  return info;
}
async function htmlShot(html, png, w, h) {
  const tmp = OUT('.tmp-' + path.basename(png, '.png') + '.html');
  fs.writeFileSync(tmp, html);
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  await page.goto(base + URLDIR + path.basename(tmp));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => Array.from(document.images).every((i) => i.complete && i.naturalWidth > 0));
  await page.screenshot({ path: png, clip: { x: 0, y: 0, width: w, height: h } });
  await page.close();
  fs.unlinkSync(tmp);
}

// 1. fit both titles, lock the smaller size so A and B differ only in the words
const probe = {};
for (const [id, c] of Object.entries(COVERS)) probe[id] = await renderCover({ text: c.text, key: c.key }, null);
const size = Math.min(probe.a.size, probe.b.size);

// 2. previews first (540x960, rendered at half scale), then finals and the guide
for (const [id, c] of Object.entries(COVERS)) await renderCover({ text: c.text, key: c.key, size }, OUT(`cover-${id}-540x960.png`), 0.5);
const info = {};
for (const [id, c] of Object.entries(COVERS)) info[id] = await renderCover({ text: c.text, key: c.key, size }, OUT(`cover-${id}-1080x1920.png`));
await renderCover({ text: COVERS.a.text, key: COVERS.a.key, size, guide: 1 }, OUT('cover-a-guide.png'));

// 3. A/B pixel diff in the browser: bounding box of every pixel that differs
const diffPage = await browser.newPage({ viewport: { width: 200, height: 200 } });
await diffPage.goto(base + URLDIR + 'cover-a-1080x1920.png');
const diff = await diffPage.evaluate(async (srcs) => {
  const load = (s) => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s; });
  const px = async (s) => { const i = await load(s); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); return g.getImageData(0, 0, i.width, i.height).data; };
  const [a, b] = await Promise.all(srcs.map(px));
  let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1, n = 0;
  for (let p = 0; p < a.length; p += 4) if (a[p] !== b[p] || a[p + 1] !== b[p + 1] || a[p + 2] !== b[p + 2] || a[p + 3] !== b[p + 3]) {
    const q = p / 4, x = q % 1080, y = (q / 1080) | 0; n++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
  }
  return { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1, pixels_changed: n };
}, ['cover-a-1080x1920.png', 'cover-b-1080x1920.png']);
await diffPage.close();

// 4. surfaces sheet: BEFORE (no Part 4 cover), Part 3 A as the style reference, AFTER A and B, plus a 390 px phone
const FONTS = `@font-face{font-family:'Mukta';src:url('/brand/fonts/Mukta-ExtraBold.ttf');font-weight:800}`;
const crop = (src, r, w, extra = '') => {
  const k = w / r.w, h = Math.round(r.h * k);
  if (!src) return `<div class="crop none" style="width:${w}px;height:${h}px"><b>NO COVER</b></div>`;
  return `<div class="crop" style="width:${w}px;height:${h}px"><img src="${src}" style="width:${Math.round(1080 * k)}px;left:${-Math.round(r.x * k)}px;top:${-Math.round(r.y * k)}px">${extra}</div>`;
};
const k3 = SHOW.phone / 1080;
const uiShade = `<i style="left:0;top:0;width:100%;height:${Math.round(UIWIN.y * k3)}px"></i><i style="left:0;bottom:0;width:100%;height:${Math.round((1920 - UIWIN.y - UIWIN.h) * k3)}px"></i><i style="left:0;top:${Math.round(UIWIN.y * k3)}px;width:${Math.round(UIWIN.x * k3)}px;height:${Math.round(UIWIN.h * k3)}px"></i><i style="right:0;top:${Math.round(UIWIN.y * k3)}px;width:${Math.round((1080 - UIWIN.x - UIWIN.w) * k3)}px;height:${Math.round(UIWIN.h * k3)}px"></i>`;
const cols = [
  ['BEFORE', 'no Part 4 cover: Studio picks a frame', null],
  ['PART 3 A', 'style reference (built 29 Nov)', PART3],
  ['AFTER A', 'the hook: YOUR HEAD AGES FASTER', 'cover-a-1080x1920.png'],
  ['AFTER B', 'the rule: GRAVITY SLOWS TIME', 'cover-b-1080x1920.png'],
];
// 390 px phone: Shorts shelf (two 3:2 tiles side by side) and an Instagram grid row (three 3:4 tiles)
const tileW = 183, gridW = 128; // grid: 3 x 128 + 2 x 3 px gaps = 390
const phone = `<div class="phone"><div class="ph">YouTube · Shorts shelf</div>
<div class="row">${crop('cover-a-1080x1920.png', BAND32, tileW)}${crop('cover-b-1080x1920.png', BAND32, tileW)}</div>
<div class="cap"><span>A</span><span>B</span></div>
<div class="ph">Instagram · profile grid</div>
<div class="row g">${crop('cover-b-1080x1920.png', GRID34, gridW)}${crop('cover-a-1080x1920.png', GRID34, gridW)}${crop(PART3, GRID34, gridW)}</div>
<div class="cap g"><span>Part 4 B</span><span>Part 4 A</span><span>Part 3 A</span></div></div>`;
const sheet = `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
html,body{margin:0;background:#E9E6DF;font-family:'Mukta',sans-serif;color:#111}
.wrap{padding:28px 32px;display:grid;grid-template-columns:150px repeat(4,410px);gap:18px 20px;align-items:start}
h1{grid-column:1/-1;margin:0;font:800 30px/1.1 'Mukta'} .sub{grid-column:1/-1;margin:-8px 0 6px;font:800 16px/1.3 'Mukta';color:#555}
.hd{font:800 22px/1.1 'Mukta'} .hd small{display:block;font-size:14px;color:#555;margin-top:4px}
.rl{font:800 16px/1.25 'Mukta';color:#333} .rl small{display:block;color:#666;font-size:13px}
.crop{position:relative;overflow:hidden;border-radius:8px;background:#000;flex:none} .crop img{position:absolute}
.crop i{position:absolute;background:rgba(255,40,40,.24)}
.none{display:flex;align-items:center;justify-content:center;background:#2A2A2A} .none b{font:800 13px 'Mukta';color:#999;letter-spacing:.08em}
.dark{background:#0F0F0F;padding:10px;border-radius:10px;justify-self:start}
.phone{width:390px;box-sizing:border-box;background:#0F0F0F;border-radius:26px;padding:16px 0 18px;color:#fff;overflow:hidden}
.ph{font:800 14px 'Mukta';color:#bbb;margin:4px 12px 8px} .row{display:flex;gap:8px;justify-content:center} .row.g{gap:3px}
.cap{display:flex;justify-content:space-around;font:800 12px 'Mukta';color:#888;margin:4px 0 14px}
</style></head><body><div class="wrap">
<h1>Ep 01 Part 4 cover: surfaces check (1 CSS px = 1 sheet px, the size on a phone)</h1>
<div class="sub">Rows: (i) YouTube Shorts shelf, search, home: centre 3:2 at 200 px wide · (ii) Instagram profile grid: centre 3:4 at 128 px · (iii) full 9:16 at 390 px, red = Shorts player UI · (iv) a 390 px wide phone with A and B on the shelf and the grid</div>
<div></div>${cols.map(([h, s]) => `<div class="hd">${h}<small>${s}</small></div>`).join('')}
<div class="rl">(i) Shorts shelf<small>3:2 band, 200 x 133</small></div>${cols.map(([, , src]) => `<div class="dark">${crop(src, BAND32, SHOW.shelf)}</div>`).join('')}
<div class="rl">(ii) IG grid<small>3:4 crop, 128 x 171</small></div>${cols.map(([, , src]) => `<div class="dark">${crop(src, GRID34, SHOW.grid)}</div>`).join('')}
<div class="rl">(iii) Shorts player<small>9:16, 390 x 693, UI shaded</small></div>${cols.map(([, , src]) => `<div>${crop(src, { x: 0, y: 0, w: 1080, h: 1920 }, SHOW.phone, uiShade)}</div>`).join('')}
<div class="rl">(iv) Phone view<small>390 px wide</small></div><div style="grid-column:2/4">${phone}</div>
</div></body></html>`;
await htmlShot(sheet, OUT('surfaces-check.png'), 1950, 1780);

// 4b. designer desk: 540 px before/after sheet (no cover | A | B, previews at true 540x960)
fs.mkdirSync(DESK, { recursive: true });
const baTile = (h, s, src) => `<div><div class="hd">${h}<small>${s}</small></div>${src ? `<img src="${src}" width="540" height="960">` : '<div class="none" style="width:540px;height:960px"><b>NO COVER</b><small>YouTube Studio would pick a frame from the video</small></div>'}</div>`;
const ba = `<!doctype html><html><head><meta charset="utf-8"><style>${FONTS}
html,body{margin:0;background:#E9E6DF;font-family:'Mukta',sans-serif;color:#111}
.w{padding:24px 28px;display:flex;gap:24px} h1{margin:24px 28px 0;font:800 28px/1.1 'Mukta'}
.hd{font:800 22px/1.1 'Mukta';margin-bottom:10px} .hd small{display:block;font-size:14px;color:#555;margin-top:4px}
.none{display:flex;flex-direction:column;gap:12px;align-items:center;justify-content:center;background:#2A2A2A;border-radius:8px;text-align:center}
.none b{font:800 26px 'Mukta';color:#aaa;letter-spacing:.08em} .none small{font:800 15px/1.3 'Mukta';color:#888;width:300px}
img{display:block;border-radius:8px}
</style></head><body><h1>Ep 01 Part 4 cover, before and after (540x960 previews; 30 Nov 2026)</h1><div class="w">
${baTile('BEFORE', 'no Part 4 cover yet (pack: To build)', null)}
${baTile('AFTER A', 'the hook, frame-0 words (default)', 'cover-a-540x960.png')}
${baTile('AFTER B', 'the rule behind it (trial variant)', 'cover-b-540x960.png')}
</div></body></html>`;
await htmlShot(ba, OUT('before-after.png'), 3 * 540 + 2 * 24 + 56, 1150);
fs.renameSync(OUT('before-after.png'), path.join(DESK, 'part4-cover-before-after-540-2026-11-30.png'));

// 5. determinism: render cover A twice more and compare all three
const hashes = [sha(OUT('cover-a-1080x1920.png'))];
for (const n of [2, 3]) {
  const again = path.join(os.tmpdir(), `brahmand-p4-cover-a-again-${n}.png`);
  await renderCover({ text: COVERS.a.text, key: COVERS.a.key, size }, again);
  hashes.push(sha(again));
  fs.unlinkSync(again);
}
const [h1, h2, h3] = hashes;

// 6. report
const faceBox = (img, f) => { const k = img.w / 900; return { x: img.x + f.x * k, y: img.y + f.y * k, w: f.w * k, h: f.h * k }; };
const perSurface = (px) => Object.fromEntries(Object.entries(SHOW).map(([s, w]) => [s, Math.round(px * w / 1080 * 10) / 10]));
const report = {
  built: new Date().toISOString(),
  template: 'productions/brahmand/parts/ep01-part1/cover/cover.html (shared with Parts 1 to 3; unchanged for Part 4, which only passes URL params)',
  shared_params: SHARED,
  safe_box: SAFE, surfaces: { band_3x2: BAND32, shorts_ui_window: UIWIN, ig_grid_3x4: GRID34, shown_width_px: SHOW },
  title_px: size, title_cap_height_px: info.a.cap,
  title_cap_height_on_surface_px: perSurface(info.a.cap),
  covers: Object.fromEntries(Object.entries(COVERS).map(([id, c]) => {
    const i = info[id];
    const title = round(i.title), tag = round(i.tag), ishu = round(faceBox(i.ishuImg, FACE.ishu)), ivai = round(faceBox(i.ivaiImg, FACE.ivai)), key = round(i.key);
    const ishuC = { x: ishu.x + ishu.w / 2, y: ishu.y + ishu.h / 2 }, keyC = { x: key.x + key.w / 2, y: key.y + key.h / 2 };
    return [id, { idea: c.idea, text: c.text.replace(/\|/g, ' '), key: c.key.replace(/,/g, ' '), fitted_px: probe[id].size,
      title, title_lines: i.lines.map(round), key_box: key, tag, ishu_face: ishu, ivai_face: ivai,
      all_inside_safe_box: [title, tag, ishu, ivai].every((r) => inside(r, SAFE)),
      tag_clear_of_title_and_faces: !i.lines.some((l) => overlap(l, i.tag)) && !overlap(i.tag, ishu) && !overlap(i.tag, ivai),
      tag_gap_px: { to_title_bottom: Math.round(i.tag.y - Math.max(...i.lines.map((l) => l.y + l.h))), to_ishu_face: Math.round(i.tag.x - (ishu.x + ishu.w)), to_ivai_face: Math.round(ivai.x - (i.tag.x + i.tag.w)) },
      tag_cast_pixels_within_16px: i.tagCastPixels,
      tag_clear_of_cast_pixels: i.tagCastPixels.ishu === 0 && i.tagCastPixels.ivai === 0,
      eye_line: (() => {
        const k = i.ishuImg.w / 900, eye = { x: i.ishuImg.x + EYES.open.x * k, y: i.ishuImg.y + EYES.open.y * k };
        const sq = { x: i.ishuImg.x + EYES.squint.x * k, y: i.ishuImg.y + EYES.squint.y * k }, mid = { x: (eye.x + sq.x) / 2, y: (eye.y + sq.y) / 2 };
        const line2 = i.lines[1];
        return { from_ishu_face_centre: round(ishuC), to_key_centre: round(keyC),
          key_is_up_and_right: keyC.y < ishuC.y && keyC.x > ishuC.x,
          eyes_midpoint: round(mid), key_spans_eye_x: key.x <= mid.x && key.x + key.w >= mid.x, key_above_eyes: key.y + key.h < mid.y,
          key_on_title_line_2: Math.abs(key.y - line2.y) < 60,
          angle_from_vertical_deg: Math.round(Math.atan2(keyC.x - mid.x, mid.y - keyC.y) * 180 / Math.PI),
          pupils: { measured_on: 'ishu-think.png 900x900, open eye (viewer\'s right); the other eye is a squint', iris_offset_px: { x: EYES.open.iris_dx, y: EYES.open.iris_dy }, opening_px: { w: EYES.open.open_w, h: EYES.open.open_h },
            reads: 'pupils raised, horizontally centred: he looks UP; the head is turned slightly to the viewer\'s left, so the up-and-right read comes from placement, not from the pupils' } };
      })() }];
  })),
  ab_pixel_diff: { ...diff, note: 'every pixel that differs between cover A and cover B lies in this box' },
  before: { part4: 'no cover: pack.json said "To build (designer): same cover.html template, same safe box"; YouTube Studio would pick a frame from the video', reference: 'productions/brahmand/parts/ep01-part3/cover/cover-a-1080x1920.png', desk_sheet: '.iv-ai/teams/2026-10-26-brahmand/agents/designer/out/part4-cover-before-after-540-2026-11-30.png' },
  determinism: { cover_a_render_1: h1, cover_a_render_2: h2, cover_a_render_3: h3, identical: h1 === h2 && h2 === h3 },
};
fs.writeFileSync(OUT('build-report.json'), JSON.stringify(report, null, 2) + '\n');
await closeBrowser();
console.log(JSON.stringify({ size, fitted: { a: probe.a.size, b: probe.b.size }, cap: info.a.cap, onSurface: report.title_cap_height_on_surface_px,
  inside: { a: report.covers.a.all_inside_safe_box, b: report.covers.b.all_inside_safe_box },
  tagClear: { a: report.covers.a.tag_clear_of_title_and_faces, b: report.covers.b.tag_clear_of_title_and_faces },
  tagCast: { a: report.covers.a.tag_clear_of_cast_pixels, b: report.covers.b.tag_clear_of_cast_pixels }, tagGap: report.covers.b.tag_gap_px,
  eye: { a: report.covers.a.eye_line, b: report.covers.b.eye_line },
  diff, identical: report.determinism.identical, h1 }, null, 1));
