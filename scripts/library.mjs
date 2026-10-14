#!/usr/bin/env node
// The Master Repo library. library/library.json is the source of truth; everything else is generated.
//
//   node scripts/library.mjs build                 regenerate library/<bucket>/<id>.md and MASTER_README.md
//   node scripts/library.mjs check                 validate fields, buckets, duplicate links, repo paths
//   node scripts/library.mjs search <words...>     search titles, summaries, use-when, tags and links (archived too)
//   node scripts/library.mjs add <entry.json>      add one entry (same fields as the others), then build
//   node scripts/library.mjs archive <id> <reason> drop an entry with its reason, then build
//
// Works on Windows (PowerShell) and Linux/macOS. No dependencies.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const LIB = path.join(root, "library", "library.json");
const KINDS = ["skill", "plugin", "repo", "workflow", "agent", "mcp", "connector", "library", "prompt", "guide", "cheatcode", "learning", "template"];
const KL = { skill: "Skill", plugin: "Plugin", repo: "Repo", workflow: "Workflow", agent: "Agent", mcp: "MCP", connector: "Connector", library: "Library", prompt: "Prompt", guide: "Guide", cheatcode: "Cheat code", learning: "Learning", template: "Template" };
// Field order for entry files and new entries. Every entry carries every field.
const FIELDS = ["id", "title", "url", "kind", "bucket", "status", "summary", "useWhen", "howToUse", "install", "compare", "tags", "priority", "kit", "repoPaths", "basis", "confidence", "health", "overlap", "content", "origin", "addedBy", "addedAt", "updatedAt", "prevStatus", "archivedAt", "archivedReason", "storedFiles"];
const DEFAULTS = { url: "", summary: "", useWhen: "", howToUse: "", install: "", compare: "", tags: [], priority: 0, kit: null, repoPaths: [], basis: "pasted", confidence: "high", health: null, overlap: null, content: "", origin: "ishan", addedBy: null, prevStatus: null, archivedAt: null, archivedReason: null, storedFiles: [] };

const load = () => JSON.parse(fs.readFileSync(LIB, "utf8"));
const save = (lib) => fs.writeFileSync(LIB, JSON.stringify(lib, null, 2) + "\n");
const day = (ms) => (ms ? new Date(ms).toISOString().slice(0, 10) : "");
const one = (s) => String(s ?? "").replace(/\|/g, "/").replace(/\s+/g, " ").trim();
const norm = (e) => Object.fromEntries(FIELDS.map((f) => [f, e[f] ?? DEFAULTS[f] ?? null]));

function check(lib) {
  const errs = [];
  const bucketIds = new Set(lib.buckets.map((b) => b.id));
  const ids = new Set();
  const urls = new Map();
  for (const e of lib.items) {
    if (!e.id || ids.has(e.id)) errs.push(`duplicate or missing id: ${e.id}`);
    // Ids become file names (library/<bucket>/<id>.md) and some arrive from the web app database, so keep them to one safe path segment.
    else if (!/^[A-Za-z0-9][A-Za-z0-9._-]{0,120}$/.test(e.id)) errs.push(`${e.id}: id must be letters, digits, dot, dash or underscore`);
    ids.add(e.id);
    if (!bucketIds.has(e.bucket)) errs.push(`${e.id}: unknown bucket ${e.bucket}`);
    if (!KINDS.includes(e.kind)) errs.push(`${e.id}: unknown kind ${e.kind}`);
    if (!["active", "queued", "archived"].includes(e.status)) errs.push(`${e.id}: bad status ${e.status}`);
    if (e.status === "archived" && !e.archivedReason) errs.push(`${e.id}: archived without archivedReason`);
    if (e.status !== "archived" && !e.useWhen) errs.push(`${e.id}: active entry needs useWhen`);
    for (const p of e.repoPaths ?? []) if (!fs.existsSync(path.join(root, p))) errs.push(`${e.id}: repo path missing ${p}`);
    if (e.url && e.status !== "archived") {
      const k = e.url.toLowerCase().replace(/\/+$/, "");
      if (urls.has(k)) errs.push(`${e.id}: same link as ${urls.get(k)}`);
      urls.set(k, e.id);
    }
  }
  return errs;
}

