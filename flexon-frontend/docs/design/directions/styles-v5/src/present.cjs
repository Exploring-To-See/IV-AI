/* The founder presentation: index.html (frames load the style pages by relative path) and index-inline.html
   (every style page and photo inside the one file; frames get their page through srcdoc). */
const { esc, ball, SCREENS } = require('./common.cjs');

const WHY = {
  original: {
    who: 'Everyone, with the brand first: players, visitors and the people FLEXON sells to. It is the approved style (D-17) and the night-broadcast home (D-33, D-35), so the build already follows it.',
    borrows: 'Tournament-poster vocabulary (date stamps, court art, condensed capitals) and, on the home, TV graphics: a scorebug strip, lower-third plates and a ticker.',
    strengths: ['The strongest personality of the four: the big blue hero and the ball are FLEXON at a glance.', 'Approved and partly built: tokens, type and components already exist, so it costs least.', 'Works for operations too: the black court cards and referee halves are clear on a phone.'],
    risks: ['The hero and big capitals use height, so less live data fits on the first screen of PLAY.', 'Many treatments (plates, stamps, slabs, pills) to keep consistent as more views are added.', 'The night home and the light PLAY views feel like two products when you move between them.'],
  },
  broadcast: {
    who: 'People following live scores, and the organiser and referees on matchday. Returning players who come back to check a court, a draw or a result.',
    borrows: 'The anatomy of a TV scorebug (team colour chip, serve marker, game boxes, current points), a Live / Today / Results switch with matches grouped by competition, a date strip that counts the matches each day, and the rule to protect the score above everything else.',
    strengths: ['The densest: PLAY home shows all three live courts, what is next, the league and open entries on one screen.', 'One type family with tabular figures: numbers line up and stay readable at small sizes.', 'Dark suits evening matches and a screen at the venue; the organiser view reads like a control room.'],
    risks: ['Feels like a media product more than a club; it sells BUILDS, EVENTS and VENUES less well.', 'Dark only: heavy in daylight, and referees often score outdoors in the sun.', 'Its home shows live scores on the PLAY tile, which D-33 left out; that would need a decision.'],
  },
  club: {
    who: 'New and casual players, parents, companies booking an event, venue partners: the people who book, enter and pay.',
    borrows: 'Search and filter first, photo-led tiles and a calm list (Indian court-booking platforms), price and places left shown where you decide (club booking software), and one clear action per card, because booking reviews complain about busy screens.',
    strengths: ['The most trustworthy around money: ₹1,400 per pair, 30 places left and the closing date read first.', 'Easiest to read outdoors in sunlight, including the referee scorer.', 'Gives BUILDS, EVENTS and VENUES a premium, business-ready face for enquiries.'],
    risks: ['The least sporty: it loses the matchday energy that makes FLEXON different.', 'Close to many booking platforms; FLEXON is carried only by the ball and the blue.', 'Live scores feel quieter; a game point does not look like an event.'],
  },
  street: {
    who: 'Young players in India (Gen Z, college and office leagues) and anyone FLEXON wants to share a result or an entry link with.',
    borrows: 'Sticker and doodle graphics used to reach younger fans, expressive oversized type with popping colour from recent tennis and cricket graphics, and the colour blocking of Indian youth streetwear brands, here in the four FLEXON business colours.',
    strengths: ['The most memorable and shareable; each business owns a colour.', 'Huge numbers: a score reads across a court.', 'Stands out from every booking and score platform in the market.'],
    risks: ['Loud for daily work: the organiser and referee views are busier than they need to be.', 'Wide capitals take width; long pair names wrap sooner.', 'Hard shadows and stickers can date quickly, and the duotone photos read less premium to B2B buyers.'],
  },
};

