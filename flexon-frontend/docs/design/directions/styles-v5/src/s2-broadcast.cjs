/* Style 2: Broadcast. FLEXON as a sports channel: dark graphite, data-dense, live first. Scorebugs, lower thirds,
   a monitor wall for the home, tabular figures everywhere. One family (Archivo) in two widths. */
const D = require('./data.cjs');
const { esc, ball, ic, tickerItems } = require('./common.cjs');

const style = { n: 2, id: 'broadcast', slug: 'broadcast', name: 'Broadcast', line: 'FLEXON as a sports channel: dark graphite, data-dense and live first, with TV scorebugs, lower thirds, a monitor wall for the home and tabular figures everywhere.' };
const fonts = 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&display=swap';

const css = String.raw`
.frame{--f:'Archivo',system-ui,sans-serif;
  --bg:#0A0E13;--panel:#111820;--panel-2:#18212B;--panel-3:#212C38;--line:#26313D;--text:#F2F5F8;--muted:#AEB9C5;
  --a:#3A66FF;--a-ink:#FFFFFF;--b:#E6EBF0;--b-ink:#0A0E13;--ball:#DDF33B;--on-ball:#0A0E13;--live:#D0202A;--amber:#FFB020;--ok:#3DD68C;
  font:400 14px/1.4 var(--f);font-stretch:100%;color:var(--text);background:var(--bg);font-variant-numeric:tabular-nums lining-nums;-webkit-font-smoothing:antialiased}
.frame :focus-visible{outline:2px solid var(--ball);outline-offset:2px}
.ic{width:20px;height:20px}
.cn{font-stretch:68%}
.k{font-stretch:75%;font-weight:700;letter-spacing:.02em;text-transform:uppercase}
/* channel bar */
.cb{height:52px;display:flex;align-items:center;gap:10px;padding:0 14px;background:#05080B;border-bottom:1px solid var(--line)}
.cb-mk{display:flex;align-items:center;gap:8px}
.cb-b{width:24px;height:24px}.cb-b svg{width:100%;height:100%}
.cb-w{font:800 22px/1 var(--f);font-stretch:72%;letter-spacing:.04em}
.cb-w em{font-style:normal;color:var(--ball)}
.cb-sp{flex:1}
.clock{display:flex;align-items:center;height:28px;font:700 14px/1 var(--f);font-stretch:75%;letter-spacing:.04em}
.clock .lt{display:flex;align-items:center;height:100%;padding:0 8px;background:var(--live);color:#fff}
.clock .ck{display:flex;align-items:center;height:100%;padding:0 9px;background:var(--panel-3);color:var(--text)}
.ib{width:44px;height:44px;display:grid;place-items:center;color:var(--text)}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;height:44px;padding:0 16px;font:700 14px/1 var(--f);white-space:nowrap}
.btn--ball{background:var(--ball);color:var(--on-ball)}
.btn--line{box-shadow:inset 0 0 0 1.5px #5A6878;color:var(--text)}
.btn--panel{background:var(--panel-3);color:var(--text)}
.btn .ic{width:18px;height:18px}
.tag{display:inline-flex;align-items:center;gap:6px;height:22px;padding:0 7px;font:700 12px/1 var(--f);font-stretch:75%;letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}
.tag--live{background:var(--live);color:#fff}
.tag--live i{width:6px;height:6px;border-radius:50%;background:#fff}
.tag--ball{background:var(--ball);color:var(--on-ball)}
.tag--dim{background:var(--panel-3);color:var(--text)}
.tag--line{box-shadow:inset 0 0 0 1px #5A6878;color:var(--text)}
/* bottom nav */
.nav{position:absolute;left:0;right:0;bottom:0;height:62px;background:#05080B;border-top:1px solid var(--line);display:grid;grid-template-columns:repeat(4,1fr);z-index:5}
.nv{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;font:600 11.5px/1 var(--f);color:var(--muted)}
.nv.on{color:var(--text)}
.nv.on::before{content:"";position:absolute;top:0;left:22%;right:22%;height:3px;background:var(--ball)}
.nv .bd{position:absolute;top:7px;left:calc(50% + 6px);min-width:17px;height:17px;padding:0 4px;background:var(--live);color:#fff;font:700 11px/17px var(--f);text-align:center}
.body{position:absolute;inset:52px 0 62px 0;overflow:hidden}
/* the scorebug: two team rows with colour chips, serve marker, games, current points */
.bug{display:grid;grid-template-columns:auto 1fr;background:var(--panel);border:1px solid var(--line)}
.bug-c{grid-row:1/3;display:flex;flex-direction:column;align-items:center;justify-content:center;width:40px;background:var(--panel-3);font:800 20px/1 var(--f);font-stretch:68%}
.bug-c small{font:700 9.5px/1 var(--f);font-stretch:75%;letter-spacing:.08em;color:var(--muted);margin-bottom:3px}
.br{display:grid;grid-template-columns:4px 1fr 16px auto 34px;align-items:center;gap:0 8px;height:30px;padding-right:0}
.br+.br{border-top:1px solid var(--line)}
.br .ch{align-self:stretch;background:var(--a)}
.br.b .ch{background:var(--b)}
.br .nm{font:700 15px/1 var(--f);font-stretch:72%;letter-spacing:.03em;text-transform:uppercase;white-space:nowrap}
.br .sv{width:10px;height:10px;border-radius:50%;background:var(--ball)}
.br .gs{display:flex;gap:2px}
.br .g{width:22px;height:22px;display:grid;place-items:center;font:700 14px/1 var(--f);font-stretch:75%;color:var(--muted);background:var(--panel-2)}
.br .g.w{color:var(--text)}
.br .p{align-self:stretch;display:grid;place-items:center;background:var(--ball);color:var(--on-ball);font:800 19px/1 var(--f);font-stretch:72%}
.bug-s{grid-column:1/-1;display:flex;justify-content:space-between;gap:8px;padding:5px 8px;background:var(--panel-2);border-top:1px solid var(--line);font:600 12px/1.2 var(--f);color:var(--muted)}
.bug-s b{color:var(--text);font-weight:700}
/* ticker crawl */
.crawl{display:flex;align-items:stretch;height:40px;background:#05080B;border-top:1px solid var(--line);overflow:hidden}
.crawl-t{display:flex;align-items:center;gap:7px;padding:0 10px;background:var(--live);color:#fff;font:800 13px/1 var(--f);font-stretch:72%;letter-spacing:.08em;text-transform:uppercase}
.crawl-t i{width:7px;height:7px;border-radius:50%;background:#fff}
.crawl-v{flex:1;min-width:0;overflow:hidden;display:flex;align-items:center}
.tk-track{display:flex;flex:0 0 auto;animation:crawl 70s linear infinite}
[data-paused] .tk-track{animation-play-state:paused}
@keyframes crawl{to{transform:translateX(-50%)}}
.tk-list{display:flex;flex:0 0 auto}
.tk-list li{display:flex;align-items:center;gap:8px;padding:0 12px;white-space:nowrap;font:500 13px/1 var(--f);color:var(--text);border-right:1px solid var(--line)}
.tk-list b{font-weight:800;font-stretch:72%;letter-spacing:.05em;text-transform:uppercase;color:var(--ball)}
.tk-list b.l{color:#fff;background:var(--live);padding:4px 5px}
.crawl-p{width:44px;display:grid;place-items:center;border-left:1px solid var(--line);color:var(--text)}
.crawl-p .ic{width:16px;height:16px}
/* ---------- home: the monitor wall ---------- */
.hm{position:absolute;inset:0;display:flex;flex-direction:column;background:var(--bg)}
.wall{flex:1;min-height:0;display:grid;grid-template-rows:1fr auto;gap:6px;padding:6px}
.mon{position:relative;overflow:hidden;background:#000;display:flex;flex-direction:column;justify-content:flex-end}
.mon img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.mon::after{content:"";position:absolute;inset:0;background:linear-gradient(to bottom,rgba(5,8,11,.55),rgba(5,8,11,0) 30%,rgba(5,8,11,0) 45%,rgba(5,8,11,.92) 78%)}
.mon-top{position:absolute;z-index:2;left:8px;right:8px;top:8px;display:flex;justify-content:space-between;align-items:flex-start}
.mon-id{display:flex;align-items:center;gap:0;font:800 13px/1 var(--f);font-stretch:72%;letter-spacing:.1em;text-transform:uppercase}
.mon-id span{display:flex;align-items:center;height:24px;padding:0 8px;background:#05080B;color:var(--text)}
.mon-id span.y{background:var(--ball);color:var(--on-ball)}
.l3{position:relative;z-index:2;display:grid;grid-template-columns:5px 1fr;margin:0 8px 8px}
.l3 .ch{background:var(--pc)}
.l3-in{background:rgba(10,14,19,.94);padding:10px 12px 12px}
.l3 h2{font:800 46px/.9 var(--f);font-stretch:62%;letter-spacing:.01em;text-transform:uppercase}
.l3 h2 small{display:block;font:700 13px/1 var(--f);font-stretch:75%;letter-spacing:.16em;color:var(--muted);margin-bottom:6px}
.l3 p{font-size:13.5px;color:#D5DCE4;margin-top:6px;max-width:40ch}
.l3-row{display:flex;align-items:flex-end;justify-content:space-between;gap:10px}
.oncourt{position:relative;z-index:2;margin:0 8px 6px;display:grid;gap:3px}
.oc{display:grid;grid-template-columns:34px 1fr auto;align-items:center;height:26px;background:rgba(10,14,19,.9);font:700 13px/1 var(--f);font-stretch:72%;letter-spacing:.03em;text-transform:uppercase}
.oc .c{display:grid;place-items:center;align-self:stretch;background:var(--panel-3);color:var(--muted)}
.oc .v{padding:0 8px;white-space:nowrap}
.oc .v em{font-style:normal;color:var(--muted);margin:0 6px}
.oc .s{display:grid;place-items:center;align-self:stretch;min-width:52px;padding:0 6px;background:var(--ball);color:var(--on-ball);font-size:14px}
.svcs{display:grid;gap:6px}
.sv-row{display:grid;grid-template-columns:116px 1fr;height:104px;background:var(--panel);overflow:hidden;position:relative}
.sv-row .ph{position:relative;overflow:hidden}
.sv-row .ph img{width:100%;height:100%;object-fit:cover}
.sv-row .ph::after{content:"";position:absolute;inset:0;box-shadow:inset -4px 0 0 var(--pc)}
.sv-row .tx{padding:8px 8px 9px 12px;display:flex;flex-direction:column;justify-content:space-between;gap:6px;min-width:0}
.sv-h{display:flex;justify-content:space-between;align-items:center;gap:8px}
.sv-row h3{font:800 25px/.95 var(--f);font-stretch:62%;letter-spacing:.02em;text-transform:uppercase}
.sv-row h3 small{font:700 11px/1 var(--f);font-stretch:75%;letter-spacing:.14em;color:var(--muted);margin-right:6px;vertical-align:4px}
.sv-row p{font-size:12.5px;line-height:1.3;color:#D5DCE4}
.sv-row .btn{height:40px;padding:0 10px;font-size:13.5px;flex:0 0 auto}
.sv-row .btn .ic{width:16px;height:16px}
/* desktop wall */
.hm--d .cb{height:56px;padding:0 24px}
.hm--d .wall{grid-template-columns:1.55fr 1fr;grid-template-rows:none;padding:10px 24px;gap:10px}
.hm--d .svcs{grid-template-rows:repeat(3,1fr);gap:10px}
.hm--d .sv-row{height:auto;grid-template-columns:44% 1fr}
.hm--d .sv-row h3{font-size:44px}
.hm--d .sv-row p{font-size:14px;padding-right:0;max-width:32ch}
.hm--d .sv-row .tx{padding:18px 20px}
.hm--d .sv-row .btn{height:44px;padding:0 14px}
.hm--d .sv-row .tx{justify-content:flex-end}
.hm--d .sv-h{display:contents}
.hm--d .sv-row h3{order:1}.hm--d .sv-row p{order:2}.hm--d .sv-row .btn{order:3;align-self:flex-start;margin-top:4px}
.hm--d .l3 h2{font-size:120px}
.hm--d .l3 p{font-size:16px}
.hm--d .oncourt{grid-template-columns:repeat(3,1fr);gap:6px;margin:0 10px 8px}
.hm--d .l3{margin:0 10px 10px}
.hm--d .crawl{height:44px}
/* ---------- PLAY home ---------- */
.seg{display:grid;grid-template-columns:repeat(3,1fr);margin:10px 12px 0;background:var(--panel);border:1px solid var(--line)}
.seg span{display:grid;place-items:center;height:40px;font:700 13.5px/1 var(--f);color:var(--muted)}
.seg span.on{background:var(--panel-3);color:var(--text);box-shadow:inset 0 -3px 0 var(--ball)}
.grp{margin:12px 12px 0}
.grp-h{display:flex;align-items:center;justify-content:space-between;height:34px;padding:0 10px;background:var(--panel-2);border:1px solid var(--line);border-bottom:0}
.grp-h b{font:800 15px/1 var(--f);font-stretch:72%;letter-spacing:.04em;text-transform:uppercase}
.grp-h span{font-size:12.5px;color:var(--muted)}
.grp .bug+.bug{border-top:0}
.row{display:grid;grid-template-columns:58px 30px 1fr auto;align-items:center;gap:8px;min-height:44px;padding:5px 10px;background:var(--panel);border:1px solid var(--line);border-top:0;font-size:13.5px}
.row .t{font:700 15px/1 var(--f);font-stretch:72%}
.row .t small{display:block;font:600 10.5px/1 var(--f);color:var(--muted);margin-top:2px;letter-spacing:.04em}
.row .c{display:grid;place-items:center;height:24px;background:var(--panel-3);font:700 12px/1 var(--f);font-stretch:75%;color:var(--text)}
.row .m b{font-weight:700}
.row .m small{display:block;font-size:12px;color:var(--muted);margin-top:1px}
.row .r{font:600 12px/1.2 var(--f);color:var(--muted);text-align:right}
.promo{margin:12px;display:grid;grid-template-columns:5px 1fr;background:var(--panel)}
.promo .ch{background:var(--ball)}
.promo-in{padding:10px 12px;display:grid;grid-template-columns:1fr auto;gap:6px 12px;align-items:center}
.promo h3{font:800 20px/1 var(--f);font-stretch:68%;text-transform:uppercase;letter-spacing:.02em}
.promo p{font-size:12.5px;color:var(--muted)}
.meter{grid-column:1/-1;display:flex;gap:2px;height:6px}
.meter i{flex:1;background:var(--panel-3)}.meter i.f{background:var(--ball)}
/* ---------- tournament ---------- */
.slate{padding:12px 12px 10px;background:linear-gradient(180deg,#0F1620,var(--bg));border-bottom:1px solid var(--line)}
.slate h1{font:800 44px/.92 var(--f);font-stretch:62%;text-transform:uppercase;letter-spacing:.01em;margin:8px 0 6px}
.slate p{font-size:13px;color:var(--muted)}
.strip{display:grid;grid-template-columns:repeat(4,1fr);border-bottom:1px solid var(--line)}
.strip>div{padding:8px 10px;border-left:1px solid var(--line)}
.strip>div:first-child{border-left:0}
.strip small{display:block;font:700 10.5px/1 var(--f);font-stretch:75%;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);margin-bottom:5px}
.strip b{font:800 22px/1 var(--f);font-stretch:68%}
.strip b em{font:600 12px var(--f);font-style:normal;color:var(--muted);margin-left:3px}
.strip .ok{color:var(--ok)}
.tt{display:flex;gap:0;border-bottom:1px solid var(--line);overflow:hidden}
.tt span{flex:0 0 auto;height:42px;padding:0 13px;display:flex;align-items:center;font:700 13.5px/1 var(--f);color:var(--muted)}
.tt span.on{color:var(--text);box-shadow:inset 0 -3px 0 var(--ball)}
.dstrip{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:8px 12px}
.dd{height:48px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;background:var(--panel);border:1px solid var(--line);font:700 11px/1 var(--f);font-stretch:75%;letter-spacing:.06em;text-transform:uppercase;color:var(--muted)}
.dd b{font:800 17px/1 var(--f);font-stretch:72%;color:var(--text);letter-spacing:.02em}
.dd b small{font:600 10.5px/1 var(--f);letter-spacing:.02em;text-transform:none;color:var(--muted)}
.dd.on{background:var(--panel-3);box-shadow:inset 0 -3px 0 var(--ball);color:var(--text)}
.cats{display:flex;gap:4px;padding:0 12px 8px;overflow:hidden}
.cat{flex:0 0 auto;height:36px;padding:0 11px;display:flex;align-items:center;background:var(--panel);border:1px solid var(--line);font:600 13px/1 var(--f);white-space:nowrap}
.cat.on{background:var(--b);color:var(--b-ink);border-color:var(--b)}
.tbl{margin:0 12px}
.tbl-h{display:grid;grid-template-columns:54px 30px 1fr 70px;gap:8px;padding:0 10px;height:26px;align-items:center;font:700 10.5px/1 var(--f);font-stretch:75%;letter-spacing:.1em;text-transform:uppercase;color:var(--muted);border-bottom:1px solid var(--line)}
.tr{display:grid;grid-template-columns:54px 30px 1fr 70px;gap:8px;align-items:center;min-height:50px;padding:4px 10px;border-bottom:1px solid var(--line)}
.tr .t{font:700 15px/1 var(--f);font-stretch:72%}
.tr .t small{display:block;font:600 10.5px/1 var(--f);color:var(--muted);margin-top:2px}
.tr .c{display:grid;place-items:center;height:24px;background:var(--panel-3);font:700 12px/1 var(--f);font-stretch:75%}
.tr .m{font-size:13px;line-height:1.25}
.tr .m b{font-weight:700}
.tr .m small{display:block;font-size:11.5px;color:var(--muted)}
.tr .s{text-align:right;font:700 13px/1.2 var(--f);font-stretch:75%}
.tr .s .box{display:inline-grid;place-items:center;height:24px;padding:0 6px;background:var(--ball);color:var(--on-ball);font-size:15px}
.tr .s small{display:block;font:600 11px/1.2 var(--f);color:var(--muted);margin-top:3px}
.tr.live{background:linear-gradient(90deg,rgba(229,38,43,.14),rgba(229,38,43,0) 60%)}
/* ---------- match ---------- */
.mh{display:flex;align-items:center;gap:8px;padding:8px 12px;border-bottom:1px solid var(--line);font-size:13px;color:var(--muted)}
.mh .ic{width:18px;height:18px}
.board{margin:10px 12px 0;border:1px solid var(--line);background:var(--panel)}
.bd-h{display:flex;justify-content:space-between;align-items:center;height:30px;padding:0 0 0 0;background:var(--panel-2);border-bottom:1px solid var(--line)}
.bd-h .tags{display:flex}
.bd-h .r{padding:0 10px;font:700 12px/1 var(--f);font-stretch:75%;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
.tm{display:grid;grid-template-columns:6px 1fr auto auto;align-items:stretch;min-height:84px}
.tm+.tm{border-top:1px solid var(--line)}
.tm .ch{background:var(--a)}.tm.b .ch{background:var(--b)}
.tm .nm{padding:10px 12px;display:flex;flex-direction:column;justify-content:center;gap:2px}
.tm .nm b{font:800 21px/1.05 var(--f);font-stretch:68%;letter-spacing:.02em;text-transform:uppercase}
.tm .nm span{font-size:12.5px;color:var(--muted)}
.tm .gs{display:flex;align-items:center;gap:2px;padding:0 8px}
.tm .g{width:28px;height:34px;display:grid;place-items:center;background:var(--panel-2);font:800 18px/1 var(--f);font-stretch:72%;color:var(--muted)}
.tm .g.w{color:var(--text);background:var(--panel-3)}
.tm .pt{width:84px;display:flex;align-items:center;justify-content:center;gap:6px;background:var(--ball);color:var(--on-ball);font:800 62px/1 var(--f);font-stretch:62%}
.tm.b .pt{background:var(--panel-3);color:var(--text)}
.srvm{display:flex;align-items:center;gap:6px;font:700 11.5px/1 var(--f);font-stretch:75%;letter-spacing:.08em;text-transform:uppercase;color:var(--ball);margin-top:5px}
.srvm i{width:9px;height:9px;border-radius:50%;background:var(--ball)}
.call{display:flex;justify-content:space-between;align-items:center;padding:7px 10px;background:var(--panel-2);border-top:1px solid var(--line);font-size:12.5px;color:var(--muted)}
.call b{font:800 22px/1 var(--f);font-stretch:68%;color:var(--text);letter-spacing:.04em}
.acts{display:flex;gap:6px;margin:8px 12px 0}
.acts .btn{flex:1}
.pane{margin:10px 12px 0;border:1px solid var(--line);background:var(--panel)}
.pane-h{display:flex;justify-content:space-between;align-items:center;height:32px;padding:0 10px;background:var(--panel-2);border-bottom:1px solid var(--line)}
.pane-h b{font:800 14px/1 var(--f);font-stretch:72%;letter-spacing:.08em;text-transform:uppercase}
.pane-h span{font-size:12px;color:var(--muted)}
.mom{display:flex;gap:2px;height:64px;padding:6px 10px;position:relative;align-items:center}
.mom::before{content:"";position:absolute;left:10px;right:10px;top:50%;height:1px;background:var(--line)}
.mom i{flex:1;position:relative}
.mom i.a{background:var(--a);align-self:flex-start;margin-top:4px}.mom i.b{background:var(--b);align-self:flex-end;margin-bottom:4px}
.mom i.P{height:22px}.mom i.s{height:9px}.mom i.a.s{margin-top:17px}.mom i.b.s{margin-bottom:17px}
.stt{display:grid;grid-template-columns:34px 1fr 34px;align-items:center;gap:8px;padding:7px 10px;border-top:1px solid var(--line)}
.stt b{font:800 20px/1 var(--f);font-stretch:68%}
.stt b:last-child{text-align:right}
.stt .mid{display:flex;flex-direction:column;gap:4px}
.stt .mid span{font-size:12px;color:var(--muted);text-align:center}
.stt .bars{display:flex;gap:2px;height:5px}.stt .bars i{background:var(--a)}.stt .bars i.b{background:var(--b)}
.fd{display:grid;grid-template-columns:62px 58px 1fr;gap:8px;align-items:center;min-height:36px;padding:0 10px;border-top:1px solid var(--line);font-size:13px}
.fd .tm2{font:600 12px/1 var(--f);color:var(--muted)}
.fd .cl{font:800 16px/1 var(--f);font-stretch:68%;letter-spacing:.03em}
.fd .w{display:flex;align-items:center;gap:7px}
.fd .w i{width:4px;height:16px;background:var(--a)}.fd .w i.b{background:var(--b)}
/* desktop match */
.dm{position:absolute;inset:0;display:grid;grid-template-rows:56px 1fr;background:var(--bg)}
.dm .cb{height:56px;padding:0 24px}
.dm-g{display:grid;grid-template-columns:560px 1fr 340px;gap:12px;padding:12px 24px;min-height:0}
.dm-col{min-width:0;display:flex;flex-direction:column;gap:10px;overflow:hidden}
.dm .board,.dm .pane,.dm .acts{margin:0}
.dm .tm{min-height:104px}
.dm .mom{height:96px}.dm .mom i.P{height:36px}.dm .mom i.s{height:14px}.dm .mom i.a.s{margin-top:26px}.dm .mom i.b.s{margin-bottom:26px}
.dm .feedtbl .fd{min-height:38px}
.dm .tm .pt{width:110px;font-size:80px}
.dm .tm .nm b{font-size:26px}
.feedtbl .fd{min-height:40px;font-size:13.5px}
.stream{position:relative;height:300px;background:#000;overflow:hidden}
.stream img{width:100%;height:100%;object-fit:cover;opacity:.55}
.stream .pb{position:absolute;left:50%;top:50%;width:56px;height:56px;margin:-28px 0 0 -28px;border-radius:50%;background:rgba(255,255,255,.92);color:#000;display:grid;place-items:center}
.stream .tag{position:absolute;left:10px;top:10px}
/* ---------- organiser: the control room ---------- */
.ob{height:52px;display:flex;align-items:center;gap:10px;padding:0 12px 0 14px;background:#05080B;border-bottom:1px solid var(--line)}
.ob .role{font:700 12px/1 var(--f);font-stretch:75%;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);padding-left:10px;border-left:1px solid var(--line)}
.av{width:34px;height:34px;display:grid;place-items:center;background:var(--panel-3);font:800 14px/1 var(--f);font-stretch:75%}
.oh{display:flex;justify-content:space-between;align-items:flex-end;padding:10px 12px 8px}
.oh h1{font:800 34px/.9 var(--f);font-stretch:62%;text-transform:uppercase;letter-spacing:.02em}
.oh p{font-size:12.5px;color:var(--muted);text-align:right}
.mons{display:grid;grid-template-columns:1fr 1fr;gap:6px;padding:0 12px}
.cm{background:var(--panel);border:1px solid var(--line);display:flex;flex-direction:column}
.cm-h{display:flex;justify-content:space-between;align-items:center;height:28px;padding-left:8px;background:var(--panel-2);border-bottom:1px solid var(--line)}
.cm-h b{font:800 15px/1 var(--f);font-stretch:68%;letter-spacing:.06em;text-transform:uppercase}
.cm .br{height:27px;grid-template-columns:4px 1fr 12px auto 30px;gap:0 6px}
.cm .br .nm{font-size:13.5px}
.cm .br .g{width:20px;height:20px;font-size:12.5px}
.cm .br .p{font-size:16px}
.cm .br .sv{width:9px;height:9px}
.cm-m{padding:5px 8px 0;font-size:11.5px;line-height:1.3;color:var(--muted)}
.cm-m b{color:var(--text);font-weight:600}
.tbar{display:flex;align-items:center;gap:6px;padding:5px 8px 7px;font:700 11px/1 var(--f);font-stretch:75%;letter-spacing:.04em;color:var(--muted)}
.tbar .tr2{flex:1;height:4px;background:var(--panel-3);position:relative}
.tbar .tr2 i{position:absolute;left:0;top:0;bottom:0;background:var(--ok)}
.tbar.over .tr2 i{background:var(--amber)}
.tbar.over{color:var(--amber)}
.cm-a{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--line);margin-top:auto}
.cm-a span{display:grid;place-items:center;height:36px;font:700 13px/1 var(--f)}
.cm-a span+span{border-left:1px solid var(--line)}
.cm--free .cm-n{padding:8px 8px 0}
.cm--free .cm-n b{display:block;font:800 22px/1 var(--f);font-stretch:68%}
.cm--free .cm-n span{display:block;font-size:12.5px;margin-top:4px;line-height:1.3}
.cm--free .cm-a span{grid-column:1/-1;background:var(--ball);color:var(--on-ball)}
.alerts{margin:10px 12px 0;border:1px solid var(--line);background:var(--panel)}
.al{display:grid;grid-template-columns:30px 1fr auto;align-items:center;gap:10px;min-height:48px;padding:4px 10px;border-top:1px solid var(--line)}
.al:first-of-type{border-top:0}
.al .x{width:30px;height:30px;display:grid;place-items:center;background:var(--amber);color:#0A0E13}
.al .x .ic{width:17px;height:17px}
.al b{display:block;font-size:13.5px}
.al small{display:block;font-size:12px;color:var(--muted)}
.al .ic.go{width:18px;height:18px;color:var(--muted)}
.qk{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 12px 0}
.q{height:58px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;background:var(--panel);border:1px solid var(--line);font:600 12px/1 var(--f);position:relative}
.q .ic{width:19px;height:19px}
.q .n{position:absolute;top:4px;right:4px;min-width:17px;height:17px;background:var(--amber);color:#0A0E13;font:800 11px/17px var(--f);text-align:center}
/* ---------- referee ---------- */
.rf{position:absolute;inset:0;background:#000;display:flex;flex-direction:column}
.rf-h{display:flex;align-items:center;gap:8px;height:52px;padding:0 10px 0 4px;background:#05080B;border-bottom:1px solid var(--line)}
.rf-h .t{flex:1;min-width:0}
.rf-h .t b{display:block;font:800 16px/1.1 var(--f);font-stretch:72%;letter-spacing:.04em;text-transform:uppercase}
.rf-h .t small{font-size:12px;color:var(--muted)}
.onl{display:flex;align-items:center;gap:6px;height:30px;padding:0 9px;background:#0D2A1D;color:var(--ok);font:700 12px/1 var(--f);font-stretch:75%;letter-spacing:.08em;text-transform:uppercase}
.onl i{width:7px;height:7px;border-radius:50%;background:currentColor}
.rz{flex:1;display:grid;grid-template-rows:1fr auto 1fr;gap:0;padding:8px 10px 0}
.zn{position:relative;display:grid;grid-template-columns:1fr auto;align-items:center;background:var(--panel);border:1px solid var(--line);text-align:left;width:100%;overflow:hidden}
.zn .band{position:absolute;left:0;top:0;bottom:0;width:8px;background:var(--a)}
.zn.b .band{background:var(--b)}
.zn.serving{background:#0F1A33;border-color:var(--a)}
.zn .who{padding:0 0 0 22px}
.zn .who b{display:block;font:800 26px/1 var(--f);font-stretch:62%;letter-spacing:.02em;text-transform:uppercase}
.zn .who span{display:block;font-size:13px;color:var(--muted);margin-top:6px}
.zn .who .srvm{margin-top:10px;font-size:12.5px;color:var(--ball)}
.zn .pts{font:800 150px/.8 var(--f);font-stretch:62%;padding:0 18px 0 8px}
.zn .hint{position:absolute;left:22px;bottom:10px;font:600 12px/1 var(--f);color:var(--muted)}
.net{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;height:64px}
.net::before,.net::after{content:"";height:2px;background:repeating-linear-gradient(90deg,#5A6878 0 6px,transparent 6px 10px)}
.net div{text-align:center}
.net b{display:block;font:800 36px/1 var(--f);font-stretch:62%;letter-spacing:.04em}
.net small{font:700 10.5px/1 var(--f);font-stretch:75%;letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
.rf-f{display:grid;grid-template-columns:1fr 132px;gap:6px;padding:8px 10px 12px}
.rf-f .btn{height:56px;white-space:normal;line-height:1.2;text-align:left;justify-content:flex-start;font-size:13.5px}
.rf-f .btn small{display:block;font-weight:500;color:var(--muted);font-size:11.5px}
`;

