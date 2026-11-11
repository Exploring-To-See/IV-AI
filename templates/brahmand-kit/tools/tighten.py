"""Brahmand kit: tighten pauses in a part's voice track (cut rhythm). Free, local, deterministic: python3 + ffmpeg,
no network, no TTS call. The paid voice audio is never rewritten: tools/master.mjs applies the same cuts when it
builds work/voice-mix.wav from voice-mix-src.wav or the committed voice-mix.mp3.

    python templates/brahmand-kit/tools/tighten.py <part>              apply work/cuts.json to the timings
    python templates/brahmand-kit/tools/tighten.py <part> --check      exit 1 on any mismatch (see below)
    python templates/brahmand-kit/tools/tighten.py <part> --suggest 0.7  list pauses longer than 0.7 s (measured)

Cut spec, <part>/work/cuts.json (times on the ORIGINAL, uncut timeline, in seconds):
    {"cuts": [{"at": 2.2, "remove": 0.466667, "why": "dead air between two sentences of the hook"}]}
  - each cut removes [at, at + remove); both are snapped to whole samples of the source audio (48 kHz here)
  - pick "remove" as whole 30 fps frames (n / 30 s) so the lip-sync arrays lose whole frames exactly
  - explicit cuts only (no automatic max-pause rule): every cut is a reviewed edit with a reason;
    --suggest measures the pauses and proposes cuts that leave a breath, for a person to copy in

Silence test (refuses to write when any cut fails it):
  - no word start and no line start inside the cut (voices.json word and line times)
  - every 10 ms window of the source audio inside the cut has RMS below -60 dBFS, and no sample peaks above
    -50 dBFS (speech in these mixes runs about -10 to -30 dBFS per window; Sarvam joins sentences with
    digital silence, so a real pause reads -75 dBFS or lower)
  - every character's mouth letter inside the cut is "X" (rest)

Files:
  - first run copies work/voices.json and work/mouth.json to voices.uncut.json and mouth.uncut.json; every run
    derives from those, so re-running is idempotent. Rebuild captions on the uncut file
    (rechunk.py <part>/work/voices.uncut.json), then run this tool again.
  - voices.json: line start/end/dur, word at, chunk at/until and total move earlier; a time inside a cut lands on
    the cut point; voices.json gets a "cuts" record (source sha256, cuts, seconds removed)
  - mouth.json: the 30 fps frames inside each cut are dropped

--check fails on: voices.json or mouth.json not equal to uncut + cuts, a cut that is not silent, a source whose
sha256 differs from the one recorded when the cuts were applied (new voices: review the cuts again), or a total
in voices.json, the mouth frame count and work/voice-mix.wav (when present) more than one frame apart, or a
voice-mix.wav whose loudness.json does not record the same cuts.
"""
import hashlib, json, math, shutil, subprocess, sys
from pathlib import Path

RMS_MAX_DB = -60.0
PEAK_MAX_DB = -50.0
WIN_S = 0.010
BREATH_S = 0.18  # what --suggest leaves of a pause


def sha256(p):
    return hashlib.sha256(Path(p).read_bytes()).hexdigest()


def source_audio(work):
    for name in ("voice-mix-src.wav", "voice-mix.mp3"):
        if (work / name).exists():
            return work / name
    raise SystemExit(f"no voice-mix-src.wav or voice-mix.mp3 in {work}")


def probe_rate(src):
    out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "a:0", "-show_entries", "stream=sample_rate",
                          "-of", "default=nw=1:nk=1", str(src)], capture_output=True, text=True, check=True).stdout
    return int(out.strip())


def decode(src, sr):
    """the whole source as mono s16 samples at its own rate (as master.mjs reads it)"""
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(src), "-ac", "1", "-ar", str(sr), "-f", "s16le",
                          "-acodec", "pcm_s16le", "-"], capture_output=True, check=True).stdout
    import array
    a = array.array("h"); a.frombytes(raw)
    if sys.byteorder == "big":
        a.byteswap()
    return a


