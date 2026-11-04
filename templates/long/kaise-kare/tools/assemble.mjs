#!/usr/bin/env node
// Assemble a long Chai Pe AI video from kaise-kare segments.
//
//   node tools/assemble.mjs examples/episode-10min.example.json [--dry-run] [--skip-render]
//
// Run from templates/long/kaise-kare (PowerShell or bash). It:
//   1. merges `shared` into every segment and writes renders/<name>/rows.json (one row per segment),
//   2. renders every segment with one `hyperframes render --batch` call (pinned CLI, telemetry off),
//   3. joins the segments in order with ffmpeg (stream copy, no re-encode),
//   4. writes <name>.srt from each segment's `captions` track, offset by the real segment lengths,
//   5. prints YouTube chapter times (00:00 plus every `chapter` segment),
//   6. if `vo` is set, lays the voice-over under the picture, two-pass loudnorm to -14 LUFS, -1.5 dBTP.
// Nothing here is paid or uploaded. Needs Node 22+, ffmpeg and ffprobe on PATH.
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const HERE = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const file = args.find((a) => !a.startsWith("--"));
const DRY = args.includes("--dry-run");
const SKIP = args.includes("--skip-render");
if (!file) {
  console.error("usage: node tools/assemble.mjs <episode.json> [--dry-run] [--skip-render]");
  process.exit(2);
}
const ep = JSON.parse(readFileSync(resolve(file), "utf8"));
const name = String(ep.name || "episode").replace(/[^\w.-]/g, "-");
const quality = ep.quality || "looks";
const MODES = ["hook", "chapter", "phone", "laptop", "scam", "end"];
const LEN_KEY = { hook: "hookSeconds", chapter: "chapterSeconds", phone: "phoneSeconds", laptop: "laptopSeconds", scam: "scamSeconds", end: "endSeconds" };

// ---- 1. rows ----
const seen = new Set();
const rows = (ep.segments || []).map((s, i) => {
  const row = { ...(ep.shared || {}), ...s };
  if (!MODES.includes(row.mode)) throw new Error(`segment ${i + 1}: mode must be one of ${MODES.join(", ")} (got "${row.mode}")`);
  row.segName = row.segName || `${String(i + 1).padStart(2, "0")}-${row.mode}`;
  if (seen.has(row.segName)) throw new Error(`duplicate segName "${row.segName}"`);
  seen.add(row.segName);
  // Segments without their own tracks get empty ones, so the demo defaults never leak into an episode.
  for (const k of ["captions", "lowerThirds", "botuPops", "faceBubble"]) if (!(k in row)) row[k] = "";
  return row;
});
if (!rows.length) throw new Error("no segments");
const out = join(HERE, "renders", name);
const segDir = join(out, "seg");
mkdirSync(segDir, { recursive: true });
const rowsPath = join(out, "rows.json");
writeFileSync(rowsPath, JSON.stringify({ rows }, null, 2));
console.log(`${rows.length} segments -> ${rowsPath}`);

const run = (cmd, argv, opts = {}) => {
  console.log("> " + [cmd, ...argv].join(" "));
  if (DRY) return { status: 0, stdout: "", stderr: "" };
  const r = spawnSync(cmd, argv, { cwd: HERE, encoding: "utf8", maxBuffer: 1 << 26, ...opts });
  if (r.status !== 0) {
    process.stderr.write(r.stdout || "");
    process.stderr.write(r.stderr || "");
    throw new Error(`${cmd} failed (exit ${r.status})`);
  }
  return r;
};

// ---- 2. render ----
if (!SKIP) {
  const env = { ...process.env, DO_NOT_TRACK: "1", HYPERFRAMES_NO_TELEMETRY: "1" };
  const win = process.platform === "win32";
  const cli = ["hyperframes@0.8.150", "render", "--batch", rowsPath, "--output", join(segDir, "{segName}.mp4"), "--quality", quality, "--strict-variables", "--batch-fail-fast"];
  // npx is a .cmd on Windows, which Node only starts through a shell; quote every argument for it.
  if (win) run(["npx", ...cli].map((a) => `"${a}"`).join(" "), [], { env, shell: true, stdio: "inherit" });
  else run("npx", cli, { env, stdio: "inherit" });
}

