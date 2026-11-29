/* Style 1: Original+ (approved, D-17), with the night-broadcast home (D-33) as changed by D-35. A faithful
   recreation of docs/design/directions/v2/v2.html (style original) and home-v4/home-v4.html, on the same seed. */
const D = require('./data.cjs');
const { esc, ball, ic, tickerItems } = require('./common.cjs');

const style = { n: 1, id: 'original', slug: 'original-plus', name: 'Original+', line: 'The approved style as built now: a sports brand at a tournament. Big blue hero, condensed capitals, ball-yellow scores, pills for controls, square tiles, and the night-broadcast FLEXON home.' };
const fonts = 'https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@700;900&family=Instrument+Sans:wght@400;600;700&display=swap';

const css = String.raw`
.frame{--f-d:'Big Shoulders Display','Arial Narrow',sans-serif;--f-u:'Instrument Sans',system-ui,sans-serif;
  --bg:#FFFFFF;--surface:#F3F4F0;--sunken:#E7E9E3;--text:#111111;--muted:#5A5C57;--line:#D6D8D1;--outline:#80837B;
  --slab:#0F1011;--slab-2:#1C1E20;--slab-line:#34373A;--on-slab-2:#ADB0A9;
  --court:#1F4FD1;--court-deep:#15389C;--kitchen:#2C60E6;--on-court:#DDE6FF;
  --ball:#DDF33B;--on-ball:#111;--live:#D30005;--live-slab:#FF6A60;--ok:#15724A;--warn:#8A4B00;
  font:400 15px/1.45 var(--f-u);color:var(--text);background:var(--bg);font-variant-numeric:tabular-nums lining-nums;-webkit-font-smoothing:antialiased}
.frame :focus-visible{outline:3px solid var(--court);outline-offset:3px}
.ic{width:22px;height:22px}
.d{font-family:var(--f-d);font-weight:900;text-transform:none}
/* top bar */
.tb{height:56px;background:var(--slab);color:#fff;display:flex;align-items:center;gap:10px;padding:0 16px}
.mk{display:flex;align-items:center;gap:8px}
.mk-b{width:26px;height:26px}.mk-b svg{width:100%;height:100%}
.mk-w{font:900 27px/1 var(--f-d);letter-spacing:.02em}.mk-w em{font-style:normal;color:var(--ball)}
.tb-sp{flex:1}
.tb-bell{width:44px;height:44px;display:grid;place-items:center;color:#fff}
.pill{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:48px;padding:0 22px;border-radius:999px;font:600 15px/1 var(--f-u);white-space:nowrap}
.pill--sm{height:40px;padding:0 16px;font-size:14px}
.pill--line{box-shadow:inset 0 0 0 2px currentColor}
.pill--white{background:#fff;color:#111}
.pill--black{background:#111;color:#fff}
.pill--ball{background:var(--ball);color:var(--on-ball)}
.pill--dark{background:var(--slab-2);color:#fff}
.livep{display:inline-flex;align-items:center;gap:7px;height:28px;padding:0 12px;border-radius:999px;background:var(--live);color:#fff;font:700 13px/1 var(--f-u)}
.livep i{width:8px;height:8px;border-radius:50%;background:#fff;opacity:.9}
.lv{display:inline-flex;align-items:center;gap:6px;color:var(--live-slab);font-weight:700}
.lv i{width:7px;height:7px;border-radius:50%;background:currentColor}
/* bottom tab bar */
.tabs{position:absolute;left:0;right:0;bottom:0;height:66px;background:#fff;border-top:1px solid var(--line);display:grid;grid-template-columns:repeat(4,1fr);z-index:5}
.tab{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font:600 12px/1 var(--f-u);color:var(--muted)}
.tab.on{color:var(--text)}
.tab.on::before{content:"";position:absolute;top:-1px;left:50%;width:38px;margin-left:-19px;height:3px;background:var(--text)}
.tab .bd{position:absolute;top:6px;left:calc(50% + 6px);min-width:18px;height:18px;border-radius:9px;background:var(--live);color:#fff;font:700 11px/18px var(--f-u);text-align:center}
.body{position:absolute;inset:56px 0 66px 0;overflow:hidden}
/* ---------- home (night broadcast, D-33 + D-35) ---------- */
.hm{position:absolute;inset:0;background:#06080C;color:#fff;display:flex;flex-direction:column;--gut:12px;--gap:6px}
.hm .tb{background:#000;flex:0 0 56px}
.bug{display:flex;align-items:center;height:24px;padding:0 14px 0 13px;background:var(--ball);color:#111;font:700 14px/1 var(--f-d);letter-spacing:.12em;text-transform:uppercase;white-space:nowrap;clip-path:polygon(7px 0,100% 0,calc(100% - 7px) 100%,0 100%)}
.tiles{flex:1;display:flex;flex-direction:column;gap:var(--gap);padding:8px var(--gut) var(--gap);min-height:0}
.tile{position:relative;overflow:hidden;isolation:isolate;display:flex;color:#fff;background:#070A12;--a:17deg;--x1:16%;--x2:50%;--x3:84%}
.t-img{position:absolute;inset:0;z-index:0}
.t-img img{width:100%;height:100%;object-fit:cover;display:block}
.t-img::after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse 85% 80% at 50% 45%,transparent 55%,rgba(3,5,10,.5) 100%),rgba(3,5,10,.1)}
.rig{position:absolute;inset:0;z-index:1;pointer-events:none;opacity:.86}
.rig .haze{position:absolute;inset:0;background:radial-gradient(ellipse 80% 46% at 50% 6%,rgba(240,244,255,.2),transparent 72%)}
.rig .cones{position:absolute;inset:0;background:conic-gradient(from calc(180deg - var(--a)) at var(--x1) 0,rgba(240,244,255,0) 0deg,rgba(240,244,255,.22) calc(var(--a)*.6),rgba(240,244,255,.3) var(--a),rgba(240,244,255,.22) calc(var(--a)*1.4),rgba(240,244,255,0) calc(var(--a)*2)),conic-gradient(from calc(180deg - var(--a)) at var(--x2) 0,rgba(240,244,255,0) 0deg,rgba(240,244,255,.18) var(--a),rgba(240,244,255,0) calc(var(--a)*2)),conic-gradient(from calc(180deg - var(--a)) at var(--x3) 0,rgba(240,244,255,0) 0deg,rgba(240,244,255,.22) var(--a),rgba(240,244,255,0) calc(var(--a)*2));mix-blend-mode:screen;animation:flick 11s linear infinite}
.rig .bulb{position:absolute;top:4px;width:30px;height:7px;margin-left:-15px;border-radius:2px;background:#FDFEFF;box-shadow:0 0 4px 1px #fff,0 0 18px 6px rgba(240,244,255,.7),0 0 60px 22px rgba(240,244,255,.25)}
@keyframes flick{0%,57%,64%,100%{opacity:1}58.5%{opacity:.72}60%{opacity:.96}61.5%{opacity:.8}}
.plate{position:relative;z-index:2;display:flex;flex-direction:column}
.plate::before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(to bottom,var(--pc) 30%,color-mix(in srgb,var(--pc) 74%,var(--pcs)));clip-path:var(--clip)}
.fx-tag{display:inline-flex;align-items:center;align-self:flex-start;height:20px;padding:1px 7px 0;background:var(--ball);color:#111;font:700 14px/1 var(--f-d);letter-spacing:.14em}
.t-nm{font:900 30px/.84 var(--f-d);text-transform:uppercase;letter-spacing:-.005em}
.t-line{font-size:13px;line-height:1.38;max-width:38ch}
.chip{display:inline-flex;align-items:center;gap:6px;height:26px;padding:0 11px;border-radius:999px;font:700 12.5px/1 var(--f-u);white-space:nowrap;box-shadow:0 1px 3px rgba(0,0,0,.35)}
.chip i{width:7px;height:7px;border-radius:50%;background:currentColor}
.chip--open{background:var(--ball);color:#111}
.t-pill{display:inline-flex;align-items:center;gap:8px;height:48px;padding:0 18px 0 20px;border-radius:999px;background:#fff;color:#111;font:600 15px/1 var(--f-u);white-space:nowrap;box-shadow:0 2px 10px rgba(0,0,0,.4)}
.t-pill .ic{width:18px;height:18px}
.tile--hero{flex:1 1 auto;flex-direction:column;justify-content:flex-end;--cut:14px}
.tile--hero .t-chips{position:absolute;z-index:3;left:12px;top:14px}
.tile--hero .plate{--clip:polygon(0 0,100% var(--cut),100% 100%,0 100%);padding:16px 16px 16px;gap:8px}
.tile--hero .stripe{position:relative;z-index:2;height:calc(var(--cut) + 5px);margin-bottom:calc(var(--cut) * -1 - 5px);background:var(--ball);clip-path:polygon(0 0,100% var(--cut),100% calc(var(--cut) + 5px),0 5px)}
.tile--hero .t-nm{font-size:118px}
.tile--hero .t-line{color:var(--on-court);font-size:14px}
.tile--hero .t-pill{position:absolute;right:14px;top:-30px;z-index:4}
.tile--svc{flex:0 0 116px;flex-direction:row;--cut:16px;--a:25deg;--x1:70%;--x2:91%;--x3:-400%}
.tile--svc .plate{flex:0 0 61%;--clip:polygon(0 0,100% 0,calc(100% - var(--cut)) 100%,0 100%);padding:12px 22px 12px 14px;gap:6px;justify-content:center}
.tile--svc .stripe{position:relative;z-index:2;width:calc(var(--cut) + 5px);margin-left:calc(var(--cut) * -1 - 2px);background:var(--ball);clip-path:polygon(var(--cut) 0,calc(var(--cut) + 5px) 0,5px 100%,0 100%)}
.tile--svc .t-name{display:flex;align-items:center;gap:7px}
.tile--svc .fx-tag{height:18px;font-size:12.5px;padding:1px 6px 0;align-self:center}
.tile--svc .t-nm{font-size:31px;line-height:.9}
.tile--svc .t-pill{position:absolute;right:10px;bottom:10px;z-index:4;height:42px;padding:0 14px 0 16px;font-size:14px}
.tile--svc .t-pill .ic{width:16px;height:16px}
.tick{display:flex;align-items:stretch;height:46px;flex:0 0 46px;background:#000;border-top:2px solid var(--ball);overflow:hidden}
.tick-tag{flex:0 0 auto;display:flex;align-items:center;padding:1px 22px 0 12px;background:var(--ball);color:#111;font:700 15px/1 var(--f-d);letter-spacing:.12em;text-transform:uppercase;white-space:nowrap;clip-path:polygon(0 0,100% 0,calc(100% - 12px) 100%,0 100%)}
.tick-view{flex:1;min-width:0;overflow:hidden;display:flex;align-items:center;-webkit-mask-image:linear-gradient(90deg,transparent,#000 20px,#000 calc(100% - 20px),transparent);mask-image:linear-gradient(90deg,transparent,#000 20px,#000 calc(100% - 20px),transparent)}
.tk-track{display:flex;flex:0 0 auto;animation:crawl 60s linear infinite}
[data-paused] .tk-track{animation-play-state:paused}
@keyframes crawl{to{transform:translateX(-50%)}}
.tk-list{display:flex;flex:0 0 auto}
.tk-list li{display:flex;align-items:center;gap:9px;padding:0 14px;white-space:nowrap;font:600 13px/1 var(--f-u);color:#E6E7E2}
.tk-list li::after{content:"";width:6px;height:6px;border-radius:50%;background:var(--ball);margin-left:16px}
.tk-ev{color:var(--ball);font:700 15px/1 var(--f-d);letter-spacing:.08em;text-transform:uppercase;padding-top:1px}
.tk-live{display:inline-flex;align-items:center;height:20px;padding:0 7px;border-radius:999px;background:var(--live-slab);color:#111;font:700 11px/1 var(--f-u);letter-spacing:.06em}
.tick-pause{flex:0 0 auto;display:flex;align-items:center;gap:8px;min-width:48px;padding:0 12px;border-left:1px solid #2D3036;color:#fff;font:600 13px/1 var(--f-u)}
.tick-pause .ic{width:16px;height:16px}
/* desktop home: PLAY on the left half, three businesses stacked on the right */
.hm--desk{--gut:28px;--gap:10px}
.hm--desk .tb{flex-basis:60px;padding:0 28px}
.hm--desk .tiles{display:grid;grid-template-columns:1.32fr 1fr;grid-template-rows:repeat(3,1fr);padding:14px var(--gut) var(--gap);gap:var(--gap)}
.hm--desk .tile--hero{grid-row:1/4;--x1:20%;--x2:50%;--x3:80%}
.hm--desk .tile--hero .t-nm{font-size:230px}
.hm--desk .tile--hero .plate{padding:20px 32px 28px;gap:10px}
.hm--desk .tile--hero .t-line{font-size:17px}
.hm--desk .tile--hero .t-pill{position:absolute;top:auto;bottom:34px;right:32px}
.hm--desk .tile--hero{--cut:22px}
.hm--desk .tile--svc .plate{flex-basis:52%;padding:18px 30px 18px 26px;gap:10px}
.hm--desk .tile--svc .t-nm{font-size:64px}
.hm--desk .tile--svc .t-name{flex-direction:column;align-items:flex-start;gap:6px}
.hm--desk .tile--svc .fx-tag{align-self:flex-start}
.hm--desk .tile--svc .t-line{font-size:14.5px}
.hm--desk .tile--svc .t-pill{right:20px;bottom:20px}
.hm--desk .tick{margin:0}
.hm--desk .tick-tag{padding-left:28px}
/* ---------- PLAY home ---------- */
.hero{position:relative;background:var(--court-deep);color:#fff;overflow:hidden;padding:18px 16px 0}
.hero-dots{position:absolute;right:-80px;top:20px;width:340px;height:340px;border-radius:50%;background:#1A44B8;opacity:.8}
.hero-meta{position:relative;display:flex;align-items:center;gap:10px;font:700 14px/1.2 var(--f-u);color:var(--on-court)}
.hero-h{position:relative;font:900 108px/.83 var(--f-d);text-transform:uppercase;margin:14px 0 0;letter-spacing:-.01em}
.hero-h span{display:flex;align-items:center;gap:12px}
.hero-ball{width:84px;height:84px;margin-top:6px}
.hero-p{position:relative;margin:14px 0 18px;color:#E7ECFF;font-size:15px;max-width:34ch}
.hero-cta{position:relative;display:flex;gap:10px}
.hcourt{position:relative;margin:18px -16px 0;height:86px}
.hcourt svg{width:100%;height:100%}
.hc-tag{position:absolute;right:14px;bottom:10px;display:flex;align-items:center;gap:7px;font:600 13px/1 var(--f-u);color:#fff}
.hc-tag i{width:9px;height:9px;border-radius:50%;background:var(--ball)}
.band{background:var(--slab);color:#fff;padding:18px 0 16px}
.sh{display:flex;align-items:baseline;justify-content:space-between;padding:0 16px;margin-bottom:12px}
.sh h2{font:900 34px/1 var(--f-d)}
.sh a{font:600 14px/1 var(--f-u);text-decoration:underline;text-underline-offset:4px}
.rail{display:flex;gap:10px;padding:0 16px;overflow:hidden}
.rc{flex:0 0 300px;background:var(--slab-2);border:1px solid var(--slab-line);padding:12px 14px 12px}
.rc-h{display:flex;gap:10px;font:400 13px/1.2 var(--f-u);color:var(--on-slab-2);margin-bottom:10px}
.rc-row{display:grid;grid-template-columns:14px 1fr auto auto;align-items:center;gap:8px;height:30px;font:400 15.5px/1 var(--f-u)}
.srv{display:block;width:11px;height:11px;border-radius:50%;background:var(--ball);box-shadow:inset -2px -2px 0 rgba(0,0,0,.18)}
.gm{font:700 17px/1 var(--f-u);color:#8C8F88;width:20px;text-align:right}
.gm.w{color:#fff}
.pt{display:grid;place-items:center;width:30px;height:26px;background:var(--ball);color:#111;font:700 18px/1 var(--f-u)}
.rc-f{margin-top:8px;font-size:13px;color:var(--on-slab-2)}
/* ---------- tournament ---------- */
.th{background:var(--court-deep);color:#fff;padding:14px 16px 16px;position:relative;overflow:hidden}
.th-back{display:flex;align-items:center;gap:4px;font:600 14px/1 var(--f-u);color:var(--on-court);height:28px}
.th-back .ic{width:18px;height:18px}
.th h1{font:900 58px/.86 var(--f-d);text-transform:uppercase;margin:12px 0 8px}
.th-top{display:flex;align-items:center;justify-content:space-between}
.th-m{font-size:14px;color:#E7ECFF}
.kv{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--line);margin:0 16px;background:#fff}
.kv>div{padding:10px 12px;border-left:1px solid var(--line)}
.kv>div:first-child{border-left:0}
.kv small{display:block;font-size:13px;color:var(--muted)}
.kv b{font:900 30px/1 var(--f-d)}
.kv b em{font:400 13px var(--f-u);font-style:normal;color:var(--muted);margin-left:4px}
.ttabs{display:flex;gap:22px;padding:0 16px;border-bottom:1px solid var(--line);margin-top:4px;overflow:hidden}
.ttab{position:relative;height:46px;display:flex;align-items:center;font:600 15px/1 var(--f-u);color:var(--muted);white-space:nowrap}
.ttab.on{color:var(--text)}
.ttab.on::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:3px;background:var(--text)}
.days{display:flex;gap:8px;padding:14px 16px 0}
.day{width:62px;height:62px;border:1px solid var(--line);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;font:600 12px/1 var(--f-u);color:var(--muted)}
.day b{font:900 26px/1 var(--f-d);color:var(--text)}
.day.on{background:var(--slab);border-color:var(--slab);color:var(--ball)}.day.on b{color:#fff}
.chips{display:flex;gap:8px;padding:12px 16px;overflow:hidden}
.cp{flex:0 0 auto;height:40px;padding:0 16px;border-radius:999px;display:inline-flex;align-items:center;box-shadow:inset 0 0 0 1.5px var(--outline);font:600 14px/1 var(--f-u);white-space:nowrap}
.cp.on{background:var(--slab);color:#fff;box-shadow:none}
.mrow{display:grid;grid-template-columns:70px 1fr auto;gap:10px;align-items:center;padding:10px 16px;border-top:1px solid var(--line)}
.mrow .tm{font:900 22px/1 var(--f-d)}
.mrow .tm em{font:600 11.5px/1 var(--f-u);font-style:normal;color:var(--muted);margin-left:3px}
.mrow .tm small{display:block;font:600 12px/1.2 var(--f-u);color:var(--muted);margin-top:4px}
.mrow .who{font:400 15px/1.3 var(--f-u)}
.mrow .who b{font-weight:700}
.mrow .who small{display:block;font-size:12.5px;color:var(--muted);margin-top:2px}
.mrow .sc{display:flex;flex-direction:column;gap:3px;align-items:flex-end}
.mrow .box{display:grid;place-items:center;min-width:28px;height:24px;padding:0 4px;background:var(--ball);color:#111;font:700 15px/1 var(--f-u)}
.mrow .lv{color:var(--live);font-size:13px}
.mrow.live{background:#F7F9E3}
.mrow .gms{font:600 12px/1 var(--f-u);color:var(--muted)}
.mrow .res{font:600 13px/1.3 var(--f-u);color:var(--muted);text-align:right;max-width:84px}
/* ---------- match ---------- */
.mt{background:var(--slab);color:#fff;padding:14px 16px 18px}
.mt-back{display:flex;align-items:center;gap:4px;font:600 15px/1 var(--f-u);color:#C9CCC5;margin-bottom:12px}
.mt-back .ic{width:18px;height:18px}
.mt-ctx{display:flex;gap:10px;font-size:14px;color:var(--on-slab-2);margin-bottom:10px}
.sb{border:1px solid var(--slab-line)}
.sb-row{display:grid;grid-template-columns:4px 1fr auto;gap:0 14px;align-items:center;padding:12px 12px 12px 14px;min-height:108px}
.sb-row+.sb-row{border-top:1px solid var(--slab-line)}
.sb-bar{align-self:stretch;background:var(--court)}
.sb-row.b .sb-bar{background:#fff}
.sb-nm{font:700 18px/1.2 var(--f-u)}
.sb-gs{display:flex;gap:6px;margin-top:8px}
.sb-g{display:grid;place-items:center;width:24px;height:24px;background:var(--slab-2);color:#8C8F88;font:700 15px/1 var(--f-u)}
.sb-g.w{background:#fff;color:#111}
.sb-pt{display:flex;align-items:center;gap:12px;font:900 88px/.8 var(--f-d);color:var(--ball)}
.sb-srv{display:flex;flex-direction:column;align-items:center;gap:6px}
.sb-srv .b{width:24px;height:24px}
.sb-srv .dots{display:flex;gap:4px}.sb-srv .dots i{width:8px;height:8px;border-radius:50%;background:var(--ball)}
.mt-call{display:flex;align-items:center;justify-content:space-between;margin-top:12px;font-size:14px;color:var(--on-slab-2)}
.mt-call b{font:900 40px/1 var(--f-d);color:#fff;white-space:nowrap;margin-left:12px}
.mt-act{display:flex;gap:10px;margin-top:14px}
.sec{padding:18px 16px}
.sec h2{font:900 32px/1 var(--f-d);margin-bottom:12px}
.watch{position:relative;height:150px;background:var(--court-deep);overflow:hidden}
.watch .yt{position:absolute;left:10px;top:10px;height:28px;padding:0 12px;border-radius:999px;background:#111;color:#fff;display:flex;align-items:center;font:700 13px/1 var(--f-u)}
.watch .playb{position:absolute;left:50%;top:50%;width:64px;height:64px;margin:-32px 0 0 -32px;border-radius:50%;background:#fff;color:#111;display:grid;place-items:center}
.watch svg.court{position:absolute;inset:16px 40px}
.mom{display:flex;align-items:center;gap:3px;height:76px;position:relative}
.mom::before{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:var(--line)}
.mom i{flex:1;position:relative}
.mom i.a{background:var(--court);align-self:flex-start;margin-top:4px}
.mom i.b{background:#111;align-self:flex-end;margin-bottom:4px}
.mom i.P{height:32px}.mom i.s{height:14px}
.mom i.a.s{margin-top:22px}.mom i.b.s{margin-bottom:22px}
.leg{display:flex;gap:14px;font-size:13px;color:var(--muted);margin-top:8px}
.leg i{display:inline-block;width:10px;height:10px;background:var(--court);margin-right:6px}
.leg i.b{background:#111}
.st{display:grid;grid-template-columns:auto 1fr auto;align-items:end;gap:0 12px;padding:12px 0 10px;border-bottom:1px solid var(--line)}
.st b{font:900 30px/1 var(--f-d)}
.st span{text-align:center;font-size:14px;color:var(--muted)}
.st .bars{grid-column:1/-1;display:flex;gap:4px;margin-top:8px}
.st .bars i{height:5px;background:var(--court)}.st .bars i.b{background:#111}
.feed li{display:grid;grid-template-columns:72px 1fr auto;gap:10px;align-items:baseline;padding:10px 0;border-top:1px solid var(--line)}
.feed b{font:900 24px/1 var(--f-d)}
.feed span{font-size:14.5px}.feed span strong{font-weight:600}
.feed small{font-size:13px;color:var(--muted)}
/* desktop match */
.dk{position:absolute;inset:0;display:grid;grid-template-rows:60px 1fr;background:#fff}
.dk .tb{height:60px;padding:0 28px}
.dk-main{display:grid;grid-template-columns:216px 510px 1fr;min-height:0}
.rail-nav{border-right:1px solid var(--line);padding:24px 14px;display:flex;flex-direction:column;gap:6px;position:relative}
.rn{display:flex;align-items:center;gap:12px;height:48px;padding:0 14px;border-radius:999px;font:600 15px/1 var(--f-u);color:var(--muted)}
.rn.on{background:var(--slab);color:#fff}
.rn .bd{margin-left:auto;min-width:20px;height:20px;border-radius:10px;background:var(--live);color:#fff;font:700 11px/20px var(--f-u);text-align:center}
.rail-foot{position:absolute;left:28px;bottom:20px;font-size:13px;color:var(--muted)}
.dk-left{background:var(--slab);color:#fff;padding:24px 32px;overflow:hidden}
.dk-left .sb-row{min-height:122px}
.dk-left .sb-pt{font-size:96px}
.dk-right{padding:28px 32px;display:grid;grid-template-columns:1fr 1fr;gap:12px 36px;align-content:start;overflow:hidden}
.dk-right .sec{padding:0}
.dk-right .sec h2{font-size:30px}
.dk-right .feedsec{grid-column:1/-1}
.dk-left .watch{height:200px;margin-top:20px}
/* ---------- organiser ---------- */
.org .tb .role{font:600 14px/1 var(--f-u);color:#B9BCB5;margin-left:4px;margin-top:6px}
.org .who{display:flex;align-items:center;gap:10px;font:600 14px/1 var(--f-u);color:#C9CCC5}
.av{width:36px;height:36px;border-radius:50%;box-shadow:inset 0 0 0 1.5px #6C7074;display:grid;place-items:center;font:900 16px/1 var(--f-d);color:#fff}
.og-h{padding:10px 16px 8px;display:flex;align-items:baseline;justify-content:space-between;gap:10px}
.og-h h1{font:900 38px/.9 var(--f-d)}
.og-h p{font-size:13.5px;color:var(--muted);text-align:right}
.og-kv{display:grid;grid-template-columns:repeat(4,1fr);border:1px solid var(--line);margin:0 16px}
.og-kv>div{padding:7px 9px;border-left:1px solid var(--line)}
.og-kv>div:first-child{border-left:0}
.og-kv small{display:block;font-size:12px;color:var(--muted)}
.og-kv b{font:900 23px/1.05 var(--f-d);white-space:nowrap}
.og-kv b em{font:400 12px var(--f-u);font-style:normal;color:var(--muted);margin-left:3px}
.og-kv .ok{color:var(--ok)}
.og-sh{display:flex;align-items:baseline;justify-content:space-between;padding:10px 16px 4px}
.og-sh h2{font:900 24px/1 var(--f-d)}
.og-sh span{font-size:13px;color:var(--muted)}
.og-sh .cnt{color:#fff}
.board{display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:0 16px}
.cc{background:var(--slab);color:#fff;padding:9px 10px 0;display:flex;flex-direction:column}
.cc-h{display:flex;justify-content:space-between;align-items:center}
.cc-h b{font:900 25px/1 var(--f-d)}
.cc-h .lv{font-size:13px}
.cc-r{display:grid;grid-template-columns:12px 1fr auto auto;gap:6px;align-items:center;height:25px;font-size:14px}
.cc-r .pt{width:24px;height:22px;font-size:15px}
.cc-r .gm{font-size:14px;width:auto}
.cc-m{font-size:12px;line-height:1.35;color:var(--on-slab-2);margin-top:3px}
.cc-m .over{color:#F0B35A;font-weight:600}
.cc-m .on{display:inline-block;width:7px;height:7px;border-radius:50%;background:#4CC088;margin-right:5px;vertical-align:1px}
.cc-a{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--slab-line);margin:8px -10px 0}
.cc-a span{display:grid;place-items:center;height:38px;font:600 14px/1 var(--f-u)}
.cc-a span+span{border-left:1px solid var(--slab-line)}
.cc--free{background:var(--surface);color:var(--text)}
.cc--free .cc-m{color:var(--muted)}
.free{height:26px;padding:0 10px;border-radius:999px;box-shadow:inset 0 0 0 1.5px var(--outline);display:inline-flex;align-items:center;font:600 12.5px/1 var(--f-u)}
.cc-next{font:900 22px/1 var(--f-d);margin:6px 0 2px}.cc-next small{font:400 12px var(--f-u);color:var(--muted);margin-right:6px}
.cc--free .cc-a{border-top-color:var(--line)}
.cc--free .cc-a span{background:var(--ball);color:#111;grid-column:1/-1;margin:0}
.needs{padding:0 16px}
.nd{display:grid;grid-template-columns:36px 1fr auto;gap:10px;align-items:center;padding:5px 0;border-top:1px solid var(--line)}
.nd:first-child{border-top:0}
.nd .tile-ic{width:36px;height:36px;background:var(--ball);color:#111;display:grid;place-items:center}
.nd b{display:block;font-size:14px}
.nd small{display:block;font-size:12px;color:var(--muted)}
.nd .ic{width:20px;height:20px;color:var(--muted)}
.qa{display:flex;gap:8px;padding:8px 16px 0;overflow:hidden}
.qa .pill{height:44px;padding:0 15px;font-size:14px;box-shadow:inset 0 0 0 1.5px var(--outline);flex:0 0 auto}
.qa .pill .ic{width:18px;height:18px}
.cnt{display:inline-grid;place-items:center;min-width:24px;height:24px;padding:0 7px;border-radius:12px;background:var(--live);color:#fff;font:700 12px/1 var(--f-u);margin-left:8px;vertical-align:4px}
/* ---------- referee ---------- */
.rf{position:absolute;inset:0;background:#000;color:#fff;display:flex;flex-direction:column}
.rf-h{display:flex;align-items:center;gap:10px;padding:8px 12px 8px 8px;border-bottom:1px solid #1E2022}
.rf-x{width:44px;height:44px;display:grid;place-items:center}
.rf-t{flex:1}.rf-t b{display:block;font:700 15px/1.2 var(--f-u)}.rf-t small{font-size:13px;color:var(--on-slab-2)}
.online{display:inline-flex;align-items:center;gap:8px;height:44px;padding:0 16px;border-radius:999px;background:#0E3A27;color:#6FE0A6;font:700 15px/1 var(--f-u)}
.online i{width:8px;height:8px;border-radius:50%;background:currentColor}
.rf-call{text-align:center;padding:8px 0 10px}
.rf-call b{display:block;font:900 84px/.9 var(--f-d)}
.rf-call small{font-size:14px;color:#C9CCC5}
.zones{flex:1;display:flex;flex-direction:column;gap:8px;padding:0 16px}
.zone{flex:1;width:100%;position:relative;background:#2A2D2F;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr;overflow:hidden;text-align:left}
.zone.serving{background:var(--court);box-shadow:inset 0 0 0 4px var(--ball)}
.zone .zl{position:absolute;background:rgba(255,255,255,.38)}
.zone .zl.v{left:50%;top:0;bottom:0;width:2px}.zone .zl.h{left:0;right:0;height:2px}
.zone.top .zl.v{bottom:30%}.zone.top .zl.h{bottom:30%}
.zone.bot .zl.v{top:30%}.zone.bot .zl.h{top:30%}
.z-who{position:absolute;left:18px;font:700 17px/1.2 var(--f-u)}
.zone.top .z-who{top:28%}.zone.bot .z-who{top:46%}
.z-who small{display:block;font:600 13.5px/1.3 var(--f-u);color:#E3E9FF;margin-top:6px}
.zone.bot .z-who small{color:#C9CCC5}
.z-who .sd{display:flex;gap:6px;margin-top:8px}.z-who .sd i{width:12px;height:12px;border-radius:50%;background:var(--ball)}.zone.bot .z-who .sd i{background:none;box-shadow:inset 0 0 0 2px #C9CCC5}
.z-pt{position:absolute;right:13%;font:900 132px/.8 var(--f-d)}
.zone.top .z-pt{top:22%}.zone.bot .z-pt{top:44%}
.z-hint{position:absolute;right:14px;font:600 13px/1 var(--f-u);color:#E3E9FF}
.zone.top .z-hint{top:12px}.zone.bot .z-hint{bottom:12px;color:#C9CCC5}
.rf-hint{text-align:center;font-size:14px;color:#C9CCC5;padding:8px 0}
.rf-act{display:grid;grid-template-columns:1fr 128px;gap:10px;padding:0 16px 16px}
.rf-act .pill{height:60px;background:#1C1E20;color:#fff;font-size:14.5px;padding:0 16px;white-space:normal;line-height:1.2;text-align:left;justify-content:flex-start}
.rf-act .pill .ic{width:20px;height:20px}
`;