const REC = `
<h2>Recommended combination</h2>
<p class="lead">Keep <b>Original+</b> as FLEXON's style and add the best working parts of the others as components inside it, not as separate styles.</p>
<ol class="rec">
<li><b>Original+ for the brand and the public face.</b> The home, PLAY home and tournament page keep the approved look. It is the only style that is unmistakably FLEXON, it is already approved and built, and founders have seen it grow.</li>
<li><b>Broadcast's live parts inside Original+.</b> The match centre takes the scorebug (team chip, serve marker, game boxes), the rally feed as a table and the other live courts; the organiser's court board takes the time bar ("Over by 4 min") and the alert list; the tournament schedule takes the date strip with the matches each day. These carry the most information per screen, which is what live scores and matchday operations need.</li>
<li><b>Club's calm for money and enquiries.</b> Entry and payment steps, and the BUILDS, EVENTS and VENUES views, use Club's quiet layout: price, places left and the closing date first, one action per card. The referee scorer can offer a light, high-contrast mode for outdoor courts.</li>
<li><b>Street for sharing, not for screens.</b> Use it for share cards and campaigns (a Diwali Doubles Bash entry card, a result to post), where loudness helps and nobody has to work in it.</li>
</ol>
<p class="note">Why not one of the others whole: Broadcast and Street each win one audience and lose another (Broadcast the buyers of courts and events, Street the organisers and referees), and Club loses what makes FLEXON different. Original+ with these parts keeps the brand and fixes its one weak spot, live density. If the founders agree, this becomes a new decision row after D-35, and the parts are added as components in the existing style tokens (D-17 rule 7), with no second style.</p>`;

const SOURCES = [
  ['FotMob', 'Matches switch between Live, On TV and By time; followed teams and leagues come first, then the rest grouped by league.', 'Broadcast: Live / Today / Results switch and competition groups on PLAY home.'],
  ['NBA.com games', 'A week strip with the number of games each day and a Today marker; Live and Final badges; Watch and Box score as card actions.', 'Broadcast: the date strip with matches per day; Follow and Watch on the match.'],
  ['SVG: designing the modern scorebug (Jun 2026)', 'Protect the score and the clock first; a minimal base state; secondary information only when useful; legibility on small and compressed screens; type carries the brand.', 'Broadcast scorebug and one type family; every style keeps the score the largest thing.'],
  ['Keepthescore: score bugs compared', 'What every bug holds: score, period, team marks, time-outs, possession or serve marker, team-colour panels.', 'Team colour chips, the serve marker and "Time-out, 2 left each" on the scorer.'],
  ['CourtReserve', 'Spots remaining and member and non-member prices at the moment of booking; event cards with level, time, price and spots.', 'Club: price, places left and the closing date on the entry card.'],
  ['Hudle', 'Pick sport and city first; sport tiles carry court photos; a live games counter; a separate path for venue owners.', 'Club: search first and photo-led tiles; VENUES as a second audience.'],
  ['Playo', 'Location first; Games, Venues and Trainers as top tabs; sport pills; community tone.', 'Chip rows for categories; the community tone of Street.'],
  ['Pickleball Brackets (pickleballtournaments.com)', 'Keyword and date filters, region filters, event-type tabs including Now playing, a count of active tournaments.', 'Category chips on the schedule; live first.'],
  ['Playtomic (App Store listing and reviews)', 'Split payment, public and private matches, levels, tournament fees paid in its phone app; reviewers say there is too much going on when they only want to book.', "Club's one action per card."],
  ["DUPR", 'Rating tiers, and new players marked as not rated until they have results; athlete photography.', 'Confirms D-28 ("Not rated yet"); not shown on these six screens.'],
  ["It's Nice That: forward-thinking sports graphic design", 'Sticker and doodle patterns to reach younger fans (bracket graphics); expressive type and popping colour (tennis); a strong palette (cricket).', 'Street: stickers, colour blocking, oversized type.'],
];

