// State subsystem: the office is an append-only event log; everything you see
// (the org chart, scorecards, board, inbox, approvals, the floor) is reduce(events).
// A crashed or restarted office replays its log and carries on where it stopped,
// and the company's whole history (who was hired, retrained, promoted, let go and why)
// is in the same log.

export function emptyState() {
  return {
    profile: null,          // business profile (house rules)
    onboarding: { answers: {}, blueprint: null, reopened: false },  // Ishu's interview with the founder
    org: null,              // { summary, direction, vendors, at } once the founder approved the blueprint
    questions: [],          // questions the desks sent up for the founder
    brief: { targets: [], facts: [], decisions: [], asks: [] },  // the living brief (brief.mjs)
    wallet: { balanceInr: 0, reservedInr: 0, availableInr: 0, holds: {}, charges: [], topups: [] },  // closed-loop IV-AI credits
    staff: {},              // agentId -> hired agent (staff, contractor or retired)
    perf: {},               // agentId -> scorecard
    playbooks: {},          // id -> adopted company playbook (an SOP the planner reuses)
    retros: [],             // [{ requestId, summary, applied, proposed, at }]
    requests: {},           // id -> { id, text, from, status, planSummary, taskIds, delivery }
    tasks: {},              // id -> task (the ledger)
    approvals: {},          // id -> { id, kind, taskId, requestId, action, reason, change, status }
    memory: {},             // agentId -> [lessons]
    chats: {},              // thread (agentId) -> [{ from, text, at }]
    mail: [],               // [{ from, to, subject, at }]
    agents: {},             // agentId -> { status, taskId, note } (what the floor shows)
    usage: { inputTokens: 0, outputTokens: 0, costUsd: 0, calls: 0 },
    delivered: 0,           // requests delivered so far (the company's clock for reviews)
    halted: null,
    seq: 0,
  };
}

const set = (s, agentId, status, extra = {}) => {
  s.agents[agentId] = { ...(s.agents[agentId] || {}), status, ...extra };
};
const perf = (s, id) => (s.perf[id] ||= { tasks: 0, done: 0, firstPass: 0, reworks: 0, blocked: 0, lastDelivery: s.delivered, sinceHire: s.delivered });
const story = (s, id, at, what) => { const a = s.staff[id]; if (a) (a.history ||= []).push({ at, what }); };

