// IV-AI Brahmand launch kit v3 (designer, team 2026-11-08-brahmand-week1): covers, thumbnails, banner,
// profile picture, watermark, "Start here" highlight, Instagram profile preview, plus render/check-report.json.
// Then tools/previews.py (true-size previews) and tools/sheet.cjs (before-after.html/.jpg).
// Changed from kit-v2/src/build.cjs: see DESIGN-REVIEW.md next to this file.
//
// Run from productions/brahmand (PowerShell or bash):
//   node ../../.iv-ai/teams/2026-11-08-brahmand-week1/agents/designer/out/build.cjs
// OUT defaults to ./render next to this file; set the OUT environment variable to write elsewhere.
// NASA photos are read from nasa-<id>/<id>-4000.jpg next to this file (4000 px copies of the NASA originals; credit "NASA"; see DESIGN-REVIEW.md).
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const ROOT = process.cwd(); // productions/brahmand
if (!fs.existsSync(path.join(ROOT, 'launch/kit-v2'))) { console.error('Run this from productions/brahmand'); process.exit(1); }
const HERE = __dirname;
const OUT = path.resolve(process.env.OUT || path.join(HERE, 'render'));
const PREV = path.join(OUT, 'preview');
const fileUrl = (abs) => 'file://' + abs.split(path.sep).join('/');
const u = (p) => fileUrl(path.join(ROOT, p));
const nasa = (id) => fileUrl(path.join(HERE, `nasa-${id}`, `${id}-4000.jpg`));
const C = { night: '#0B1026', abyss: '#060915', panel: '#161D44', line: '#2A3366', star: '#F5F0E6', mist: '#A9B1D6', gold: '#FFB547', rim: '#9FB4FF' };
const ivai = (pose = 'neutral') => (pose === 'cutout' ? u('cast-final/ivai/ivai-cutout.png') : u(`cast-final/ivai/stills/${pose}.png`));

// Words come from one table (cover-words.json next to this file, or the file named by the WORDS environment variable),
// so the strategist's final words can be swapped in without touching the layout.
const WORDS = JSON.parse(fs.readFileSync(path.resolve(process.env.WORDS || path.join(HERE, 'cover-words.json')), 'utf8'));
const words = (kind, id) => { const w = WORDS[kind][id]; if (!w) throw new Error('no words for ' + id); return w; };

// Safe areas (1080 x 1920). Instagram grid crop is 3:4, y 240 to 1680. A YouTube Short's first frame is
// covered by the action rail (x > 940) and the title/channel block (y > ~1450), so text stays inside x 80-940, y 280-1440.
const SAFE = { grid: { x0: 0, x1: 1080, y0: 240, y1: 1680 }, text: { x0: 80, x1: 940, y0: 280, y1: 1440 } };

const fonts = `
@font-face{font-family:Anek;src:url(${u('brand/fonts/AnekDevanagari-VF.ttf')}) format('truetype');font-weight:100 800;font-stretch:75% 125%}
@font-face{font-family:Mukta;font-weight:500;src:url(${u('brand/fonts/Mukta-Medium.ttf')})}
@font-face{font-family:Mukta;font-weight:600;src:url(${u('brand/fonts/Mukta-SemiBold.ttf')})}
@font-face{font-family:Mukta;font-weight:800;src:url(${u('brand/fonts/Mukta-ExtraBold.ttf')})}`;
const grain = `<svg style="position:absolute;inset:0;width:100%;height:100%;mix-blend-mode:overlay;opacity:.14;pointer-events:none" xmlns="http://www.w3.org/2000/svg"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1 0"/></filter><rect width="100%" height="100%" filter="url(#g)"/></svg>`;
const vignette = (a = 0.55) => `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 55%,rgba(6,9,21,${a}) 100%);pointer-events:none"></div>`;
const page = (w, h, body, extra = '') => `<!doctype html><html><head><meta charset="utf-8"><style>${fonts}
*{box-sizing:border-box}html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden;background:${C.night}}
.t{font-family:Anek;font-weight:800;font-stretch:100%;color:${C.star};text-transform:uppercase;letter-spacing:-.01em;text-wrap:balance}
.t em{font-style:normal;color:${C.gold}}
.pill{font-family:Mukta;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
.chip{display:inline-block;font-family:Mukta;font-weight:800;letter-spacing:.14em;text-transform:uppercase;color:${C.star};background:rgba(22,29,68,.78);border:2px solid ${C.line};border-radius:40px}
${extra}</style></head><body><div id="c" style="position:relative;width:${w}px;height:${h}px;overflow:hidden">${body}</div>
<script>
// shrink each .fit until it fits its box (max lines from data-lines); measure lines by height, overflow by scrollWidth
document.fonts.ready.then(()=>{for(const el of document.querySelectorAll('.fit')){let s=+el.dataset.max;const lh=+el.dataset.lh, L=+el.dataset.lines;
 el.style.fontSize=s+'px';while((el.scrollHeight>s*lh*L+2||el.scrollWidth>el.clientWidth+1)&&s>40){s-=2;el.style.fontSize=s+'px'}el.dataset.size=s}
 document.body.dataset.ready=1});
</script></body></html>`;

