"""Brahmand kit: voices, mouth timelines and caption timing for one part, from part.json.

Run by tools/make_part.mjs (inside the Kokoro venv), or by hand:
    python tools/voices.py <part.json> <work dir> [--only 3,7]

Reads  part.json -> "lines": [{"who": "tara"|"pathik", "tts": "<Devanagari>", "caption": "<Roman, *key* word>", "pause_after": s}]
Writes <work>/voices.json      per line: start, end, caption chunks and word times; total length; stage timings
       <work>/voice-tara.wav   Tara's lines on the full timeline (mono, 48 kHz)
       <work>/voice-pathik.wav Pathik's lines on the full timeline (mono, 48 kHz, light "probe" band EQ)
       <work>/line-NN.wav      every line alone (48 kHz), for the listen-check
       <work>/mouth.json       one Rhubarb-style letter (X, A-H) per 30 fps frame for each character

Voices from the cast sheets (productions/brahmand/brand/cast/*/CHARACTER.md):
    Tara   = Kokoro hf_alpha, speed 1.05
    Pathik = Kokoro hm_omega, speed 0.92, then a gentle 140 Hz high-pass + 3 kHz presence (sells "probe radio", keeps clarity)
Kokoro-82M is Apache-2.0, runs locally on CPU, free; stock voices, nobody's voice is cloned.
Lines are cached by (voice, speed, text): re-running after a script edit only re-speaks the changed lines.
"""
import hashlib, json, os, subprocess, sys, time
import numpy as np
import soundfile as sf

FPS = 30
SR = 48000
GAP = 0.35          # default silence after a line (s): turn change and breath
LEAD = 0.45         # first line starts here (s)
TAIL = 2.4          # after the last line: end card
CAST = {
    "tara": {"voice": "hf_alpha", "speed": 1.05, "fx": "aresample=48000"},
    "pathik": {"voice": "hm_omega", "speed": 0.92, "fx": "highpass=f=140,equalizer=f=3000:t=q:w=1.2:g=2.5,aresample=48000"},
}


def ff(*a):
    r = subprocess.run(["ffmpeg", "-y", "-v", "error", *a], capture_output=True, text=True)
    if r.returncode:
        raise SystemExit("ffmpeg failed: " + r.stderr)


def voiced_curve(a, sr):
    """Cumulative voiced time (s) at every 10 ms hop, so caption words follow the speech and skip the pauses."""
    hop = sr // 100
    n = len(a) // hop
    rms = np.array([np.sqrt((a[i * hop:(i + 1) * hop] ** 2).mean()) for i in range(n)]) if n else np.zeros(1)
    thr = max(rms.max() * 0.06, 1e-4)
    mask = (rms > thr).astype(float)
    for i in range(1, len(mask) - 1):   # close tiny gaps (stops inside a word)
        if mask[i] == 0 and mask[i - 1] == 1 and mask[i + 1] == 1:
            mask[i] = 1
    return np.cumsum(mask) * 0.01, mask


def word_times(words, line_audio, sr):
    """Start of every caption word inside the line, by running letter count over the voiced time."""
    cum, mask = voiced_curve(line_audio, sr)
    total = cum[-1] if len(cum) else 0
    if total <= 0:
        return [0.0] * len(words), len(line_audio) / sr
    first = float(np.argmax(mask > 0)) * 0.01
    last = float(len(mask) - np.argmax(mask[::-1] > 0)) * 0.01
    w = np.array([max(2, len(x.replace("*", "").strip(".,!?;:।'\""))) + 1 for x in words], dtype=float)
    frac = np.concatenate([[0], np.cumsum(w)[:-1]]) / w.sum()
    out = []
    for f in frac:
        i = int(np.searchsorted(cum, f * total))
        out.append(min(i * 0.01, last))
    out[0] = first
    return out, last


def chunk_words(words, max_chars=24, max_words=5):
    """Caption chunks: at most max_words / max_chars, break after punctuation first, never a one-word orphan."""
    chunks, cur = [], []
    for w in words:
        cur.append(w)
        plain = " ".join(cur).replace("*", "")
        end_punct = w.rstrip("*").endswith((".", "!", "?", ",", "।", ":"))
        if end_punct or len(cur) >= max_words or len(plain) >= max_chars:
            chunks.append(cur)
            cur = []
    if cur:
        chunks.append(cur)
    lim = max_chars + 8
    n = lambda ws: len(" ".join(ws).replace("*", ""))
    i = 0
    while i < len(chunks):
        if len(chunks[i]) == 1 and len(chunks) > 1:
            if i > 0 and n(chunks[i - 1] + chunks[i]) <= lim:
                chunks[i - 1] += chunks.pop(i); continue
            if i + 1 < len(chunks) and n(chunks[i] + chunks[i + 1]) <= lim:
                chunks[i + 1] = chunks[i] + chunks[i + 1]; chunks.pop(i); continue
            if i > 0 and len(chunks[i - 1]) >= 3:
                chunks[i] = [chunks[i - 1].pop()] + chunks[i]
        i += 1
    return chunks


