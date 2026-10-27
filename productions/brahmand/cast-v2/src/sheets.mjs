// Sheets for Ishan: per-option sheets, the likeness dials, the options comparison, and APPROVAL-SHEET.png.
import fs from 'fs';
import { out, shot3d, htmlToPng, svgToPng } from './util.mjs';
import { figureSVG, finish, doc } from './paint2d.mjs';
import { LIKENESS, STYLE, VISEMES, VISEME_LABEL, LIKENESS_DIALS, buildFigure } from './rig.mjs';
import { OPTIONS_INFO, RECOMMENDED } from './options-info.mjs';

const clone = (o) => JSON.parse(JSON.stringify(o));
// dial examples: each changes only LIKENESS values, to show what a photo would set (none of them is Ishan)
export const DIALS = [
  ['default (neutral design)', {}],
  ['stubble + rect glasses', { beard: 'stubble', glasses: 'rect' }],
  ['quiff, short beard, moustache', { hair: { style: 'quiff' }, beard: 'short', moustache: true }],
  ['square jaw, wide face, receding, round glasses', { face: { jaw: 0.95, width: 1.08, chin: 0.6 }, hair: { style: 'receding' }, glasses: 'round' }],
  ['long face, wavy hair, full beard', { face: { length: 1.08, width: 0.94, jaw: 0.45 }, hair: { style: 'wavy', volume: 1.2 }, beard: 'full', moustache: true }],
  ['lighter skin, crop, thin brows', { skin: '#C99472', hair: { style: 'crop' }, brows: { weight: 0.7 } }],
  ['deeper skin, buzz, heavy brows', { skin: '#7A4A33', hair: { style: 'buzz' }, brows: { weight: 1.35 } }],
];
const merge = (base, d) => { const L = clone(base); for (const [k, v] of Object.entries(d)) L[k] = typeof v === 'object' && !Array.isArray(v) ? { ...L[k], ...v } : v; return L; };

