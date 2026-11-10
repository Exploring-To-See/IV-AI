const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  await p.goto('file://' + __dirname + '/forecast.html'); await p.waitForTimeout(300);
  const over = await p.evaluate(() => { const f = document.querySelector('footer').getBoundingClientRect(); const c = document.querySelector('.callout').getBoundingClientRect(); return { calloutBottom: c.bottom, footerTop: f.top, h: document.body.scrollHeight }; });
  console.log(JSON.stringify(over));
  await p.screenshot({ path: __dirname + '/forecast.png', fullPage: false });
  await p.pdf({ path: __dirname + '/IV-AI-Brahmand-Business-Forecast.pdf', format: 'A4', printBackground: true, pageRanges: '1' });
  await b.close();
})();
