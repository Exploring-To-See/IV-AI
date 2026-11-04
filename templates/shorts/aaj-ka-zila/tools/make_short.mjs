#!/usr/bin/env node
// Aaj ka Zila: one command, one Short.
//
//   node tools/make_short.mjs example/zila.json [--preview] [--final] [--skip-voice] [--skip-render] [--check]
//
// zila.json  ->  voices (Kokoro, free, local)  ->  mouth timelines + caption timing  ->  district map (d3-geo)
//            ->  HyperFrames project  ->  render (pinned CLI)  ->  audio mastered to -14 LUFS (two-pass loudnorm)
//            ->  <id>-short.mp4 (or <id>-preview-540x960.mp4), <id>.srt, <id>-description.txt, timings.json
//
// Everything is written to renders/<id>/ (ignored by git). Nothing is uploaded and nothing is paid.
// Needs: Node 22+, ffmpeg + ffprobe on PATH, a Python 3.10-3.12 with kokoro 0.9.4 + soundfile + numpy (see template.md).
// Python is found from --python, $IVAI_PY, $USERPROFILE/venvs/tts, then python3 / python / py.
import { readFileSync, writeFileSync, mkdirSync, existsSync, cpSync, rmSync, statSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { dirname, join, resolve, basename } from "node:path";
import { fileURLToPath } from "node:url";
import { buildMap } from "./mapgen.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const flag = (n) => args.includes(n);
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const file = args.find((a) => !a.startsWith("--") && args[args.indexOf(a) - 1] !== "--python" && args[args.indexOf(a) - 1] !== "--out");
if (!file) { console.error("usage: node tools/make_short.mjs <zila.json> [--preview] [--final] [--skip-voice] [--skip-render] [--check] [--python <path>] [--out <dir>]"); process.exit(2); }
const PREVIEW = !flag("--final");            // 540 x 960 preview unless --final (house rule: preview before any final render)
const zpath = resolve(file);
const zdir = dirname(zpath);
const Z = JSON.parse(readFileSync(zpath, "utf8"));
const id = String(Z.id || basename(zpath, ".json")).replace(/[^\w.-]/g, "-");
const OUT = resolve(opt("--out") || join(ROOT, "renders", id));
const WORK = join(OUT, "work"), PROJ = join(OUT, "project");
mkdirSync(WORK, { recursive: true });
const win = process.platform === "win32";
const T = {}; // stage timings (seconds)
const stamp = (k, t0) => { T[k] = +((Date.now() - t0) / 1000).toFixed(2); console.log(`  [${k}] ${T[k]} s`); };

const run = (cmd, argv, o = {}) => {
  const r = spawnSync(cmd, argv, { encoding: "utf8", maxBuffer: 1 << 28, ...o });
  if (r.status !== 0) { process.stderr.write((r.stdout || "") + (r.stderr || "")); throw new Error(`${cmd} failed (exit ${r.status})`); }
  return r;
};
const ffmpeg = (...a) => run("ffmpeg", ["-y", "-v", "error", ...a]);

// ---------- 0. validate the data file ----------
const need = (c, m) => { if (!c) throw new Error("zila.json: " + m); };
need(Array.isArray(Z.lines) && Z.lines.length >= 3, "needs at least 3 lines");
need(Array.isArray(Z.numbers) && Z.numbers.length === 3 && Z.numbers.every((n) => n.tag), "needs exactly 3 numbers, each with a source tag");
need(Array.isArray(Z.photos) && Z.photos.length >= 1 && Z.photos.every((p) => p.credit), "needs photos with a credit line");
need(Z.map?.source && Z.map?.highlight, "map.source and map.highlight");
need(Array.isArray(Z.sources) && Z.sources.length >= 2, "sources (for the description)");
for (const s of ["hook", "map", "facts", "craft", "chart", "end"]) need(Z.lines.some((l) => l.scene === s), `a line for scene "${s}"`);
const totalChars = Z.lines.reduce((a, l) => a + l.tts.length, 0);

// ---------- 1. voices ----------
console.log(`\n${id}: ${Z.lines.length} lines, ${totalChars} characters of speech`);
if (!flag("--skip-voice")) {
  const t0 = Date.now();
  const cands = [opt("--python"), process.env.IVAI_PY, process.env.USERPROFILE && join(process.env.USERPROFILE, "venvs", "tts", "Scripts", "python.exe"), "python3", "python", "py"].filter(Boolean);
  let py = null;
  for (const c of cands) { const r = spawnSync(c, ["-c", "import kokoro, soundfile, numpy"], { encoding: "utf8" }); if (r.status === 0) { py = c; break; } }
  if (!py) throw new Error("No Python with kokoro, soundfile and numpy found. Set IVAI_PY or pass --python (see template.md, step 1).");
  console.log(`> ${py} tools/voices.py (Kokoro: Ishu hm_psi, IV-AI hf_beta)`);
  run(py, [join(ROOT, "tools", "voices.py"), zpath, WORK], { env: { ...process.env, HF_HUB_DISABLE_TELEMETRY: "1", PYTHONIOENCODING: "utf-8", PYTHONWARNINGS: "ignore" }, stdio: ["ignore", "inherit", "inherit"] });
  stamp("voice_total_s", t0);
}
const V = JSON.parse(readFileSync(join(WORK, "voices.json"), "utf8"));
const mouth = JSON.parse(readFileSync(join(WORK, "mouth.json"), "utf8"));
if (V.stage) Object.assign(T, V.stage);
const total = V.total;
console.log(`  length ${total.toFixed(2)} s`);

// ---------- 2. timeline: scenes and cues ----------
const lines = Z.lines.map((l, i) => ({ ...l, ...V.lines[i] }));
const scenes = [];
for (const l of lines) if (!scenes.some((s) => s.id === l.scene)) scenes.push({ id: l.scene, start: scenes.length ? l.start : 0 });
scenes.forEach((s, i) => (s.next = i + 1 < scenes.length ? scenes[i + 1].start : null));
const strip = (w) => w.replace(/[*.,!?;:।'"]/g, "").toLowerCase();
const cues = {};
for (const l of lines) for (const c of l.cues || []) {
  let t = c.on ? l.words.find((w) => strip(w.w) === strip(c.on))?.at : l.start + (c.at ?? 0) * l.dur;
  if (t == null) throw new Error(`cue "${c.do}": word "${c.on}" not found in line "${l.caption}"`);
  if (!(c.do in cues)) cues[c.do] = +(t - 0.05).toFixed(3); // appear a hair before the word
}
for (const k of ["map.draw", "map.pin", "number.0", "number.1", "chip.0", "chip.1", "chart.draw", "chart.highlight"]) need(k in cues, `a cue "${k}" (see template.md, section cues)`);

// ---------- 3. map ----------
const mapZ = { ...Z, map: { ...Z.map, source: existsSync(resolve(ROOT, Z.map.source)) ? resolve(ROOT, Z.map.source) : resolve(zdir, Z.map.source) } };
const MAP = buildMap(mapZ, "/");

// ---------- 4. project folder ----------
rmSync(PROJ, { recursive: true, force: true });
mkdirSync(join(PROJ, "photos"), { recursive: true });
cpSync(join(ROOT, "assets"), join(PROJ, "assets"), { recursive: true });
const photos = Z.photos.map((p) => { const src = "photos/" + basename(p.file); cpSync(resolve(zdir, p.file), join(PROJ, src)); return { ...p, src }; });
const balance = (q) => { const w = q.split(" "); let best = [q], bl = 1e9; for (let i = 1; i < w.length; i++) { const a = w.slice(0, i).join(" "), b = w.slice(i).join(" "), m = Math.max(a.replace(/\*/g, "").length, b.replace(/\*/g, "").length); if (m < bl) { bl = m; best = [a, b]; } } return best; };
const data = {
  total, series: Z.series, place: Z.place, credits: Z.credits,
  hook: { kicker: Z.hook.kicker, questionLines: balance(Z.hook.question), sub: Z.hook.sub },
  map: { ...MAP, zoom: MAP.zoom }, numbers: Z.numbers, facts: Z.facts || { head: "*GI tag*", tag: "" }, craft: Z.craft, chart: Z.chart, end: Z.end, photos,
  scenes, cues,
  lines: lines.map((l) => ({ who: l.who, scene: l.scene, start: l.start, end: l.end, chunks: l.chunks })),
  mouth,
};
const sceneAtSrc = `window.ZILA.sceneAt = function (t) { var id = window.ZILA.scenes[0].id; for (var i = 0; i < window.ZILA.scenes.length; i++) if (t >= window.ZILA.scenes[i].start) id = window.ZILA.scenes[i].id; return id; };`;
writeFileSync(join(PROJ, "data.js"), `window.ZILA = ${JSON.stringify(data)};\n${sceneAtSrc}\n`);
let html = readFileSync(join(ROOT, "index.template.html"), "utf8").replaceAll("{{DURATION}}", total.toFixed(3));
if (PREVIEW) { // the 540 x 960 preview is a real half-size render: same page inside a scaled wrapper, a quarter of the pixels
  const must = (from, to) => { if (!html.includes(from)) throw new Error("preview rewrite: template changed, missing " + from.slice(0, 40)); html = html.replace(from, to); };
  must('data-width="1080" data-height="1920"', 'data-width="540" data-height="960"');
  must('content="width=1080, height=1920"', 'content="width=540, height=960"');
  must("#root { position: relative; width: 1080px; height: 1920px;", "#root { position: relative; width: 540px; height: 960px;");
  must('data-duration="' + total.toFixed(3) + '">', 'data-duration="' + total.toFixed(3) + '"><div id="pscale" style="position:absolute;left:0;top:0;width:1080px;height:1920px;transform:scale(0.5);transform-origin:0 0">');
  must('<script type="module">', '<script type="module">'); // marker check only
  const i = html.lastIndexOf('<div id="black"></div>');
  html = html.slice(0, i) + '<div id="black"></div></div>' + html.slice(i + '<div id="black"></div>'.length);
}
writeFileSync(join(PROJ, "index.html"), html);
console.log(`  project: ${PROJ}${PREVIEW ? " (540 x 960 preview)" : " (1080 x 1920 final)"}`);

// ---------- 5. audio: voices + bed + sounds, mastered to -14 LUFS ----------
{
  const t0 = Date.now();
  const L = total.toFixed(3);
  const sfx = []; // [label, lavfi expr, duration, delay seconds, volume]
  for (const s of scenes.slice(1)) sfx.push([`tick${s.id}`, "aevalsrc='0.5*sin(2*PI*1500*t)*exp(-t*38)+0.3*sin(2*PI*750*t)*exp(-t*26)':d=0.25:s=48000", s.start - 0.02, 0.22]);
  sfx.push(["pin", "aevalsrc='0.5*sin(2*PI*880*t)*exp(-t*5)+0.35*sin(2*PI*1318.5*t)*exp(-t*4)':d=1.2:s=48000", cues["map.pin"], 0.16]);
  sfx.push(["hi", "aevalsrc='0.4*sin(2*PI*392*t)*exp(-t*7)+0.3*sin(2*PI*587.3*t)*exp(-t*6)':d=0.9:s=48000", cues["chart.highlight"], 0.14]);
  sfx.push(["draw", `aevalsrc='if(between(t,0,2.1),0.55*sin(2*PI*(620+120*t)*t),0)':d=2.2:s=48000`, cues["map.draw"], 0.04]);
  const inputs = ["-i", join(WORK, "voice-ishu.wav"), "-i", join(WORK, "voice-ivai.wav"),
    "-f", "lavfi", "-i", `anoisesrc=d=${L}:c=pink:r=48000:a=0.5`,
    "-f", "lavfi", "-i", `aevalsrc='0.5*sin(2*PI*110*t)+0.4*sin(2*PI*164.81*t)+0.3*sin(2*PI*220*t)+0.18*sin(2*PI*329.63*t)':d=${L}:s=48000`];
  for (const s of sfx) inputs.push("-f", "lavfi", "-i", s[1]);
  let g = `[0:a]aresample=48000,volume=1.0[v1];[1:a]aresample=48000,volume=0.95[v2];[2:a]lowpass=f=420,volume=0.10,tremolo=f=0.18:d=0.5[room];[3:a]lowpass=f=900,tremolo=f=0.25:d=0.35,aecho=0.8:0.5:350|620:0.35|0.25,volume=0.050,afade=t=in:st=0:d=2.5,afade=t=out:st=${(total - 2).toFixed(2)}:d=2[pad];`;
  const mixIn = ["[v1]", "[v2]", "[room]", "[pad]"];
  sfx.forEach((s, i) => { const ms = Math.max(0, Math.round(s[2] * 1000)); g += `[${4 + i}:a]lowpass=f=4500,volume=${s[3]},adelay=${ms}|${ms}[s${i}];`; mixIn.push(`[s${i}]`); });
  g += `${mixIn.join("")}amix=inputs=${mixIn.length}:normalize=0:duration=longest,atrim=0:${L},apad=whole_dur=${L},aresample=48000,aformat=channel_layouts=stereo,afade=t=out:st=${(total - 0.4).toFixed(2)}:d=0.4[out]`;
  const raw = join(WORK, "mix-raw.wav");
  ffmpeg(...inputs, "-filter_complex", g, "-map", "[out]", "-ar", "48000", "-ac", "2", raw);
  const target = "I=-14:TP=-1.5:LRA=11";
  const p1 = run("ffmpeg", ["-hide_banner", "-i", raw, "-af", `loudnorm=${target}:print_format=json`, "-f", "null", "-"]);
  const j = JSON.parse(p1.stderr.slice(p1.stderr.lastIndexOf("{")));
  const af = `loudnorm=${target}:measured_I=${j.input_i}:measured_TP=${j.input_tp}:measured_LRA=${j.input_lra}:measured_thresh=${j.input_thresh}:offset=${j.target_offset}:linear=true`;
  ffmpeg("-i", raw, "-af", af, "-ar", "48000", join(WORK, "mix-14lufs.wav"));
  const m = run("ffmpeg", ["-hide_banner", "-nostats", "-i", join(WORK, "mix-14lufs.wav"), "-af", "ebur128=peak=true", "-f", "null", "-"]).stderr;
  const sum = m.slice(m.lastIndexOf("Summary:"));
  T.loudness = { integrated_lufs: +(/I:\s+(-?[\d.]+) LUFS/.exec(sum) || [])[1], true_peak_dbtp: +(/Peak:\s+(-?[\d.]+) dBFS/.exec(sum) || [])[1], lra: +(/LRA:\s+([\d.]+) LU/.exec(sum) || [])[1] };
  stamp("audio_master_s", t0);
  console.log(`  loudness ${JSON.stringify(T.loudness)}`);
}

// ---------- 6. captions + description ----------
{
  const ts = (x) => { const ms = Math.round(x * 1000), p = (n, w = 2) => String(n).padStart(w, "0"); return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
  let n = 0; const srt = [];
  for (const l of lines) for (const c of l.chunks) srt.push(`${++n}\n${ts(c.at)} --> ${ts(Math.min(c.until, total))}\n${c.text.replace(/\*/g, "")}\n`);
  writeFileSync(join(OUT, `${id}.srt`), srt.join("\n"));
  const y = Z.youtube || {};
  const desc = [
    `${y.title || `${Z.series.roman}: ${Z.place.name}`}`,
    "",
    ...(y.body || []),
    "",
    "Sources (opened and read; details in FACTS.md):",
    ...Z.sources.map((s) => `- ${s.label}${s.date ? `, ${s.date}` : ""}: ${s.url}${s.used ? ` (${s.used})` : ""}`),
    "",
    "Credits:",
    ...(Z.photos.map((p) => `- Photo: ${p.credit}${p.commons ? ` (https://commons.wikimedia.org/wiki/${p.commons})` : ""}${p.note ? `; ${p.note}` : ""}`)),
    `- Map: ${MAP.attribution}`,
    "- Voices: Kokoro (Apache-2.0), free AI voices; no real person's voice is cloned. Ishu and IV-AI are fictional characters.",
    "",
    "Jaankari hai, salah nahi. This Short is information only; district names and counts are as in the sources above on the dates shown.",
    "",
    y.hashtags || "#Shorts #AajKaZila",
  ].join("\n");
  writeFileSync(join(OUT, `${id}-description.txt`), desc + "\n");
}

// ---------- 7. check + render ----------
if (!flag("--skip-render")) {
  const env = { ...process.env, DO_NOT_TRACK: "1", HYPERFRAMES_NO_TELEMETRY: "1" };
  const cloud = "/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell";
  if (!env.HYPERFRAMES_BROWSER_PATH && existsSync(cloud)) env.HYPERFRAMES_BROWSER_PATH = cloud;
  const hf = (a, o = {}) => {
    const cli = ["hyperframes@0.8.150", ...a];
    return win ? run(["npx", ...cli].map((x) => `"${x}"`).join(" "), [], { env, shell: true, ...o }) : run("npx", cli, { env, ...o });
  };
  if (flag("--check")) { const t0 = Date.now(); console.log("> hyperframes check"); hf(["check", PROJ], { stdio: "inherit" }); stamp("check_s", t0); }
  const quality = opt("--quality") || (PREVIEW ? "draft" : "delivery");
  const picture = join(OUT, `${id}-picture${PREVIEW ? "-540" : ""}.mp4`);
  const t0 = Date.now();
  console.log(`> hyperframes render --quality ${quality} (${PREVIEW ? "540 x 960" : "1080 x 1920"}, ${Math.round(total * 30)} frames)`);
  hf(["render", "--quality", quality, "--output", picture, PROJ], { stdio: "inherit" });
  stamp(PREVIEW ? "render_preview_s" : "render_final_s", t0);
  // ---------- 8. mux ----------
  const t1 = Date.now();
  const final = join(OUT, PREVIEW ? `${id}-preview-540x960.mp4` : `${id}-short.mp4`);
  ffmpeg("-i", picture, "-i", join(WORK, "mix-14lufs.wav"), "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-t", total.toFixed(3), "-movflags", "+faststart", final);
  stamp("mux_s", t1);
  const dur = Number(run("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", final]).stdout);
  T.output = { file: final, seconds: +dur.toFixed(2), bytes: statSync(final).size, frames: Math.round(total * 30) };
  console.log(`\nDone: ${final} (${dur.toFixed(2)} s, ${(statSync(final).size / 1e6).toFixed(1)} MB)`);
}
writeFileSync(join(OUT, "timings.json"), JSON.stringify({ id, preview: PREVIEW, total_seconds: total, characters: totalChars, ...T }, null, 2));
console.log(`Timings: ${join(OUT, "timings.json")}`);
