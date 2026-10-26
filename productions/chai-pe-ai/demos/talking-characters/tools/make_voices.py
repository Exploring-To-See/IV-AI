"""Make the voices for the talking-characters demo with Kokoro (Apache-2.0), free and offline after the first download.

Reads tools/script.json, speaks each line with that character's Kokoro Hindi voice, trims the silence,
lays the lines out on one timeline and writes:
  audio/lines/NN-<who>.wav   each line alone (24 kHz mono)
  audio/<who>.wav            one track per character, silent where the other one talks (drives that mouth)
  audio/mix-raw.wav          both tracks summed, before loudness
  audio/timeline.json        line and caption times (seconds)
Loudness (-14 LUFS, true peak -1.5 dBTP) is done afterwards with ffmpeg; see README.md.

Run (from this demo folder):  python tools/make_voices.py
Needs: pip install kokoro==0.9.4 soundfile numpy   (Python 3.10 to 3.12; Kokoro's Hindi uses espeak-ng, bundled via misaki)
Optional: pip install faster-whisper scipy   (word timings, so caption breaks land on the right word)
"""
import json, sys, unicodedata
from pathlib import Path

import numpy as np
import soundfile as sf

SR = 24000
HERE = Path(__file__).resolve().parent.parent  # the demo folder


def trim(a, thresh_db=-42.0, pad=0.03):
    """Cut leading and trailing silence, keep `pad` seconds either side, add 5 ms fades."""
    win = int(0.01 * SR)
    n = len(a) // win
    rms = np.sqrt(np.mean(a[: n * win].reshape(n, win) ** 2, axis=1) + 1e-12)
    db = 20 * np.log10(rms / (np.max(np.abs(a)) + 1e-9) + 1e-9)
    loud = np.where(db > thresh_db)[0]
    if len(loud) == 0:
        return a
    s = max(0, loud[0] * win - int(pad * SR))
    e = min(len(a), (loud[-1] + 1) * win + int(pad * SR))
    a = a[s:e].copy()
    f = int(0.005 * SR)
    a[:f] *= np.linspace(0, 1, f)
    a[-f:] *= np.linspace(1, 0, f)
    return a


def pauses(a, min_len=0.12, thresh_db=-35.0):
    """Internal pauses (start, end in seconds) inside one trimmed line: used to place caption breaks."""
    win = int(0.01 * SR)
    n = len(a) // win
    rms = np.sqrt(np.mean(a[: n * win].reshape(n, win) ** 2, axis=1) + 1e-12)
    db = 20 * np.log10(rms / (np.max(np.abs(a)) + 1e-9) + 1e-9)
    quiet = db < thresh_db
    out, i = [], 0
    while i < n:
        if quiet[i]:
            j = i
            while j < n and quiet[j]:
                j += 1
            if i > 5 and j < n - 5 and (j - i) * 0.01 >= min_len:
                out.append((i * 0.01, j * 0.01))
            i = j
        else:
            i += 1
    return out


def _letters(s):
    s = unicodedata.normalize("NFC", s).replace("\u093c", "")
    return sum(1 for ch in s if unicodedata.category(ch)[0] in "LM" or ch.isdigit())


