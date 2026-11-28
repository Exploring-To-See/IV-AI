# Quantises the PNGs in shots/ to 256 colours (Pillow, median cut), so the folder stays small. Intro frames are mostly
# dark gradients, where dither noise costs more bytes than it buys, so they are quantised to 128 colours without dither.
# Run after shoot.cjs:  python3 docs/design/directions/home-v4/quantise.py
import os
from PIL import Image

shots = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'shots')
before = after = 0
for name in sorted(os.listdir(shots)):
    if not name.endswith('.png'):
        continue
    path = os.path.join(shots, name)
    before += os.path.getsize(path)
    im = Image.open(path).convert('RGB')
    dither = Image.Dither.NONE if name.startswith('intro-') else Image.Dither.FLOYDSTEINBERG
    im.quantize(colors=128 if name.startswith('intro-') else 256, method=Image.Quantize.MEDIANCUT, dither=dither).save(path, optimize=True)
    after += os.path.getsize(path)
print(f'shots: {before / 1e6:.1f} MB -> {after / 1e6:.1f} MB')