const B = Object.fromEntries(D.businesses.map((b) => [b.key, b]));
const cbar = (title = 'home') => `<header class="cb"><span class="cb-mk"><span class="cb-b">${ball()}</span><span class="cb-w">FLEXON${title === 'play' ? ' <em>PLAY</em>' : ''}</span></span><span class="cb-sp"></span>${title === 'play' ? `<span class="ib" aria-label="Alerts">${ic('bell')}</span><span class="btn btn--line" style="height:36px;padding:0 12px">Log in</span>` : `<span class="clock"><span class="lt">Live</span><span class="ck">${D.snapshot}</span></span>`}</header>`;
const crawl = () => `<div class="crawl" data-ticker><span class="crawl-t"><i></i>FLEXON PLAY</span><div class="crawl-v" data-peek><div class="tk-track">${tickerItems(D.ticker, (x) => `<li>${x.kind === 'live' ? '<b class="l">Live</b>' : x.title ? `<b>${esc(x.title)}</b>` : ''}<span>${esc(x.detail)}</span></li>`)}</div></div><button class="crawl-p" data-pause aria-pressed="false" aria-label="Pause the ticker">${ic('pause')}</button></div>`;
const surname = (s) => s.toUpperCase();
const oncourt = () => `<div class="oncourt">${D.live.map((m) => `<div class="oc"><span class="c">C${m.court}</span><span class="v">${esc(surname(m.a.short))}<em>v</em>${esc(surname(m.b.short))}</span><span class="s">${m.pts[0]}–${m.pts[1]}</span></div>`).join('')}</div>`;