def db(x):
    return 20 * math.log10(x) if x > 0 else -999.0


def level(samples, a, b, sr):
    """max 10 ms window RMS and sample peak (dBFS) over samples [a, b)"""
    win = max(1, int(round(WIN_S * sr)))
    peak, worst = 0, 0.0
    for i in range(a, b, win):
        seg = samples[i:min(b, i + win)]
        if not seg:
            continue
        peak = max(peak, max(abs(v) for v in seg))
        worst = max(worst, math.sqrt(sum(v * v for v in seg) / len(seg)))
    return round(db(worst / 32768), 1), round(db(peak / 32768), 1)


def load_cuts(work, sr):
    p = work / "cuts.json"
    if not p.exists():
        return None, []
    spec = json.loads(p.read_text(encoding="utf-8"))
    raw = spec["cuts"] if isinstance(spec, dict) else spec
    cuts = []
    for c in raw:
        a, r = int(round(c["at"] * sr)), int(round(c["remove"] * sr))
        if r <= 0:
            raise SystemExit(f"cut at {c['at']}: remove must be > 0")
        cuts.append({"at": c["at"], "remove": c["remove"], "why": c.get("why", ""), "at_sample": a, "remove_samples": r})
    cuts.sort(key=lambda c: c["at_sample"])
    for x, y in zip(cuts, cuts[1:]):
        if x["at_sample"] + x["remove_samples"] > y["at_sample"]:
            raise SystemExit(f"cuts at {x['at']} and {y['at']} overlap")
    return p, cuts


def shifter(cuts, sr):
    def f(t):
        d = 0.0
        for c in cuts:
            a, r = c["at_sample"] / sr, c["remove_samples"] / sr
            if t >= a + r:
                d += r
            elif t > a:
                d += t - a
        return round(t - d, 3)
    return f


def derive(VU, MU, cuts, sr, src_sha):
    sh = shifter(cuts, sr)
    V = json.loads(json.dumps(VU))
    for ln in V["lines"]:
        ln["start"], ln["end"] = sh(ln["start"]), sh(ln["end"])
        ln["dur"] = round(ln["end"] - ln["start"], 3)
        for w in ln["words"]:
            w["at"] = sh(w["at"])
        for c in ln["chunks"]:
            c["at"], c["until"] = sh(c["at"]), sh(c["until"])
    removed = sum(c["remove_samples"] for c in cuts) / sr
    V["total"] = round(VU["total"] - removed, 3)
    V["cuts"] = {"tool": "templates/brahmand-kit/tools/tighten.py", "from": "voices.uncut.json + cuts.json",
                 "source_sha256": src_sha, "sample_rate": sr, "removed_s": round(removed, 6),
                 "cuts": [{k: c[k] for k in ("at", "remove", "at_sample", "remove_samples", "why")} for c in cuts]}
    fps = VU.get("fps", 30)
    M = {}
    for who, arr in MU.items():
        drop = set()
        for c in cuts:
            a, b = c["at_sample"] / sr, (c["at_sample"] + c["remove_samples"]) / sr
            drop.update(range(int(round(a * fps)), int(round(b * fps))))
        M[who] = [x for i, x in enumerate(arr) if i not in drop]
    return V, M