const B = Object.fromEntries(D.businesses.map((b) => [b.key, b]));
const rig = (n) => `<div class="rig"><div class="haze"></div><div class="cones"></div>${n.map((x) => `<span class="bulb" style="left:${x}"></span>`).join('')}</div>`;
const pillAr = (t) => `<span class="t-pill">${esc(t)} ${ic('arrow')}</span>`;
const ticker = () => `<div class="tick" data-ticker><span class="tick-tag">FLEXON PLAY</span><div class="tick-view" data-peek><div class="tk-track">${tickerItems(D.ticker, (x) =>
  `<li>${x.kind === 'live' ? `<span class="tk-live">Live</span>` : x.title ? `<span class="tk-ev">${esc(x.title)}</span>` : ''}<span>${esc(x.detail)}</span></li>`)}</div></div><button class="tick-pause" data-pause aria-pressed="false" aria-label="Pause the ticker">${ic('pause')}</button></div>`;

function homeTiles(desk) {
  const p = B.play;
  const svc = (b) => `<a class="tile tile--svc" style="--pc:${b.pc};--pcs:${b.pcs}" href="#${b.key}" aria-label="${esc(b.title)}: enquire">
<div class="t-img"><img src="photos/${b.key}-night.webp" alt=""></div>${rig(['70%', '91%'])}
<div class="plate" data-bg="${b.pc}"><div class="t-name"><span class="fx-tag">FLEXON</span><span class="t-nm">${b.name}</span></div><p class="t-line">${esc(b.line)}</p></div><div class="stripe"></div>
${pillAr(b.action)}</a>`;
  return `<div class="tiles">
<a class="tile tile--hero" style="--pc:${p.pc};--pcs:${p.pcs}" href="#play" aria-label="Enter FLEXON PLAY">
<div class="t-img"><img src="photos/play-night.webp" alt="" style="object-position:50% 30%"></div>${rig(desk ? ['20%', '50%', '80%'] : ['16%', '50%', '84%'])}
<div class="t-chips"><span class="chip chip--open"><i></i>${p.chip}</span></div>
<div class="stripe"></div>
<div class="plate" data-bg="${p.pc}">${pillAr(p.action)}<span class="fx-tag">FLEXON</span><span class="t-nm">${p.name}</span><p class="t-line">${esc(p.line)}</p></div>
</a>
${['builds', 'events', 'venues'].map((k) => svc(B[k])).join('')}
</div>`;
}
const bar = () => `<header class="tb"><span class="mk"><span class="mk-b">${ball()}</span><span class="mk-w">FLEXON</span></span><span class="bug">The sports ecosystem</span></header>`;
const home = () => `<div class="hm">${bar()}${homeTiles(false)}${ticker()}</div>`;
const homeDesk = () => `<div class="hm hm--desk">${bar()}${homeTiles(true)}${ticker()}</div>`;