function head2D(style, { expr = 'talk', yaw = -0.22, mouth, likeness, size = 380, headFrac = 0.5, dy = 0.12 } = {}) {
  const S = STYLE[style];
  const f = figureSVG({ style, pose: 'stand', expr, yaw, height: (size * headFrac) / S.headH, x: 0, floor: 0, mouth, likeness, light: { key: [-1, -0.55], rim: [1, -0.85] } });
  const hc = f.P.p(f.fig.headC), hpx = f.fig.hs.H * f.sc;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="${(hc[0] - size / 2).toFixed(1)} ${(hc[1] + dy * hpx - size / 2).toFixed(1)} ${size} ${size}">${finish(f.svg)}</svg>`;
}
const tile = (inner, s) => `<!doctype html><html><head><style>html,body{margin:0}#t{width:${s}px;height:${s}px;background:radial-gradient(circle at 50% 40%,#212a5e,#111637 75%);overflow:hidden}#t svg,#t img{display:block}</style></head><body><div id="t">${inner}</div></body></html>`;

export async function buildSheets(report, { sheet, rel }) {
  const I = (...p) => out('ishu', ...p);
  // ---- likeness dials: B (3D) and A (2D) ----
  for (let i = 0; i < DIALS.length; i++) {
    const L = merge(LIKENESS, DIALS[i][1]);
    const fig = buildFigure({ style: 'B', pose: 'stand', likeness: L });
    const vis = fig.hs.H / 0.55, dist = vis / (2 * Math.tan(15 * Math.PI / 180)), cy = fig.headC[1] - 0.1 * fig.hs.H;
    await shot3d({ light: 'studio', bg: 'none', cam: [0, cy, dist + 0.06], target: [0, cy, 0], fov: 30, w: 380, h: 380, ishu: { pose: 'stand', expr: 'talk', yaw: -0.25, likeness: L } }, out('src', '.cache', 'dial.png'));
    await htmlToPng(tile(`<img src="${rel(out('src', '.cache', 'dial.png'))}" width="380" height="380">`, 380), I('likeness', `B-dial-${i + 1}.png`), 380, 380);
    await htmlToPng(tile(head2D('A', { likeness: L, headFrac: 0.55, dy: 0.1 }), 380), I('likeness', `A-dial-${i + 1}.png`), 380, 380);
  }
  // ---- render-speed measurement (same machine, software WebGL, 4 CPUs) ----
  const ROOF = { cam: [0, 0.651, 2.605], target: [0, 0.651, 0], fov: 32, light: 'roof', w: 1920, h: 1080, bg: 'none' };
  const IV = { pos: [-0.64, 1.05, -0.4], ry: 0.55, rz: 0.08, expr: 'present', scale: 0.32 };
  const ms = { ivaiOnly: [], ivaiPlusIshuB: [], ishu2DLayer: [] };
  for (let i = 0; i < 3; i++) {
    ms.ivaiOnly.push((await shot3d({ ...ROOF, ivai: IV })).ms);
    ms.ivaiPlusIshuB.push((await shot3d({ ...ROOF, ivai: IV, ishu: { pose: 'hero', expr: 'gesture', yaw: -0.55, pos: [0.48, 0, 0.2] } })).ms);
    const t = Date.now();
    const f = figureSVG({ style: 'A', pose: 'hero', expr: 'gesture', yaw: -0.55, height: 720, x: 1340, floor: 1050 });
    await svgToPng(doc(1920, 1080, f.svg), out('src', '.cache', 'speed.png'), 1920, 1080);
    ms.ishu2DLayer.push(Date.now() - t);
  }
  const med = (a) => a.slice().sort((x, y) => x - y)[Math.floor(a.length / 2)];
  report.renderSpeed = { note: 'median of 3, 1920x1080, this cloud container (4 CPUs, software WebGL). B includes rebuilding Ishu\'s meshes and face texture every shot (an upper bound); 2D includes building the SVG and rasterising it once (in a video the pose and mouth layers are rasterised once, then reused).', ivaiOnlyMs: med(ms.ivaiOnly), ivaiPlusIshuBMs: med(ms.ivaiPlusIshuB), ishu2DLayerMs: med(ms.ishu2DLayer), raw: ms };

  const img = (f, w, lab, extra = '') => `<div class="cell"><img src="${rel(f)}" style="width:${w}px;${extra}">${lab ? `<div class="lab">${lab}</div>` : ''}</div>`;
  const VIS = ['X', ...VISEMES.filter((v) => v !== 'X')];
  // ---- per-option sheets ----
  for (const [k, o] of Object.entries(OPTIONS_INFO)) {
    const D = (...p) => I(o.dir, ...p);
    const body = `<div class="sheet"><h1>Ishu <span class="k">option ${k}: ${o.short}</span></h1><p class="sub">${o.what}</p>
    <h2>Hero: on the rooftop with IV-AI</h2>${img(D('hero-rooftop.png'), 1760)}
    <h2>Head: talk, think, surprised</h2><div class="row">${['talk', 'think', 'surprised'].map((e) => img(D(`head-${e}.png`), 560, `<b>${e}</b>`)).join('')}</div>
    <h2>Mouth set for lip sync (X, A to H)</h2><div class="row">${VIS.map((v) => img(D('mouths', `mouth-${v}.png`), 170, VISEME_LABEL[v])).join('')}</div>
    <h2>Turnaround sketch: front, 3/4, side</h2><div class="row">${['front', 'three-quarter', 'side'].map((n) => img(D('turnaround', `${n}.png`), 420, n.replace('-', ' '), 'background:radial-gradient(circle at 50% 40%,#212a5e,#111637 75%)')).join('')}</div>
    </div>`;
    await sheet(D('SHEET.png'), 1888, body);
  }
  // ---- likeness sheet ----
  const dialRow = (s) => `<div class="row" style="gap:16px">${DIALS.map((d, i) => `<div style="width:236px">${img(I('likeness', `${s}-dial-${i + 1}.png`), 236, d[0])}</div>`).join('')}</div>`;
  await sheet(I('likeness', 'LIKENESS-DIALS.png'), 1888, `<div class="sheet"><h1>Likeness dials <span class="k">what Ishan's photo will set</span></h1>
    <p class="sub">Ishan's photo has not arrived, so every option is rendered with a neutral designed face. None of these heads is Ishan: each one only turns the dials below, to show that a photo pass is a parameter change, not a redraw. The same dials drive all four options (B and A shown).</p>
    <h2>Option B (3D)</h2>${dialRow('B')}<h2>Option A (painted)</h2>${dialRow('A')}
    <h2>The dials (src/rig.mjs, LIKENESS)</h2><table style="font:500 22px/1.5 Mukta;color:#F5F0E6;border-collapse:collapse">${LIKENESS_DIALS.map(([a, b]) => `<tr><td style="padding:4px 28px 4px 0;color:#FFB547;font-weight:800">${a}</td><td style="color:#A9B1D6">${b}</td></tr>`).join('')}</table></div>`);

  // ---- the approval sheet ----
  const P = (...p) => out('page', ...p);
  const V = (...p) => out('ivai', ...p);
  const rs = report.renderSpeed;
  const col = (k) => {
    const o = OPTIONS_INFO[k], D = (...p) => I(o.dir, ...p), rec = k === RECOMMENDED;
    return `<div class="cell" style="width:520px;${rec ? 'outline:4px solid #FFB547;outline-offset:10px;border-radius:14px' : ''}">
      <div style="display:flex;gap:12px;align-items:center"><span class="tag" style="font-size:26px">${k}</span><span style="font:800 32px Anek">${o.short}</span>${rec ? '<span class="tag" style="background:#F5F0E6">RECOMMENDED</span>' : ''}</div>
      <img src="${rel(D('hero-rooftop.png'))}" style="width:520px">
      <div class="row" style="gap:8px">${['talk', 'think', 'surprised'].map((e) => `<img src="${rel(D(`head-${e}.png`))}" style="width:168px">`).join('')}</div>
      <div class="row" style="gap:8px">${['front', 'three-quarter', 'side'].map((n) => `<img src="${rel(D('turnaround', `${n}.png`))}" style="width:168px;background:radial-gradient(circle at 50% 40%,#212a5e,#111637 75%)">`).join('')}</div>
      <div class="row" style="gap:4px">${['X', 'B', 'C', 'D', 'E', 'F'].map((v) => `<img src="${rel(D('mouths', `mouth-${v}.png`))}" style="width:82px;border-radius:8px">`).join('')}</div>
      <div class="lab" style="font-size:21px">${o.pitch}</div></div>`;
  };
  const score = (k) => OPTIONS_INFO[k].score;
  const tbl = `<table style="font:500 22px/1.35 Mukta;color:#F5F0E6;border-collapse:collapse;width:100%;margin-top:6px">
    <tr style="color:#A9B1D6"><td></td>${Object.keys(OPTIONS_INFO).map((k) => `<td style="padding:8px;font-weight:800;color:#FFB547">${k} ${OPTIONS_INFO[k].short}</td>`).join('')}</tr>
    ${['fit with IV-AI', 'lip-sync readability', 'render speed', 'photo likeness carries'].map((row, i) => `<tr style="border-top:1px solid #2A3366"><td style="padding:8px;color:#A9B1D6;width:260px">${row}</td>${Object.keys(OPTIONS_INFO).map((k) => `<td style="padding:8px">${score(k)[i]}</td>`).join('')}</tr>`).join('')}</table>`;
  const body = `<div class="sheet">
  <h1>BRAHMAND <span class="k">cast and channel page, for approval</span></h1>
  <p class="sub">27 Oct 2026. Ishan's gate: no more videos until the characters and the page design are confirmed. Everything on screen is English (Roman script); Devanagari stays only in the voice input. Nothing here is public. Full files and the choices to make: productions/brahmand/cast-v2/README.md.</p>
  <h2>1. IV-AI (the probe from the style frame, renamed)</h2>
  <div class="row">${['talk', 'think', 'surprised', 'point'].map((e) => img(V(`hero-${e}.png`), 548, `<b>${e === 'point' ? 'point / gesture' : e}</b>`)).join('')}</div>
  <div class="row" style="margin-top:22px;align-items:flex-end">${['front', 'three-quarter', 'side'].map((n) => img(V('turnaround', `${n}.png`), 300, n.replace('-', ' '))).join('')}
    <div class="cell"><div class="row" style="gap:6px;max-width:700px">${VIS.map((v) => `<img src="${rel(V('mouths', `mouth-${v}.png`))}" style="width:72px;border-radius:8px">`).join('')}</div><div class="lab">mouth set X, A to H (on the screen)</div></div>
    ${img(V('icon', 'ivai-icon-110.png'), 110, '110 px')}${img(V('icon', 'ivai-icon-48.png'), 48, '48 px')}</div>
  <h2>2. Ishu: four styles (neutral face until Ishan's photo arrives)</h2>
  <div class="row" style="gap:40px">${Object.keys(OPTIONS_INFO).map(col).join('')}</div>
  <h2>How they compare (our judgement; render times measured)</h2>${tbl}
  <p class="sub" style="margin-top:14px;color:#F5F0E6"><b style="color:#FFB547">Recommendation: ${RECOMMENDED}, ${OPTIONS_INFO[RECOMMENDED].short}.</b> ${OPTIONS_INFO[RECOMMENDED].why}</p>
  <p class="sub" style="margin-top:8px">Measured here per 1920 x 1080 frame (median of 3, software WebGL): IV-AI alone ${(rs.ivaiOnlyMs / 1000).toFixed(1)} s; IV-AI + Ishu B ${(rs.ivaiPlusIshuBMs / 1000).toFixed(1)} s (rebuilding his meshes every shot, an upper bound); a 2D Ishu layer ${(rs.ishu2DLayerMs / 1000).toFixed(1)} s to rasterise once (then reused as a PNG).</p>
  <h2>3. Likeness dials (what the photo will set; none of these is Ishan)</h2>
  <div class="row">${DIALS.map((d, i) => `<div style="width:290px">${img(I('likeness', `B-dial-${i + 1}.png`), 290, d[0])}</div>`).join('')}</div>
  <h2>4. Brahmand channel page (uses Ishu option ${RECOMMENDED})</h2>
  <div class="row" style="align-items:center">${img(P('logo', 'lockup-horizontal.png'), 900, 'wordmark BRAHMAND + planet-and-orbit mark')}${img(P('profile-picture-size-test.png'), 760, 'profile picture 1080, tested at 110 and 48 px')}${img(P('youtube-watermark-150.png'), 150, 'watermark 150')}</div>
  <div class="row" style="margin-top:22px">${img(P('youtube-banner-safe-area-guide.png'), 1100, 'YouTube banner 2560 x 1440 (red: 1546 x 423 safe area)')}${img(P('youtube-banner-2560x1440.png'), 1100, 'banner as uploaded')}</div>
  <div class="row" style="margin-top:22px">${img(P('thumbnail', 'thumb-ep01-a-time-travel-real.png'), 900, 'thumbnail A, episode 1')}${img(P('thumbnail', 'thumb-ep01-b-time-runs-slow.png'), 900, 'thumbnail B, episode 1')}${img(P('thumbnail', 'thumbs-at-168px.png'), 420, 'at 168 px')}</div>
  <div class="row" style="margin-top:22px">${img(P('reel-cover', 'reel-cover-guide.png'), 440, 'Reel cover 1080 x 1920: red 4:5, blue 3:4')}${img(P('caption-style-frame.png'), 440, 'caption style: English over the cosmos')}${img(P('instagram-grid-mock.png'), 620, 'Instagram grid, first 9 (week 1 covers)')}${img(P('mock-instagram-profile.png'), 560, 'Instagram profile mock')}</div>
  <div class="row" style="margin-top:22px">${img(P('mock-youtube-channel.png'), 2180, 'YouTube channel page mock (generic UI)')}</div>
  <h2>5. What Ishan decides</h2>
  <div style="font:500 26px/1.6 Mukta;color:#F5F0E6;columns:2;column-gap:60px">
  <div>1. <b>Ishu style:</b> A, B, C or D (recommended ${RECOMMENDED}).</div><div>2. <b>Palette:</b> keep teal overshirt + marigold tee, or change.</div><div>3. <b>Wordmark:</b> BRAHMAND with the planet-and-orbit mark, as shown, or ask for options.</div><div>4. <b>Tagline:</b> "The universe, told as a story" or a Roman Hinglish line.</div><div>5. <b>Thumbnail look:</b> A (question + Saturn) or B (statement + black hole); A/B both.</div><div>6. <b>Profile picture:</b> the planet mark (shown) or IV-AI's face.</div><div>7. <b>Send the photo</b> for the likeness pass (face shape, hair, brows, beard, glasses, skin tone).</div><div>8. <b>Handles:</b> @BrahmandHindi / @brahmand.hindi are not checked yet.</div></div>
  </div>`;
  await sheet(out('APPROVAL-SHEET.png'), 2400, body);
}
