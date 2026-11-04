"""Mouth timeline: each character's own fx track -> one Rhubarb-style letter per 30 fps frame (X A B C D E F G H subset by loudness + spectral centroid),
held at least 2 frames, no tween. Writes assets/mouth.json (frame arrays relative to the line start) and prints the placement used by mix.py.
This is amplitude + brightness, not phoneme alignment; run Rhubarb (MIT) with --recognizer phonetic for the real thing."""
import json, numpy as np, soundfile as sf
FPS = 30
def letters(path):
    a, sr = sf.read(path, dtype='float32')
    if a.ndim > 1: a = a[:, 0]
    hop = sr // FPS; n = len(a) // hop + 1
    rms, cen = [], []
    for i in range(n):
        w = a[i * hop:(i + 1) * hop + hop // 2]
        if len(w) < 64: rms.append(0); cen.append(0); continue
        rms.append(float(np.sqrt((w ** 2).mean())))
        sp = np.abs(np.fft.rfft(w * np.hanning(len(w)))); fr = np.fft.rfftfreq(len(w), 1 / sr)
        cen.append(float((sp * fr).sum() / (sp.sum() + 1e-9)))
    rms = np.array(rms); peak = rms.max(); out = []
    for r, c in zip(rms, cen):
        k = r / peak
        if k < 0.10: L = 'X'
        elif k < 0.28: L = 'B' if c > 1800 else 'A'
        elif k < 0.55: L = 'B' if c > 2600 else ('E' if c < 1000 else 'C')
        else: L = 'C' if c > 2200 else ('F' if c < 800 else 'D')
        out.append(L)
    # hold >= 2 frames
    i = 1
    while i < len(out):
        if out[i] != out[i - 1] and i + 1 < len(out) and out[i + 1] != out[i]: out[i] = out[i - 1]
        i += 1
    return out
res = {w: letters(f'assets/audio/{w}-fx.wav') for w in ['ishu', 'ivai']}
json.dump(res, open('assets/mouth.json', 'w'))
for w, v in res.items(): print(w, len(v), 'frames', ''.join(v))