const playBar = () => `<header class="tb"><span class="mk"><span class="mk-b">${ball()}</span><span class="mk-w">FLEXON <em>PLAY</em></span></span><span class="tb-sp"></span><span class="tb-bell" aria-label="Alerts">${ic('bell')}</span><span class="pill pill--sm pill--line" style="color:#fff;height:44px">Log in</span></header>`;
const tabs = (on, badge = true) => `<nav class="tabs" aria-label="FLEXON PLAY">${[['home', 'Home'], ['matches', 'Matches'], ['trophy', 'Tournaments'], ['users', 'Players']].map(([i, l]) => `<span class="tab${l === on ? ' on' : ''}">${ic(i)}${l}${badge && l === 'Matches' ? '<span class="bd">3</span>' : ''}</span>`).join('')}</nav>`;
const courtPersp = () => `<svg viewBox="0 0 390 86" preserveAspectRatio="none" aria-hidden="true"><rect width="390" height="86" fill="#1F4FD1"/><polygon points="120,6 270,6 300,86 90,86" fill="#2C60E6"/><g fill="none" stroke="#fff" stroke-width="2"><path d="M0 6h390M0 40h108M282 40h108M120 6 90 86M270 6l30 80"/></g><path d="M195 0v86" stroke="#111" stroke-width="4"/><circle cx="44" cy="22" r="9" fill="#DDF33B"/></svg>`;