function wall(desk) {
  const p = B.play;
  const svc = (b) => `<a class="sv-row" href="#${b.key}" style="--pc:${b.pc}"><span class="ph"><img src="photos/${b.key}-night.webp" alt=""></span><span class="tx" data-bg="#111820"><span class="sv-h"><h3><small>FLEXON</small>${b.name}</h3><span class="btn btn--panel">${b.action}${ic('arrow')}</span></span><p>${esc(b.line)}</p></span></a>`;
  return `<div class="wall"><a class="mon" href="#play" style="--pc:${p.pc}"><img src="photos/play-night.webp" alt="" style="object-position:50% 30%">
<div class="mon-top"><span class="mon-id"><span class="y">FLEXON PLAY</span><span>Open now</span></span></div>
${oncourt()}
<div class="l3"><span class="ch"></span><div class="l3-in" data-bg="#0A0E13"><div class="l3-row"><h2><small>FLEXON</small>PLAY</h2><span class="btn btn--ball">${p.action}${ic('arrow')}</span></div><p>${esc(p.line)}</p></div></div></a>
<div class="svcs">${['builds', 'events', 'venues'].map((k) => svc(B[k])).join('')}</div></div>`;
}
const home = () => `<div class="hm">${cbar()}${wall(false)}${crawl()}</div>`;
const homeDesk = () => `<div class="hm hm--d">${cbar()}${wall(true)}${crawl()}</div>`;

