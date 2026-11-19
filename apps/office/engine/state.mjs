// State subsystem: the office is an append-only event log; everything you see
// (board, inbox, approvals, the avatars on the floor) is reduce(events).
// A crashed or restarted office replays its log and carries on where it stopped.

export function emptyState() {
  return {
    profile: null,          // business profile (OFFICE.md, the house rules)
    requests: {},           // id -> { id, text, from, status, planSummary, taskIds, delivery }
    tasks: {},              // id -> task (the ledger)
    approvals: {},          // id -> { id, taskId, requestId, action, reason, status }
    memory: {},             // agentId -> [lessons]
    chats: {},              // thread (agentId) -> [{ from, text, at }]
    mail: [],               // [{ from, to, subject, at }]
    agents: {},             // agentId -> { status, taskId, note, at }
    usage: { inputTokens: 0, outputTokens: 0, costUsd: 0, calls: 0 },
    halted: null,           // reason, when the budget breaker trips
    seq: 0,
  };
}

const set = (s, agentId, status, extra = {}) => {
  s.agents[agentId] = { ...(s.agents[agentId] || {}), status, ...extra };
};

export function apply(s, e) {
  s.seq = e.seq ?? s.seq + 1;
  const d = e.data || {};
  switch (e.type) {
    case 'office.configured':
      s.profile = { ...(s.profile || {}), ...d };
      break;
    case 'request.received':
      s.requests[d.id] = { id: d.id, text: d.text, from: d.from, at: e.at, status: 'planning', taskIds: [] };
      set(s, 'boss', 'planning', { note: 'Planning your request', requestId: d.id });
      break;
    case 'plan.made': {
      const r = s.requests[d.requestId];
      if (r) { r.status = 'working'; r.planSummary = d.summary; r.taskIds = d.taskIds; }
      set(s, 'boss', 'idle', { note: 'Plan sent to the desks' });
      break;
    }
    case 'task.created':
      s.tasks[d.id] = { ...d, status: 'todo', attempts: 0, history: [] };
      break;
    case 'task.started': {
      const t = s.tasks[d.taskId];
      if (t) { t.status = 'doing'; t.attempts = d.attempt; t.startedAt = e.at; }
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
      if (t) { t.verdict = { pass: d.pass, criteria: d.criteria, fix: d.fix }; t.history.push({ attempt: t.attempts, pass: d.pass, fix: d.fix }); }
      set(s, 'qa', 'idle', { note: d.pass ? 'Passed' : 'Sent back' });
      break;
    }
    case 'task.rework': {
      const t = s.tasks[d.taskId];
      if (t) t.status = 'rework';
      set(s, d.agentId, 'reworking', { taskId: d.taskId, note: 'Fixing QA notes' });
      break;
    }
    case 'task.done': {
      const t = s.tasks[d.taskId];
      if (t) { t.status = 'done'; t.doneAt = e.at; }
      set(s, d.agentId, 'reporting', { taskId: d.taskId, note: 'Done, reporting to the boss' });
      break;
    }
    case 'task.blocked': {
      const t = s.tasks[d.taskId];
      if (t) { t.status = 'blocked'; t.blockedReason = d.reason; }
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
      s.approvals[d.id] = { ...d, status: 'pending', at: e.at };
      break;
    case 'approval.decided': {
      const a = s.approvals[d.id];
      if (a) { a.status = d.decision; a.decidedBy = d.by; a.decidedAt = e.at; }
      if (d.id === 'budget' && d.decision === 'approved') s.halted = null;
      break;
    }
    case 'request.delivered': {
      const r = s.requests[d.requestId];
      if (r) { r.status = 'delivered'; r.delivery = { summary: d.summary, nextSteps: d.nextSteps, at: e.at }; }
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
      (s.chats[d.thread] ||= []).push({ from: d.from, text: d.text, at: e.at, requestId: d.requestId });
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
