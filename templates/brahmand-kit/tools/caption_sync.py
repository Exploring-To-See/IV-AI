"""Brahmand kit: measure caption timing against the real speech (free, local, offline), and optionally correct it.

    python templates/brahmand-kit/tools/caption_sync.py <part dir | work dir>              measure, write work/caption-sync.json
    python templates/brahmand-kit/tools/caption_sync.py <part> --check                     ... and exit 1 when the gate fails
    python templates/brahmand-kit/tools/caption_sync.py <part> --apply                     ... and write work/voices.asr.json
    options: --model <dir>  (default: env IVAI_WHISPER_DIR, else "small")
             --threshold <s> (anchored chunk-onset p90 gate, 0.12)   --threshold-all <s> (all chunks, 0.25)

Why: voices.py word_times() places caption words by a running LETTER COUNT over the voiced time of a line. That is an
estimate with no speech recognition. This tool listens: faster-whisper (MIT, CPU, int8) transcribes every line's slice
of the voice audio with word timestamps, and the heard words are aligned to the script.

Timeline: when work/cuts.json and work/voices.uncut.json exist (tools/tighten.py), the measure runs on voices.uncut.json
against the UNCUT source audio (voice-mix-src.wav, else the committed voice-mix.mp3), the timeline those times are on.
Otherwise voices.json is measured against voice-mix-src.wav, voice-mix.mp3 or voice-mix.wav. Audio is decoded by ffmpeg
to 16 kHz mono float32 in memory (PyAV in the cloud container refuses file paths).

Method, per line:
  1. Whisper (language "hi", beam 5, temperature 0, word_timestamps, the line's own Devanagari as initial_prompt) on
     [start - 0.15, end + 0.15] s. Without the prompt Whisper looped on Part 1's first line and matched 1 word of 12.
  2. Heard word starts are refined on the audio: every voice onset after at least 0.15 s of silence (10 ms RMS below
     -50 dBFS; Sarvam joins sentences with digital silence) is a word start and goes to the nearest heard word
     (within 0.45 s, order kept); any other start that falls in a silent hop moves forward to the next voiced hop.
     Whisper's raw starts sat a median 0.15 s (p90 0.24 s) from those true onsets on Part 1, mostly early.
  3. Heard words -> TTS words (Devanagari) by sequence alignment on consonant skeletons (both sides transliterated to a
     lossy Latin skeleton, so an English word Whisper writes in Latin still matches its Devanagari spelling).
  4. TTS words -> caption words (Roman Hinglish) the same way, sentence by sentence. Caption words with no match
     (numbers: "*28" vs "अट्ठाईस"; "km/s"; reordered words) keep the letter-count estimate: nothing is invented.
  Independent check: at the silence onsets the reference is the audio itself (+-10 ms), so "anchored" numbers do not
  depend on Whisper's timing, only on which word it heard there. Mid-speech starts are Whisper's (no independent check).
Reports per word (estimate, ASR, error), per line and overall: median and p90 absolute error, share of words off by
more than 0.10 s and 0.20 s, and CHUNK ONSET error (a caption chunk's "at" minus the heard start of its first word:
what a viewer sees; positive = the caption appears late).

--check: exit 1 when the chunk-onset p90 absolute error is above 0.12 s on ANCHORED chunks (reference = true onset;
  0.12 s = about 3 frames at 24 fps, 4 at 30), when any ONE anchored chunk is more than 0.25 s off, when the p90 over
  all measured chunks or over any single line's chunks is above 0.25 s (allows for Whisper's own p90 error of 0.24 s
  at true onsets).
Always exit 1 (and --apply writes nothing) when under 80 % of caption words match heard speech or no chunk starts on
  a true onset: wrong or silent audio. Heard words with no voiced 10 ms hop in their span are dropped (on pure silence
  the prompt made Whisper "hear" 46 script words). Evidence: .iv-ai/teams/2026-10-26-brahmand/agents/video-editor/out/caption-sync-2026-12-03.md
--apply: write work/voices.asr.json (and voices.asr.uncut.json when there are cuts) with heard word times and chunks
  rebuilt by captions.build_chunks; caption words, line times and everything else stay identical. Nothing is written
  (exit 1) unless rechunk.py's checks and the gate both pass on the corrected times.
--voices <file> --audio <file>: measure exactly these (the voicing hook passes the fresh voices.json and voice-mix.wav). The renderer is NOT switched: that is a separate, reviewed step.
Deterministic: same audio, model and options give a byte-identical caption-sync.json (sorted keys, ms rounding).
"""
import json, os, re, subprocess, sys, unicodedata
from difflib import SequenceMatcher
from pathlib import Path

