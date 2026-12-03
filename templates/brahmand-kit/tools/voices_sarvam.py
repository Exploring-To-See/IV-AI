"""IV-AI Brahmand: voices, mouth timelines and caption timing for one part, spoken by Sarvam Bulbul v4 Flash.

Ishan, 27 Oct 2026: Ishu = Sarvam `kabir_hi_conversational`, IV-AI = Sarvam `anand_hi_documentary` (voice-test/README.md).
Run from the repo root (PowerShell):
    python templates/brahmand-kit/tools/voices_sarvam.py productions/brahmand/scripts/ep01-parts/voice/part1.short.json productions/brahmand/parts/ep01-part1/work

Reads  a voice script: {"gap_seconds", "lead_in_seconds", "tail_seconds", "lines": [{"who": "ishu"|"ivai", "tts": [Devanagari...],
       "caption": [Roman with *key* words...], "hold_after": s}]}
Writes <work>/voices.json     per line: start, end, caption chunks, word times; total length; cost and timings
       <work>/voice-<who>.wav each character on the full timeline (mono, 48 kHz)
       <work>/voice-mix.wav   both, dual-mono stereo at -14 LUFS (then run tools/master.mjs)
       <work>/line-NN.wav     every line alone, for the listen-check
       <work>/mouth.json      one Rhubarb-style letter (X, A-H) per 30 fps frame for each character
Reads SARVAM_API_KEY from the environment or the repo's .env; never prints it. Lines are cached by (voice, pace, text),
so re-running after a script edit only pays for the changed lines. Cost: about Rs 1 per 1,000 characters.
"""
import base64, hashlib, io, json, os, subprocess, sys, time
from pathlib import Path

import numpy as np
import requests
import soundfile as sf

sys.path.insert(0, str(Path(__file__).resolve().parent))
from voices import word_times, letters, FPS, SR  # noqa: E402  (shared mouth and word timing logic)
from captions import build_chunks  # noqa: E402  (shared caption chunking)

ROOT = Path(__file__).resolve().parents[3]
CAST = {
    "ishu": {"speaker": "kabir_hi_conversational", "pace": 1.05},
    "ivai": {"speaker": "anand_hi_documentary", "pace": 0.95, "fx": "highpass=f=110,equalizer=f=3000:t=q:w=1.2:g=1.5"},
}
MODEL = "bulbul:v4-flash"


def key():
    k = os.environ.get("SARVAM_API_KEY")
    env = ROOT / ".env"
    if not k and env.exists():
        for line in env.read_text().splitlines():
            if line.startswith("SARVAM_API_KEY="):
                k = line.split("=", 1)[1].strip()
    if not k:
        raise SystemExit("SARVAM_API_KEY is not set: add it to .env or the environment.")
    return k


def ff(*a):
    r = subprocess.run(["ffmpeg", "-y", "-v", "error", *a], capture_output=True, text=True)
    if r.returncode:
        raise SystemExit("ffmpeg failed: " + r.stderr)


def speak(text, who, cache, api_key):
    v = CAST[who]
    h = hashlib.sha1(f'{MODEL}|{v["speaker"]}|{v["pace"]}|{v.get("fx", "")}|{text}'.encode()).hexdigest()[:16]
    cp = cache / f"{h}.wav"
    if cp.exists():
        return cp, 0
    r = requests.post("https://api.sarvam.ai/text-to-speech", timeout=120,
                      headers={"api-subscription-key": api_key, "Content-Type": "application/json"},
                      json={"text": text, "language_code": "hi-IN", "model": MODEL, "speaker": v["speaker"], "pace": v["pace"], "speech_sample_rate": 48000})
    if r.status_code != 200:
        raise SystemExit(f"Sarvam {who}: HTTP {r.status_code} {r.text[:300]}")
    raw = cache / f"{h}-raw.wav"
    raw.write_bytes(base64.b64decode(r.json()["audios"][0]))
    ff("-i", str(raw), "-af", (v.get("fx", "") + "," if v.get("fx") else "") + "aresample=48000", "-ac", "1", str(cp))
    raw.unlink()
    return cp, len(text)