function railCard(m) {
  const row = (s, side) => `<div class="rc-row"><span>${m.serving === s ? '<i class="srv"></i>' : ''}</span><span>${esc(side.short)}</span>${m.games.map((g) => `<span class="gm${g[s] > g[1 - s] ? ' w' : ''}">${g[s]}</span>`).join('') || '<span></span>'}<span class="pt">${m.pts[s]}</span></div>`;
  return `<article class="rc"><div class="rc-h"><span class="lv"><i></i>Live</span><span>Court ${m.court}</span><span>${esc(m.cat)}</span></div>${row(0, m.a)}${row(1, m.b)}<p class="rc-f">${esc(m.status)}</p></article>`;
}
const play = () => `${playBar()}<div class="body" data-scroll>
<section class="hero"><div class="hero-dots"></div><div class="hero-meta"><span class="livep"><i></i>Live</span>${D.kolkata.day} · ${esc(D.kolkata.venue)}</div>
<h1 class="hero-h"><span>Kolkata</span><span>Open <span class="hero-ball">${ball()}</span></span></h1>
<p class="hero-p">Follow every rally from ${esc(D.kolkata.venue)}. Scores update the moment the referee taps.</p>
<div class="hero-cta"><span class="pill pill--white">Live matches</span><span class="pill pill--line">Tournament page</span></div>
<div class="hcourt">${courtPersp()}<span class="hc-tag"><i></i>Court 1, live</span></div></section>
<section class="band"><div class="sh"><h2>On court now</h2><a>All matches</a></div><div class="rail" data-peek>${D.live.map(railCard).join('')}</div></section>
</div>${tabs('Home')}`;

