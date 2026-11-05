#!/usr/bin/env bash
# IV-AI's robot voice: a clean TTS voice made into a cute, clear animated-robot voice (free, local ffmpeg).
# Usage: robot_voice.sh <in.wav|mp3> <out.wav> [preset] [tempo]   (tempo 1.0 = unchanged; 1.12 = 12% faster, same pitch)
# The "clean" chain (voice research, 5 Nov 2026, research/voices/brahmand-voices-2026-11/REPORT.md): pitch up with the
# formants moved too (a smaller body), a fixed 7 ms comb and a faint 55 Hz buzz for the metal, presence EQ. It kept
# Hindi consonants clearer than the old flanger presets in a speech-to-text check.
#   clean0 : no pitch shift (for bases that are already high, e.g. Sarvam ashok_hi_character)   [default]
#   clean2 : +2 semitones, lighter texture (long explanations)
#   clean4 : +4 semitones (adult bases)
#   clean6 : +6 semitones, more texture (excited one-liners, hooks)
#   beep   : heavy robot, for SFX and one-word beats only
set -euo pipefail
in="$1"; out="$2"; preset="${3:-clean0}"; T="${4:-1.0}"
case "$preset" in
  clean0) P=1.0;   D=0.22; B=0.15; F=55; X="" ;;
  clean2) P=1.122; D=0.18; B=0.10; F=55; X="" ;;
  clean4) P=1.26;  D=0.22; B=0.15; F=55; X="" ;;
  clean6) P=1.414; D=0.25; B=0.18; F=60; X="" ;;
  beep)   P=1.0;   D=0.35; B=0.5;  F=70; X=",acrusher=bits=8:mode=log:aa=1:mix=0.4" ;;
  *) echo "unknown preset $preset" >&2; exit 2 ;;
esac
A=$(python3 -c "print(1-$B)")
ffmpeg -y -v error -i "$in" -af "aresample=48000,rubberband=pitch=${P}:tempo=${T}:formant=shifted:pitchq=quality:transients=crisp,highpass=f=120,aecho=0.8:0.45:7:${D},aeval='val(0)*(${A}+${B}*sin(2*PI*${F}*t))':c=same${X},equalizer=f=3200:t=q:w=1.2:g=3,highshelf=f=7000:g=2,alimiter=limit=0.9" -ar 48000 -ac 1 "$out"
