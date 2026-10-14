#!/usr/bin/env node
// IV-AI library MCP server. Zero dependencies, stdio transport (newline-delimited JSON-RPC 2.0).
// Data: $IV_AI_LIBRARY (a library.json) if set, else ../data/library.json next to this file.
// Packs: ../data/packs.json. Run `node scripts/build_plugin.mjs` in the IV-AI repo to refresh both.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const pluginRoot = path.resolve(here, "..");
const LIB_PATH = process.env.IV_AI_LIBRARY || path.join(pluginRoot, "data", "library.json");
const PACKS_PATH = process.env.IV_AI_PACKS || path.join(pluginRoot, "data", "packs.json");
const VERSION = "1.1.1";

let LIB = { buckets: [], items: [] };
let PACKS = [];
function load() {
  LIB = JSON.parse(fs.readFileSync(LIB_PATH, "utf8"));
  PACKS = fs.existsSync(PACKS_PATH) ? JSON.parse(fs.readFileSync(PACKS_PATH, "utf8")) : [];
  return { entries: LIB.items.length, buckets: LIB.buckets.length, packs: PACKS.length, source: LIB_PATH };
}

const STOP = new Set("the a an and or for with of to in on at by from is are be it this that my our your i me we you how what when which who use using make need want can into about any some all".split(" "));
const terms = (s) => [...new Set(String(s || "").toLowerCase().match(/[a-z0-9][a-z0-9+#.-]{1,}/g) || [])].filter((t) => !STOP.has(t));
// Light matching help: singular/plural and a few domain synonyms (matching only; the reply keeps the user's words).
const SYN = {
  reel: ["reels", "video", "short", "shorts", "instagram"], video: ["videos", "reel", "motion", "render"], short: ["shorts", "reel"],
  skincare: ["beauty", "cosmetic", "cream", "brand", "unravel"], beauty: ["skincare", "cosmetic"], cream: ["skincare", "product", "jar"],
  caption: ["captions", "subtitle", "text"], captions: ["caption", "subtitle"], premium: ["luxe", "calm", "polish"],
  motion: ["animation", "easing", "gsap"], animation: ["motion", "gsap"], effect: ["effects", "edit", "edits", "technique"], effects: ["effect", "edits", "technique"],
  website: ["web", "landing", "frontend", "ui"], app: ["web", "frontend"], proposal: ["pitch", "client", "scope"], event: ["tournament", "league", "auction"],
  security: ["vet", "audit"], hook: ["hooks"], hooks: ["hook"], template: ["templates"], voice: ["voiceover", "tts"], voiceover: ["voice", "tts"],
};
function variants(t) {
  const v = new Set([t]);
  if (t.endsWith("s") && t.length > 3) v.add(t.slice(0, -1)); else v.add(t + "s");
  for (const s of SYN[t] || []) v.add(s);
  return [...v];
}
const bucketName = (id) => (LIB.buckets.find((b) => b.id === id) || {}).name || id;
const clampLimit = (n, dflt, max = 50) => Math.max(1, Math.min(max, Math.floor(Number(n)) || dflt));
const brief = (e) => ({ id: e.id, title: e.title, kind: e.kind, bucket: bucketName(e.bucket), status: e.status, summary: e.summary, useWhen: e.useWhen, url: e.url || undefined, kit: e.kit || undefined });

function score(e, ts) {
  const f = {
    title: String(e.title).toLowerCase(),
    tags: (e.tags || []).join(" ").toLowerCase(),
    use: String(e.useWhen || "").toLowerCase(),
    sum: String(e.summary || "").toLowerCase(),
    how: String(e.howToUse || "").toLowerCase(),
    meta: `${e.kind} ${bucketName(e.bucket)} ${e.url || ""}`.toLowerCase(),
  };
  let s = 0;
  const hit = [];
  for (const t of ts) {
    let best = 0;
    for (const v of variants(t)) {
      const w = (f.title.includes(v) ? 3 : 0) + (f.tags.includes(v) ? 3 : 0) + (f.use.includes(v) ? 2 : 0) + (f.sum.includes(v) ? 1 : 0) + (f.how.includes(v) ? 0.5 : 0) + (f.meta.includes(v) ? 1 : 0);
      best = Math.max(best, v === t ? w : w * 0.7); // synonyms count a little less than the word itself
    }
    if (best) { s += best; hit.push(t); }
  }
  if (!s) return { s: 0, hit };
  s *= 1 + 0.25 * (Number(e.priority) || 0); // house defaults set by the Librarian (0 to 3)
  if (e.basis === "read") s *= 1.15;
  if (e.status === "queued") s *= 0.8;
  if (e.confidence === "low") s *= 0.7;
  return { s, hit };
}

function search({ query = "", bucket, kind, status = "live", limit = 10 }) {
  const ts = terms(query);
  let pool = LIB.items.filter((e) => (status === "all" ? true : status === "live" ? e.status !== "archived" : e.status === status));
  if (bucket) pool = pool.filter((e) => e.bucket === bucket || bucketName(e.bucket).toLowerCase() === String(bucket).toLowerCase());
  if (kind) pool = pool.filter((e) => e.kind === kind);
  const ranked = ts.length ? pool.map((e) => ({ e, ...score(e, ts) })).filter((r) => r.s > 0).sort((a, b) => b.s - a.s) : pool.map((e) => ({ e, s: 0, hit: [] }));
  return ranked.slice(0, clampLimit(limit, 10)).map((r) => ({ ...brief(r.e), matched: r.hit }));
}

function compose({ task, limit = 8 }) {
  const ts = terms(task);
  const ranked = LIB.items.filter((e) => e.status !== "archived").map((e) => ({ e, ...score(e, ts) })).filter((r) => r.s > 0).sort((a, b) => b.s - a.s);
  // Reference reels and creator links are evidence, not tools: list them after the tools they support.
  const isRef = (e) => /^(reel-ref-|creator-ref-)/.test(e.id) || e.basis === "unreadable";
  const ordered = [...ranked.filter((r) => !isRef(r.e)), ...ranked.filter((r) => isRef(r.e))];
  const picks = ordered.slice(0, clampLimit(limit, 8)).map((r) => ({ ...brief(r.e), howToUse: r.e.howToUse || undefined, install: r.e.install || undefined, why: `matches: ${r.hit.join(", ")}` }));
  const covered = new Set(picks.flatMap((p) => p.why.replace("matches: ", "").split(", ")));
  const gaps = ts.filter((t) => !covered.has(t) && t.length > 3);
  return {
    task,
    picks,
    unmatchedTerms: gaps,
    note: "Ranked by keyword fit, with a boost for entries read in full. Check each pick's 'Use when' before relying on it; unmatched terms may be gaps worth filling (ask the Scout).",
  };
}

const RISK = [
  { id: "pipe-to-shell", sev: "high", re: /(curl|wget)[^\n|]{0,200}\|\s*(sudo\s+)?(ba|z)?sh\b/i, why: "downloads and runs a script in one step" },
  { id: "secret", sev: "high", re: /(sk-[A-Za-z0-9_-]{20,}|AKIA[0-9A-Z]{16}|ghp_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,}|AIza[0-9A-Za-z_-]{30,}|xox[baprs]-[A-Za-z0-9-]{10,})/, why: "looks like a hard-coded credential" },
  { id: "exec", sev: "medium", re: /\beval\s*\(|new Function\s*\(|child_process|execSync\s*\(|\bos\.system\s*\(|subprocess\.(run|call|Popen)/, why: "runs code or shell commands" },
  { id: "secret-env", sev: "medium", re: /(process\.env|os\.environ)[^\n]{0,40}(KEY|TOKEN|SECRET|PASSWORD)/i, why: "reads a secret from the environment (check where it is sent)" },
  { id: "obfuscation", sev: "medium", re: /[A-Za-z0-9+/=]{300,}/, why: "very long encoded blob" },
];
// Mask the middle of anything that looks like a credential so a scan report never repeats a live secret.
const SECRET_ALL = new RegExp(RISK.find((r) => r.id === "secret").re.source, "g");
const redact = (ln) => ln.replace(SECRET_ALL, (m) => `${m.slice(0, 4)}…[redacted ${m.length} chars]`);
const TEXT_EXT = new Set([".js", ".mjs", ".cjs", ".ts", ".tsx", ".jsx", ".py", ".sh", ".bash", ".zsh", ".ps1", ".bat", ".cmd", ".rb", ".go", ".rs", ".json", ".md", ".yaml", ".yml", ".toml", ".txt", ""]);

function vetFolder({ path: dir, maxFiles = 2000 }) {
  const root = path.resolve(String(dir || ""));
  if (!dir || !fs.existsSync(root) || !fs.statSync(root).isDirectory()) throw new Error(`Not a folder: ${dir}`);
  const findings = [];
  const domains = new Map();
  let files = 0;
  const walk = (d) => {
    for (const ent of fs.readdirSync(d, { withFileTypes: true })) {
      if (files >= maxFiles) return;
      if ([".git", "node_modules", "__pycache__", ".venv", "dist", "build"].includes(ent.name)) continue;
      const p = path.join(d, ent.name);
      const rel = path.relative(root, p);
      // Never follow links: a planted symlink could point outside the folder (a home directory, a key file).
      if (ent.isSymbolicLink()) { findings.push({ file: rel, line: 0, risk: "symlink", severity: "medium", why: "symbolic link; not followed (check where it points before installing)", text: "" }); continue; }
      if (ent.isDirectory()) { walk(p); continue; }
      if (!ent.isFile() || !TEXT_EXT.has(path.extname(ent.name).toLowerCase())) continue;
      let text;
      try {
        if (fs.statSync(p).size > 2_000_000) continue;
        text = fs.readFileSync(p, "utf8");
      } catch (err) { findings.push({ file: rel, line: 0, risk: "unreadable", severity: "medium", why: `could not read: ${err.code || err.message}`, text: "" }); continue; }
      files++;
      const lines = text.split(/\r?\n/);
      lines.forEach((ln, i) => {
        for (const r of RISK) if (r.re.test(ln)) findings.push({ file: rel, line: i + 1, risk: r.id, severity: r.sev, why: r.why, text: redact(ln.trim()).slice(0, 160) });
        for (const m of ln.matchAll(/https?:\/\/([a-z0-9.-]+\.[a-z]{2,})/gi)) domains.set(m[1].toLowerCase(), (domains.get(m[1].toLowerCase()) || 0) + 1);
      });
      if (ent.name === "package.json") {
        try {
          const pk = JSON.parse(text);
          for (const k of ["preinstall", "install", "postinstall", "prepare"]) if (pk.scripts && pk.scripts[k]) findings.push({ file: rel, line: 0, risk: "install-hook", severity: "high", why: `runs "${k}" automatically on install`, text: String(pk.scripts[k]).slice(0, 160) });
        } catch { /* not JSON */ }
      }
    }
  };
  walk(root);
  const sevCount = (s) => findings.filter((f) => f.severity === s).length;
  const verdict = sevCount("high") ? "do not install until the high findings are explained" : sevCount("medium") ? "review the medium findings, then install from a pinned commit" : "no risky patterns found; still install from a pinned commit";
  return {
    folder: root, filesScanned: files, high: sevCount("high"), medium: sevCount("medium"), verdict,
    findings: findings.slice(0, 200),
    outboundDomains: [...domains.entries()].sort((a, b) => b[1] - a[1]).slice(0, 40).map(([d, n]) => ({ domain: d, mentions: n })),
    note: "Pattern scan only: it reads files and runs nothing. Follow the skill-vetting method for the full review.",
  };
}

const TOOLS = [
  { name: "search_library", description: "Search Ishan's IV-AI library (skills, repos, workflows, MCPs, prompts, templates, lessons). Returns entries with what each is and when to use it.", inputSchema: { type: "object", properties: { query: { type: "string", description: "Words to look for" }, bucket: { type: "string", description: "Bucket id or name to filter by" }, kind: { type: "string", description: "skill, repo, workflow, mcp, connector, prompt, template, learning..." }, status: { type: "string", enum: ["live", "active", "queued", "archived", "all"], description: "Default live (everything not archived)" }, limit: { type: "number" } } } },
  { name: "get_entry", description: "Get one library entry in full: summary, use-when, how to use, install steps, comparison, repo health, captured text, keep or drop reason.", inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } },
  { name: "list_buckets", description: "List the library's buckets with their entry counts and when to reach for each.", inputSchema: { type: "object", properties: {} } },
  { name: "compose_stack", description: "Given a task, pick the library entries an agent should use, in order, with install and how-to-use steps, and list task words nothing in the library covers.", inputSchema: { type: "object", properties: { task: { type: "string" }, limit: { type: "number" } }, required: ["task"] } },
  { name: "list_packs", description: "List curated packs (stacks of entries for an audience).", inputSchema: { type: "object", properties: {} } },
  { name: "get_pack", description: "Get one pack with its entries in full.", inputSchema: { type: "object", properties: { id: { type: "string" } }, required: ["id"] } },
  { name: "vet_folder", description: "Scan a local folder (a cloned skill or repo) for risky patterns before installing it: pipe-to-shell installs, hard-coded secrets, install hooks, shell execution, encoded blobs, outbound domains. Reads files only.", inputSchema: { type: "object", properties: { path: { type: "string", description: "Absolute path of the folder" }, maxFiles: { type: "number" } }, required: ["path"] } },
  { name: "reload_library", description: "Reload the library and packs from disk after they change.", inputSchema: { type: "object", properties: {} } },
];

function call(name, a = {}) {
  switch (name) {
    case "search_library": return search(a);
    case "get_entry": {
      const e = LIB.items.find((x) => x.id === a.id);
      if (!e) throw new Error(`No entry ${a.id}. Use search_library to find ids.`);
      return { ...e, bucketName: bucketName(e.bucket) };
    }
    case "list_buckets": return LIB.buckets.map((b) => ({ id: b.id, name: b.name, useWhen: b.useWhen, entries: LIB.items.filter((e) => e.bucket === b.id && e.status !== "archived").length }));
    case "compose_stack": return compose(a);
    case "list_packs": return PACKS.map((p) => ({ id: p.id, name: p.name, tagline: p.tagline, audience: p.audience, entries: (p.itemIds || []).length }));
    case "get_pack": {
      const p = PACKS.find((x) => x.id === a.id);
      if (!p) throw new Error(`No pack ${a.id}. Use list_packs.`);
      return { ...p, entries: (p.itemIds || []).map((id) => LIB.items.find((e) => e.id === id)).filter(Boolean).map((e) => ({ ...brief(e), howToUse: e.howToUse, install: e.install })) };
    }
    case "vet_folder": return vetFolder(a);
    case "reload_library": return load();
    default: throw new Error(`Unknown tool ${name}`);
  }
}

function send(msg) { process.stdout.write(JSON.stringify(msg) + "\n"); }
function handle(msg) {
  const { id, method, params } = msg;
  const reply = (result) => id !== undefined && send({ jsonrpc: "2.0", id, result });
  const fail = (code, message) => id !== undefined && send({ jsonrpc: "2.0", id, error: { code, message } });
  try {
    if (method === "initialize") return reply({ protocolVersion: params?.protocolVersion || "2025-06-18", capabilities: { tools: { listChanged: false } }, serverInfo: { name: "iv-ai-library", version: VERSION } });
    if (method === "ping") return reply({});
    if (method === "tools/list") return reply({ tools: TOOLS });
    if (method === "tools/call") {
      try {
        const out = call(params?.name, params?.arguments || {});
        return reply({ content: [{ type: "text", text: JSON.stringify(out, null, 2) }], structuredContent: Array.isArray(out) ? { results: out } : out });
      } catch (e) {
        return reply({ content: [{ type: "text", text: String(e.message || e) }], isError: true });
      }
    }
    if (method && method.startsWith("notifications/")) return;
    return fail(-32601, `Method not found: ${method}`);
  } catch (e) {
    return fail(-32603, String(e.message || e));
  }
}

load();
let buf = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => {
  buf += chunk;
  let i;
  while ((i = buf.indexOf("\n")) >= 0) {
    const line = buf.slice(0, i).trim();
    buf = buf.slice(i + 1);
    if (!line) continue;
    let msg;
    try { msg = JSON.parse(line); } catch { send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } }); continue; }
    if (Array.isArray(msg)) msg.forEach(handle); else handle(msg);
  }
});
