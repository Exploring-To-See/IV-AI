/* Style 3: Club. A calm, premium members'-club feel: white space, day photography, soft cards, one accent
   (FLEXON court blue), one family (Manrope). Booking-platform clarity: price, places and dates read first. */
const D = require('./data.cjs');
const { esc, ball, ic, tickerItems } = require('./common.cjs');

const style = { n: 3, id: 'club', slug: 'club', name: 'Club', line: 'A calm, premium club: lots of white, day photography, soft cards and one accent, the FLEXON court blue. Booking-platform clarity, where price, places and dates read first.' };
const fonts = 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap';

const css = String.raw`
.frame{--f:'Manrope',system-ui,sans-serif;
  --bg:#FFFFFF;--soft:#F4F6F8;--soft-2:#EAEEF2;--line:#E3E7EC;--text:#14181D;--muted:#596370;--faint:#8A939E;
  --accent:#1F4FD1;--accent-soft:#E9EFFD;--accent-ink:#1A43B3;--live:#C8202A;--ok:#147A4E;--warn:#8F4E00;--ball:#DDF33B;
  --r-l:20px;--r-m:14px;--r-s:10px;
  --sh:0 1px 2px rgba(20,24,29,.05),0 8px 24px rgba(20,24,29,.07);
  font:500 14.5px/1.5 var(--f);color:var(--text);background:var(--bg);font-variant-numeric:tabular-nums lining-nums;-webkit-font-smoothing:antialiased}
.frame :focus-visible{outline:2px solid var(--accent);outline-offset:3px}
.ic{width:20px;height:20px}
.hd{height:60px;display:flex;align-items:center;gap:10px;padding:0 18px;background:#fff}
.mk{display:flex;align-items:center;gap:9px}
.mk-b{width:26px;height:26px}.mk-b svg{width:100%;height:100%}
.mk-w{font:800 19px/1 var(--f);letter-spacing:.06em}
.mk-s{font:500 13px/1.2 var(--f);color:var(--muted);padding-left:10px;margin-left:2px;border-left:1px solid var(--line)}
.sp{flex:1}
.ib{width:44px;height:44px;display:grid;place-items:center;border-radius:50%;color:var(--text)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:48px;padding:0 20px;border-radius:999px;font:700 15px/1 var(--f);white-space:nowrap}
.btn--acc{background:var(--accent);color:#fff}
.btn--line{box-shadow:inset 0 0 0 1.5px var(--line);color:var(--text);background:#fff}
.btn--soft{background:var(--soft);color:var(--text)}
.btn--sm{height:44px;padding:0 16px;font-size:14px}
.btn .ic{width:18px;height:18px}
.chip{display:inline-flex;align-items:center;gap:6px;height:28px;padding:0 11px;border-radius:999px;font:700 12.5px/1 var(--f);white-space:nowrap}
.chip--acc{background:var(--accent-soft);color:var(--accent-ink)}
.chip--live{background:#FCEBEC;color:var(--live)}
.chip--live i,.dot{width:7px;height:7px;border-radius:50%;background:var(--live);display:inline-block}
.chip--soft{background:var(--soft);color:var(--text)}
.chip--ok{background:#E6F4EC;color:var(--ok)}
.nav{position:absolute;left:0;right:0;bottom:0;height:70px;background:rgba(255,255,255,.96);border-top:1px solid var(--line);display:grid;grid-template-columns:repeat(4,1fr);z-index:5}
.nv{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font:600 12px/1 var(--f);color:var(--muted)}
.nv.on{color:var(--accent)}
.nv .bd{position:absolute;top:8px;left:calc(50% + 6px);min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:var(--live);color:#fff;font:700 11px/18px var(--f);text-align:center}
.body{position:absolute;inset:60px 0 70px 0;overflow:hidden}
h1,h2,h3{letter-spacing:-.02em}
.sec-h{display:flex;align-items:baseline;justify-content:space-between;padding:0 18px;margin:20px 0 10px}
.sec-h h2{font:800 19px/1.2 var(--f)}
.sec-h a{font:700 13.5px/1 var(--f);color:var(--accent)}
.card{background:#fff;border-radius:var(--r-l);box-shadow:var(--sh)}
/* ticker: a quiet line at the foot */
.tk{display:flex;align-items:center;gap:10px;height:46px;margin:0 12px 10px;padding:0 4px 0 14px;background:var(--soft);border-radius:999px;overflow:hidden}
.tk-l{display:flex;align-items:center;gap:7px;font:800 12.5px/1 var(--f);color:var(--accent-ink);white-space:nowrap}
.tk-v{flex:1;min-width:0;overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 14px,#000 calc(100% - 14px),transparent);mask-image:linear-gradient(90deg,transparent,#000 14px,#000 calc(100% - 14px),transparent)}
.tk-track{display:flex;width:max-content;animation:crawl 80s linear infinite}
[data-paused] .tk-track{animation-play-state:paused}
@keyframes crawl{to{transform:translateX(-50%)}}
.tk-list{display:flex;flex:0 0 auto}
.tk-list li{display:flex;align-items:center;gap:7px;padding:0 14px;white-space:nowrap;font:500 13px/1 var(--f);color:var(--text)}
.tk-list li::after{content:"";width:4px;height:4px;border-radius:50%;background:var(--faint);margin-left:14px}
.tk-list b{font-weight:800}
.tk-p{width:40px;height:40px;border-radius:50%;background:#fff;display:grid;place-items:center;flex:0 0 40px}
.tk-p .ic{width:15px;height:15px}
/* ---------- home ---------- */
.hm{position:absolute;inset:0;display:flex;flex-direction:column;background:#fff}
.hm-in{flex:1;min-height:0;display:flex;flex-direction:column;gap:10px;padding:2px 12px 10px}
.pc{position:relative;flex:1 1 auto;min-height:0;display:flex;flex-direction:column;border-radius:var(--r-l);overflow:hidden;background:#fff;box-shadow:var(--sh)}
.pc-img{position:relative;flex:1;min-height:0}
.pc-img img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.pc-img .chip{position:absolute;left:12px;top:12px;background:#fff;color:var(--text);box-shadow:0 1px 3px rgba(0,0,0,.12)}
.pc-img .chip i{width:7px;height:7px;border-radius:50%;background:var(--ok)}
.pc-b{padding:14px 16px 16px;display:grid;grid-template-columns:1fr auto;align-items:end;gap:6px 14px}
.pc-b h1{font:800 27px/1.05 var(--f)}
.pc-b h1 span{color:var(--muted);font-weight:600}
.pc-b p{grid-column:1/-1;color:var(--muted);font-size:14px;line-height:1.45}
.list{border-radius:var(--r-l);background:#fff;box-shadow:var(--sh);overflow:hidden}
.li{display:grid;grid-template-columns:64px 1fr auto;align-items:center;gap:12px;padding:10px 12px;border-top:1px solid var(--line)}
.li:first-child{border-top:0}
.li-ph{position:relative;width:64px;height:64px;border-radius:var(--r-m);overflow:hidden}
.li-ph img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.li h3{font:800 16px/1.2 var(--f)}
.li h3 span{color:var(--muted);font-weight:600}
.li p{font-size:12.5px;line-height:1.35;color:var(--muted);margin-top:2px}
.hm--d .hd{height:72px;padding:0 40px}
.hm--d .hm-in{display:grid;grid-template-columns:1.25fr 1fr;gap:20px;padding:4px 40px 16px}
.hm--d .pc-b{padding:22px 26px 24px}
.hm--d .pc-b h1{font-size:40px}
.hm--d .pc-b p{font-size:16px;max-width:52ch}
.hm--d .list{display:flex;flex-direction:column}
.hm--d .li{flex:1;grid-template-columns:240px 1fr auto;gap:24px;padding:14px 20px 14px 14px;align-items:center}
.hm--d .li-ph{width:240px;height:100%;min-height:160px;align-self:stretch}
.hm--d .li h3{font-size:26px}
.hm--d .li p{font-size:15px;max-width:30ch;margin-top:8px}
.hm--d .tk{margin:0 40px 16px}
/* ---------- PLAY home ---------- */
.search{display:flex;align-items:center;gap:10px;height:48px;margin:6px 18px 0;padding:0 16px;border-radius:999px;background:var(--soft);color:var(--muted);font-size:14.5px}
.rail{display:flex;gap:12px;padding:2px 18px 14px;overflow:hidden}
.lc{flex:0 0 268px;padding:14px;border-radius:var(--r-l);background:#fff;box-shadow:var(--sh)}
.lc-h{display:flex;justify-content:space-between;align-items:center;font-size:12.5px;color:var(--muted);margin-bottom:10px}
.lr{display:grid;grid-template-columns:1fr auto auto;align-items:center;gap:10px;height:30px;font:600 15px/1 var(--f)}
.lr .g{font:500 14px/1 var(--f);color:var(--muted);width:18px;text-align:right}
.lr .g.w{color:var(--text);font-weight:800}
.lr .p{font:800 20px/1 var(--f);width:28px;text-align:right}
.lr .s{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--accent);margin-left:6px;vertical-align:2px}
.lc-f{font-size:12.5px;color:var(--muted);margin-top:8px}
.feat{margin:0 18px;border-radius:var(--r-l);overflow:hidden;background:#fff;box-shadow:var(--sh)}
.feat-img{position:relative;height:132px}
.feat-img img{width:100%;height:100%;object-fit:cover;object-position:50% 70%}
.feat-img .chip{position:absolute;left:12px;top:12px;background:#fff}
.feat-b{padding:14px 16px 16px}
.feat-b h3{font:800 19px/1.2 var(--f)}
.feat-b .meta{display:flex;gap:14px;margin-top:6px;font-size:13px;color:var(--muted)}
.feat-b .meta span{display:flex;align-items:center;gap:5px}
.feat-b .meta .ic{width:15px;height:15px}
.bar{height:6px;border-radius:3px;background:var(--soft-2);margin:12px 0 6px;overflow:hidden}
.bar i{display:block;height:100%;background:var(--accent);border-radius:3px}
.feat-row{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:12px}
.price{font:800 20px/1 var(--f)}
.price small{font:600 13px var(--f);color:var(--muted)}
.tl{margin:0 18px;display:grid;gap:8px}
.tli{display:grid;grid-template-columns:52px 1fr auto;gap:12px;align-items:center;padding:10px 12px;border-radius:var(--r-m);background:var(--soft)}
.stamp{width:52px;height:52px;border-radius:var(--r-s);background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;font:700 11px/1 var(--f);color:var(--muted)}
.stamp b{font:800 19px/1 var(--f);color:var(--text);margin-bottom:2px}
.tli h4{font:800 15px/1.25 var(--f)}
.tli p{font-size:12.5px;color:var(--muted)}
/* ---------- tournament ---------- */
.th{position:relative;height:150px;margin:0 12px;border-radius:var(--r-l);overflow:hidden}
.th img{width:100%;height:100%;object-fit:cover;object-position:50% 40%}
.th .back{position:absolute;left:10px;top:10px;width:40px;height:40px;border-radius:50%;background:#fff;display:grid;place-items:center}
.th .chip{position:absolute;right:10px;top:16px;background:#fff}
.ti{padding:14px 18px 0}
.ti h1{font:800 25px/1.15 var(--f)}
.ti .meta{display:flex;flex-wrap:wrap;gap:4px 14px;margin-top:6px;font-size:13px;color:var(--muted)}
.ti .meta span{display:flex;align-items:center;gap:5px}
.ti .meta .ic{width:15px;height:15px}
.segs{display:flex;gap:4px;margin:14px 18px 0;padding:4px;border-radius:999px;background:var(--soft);overflow:hidden}
.segs span{flex:0 0 auto;height:38px;padding:0 15px;display:flex;align-items:center;border-radius:999px;font:700 13.5px/1 var(--f);color:var(--muted)}
.segs span.on{background:#fff;color:var(--text);box-shadow:0 1px 3px rgba(20,24,29,.1)}
.days{display:flex;gap:8px;padding:14px 18px 0}
.day{flex:1;height:56px;border-radius:var(--r-m);box-shadow:inset 0 0 0 1px var(--line);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;font:600 11.5px/1 var(--f);color:var(--muted)}
.day b{font:800 17px/1 var(--f);color:var(--text)}
.day.on{background:var(--accent);box-shadow:none;color:#DDE6FF}.day.on b{color:#fff}
.cps{display:flex;gap:8px;padding:12px 18px 4px;overflow:hidden}
.cp{flex:0 0 auto;height:38px;padding:0 14px;display:flex;align-items:center;border-radius:999px;box-shadow:inset 0 0 0 1px var(--line);font:600 13.5px/1 var(--f);white-space:nowrap}
.cp.on{background:var(--text);color:#fff;box-shadow:none}
.slot{padding:10px 18px 0}
.slot h4{font:700 12.5px/1 var(--f);color:var(--muted);margin-bottom:8px}
.mc{display:grid;grid-template-columns:1fr auto;gap:2px 10px;align-items:center;padding:11px 14px;border-radius:var(--r-m);background:#fff;box-shadow:0 0 0 1px var(--line);margin-bottom:8px}
.mc .who{font:700 14.5px/1.3 var(--f)}
.mc .who span{font-weight:500;color:var(--muted)}
.mc .sub{grid-column:1;font-size:12.5px;color:var(--muted)}
.mc .sc{grid-row:1/3;grid-column:2;text-align:right;font:800 17px/1.1 var(--f)}
.mc .sc small{display:block;font:600 11.5px/1.3 var(--f);color:var(--muted)}
.mc.live{box-shadow:0 0 0 1.5px var(--accent)}
.mc.live .sc{color:var(--accent-ink)}
/* ---------- match ---------- */
.mh{display:flex;align-items:center;gap:10px;padding:4px 18px 0;font-size:13px;color:var(--muted)}
.score{margin:10px 18px 0;padding:16px;border-radius:var(--r-l);background:#fff;box-shadow:var(--sh)}
.score-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;font-size:13px;color:var(--muted)}
.srow{display:grid;grid-template-columns:44px 1fr auto 56px;align-items:center;gap:12px;padding:8px 0}
.srow+.srow{border-top:1px solid var(--line)}
.av{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;font:800 14px/1 var(--f);background:var(--accent-soft);color:var(--accent-ink)}
.srow.b .av{background:var(--soft-2);color:var(--text)}
.srow .nm b{display:block;font:800 16px/1.2 var(--f)}
.srow .nm span{font-size:12.5px;color:var(--muted)}
.srow .nm .srv{display:flex;align-items:center;gap:6px;font:700 12px/1 var(--f);color:var(--accent-ink);margin-top:4px}
.srow .nm .srv i{width:8px;height:8px;border-radius:50%;background:var(--accent)}
.srow .gm{font:500 15px/1 var(--f);color:var(--muted);min-width:20px;text-align:center}
.srow .gm.w{color:var(--text);font-weight:800}
.srow .pt{font:800 44px/1 var(--f);text-align:right;letter-spacing:-.03em}
.srow.a .pt{color:var(--accent)}
.score-f{display:flex;justify-content:space-between;align-items:center;margin-top:10px;padding-top:12px;border-top:1px solid var(--line);font-size:13px;color:var(--muted)}
.score-f b{font:800 18px/1 var(--f);color:var(--text)}
.acts{display:flex;gap:8px;margin:12px 18px 0}
.acts .btn{flex:1}
.watch{position:relative;margin:12px 18px 0;height:118px;border-radius:var(--r-l);overflow:hidden}
.watch img{width:100%;height:100%;object-fit:cover}
.watch::after{content:"";position:absolute;inset:0;background:rgba(10,14,20,.38)}
.watch .pb{position:absolute;z-index:1;left:12px;bottom:12px;display:flex;align-items:center;gap:10px;padding:4px 14px 4px 4px;border-radius:999px;background:#14181D;color:#fff;font:700 14px/1.2 var(--f)}
.watch .pb i{width:40px;height:40px;border-radius:50%;background:#fff;color:var(--text);display:grid;place-items:center;font-style:normal}
.box{margin:12px 18px 0;padding:14px 16px;border-radius:var(--r-l);background:var(--soft)}
.box h3{font:800 15px/1.2 var(--f);margin-bottom:8px}
.cmp{display:grid;grid-template-columns:28px 1fr 28px;align-items:center;gap:10px;padding:6px 0}
.cmp b{font:800 16px/1 var(--f)}
.cmp b:last-child{text-align:right}
.cmp .m span{display:block;text-align:center;font-size:12.5px;color:var(--muted);margin-bottom:5px}
.cmp .bars{display:flex;gap:3px;height:6px}.cmp .bars i{border-radius:3px;background:var(--accent)}.cmp .bars i.b{background:#BCC4CE}
.fl li{display:grid;grid-template-columns:64px 1fr auto;gap:10px;align-items:center;padding:9px 0;border-top:1px solid var(--line);font-size:13.5px}
.fl li:first-child{border-top:0}
.fl b{font:800 15px/1 var(--f)}
.fl small{font-size:12px;color:var(--muted)}
/* desktop match */
.dm{position:absolute;inset:0;display:grid;grid-template-rows:72px 1fr;background:var(--soft)}
.dm .hd{height:72px;padding:0 40px;border-bottom:1px solid var(--line)}
.dm-g{display:grid;grid-template-columns:1fr 1fr 360px;gap:20px;padding:20px 40px;min-height:0}
.dm-c{display:flex;flex-direction:column;gap:16px;min-width:0;overflow:hidden}
.dm .score,.dm .watch,.dm .box,.dm .acts{margin:0}
.dm .box{background:#fff;box-shadow:var(--sh)}
.dm .watch{height:236px}
.dm .srow .pt{font-size:56px}
.dm .score{padding:22px 24px}.dm .srow{padding:12px 0}.dm .srow .pt{font-size:76px}.dm .srow .nm b{font-size:19px}.dm .av{width:52px;height:52px;font-size:16px}.dm .srow{grid-template-columns:52px 1fr auto 76px}
.dm .watch{height:300px}
.dm .box{padding:20px 22px}.dm .box h3{font-size:18px;margin-bottom:12px}.dm .cmp{padding:10px 0}
.dm .fl li{padding:10px 0;font-size:15px}.dm .fl b{font-size:16.5px}
.dm-nav{display:flex;gap:6px;margin-left:28px}
.dm-nav span{height:40px;padding:0 16px;border-radius:999px;display:flex;align-items:center;font:700 14px/1 var(--f);color:var(--muted)}
.dm-nav span.on{background:var(--accent-soft);color:var(--accent-ink)}
/* ---------- organiser ---------- */
.oh{padding:4px 18px 0;display:flex;justify-content:space-between;align-items:flex-end}
.oh h1{font:800 26px/1.1 var(--f)}
.oh p{font-size:13px;color:var(--muted)}
.kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 18px 0}
.kpi{padding:9px 10px;border-radius:var(--r-m);background:var(--soft)}
.kpi small{display:block;font-size:11.5px;color:var(--muted)}
.kpi b{font:800 18px/1.2 var(--f);white-space:nowrap}
.kpi b em{font:600 11.5px var(--f);font-style:normal;color:var(--muted);margin-left:2px}
.kpi .ok{color:var(--ok)}
.courts{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:10px 18px 0}
.ct{padding:11px 12px 10px;border-radius:var(--r-m);background:#fff;box-shadow:0 0 0 1px var(--line);display:flex;flex-direction:column;gap:3px}
.ct-h{display:flex;justify-content:space-between;align-items:center;margin-bottom:3px}
.ct-h b{font:800 15px/1 var(--f)}
.ct-r{display:grid;grid-template-columns:1fr auto;font:600 13.5px/1.6 var(--f)}
.ct-r b{font-weight:800}
.ct-r .s{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--accent);margin-left:5px;vertical-align:1px}
.ct p{font-size:11.5px;line-height:1.35;color:var(--muted)}
.ct p .over{color:var(--warn);font-weight:700}
.ct-free{background:var(--accent-soft);box-shadow:none}
.ct-free .btn{height:44px;margin-top:6px;font-size:13.5px}
.needs{margin:10px 18px 0;border-radius:var(--r-m);background:#fff;box-shadow:0 0 0 1px var(--line);overflow:hidden}
.needs h3{display:flex;justify-content:space-between;align-items:center;padding:10px 14px 6px;font:800 15px/1 var(--f)}
.needs h3 span{font:700 12px/1 var(--f);color:var(--warn);background:#FBF0E1;padding:5px 8px;border-radius:999px}
.nd{display:grid;grid-template-columns:1fr auto;align-items:center;gap:10px;padding:8px 14px;border-top:1px solid var(--line)}
.nd b{display:block;font:700 13.5px/1.3 var(--f)}
.nd small{font-size:12px;color:var(--muted)}
.nd .btn{height:44px;padding:0 14px;font-size:13px}
.qa{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:10px 18px 0}
.q{height:60px;border-radius:var(--r-m);background:var(--soft);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;font:700 11.5px/1 var(--f);position:relative}
.q .n{position:absolute;top:6px;right:8px;min-width:16px;height:16px;border-radius:8px;background:var(--warn);color:#fff;font:700 10.5px/16px var(--f);text-align:center}
/* ---------- referee ---------- */
.rf{position:absolute;inset:0;background:var(--soft);display:flex;flex-direction:column}
.rf-h{display:flex;align-items:center;gap:8px;height:60px;padding:0 12px 0 6px;background:#fff;border-bottom:1px solid var(--line)}
.rf-h .t{flex:1;min-width:0}
.rf-h .t b{display:block;font:800 15px/1.2 var(--f)}
.rf-h .t small{font-size:12.5px;color:var(--muted)}
.rf-call{display:flex;align-items:baseline;justify-content:center;gap:10px;padding:12px 0 8px}
.rf-call b{font:800 44px/1 var(--f);letter-spacing:-.02em}
.rf-call small{font-size:13px;color:var(--muted)}
.rz{flex:1;display:flex;flex-direction:column;gap:10px;padding:0 14px}
.zn{flex:1;width:100%;border-radius:24px;background:#fff;box-shadow:var(--sh);display:grid;grid-template-columns:1fr auto;align-items:center;padding:0 22px;text-align:left;position:relative}
.zn.serving{background:var(--accent);color:#fff}
.zn .who b{display:block;font:800 19px/1.25 var(--f)}
.zn .who span{display:block;font-size:13.5px;margin-top:6px;color:var(--muted)}
.zn.serving .who span{color:#E3EAFF}
.zn .who .sb{display:inline-flex;align-items:center;gap:6px;margin-top:10px;height:28px;padding:0 10px;border-radius:999px;background:#163C9E;font:700 12.5px/1 var(--f);color:#fff}
.zn .who .sb i{width:8px;height:8px;border-radius:50%;background:var(--ball)}
.zn .pts{font:800 128px/1 var(--f);letter-spacing:-.05em}
.zn .hint{position:absolute;left:22px;bottom:16px;font:600 12.5px/1 var(--f);color:var(--muted)}
.zn.serving .hint{color:#E3EAFF}
.rf-f{display:grid;grid-template-columns:1fr 124px;gap:8px;padding:12px 14px 16px}
.rf-f .btn{height:58px;background:#fff;box-shadow:0 0 0 1px var(--line);white-space:normal;line-height:1.25;text-align:left;justify-content:flex-start;font-size:13.5px;border-radius:18px;padding:0 14px}
.rf-f .btn small{display:block;font-weight:600;color:var(--muted);font-size:11.5px}
.onl{display:flex;align-items:center;gap:6px;height:32px;padding:0 11px;border-radius:999px;background:#E6F4EC;color:var(--ok);font:700 12.5px/1 var(--f)}
.onl i{width:7px;height:7px;border-radius:50%;background:currentColor}
`;

