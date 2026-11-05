"""Reel 1 v5 style test: music bed + sound effects + narrator, mixed to -14 LUFS (work/voice-mix.wav, which render.mjs uses).

Everything here is synthesised by this script (no third-party music or samples), so there is nothing to license.
Music: A minor, 96 BPM; pad + plucked arpeggio from the start, silence for "Koi nahi aaya", then the reveal with a beat.
SFX are placed on the visual beats of reel1-test.js (cuts, word slams, icons), timed from work/voices.json.
Run from the repo root: <python with numpy + soundfile> productions/brahmand/parts/ep01-reel1-v5-test/tools/audio_mix.py <narrator.wav>
"""
import json, subprocess, sys
from pathlib import Path
import numpy as np
import soundfile as sf

SR = 48000
PART = Path(__file__).resolve().parents[1]; W = PART / "work"
V = json.loads((W / "voices.json").read_text(encoding="utf-8")); TOTAL, LEAD = V["total"], V["lead"]
N = int(TOTAL * SR)
rng = np.random.default_rng(7)
def at(w, n=0): xs = [x["at"] for x in V["words"] if x["w"].strip(",.:") == w]; return xs[n] if n < len(xs) else xs[0]
def t_(d): return np.arange(int(d * SR)) / SR
def place(buf, x, t0, gain=1.0):
    s = int(t0 * SR); e = min(len(buf), s + len(x))
    if s < len(buf) and e > s: buf[s:e] += gain * x[: e - s]
def hz(note): return 440.0 * 2 ** ((note - 69) / 12)
def smooth(x, a):  # one-pole lowpass, a = per-sample coefficient (array or scalar)
    y = np.empty_like(x); acc = 0.0; a = np.broadcast_to(a, x.shape)
    for i in range(len(x)): acc += a[i] * (x[i] - acc); y[i] = acc
    return y

# ---------------- music ----------------
BEAT = 60 / 96; BAR = 4 * BEAT
CHORDS = [[45, 48, 52, 57], [41, 45, 48, 53], [48, 52, 55, 60], [43, 47, 50, 55]]  # Am F C G (MIDI)
SILENT = (at("Koi") - 0.15, 17.4)          # the empty-room beat: no music
pad = np.zeros(N); arp = np.zeros(N); drums = np.zeros(N)
seg = 2 * BAR
for k in range(int(TOTAL / seg) + 1):
    ch = CHORDS[k % 4]; t0 = k * seg; tt = t_(seg + 0.8)
    env = np.minimum(1, tt / 0.9) * np.where(tt > seg, np.maximum(0, 1 - (tt - seg) / 0.8), 1)
    x = np.zeros_like(tt)
    for n in ch:
        for det in (-0.004, 0.004):
            f = hz(n) * (1 + det)
            for h in range(1, 7): x += np.sin(2 * np.pi * f * h * tt + h) / h
    place(pad, x * env / 40, t0)
    for j in range(16):  # 8th-note pluck, chord tones an octave up
        n = ch[[0, 2, 1, 3, 2, 1, 3, 2][j % 8]] + 12; tt2 = t_(0.5)
        p = (np.sin(2 * np.pi * hz(n) * tt2) + 0.25 * np.sin(4 * np.pi * hz(n) * tt2)) * np.exp(-tt2 * 7)
        place(arp, p, t0 + j * BEAT / 2, 0.09)
# the beat comes in with the reveal
kick_t = t_(0.35); kick = np.sin(2 * np.pi * np.cumsum(45 + 90 * np.exp(-kick_t * 30)) / SR) * np.exp(-kick_t * 10)
b = 17.4
while b < TOTAL - 0.8: place(drums, kick, b, 0.55); b += BEAT
hat = rng.standard_normal(int(0.03 * SR)); hat = np.diff(hat, prepend=0) * np.exp(-np.arange(len(hat)) / SR * 140)
b = 17.4 + BEAT / 2
while b < TOTAL - 0.8: place(drums, hat, b, 0.05); b += BEAT
mute = np.ones(N); s0, s1 = int(SILENT[0] * SR), int(SILENT[1] * SR)
mute[s0:s1] = 0; fade = int(0.12 * SR); mute[s0 - fade:s0] = np.linspace(1, 0, fade)
music_gain = np.where(np.arange(N) / SR >= 17.4, 1.25, 0.8)  # the second half is a little louder and brighter
music = (pad + arp) * mute * music_gain + drums
end_fade = int(1.2 * SR); music[-end_fade:] *= np.linspace(1, 0, end_fade)

