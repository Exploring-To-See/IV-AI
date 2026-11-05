"""IV-AI as the sticker host (Ishan, 5 Nov 2026): a transparent VP9 WebM of the satellite whose screen-face talks with
the narration (no lips: the 9 mouth glyphs on its screen), blinks, and bobs gently. Framed like BitSense's presenter
cutout (face ~ (549, 620), fits a 400 px radius) so the template's frames (circle, lens, coin, news...) work unchanged.
Run from the repo root: python3 (numpy + PIL) productions/brahmand/parts/ep01-reel1-v6/tools/ivai_host.py
"""
import subprocess, sys
from pathlib import Path
import wave
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[5]
import json
STILLS = ROOT / "productions/brahmand/cast-final/ivai/stills"
NARR = ROOT / "productions/brahmand/shorts/public/brahmand/r1/narration.wav"
OUT = ROOT / "productions/brahmand/shorts/public/brahmand/r1/ivai-host.webm"
FPS, W, H, S = 24, 1080, 1920, 0.62
POS = (160, 265)  # top-left of the scaled 1254 px still: body centre lands near (549, 620)

with wave.open(str(NARR)) as wf: sr = wf.getframerate(); a = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768
# mouth letter per 30 fps frame: templates/brahmand-kit/tools/voices.py letters(), saved by the venv step (needs soundfile)
L = json.load(open(ROOT / "productions/brahmand/parts/ep01-reel1-v6/media/mouth.json"))
n = int(len(a) / sr * FPS)
sz = int(1254 * S)
img = {k: Image.open(STILLS / f"{k}.png").convert("RGBA").resize((sz, sz), Image.LANCZOS) for k in
       ["mouth-X", "mouth-A", "mouth-B", "mouth-C", "mouth-D", "mouth-E", "mouth-F", "mouth-G", "mouth-H", "blink", "happy"]}
def blink(t):  # a blink every 2.8 to 4.4 s, 0.13 s long
    at, s = 1.1, 7
    while at < t + 1:
        if at <= t < at + 0.13: return True
        s = (s * 9301 + 49297) % 233280; at += 2.8 + (s / 233280) * 1.6
    return False
ff = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                       "-c:v", "libvpx-vp9", "-pix_fmt", "yuva420p", "-b:v", "2M", "-auto-alt-ref", "0", "-row-mt", "1", "-deadline", "realtime", "-cpu-used", "8", str(OUT)],
                      stdin=subprocess.PIPE)
blank = Image.new("RGBA", (W, H), (0, 0, 0, 0))
for i in range(n):
    t = i / FPS
    m = L[min(len(L) - 1, int(t * 30))]
    key = "blink" if (m == "X" and blink(t)) else f"mouth-{m}"
    fr = blank.copy()
    dy = int(round(7 * np.sin(t * 1.8))); rot = 1.2 * np.sin(t * 1.1)
    im = img[key].rotate(rot, resample=Image.BICUBIC, center=(sz / 2, sz / 2))
    fr.alpha_composite(im, (POS[0], POS[1] + dy))
    ff.stdin.write(fr.tobytes())
ff.stdin.close(); ff.wait()
print("wrote", OUT, n, "frames")
