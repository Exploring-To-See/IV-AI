// Browser smoke test against a running server (demo engine, no spend):
//   OFFICE_URL=http://localhost:8787 OFFICE_TOKEN=... node test/smoke.mjs [outDir]
// Logs in, gives Ishu work, waits for delivery, opens a deliverable, approves an action,
// checks the console stayed clean, and saves screenshots (desktop + phone).
import { createRequire } from 'node:module';

// Use a local Playwright if installed, else a global one (require honours NODE_PATH).
const { chromium } = await import('playwright').catch(() => createRequire(import.meta.url)('playwright'));

const url = process.env.OFFICE_URL || 'http://localhost:8787';
const token = process.env.OFFICE_TOKEN;
const out = process.argv[2] || '.';
const errors = [];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
page.on('pageerror', (e) => errors.push(String(e)));
await page.goto(url);
await page.fill('#tok', token);
await page.click('#loginForm button');
await page.waitForSelector('#composer textarea');
await page.fill('#composer textarea', 'Plan the launch of our new monsoon menu on Instagram with a reel');
await page.click('#composer button');
await page.waitForFunction(() => document.querySelector('#ticker').textContent.includes('handed'), null, { timeout: 30000 });
await page.screenshot({ path: `${out}/office-working.png` });
await page.waitForFunction(() => document.querySelector('#ticker').textContent.includes('Ishu delivered'), null, { timeout: 120000 });
const sentBack = await page.evaluate(() => [...document.querySelectorAll('#ticker div')].length);
await page.click('[data-tab="inbox"]');
await page.click('#viewBody [data-open]');
await page.waitForSelector('#sheetBody .doc');
await page.screenshot({ path: `${out}/office-deliverable.png` });
await page.click('#closeSheet');
await page.click('[data-tab="approvals"]');
await page.click('[data-decide][data-d="approved"]');
await page.waitForFunction(() => document.querySelector('#viewBody').textContent.includes('approved'));
await page.waitForFunction(() => document.querySelector('#ticker').textContent.includes('Retrospective') || document.querySelector('#ticker').textContent.includes('retrospective'), null, { timeout: 60000 }).catch(() => {});
await page.click('[data-tab="log"]');
const log = await page.textContent('#viewBody');
await page.screenshot({ path: `${out}/office-log.png` });
await page.click('[data-tab="team"]');
await page.waitForSelector('#viewBody .mate');
const hiredCount = await page.$$eval('#viewBody .team', (teams) => (teams[1] ? teams[1].querySelectorAll('.mate').length : 0));
await page.screenshot({ path: `${out}/office-team.png` });

const phone = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
phone.on('pageerror', (e) => errors.push(String(e)));
await phone.goto(url);
await phone.evaluate((t) => localStorage.setItem('ivai-office-token', t), token);
await phone.reload();
await phone.waitForSelector('#composer textarea');
await phone.waitForTimeout(1500);
const overflow = await phone.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
await phone.screenshot({ path: `${out}/office-phone.png`, fullPage: false });
await browser.close();

const result = {
  delivered: true,
  reworkSeen: log.includes('sent') && log.includes('back'),
  approvalLogged: log.includes('You approved'),
  companyDesigned: log.includes('designed the company'),
  retroHeld: log.includes('Retrospective'),
  teamOnChart: hiredCount,
  phoneHorizontalOverflow: overflow,
  consoleErrors: errors,
  tickerLines: sentBack,
};
console.log(JSON.stringify(result, null, 2));
if (errors.length || overflow || !result.reworkSeen || !result.approvalLogged || !result.companyDesigned || !result.retroHeld || hiredCount < 3) process.exit(1);
