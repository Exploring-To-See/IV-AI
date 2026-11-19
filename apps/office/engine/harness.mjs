// IV-AI Office harness. The model decides what to write; the harness decides when,
// where and how (learn-harness-engineering's five subsystems):
//   Instructions  OFFICE profile (house rules) + one desk manual per agent (roster.mjs)
//   State         append-only event log -> reduce() (state.mjs); resumable after a crash
//   Verification  deterministic hooks (hooks.mjs) + a separate checker agent (maker != checker)
//   Scope         one task per agent at a time, acceptance criteria required, capped plan size
//   Lifecycle     brief in, handoff note + lessons out, filed to memory by the librarian
// Plus the control plane from Munder Difflin's hive: the clone routes all mail, a circuit
// breaker (2 attempts per task, a call cap per request), a spend budget, and an approvals
// queue for anything paid, public, outbound or destructive.
// Isomorphic: no Node imports. Store and provider are injected.

import { AGENTS, WORK_DESKS, BOSS_ID, QA_ID, LIBRARIAN_ID, agentById } from './roster.mjs';
import { emptyState, apply } from './state.mjs';
import { runHooks } from './hooks.mjs';

export const DEFAULT_CONFIG = {
  maxTasks: 6,              // scope: a request becomes at most this many tasks
  maxAttempts: 2,           // circuit breaker per task
  maxParallel: 4,           // desks working at once
  maxCallsPerRequest: 40,   // circuit breaker per request
  budgetUsd: 5,             // spend cap for the office until the owner raises it
  paceMs: 0,                // pause between visible steps (demo mode uses it so you can watch)
};