export function apply(s, e) {
  s.seq = e.seq ?? s.seq + 1;
  const d = e.data || {};
  switch (e.type) {
    case 'office.configured':
      s.profile = { ...(s.profile || {}), ...d };
      break;

    // ---------- the living org ----------
    case 'onboarding.answered':
      s.onboarding.answers[d.qid] = d.value;
      break;
    case 'onboarding.blueprint':
      s.onboarding.blueprint = d.blueprint;
      s.onboarding.reopened = false;
      break;
    case 'onboarding.reopened':
      s.onboarding.reopened = true;
      s.onboarding.blueprint = null;
      break;
    case 'wallet.topup':
      s.wallet.balanceInr += d.inr; s.wallet.topups.push({ ...d, at: e.at }); walletTotals(s);
      break;
    case 'wallet.charge':
      s.wallet.balanceInr -= d.inr; s.wallet.charges.push({ ...d, at: e.at });
      if (s.wallet.charges.length > 500) s.wallet.charges.shift();
      if (d.requestId && s.wallet.holds[d.requestId]) s.wallet.holds[d.requestId].charged += d.inr;
      walletTotals(s);
      break;
    case 'wallet.refund':
      s.wallet.balanceInr -= d.inr; walletTotals(s);
      break;
    case 'wallet.hold':
      s.wallet.holds[d.requestId] = { inr: d.inr, charged: 0, open: true, choice: d.choice }; walletTotals(s);
      break;
    case 'wallet.release':
      if (s.wallet.holds[d.requestId]) s.wallet.holds[d.requestId].open = false;
      walletTotals(s);
      break;
    case 'spend.decided': {
      const r = s.requests[d.requestId];
      if (r) r.spend = { choice: d.choice, holdInr: d.holdInr || 0, by: d.by, exhausted: false };
      break;
    }
    case 'spend.exhausted': {
      const r = s.requests[d.requestId];
      if (r?.spend) r.spend.exhausted = true;
      break;
    }
    case 'brief.target':
      s.brief.targets.push({ id: d.id, text: d.text, metric: d.metric || null, by: d.by || null, source: d.source || 'chat', status: 'open', at: e.at });
      break;
    case 'brief.target.status': {
      const t = s.brief.targets.find((x) => x.id === d.id);
      if (t) { t.status = d.status; t.statusAt = e.at; }
      break;
    }
    case 'brief.fact':
      s.brief.facts.push({ id: d.id, topic: d.topic, text: d.text, source: d.source || 'chat', at: e.at });
      if (s.brief.facts.length > 300) s.brief.facts.shift();
      break;
    case 'brief.decision':
      s.brief.decisions.push({ id: d.id, text: d.text, by: d.by || 'together', at: e.at });
      break;
    case 'brief.ask':
      s.brief.asks.push({ id: d.id, q: d.q, topic: d.topic, gap: d.gap, answered: false, at: e.at });
      break;
    case 'brief.answered': {
      const a = s.brief.asks.find((x) => x.id === d.id);
      if (a) { a.answered = true; a.answeredAt = e.at; }
      break;
    }
    case 'question.raised':
      s.questions.push({ ...d, at: e.at });
      if (s.questions.length > 50) s.questions.shift();
      break;
    case 'org.designed':
      s.org = { summary: d.summary, direction: d.direction || [], vendors: d.vendors || [], at: e.at };
      break;
    case 'agent.hired': {
      const a = d.agent;
      s.staff[a.id] = { ...a, version: a.version || 1, history: [{ at: e.at, what: `${a.status === 'contractor' ? 'Brought in as a contractor' : 'Hired'}: ${d.reason || ''}`.trim() }] };
      perf(s, a.id).sinceHire = s.delivered;
      s.perf[a.id].lastDelivery = s.delivered;
      set(s, a.id, 'arriving', { note: 'First day' });
      break;
    }
    case 'agent.rehired': {
      const a = s.staff[d.agentId];
      if (a) { a.status = d.status; a.desk = d.desk; a.room = d.room; a.hiredFor = d.hiredFor || null; delete a.leftAt; }
      perf(s, d.agentId).lastDelivery = s.delivered;
      story(s, d.agentId, e.at, `Came back${d.status === 'contractor' ? ' as a contractor' : ''}: ${d.reason || ''}`);
      set(s, d.agentId, 'arriving', { note: 'Welcome back' });
      break;
    }
    case 'agent.retrained': {
      const a = s.staff[d.agentId];
      if (a) { a.manual = d.manual; a.version = d.version; if (d.skills) a.skills = d.skills; }
      story(s, d.agentId, e.at, `Retrained to playbook v${d.version}: ${d.reason || ''}`);
      break;
    }
    case 'agent.promoted': {
      const a = s.staff[d.agentId];
      if (a) { a.lead = true; a.title = d.title || a.title; if (d.mandate) a.mandate = d.mandate; }
      story(s, d.agentId, e.at, `Promoted to ${d.title || 'lead'}: ${d.reason || ''}`);
      break;
    }
    case 'agent.converted': {
      const a = s.staff[d.agentId];
      if (a) a.status = 'staff';
      story(s, d.agentId, e.at, `Joined as staff: ${d.reason || ''}`);
      break;
    }
    case 'agent.retired': {
      const a = s.staff[d.agentId];
      if (a) { a.status = 'retired'; a.leftAt = e.at; }
      story(s, d.agentId, e.at, `Left the company: ${d.reason || ''}`);
      set(s, d.agentId, 'leaving', { note: 'Last day' });
      break;
    }
    case 'playbook.adopted':
      s.playbooks[d.id] = { ...d, at: e.at, uses: 0 };
      break;
    case 'playbook.used': {
      const p = s.playbooks[d.id];
      if (p) p.uses += 1;
      break;
    }
    case 'retro.held':
      s.retros.push({ ...d, at: e.at });
      if (s.retros.length > 50) s.retros.shift();
      break;

    // ---------- work ----------
    case 'request.received':
      s.requests[d.id] = { id: d.id, text: d.text, from: d.from, at: e.at, status: 'planning', taskIds: [] };
      set(s, 'boss', 'planning', { note: 'Planning your request', requestId: d.id });
      break;
    case 'plan.made': {
      const r = s.requests[d.requestId];
      if (r) { r.status = 'working'; r.planSummary = d.summary; r.taskIds = d.taskIds; r.playbookId = d.playbookId || null; }
      set(s, 'boss', 'idle', { note: 'Plan sent to the desks' });
      break;
    }
    case 'task.created':
      s.tasks[d.id] = { ...d, status: 'todo', attempts: 0, history: [] };
      break;
    case 'task.started': {
      const t = s.tasks[d.taskId];
      if (t) { t.status = 'doing'; t.attempts = d.attempt; t.startedAt = e.at; }
      if (d.attempt === 1) perf(s, d.agentId).tasks += 1;
      set(s, d.agentId, 'working', { taskId: d.taskId, note: t ? t.title : '' });
      break;
    }
    case 'task.submitted': {
      const t = s.tasks[d.taskId];
      if (t) { t.status = 'checking'; t.deliverable = d.deliverable; t.handoff = d.handoff; }
      set(s, d.agentId, 'handing-in', { taskId: d.taskId, note: 'Handing in for QA' });
      set(s, 'qa', 'checking', { taskId: d.taskId, note: t ? `Checking: ${t.title}` : 'Checking' });
      break;
    }
    case 'hooks.ran': {
      const t = s.tasks[d.taskId];
      if (t) t.hooks = d.checks;
      break;
    }
    case 'task.checked': {
      const t = s.tasks[d.taskId];
      if (t) {
        t.verdict = { pass: d.pass, criteria: d.criteria, fix: d.fix };
        t.history.push({ attempt: t.attempts, pass: d.pass, fix: d.fix });
        if (d.pass && t.attempts === 1) perf(s, t.owner).firstPass += 1;
      }
      set(s, 'qa', 'idle', { note: d.pass ? 'Passed' : 'Sent back' });
      break;
    }
    case 'task.rework': {
      const t = s.tasks[d.taskId];
      if (t) t.status = 'rework';
      perf(s, d.agentId).reworks += 1;
      set(s, d.agentId, 'reworking', { taskId: d.taskId, note: 'Fixing QA notes' });
      break;
    }
    case 'task.done': {
      const t = s.tasks[d.taskId];
      if (t) { t.status = 'done'; t.doneAt = e.at; }
      // +1: this task belongs to the request in progress, which is not delivered yet.
      const p = perf(s, d.agentId); p.done += 1; p.lastDelivery = s.delivered + 1;
      set(s, d.agentId, 'reporting', { taskId: d.taskId, note: 'Done, reporting to the boss' });
      break;
    }
    case 'task.blocked': {
      const t = s.tasks[d.taskId];
      if (t) { t.status = 'blocked'; t.blockedReason = d.reason; }
      perf(s, d.agentId).blocked += 1;
      set(s, d.agentId, 'blocked', { taskId: d.taskId, note: d.reason });
      break;
    }
    case 'agent.idle':
      set(s, d.agentId, 'idle', { taskId: null, note: d.note || '' });
      break;
    case 'agent.status':
      set(s, d.agentId, d.status, { note: d.note || '' });
      break;
    case 'memory.added':
      (s.memory[d.agentId] ||= []).push({ lesson: d.lesson, taskId: d.taskId, at: e.at });
      break;
    case 'mail.sent':
      s.mail.push({ from: d.from, to: d.to, subject: d.subject, at: e.at });
      if (s.mail.length > 200) s.mail.shift();
      break;
    case 'approval.requested':
      s.approvals[d.id] = { kind: 'action', ...d, status: 'pending', at: e.at };
      break;
    case 'approval.decided': {
      const a = s.approvals[d.id];
      if (a) { a.status = d.decision; a.decidedBy = d.by; a.decidedAt = e.at; if (d.choice) a.choice = d.choice; }
      if (d.id === 'budget' && d.decision === 'approved') s.halted = null;
      break;
    }
    case 'request.delivered': {
      const r = s.requests[d.requestId];
      if (r) { r.status = 'delivered'; r.delivery = { summary: d.summary, nextSteps: d.nextSteps, at: e.at }; }
      s.delivered += 1;
      set(s, 'boss', 'idle', { note: 'Delivered' });
      break;
    }
    case 'request.failed': {
      const r = s.requests[d.requestId];
      if (r) { r.status = 'failed'; r.error = d.reason; }
      set(s, 'boss', 'idle', { note: 'Needs you' });
      break;
    }
    case 'chat.message':
      (s.chats[d.thread] ||= []).push({ from: d.from, text: d.text, at: e.at, requestId: d.requestId, question: d.question || null, ask: d.ask ?? null, kind: d.kind || null });
      break;
    case 'usage':
      s.usage.inputTokens += d.inputTokens || 0;
      s.usage.outputTokens += d.outputTokens || 0;
      s.usage.costUsd += d.costUsd || 0;
      s.usage.calls += 1;
      break;
    case 'budget.halted':
      s.halted = d.reason;
      break;
    default:
      break;
  }
  return s;
}

export function reduce(events) {
  const s = emptyState();
  for (const e of events) apply(s, e);
  return s;
}

// In-memory event store (browser demo, tests). Same interface as the file store.
export class MemoryStore {
  constructor(events = []) { this.events = [...events]; this.subs = new Set(); }
  async load() { return this.events; }
  async append(e) {
    this.events.push(e);
    for (const fn of this.subs) { try { fn(e); } catch { /* a bad listener must not stop the office */ } }
    return e;
  }
  subscribe(fn) { this.subs.add(fn); return () => this.subs.delete(fn); }
}

function walletTotals(s) {
  const w = s.wallet;
  w.balanceInr = Math.round(w.balanceInr * 100) / 100;
  w.reservedInr = Math.round(Object.values(w.holds).filter((h) => h.open).reduce((n, h) => n + Math.max(0, h.inr - h.charged), 0) * 100) / 100;
  w.availableInr = Math.round((w.balanceInr - w.reservedInr) * 100) / 100;
}
