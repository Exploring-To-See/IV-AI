// IV-AI Office harness. The model decides what to write; the harness decides when,
// where and how (learn-harness-engineering's five subsystems):
//   Instructions  house rules + company policy (fixed) + each desk's playbook (trainable)
//                 + skill cards from the IV-AI library
//   State         append-only event log -> reduce() (state.mjs); resumable after a crash
//   Verification  deterministic hooks (hooks.mjs) + a separate checker agent (maker != checker)
//   Scope         one task per agent at a time, acceptance criteria required, capped plan
//                 size, a floor with a fixed number of seats
//   Lifecycle     brief in, handoff note + lessons out, filed to memory by the librarian
//
// The company is not fixed. Ishu designs it from the IV-AI catalog (roles, skills,
// workflows built from the repo) for this business, brings in contractors when a request
// needs a skill nobody has, and after every delivery runs a retrospective like a real
// company: retrains desks with their lessons and adopts good routines as playbooks
// (automatic, logged), and proposes hires, contractor conversions, promotions and
// retirements (owner approves, unless the owner lets Ishu run the org).
// Control plane from Munder Difflin's hive: the clone routes all mail, a circuit breaker,
// a spend budget and an approvals queue. Isomorphic: no Node imports.

import {
  CORE, BOSS_ID, MANAGER_ID, KAIZEN_ID, QA_ID, LIBRARIAN_ID, NOT_HIREABLE, MAX_STAFF, ACCENTS, ROLE_NAMES,
  findAgent, hiredAgents, activeAgents, freeSeat, roomFor, skillCards, catalogDigest,
} from './roster.mjs';
import { emptyState, apply } from './state.mjs';
import { runHooks } from './hooks.mjs';
import { assignModel, assignTeam, optionById, connectionsNeeded, paidChoices } from './models.mjs';
import { estimateJob, chargeForCall } from './billing.mjs';
import { nextGap, openAsk, briefDigest } from './brief.mjs';
import { QUESTIONS, nextQuestion, validateAnswer, profileFrom, progress } from './onboarding.mjs';

// Which agent does each model call (the router picks that agent's model).
const OP_AGENT = { converse: BOSS_ID, triage: BOSS_ID, blueprint: BOSS_ID, deliver: BOSS_ID, plan: MANAGER_ID, check: QA_ID, retro: KAIZEN_ID };

export const DEFAULT_CONFIG = {
  maxTasks: 6,              // scope: a request becomes at most this many tasks
  maxAttempts: 2,           // circuit breaker per task
  maxParallel: 4,           // desks working at once
  maxCallsPerRequest: 40,   // circuit breaker per request
  budgetUsd: 5,             // spend cap until the owner raises it
  paceMs: 0,                // pause between visible steps (demo mode uses it so you can watch)
  platformConnections: ['ivai-pool'],   // free capacity the platform gives every office
  creditAccounts: [],       // paid accounts IV-AI runs for wallet-billed jobs (e.g. 'anthropic', 'openai', 'moonshot')
  prices: {},               // { OPUS: [in, out], ... } $ per million tokens, from the operator's settings
  usdInr: 0,                // rupees per dollar for wallet charges, from the operator's settings
  feeRate: 0.05,            // the agentic fee on wallet-billed model usage
  foundingTeam: [3, 6],     // how many people Ishu hires to start the company
  minStaff: 2,              // Ishu never shrinks the company below this
};

