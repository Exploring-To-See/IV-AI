// Screenshots and checks for home-v4.html (review demo, round 2).
// Run from flexon-frontend: node docs/design/directions/home-v4/shoot.cjs [home-v4-inline.html]
// Uses the preinstalled Playwright (never `playwright install`). Writes PNGs to shots/; quantise them afterwards
// with quantise.py to keep the folder small.
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const dir = __dirname;
const file = process.argv[2] || 'home-v4.html';
const inline = file !== 'home-v4.html';
const url = 'file://' + path.join(dir, file);
const out = path.join(dir, 'shots');
fs.mkdirSync(out, { recursive: true });
const FRAMES = [180, 480, 760, 1000, 1240, 1640];

(async () => {
  const browser = await chromium.launch();
  const errors = [];
  const report = {};
  const shot = async (page, name, opts = {}) => { if (!inline) await page.screenshot({ path: path.join(out, name + '.png'), ...opts }); };

  async function open(vp, q, opts = {}, dsf = 1) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: dsf, ...opts });
    const page = await ctx.newPage();
    page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') errors.push(`${q}: ${m.text()}`); });
    page.on('pageerror', (e) => errors.push(`${q}: ${e.message}`));
    await page.goto(url + q, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.evaluate(() => Promise.all([...document.images].map((i) => i.decode().catch(() => {}))));
    return { ctx, page };
  }
  // waits until every loop that should play is playing (or 4 s)
  const loopsPlaying = (page) => page.waitForFunction(() => {
    const v = [...document.querySelectorAll('.t-media video')];
    return v.length && v.every((x) => x.classList.contains('on') && x.currentTime > 0.2);
  }, null, { timeout: 6000 }).then(() => true).catch(() => false);

  /* ---- settled screens: 390 and 1440, light and dark ---- */
  for (const [w, h, dsf] of [[390, 844, 2], [1440, 900, 1]]) {
    for (const theme of ['light', 'dark']) {
      const { ctx, page } = await open({ width: w, height: h }, `?clean&nointro&theme=${theme}`, {}, dsf);
      const playing = await loopsPlaying(page);
      await page.waitForTimeout(300);
      const fit = await page.evaluate(() => {
        const t = [...document.querySelectorAll('.tile')].map((e) => e.getBoundingClientRect());
        const tick = document.querySelector('.tick').getBoundingClientRect();
        const v = [...document.querySelectorAll('.t-media video')];
        return {
          fonts: document.fonts.check('900 40px "Big Shoulders Display"') && document.fonts.check('400 15px "Instrument Sans"'),
          lowestTile: Math.round(Math.max(...t.map((r) => r.bottom))), tickerBottom: Math.round(tick.bottom), vh: innerHeight,
          sideScroll: document.documentElement.scrollWidth > innerWidth,
          loops: v.map((x) => ({ src: x.currentSrc.split('/').pop().slice(0, 28), playing: !x.paused, on: x.classList.contains('on') })),
        };
      });
      report[`settled-${w}-${theme}`] = { ...fit, allLoopsPlaying: playing };
      await shot(page, `settled-${w}-${theme}`);
      if (w === 390 && theme === 'dark') await shot(page, 'settled-390-dark-full', { fullPage: true });
      // contrast of every text on the first screen (panel text against both ends of its panel gradient)
      if (theme === 'dark' || w === 1440) report[`contrast-${w}-${theme}`] = await page.evaluate(contrastCheck);
      await ctx.close();
    }
  }

  /* ---- the intro: six frames at 390 and 1440 (paused, then sought) ---- */
  for (const [w, h] of [[390, 844], [1440, 900]]) {
    const { ctx, page } = await open({ width: w, height: h }, `?clean&intro&hold&theme=dark`);
    await page.waitForFunction(() => window.__intro && window.__intro.running());
    for (const [i, t] of FRAMES.entries()) {
      await page.evaluate((t) => window.__intro.seek(t), t);
      await page.waitForTimeout(250);
      await shot(page, `intro-${i + 1}-${t}ms-${w}`);
    }
    const total = await page.evaluate(() => window.__intro.total());
    await page.keyboard.press('Shift');
    await page.waitForTimeout(200);
    const left = await page.evaluate(() => ({
      introAnims: document.getAnimations().filter((a) => !(a.effect && a.effect.target && a.effect.target.classList.contains('tick-track')) && !(a instanceof CSSAnimation) && !(a instanceof CSSTransition)).length,
      actors: document.querySelectorAll('.ia').length, running: window.__intro.running(),
    }));
    report[`intro-${w}`] = { totalMs: Math.round(total), afterKeySkip: left };
    await ctx.close();
  }
  // the light theme intro mid-way (the day session starts in the dark arena too)
  {
    const { ctx, page } = await open({ width: 390, height: 844 }, `?clean&intro&hold&theme=light`);
    await page.waitForFunction(() => window.__intro && window.__intro.running());
    await page.evaluate(() => window.__intro.seek(1240)); await page.waitForTimeout(250);
    await shot(page, 'intro-light-1240ms-390');
    await ctx.close();
  }

  /* ---- the intro at real speed: finishes, cleans up, starts the loops; frame pacing (indicative, headless) ---- */
  {
    const { ctx, page } = await open({ width: 1440, height: 900 }, `?clean&intro&theme=dark`);
    await page.waitForFunction(() => window.__intro && window.__intro.running());
    const pacing = await page.evaluate(() => new Promise((res) => {
      const t = []; let last = performance.now();
      (function f(now) { t.push(now - last); last = now; if (window.__intro.running()) requestAnimationFrame(f); else res(t); })(last);
    }));
    const avg = pacing.reduce((a, b) => a + b, 0) / pacing.length;
    await page.waitForTimeout(300);
    report.realtime = {
      frames: pacing.length, avgFrameMs: +avg.toFixed(1), framesOver34ms: pacing.filter((x) => x > 34).length,
      cleaned: await page.evaluate(() => !document.querySelector('.ia') && !document.documentElement.hasAttribute('data-intro')),
      loopsAfterIntro: await loopsPlaying(page),
    };
    // a tap during the intro skips it and does not open PLAY
    await page.evaluate(() => window.__intro.play());
    await page.mouse.click(400, 400);
    await page.waitForTimeout(150);
    report.realtime.skippedByTap = !(await page.evaluate(() => window.__intro.running()));
    report.realtime.tapOpenedPlay = await page.evaluate(() => document.getElementById('dnote').classList.contains('on'));
    await ctx.close();
  }

  /* ---- reduced motion: no intro, no loops, no crawl ---- */
  {
    const { ctx, page } = await open({ width: 390, height: 844 }, `?clean&intro`, { reducedMotion: 'reduce' });
    await page.waitForTimeout(1200);
    report.reducedMotion = await page.evaluate(() => ({
      anims: document.getAnimations().filter((a) => a.playState === 'running').length,
      videosWithSrc: [...document.querySelectorAll('.t-media video')].filter((v) => v.getAttribute('src')).length,
      intro: document.documentElement.getAttribute('data-intro'),
    }));
    await ctx.close();
  }

  /* ---- review toggles ---- */
  const toggles = [
    ['toggle-a-stills-1440', 1440, 900, '?clean&nointro&theme=dark&loops=0'],
    ['toggle-b-round1-type-1440', 1440, 900, '?clean&nointro&theme=dark&big=0'],
    ['toggle-b-round1-type-390', 390, 844, '?clean&nointro&theme=dark&big=0'],
    ['toggle-c-pulse-off-390', 390, 844, '?clean&nointro&theme=dark&pulse=0'],
    ['toggle-d-words-b-1440', 1440, 900, '?clean&nointro&theme=dark&words=b'],
    ['toggle-d-words-b-390', 390, 844, '?clean&nointro&theme=light&words=b'],
    ['toggle-d-soon-events-1440', 1440, 900, '?clean&nointro&theme=light&soon=events'],
    ['toggle-d-soon-none-390', 390, 844, '?clean&nointro&theme=dark&soon=none'],
    ['review-panel-1440-light', 1440, 900, '?nointro&theme=light'],
    ['frame-phone-1440', 1440, 900, '?nointro&theme=dark&frame=phone'],
    ['frame-both-1440', 1440, 900, '?nointro&theme=light&frame=both'],
    ['settled-768-dark', 768, 1024, '?clean&nointro&theme=dark'],
  ];
  for (const [name, w, h, q] of toggles) {
    const { ctx, page } = await open({ width: w, height: h }, q);
    if (!q.includes('loops=0')) await loopsPlaying(page);
    await page.waitForTimeout(300);
    if (name === 'toggle-a-stills-1440') report[name] = await page.evaluate(() => [...document.querySelectorAll('.t-media video')].filter((v) => v.getAttribute('src')).length + ' loops loaded');
    if (w === 390) report[name] = { sideScroll: await page.evaluate(() => document.documentElement.scrollWidth > innerWidth) };
    await shot(page, name);
    await ctx.close();
  }
  // the review panel: clicking the toggles live (no reload) works
  {
    const { ctx, page } = await open({ width: 1440, height: 900 }, `?nointro&theme=dark`);
    await page.click('[data-k="words"] [data-v="b"]');
    await page.click('[data-k="soon"] [data-v="builds"]');
    await page.click('[data-k="pulse"] [data-v="off"]');
    await page.click('[data-k="loops"] [data-v="off"]');
    await page.click('[data-k="theme"] [data-v="light"]');
    await page.waitForTimeout(700);
    report.liveToggles = await page.evaluate(() => ({
      chips: [...document.querySelectorAll('.tile .chip')].filter((c) => getComputedStyle(c).display !== 'none').map((c) => c.textContent),
      soon: document.querySelector('.tile--soon').dataset.key, theme: document.documentElement.dataset.theme,
      videosShowing: [...document.querySelectorAll('.t-media video')].filter((v) => getComputedStyle(v).opacity !== '0').length,
    }));
    await page.click('#rv-replay');
    await page.waitForTimeout(150);
    report.liveToggles.replayRuns = await page.evaluate(() => window.__intro.running());
    await ctx.close();
  }

  /* ---- states: focus on PLAY, hover on BUILDS (light catches the name), the enquiry ---- */
  {
    const { ctx, page } = await open({ width: 1440, height: 900 }, `?clean&nointro&theme=dark`);
    await loopsPlaying(page);
    await page.keyboard.press('Tab');
    await page.mouse.move(1000, 200);
    await page.waitForTimeout(260);
    await shot(page, 'states-focus-hover-1440');
    await page.click('[data-enquire="events"]');
    await page.waitForTimeout(900);
    report.enquireOpens = await page.evaluate(() => ({ checked: (document.querySelector('.enq input[type=radio]:checked') || {}).value, focus: document.activeElement && document.activeElement.name }));
    await shot(page, 'enquiry-1440-dark');
    // the pause button stops the loops and the ticker
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.click('[data-pause]');
    await page.waitForTimeout(200);
    report.pause = await page.evaluate(() => ({ videosPaused: [...document.querySelectorAll('.t-media video')].every((v) => v.paused), label: document.querySelector('[data-pause]').getAttribute('aria-label') }));
    // targets: every control on the first screen is at least 44 px
    report.smallTargets = await page.evaluate(() => [...document.querySelectorAll('.first a, .first button')].map((e) => e.closest('.tile') || e).map((e) => e.getBoundingClientRect()).filter((r) => r.width < 44 || r.height < 44).length);
    await ctx.close();
  }

  await browser.close();
  console.log(JSON.stringify(report, null, 1));
  console.log('CONSOLE ERRORS AND WARNINGS:', errors.length ? errors : 'none');
})();

