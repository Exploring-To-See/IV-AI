"""Builds the overview page's pictures from each direction's screenshots.
Run from flexon-frontend/:  python3 -I docs/design/directions/build-images.py
"""
import os
from PIL import Image

BASE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(BASE, "img")
os.makedirs(OUT, exist_ok=True)
PHONE = [("home", "light"), ("play", "light"), ("match", "light"), ("ref", "dark"), ("org", "dark"), ("owner", "light")]
DESK = [("play", "light"), ("org", "light")]

for d in ["scorebug", "pulse", "courtlines"]:
    for screen, theme in PHONE:
        im = Image.open(f"{BASE}/{d}/shots/{screen}__390-{theme}.png").convert("RGB")
        im = im.resize((480, round(im.height * 480 / im.width)), Image.LANCZOS)
        im.save(f"{OUT}/{d}-{screen}-{theme}.jpg", quality=82, optimize=True)
    for screen, theme in DESK:
        im = Image.open(f"{BASE}/{d}/shots/{screen}__1440-{theme}.png").convert("RGB")
        im = im.resize((1200, round(im.height * 1200 / im.width)), Image.LANCZOS)
        im.save(f"{OUT}/{d}-desktop-{screen}.jpg", quality=82, optimize=True)
print(len(os.listdir(OUT)), "images,", sum(os.path.getsize(os.path.join(OUT, f)) for f in os.listdir(OUT)) // 1024, "KB")