# ---------------- sound effects ----------------
sfx = np.zeros(N)
def whoosh(d=0.45):
    x = rng.standard_normal(int(d * SR)); tt = np.arange(len(x)) / len(x)
    env = np.where(tt < 0.65, tt / 0.65, (1 - tt) / 0.35) ** 2
    return smooth(x, 0.02 + 0.25 * tt) * env * 1.6
def thud():
    tt = t_(0.5); return (np.sin(2 * np.pi * 70 * tt) * np.exp(-tt * 9) + 0.4 * np.sin(2 * np.pi * 140 * tt) * np.exp(-tt * 20)) * 0.9
def tick(f=2600):
    tt = t_(0.04); return np.sin(2 * np.pi * f * tt) * np.exp(-tt * 160) * 0.5
def pop():
    tt = t_(0.12); return np.sin(2 * np.pi * np.cumsum(500 + 700 * tt / 0.12) / SR) * np.exp(-tt * 30) * 0.6
def chime():
    tt = t_(1.6); return sum(np.sin(2 * np.pi * f * (1 + 0.01 * tt) * tt) / (i + 1) for i, f in enumerate((880, 1320, 1760))) * np.exp(-tt * 2.5) * 0.35
def boom():
    tt = t_(1.8); low = np.sin(2 * np.pi * np.cumsum(38 + 40 * np.exp(-tt * 6)) / SR) * np.exp(-tt * 2.2)
    return low + 0.5 * smooth(rng.standard_normal(len(tt)), 0.03) * np.exp(-tt * 3)
def riser(d=0.8):
    x = rng.standard_normal(int(d * SR)); tt = np.arange(len(x)) / len(x); return smooth(x, 0.01 + 0.3 * tt) * tt ** 2 * 1.2

CUTS = [3.3, 7.0, 7.85, 8.75, 9.6, 16.05, 25.2]          # whooshes (the 17.4 cut gets the boom instead)
for c in CUTS: place(sfx, whoosh(), c - 0.3, 0.55)
for w in ("June", "2009", "Cambridge"): place(sfx, thud(), at(w), 0.8)
place(sfx, thud(), at("Hawking"), 0.5)
place(sfx, whoosh(0.3), at("khatam") - 0.1, 0.4); place(sfx, thud(), at("khatam") + 0.35, 0.35)   # the envelope drops
place(sfx, chime(), at("future") - 0.1, 0.6)                                                      # the loop from the future
for k in range(int((17.4 - SILENT[0]) / 0.5) + 1): place(sfx, tick(2600 if k % 2 == 0 else 2000), SILENT[0] + 0.1 + k * 0.5, 0.8)
place(sfx, riser(), 17.4 - 0.8, 0.45); place(sfx, boom(), 17.4, 0.9)
place(sfx, thud(), at("roz"), 0.6)
for w in ("hawai", "labs", "phone"): place(sfx, pop(), at(w), 0.7)
place(sfx, chime(), 25.55, 0.6)

# ---------------- voice and mix ----------------
narr = Path(sys.argv[1])
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(narr), "-af", f"adelay={int(LEAD * 1000)},apad,aresample={SR},loudnorm=I=-16:TP=-1.5:LRA=11", "-t", str(TOTAL), "-ac", "1", "-ar", str(SR), str(W / "stem-voice.wav")], check=True)
sf.write(W / "stem-music.wav", (music / (np.abs(music).max() + 1e-9) * 0.8).astype(np.float32), SR)
sf.write(W / "stem-sfx.wav", (sfx / (np.abs(sfx).max() + 1e-9) * 0.8).astype(np.float32), SR)
fc = ("[1:a]lowpass=f=2400,aecho=0.8:0.6:120|260:0.25|0.15,volume=0.22[mus];"
      "[0:a]asplit=2[v][vsc];[mus][vsc]sidechaincompress=threshold=0.03:ratio=5:attack=15:release=350[duck];"
      "[2:a]volume=0.55[fx];[v][duck][fx]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[out]")
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(W / "stem-voice.wav"), "-i", str(W / "stem-music.wav"), "-i", str(W / "stem-sfx.wav"),
                "-filter_complex", fc, "-map", "[out]", "-ar", str(SR), "-ac", "1", str(W / "voice-mix.wav")], check=True)
print("wrote", W / "voice-mix.wav")