import numpy as np

sys.path.insert(0, str(Path(__file__).resolve().parent))
from captions import build_chunks, plain_text  # noqa: E402

SR16 = 16000
PAD_S = 0.15
THRESHOLD_S = 0.12          # p90 |chunk onset error| on chunks whose reference is a true silence onset (+-10 ms)
THRESHOLD_ALL_S = 0.25      # p90 on all measured chunks: Whisper small's own p90 error at true onsets was 0.24 s
MAX_ANCHORED_S = 0.25       # any ONE anchored chunk further than this from its true onset fails (QA m2: one chunk +1.0 s)
LINE_P90_S = 0.25           # p90 per line, all measured chunks (QA m3: a line's chunks +0.30 s passed the overall p90)
MIN_MATCHED = 0.80          # share of caption words matched to heard words; below it the audio or script is suspect
SIL_DB, SIL_MIN_S = -50.0, 0.15
MATCH_MIN = 0.5
THREADS = 2
ONSET_WIN_S = 0.45

# ---------- text: lossy consonant skeletons, Devanagari and Latin into one space ----------
DEV = {"क": "k", "ख": "k", "ग": "g", "घ": "g", "ङ": "n", "च": "c", "छ": "c", "ज": "j", "झ": "j", "ञ": "n",
       "ट": "t", "ठ": "t", "ड": "d", "ढ": "d", "ण": "n", "त": "t", "थ": "t", "द": "d", "ध": "d", "न": "n",
       "प": "p", "फ": "f", "ब": "b", "भ": "b", "म": "m", "य": "y", "र": "r", "ल": "l", "व": "v", "श": "s",
       "ष": "s", "स": "s", "ह": "h", "ं": "n", "ँ": "n", "ळ": "l"}


def skel_dev(w):
    w = unicodedata.normalize("NFD", w).replace("़", "")   # drop nukta: ज़ -> ज, फ़ -> फ (f handled by Latin side)
    s = "".join(DEV.get(ch, "") for ch in w)
    return re.sub(r"(.)\1+", r"\1", s)


def skel_lat(w):
    w = w.lower()
    w = re.sub(r"[^a-z]", "", w)
    for a, b in (("chh", "c"), ("ch", "c"), ("ph", "f"), ("sh", "s"), ("w", "v"), ("z", "j"), ("q", "k"), ("x", "ks")):
        w = w.replace(a, b)
    w = re.sub(r"([kgcjtdpbs])h", r"\1", w)       # aspirates: kh gh th dh bh -> k g t d b
    w = re.sub(r"[aeiou]", "", w)
    return re.sub(r"(.)\1+", r"\1", w)


def skel(w):
    return skel_dev(w) if re.search(r"[ऀ-ॿ]", w) else skel_lat(w)


def sim(a, b):
    sa, sb = skel(a), skel(b)
    if not sa or not sb:
        return 0.0
    return SequenceMatcher(None, sa, sb, autojunk=False).ratio()


def align(xs, ys):
    """Global alignment of word lists by skeleton similarity. Returns {i: j} for matched pairs (sim >= MATCH_MIN).
    Gaps cost nothing; a match scores sim - MATCH_MIN + 0.01, so order is kept and weak pairs are left unmatched."""
    n, m = len(xs), len(ys)
    S = [[sim(x, y) for y in ys] for x in xs]
    D = np.zeros((n + 1, m + 1))
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            best = max(D[i - 1][j], D[i][j - 1])
            if S[i - 1][j - 1] >= MATCH_MIN:
                best = max(best, D[i - 1][j - 1] + S[i - 1][j - 1] - MATCH_MIN + 0.01)
            D[i][j] = best
    out, i, j = {}, n, m
    while i > 0 and j > 0:   # gaps first on ties, so a repeated word matches its EARLIEST copy ("टिक टिक" -> "टिक-टिक")
        if abs(D[i][j] - D[i - 1][j]) < 1e-12:
            i -= 1
        elif abs(D[i][j] - D[i][j - 1]) < 1e-12:
            j -= 1
        else:
            out[i - 1] = j - 1; i -= 1; j -= 1
    return out