function entryMd(e, b) {
  const L = [`# ${e.title}`, ""];
  L.push(`| Field | Value |`, `|---|---|`);
  for (const f of FIELDS) {
    if (["title", "content", "howToUse", "install"].includes(f)) continue;
    let v = e[f];
    if (f === "bucket") v = `${b?.name ?? v} (\`${e.bucket}\`)`;
    else if (["addedAt", "updatedAt", "archivedAt"].includes(f)) v = day(v);
    else if (Array.isArray(v)) v = v.map((x) => (f === "repoPaths" ? `\`${x}\`` : x)).join(", ");
    else if (v && typeof v === "object") v = Object.entries(v).map(([k, x]) => `${k}: ${k === "checkedAt" ? day(x) : x}`).join("; ");
    L.push(`| ${f} | ${one(v) || "—"} |`);
  }
  if (e.status === "archived") L.push("", `**Dropped.** ${e.archivedReason}`);
  else L.push("", `**Kept.** ${e.compare || "In use."}`);
  if (e.howToUse) L.push("", "## How to use", "", e.howToUse);
  if (e.install) L.push("", "## Install and setup", "", "```", e.install, "```");
  if (e.content) L.push("", "## Captured text", "", ...String(e.content).split("\n").map((l) => "> " + l));
  return L.join("\n") + "\n";
}

