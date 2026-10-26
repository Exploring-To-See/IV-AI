"""Listen-check without ears: transcribe each line wav with a speech recogniser and compare it with the script.

A line that the recogniser gets mostly right is clear enough for a viewer; a line it mangles needs a rewrite,
a different voice or a slower speed. Prints the script text, the transcript and a character error rate (CER).

Run (from this demo folder):  python tools/check_asr.py [model]     model defaults to "small"
Needs: pip install faster-whisper soundfile scipy   (MIT; the "small" model downloads once, about 0.5 GB, CPU is fine)
"""
import json, sys, unicodedata
from math import gcd
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent


def norm(s):
    s = unicodedata.normalize("NFC", s)
    # drop punctuation and spaces; fold nukta forms so "हफ़्ते" and "हफ्ते" count as the same
    s = s.replace("़", "")
    return "".join(ch for ch in s if unicodedata.category(ch)[0] in "LM" or ch.isdigit())


def cer(ref, hyp):
    r, h = norm(ref), norm(hyp)
    d = list(range(len(h) + 1))
    for i in range(1, len(r) + 1):
        prev, d[0] = d[0], i
        for j in range(1, len(h) + 1):
            cur = d[j]
            d[j] = min(d[j] + 1, d[j - 1] + 1, prev + (r[i - 1] != h[j - 1]))
            prev = cur
    return d[len(h)] / max(1, len(r))


def main():
    from faster_whisper import WhisperModel
    global sf, resample_poly
    import soundfile as sf
    from scipy.signal import resample_poly

    model = WhisperModel(sys.argv[1] if len(sys.argv) > 1 else "small", device="cpu", compute_type="int8")
    spec = json.loads((HERE / "tools" / "script.json").read_text(encoding="utf-8"))
    rows = []
    for i, line in enumerate(spec["lines"], 1):
        wav = HERE / "audio" / "lines" / f"{i:02d}-{line['who']}.wav"
        a, sr = sf.read(str(wav), dtype="float32")
        a = resample_poly(a, 16000 // gcd(sr, 16000), sr // gcd(sr, 16000)).astype("float32")  # whisper wants 16 kHz
        segs, _ = model.transcribe(a, language="hi", beam_size=5)
        hyp = " ".join(s.text.strip() for s in segs)
        script = " ".join(line["tts"]) if isinstance(line["tts"], list) else line["tts"]
        e = cer(script, hyp)
        rows.append({"line": i, "who": line["who"], "script": script, "heard": hyp, "cer": round(e, 3)})
        print(f"{i:02d} {line['who']:5s} CER {e:.0%}\n   script: {script}\n   heard:  {hyp}")
    (HERE / "audio" / "asr-check.json").write_text(json.dumps(rows, ensure_ascii=False, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