// A plate: a background image with size, position, optional 180-degree turn and a grade.
function plate(p) {
  if (!p) return `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 38%,#1d2a66 0%,${C.night} 55%,${C.abyss} 100%)"></div>`;
  return `<div style="position:absolute;inset:0;background:url(${p.src}) ${p.pos || 'center'}/${p.size || 'cover'} no-repeat;${p.rot ? 'transform:rotate(180deg);' : ''}filter:${p.filter || 'none'}"></div>`;
}
// IV-AI: Ishan's render (cast-final/ivai). With `screen`, "LOG" + the number are drawn by code on its screen
// (producer's frame-0 rule): the screen ellipse sits at (680, 608), radii 128 x 134, in the 1254 px still.
const SCR = { cx: 680 / 1254, cy: 608 / 1254, rx: 128 / 1254, ry: 134 / 1254 };
const screenHTML = (W, num) => `<div style="position:absolute;left:${(SCR.cx - SCR.rx) * W}px;top:${(SCR.cy - SCR.ry) * W}px;width:${2 * SCR.rx * W}px;height:${2 * SCR.ry * W}px;border-radius:50%;
  background:radial-gradient(circle at 42% 34%,#141b2e 0%,#070a14 55%,#020309 100%);box-shadow:inset 0 0 ${0.02 * W}px rgba(0,0,0,.95);
  display:flex;flex-direction:column;align-items:center;justify-content:center;color:#E6F6FF;text-shadow:0 0 ${0.01 * W}px rgba(170,225,255,.95),0 0 ${0.03 * W}px rgba(110,190,255,.7)">
  <div style="font:800 ${0.043 * W}px/1 Mukta;letter-spacing:.18em;margin-left:.18em;opacity:.92">LOG</div>
  <div style="font-family:Anek;font-weight:800;font-stretch:88%;font-size:${0.1 * W}px;line-height:.92;margin-top:${0.006 * W}px">${num}</div></div>`;
const ivaiImg = (i, num) => `<div class="ivai" data-x="${i.x}" data-y="${i.y}" data-w="${i.w}" style="position:absolute;left:${i.x}px;top:${i.y}px;width:${i.w}px;height:${i.w}px;transform:rotate(${i.r || 0}deg)">
  <img src="${ivai(i.pose)}" style="position:absolute;inset:0;width:100%;filter:drop-shadow(0 28px 44px rgba(0,0,0,.6)) drop-shadow(0 0 22px rgba(159,180,255,.22))">${num ? screenHTML(i.w, num) : ''}</div>`;

