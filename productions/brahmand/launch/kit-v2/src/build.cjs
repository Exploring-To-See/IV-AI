// IV-AI Brahmand launch kit v2: covers, thumbnails, banner, profile picture, highlight, profile preview.
// Run from productions/brahmand:  node launch/kit-v2/src/build.cjs
// Plates (launch/kit-v2/plates/) come from our own HeyGen clips (shorts/public/brahmand/r1) and our black-hole
// shader (style-frame/black-hole); see launch/kit-v2/README.md for how to rebuild them.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const ROOT = path.resolve(__dirname, '../../..'); // productions/brahmand
const OUT = path.join(ROOT, 'launch/kit-v2/out');
const u = (p) => 'file://' + path.join(ROOT, p);
const C = { night: '#0B1026', abyss: '#060915', panel: '#161D44', line: '#2A3366', star: '#F5F0E6', mist: '#A9B1D6', gold: '#FFB547' };
const IVAI = u('cast-final/ivai/ivai-cutout.png');

const fonts = `
@font-face{font-family:Anek;src:url(${u('brand/fonts/AnekDevanagari-VF.ttf')}) format('truetype');font-weight:100 800;font-stretch:75% 125%}
@font-face{font-family:Mukta;font-weight:500;src:url(${u('brand/fonts/Mukta-Medium.ttf')})}
@font-face{font-family:Mukta;font-weight:600;src:url(${u('brand/fonts/Mukta-SemiBold.ttf')})}
@font-face{font-family:Mukta;font-weight:800;src:url(${u('brand/fonts/Mukta-ExtraBold.ttf')})}`;
const grain = `<svg style="position:absolute;inset:0;width:100%;height:100%;mix-blend-mode:overlay;opacity:.16;pointer-events:none" xmlns="http://www.w3.org/2000/svg"><filter id="g"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 .5  0 0 0 0 .5  0 0 0 0 .5  0 0 0 1 0"/></filter><rect width="100%" height="100%" filter="url(#g)"/></svg>`;
const vignette = `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at center,rgba(0,0,0,0) 55%,rgba(6,9,21,.55) 100%);pointer-events:none"></div>`;
const page = (w, h, body, extra = '') => `<!doctype html><html><head><meta charset="utf-8"><style>${fonts}
*{box-sizing:border-box}html,body{margin:0;width:${w}px;height:${h}px;overflow:hidden;background:${C.night}}
.t{font-family:Anek;font-weight:800;font-stretch:100%;color:${C.star};text-transform:uppercase;letter-spacing:-.005em}
.t em{font-style:normal;color:${C.gold}}
.pill{font-family:Mukta;font-weight:800;letter-spacing:.12em;text-transform:uppercase}
${extra}</style></head><body><div id="c" style="position:relative;width:${w}px;height:${h}px;overflow:hidden">${body}</div>
<script>
// shrink each .fit until it fits its box (max lines from data-lines)
document.fonts.ready.then(()=>{for(const el of document.querySelectorAll('.fit')){let s=+el.dataset.max;const lh=+el.dataset.lh, L=+el.dataset.lines;
 el.style.fontSize=s+'px';while((el.scrollHeight>s*lh*L+2||el.scrollWidth>el.clientWidth+1)&&s>40){s-=2;el.style.fontSize=s+'px'}}
 document.body.dataset.ready=1});
</script></body></html>`;