def silence_report(VU, MU, cuts, samples, sr):
    errs, rep = [], []
    fps = VU.get("fps", 30)
    for c in cuts:
        a, b = c["at_sample"], c["at_sample"] + c["remove_samples"]
        ta, tb = a / sr, b / sr
        rms, peak = level(samples, a, min(b, len(samples)), sr)
        inside = [w["w"] for ln in VU["lines"] for w in ln["words"] if ta <= w["at"] < tb]
        inside += [f"line start {ln['start']}" for ln in VU["lines"] if ta < ln["start"] < tb]
        mouths = sorted({x for arr in MU.values() for x in arr[int(round(ta * fps)):int(round(tb * fps))]})
        row = {"at": round(ta, 6), "remove": round(tb - ta, 6), "max_window_rms_dbfs": rms, "peak_dbfs": peak,
               "words_inside": inside, "mouth_letters": mouths}
        rep.append(row)
        if b > len(samples):
            errs.append(f"cut at {ta:.3f}: runs past the end of the audio")
        if rms >= RMS_MAX_DB or peak >= PEAK_MAX_DB:
            errs.append(f"cut at {ta:.3f}: not silent (window RMS {rms} dBFS, peak {peak} dBFS; limits {RMS_MAX_DB}, {PEAK_MAX_DB})")
        if inside:
            errs.append(f"cut at {ta:.3f}: speech inside per voices.json: {inside}")
        if mouths and mouths != ["X"]:
            errs.append(f"cut at {ta:.3f}: mouth not at rest inside the cut: {mouths}")
    return errs, rep


def suggest(VU, samples, sr, longest):
    """silent spans (every 10 ms window below the RMS limit) longer than `longest`, with a cut that keeps BREATH_S"""
    win = int(round(WIN_S * sr))
    quiet = []
    for i in range(0, len(samples) - win, win):
        seg = samples[i:i + win]
        quiet.append(db(math.sqrt(sum(v * v for v in seg) / win) / 32768) < -45.0)
    spans, s = [], None
    for k, q in enumerate(quiet + [False]):
        if q and s is None:
            s = k
        elif not q and s is not None:
            spans.append((s * WIN_S, k * WIN_S)); s = None
    out = []
    for a, b in spans:
        if b - a <= longest or b >= len(samples) / sr - 0.02:
            continue
        before = [w["w"] for ln in VU["lines"] for w in ln["words"] if w["at"] <= a]
        after = [w["w"] for ln in VU["lines"] for w in ln["words"] if w["at"] >= b - 0.1]
        keep = BREATH_S
        rem = math.floor((b - a - keep) * 30) / 30
        at = round(math.ceil((a + (b - a - rem) * 0.6) * 30) / 30, 6)  # keep 60 % of the breath after the word tail
        out.append({"silence_-45dB": [round(a, 2), round(b, 2)], "span_s": round(b - a, 2),
                    "between": [before[-1] if before else None, after[0] if after else None],
                    "proposed": {"at": at, "remove": round(rem, 6)}})
    return out


def wav_duration(p):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", str(p)],
                         capture_output=True, text=True, check=True).stdout
    return float(out.strip())


def dump_voices(V):
    return json.dumps(V, ensure_ascii=False, indent=1)


def dump_mouth(M):
    return json.dumps(M)


