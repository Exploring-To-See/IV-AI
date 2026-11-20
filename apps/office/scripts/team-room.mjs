// Builds the data for Ishan's "Ishu AI Team Room" dashboard from the repo, offline (demo
// engine, no AI calls, no spend). Run from anywhere:
//   node apps/office/scripts/team-room.mjs [outDir]     (default productions/ishu-ai/room)
// Writes team.json, targets.json, backlog.json and shifts.json, each { rows, meta }.
//   team     Ishu's blueprint for IV-AI's own office, from productions/ishu-ai/onboarding-answers.json
//   targets  the living brief's targets: onboarding goals plus productions/ishu-ai/targets.json
//   backlog  apps/office/feature_list.json
//   shifts   productions/ishu-ai/shifts.jsonl (one line per shift, written by ops/ishu-ai-shift.md)
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Office } from '../engine/harness.mjs';
import { MemoryStore } from '../engine/state.mjs';
import { createDemoProvider } from '../engine/providers/demo.mjs';
import { CORE } from '../engine/roster.mjs';
import { optionById } from '../engine/models.mjs';

const APP = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const REPO = resolve(APP, '..', '..');
const HOME = join(REPO, 'productions', 'ishu-ai');
const out = resolve(process.argv[2] || join(HOME, 'room'));
const readJson = async (p, fallback) => (existsSync(p) ? JSON.parse(await readFile(p, 'utf8')) : fallback);
const today = new Date().toISOString().slice(0, 10);
const code = [{ label: 'team-room.mjs', value: await readFile(fileURLToPath(import.meta.url), 'utf8'), type: 'code', lang: 'javascript' }];

// ---- the team: replay Ishu's onboarding of IV-AI's own office with the demo engine ----
const answers = await readJson(join(HOME, 'onboarding-answers.json'), null);
if (!answers) throw new Error('productions/ishu-ai/onboarding-answers.json is missing');
delete answers._note; delete answers._confirm;
const catalog = await readJson(join(APP, 'engine', 'catalog.json'), { roles: [], skills: [], workflows: [] });
const office = new Office({ store: new MemoryStore(), provider: createDemoProvider(), catalog, config: { paceMs: 0, platformConnections: ['ivai-pool'] } });
await office.init();
await office.onboardWith(answers, { approve: true });
const s = office.state;
const routes = office.teamModels();
const seat = (a) => (a.core ? (a.id === 'boss' ? 'CEO' : 'Leadership') : a.status === 'contractor' ? 'Contractor' : 'Desk');
const team = [...CORE, ...Object.values(s.staff).filter((a) => a.status !== 'retired')].map((a) => ({
  name: a.name,
  title: a.title,
  seat: seat(a),
  skills: (a.skills || []).length,
  shiftModel: 'Claude Code (Ishan\'s plan)',
  serverModel: optionById(routes[a.id]?.text)?.label || routes[a.id]?.text || '',
  effort: routes[a.id]?.effort || '',
  source: a.source || 'IV-AI core',
}));

// ---- targets: the brief seeded at onboarding, plus targets Ishan added ----
const extra = await readJson(join(HOME, 'targets.json'), []);
const targets = [
  ...s.brief.targets.map((t) => ({ target: t.text, metric: t.metric || '', by: t.by || '', status: t.status, source: 'onboarding' })),
  ...extra.map((t) => ({ target: t.target, metric: t.metric || '', by: t.by || '', status: t.status || 'open', source: t.source || 'Ishan' })),
];

// ---- backlog: the platform's features ----
const fl = await readJson(join(APP, 'feature_list.json'), { features: [] });
const backlog = fl.features.map((f) => ({ id: f.id, feature: f.name, status: f.status, dependsOn: (f.dependencies || []).join(' '), evidence: f.evidence || '' }));

// ---- shifts ----
const shiftsFile = join(HOME, 'shifts.jsonl');
const shifts = existsSync(shiftsFile)
  ? (await readFile(shiftsFile, 'utf8')).split('\n').filter((l) => l.trim()).map((l) => JSON.parse(l))
    .map((x) => ({ date: x.date, workedOn: x.workedOn, outcome: x.outcome, desks: (x.desks || []).join(', '), commits: x.commits ?? 0, note: x.note || '' }))
  : [];

await mkdir(out, { recursive: true });
const write = (name, rows, input) => writeFile(join(out, `${name}.json`), `${JSON.stringify({ rows, meta: [...code, { label: 'Input', value: input }, { label: 'Built', value: today }] }, null, 1)}\n`);
await write('team', team, 'productions/ishu-ai/onboarding-answers.json, replayed with the demo engine (no AI calls)');
await write('targets', targets, 'onboarding goals and productions/ishu-ai/targets.json');
await write('backlog', backlog, 'apps/office/feature_list.json');
await write('shifts', shifts, 'productions/ishu-ai/shifts.jsonl');
console.log(`team ${team.length} · targets ${targets.length} · backlog ${backlog.length} · shifts ${shifts.length} -> ${out}`);
