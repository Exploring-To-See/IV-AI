// IV-AI Brahmand kit: master a part's voice mix for upload loudness. Free, local, ffmpeg only.
// Run from the repo root (PowerShell):
//   node templates/brahmand-kit/tools/master.mjs productions/brahmand/parts/ep01-part1
//   node templates/brahmand-kit/tools/master.mjs productions/brahmand/parts/ep01-part1 --check productions/brahmand/parts/ep01-part1/renders/ep01-part1-1080x1920.mp4
//
// Default mode:
//   source  = <part>/work/voice-mix-src.wav if present (a fresh voices_sarvam.py voice-mix.wav is moved there first),
//             else <part>/work/voice-mix.mp3 (committed, so a fresh clone can master and render without new voices)
//   output  = <part>/work/voice-mix.wav: DUAL-MONO STEREO, 48 kHz, 16-bit, two-pass linear loudnorm measured on the
//             stereo signal (a mono master played on both channels reads +3 LU), true-peak target below -1.5 so the
//             AAC encode's sample-peak overshoot still lands inside the limit
//   proof   = a test AAC encode made exactly as render.mjs muxes audio (-c:a aac -b:a 160k -ac 2), measured
//   record  = <part>/work/loudness.json (committed): source, before, after wav, after aac, pass flags, sha256
//   cuts    = <part>/work/cuts.json when present (tools/tighten.py; times on the uncut timeline): each cut removes
//             [at, at + remove) snapped to whole source samples, trimmed and joined sample-accurately with a 4 ms
//             fade at each join (the cuts sit in digital silence, so no click), before the pan and loudnorm; the
//             source file itself is never rewritten. loudness.json records the cuts, their sha256 and the source sha256.
//             No cuts.json: exactly the previous behaviour.
// Exits 1 when the AAC test encode misses -14 +/- 0.5 LUFS or its true peak is above -1.5 dBTP.
// --check <file>: measure any final file (mp4, m4a, wav) and print pass or fail; exit 1 on fail.
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { execFileSync, spawnSync } from 'child_process';

const TARGET_I = -14, TOL_I = 0.5, MAX_TP = -1.5, LRA = 11;
const TP_TRIES = [-2.0, -2.5, -3.0];
const AAC = ['-c:a', 'aac', '-b:a', '160k', '-ac', '2'];
const BITEXACT = ['-map_metadata', '-1', '-fflags', '+bitexact', '-flags:a', '+bitexact'];

const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null; };
const sha256 = (f) => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const posix = (p) => path.relative(process.cwd(), p).split(path.sep).join('/');

// loudnorm's analysis pass: integrated loudness (LUFS), true peak (dBTP), LRA, threshold.
function measure(file, filters = '') {
  const af = (filters ? filters + ',' : '') + `loudnorm=I=${TARGET_I}:TP=${MAX_TP}:LRA=${LRA}:print_format=json`;
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', file, '-af', af, '-f', 'null', '-'], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`ffmpeg could not read ${file}\n${r.stderr.slice(-600)}`);
  const m = JSON.parse(r.stderr.slice(r.stderr.lastIndexOf('{')));
  return { m, I: +m.input_i, TP: +m.input_tp, LRA: +m.input_lra };
}
function probe(file) {
  const out = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'a:0', '-show_entries', 'stream=codec_name,channels,sample_rate:format=duration', '-of', 'json', file], { encoding: 'utf8' });
  const j = JSON.parse(out); const s = j.streams[0] || {};
  return { codec: s.codec_name, channels: s.channels, sample_rate: +s.sample_rate, duration_s: +(+j.format.duration).toFixed(3) };
}
const verdict = (x) => ({ integrated_lufs: x.I, true_peak_dbtp: x.TP, lra_lu: x.LRA, pass_loudness: Math.abs(x.I - TARGET_I) <= TOL_I, pass_true_peak: x.TP <= MAX_TP });

