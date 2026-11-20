// IV-AI Office UI. Two ways to run, one page:
//  - Server mode: the Node server runs the office; this page streams its event log (SSE).
//  - Local demo: no server found (e.g. the published artifact), so the same engine runs
//    in this browser with the demo provider. No AI calls, no spend.
// Either way the page reduces the same events with the same reducer (engine/state.mjs).

import { CORE, BOSS_ID, MAX_STAFF, findAgent, hiredAgents, activeAgents } from './engine/roster.mjs';
import { assignTeam, optionById, connectionsNeeded, paidChoices, OPTIONS } from './engine/models.mjs';
import { monthlyBill, PLANS } from './engine/billing.mjs';
import { nextQuestion, progress } from './engine/onboarding.mjs';
import { emptyState, apply, MemoryStore } from './engine/state.mjs';
import { Office } from './engine/harness.mjs';
import { createDemoProvider } from './engine/providers/demo.mjs';
import { Floor } from './floor.mjs';
import { portrait } from './sprites.mjs';
import { md, esc } from './md.mjs';

const $ = (s) => document.querySelector(s);
const SAVE_KEY = 'ivai-office-demo-v4'; // v4: living brief, wallet credits and spend approvals (older saves had neither)
const FRESH_KEY = 'ivai-office-fresh';  // set when the viewer wants to onboard a new business in the demo
const TOKEN_KEY = 'ivai-office-token';
const store = { get: (k) => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch { /* storage off */ } }, del: (k) => { try { localStorage.removeItem(k); } catch { /* storage off */ } } };

let state = emptyState();
const events = [];
let api = null;          // { mode, say, chat, decide, configure, reset?, download? }
const ui = { tab: 'chat', agent: BOSS_ID, sheet: null, resetArmed: false };
let floor;

const GENERIC = [
  'Write a 90-day plan for the business with weekly goals',
  'Prepare a GST and compliance checklist for my CA',
  'Plan this month of Instagram posts',
  'Find three suppliers or freelancers we need, with sources',
  'Write a sales proposal and outreach sequence',
];

// ---------- words for events (ticker and log) ----------
const agentById = (id) => findAgent(state, id);
const nameOf = (id) => (id === 'owner' ? 'You' : agentById(id)?.name || id);
function words(e) {
  const d = e.data || {};
  const t = state.tasks[d.taskId];
  const title = t ? `"${t.title}"` : '';
  switch (e.type) {
    case 'request.received': return `You asked: ${d.text}`;
    case 'plan.made': return `Ishu planned ${d.taskIds.length} task(s) and briefed the desks`;
    case 'task.started': return `${nameOf(d.agentId)} started ${title}${d.attempt > 1 ? ` (attempt ${d.attempt})` : ''}`;
    case 'task.submitted': return `${nameOf(d.agentId)} handed ${title} to IV-Check`;
    case 'hooks.ran': { const ok = d.checks.filter((c) => c.ok).length; return `Automatic checks on ${title}: ${ok} of ${d.checks.length} passed`; }
    case 'task.checked': return d.pass ? `IV-Check passed ${title}` : `IV-Check sent ${title} back: ${d.fix}`;
    case 'task.done': return `${nameOf(d.agentId)} finished ${title}`;
    case 'task.blocked': return `${nameOf(d.agentId)} is blocked on ${title}: ${d.reason}`;
    case 'memory.added': return `IV-Libra filed a lesson for ${nameOf(d.agentId)}`;
    case 'approval.requested': return `Waiting for your approval: ${d.action}`;
    case 'approval.decided': return `You ${d.decision} an action`;
    case 'request.delivered': return `Ishu delivered: ${d.summary}`;
    case 'request.failed': return `A request stopped: ${d.reason}`;
    case 'mail.sent': return `${nameOf(d.from)} → ${nameOf(d.to)}: ${d.subject}`;
    case 'budget.halted': return `Budget breaker: ${d.reason}`;
    case 'office.configured': return 'Office settings updated';
    case 'org.designed': return `Ishu designed the company: ${d.hires.length} people hired from the IV-AI library`;
    case 'agent.hired': return `${d.agent.name} joined as ${d.agent.title}${d.agent.status === 'contractor' ? ' (contractor)' : ''}`;
    case 'agent.rehired': return `${nameOf(d.agentId)} came back${d.status === 'contractor' ? ' as a contractor' : ''}`;
    case 'agent.retrained': return `${nameOf(d.agentId)} was retrained (playbook v${d.version})`;
    case 'agent.promoted': return `${nameOf(d.agentId)} was promoted to ${d.title}`;
    case 'agent.converted': return `${nameOf(d.agentId)} joined the staff`;
    case 'agent.retired': return `${nameOf(d.agentId)} left the company: ${d.reason}`;
    case 'playbook.adopted': return `The company adopted a playbook: ${d.title}`;
    case 'retro.held': return `Retrospective: ${d.summary}`;
    case 'onboarding.blueprint': return `Ishu drafted the team blueprint: ${d.blueprint.hires.length} people`;
    case 'question.raised': return `${nameOf(d.agentId)} asked the founder ${d.questions.length} question(s)`;
    case 'wallet.topup': return `Wallet recharged: ₹${d.inr}`;
    case 'wallet.charge': return `Wallet charge: ${d.kind === 'plan' ? 'Base plan' : d.kind === 'llm' ? `AI usage (${optionById(d.model)?.label || 'paid model'})` : d.kind === 'fee' ? 'agentic fee' : d.kind} ₹${d.inr}`;
    case 'wallet.hold': return `₹${d.inr} held for a job on ${optionById(d.choice)?.label || d.choice}`;
    case 'wallet.release': return `Job settled: ₹${d.inr ?? 0} returned to the wallet`;
    case 'spend.decided': return d.choice === 'free' ? `Job runs on free models${d.reason ? ` (${d.reason})` : ''}` : `${d.by === 'owner' ? 'You' : d.by} approved ${optionById(d.choice)?.label || d.choice} for a job`;
    case 'spend.exhausted': return 'A job used its approved maximum; the rest runs free';
    case 'brief.target': return `New target: ${d.text}`;
    case 'brief.target.status': return `Target marked ${d.status}`;
    case 'brief.fact': return `Ishu learned (${d.topic}): ${d.text}`;
    case 'brief.decision': return `Decided together: ${d.text}`;
    case 'brief.ask': return `Ishu asked: ${d.q}`;
    case 'chat.message': return `${nameOf(d.from)}: ${String(d.text).split('\n')[0].slice(0, 120)}`;
    default: return null;
  }
}
const clock = (ms) => new Date(ms).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
const skin = () => state.profile?.skin || 'bots';
const pic = (id, size = 48) => portrait(agentById(id) || CORE[0], skin(), size);
let catalog = { roles: [], skills: [], workflows: [] };
const skillInfo = (id) => catalog.skills.find((s) => s.id === id);