// ---------- Reel covers, 1080 x 1920.
// Words live in cover-words.json (the <em> word is the one Marigold thing on the frame).
// layout 'top' puts the words high (text block starts y 300); 'bottom' anchors the block's foot at y 1440.
// Producer's frame-0 rule (T7 rev 2): the cover = video frame 0 + the hook card. IV-AI (Ishan's render) sits in the upper
// middle at 22% of the frame width or more (here 540 to 900 px, 47 to 77% once margins are removed) with "LOG 00N" on its
// screen; the words sit at the bottom, inside the middle 3:4. The plate's subject lives in the band between them.
const covers = [
  { id: 'cover-0a-meet-ivai', layout: 'bottom',
    plate: { src: nasa('iss074e0759993'), size: 'auto 128%', pos: '66% 86%', filter: 'brightness(.95) saturate(1.05)' }, credit: 'Earth from the ISS, over southern India. Photo: NASA',
    ivai: { pose: 'happy', w: 860, x: 110, y: 250, r: -4 } },
  // trailer v2 "Welcome to the Brahmand" (10 Nov): the plate is the trailer's own frame 0 without IV-AI or words
  // (parts/ep01-trailer: render.mjs --still -1 --w 1080 --h 1920), IV-AI placed where the video's frame 0 has it
  { id: 'cover-0b-trailer', layout: 'bottom',
    plate: { src: u('launch/kit-v2/plates/tr2.jpg'), pos: '50% 50%', size: 'cover' }, credit: 'Earth maps: Solar System Scope, CC BY 4.0',
    ivai: { pose: 'happy', w: 605, x: 238, y: 262, r: 0 } },
  { id: 'cover-r1-gps', layout: 'bottom',
    plate: { src: u('launch/kit-v2/plates/r1.jpg'), pos: '50% 100%', size: 'auto 112%' },
    ivai: { pose: 'talk', w: 580, x: 250, y: 230, r: 6 } },
  { id: 'cover-r2-flying-clocks', layout: 'bottom',
    plate: { src: u('launch/kit-v2/plates/r2.jpg'), pos: '50% 60%', size: 'auto 108%' },
    ivai: { pose: 'surprised', w: 580, x: 250, y: 230, r: -6 } },
  { id: 'cover-r3-muons', layout: 'bottom',
    plate: { src: nasa('iss073e0982679'), size: 'auto 100%', pos: '50% 50%', filter: 'brightness(.95)' }, credit: 'Airglow and the Milky Way from the ISS. Photo: NASA',
    ivai: { pose: 'surprised', w: 580, x: 250, y: 230, r: 8 } },
  { id: 'cover-r4-head-feet', layout: 'bottom',
    plate: { src: u('launch/kit-v2/plates/r4.jpg'), pos: '50% 60%', size: 'auto 108%', filter: 'blur(3px) brightness(.8)' },
    ivai: { pose: 'think', w: 580, x: 250, y: 230, r: 4 } },
  { id: 'cover-r5-black-hole', layout: 'bottom',
    plate: { src: u('launch/kit-v2/plates/r5.png'), pos: '50% 0%', size: 'auto 112%' },
    ivai: { pose: 'surprised', w: 560, x: 260, y: 220, r: 10 } },
  { id: 'cover-r6-astronauts', layout: 'bottom',
    plate: { src: nasa('iss073e0249492'), size: 'auto 110%', pos: '45% 100%', filter: 'brightness(.78) saturate(.9)' }, credit: 'The Ax-4 Dragon approaching the ISS, 26 June 2025. Photo: NASA',
    ivai: { pose: 'happy', w: 560, x: 170, y: 220, r: -6 } },
  { id: 'cover-r7-past', layout: 'bottom',
    plate: { src: nasa('PIA04921'), size: 'auto 150%', pos: '50% 60%', filter: 'brightness(1.05) saturate(1.1)' }, credit: 'The Andromeda galaxy in ultraviolet (GALEX). Image: NASA/JPL-Caltech',
    ivai: { pose: 'happy', w: 580, x: 250, y: 230, r: 6 } },
];
function coverHTML(c0) {
  const c = { ...c0, ...words('covers', c0.id) };
  const m = /^log\s*(\d+)$/i.exec(c.log || ''); const num = m ? m[1] : null;
  const top = c.layout === 'top';
  const shade = top
    ? `<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,9,21,.9) 0%,rgba(6,9,21,.78) 26%,rgba(6,9,21,.35) 40%,rgba(6,9,21,0) 52%,rgba(6,9,21,0) 82%,rgba(6,9,21,.55) 100%)"></div>`
    : `<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,9,21,.45) 0%,rgba(6,9,21,0) 16%,rgba(6,9,21,0) 48%,rgba(6,9,21,.62) 62%,rgba(6,9,21,.74) 74%,rgba(6,9,21,.6) 90%,rgba(6,9,21,.7) 100%)"></div>`;
  const pos = top ? `top:${SAFE.text.y0 + 20}px` : `bottom:${1920 - SAFE.text.y1}px`;
  const block = `<div id="block" style="position:absolute;left:${SAFE.text.x0}px;width:${SAFE.text.x1 - SAFE.text.x0}px;${pos};display:flex;flex-direction:column;gap:26px">
      ${num ? '' : `<div><span class="chip" style="font-size:34px;padding:10px 28px 8px">${c.log}</span></div>`}
      <div class="t fit" data-max="176" data-lh="0.95" data-lines="${c.lines || 3}" style="line-height:.95;font-stretch:${c.stretch || 100}%;text-shadow:0 4px 28px rgba(6,9,21,.85),0 2px 6px rgba(6,9,21,.6)">${c.text}</div>
      ${c.sub ? `<div style="font:600 46px/1.2 Mukta;color:${C.mist};text-shadow:0 2px 16px rgba(6,9,21,.9)">${c.sub}</div>` : ''}</div>`;
  const credit = c.credit ? `<div style="position:absolute;left:${SAFE.text.x0}px;top:1700px;font:500 22px/1.2 Mukta;color:rgba(169,177,214,.8)">${c.credit}</div>` : '';
  return page(1080, 1920, plate(c.plate) + shade + vignette() + ivaiImg(c.ivai, num) + block + credit + grain);
}