const nav = (on, items = [['home', 'Home'], ['matches', 'Matches'], ['trophy', 'Tournaments'], ['users', 'Players']], badge = { Matches: 3 }) =>
  `<nav class="nav">${items.map(([i, l]) => `<span class="nv${l === on ? ' on' : ''}">${ic(i)}${l}${badge[l] ? `<span class="bd">${badge[l]}</span>` : ''}</span>`).join('')}</nav>`;

function bug(m, opts = {}) {
  const row = (s, side) => `<div class="br ${s ? 'b' : 'a'}"><span class="ch"></span><span class="nm">${esc(surname(side.short))}</span><span>${m.serving === s ? '<i class="sv" style="display:block"></i>' : ''}</span><span class="gs">${m.games.map((g) => `<span class="g${g[s] > g[1 - s] ? ' w' : ''}">${g[s]}</span>`).join('')}</span><span class="p">${m.pts[s]}</span></div>`;
  return `<div class="bug"><span class="bug-c"><small>CT</small>${m.court}</span>${row(0, m.a)}${row(1, m.b)}${opts.foot === false ? '' : `<div class="bug-s"><span><b>${esc(m.cat)}</b> · ${esc(m.round)}</span><span>${m.call}</span></div>`}</div>`;
}
const play = () => `${cbar('play')}<div class="body" data-scroll>
<div class="seg" role="tablist"><span class="on">Live (3)</span><span>Today</span><span>Results</span></div>
<section class="grp"><div class="grp-h"><b>Kolkata Open 2026</b><span>${D.kolkata.day} · Salt Lake</span></div>${D.live.map((m) => bug(m)).join('')}</section>
<section class="grp"><div class="grp-h"><b>Up next</b><span>Court 4 free</span></div>${D.upNext.slice(0, 2).map((u) => `<div class="row"><span class="t">${u.t.replace(/ (AM|PM)/, '')}<small>${u.t.slice(-2)}</small></span><span class="c">C${u.c}</span><span class="m"><b>${esc(u.a)}</b> v <b>${esc(u.b)}</b><small>${esc(u.cat)}</small></span><span></span></div>`).join('')}</section>
<section class="grp"><div class="grp-h"><b>Flexon Team League 2026</b><span>${D.league.day}</span></div>${D.league.today.map((t) => `<div class="row"><span class="t">${t.t.replace(/ (AM|PM)/, '')}<small>${t.t.slice(-2)}</small></span><span class="c">C${t.c}</span><span class="m"><b>${esc(t.a)}</b> v <b>${esc(t.b)}</b>${t.moved ? `<small>${t.moved}</small>` : ''}</span><span></span></div>`).join('')}</section>
<section class="promo"><span class="ch"></span><div class="promo-in"><div><span class="tag tag--ball">Entries open</span><h3 style="margin-top:6px">${D.diwali.name}</h3><p>${D.diwali.dates} · ${D.diwali.fee} ${D.diwali.unit} · closes ${D.diwali.closes}</p></div><span class="btn btn--ball">Enter</span><div class="meter">${Array.from({ length: 16 }, (_, i) => `<i class="${i < 10 ? 'f' : ''}"></i>`).join('')}</div><p style="grid-column:1/-1">${D.diwali.taken} of ${D.diwali.places} places taken</p></div></section>
</div>${nav('Home')}`;