const B = Object.fromEntries(D.businesses.map((b) => [b.key, b]));
const head = (kind = 'home') => `<header class="hd"><span class="mk"><span class="mk-b">${ball()}</span><span class="mk-w">FLEXON</span>${kind === 'home' ? '<span class="mk-s">The sports ecosystem</span>' : kind === 'play' ? '<span class="mk-s">PLAY</span>' : '<span class="mk-s">Organiser</span>'}</span><span class="sp"></span>${kind === 'play' ? `<span class="ib" aria-label="Alerts">${ic('bell')}</span><span class="btn btn--line btn--sm">Log in</span>` : kind === 'org' ? `<span class="av" style="width:40px;height:40px">${D.organiser.initials}</span>` : ''}</header>`;
const ticker = () => `<div class="tk" data-ticker><span class="tk-l"><span class="dot"></span>Now at FLEXON PLAY</span><div class="tk-v" data-peek><div class="tk-track">${tickerItems(D.ticker, (x) => `<li>${x.title ? `<b>${esc(x.title)}</b>` : ''}<span>${esc(x.detail)}</span></li>`)}</div></div><button class="tk-p" data-pause aria-pressed="false" aria-label="Pause the ticker">${ic('pause')}</button></div>`;

function homeIn() {
  const p = B.play;
  return `<div class="hm-in"><a class="pc" href="#play"><span class="pc-img"><img src="photos/play.webp" alt="" style="object-position:50% 35%"><span class="chip"><i></i>${p.chip}</span></span>
<span class="pc-b"><h1><span>FLEXON</span> PLAY</h1><span class="btn btn--acc">${p.action}${ic('arrow')}</span><p>${esc(p.line)}</p></span></a>
<div class="list">${['builds', 'events', 'venues'].map((k) => { const b = B[k]; return `<a class="li" href="#${k}"><span class="li-ph"><img src="photos/${k}.webp" alt=""></span><span><h3><span>FLEXON</span> ${b.name.charAt(0) + b.name.slice(1).toLowerCase()}</h3><p>${esc(b.line)}</p></span><span class="btn btn--line btn--sm">${b.action}</span></a>`; }).join('')}</div></div>`;
}
const home = () => `<div class="hm">${head()}${homeIn()}${ticker()}</div>`;
const homeDesk = () => `<div class="hm hm--d">${head()}${homeIn()}${ticker()}</div>`;

