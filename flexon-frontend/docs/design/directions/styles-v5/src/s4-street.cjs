/* Style 4: Street. Energetic, made for young players in India: oversized wide type (Unbounded), high-contrast colour
   blocks from the four FLEXON businesses, sticker-like chips with a hard black edge, duotone photos. */
const D = require('./data.cjs');
const { esc, ball, ic, tickerItems } = require('./common.cjs');

const style = { n: 4, id: 'street', slug: 'street', name: 'Street', line: 'Loud and young: oversized wide type, high-contrast colour blocks from the four FLEXON businesses, sticker-like chips with a hard black edge and duotone photos. Made for Gen Z players in India.' };
const fonts = 'https://fonts.googleapis.com/css2?family=Unbounded:wght@600;700;800;900&family=Figtree:wght@500;600;700;800&display=swap';

const css = String.raw`
.frame{--fd:'Unbounded',system-ui,sans-serif;--f:'Figtree',system-ui,sans-serif;
  --ink:#0D0D0D;--paper:#FFFFFF;--concrete:#EFEFEA;--muted:#4A4A46;
  --blue:#2B44FF;--yellow:#E4FF2E;--orange:#FF6B1F;--violet:#7B3BFF;--green:#00C46A;--red:#D41236;
  font:600 14.5px/1.4 var(--f);color:var(--ink);background:var(--paper);font-variant-numeric:tabular-nums lining-nums;-webkit-font-smoothing:antialiased}
.frame :focus-visible{outline:3px solid var(--ink);outline-offset:3px}
.ic{width:20px;height:20px}
.D{font-family:var(--fd);font-weight:900;text-transform:uppercase;letter-spacing:-.02em}
/* the sticker: hard black edge, a little tilt */
.stk{display:inline-flex;align-items:center;gap:6px;height:30px;padding:0 12px;border:2.5px solid var(--ink);border-radius:999px;background:var(--yellow);color:var(--ink);font:800 13px/1 var(--f);white-space:nowrap;box-shadow:3px 3px 0 var(--ink);transform:rotate(-3deg)}
.stk--w{background:#fff}.stk--b{background:var(--blue);color:#fff}.stk--k{background:var(--ink);color:#fff;border-color:var(--ink)}.stk--o{background:var(--orange)}.stk--r{background:var(--red);color:#fff}
.stk.r2{transform:rotate(2.5deg)}
.stk i{width:8px;height:8px;border-radius:50%;background:currentColor}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:50px;padding:0 20px;border:2.5px solid var(--ink);border-radius:999px;font:800 15px/1 var(--f);white-space:nowrap;box-shadow:4px 4px 0 var(--ink);background:#fff;color:var(--ink)}
.btn--k{background:var(--ink);color:#fff}
.btn--y{background:var(--yellow)}
.btn--sm{height:44px;padding:0 15px;font-size:14px;box-shadow:3px 3px 0 var(--ink)}
.btn .ic{width:18px;height:18px}
.top{height:58px;display:flex;align-items:center;gap:10px;padding:0 14px;background:var(--ink);color:#fff}
.mk{display:flex;align-items:center;gap:8px}
.mk-b{width:28px;height:28px}.mk-b svg{width:100%;height:100%}
.mk-w{font:900 19px/1 var(--fd);letter-spacing:-.01em}
.mk-w em{font-style:normal;color:var(--yellow)}
.sp{flex:1}
.ib{width:44px;height:44px;display:grid;place-items:center;color:#fff}
.nav{position:absolute;left:0;right:0;bottom:0;height:68px;background:var(--ink);display:grid;grid-template-columns:repeat(4,1fr);z-index:5;padding:0 6px}
.nv{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font:700 11.5px/1 var(--f);color:#CFCFCA}
.nv.on{color:var(--ink)}
.nv.on::before{content:"";position:absolute;inset:8px 4px;border-radius:16px;background:var(--yellow);z-index:-1}
.nv{isolation:isolate}
.nv .bd{position:absolute;top:6px;left:calc(50% + 6px);min-width:19px;height:19px;padding:0 5px;border-radius:10px;background:var(--red);color:#fff;font:800 11px/19px var(--f);text-align:center;border:2px solid var(--ink)}
.body{position:absolute;inset:58px 0 68px 0;overflow:hidden}
/* duotone photo: greyscale picture multiplied over a business colour */
.duo{position:relative;overflow:hidden;background:var(--c,var(--blue))}
.duo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.25) brightness(1.05);mix-blend-mode:multiply}
/* ticker */
.tk{display:flex;align-items:stretch;height:44px;background:var(--yellow);border-top:2.5px solid var(--ink);overflow:hidden}
.tk-l{display:flex;align-items:center;padding:0 12px;background:var(--ink);color:var(--yellow);font:900 12px/1 var(--fd);text-transform:uppercase;letter-spacing:-.01em;white-space:nowrap}
.tk-v{flex:1;min-width:0;overflow:hidden;display:flex;align-items:center}
.tk-track{display:flex;width:max-content;animation:crawl 55s linear infinite}
[data-paused] .tk-track{animation-play-state:paused}
@keyframes crawl{to{transform:translateX(-50%)}}
.tk-list{display:flex;flex:0 0 auto}
.tk-list li{display:flex;align-items:center;gap:8px;padding:0 12px;white-space:nowrap;font:700 13.5px/1 var(--f)}
.tk-list li::after{content:"";width:9px;height:9px;background:var(--ink);transform:rotate(45deg);margin-left:12px}
.tk-list b{font:900 12px/1 var(--fd);text-transform:uppercase}
.tk-list b.l{background:var(--red);color:#fff;padding:4px 6px;border-radius:999px;font-size:10.5px}
.tk-p{width:46px;display:grid;place-items:center;background:var(--ink);color:#fff}
.tk-p .ic{width:16px;height:16px}
/* ---------- home ---------- */
.hm{position:absolute;inset:0;display:flex;flex-direction:column;background:var(--ink)}
.blocks{flex:1;min-height:0;display:grid;grid-template-rows:1fr auto auto auto;gap:0}
.blk{position:relative;overflow:hidden;color:var(--ink)}
.blk--play{background:var(--blue);color:#fff;display:flex;flex-direction:column}
.blk--play .duo{flex:1;--c:var(--blue)}
.blk--play .duo img{object-position:50% 30%}
.blk--play .duo .stk{position:absolute;left:14px;top:16px}
.blk--play .pl{position:relative;padding:4px 16px 14px;margin-top:-62px}
.blk--play .pl small{display:inline-block;font:900 13px/1 var(--fd);background:var(--yellow);color:var(--ink);padding:5px 8px;border:2.5px solid var(--ink);transform:rotate(-2deg)}
.blk--play h1{font:900 112px/.82 var(--fd);letter-spacing:-.06em;text-transform:uppercase;margin:6px 0 10px;color:#fff;-webkit-text-stroke:0}
.blk--play p{font:600 14.5px/1.4 var(--f);max-width:36ch}
.blk--play .btn{align-self:flex-start;margin:0 16px 18px}
.svc{display:grid;grid-template-columns:1fr auto;align-items:center;gap:4px 10px;padding:11px 14px 12px;border-top:2.5px solid var(--ink)}
.svc h2{font:900 30px/.9 var(--fd);text-transform:uppercase;letter-spacing:-.04em}
.svc h2 small{font:800 11px/1 var(--fd);letter-spacing:0;margin-right:6px;vertical-align:8px}
.svc p{grid-column:1;font:600 12.5px/1.35 var(--f);max-width:34ch}
.svc .btn{grid-row:1/3;grid-column:2}
.svc--builds{background:var(--green)}.svc--events{background:var(--orange)}.svc--venues{background:var(--violet);color:#fff}
.svc--venues .btn{background:var(--yellow)}
.hm--d .top{height:64px;padding:0 28px}
.hm--d .blocks{grid-template-columns:1.2fr 1fr;grid-template-rows:repeat(3,1fr)}
.hm--d .blk--play{grid-row:1/4;border-right:2.5px solid var(--ink)}
.hm--d .blk--play h1{font-size:196px}
.hm--d .blk--play .pl{padding:0 32px 32px;margin-top:-150px}
.hm--d .blk--play p{font-size:18px}
.hm--d .blk--play .btn{position:absolute;margin:0;right:32px;bottom:34px;height:56px;font-size:17px}
.hm--d .blk--play p{max-width:30ch}
.hm--d .svc{padding:22px 30px;border-top:0;border-bottom:2.5px solid var(--ink);grid-template-columns:200px 1fr auto;gap:8px 24px}
.hm--d .svc:last-child{border-bottom:0}
.hm--d .svc .duo{grid-row:1/3;align-self:stretch;border:2.5px solid var(--ink);border-radius:18px;min-height:150px}
.hm--d .svc h2{font-size:52px;grid-column:2}
.hm--d .svc p{grid-column:2;font-size:15px}
.hm--d .svc .btn{grid-column:3}
/* ---------- PLAY home ---------- */
.ph{padding:16px 16px 18px;background:var(--yellow);border-bottom:2.5px solid var(--ink);position:relative}
.ph h1{font:900 46px/.88 var(--fd);text-transform:uppercase;letter-spacing:-.05em;margin:12px 0 10px}
.ph p{font:600 14px/1.4 var(--f);max-width:30ch}
.ph .ball{position:absolute;right:14px;top:18px;width:62px;height:62px;transform:rotate(-12deg)}
.ph .acts{display:flex;gap:10px;margin-top:14px}
.sh{display:flex;align-items:baseline;justify-content:space-between;padding:16px 16px 10px}
.sh h2{font:900 21px/1 var(--fd);text-transform:uppercase;letter-spacing:-.03em}
.sh a{font:800 13.5px/1 var(--f);text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:3px}
.rail{display:flex;gap:12px;padding:0 16px 8px;overflow:hidden}
.lc{flex:0 0 250px;border:2.5px solid var(--ink);border-radius:20px;background:#fff;box-shadow:4px 4px 0 var(--ink);overflow:hidden}
.lc-h{display:flex;justify-content:space-between;align-items:center;padding:9px 12px;background:var(--ink);color:#fff;font:800 12.5px/1 var(--f)}
.lc-r{display:grid;grid-template-columns:1fr auto auto;align-items:center;gap:10px;padding:7px 12px;font:800 15px/1.1 var(--f)}
.lc-r+.lc-r{border-top:2px solid var(--concrete)}
.lc-r .g{font:700 13px/1 var(--f);color:var(--muted)}
.lc-r .p{font:900 28px/1 var(--fd);min-width:34px;text-align:right}
.lc-r .s{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--yellow);border:2px solid var(--ink);margin-left:6px;vertical-align:0}
.lc-f{padding:0 12px 10px;font:600 12px/1.3 var(--f);color:var(--muted)}
.ent{margin:8px 16px 0;border:2.5px solid var(--ink);border-radius:22px;background:var(--orange);box-shadow:5px 5px 0 var(--ink);overflow:hidden}
.ent-t{padding:12px 14px 14px;position:relative}
.ent h3{font:900 25px/.95 var(--fd);text-transform:uppercase;letter-spacing:-.04em;margin:10px 0 8px;max-width:11ch}
.ent .meta{font:700 13px/1.4 var(--f)}
.ent .row{display:flex;justify-content:space-between;align-items:center;margin-top:12px}
.ent .price{font:900 24px/1 var(--fd)}
.ent .price small{font:700 12.5px var(--f);margin-left:4px}
.ent .stk{position:absolute;right:12px;top:12px}
.places{display:flex;gap:3px;margin-top:10px}
.places i{flex:1;height:10px;border:2px solid var(--ink);border-radius:3px;background:#fff}
.places i.f{background:var(--ink)}
/* ---------- tournament ---------- */
.tt{padding:12px 16px 16px;background:var(--blue);color:#fff;border-bottom:2.5px solid var(--ink);position:relative}
.tt .back{display:inline-flex;align-items:center;gap:4px;font:800 13.5px/1 var(--f)}
.tt .back .ic{width:18px;height:18px}
.tt h1{font:900 44px/.86 var(--fd);text-transform:uppercase;letter-spacing:-.05em;margin:12px 0 10px}
.tt p{font:700 13.5px/1.4 var(--f)}
.tt .stk{position:absolute;right:14px;top:12px}
.tabs{display:flex;gap:8px;padding:12px 16px 4px;overflow:hidden}
.tab{flex:0 0 auto;height:42px;padding:0 15px;display:flex;align-items:center;border:2.5px solid var(--ink);border-radius:999px;font:800 13.5px/1 var(--f);background:#fff}
.tab.on{background:var(--ink);color:#fff}
.dys{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:10px 16px 0}
.dy{height:54px;border:2.5px solid var(--ink);border-radius:14px;display:flex;flex-direction:column;align-items:center;justify-content:center;font:800 11px/1 var(--f);background:#fff}
.dy b{font:900 19px/1 var(--fd);margin-top:3px}
.dy.on{background:var(--yellow);box-shadow:3px 3px 0 var(--ink)}
.cats{display:flex;gap:8px;padding:12px 16px 6px;overflow:hidden}
.cat{flex:0 0 auto;height:38px;padding:0 13px;display:flex;align-items:center;border-radius:999px;background:var(--concrete);font:800 13px/1 var(--f);white-space:nowrap}
.cat.on{background:var(--ink);color:#fff}
.mr{display:grid;grid-template-columns:64px 1fr auto;gap:10px;align-items:center;padding:10px 16px;border-top:2.5px solid var(--ink)}
.mr .t{font:900 17px/1 var(--fd);letter-spacing:-.03em}
.mr .t small{display:block;font:800 11px/1.2 var(--f);margin-top:4px;letter-spacing:0}
.mr .m{font:800 14px/1.25 var(--f)}
.mr .m span{font-weight:600}
.mr .m small{display:block;font:600 12px/1.3 var(--f);color:var(--muted)}
.mr .s{font:900 18px/1 var(--fd);text-align:right}
.mr .s small{display:block;font:700 11px/1.3 var(--f);margin-top:4px}
.mr.live{background:var(--yellow)}
.mr.live .m small{color:var(--ink)}
/* ---------- match ---------- */
.mb{display:flex;align-items:center;gap:6px;padding:10px 16px;font:800 13px/1.2 var(--f);border-bottom:2.5px solid var(--ink)}
.mb .ic{width:18px;height:18px}
.sbx{border-bottom:2.5px solid var(--ink)}
.side{position:relative;display:grid;grid-template-columns:1fr auto;align-items:center;min-height:142px;padding:12px 16px}
.side.a{background:var(--blue);color:#fff}
.side.b{background:var(--ink);color:#fff;border-top:2.5px solid var(--ink)}
.side h2{font:900 26px/.95 var(--fd);text-transform:uppercase;letter-spacing:-.04em}
.side .pl{font:600 13px/1.3 var(--f);margin-top:6px;opacity:.92}
.side .gw{display:flex;gap:6px;margin-top:10px}
.side .gw span{height:28px;padding:0 9px;display:flex;align-items:center;border:2px solid currentColor;border-radius:999px;font:800 12.5px/1 var(--f)}
.side .gw span.w{background:#fff;color:var(--ink);border-color:#fff}
.side .pt{font:900 112px/.8 var(--fd);letter-spacing:-.07em}
.side .stk{position:absolute;right:16px;top:12px}
.callbar{display:flex;justify-content:space-between;align-items:center;padding:10px 16px;background:var(--yellow);border-top:2.5px solid var(--ink)}
.callbar span{font:700 13px/1.3 var(--f)}
.callbar b{font:900 26px/1 var(--fd);letter-spacing:-.03em}
.acts{display:flex;gap:10px;padding:12px 16px 0}
.acts .btn{flex:1}
.card{margin:14px 16px 0;border:2.5px solid var(--ink);border-radius:20px;background:#fff;overflow:hidden}
.card-h{display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border-bottom:2.5px solid var(--ink);background:var(--concrete)}
.card-h b{font:900 14px/1 var(--fd);text-transform:uppercase;letter-spacing:-.02em}
.card-h span{font:700 12px/1 var(--f)}
.mom{display:flex;gap:3px;height:76px;padding:8px 12px;align-items:center;position:relative}
.mom::before{content:"";position:absolute;left:12px;right:12px;top:50%;height:2.5px;background:var(--ink)}
.mom i{flex:1;border:2px solid var(--ink);border-radius:3px}
.mom i.a{background:var(--blue);align-self:flex-start;margin-top:2px}.mom i.b{background:var(--yellow);align-self:flex-end;margin-bottom:2px}
.mom i.P{height:28px}.mom i.s{height:12px}.mom i.a.s{margin-top:18px}.mom i.b.s{margin-bottom:18px}
.st{display:grid;grid-template-columns:40px 1fr 40px;gap:10px;align-items:center;padding:9px 12px;border-top:2px solid var(--concrete)}
.st b{font:900 20px/1 var(--fd)}
.st b:last-child{text-align:right}
.st .m span{display:block;text-align:center;font:700 12.5px/1 var(--f);margin-bottom:6px}
.st .bars{display:flex;gap:3px;height:10px}.st .bars i{border:2px solid var(--ink);border-radius:3px;background:var(--blue)}.st .bars i.b{background:var(--yellow)}
.fd{display:grid;grid-template-columns:74px 1fr auto;gap:8px;align-items:center;padding:9px 12px;border-top:2px solid var(--concrete);font:700 13.5px/1.2 var(--f)}
.fd b{font:900 15px/1 var(--fd);letter-spacing:-.02em}
.fd small{font:600 12px/1 var(--f);color:var(--muted)}
/* desktop match */
.dm{position:absolute;inset:0;display:grid;grid-template-rows:64px 1fr;background:var(--concrete)}
.dm .top{height:64px;padding:0 28px}
.dm-g{display:grid;grid-template-columns:600px 1fr 1fr;gap:20px;padding:20px 28px;min-height:0}
.dm-c{display:flex;flex-direction:column;gap:16px;min-width:0;overflow:hidden}
.dm .sbx{border:2.5px solid var(--ink);border-radius:24px;overflow:hidden;box-shadow:6px 6px 0 var(--ink)}
.dm .side{min-height:176px;padding:18px 24px}
.dm .side .pt{font-size:150px}
.dm .side h2{font-size:34px}
.dm .card,.dm .acts{margin:0;padding:0}
.dm .mb{border:0;padding:0}
.dm .side{min-height:214px}.dm .side .pt{font-size:176px}.dm .fd{padding:11px 14px;font-size:15px}.dm .fd b{font-size:17px}.dm .mom{height:120px}.dm .mom i.P{height:44px}.dm .mom i.s{height:18px}.dm .mom i.a.s{margin-top:28px}.dm .mom i.b.s{margin-bottom:28px}.dm .st{padding:13px 14px}
.watch{position:relative;height:170px;border:2.5px solid var(--ink);border-radius:24px;--c:var(--violet)}
.watch .btn{position:absolute;left:16px;bottom:16px}
/* ---------- organiser ---------- */
.oh{display:flex;justify-content:space-between;align-items:flex-end;padding:12px 16px 10px;background:var(--yellow);border-bottom:2.5px solid var(--ink)}
.oh h1{font:900 36px/.85 var(--fd);text-transform:uppercase;letter-spacing:-.05em}
.oh p{font:700 12.5px/1.3 var(--f);text-align:right}
.kp{display:grid;grid-template-columns:repeat(4,1fr);border-bottom:2.5px solid var(--ink)}
.kp div{padding:8px 10px;border-left:2.5px solid var(--ink)}
.kp div:first-child{border-left:0}
.kp small{display:block;font:700 11.5px/1 var(--f)}
.kp b{display:block;font:900 19px/1.1 var(--fd);letter-spacing:-.03em;margin-top:5px;white-space:nowrap}
.kp b em{font:700 11px var(--f);font-style:normal;letter-spacing:0;margin-left:2px}
.kp .ok{color:#006B3A}
.cts{display:grid;grid-template-columns:1fr 1fr;gap:10px;padding:10px 16px 0}
.ct{border:2.5px solid var(--ink);border-radius:18px;background:var(--ink);color:#fff;padding:10px 11px;display:flex;flex-direction:column;gap:2px;position:relative}
.ct h3{font:900 17px/1 var(--fd);text-transform:uppercase;letter-spacing:-.03em;margin-bottom:6px}
.ct .stk{position:absolute;right:8px;top:8px;height:24px;font-size:11.5px;padding:0 8px;box-shadow:2px 2px 0 #fff;border-color:#fff}
.ct .r{display:grid;grid-template-columns:1fr auto;font:800 13.5px/1.55 var(--f)}
.ct .r b{font:900 16px/1.4 var(--fd)}
.ct .r .s{display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--yellow);margin-left:5px;vertical-align:1px}
.ct p{font:600 11.5px/1.3 var(--f);color:#D9D9D4}
.ct p .ov{color:var(--yellow);font-weight:800}
.ct--free{background:var(--yellow);color:var(--ink)}
.ct--free p{color:var(--ink)}
.ct--free .btn{height:44px;margin-top:8px;font-size:13.5px;padding:0 12px;box-shadow:3px 3px 0 var(--ink)}
.nds{margin:12px 16px 0}
.nds h2{font:900 18px/1 var(--fd);text-transform:uppercase;letter-spacing:-.03em;display:flex;align-items:center;gap:10px;margin-bottom:8px}
.nds h2 .stk{transform:rotate(3deg);height:26px;font-size:12px}
.nd{display:grid;grid-template-columns:1fr auto;align-items:center;gap:10px;padding:8px 0;border-top:2.5px solid var(--ink)}
.nd b{display:block;font:800 14px/1.3 var(--f)}
.nd small{font:600 12px/1.3 var(--f);color:var(--muted)}
.qa{display:flex;gap:8px;padding:10px 16px 0;overflow:hidden}
.qa .btn{flex:0 0 auto}
/* ---------- referee ---------- */
.rf{position:absolute;inset:0;display:flex;flex-direction:column;background:var(--ink)}
.rf-h{display:flex;align-items:center;gap:8px;height:58px;padding:0 12px 0 4px;color:#fff}
.rf-h .t{flex:1;min-width:0}
.rf-h .t b{display:block;font:900 14px/1.2 var(--fd);text-transform:uppercase;letter-spacing:-.02em}
.rf-h .t small{font:600 12.5px/1.2 var(--f);color:#D9D9D4}
.rf-h .stk{transform:rotate(2deg);background:var(--green);box-shadow:2px 2px 0 #fff;border-color:#fff}
.rz{flex:1;display:flex;flex-direction:column;gap:0;padding:0 12px;position:relative}
.zn{flex:1;width:100%;position:relative;display:grid;grid-template-columns:1fr auto;align-items:center;padding:0 20px;text-align:left;border:2.5px solid var(--ink);border-radius:26px;overflow:hidden}
.zn.a{background:var(--blue);color:#fff}
.zn.b{background:var(--concrete);color:var(--ink);margin-top:10px}
.zn h2{font:900 22px/.95 var(--fd);text-transform:uppercase;letter-spacing:-.04em}
.zn .pl{display:block;font:600 13px/1.3 var(--f);margin-top:6px}
.zn .stk{margin-top:12px}
.zn .pts{font:900 150px/.8 var(--fd);letter-spacing:-.08em}
.zn .hint{position:absolute;left:20px;bottom:14px;font:700 12.5px/1 var(--f)}
.zn.a .hint{bottom:auto;top:16px}
.call{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-3deg);z-index:2;display:flex;flex-direction:column;align-items:center;padding:8px 16px;border:2.5px solid var(--ink);border-radius:18px;background:var(--yellow);box-shadow:4px 4px 0 var(--ink)}
.call b{font:900 34px/1 var(--fd);letter-spacing:-.04em}
.call small{font:800 11px/1 var(--f);margin-top:3px}
.rf-f{display:grid;grid-template-columns:1fr 130px;gap:10px;padding:12px 12px 16px}
.rf-f .btn{height:60px;white-space:normal;line-height:1.2;text-align:left;justify-content:flex-start;font-size:13.5px;padding:0 14px;box-shadow:3px 3px 0 #fff;border-color:#fff}
.rf-f .btn small{display:block;font-weight:600;font-size:11.5px;color:var(--muted)}
`;

