// IV-AI Brahmand kit: open the stage page and wait for window.ready, failing fast when setup breaks. Node side only, no imports.
// Shared by kit/render.mjs and tools/determinism.mjs so both stop the same way. Before window.ready, the first page error
// (a throw in setup, a syntax error in a module, a failed dynamic import) or failed request (4xx/5xx or network failure, e.g. a
// missing launch/<week>/pack.json, a part module importing a file that is not there, a 404 image that would hang loadImg)
// rejects within about a second with the cause, the file:line where the browser reports one, and the part path.
// A request that fails while the stage still becomes ready within GRACE_MS is not fatal. The long timeout stays only as the
// backstop for a slow but healthy setup. After ready nothing here listens, so a healthy render is unchanged.
const GRACE_MS = 1000; // time to collect the page error a failed request usually causes, and to let an optional request fail

export async function openStage(page, url, { part = '', timeout = 600000 } = {}) {
  const origin = new URL(url).origin;
  const short = (u) => String(u || '').split(origin).join('').replace(/\?.*$/, ''); // site path, no query string
  const t0 = Date.now();
  const errors = [], requests = [];
  let fail, timer = null;
  const failed = new Promise((_, rej) => { fail = rej; });
  const trip = (ms) => { if (!timer) timer = setTimeout(() => fail(new Error('stage-setup')), ms); };
  const onError = (e) => { errors.push(`${e.name || 'Error'}: ${e.message}`); trip(150); };
  const onReq = (status, r) => {
    const u = r.url();
    if (/\/favicon\.ico$/.test(u) || requests.some((x) => x.url === u)) return; // a 404 is followed by requestfailed ERR_ABORTED for the same url
    requests.push({ url: u, what: `${status} ${short(u)} (${r.resourceType()})` }); trip(GRACE_MS);
  };
  const onResponse = (r) => { if (r.status() >= 400) onReq(r.status(), r.request()); };
  const onFailed = (r) => onReq(r.failure()?.errorText || 'failed', r);
  // Window error events carry the file:line that Playwright's pageerror drops for module syntax errors.
  await page.addInitScript(() => { window.__stageErrors = []; addEventListener('error', (e) => { try { window.__stageErrors.push({ m: e.message, f: e.filename, l: e.lineno, c: e.colno, src: e.target && (e.target.src || e.target.href) }); } catch {} }, true); });
  page.on('pageerror', onError); page.on('response', onResponse); page.on('requestfailed', onFailed);
  const off = () => { clearTimeout(timer); page.off('pageerror', onError); page.off('response', onResponse); page.off('requestfailed', onFailed); };
  try {
    const load = (async () => { await page.goto(url); await page.waitForFunction(() => window.ready === true, null, { timeout }); })();
    load.catch(() => {}); // when a fast failure wins the race, the abandoned wait must not surface as an unhandled rejection
    await Promise.race([failed, load]);
    off();
  } catch (e) {
    off();
    const secs = ((Date.now() - t0) / 1000).toFixed(1);
    if (e.message !== 'stage-setup' && !/Timeout/i.test(e.name + e.message) && !errors.length && !requests.length) throw e;
    let where = [];
    try { where = await page.evaluate(() => window.__stageErrors || []); } catch {}
    const lines = [errors.length || requests.length
      ? `stage setup failed before window.ready (${secs} s) for part ${part}`
      : `stage not ready after ${secs} s with no page error or failed request, for part ${part}`];
    for (const m of errors) lines.push(`  page error: ${m}`);
    for (const w of where) if (w.f && w.l) lines.push(`    at ${short(w.f)}:${w.l}:${w.c}`);
    for (const r of requests) lines.push(`  failed request: ${r.what}`);
    const err = new Error(lines.join('\n')); err.stageSetup = true; throw err;
  }
}

// Print a stage failure and exit non-zero, closing the browser and server first (capped at 5 s so a stuck close cannot hang).
export async function exitStageFailure(e, cleanup = async () => {}) {
  console.error(e.stageSetup ? e.message : `stage failed: ${e.stack || e}`);
  await Promise.race([Promise.resolve().then(cleanup).catch(() => {}), new Promise((r) => setTimeout(r, 5000))]);
  process.exit(1);
}
