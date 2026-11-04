#!/usr/bin/env bash
# IV-AI's robot voice: a clean TTS voice made into a cute, clear animated-robot voice (free, local ffmpeg).
# Usage: robot_voice.sh <in.wav|mp3> <out.wav> [preset]   presets: cute (default), bright, light
#   cute   : +3 semitones with the formants moved too (a smaller "body", Doraemon-like brightness), a very short
#            metallic comb (flanger), a touch of presence; stays clear enough for Hindi words
#   bright : +4 semitones, a little more metal (for excited lines)
#   light  : +2 semitones, almost no metal (for long explanations)
set -euo pipefail
in="$1"; out="$2"; preset="${3:-cute}"
case "$preset" in
  cute)   P=1.189; FL="flanger=delay=1.2:depth=1.1:regen=-12:width=60:speed=0.6"; EQ="equalizer=f=3200:t=q:w=1.0:g=3" ;;
  bright) P=1.26;  FL="flanger=delay=0.9:depth=1.4:regen=-6:width=70:speed=0.8";  EQ="equalizer=f=3500:t=q:w=1.0:g=4" ;;
  light)  P=1.122; FL="flanger=delay=1.5:depth=0.6:regen=-18:width=40:speed=0.4"; EQ="equalizer=f=3000:t=q:w=1.0:g=2" ;;
  *) echo "unknown preset $preset" >&2; exit 2 ;;
esac
ffmpeg -y -v error -i "$in" -af "aresample=48000,rubberband=pitch=${P}:formant=shifted:transients=crisp,${FL},${EQ},highpass=f=120,alimiter=limit=0.95" -ar 48000 -ac 1 "$out"