// ---------- event intake ----------
let scheduled = false;
function onEvent(e) {
  events.push(e);
  apply(state, e);
  if (e.type === 'mail.sent' && floor) floor.mail(e.data.from, e.data.to);
  if (e.type === 'org.designed') setTimeout(renderFoot, 0);
  if (!scheduled) { scheduled = true; requestAnimationFrame(() => { scheduled = false; refresh(); }); }
}

function refresh() {
  if (floor) floor.update(state, skin());
  $('#bizName').textContent = state.profile?.businessName || 'Your AI office';
  $('#spendChip').textContent = `Wallet ${inr(state.wallet.availableInr)}`;
  const pending = Object.values(state.approvals).filter((a) => a.status === 'pending').length;
  const ap = $('#apChip');
  ap.textContent = `Approvals ${pending}`;
  ap.classList.toggle('warn', pending > 0);
  const lines = events.map(words).filter(Boolean).filter((w) => !w.includes(' → ')).slice(-4).reverse();
  $('#ticker').innerHTML = lines.map((l) => `<div>${esc(l)}</div>`).join('') || '<div>The office is quiet. Give Ishu some work.</div>';
  renderTabs();
  renderBody();
  if (ui.sheet) renderSheet();
}

// ---------- tabs ----------
const TABS = [['chat', 'Chat'], ['brief', 'Brief'], ['board', 'Board'], ['inbox', 'Inbox'], ['approvals', 'Approvals'], ['team', 'Team'], ['log', 'Log'], ['office', 'Office']];
function renderTabs() {
  const counts = {
    board: Object.values(state.tasks).filter((t) => !['done', 'blocked'].includes(t.status)).length,
    approvals: Object.values(state.approvals).filter((a) => a.status === 'pending').length,
    inbox: Object.values(state.requests).filter((r) => r.status === 'delivered').length,
    brief: state.brief.targets.filter((t) => t.status === 'open').length,
  };
  $('#tabs').innerHTML = TABS.map(([id, label]) => `<button role="tab" type="button" data-tab="${id}" aria-selected="${ui.tab === id}">${label}${counts[id] ? `<span class="n">${counts[id]}</span>` : ''}</button>`).join('');
}
function go(tab) {
  ui.tab = tab;
  store.set('ivai-office-tab', tab);
  renderTabs();
  renderFoot();
  renderBody(true);
}

// ---------- views ----------
function renderBody(force) {
  const body = $('#viewBody');
  const nearBottom = body.scrollHeight - body.scrollTop - body.clientHeight < 60;
  const html = VIEWS[ui.tab]();
  if (!force && body.dataset.html === html) return;
  body.dataset.html = html;
  body.innerHTML = html;
  if (['chat', 'team'].includes(ui.tab) && (nearBottom || force)) body.scrollTop = body.scrollHeight;
}

function thread(id) {
  const msgs = state.chats[id] || [];
  if (!msgs.length) return '';
  return msgs.map((m) => {
    const me = m.from === 'owner';
    const who = me ? (state.profile?.ownerName || 'You') : nameOf(m.from);
    const img = me ? '' : `<img src="${pic(m.from, 32)}" alt="">`;
    const initial = esc((who.trim()[0] || 'Y').toUpperCase());
    return `<div class="msg ${me ? 'me' : ''}">${img || `<span class="av owner" aria-hidden="true">${initial}</span>`}<div><div class="who">${esc(who)}<time>${clock(m.at)}</time></div><div class="bubble">${md(m.text)}</div></div></div>`;
  }).join('');
}