def main():
    if len(sys.argv) < 2:
        print(__doc__); sys.exit(2)
    part = Path(sys.argv[1]); work = part / "work"
    flags = sys.argv[2:]
    src = source_audio(work); sr = probe_rate(src); src_sha = sha256(src)
    vu_p, mu_p = work / "voices.uncut.json", work / "mouth.uncut.json"
    v_p, m_p = work / "voices.json", work / "mouth.json"

    if "--suggest" in flags:
        longest = float(flags[flags.index("--suggest") + 1]) if len(flags) > flags.index("--suggest") + 1 else 0.7
        VU = json.loads((vu_p if vu_p.exists() else v_p).read_text(encoding="utf-8"))
        print(json.dumps({"source": src.name, "longer_than_s": longest,
                          "pauses": suggest(VU, decode(src, sr), sr, longest)}, ensure_ascii=False, indent=1))
        return

    cuts_p, cuts = load_cuts(work, sr)
    if "--check" in flags:
        errs = []
        if cuts_p is None:
            if vu_p.exists() or mu_p.exists():
                errs.append("uncut files exist but work/cuts.json is missing")
            print(json.dumps({"part": str(part), "cuts": 0, "result": "FAIL" if errs else "PASS (no cuts)"}))
            for e in errs:
                print("FAIL", e)
            sys.exit(1 if errs else 0)
        if not (vu_p.exists() and mu_p.exists()):
            print("FAIL cuts.json exists but the uncut files do not: run tighten.py <part>"); sys.exit(1)
        VU, MU = json.loads(vu_p.read_text(encoding="utf-8")), json.loads(mu_p.read_text(encoding="utf-8"))
        V, M = json.loads(v_p.read_text(encoding="utf-8")), json.loads(m_p.read_text(encoding="utf-8"))
        rec = (V.get("cuts") or {}).get("source_sha256")
        if rec and rec != src_sha:
            errs.append(f"source audio changed since the cuts were applied ({src.name} sha256 {src_sha[:12]} != {rec[:12]}): review cuts.json")
        se, rep = silence_report(VU, MU, cuts, decode(src, sr), sr)
        errs += se
        V2, M2 = derive(VU, MU, cuts, sr, rec or src_sha)
        if dump_voices(V2) != dump_voices(V):
            errs.append("voices.json differs from voices.uncut.json + cuts.json: run tighten.py <part>")
        if M2 != M:
            errs.append("mouth.json differs from mouth.uncut.json + cuts.json: run tighten.py <part>")
        fps = V.get("fps", 30)
        durs = {"voices_total": V["total"], "mouth_frames_s": round(max(len(a) for a in M.values()) / fps, 3)}
        wav = work / "voice-mix.wav"
        if wav.exists():
            durs["voice_mix_wav"] = round(wav_duration(wav), 3)
            lj = work / "loudness.json"
            lc = json.loads(lj.read_text(encoding="utf-8")).get("cuts") if lj.exists() else None
            if not lc or lc.get("sha256") != sha256(cuts_p):
                errs.append("voice-mix.wav was not mastered with this cuts.json: run master.mjs <part>")
        else:
            durs["voice_mix_wav"] = "not built (master.mjs builds it)"
        nums = [x for x in durs.values() if isinstance(x, float)]
        if max(nums) - min(nums) > 1 / fps + 1e-6:
            errs.append(f"durations disagree by more than one frame: {durs}")
        for e in errs:
            print("FAIL", e)
        print(json.dumps({"part": str(part), "cuts": rep, "durations": durs, "result": "FAIL" if errs else "PASS"},
                         ensure_ascii=False))
        sys.exit(1 if errs else 0)

    if cuts_p is None:
        raise SystemExit(f"no {work / 'cuts.json'}: nothing to tighten")
    if not vu_p.exists():
        VJ = json.loads(v_p.read_text(encoding="utf-8"))
        if "cuts" in VJ:
            raise SystemExit("voices.json is already tightened but voices.uncut.json is missing: restore it from git")
        shutil.copyfile(v_p, vu_p); print("kept the original timings in", vu_p.name)
    if not mu_p.exists():
        shutil.copyfile(m_p, mu_p); print("kept the original mouth frames in", mu_p.name)
    VU, MU = json.loads(vu_p.read_text(encoding="utf-8")), json.loads(mu_p.read_text(encoding="utf-8"))
    errs, rep = silence_report(VU, MU, cuts, decode(src, sr), sr)
    print(json.dumps({"source": src.name, "source_sha256": src_sha, "sample_rate": sr, "cuts": rep}, ensure_ascii=False, indent=1))
    if errs:
        for e in errs:
            print("REFUSED", e)
        sys.exit(1)
    V, M = derive(VU, MU, cuts, sr, src_sha)
    v_p.write_text(dump_voices(V), encoding="utf-8")
    m_p.write_text(dump_mouth(M), encoding="utf-8")
    print(json.dumps({"total_uncut": VU["total"], "total": V["total"], "removed_s": V["cuts"]["removed_s"],
                      "mouth_frames": {k: len(v) for k, v in M.items()}}))
    print("wrote", v_p, "and", m_p, "; now run: node templates/brahmand-kit/tools/master.mjs", part)


if __name__ == "__main__":
    main()