def clean(w):
    return w.replace("*", "").strip(".,!?;:।'\"“”‘’()-–— ")


# ---------- audio ----------
def resolve(arg, voices=None, audio=None):
    """work dir, cut timeline?, voices file, audio file. --voices/--audio (the voicing hook passes both) override the
    search, so a fresh voice-mix.wav is never measured against an older committed mp3 or voices.uncut.json."""
    p = Path(arg)
    work = p if p.name == "work" else p / "work"
    if voices or audio:
        if not (voices and audio):
            raise SystemExit("--voices and --audio go together")
        vfile, afile = Path(voices), Path(audio)
        for f in (vfile, afile):
            if not f.exists():
                raise SystemExit(f"not found: {f}")
        return work, vfile.name == "voices.uncut.json" and (work / "cuts.json").exists(), vfile, afile
    cut = (work / "cuts.json").exists() and (work / "voices.uncut.json").exists()
    vfile = work / ("voices.uncut.json" if cut else "voices.json")
    if not vfile.exists():
        raise SystemExit(f"no {vfile.name} in {work}")
    names = ["voice-mix-src.wav", "voice-mix.mp3"] + ([] if cut else ["voice-mix.wav"])
    audio = next((work / n for n in names if (work / n).exists()), None)
    if audio is None:
        raise SystemExit(f"no voice audio in {work} (looked for {', '.join(names)})")
    return work, cut, vfile, audio


def decode16(path):
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(path), "-ac", "1", "-ar", str(SR16), "-f", "f32le",
                          "-acodec", "pcm_f32le", "-"], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.float32).copy()


def voiced_mask(a):
    """One flag per 10 ms hop: True when the hop's RMS is above SIL_DB (Sarvam pauses are digital silence)."""
    hop = SR16 // 100
    n = len(a) // hop
    r = np.sqrt((a[:n * hop].astype(np.float64).reshape(n, hop) ** 2).mean(1))
    return r > 10 ** (SIL_DB / 20)


def silence_onsets(mask, t0, t1):
    """Voice onsets after >= SIL_MIN_S of silence inside [t0, t1): ground-truth word starts (10 ms hops)."""
    out, run = [], 0
    for k in range(max(0, int(round(t0 * 100))), min(len(mask), int(round(t1 * 100)))):
        if mask[k] and run >= SIL_MIN_S * 100:
            out.append(round(k / 100, 2))
        run = 0 if mask[k] else run + 1
    return out


def snap(mask, t, end):
    """A word cannot start in silence: move a start that falls in a silent hop forward to the next voiced hop
    (Whisper's DTW gives the pause before a word to that word; heard 0.05 to 0.7 s early on Part 1's hook)."""
    k = int(round(t * 100))
    if k >= len(mask) or mask[k]:
        return t
    j = k
    while j < len(mask) and not mask[j] and j / 100 < end:
        j += 1
    return round(j / 100, 2) if j / 100 < end else t


# ---------- stats ----------
def stats(errs):
    if not errs:
        return {"n": 0}
    e = np.abs(np.array(errs, dtype=float))
    return {"n": len(errs), "median_abs_s": round(float(np.median(e)), 3), "p90_abs_s": round(float(np.percentile(e, 90)), 3),
            "max_abs_s": round(float(e.max()), 3), "mean_signed_s": round(float(np.mean(errs)), 3),
            "share_over_0.10": round(float((e > 0.10).mean()), 3), "share_over_0.20": round(float((e > 0.20).mean()), 3)}