const rid = (p) => `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
// Small isomorphic hash (FNV-1a, 32-bit) to tie a model.call event to its audit record.
const fnv1a = (s) => { let h = 0x811c9dc5; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193); } return (h >>> 0).toString(16).padStart(8, '0'); };
const slug = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 24) || 'agent';

export class Office {
  // provider: one provider for every call (demo mode, tests). providers: { anthropic, 'google-ai-studio',
  // openrouter, ollama } for live mode; each call goes to the provider of the model its agent is assigned.
  // audit: optional async (record) => void that stores every prompt a model saw (platform: calls.jsonl).
  constructor({ store, provider, providers = {}, creditProviders = {}, catalog = { roles: [], skills: [], workflows: [] }, config = {}, now = () => Date.now(), sleep, audit } = {}) {
    this.store = store;
    this.audit = audit || null;
    this.provider = provider;
    this.providers = providers;
    this.creditProviders = creditProviders;
    this.catalog = catalog;
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.now = now;
    this.sleep = sleep || ((ms) => new Promise((r) => setTimeout(r, ms)));
    this.state = emptyState();
    this.busy = new Set();
    this.waiters = new Set();
    this.running = new Set();
    this.calls = {};
    this.designing = null;
  }

  // ---------- lifecycle ----------
  async init() {
    const events = await this.store.load();
    for (const e of events) apply(this.state, e);
    for (const r of Object.values(this.state.requests)) {
      if (r.status === 'planning' || r.status === 'working') this.runRequest(r.id, { resume: true });
    }
    return this;
  }

  async emit(type, data = {}) {
    const e = { seq: this.state.seq + 1, type, at: this.now(), data };
    apply(this.state, e);
    await this.store.append(e);
    for (const w of [...this.waiters]) if (w.pred(this.state)) { this.waiters.delete(w); w.resolve(); }
    return e;
  }

  waitFor(pred) {
    if (pred(this.state)) return Promise.resolve();
    return new Promise((resolve) => this.waiters.add({ pred, resolve }));
  }

  async pace(mult = 1) { if (this.config.paceMs) await this.sleep(this.config.paceMs * mult); }
  // The AI budget in USD (usage is metered in USD): the founder's monthly rupee budget
  // converted at the operator's rate when both are known, else the configured cap.
  budget() {
    const p = this.state.profile || {};
    if (p.budgetUsd != null) return Number(p.budgetUsd);
    if (p.aiBudgetInr && this.config.usdInr) return p.aiBudgetInr / this.config.usdInr;
    return Number(this.config.budgetUsd);
  }

  // ---------- model routing ----------
  // Who can run what: the founder's own accounts, the platform's free pool, and (only for a
  // job whose spend the founder approved) IV-AI's paid accounts billed to the wallet.
  spendFor(requestId) {
    const s = requestId ? this.state.requests[requestId]?.spend : null;
    return s && s.choice && s.choice !== 'free' && !s.exhausted ? s : null;
  }
  routeOpts(requestId) {
    const p = this.state.profile || {};
    const spend = this.spendFor(requestId);
    const connected = new Set([...(p.connected || []), ...this.config.platformConnections, ...(spend ? this.config.creditAccounts : [])]);
    return { tier: p.tier || 'free-first', connected, allowPaid: true, prefer: spend ? spend.choice : null };
  }
  routeFor(agentId, requestId) {
    return assignModel(findAgent(this.state, agentId) || CORE[0], this.routeOpts(requestId));
  }
  teamModels(requestId) {
    return assignTeam(activeAgents(this.state), this.routeOpts(requestId));
  }
  // billed: 'own' (the founder's own account pays the provider), 'credits' (IV-AI's account,
  // deducted from the wallet with the agentic fee) or 'free'.
  providerFor(route, requestId) {
    const opt = optionById(route.text);
    const key = opt?.provider === 'anthropic' ? 'anthropic' : opt?.needs;
    const own = (this.state.profile?.connected || []).includes(key);
    if (own && this.providers[key]) return { provider: this.providers[key], route, billed: opt.free ? 'free' : 'own' };
    if (opt && !opt.free && this.spendFor(requestId)) return { provider: this.creditProviders[key] || this.provider, route, billed: 'credits' };
    if (opt && !opt.free) return this.providerFor({ ...route, text: 'open:ivai-pool' }, requestId);   // never spend without approval
    return { provider: this.providers[key] || this.providers['ivai-pool'] || this.provider, route, billed: 'free' };
  }
  billingSettings() { return { feeRate: this.config.feeRate ?? 0.05, gstRate: this.config.gstRate ?? 0 }; }

  // ---------- spend approval: paid models only on jobs the founder agrees to pay for ----------
  async spendGate(req) {
    const id = `spend_${req.id}`;
    if (this.state.requests[req.id]?.spend) return;
    if (!this.state.approvals[id]) {
      const p = this.state.profile || {};
      const avail = this.state.wallet.availableInr;
      if (p.spendMode === 'free-only' || !(avail > 0) || !(this.config.usdInr > 0)) return;
      const tasks = req.taskIds.length;
      const choices = paidChoices({ cap: 'write', available: new Set(this.config.creditAccounts) })
        .filter((o) => this.config.prices[o.priceKey])
        .map((o) => ({ id: o.id, label: o.label, tier: o.tier, benefits: o.benefits, ...estimateJob({ tasks, prices: this.config.prices[o.priceKey], usdInr: this.config.usdInr, settings: this.billingSettings() }) }))
        .map((c) => ({ ...c, affordable: c.maxInr <= avail }));
      if (!choices.length) return;
      const options = [{ id: 'free', label: 'Free models', tier: 'free', likelyInr: 0, maxInr: 0, affordable: true, benefits: '₹0. Fine for drafts and routine work; slower, and may need more of your edits.' }, ...choices];
      const fee = Math.round(this.billingSettings().feeRate * 100);
      await this.emit('approval.requested', { id, kind: 'spend', requestId: req.id, action: `How should the team run "${req.text.slice(0, 60)}"?`,
        reason: `Wallet: ₹${avail.toLocaleString('en-IN')} available. Paid models are charged at actual usage plus the ${fee}% agentic fee; the maximum is held and the rest returned.`, options });
      const auto = p.autoApproveInr && choices.find((c) => c.id === (p.defaultPaid || 'claude:sonnet') && c.affordable && c.maxInr <= p.autoApproveInr);
      if (auto) await this.decide(id, 'approved', 'auto-approve limit', auto.id);
      else await this.bossSays(`Before the team starts: this job can run free, or on a paid model from your wallet.\n${options.map((o) => `- **${o.label}**: ${o.maxInr ? `about ₹${o.likelyInr}, at most ₹${o.maxInr}` : '₹0'}. ${o.benefits}`).join('\n')}\n\nChoose in Approvals.`, req.id);
    }
    await this.waitFor((s) => !!s.requests[req.id]?.spend);
  }

  async decideSpend(a, decision, by, choice) {
    const opt = decision === 'approved' ? (a.options || []).find((o) => o.id === choice) : null;
    if (!opt || opt.id === 'free') {
      await this.emit('spend.decided', { requestId: a.requestId, choice: 'free', by });
      return this.bossSays('Running this job on free models.', a.requestId);
    }
    if (opt.maxInr > this.state.wallet.availableInr) {
      await this.emit('spend.decided', { requestId: a.requestId, choice: 'free', by, reason: 'wallet too low' });
      return this.bossSays(`Your wallet has ₹${this.state.wallet.availableInr}, less than the ₹${opt.maxInr} this needs at most, so the team runs on free models. Recharge to use ${opt.label}.`, a.requestId);
    }
    await this.emit('wallet.hold', { requestId: a.requestId, inr: opt.maxInr, choice: opt.id });
    await this.emit('spend.decided', { requestId: a.requestId, choice: opt.id, holdInr: opt.maxInr, by });
    return this.bossSays(`Approved: ${opt.label}, at most ₹${opt.maxInr} held. You pay only what the team actually uses, plus the fee.`, a.requestId);
  }

  // Meters a credits-billed call against the job's hold.
  async chargeCall(requestId, route, usage) {
    const opt = optionById(route.text);
    let costUsd = usage.costUsd || 0;
    const prices = this.config.prices[opt?.priceKey];
    if (!costUsd && prices) costUsd = ((usage.inputTokens || 0) * prices[0] + (usage.outputTokens || 0) * prices[1]) / 1e6;
    if (!(costUsd > 0) || !(this.config.usdInr > 0)) return;
    const c = chargeForCall({ costUsd, usdInr: this.config.usdInr, settings: this.billingSettings() });
    await this.emit('wallet.charge', { kind: 'llm', requestId, inr: c.llmInr, model: route.text });
    await this.emit('wallet.charge', { kind: 'fee', requestId, inr: c.feeInr });
    if (c.gstInr) await this.emit('wallet.charge', { kind: 'gst', requestId, inr: c.gstInr });
    const hold = this.state.wallet.holds[requestId];
    if (hold && hold.charged >= hold.inr && !this.state.requests[requestId]?.spend?.exhausted) {
      await this.emit('spend.exhausted', { requestId });
      await this.bossSays('This job used its approved maximum; the rest of it runs on free models.', requestId);
    }
  }

  async settleSpend(requestId) {
    const hold = this.state.wallet.holds[requestId];
    if (!hold || !hold.open) return;
    const back = Math.max(0, Math.round((hold.inr - hold.charged) * 100) / 100);
    await this.emit('wallet.release', { requestId, inr: back });
    await this.bossSays(`This job cost ₹${hold.charged.toFixed(2)} from your wallet (actual model usage plus the fee); ₹${back.toFixed(2)} of the hold is back in your balance.`, requestId);
  }

  // ---------- onboarding: Ishu interviews the founder before anything is built ----------
  async start() {
    if (this.state.org || (this.state.chats[BOSS_ID] || []).length) return;
    await this.askNext();
  }

  async askNext() {
    const q = nextQuestion(this.state.onboarding.answers);
    if (!q) return this.finishOnboarding();
    const { done, total } = progress(this.state.onboarding.answers);
    await this.emit('chat.message', { thread: BOSS_ID, from: BOSS_ID, text: q.ask,
      question: { id: q.id, type: q.type, options: q.options || null, min: q.min ?? null, section: q.section, step: done + 1, of: total } });
  }

  async answer(qid, raw, from = 'owner') {
    const q = QUESTIONS.find((x) => x.id === qid);
    if (!q) throw new Error(`No question ${qid}`);
    const shown = Array.isArray(raw) ? raw.map((v) => q.options?.find((o) => o.value === v)?.label || v).join(', ') : String(raw);
    await this.emit('chat.message', { thread: BOSS_ID, from, text: shown });
    const v = validateAnswer(q, raw);
    if (!v.ok) { await this.bossSays(v.error); return this.askNext(); }
    await this.emit('onboarding.answered', { qid, value: v.value });
    return this.askNext();
  }

  // Free text during onboarding: it answers the current question (or, after a rejected blueprint, says what to change).
  async onboard(text, from = 'owner') {
    if (this.state.onboarding.reopened) {
      await this.emit('chat.message', { thread: BOSS_ID, from, text });
      await this.emit('onboarding.answered', { qid: 'changes', value: [this.state.onboarding.answers.changes, text].filter(Boolean).join('\n') });
      return this.finishOnboarding();
    }
    if (this.state.onboarding.blueprint && !this.state.org) {
      await this.emit('chat.message', { thread: BOSS_ID, from, text });
      return this.bossSays('Your team blueprint is waiting in Approvals. Approve it and I will hire the team, or reject it and tell me what to change.');
    }
    const q = nextQuestion(this.state.onboarding.answers);
    if (!q) return this.finishOnboarding();
    return this.answer(q.id, text, from);
  }

  // Seeding a tenant from a file of answers (and tests): answer everything, then draft the blueprint.
  async onboardWith(answers, { approve = true } = {}) {
    for (const q of QUESTIONS) {
      if (!(q.id in answers) || (q.when && !q.when(answers))) continue;
      const v = validateAnswer(q, answers[q.id]);
      if (!v.ok) throw new Error(`${q.id}: ${v.error}`);
      await this.emit('onboarding.answered', { qid: q.id, value: v.value });
    }
    if (nextQuestion(this.state.onboarding.answers)) throw new Error(`onboarding incomplete: ${nextQuestion(this.state.onboarding.answers).id}`);
    await this.finishOnboarding();
    if (approve) await this.decide('blueprint', 'approved', 'seed');
  }

  async finishOnboarding() {
    const answers = this.state.onboarding.answers;
    const profile = profileFrom(answers);
    await this.emit('office.configured', profile);
    await this.seedBrief(answers);
    await this.emit('agent.status', { agentId: BOSS_ID, status: 'meeting', note: 'Designing your team' });
    await this.bossSays('Thank you. I have what I need. Give me a moment to design your team from the IV-AI library.');
    await this.pace(1.5);
    const [min, max] = this.config.foundingTeam;
    const out = await this.call(null, 'blueprint', { answers, roles: this.hireableRoles(), digest: catalogDigest(this.catalog), workflows: this.catalog.workflows || [], min, max });
    const roles = new Set(this.hireableRoles().map((r) => r.id));
    const hires = (out.hires || []).filter((h) => h && (roles.has(h.roleId) || h.title)).slice(0, 12);
    const blueprint = { summary: out.summary, direction: out.direction || [], departments: out.departments || [], hires, vendors: out.vendors || [] };
    await this.emit('onboarding.blueprint', { blueprint });
    const models = hires.map((h) => assignModel({ id: 'x', roleId: h.roleId, title: h.title, skills: h.skills }, { tier: profile.tier, connected: new Set(profile.connected || ['anthropic']) }));
    await this.emit('approval.requested', { id: 'blueprint', kind: 'org', change: { type: 'blueprint' }, action: `Approve the team blueprint: ${hires.length} people under a manager`, reason: blueprint.summary });
    const roleTitle = (h) => h.title || this.hireableRoles().find((r) => r.id === h.roleId)?.title || h.roleId;
    await this.bossSays(`Here is the team I propose.\n\n${blueprint.summary}\n\n**90-day direction**\n${blueprint.direction.map((d) => `- ${d}`).join('\n') || '- (from your goals)'}\n\n**Team** (plus me, IV-Manager, IV-Check, IV-Libra and IV-Kaizen)\n${hires.map((h, i) => `- ${ROLE_NAMES[h.roleId] || h.name || roleTitle(h)}, ${roleTitle(h)}: ${h.why || ''} · ${optionById(models[i].text)?.label}`).join('\n')}\n\n${blueprint.vendors.length ? `**Real people and businesses to find**\n${blueprint.vendors.map((v) => `- ${v}`).join('\n')}\n\n` : ''}**Plan:** Base, ₹499 a month: the team runs on free models. **Paid models:** up to ₹${(profile.aiBudgetInr || 0).toLocaleString('en-IN')} a month from your wallet, only on jobs you approve (actual usage plus a 5% fee).\n\nApprove it in Approvals and I will hire the team, or reject it and tell me what to change.`);
    await this.emit('agent.idle', { agentId: BOSS_ID, note: 'Waiting for your approval' });
  }
  recentChat(thread, n = 10) { return (this.state.chats[thread] || []).slice(-n).map((m) => ({ from: m.from, text: m.text })); }
  hireableRoles() { return (this.catalog.roles || []).filter((r) => !NOT_HIREABLE.includes(r.id)); }
  bossSays(text, requestId) { return this.emit('chat.message', { thread: BOSS_ID, from: BOSS_ID, text, requestId }); }

  // ---------- owner-facing actions ----------
  // Settings changes after onboarding (house rules, tier, connected accounts, autoOrg...).
  async configure(profile) {
    await this.emit('office.configured', profile);
    return this.state.profile;
  }

  async say(text, from = 'owner') {
    if (!this.state.org) return this.onboard(text, from);   // nothing is built before onboarding
    // Ishu and the founder as equals: every message can update the living brief, and Ishu
    // asks at most one question when the brief has a gap that matters (brief.mjs).
    const history = (this.state.chats[BOSS_ID] || []).slice(-10);
    await this.emit('chat.message', { thread: BOSS_ID, from, text });
    const b = this.state.brief;
    const open = openAsk(b);
    const gap = nextGap(b, history);
    const out = await this.call(null, 'converse', { message: text, history: history.map((m) => ({ from: m.from, text: m.text })), gap, openAsk: open });
    await this.recordBrief(out, open);
    const ask = out.ask && gap ? out.ask : null;
    if (out.kind === 'work') {
      const id = await this.submitRequest(text, from, out.reply + (ask ? `\n\nWhile they work: ${ask}` : ''));
      if (ask) await this.emit('brief.ask', { id: rid('ask'), q: ask, topic: gap.topic, gap: gap.id });
      return { kind: 'work', requestId: id };
    }
    await this.emit('chat.message', { thread: BOSS_ID, from: BOSS_ID, text: out.reply + (ask ? `\n\n${ask}` : ''), ask: !!ask, kind: out.kind });
    if (ask) await this.emit('brief.ask', { id: rid('ask'), q: ask, topic: gap.topic, gap: gap.id });
    return { kind: out.kind };
  }

  async recordBrief(out, open) {
    for (const t of out.targets || []) {
      if (!t?.text || this.state.brief.targets.some((x) => x.text === t.text)) continue;
      await this.emit('brief.target', { id: rid('tg'), text: String(t.text).slice(0, 200), metric: t.metric || null, by: t.by || null, source: 'chat' });
    }
    for (const f of out.learned || []) if (f?.text) await this.emit('brief.fact', { id: rid('fact'), topic: f.topic || 'other', text: String(f.text).slice(0, 300) });
    for (const d of out.decisions || []) if (d) await this.emit('brief.decision', { id: rid('dec'), text: String(d).slice(0, 200), by: 'together' });
    if (open && out.answered) await this.emit('brief.answered', { id: open.id });
  }

  // Onboarding starts the living brief: the founder's goals become targets, answers become facts.
  async seedBrief(a) {
    if (this.state.brief.targets.some((t) => t.source === 'onboarding')) return;
    for (const g of String(a.goals || '').split(/\n|;|\.\s+/).map((x) => x.trim()).filter(Boolean).slice(0, 5)) {
      const metric = ((g.match(/(₹\s?[\d,.]+\s?(k|l|lakh|crore)?|\b\d[\d,.]*\s?(%|orders|customers|sales|clients|founders)?)/i) || [])[0] || '').trim() || null;
      await this.emit('brief.target', { id: rid('tg'), text: g.slice(0, 200), metric, by: '90 days', source: 'onboarding' });
    }
    const facts = [
      ['customers', a.what && `${a.what}${a.where ? ` (${a.where})` : ''}`],
      ['channels', a.channels?.length && `Sells through: ${a.channels.join(', ')}`],
      ['compliance', a.entity && `Registered as ${a.entity}; GST: ${a.gst}`],
      ['founder', a.way && `Way of working: ${a.way}`],
    ];
    for (const [topic, text] of facts) if (text) await this.emit('brief.fact', { id: rid('fact'), topic, text: String(text).slice(0, 300), source: 'onboarding' });
  }

  // The founder edits the brief directly (Brief tab): add a target, or mark one met or dropped.
  async addTarget({ text, metric = null, by = null }) {
    const t = String(text || '').trim();
    if (!t) throw new Error('A target needs a description');
    await this.emit('brief.target', { id: rid('tg'), text: t.slice(0, 200), metric, by, source: 'founder' });
  }
  async setTarget(id, status) {
    if (!['open', 'met', 'dropped'].includes(status)) throw new Error('status must be open, met or dropped');
    if (!this.state.brief.targets.some((t) => t.id === id)) throw new Error('No such target');
    await this.emit('brief.target.status', { id, status });
  }

  async submitRequest(text, from = 'owner', ack) {
    const id = rid('req');
    await this.emit('request.received', { id, text, from });
    await this.bossSays(ack || 'On it. I will plan this with the team and come back with everything checked.', id);
    this.runRequest(id);
    return id;
  }

  async chatWith(agentId, text, from = 'owner') {
    const agent = findAgent(this.state, agentId);
    if (!agent || agent.status === 'retired') throw new Error(`No one called ${agentId} works here`);
    if (agentId === BOSS_ID) return this.say(text, from);
    await this.emit('chat.message', { thread: agentId, from, text });
    const out = await this.call(null, 'chat', { agent, cards: skillCards(this.catalog, agent.skills), message: text, history: this.recentChat(agentId),
      agentId,
      memory: (this.state.memory[agentId] || []).slice(-8).map((m) => m.lesson) });
    await this.emit('chat.message', { thread: agentId, from: agentId, text: out.reply });
    return { kind: 'chat' };
  }

  // choice: for a spend approval, the option the founder picked ('free' or a model id).
  async decide(approvalId, decision, by = 'owner', choice = null) {
    const a = this.state.approvals[approvalId];
    if (!a || a.status !== 'pending') throw new Error('No pending approval with that id');
    if (!['approved', 'rejected'].includes(decision)) throw new Error('decision must be approved or rejected');
    if (a.kind === 'spend') {
      await this.emit('approval.decided', { id: approvalId, decision, by, choice });
      return this.decideSpend(a, decision, by, choice);
    }
    if (approvalId === 'budget' && decision === 'approved') {
      await this.emit('office.configured', { budgetUsd: a.newBudgetUsd || this.budget() * 2 });
    }
    await this.emit('approval.decided', { id: approvalId, decision, by });
    if (approvalId === 'blueprint') {
      if (decision === 'approved') return this.designOrg(this.state.onboarding.blueprint);
      await this.emit('onboarding.reopened', {});
      return this.bossSays('No problem. Tell me what to change (a department, a hire, the budget, the tier) and I will redraw it.');
    }
    if (a.kind === 'org') {
      if (decision === 'approved') await this.applyChange(a.change, 'approved by the owner');
      else if (a.change.type === 'convert') await this.release(a.change.agentId, 'the owner chose not to keep this contractor');
      await this.bossSays(decision === 'approved' ? `Done: ${a.action}.` : `Understood, no change: ${a.action}.`);
      return;
    }
    const what = approvalId === 'budget' ? 'Budget raised; the office continues.' :
      decision === 'approved'
        ? `Approved: "${a.action}". Logged with your name. This version records approvals; the connector that carries it out is on the roadmap, so copy the draft from the Inbox for now.`
        : `Rejected: "${a.action}". Nothing will go out.`;
    await this.bossSays(what);
  }

  // Ask Ishu to review the company now (also runs after every delivery).
  async reviewTeam() { return this.retro(null); }

  // ---------- the company: design, hire, change ----------
  // Builds the company from the blueprint the founder approved.
  async designOrg(blueprint) {
    if (this.state.org || !blueprint) return;
    if (this.designing) return this.designing;
    this.designing = (async () => {
      await this.emit('agent.status', { agentId: BOSS_ID, status: 'meeting', note: 'Hiring your team' });
      await this.pace(1);
      const hires = [];
      for (const spec of blueprint.hires || []) {
        const a = await this.hire(spec, 'staff', `founding team: ${spec.why || 'needed for this business'}`);
        if (a) hires.push(a);
      }
      await this.emit('org.designed', { summary: blueprint.summary, hires: hires.map((h) => h.id), direction: blueprint.direction, vendors: blueprint.vendors });
      const conns = connectionsNeeded(this.teamModels()).filter((c) => c.url);
      await this.bossSays(`Your team is hired: ${hires.map((h) => `**${h.name}** (${h.title})`).join(', ')}. IV-Manager runs them day to day and reports to me; I report to you.\n\n${conns.length ? `**Connect these accounts** in Office (you sign in yourself; keys are stored encrypted):\n${conns.map((c) => `- ${c.label}${c.required ? ' (required)' : ''}`).join('\n')}\n\n` : ''}Give me the first job, or start with one of the suggestions.`);
      await this.pace(2);
      for (const h of hires) await this.emit('agent.idle', { agentId: h.id, note: 'Settled in' });
      await this.emit('agent.idle', { agentId: BOSS_ID, note: 'Ready' });
    })();
    try { await this.designing; } finally { this.designing = null; }
  }

  // Hire from a spec ({roleId?, name?, title?, dept?, mandate?, skills?, manual?}).
  async hire(spec, status, reason) {
    if (hiredAgents(this.state).length >= MAX_STAFF) return null;
    const role = this.hireableRoles().find((r) => r.id === spec.roleId) || null;
    const title = String(spec.title || role?.title || 'Generalist').slice(0, 60);
    const dept = String(spec.dept || title).slice(0, 40);
    const seat = freeSeat(this.state, roomFor(dept, title));
    if (!seat) return null;
    // A real company calls back a good former colleague before hiring a stranger:
    // they come back with their memory and their playbook version.
    const alum = role && Object.values(this.state.staff).find((a) => a.status === 'retired' && a.roleId === role.id && !(this.state.perf[a.id]?.blocked > 0));
    if (alum) {
      await this.emit('agent.rehired', { agentId: alum.id, status, desk: seat.at, room: seat.room, hiredFor: spec.forRequest || null, reason });
      return this.state.staff[alum.id];
    }
    const known = new Set((this.catalog.skills || []).map((s) => s.id));
    let skills = (spec.skills || []).map(String).filter((s) => known.has(s));
    if (!skills.length && role) skills = role.skills;
    skills = [...new Set(skills)].slice(0, 8);
    const taken = new Set([...CORE, ...Object.values(this.state.staff)].map((a) => a.name.toLowerCase()));
    let name = String(spec.name || ROLE_NAMES[role?.id] || `IV-${title.split(/\W+/)[0]}`).slice(0, 18);
    for (let n = 2; taken.has(name.toLowerCase()); n++) name = `${name.replace(/ \d+$/, '')} ${n}`;
    let id = `a_${slug(name)}`;
    while (this.state.staff[id]) id = `${id}x`;
    const agent = {
      id, name, title, dept, roleId: role?.id || null, source: role?.source || 'designed by Ishu',
      mandate: String(spec.mandate || role?.owns || title).slice(0, 400),
      manual: String(spec.manual || role?.persona || '').slice(0, 2500),
      skills, kind: 'bot', status, lead: false, accent: ACCENTS[Object.keys(this.state.staff).length % ACCENTS.length],
      desk: seat.at, room: seat.room, hiredFor: spec.forRequest || null,
    };
    await this.emit('agent.hired', { agent, reason });
    return this.state.staff[id];
  }

  async release(agentId, reason) {
    const a = this.state.staff[agentId];
    if (!a || a.status === 'retired') return;
    await this.emit('agent.retired', { agentId, reason });
    await this.pace(1);
  }

  async applyChange(c, why) {
    const a = c.agentId ? this.state.staff[c.agentId] : null;
    switch (c.type) {
      case 'hire': await this.hire(c.hire, 'staff', `${c.reason} (${why})`); break;
      case 'convert': if (a?.status === 'contractor') await this.emit('agent.converted', { agentId: a.id, reason: `${c.reason} (${why})` }); break;
      case 'promote': if (a && !a.lead && a.status === 'staff') await this.emit('agent.promoted', { agentId: a.id, title: c.title || `Lead, ${a.dept}`, reason: `${c.reason} (${why})` }); break;
      case 'retire': if (a && a.status !== 'retired') await this.release(a.id, `${c.reason} (${why})`); break;
      default: break;
    }
  }

  // Policy: which proposed changes are allowed at all (the harness, not the model, decides).
  validChange(c) {
    const a = c.agentId ? this.state.staff[c.agentId] : null;
    const staffCount = hiredAgents(this.state).filter((x) => x.status === 'staff').length;
    switch (c.type) {
      case 'hire': return hiredAgents(this.state).length < MAX_STAFF && !!(c.hire?.roleId || c.hire?.title);
      case 'convert': return a?.status === 'contractor';
      case 'promote': return a?.status === 'staff' && !a.lead;
      case 'retire': return !!a && a.status !== 'retired' && (a.status === 'contractor' || staffCount > this.config.minStaff);
      default: return false;
    }
  }

  describeChange(c) {
    const a = c.agentId ? this.state.staff[c.agentId] : null;
    switch (c.type) {
      case 'hire': return `Hire ${c.hire.name || ROLE_NAMES[c.hire.roleId] || 'a new desk'} as ${c.hire.title || this.hireableRoles().find((r) => r.id === c.hire.roleId)?.title || 'staff'}`;
      case 'convert': return `Keep ${a?.name} (contractor) as permanent staff`;
      case 'promote': return `Promote ${a?.name} to ${c.title || `Lead, ${a?.dept}`}`;
      case 'retire': return `Let ${a?.name} go`;
      default: return c.type;
    }
  }

  // The retrospective: how a real company gets better.
  async retro(requestId) {
    if (!this.state.org) return;
    // IV-Kaizen studies the job; the manager applies what is safe; people changes go up to Ishu and the founder.
    await this.emit('agent.status', { agentId: KAIZEN_ID, status: 'meeting', note: 'Retrospective' });
    await this.emit('agent.status', { agentId: MANAGER_ID, status: 'meeting', note: 'Retrospective' });
    await this.pace(1.5);
    const s = this.state;
    const req = requestId ? s.requests[requestId] : null;
    const tasks = req ? req.taskIds.map((id) => s.tasks[id]) : [];
    const team = hiredAgents(s).map((a) => {
      const p = s.perf[a.id] || {};
      return { id: a.id, name: a.name, title: a.title, status: a.status, lead: !!a.lead, roleId: a.roleId, version: a.version || 1, manual: a.manual,
        tasks: p.tasks || 0, done: p.done || 0, firstPass: p.firstPass || 0, reworks: p.reworks || 0, blocked: p.blocked || 0,
        idleFor: s.delivered - (p.lastDelivery ?? s.delivered),
        lessons: (s.memory[a.id] || []).filter((m) => !requestId || tasks.some((t) => t.id === m.taskId)).map((m) => m.lesson) };
    });
    const out = await this.call(requestId, 'retro', {
      request: req?.text || null,
      tasks: tasks.map((t) => ({ title: t.title, owner: t.owner, status: t.status, attempts: t.attempts })),
      team, playbooks: Object.values(s.playbooks).map((p) => ({ id: p.id, title: p.title })), roles: this.hireableRoles(), digest: catalogDigest(this.catalog),
      seatsLeft: MAX_STAFF - hiredAgents(s).length,
    });
    await this.emit('mail.sent', { from: KAIZEN_ID, to: MANAGER_ID, subject: 'Improvement proposals' });
    const applied = []; const proposed = [];
    // Automatic and logged: retraining (playbook-level only; company policy stays in code) and playbooks.
    for (const r of out.retrain || []) {
      const a = s.staff[r.agentId];
      const manual = String(r.manual || '').trim().slice(0, 2500);
      if (!a || a.status === 'retired' || !manual || manual === a.manual) continue;
      await this.emit('agent.retrained', { agentId: a.id, manual, version: (a.version || 1) + 1, reason: r.reason || 'lessons from this job' });
      applied.push(`Retrained ${a.name} to playbook v${a.version}`);
    }
    if (out.playbook?.title && !Object.values(s.playbooks).some((p) => p.title.toLowerCase() === String(out.playbook.title).toLowerCase())) {
      const id = rid('pb');
      await this.emit('playbook.adopted', { id, title: String(out.playbook.title).slice(0, 100), when: String(out.playbook.when || '').slice(0, 300),
        steps: (out.playbook.steps || []).map(String).slice(0, 8), fromRequest: requestId });
      applied.push(`Adopted the playbook "${out.playbook.title}"`);
    }
    // Org changes: validated by policy, then approved by the owner (or applied if the owner lets Ishu run the org).
    const kept = new Set();
    for (const c of out.changes || []) {
      if (!this.validChange(c)) continue;
      if (c.type === 'convert') kept.add(c.agentId);
      const action = this.describeChange(c);
      if (s.profile?.autoOrg) { await this.applyChange(c, 'Ishu runs the org'); applied.push(action); continue; }
      await this.emit('approval.requested', { id: rid('org'), kind: 'org', requestId, change: c, action, reason: c.reason || '' });
      proposed.push(action);
    }
    // Contractors whose job is done and who were not proposed for a permanent seat leave.
    if (requestId) {
      for (const a of hiredAgents(this.state)) {
        if (a.status === 'contractor' && a.hiredFor === requestId && !kept.has(a.id)) {
          await this.release(a.id, 'contract ended with the job');
          applied.push(`${a.name}'s contract ended`);
        }
      }
    }
    await this.emit('retro.held', { requestId, summary: out.summary, applied, proposed });
    if (proposed.length) await this.emit('mail.sent', { from: MANAGER_ID, to: BOSS_ID, subject: `${proposed.length} team change(s) for the founder` });
    const lines = [...applied.map((x) => `- Done: ${x}`), ...proposed.map((x) => `- Needs your yes: ${x}`)];
    await this.bossSays(`Retrospective by IV-Kaizen${req ? ` on "${req.text.slice(0, 60)}"` : ''}: ${out.summary}${lines.length ? `\n\n${lines.join('\n')}` : ''}`, requestId);
    for (const id of [KAIZEN_ID, MANAGER_ID]) await this.emit('agent.idle', { agentId: id, note: 'Back at the desk' });
    await this.emit('agent.idle', { agentId: BOSS_ID, note: 'Back at the desk' });
  }

  // ---------- the run graph ----------
  async runRequest(requestId, { resume = false } = {}) {
    if (this.running.has(requestId)) return;
    this.running.add(requestId);
    try {
      const req = this.state.requests[requestId];
      if (!req) return;
      if (!this.state.org) throw new Error('the team is not set up yet; finish onboarding with Ishu first');
      if (!resume || req.status === 'planning' || !req.taskIds?.length) await this.plan(req);
      else {
        for (const id of req.taskIds) {
          const t = this.state.tasks[id];
          if (t && ['doing', 'checking', 'rework'].includes(t.status)) { t.status = 'todo'; t.attempts = Math.max(0, t.attempts - 1); }
        }
      }
      await this.spendGate(this.state.requests[requestId]);
      await this.work(requestId);
      await this.deliver(requestId);
      await this.settleSpend(requestId);
      await this.retro(requestId);
    } catch (err) {
      await this.emit('request.failed', { requestId, reason: String(err?.message || err) });
      await this.bossSays(`I had to stop on this one: ${String(err?.message || err)}. Nothing was sent anywhere. Tell me how to proceed.`, requestId);
    } finally {
      this.running.delete(requestId);
    }
  }

  async plan(req) {
    await this.emit('mail.sent', { from: BOSS_ID, to: MANAGER_ID, subject: `Request: ${req.text.slice(0, 60)}` });
    await this.emit('agent.status', { agentId: BOSS_ID, status: 'meeting', note: 'Briefing the manager' });
    await this.emit('agent.status', { agentId: MANAGER_ID, status: 'meeting', note: 'Planning in the war room' });
    await this.pace(1.5);
    const staff = hiredAgents(this.state).map((a) => ({ id: a.id, name: a.name, title: a.title, roleId: a.roleId, mandate: a.mandate, skills: a.skills, lead: !!a.lead }));
    const out = await this.call(req.id, 'plan', {
      request: req.text, staff, roles: this.hireableRoles(), digest: catalogDigest(this.catalog),
      playbooks: Object.values(this.state.playbooks), maxTasks: this.config.maxTasks, seatsLeft: MAX_STAFF - staff.length,
    });
    const raw = (out.tasks || []).slice(0, this.config.maxTasks);
    // Resolve owners: existing staff, a contractor hired for this job, or the closest fit.
    const hiredNow = {};
    for (const t of raw) {
      if (this.state.staff[t.owner] && this.state.staff[t.owner].status !== 'retired') continue;
      if (t.hire && (t.hire.roleId || t.hire.title)) {
        const key = t.hire.roleId || t.hire.title;
        if (!hiredNow[key]) {
          const a = await this.hire({ ...t.hire, forRequest: req.id }, 'contractor', `for "${String(t.title).slice(0, 60)}"`);
          if (a) { hiredNow[key] = a.id; await this.pace(1); }
        }
        if (hiredNow[key]) { t.owner = hiredNow[key]; continue; }
      }
      t.owner = closestFit(hiredAgents(this.state), `${t.title} ${t.brief}`)?.id;
    }
    const valid = new Set(hiredAgents(this.state).map((a) => a.id));
    const tasks = sanitizePlan(raw, this.config.maxTasks, valid);
    if (!tasks.length) throw new Error('the plan came back empty (no one on the team can take it)');
    for (const t of tasks) t.id = rid('t');
    const byKey = Object.fromEntries(tasks.map((t) => [t.key, t.id]));
    for (const t of tasks) {
      await this.emit('task.created', {
        id: t.id, requestId: req.id, key: t.key, title: t.title, owner: t.owner, brief: t.brief,
        acceptance: t.acceptance, deps: t.deps.map((k) => byKey[k]).filter(Boolean), externalAction: t.externalAction,
      });
    }
    const pb = out.playbookId && this.state.playbooks[out.playbookId] ? out.playbookId : null;
    if (pb) await this.emit('playbook.used', { id: pb, requestId: req.id });
    await this.emit('plan.made', { requestId: req.id, summary: out.summary, taskIds: tasks.map((t) => t.id), playbookId: pb });
    for (const a of Object.values(hiredNow)) await this.emit('agent.idle', { agentId: a, note: 'Ready' });
    await this.emit('agent.idle', { agentId: MANAGER_ID, note: 'Plan out; watching the floor' });
    await this.emit('agent.idle', { agentId: BOSS_ID, note: 'Waiting for the team' });
    const lines = tasks.map((t, i) => { const a = this.state.staff[t.owner]; return `${i + 1}. **${a.name}**${a.status === 'contractor' ? ' (contractor)' : ''}: ${t.title}`; }).join('\n');
    await this.bossSays(`${out.summary}${pb ? ` Using our playbook "${this.state.playbooks[pb].title}".` : ''}\n\n${lines}\n\nEvery piece goes through IV-Check before it reaches you.`, req.id);
  }

  async work(requestId) {
    const req = this.state.requests[requestId];
    const ids = req.taskIds;
    const inflight = new Map();
    for (;;) {
      const tasks = ids.map((id) => this.state.tasks[id]);
      const open = tasks.filter((t) => !['done', 'blocked'].includes(t.status));
      if (!open.length && !inflight.size) return;
      for (const t of open) {
        if (t.status === 'todo' && t.deps.some((d) => this.state.tasks[d]?.status === 'blocked')) {
          await this.emit('task.blocked', { taskId: t.id, agentId: t.owner, reason: 'an input it needs was blocked' });
          await this.emit('agent.idle', { agentId: t.owner });
        }
      }
      const ready = tasks.filter((t) => t.status === 'todo' && !inflight.has(t.id) && !this.busy.has(t.owner)
        && t.deps.every((d) => this.state.tasks[d]?.status === 'done'));
      for (const t of ready) {
        if (inflight.size >= this.config.maxParallel) break;
        if (this.busy.has(t.owner)) continue;
        this.busy.add(t.owner);
        const p = this.runTask(t.id).finally(() => { this.busy.delete(t.owner); inflight.delete(t.id); });
        inflight.set(t.id, p);
      }
      if (inflight.size) await Promise.race(inflight.values());
      else if (open.length) await this.sleep(250);
    }
  }

  async runTask(taskId) {
    let t = this.state.tasks[taskId];
    const agent = findAgent(this.state, t.owner);
    let fix = null;
    for (let attempt = t.attempts + 1; attempt <= this.config.maxAttempts; attempt++) {
      await this.budgetGate(t.requestId);
      await this.emit('mail.sent', { from: MANAGER_ID, to: agent.id, subject: attempt === 1 ? `Brief: ${t.title}` : `Rework: ${t.title}` });
      await this.emit('task.started', { taskId, agentId: agent.id, attempt });
      await this.pace(2);
      const inputs = t.deps.map((d) => this.state.tasks[d]).map((d) => ({
        from: findAgent(this.state, d.owner)?.name || d.owner, title: d.title, handoff: d.handoff, deliverable: d.deliverable,
      }));
      const made = await this.call(t.requestId, 'make', {
        agent: findAgent(this.state, agent.id), cards: skillCards(this.catalog, agent.skills), task: t, inputs, fix,
        memory: (this.state.memory[agent.id] || []).slice(-8).map((m) => m.lesson), agentId: agent.id,
      });
      await this.emit('task.submitted', { taskId, agentId: agent.id, deliverable: made.deliverable, handoff: made.handoff });
      // Questions only the founder can answer go up the chain: desk -> manager -> Ishu -> founder.
      const qs = (made.questions || []).map((q) => String(q).trim()).filter(Boolean).slice(0, 3);
      if (qs.length && attempt === 1) {
        await this.emit('question.raised', { taskId, agentId: agent.id, requestId: t.requestId, questions: qs });
        await this.emit('mail.sent', { from: agent.id, to: MANAGER_ID, subject: 'Question for the founder' });
        await this.emit('mail.sent', { from: MANAGER_ID, to: BOSS_ID, subject: 'Question for the founder' });
        await this.bossSays(`${agent.name} needs your input on "${t.title}" (the draft marks these as [NEED: ...] meanwhile):\n${qs.map((q) => `- ${q}`).join('\n')}`, t.requestId);
      }
      await this.emit('mail.sent', { from: agent.id, to: QA_ID, subject: `For QA: ${t.title}` });
      t = this.state.tasks[taskId];
      const hooks = runHooks(made.deliverable, t);
      await this.emit('hooks.ran', { taskId, checks: hooks.checks });
      await this.pace(1.5);
      let verdict;
      if (!hooks.pass) verdict = { pass: false, criteria: [], fix: `Hook checks failed: ${hooks.fix}` };
      else {
        const warnings = hooks.checks.filter((c) => !c.ok).map((c) => c.note);
        verdict = await this.call(t.requestId, 'check', { task: t, deliverable: made.deliverable, warnings, agentId: QA_ID });
      }
      await this.emit('task.checked', { taskId, pass: verdict.pass, criteria: verdict.criteria, fix: verdict.fix });
      if (verdict.pass) {
        await this.emit('task.done', { taskId, agentId: agent.id });
        await this.emit('mail.sent', { from: agent.id, to: MANAGER_ID, subject: `Done: ${t.title}` });
        await this.fileLessons(agent, taskId, made.lessons);
        if (t.externalAction) await this.emit('approval.requested', { id: rid('ap'), kind: 'action', taskId: t.id, requestId: t.requestId,
          action: t.externalAction, reason: `${agent.name} prepared it; it leaves the office, so it needs you.` });
        await this.pace(1.5);
        await this.emit('agent.idle', { agentId: agent.id });
        return;
      }
      fix = verdict.fix;
      if (attempt < this.config.maxAttempts) {
        await this.emit('mail.sent', { from: QA_ID, to: agent.id, subject: `Fix: ${t.title}` });
        await this.emit('task.rework', { taskId, agentId: agent.id });
        await this.pace(1);
      }
    }
    await this.emit('task.blocked', { taskId, agentId: agent.id, reason: `failed QA ${this.config.maxAttempts} times: ${fix}` });
    await this.emit('mail.sent', { from: agent.id, to: MANAGER_ID, subject: `Blocked: ${t.title}` });
    await this.pace(1);
    await this.emit('agent.idle', { agentId: agent.id, note: 'Blocked, waiting for the boss' });
  }

  async fileLessons(agent, taskId, lessons = []) {
    const clean = (lessons || []).map((l) => String(l).trim()).filter(Boolean).slice(0, 3);
    if (!clean.length) return;
    await this.emit('mail.sent', { from: agent.id, to: LIBRARIAN_ID, subject: 'Lessons to file' });
    await this.emit('agent.status', { agentId: LIBRARIAN_ID, status: 'filing', note: `Filing ${clean.length} lesson(s) from ${agent.name}` });
    for (const lesson of clean) await this.emit('memory.added', { agentId: agent.id, taskId, lesson });
    await this.emit('agent.idle', { agentId: LIBRARIAN_ID, note: 'Memory up to date' });
  }

  async budgetGate(requestId) {
    const budget = this.budget();
    if (this.state.usage.costUsd < budget && !this.state.halted) return;
    if (!this.state.halted) {
      const reason = `Spend reached the office budget of $${budget.toFixed(2)}.`;
      await this.emit('approval.requested', { id: 'budget', kind: 'budget', requestId, action: `Raise the budget to $${(budget * 2).toFixed(2)}`, reason, newBudgetUsd: budget * 2 });
      await this.emit('budget.halted', { reason });
      await this.bossSays(`${reason} I paused the desks. Approve a higher budget in Approvals to continue.`, requestId);
    }
    await this.waitFor((s) => !s.halted);
  }

  async deliver(requestId) {
    const req = this.state.requests[requestId];
    const tasks = req.taskIds.map((id) => this.state.tasks[id]);
    await this.emit('agent.status', { agentId: BOSS_ID, status: 'compiling', note: 'Putting your package together' });
    await this.pace(1.5);
    const out = await this.call(requestId, 'deliver', {
      request: req.text,
      tasks: tasks.map((t) => ({ title: t.title, owner: findAgent(this.state, t.owner)?.name, status: t.status, handoff: t.handoff, blockedReason: t.blockedReason })),
    });
    await this.emit('request.delivered', { requestId, summary: out.summary, nextSteps: out.nextSteps || [] });
    const done = tasks.filter((t) => t.status === 'done').length;
    const pending = Object.values(this.state.approvals).filter((a) => a.requestId === requestId && a.status === 'pending' && a.kind === 'action').length;
    await this.bossSays(`${out.summary}\n\n${done} of ${tasks.length} deliverables passed QA and are in your Inbox.` +
      (pending ? ` ${pending} action(s) wait for your approval.` : '') +
      (out.nextSteps?.length ? `\n\nNext:\n${out.nextSteps.map((x) => `- ${x}`).join('\n')}` : ''), requestId);
  }

  // Every model call goes through here: profile injected, usage metered, call cap enforced.
  async call(requestId, op, args) {
    if (requestId) {
      this.calls[requestId] = (this.calls[requestId] || 0) + 1;
      if (this.calls[requestId] > this.config.maxCallsPerRequest) throw new Error(`call cap of ${this.config.maxCallsPerRequest} reached for this request`);
    }
    // Route: the agent doing this step decides the model (models.mjs); its provider runs it.
    const agentId = args.agentId || OP_AGENT[op] || BOSS_ID;
    const { provider, route, billed } = this.providerFor(this.routeFor(agentId, requestId), requestId);
    const out = await provider[op]({ ...args, route, office: { ...(this.state.profile || {}), brief: briefDigest(this.state.brief) } });
    // Model-visible means logged (DeepSeek Harness): the full text the model saw goes to the
    // audit sink (calls.jsonl per office); the log gets a small model.call event to link it.
    if (out?.seen) {
      const text = `${out.seen.system}\n\n${out.seen.user}`;
      const callId = rid('call');
      if (this.audit) await this.audit({ callId, at: this.now(), op, agentId, route: route.text, ...out.seen });
      await this.emit('model.call', { callId, op, agentId, model: out.seen.model, effort: out.seen.effort || null, chars: text.length, hash: fnv1a(text), audited: !!this.audit });
      delete out.seen;
    }
    if (out?.usage) await this.emit('usage', { op, agentId, requestId: requestId || null, route: route.text, billed, ...out.usage });
    if (billed === 'credits' && out?.usage) await this.chargeCall(requestId, route, out.usage);
    return out;
  }
}