const tour = () => `${cbar('play')}<div class="body" data-scroll>
<section class="slate" data-bg="#0F1620"><span class="tag tag--live"><i></i>Live</span> <span class="tag tag--dim">${D.kolkata.day}</span><h1>Kolkata Open 2026</h1><p>${D.kolkata.dates} · ${esc(D.kolkata.venue)}</p></section>
<div class="strip"><div><small>Played</small><b>${D.kolkata.played}<em>/ ${D.kolkata.total}</em></b></div><div><small>Live</small><b>${D.kolkata.onCourt}<em>courts</em></b></div><div><small>Next</small><b>12:30<em>PM</em></b></div><div><small>Schedule</small><b class="ok">On time</b></div></div>
<div class="tt" data-peek><span>Overview</span><span class="on">Schedule</span><span>Results</span><span>Standings</span><span>Bracket</span><span>Rules</span></div>
<div class="dstrip">${D.kolkata.days.map((d) => `<span class="dd${d.today ? ' on' : ''}">${d.d} ${d.n}<b>${d.count}<small> matches</small></b></span>`).join('')}</div>
<div class="cats" data-peek><span class="cat on">All</span>${D.kolkata.categories.map((c) => `<span class="cat">${esc(c)}</span>`).join('')}</div>
<div class="tbl"><div class="tbl-h"><span>Time</span><span>Ct</span><span>Match</span><span style="text-align:right">Score</span></div>
${D.schedule.slice(3, 11).map((r) => `<div class="tr${r.s === 'live' ? ' live' : ''}"${r.s === 'live' ? ' data-bg="#291116"' : ''}><span class="t">${r.t.replace(/ (AM|PM)/, '')}<small>${r.t.slice(-2)}</small></span><span class="c">C${r.c}</span><span class="m">${r.s === 'done' ? `<b>${esc(r.a)}</b> beat ${esc(r.b)}` : `${esc(r.a)} v ${esc(r.b)}`}<small>${esc(r.cat)} · ${esc(r.round)}</small></span><span class="s">${r.s === 'live' ? `<span class="box">${r.score}</span><small>${r.games ? 'Games ' + r.games : 'To 15'}</small>` : r.s === 'done' ? r.score : '<small>Scheduled</small>'}</span></div>`).join('')}</div>
</div>${nav('Tournaments')}`;

