#!/usr/bin/env node
// Build the iv-ai plugin's data from the repo: plugins/iv-ai/data/{library,packs}.json and plugins/iv-ai/packs/*.md.
//
//   node scripts/build_plugin.mjs            Ishan's own copy: every entry, private notes included
//   node scripts/build_plugin.mjs --public   copy to sell or share: no archived entries, no captured text,
//                                            no stored-file lists, no owner notes (links + IV-AI notes only)
//
// Sources: library/library.json and data/webapp/packs/*.json. Works on Windows and Linux. No dependencies.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = process.argv.includes("--public");
const out = path.join(root, "plugins", "iv-ai");
const lib = JSON.parse(fs.readFileSync(path.join(root, "library", "library.json"), "utf8"));

let items = lib.items;
if (pub) {
  items = items
    .filter((e) => e.status !== "archived")
    .map(({ content, storedFiles, addedBy, prevStatus, archivedAt, archivedReason, repoPaths, ...e }) => e)
    // GitHub owners are case-insensitive, so match the private owners case-insensitively.
    .filter((e) => !/github\.com\/(exploring-to-see|rg6830303)\b/i.test(String(e.url || "")));
}
const data = { source: "IV-AI (github.com/Exploring-To-See/IV-AI)", builtAt: new Date().toISOString(), edition: pub ? "public" : "private", buckets: lib.buckets, items };

const packsDir = path.join(root, "data", "webapp", "packs");
const ids = new Set(items.map((e) => e.id));
const packs = fs.existsSync(packsDir)
  ? fs.readdirSync(packsDir).filter((f) => f.endsWith(".json")).map((f) => {
      const p = JSON.parse(fs.readFileSync(path.join(packsDir, f), "utf8"));
      const { createdBy, ...rest } = p;
      return { id: f.replace(/\.json$/, ""), ...rest, itemIds: (p.itemIds || []).filter((id) => ids.has(id)) };
    })
  : [];

fs.mkdirSync(path.join(out, "data"), { recursive: true });
fs.mkdirSync(path.join(out, "packs"), { recursive: true });
fs.writeFileSync(path.join(out, "data", "library.json"), JSON.stringify(data, null, 1) + "\n");
fs.writeFileSync(path.join(out, "data", "packs.json"), JSON.stringify(packs, null, 1) + "\n");

const one = (s) => String(s ?? "").replace(/\s+/g, " ").trim();
for (const p of packs) {
  const L = [`# ${p.name}`, "", p.tagline ? `${p.tagline}` : "", "", `**For:** ${p.audience}`, "", `**Licence:** ${p.licence || "Links to sources plus IV-AI notes."}`, ""];
  if (p.proof) L.push(`**Track record:** ${p.proof}`, "");
  L.push("## Stack, in the order to use it", "");
  p.itemIds.forEach((id, n) => {
    const e = items.find((x) => x.id === id);
    L.push(`### ${n + 1}. ${e.title}`, "");
    if (e.url) L.push(`- Link: ${e.url}`);
    L.push(`- What it is: ${one(e.summary)}`, `- Use when: ${one(e.useWhen)}`);
    if (e.howToUse) L.push(`- How to use: ${one(e.howToUse)}`);
    if (e.install) L.push("- Install:", "", "```", e.install, "```");
    L.push("");
  });
  fs.writeFileSync(path.join(out, "packs", `${p.id}.md`), L.filter((x, i, a) => !(x === "" && a[i - 1] === "")).join("\n"));
}
console.log(`iv-ai plugin data: ${items.length} entries, ${packs.length} packs (${data.edition})`);