// ---------- Reel covers, 1080 x 1920. Words live inside the middle 1080 x 1440 (Instagram grid crop: y 240 to 1680).
const covers = [
  { id: 'cover-0a-meet-ivai', plate: null, log: 'Meet IV-AI', text: 'Meet <em>IV-AI</em>', sub: 'A satellite with true space stories', ivai: { w: 860, x: 110, y: 380, r: -4 } },
  { id: 'cover-0b-trailer', plate: 'plates/tr.jpg', log: 'Starts Sunday', text: '7 days of <em>time</em>', sub: 'A new story every day', ivai: { w: 300, x: 720, y: 330, r: 8 } },
  { id: 'cover-r1-gps', plate: 'plates/r1.jpg', log: 'Log 001', text: 'You time travel <em>every day</em>', ivai: { w: 330, x: 680, y: 360, r: 6 } },
  { id: 'cover-r2-flying-clocks', plate: 'plates/r2.jpg', log: 'Log 002', text: 'They flew <em>clocks</em> round the world', ivai: { w: 300, x: 90, y: 560, r: -8 } },
  { id: 'cover-r3-muons', plate: 'plates/r3.jpg', log: 'Log 003', text: 'These <em>shouldn’t</em> reach the ground', ivai: { w: 300, x: 700, y: 300, r: 10 } },
  { id: 'cover-r4-head-feet', plate: 'plates/r4.jpg', log: 'Log 004', text: 'Your head is <em>older</em> than your feet', ivai: { w: 300, x: 690, y: 520, r: 6 } },
  { id: 'cover-r5-black-hole', plate: 'plates/r5.png', log: 'Log 005', text: '6 hours here = <em>36 min younger</em>', ivai: { w: 250, x: 760, y: 330, r: 14 } },
  { id: 'cover-r6-astronauts', plate: 'plates/r6.jpg', log: 'Log 006', text: 'Astronauts come home <em>younger</em>', ivai: { w: 320, x: 640, y: 380, r: -6 } },
  { id: 'cover-r7-past', plate: 'plates/r7.jpg', log: 'Log 007', text: 'You see <em>the past</em> every night', ivai: { w: 300, x: 700, y: 320, r: 8 } },
];
function coverHTML(c) {
  const bg = c.plate
    ? `<div style="position:absolute;inset:0;background:url(${u('launch/kit-v2/' + c.plate)}) center/cover"></div>`
    : `<div style="position:absolute;inset:0;background:radial-gradient(ellipse at 50% 38%,#1d2a66 0%,${C.night} 55%,${C.abyss} 100%)"></div>
       <div style="position:absolute;inset:0;background-image:radial-gradient(2px 2px at 12% 18%,#fff8 50%,transparent),radial-gradient(1.5px 1.5px at 78% 12%,#fff9 50%,transparent),radial-gradient(2px 2px at 64% 30%,#fff6 50%,transparent),radial-gradient(1.5px 1.5px at 30% 70%,#fff7 50%,transparent),radial-gradient(2px 2px at 88% 62%,#fff8 50%,transparent),radial-gradient(1.5px 1.5px at 8% 52%,#fff6 50%,transparent),radial-gradient(1.5px 1.5px at 46% 9%,#fff8 50%,transparent)"></div>`;
  const shade = `<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,9,21,.55) 0%,rgba(6,9,21,0) 20%,rgba(6,9,21,0) 42%,rgba(6,9,21,.82) 62%,rgba(6,9,21,.94) 100%)"></div>`;
  const i = c.ivai;
  const ivai = `<img src="${IVAI}" style="position:absolute;left:${i.x}px;top:${i.y}px;width:${i.w}px;transform:rotate(${i.r}deg);filter:drop-shadow(0 24px 40px rgba(0,0,0,.65)) drop-shadow(0 0 30px rgba(255,181,71,.25))">`;
  const log = `<div class="pill" style="position:absolute;left:90px;top:290px;font-size:30px;color:${C.night};background:${C.gold};padding:10px 24px 8px;border-radius:40px">${c.log}</div>`;
  const title = `<div class="t fit" data-max="150" data-lh="0.98" data-lines="3" style="position:absolute;left:90px;right:90px;top:${c.sub ? 1150 : 1180}px;line-height:.98">${c.text}</div>`;
  const sub = c.sub ? `<div style="position:absolute;left:92px;right:90px;top:1520px;font:600 44px/1.2 Mukta;color:${C.mist}">${c.sub}</div>` : '';
  const brand = `<div class="pill" style="position:absolute;left:92px;top:${c.sub ? 1600 : 1590}px;font-size:28px;color:${C.mist}">IV-AI Brahmand <span style="color:${C.gold}">·</span> Space, in Hindi</div>`;
  return page(1080, 1920, bg + shade + vignette + ivai + log + title + sub + brand + grain);
}