// ---------- Long-video thumbnails, 1280 x 720 (YouTube Test & Compare: up to 3).
// Bottom-right (x > 1060, y > 600) is kept clear for the timestamp; IV-AI never enters it.
const thumbs = [
  // A (control): the honest verdict, on the gold pocket watch
  { id: 'thumb-a-future-yes-past', box: [56, 640],
    plate: { src: u('launch/kit-v2/plates/tr.jpg'), size: '1280px auto', pos: '50% 46%' }, ivai: { pose: 'think', w: 470, x: 740, y: 60, r: 6 } },
  // B: "about you, every day": Earth at night from orbit (New Delhi from the ISS, real NASA photo)
  { id: 'thumb-b-time-bends', box: [56, 700], credit: 'New Delhi from the ISS. Photo: NASA',
    plate: { src: nasa('iss073e0685684'), size: '1280px auto', pos: '50% 0%', rot: true, filter: 'brightness(1.05)' }, ivai: { pose: 'talk', w: 430, x: 800, y: 20, r: -8 } },
  // C: many concrete true stories, on our black-hole shader
  { id: 'thumb-c-36-min-younger', box: [56, 660],
    plate: { src: u('launch/kit-v2/plates/w-bh.png'), size: '1800px auto', pos: '-40px 50%' }, ivai: { pose: 'surprised', w: 400, x: 410, y: 342, r: 10 } },
];
function thumbHTML(t0) {
  const t = { ...t0, ...words('thumbs', t0.id) };
  const [x0, x1] = t.box;
  return page(1280, 720,
    `${plate(t.plate)}
     <div style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(6,9,21,.9) 0%,rgba(6,9,21,.6) 38%,rgba(6,9,21,0) 62%)"></div>${vignette(0.5)}
     ${ivaiImg(t.ivai)}
     <div id="block" style="position:absolute;left:${x0}px;width:${x1 - x0}px;top:52px;display:flex;flex-direction:column;gap:22px">
       <div class="t fit" data-max="150" data-lh="0.93" data-lines="${t.lines || 3}" style="line-height:.93;font-stretch:${t.stretch || 100}%;text-shadow:0 6px 24px rgba(0,0,0,.65);-webkit-text-stroke:2px rgba(6,9,21,.6);paint-order:stroke fill">${t.text}</div>
       ${t.sub ? `<div style="font:600 34px/1.1 Mukta;color:${C.star};text-shadow:0 2px 12px rgba(6,9,21,.9);margin-top:-6px">${t.sub}</div>` : ''}
       <div><span class="chip" style="font-size:26px;padding:8px 20px 6px">${t.tag || 'In Hindi'}</span></div></div>
     ${t.credit ? `<div style="position:absolute;left:${x0}px;bottom:14px;font:500 15px Mukta;color:rgba(169,177,214,.75)">${t.credit}</div>` : ''}${grain}`);
}

