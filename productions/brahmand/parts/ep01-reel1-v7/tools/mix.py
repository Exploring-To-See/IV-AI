"""Reel 1 v7 sound: Manav's narration + the HeyGen catalogue bed (ducked under the voice) + catalogue SFX on the beats,
mastered to -14 LUFS -> work/voice-mix.wav (render.mjs muxes it). Run from the repo root: python3 <this file>"""
import json, subprocess
from pathlib import Path
PART = Path(__file__).resolve().parents[1]; ROOT = PART.parents[3]
SFX = ROOT / "productions/brahmand/shorts/public/brahmand/sfx"; BED = ROOT / "productions/brahmand/shorts/public/brahmand/r1/bed.mp3"
V = json.loads((PART / "work/voices.json").read_text(encoding="utf-8")); TOTAL = V["total"]
def at(w, n=0): xs = [x["at"] for x in V["words"] if x["w"].strip(",.:?").lower() == w.lower()]; return xs[n]
PEAK = {"whoosh": 0.45, "whoosh-short": 0.345, "boom": 0.08, "thud": 0.07, "chime": 1.225, "pop": 0.05, "riser": 2.52, "tick": 0.0}
cuts = [at("Stephen") - 0.1, at("Invitation") - 0.1, at("Koi") - 0.15, at("Par") - 0.12, at("Agle") - 0.15, at("Newton") - 0.2, at("1905") - 0.12,
        at("light") - 0.15, at("lagbhag") - 0.12, at("Ab") - 0.12, at("Speed", 3) - 0.12, at("Kal") - 0.12]
ev = [("whoosh", 0.6, 0.5)] + [("whoosh-short", c, 0.45) for c in cuts]
ev += [("thud", at("June"), 0.6), ("thud", at("Cambridge"), 0.5), ("chime", at("future"), 0.4), ("thud", at("Koi"), 0.7), ("tick", at("Koi") + 0.3, 0.35),
       ("boom", at("roz"), 0.6), ("pop", at("hawai"), 0.5), ("pop", at("labs"), 0.5), ("pop", at("phone"), 0.5), ("riser", at("Agle") - 0.15 + 1.3, 0.35),
       ("pop", at("din"), 0.45), ("pop", at("sawaal"), 0.45), ("chime", at("time", 3), 0.4), ("boom", at("1905"), 0.55), ("whoosh", at("light"), 0.5),
       ("whoosh", at("lagbhag"), 0.45), ("chime", at("7.5"), 0.35), ("pop", at("gend"), 0.45), ("pop", at("light", 2), 0.45), ("thud", at("badal"), 0.6),
       ("boom", at("time", 5), 0.6), ("chime", 76.4, 0.45)]
args = ["ffmpeg", "-y", "-v", "error", "-i", str(PART / "work/narration.wav"), "-i", str(BED)]
fc = []; labels = []
for i, (name, t, v) in enumerate(ev):
    args += ["-i", str(SFX / f"sfx-{name}.mp3")]
    d = max(0, int((t - PEAK[name]) * 1000))
    fc.append(f"[{i + 2}:a]aresample=48000,aformat=channel_layouts=mono,volume={v},adelay={d}|{d}[s{i}]"); labels.append(f"[s{i}]")
fc.append(f"{''.join(labels)}amix=inputs={len(labels)}:normalize=0[fx]")
fc.append(f"[1:a]aresample=48000,aformat=channel_layouts=mono,atrim=0:{TOTAL},afade=t=in:d=1.0,afade=t=out:st={TOTAL - 2.0}:d=2.0,volume=0.32[bed]")
fc.append("[0:a]aresample=48000,aformat=channel_layouts=mono,apad,asplit=2[v][vsc]")
fc.append("[bed][vsc]sidechaincompress=threshold=0.03:ratio=5:attack=20:release=400[duck]")
fc.append(f"[v][duck][fx]amix=inputs=3:normalize=0,atrim=0:{TOTAL},loudnorm=I=-14:TP=-1.5:LRA=11[out]")
args += ["-filter_complex", ";".join(fc), "-map", "[out]", "-ar", "48000", "-ac", "1", str(PART / "work/voice-mix.wav")]
subprocess.run(args, check=True); print("wrote", PART / "work/voice-mix.wav", len(ev), "sfx")