function presentation(styles, files, photos) {
  const inline = !!photos;
  const order = styles.map((s) => s.style);
  const phoneScreens = SCREENS.filter((s) => s.kind === 'phone');
  const deskScreens = SCREENS.filter((s) => s.kind === 'desk');
  const tabs = order.map((s, i) => `<button class="tab" role="tab" id="tab-${s.id}" aria-controls="panel-${s.id}" aria-selected="${i === 0}" data-style="${s.id}"><span class="tn">${s.n}</span>${esc(s.name)}</button>`).join('');
  const panels = order.map((s, i) => {
    const w = WHY[s.id];
    return `<section class="panel" role="tabpanel" id="panel-${s.id}" aria-labelledby="tab-${s.id}" data-style="${s.id}"${i === 0 ? '' : ' hidden'}>
<div class="ph"><div><h2><span class="tn">${s.n}</span>${esc(s.name)}${s.id === 'original' ? ' <span class="badge">Approved, current</span>' : ''}</h2><p>${esc(s.line)}</p></div>${inline ? '' : `<a class="open" href="${files[s.id].name}">Open this style on its own page</a>`}</div>
<div class="rail" data-rail tabindex="0" aria-label="${esc(s.name)}: six phone screens, scroll sideways">${phoneScreens.map((sc) => `<figure class="pf" data-screen="${sc.id}"><div class="pw"><div class="slot" data-style="${s.id}" data-screen="${sc.id}" data-kind="phone"></div></div><figcaption><b>${sc.n}</b>${esc(sc.label)}</figcaption></figure>`).join('')}</div>
<div class="desks">${deskScreens.map((sc) => `<figure class="df"><div class="dw" data-dw><div class="slot" data-style="${s.id}" data-screen="${sc.id}" data-kind="desk"></div></div><figcaption><b>${sc.n}</b>${esc(sc.label)} · 1440 × 900</figcaption></figure>`).join('')}</div>
<div class="why"><div><h3>Who it is for</h3><p>${esc(w.who)}</p></div><div><h3>What it borrows from the category</h3><p>${esc(w.borrows)}</p></div><div><h3>Strengths</h3><ul>${w.strengths.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div><div><h3>Risks</h3><ul>${w.risks.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
</section>`;
  }).join('\n');
  const cmpChips = SCREENS.map((sc, i) => `<button class="chip" role="radio" aria-checked="${i === 3}" data-screen="${sc.id}">${sc.n}. ${esc(sc.label)}</button>`).join('');
  const cmpCols = order.map((s) => `<figure class="cf" data-style="${s.id}"><figcaption><span class="tn">${s.n}</span>${esc(s.name)}</figcaption><div class="cw" data-cw></div></figure>`).join('');

  const docs = inline ? `<script>
var DOCS=${JSON.stringify(Object.fromEntries(order.map((s) => [s.id, files[s.id].html]))).replace(/<\//g, '<\\/')};
var PHOTOS=${JSON.stringify(photos)};
</script>` : '';

  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>FLEXON style review</title>
<meta name="description" content="Four visual styles for the FLEXON web app, six key screens each, on the same real data, with a recommendation.">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@900&family=Instrument+Sans:wght@400;600;700&display=swap" rel="stylesheet">
<style>
:root{--bg:#F3F4F6;--surface:#FFFFFF;--text:#15171A;--muted:#595F68;--line:#DADDE2;--accent:#1F4FD1;--on-accent:#FFFFFF;--ball:#DDF33B;--chip:#E8EAEE;--shadow:0 1px 2px rgba(0,0,0,.06),0 10px 30px rgba(0,0,0,.08);color-scheme:light}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#0E1013;--surface:#171A1F;--text:#EEF0F3;--muted:#A6ADB7;--line:#2B3037;--accent:#8FA8FF;--on-accent:#0E1013;--chip:#22262D;--shadow:0 1px 2px rgba(0,0,0,.4),0 10px 30px rgba(0,0,0,.35);color-scheme:dark}}
:root[data-theme="dark"]{--bg:#0E1013;--surface:#171A1F;--text:#EEF0F3;--muted:#A6ADB7;--line:#2B3037;--accent:#8FA8FF;--on-accent:#0E1013;--chip:#22262D;--shadow:0 1px 2px rgba(0,0,0,.4),0 10px 30px rgba(0,0,0,.35);color-scheme:dark}
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--text);font:400 16px/1.55 'Instrument Sans',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;-webkit-font-smoothing:antialiased}
h1,h2,h3,p,ul,ol,figure{margin:0}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
a{color:var(--accent)}
:focus-visible{outline:3px solid var(--accent);outline-offset:3px;border-radius:4px}
::selection{background:var(--ball);color:#111}
.wrap{max-width:1440px;margin:0 auto;padding:0 16px}
@media (min-width:900px){.wrap{padding:0 40px}}
header.top{padding:24px 0 18px}
.brand{display:flex;align-items:center;gap:10px;font:700 14px/1 'Instrument Sans',sans-serif;color:var(--muted)}
.brand svg{width:26px;height:26px}
.brand b{font:900 24px/1 'Big Shoulders Display',sans-serif;letter-spacing:.02em;color:var(--text)}
h1{font:900 clamp(40px,6vw,76px)/.92 'Big Shoulders Display',sans-serif;letter-spacing:-.005em;margin:18px 0 14px;max-width:20ch}
.intro{max-width:68ch;font-size:17.5px;color:var(--text)}
.facts{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}
.facts span{display:inline-flex;align-items:center;min-height:32px;padding:4px 12px;border-radius:999px;background:var(--chip);font-size:14px;color:var(--text)}
.bar{position:sticky;top:0;z-index:20;background:var(--bg);border-bottom:1px solid var(--line)}
.bar .wrap{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;padding-top:10px;padding-bottom:10px}
.mode{display:inline-flex;padding:4px;border-radius:999px;background:var(--chip)}
.mode button{min-height:40px;padding:0 16px;border-radius:999px;font-weight:700;font-size:14.5px;color:var(--muted)}
.mode button[aria-pressed="true"]{background:var(--surface);color:var(--text);box-shadow:0 1px 3px rgba(0,0,0,.12)}
.tabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;max-width:100%}
.tabs::-webkit-scrollbar{display:none}
.tab{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 16px 0 8px;border-radius:999px;font-weight:700;font-size:15px;white-space:nowrap;color:var(--muted)}
.tab[aria-selected="true"]{background:var(--text);color:var(--bg)}
.tn{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--chip);color:var(--text);font:700 13px/1 'Instrument Sans',sans-serif;flex:0 0 26px}
.tab[aria-selected="true"] .tn{background:var(--ball);color:#111}
main{padding:28px 0 20px}
.ph{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px 24px;margin-bottom:18px}
.ph h2{display:flex;align-items:center;gap:10px;font:900 clamp(34px,5vw,52px)/1 'Big Shoulders Display',sans-serif}
.ph h2 .tn{width:34px;height:34px;font-size:16px;flex-basis:34px;background:var(--ball);color:#111}
.badge{font:700 13px/1 'Instrument Sans',sans-serif;padding:7px 10px;border-radius:999px;background:var(--accent);color:var(--on-accent)}
.ph p{max-width:72ch;color:var(--muted);margin-top:8px}
.open{font-weight:700;font-size:15px;text-underline-offset:4px;min-height:44px;display:inline-flex;align-items:center}
.rail{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;padding:6px 2px 18px;scrollbar-width:thin;overscroll-behavior-x:contain}
.pf{flex:0 0 auto;scroll-snap-align:start}
.pw{width:calc(390px * var(--ps));height:calc(844px * var(--ps));border-radius:22px;overflow:hidden;box-shadow:var(--shadow);background:var(--surface);position:relative}
:root{--ps:.62}
@media (max-width:600px){:root{--ps:.72}}
.slot,.slot iframe{position:absolute;left:0;top:0;border:0;transform-origin:0 0}
.pw .slot iframe{width:390px;height:844px;transform:scale(var(--ps))}
figcaption{display:flex;align-items:center;gap:8px;margin-top:10px;font-size:14px;font-weight:600}
figcaption b{display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--chip);font-size:12px}
.desks{display:grid;gap:20px;margin-top:10px}
@media (min-width:1100px){.desks{grid-template-columns:1fr 1fr}}
.dw{position:relative;width:100%;aspect-ratio:1440/900;border-radius:14px;overflow:hidden;box-shadow:var(--shadow);background:var(--surface)}
.dw .slot iframe{width:1440px;height:900px;transform:scale(var(--ds,.4))}
.why{display:grid;gap:14px;margin-top:28px}
@media (min-width:800px){.why{grid-template-columns:1fr 1fr}}
@media (min-width:1200px){.why{grid-template-columns:repeat(4,1fr)}}
.why>div{background:var(--surface);border-radius:16px;padding:18px 20px;box-shadow:0 0 0 1px var(--line)}
.why h3{font-size:15px;margin-bottom:8px}
.why p,.why li{font-size:15px;color:var(--text)}
.why ul{padding-left:18px}
.why li+li{margin-top:6px}
.cmp-h{margin-bottom:14px}
.cmp-h h2{font:900 clamp(34px,5vw,52px)/1 'Big Shoulders Display',sans-serif}
.cmp-h p{color:var(--muted);margin-top:6px}
.chips{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 20px}
.chip{min-height:44px;padding:0 16px;border-radius:999px;background:var(--chip);font-weight:600;font-size:14.5px}
.chip[aria-checked="true"]{background:var(--accent);color:var(--on-accent)}
.cgrid{display:flex;gap:20px;overflow-x:auto;scroll-snap-type:x mandatory;padding:4px 2px 18px}
.cgrid.desk{display:grid;grid-template-columns:1fr;overflow:visible}
@media (min-width:1000px){.cgrid.desk{grid-template-columns:1fr 1fr}}
.cf{flex:0 0 auto;scroll-snap-align:start}
.cf figcaption{margin:0 0 10px;font-size:15px;font-weight:700}
.cf figcaption .tn{background:var(--ball);color:#111}
.cw{position:relative;border-radius:20px;overflow:hidden;box-shadow:var(--shadow);background:var(--surface)}
.cw.phone{width:calc(390px * var(--cs));height:calc(844px * var(--cs))}
.cw.phone iframe{width:390px;height:844px;transform:scale(var(--cs))}
:root{--cs:.78}
@media (max-width:600px){:root{--cs:.72}}
.cw.desk{width:100%;aspect-ratio:1440/900;border-radius:14px}
.cw.desk iframe{width:1440px;height:900px;transform:scale(var(--ds,.4))}
.cw iframe{position:absolute;left:0;top:0;border:0;transform-origin:0 0}
section.recs{margin-top:44px;padding:28px 24px;border-radius:22px;background:var(--surface);box-shadow:0 0 0 1px var(--line)}
section.recs h2{font:900 clamp(34px,5vw,52px)/1 'Big Shoulders Display',sans-serif;margin-bottom:12px}
.lead{font-size:19px;max-width:62ch}
ol.rec{margin:18px 0 0;padding-left:22px;display:grid;gap:12px;max-width:80ch}
ol.rec li{padding-left:4px}
.note{margin-top:18px;color:var(--muted);max-width:80ch}
section.src{margin-top:28px}
section.src h2{font:900 34px/1 'Big Shoulders Display',sans-serif;margin-bottom:10px}
.tbl{overflow-x:auto;border-radius:14px;box-shadow:0 0 0 1px var(--line);background:var(--surface)}
table{border-collapse:collapse;width:100%;min-width:720px;font-size:14.5px}
th,td{text-align:left;vertical-align:top;padding:10px 14px;border-top:1px solid var(--line)}
th{font-weight:700;border-top:0;color:var(--muted);font-size:13.5px}
td:first-child{font-weight:700;white-space:nowrap}
footer{padding:28px 0 48px;color:var(--muted);font-size:14px}
footer p{max-width:90ch}
footer p+p{margin-top:8px}
</style>
</head>
<body>
<header class="top"><div class="wrap">
<div class="brand">${ball()}<b>FLEXON</b> Design review for the founders</div>
<h1>Four ways the FLEXON web app could look</h1>
<p class="intro">The same FLEXON web app in four visual styles, with the same six key screens in each: the FLEXON home, the FLEXON PLAY home, the Kolkata Open schedule, a live match, the organiser's Today and the referee's scorer. Every screen shows the same real data from the build (Kolkata Open 2026, day 3 of 4, at 12:06 PM), so only the style changes. Style 1 is the approved Original+. Choose a style, or compare one screen across all four; the recommendation is at the end.</p>
<div class="facts"><span>6 screens a style, on a 390 × 844 phone</span><span>Home and live match also at 1440 × 900</span><span>Same seed data in every frame</span><span>Design only: not production code</span></div>
</div></header>
<div class="bar"><div class="wrap">
<div class="mode" role="group" aria-label="View"><button aria-pressed="true" data-mode="style">By style</button><button aria-pressed="false" data-mode="compare">Compare a screen</button></div>
<div class="tabs" role="tablist" aria-label="Styles" data-tabs>${tabs}</div>
</div></div>
<main class="wrap">
<div data-view="style">${panels}</div>
<div data-view="compare" hidden><div class="cmp-h"><h2>Compare one screen</h2><p>The same screen in all four styles. Swipe sideways on a phone.</p></div><div class="chips" role="radiogroup" aria-label="Screen">${cmpChips}</div><div class="cgrid" data-cgrid>${cmpCols}</div></div>
<section class="recs">${REC}</section>
<section class="src"><h2>What the research showed</h2><p style="color:var(--muted);margin-bottom:14px;max-width:80ch">Public pages only, read on 29 Nov 2026. Patterns were taken, not brands: no logo, name, colours or layout is copied. ${inline ? '' : 'Full notes with links: <a href="research.md">research.md</a>.'}</p>
<div class="tbl"><table><thead><tr><th>Source</th><th>Pattern seen</th><th>Where it went</th></tr></thead><tbody>${SOURCES.map(([a, b, c]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td><td>${esc(c)}</td></tr>`).join('')}</tbody></table></div></section>
</main>
<footer><div class="wrap"><p>Data: the mock seed of the build, at its 12:06 PM snapshot of 29 Nov 2026 (dates follow the rolling matchday, D-04). Scores, the score call, the server, the rally feed and the match stats are the scoring engine's replay of the seeded rally logs. Photos: the generated tile pictures already in the design folder (day and night sets).</p><p>Not shown, on purpose: the intro animation of the home (D-31, D-33) and every other view. Motion is still: the ticker crawls and can be paused; under reduced motion it stands still.</p></div></footer>
${docs}
<script>
(function(){
  var INLINE=${inline ? 'true' : 'false'};
  var FILES=${JSON.stringify(Object.fromEntries(order.map((s) => [s.id, files[s.id].name])))};
  var cache={};
  function docFor(style,screen){
    if(!cache[style]){var h=DOCS[style];for(var k in PHOTOS){h=h.split(k).join(PHOTOS[k])}cache[style]=h}
    return cache[style].replace('<html lang="en-IN"','<html data-only="'+screen+'" lang="en-IN"');
  }
  function frame(style,screen,label){
    var f=document.createElement('iframe');
    f.title=label;f.loading='lazy';f.setAttribute('tabindex','-1');
    if(INLINE)f.srcdoc=docFor(style,screen);else f.src=FILES[style]+'?only='+encodeURIComponent(screen);
    return f;
  }
  var NAMES=${JSON.stringify(Object.fromEntries(order.map((s) => [s.id, s.name])))};
  var LABELS=${JSON.stringify(Object.fromEntries(SCREENS.map((s) => [s.id, s.label])))};
  var KIND=${JSON.stringify(Object.fromEntries(SCREENS.map((s) => [s.id, s.kind])))};
  function fill(root){root.querySelectorAll('.slot').forEach(function(s){if(s.firstChild)return;s.appendChild(frame(s.dataset.style,s.dataset.screen,NAMES[s.dataset.style]+': '+LABELS[s.dataset.screen]))});fit()}
  function fit(){document.querySelectorAll('[data-dw],.cw.desk').forEach(function(d){d.style.setProperty('--ds',(d.clientWidth/1440).toFixed(4))})}
  window.addEventListener('resize',fit);
  var tabs=[].slice.call(document.querySelectorAll('.tab'));
  function show(id){tabs.forEach(function(t){var on=t.dataset.style===id;t.setAttribute('aria-selected',on);t.tabIndex=on?0:-1;if(on){var c=t.parentNode;c.scrollLeft=Math.max(0,t.offsetLeft-c.offsetLeft-8)}});document.querySelectorAll('.panel').forEach(function(p){p.hidden=p.dataset.style!==id;if(!p.hidden)fill(p)});try{localStorage.setItem('fx-style',id)}catch(e){}}
  tabs.forEach(function(t,i){t.addEventListener('click',function(){show(t.dataset.style);setMode('style')});t.addEventListener('keydown',function(e){var d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(d){var n=tabs[(i+d+tabs.length)%tabs.length];n.focus();n.click()}})});
  var cur='match';
  function compare(screen){cur=screen;document.querySelectorAll('.chip').forEach(function(c){c.setAttribute('aria-checked',c.dataset.screen===screen)});var g=document.querySelector('[data-cgrid]');g.classList.toggle('desk',KIND[screen]==='desk');g.querySelectorAll('.cf').forEach(function(f){var w=f.querySelector('[data-cw]');w.className='cw '+KIND[screen];w.innerHTML='';w.appendChild(frame(f.dataset.style,screen,NAMES[f.dataset.style]+': '+LABELS[screen]))});fit()}
  document.querySelectorAll('.chip').forEach(function(c){c.addEventListener('click',function(){compare(c.dataset.screen)})});
  var compared=false;
  function setMode(m){document.querySelectorAll('.mode button').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.mode===m)});document.querySelector('[data-view="style"]').hidden=m!=='style';document.querySelector('[data-view="compare"]').hidden=m!=='compare';document.querySelector('[data-tabs]').style.display=m==='style'?'':'none';if(m==='compare'&&!compared){compared=true;compare(cur)}fit();var t=document.querySelector('main');if(window.scrollY>t.offsetTop-70)window.scrollTo({top:t.offsetTop-70})}
  document.querySelectorAll('.mode button').forEach(function(b){b.addEventListener('click',function(){setMode(b.dataset.mode)})});
  var start='original';try{var s=localStorage.getItem('fx-style');if(s&&NAMES[s])start=s}catch(e){}
  var q=new URLSearchParams(location.search);if(q.get('style')&&NAMES[q.get('style')])start=q.get('style');
  show(start);
  if(q.get('compare')){cur=q.get('compare');setMode('compare')}
})();
</script>
</body>
</html>`;
}

module.exports = { presentation };
