#!/usr/bin/env node
// Installs every third-party skill listed in SKILLS.md into its kit:
//   plugins/<kit>/skills/<name>/
// SKILLS.md is the single source of truth: this script reads the JSON block
// between <!-- skills-manifest:start --> and <!-- skills-manifest:end -->.
// House skills (written by Ishan, no manifest entry) are never touched.
//
//   node scripts/skills-sync.mjs                 install/refresh everything (pinned commits)
//   node scripts/skills-sync.mjs --only vyral,remotion
//   node scripts/skills-sync.mjs --kit video-kit
//   node scripts/skills-sync.mjs --check         show which sources have newer upstream commits
//   node scripts/skills-sync.mjs --verify        confirm installed folders match their pins (no network)
//   node scripts/skills-sync.mjs --cache <dir>   reuse an existing clone cache
//
// Works on Windows (PowerShell) and Linux/macOS. Needs git on PATH.
// It only runs git. It never executes anything from the upstream repos.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const opt = (name) => {
  const i = args.indexOf(name);
  return i >= 0 ? args[i + 1] : undefined;
};

const registry = fs.readFileSync(path.join(root, "SKILLS.md"), "utf8");
const m = registry.match(/<!-- skills-manifest:start -->\s*```json\s*([\s\S]*?)```\s*<!-- skills-manifest:end -->/);
if (!m) throw new Error("SKILLS.md: manifest block not found");
const manifest = JSON.parse(m[1]);

const only = opt("--only")?.split(",").map((s) => s.trim());
const kitFilter = opt("--kit");
const cacheDir = path.resolve(opt("--cache") ?? path.join(root, ".skills-cache"));

const git = (cwd, ...a) => execFileSync("git", a, { cwd, stdio: ["ignore", "pipe", "pipe"] }).toString().trim();
const kitOf = (src, sk) => sk.kit ?? src.kit;
const wanted = (src) => !only || only.includes(src.id);

function checkout(src) {
  const dir = path.join(cacheDir, src.repo.replace("/", "_"));
  if (!fs.existsSync(path.join(dir, ".git"))) {
    fs.mkdirSync(dir, { recursive: true });
    git(dir, "init", "-q");
    git(dir, "remote", "add", "origin", `https://github.com/${src.repo}`);
  }
  let head = "";
  try { head = git(dir, "rev-parse", "HEAD"); } catch {}
  if (head !== src.commit) {
    git(dir, "fetch", "-q", "--depth", "1", "origin", src.commit);
    git(dir, "-c", "core.symlinks=false", "checkout", "-q", "--force", "FETCH_HEAD");
  }
  return dir;
}

function copyFiltered(from, to, include, exclude = []) {
  fs.rmSync(to, { recursive: true, force: true });
  fs.mkdirSync(to, { recursive: true });
  const entries = include ?? fs.readdirSync(from);
  const skip = (p) => {
    const rel = path.relative(from, p).split(path.sep).join("/");
    return p.split(path.sep).includes(".git") || exclude.some((e) => rel === e || rel.startsWith(e + "/"));
  };
  for (const e of entries) {
    const s = path.join(from, e);
    if (!fs.existsSync(s)) throw new Error(`missing ${s}`);
    if (skip(s)) continue;
    fs.cpSync(s, path.join(to, e), { recursive: true, dereference: true, filter: (p) => !skip(p) });
  }
}

if (flag("--check")) {
  for (const src of manifest.sources) {
    if (!wanted(src)) continue;
    let out = "?";
    try { out = execFileSync("git", ["ls-remote", `https://github.com/${src.repo}`, "HEAD"]).toString().split(/\s/)[0]; } catch {}
    const status = out === src.commit ? "up-to-date  " : out === "?" ? "UNREACHABLE " : "UPDATE AVAIL";
    console.log(`${status} ${src.id.padEnd(16)} ${src.repo.padEnd(40)} pinned ${src.commit.slice(0, 7)} upstream ${out.slice(0, 7)}`);
  }
  console.log("\nTo take an update: vet the new commit (see the skill-vetting skill), change its pin here, run the sync, log it in the changelog.");
  process.exit(0);
}

if (flag("--verify")) {
  let bad = 0;
  for (const src of manifest.sources) {
    if (!wanted(src)) continue;
    for (const sk of src.skills) {
      const kit = kitOf(src, sk);
      if (kitFilter && kit !== kitFilter) continue;
      const f = path.join(root, "plugins", kit, "skills", sk.to, ".source.json");
      const ok = fs.existsSync(f) && JSON.parse(fs.readFileSync(f, "utf8")).commit === src.commit;
      if (!ok) bad++;
      console.log(`${ok ? "ok     " : "MISSING"} ${kit}/${sk.to}`);
    }
  }
  process.exit(bad ? 1 : 0);
}

fs.mkdirSync(cacheDir, { recursive: true });
let count = 0;
for (const src of manifest.sources) {
  if (!wanted(src)) continue;
  const skills = src.skills.filter((sk) => !kitFilter || kitOf(src, sk) === kitFilter);
  if (!skills.length) continue;
  const dir = checkout(src);
  const licenseFile = src.licenseFile ? path.join(dir, src.licenseFile) : null;
  for (const sk of skills) {
    const kit = kitOf(src, sk);
    const dest = path.join(root, "plugins", kit, "skills", sk.to);
    copyFiltered(path.join(dir, sk.from), dest, sk.include, sk.exclude);
    const hasOwn = ["LICENSE", "LICENSE.txt", "LICENSE.md"].some((n) => fs.existsSync(path.join(dest, n)));
    if (!hasOwn && licenseFile && fs.existsSync(licenseFile)) {
      fs.copyFileSync(licenseFile, path.join(dest, "LICENSE.upstream"));
    } else if (!hasOwn && src.licenseNote) {
      fs.writeFileSync(path.join(dest, "LICENSE.upstream"), src.licenseNote + "\n");
    }
    fs.writeFileSync(
      path.join(dest, ".source.json"),
      JSON.stringify({ repo: src.repo, commit: src.commit, path: sk.from, license: src.license, excluded: sk.exclude ?? [], installedBy: "scripts/skills-sync.mjs" }, null, 2) + "\n",
    );
    count++;
    console.log(`installed ${(kit + "/" + sk.to).padEnd(44)} <- ${src.repo}@${src.commit.slice(0, 7)}/${sk.from}`);
  }
}
console.log(`\n${count} third-party skills installed into plugins/<kit>/skills/. Reinstall or update the kits (claude plugin update <kit>@master-repo) to load them.`);