function mrow(r) {
  const st = r.s === 'live' ? `<div class="sc"><span class="lv"><i></i>Live</span><span class="box">${r.score}</span>${r.games ? `<small class="gms">Games ${r.games}</small>` : ''}</div>` : r.s === 'done' ? `<div class="res">${r.score}</div>` : `<div class="res">Court ${r.c}</div>`;
  const who = r.s === 'done' ? `<b>${esc(r.a)}</b> beat ${esc(r.b)}` : `${esc(r.a)} <span style="color:var(--muted)">v</span> ${esc(r.b)}`;
  return `<div class="mrow${r.s === 'live' ? ' live' : ''}"><span class="tm">${r.t.replace(/ (AM|PM)/, '')}<em>${r.t.slice(-2)}</em><small>Court ${r.c}</small></span><span class="who">${who}<small>${esc(r.cat)}, ${esc(r.round)}</small></span>${st}</div>`;
}
const tournament = () => `${playBar()}<div class="body" data-scroll style="background:var(--bg)">
<section class="th"><div class="th-top"><span class="th-back">${ic('left')}Tournaments</span><span class="livep"><i></i>Live · ${D.kolkata.day}</span></div><h1>Kolkata Open 2026</h1><p class="th-m">${D.kolkata.dates} · ${esc(D.kolkata.venue)} · ${D.kolkata.courts} courts</p></section>
<div class="ttabs" role="tablist" data-peek><span class="ttab">Overview</span><span class="ttab on">Schedule</span><span class="ttab">Results</span><span class="ttab">Standings</span><span class="ttab">Bracket</span></div>
<div class="days">${D.kolkata.days.map((d) => `<span class="day${d.today ? ' on' : ''}">${d.d}<b>${d.n}</b></span>`).join('')}</div>
<div class="chips" data-peek><span class="cp on">All</span>${D.kolkata.categories.map((c) => `<span class="cp">${esc(c)}</span>`).join('')}</div>
<div>${D.schedule.slice(2, 10).map(mrow).join('')}</div>
</div>${tabs('Tournaments')}`;

