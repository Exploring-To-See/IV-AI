# Quantises the PNGs in shots/ to 256 colours (Pillow, median cut) so the folder stays small.
# Run after shoot.cjs, from flexon-frontend:  python3 docs/design/directions/styles-v5/quantise.py
import os
from PIL import Image

shots = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'shots')
before = after = 0
for name in sorted(os.listdir(shots)):
    if not name.endswith('.png'):
        continue
    path = os.path.join(shots, name)
    before += os.path.getsize(path)
    im = Image.open(path)
    if im.mode != 'P':
        im.convert('RGB').quantize(colors=256, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.FLOYDSTEINBERG).save(path, optimize=True)
    after += os.path.getsize(path)
print(f'shots: {before / 1e6:.1f} MB -> {after / 1e6:.1f} MB')