const m1 = D.live[0];
function board(m) {
  const row = (s, side) => `<div class="tm ${s ? 'b' : 'a'}"><span class="ch"></span><div class="nm"><b>${esc(surname(side.short))}</b><span>${side.players.map(esc).join(', ')}</span>${m.serving === s ? `<span class="srvm"><i></i>Serving · ${m.server === 2 ? 'second' : 'first'} server</span>` : ''}</div><div class="gs">${m.games.map((g) => `<span class="g${g[s] > g[1 - s] ? ' w' : ''}">${g[s]}</span>`).join('')}</div><div class="pt">${m.pts[s]}</div></div>`;
  return `<section class="board"><div class="bd-h"><span class="tags"><span class="tag tag--live" style="height:30px"><i></i>Live</span><span class="tag tag--dim" style="height:30px">Court ${m.court}</span></span><span class="r">Game ${m.gameNo}</span></div>${row(0, m.a)}${row(1, m.b)}<div class="call"><span>Score call · game ${m.gameNo} · best of 3 to 11</span><b>${m.call}</b></div></section>`;
}
const momentum = () => `<div class="mom" aria-label="Last 24 rallies">${D.m101.momentum.map((x) => `<i class="${x[0] === '0' ? 'a' : 'b'} ${x[1]}"></i>`).join('')}</div>`;
const statsRows = () => D.m101.stats.map((s) => `<div class="stt"><b>${s.a}</b><div class="mid"><span>${s.label}</span><div class="bars"><i style="flex:${s.a}"></i><i class="b" style="flex:${s.b}"></i></div></div><b>${s.b}</b></div>`).join('');
const feedRows = (n) => D.m101.feed.slice(0, n).map((f) => `<div class="fd"><span class="tm2">${f.t}</span><span class="cl">${f.call}</span><span class="w"><i class="${f.w ? 'b' : ''}"></i>${f.w ? 'Rao / Nair' : 'Sen / Mehta'} · ${f.what.toLowerCase()}</span></div>`).join('');
const match = () => `${cbar('play')}<div class="body" data-scroll>
<div class="mh">${ic('left')}Kolkata Open 2026 · ${esc(m1.cat)}, ${m1.round}</div>
${board(m1)}
<div class="acts"><span class="btn btn--panel">${ic('bell')}Follow</span><span class="btn btn--panel">${ic('tv')}Watch Court 1</span></div>
<section class="pane"><div class="pane-h"><b>Momentum</b><span>Last 24 rallies</span></div>${momentum()}</section>
<section class="pane"><div class="pane-h"><b>Match stats</b><span>${D.m101.rallies} rallies</span></div>${statsRows()}</section>
<section class="pane"><div class="pane-h"><b>Rally feed</b><span>Newest first</span></div>${feedRows(4)}</section>
</div>${nav('Matches')}`;
const matchDesk = () => `<div class="dm">${cbar('play')}<div class="dm-g">
<div class="dm-col"><div class="mh" style="padding:0;border:0">${ic('left')}Kolkata Open 2026 · ${esc(m1.cat)}, ${m1.round}</div>${board(m1)}<div class="stream"><img src="photos/play-night.webp" alt=""><span class="tag tag--dim">Court 1 live on YouTube</span><span class="pb">${ic('play')}</span></div><div class="acts"><span class="btn btn--panel">${ic('bell')}Follow</span><span class="btn btn--panel">${ic('share')}Share</span></div></div>
<div class="dm-col"><section class="pane feedtbl"><div class="pane-h"><b>Rally feed</b><span>Newest first · ${D.m101.rallies} rallies</span></div>${feedRows(18)}</section></div>
<div class="dm-col"><section class="pane"><div class="pane-h"><b>Momentum</b><span>Last 24 rallies</span></div>${momentum()}</section><section class="pane"><div class="pane-h"><b>Match stats</b><span>Sen / Mehta v Rao / Nair</span></div>${statsRows()}</section>
<section class="pane"><div class="pane-h"><b>Next on Court 1</b><span>${D.court1Next.time}</span></div><div class="row" style="border:0;grid-template-columns:1fr"><span class="m"><b>${D.court1Next.a}</b> v <b>${D.court1Next.b}</b><small>${D.court1Next.cat} · ${D.court1Next.round}</small></span></div></section>
<section class="pane"><div class="pane-h"><b>Other courts</b><span>Live</span></div><div style="display:grid;gap:6px;padding:8px">${D.live.slice(1).map((m) => bug(m)).join('')}</div></section></div>
</div></div>`;