function readme(lib) {
  const act = lib.items.filter((i) => i.status !== "archived");
  const arch = lib.items.filter((i) => i.status === "archived");
  const bks = [...lib.buckets].sort((a, b) => a.name.localeCompare(b.name)).filter((b) => act.some((i) => i.bucket === b.id));
  const mp = JSON.parse(fs.readFileSync(path.join(root, ".claude-plugin", "marketplace.json"), "utf8"));
  const L = [];
  L.push("# IV-AI: master README", "");
  L.push(`Generated by \`node scripts/library.mjs build\` from \`library/library.json\` (${act.length} active entries in ${bks.length} buckets, ${arch.length} dropped). Do not edit by hand.`, "");
  L.push("## How an AI agent should use this library");
  L.push("1. Read this file and `SKILLS.md` (who wins when skills disagree) before starting the task.");
  L.push('2. Scan the bucket index, then pick every entry whose "Use when" fits the task.');
  L.push('3. Use the entry where it lives: an installed skill (see "In this repo"), its link, or its install steps. Follow its "How to use".');
  L.push('4. Entries with status "queued" were filed from the link alone: open the link and check before relying on them.');
  L.push("5. Say which entries you used. If nothing fits, say what is missing, and file anything new with the `master-repo-librarian` skill.");
  L.push("6. Dropped entries (end of this file) were rejected for a reason. Do not reinstall them without new facts.", "");
  L.push("## Kits (Claude Code plugins in this marketplace)", "", "| Kit | Skills | Agents | Commands | What it is for |", "|---|---|---|---|---|");
  for (const p of mp.plugins) {
    const dir = path.join(root, p.source);
    const count = (sub, test) => (fs.existsSync(path.join(dir, sub)) ? fs.readdirSync(path.join(dir, sub)).filter(test).length : 0);
    const skills = count("skills", (n) => fs.existsSync(path.join(dir, "skills", n, "SKILL.md")));
    L.push(`| \`${p.name}\` | ${skills} | ${count("agents", (n) => n.endsWith(".md"))} | ${count("commands", (n) => n.endsWith(".md"))} | ${one(p.description)} |`);
  }
  L.push("", "Install in any project: `/plugin marketplace add Exploring-To-See/IV-AI`, then `/plugin install <kit>@iv-ai`.", "");
  L.push("## Bucket index", "", "| Bucket | Entries | Reach for it when |", "|---|---|---|");
  for (const b of bks) L.push(`| ${one(b.name)} | ${act.filter((i) => i.bucket === b.id).length} | ${one(b.useWhen || b.blurb)} |`);
  for (const b of bks) {
    L.push("", `## ${b.name}`, "");
    if (b.blurb) L.push(b.blurb);
    if (b.useWhen) L.push(`Reach for it when ${b.useWhen.charAt(0).toLowerCase()}${b.useWhen.slice(1)}`);
    L.push("");
    for (const i of act.filter((x) => x.bucket === b.id).sort((a, c) => a.title.localeCompare(c.title))) {
      L.push(`### ${one(i.title)}`);
      L.push(`- Type: ${KL[i.kind] ?? i.kind} · Entry: [library/${i.bucket}/${i.id}.md](library/${i.bucket}/${i.id}.md)${i.status === "queued" ? " · Status: not yet read" : ""}`);
      if (i.url) L.push(`- Link: ${i.url}`);
      if (i.summary) L.push(`- What it is: ${one(i.summary)}`);
      if (i.useWhen) L.push(`- Use when: ${one(i.useWhen)}`);
      if (i.howToUse) L.push(`- How to use: ${one(i.howToUse)}`);
      if (i.compare) L.push(`- Compared with alternatives: ${one(i.compare)}`);
      if (i.kit || i.repoPaths?.length) L.push(`- In this repo: ${[i.kit && `kit \`${i.kit}\``, ...(i.repoPaths ?? []).map((p) => `\`${p}\``)].filter(Boolean).join(", ")}`);
      if (i.health) {
        const h = i.health, p = [];
        if (h.stars != null) p.push(`${h.stars} stars`);
        if (h.lastCommit) p.push(`last commit ${h.lastCommit}`);
        if (h.license) p.push(h.license);
        if (h.pinned) p.push(`pinned ${String(h.pinned).slice(0, 7)}`);
        if (p.length) L.push(`- Repo health: ${p.join(", ")}`);
      }
      if (i.tags?.length) L.push(`- Tags: ${i.tags.join(", ")}`);
      L.push("");
    }
  }
  L.push("", "## Dropped entries (keep out unless something changes)", "", "| Entry | Bucket | Why it was dropped |", "|---|---|---|");
  for (const i of arch.sort((a, c) => a.title.localeCompare(c.title))) L.push(`| ${one(i.title)}${i.url ? ` (${i.url})` : ""} | ${one(lib.buckets.find((b) => b.id === i.bucket)?.name)} | ${one(i.archivedReason)} |`);
  return L.join("\n") + "\n";
}

function build(lib) {
  const errs = check(lib);
  if (errs.length) { console.error(errs.join("\n")); process.exit(1); }
  lib.items = lib.items.map(norm);
  save(lib);
  const dir = path.join(root, "library");
  for (const d of fs.readdirSync(dir)) if (fs.statSync(path.join(dir, d)).isDirectory()) fs.rmSync(path.join(dir, d), { recursive: true });
  for (const e of lib.items) {
    fs.mkdirSync(path.join(dir, e.bucket), { recursive: true });
    fs.writeFileSync(path.join(dir, e.bucket, `${e.id}.md`), entryMd(e, lib.buckets.find((b) => b.id === e.bucket)));
  }
  fs.writeFileSync(path.join(root, "MASTER_README.md"), readme(lib));
  console.log(`built ${lib.items.length} entry files and MASTER_README.md`);
}

const [cmd = "build", ...rest] = process.argv.slice(2);
const lib = load();
if (cmd === "build") build(lib);
else if (cmd === "check") { const e = check(lib); console.log(e.length ? e.join("\n") : "library ok"); process.exit(e.length ? 1 : 0); }
else if (cmd === "search") {
  const q = rest.join(" ").toLowerCase().split(/\s+/).filter(Boolean);
  for (const i of lib.items) {
    const hay = [i.id, i.title, i.summary, i.useWhen, i.url, (i.tags ?? []).join(" "), i.kind, i.archivedReason].join(" ").toLowerCase();
    if (q.every((w) => hay.includes(w))) console.log(`${i.status.padEnd(8)} ${i.bucket.padEnd(22)} ${i.id.padEnd(30)} ${i.title}${i.status === "archived" ? `  [dropped: ${i.archivedReason}]` : ""}`);
  }
} else if (cmd === "add") {
  const e = JSON.parse(fs.readFileSync(rest[0], "utf8"));
  e.status ??= "active"; e.addedAt ??= Date.now(); e.updatedAt = Date.now();
  if (lib.items.some((x) => x.id === e.id)) { console.error(`id ${e.id} exists`); process.exit(1); }
  lib.items.push(norm(e)); build(lib);
} else if (cmd === "archive") {
  const [id, ...why] = rest; const e = lib.items.find((x) => x.id === id);
  if (!e || !why.length) { console.error("usage: archive <id> <reason>"); process.exit(1); }
  Object.assign(e, { prevStatus: e.status, status: "archived", archivedAt: Date.now(), updatedAt: Date.now(), archivedReason: why.join(" ") });
  build(lib);
} else { console.error(`unknown command ${cmd}`); process.exit(1); }