const check = opt('check');
if (check) {
  const v = { file: posix(path.resolve(check)), ...probe(check), ...verdict(measure(check)) };
  v.pass = v.pass_loudness && v.pass_true_peak;
  console.log(JSON.stringify(v, null, 1));
  console.log(v.pass ? 'PASS' : `FAIL (target ${TARGET_I} +/- ${TOL_I} LUFS, true peak <= ${MAX_TP} dBTP)`);
  process.exit(v.pass ? 0 : 1);
}

if (!args[0]) { console.error('usage: node templates/brahmand-kit/tools/master.mjs <partDir> [--check <file>]'); process.exit(2); }
const work = path.join(path.resolve(args[0]), 'work');
const wav = path.join(work, 'voice-mix.wav'), src = path.join(work, 'voice-mix-src.wav'), mp3 = path.join(work, 'voice-mix.mp3');
const record = path.join(work, 'loudness.json');
const prev = fs.existsSync(record) ? JSON.parse(fs.readFileSync(record, 'utf8')) : null;

// A voice-mix.wav this script did not make (a new voices run) becomes the source; our own output is left to be replaced.
// Our own earlier outputs (before a cuts.json change, say) are listed in loudness.json previous_outputs: replace those too.
const ours = new Set(prev ? [prev.output && prev.output.sha256, ...(prev.previous_outputs || [])].filter(Boolean) : []);
if (fs.existsSync(wav) && !ours.has(sha256(wav))) {
  fs.renameSync(wav, src); console.log('moved the new voice-mix.wav to voice-mix-src.wav (mastering source)');
}
const source = fs.existsSync(src) ? src : fs.existsSync(mp3) ? mp3 : null;
if (!source) { console.error(`no voice mix in ${posix(work)}: run tools/voices_sarvam.py first`); process.exit(2); }

// Cut rhythm (tools/tighten.py): sample-accurate trim + concat of the kept spans, a 4 ms fade either side of each join.
const FADE_S = 0.004;
function cutChain(dir, sr) {
  const f = path.join(dir, 'cuts.json');
  if (!fs.existsSync(f)) return { filter: '', record: null };
  const spec = JSON.parse(fs.readFileSync(f, 'utf8'));
  const cuts = (Array.isArray(spec) ? spec : spec.cuts).map((c) => ({ at: c.at, remove: c.remove, at_sample: Math.round(c.at * sr), remove_samples: Math.round(c.remove * sr) }))
    .sort((a, b) => a.at_sample - b.at_sample);
  const fade = Math.round(FADE_S * sr), keep = [];
  let pos = 0;
  for (const c of cuts) { if (c.at_sample < pos || c.remove_samples <= 0) throw new Error('cuts.json: overlapping or empty cut at ' + c.at); keep.push([pos, c.at_sample]); pos = c.at_sample + c.remove_samples; }
  keep.push([pos, null]);
  const n = keep.length, parts = [`asplit=${n}` + keep.map((_, i) => `[s${i}]`).join('')];
  keep.forEach(([a, b], i) => {
    const fx = [];
    if (i > 0) fx.push(`afade=t=in:start_sample=0:nb_samples=${fade}`);
    if (b !== null) fx.push(`afade=t=out:start_sample=${b - a - fade}:nb_samples=${fade}`);
    parts.push(`[s${i}]atrim=start_sample=${a}${b !== null ? `:end_sample=${b}` : ''},asetpts=PTS-STARTPTS${fx.length ? ',' + fx.join(',') : ''}[k${i}]`);
  });
  parts.push(keep.map((_, i) => `[k${i}]`).join('') + `concat=n=${n}:v=0:a=1`);
  const removed = cuts.reduce((s, c) => s + c.remove_samples, 0);
  return { filter: parts.join(';') + ',', record: { file: posix(f), sha256: sha256(f), sample_rate: sr, fade_ms: FADE_S * 1000, removed_samples: removed, removed_s: +(removed / sr).toFixed(6), cuts } };
}