/* runs in the page: every text node in the bar, the tiles and the ticker, against its real background */
function contrastCheck() {
  const parse = (s) => {
    const out = []; let m;
    const re = /rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)(?:[,/ ]+([\d.]+))?\)|color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)(?: \/ ([\d.]+))?\)/g;
    while ((m = re.exec(s))) {
      if (m[1] !== undefined) out.push([+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]]);
      else out.push([m[5] * 255, m[6] * 255, m[7] * 255, m[8] === undefined ? 1 : +m[8]]);
    }
    return out;
  };
  const lum = (c) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const bgOf = (el) => {
    for (let e = el; e && e !== document.documentElement; e = e.parentElement) {
      if (e.classList.contains('t-body')) return parse(getComputedStyle(e, '::before').backgroundImage).filter((c) => c[3] === 1);
      const cs = getComputedStyle(e);
      const bg = parse(cs.backgroundColor)[0];
      if (bg && bg[3] > 0.99) return [bg];
      if (cs.backgroundImage !== 'none' && !e.classList.contains('tile')) return parse(cs.backgroundImage).filter((c) => c[3] === 1);
    }
    return [parse(getComputedStyle(document.body).backgroundColor)[0]];
  };
  const rows = [];
  const walker = document.createTreeWalker(document.querySelector('.fx'), NodeFilter.SHOW_TEXT);
  let n;
  while ((n = walker.nextNode())) {
    const el = n.parentElement;
    if (!n.textContent.trim() || el.closest('.sr,.t-sp,.sw,.enq,.ia-layer,[aria-hidden="true"] .tick-list,.tick-list[aria-hidden]')) continue;
    const r = el.getBoundingClientRect();
    if (!r.width || r.bottom > innerHeight || r.top < 0) continue;
    const fg = parse(getComputedStyle(el).color)[0];
    const bgs = bgOf(el);
    const min = Math.min(...bgs.map((b) => ratio(fg, b)));
    rows.push({ text: n.textContent.trim().slice(0, 26), min: +min.toFixed(2) });
  }
  const seen = {}; const uniq = rows.filter((r) => (seen[r.text] ? false : (seen[r.text] = 1)));
  return { checked: uniq.length, lowest: uniq.sort((a, b) => a.min - b.min).slice(0, 5), under45: uniq.filter((r) => r.min < 4.5) };
}
