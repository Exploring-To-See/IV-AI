// Operator tool for the IV-AI platform. Run it while the server is STOPPED (both write the same files).
//   node scripts/tenant.mjs create "<business name>"     prints the founder's owner token (shown once)
//   node scripts/tenant.mjs list
//   node scripts/tenant.mjs seed-ishu                     creates IV-AI's own office ("ishu-ai") from
//                                                         productions/ishu-ai/onboarding-answers.json;
//                                                         Ishu drafts the blueprint; Ishan approves it in the dashboard
//   node scripts/tenant.mjs credit <tenant> <inr> <ref>   records a wallet top-up paid outside the app (UPI, bank)
// DATA_DIR as for the server (default apps/office/data).

import { readFile } from 'node:fs/promises';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Platform } from '../platform.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DATA_DIR = process.env.DATA_DIR || join(ROOT, 'data');
const catalog = JSON.parse(await readFile(join(ROOT, 'engine', 'catalog.json'), 'utf8'));
const platform = await new Platform({ dataDir: DATA_DIR, env: { ...process.env, OFFICE_PACE_MS: '0' }, catalog }).init();
const [cmd, ...args] = process.argv.slice(2);

if (cmd === 'create') {
  const name = args.join(' ').trim();
  if (!name) throw new Error('Usage: create "<business name>"');
  const { tenant, token } = await platform.createTenant(name);
  console.log(`Office "${tenant.name}" created as ${tenant.id}.\nOwner token (give it to the founder once; it is not stored): ${token}`);
} else if (cmd === 'list') {
  for (const t of platform.tenants.values()) {
    const b = await platform.billing(t.id);
    console.log(`${t.id.padEnd(24)} ${t.name.padEnd(36)} wallet ₹${b.balanceInr}  connected: ${Object.keys(t.secrets || {}).join(', ') || '-'}`);
  }
} else if (cmd === 'seed-ishu') {
  const answers = JSON.parse(await readFile(join(ROOT, '..', '..', 'productions', 'ishu-ai', 'onboarding-answers.json'), 'utf8'));
  delete answers._note; delete answers._confirm;
  if (platform.tenants.has('ishu-ai')) throw new Error('ishu-ai already exists');
  const { token } = await platform.createTenant(answers.businessName, { id: 'ishu-ai', internal: true });
  const office = await platform.office('ishu-ai');
  await office.onboardWith(answers, { approve: false });
  console.log(`IV-AI's own office (ishu-ai) is onboarded; Ishu's blueprint waits for your approval in the dashboard.\nOwner token (shown once): ${token}`);
} else if (cmd === 'credit') {
  const [id, inr, ...ref] = args;
  if (!platform.tenants.has(id) || !(Number(inr) > 0)) throw new Error('Usage: credit <tenant> <inr> <reference>');
  await platform.topup(id, Number(inr), ref.join(' ') || 'manual');
  console.log(`Credited ₹${inr} to ${id}. Balance: ₹${(await platform.billing(id)).balanceInr}`);
} else {
  console.log('Commands: create "<name>" | list | seed-ishu | credit <tenant> <inr> <ref>');
}
process.exit(0);