const nav = (on, items = [['home', 'Home'], ['matches', 'Matches'], ['trophy', 'Tournaments'], ['users', 'Players']], badge = { Matches: 3 }) =>
  `<nav class="nav">${items.map(([i, l]) => `<span class="nv${l === on ? ' on' : ''}">${ic(i)}${l}${badge[l] ? `<span class="bd">${badge[l]}</span>` : ''}</span>`).join('')}</nav>`;

const lcard = (m) => {
  const row = (s, side) => `<div class="lr"><span>${esc(side.short)}${m.serving === s ? '<i class="s"></i>' : ''}</span>${m.games.length ? `<span class="g${m.games[0][s] > m.games[0][1 - s] ? ' w' : ''}">${m.games[0][s]}</span>` : '<span></span>'}<span class="p">${m.pts[s]}</span></div>`;
  return `<article class="lc"><div class="lc-h"><span>Court ${m.court} · ${esc(m.cat)}</span><span class="chip chip--live"><i></i>Live</span></div>${row(0, m.a)}${row(1, m.b)}<p class="lc-f">${esc(m.round)} · game ${m.gameNo}</p></article>`;
};
const dw = D.diwali;
const play = () => `${head('play')}<div class="body" data-scroll>
<div class="search">${ic('search')}Search tournaments and players</div>
<div class="sec-h"><h2>Live now</h2><a>All 3 matches</a></div>
<div class="rail" data-peek>${D.live.map(lcard).join('')}</div>
<div class="sec-h" style="margin-top:6px"><h2>Entries open</h2><a>All tournaments</a></div>
<article class="feat"><div class="feat-img"><img src="photos/events.webp" alt=""><span class="chip chip--acc">Closes ${dw.closes}</span></div><div class="feat-b"><h3>${dw.name}</h3><div class="meta"><span>${ic('cal')}${dw.dates}</span><span>${ic('pin')}${esc(dw.venue)}</span></div><div class="bar"><i style="width:${(dw.taken / dw.places) * 100}%"></i></div><p style="font-size:12.5px;color:var(--muted)">${dw.taken} of ${dw.places} places taken · ${dw.left} left</p><div class="feat-row"><span class="price">${dw.fee} <small>${dw.unit}</small></span><span class="btn btn--acc">Enter</span></div></div></article>
<div class="sec-h"><h2>Tournaments</h2></div>
<div class="tl"><div class="tli"><span class="stamp"><b>27</b>Nov</span><span><h4>${D.kolkata.name}</h4><p>${D.kolkata.day} · ${D.kolkata.dates}</p></span><span class="chip chip--live"><i></i>Live</span></div></div>
</div>${nav('Home')}`;