// ---------- YouTube banner 2560 x 1440; text inside the 1546 x 423 safe area (x 507 to 2053, y 508 to 931).
// Wordmark: the approved Roman lockup (cast-v3/page/logo/wordmark.png, IV-AI in Marigold over BRAHMAND), replacing the
// Devanagari brand/logo wordmark (Ishan's rule: on-screen text in Roman only). IV-AI is the one Marigold thing; the pill is Panel.
function bannerHTML() {
  return page(2560, 1440,
    `<div style="position:absolute;inset:0;background:url(${u('style-frame/stills/frame-9.4s.png')}) 100% 40%/cover"></div>
     <div style="position:absolute;inset:0;background:linear-gradient(90deg,${C.night} 0%,rgba(11,16,38,.96) 36%,rgba(11,16,38,.9) 56%,rgba(11,16,38,.5) 72%,rgba(11,16,38,0) 88%)"></div>${vignette()}
     <img class="ivai" src="${ivai('happy')}" style="position:absolute;left:520px;top:512px;width:500px;transform:rotate(-5deg);filter:drop-shadow(0 24px 40px rgba(0,0,0,.6)) drop-shadow(0 0 26px rgba(159,180,255,.22))">
     <img class="safe" src="${u('cast-v3/page/logo/wordmark.png')}" style="position:absolute;left:1066px;top:584px;width:780px">
     <div class="safe" style="position:absolute;left:1066px;top:742px;font:800 48px/1.1 Mukta;color:${C.star}">True space stories, told by a satellite</div>
     <div class="safe chip" style="position:absolute;left:1066px;top:830px;font-size:28px;padding:8px 24px 6px">New story daily · full episode every Saturday</div>${grain}`);
}

// ---------- Profile picture 800 x 800 (shown as a circle). The screen face is the focal point: it fills about
// 30% of the circle so it still reads at 32 px (comments). Marigold ring stays (the one Marigold thing).
function profileHTML(size = 800) {
  const s = size / 800;
  return page(size, size,
    `<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,#22306e 0%,${C.night} 60%,${C.abyss} 100%)"></div>
     <img src="${ivai('happy')}" style="position:absolute;left:${-330 * s}px;top:${-250 * s}px;width:${1420 * s}px;filter:drop-shadow(0 0 ${30 * s}px rgba(159,180,255,.25))">
     <div style="position:absolute;inset:${size * 0.025}px;border-radius:50%;border:${size * 0.04}px solid ${C.gold}"></div>`);
}

// ---------- Highlight cover "Start here" 1080 x 1920, matching the three icon covers in launch/instagram/highlight-covers/
// (600 px ring, 10 px Marigold stroke, centred at 540, 960, soft Night glow).
function startHereHTML() {
  return page(1080, 1920,
    `<div style="position:absolute;inset:0;background:${C.night}"></div>
     <div style="position:absolute;left:190px;top:610px;width:700px;height:700px;border-radius:50%;background:radial-gradient(circle,rgba(30,38,90,.9) 0%,rgba(19,24,55,.6) 55%,rgba(11,16,38,0) 72%)"></div>
     <div style="position:absolute;left:240px;top:660px;width:600px;height:600px;border-radius:50%;background:#131837;overflow:hidden">
       <img src="${ivai('happy')}" style="position:absolute;left:-250px;top:-190px;width:1080px"></div>
     <div style="position:absolute;left:240px;top:660px;width:600px;height:600px;border-radius:50%;border:10px solid ${C.gold}"></div>`);
}