const m1 = D.live[0];
function scoreboard(m) {
  const row = (s, side) => `<div class="sb-row ${s ? 'b' : 'a'}"><span class="sb-bar"></span><div><div class="sb-nm">${side.players.map(esc).join('<br>')}</div><div class="sb-gs">${m.games.map((g) => `<span class="sb-g${g[s] > g[1 - s] ? ' w' : ''}">${g[s]}</span>`).join('')}</div></div><div class="sb-pt">${m.serving === s ? `<span class="sb-srv"><span class="b">${ball()}</span><span class="dots"><i></i><i></i></span></span>` : ''}${m.pts[s]}</div></div>`;
  return `<div class="sb">${row(0, m.a)}${row(1, m.b)}</div>`;
}
const momentum = () => `<div class="mom" aria-label="Last 24 rallies">${D.m101.momentum.map((x) => `<i class="${x[0] === '0' ? 'a' : 'b'} ${x[1]}"></i>`).join('')}</div><p class="leg"><span><i></i>Sen / Mehta</span><span><i class="b"></i>Rao / Nair</span></p>`;
const stats = () => D.m101.stats.map((s) => `<div class="st"><b>${s.a}</b><span>${s.label}</span><b>${s.b}</b><div class="bars"><i style="flex:${s.a}"></i><i class="b" style="flex:${s.b}"></i></div></div>`).join('');
const feed = (n) => `<ul class="feed">${D.m101.feed.slice(0, n).map((f) => `<li><b>${f.call}</b><span>Rally to <strong>${f.w ? 'Rao / Nair' : 'Sen / Mehta'}</strong>. ${f.what}</span><small>${f.t}</small></li>`).join('')}</ul>`;
const watchCourt = () => `<svg class="court" viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true"><rect width="300" height="120" fill="#1F4FD1"/><rect x="105" width="90" height="120" fill="#2C60E6"/><g fill="none" stroke="#fff" stroke-width="2"><rect x="1" y="1" width="298" height="118"/><path d="M105 0v120M195 0v120M0 60h105M195 60h105"/></g><path d="M150 0v120" stroke="#111" stroke-width="4"/></svg>`;
const matchTop = () => `<span class="mt-back">${ic('left')}Kolkata Open 2026</span><div class="mt-ctx"><span class="lv"><i></i>Live</span><span>Court 1</span><span>${esc(m1.cat)}, ${esc(m1.round)}</span></div>${scoreboard(m1)}<div class="mt-call"><span>${esc(m1.status)}</span><b>${m1.call}</b></div><div class="mt-act"><span class="pill pill--dark">${ic('bell')}Follow</span><span class="pill pill--dark">Kolkata Open 2026</span></div>`;
const match = () => `${playBar()}<div class="body" data-scroll style="background:#fff"><section class="mt">${matchTop()}</section><section class="sec"><h2>Watch</h2><div class="watch">${watchCourt()}<span class="yt">Court 1 live on YouTube</span><span class="playb">${ic('play')}</span></div></section></div>${tabs('Matches')}`;
const matchDesk = () => `<div class="dk">${playBar()}<div class="dk-main"><nav class="rail-nav"><span class="rn">${ic('home')}Home</span><span class="rn on">${ic('matches')}Matches<span class="bd">3</span></span><span class="rn">${ic('trophy')}Tournaments</span><span class="rn">${ic('users')}Players</span><p class="rail-foot">Kolkata Open 2026<br>${esc(D.kolkata.venue)}</p></nav>
<section class="dk-left">${matchTop()}<div class="watch">${watchCourt()}<span class="yt">Court 1 live on YouTube</span><span class="playb">${ic('play')}</span></div></section>
<section class="dk-right"><div class="sec"><div class="og-sh" style="padding:0 0 10px"><h2 style="margin:0">Momentum</h2><span>Last 24 rallies</span></div>${momentum()}</div><div class="sec"><div class="og-sh" style="padding:0 0 4px"><h2 style="margin:0">Stats</h2><span>Sen / Mehta v Rao / Nair</span></div>${stats()}</div>
<div class="sec feedsec"><div class="og-sh" style="padding:8px 0 6px"><h2 style="margin:0">Rally feed</h2><span>Newest first</span></div>${feed(7)}</div></section></div></div>`;

