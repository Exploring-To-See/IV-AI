"""Reel 1 v3: one lipsync job for all of Ishu's lines (cheaper than one job per line).
Cuts a segment of the library clip `ishu-01-explain.mp4` for each Ishu line (line length + 0.25 s before + 0.4 s after,
at varied offsets so the gestures change), joins them, and joins the matching audio (silence-padded) to the same length.
Writes work/clips/ishu-joined.mp4, work/clips/ishu-joined.wav and work/clips/ishu-map.json (line -> offset in the joined video).
Run from the repo root: python productions/brahmand/parts/ep01-reel1-v3/tools/ishu_lipsync_prep.py
"""
import json, subprocess
from pathlib import Path

PART = Path(__file__).resolve().parents[1]
ROOT = PART.parents[3]
CLIP = ROOT / "productions/brahmand/cast-final/motion-library/ishu-01-explain.mp4"
W = PART / "work"; OUT = W / "clips"; OUT.mkdir(exist_ok=True)
PRE, POST, FPS = 0.25, 0.4, 24
OFFS = [1.5, 3.0, 2.2, 3.3, 1.8, 4.0, 2.6, 3.6, 1.2, 2.8]
V = json.loads((W / "voices.json").read_text(encoding="utf-8"))
ff = lambda *a: subprocess.run(["ffmpeg", "-y", "-v", "error", *a], check=True)
segs, mp, at, k = [], [], 0.0, 0
for i, ln in enumerate(V["lines"]):
    if ln["who"] != "ishu": continue
    n = round((ln["dur"] + PRE + POST) * FPS); d = n / FPS
    o = min(OFFS[k % len(OFFS)], 8.0 - d - 0.05); k += 1
    v = OUT / f"seg-{i:02d}.mp4"; a = OUT / f"seg-{i:02d}.wav"
    ff("-ss", f"{o:.3f}", "-i", str(CLIP), "-frames:v", str(n), "-an", "-vf", f"fps={FPS}", "-c:v", "libx264", "-crf", "14", "-pix_fmt", "yuv420p", str(v))
    ff("-i", str(W / f"line-{i:02d}.wav"), "-af", f"adelay={int(PRE*1000)},apad", "-t", f"{d:.4f}", "-ar", "48000", "-ac", "1", str(a))
    segs.append((v, a)); mp.append({"line": i, "clip_offset": round(o, 3), "joined_at": round(at, 4), "pre": PRE, "len": round(d, 4), "frames": n}); at += d
(OUT / "list-v.txt").write_text("".join(f"file '{v.name}'\n" for v, _ in segs))
(OUT / "list-a.txt").write_text("".join(f"file '{a.name}'\n" for _, a in segs))
ff("-f", "concat", "-safe", "0", "-i", str(OUT / "list-v.txt"), "-c", "copy", str(OUT / "ishu-joined.mp4"))
ff("-f", "concat", "-safe", "0", "-i", str(OUT / "list-a.txt"), "-ar", "48000", "-ac", "1", str(OUT / "ishu-joined.wav"))
# HeyGen lipsync refuses a video with no audio track: carry the speech in it too
ff("-i", str(OUT / "ishu-joined.mp4"), "-i", str(OUT / "ishu-joined.wav"), "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", str(OUT / "ishu-joined-a.mp4"))
(OUT / "ishu-map.json").write_text(json.dumps({"fps": FPS, "total": round(at, 4), "lines": mp}, indent=1))
print(json.dumps({"total": round(at, 3), "segments": len(mp)}))