const B = Object.fromEntries(D.businesses.map((b) => [b.key, b]));
const top = (kind = 'home') => `<header class="top"><span class="mk"><span class="mk-b">${ball()}</span><span class="mk-w">FLEXON${kind === 'play' ? ' <em>PLAY</em>' : ''}</span></span><span class="sp"></span>${kind === 'play' ? `<span class="ib" aria-label="Alerts">${ic('bell')}</span><span class="btn btn--y btn--sm" style="box-shadow:none">Log in</span>` : kind === 'org' ? `<span class="stk stk--w r2" style="box-shadow:none">Organiser · ${D.organiser.initials}</span>` : `<span class="stk stk--w r2" style="box-shadow:none">The sports ecosystem</span>`}</header>`;
const ticker = () => `<div class="tk" data-ticker><span class="tk-l">On now</span><div class="tk-v" data-peek><div class="tk-track">${tickerItems(D.ticker, (x) => `<li>${x.kind === 'live' ? '<b class="l">Live</b>' : x.title ? `<b>${esc(x.title)}</b>` : ''}<span>${esc(x.detail)}</span></li>`)}</div></div><button class="tk-p" data-pause aria-pressed="false" aria-label="Pause the ticker">${ic('pause')}</button></div>`;

function blocks(desk) {
  const p = B.play;
  const svc = (k) => { const b = B[k]; return `<a class="svc svc--${k}" href="#${k}" data-bg="${k === 'builds' ? '#00C46A' : k === 'events' ? '#FF6B1F' : '#7B3BFF'}">${desk ? `<span class="duo" style="--c:${k === 'builds' ? '#00C46A' : k === 'events' ? '#FF6B1F' : '#7B3BFF'}"><img src="photos/${k}.webp" alt=""></span>` : ''}<h2><small>FLEXON</small>${b.name}</h2><p>${esc(b.line)}</p><span class="btn btn--sm">${b.action}${ic('arrow')}</span></a>`; };
  return `<div class="blocks"><a class="blk blk--play" href="#play"><span class="duo"><img src="photos/play.webp" alt=""><span class="stk"><i></i>${p.chip}</span></span><span class="pl" data-bg="#2B44FF"><small>FLEXON</small><h1>Play</h1><p>${esc(p.line)}</p></span><span class="btn btn--y">${p.action}${ic('arrow')}</span></a>${['builds', 'events', 'venues'].map(svc).join('')}</div>`;
}
const home = () => `<div class="hm">${top()}${blocks(false)}${ticker()}</div>`;
const homeDesk = () => `<div class="hm hm--d">${top()}${blocks(true)}${ticker()}</div>`;

