"""Aaj ka Zila: voices, mouth timelines and caption timing, from one zila.json.

Run by tools/make_short.mjs (in the Kokoro venv), or by hand:
    python tools/voices.py example/zila.json renders/channapatna/work

Reads  zila.json  -> "lines": [{"who": "ishu"|"ivai", "tts": "<Devanagari>", "caption": "<Roman, *key* word>", ...}]
Writes <work>/voices.json     per line: start, end, caption chunks with times; total length; stage timings
       <work>/voice-ishu.wav  Ishu's lines placed on the full timeline (mono, 48 kHz, after his pitch shift)
       <work>/voice-ivai.wav  IV-AI's lines placed on the full timeline (mono, 48 kHz, after the chorus)
       <work>/mouth.json      one Rhubarb-style letter per 30 fps frame for each character (loudness and brightness, not phonemes)

Voices (ivai-cast/cast/*/CHARACTER.md): Ishu = Kokoro hm_psi 1.04, +2 semitones; IV-AI = Kokoro hf_beta 1.0, light chorus.
Kokoro is Apache-2.0, local, free. No cloning of any real person.
"""
import json, os, subprocess, sys, time
import numpy as np
import soundfile as sf

FPS = 30
SR = 48000
GAP = 0.22          # silence between lines (s)
LEAD = 0.30         # first line starts here (s)
TAIL = 1.7          # time after the last line for the end card to breathe (s)
VOICES = {
    "ishu": {"voice": "hm_psi", "speed": 1.04, "fx": "asetrate=24000*1.122462,aresample=24000,atempo=0.890899"},
    "ivai": {"voice": "hf_beta", "speed": 1.0, "fx": "chorus=0.7:0.85:28:0.22:0.25:1.3"},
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
    # close tiny gaps (stops and breaths inside a word)
    for i in range(1, len(mask) - 1):
        if mask[i] == 0 and mask[i - 1] == 1 and mask[i + 1] == 1:
            mask[i] = 1
    return np.cumsum(mask) * 0.01, mask


def word_times(words, line_audio, sr):
    """Start time of every caption word inside the line, by letters spoken so far (running letter count)."""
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
        target = f * total
        i = int(np.searchsorted(cum, target))
        out.append(min(i * 0.01, last))
    out[0] = first
    return out, last


def chunk_words(words, max_chars=22, max_words=4):
    """Split the caption into chunks of at most max_words / max_chars, breaking after punctuation first."""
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
    # never leave a one-word orphan ("hai?" alone for 0.2 s): fold it into the chunk before, else the chunk after
    lim = max_chars + 8
    def n(ws): return len(" ".join(ws).replace("*", ""))
    i = 0
    while i < len(chunks):
        if len(chunks[i]) == 1 and len(chunks) > 1:
            if i > 0 and n(chunks[i - 1] + chunks[i]) <= lim:
                chunks[i - 1] += chunks.pop(i); continue
            if i + 1 < len(chunks) and n(chunks[i] + chunks[i + 1]) <= lim:
                chunks[i + 1] = chunks[i] + chunks[i + 1]; chunks.pop(i); continue
            if i > 0 and len(chunks[i - 1]) >= 3:   # too long to merge: hand the orphan the previous chunk's last word
                chunks[i] = [chunks[i - 1].pop()] + chunks[i]
        i += 1
    return chunks


def letters(a, sr):
    """Mouth letter per 30 fps frame: X closed, A-H by loudness and spectral centroid (see ivai-cast/style-frame/src/mouth.py)."""
    hop = sr // FPS
    n = len(a) // hop + 1
    rms, cen = [], []
    win = np.hanning(hop + hop // 2)
    fr = np.fft.rfftfreq(hop + hop // 2, 1 / sr)
    for i in range(n):
        w = a[i * hop:(i + 1) * hop + hop // 2]
        if len(w) < 64:
            rms.append(0.0); cen.append(0.0); continue
        rms.append(float(np.sqrt((w ** 2).mean())))
        if len(w) == len(win):
            sp = np.abs(np.fft.rfft(w * win)); cen.append(float((sp * fr).sum() / (sp.sum() + 1e-9)))
        else:
            sp = np.abs(np.fft.rfft(w * np.hanning(len(w)))); f2 = np.fft.rfftfreq(len(w), 1 / sr)
            cen.append(float((sp * f2).sum() / (sp.sum() + 1e-9)))
    rms = np.array(rms); peak = rms.max() if rms.max() > 0 else 1.0
    out = []
    for r, c in zip(rms, cen):
        k = r / peak
        if k < 0.10: L = "X"
        elif k < 0.28: L = "B" if c > 1800 else "A"
        elif k < 0.55: L = "B" if c > 2600 else ("E" if c < 1000 else "C")
        else: L = "C" if c > 2200 else ("F" if c < 800 else "D")
        out.append(L)
    i = 1
    while i < len(out):   # hold every shape at least 2 frames
        if out[i] != out[i - 1] and i + 1 < len(out) and out[i + 1] != out[i]:
            out[i] = out[i - 1]
        i += 1
    return out


def main():
    zpath, work = sys.argv[1], sys.argv[2]
    os.makedirs(work, exist_ok=True)
    z = json.load(open(zpath, encoding="utf-8"))
    lines = z["lines"]
    stage = {}
    t0 = time.time()
    from kokoro import KPipeline
    pipe = KPipeline(lang_code="h", repo_id="hexgrad/Kokoro-82M")
    stage["kokoro_load_s"] = round(time.time() - t0, 2)

    t1 = time.time()
    raw = []
    for i, ln in enumerate(lines):
        v = VOICES[ln["who"]]
        chunks = [a.numpy() for _, _, a in pipe(ln["tts"], voice=v["voice"], speed=v["speed"])]
        a = np.concatenate(chunks)
        p = os.path.join(work, f"line{i:02d}-raw.wav")
        sf.write(p, a, 24000)
        fx = os.path.join(work, f"line{i:02d}-fx.wav")
        ff("-i", p, "-af", v["fx"] + ",aresample=48000", "-ac", "1", fx)
        b, sr = sf.read(fx, dtype="float32")
        if b.ndim > 1: b = b[:, 0]
        raw.append(b)
    stage["kokoro_speak_s"] = round(time.time() - t1, 2)

    t2 = time.time()
    t = LEAD
    placed = []
    for ln, b in zip(lines, raw):
        d = len(b) / SR
        placed.append({"start": round(t, 3), "end": round(t + d, 3), "dur": round(d, 3)})
        t += d + GAP
    total = round(placed[-1]["end"] + TAIL, 3)
    n = int(total * SR) + 1
    tracks = {"ishu": np.zeros(n, dtype=np.float32), "ivai": np.zeros(n, dtype=np.float32)}
    for ln, b, pl in zip(lines, raw, placed):
        s = int(pl["start"] * SR)
        tracks[ln["who"]][s:s + len(b)] += b
        # captions: chunk the Roman text and time every chunk from the speech itself
        words = ln["caption"].split()
        wt, last = word_times(words, b, SR)
        chunks = chunk_words(words)
        cs, k = [], 0
        for ch in chunks:
            cs.append({"text": " ".join(ch), "at": round(pl["start"] + wt[k], 3)})
            k += len(ch)
        for j, c in enumerate(cs):
            c["until"] = cs[j + 1]["at"] if j + 1 < len(cs) else round(pl["start"] + last + 0.18, 3)
        pl["chunks"] = cs
        pl["words"] = [{"w": w, "at": round(pl["start"] + x, 3)} for w, x in zip(words, wt)]
    for who, a in tracks.items():
        sf.write(os.path.join(work, f"voice-{who}.wav"), a, SR)
    mouth = {who: letters(a, SR) for who, a in tracks.items()}
    json.dump(mouth, open(os.path.join(work, "mouth.json"), "w"))
    stage["mouth_and_captions_s"] = round(time.time() - t2, 2)
    out = {"total": total, "lines": placed, "stage": stage}
    json.dump(out, open(os.path.join(work, "voices.json"), "w"), ensure_ascii=False, indent=1)
    print(json.dumps({"total": total, "stage": stage, "lines": [(p["start"], p["end"]) for p in placed]}, ensure_ascii=False))


if __name__ == "__main__":
    main()