// ---- 3. join ----
const DEF_LEN = { hook: 3.5, chapter: 2.5, phone: 9, laptop: 6, scam: 3, end: 6 };
const probe = (p, row) => {
  if (DRY) return Number(row[LEN_KEY[row.mode]] ?? DEF_LEN[row.mode]);
  const r = run("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p]);
  return Number(String(r.stdout).trim());
};
const segs = rows.map((r) => {
  const p = join(segDir, r.segName + ".mp4");
  if (!DRY && (!existsSync(p) || statSync(p).size === 0)) throw new Error(`missing segment ${p}`);
  return { row: r, path: p, dur: probe(p, r) };
});
const list = join(out, "concat.txt");
writeFileSync(list, segs.map((s) => `file '${s.path.replace(/\\/g, "/").replace(/'/g, "'\\''")}'`).join("\n") + "\n");
const picture = join(out, `${name}-picture.mp4`);
run("ffmpeg", ["-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", list, "-c", "copy", "-movflags", "+faststart", picture]);

// ---- 4. captions -> SRT ----
const ts = (x) => {
  const ms = Math.round(x * 1000);
  const p = (n, w = 2) => String(n).padStart(w, "0");
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`;
};
let at = 0, n = 0;
const srt = [];
const chapters = [];
for (const s of segs) {
  if (s.row.mode === "chapter") chapters.push({ t: at, title: `${s.row.chapterKicker || "Step"} ${s.row.chapterNum ?? ""}: ${s.row.chapterTitle || ""}`.replace(/\s+/g, " ").trim() });
  for (const raw of String(s.row.captions || "").split("|").map((x) => x.trim()).filter(Boolean)) {
    const m = raw.match(/^(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)\s+(.+)$/);
    if (!m) continue;
    const a = Math.min(+m[1], s.dur), b = Math.min(+m[2], s.dur);
    if (b <= a) continue;
    srt.push(`${++n}\n${ts(at + a)} --> ${ts(at + b)}\n${m[3].replace(/\*/g, "")}\n`);
  }
  at += s.dur;
}
writeFileSync(join(out, `${name}.srt`), srt.join("\n"));

// ---- 5. chapters ----
const mmss = (x) => `${String(Math.floor(x / 60)).padStart(2, "0")}:${String(Math.floor(x % 60)).padStart(2, "0")}`;
const chapterText = [`00:00 ${ep.introChapter || "Intro"}`, ...chapters.filter((c) => c.t >= 10).map((c) => `${mmss(c.t)} ${c.title}`)].join("\n");
writeFileSync(join(out, `${name}-chapters.txt`), chapterText + "\n");
console.log(`\nPicture: ${picture} (${at.toFixed(2)} s)\nCaptions: ${join(out, name + ".srt")} (${n} lines)\nChapters (check each is 10 s or longer):\n${chapterText}`);

// ---- 6. voice-over + loudness ----
if (ep.vo) {
  const vo = resolve(HERE, ep.vo);
  const final = join(out, `${name}.mp4`);
  const target = "I=-14:TP=-1.5:LRA=11";
  const pass1 = run("ffmpeg", ["-hide_banner", "-i", vo, "-af", `loudnorm=${target}:print_format=json`, "-f", "null", "-"]);
  const j = DRY ? null : JSON.parse(String(pass1.stderr).slice(String(pass1.stderr).lastIndexOf("{")));
  const af = j ? `loudnorm=${target}:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true` : `loudnorm=${target}`;
  run("ffmpeg", ["-y", "-v", "error", "-i", picture, "-i", vo, "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-af", af, "-ar", "48000", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", final]);
  console.log(`Final with VO: ${final}. Check: ffmpeg -i "${final}" -af ebur128=peak=true -f null -`);
} else console.log("No `vo` set: the picture is silent. Add `\"vo\": \"assets/<ep>/vo.wav\"` and rerun with --skip-render.");