// ---------- Long-video thumbnails, 1280 x 720 (YouTube Test & Compare: up to 3)
const thumbs = [
  { id: 'thumb-a-is-time-travel-real', plate: 'plates/w-bh.png', pos: '22% 50%', text: 'Is time travel <em>real?</em>', box: [640, 1220], ivai: { w: 300, x: 880, y: 420, r: 10 } },
  { id: 'thumb-b-every-day', plate: 'plates/w-earth.jpg', pos: '50% 62%', text: 'You time travel <em>every day</em>', box: [60, 700], ivai: { w: 470, x: 760, y: 150, r: -6 } },
  { id: 'thumb-c-time-bends', plate: 'plates/tr.jpg', pos: '50% 55%', text: 'Time <em>bends</em>', box: [60, 640], ivai: { w: 470, x: 740, y: 140, r: 6 } },
];
function thumbHTML(t) {
  const [x0, x1] = t.box;
  const side = x0 < 400 ? 'linear-gradient(90deg,rgba(6,9,21,.92) 0%,rgba(6,9,21,.6) 45%,rgba(6,9,21,0) 70%)' : 'linear-gradient(270deg,rgba(6,9,21,.9) 0%,rgba(6,9,21,.55) 45%,rgba(6,9,21,0) 70%)';
  const i = t.ivai;
  return page(1280, 720,
    `<div style="position:absolute;inset:0;background:url(${u('launch/kit-v2/' + t.plate)}) ${t.pos}/cover"></div>
     <div style="position:absolute;inset:0;background:${side}"></div>${vignette}
     <img src="${IVAI}" style="position:absolute;left:${i.x}px;top:${i.y}px;width:${i.w}px;transform:rotate(${i.r}deg);filter:drop-shadow(0 20px 30px rgba(0,0,0,.7)) drop-shadow(0 0 26px rgba(255,181,71,.3))">
     <div class="t fit" data-max="132" data-lh="0.95" data-lines="3" style="position:absolute;left:${x0}px;width:${x1 - x0}px;top:60px;line-height:.95;text-shadow:0 6px 24px rgba(0,0,0,.6)">${t.text}</div>
     <div class="pill" style="position:absolute;left:${x0 + 2}px;bottom:44px;font-size:24px;color:${C.night};background:${C.gold};padding:8px 18px 6px;border-radius:30px">Hindi · told by a satellite</div>${grain}`);
}

// ---------- YouTube banner 2560 x 1440; everything that matters inside the 1546 x 423 safe area (x 507 to 2053, y 508 to 931)
function bannerHTML() {
  return page(2560, 1440,
    `<div style="position:absolute;inset:0;background:url(${u('style-frame/stills/frame-9.4s.png')}) 100% 40%/cover"></div>
     <div style="position:absolute;inset:0;background:linear-gradient(90deg,${C.night} 0%,rgba(11,16,38,.96) 34%,rgba(11,16,38,.82) 52%,rgba(11,16,38,.3) 70%,rgba(11,16,38,0) 85%)"></div>${vignette}
     <img src="${IVAI}" style="position:absolute;left:530px;top:480px;width:520px;transform:rotate(-5deg);filter:drop-shadow(0 24px 40px rgba(0,0,0,.6)) drop-shadow(0 0 40px rgba(255,181,71,.3))">
     <div class="pill" style="position:absolute;left:1060px;top:540px;font-size:44px;color:${C.gold};letter-spacing:.3em">IV-AI</div>
     <img src="${u('brand/logo/wordmark.png')}" style="position:absolute;left:1046px;top:590px;height:190px">
     <div style="position:absolute;left:1062px;top:800px;font:800 46px/1.1 Mukta;color:${C.star}">True space stories, told by a satellite</div>
     <div class="pill" style="position:absolute;left:1062px;top:872px;font-size:26px;color:${C.night};background:${C.gold};padding:8px 20px 6px;border-radius:30px">New story daily · full episode every Saturday</div>${grain}`);
}

// ---------- Profile picture 800 x 800 (shown as a circle), from Ishan's own IV-AI render
function profileHTML(size = 800) {
  return page(size, size,
    `<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,#22306e 0%,${C.night} 60%,${C.abyss} 100%)"></div>
     <div style="position:absolute;inset:${size * 0.03}px;border-radius:50%;border:${size * 0.035}px solid ${C.gold}"></div>
     <img src="${IVAI}" style="position:absolute;left:${-size * 0.08}px;top:${-size * 0.02}px;width:${size * 1.16}px;filter:drop-shadow(0 0 ${size * 0.04}px rgba(255,181,71,.35))">`);
}

// ---------- Highlight cover "Start here" 1080 x 1920 (matches the 3 icon covers already made)
function startHereHTML() {
  return page(1080, 1920,
    `<div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,#1a2457 0%,${C.night} 40%)"></div>
     <div style="position:absolute;left:330px;top:750px;width:420px;height:420px;border-radius:50%;border:16px solid ${C.gold};background:${C.night};overflow:hidden">
       <img src="${IVAI}" style="position:absolute;left:-100px;top:-50px;width:590px"></div>`);
}