function court(m) {
  const row = (s, side) => `<div class="cc-r"><span>${m.serving === s ? '<i class="srv"></i>' : ''}</span><span>${esc(side.short)}</span>${m.games.length ? `<span class="gm${m.games[0][s] > m.games[0][1 - s] ? ' w' : ''}">${m.games[0][s]}</span>` : '<span></span>'}<span class="pt">${m.pts[s]}</span></div>`;
  const over = m.minutes > m.planned;
  return `<article class="cc"><div class="cc-h"><b>Court ${m.court}</b><span class="lv"><i></i>Live</span></div>${row(0, m.a)}${row(1, m.b)}<p class="cc-m">${esc(m.cat)}, ${esc(m.round)}</p><p class="cc-m"><i class="on"></i>${esc(m.ref)} · <span class="${over ? 'over' : ''}">${over ? `Over by ${m.minutes - m.planned} min` : `${m.minutes} of ${m.planned} min`}</span></p><div class="cc-a"><span>Score</span><span>Manage</span></div></article>`;
}
const orgBar = () => `<header class="tb"><span class="mk"><span class="mk-b">${ball()}</span><span class="mk-w">FLEXON</span><span class="role">Organiser</span></span><span class="tb-sp"></span><span class="who">${esc(D.organiser.name)}<span class="av">${D.organiser.initials}</span></span></header>`;
const c4 = D.court4;
const organiser = () => `<div class="org">${orgBar()}<div class="body" data-scroll>
<div class="og-h"><h1>Today</h1><p>${esc(D.kolkata.name)}, ${D.kolkata.day}<br>Courts: 3 live, 1 free</p></div>
<div class="og-kv"><div><small>Played</small><b>${D.kolkata.played}<em>of ${D.kolkata.total}</em></b></div><div><small>On court</small><b>${D.kolkata.onCourt}<em>of 4</em></b></div><div><small>Next start</small><b>12:30<em>PM</em></b></div><div><small>Schedule</small><b class="ok">On time</b></div></div>
<div style="height:8px"></div>
<div class="board">${D.live.map(court).join('')}<article class="cc cc--free"><div class="cc-h"><b>Court 4</b><span class="free">Free</span></div><p class="cc-next"><small>Next</small>${c4.next.time}</p><p class="cc-m" style="color:var(--text);font-size:13px">${c4.next.a} v ${c4.next.b}</p><p class="cc-m">${esc(c4.next.cat)}, ${c4.next.round}<br>Referee ${c4.ref}</p><div class="cc-a"><span>Start on Court 4</span></div></article></div>
<div class="og-sh"><h2>Needs you<span class="cnt">${D.needs.length}</span></h2></div>
<div class="needs">${D.needs.map((n) => `<div class="nd"><span class="tile-ic">${ic('ticket')}</span><span><b>${esc(n.title)}: entry to review</b><small>${esc(n.meta)}</small></span>${ic('right')}</div>`).join('')}</div>
<div class="qa" data-peek><span class="pill">${ic('checkin')}Check-in</span><span class="pill">${ic('refund')}Refunds 1</span><span class="pill">${ic('board')}Venue board</span><span class="pill">${ic('log')}Activity log</span></div>
</div><nav class="tabs" aria-label="Organiser">${[['clock', 'Today'], ['cal', 'Tournaments'], ['ticket', 'Entries'], ['gear', 'Setup']].map(([i, l]) => `<span class="tab${l === 'Today' ? ' on' : ''}">${ic(i)}${l}${l === 'Entries' ? '<span class="bd">2</span>' : ''}</span>`).join('')}</nav></div>`;