def caption_times(chunks, dur, line_pauses, words=None):
    """Where each caption chunk starts and ends inside one line (seconds from the line start).

    Best: `words` from a speech recogniser (faster-whisper word timestamps). The break after chunk i goes
    between the two recognised words whose running letter count is closest to chunk i's share of the line.
    Fallback: the longest real pauses, then plain text length."""
    k = len(chunks)
    if k == 1:
        return [(0.0, dur)]
    cuts = None
    if words:
        tot_ref = sum(_letters(c) for c in chunks)
        tot_hyp = sum(_letters(w[2]) for w in words) or 1
        run, cum = 0, []
        for w in words:
            run += _letters(w[2])
            cum.append(run / tot_hyp)
        cuts, acc = [], 0
        for c in chunks[:-1]:
            acc += _letters(c)
            j = min(range(len(words) - 1), key=lambda x: abs(cum[x] - acc / tot_ref)) if len(words) > 1 else 0
            cuts.append((words[j][1] + words[min(j + 1, len(words) - 1)][0]) / 2)
        if any(b <= a for a, b in zip([0.0] + cuts, cuts + [dur])):
            cuts = None
    if cuts is None and len(line_pauses) >= k - 1:
        best = sorted(sorted(line_pauses, key=lambda p: p[1] - p[0], reverse=True)[: k - 1])
        cuts = [(p[0] + p[1]) / 2 for p in best]
    if cuts is None:
        w = [_letters(c) for c in chunks]
        acc, cuts = 0, []
        for x in w[:-1]:
            acc += x
            cuts.append(dur * acc / sum(w))
    edges = [0.0] + cuts + [dur]
    return [(edges[i], edges[i + 1]) for i in range(k)]


def word_times(a):
    """(start, end, word) for each recognised word, or None if faster-whisper is not installed."""
    try:
        from faster_whisper import WhisperModel
        from scipy.signal import resample_poly
    except ImportError:
        return None
    global _ASR
    if "_ASR" not in globals():
        _ASR = WhisperModel("small", device="cpu", compute_type="int8")
    segs, _ = _ASR.transcribe(resample_poly(a, 2, 3).astype(np.float32), language="hi", word_timestamps=True)
    return [(w.start, w.end, w.word.strip()) for s in segs for w in s.words]


def main():
    from kokoro import KPipeline  # imported here so --help style reading of this file needs no install

    spec = json.loads((HERE / "tools" / "script.json").read_text(encoding="utf-8"))
    pipe = KPipeline(lang_code="h", repo_id="hexgrad/Kokoro-82M")
    (HERE / "audio" / "lines").mkdir(parents=True, exist_ok=True)

    clips = []
    for i, line in enumerate(spec["lines"], 1):
        ch = spec["characters"][line["who"]]
        text = " ".join(line["tts"])  # tts is a list of chunks, one per caption chunk
        parts = [audio.numpy() for _, _, audio in pipe(text, voice=ch["voice"], speed=ch["speed"])]
        a = trim(np.concatenate(parts).astype(np.float32)) * (10 ** (ch.get("gain_db", 0) / 20))
        sf.write(HERE / "audio" / "lines" / f"{i:02d}-{line['who']}.wav", a, SR)
        clips.append((line, a))
        print(f"line {i} {line['who']}: {len(a) / SR:.2f} s")

    t = spec["lead_in_seconds"]
    timeline = []
    for line, a in clips:
        dur = len(a) / SR
        caps = caption_times(line["tts"], dur, pauses(a), word_times(a))
        timeline.append({
            "who": line["who"], "start": round(t, 3), "end": round(t + dur, 3),
            "captions": [{"start": round(t + s, 3), "end": round(t + e, 3), "text": c} for c, (s, e) in zip(line["caption"], caps)],
        })
        t += dur + spec["gap_seconds"]
    total = timeline[-1]["end"] + spec["tail_seconds"]

    n = int(np.ceil(total * SR))
    tracks = {who: np.zeros(n, np.float32) for who in spec["characters"]}
    for (line, a), item in zip(clips, timeline):
        s = int(round(item["start"] * SR))
        tracks[line["who"]][s : s + len(a)] += a
    for who, tr in tracks.items():
        sf.write(HERE / "audio" / f"{who}.wav", tr, SR)
    sf.write(HERE / "audio" / "mix-raw.wav", sum(tracks.values()), SR)

    out = {"title": spec["title"], "duration": round(total, 3), "sample_rate": SR, "lines": timeline}
    (HERE / "audio" / "timeline.json").write_text(json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"total {total:.2f} s -> audio/timeline.json")


if __name__ == "__main__":
    sys.exit(main())