def main():
    spath, work = Path(sys.argv[1]), Path(sys.argv[2])
    work.mkdir(parents=True, exist_ok=True)
    cache = work / "cache"; cache.mkdir(exist_ok=True)
    S = json.loads(spath.read_text(encoding="utf-8"))
    gap, lead, tail = S.get("gap_seconds", 0.3), S.get("lead_in_seconds", 0.0), S.get("tail_seconds", 1.0)
    api_key = key()
    t0 = time.time(); chars = 0; raw = []
    for i, ln in enumerate(S["lines"]):
        text = " ".join(ln["tts"]) if isinstance(ln["tts"], list) else ln["tts"]
        cp, c = speak(text, ln["who"], cache, api_key); chars += c
        b, sr = sf.read(cp, dtype="float32")
        if b.ndim > 1: b = b[:, 0]
        env = np.abs(b) > 0.004   # trim the engine's own lead and tail silence: the gaps are ours
        if env.any():
            s0 = max(0, int(np.argmax(env)) - int(0.03 * SR)); s1 = min(len(b), len(b) - int(np.argmax(env[::-1])) + int(0.06 * SR))
            b = b[s0:s1]
        raw.append(b)
        sf.write(work / f"line-{i:02d}.wav", b, SR)
    t_speak = time.time() - t0
    t = lead; placed = []
    for ln, b in zip(S["lines"], raw):
        d = len(b) / SR
        placed.append({"who": ln["who"], "start": round(t, 3), "end": round(t + d, 3), "dur": round(d, 3), "tts": ln["tts"], "caption": ln["caption"]})
        t += d + gap + ln.get("hold_after", 0.0)
    total = round(placed[-1]["end"] + tail, 3)
    n = int(total * SR) + 1
    tracks = {k: np.zeros(n, dtype=np.float32) for k in CAST}
    for ln, b, pl in zip(S["lines"], raw, placed):
        s = int(pl["start"] * SR); tracks[ln["who"]][s:s + len(b)] += b
        words = " ".join(ln["caption"] if isinstance(ln["caption"], list) else [ln["caption"]]).split()
        wt, last = word_times(words, b, SR)
        pl["chunks"] = build_chunks(words, wt, pl["start"], last)  # balanced *spans*, no chunk under 0.33 s (captions.py)
        pl["words"] = [{"w": w, "at": round(pl["start"] + x, 3)} for w, x in zip(words, wt)]
    for who, a in tracks.items():
        sf.write(work / f"voice-{who}.wav", a, SR)
    json.dump({who: letters(a, SR) for who, a in tracks.items()}, open(work / "mouth.json", "w"))
    mix = work / "voice-mix-raw.wav"
    sf.write(mix, sum(tracks.values()), SR)
    # two-pass loudnorm to -14 LUFS on DUAL-MONO STEREO (a mono master on both channels reads +3 LU); TP -2.0 leaves
    # room for AAC overshoot. tools/master.mjs re-masters this file and proves it on an AAC test encode.
    up = "pan=stereo|c0=c0|c1=c0"
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(mix), "-af", f"{up},loudnorm=I=-14:TP=-2.0:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True)
    m = json.loads(r.stderr[r.stderr.rindex("{"):])
    ff("-i", str(mix), "-af", f"{up},loudnorm=I=-14:TP=-2.0:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true", "-ar", "48000", str(work / "voice-mix.wav"))
    mix.unlink()
    out = {"fps": FPS, "total": total, "lines": placed, "engine": MODEL, "cast": CAST,
           "stage": {"speak_s": round(t_speak, 1), "characters_sent": chars, "approx_cost_inr": round(chars / 1000, 2)}}
    (work / "voices.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps({"total_s": total, "lines": len(placed), **out["stage"]}))
    caption_sync(work)


def caption_sync(work):
    """Optional, free, local: measure the caption timing against the speech (tools/caption_sync.py, faster-whisper).
    Never fails voicing: skipped when faster-whisper is not installed or IVAI_CAPTION_SYNC=0; any error is printed only."""
    if os.environ.get("IVAI_CAPTION_SYNC", "1") == "0":
        return
    try:
        import importlib.util
        if importlib.util.find_spec("faster_whisper") is None:
            print("caption sync skipped: faster-whisper not installed (pip install faster-whisper)"); return
        # measure exactly what was just voiced: the fresh voices.json and voice-mix.wav, never an older committed
        # voice-mix.mp3 or voices.uncut.json. UTF-8 both ways: a piped stdout on Windows is cp1252 otherwise.
        r = subprocess.run([sys.executable, str(Path(__file__).resolve().parent / "caption_sync.py"), str(work),
                            "--voices", str(Path(work) / "voices.json"), "--audio", str(Path(work) / "voice-mix.wav")],
                           capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=1800,
                           env={**os.environ, "PYTHONIOENCODING": "utf-8"})
        lines = r.stdout.strip().splitlines()
        if r.returncode == 0:
            print((lines or ["caption sync: no output"])[-1])
        elif lines and lines[-1].startswith("FAIL"):
            print("caption sync measured, " + lines[-1] + " (see work/caption-sync.json; voicing is fine)")
        else:
            print("caption sync did not run: " + (r.stderr.strip().splitlines() or ["unknown error"])[-1])
    except Exception as e:  # noqa: BLE001  (voicing must never fail because of the sync measure)
        print(f"caption sync did not run: {e}")


if __name__ == "__main__":
    main()