def measure_line(i, ln, a, mask, model):
    t0, t1 = max(0.0, ln["start"] - PAD_S), ln["end"] + PAD_S
    seg = a[int(t0 * SR16):int(t1 * SR16)]
    script = " ".join(ln["tts"] if isinstance(ln["tts"], list) else [ln["tts"]])
    # the known script as the prompt: without it Whisper looped on Part 1's first line ("स्टीट्ट्ट्...", 1/12 words)
    segs, _ = model.transcribe(seg, language="hi", beam_size=5, temperature=0.0, word_timestamps=True,
                               condition_on_previous_text=False, vad_filter=False, initial_prompt=script)
    heard = []
    for s in segs:
        for w in s.words or []:
            if clean(w.word):
                raw, end = round(t0 + w.start, 3), round(t0 + w.end, 3)
                at = snap(mask, raw, end)
                k0, k1 = int(round(at * 100)), max(int(round(at * 100)) + 1, int(round(end * 100)))
                if not mask[k0:k1].any():
                    continue   # no voice anywhere in the word: the prompt made Whisper "hear" it (QA m4: 46 words in silence)
                heard.append({"w": clean(w.word), "raw": raw, "at": at, "end": end, "p": round(w.probability, 2)})
    # every voice onset after >= SIL_MIN_S of silence is a word start: give it to the heard word nearest it (within
    # ONSET_WIN_S), keeping the order. Whisper's own starts sat 0.0 to 0.44 s from these onsets on Part 1.
    onsets = silence_onsets(mask, ln["start"] - 0.3, ln["end"])
    for t in onsets:
        c = [k for k, h in enumerate(heard) if abs(h["raw"] - t) <= ONSET_WIN_S or abs(h["at"] - t) <= ONSET_WIN_S]
        if not c:
            continue
        k = min(c, key=lambda k: (min(abs(heard[k]["at"] - t), abs(heard[k]["raw"] - t)), k))
        lo = heard[k - 1]["at"] if k > 0 else -1.0
        hi = heard[k + 1]["at"] if k + 1 < len(heard) else 1e9
        if lo < t < hi:
            heard[k]["at"] = t
    tts = [clean(w) for w in script.split()]
    tts = [w for w in tts if w]
    h2t = align([h["w"] for h in heard], tts)
    t2h = {j: i_ for i_, j in h2t.items()}
    # caption words -> TTS words, sentence by sentence when both sides have the same sentence count
    caps = [w["w"] for w in ln["words"]]
    c2t = {}
    tl = ln["tts"] if isinstance(ln["tts"], list) else [ln["tts"]]
    cl = ln["caption"] if isinstance(ln["caption"], list) else [ln["caption"]]
    if len(tl) == len(cl) and sum(len(c.split()) for c in cl) == len(caps):
        ti = ci = 0
        for ts, cs in zip(tl, cl):
            tw = [w for w in (clean(x) for x in ts.split()) if w]
            cw = cs.split()
            for c, t in align([clean(x) for x in cw], tw).items():
                c2t[ci + c] = ti + t
            ti += len(tw); ci += len(cw)
    else:
        c2t = align([clean(x) for x in caps], tts)
    words = []
    for k, w in enumerate(ln["words"]):
        rec = {"w": w["w"], "est": w["at"]}
        j = c2t.get(k)
        if j is not None and j in t2h:
            h = heard[t2h[j]]
            rec.update({"tts": tts[j], "heard": h["w"], "asr": h["at"], "asr_raw": h["raw"], "err": round(w["at"] - h["at"], 3), "p": h["p"]})
            h["cap"] = k
        words.append(rec)
    chunks, k = [], 0
    pos = {}
    for c in ln["chunks"]:
        n = len(plain_text(c["text"]).split())
        first = words[k]
        rec = {"text": c["text"], "at": c["at"], "first_word": first["w"]}
        if "asr" in first:
            rec.update({"asr": first["asr"], "err": round(c["at"] - first["asr"], 3),
                        "anchored": any(abs(first["asr"] - t) < 0.006 for t in onsets)})
        chunks.append(rec); pos[len(chunks) - 1] = k; k += n
    anchors = []
    for t in onsets:   # the heard word that starts at this true onset (after the snap), its raw Whisper start, the estimate
        hs = [h for h in heard if abs(h["at"] - t) <= 0.011]
        rec = {"onset": t}
        if hs:
            h = hs[0]
            rec.update({"heard": h["w"], "asr_raw_err": round(h["raw"] - t, 3)})
            if "cap" in h:
                rec.update({"word": words[h["cap"]]["w"], "est_err": round(words[h["cap"]]["est"] - t, 3)})
        anchors.append(rec)
    for h in heard:
        h.pop("cap", None)
    return {"line": i, "who": ln.get("who", ""), "start": ln["start"], "end": ln["end"],
            "heard": " ".join(h["w"] for h in heard), "heard_words": heard, "words": words, "chunks": chunks,
            "anchors": anchors, "matched": f'{sum("asr" in w for w in words)}/{len(words)}',
            "word_error": stats([w["err"] for w in words if "err" in w]),
            "chunk_onset_error": stats([c["err"] for c in chunks if "err" in c])}


