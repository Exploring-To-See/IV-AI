// Screenshots and checks for home-v3.html. Run from flexon-frontend: node docs/design/directions/home-v3/shoot.cjs
// Uses the preinstalled Playwright (never `playwright install`).
const path = require('path');
const fs = require('fs');
const { chromium } = require('playwright');

const dir = __dirname;
const file = process.argv[2] || 'home-v3.html';
const url = 'file://' + path.join(dir, file);
const out = path.join(dir, 'shots');
fs.mkdirSync(out, { recursive: true });

const FRAMES = { a: [430, 830, 1250], b: [250, 560, 900], c: [360, 700, 1060] };

(async () => {
  const launch = { };
  if (process.env.HTTPS_PROXY) launch.proxy = { server: process.env.HTTPS_PROXY };
  const browser = await chromium.launch(launch);
  const errors = [];
  const report = [];

  async function open(vp, q, opts = {}) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, ...opts });
    const page = await ctx.newPage();
    page.on('console', (m) => { if (m.type() === 'error') errors.push(`${q}: ${m.text()}`); });
    page.on('pageerror', (e) => errors.push(`${q}: ${e.message}`));
    await page.goto(url + q, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForFunction(() => [...document.images].every((i) => i.complete && i.naturalWidth > 0));
    return { ctx, page };
  }

  // settled screens
  for (const [w, h] of [[390, 844], [1440, 900]]) {
    for (const theme of ['light', 'dark']) {
      const { ctx, page } = await open({ width: w, height: h }, `?clean&nointro&theme=${theme}`);
      const fonts = await page.evaluate(() => ({
        display: document.fonts.check('900 40px "Big Shoulders Display"'),
        text: document.fonts.check('400 15px "Instrument Sans"'),
      }));
      // first screen check: all four tiles inside the viewport, nothing clipped horizontally
      const fit = await page.evaluate(() => {
        const t = [...document.querySelectorAll('.tile')].map((e) => e.getBoundingClientRect());
        const over = [...document.querySelectorAll('.tile *')].filter((e) => {
          const r = e.getBoundingClientRect(), p = e.closest('.tile').getBoundingClientRect();
          return r.width && (r.right > p.right + 0.5 || r.left < p.left - 0.5) && !e.closest('.t-photo');
        }).map((e) => e.className);
        const wraps = [...document.querySelectorAll('.tile--hero .t-row')].map((r) => r.getBoundingClientRect().height);
        return { bottom: Math.max(...t.map((r) => r.bottom)), vh: innerHeight, overflowX: document.documentElement.scrollWidth > innerWidth, over, heroRow: wraps };
      });
      report.push({ shot: `settled-${w}-${theme}`, fonts, fit });
      await page.screenshot({ path: path.join(out, `settled-${w}-${theme}.png`) });
      if (w === 390 && theme === 'light') await page.screenshot({ path: path.join(out, `settled-390-light-full.png`), fullPage: true });
      await ctx.close();
    }
  }

  // intro mid frames at 390 (paused, then sought to fixed times)
  for (const opt of Object.keys(FRAMES)) {
    const { ctx, page } = await open({ width: 390, height: 844 }, `?clean&intro=${opt}&hold&theme=light`);
    await page.waitForFunction(() => window.__intro && window.__intro.running());
    for (const [i, t] of FRAMES[opt].entries()) {
      await page.evaluate((t) => window.__intro.seek(t), t);
      await page.waitForTimeout(80);
      await page.screenshot({ path: path.join(out, `intro-${opt}-${i + 1}-${t}ms-390.png`) });
    }
    // total length of the option, then a key press skips it and leaves the settled state
    const total = await page.evaluate(() => Math.max(...document.getAnimations().map((a) => a.effect.getComputedTiming().endTime)));
    await page.keyboard.press('Shift');
    await page.waitForTimeout(150);
    const left = await page.evaluate(() => ({ anims: document.getAnimations().length, actors: document.querySelectorAll('.ia').length }));
    report.push({ intro: opt, totalMs: Math.round(total), afterKeySkip: left });
    await ctx.close();
  }

  // intro plays at real speed and finishes; a tap skips it
  {
    const { ctx, page } = await open({ width: 1440, height: 900 }, `?clean&intro=a&theme=light`);
    await page.waitForFunction(() => window.__intro && window.__intro.running());
    await page.waitForFunction(() => !window.__intro.running(), null, { timeout: 4000 });
    report.push({ realtimeFinishedAndCleaned: await page.evaluate(() => document.getAnimations().length === 0 && !document.querySelector('.ia')) });
    await page.evaluate(() => window.__intro.play('c'));
    await page.mouse.click(700, 400);
    await page.waitForTimeout(100);
    report.push({ skippedByTap: !(await page.evaluate(() => window.__intro.running())), urlAfterTap: page.url().includes('#/play') });
    await ctx.close();
  }

  // reduced motion: no intro at all
  {
    const { ctx, page } = await open({ width: 390, height: 844 }, `?clean&intro=b`, { reducedMotion: 'reduce' });
    await page.waitForTimeout(900);
    report.push({ reducedMotion: await page.evaluate(() => ({ anims: document.getAnimations().length, pending: document.documentElement.getAttribute('data-intro') })) });
    await ctx.close();
  }

  // the review view: phone and desktop side by side, and the demo strip
  {
    const { ctx, page } = await open({ width: 1440, height: 900 }, `?frame=both&nointro&theme=light`);
    await page.screenshot({ path: path.join(out, `review-both-1440.png`) });
    await ctx.close();
  }

  // focus and hover states, desktop light
  {
    const { ctx, page } = await open({ width: 1440, height: 900 }, `?clean&nointro&theme=light`);
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await page.mouse.move(1100, 230);
    await page.waitForTimeout(350);
    await page.screenshot({ path: path.join(out, `states-focus-hover-1440.png`) });
    // the Enquire tile opens the enquiry with its business chosen
    await page.click('[data-enquire="events"]');
    await page.waitForTimeout(900);
    const st = await page.evaluate(() => ({ checked: (document.querySelector('.enq input[type=radio]:checked') || {}).value, focus: document.activeElement && document.activeElement.name }));
    report.push({ enquireOpens: st });
    await page.screenshot({ path: path.join(out, `enquiry-1440-light.png`) });
    await ctx.close();
  }

  await browser.close();
  console.log(JSON.stringify(report, null, 1));
  console.log('CONSOLE ERRORS:', errors.length ? errors : 'none');
})();