// The hired agent whose mandate, title and skills share the most words with the text.
export function closestFit(agents, text) {
  const words = new Set(String(text).toLowerCase().match(/[a-z]{4,}/g) || []);
  let best = null; let score = -1;
  for (const a of agents) {
    const own = `${a.title} ${a.mandate} ${(a.skills || []).join(' ')}`.toLowerCase().match(/[a-z]{4,}/g) || [];
    const s = own.filter((w) => words.has(w)).length + (a.lead ? 0.5 : 0);
    if (s > score) { best = a; score = s; }
  }
  return best;
}

// Scope: clamp the planner's output to something the harness can run safely.
export function sanitizePlan(tasks = [], maxTasks = 6, validOwners = new Set()) {
  const out = [];
  const seen = new Set();
  const fallback = [...validOwners][0];
  for (const raw of tasks.slice(0, maxTasks)) {
    const key = String(raw.key || `k${out.length + 1}`);
    if (seen.has(key)) continue;
    const owner = validOwners.has(raw.owner) ? raw.owner : fallback;
    if (!owner) continue;
    seen.add(key);
    const acceptance = (raw.acceptance || []).map(String).filter(Boolean).slice(0, 6);
    out.push({
      key, owner,
      title: String(raw.title || 'Untitled task').slice(0, 140),
      brief: String(raw.brief || raw.title || ''),
      acceptance: acceptance.length ? acceptance : ['The deliverable does what the title says, ready to use'],
      deps: (raw.deps || []).map(String).filter((d) => [...seen].includes(d) && d !== key),
      externalAction: raw.external_action ? String(raw.external_action).slice(0, 200) : null,
    });
  }
  return out;
}