const UP = 'pan=stereo|c0=c0|c1=c0'; // dual mono: the same voice on both channels (a stereo source is down-mixed first)
const srcInfo = probe(source);
const cut = cutChain(work, srcInfo.sample_rate);
const toMono = cut.filter + (srcInfo.channels > 1 ? 'pan=mono|c0=0.5*c0+0.5*c1,' : '');
const before = measure(source, cut.filter ? cut.filter.slice(0, -1) : '');
const beforeStereo = measure(source, toMono + UP);

const cache = path.join(work, 'cache'); fs.mkdirSync(cache, { recursive: true });
const tmpWav = path.join(cache, 'voice-mix-master.wav'), testAac = path.join(cache, 'master-test.m4a');
let result = null;
for (const tp of TP_TRIES) {
  const m = beforeStereo.m;
  const ln = `loudnorm=I=${TARGET_I}:TP=${tp}:LRA=${LRA}:measured_I=${m.input_i}:measured_TP=${m.input_tp}:measured_LRA=${m.input_lra}:measured_thresh=${m.input_thresh}:offset=${m.target_offset}:linear=true:print_format=json`;
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-y', '-i', source, '-af', toMono + UP + ',' + ln, '-ar', '48000', '-c:a', 'pcm_s16le', ...BITEXACT, tmpWav], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(r.stderr.slice(-800));
  const second = JSON.parse(r.stderr.slice(r.stderr.lastIndexOf('{')));
  execFileSync('ffmpeg', ['-hide_banner', '-v', 'error', '-y', '-i', tmpWav, ...AAC, ...BITEXACT, testAac]);
  const afterWav = verdict(measure(tmpWav)), afterAac = verdict(measure(testAac));
  result = { tp, mode: second.normalization_type, afterWav, afterAac };
  console.log(`TP target ${tp}: ${second.normalization_type}; wav ${afterWav.integrated_lufs} LUFS ${afterWav.true_peak_dbtp} dBTP; aac ${afterAac.integrated_lufs} LUFS ${afterAac.true_peak_dbtp} dBTP`);
  if (afterAac.pass_loudness && afterAac.pass_true_peak) break;
}
fs.renameSync(tmpWav, wav);
const out = probe(wav);
const pass = result.afterAac.pass_loudness && result.afterAac.pass_true_peak;
const rec = {
  tool: 'templates/brahmand-kit/tools/master.mjs',
  targets: { integrated_lufs: TARGET_I, tolerance_lu: TOL_I, max_true_peak_dbtp: MAX_TP, loudnorm_true_peak_target_dbtp: result.tp, lra_lu: LRA },
  source: { file: posix(source), sha256: sha256(source), ...srcInfo },
  before: { as_is: verdict(before), as_dual_mono_stereo: verdict(beforeStereo) },
  ...(cut.record ? { cuts: cut.record } : {}),
  ...(() => { const outSha = sha256(wav); const p = [...ours].filter((x) => x !== outSha).sort(); return p.length ? { previous_outputs: p } : {}; })(),
  output: { file: posix(wav), sha256: sha256(wav), ...out, loudnorm_mode: result.mode },
  after_wav: result.afterWav,
  after_aac: { encode: 'aac 160k stereo, as render.mjs muxes', ...result.afterAac },
  pass,
};
fs.writeFileSync(record, JSON.stringify(rec, null, 1) + '\n');
fs.rmSync(testAac, { force: true });
console.log(JSON.stringify({ wav: rec.output.file, sha256: rec.output.sha256, before: rec.before.as_is, after_aac: rec.after_aac, pass }, null, 1));
console.log(pass ? 'PASS' : `FAIL (target ${TARGET_I} +/- ${TOL_I} LUFS, true peak <= ${MAX_TP} dBTP)`);
process.exit(pass ? 0 : 1);
