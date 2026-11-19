import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Office, sanitizePlan } from '../engine/harness.mjs';
import { MemoryStore, reduce } from '../engine/state.mjs';
import { runHooks } from '../engine/hooks.mjs';
import { createDemoProvider } from '../engine/providers/demo.mjs';
import { createClaudeProvider } from '../engine/providers/claude.mjs';

const idle = (office) => office.waitFor((s) => Object.values(s.requests).every((r) => ['delivered', 'failed'].includes(r.status)));

test('a request runs end to end: plan, desks, QA, rework, delivery, approvals, memory', async () => {
  const office = await new Office({ store: new MemoryStore(), provider: createDemoProvider() }).init();
  await office.configure({ businessName: 'Chai Corner', about: 'A tea cafe' });
  const r = await office.say('Plan the launch of our new monsoon menu on Instagram with a reel');
  assert.equal(r.kind, 'work');
  await idle(office);
  const s = office.state;
  const req = s.requests[r.requestId];
  assert.equal(req.status, 'delivered');
  const tasks = req.taskIds.map((id) => s.tasks[id]);
  assert.ok(tasks.length >= 3, 'plan has several desks');
  assert.equal(tasks[0].owner, 'research');
  assert.ok(tasks.every((t) => t.status === 'done'), 'every task passed QA');
  const reworked = tasks.find((t) => t.key === 'k2');
  assert.equal(reworked.attempts, 2, 'the scripted miss went through the rework loop');
  assert.equal(reworked.history[0].pass, false);
  assert.ok(Object.values(s.approvals).some((a) => a.status === 'pending'), 'outbound actions wait for approval');
  assert.ok((s.memory.research || []).length >= 1, 'lessons were filed');
  assert.ok(s.mail.some((m) => m.to === 'qa'), 'work was mailed to QA');
  // Dependency order: nothing started before research finished.
  const events = await office.store.load();
  const researchDone = events.findIndex((e) => e.type === 'task.done' && e.data.taskId === tasks[0].id);
  const firstOther = events.findIndex((e) => e.type === 'task.started' && e.data.taskId !== tasks[0].id);
  assert.ok(researchDone < firstOther, 'deps respected');
});

test('chat with the boss stays chat; approvals can be decided', async () => {
  const office = await new Office({ store: new MemoryStore(), provider: createDemoProvider() }).init();
  const r = await office.say('hi there');
  assert.equal(r.kind, 'chat');
  assert.equal(office.state.chats.boss.at(-1).from, 'boss');
  const id = await office.submitRequest('Write a proposal for a wedding client');
  await idle(office);
  const ap = Object.values(office.state.approvals).find((a) => a.requestId === id);
  assert.ok(ap);
  await office.decide(ap.id, 'rejected');
  assert.equal(office.state.approvals[ap.id].status, 'rejected');
  await assert.rejects(office.decide(ap.id, 'approved'));
});

test('a task that keeps failing QA is blocked, and work that needs it is blocked too', async () => {
  const p = createDemoProvider();
  p.check = async ({ task }) => ({ pass: task.key !== 'k1', criteria: [], fix: 'not good enough' });
  const office = await new Office({ store: new MemoryStore(), provider: p }).init();
  const id = await office.submitRequest('Research our market and write social posts');
  await idle(office);
  const tasks = office.state.requests[id].taskIds.map((t) => office.state.tasks[t]);
  assert.equal(tasks[0].status, 'blocked');
  assert.equal(tasks[0].attempts, 2);
  assert.ok(tasks.slice(1).every((t) => t.status === 'blocked'));
  assert.equal(office.state.requests[id].status, 'delivered');
});

test('hook failures go back to the maker without a checker call', async () => {
  const p = createDemoProvider();
  let checks = 0;
  const check = p.check; p.check = async (a) => { checks++; return check(a); };
  p.make = async ({ task }) => ({ deliverable: 'too short', handoff: '', lessons: [] });
  const office = await new Office({ store: new MemoryStore(), provider: p }).init();
  const id = await office.submitRequest('Write an FAQ for our support team');
  await idle(office);
  assert.equal(checks, 0);
  assert.ok(office.state.requests[id].taskIds.every((t) => office.state.tasks[t].status === 'blocked'));
});

test('the budget breaker pauses the office until the owner raises it', async () => {
  const p = createDemoProvider();
  const make = p.make; p.make = async (a) => ({ ...(await make(a)), usage: { inputTokens: 1000, outputTokens: 1000, costUsd: 0.6 } });
  const office = await new Office({ store: new MemoryStore(), provider: p, config: { budgetUsd: 1 } }).init();
  const id = await office.submitRequest('Plan our launch campaign with a reel and a landing page design');
  await office.waitFor((s) => s.halted);
  assert.equal(office.state.approvals.budget.status, 'pending');
  await office.decide('budget', 'approved');
  assert.equal(office.budget(), 2);
  // It halts again at $2; approve again until done.
  for (let i = 0; i < 5 && office.state.requests[id].status !== 'delivered'; i++) {
    await Promise.race([idle(office), office.waitFor((s) => s.halted)]);
    if (office.state.halted) await office.decide('budget', 'approved');
  }
  await idle(office);
  assert.equal(office.state.requests[id].status, 'delivered');
});