const nav = (on, items = [['home', 'Home'], ['matches', 'Matches'], ['trophy', 'Tournaments'], ['users', 'Players']], badge = { Matches: 3 }) =>
  `<nav class="nav">${items.map(([i, l]) => `<span class="nv${l === on ? ' on' : ''}"${l === on ? ' data-bg="#E4FF2E"' : ''}>${ic(i)}${l}${badge[l] ? `<span class="bd">${badge[l]}</span>` : ''}</span>`).join('')}</nav>`;

const lc = (m) => {
  const row = (s, side) => `<div class="lc-r"><span>${esc(side.short)}${m.serving === s ? '<i class="s"></i>' : ''}</span>${m.games.length ? `<span class="g">${m.games[0][s]}</span>` : '<span></span>'}<span class="p">${m.pts[s]}</span></div>`;
  return `<article class="lc"><div class="lc-h"><span>Court ${m.court}</span><span class="stk stk--r" style="height:22px;font-size:11px;padding:0 8px;box-shadow:none;border-color:#fff">Live</span></div>${row(0, m.a)}${row(1, m.b)}<p class="lc-f">${esc(m.cat)} · ${esc(m.round)}</p></article>`;
};
const dw = D.diwali;
const play = () => `${top('play')}<div class="body" data-scroll>
<section class="ph"><span class="stk stk--r"><i></i>Live · ${D.kolkata.day}</span><span class="ball">${ball()}</span><h1>Kolkata Open 2026</h1><p>Every rally from ${esc(D.kolkata.venue)}, the moment the referee taps.</p><div class="acts"><span class="btn btn--k">Live matches</span><span class="btn">Schedule</span></div></section>
<div class="sh"><h2>On court now</h2><a>All 3</a></div>
<div class="rail" data-peek>${D.live.map(lc).join('')}</div>
<div class="sh"><h2>Entries open</h2><a>All</a></div>
<article class="ent" data-bg="#FF6B1F"><div class="ent-t"><span class="stk stk--w">${dw.left} places left</span><h3>${dw.name}</h3><p class="meta">${dw.dates} · ${esc(dw.venue)}<br>Entries close ${dw.closes}</p><div class="places">${Array.from({ length: 16 }, (_, i) => `<i class="${i < 10 ? 'f' : ''}"></i>`).join('')}</div><div class="row"><span class="price">${dw.fee}<small>${dw.unit}</small></span><span class="btn btn--k">Enter now</span></div></div></article>
</div>${nav('Home')}`;

