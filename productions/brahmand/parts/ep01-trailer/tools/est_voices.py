"""Launch teaser / trailer: build work/voices.json + work/mouth.json, and work/voice-mix.wav.
Copied from ep01-reel1-v9/tools/est_voices.py and pointed at LAUNCH-KIT.md section 6 (the Roman lines).

Two modes:
  python -I tools/est_voices.py                  estimated timings (no voice yet): music bed only, so visuals can be built
  python -I tools/est_voices.py --voice X.mp3 --words W.json
                                                 real timings: X.mp3 is the Manav take, W.json is the word timestamps
                                                 (list of {word, start, end}); words are matched to the script in order.

Which script: the part folder's name (ep01-teaser = "Meet IV-AI", ep01-trailer = "Welcome to the Brahmand" (trailer v2, 10 Nov)).
Captions always use the script's Roman words, numbers as digits. Each sentence is one "line" (lines{} in voices.json).
Run from the part folder, e.g. productions/brahmand/parts/ep01-teaser.
"""
import json, re, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
KIT = HERE.parents[1] / "launch/kit-v2/LAUNCH-KIT.md"
WORK = HERE / "work"; WORK.mkdir(exist_ok=True)
BED = HERE.parents[1] / "shorts/public/brahmand/r1/bed.mp3"
PACE = 2.46            # Manav, measured on Reel 1: 187 words in 76 s (spoken words, numbers expanded)
GAP_LINE, GAP_SENT = 0.32, 0.18
TAIL = 2.2             # seconds after the last word (end card hold)
WHICH = "teaser" if "teaser" in HERE.name else "trailer"
HEAD = {"teaser": "**Meet IV-AI**", "trailer": "**Trailer"}[WHICH]
KEY = {"teaser": {"aage", "IV-AI,", "TIME.", "Sunday"},
       "trailer": {"alag", "IV-AI", "Brahmand.", "Chandrayaan", "TIME."}}[WHICH]
SPOKEN = {"1971": 3, "36": 2, "6": 1, "1:": 1, "IV-AI": 4, "IV-AI,": 4, "Brahmand.": 2}


def lines():
    txt = KIT.read_text(); i = txt.index(HEAD); m = re.search(r"^> (.+)$", txt[i:], re.M)
    quote = m.group(1).strip()
    sents = re.findall(r"[^.?!]+[.?!]", quote)
    return [(n + 1, s.strip()) for n, s in enumerate(sents)]


def weight(w):
    core = w.strip(",.:?!")
    return SPOKEN.get(w, SPOKEN.get(core, 1)) * (0.75 + 0.06 * min(len(core), 10))


def spoken(w):
    return SPOKEN.get(w, SPOKEN.get(w.strip(",.:?!"), 1))


def estimate():
    L = lines(); words = []; t = 0.35; line_at = {}
    total_w = sum(weight(w) for _, s in L for w in s.split())
    total_spoken = sum(spoken(w) for _, s in L for w in s.split())
    unit = (total_spoken / PACE) / total_w
    for n, s in L:
        line_at[n] = t
        for w in s.split():
            d = weight(w) * unit
            words.append({"w": w, "at": round(t, 3), "end": round(t + d * 0.92, 3), "key": w in KEY or w.strip(",.:?!") in KEY, "line": n})
            t += d + (GAP_SENT if w.endswith((".", "?", "!", ":")) else 0)
        t += GAP_LINE
    k = (total_spoken / PACE) / (t - GAP_LINE - 0.35)
    for w in words: w["at"] = round(0.35 + (w["at"] - 0.35) * k, 3); w["end"] = round(0.35 + (w["end"] - 0.35) * k, 3)
    line_at = {n: round(0.35 + (v - 0.35) * k, 3) for n, v in line_at.items()}
    return words, line_at, round(words[-1]["end"] + TAIL, 2)