function cmon(m) {
  const row = (s, side) => `<div class="br ${s ? 'b' : 'a'}"><span class="ch"></span><span class="nm">${esc(surname(side.short))}</span><span>${m.serving === s ? '<i class="sv" style="display:block"></i>' : ''}</span><span class="gs">${m.games.map((g) => `<span class="g${g[s] > g[1 - s] ? ' w' : ''}">${g[s]}</span>`).join('')}</span><span class="p">${m.pts[s]}</span></div>`;
  const over = m.minutes > m.planned;
  return `<article class="cm"><div class="cm-h"><b>Court ${m.court}</b><span class="tag tag--live"><i></i>Live</span></div>${row(0, m.a)}${row(1, m.b)}<p class="cm-m">${esc(m.cat)} · ${esc(m.round)}<br><b>${esc(m.ref)}</b> · online</p><div class="tbar${over ? ' over' : ''}"><span class="tr2"><i style="width:${Math.min(100, (m.minutes / m.planned) * 100)}%"></i></span>${over ? `Over by ${m.minutes - m.planned} min` : `${m.minutes} of ${m.planned} min`}</div><div class="cm-a"><span>Score</span><span>Manage</span></div></article>`;
}
const organiser = () => `<header class="ob"><span class="cb-mk"><span class="cb-b">${ball()}</span><span class="cb-w">FLEXON</span></span><span class="role">Organiser</span><span class="cb-sp"></span><span class="clock"><span class="ck">${D.snapshot}</span></span><span class="av">${D.organiser.initials}</span></header>
<div class="body" data-scroll><div class="oh"><h1>Today</h1><p>${esc(D.kolkata.name)} · ${D.kolkata.day}</p></div>
<div class="strip" style="border-top:1px solid var(--line);margin-bottom:8px"><div><small>Played</small><b>${D.kolkata.played}<em>/ ${D.kolkata.total}</em></b></div><div><small>On court</small><b>3<em>/ 4</em></b></div><div><small>Next</small><b>12:30<em>PM</em></b></div><div><small>Schedule</small><b class="ok">On time</b></div></div>
<div class="mons">${D.live.map(cmon).join('')}<article class="cm cm--free"><div class="cm-h"><b>Court 4</b><span class="tag tag--line">Free</span></div><div class="cm-n"><b>Next ${D.court4.next.time}</b><span>${D.court4.next.a} v ${D.court4.next.b}</span><span class="cm-m" style="padding:0;margin-top:3px">${esc(D.court4.next.cat)} · ${D.court4.next.round}<br>Referee ${D.court4.ref}</span></div><div class="cm-a"><span>Start on Court 4</span></div></article></div>
<section class="alerts"><div class="pane-h"><b>Needs you</b><span>${D.needs.length} items</span></div>${D.needs.map((n) => `<div class="al"><span class="x">${ic('ticket')}</span><span><b>${esc(n.title)}: entry to review</b><small>${esc(n.meta)}</small></span>${ic('right', 'ic go')}</div>`).join('')}</section>
<div class="qk"><span class="q">${ic('checkin')}Check-in</span><span class="q">${ic('refund')}Refunds<span class="n">1</span></span><span class="q">${ic('board')}Venue board</span><span class="q">${ic('log')}Activity log</span></div>
</div>${nav('Today', [['clock', 'Today'], ['cal', 'Tournaments'], ['ticket', 'Entries'], ['gear', 'Setup']], { Entries: 2 })}`;

