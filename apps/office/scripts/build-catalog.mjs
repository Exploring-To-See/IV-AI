// Builds engine/catalog.json: the talent pool Ishu hires from. It reads the IV-AI repo:
//   - roles     plugins/team-kit/skills/team-orchestrator/roster.json (+ each role's agent persona)
//   - skills    every plugins/<kit>/skills/<skill>/SKILL.md (name + description)
//   - workflows library/library.json active workflows, templates, guides and cheatcodes
//   - plus the office's own business roles (engine/business-roles.mjs) for jobs the repo
//     has no role for yet (finance, people, legal, support, sales, front desk, data)
// Run from the repo root or apps/office:  node apps/office/scripts/build-catalog.mjs [--public]
// --public leaves out library entries and production-specific skills and redacts names of
// people, clients and shows (they appear in the private repo's texts); use it
// for any build that leaves the private repo.

import { readFileSync, writeFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { BUSINESS_ROLES } from '../engine/business-roles.mjs';

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO = resolve(HERE, '../../..');
const PUBLIC = process.argv.includes('--public');
const clip = (s, n) => { const t = String(s || '').replace(/\s+/g, ' ').trim(); return t.length > n ? `${t.slice(0, n - 1)}…` : t; };

function frontmatter(text) {
  const m = text.match(/^---\n([\s\S]*?)\n---/);
  if (!m) return {};
  const out = {};
  let key = null;
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^([a-zA-Z_-]+):\s*(.*)$/);
    if (kv) { key = kv[1]; out[key] = kv[2].replace(/^["']|["']$/g, ''); } else if (key && /^\s+\S/.test(line) && key === 'description') out[key] += ` ${line.trim()}`;
  }
  return out;
}

function persona(text) {
  const body = text.replace(/^---[\s\S]*?---\n/, '');
  const title = (body.match(/^#\s+(.+)$/m) || [])[1] || '';
  const para = body.replace(/^#.*$/gm, '').split(/\n\s*\n/).map((p) => p.trim()).find((p) => p && !p.startsWith('|') && !p.startsWith('-')) || '';
  return { title, persona: clip(para, 420) };
}

// Skills
const skills = [];
const pluginsDir = join(REPO, 'plugins');
for (const kit of readdirSync(pluginsDir)) {
  const sdir = join(pluginsDir, kit, 'skills');
  if (!existsSync(sdir)) continue;
  for (const s of readdirSync(sdir)) {
    const f = join(sdir, s, 'SKILL.md');
    if (!existsSync(f)) continue;
    const fm = frontmatter(readFileSync(f, 'utf8'));
    skills.push({ id: s, kit, description: clip(fm.description, 360) });
  }
}
const skillIds = new Set(skills.map((s) => s.id));

// Roles from the /team roster, with their agent persona
const roster = JSON.parse(readFileSync(join(pluginsDir, 'team-kit/skills/team-orchestrator/roster.json'), 'utf8'));
const roles = roster.roles.map((r) => {
  const [kit, agent] = String(r.agent || '').split(':');
  const f = join(pluginsDir, kit || '', 'agents', `${agent || ''}.md`);
  const p = existsSync(f) ? persona(readFileSync(f, 'utf8')) : { title: '', persona: '' };
  return {
    id: r.id, source: r.agent || r.id, title: p.title || r.id, owns: clip(r.owns, 300), persona: p.persona,
    hireWhen: r.hire_when || [], skills: (r.skills || []).map((s) => s.split(' ')[0]).filter((s) => skillIds.has(s)),
  };
});
for (const b of BUSINESS_ROLES) roles.push({ ...b, source: 'iv-ai-office', skills: b.skills.filter((s) => skillIds.has(s)) });

// Workflows and templates from the library
let workflows = [];
if (!PUBLIC) {
  const lib = JSON.parse(readFileSync(join(REPO, 'library/library.json'), 'utf8'));
  workflows = lib.items
    .filter((e) => e.status === 'active' && ['workflow', 'template', 'guide', 'cheatcode'].includes(e.kind))
    .map((e) => ({ id: e.id, kind: e.kind, title: e.title, useWhen: clip(e.useWhen, 240) }));
}

// --public: keep the methods, drop the identities. Skills that only make sense for one of
// Ishan's productions are left out; every other text loses names of people, clients and shows.
const PRIVATE_SKILLS = /^bitsense-/;
const NAMES = [
  [/\bIshan's\b/g, "IV-AI's"], [/\bIshan\b/g, 'the owner'], [/\bbitsense-[a-z-]+/gi, 'a house skill'],
  [/\(?Kendu Entertainment\)?/g, ''], [/\b(Sprint Society|BitSense( Money 101)?|Unravel|Kendu( tees)?|Hashtag Fridays|Flexon( Sports Hub)?|HouseView|IV-AI Brahmand|Brahmand|Chai Pe AI|Ishan AI Coach)\b/g, 'a past production'],
];
const redact = (s) => NAMES.reduce((t, [re, to]) => t.replace(re, to), String(s || '')).replace(/\s{2,}/g, ' ').replace(/\(\s*\)/g, '').trim();
let outSkills = skills; let outRoles = roles;
if (PUBLIC) {
  outSkills = skills.filter((s) => !PRIVATE_SKILLS.test(s.id)).map((s) => ({ ...s, kit: s.kit === 'ishan-kit' ? 'house-kit' : s.kit, description: redact(s.description) }));
  const kept = new Set(outSkills.map((s) => s.id));
  outRoles = roles.map((r) => ({ ...r, title: redact(r.title), owns: redact(r.owns), persona: redact(r.persona), skills: r.skills.filter((s) => kept.has(s)) }));
}

const catalog = { builtAt: new Date().toISOString().slice(0, 10), public: PUBLIC, roles: outRoles, skills: outSkills, workflows };
const outAt = process.argv.indexOf('--out');
const out = outAt > 0 ? resolve(process.argv[outAt + 1]) : join(HERE, '../engine/catalog.json');
writeFileSync(out, `${JSON.stringify(catalog)}\n`);
console.log(`catalog: ${outRoles.length} roles, ${outSkills.length} skills, ${workflows.length} workflows -> ${out} (${(JSON.stringify(catalog).length / 1024).toFixed(0)} KB)`);

// The demo and `tenant.mjs seed-ishu` start IV-AI's own office from Ishan's onboarding answers.
const answersSrc = join(REPO, 'productions', 'ishu-ai', 'onboarding-answers.json');
if (existsSync(answersSrc) && outAt < 0) {
  writeFileSync(join(HERE, '../engine/ishu-ai-answers.json'), readFileSync(answersSrc, 'utf8'));
  console.log('copied productions/ishu-ai/onboarding-answers.json -> engine/ishu-ai-answers.json');
}