const mr = (r) => `<div class="mr${r.s === 'live' ? ' live' : ''}"${r.s === 'live' ? ' data-bg="#E4FF2E"' : ''}><span class="t">${r.t.replace(/ (AM|PM)/, '')}<small>${r.t.slice(-2)}<br>Court ${r.c}</small></span><span class="m">${r.s === 'done' ? `${esc(r.a)} <span>beat</span> ${esc(r.b)}` : `${esc(r.a)} <span>v</span> ${esc(r.b)}`}<small>${esc(r.cat)}, ${esc(r.round)}</small></span><span class="s">${r.s === 'live' ? `${r.score}<small>${r.games ? 'Games ' + r.games : 'To 15'}</small>` : r.s === 'done' ? `<small>${r.score}</small>` : '<small>Up next</small>'}</span></div>`;
const tournament = () => `${top('play')}<div class="body" data-scroll>
<section class="tt" data-bg="#2B44FF"><span class="back">${ic('left')}Tournaments</span><span class="stk stk--r"><i></i>Live</span><h1>Kolkata Open 2026</h1><p>${D.kolkata.dates} · ${esc(D.kolkata.venue)} · ${D.kolkata.day}</p></section>
<div class="tabs" data-peek><span class="tab">Overview</span><span class="tab on">Schedule</span><span class="tab">Results</span><span class="tab">Standings</span><span class="tab">Bracket</span></div>
<div class="dys">${D.kolkata.days.map((d) => `<span class="dy${d.today ? ' on' : ''}">${d.d}<b>${d.n}</b></span>`).join('')}</div>
<div class="cats" data-peek><span class="cat on">All</span>${D.kolkata.categories.map((c) => `<span class="cat">${esc(c)}</span>`).join('')}</div>
${D.schedule.slice(3, 10).map(mr).join('')}
</div>${nav('Tournaments')}`;

