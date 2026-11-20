import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { assignModel, assignTeam, connectionsNeeded, paidChoices, OPTIONS } from '../engine/models.mjs';
import { QUESTIONS, nextQuestion, validateAnswer, draftBlueprint, profileFrom, progress, MIN_AI_BUDGET_INR } from '../engine/onboarding.mjs';
import { PLANS, estimateJob, chargeForCall, monthlyBill, serverShare, walletBalance, walletOk, usdToInr, foundersToCover } from '../engine/billing.mjs';

const catalog = JSON.parse(readFileSync(new URL('../engine/catalog.json', import.meta.url), 'utf8'));

test('no model version ids in the routing table (house rule)', () => {
  const src = readFileSync(new URL('../engine/models.mjs', import.meta.url), 'utf8');
  assert.equal(/claude-(opus|sonnet|haiku|fable)-\d/.test(src), false);
  assert.ok(OPTIONS.every((o) => !/\d-\d/.test(o.id)));
});

test('Base plan: every agent on free models, own free accounts first; the checker never weaker; paid only when allowed', () => {
  const none = assignModel({ id: 'boss' }, { tier: 'free-first', connected: new Set(['ivai-pool']) });
  assert.equal(none.text, 'open:ivai-pool', 'nothing connected: the IV-AI shared pool');
  const gem = assignModel({ id: 'a', roleId: 'copywriter' }, { tier: 'free-first', connected: new Set(['ivai-pool', 'google-ai-studio', 'anthropic']), allowPaid: true });
  assert.equal(gem.text, 'open:gemini-free', 'free-first never picks a paid model by itself, even with a key');
  const kaizen = assignModel({ id: 'kaizen' }, { tier: 'premium', connected: new Set(['openrouter', 'anthropic']), allowPaid: true });
  assert.equal(kaizen.text, 'open:openrouter-free', 'IV-Kaizen runs on the best free model on every plan');
  const ceo = assignModel({ id: 'boss' }, { tier: 'balanced', connected: new Set(['anthropic']), allowPaid: true });
  assert.equal(ceo.text, 'claude:opus');
  assert.equal(ceo.effort, 'high');
  const noPaid = assignModel({ id: 'boss' }, { tier: 'balanced', connected: new Set(['anthropic', 'ivai-pool']), allowPaid: false });
  assert.equal(noPaid.text, 'open:ivai-pool', 'paid models need permission');
  const job = assignTeam([{ id: 'qa' }, { id: 'a1', roleId: 'copywriter' }], { tier: 'free-first', connected: new Set(['ivai-pool', 'anthropic']), allowPaid: true, prefer: 'claude:fable' });
  assert.equal(job.a1.text, 'claude:fable', 'the model the founder picked for this job');
  assert.equal(job.qa.text, 'claude:fable', 'the checker is raised to match');
  const design = assignModel({ id: 'd', roleId: 'designer', title: 'Designer' }, { tier: 'free-first' });
  assert.equal(design.media.image, 'img:craft', 'free image tools on the Base plan');
  const needed = connectionsNeeded({ x: gem }, new Set(['google-ai-studio']));
  assert.ok(['google-ai-studio', 'zai', 'openrouter', 'groq'].every((id) => needed.some((c) => c.id === id)), 'the free accounts are always suggested');
  assert.equal(needed.find((c) => c.id === 'google-ai-studio').connected, true);
  const choices = paidChoices({ cap: 'write' }).map((o) => o.id);
  assert.ok(choices.indexOf('value:kimi') < choices.indexOf('claude:opus') && choices.at(-1) === 'claude:fable', 'cheapest first, Fable last');
});

test('onboarding asks before assuming, validates answers and enforces the AI budget minimum', () => {
  const a = {};
  assert.equal(nextQuestion(a).id, 'businessName');
  const budget = QUESTIONS.find((q) => q.id === 'aiBudget');
  assert.equal(validateAnswer(budget, '-5').ok, false);
  assert.equal(validateAnswer(budget, '₹3,000').value, 3000);
  assert.deepEqual(validateAnswer(QUESTIONS.find((q) => q.id === 'departments'), ['finance', 'tax', 'bogus']).value, ['finance', 'tax']);
  assert.equal(validateAnswer(QUESTIONS.find((q) => q.id === 'gst'), 'Not sure if I need to').value, 'unsure');
  assert.equal(progress({ tier: 'free-first' }).total, QUESTIONS.length - 1, 'extras budget is skipped on free-first');
  assert.equal(MIN_AI_BUDGET_INR, 0, 'paid AI is optional on the Base plan');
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

test('billing: ₹499 Base plan; credits charged at actuals + 5% against a hold; break-even maths', () => {
  assert.equal(PLANS.base.inr, 499);
  const est = estimateJob({ tasks: 3, prices: [2, 10], usdInr: 85 });
  assert.ok(est.likelyInr > 0 && est.maxInr >= est.likelyInr * 2);
  assert.equal(estimateJob({ tasks: 3, prices: null, usdInr: 85 }), null, 'no price, no estimate');
  const c = chargeForCall({ costUsd: 0.1, usdInr: 85 });
  assert.deepEqual([c.llmInr, c.feeInr, c.totalInr], [8.5, 0.43, 8.93]);
  const w = walletBalance([
    { type: 'wallet.topup', data: { inr: 500 } },
    { type: 'wallet.hold', data: { requestId: 'r1', inr: 100 } },
    { type: 'wallet.charge', data: { requestId: 'r1', inr: 30 } },
  ]);
  assert.deepEqual([w.balanceInr, w.reservedInr, w.availableInr], [470, 70, 400]);
  const done = walletBalance([{ type: 'wallet.topup', data: { inr: 500 } }, { type: 'wallet.hold', data: { requestId: 'r1', inr: 100 } }, { type: 'wallet.charge', data: { requestId: 'r1', inr: 30 } }, { type: 'wallet.release', data: { requestId: 'r1', inr: 70 } }]);
  assert.equal(done.availableInr, 470);
  const bill = monthlyBill({ creditsInr: 525 });
  assert.equal(bill.lines.feeInr, 25);
  assert.equal(bill.ivaiRevenue, 524);
  assert.equal(serverShare({ serverCostInr: 4000, tenants: 20 }), 200);
  assert.equal(foundersToCover({ monthlyCostInr: 10000 }), 21, '₹10,000 a month is covered by 21 Base plans');
  assert.throws(() => usdToInr(1));
  assert.equal(walletOk(0), false);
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