const referee = () => `<div class="rf"><header class="rf-h"><span class="ib" aria-label="Close">${ic('plus', 'ic" style="transform:rotate(45deg)')}</span><span class="t"><b>Court 1 · ${esc(m1.cat)}</b><small>${m1.round} · game 2 · earlier game 11–5</small></span><span class="onl"><i></i>Online</span></header>
<div class="rz"><button class="zn a serving" aria-label="Rally to Sen / Mehta"><span class="band"></span><span class="who"><b>Sen / Mehta</b><span>Aarav Sen, Kabir Mehta</span><span class="srvm"><i></i>Serving · second server</span></span><span class="pts">6</span><span class="hint">Tap if they won the rally</span></button>
<div class="net"><div><small>Score call</small><b>${m1.call}</b></div></div>
<button class="zn b" aria-label="Rally to Rao / Nair"><span class="band"></span><span class="who"><b>Rao / Nair</b><span>Vikram Rao, Arjun Nair</span><span style="margin-top:10px">Receiving</span></span><span class="pts">6</span><span class="hint">Tap if they won the rally</span></button></div>
<div class="rf-f"><span class="btn btn--panel">${ic('undo')}<span>Undo: rally to Rao / Nair at <span style="white-space:nowrap">6–6–1</span></span></span><span class="btn btn--panel">${ic('timer')}<span style="white-space:nowrap">Time-out<small>2 left each</small></span></span></div></div>`;

module.exports = {
  style, fonts, css, chromeBg: '#14191F', chromeText: '#E8EDF2',
  screens: { home, play, tournament: tour, match, organiser, referee, 'home-desktop': homeDesk, 'match-desktop': matchDesk },
};