def letters(a, sr):
    """Mouth letter per 30 fps frame: X closed, A-H by loudness and spectral centroid (amplitude, not phonemes)."""
    hop = sr // FPS
    n = len(a) // hop + 1
    rms, cen = [], []
    for i in range(n):
        w = a[i * hop:(i + 1) * hop + hop // 2]
        if len(w) < 64:
            rms.append(0.0); cen.append(0.0); continue
        rms.append(float(np.sqrt((w ** 2).mean())))
        sp = np.abs(np.fft.rfft(w * np.hanning(len(w)))); f2 = np.fft.rfftfreq(len(w), 1 / sr)
        cen.append(float((sp * f2).sum() / (sp.sum() + 1e-9)))
    rms = np.array(rms)
    # normalise per line-ish: a running peak over 1.5 s so quiet lines still open the mouth
    peak = np.array([rms[max(0, i - 45):i + 45].max() for i in range(len(rms))])
    peak = np.maximum(peak, rms.max() * 0.35) if rms.max() > 0 else np.ones_like(rms)
    out = []
    for r, c, p in zip(rms, cen, peak):
        k = r / p
        if k < 0.10: L = "X"
        elif k < 0.26: L = "A" if c < 900 else ("G" if c > 3200 else "B")
        elif k < 0.52: L = "B" if c > 2600 else ("E" if c < 1000 else ("H" if c < 1500 else "C"))
        else: L = "C" if c > 2200 else ("F" if c < 800 else "D")
        out.append(L)
    i = 1
    while i < len(out):   # hold every shape at least 2 frames
        if out[i] != out[i - 1] and i + 1 < len(out) and out[i + 1] != out[i]:
            out[i] = out[i - 1]
        i += 1
    return out


def main():
    ppath, work = sys.argv[1], sys.argv[2]
    os.makedirs(work, exist_ok=True)
    cache = os.path.join(work, "cache"); os.makedirs(cache, exist_ok=True)
    P = json.load(open(ppath, encoding="utf-8"))
    lines = P["lines"]
    stage = {}
    pipe = None
    raw = []
    t_load = t_speak = 0.0
    spoken_chars = 0
    for i, ln in enumerate(lines):
        v = CAST[ln["who"]]
        key = hashlib.sha1(f'{v["voice"]}|{v["speed"]}|{v["fx"]}|{ln["tts"]}'.encode()).hexdigest()[:16]
        cp = os.path.join(cache, f"{key}.wav")
        if not os.path.exists(cp):
            if pipe is None:
                t0 = time.time()
                from kokoro import KPipeline
                pipe = KPipeline(lang_code="h", repo_id="hexgrad/Kokoro-82M")
                t_load += time.time() - t0
            t1 = time.time()
            a = np.concatenate([c.numpy() for _, _, c in pipe(ln["tts"], voice=v["voice"], speed=v["speed"])])
            p = os.path.join(cache, f"{key}-raw.wav")
            sf.write(p, a, 24000)
            ff("-i", p, "-af", v["fx"], "-ac", "1", cp)
            os.remove(p)
            t_speak += time.time() - t1
            spoken_chars += len(ln["tts"])
        b, sr = sf.read(cp, dtype="float32")
        if b.ndim > 1: b = b[:, 0]
        # trim Kokoro's leading/trailing near-silence so gaps are ours
        env = np.abs(b) > 0.004
        if env.any():
            s0 = max(0, int(np.argmax(env)) - int(0.03 * SR)); s1 = min(len(b), len(b) - int(np.argmax(env[::-1])) + int(0.06 * SR))
            b = b[s0:s1]
        raw.append(b)
        sf.write(os.path.join(work, f"line-{i:02d}.wav"), b, SR)
    stage["kokoro_load_s"] = round(t_load, 2)
    stage["kokoro_speak_s"] = round(t_speak, 2)
    stage["kokoro_chars_spoken"] = spoken_chars

    t2 = time.time()
    t = LEAD
    placed = []
    for ln, b in zip(lines, raw):
        d = len(b) / SR
        placed.append({"start": round(t, 3), "end": round(t + d, 3), "dur": round(d, 3)})
        t += d + ln.get("pause_after", GAP)
    total = round(placed[-1]["end"] + TAIL, 3)
    n = int(total * SR) + 1
    tracks = {k: np.zeros(n, dtype=np.float32) for k in CAST}
    for ln, b, pl in zip(lines, raw, placed):
        s = int(pl["start"] * SR)
        tracks[ln["who"]][s:s + len(b)] += b
        words = ln["caption"].split()
        wt, last = word_times(words, b, SR)
        chunks = chunk_words(words)
        cs, k = [], 0
        for ch in chunks:
            cs.append({"text": " ".join(ch), "at": round(pl["start"] + wt[k], 3)})
            k += len(ch)
        for j, c in enumerate(cs):
            c["until"] = cs[j + 1]["at"] if j + 1 < len(cs) else round(pl["start"] + last + 0.25, 3)
        pl["chunks"] = cs
        pl["words"] = [{"w": w, "at": round(pl["start"] + x, 3)} for w, x in zip(words, wt)]
    for who, a in tracks.items():
        sf.write(os.path.join(work, f"voice-{who}.wav"), a, SR)
    mouth = {who: letters(a, SR) for who, a in tracks.items()}
    json.dump(mouth, open(os.path.join(work, "mouth.json"), "w"))
    stage["mouth_and_captions_s"] = round(time.time() - t2, 2)
    speech = round(sum(p["dur"] for p in placed), 2)
    out = {"total": total, "speech_s": speech, "lines": placed, "stage": stage}
    json.dump(out, open(os.path.join(work, "voices.json"), "w"), ensure_ascii=False, indent=1)
    print(json.dumps({"total": total, "speech_s": speech, "stage": stage}, ensure_ascii=False))
    for i, (ln, p) in enumerate(zip(lines, placed)):
        print(f"{i:2d} {ln['who']:6s} {p['start']:7.2f} {p['dur']:5.2f}s  {ln['caption'][:60]}")


if __name__ == "__main__":
    main()