const m1 = D.live[0];
function scoreBox(m) {
  const side = (s, t) => `<div class="side ${s ? 'b' : 'a'}" data-bg="${s ? '#0D0D0D' : '#2B44FF'}"><div><h2>${esc(t.short)}</h2><p class="pl">${t.players.map(esc).join(' and ')}</p><div class="gw">${m.games.map((g, i) => `<span class="${g[s] > g[1 - s] ? 'w' : ''}">Game ${i + 1}: ${g[s]}</span>`).join('')}${m.serving === s ? '<span class="w" style="background:var(--yellow);border-color:var(--yellow)">Serving, 2nd server</span>' : ''}</div></div><span class="pt">${m.pts[s]}</span></div>`;
  return `<section class="sbx">${side(0, m.a)}${side(1, m.b)}<div class="callbar" data-bg="#E4FF2E"><span>Score call · game ${m.gameNo}</span><b>${m.call}</b></div></section>`;
}
const mom = () => `<div class="mom" aria-label="Last 24 rallies">${D.m101.momentum.map((x) => `<i class="${x[0] === '0' ? 'a' : 'b'} ${x[1]}"></i>`).join('')}</div>`;
const sts = () => D.m101.stats.map((s) => `<div class="st"><b>${s.a}</b><div class="m"><span>${s.label}</span><div class="bars"><i style="flex:${s.a}"></i><i class="b" style="flex:${s.b}"></i></div></div><b>${s.b}</b></div>`).join('');
const feed = (n) => D.m101.feed.slice(0, n).map((f) => `<div class="fd"><b>${f.call}</b><span>${f.w ? 'Rao / Nair' : 'Sen / Mehta'}: ${f.what.toLowerCase()}</span><small>${f.t}</small></div>`).join('');
const match = () => `${top('play')}<div class="body" data-scroll>
<div class="mb">${ic('left')}Kolkata Open 2026 · Court 1 · ${esc(m1.round)}</div>
${scoreBox(m1)}
<div class="acts"><span class="btn btn--sm">${ic('bell')}Follow</span><span class="btn btn--sm btn--k">${ic('tv')}Watch live</span></div>
<section class="card"><div class="card-h"><b>Momentum</b><span>Last 24 rallies</span></div>${mom()}</section>
<section class="card"><div class="card-h"><b>Stats</b><span>${D.m101.rallies} rallies</span></div>${sts()}</section>
</div>${nav('Matches')}`;
const matchDesk = () => `<div class="dm">${top('play')}<div class="dm-g">
<div class="dm-c"><div class="mb">${ic('left')}Kolkata Open 2026 · ${esc(m1.cat)}, ${esc(m1.round)}</div>${scoreBox(m1)}<div class="acts"><span class="btn">${ic('bell')}Follow</span><span class="btn btn--k">${ic('tv')}Watch Court 1 live</span><span class="btn">${ic('share')}Share</span></div><div class="duo watch"><img src="photos/play.webp" alt=""><span class="btn btn--y">${ic('play')}Court 1 live on YouTube</span></div></div>
<div class="dm-c"><section class="card"><div class="card-h"><b>Rally by rally</b><span>Newest first</span></div>${feed(15)}</section></div>
<div class="dm-c"><section class="card"><div class="card-h"><b>Momentum</b><span>Last 24 rallies</span></div>${mom()}</section><section class="card"><div class="card-h"><b>Stats</b><span>${D.m101.rallies} rallies</span></div>${sts()}</section><section class="card"><div class="card-h"><b>Also live</b><span>2 courts</span></div>${D.live.slice(1).map((m) => `<div class="fd" style="grid-template-columns:1fr auto"><span>Court ${m.court}: ${esc(m.a.short)} v ${esc(m.b.short)}<br><small>${esc(m.cat)}, ${esc(m.round)}</small></span><b style="font-size:22px">${m.pts[0]}–${m.pts[1]}</b></div>`).join('')}</section></div>
</div></div>`;