const referee = () => `<div class="rf"><header class="rf-h"><span class="rf-x" aria-label="Close">${ic('plus', 'ic" style="transform:rotate(45deg)')}</span><span class="rf-t"><b>Court 1: ${esc(m1.cat)}</b><small>${m1.round}, earlier games 11–5</small></span><span class="online"><i></i>Online</span></header>
<div class="rf-call"><b>${m1.call}</b><small>Score call, game 2</small></div>
<div class="zones"><button class="zone top serving" aria-label="Rally to Sen / Mehta"><i class="zl v"></i><i class="zl h"></i><span class="z-hint">Tap if they won the rally</span><span class="z-who">Aarav Sen<br>Kabir Mehta<small>Serving, second server</small><span class="sd"><i></i><i></i></span></span><span class="z-pt">6</span></button>
<button class="zone bot" aria-label="Rally to Rao / Nair"><i class="zl v"></i><i class="zl h"></i><span class="z-who">Vikram Rao<br>Arjun Nair<small>Receiving</small><span class="sd"><i></i><i></i></span></span><span class="z-pt">6</span><span class="z-hint">Tap if they won the rally</span></button></div>
<p class="rf-hint">Tap the side that won the rally</p>
<div class="rf-act"><span class="pill">${ic('undo')}Undo: rally to Rao / Nair at 6–6–1</span><span class="pill">${ic('timer')}Time-out</span></div></div>`;

module.exports = {
  style, fonts, css, chromeBg: '#E9EAE6', chromeText: '#111',
  screens: { home, play, tournament, match, organiser, referee, 'home-desktop': homeDesk, 'match-desktop': matchDesk },
};
