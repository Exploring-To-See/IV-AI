"""Listen-check without ears: Whisper (small) transcribes each line from in-memory audio (PyAV rejects file paths in this container),
and a simple autocorrelation F0 estimate shows how far apart the voices are. Run in the Kokoro venv."""
import sys, json, numpy as np, soundfile as sf
from faster_whisper import WhisperModel
def f0(a, sr, lo=70, hi=400):
    a = a.astype(np.float32); hop = int(sr * 0.01); win = int(sr * 0.04); vals = []
    thr = 0.1 * np.abs(a).max()
    for i in range(0, len(a) - win, hop):
        w = a[i:i + win]
        if np.sqrt((w ** 2).mean()) < thr * 0.5: continue
        w = w - w.mean(); ac = np.correlate(w, w, 'full')[win - 1:]
        l, h = int(sr / hi), int(sr / lo); k = np.argmax(ac[l:h]) + l
        if ac[k] / (ac[0] + 1e-9) > 0.35: vals.append(sr / k)
    return float(np.median(vals)) if vals else 0.0, len(vals)
m = WhisperModel('small', device='cpu', compute_type='int8')
for name, path in [('ishu', 'assets/audio/ishu.wav'), ('ivai', 'assets/audio/ivai.wav')]:
    a, sr = sf.read(path, dtype='float32')
    a16 = np.interp(np.linspace(0, len(a), int(len(a) * 16000 / sr), endpoint=False), np.arange(len(a)), a).astype(np.float32)
    segs, _ = m.transcribe(a16, language='hi', beam_size=5)
    print(name, 'heard:', ' '.join(s.text.strip() for s in segs), '| median F0 %.0f Hz (%d voiced frames)' % f0(a, sr))
import os
base = os.environ.get('PROBE_DIR', 'probes/') # folder with probe_<voice>.wav at speed 1.0 (made with src/voices.py logic)
for v in ['hf_alpha', 'hf_beta', 'hm_omega', 'hm_psi']:
    a, sr = sf.read(base + f'probe_{v}.wav', dtype='float32')
    print('probe', v, 'at 1.0: median F0 %.0f Hz' % f0(a, sr)[0])