const ct = (m) => {
  const over = m.minutes > m.planned;
  return `<article class="ct" data-bg="#0D0D0D"><h3>Court ${m.court}</h3><span class="stk stk--r">Live</span><div class="r"><span>${esc(m.a.short)}${m.serving === 0 ? '<i class="s"></i>' : ''}</span><b>${m.pts[0]}</b></div><div class="r"><span>${esc(m.b.short)}${m.serving === 1 ? '<i class="s"></i>' : ''}</span><b>${m.pts[1]}</b></div><p>${esc(m.round)} · ${esc(m.ref)}<br>${over ? `<span class="ov">Over by ${m.minutes - m.planned} min</span>` : `${m.minutes} of ${m.planned} min`}</p></article>`;
};
const organiser = () => `${top('org')}<div class="body" data-scroll>
<div class="oh" data-bg="#E4FF2E"><h1>Today</h1><p>${D.kolkata.name}<br>${D.kolkata.day}</p></div>
<div class="kp"><div><small>Played</small><b>${D.kolkata.played}<em>/${D.kolkata.total}</em></b></div><div><small>On court</small><b>3<em>/4</em></b></div><div><small>Next start</small><b>12:30<em>PM</em></b></div><div><small>Schedule</small><b class="ok">On time</b></div></div>
<div class="cts">${D.live.map(ct).join('')}<article class="ct ct--free" data-bg="#E4FF2E"><h3>Court 4</h3><span class="stk stk--w" style="border-color:var(--ink);box-shadow:2px 2px 0 var(--ink)">Free</span><p style="font-weight:800;font-size:13px">Next ${D.court4.next.time}</p><p>${D.court4.next.a} v ${D.court4.next.b}</p><span class="btn btn--k">Start on Court 4</span></article></div>
<section class="nds"><h2>Needs you <span class="stk stk--o">${D.needs.length} to review</span></h2>${D.needs.map((n) => `<div class="nd"><span><b>${esc(n.title)}</b><small>${esc(n.meta)}</small></span><span class="btn btn--sm btn--y">Review</span></div>`).join('')}</section>
<div class="qa" data-peek><span class="btn btn--sm">${ic('checkin')}Check-in</span><span class="btn btn--sm">${ic('refund')}Refunds 1</span><span class="btn btn--sm">${ic('board')}Venue board</span><span class="btn btn--sm">${ic('log')}Activity log</span></div>
<section class="nds"><h2>Up next</h2>${D.upNext.slice(0, 2).map((u) => `<div class="nd"><span><b>${u.t} · Court ${u.c}</b><small>${esc(u.a)} v ${esc(u.b)} · ${esc(u.cat)}</small></span></div>`).join('')}</section>
</div>${nav('Today', [['clock', 'Today'], ['cal', 'Tournaments'], ['ticket', 'Entries'], ['gear', 'Setup']], { Entries: 2 })}`;

