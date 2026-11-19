import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { assignModel, assignTeam, connectionsNeeded, OPTIONS } from '../engine/models.mjs';
import { QUESTIONS, nextQuestion, validateAnswer, draftBlueprint, profileFrom, progress, MIN_AI_BUDGET_INR } from '../engine/onboarding.mjs';
import { monthlyBill, serverShare, periodCharges, walletBalance, walletOk, usdToInr, foundersToCover } from '../engine/billing.mjs';

const catalog = JSON.parse(readFileSync(new URL('../engine/catalog.json', import.meta.url), 'utf8'));

test('no model version ids in the routing table (house rule)', () => {
  const src = readFileSync(new URL('../engine/models.mjs', import.meta.url), 'utf8');
  assert.equal(/claude-(opus|sonnet|haiku|fable)-\d/.test(src), false);
  assert.ok(OPTIONS.every((o) => !/\d-\d/.test(o.id)));
});

test('Ishu is always Opus at high effort; the checker is never weaker than the makers', () => {
  for (const tier of ['free-first', 'balanced', 'premium']) {
    const a = assignModel({ id: 'boss' }, { tier });
    assert.equal(a.text, 'claude:opus');
    assert.equal(a.effort, 'high');
  }
  const team = assignTeam([{ id: 'qa' }, { id: 'a1', roleId: 'copywriter' }, { id: 'a2', roleId: 'frontend-lead' }], { tier: 'premium' });
  assert.equal(team.a1.text, 'claude:opus');
  assert.equal(team.qa.text, 'claude:opus');
});

test('free-first uses free models only when connected, else falls back to Claude', () => {
  const none = assignModel({ id: 'a', roleId: 'copywriter' }, { tier: 'free-first', connected: new Set(['anthropic']) });
  assert.equal(none.text, 'claude:haiku');
  const gem = assignModel({ id: 'a', roleId: 'copywriter' }, { tier: 'free-first', connected: new Set(['anthropic', 'google-ai-studio']) });
  assert.equal(gem.text, 'open:gemini-free');
  const kaizen = assignModel({ id: 'kaizen' }, { tier: 'balanced', connected: new Set(['anthropic', 'openrouter']) });
  assert.equal(kaizen.text, 'open:openrouter-free', 'the self-improvement team uses the best free model available');
  const design = assignModel({ id: 'd', roleId: 'designer', title: 'Designer' }, { tier: 'balanced' });
  assert.ok(design.media.image, 'designers get an image model');
  const needed = connectionsNeeded({ x: gem });
  assert.ok(needed.some((c) => c.id === 'google-ai-studio') && needed.some((c) => c.id === 'anthropic' && c.required));
});

test('onboarding asks before assuming, validates answers and enforces the AI budget minimum', () => {
  const a = {};
  assert.equal(nextQuestion(a).id, 'businessName');
  const budget = QUESTIONS.find((q) => q.id === 'aiBudget');
  assert.equal(validateAnswer(budget, '1,000').ok, false);
  assert.equal(validateAnswer(budget, '₹3,000').value, 3000);
  assert.deepEqual(validateAnswer(QUESTIONS.find((q) => q.id === 'departments'), ['finance', 'tax', 'bogus']).value, ['finance', 'tax']);
  assert.equal(validateAnswer(QUESTIONS.find((q) => q.id === 'gst'), 'Not sure if I need to').value, 'unsure');
  assert.equal(progress({ tier: 'free-first' }).total, QUESTIONS.length - 1, 'extras budget is skipped on free-first');
  assert.equal(MIN_AI_BUDGET_INR, 2500);
});

