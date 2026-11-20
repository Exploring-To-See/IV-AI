// Browser smoke test of the IV-AI platform (demo engine, no spend). Start a server first:
//   DATA_DIR=<tmp> OFFICE_PACE_MS=200 OFFICE_WALLET_DEV=1 OFFICE_SERVER_COST_INR=4000 node server.mjs
//   OFFICE_URL=http://localhost:8787 DATA_DIR=<tmp> node test/smoke.mjs [outDir]
// The operator creates an office; the founder logs in, answers Ishu's interview (the cards in
// chat), approves the blueprint, gives work, sees it delivered and reviewed, recharges the wallet.
import { createRequire } from 'node:module';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

const { chromium } = await import('playwright').catch(() => createRequire(import.meta.url)('playwright'));
const url = process.env.OFFICE_URL || 'http://localhost:8787';
const admin = (await readFile(join(process.env.DATA_DIR, 'admin-token'), 'utf8')).trim();
const out = process.argv[2] || '.';
const errors = [];

const created = await (await fetch(`${url}/api/admin/tenants`, { method: 'POST', headers: { Authorization: `Bearer ${admin}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ name: 'Kolkata Kurtis (smoke)' }) })).json();
const token = created.token;
const answers = {
  businessName: 'Kolkata Kurtis', what: 'Handloom kurtis for women in metros', where: 'Kolkata, West Bengal; customers across India',
  goals: 'Launch on Meesho; sort out GST; double Instagram sales', way: 'Honest, warm, handmade first', never: 'Never call machine-made fabric handloom', aiBudget: '500', extras: '0',
};
const one = { stage: 'Running with steady customers', teamSize: '2 to 5', entity: 'Sole proprietorship', gst: 'Not sure if I need to', approvals: 'Ask me about money and anything public; run the team yourself', tier: 'Free models; ask me before any paid job (recommended)' };
const many = { kind: ['Physical goods'], books: ['Excel or Google Sheets'], channels: ['Instagram', 'WhatsApp'], departments: ['Marketing & social media', 'Finance & accounts', 'Operations, inventory & delivery'], people: ['Suppliers or manufacturers'], language: ['English', 'Hinglish'] };

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(String(e)));
await page.goto(url);
await page.fill('#tok', token);
await page.click('#loginForm button');
await page.waitForSelector('#composer textarea');

// Ishu's interview: tap the option cards, type the free answers.
let steps = 0;
for (; steps < 30; steps++) {
  const last = await page.evaluate(() => [...document.querySelectorAll('#viewBody .msg .bubble')].at(-1)?.textContent || '');
  if (/Here is the team I propose/.test(last)) break;
  if (/Give me a moment/.test(last)) {
    await page.waitForFunction(() => /Here is the team I propose/.test(document.querySelector('#viewBody').textContent), null, { timeout: 60000 });
    break;
  }
  const qid = await page.evaluate(() => document.querySelector('#viewBody [data-q]')?.dataset.q || (document.querySelector('#viewBody [data-answer-many]')?.dataset.answerMany) || null);
  const before = await page.evaluate(() => document.querySelectorAll('#viewBody .msg').length);
  if (qid && one[qid]) await page.click(`#viewBody button[data-q="${qid}"]:text-is("${one[qid]}")`);
  else if (qid && many[qid]) {
    for (const l of many[qid]) await page.click(`#viewBody button[data-pick]:has-text("${l}")`);
    await page.click('#viewBody [data-answer-many]');
  } else {
    const ask = last;
    const key = Object.keys(answers).find((k) => ({ businessName: /called/, what: /what do you sell/, where: /city and state/, goals: /three things/, way: /How do you want/, never: /never do/, aiBudget: /keep for paid models/, extras: /paid tools/ })[k]?.test(ask));
    if (!key) throw new Error(`Unexpected question: ${ask.slice(0, 80)}`);
    await page.fill('#composer textarea', answers[key]);
    await page.click('#composer button');
  }
  await page.waitForFunction((n) => document.querySelectorAll('#viewBody .msg').length > n, before, { timeout: 20000 });
}
await page.screenshot({ path: `${out}/platform-blueprint.png` });
await page.click('[data-tab="approvals"]');
await page.click('[data-decide="blueprint"][data-d="approved"]');
await page.waitForFunction(() => document.querySelector('#ticker').textContent.includes('joined as'), null, { timeout: 30000 });
await page.click('[data-tab="chat"]');
await page.waitForSelector('#viewBody [data-suggest]', { timeout: 30000 });
await page.fill('#composer textarea', 'Plan this month of Instagram posts for our new summer range');
await page.click('#composer button');
await page.waitForFunction(() => document.querySelector('#ticker').textContent.includes('handed'), null, { timeout: 60000 });
await page.screenshot({ path: `${out}/platform-working.png` });
await page.waitForFunction(() => /Retrospective/.test(document.querySelector('#ticker').textContent), null, { timeout: 180000 });
// The living brief: Ishu and the founder agree targets; the founder adds one and marks it.
await page.click('[data-tab="chat"]');
await page.fill('#composer textarea', 'Our target is to reach 300 orders a month by March.');
await page.click('#composer button');
await page.click('[data-tab="brief"]');
await page.waitForFunction(() => /300 orders/.test(document.querySelector('#viewBody').textContent), null, { timeout: 30000 });
await page.fill('#f-target', 'Get GST registration done');
await page.fill('#f-target-by', 'December');
await page.click('#targetForm button');
await page.waitForFunction(() => /Get GST registration done/.test(document.querySelector('#viewBody').textContent), null, { timeout: 10000 });
await page.click('#viewBody [data-status="met"]');
await page.waitForFunction(() => /Met or dropped/.test(document.querySelector('#viewBody').textContent), null, { timeout: 10000 });
const briefText = await page.textContent('#viewBody');
await page.screenshot({ path: `${out}/platform-brief.png` });
await page.click('[data-tab="team"]');
const runsOn = await page.textContent('#viewBody');
await page.screenshot({ path: `${out}/platform-team.png` });
await page.click('[data-tab="office"]');
await page.waitForSelector('#topupForm');
await page.fill('#f-topup', '500');
await page.click('#topupForm button');
await page.waitForFunction(() => /Wallet balance[\s\S]*₹500/.test(document.querySelector('#viewBody').textContent), null, { timeout: 10000 });
const officeText = await page.textContent('#viewBody');
await page.screenshot({ path: `${out}/platform-office.png`, fullPage: false });
await page.click('[data-tab="log"]');
const log = await page.textContent('#viewBody');

const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
phone.on('pageerror', (e) => errors.push(String(e)));
await phone.goto(url);
await phone.evaluate((t) => localStorage.setItem('ivai-office-token', t), token);
await phone.reload();
await phone.waitForSelector('#composer textarea');
await phone.waitForTimeout(1200);
const overflow = await phone.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
await phone.screenshot({ path: `${out}/platform-phone.png` });
await browser.close();

const result = {
  interviewSteps: steps,
  blueprintApproved: log.includes('designed the company'),
  questionRaised: log.includes('asked the founder'),
  reworkSeen: log.includes('sent') && log.includes('back'),
  retroHeld: log.includes('Retrospective'),
  modelsShown: /Runs on: .*Claude Opus/.test(runsOn) || runsOn.includes('Runs on:'),
  walletRecharged: log.includes('Wallet recharged'),
  briefTargets: /300 orders/.test(briefText) && /Get GST registration done/.test(briefText),
  basePlanShown: /₹499/.test(officeText),
  phoneHorizontalOverflow: overflow,
  consoleErrors: errors.filter((e) => !/402|Payment Required/.test(e)),
};
console.log(JSON.stringify(result, null, 2));
const ok = result.blueprintApproved && result.retroHeld && result.reworkSeen && result.modelsShown && result.walletRecharged && result.briefTargets && result.basePlanShown && !overflow && !result.consoleErrors.length;
process.exit(ok ? 0 : 1);