const mcard = (r) => `<div class="mc${r.s === 'live' ? ' live' : ''}"><span class="who">${r.s === 'done' ? `${esc(r.a)} <span>beat</span> ${esc(r.b)}` : `${esc(r.a)} <span>v</span> ${esc(r.b)}`}</span><span class="sc">${r.s === 'live' ? `${r.score}<small>${r.games ? 'Games ' + r.games : 'To 15'}</small>` : r.s === 'done' ? `<small>${r.score}</small>` : `<small>Court ${r.c}</small>`}</span><span class="sub">${r.s === 'live' ? '<span class="dot" style="margin-right:6px"></span>Live · ' : ''}Court ${r.c} · ${esc(r.cat)}, ${esc(r.round)}</span></div>`;
const groupByTime = (rows) => { const g = []; rows.forEach((r) => { const last = g[g.length - 1]; if (last && last.t === r.t) last.rows.push(r); else g.push({ t: r.t, rows: [r] }); }); return g; };
const tournament = () => `${head('play')}<div class="body" data-scroll>
<div class="th"><img src="photos/play.webp" alt=""><span class="back">${ic('left')}</span><span class="chip chip--live"><i></i>Live · ${D.kolkata.day}</span></div>
<div class="ti"><h1>${D.kolkata.name}</h1><div class="meta"><span>${ic('cal')}${D.kolkata.dates}</span><span>${ic('pin')}${esc(D.kolkata.venue)}</span></div></div>
<div class="segs" data-peek><span>Overview</span><span class="on">Schedule</span><span>Results</span><span>Standings</span><span>Bracket</span></div>
<div class="days">${D.kolkata.days.map((d) => `<span class="day${d.today ? ' on' : ''}">${d.d}<b>${d.n}</b></span>`).join('')}</div>
<div class="cps" data-peek><span class="cp on">All</span>${D.kolkata.categories.map((c) => `<span class="cp">${esc(c)}</span>`).join('')}</div>
${groupByTime(D.schedule.slice(4, 9)).map((g) => `<div class="slot"><h4>${g.t}</h4>${g.rows.map(mcard).join('')}</div>`).join('')}
</div>${nav('Tournaments')}`;