test('state is a replay of the log, and an interrupted office resumes', async () => {
  const store = new MemoryStore();
  let calls = 0;
  const p = createDemoProvider();
  const make = p.make;
  p.make = async (a) => { calls++; if (calls === 2) return new Promise(() => {}); return make(a); }; // hang mid-run
  const office = await new Office({ store, provider: p }).init();
  const id = await office.submitRequest('Write a hiring plan for a barista');
  await office.waitFor((s) => Object.values(s.tasks).some((t) => t.status === 'doing' && t.key !== 'k1'));
  // "Crash": a fresh office on the same log with a healthy provider.
  const replayed = reduce(await store.load());
  assert.deepEqual(Object.keys(replayed.tasks).sort(), Object.keys(office.state.tasks).sort());
  const office2 = await new Office({ store: new MemoryStore(await store.load()), provider: createDemoProvider() }).init();
  await idle(office2);
  assert.equal(office2.state.requests[id].status, 'delivered');
});

test('resolveModel picks the newest Opus the key can see (fake client)', async () => {
  const { resolveModel } = await import('../engine/providers/claude.mjs');
  const list = [
    { id: 'x-sonnet-9', created_at: '2026-10-01T00:00:00Z' },
    { id: 'x-opus-old', created_at: '2026-01-01T00:00:00Z' },
    { id: 'x-opus-new', created_at: '2026-09-01T00:00:00Z' },
  ];
  const fake = { models: { list: async function* () { yield* list; } } };
  assert.equal(await resolveModel(fake), 'x-opus-new');
  await assert.rejects(resolveModel({ models: { list: async function* () { yield list[0]; } } }), /OFFICE_MODEL/);
});

test('sanitizePlan clamps size, desks and dependency cycles', () => {
  const plan = sanitizePlan([
    { key: 'a', title: 'A', dept: 'marketing', deps: ['b'], acceptance: [] },
    { key: 'b', title: 'B', dept: 'not-a-desk', deps: ['a', 'b'], acceptance: ['x'] },
    { key: 'b', title: 'dup', dept: 'sales' },
    ...Array.from({ length: 10 }, (_, i) => ({ key: `z${i}`, title: 'z', dept: 'data' })),
  ], 4);
  assert.equal(plan.length, 3); // dup dropped, then capped
  assert.deepEqual(plan[0].deps, []);         // forward dep removed
  assert.equal(plan[1].dept, 'research');     // unknown desk -> research
  assert.deepEqual(plan[1].deps, ['a']);      // self-dep removed
  assert.ok(plan[0].acceptance.length > 0);   // never without criteria
});

test('hooks catch empty work, placeholders and unsourced numbers', () => {
  const task = { acceptance: ['x'] };
  assert.equal(runHooks('', task).pass, false);
  assert.equal(runHooks(`# T\n\n${'word '.repeat(70)} TODO`, task).pass, false);
  const r = runHooks(`# T\n\nSales grew 40% last year.\n\n${'word '.repeat(70)}`, task);
  assert.equal(r.pass, true);
  assert.equal(r.checks.find((c) => c.id === 'sourced-numbers').ok, false);
  assert.equal(runHooks(`# T\n\nSales grew 40% (source: our ledger).\n\n${'word '.repeat(70)}`, task).checks.find((c) => c.id === 'sourced-numbers').ok, true);
});

test('the Claude provider sends structured requests with fallbacks and meters cost (fake client, no network)', async () => {
  const sent = [];
  const fake = { beta: { messages: {
    parse: async (req) => { sent.push(req); return { stop_reason: 'end_turn', usage: { input_tokens: 1000, output_tokens: 500 },
      parsed_output: { summary: 's', tasks: [{ key: 'k1', title: 't', dept: 'research', brief: 'b', acceptance: ['a'], deps: [], external_action: null }] } }; },
    create: async (req) => { sent.push(req); return { stop_reason: 'end_turn', usage: { input_tokens: 10, output_tokens: 10 }, content: [{ type: 'text', text: 'hello' }] }; },
  } } };
  assert.throws(() => createClaudeProvider({ client: fake, model: 'test-model' }), /prices/);
  assert.throws(() => createClaudeProvider({ client: fake, prices: [4, 20] }), /model/);
  const p = createClaudeProvider({ client: fake, model: 'test-model', prices: [4, 20] });
  const out = await p.plan({ office: { businessName: 'X' }, request: 'r', desks: [], maxTasks: 3 });
  assert.equal(out.tasks[0].dept, 'research');
  assert.equal(sent[0].model, 'test-model');
  assert.equal(sent[0].fallbacks, 'default');
  assert.deepEqual(sent[0].betas, ['server-side-fallback-2026-07-01']);
  assert.equal(sent[0].output_config.effort, 'high');
  assert.ok(sent[0].output_config.format, 'structured output format set');
  assert.ok(Math.abs(out.usage.costUsd - (1000 * 4 + 500 * 20) / 1e6) < 1e-12);
  const refused = createClaudeProvider({ model: 'test-model', prices: [4, 20], client: { beta: { messages: { parse: async () => ({ stop_reason: 'refusal', usage: {}, parsed_output: null }) } } } });
  await assert.rejects(refused.plan({ office: {}, request: 'r', desks: [], maxTasks: 3 }), /declined/);
  const chat = await p.chat({ office: {}, agent: { name: 'IV-Buzz', title: 't', does: 'd' }, message: 'hi', history: [], memory: [] });
  assert.equal(chat.reply, 'hello');
});