def corrected(ln, rep):
    """Heard word times where matched; unmatched words keep the estimate, clamped so times never go backwards."""
    est = [w["at"] for w in ln["words"]]
    t = [w.get("asr") for w in rep["words"]]
    out = []
    for k in range(len(est)):
        if t[k] is not None:
            v = t[k]
        else:
            lo = out[-1] if out else ln["start"]
            nxt = next((x for x in t[k + 1:] if x is not None), None)
            v = min(max(est[k], lo), nxt if nxt is not None else 1e9)
        v = max(v, out[-1] + 0.01 if out else ln["start"])
        out.append(round(max(v, ln["start"]), 3))
    return out


def apply(V, reports, work, cut, vfile):
    """Corrected voices in memory: {file name: object}, rechunk problems, rechunk stats. Nothing is written here."""
    from rechunk import check as rcheck, line_inputs
    A = json.loads(json.dumps(V))
    for ln, rep in zip(A["lines"], reports):
        words, _, start, last = line_inputs(ln)
        at = corrected(ln, rep)
        wt = [x - start for x in at]
        new = build_chunks(words, wt, start, last)
        if plain_text(" ".join(c["text"] for c in new)) != plain_text(" ".join(words)):
            raise SystemExit(f"line {rep['line']}: caption words changed, not writing")
        ln["words"] = [{"w": w, "at": x} for w, x in zip(words, at)]
        ln["chunks"] = new
    A["caption_sync"] = {"tool": "templates/brahmand-kit/tools/caption_sync.py --apply",
                         "from": vfile.name, "word_times": "faster-whisper word starts; unmatched words keep the letter-count estimate"}
    errs, st = rcheck(A)
    if not cut:
        return A, {"voices.asr.json": A}, errs, st
    import tighten
    src = tighten.source_audio(work)
    sr = tighten.probe_rate(src)
    _, cuts = tighten.load_cuts(work, sr)
    sh = tighten.shifter(cuts, sr)
    C = json.loads(json.dumps(A))
    for ln in C["lines"]:
        ln["start"], ln["end"] = sh(ln["start"]), sh(ln["end"]); ln["dur"] = round(ln["end"] - ln["start"], 3)
        for w in ln["words"]:
            w["at"] = sh(w["at"])
        for c in ln["chunks"]:
            c["at"], c["until"] = sh(c["at"]), sh(c["until"])
    C["total"] = sh(C["total"])
    vj = work / "voices.json"
    if vj.exists():
        V2 = json.loads(vj.read_text(encoding="utf-8"))
        if "cuts" in V2:
            C["cuts"] = V2["cuts"]
    errs2, st2 = rcheck(C)
    return A, {"voices.asr.uncut.json": A, "voices.asr.json": C}, errs + errs2, st2