const m1 = D.live[0];
function scoreCard(m) {
  const ini = (side) => side.players.map((p) => p.split(' ')[1][0]).join('');
  const row = (s, side) => `<div class="srow ${s ? 'b' : 'a'}"><span class="av">${ini(side)}</span><span class="nm"><b>${esc(side.short)}</b><span>${side.players.map(esc).join(' and ')}</span>${m.serving === s ? `<span class="srv"><i></i>Serving, ${m.server === 2 ? 'second' : 'first'} server</span>` : ''}</span>${m.games.map((g) => `<span class="gm${g[s] > g[1 - s] ? ' w' : ''}">${g[s]}</span>`).join('')}<span class="pt">${m.pts[s]}</span></div>`;
  return `<section class="score"><div class="score-h"><span>Court ${m.court} · ${esc(m.round)}</span><span class="chip chip--live"><i></i>Live</span></div>${row(0, m.a)}${row(1, m.b)}<div class="score-f"><span>Game ${m.gameNo} · best of 3 to 11</span><span>Score call <b>${m.call}</b></span></div></section>`;
}
const cmp = () => D.m101.stats.map((s) => `<div class="cmp"><b>${s.a}</b><div class="m"><span>${s.label}</span><div class="bars"><i style="flex:${s.a}"></i><i class="b" style="flex:${s.b}"></i></div></div><b>${s.b}</b></div>`).join('');
const fl = (n) => `<ul class="fl">${D.m101.feed.slice(0, n).map((f) => `<li><b>${f.call}</b><span>${f.w ? 'Rao / Nair' : 'Sen / Mehta'}: ${f.what.toLowerCase()}</span><small>${f.t}</small></li>`).join('')}</ul>`;
const match = () => `${head('play')}<div class="body" data-scroll>
<div class="mh">${ic('left')}Kolkata Open 2026 · ${esc(m1.cat)}</div>
${scoreCard(m1)}
<div class="acts"><span class="btn btn--line btn--sm">${ic('bell')}Follow</span><span class="btn btn--line btn--sm">${ic('share')}Share</span></div>
<div class="watch"><img src="photos/play.webp" alt=""><span class="pb"><i>${ic('play')}</i>Court 1 live on YouTube</span></div>
<section class="box"><h3>Match stats</h3>${cmp()}</section>
<section class="box"><h3>Rally by rally</h3>${fl(3)}</section>
</div>${nav('Matches')}`;
const matchDesk = () => `<div class="dm"><header class="hd"><span class="mk"><span class="mk-b">${ball()}</span><span class="mk-w">FLEXON</span><span class="mk-s">PLAY</span></span><nav class="dm-nav"><span>Home</span><span class="on">Matches</span><span>Tournaments</span><span>Players</span></nav><span class="sp"></span><span class="ib">${ic('bell')}</span><span class="btn btn--line btn--sm">Log in</span></header>
<div class="dm-g"><div class="dm-c"><div class="mh" style="padding:0">${ic('left')}Kolkata Open 2026 · ${esc(m1.cat)}</div>${scoreCard(m1)}<div class="acts"><span class="btn btn--line btn--sm">${ic('bell')}Follow</span><span class="btn btn--line btn--sm">${ic('share')}Share</span></div><div class="watch"><img src="photos/play.webp" alt=""><span class="pb"><i>${ic('play')}</i>Court 1 live on YouTube</span></div></div>
<div class="dm-c"><section class="box"><h3>Rally by rally</h3>${fl(16)}</section></div>
<div class="dm-c"><section class="box"><h3>Match stats</h3>${cmp()}</section><section class="box"><h3>Also live</h3>${D.live.slice(1).map((m) => `<div class="lr" style="height:auto;padding:8px 0;border-top:1px solid var(--line);font-size:14px"><span>Court ${m.court}: ${esc(m.a.short)} v ${esc(m.b.short)}<br><small style="color:var(--muted);font-weight:500">${esc(m.cat)}, ${esc(m.round)}</small></span><span></span><span class="p" style="width:auto">${m.pts[0]}–${m.pts[1]}</span></div>`).join('')}</section><section class="box"><h3>Next on Court 1</h3><p style="font-weight:700">${D.court1Next.time}: ${D.court1Next.a} v ${D.court1Next.b}</p><p style="font-size:13px;color:var(--muted)">${D.court1Next.cat}, ${D.court1Next.round}</p></section></div></div></div>`;