// ---------- Instagram profile preview (what a visitor sees on launch Saturday night), 1080 wide; tiles are the 3:4 grid crop
function profilePreviewHTML() {
  const order = ['cover-r7-past', 'cover-r6-astronauts', 'cover-r5-black-hole', 'cover-r4-head-feet', 'cover-r3-muons', 'cover-r2-flying-clocks', 'cover-r1-gps', 'cover-0b-trailer', 'cover-0a-meet-ivai'];
  const tiles = order.map((id) => `<div style="width:358px;height:477px;background:url(${fileUrl(path.join(OUT, id + '.jpg'))}) center/cover"></div>`).join('');
  const hl = [['1-start-here-v3', 'Start here', 'out'], ['2-time', 'Time', 'hl'], ['3-ask-ivai', 'Ask IV-AI', 'hl'], ['4-sources', 'Sources', 'hl']]
    .map(([f, n, d]) => `<div style="text-align:center;width:150px"><div style="width:130px;height:130px;margin:0 auto;border-radius:50%;border:3px solid #444;background:url(${d === 'out' ? fileUrl(path.join(OUT, 'highlight-' + f + '.jpg')) : u('launch/instagram/highlight-covers/' + f + '.png')}) center/cover"></div><div style="font:500 26px Mukta;color:#ddd;margin-top:8px">${n}</div></div>`).join('');
  return page(1080, 2160,
    `<div style="position:absolute;inset:0;background:#000"></div>
     <div style="position:absolute;left:40px;top:40px;font:800 40px Mukta;color:#fff">ivai.brahmand</div>
     <div style="position:absolute;left:40px;top:120px;width:190px;height:190px;border-radius:50%;background:url(${fileUrl(path.join(OUT, 'profile-picture-800.png'))}) center/cover"></div>
     <div style="position:absolute;left:290px;top:150px;display:flex;gap:70px;font:600 28px/1.2 Mukta;color:#fff;text-align:center"><div><b style="font-size:36px">9</b><br>posts</div><div><b style="font-size:36px">—</b><br>followers</div><div><b style="font-size:36px">—</b><br>following</div></div>
     <div style="position:absolute;left:40px;top:340px;right:40px;font:500 30px/1.38 Mukta;color:#fff"><b>IV-AI Brahmand | Space Hindi</b><br><span style="color:#aaa">Science, Technology &amp; Engineering</span><br>True space stories, told by a satellite 🛰️<br>Space &amp; time in Hindi, as stories. Every fact sourced.<br>New Reel daily · full episode on YouTube every Sat<br><span style="color:#e0f1ff">🔗 youtube.com/@IVAIBrahmand</span></div>
     <div style="position:absolute;left:40px;top:690px;display:flex;gap:18px">${hl}</div>
     <div style="position:absolute;left:0;top:900px;width:1080px;display:grid;grid-template-columns:repeat(3,358px);gap:3px">${tiles}</div>`);
}

// Measure text boxes after layout, for the safe-area checks.
const measure = () => [...document.querySelectorAll('#block, .t, .chip, .safe, .ivai')].map((e) => {
  const r = e.getBoundingClientRect();
  return { cls: e.className || e.id, id: e.id, x0: Math.round(r.left), y0: Math.round(r.top), x1: Math.round(r.right), y1: Math.round(r.bottom), font: e.dataset.size ? +e.dataset.size : undefined };
});

