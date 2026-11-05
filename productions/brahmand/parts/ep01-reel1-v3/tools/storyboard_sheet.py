"""Reel 1 v3 storyboard sheet: one rendered frame per shot (the middle of each shot), with time and speaker.
Run from the repo root after the render: python3 productions/brahmand/parts/ep01-reel1-v3/tools/storyboard_sheet.py
Writes productions/brahmand/parts/ep01-reel1-v3/STORYBOARD-reel1.jpg
"""
import json, re
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

PART = Path(__file__).resolve().parents[1]; ROOT = PART.parents[3]
V = json.loads((PART / "work/voices.json").read_text(encoding="utf-8")); L = V["lines"]
src = (PART / "reel1.js").read_text()
shots = [(int(a), n) for a, b, n in re.findall(r'\[(\d+), (\d+), "(\w+)"\]', src.split("const SHOTS = ")[1].split(";")[0])]
t0 = [0 if i == 0 else max(0, L[a]["start"] - 0.18) for i, (a, n) in enumerate(shots)]; t1 = t0[1:] + [V["total"]]
frames = PART / "work/frames-540x960"
fb = ROOT / "productions/brahmand/brand/fonts/Mukta-ExtraBold.ttf"; f1 = ImageFont.truetype(str(fb), 22); f2 = ImageFont.truetype(str(fb), 16)
cols, tw, th = 7, 216, 384; rows = -(-len(shots) // cols)
sheet = Image.new("RGB", (cols * tw, rows * (th + 64)), (11, 16, 38)); d = ImageDraw.Draw(sheet)
for k, ((a, n), s0, s1) in enumerate(zip(shots, t0, t1)):
    tm = (L[a]["start"] + L[a]["end"]) / 2 if n != "tease" else V["total"] - 0.8
    im = Image.open(frames / f"f{round(tm * 24):05d}.jpg").resize((tw, th))
    x, y = (k % cols) * tw, (k // cols) * (th + 64); sheet.paste(im, (x, y))
    d.text((x + 8, y + th + 6), f"{int(s0 // 60)}:{s0 % 60:04.1f}  {n.upper()}", font=f1, fill=(255, 181, 71))
    d.text((x + 8, y + th + 36), ("ISHU" if L[a]["who"] == "ishu" else "IV-AI") + f" · line {a}", font=f2, fill=(245, 240, 230))
sheet.save(PART / "STORYBOARD-reel1.jpg", quality=86); print("wrote", PART / "STORYBOARD-reel1.jpg", len(shots), "shots")