const VIEWS = {
  chat() {
    const intro = `<div class="msg"><img src="${pic(BOSS_ID, 32)}" alt=""><div><div class="who">Ishu · AI CEO</div><div class="bubble"><p>I run your AI team as its CEO. First I get to know your business with a few questions; then I design the team from the IV-AI library, a manager runs it day to day, IV-Check verifies every piece and IV-Kaizen keeps improving it. Anything that spends money, contacts people or goes public waits for your yes.</p></div></div></div>`;
    return `${intro}${thread(BOSS_ID)}${questionCard()}${suggestions()}`;
  },
  brief() {
    const b = state.brief;
    const fmt = (at) => new Date(at).toLocaleDateString([], { day: 'numeric', month: 'short' });
    const open = b.targets.filter((t) => t.status === 'open').reverse();
    const closed = b.targets.filter((t) => t.status !== 'open').reverse();
    const target = (t) => `<div class="card" style="grid-template-columns:minmax(0,1fr) auto"><div><div class="t">${esc(t.text)}</div><div class="s">${[t.metric && `metric: ${esc(t.metric)}`, t.by && `by ${esc(t.by)}`, `${t.source === 'founder' ? 'you added' : t.source === 'onboarding' ? 'from onboarding' : 'from a chat'} · ${fmt(t.at)}`].filter(Boolean).join(' · ')}</div></div>
      ${t.status === 'open' ? `<div class="row" style="gap:4px"><button class="btn ok" type="button" data-target="${t.id}" data-status="met">Met</button><button class="btn" type="button" data-target="${t.id}" data-status="dropped">Drop</button></div>` : `<span class="pill ${t.status === 'met' ? 'done' : 'blocked'}">${t.status}</span>`}</div>`;
    const asks = b.asks.filter((a) => !a.answered).reverse();
    const topics = [...new Set(b.facts.map((f) => f.topic))];
    const facts = topics.map((tp) => `<div class="subsys"><b>${esc(tp)}</b><span class="muted">${b.facts.filter((f) => f.topic === tp).slice(-3).map((f) => esc(f.text)).join(' · ')}</span></div>`).join('');
    return `<h2>Our brief</h2><p class="muted" style="margin-top:0">You and Ishu run the business as equals. Every chat can add a target, a fact or a decision here, and every plan the team makes reads it. Ishu asks one question at a time, only when the answer changes the plan.</p>
      <h3>Targets · ${open.length} open</h3>${open.length ? `<div class="stack">${open.map(target).join('')}</div>` : '<div class="empty">No targets yet. Tell Ishu what you want to reach, with a number and a date ("reach ₹3 lakh a month by March"), or add one here.</div>'}
      <form id="targetForm" class="stack" style="margin-top:8px"><label for="f-target">Add a target<input type="text" id="f-target" placeholder="e.g. 200 paying customers"></label><div class="row"><label for="f-target-by" style="flex:1">By when (optional)<input type="text" id="f-target-by" placeholder="e.g. March"></label><button class="btn primary" type="submit">Add</button></div></form>
      ${closed.length ? `<h3>Met or dropped · ${closed.length}</h3><div class="stack">${closed.map(target).join('')}</div>` : ''}
      ${asks.length ? `<h3>Ishu wants to know</h3><div class="stack">${asks.map((a) => `<div class="bubble">${esc(a.q)} <span class="muted" style="font-size:12px">· answer in Chat</span></div>`).join('')}</div>` : ''}
      <h3>Decisions we took · ${b.decisions.length}</h3>${b.decisions.length ? `<div class="log">${b.decisions.slice().reverse().map((d) => `<div><time>${fmt(d.at)}</time><span>${esc(d.text)}</span></div>`).join('')}</div>` : '<div class="muted" style="font-size:12px">None yet. When you and Ishu settle something ("let\'s go with the ₹299 pack"), it is written here.</div>'}
      <h3>What Ishu knows</h3>${facts || '<div class="muted" style="font-size:12px">Ishu fills this in as you talk: customers, pricing, channels, your time and cash.</div>'}`;
  },
  board() {
    const order = [['doing', 'Working'], ['rework', 'Fixing QA notes'], ['checking', 'With IV-Check'], ['todo', 'Up next'], ['blocked', 'Blocked'], ['done', 'Done']];
    const tasks = Object.values(state.tasks).reverse();
    if (!tasks.length) return '<div class="empty">No tasks yet. Ask Ishu for something in Chat and the plan appears here.</div>';
    return order.map(([st, label]) => {
      const list = tasks.filter((t) => t.status === st);
      if (!list.length) return '';
      return `<h3>${label} · ${list.length}</h3><div class="stack">${list.map(taskCard).join('')}</div>`;
    }).join('');
  },
  inbox() {
    const reqs = Object.values(state.requests).reverse();
    if (!reqs.length) return '<div class="empty">Finished work lands here, checked and ready to use.</div>';
    return reqs.map((r) => {
      const tasks = (r.taskIds || []).map((id) => state.tasks[id]).filter(Boolean);
      const done = tasks.filter((t) => t.status === 'done');
      return `<div class="stack" style="margin-bottom:18px"><div class="row"><h2 style="margin:0;flex:1;min-width:0">${esc(r.text)}</h2><span class="pill ${r.status}">${r.status}</span></div>
        ${r.delivery ? `<div class="bubble">${md(r.delivery.summary)}</div>` : r.planSummary ? `<div class="muted">${esc(r.planSummary)}</div>` : ''}
        ${done.map(taskCard).join('')}
        ${tasks.length && !done.length ? '<div class="muted">Deliverables appear as each one passes QA.</div>' : ''}</div>`;
    }).join('');
  },
  approvals() {
    const list = Object.values(state.approvals).reverse();
    if (!list.length) return '<div class="empty">Nothing needs you. When a desk prepares something that would spend money, contact people or go public, it waits here for your yes.</div>';
    const pending = list.filter((a) => a.status === 'pending');
    const past = list.filter((a) => a.status !== 'pending');
    const KIND = { org: 'Team change', action: 'Leaves the office', budget: 'Budget', spend: 'Spend from wallet' };
    const card = (a) => {
      const t = state.tasks[a.taskId];
      const face = a.kind === 'org' ? (a.change?.agentId || BOSS_ID) : (t?.owner || BOSS_ID);
      return `<div class="card" style="grid-template-columns:32px minmax(0,1fr)"><img class="av" src="${pic(face, 32)}" alt=""><div class="stack" style="gap:4px"><div class="row" style="gap:6px"><span class="pill ${a.kind === 'org' ? 'planning' : 'pending'}">${KIND[a.kind] || 'Approval'}</span></div><div class="t">${esc(a.action)}</div><div class="s">${esc(a.reason || '')}${t ? ` · from "${esc(t.title)}"` : ''}</div>
      ${a.kind === 'spend' && a.status === 'pending' ? spendChoices(a) : a.kind === 'spend' ? `<span class="pill ${a.status}">${a.choice && a.choice !== 'free' ? esc(optionById(a.choice)?.label || a.choice) : 'free models'}</span>` : a.status === 'pending' ? `<div class="row">${t ? `<button class="btn" type="button" data-open="${t.id}">Review draft</button>` : ''}<button class="btn ok" type="button" data-decide="${a.id}" data-d="approved">Approve</button><button class="btn bad" type="button" data-decide="${a.id}" data-d="rejected">Reject</button></div>` : `<span class="pill ${a.status}">${a.status}</span>`}</div></div>`;
    };
    const spendChoices = (a) => `<div class="stack" style="gap:6px;margin-top:4px">${(a.options || []).map((o) => `<button class="card" type="button" data-decide="${a.id}" data-d="approved" data-choice="${esc(o.id)}" ${o.affordable === false ? 'disabled' : ''} style="grid-template-columns:minmax(0,1fr) auto;text-align:left"><span style="min-width:0"><span class="t">${esc(o.label)}</span><br><span class="s">${esc(o.benefits || '')}</span></span><b style="font-variant-numeric:tabular-nums">${o.maxInr ? `~${inr(o.likelyInr)}<br><span class="muted" style="font-size:11px;font-weight:400">max ${inr(o.maxInr)}</span>` : '₹0'}</b></button>`).join('')}<div class="muted" style="font-size:12px">The maximum is held from your wallet; you pay actual usage plus the ${Math.round((billingInfo?.settings?.feeRate ?? 0.05) * 100)}% agentic fee, and the rest comes back.</div></div>`;
    return `${pending.length ? `<h3>Waiting for you · ${pending.length}</h3><div class="stack">${pending.map(card).join('')}</div>` : ''}${past.length ? `<h3>Decided</h3><div class="stack">${past.map(card).join('')}</div>` : ''}`;
  },
  team() {
    const a = agentById(ui.agent) || CORE[0];
    const st = state.agents[a.id] || { status: 'idle' };
    const mem = state.memory[a.id] || [];
    const p = state.perf[a.id];
    const hired = hiredAgents(state);
    const alumni = Object.values(state.staff).filter((m) => m.status === 'retired');
    const mate = (m) => {
      const s = m.status === 'retired' ? 'left' : m.status === 'contractor' ? 'contractor' : state.agents[m.id]?.status || 'idle';
      return `<button class="mate" type="button" data-agent="${m.id}" aria-pressed="${m.id === a.id}"><img src="${pic(m.id, 44)}" alt=""><b>${m.lead ? '★ ' : ''}${esc(m.name)}</b><small>${esc(m.title)}</small><span class="pill ${s === 'left' ? 'blocked' : s === 'contractor' ? 'pending' : s}">${s}${m.version > 1 ? ` · v${m.version}` : ''}</span></button>`;
    };
    const org = !state.org
      ? '<div class="empty">No team yet. Fill in Office (what you sell, who your customers are) or give Ishu a first job: he will design the company from the IV-AI library.</div>'
      : `<div class="muted" style="margin-bottom:8px">${esc(state.org.summary)}</div>`;
    const sections = `${org}
      <h3>Leadership and governance</h3><div class="team">${CORE.map(mate).join('')}</div>
      ${hired.length ? `<h3>Team · ${hired.length} of ${MAX_STAFF} seats</h3><div class="team">${hired.map(mate).join('')}</div>` : ''}
      ${alumni.length ? `<h3>Alumni · ${alumni.length}</h3><div class="team">${alumni.map(mate).join('')}</div>` : ''}
      <div class="row" style="margin-top:10px"><button class="btn" type="button" id="reviewBtn" ${state.org ? '' : 'disabled'}>Ask Ishu to review the team</button></div>`;
    const card = (s) => { const k = skillInfo(s); return `<span class="tag" title="${esc(k?.description || '')}">${esc(s)}${k ? ` · ${esc(k.kit)}` : ''}</span>`; };
    const score = p && !a.core ? `<div class="stats">${[['tasks', p.tasks], ['first-time passes', p.firstPass], ['sent back', p.reworks], ['blocked', p.blocked], ['done', p.done], ['playbook', `v${a.version || 1}`]].map(([l, n]) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`).join('')}</div>` : '';
    const history = (a.history || []).slice().reverse().map((h) => `<div><time>${new Date(h.at).toLocaleDateString([], { day: 'numeric', month: 'short' })}</time><span>${esc(h.what)}</span></div>`).join('');
    const detail = `<h3>${a.lead ? '★ ' : ''}${esc(a.name)} · ${esc(a.title)}</h3><div class="stack">
      <div>${esc(a.mandate)}</div>
      ${a.source ? `<div class="muted" style="font-size:12px">Hired from: ${esc(a.source)}${a.status === 'contractor' ? ' · contractor for one job' : ''}</div>` : ''}
      ${(() => { const m = teamModels()[a.id]; if (!m) return ""; const media = Object.entries(m.media || {}).map(([k, id]) => `${k}: ${optionById(id)?.label}`).join(" · "); return `<div class="muted" style="font-size:12px">Runs on: <b>${esc(optionById(m.text)?.label || m.text)}</b>, ${esc(m.effort)} effort${media ? ` · ${esc(media)}` : ""}</div>`; })()}
      ${st.note && a.status !== 'retired' ? `<div class="muted">Now: ${esc(st.note)}</div>` : ''}
      ${score}
      <div><b style="font-size:12px">Skills from the IV-AI library</b><div class="tags" style="margin-top:4px">${a.skills.map(card).join('')}</div></div>
      ${a.manual ? `<details><summary style="font-size:12px;font-weight:600;cursor:pointer">Desk playbook v${a.version || 1}</summary><div class="bubble" style="margin-top:6px">${md(a.manual)}</div></details>` : ''}
      ${history ? `<div><b style="font-size:12px">History</b><div class="log" style="margin-top:4px">${history}</div></div>` : ''}
      <div><b style="font-size:12px">Memory</b>${mem.length ? `<ul style="margin:4px 0;padding-left:18px">${mem.slice(-6).reverse().map((m) => `<li>${esc(m.lesson)}</li>`).join('')}</ul>` : '<div class="muted" style="font-size:12px">No lessons filed yet. IV-Libra adds them after each finished task.</div>'}</div></div>
      ${a.status === 'retired' ? '' : `<h3>Chat with ${esc(a.name)}</h3>${thread(a.id) || `<div class="muted" style="font-size:12px">Ask ${esc(a.name)} anything about their desk. New work goes through Ishu.</div>`}`}`;
    const pbs = Object.values(state.playbooks);
    const playbooks = pbs.length ? `<h3>Company playbooks · ${pbs.length}</h3><div class="stack">${pbs.map((b) => `<div class="bubble"><b>${esc(b.title)}</b> <span class="muted" style="font-size:12px">used ${b.uses} time(s) · when: ${esc(b.when || 'similar jobs')}</span><ol>${b.steps.map((x) => `<li>${esc(x)}</li>`).join('')}</ol></div>`).join('')}</div>` : '';
    return sections + detail + playbooks;
  },
  log() {
    const s = state;
    const tasks = Object.values(s.tasks);
    const checked = events.filter((e) => e.type === 'task.checked');
    const stat = (n, l) => `<div class="stat"><b>${n}</b><span>${l}</span></div>`;
    const stats = `<div class="stats">${stat(events.length, 'events in the log')}${stat(tasks.filter((t) => t.acceptance?.length).length, 'tasks with criteria')}${stat(events.filter((e) => e.type === 'hooks.ran').length, 'hook runs')}${stat(checked.filter((e) => e.data.pass).length, 'QA passes')}${stat(checked.filter((e) => !e.data.pass).length, 'sent back')}${stat(Object.values(s.memory).reduce((n, l) => n + l.length, 0), 'lessons filed')}</div>`;
    const usage = `<div class="muted" style="font-size:12px;margin-bottom:10px">${s.usage.calls} model call(s) · ${s.usage.inputTokens.toLocaleString()} in / ${s.usage.outputTokens.toLocaleString()} out tokens · $${s.usage.costUsd.toFixed(4)}</div>`;
    const rows = events.slice(-200).reverse().map((e) => { const w = words(e); return w ? `<div><time>${clock(e.at)}</time><span>${esc(w)}</span></div>` : ''; }).join('');
    return `${stats}${usage}<div class="log">${rows || '<div class="muted">Empty.</div>'}</div>`;
  },
  office() {
    const p = state.profile || {};
    const demo = api?.mode === 'demo';
    const sub = (t, d) => `<div class="subsys"><b>${t}</b><span class="muted">${d}</span></div>`;
    return `<h2>Your business</h2><p class="muted" style="margin-top:0">Every desk reads this before it works. House rules outrank everything else.</p>
      <form id="profileForm" class="stack">
        <label for="f-businessName">Business name<input type="text" id="f-businessName" name="businessName" value="${esc(p.businessName || '')}"></label>
        <label for="f-ownerName">Your name<input type="text" id="f-ownerName" name="ownerName" value="${esc(p.ownerName || '')}"></label>
        <label for="f-about">What you sell<textarea class="field" id="f-about" name="about">${esc(p.about || '')}</textarea></label>
        <label for="f-audience">Your customers<textarea class="field" id="f-audience" name="audience">${esc(p.audience || '')}</textarea></label>
        <label for="f-voice">How you sound<input type="text" id="f-voice" name="voice" value="${esc(p.voice || '')}"></label>
        <label for="f-rules">House rules<textarea class="field" id="f-rules" name="rules" placeholder="e.g. Never promise delivery times. Prices only from our menu.">${esc(p.rules || '')}</textarea></label>
        <div class="row"><button class="btn primary" type="submit">Save</button><span class="muted" id="saved"></span></div>
      </form>
      ${planPanel()}
      <h3>Who works here</h3><div class="row"><span class="seg"><button type="button" data-skin="bots" aria-pressed="${skin() === 'bots'}">IV-AI bots</button><button type="button" data-skin="clones" aria-pressed="${skin() === 'clones'}">Ishu clones</button></span></div>
      <h3>Team changes</h3><p class="muted" style="margin-top:0">After every job Ishu retrains desks and saves good routines on his own. Hiring, keeping a contractor, promoting and letting someone go:</p><div class="row"><span class="seg"><button type="button" data-auto="no" aria-pressed="${!state.profile?.autoOrg}">Ask me first</button><button type="button" data-auto="yes" aria-pressed="${!!state.profile?.autoOrg}">Let Ishu decide</button></span></div>
      <h3>How the harness keeps it reliable</h3>
      ${sub('Instructions', 'Your house rules plus one short manual per desk. Each agent reads only what its job needs.')}
      ${sub('State', 'Every action is an event in an append-only log. The board, inbox and this floor are replays of it; a restart picks up where it stopped.')}
      ${sub('Verification', 'Automatic checks run first, then IV-Check grades each piece against its acceptance criteria. The maker never grades its own work.')}
      ${sub('Scope', `One task per desk at a time, at most 6 tasks a request, 2 attempts a task before it is blocked and brought to you.`)}
      ${sub('Lifecycle and memory', 'Briefs go in, handoff notes and lessons come out; IV-Libra files the lessons so the next task starts smarter.')}
      ${sub('A company that grows', 'Ishu builds the team from the IV-AI library for your business, brings in contractors for new kinds of work, and after every job retrains desks, adopts playbooks and proposes hires, promotions and departures on the evidence of each scorecard. Company policy stays in code: no retraining can remove it.')}
      ${sub('Control', 'A spend budget with a breaker, and an approvals queue for anything paid, outbound, public or destructive.')}
      <h3>Engine</h3><p class="muted" style="margin-top:0">${demo
        ? 'Demo mode: this office runs in your browser with sample outputs, no AI calls and no spend. It starts as IV-AI\'s own team (Ishu AI Agentic Team); you can also onboard a new business with Ishu.'
        : api?.live ? 'Live: your Claude account is connected; each agent runs on the model shown on the Team tab.' : 'Demo engine until you connect your Claude account below: Ishu needs it to run your team for real.'}</p>
      ${demo ? `<div class="row"><button class="btn primary" type="button" id="freshBtn">Onboard a new business with Ishu</button><button class="btn bad" type="button" id="resetBtn">${ui.resetArmed ? 'Tap again to clear this demo office' : 'Reset the demo office'}</button></div>` : ''}`;
  },
};

// Plan, wallet and connections: where the founder's money goes, in the open.
let billingInfo = null;   // from the server (/api/billing); null in the demo
const inr = (n) => `₹${Number(n || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`;
function planPanel() {
  const p = state.profile || {};
  if (!state.org && !p.plan) return '';
  const demo = api?.mode === 'demo';
  const w = billingInfo ? { balanceInr: billingInfo.balanceInr, reservedInr: billingInfo.reservedInr, availableInr: billingInfo.availableInr } : state.wallet;
  const planInr = billingInfo?.plan?.inr ?? PLANS.base.inr;
  const feePct = Math.round((billingInfo?.settings?.feeRate ?? 0.05) * 100);
  const spentThisMonth = state.wallet.charges.filter((c) => c.kind !== 'plan' && c.at > Date.now() - 30 * 86400000).reduce((n, c) => n + c.inr, 0);
  const bill = monthlyBill({ creditsInr: spentThisMonth, settings: billingInfo?.settings || {} });
  const conns = (billingInfo?.connections || connectionsNeeded(teamModels(), new Set(p.connected || [])).map((c) => ({ ...c, connected: (p.connected || []).includes(c.id) }))).filter((c) => c.id !== 'ivai-pool');
  const row = (l, v, note = '') => `<div class="row" style="justify-content:space-between"><span>${l}${note ? ` <span class="muted" style="font-size:12px">${note}</span>` : ''}</span><b style="font-variant-numeric:tabular-nums">${v}</b></div>`;
  const mode = p.spendMode || 'ask';
  return `<h3>Your plan · every rupee in the open</h3><div class="stack" style="gap:4px">
    ${row(`<b>${esc(PLANS.base.label)}</b>`, `${inr(planInr)} / month`, state.profile?.internal ? 'IV-AI\'s own office: not charged' : 'prepaid from your wallet')}
    <div class="muted" style="font-size:12px">${PLANS.base.includes.map(esc).join(' · ')}</div>
    ${row('Paid AI used, last 30 days', inr(bill.lines.llmInr), `+ ${feePct}% agentic fee ${inr(bill.lines.feeInr)}`)}
    ${row('Wallet balance', inr(w.balanceInr), demo ? 'demo credits' : '')}
    ${w.reservedInr ? row('Held for running jobs', inr(w.reservedInr), 'the unused part comes back') : ''}
    ${row('<b>Available for paid jobs</b>', inr(w.availableInr))}
  </div>
  ${billingInfo || demo ? `<form id="topupForm" class="row" style="margin-top:8px"><label for="f-topup" style="flex:1">Recharge wallet (₹)<input type="text" id="f-topup" inputmode="numeric" value="500"></label><button class="btn primary" type="submit">Recharge</button></form>` : ''}
  <h3>Paid models · only on jobs you approve</h3><p class="muted" style="margin-top:0">Every job runs on free models unless you choose a paid one for it. Ishu shows the likely and maximum cost first; you pay what is used plus ${feePct}%.</p>
  <div class="row"><span class="seg"><button type="button" data-spend="ask" aria-pressed="${mode === 'ask'}">Ask me per job</button><button type="button" data-spend="free-only" aria-pressed="${mode === 'free-only'}">Free models only</button></span></div>
  <form id="autoForm" class="row" style="margin-top:8px"><label for="f-auto" style="flex:1">Auto-approve jobs up to (₹, 0 = always ask)<input type="text" id="f-auto" inputmode="numeric" value="${Number(p.autoApproveInr || 0)}"></label><label for="f-defpaid" style="flex:1">on<select id="f-defpaid">${paidChoices({ cap: 'write' }).map((o) => `<option value="${esc(o.id)}" ${(p.defaultPaid || 'claude:sonnet') === o.id ? 'selected' : ''}>${esc(o.label)}</option>`).join('')}</select></label><button class="btn" type="submit">Save</button></form>
  <details style="margin-top:8px"><summary style="font-size:13px;font-weight:600;cursor:pointer">What each model is good for</summary><div class="stack" style="margin-top:6px">${OPTIONS.filter((o) => o.kind === 'text').map((o) => `<div class="subsys"><b>${esc(o.label)} <span class="pill ${o.free ? 'done' : 'pending'}">${o.free ? 'free' : o.tier || 'paid'}</span></b><span class="muted">${esc(o.benefits || '')}${o.dataNote ? ` <i>${esc(o.dataNote)}</i>` : ''}</span></div>`).join('')}</div></details>
  <h3>How the team picks models</h3><div class="row"><span class="seg">${['free-first', 'balanced', 'premium'].map((t) => `<button type="button" data-tier="${t}" aria-pressed="${(p.tier || 'free-first') === t}">${t}</button>`).join('')}</span></div>
  <p class="muted" style="margin-top:6px;font-size:12px">Free-first uses free models everywhere. Balanced and premium use paid models from your own keys, or from the wallet on jobs you approve.</p>
  <h3>Your free accounts · more free capacity, your keys</h3><div class="stack">${conns.map((c) => `<div class="card" style="grid-template-columns:minmax(0,1fr) auto"><div><div class="t">${esc(c.label)}${c.required ? ' <span class="pill pending">required</span>' : ''}</div><div class="s">${esc(c.how || '')}${c.url ? ` <a href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">Open sign-up</a>` : ''}</div>
    ${!demo && billingInfo && c.url ? `<form class="row" data-connect="${esc(c.id)}" style="margin-top:6px"><input type="password" id="key-${esc(c.id)}" aria-label="API key for ${esc(c.label)}" placeholder="${c.connected ? 'Connected · paste to replace' : 'Paste API key'}" style="flex:1;min-width:0"><button class="btn" type="submit">Save</button></form>` : ''}</div><span class="pill ${c.connected ? 'done' : ''}">${c.connected ? 'connected' : demo ? 'demo' : 'not yet'}</span></div>`).join('') || '<div class="muted" style="font-size:12px">The team runs on IV-AI\'s shared free pool. Connect your own free accounts for more capacity.</div>'}</div>`;
}

// The question Ishu is waiting on during onboarding, as tappable options.
const picks = new Set();
function questionCard() {
  if (state.org) return '';
  const q = nextQuestion(state.onboarding.answers);
  const asked = (state.chats[BOSS_ID] || []).filter((m) => m.question).at(-1)?.question;
  if (!q || !asked || asked.id !== q.id) return '';
  const { done, total } = progress(state.onboarding.answers);
  const head = `<div class="muted" style="font-size:12px;margin:0 0 6px 40px">${esc(asked.section || '')} · question ${done + 1} of ${total}</div>`;
  if (q.type === 'one') return `${head}<div class="chips" style="margin-left:40px">${q.options.map((o) => `<button class="suggest" type="button" data-answer="${esc(o.value)}" data-q="${q.id}">${esc(o.label)}</button>`).join('')}</div>`;
  if (q.type === 'many') return `${head}<div class="chips" style="margin-left:40px">${q.options.map((o) => `<button class="suggest" type="button" data-pick="${esc(o.value)}" aria-pressed="${picks.has(o.value)}" style="${picks.has(o.value) ? 'border-style:solid;border-color:var(--accent);color:var(--ink)' : ''}">${esc(o.label)}</button>`).join('')}<button class="btn primary" type="button" data-answer-many="${q.id}" ${picks.size ? '' : 'disabled'}>Done</button></div>`;
  return `${head}<div class="muted" style="font-size:12px;margin-left:40px">Type your answer below.</div>`;
}
function suggestions() {
  if (!state.org) return '';
  const own = [...(state.org.direction || []).map((d) => `Plan the work for: ${d}`), ...(state.org.vendors || []).slice(0, 2).map((v) => `Find: ${v}`)];
  const list = [...new Set([...own, ...GENERIC])].slice(0, 6);
  return `<div class="chips">${list.map((s) => `<button class="suggest" type="button" data-suggest="${esc(s)}">${esc(s)}</button>`).join('')}</div>`;
}
const teamModels = () => assignTeam(activeAgents(state), { tier: state.profile?.tier || 'free-first', connected: new Set([...(state.profile?.connected || []), 'ivai-pool']), allowPaid: true });

function taskCard(t) {
  const owner = agentById(t.owner);
  const tries = t.attempts > 1 ? ` · attempt ${t.attempts}` : '';
  return `<button class="card" type="button" data-open="${t.id}"><img class="av" src="${pic(t.owner, 32)}" alt=""><span style="min-width:0"><span class="t">${esc(t.title)}</span><br><span class="s">${esc(owner?.name || t.owner)}${tries}</span></span><span class="pill ${t.status}">${t.status}</span></button>`;
}

// ---------- the deliverable sheet ----------
function renderSheet() {
  const t = state.tasks[ui.sheet];
  if (!t) return closeSheet();
  const owner = agentById(t.owner);
  const v = t.verdict;
  const crit = v?.criteria?.length ? v.criteria : (t.acceptance || []).map((c) => ({ criterion: c, pass: null }));
  const verdict = `<div class="verdict">${crit.map((c) => `<div><span class="pill ${c.pass === true ? 'done' : c.pass === false ? 'blocked' : ''}">${c.pass === true ? 'pass' : c.pass === false ? 'fix' : 'open'}</span><span>${esc(c.criterion)}${c.note && c.pass === false ? ` · ${esc(c.note)}` : ''}</span></div>`).join('')}</div>`;
  const hooks = t.hooks ? `<div class="tags">${t.hooks.map((h) => `<span class="tag" title="${esc(h.note)}">${h.ok ? '✓' : '✗'} ${esc(h.id)}</span>`).join('')}</div>` : '';
  const history = t.history?.length > 1 ? `<div class="muted" style="font-size:12px;margin-top:6px">QA history: ${t.history.map((h) => `attempt ${h.attempt} ${h.pass ? 'passed' : 'sent back'}`).join(', ')}</div>` : '';
  $('#sheetBody').innerHTML = `<div class="row" style="justify-content:space-between;margin-bottom:10px"><div class="row"><img class="av" src="${pic(t.owner, 32)}" alt=""><div><b>${esc(owner?.name || '')}</b><div class="muted" style="font-size:12px">${esc(owner?.title || '')}</div></div></div>
    <div class="row">${t.deliverable ? '<button class="btn" type="button" id="copyBtn">Copy</button>' : ''}${t.deliverable && api?.download ? `<a class="btn" href="${api.download(t.id)}">Download .md</a>` : ''}<button class="btn" type="button" id="closeSheet">Close</button></div></div>
    <div class="row" style="margin-bottom:6px"><span class="pill ${t.status}">${t.status}</span>${t.externalAction ? `<span class="pill pending">needs approval to: ${esc(t.externalAction)}</span>` : ''}</div>
    <h3>Brief</h3><div>${esc(t.brief)}</div>
    <h3>Acceptance criteria · IV-Check</h3>${verdict}${v?.fix && !v.pass ? `<div class="muted">QA note: ${esc(v.fix)}</div>` : ''}${hooks}${history}
    ${t.handoff ? `<h3>Handoff note</h3><div>${esc(t.handoff)}</div>` : ''}
    <h3>Deliverable</h3>${t.deliverable ? `<div class="doc">${md(t.deliverable)}</div>` : '<div class="muted">Not written yet.</div>'}`;
}
function openSheet(id) { ui.sheet = id; $('#sheet').hidden = false; renderSheet(); }
function closeSheet() { ui.sheet = null; $('#sheet').hidden = true; }

// ---------- footers (composers) ----------
function renderFoot() {
  const foot = $('#viewFoot');
  if (ui.tab === 'chat' || ui.tab === 'team') {
    const to = ui.tab === 'chat' ? BOSS_ID : ui.agent;
    const target = agentById(to);
    if (!target || target.status === 'retired') { foot.innerHTML = ''; return; }
    const who = target.name;
    foot.innerHTML = `<form class="compose" id="composer"><textarea id="msg-${to}" aria-label="Message ${esc(who)}" placeholder="${ui.tab === 'chat' ? (state.org ? 'Give Ishu work, or ask anything…' : 'Answer Ishu…') : `Ask ${esc(who)}…`}"></textarea><button class="btn primary" type="submit">Send</button></form>`;
    const draft = store.get(`ivai-draft-${to}`);
    if (draft) foot.querySelector('textarea').value = draft;
  } else foot.innerHTML = '';
}

async function send(text) {
  const to = ui.tab === 'chat' ? BOSS_ID : ui.agent;
  const t = text.trim();
  if (!t) return;
  store.del(`ivai-draft-${to}`);
  try {
    if (to === BOSS_ID) await api.say(t); else await api.chat(to, t);
  } catch (err) { toast(`Could not send: ${err.message}`); }
}

function toast(msg) { $('#ticker').insertAdjacentHTML('afterbegin', `<div style="color:var(--bad)">${esc(msg)}</div>`); }

// ---------- events from the page ----------
function wire() {
  $('#tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-tab]'); if (b) go(b.dataset.tab); });
  $('#apChip').addEventListener('click', () => go('approvals'));
  $('#sheet').addEventListener('click', (e) => { if (e.target.id === 'sheet' || e.target.id === 'closeSheet') closeSheet(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && ui.sheet) closeSheet(); });
  $('#sheetBody').addEventListener('click', async (e) => {
    if (e.target.id !== 'copyBtn') return;
    const t = state.tasks[ui.sheet];
    try { await navigator.clipboard.writeText(t.deliverable); e.target.textContent = 'Copied'; } catch {
      const doc = $('#sheetBody .doc'); const r = document.createRange(); r.selectNodeContents(doc); const s = getSelection(); s.removeAllRanges(); s.addRange(r);
      e.target.textContent = 'Selected: press copy';
    }
  });
  $('#viewFoot').addEventListener('submit', (e) => { e.preventDefault(); const ta = e.target.querySelector('textarea'); const v = ta.value; ta.value = ''; send(v); });
  $('#viewFoot').addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && e.target.tagName === 'TEXTAREA') { e.preventDefault(); e.target.form.requestSubmit(); } });
  $('#viewFoot').addEventListener('input', (e) => { if (e.target.tagName === 'TEXTAREA') store.set(`ivai-draft-${e.target.id.slice(4)}`, e.target.value); });
  $('#viewBody').addEventListener('click', async (e) => {
    const el = e.target.closest('[data-suggest],[data-open],[data-decide],[data-agent],[data-skin],[data-auto],[data-answer],[data-pick],[data-answer-many],[data-tier],[data-spend],[data-target],#resetBtn,#reviewBtn,#freshBtn');
    if (!el) return;
    if (el.dataset.answer) return api.answer(el.dataset.q, el.dataset.answer);
    if (el.dataset.pick) { picks.has(el.dataset.pick) ? picks.delete(el.dataset.pick) : picks.add(el.dataset.pick); return renderBody(true); }
    if (el.dataset.answerMany) { const v = [...picks]; picks.clear(); return api.answer(el.dataset.answerMany, v); }
    if (el.dataset.tier) return api.configure({ tier: el.dataset.tier });
    if (el.dataset.spend) return api.configure({ spendMode: el.dataset.spend });
    if (el.dataset.target) { el.disabled = true; try { await api.setTarget(el.dataset.target, el.dataset.status); } catch (err) { toast(err.message); } return; }
    if (el.id === 'freshBtn') { store.set(FRESH_KEY, '1'); return api.reset(); }
    if (el.dataset.suggest) return send(el.dataset.suggest);
    if (el.dataset.open) return openSheet(el.dataset.open);
    if (el.dataset.agent) { ui.agent = el.dataset.agent; floor.select(ui.agent); renderFoot(); return renderBody(true); }
    if (el.dataset.skin) return api.configure({ skin: el.dataset.skin });
    if (el.dataset.auto) return api.configure({ autoOrg: el.dataset.auto === 'yes' });
    if (el.id === 'reviewBtn') { el.disabled = true; el.textContent = 'Ishu is reviewing the team…'; return api.review(); }
    if (el.dataset.decide) {
      el.disabled = true;
      try { await api.decide(el.dataset.decide, el.dataset.d, el.dataset.choice || null); } catch (err) { toast(err.message); }
      return;
    }
    if (el.id === 'resetBtn') {
      if (!ui.resetArmed) { ui.resetArmed = true; renderBody(true); setTimeout(() => { ui.resetArmed = false; if (ui.tab === 'office') renderBody(true); }, 4000); return; }
      return api.reset();
    }
  });
  $('#viewBody').addEventListener('submit', async (e) => {
    if (e.target.dataset.connect) {
      e.preventDefault();
      const id = e.target.dataset.connect; const input = e.target.querySelector('input');
      try { await api.connect(id, input.value); input.value = ''; input.placeholder = 'Connected · paste to replace'; await loadBilling(); renderBody(true); } catch (err) { toast(err.message); }
      return;
    }
    if (e.target.id === 'topupForm') {
      e.preventDefault();
      try { await api.topup(Number($('#f-topup').value.replace(/[₹,\s]/g, ''))); await loadBilling(); renderBody(true); } catch (err) { toast(err.message); }
      return;
    }
    if (e.target.id === 'targetForm') {
      e.preventDefault();
      const tx = $('#f-target').value.trim(); if (!tx) return;
      try { await api.addTarget({ text: tx, by: $('#f-target-by').value.trim() || null }); } catch (err) { toast(err.message); }
      return;
    }
    if (e.target.id === 'autoForm') {
      e.preventDefault();
      await api.configure({ autoApproveInr: Math.max(0, Number($('#f-auto').value.replace(/[₹,\s]/g, '')) || 0), defaultPaid: $('#f-defpaid').value });
      return;
    }
    if (e.target.id !== 'profileForm') return;
    e.preventDefault();
    const p = Object.fromEntries(new FormData(e.target).entries());
    await api.configure(p);
    const s = $('#saved'); if (s) s.textContent = 'Saved. Every desk uses it from the next task.';
  });
}