def chunks(words):
    out, cur = [], []
    ends = lambda x: x["w"].endswith((".", "?", "!"))
    for i, w in enumerate(words):
        cur.append(w); nxt = words[i + 1] if i + 1 < len(words) else None
        last_of_sentence = nxt is not None and ends(nxt) and not ends(w)  # keep a sentence's last word with its chunk
        if (len(cur) >= 4 and not (last_of_sentence and len(cur) < 5)) or w["w"].endswith((".", "?", "!", ",", ":")) or (len(cur) >= 3 and w["key"]):
            out.append(cur); cur = []
    if cur: out.append(cur)
    # fold one-word orphans into the previous chunk when it is short (memory: a lone word flashes for 0.2 s)
    merged = []
    for c in out:
        if merged and len(c) == 1 and len(merged[-1]) <= 3 and not merged[-1][-1]["w"].endswith((".", "?", "!")): merged[-1] += c
        elif merged and len(merged[-1]) == 1 and len(c) <= 3 and merged[-1][0]["w"].endswith(","): merged[-1] += c  # "aaya," + "thoda younger."
        else: merged.append(c)
    res = []
    for i, c in enumerate(merged):
        until = merged[i + 1][0]["at"] if i + 1 < len(merged) else c[-1]["end"] + 0.6
        res.append({"words": [{k: v for k, v in x.items() if k in ("w", "at", "end", "key")} for x in c], "at": c[0]["at"], "until": round(until, 3)})
    return res


def mouth(words, total, fps=30):
    seq = ["X"] * int(total * fps + 1); cyc = ["B", "C", "D", "C", "E", "B"]
    for w in words:
        a, b = int(w["at"] * fps), int(w["end"] * fps)
        for i in range(a, min(b, len(seq))): seq[i] = cyc[(i - a) // 2 % len(cyc)]
    return seq


def main():
    real = "--voice" in sys.argv
    words, line_at, total = estimate()
    if real:
        vi = sys.argv.index("--voice"); voice = Path(sys.argv[vi + 1]); ts = json.loads(Path(sys.argv[sys.argv.index("--words") + 1]).read_text())
        # sentence-level alignment of the Devanagari take onto the Roman script (kit/align_voice.py)
        sys.path.insert(0, str(HERE.parents[3] / "templates/brahmand-kit/kit"))
        from align_voice import align, write_srt
        align(words, ts, spoken)
        write_srt(words, WORK / "captions.srt")
        total = round(words[-1]["end"] + TAIL, 2)
        line_at = {}
        for w in words: line_at.setdefault(w["line"], w["at"])
    voices = {"total": total, "lead": 0.0, "voice": "Manav take" if real else "ESTIMATED timings (no voice yet; Manav pace 2.46 words/s)",
              "words": [{k: v for k, v in w.items() if k in ("w", "at", "end", "key")} for w in words], "chunks": chunks(words), "lines": line_at}
    (WORK / "voices.json").write_text(json.dumps(voices, ensure_ascii=False, indent=1))
    (WORK / "mouth.json").write_text(json.dumps({"ivai": mouth(words, total)}))
    mix = WORK / "voice-mix.wav"
    if real:
        cmd = ["ffmpeg", "-y", "-v", "error", "-i", str(voice), "-stream_loop", "-1", "-i", str(BED), "-filter_complex",
               f"[1:a]volume=0.16,atrim=0:{total}[b];[0:a]apad=whole_dur={total}[v];[v][b]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[o]", "-map", "[o]", "-ar", "48000", str(mix)]
    else:
        cmd = ["ffmpeg", "-y", "-v", "error", "-stream_loop", "-1", "-i", str(BED), "-t", str(total), "-af", f"volume=0.5,afade=t=out:st={total - 1.5}:d=1.5", "-ar", "48000", str(mix)]
    subprocess.run(cmd, check=True)
    print(json.dumps({"script": WHICH, "mode": "real" if real else "estimated", "total": total, "words": len(words), "lines": {k: round(v, 2) for k, v in line_at.items()}}))


if __name__ == "__main__":
    main()