const ctCard = (m) => {
  const over = m.minutes > m.planned;
  return `<article class="ct"><div class="ct-h"><b>Court ${m.court}</b><span class="chip chip--live"><i></i>Live</span></div><div class="ct-r"><span>${esc(m.a.short)}${m.serving === 0 ? '<i class="s"></i>' : ''}</span><b>${m.pts[0]}</b></div><div class="ct-r"><span>${esc(m.b.short)}${m.serving === 1 ? '<i class="s"></i>' : ''}</span><b>${m.pts[1]}</b></div><p>${esc(m.round)} · ${esc(m.ref)}<br>${over ? `<span class="over">Over by ${m.minutes - m.planned} min</span>` : `${m.minutes} of ${m.planned} min`}</p></article>`;
};
const organiser = () => `${head('org')}<div class="body" data-scroll>
<div class="oh"><h1>Today</h1><p>${D.kolkata.name}, ${D.kolkata.day}</p></div>
<div class="kpis"><div class="kpi"><small>Played</small><b>${D.kolkata.played}<em>/${D.kolkata.total}</em></b></div><div class="kpi"><small>On court</small><b>3<em>/4</em></b></div><div class="kpi"><small>Next start</small><b>12:30<em>PM</em></b></div><div class="kpi"><small>Schedule</small><b class="ok">On time</b></div></div>
<div class="courts">${D.live.map(ctCard).join('')}<article class="ct ct-free"><div class="ct-h"><b>Court 4</b><span class="chip chip--soft">Free</span></div><p style="color:var(--text);font-size:12.5px;font-weight:700">Next ${D.court4.next.time}</p><p>${D.court4.next.a} v ${D.court4.next.b}</p><span class="btn btn--acc">Start on Court 4</span></article></div>
<section class="needs"><h3>Needs you <span>${D.needs.length} entries to review</span></h3>${D.needs.map((n) => `<div class="nd"><span><b>${esc(n.title)}</b><small>${esc(n.meta)}</small></span><span class="btn btn--soft">Review</span></div>`).join('')}</section>
<div class="qa"><span class="q">${ic('checkin')}Check-in</span><span class="q">${ic('refund')}Refunds<span class="n">1</span></span><span class="q">${ic('board')}Venue board</span><span class="q">${ic('log')}Activity log</span></div>
</div>${nav('Today', [['clock', 'Today'], ['cal', 'Tournaments'], ['ticket', 'Entries'], ['gear', 'Setup']], { Entries: 2 })}`;