// ---------- modes ----------
async function serverMode(health) {
  let token = store.get(TOKEN_KEY);
  const authed = async (path, opts = {}) => {
    const res = await fetch(path, { ...opts, headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}`, ...(opts.headers || {}) } });
    if (res.status === 401) { store.del(TOKEN_KEY); location.reload(); }
    if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error || res.statusText);
    return res.json().catch(() => ({}));
  };
  if (!token || !(await fetch('./api/me', { headers: { Authorization: `Bearer ${token}` } })).ok) {
    token = await askToken(health);
  }
  const me = await authed('./api/me');
  api = {
    mode: 'server', live: me.live,
    say: (text) => authed('./api/say', { method: 'POST', body: JSON.stringify({ text }) }),
    answer: (qid, value) => authed('./api/answer', { method: 'POST', body: JSON.stringify({ qid, value }) }),
    connect: async (connection, key) => { const r = await authed('./api/connect', { method: 'POST', body: JSON.stringify({ connection, key }) }); api.live = r.live; setModeChip(); return r; },
    topup: (amount) => authed('./api/wallet/topup', { method: 'POST', body: JSON.stringify({ inr: amount }) }),
    billing: () => authed('./api/billing'),
    chat: (id, text) => authed(`./api/chat/${id}`, { method: 'POST', body: JSON.stringify({ text }) }),
    decide: (id, decision, choice = null) => authed(`./api/approvals/${id}`, { method: 'POST', body: JSON.stringify({ decision, choice }) }),
    addTarget: (t) => authed('./api/brief/target', { method: 'POST', body: JSON.stringify(t) }),
    setTarget: (id, status) => authed(`./api/brief/target/${id}`, { method: 'POST', body: JSON.stringify({ status }) }),
    configure: (p) => authed('./api/office', { method: 'POST', body: JSON.stringify(p) }),
    review: () => authed('./api/review', { method: 'POST', body: '{}' }),
    download: (id) => `./api/tasks/${id}.md?token=${encodeURIComponent(token)}`,
  };
  setModeChip();
  const es = new EventSource(`./api/events?token=${encodeURIComponent(token)}&since=${state.seq}`);
  es.onmessage = (m) => { const e = JSON.parse(m.data); if (e.seq > state.seq) onEvent(e); };
  await loadBilling();
  setInterval(() => { if (ui.tab === 'office') loadBilling().then(() => renderBody(true)); }, 60000);
}
function setModeChip() {
  $('#modeChip').textContent = api.mode === 'demo' ? 'Demo · in your browser' : api.live ? 'Live · Claude connected' : 'Connect Claude to go live';
  $('#modeChip').classList.toggle('live', !!api.live);
}
async function loadBilling() {
  if (!api?.billing) return;
  try { billingInfo = await api.billing(); } catch { /* the panel falls back to estimates */ }
}

function askToken(health) {
  return new Promise((resolve) => {
    $('#app').hidden = true;
    const w = $('#loginWrap');
    w.hidden = false;
    w.innerHTML = `<form class="login" id="loginForm"><h2>Open your IV-AI office</h2><p class="muted" style="margin:0">Paste the owner token IV-AI gave you when your office was created.</p><label for="tok">Owner token<input type="password" id="tok" autocomplete="current-password"></label><button class="btn primary" type="submit">Open the office</button></form>`;
    $('#loginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const t = $('#tok').value.trim();
      const ok = (await fetch('./api/me', { headers: { Authorization: `Bearer ${t}` } })).ok;
      if (!ok) { $('#tok').setCustomValidity('That token was not accepted'); $('#tok').reportValidity(); return; }
      store.set(TOKEN_KEY, t);
      w.hidden = true; $('#app').hidden = false;
      resolve(t);
    });
  });
}

async function demoMode() {
  let saved = [];
  try { saved = JSON.parse(store.get(SAVE_KEY) || '[]'); } catch { saved = []; }
  const mem = new MemoryStore();
  let pending = null;
  mem.subscribe((e) => {
    onEvent(e);
    clearTimeout(pending);
    pending = setTimeout(() => store.set(SAVE_KEY, JSON.stringify(mem.events.slice(-3000))), 300);
  });
  for (const e of saved) { mem.events.push(e); onEvent(e); }
  // Demo only: illustrative per-million-token prices and exchange rate so the spend flow can be
  // shown. Not real prices: the server reads them from the operator's settings (OFFICE_PRICE_*).
  const DEMO_PRICES = { HAIKU: [1, 5], SONNET: [3, 15], OPUS: [5, 25], FABLE: [10, 50], GPT: [3, 15], KIMI: [0.6, 2.5], GLM: [0.6, 2.2], DEEPSEEK: [0.3, 1.2], GEMINI_PRO: [2, 12] };
  const office = new Office({ store: mem, provider: createDemoProvider(), catalog,
    config: { paceMs: 900, usdInr: 85, prices: DEMO_PRICES, creditAccounts: ['anthropic', 'openai', 'moonshot', 'zai', 'deepseek', 'google-ai-paid'] } });
  api = {
    mode: 'demo',
    say: (t) => office.say(t),
    answer: (qid, v) => office.answer(qid, v),
    chat: (id, t) => office.chatWith(id, t),
    decide: (id, d, choice = null) => office.decide(id, d, 'owner', choice),
    addTarget: (t) => office.addTarget(t),
    setTarget: (id, st) => office.setTarget(id, st),
    topup: (inr) => { if (!(inr > 0)) throw new Error('Enter an amount'); return office.emit('wallet.topup', { inr, note: 'demo credits (not real money)' }); },
    configure: (p) => office.configure(p),
    review: () => office.reviewTeam(),
    reset: () => { store.del(SAVE_KEY); location.reload(); },
  };
  setModeChip();
  await office.init();
  if (saved.length) return;
  if (store.get(FRESH_KEY)) { store.del(FRESH_KEY); return office.start(); }   // a new business: Ishu's interview
  // First visit: IV-AI's own office, onboarded from Ishan's answers. Ishu drafts the blueprint,
  // the demo approves it after a moment (in the real dashboard Ishan does), and the first job starts.
  let answers = null;
  try { answers = await (await fetch('./engine/ishu-ai-answers.json')).json(); } catch { /* fall back to a fresh interview */ }
  if (!answers) return office.start();
  delete answers._note; delete answers._confirm;
  await office.onboardWith(answers, { approve: false });
  await office.emit('wallet.topup', { inr: 500, note: 'demo credits (not real money)' });
  setTimeout(async () => {
    await office.decide('blueprint', 'approved', 'demo');
    // The first job asks how to run (free or paid from the wallet); the demo founder picks a
    // paid model after a moment so the hold, the actual charges and the refund all show.
    setTimeout(async () => {
      await office.say('Write the founder onboarding page for the ₹499 Base plan, with credits and the 5% agentic fee explained');
      const pick = setInterval(async () => {
        const a = Object.values(office.state.approvals).find((x) => x.kind === 'spend' && x.status === 'pending');
        if (!a) return;
        clearInterval(pick);
        const c = a.options.find((o) => o.id === 'claude:sonnet' && o.affordable) || a.options[0];
        setTimeout(() => office.decide(a.id, 'approved', 'demo', c.id), 2500);
      }, 500);
      setTimeout(() => clearInterval(pick), 60000);
    }, 1200);
  }, 3500);
}

// ---------- boot ----------
async function boot() {
  $('#brandFace').src = portrait(CORE[0], 'bots', 36);
  try { catalog = await (await fetch('./engine/catalog.json')).json(); } catch { /* the office still runs; skill details just will not show */ }
  const saved = store.get('ivai-office-tab');
  if (saved && TABS.some(([id]) => id === saved)) ui.tab = saved;
  try { await document.fonts.load('16px "Silkscreen"'); } catch { /* fallback font */ }
  floor = new Floor($('#floor'), { onSelect: (id) => { ui.agent = id; floor.select(id); if (id === BOSS_ID) go('chat'); else go('team'); } });
  wire();
  renderTabs();
  renderFoot();
  let health = null;
  try {
    const r = await fetch('./api/health', { cache: 'no-store' });
    const j = r.ok && (r.headers.get('content-type') || '').includes('json') ? await r.json() : null;
    if (j?.ok) health = j;
  } catch { /* no server: demo */ }
  if (health) await serverMode(health); else await demoMode();
  refresh();
}

boot();
