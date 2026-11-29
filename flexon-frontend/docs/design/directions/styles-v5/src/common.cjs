/* Shared pieces for the four style pages: the ball mark, one icon set, the page shell with its frames. */

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

let uid = 0;
/** The FLEXON ball: shaded sphere, 34 holes on a sunflower spiral (as v2 and home-v4). */
function ball(opts = {}) {
  const { hi = '#F6FF9C', mid = '#DDF33B', lo = '#9FB312', hole = '#7E8F0B', op = '.62', flat = false } = opts;
  const id = 'fxb' + ++uid;
  const N = 34, R = 44, ga = Math.PI * (3 - Math.sqrt(5));
  let h = '';
  for (let i = 0; i < N; i++) {
    const r = R * Math.sqrt((i + 0.6) / N), th = i * ga, x = 50 + r * Math.cos(th), y = 50 + r * Math.sin(th), k = Math.max(0.28, Math.sqrt(1 - (r / 48) ** 2));
    h += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="${(3.4 * k).toFixed(2)}" ry="3.4" transform="rotate(${((th * 180) / Math.PI).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  const fill = flat ? mid : `url(#${id})`;
  const defs = flat ? '' : `<defs><radialGradient id="${id}" cx="36%" cy="30%" r="78%"><stop offset="0" stop-color="${hi}"/><stop offset=".55" stop-color="${mid}"/><stop offset="1" stop-color="${lo}"/></radialGradient></defs>`;
  return `<svg viewBox="0 0 100 100" aria-hidden="true" focusable="false">${defs}<circle cx="50" cy="50" r="48" fill="${fill}"/><g fill="${hole}" opacity="${op}">${h}</g></svg>`;
}

/** One icon set: 24 px grid, round caps, stroke from currentColor. */
const P = {
  home: '<path d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z"/>',
  matches: '<rect x="3.5" y="5" width="17" height="14" rx="1.5"/><path d="M12 5v14M3.5 12h17"/>',
  trophy: '<path d="M7 4h10v4a5 5 0 0 1-10 0zM7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5M12 13v4M8.5 20.5h7M9.5 17h5v3.5h-5z"/>',
  users: '<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 5.2a3.5 3.5 0 0 1 0 6.6M18.5 14.5A6.5 6.5 0 0 1 21.5 20"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2.2 2.2 0 0 0 4 0"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  ticket: '<path d="M3.5 7.5h17v3a2 2 0 0 0 0 3v3h-17v-3a2 2 0 0 0 0-3z"/><path d="M14 7.5v9" stroke-dasharray="2 2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2.8v2.4M12 18.8v2.4M2.8 12h2.4M18.8 12h2.4M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',
  undo: '<path d="M9 7 4.5 11.5 9 16"/><path d="M4.5 11.5H15a4.5 4.5 0 0 1 0 9h-3"/>',
  timer: '<circle cx="12" cy="13.5" r="7.5"/><path d="M12 13.5V9.5M9.5 2.5h5M18.5 6.5l1.5-1.5"/>',
  left: '<path d="M14.5 5.5 8 12l6.5 6.5"/>',
  right: '<path d="M9.5 5.5 16 12l-6.5 6.5"/>',
  arrow: '<path d="M4.5 12h14M13 6.5l5.5 5.5-5.5 5.5"/>',
  play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',
  pause: '<path d="M8 5.5v13M16 5.5v13" stroke-width="3"/>',
  search: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/>',
  checkin: '<rect x="4" y="3.5" width="16" height="17" rx="1.5"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
  board: '<rect x="2.5" y="4" width="19" height="12.5" rx="1.5"/><path d="M8 20.5h8M12 16.5v4"/>',
  log: '<path d="M8 6.5h12M8 12h12M8 17.5h12"/><circle cx="4" cy="6.5" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="17.5" r="1"/>',
  refund: '<path d="M4 9h12.5a4 4 0 0 1 0 8H9"/><path d="M7.5 5.5 4 9l3.5 3.5"/>',
  wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.2" r="1.1" fill="currentColor"/>',
  share: '<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4.1M8.2 13.2l7.6 4.1"/>',
  pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  flag: '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
  tv: '<rect x="2.5" y="5" width="19" height="13" rx="1.5"/><path d="m10 9 5 2.5-5 2.5z" fill="currentColor"/>',
  whistle: '<circle cx="8.5" cy="14.5" r="5"/><path d="M12 11h9.5v3.5h-6M8.5 14.5h.01"/>',
};
const ic = (name, cls = 'ic') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${P[name]}</svg>`;

const SCREENS = [
  { id: 'home', label: 'FLEXON home', kind: 'phone', n: 1 },
  { id: 'play', label: 'FLEXON PLAY home', kind: 'phone', n: 2 },
  { id: 'tournament', label: 'Tournament: schedule', kind: 'phone', n: 3 },
  { id: 'match', label: 'Live match', kind: 'phone', n: 4 },
  { id: 'organiser', label: 'Organiser: Today', kind: 'phone', n: 5 },
  { id: 'referee', label: 'Referee scorer', kind: 'phone', n: 6 },
  { id: 'home-desktop', label: 'FLEXON home, desktop', kind: 'desk', n: 1 },
  { id: 'match-desktop', label: 'Live match, desktop', kind: 'desk', n: 4 },
];

/** The ticker's items as markup, twice over so the crawl loops with no jump. */
function tickerItems(items, render) {
  const one = items.map(render).join('');
  return `<ul class="tk-list">${one}</ul><ul class="tk-list" aria-hidden="true">${one}</ul>`;
}

/**
 * The page: a short header, then every screen in its frame. `?only=<screen>` (or data-only on <html>, used by the
 * founder presentation's inline build) shows that one frame alone at its real size, for screenshots and embeds.
 */
function page({ style, fonts, css, screens, theme = 'dark', chromeBg, chromeText }) {
  const figs = SCREENS.map((s) => {
    const w = s.kind === 'phone' ? 390 : 1440, h = s.kind === 'phone' ? 844 : 900;
    return `<figure class="fig fig--${s.kind}" data-screen="${s.id}" style="--fw:${w}px;--fh:${h}px">
<figcaption><b>${s.n}</b> ${esc(s.label)} <span>${w} × ${h}</span></figcaption>
<div class="fz"><div class="frame f-${s.kind}" role="img" aria-label="${esc(style.name)}: ${esc(s.label)}"><div class="scr scr-${s.id}">${screens[s.id]()}</div></div></div>
</figure>`;
  }).join('\n');
  return `<!doctype html>
<html lang="en-IN" data-style="${style.id}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>FLEXON style ${style.n}: ${esc(style.name)}</title>
<meta name="description" content="${esc(style.line)}">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="${fonts}" rel="stylesheet">
<script>(function(){var q=new URLSearchParams(location.search),d=document.documentElement,o=q.get('only')||d.getAttribute('data-only');if(o){d.setAttribute('data-only',o)}if(q.has('still'))d.setAttribute('data-still','')})();</script>
<style>
/* ---------- page shell (not part of the design) ---------- */
*,*::before,*::after{box-sizing:border-box}
html{-webkit-text-size-adjust:100%}
body{margin:0;background:${chromeBg};color:${chromeText};font:400 14px/1.45 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}
h1,h2,h3,h4,p,ul,ol,figure{margin:0}
ul,ol{padding:0;list-style:none}
button{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer;text-align:inherit}
a{color:inherit;text-decoration:none}
svg{display:block}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.shell-h{max-width:1500px;margin:0 auto;padding:28px 16px 8px}
.shell-h a{text-decoration:underline;text-underline-offset:3px}
.shell-h h1{font:700 22px/1.2 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;margin:6px 0 4px}
.shell-h p{opacity:.8;max-width:70ch}
.gallery{max-width:1500px;margin:0 auto;padding:16px 16px 48px;display:flex;flex-wrap:wrap;gap:32px 24px}
.fig figcaption{font:600 12px/1 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;margin:0 0 10px;display:flex;gap:8px;align-items:center}
.fig figcaption b{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;background:${chromeText};color:${chromeBg}}
.fig figcaption span{opacity:.6;font-weight:400}
.fig--desk{flex-basis:100%}
.fz{width:calc(var(--fw) * var(--z,1));height:calc(var(--fh) * var(--z,1));overflow:hidden;border-radius:6px;box-shadow:0 0 0 1px rgba(127,127,127,.35),0 12px 32px rgba(0,0,0,.22)}
.fig--phone .fz{--z:min(1,calc((100vw - 32px) / 390px))}
.fig--desk .fz{--z:min(.72,calc((100vw - 32px) / 1440px))}
.frame{width:var(--fw);height:var(--fh);overflow:hidden;position:relative;transform:scale(var(--z,1));transform-origin:0 0;isolation:isolate}
.scr{position:absolute;inset:0;overflow:hidden}
html[data-only] body{background:transparent;overflow:hidden}
html[data-only] .shell-h{display:none}
html[data-only] .gallery{padding:0;display:block;max-width:none}
html[data-only] .fig{display:none}
html[data-only] .fig figcaption{display:none}
html[data-only] .fz{--z:1!important;border-radius:0;box-shadow:none}
${SCREENS.map((s) => `html[data-only="${s.id}"] .fig[data-screen="${s.id}"]{display:block}`).join('\n')}
html[data-still] *,html[data-still] *::before,html[data-still] *::after{animation-play-state:paused!important}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}}
/* ---------- the design: style ${style.n}, ${style.name} ---------- */
${css}
</style>
</head>
<body>
<header class="shell-h"><a href="index.html">All four styles</a><h1>FLEXON style ${style.n}: ${esc(style.name)}</h1><p>${esc(style.line)} Six key screens on a phone (390 × 844) and two on desktop (1440 × 900), with the real seed data of 29 Nov, 12:06 PM.</p></header>
<main class="gallery">
${figs}
</main>
<script>
/* Ticker pause buttons: stop the crawl (WCAG 2.2.2), relabel. */
document.querySelectorAll('[data-pause]').forEach(function(b){b.addEventListener('click',function(){var t=b.closest('[data-ticker]');var p=t.toggleAttribute('data-paused');b.setAttribute('aria-pressed',p?'true':'false');b.setAttribute('aria-label',p?'Play the ticker':'Pause the ticker')})});
</script>
</body>
</html>`;
}

module.exports = { esc, ball, ic, page, SCREENS, tickerItems };
