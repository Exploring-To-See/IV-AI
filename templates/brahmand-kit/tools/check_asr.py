"""Listen-check: Whisper (faster-whisper "small", CPU, MIT) transcribes every voiced line and prints the
character error rate (CER) against the Devanagari the TTS was given. Audio is passed in memory (numpy),
because PyAV in the cloud container refuses file paths.

    python tools/check_asr.py <part.json> <work dir>       -> <work>/asr-check.json

Rule (BitSense learnings, ep01 production notes): re-voice or re-word any line above 15% CER, and
listen by ear to any line Whisper mishears in a way that changes the meaning. Whisper is not a human ear.
"""
import json, re, sys, unicodedata
import numpy as np
import soundfile as sf


def norm(s):
    s = unicodedata.normalize("NFC", s)
    s = re.sub(r"[\s\.,!?;:।\-–—'\"“”‘’()]", "", s)
    return s.replace("़", "")   # nukta: Whisper and Kokoro disagree on it often; not a listening error


def cer(ref, hyp):
    r, h = norm(ref), norm(hyp)
    d = list(range(len(h) + 1))
    for i in range(1, len(r) + 1):
        prev, d[0] = d[0], i
        for j in range(1, len(h) + 1):
            cur = min(d[j] + 1, d[j - 1] + 1, prev + (r[i - 1] != h[j - 1]))
            prev, d[j] = d[j], cur
    return d[len(h)] / max(1, len(r))


def main():
    P = json.load(open(sys.argv[1], encoding="utf-8"))
    work = sys.argv[2]
    from faster_whisper import WhisperModel
    m = WhisperModel("small", device="cpu", compute_type="int8")
    out = []
    for i, ln in enumerate(P["lines"]):
        a, sr = sf.read(f"{work}/line-{i:02d}.wav", dtype="float32")
        if a.ndim > 1: a = a.mean(1)
        n16 = int(len(a) * 16000 / sr)
        a16 = np.interp(np.linspace(0, len(a) - 1, n16), np.arange(len(a)), a).astype(np.float32)
        segs, _ = m.transcribe(a16, language="hi", beam_size=5, condition_on_previous_text=False)
        hyp = " ".join(s.text.strip() for s in segs)
        c = cer(ln["tts"], hyp)
        out.append({"line": i, "who": ln["who"], "cer": round(c, 3), "heard": hyp, "said": ln["tts"]})
        print(f"{i:2d} {ln['who']:6s} CER {c*100:5.1f}%  heard: {hyp}")
    json.dump(out, open(f"{work}/asr-check.json", "w"), ensure_ascii=False, indent=1)
    bad = [o for o in out if o["cer"] > 0.15]
    print(f"mean CER {np.mean([o['cer'] for o in out])*100:.1f}%  lines over 15%: {[o['line'] for o in bad]}")


if __name__ == "__main__":
    main()