const referee = () => `<div class="rf"><header class="rf-h"><span class="ib" aria-label="Close">${ic('plus', 'ic" style="transform:rotate(45deg)')}</span><span class="t"><b>Court 1 · ${esc(m1.cat)}</b><small>${m1.round} · earlier game 11–5</small></span><span class="onl"><i></i>Online</span></header>
<div class="rf-call"><b>${m1.call}</b><small>Score call, game 2</small></div>
<div class="rz"><button class="zn serving" aria-label="Rally to Sen / Mehta"><span class="who"><b>Aarav Sen<br>Kabir Mehta</b><span class="sb"><i></i>Serving, second server</span></span><span class="pts">6</span><span class="hint">Tap if they won the rally</span></button>
<button class="zn" aria-label="Rally to Rao / Nair"><span class="who"><b>Vikram Rao<br>Arjun Nair</b><span>Receiving</span></span><span class="pts">6</span><span class="hint">Tap if they won the rally</span></button></div>
<div class="rf-f"><span class="btn">${ic('undo')}<span>Undo: rally to Rao / Nair at <span style="white-space:nowrap">6–6–1</span></span></span><span class="btn">${ic('timer')}<span style="white-space:nowrap">Time-out<small>2 left each</small></span></span></div></div>`;

module.exports = {
  style, fonts, css, chromeBg: '#F4F6F8', chromeText: '#14181D',
  screens: { home, play, tournament, match, organiser, referee, 'home-desktop': homeDesk, 'match-desktop': matchDesk },
};
