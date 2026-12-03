"""Caption-sync sheet (540x960): the 6 chunks whose onset is furthest from the heard speech, Part 1 (uncut timeline).
Each strip: 2.4 s of waveform around the chunk; dashed marigold = caption appears now (letter-count estimate, today's
render); solid green = caption appears after caption_sync.py --apply; grey ticks = voice onsets after >= 0.15 s silence.
    python3 .iv-ai/teams/2026-10-26-brahmand/agents/video-editor/out/caption-sync-sheet-2026-12-03.py
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

ROOT = Path(__file__).resolve().parents[6]
W = ROOT / "productions/brahmand/parts/ep01-part1/work"
OUT = Path(__file__).with_name("caption-sync-sheet-540x960-2026-12-03.png")
R = json.loads((W / "caption-sync.json").read_text(encoding="utf-8"))
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(W / "voice-mix.mp3"), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"],
                     capture_output=True, check=True).stdout
a = np.frombuffer(raw, dtype=np.float32)

rows = []
for ln in R["lines"]:
    ons = [x["onset"] for x in ln["anchors"]]
    after = [c for c in R["apply"]["chunks_after"] if c["line"] == ln["line"]]
    for c in ln["chunks"]:
        if "err" not in c:
            continue
        new = next((x for x in after if x.get("err") is not None and abs((x["at"] - x["err"]) - c["asr"]) < 0.006), None)
        rows.append({"line": ln["line"], "text": c["text"].replace("*", ""), "est": c["at"], "asr": c["asr"],
                     "err": c["err"], "after": new["at"] if new else None, "anchored": c.get("anchored", False), "onsets": ons})
rows = sorted(rows, key=lambda r: (-abs(r["err"]), r["est"]))[:6]

NIGHT, STAR, MARI, GREEN, GREY = "#0b1026", "#f4f1e8", "#f2a93b", "#5fd38d", "#8a90a8"
fig = plt.figure(figsize=(5.4, 9.6), dpi=100, facecolor=NIGHT)
fig.text(0.05, 0.965, "Part 1 caption sync: 6 worst chunks", color=STAR, fontsize=13, weight="bold", va="top")
s = R["summary"]
fig.text(0.05, 0.935, f'chunk onset p90 {s["chunk_onset_error"]["p90_abs_s"]:.2f} s before -> '
         f'{R["apply"]["chunk_onset_error_after"]["p90_abs_s"]:.2f} s after (by construction; n {s["chunk_onset_error"]["n"]})',
         color=STAR, fontsize=8.5, va="top")
fig.text(0.05, 0.915, "dashed marigold = caption now   solid green = after --apply   grey = true onset",
         color=GREY, fontsize=7.2, va="top")
for i, r in enumerate(rows):
    ax = fig.add_axes([0.05, 0.765 - i * 0.142, 0.9, 0.085], facecolor=NIGHT)
    t0 = min(r["est"], r["asr"]) - 0.6
    t1 = max(r["est"], r["asr"]) + 0.6
    seg = a[int(t0 * 16000):int(t1 * 16000)]
    t = t0 + np.arange(len(seg)) / 16000
    ax.plot(t, seg, color="#4a5480", lw=0.4)
    for o in r["onsets"]:
        if t0 <= o <= t1:
            ax.axvline(o, color=GREY, lw=1.0, ymin=0, ymax=0.18)
    ax.axvline(r["est"], color=MARI, lw=1.8, ls=(0, (3, 2)))
    if r["after"] is not None:
        ax.axvline(r["after"], color=GREEN, lw=1.8)
    ax.set_xlim(t0, t1); ax.set_ylim(-1, 1)
    ax.set_yticks([]); ax.tick_params(colors=GREY, labelsize=6.5, length=2)
    for sp in ax.spines.values():
        sp.set_visible(False)
    late = "late" if r["err"] > 0 else "early"
    ax.set_title(f'line {r["line"]} "{r["text"][:28]}"  {abs(r["err"]):.2f} s {late}{"  (onset)" if r["anchored"] else ""}',
                 color=STAR, fontsize=7.8, loc="left", pad=3)
fig.text(0.05, 0.012, "uncut timeline (voice-mix.mp3), seconds. faster-whisper small, words aligned to the script.",
         color=GREY, fontsize=6.5)
fig.savefig(OUT, facecolor=NIGHT)
print(OUT, [(r["line"], r["text"], r["err"]) for r in rows])