const referee = () => `<div class="rf"><header class="rf-h"><span class="ib" aria-label="Close">${ic('plus', 'ic" style="transform:rotate(45deg)')}</span><span class="t"><b>Court 1</b><small>${esc(m1.cat)}, ${esc(m1.round)} · earlier game 11–5</small></span><span class="stk"><i></i>Online</span></header>
<div class="rz"><button class="zn a" aria-label="Rally to Sen / Mehta" data-bg="#2B44FF"><span><h2>Sen / Mehta</h2><span class="pl">Aarav Sen and Kabir Mehta</span><span class="stk">Serving · second server</span></span><span class="pts">6</span><span class="hint">Tap if they won the rally</span></button>
<div class="call"><b>${m1.call}</b><small>Score call, game 2</small></div>
<button class="zn b" aria-label="Rally to Rao / Nair" data-bg="#EFEFEA"><span><h2>Rao / Nair</h2><span class="pl">Vikram Rao and Arjun Nair</span><span class="pl" style="margin-top:10px;font-weight:800">Receiving</span></span><span class="pts">6</span><span class="hint">Tap if they won the rally</span></button></div>
<div class="rf-f"><span class="btn">${ic('undo')}<span>Undo: rally to Rao / Nair at <span style="white-space:nowrap">6–6–1</span></span></span><span class="btn">${ic('timer')}<span style="white-space:nowrap">Time-out<small>2 left each</small></span></span></div></div>`;

module.exports = {
  style, fonts, css, chromeBg: '#EFEFEA', chromeText: '#0D0D0D',
  screens: { home, play, tournament, match, organiser, referee, 'home-desktop': homeDesk, 'match-desktop': matchDesk },
};