def gate(chunk_recs, line_of, matched_share, anchored_n, thr, thr_all):
    """Every gate rule on a list of chunk records {err, anchored}; line_of(rec) gives its line. Returns (result, reasons)."""
    why = []
    if matched_share < MIN_MATCHED:
        why.append(f"only {matched_share:.0%} of caption words matched heard speech (min {MIN_MATCHED:.0%}): wrong or silent audio?")
    if anchored_n == 0:
        why.append("no caption chunk starts on a voice onset after silence: nothing independent to measure against")
    a = [c["err"] for c in chunk_recs if c.get("anchored")]
    al = [c["err"] for c in chunk_recs if "err" in c]
    if a and stats(a)["p90_abs_s"] > thr:
        why.append(f"anchored chunk-onset p90 {stats(a)['p90_abs_s']} s > {thr} s")
    if a and stats(a)["max_abs_s"] > MAX_ANCHORED_S:
        why.append(f"an anchored chunk is {stats(a)['max_abs_s']} s off its true onset (max {MAX_ANCHORED_S} s)")
    if al and stats(al)["p90_abs_s"] > thr_all:
        why.append(f"all-chunk onset p90 {stats(al)['p90_abs_s']} s > {thr_all} s")
    lines = sorted({line_of(c) for c in chunk_recs})
    for ln in lines:
        e = [c["err"] for c in chunk_recs if "err" in c and line_of(c) == ln]
        if e and stats(e)["p90_abs_s"] > LINE_P90_S:
            why.append(f"line {ln} chunk-onset p90 {stats(e)['p90_abs_s']} s > {LINE_P90_S} s")
    return ("FAIL" if why else "PASS"), why


def summarize(reports, key):
    return stats([x["err"] for r in reports for x in r[key] if "err" in x])


