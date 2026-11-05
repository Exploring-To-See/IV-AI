"""IV-AI Brahmand: build voices.json, mouth.json and voice-mix.wav for one part from mixed sources.

Voice pick (5 Nov 2026, combination A of voice-test/round3): Ishu = ElevenLabs v4 Sunny Sahil through HeyGen (one take per part,
split into lines), IV-AI = Sarvam `ashok_hi_character` + robot_voice.sh `clean0`.
Run from the repo root (PowerShell):
    python templates/brahmand-kit/tools/voices_build.py <script.json> <work> [--cast cast.json]

Line sources, in order:
  1. <work>/src/line-NN.wav if it exists (a ready take, e.g. HeyGen speech split by its word timestamps)
  2. otherwise Sarvam, using CAST[who] (speaker, pace)
Then CAST[who]["robot"] (a robot_voice.sh preset) and "tempo", if set, are applied. Sarvam's pace barely changes
ashok_hi_character (1.0 to 1.15 saved 3%), so IV-AI is sped up in the robot chain instead (tempo 1.12, pitch unchanged). Lead and tail silence is trimmed; the gaps are ours.
Writes the same files as voices_sarvam.py (voices.json, voice-<who>.wav, voice-mix.wav at -14 LUFS, line-NN.wav, mouth.json).
"""
import json, subprocess, sys, time
from pathlib import Path

import numpy as np
import soundfile as sf

sys.path.insert(0, str(Path(__file__).resolve().parent))
import voices_sarvam as vs  # noqa: E402
from voices import word_times, chunk_words, letters, FPS, SR  # noqa: E402

TOOLS = Path(__file__).resolve().parent
CAST = {
    "ishu": {"source": "heygen", "voice": "Sunny Sahil (ElevenLabs eleven_v4 via HeyGen) 84c48528a3ee436c9dcf2c968584d97c"},
    "ivai": {"source": "sarvam", "speaker": "ashok_hi_character", "pace": 1.0, "robot": "clean0", "tempo": 1.12},
}


def trim(b):
    env = np.abs(b) > 0.004
    if env.any():
        s0 = max(0, int(np.argmax(env)) - int(0.03 * SR)); s1 = min(len(b), len(b) - int(np.argmax(env[::-1])) + int(0.06 * SR))
        b = b[s0:s1]
    return b


def main():
    spath, work = Path(sys.argv[1]), Path(sys.argv[2])
    cast = dict(CAST)
    if "--cast" in sys.argv:
        cast.update(json.loads(Path(sys.argv[sys.argv.index("--cast") + 1]).read_text()))
    work.mkdir(parents=True, exist_ok=True)
    cache = work / "cache"; cache.mkdir(exist_ok=True)
    src = work / "src"
    S = json.loads(spath.read_text(encoding="utf-8"))
    gap, lead, tail = S.get("gap_seconds", 0.3), S.get("lead_in_seconds", 0.0), S.get("tail_seconds", 1.0)
    vs.CAST = {k: {"speaker": v.get("speaker", ""), "pace": v.get("pace", 1.0)} for k, v in cast.items()}
    api_key = None
    t0 = time.time(); chars = 0; raw = []
    for i, ln in enumerate(S["lines"]):
        who = ln["who"]; given = src / f"line-{i:02d}.wav"
        if given.exists():
            p = given
        else:
            api_key = api_key or vs.key()
            text = " ".join(ln["tts"]) if isinstance(ln["tts"], list) else ln["tts"]
            p, c = vs.speak(text, who, cache, api_key); chars += c
        if cast[who].get("robot"):
            tempo = str(cast[who].get("tempo", 1.0))
            out = cache / f"{p.stem}-{cast[who]['robot']}-t{tempo}.wav"
            if not out.exists() or out.stat().st_mtime < p.stat().st_mtime:
                subprocess.run(["bash", str(TOOLS / "robot_voice.sh"), str(p), str(out), cast[who]["robot"], tempo], check=True)
            p = out
        b, sr = sf.read(p, dtype="float32")
        if b.ndim > 1: b = b[:, 0]
        if sr != SR:
            raise SystemExit(f"{p}: {sr} Hz, expected {SR}")
        b = trim(b)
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
    tracks = {k: np.zeros(n, dtype=np.float32) for k in cast}
    # level-match the characters before mixing (each line to the same RMS), so the robot and the human sit together
    for ln, b, pl in zip(S["lines"], raw, placed):
        rms = float(np.sqrt(np.mean(b ** 2))) or 1.0
        b = b * (0.1 / rms)
        s = int(pl["start"] * SR); tracks[ln["who"]][s:s + len(b)] += b
        words = " ".join(ln["caption"] if isinstance(ln["caption"], list) else [ln["caption"]]).split()
        wt, last = word_times(words, b, SR)
        cs, k = [], 0
        for ch in chunk_words(words):
            cs.append({"text": " ".join(ch), "at": round(pl["start"] + wt[k], 3)}); k += len(ch)
        for j, c in enumerate(cs):
            c["until"] = cs[j + 1]["at"] if j + 1 < len(cs) else round(pl["start"] + last + 0.25, 3)
        pl["chunks"] = cs
        pl["words"] = [{"w": w, "at": round(pl["start"] + x, 3)} for w, x in zip(words, wt)]
    peak = max(float(np.abs(a).max()) for a in tracks.values()) or 1.0
    for who, a in tracks.items():
        sf.write(work / f"voice-{who}.wav", a / peak * 0.9, SR)
    json.dump({who: letters(a, SR) for who, a in tracks.items()}, open(work / "mouth.json", "w"))
    mix = work / "voice-mix-raw.wav"
    sf.write(mix, sum(tracks.values()) / peak * 0.9, SR)
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", str(mix), "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True)
    m = json.loads(r.stderr[r.stderr.rindex("{"):])
    vs.ff("-i", str(mix), "-af", f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}:measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true", "-ar", "48000", str(work / "voice-mix.wav"))
    mix.unlink()
    out = {"fps": FPS, "total": total, "lines": placed, "cast": cast,
           "stage": {"speak_s": round(t_speak, 1), "sarvam_characters_sent": chars, "approx_sarvam_cost_inr": round(chars * 2 / 1000, 2)}}
    (work / "voices.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print(json.dumps({"total_s": total, "lines": len(placed), **out["stage"]}))


if __name__ == "__main__":
    main()