// ---------- Instagram profile preview (what a visitor sees on launch Saturday night), 1080 wide
function profilePreviewHTML() {
  const order = ['cover-r7-past', 'cover-r6-astronauts', 'cover-r5-black-hole', 'cover-r4-head-feet', 'cover-r3-muons', 'cover-r2-flying-clocks', 'cover-r1-gps', 'cover-0b-trailer', 'cover-0a-meet-ivai'];
  const tiles = order.map((id) => `<div style="width:358px;height:477px;background:url(${'file://' + path.join(OUT, id + '.jpg')}) center/cover"></div>`).join('');
  const hl = [['1-start-here-v2', 'Start here', 'out'], ['2-time', 'Time', 'hl'], ['3-ask-ivai', 'Ask IV-AI', 'hl'], ['4-sources', 'Sources', 'hl']]
    .map(([f, n, d]) => `<div style="text-align:center;width:150px"><div style="width:130px;height:130px;margin:0 auto;border-radius:50%;border:3px solid #444;background:url(${d === 'out' ? 'file://' + path.join(OUT, 'highlight-' + f + '.jpg') : u('launch/instagram/highlight-covers/' + f + '.png')}) center/cover"></div><div style="font:500 26px Mukta;color:#ddd;margin-top:8px">${n}</div></div>`).join('');
  return page(1080, 2160,
    `<div style="position:absolute;inset:0;background:#000"></div>
     <div style="position:absolute;left:40px;top:40px;font:800 40px Mukta;color:#fff">ivai.brahmand</div>
     <div style="position:absolute;left:40px;top:120px;width:190px;height:190px;border-radius:50%;background:url(${'file://' + path.join(OUT, 'profile-picture-800.png')}) center/cover"></div>
     <div style="position:absolute;left:290px;top:150px;display:flex;gap:70px;font:600 28px/1.2 Mukta;color:#fff;text-align:center"><div><b style="font-size:36px">9</b><br>posts</div><div><b style="font-size:36px">—</b><br>followers</div><div><b style="font-size:36px">—</b><br>following</div></div>
     <div style="position:absolute;left:40px;top:340px;right:40px;font:500 30px/1.38 Mukta;color:#fff"><b>IV-AI Brahmand | Space Hindi</b><br><span style="color:#aaa">Science, Technology &amp; Engineering</span><br>True space stories, told by a satellite 🛰️<br>Space &amp; time in Hindi, as stories. Every fact sourced.<br>New Reel daily · full episode on YouTube every Sat<br><span style="color:#e0f1ff">🔗 youtube.com/@IVAIBrahmand</span></div>
     <div style="position:absolute;left:40px;top:690px;display:flex;gap:18px">${hl}</div>
     <div style="position:absolute;left:0;top:900px;width:1080px;display:grid;grid-template-columns:repeat(3,358px);gap:3px">${tiles}</div>`);
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const b = await chromium.launch();
  const shot = async (name, w, h, html) => {
    const f = path.join(OUT, '_' + name + '.html');
    fs.writeFileSync(f, html);
    const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
    await p.goto('file://' + f);
    await p.waitForFunction(() => document.body.dataset.ready === '1');
    await p.waitForTimeout(300);
    const png = /^(profile|youtube-watermark)/.test(name);
    await p.screenshot(png ? { path: path.join(OUT, name + '.png') } : { path: path.join(OUT, name + '.jpg'), type: 'jpeg', quality: 90 });
    await p.close();
    fs.unlinkSync(f);
    console.log('wrote', name);
  };
  for (const c of covers) await shot(c.id, 1080, 1920, coverHTML(c));
  for (const t of thumbs) await shot(t.id, 1280, 720, thumbHTML(t));
  await shot('youtube-banner-2560x1440', 2560, 1440, bannerHTML());
  await shot('profile-picture-800', 800, 800, profileHTML(800));
  await shot('youtube-watermark-150', 150, 150, profileHTML(150));
  await shot('highlight-1-start-here-v2', 1080, 1920, startHereHTML());
  await shot('instagram-profile-preview', 1080, 2160, profilePreviewHTML());
  await b.close();
})();
