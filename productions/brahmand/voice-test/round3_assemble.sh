#!/usr/bin/env bash
# Voice test round 3: split the HeyGen takes into lines, robot-process IV-AI, assemble 7 dialogues (Reel 1 opening).
set -euo pipefail
D="$(cd "$(dirname "$0")" && pwd)"; R="$D/round3/raw"; O="$D/round3"; T="$R/tmp"; mkdir -p "$T"
ROBOT="$D/../../../templates/brahmand-kit/tools/robot_voice.sh"
cut() { ffmpeg -y -v error -i "$1" -ss "$2" -to "$3" -ar 48000 -ac 1 "$4"; }
# HeyGen takes: three lines each, cut at the middle of the breaks (word timings)
cut "$R/hg-ishu-sunnysahil.wav" 0 3.0 "$T/ishu-sunnysahil-1.wav"; cut "$R/hg-ishu-sunnysahil.wav" 3.0 6.84 "$T/ishu-sunnysahil-3.wav"; cut "$R/hg-ishu-sunnysahil.wav" 6.84 11.73 "$T/ishu-sunnysahil-5.wav"
cut "$R/hg-ishu-viraj.wav" 0 2.88 "$T/ishu-viraj-1.wav"; cut "$R/hg-ishu-viraj.wav" 2.88 6.4 "$T/ishu-viraj-3.wav"; cut "$R/hg-ishu-viraj.wav" 6.4 11.31 "$T/ishu-viraj-5.wav"
cut "$R/hg-ivai-rick.wav" 0 4.23 "$T/ivai-rick-0.wav"; cut "$R/hg-ivai-rick.wav" 4.23 7.96 "$T/ivai-rick-2.wav"; cut "$R/hg-ivai-rick.wav" 7.96 11.31 "$T/ivai-rick-4.wav"
for s in aditya_hi_conversational shubh_hi_stories_mixed sunny_hi_reels; do for i in 1 3 5; do cp "$R/ishu-$s-$i.wav" "$T/ishu-$s-$i.wav"; done; done
# IV-AI: robot presets (ashok is already high: clean0; adult bases: clean4)
for i in 0 2 4; do
  "$ROBOT" "$R/ivai-ashok_hi_character-$i.wav" "$T/ivai-ashok-$i.wav" clean0
  "$ROBOT" "$R/ivai-anand_hi_documentary-$i.wav" "$T/ivai-anand-$i.wav" clean4
  "$ROBOT" "$T/ivai-rick-$i.wav" "$T/ivai-rickbot-$i.wav" clean4
done
trim() { ffmpeg -y -v error -i "$1" -af "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,apad=pad_dur=0.3" -ar 48000 -ac 1 "$2"; }
dialog() { # name ishu ivai
  local list="$T/$1.txt"; : > "$list"
  for i in 0 1 2 3 4 5; do
    if [ $((i % 2)) -eq 0 ]; then src="$T/ivai-$3-$i.wav"; else src="$T/ishu-$2-$i.wav"; fi
    trim "$src" "$T/$1-$i.wav"; echo "file '$T/$1-$i.wav'" >> "$list"
  done
  ffmpeg -y -v error -f concat -safe 0 -i "$list" -af "loudnorm=I=-14:TP=-1.5:LRA=11" -ar 48000 -ac 1 -b:a 160k "$O/$1.mp3"
}
dialog "A-ishu-sunnysahil-x-ivai-ashok-robot" sunnysahil ashok
dialog "B-ishu-viraj-x-ivai-ashok-robot" viraj ashok
dialog "C-ishu-aditya-x-ivai-ashok-robot" aditya_hi_conversational ashok
dialog "D-ishu-shubh-stories-x-ivai-ashok-robot" shubh_hi_stories_mixed ashok
dialog "E-ishu-sunny-reels-x-ivai-ashok-robot" sunny_hi_reels ashok
dialog "F-ishu-sunnysahil-x-ivai-rick-robot" sunnysahil rickbot
dialog "G-ishu-sunnysahil-x-ivai-anand-robot" sunnysahil anand