def main():
    try:   # Windows: a piped or redirected stdout is cp1252 and cannot print Devanagari
        sys.stdout.reconfigure(encoding="utf-8"); sys.stderr.reconfigure(encoding="utf-8")
    except (AttributeError, ValueError):
        pass
    args = sys.argv[1:]
    if not args or args[0].startswith("-"):
        print(__doc__); sys.exit(2)
    opt = lambda k, d=None: args[args.index(k) + 1] if k in args else d
    model_dir = opt("--model", os.environ.get("IVAI_WHISPER_DIR", "small"))
    thr = float(opt("--threshold", THRESHOLD_S))
    thr_all = float(opt("--threshold-all", THRESHOLD_ALL_S))
    work, cut, vfile, audio = resolve(args[0], opt("--voices"), opt("--audio"))
    V = json.loads(vfile.read_text(encoding="utf-8"))
    a = decode16(audio)
    mask = voiced_mask(a)
    try:
        from faster_whisper import WhisperModel
    except ImportError:
        raise SystemExit("faster-whisper is not installed: pip install faster-whisper (MIT); caption sync not measured")
    model = WhisperModel(model_dir, device="cpu", compute_type="int8", cpu_threads=THREADS, num_workers=1)
    reports = []
    for i, ln in enumerate(V["lines"]):
        r = measure_line(i, ln, a, mask, model)
        reports.append(r)
        ce = r["chunk_onset_error"]
        print(f'{i:2d} {r["who"]:5s} matched {r["matched"]:>5s}  word p90 {r["word_error"].get("p90_abs_s", "-")}  '
              f'chunk onsets {ce.get("n", 0)} p90 {ce.get("p90_abs_s", "-")}  heard: {r["heard"][:60]}')
    anchors = [x for r in reports for x in r["anchors"]]
    out = {
        "tool": "templates/brahmand-kit/tools/caption_sync.py",
        "voices": vfile.name, "audio": audio.name, "timeline": "uncut (cuts.json present)" if cut else "voices.json",
        "asr": {"engine": "faster-whisper", "model": Path(model_dir).name, "language": "hi", "beam_size": 5, "temperature": 0.0,
                "compute_type": "int8", "cpu_threads": THREADS, "pad_s": PAD_S},
        "threshold_chunk_onset_p90_s": thr,
        "summary": {
            "words": sum(len(r["words"]) for r in reports),
            "words_matched": sum(sum("asr" in w for w in r["words"]) for r in reports),
            "word_error": summarize(reports, "words"),
            "chunk_onset_error": summarize(reports, "chunks"),
            "chunk_onset_error_anchored": stats([c["err"] for r in reports for c in r["chunks"] if c.get("anchored")]),
            "chunk_onset_error_whisper_only": stats([c["err"] for r in reports for c in r["chunks"] if "err" in c and not c["anchored"]]),
            "silence_onsets": len(anchors),
            "asr_raw_vs_silence_onsets": stats([x["asr_raw_err"] for x in anchors if "asr_raw_err" in x]),
            "estimate_vs_silence_onsets": stats([x["est_err"] for x in anchors if "est_err" in x]),
        },
        "lines": reports,
    }
    s = out["summary"]
    p90 = s["chunk_onset_error"].get("p90_abs_s", 0.0)
    p90a = s["chunk_onset_error_anchored"].get("p90_abs_s", 0.0)
    out["threshold_chunk_onset_p90_all_s"] = thr_all
    out["threshold_anchored_max_s"], out["threshold_line_p90_s"], out["min_matched_share"] = MAX_ANCHORED_S, LINE_P90_S, MIN_MATCHED
    share = s["words_matched"] / max(1, s["words"])
    s["matched_share"] = round(share, 3)
    recs = [dict(c, line=r["line"]) for r in reports for c in r["chunks"]]
    out["check"], out["check_reasons"] = gate(recs, lambda c: c["line"], share, s["chunk_onset_error_anchored"].get("n", 0), thr, thr_all)
    coverage_bad = share < MIN_MATCHED or s["chunk_onset_error_anchored"].get("n", 0) == 0
    pending = {}
    if "--apply" in args and coverage_bad:
        out["apply"] = {"refused": "coverage too low to trust the heard times; nothing written"}
    elif "--apply" in args:
        A, pending, errs, st = apply(V, reports, work, cut, vfile)
        # the same measure on the corrected file (no second Whisper pass: same audio, same heard words). The anchored
        # numbers are the independent ones: their reference is the true silence onset, not Whisper.
        after, after_a, after_chunks = [], [], []
        for ln, r in zip(A["lines"], reports):
            heard = [w.get("asr") for w in r["words"]]
            ons = {a["onset"] for a in r["anchors"]}
            k = 0
            for c in ln["chunks"]:
                rec = {"line": r["line"], "text": c["text"], "at": c["at"]}
                if heard[k] is not None:
                    e = round(c["at"] - heard[k], 3); after.append(e); rec["err"] = e
                    if any(abs(heard[k] - t) < 0.006 for t in ons):
                        after_a.append(e); rec["anchored"] = True
                after_chunks.append(rec)
                k += len(plain_text(c["text"]).split())
        sa, sall = stats(after_a), stats(after)
        ca, ca_why = gate(after_chunks, lambda c: c["line"], share, sa.get("n", 0), thr, thr_all)
        ok = not errs and ca == "PASS"
        out["apply"] = {"files": sorted(pending) if ok else [], "rechunk_check": "FAIL" if errs else "PASS", "rechunk_stats": st,
                        "problems": errs, "chunk_onset_error_after": sall, "chunk_onset_error_anchored_after": sa,
                        "chunks_after": after_chunks, "check_after": ca, "check_after_reasons": ca_why}
        if not ok:
            out["apply"]["refused"] = "rechunk or gate failed on the corrected times; nothing written"
            pending = {}
    for name in sorted(pending):
        (work / name).write_text(json.dumps(pending[name], ensure_ascii=False, indent=1), encoding="utf-8")
    (work / "caption-sync.json").write_text(json.dumps(out, ensure_ascii=False, indent=1, sort_keys=True) + "\n", encoding="utf-8")
    print(json.dumps({"file": str(work / "caption-sync.json"), "words": s["words"], "matched": s["words_matched"],
                      "word_error": s["word_error"], "chunk_onset_error": s["chunk_onset_error"],
                      "chunk_onset_error_anchored": s["chunk_onset_error_anchored"],
                      "asr_raw_vs_silence_onsets": s["asr_raw_vs_silence_onsets"], "estimate_vs_silence_onsets": s["estimate_vs_silence_onsets"],
                      "matched_share": s["matched_share"], "check": out["check"],
                      **({"apply": {k: v for k, v in out["apply"].items() if k != "chunks_after"}} if "apply" in out else {})},
                     ensure_ascii=False))
    fail = False
    if coverage_bad:
        print("FAIL coverage: " + "; ".join(r for r in out["check_reasons"] if "matched" in r or "independent" in r)); fail = True
    if "--check" in args and out["check"] == "FAIL":
        for r in out["check_reasons"]:
            print("FAIL", r)
        fail = True
    if "apply" in out and out["apply"].get("refused"):
        print("FAIL --apply:", out["apply"]["refused"]); fail = True
    if fail:
        sys.exit(1)


if __name__ == "__main__":
    main()