(async () => {
  fs.mkdirSync(PREV, { recursive: true });
  const b = await chromium.launch();
  const report = { built: new Date().toISOString(), safe: SAFE, items: {} };
  // Chromium sometimes fails to capture a frame holding several 8256 px photos; decode images first and retry on a fresh page.
  const shot = async (name, w, h, html) => {
    const f = path.join(OUT, '_' + name + '.html');
    fs.writeFileSync(f, html);
    const png = /^(profile|youtube-watermark)/.test(name);
    const file = path.join(OUT, name + (png ? '.png' : '.jpg'));
    let boxes, lastErr;
    for (let attempt = 1; attempt <= 4; attempt++) {
      const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
      try {
        await p.goto(fileUrl(f));
        await p.waitForFunction(() => document.body.dataset.ready === '1', null, { timeout: 60000 });
        await p.evaluate(() => Promise.all([...document.images].map((i) => i.decode().catch(() => {}))));
        await p.waitForTimeout(400 * attempt);
        boxes = await p.evaluate(measure);
        await p.screenshot(png ? { path: file, timeout: 60000 } : { path: file, type: 'jpeg', quality: 90, timeout: 60000 });
        lastErr = null;
      } catch (e) { lastErr = e; console.warn(`retry ${name} (${attempt}): ${e.message.split('\n')[0]}`); }
      await p.close();
      if (!lastErr) break;
    }
    if (lastErr) throw lastErr;
    fs.unlinkSync(f);
    console.log('wrote', path.basename(file));
    return { file, boxes };
  };
  const inside = (bx, a) => bx.x0 >= a.x0 && bx.x1 <= a.x1 && bx.y0 >= a.y0 && bx.y1 <= a.y1;

  for (const c of covers) {
    const { boxes } = await shot(c.id, 1080, 1920, coverHTML(c));
    const block = boxes.find((x) => x.id === 'block');
    const title = boxes.find((x) => /\bt\b/.test(x.cls));
    const iv = c.ivai, k = iv.w / 1254;
    const art = { x0: Math.round(iv.x + 47 * k), y0: Math.round(iv.y + 136 * k), x1: Math.round(iv.x + 1207 * k), y1: Math.round(iv.y + 1008 * k) };
    const overlap = !(block.x1 <= art.x0 || art.x1 <= block.x0 || block.y1 <= art.y0 || art.y1 <= block.y0);
    const w = words('covers', c.id), num = (/^log\s*(\d+)$/i.exec(w.log || '') || [])[1] || null;
    const cx = (art.x0 + art.x1) / 2;
    report.items[c.id] = { words: w.text.replace(/<\/?em>/g, ''), block, titleFontPx: title.font, titleAt390px: +(title.font * 390 / 1080).toFixed(1),
      insideGridCrop: inside(block, SAFE.grid), insideShortsTextSafe: inside(block, SAFE.text), ivaiArt: art, textOverlapsIvai: overlap,
      ivaiWidthPct: +(100 * (art.x1 - art.x0) / 1080).toFixed(1), ivaiUpperMiddle: cx >= 360 && cx <= 720 && art.y0 >= SAFE.grid.y0 && art.y1 <= 960,
      screenLog: num ? { text: 'LOG ' + num, numberPx: +(0.1 * iv.w).toFixed(1), numberAt390px: +(0.1 * iv.w * 390 / 1080).toFixed(1), logPx: +(0.043 * iv.w).toFixed(1) } : null };
  }
  for (const t of thumbs) {
    const { boxes } = await shot(t.id, 1280, 720, thumbHTML(t));
    const iv = boxes.find((x) => x.cls === 'ivai');
    const block = boxes.find((x) => x.id === 'block');
    // IV-AI's image box includes transparent margins; the art's alpha bounds are x 47-1207, y 136-1008 of 1254
    // (measured from the stills). Scale those into the rendered box (ignores the small rotation; padded 12 px).
    const k = (iv.x1 - iv.x0) / 1254, ax0 = iv.x0 + 47 * k - 12, ax1 = iv.x0 + 1207 * k + 12, ay0 = iv.y0 + 136 * k - 12, ay1 = iv.y0 + 1008 * k + 12;
    const art = { x0: Math.round(ax0), y0: Math.round(ay0), x1: Math.round(ax1), y1: Math.round(ay1) };
    const corner = { x0: 1060, y0: 600, x1: 1280, y1: 720 }; // YouTube timestamp badge zone
    const hits = !(art.x1 < corner.x0 || art.y1 < corner.y0);
    report.items[t.id] = { block, titleFontPx: boxes.find((x) => /\bt\b/.test(x.cls)).font, ivaiArt: art, timestampCornerClear: !hits, textClearOfIvai: boxes.filter((x) => /\b(t|chip)\b/.test(x.cls)).every((x) => x.x1 <= art.x0 || x.y1 <= art.y0 || x.x0 >= art.x1 || x.y0 >= art.y1) };
  }
  const banner = await shot('youtube-banner-2560x1440', 2560, 1440, bannerHTML());
  const bsafe = { x0: 507, x1: 2053, y0: 508, y1: 931 };
  report.items.banner = { safeArea: bsafe, boxes: banner.boxes.filter((x) => /safe/.test(x.cls)), allTextInsideSafe: banner.boxes.filter((x) => /safe/.test(x.cls)).every((x) => inside(x, bsafe)) };
  await shot('profile-picture-800', 800, 800, profileHTML(800));
  await shot('youtube-watermark-150', 150, 150, profileHTML(150));
  await shot('highlight-1-start-here-v3', 1080, 1920, startHereHTML());
  await shot('instagram-profile-preview', 1080, 2160, profilePreviewHTML());
  await b.close();
  fs.writeFileSync(path.join(OUT, 'check-report.json'), JSON.stringify(report, null, 2));
  console.log('checks written to', path.join(OUT, 'check-report.json'));
})();