const rid = (p) => `${p}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export class Office {
  constructor({ store, provider, config = {}, now = () => Date.now(), sleep } = {}) {
    this.store = store;
    this.provider = provider;
    this.config = { ...DEFAULT_CONFIG, ...config };
    this.now = now;
    this.sleep = sleep || ((ms) => new Promise((r) => setTimeout(r, ms)));
    this.state = emptyState();
    this.busy = new Set();          // agents with a task in hand (WIP = 1)
    this.waiters = new Set();
    this.running = new Set();       // request ids with a live runner
    this.calls = {};                // requestId -> model calls
  }

  // ---------- lifecycle ----------
  async init() {
    const events = await this.store.load();
    for (const e of events) apply(this.state, e);
    // Resume: anything left mid-flight by a restart goes back on the board.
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

  // ---------- owner-facing actions ----------
  async configure(profile) {
    await this.emit('office.configured', profile);
    return this.state.profile;
  }

  // Talk to the boss (the clone). It decides whether this is chat or work.
  async say(text, from = 'owner') {
    await this.emit('chat.message', { thread: BOSS_ID, from, text });
    const triage = await this.call(null, 'triage', { message: text, history: this.recentChat(BOSS_ID) });
    if (triage.kind === 'work') {
      const id = await this.submitRequest(text, from, triage.reply);
      return { kind: 'work', requestId: id };
    }
    await this.emit('chat.message', { thread: BOSS_ID, from: BOSS_ID, text: triage.reply });
    return { kind: 'chat' };
  }

  async submitRequest(text, from = 'owner', ack) {
    const id = rid('req');
    await this.emit('request.received', { id, text, from });
    await this.emit('chat.message', { thread: BOSS_ID, from: BOSS_ID, requestId: id,
      text: ack || 'On it. I will plan this with the desks and come back with everything checked.' });
    this.runRequest(id);
    return id;
  }

  // Talk to one desk directly (questions, quick edits). Work still goes through the boss.
  async chatWith(agentId, text, from = 'owner') {
    const agent = agentById(agentId);
    if (!agent) throw new Error(`No agent ${agentId}`);
    if (agentId === BOSS_ID) return this.say(text, from);
    await this.emit('chat.message', { thread: agentId, from, text });
    const out = await this.call(null, 'chat', { agent, message: text, history: this.recentChat(agentId),
      memory: (this.state.memory[agentId] || []).slice(-8).map((m) => m.lesson) });
    await this.emit('chat.message', { thread: agentId, from: agentId, text: out.reply });
    return { kind: 'chat' };
  }

  async decide(approvalId, decision, by = 'owner') {
    const a = this.state.approvals[approvalId];
    if (!a || a.status !== 'pending') throw new Error('No pending approval with that id');
    if (!['approved', 'rejected'].includes(decision)) throw new Error('decision must be approved or rejected');
    if (approvalId === 'budget' && decision === 'approved') {
      await this.emit('office.configured', { budgetUsd: a.newBudgetUsd || this.budget() * 2 });
    }
    await this.emit('approval.decided', { id: approvalId, decision, by });
    const what = approvalId === 'budget' ? 'Budget raised; the office continues.' :
      decision === 'approved'
        ? `Approved: "${a.action}". Logged with your name. This version records approvals; the connector that carries it out is on the roadmap, so copy the draft from the Inbox for now.`
        : `Rejected: "${a.action}". Nothing will go out.`;
    await this.emit('chat.message', { thread: BOSS_ID, from: BOSS_ID, text: what });
  }

  budget() { return Number(this.state.profile?.budgetUsd ?? this.config.budgetUsd); }

  recentChat(thread, n = 10) {
    return (this.state.chats[thread] || []).slice(-n).map((m) => ({ from: m.from, text: m.text }));
  }

  // ---------- the run graph ----------
  async runRequest(requestId, { resume = false } = {}) {
    if (this.running.has(requestId)) return;
    this.running.add(requestId);
    try {
      const req = this.state.requests[requestId];
      if (!req) return;
      if (!resume || req.status === 'planning' || !req.taskIds?.length) await this.plan(req);
      else {
        for (const id of req.taskIds) {
          const t = this.state.tasks[id];
          // Put interrupted work back on the board and give back the attempt it lost.
          if (t && ['doing', 'checking', 'rework'].includes(t.status)) { t.status = 'todo'; t.attempts = Math.max(0, t.attempts - 1); }
        }
      }
      await this.work(requestId);
      await this.deliver(requestId);
    } catch (err) {
      await this.emit('request.failed', { requestId, reason: String(err?.message || err) });
      await this.emit('chat.message', { thread: BOSS_ID, from: BOSS_ID, requestId,
        text: `I had to stop on this one: ${String(err?.message || err)}. Nothing was sent anywhere. Tell me how to proceed.` });
    } finally {
      this.running.delete(requestId);
    }
  }

  async plan(req) {
    await this.emit('agent.status', { agentId: BOSS_ID, status: 'meeting', note: 'Planning in the war room' });
    await this.pace(1.5);
    const desks = WORK_DESKS.map((a) => ({ id: a.id, name: a.name, does: a.does }));
    const out = await this.call(req.id, 'plan', { request: req.text, desks, maxTasks: this.config.maxTasks });
    const tasks = sanitizePlan(out.tasks, this.config.maxTasks);
    if (!tasks.length) throw new Error('the plan came back empty');
    const ids = [];
    for (const t of tasks) {
      const id = rid('t');
      t.id = id; ids.push(id);
    }
    const byKey = Object.fromEntries(tasks.map((t) => [t.key, t.id]));
    for (const t of tasks) {
      await this.emit('task.created', {
        id: t.id, requestId: req.id, key: t.key, title: t.title, owner: t.dept, brief: t.brief,
        acceptance: t.acceptance, deps: t.deps.map((k) => byKey[k]).filter(Boolean), externalAction: t.externalAction,
      });
    }
    await this.emit('plan.made', { requestId: req.id, summary: out.summary, taskIds: ids });
    const lines = tasks.map((t, i) => `${i + 1}. **${agentById(t.dept).name}**: ${t.title}`).join('\n');
    await this.emit('chat.message', { thread: BOSS_ID, from: BOSS_ID, requestId: req.id,
      text: `${out.summary}\n\n${lines}\n\nEvery piece goes through IV-Check before it reaches you.` });
  }

  async work(requestId) {
    const req = this.state.requests[requestId];
    const ids = req.taskIds;
    const inflight = new Map();
    for (;;) {
      const tasks = ids.map((id) => this.state.tasks[id]);
      const open = tasks.filter((t) => !['done', 'blocked'].includes(t.status));
      if (!open.length && !inflight.size) return;
      // A task whose dependency is blocked is blocked too (no silent half-finishing).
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
      else if (open.length) {
        // Nothing runnable and nothing in flight: the owner desk is busy on another request.
        await this.sleep(250);
      }
    }
  }

  async runTask(taskId) {
    let t = this.state.tasks[taskId];
    const agent = agentById(t.owner);
    let fix = null;
    for (let attempt = t.attempts + 1; attempt <= this.config.maxAttempts; attempt++) {
      await this.budgetGate(t.requestId);
      await this.emit('mail.sent', { from: BOSS_ID, to: agent.id, subject: attempt === 1 ? `Brief: ${t.title}` : `Rework: ${t.title}` });
      await this.emit('task.started', { taskId, agentId: agent.id, attempt });
      await this.pace(2);
      const inputs = t.deps.map((d) => this.state.tasks[d]).map((d) => ({
        from: agentById(d.owner).name, title: d.title, handoff: d.handoff, deliverable: d.deliverable,
      }));
      const made = await this.call(t.requestId, 'make', {
        agent, task: t, inputs, fix,
        memory: (this.state.memory[agent.id] || []).slice(-8).map((m) => m.lesson),
      });
      await this.emit('task.submitted', { taskId, agentId: agent.id, deliverable: made.deliverable, handoff: made.handoff });
      await this.emit('mail.sent', { from: agent.id, to: QA_ID, subject: `For QA: ${t.title}` });
      t = this.state.tasks[taskId];

      // Verification 1: deterministic hooks.
      const hooks = runHooks(made.deliverable, t);
      await this.emit('hooks.ran', { taskId, checks: hooks.checks });
      await this.pace(1.5);
      let verdict;
      if (!hooks.pass) {
        verdict = { pass: false, criteria: [], fix: `Hook checks failed: ${hooks.fix}` };
      } else {
        // Verification 2: a different agent grades it against the acceptance criteria.
        const warnings = hooks.checks.filter((c) => !c.ok).map((c) => c.note);
        verdict = await this.call(t.requestId, 'check', { task: t, deliverable: made.deliverable, warnings });
      }
      await this.emit('task.checked', { taskId, pass: verdict.pass, criteria: verdict.criteria, fix: verdict.fix });
      if (verdict.pass) {
        await this.emit('task.done', { taskId, agentId: agent.id });
        await this.emit('mail.sent', { from: agent.id, to: BOSS_ID, subject: `Done: ${t.title}` });
        await this.fileLessons(agent, taskId, made.lessons);
        if (t.externalAction) await this.requestApproval(t);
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
    await this.emit('mail.sent', { from: agent.id, to: BOSS_ID, subject: `Blocked: ${t.title}` });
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

  async requestApproval(t) {
    await this.emit('approval.requested', { id: rid('ap'), taskId: t.id, requestId: t.requestId,
      action: t.externalAction, reason: `${agentById(t.owner).name} prepared it; it leaves the office, so it needs you.` });
  }

  async budgetGate(requestId) {
    const budget = this.budget();
    if (this.state.usage.costUsd < budget && !this.state.halted) return;
    if (!this.state.halted) {
      const reason = `Spend reached the office budget of $${budget.toFixed(2)}.`;
      // Card first, then the halt: anyone watching for the halt finds something to approve.
      await this.emit('approval.requested', { id: 'budget', requestId, action: `Raise the budget to $${(budget * 2).toFixed(2)}`,
        reason, newBudgetUsd: budget * 2 });
      await this.emit('budget.halted', { reason });
      await this.emit('chat.message', { thread: BOSS_ID, from: BOSS_ID, requestId, text: `${reason} I paused the desks. Approve a higher budget in Approvals to continue.` });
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
      tasks: tasks.map((t) => ({ title: t.title, owner: agentById(t.owner).name, status: t.status, handoff: t.handoff, blockedReason: t.blockedReason })),
    });
    await this.emit('request.delivered', { requestId, summary: out.summary, nextSteps: out.nextSteps || [] });
    const done = tasks.filter((t) => t.status === 'done').length;
    const pending = Object.values(this.state.approvals).filter((a) => a.requestId === requestId && a.status === 'pending').length;
    await this.emit('chat.message', { thread: BOSS_ID, from: BOSS_ID, requestId, text:
      `${out.summary}\n\n${done} of ${tasks.length} deliverables passed QA and are in your Inbox.` +
      (pending ? ` ${pending} action(s) wait for your approval.` : '') +
      (out.nextSteps?.length ? `\n\nNext:\n${out.nextSteps.map((s) => `- ${s}`).join('\n')}` : '') });
  }

  // Every model call goes through here: profile injected, usage metered, call cap enforced.
  async call(requestId, op, args) {
    if (requestId) {
      this.calls[requestId] = (this.calls[requestId] || 0) + 1;
      if (this.calls[requestId] > this.config.maxCallsPerRequest) throw new Error(`call cap of ${this.config.maxCallsPerRequest} reached for this request`);
    }
    const out = await this.provider[op]({ ...args, office: this.state.profile || {} });
    if (out?.usage) await this.emit('usage', { op, ...out.usage });
    return out;
  }
}

// Scope: clamp the planner's output to something the harness can run safely.
export function sanitizePlan(tasks = [], maxTasks = 6) {
  const deskIds = new Set(WORK_DESKS.map((a) => a.id));
  const out = [];
  const seen = new Set();
  for (const raw of tasks.slice(0, maxTasks)) {
    const key = String(raw.key || `k${out.length + 1}`);
    if (seen.has(key)) continue;
    seen.add(key);
    const acceptance = (raw.acceptance || []).map(String).filter(Boolean).slice(0, 6);
    out.push({
      key,
      title: String(raw.title || 'Untitled task').slice(0, 140),
      dept: deskIds.has(raw.dept) ? raw.dept : 'research',
      brief: String(raw.brief || raw.title || ''),
      acceptance: acceptance.length ? acceptance : ['The deliverable does what the title says, ready to use'],
      // Only earlier tasks can be dependencies: no cycles by construction.
      deps: (raw.deps || []).map(String).filter((d) => [...seen].includes(d) && d !== key),
      externalAction: raw.external_action ? String(raw.external_action).slice(0, 200) : null,
    });
  }
  return out;
}

export { AGENTS };
