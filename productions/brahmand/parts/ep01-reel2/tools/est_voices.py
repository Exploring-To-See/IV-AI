"""Reel 2 (LOG 002): build work/voices.json + work/mouth.json, and work/voice-mix.wav.

Two modes:
  python -I tools/est_voices.py                  estimated timings (no voice yet): music bed only, so visuals can be built
  python -I tools/est_voices.py --voice X.mp3 --words W.json
                                                 real timings: X.mp3 is the Manav take, W.json is HeyGen's word_timestamps
                                                 (list of {word, start, end}); words are matched to the script in order.

Captions always use the script's Roman words (scripts/ep01-parts/v6-ivai-log/WEEK1.md, section "Reel 2", draft 3), numbers as digits.
Copied from parts/ep01-reel1-v9/tools/est_voices.py; only the script, KEY and SPOKEN tables changed.
Run from productions/brahmand/parts/ep01-reel2.
"""
import json, re, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parents[1]
REEL = HERE.parents[1] / "scripts/ep01-parts/v6-ivai-log/WEEK1.md"
WORK = HERE / "work"; WORK.mkdir(exist_ok=True)
BED = HERE.parents[1] / "shorts/public/brahmand/r1/bed.mp3"
PACE = 2.46            # Manav, measured: 187 words in 76 s (spoken words, numbers expanded)
GAP_LINE, GAP_SENT = 0.32, 0.18
KEY = {"1971", "heist", "chaar", "1905", "1915", "twist", "59", "273", "40", "275", "one-billionth", "1972", "Delhi", "Mumbai", "ticket", "Ooty"}
# numbers are spoken in English (Ishan, 9 Nov): 1971 = "nineteen seventy-one", 273 = "two hundred seventy-three"
SPOKEN = {"1971": 3, "1905": 3, "1915": 2, "1972": 3, "59": 2, "273": 4, "40": 1, "275": 4, "IV-AI": 2, "US": 2, "one-billionth": 2}


def lines():
    out = []; txt = REEL.read_text(); txt = txt[txt.index("## Reel 2"):txt.index("## Reel 3")]
    for l in txt.splitlines():
        m = re.match(r"\|\s*(\d+)\s*\|", l)
        if not m: continue
        txt = l.split("|")[3].strip()
        if txt in ("—", "-", ""): continue
        out.append((int(m.group(1)), txt))
    return out


def weight(w):
    core = w.strip(",.:?!")
    return SPOKEN.get(core, 1) * (0.75 + 0.06 * min(len(core), 10))


def estimate():
    L = lines(); words = []; t = 0.35; line_at = {}
    total_w = sum(weight(w) for _, s in L for w in s.split())
    total_spoken = sum(SPOKEN.get(w.strip(",.:?!"), 1) for _, s in L for w in s.split())
    unit = (total_spoken / PACE) / total_w
    for n, s in L:
        line_at[n] = t
        for w in s.split():
            d = weight(w) * unit
            words.append({"w": w, "at": round(t, 3), "end": round(t + d * 0.92, 3), "key": w.strip(",.:?!") in KEY or w in KEY, "line": n})
            t += d + (GAP_SENT if w.endswith((".", "?", "!")) else 0)
        t += GAP_LINE
    # the measured pace already includes pauses: scale so the speech lasts total_spoken / PACE seconds
    k = (total_spoken / PACE) / (t - GAP_LINE - 0.35)
    for w in words: w["at"] = round(0.35 + (w["at"] - 0.35) * k, 3); w["end"] = round(0.35 + (w["end"] - 0.35) * k, 3)
    line_at = {n: round(0.35 + (v - 0.35) * k, 3) for n, v in line_at.items()}
    return words, line_at, round(words[-1]["end"] + 1.6, 2)


def chunks(words):
    out, cur = [], []
    for w in words:
        cur.append(w)
        if len(cur) >= 4 or w["w"].endswith((".", "?", "!", ",", ":")) or (len(cur) >= 3 and w["key"]):
            out.append(cur); cur = []
    if cur: out.append(cur)
    res = []
    for i, c in enumerate(out):
        until = out[i + 1][0]["at"] if i + 1 < len(out) else c[-1]["end"] + 0.6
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
        # map HeyGen words onto script words in order (same count of tokens after cleaning; else proportional)
        if len(ts) == len(words):
            for w, x in zip(words, ts): w["at"], w["end"] = round(x["start"], 3), round(x["end"], 3)
        else:
            scale = ts[-1]["end"] / words[-1]["end"]
            for w in words: w["at"] = round(w["at"] * scale, 3); w["end"] = round(w["end"] * scale, 3)
        total = round(words[-1]["end"] + 1.6, 2)
        line_at = {}
        for w in words: line_at.setdefault(w["line"], w["at"])
    voices = {"total": total, "lead": 0.0, "voice": "Manav (ElevenLabs v4 via HeyGen, 1.1x)" if real else "ESTIMATED timings (no voice yet; Manav pace 2.46 words/s)",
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
    print(json.dumps({"mode": "real" if real else "estimated", "total": total, "words": len(words), "lines": {k: round(v, 2) for k, v in line_at.items()}}))


if __name__ == "__main__":
    main()