test('a blueprint comes from the answers: departments, roles from the catalog, real people to find', () => {
  const answers = { businessName: 'Kolkata Kurtis', what: 'Handloom kurtis to women in metros', kind: ['goods'], where: 'Kolkata, West Bengal; customers across India', stage: 'running', teamSize: '2-5',
    entity: 'proprietor', gst: 'unsure', books: ['sheets'], channels: ['instagram', 'whatsapp', 'marketplace'], goals: 'Launch on Meesho; fix GST; double Instagram sales',
    departments: ['marketing', 'finance', 'operations'], people: ['suppliers'], language: ['english', 'hinglish'], way: 'Honest, warm, handmade first', never: 'Never call machine-made handloom', approvals: 'money', aiBudget: 4000, tier: 'balanced', extras: 0 };
  const bp = draftBlueprint(answers, catalog);
  assert.ok(bp.departments.includes('tax'), 'GST unsure -> a tax desk');
  assert.ok(bp.departments.includes('sourcing'), 'suppliers wanted -> a sourcing desk');
  const ids = new Set(catalog.roles.map((r) => r.id));
  assert.ok(bp.hires.length >= 4 && bp.hires.every((h) => ids.has(h.roleId)));
  assert.ok(bp.vendors.some((v) => /chartered accountant/i.test(v)));
  const p = profileFrom(answers);
  assert.match(p.rules, /Never call machine-made handloom/);
  assert.equal(p.aiBudgetInr, 4000);
});

test('billing: founders pay providers directly; the wallet covers server share, 5% fee and GST', () => {
  const share = serverShare({ serverCostInr: 4000, tenants: 20, floorInr: 150 });
  assert.equal(share, 200);
  const bill = monthlyBill({ aiInr: 2500, extrasInr: 500, serverShareInr: share });
  assert.equal(bill.paidToProviders, 3000);
  assert.equal(bill.lines.feeInr, 160);           // 5% of 3,200
  assert.equal(bill.wallet, 360);
  assert.equal(bill.ivaiRevenue, 160);
  const gst = monthlyBill({ aiInr: 2500, serverShareInr: 200, settings: { gstRate: 0.18 } });
  assert.equal(gst.lines.gstInr, 0.18 * (200 + 135));
  assert.equal(monthlyBill({ aiInr: 2500, serverShareInr: 200, settings: { feeBase: 'server' } }).lines.feeInr, 10);
  const charges = periodCharges({ days: 15, serverShareMonthlyInr: 200, meteredInr: 1000 });
  assert.deepEqual(charges.map((c) => [c.kind, c.inr]), [['server', 100], ['fee', 55]]);
  const w = walletBalance([{ type: 'wallet.topup', data: { inr: 500 } }, { type: 'wallet.charge', data: { inr: 155 } }]);
  assert.equal(w.balanceInr, 345);
  assert.equal(walletOk(0), false);
  assert.throws(() => usdToInr(1));
  assert.equal(foundersToCover({ monthlyCostInr: 10000, avgFounderSpendInr: 3000 }), 67);
});

test('open-model provider: OpenAI-style request, schema-checked JSON, one retry (fake fetch, no network)', async () => {
  const { createOpenAICompatProvider } = await import('../engine/providers/openai-compatible.mjs');
  const sent = [];
  const replies = ['not json at all', JSON.stringify({ summary: 'ok', retrain: [], playbook: null, changes: [] })];
  const fetchImpl = async (url, init) => { sent.push({ url, body: JSON.parse(init.body), auth: init.headers.Authorization });
    return { ok: true, json: async () => ({ choices: [{ message: { content: replies.shift() } }], usage: { prompt_tokens: 10, completion_tokens: 5 } }) }; };
  const p = createOpenAICompatProvider({ name: 'gemini-free', baseUrl: 'https://example.test/v1', apiKey: 'k', model: 'test-model', fetchImpl });
  const out = await p.retro({ office: {}, request: null, tasks: [], team: [], playbooks: [], digest: '', seatsLeft: 3 });
  assert.equal(out.summary, 'ok');
  assert.equal(sent.length, 2, 'retried once after a bad reply');
  assert.equal(sent[0].url, 'https://example.test/v1/chat/completions');
  assert.equal(sent[0].body.response_format.type, 'json_object');
  assert.equal(sent[0].auth, 'Bearer k');
  assert.equal(out.usage.costUsd, 0, 'free models cost nothing on the meter');
});
