#!/bin/sh
# Builds assets/audio/style-frame-mix.wav (48 kHz stereo, about -16 LUFS, true peak -1.5 dBTP): the room, a soft pad, the draw sounds and the two Kokoro lines.
# Needs ffmpeg on PATH. Run from the style-frame folder after src/voices.py and the two fx passes in README.md.
cd "$(dirname "$0")/.." || exit 1
ISHU_AT=1000   # ms
IVAI_AT=3500
ffmpeg -y -loglevel error \
 -i assets/audio/ishu-fx.wav -i assets/audio/ivai-fx.wav \
 -f lavfi -i "anoisesrc=d=15:c=pink:r=48000:a=0.5" \
 -f lavfi -i "aevalsrc='0.5*sin(2*PI*110*t)+0.4*sin(2*PI*164.81*t)+0.3*sin(2*PI*220*t)+0.18*sin(2*PI*329.63*t)':d=15:s=48000" \
 -f lavfi -i "aevalsrc='if(between(t,0,3),0.55*sin(2*PI*(620+120*t)*t),0)':d=3:s=48000" \
 -f lavfi -i "aevalsrc='0.5*sin(2*PI*880*t)*exp(-t*5)+0.35*sin(2*PI*1318.5*t)*exp(-t*4)':d=1.6:s=48000" \
 -f lavfi -i "aevalsrc='0.4*sin(2*PI*392*t)*exp(-t*7)+0.3*sin(2*PI*587.3*t)*exp(-t*6)':d=0.9:s=48000" \
 -filter_complex "\
[0:a]aresample=48000,volume=1.0,adelay=${ISHU_AT}|${ISHU_AT}[v1];\
[1:a]aresample=48000,volume=0.95,adelay=${IVAI_AT}|${IVAI_AT}[v2];\
[2:a]lowpass=f=420,volume=0.10,tremolo=f=0.18:d=0.5[room];\
[3:a]lowpass=f=900,tremolo=f=0.25:d=0.35,aecho=0.8:0.5:350|620:0.35|0.25,volume=0.050,afade=t=in:st=0:d=2.5,afade=t=out:st=13:d=2[pad];\
[4:a]lowpass=f=2400,tremolo=f=9:d=0.45,volume=0.040,afade=t=in:st=0:d=0.3,afade=t=out:st=2.6:d=0.4,adelay=5400|5400[draw1];\
[4:a]asetrate=48000*0.84,aresample=48000,lowpass=f=2000,tremolo=f=11:d=0.5,volume=0.040,afade=t=in:st=0:d=0.3,afade=t=out:st=2.6:d=0.4,adelay=8600|8600[draw2];\
[5:a]lowpass=f=4000,volume=0.16,adelay=11000|11000[chime];\
[6:a]volume=0.14,adelay=8900|8900[pop];\
[v1][v2][room][pad][draw1][draw2][chime][pop]amix=inputs=8:normalize=0:duration=longest,atrim=0:15,apad=whole_dur=15,\
aresample=48000,aformat=channel_layouts=stereo,atrim=0:15,afade=t=out:st=14.2:d=0.8[out]" \
 -map "[out]" -ar 48000 -ac 2 assets/audio/mix-raw.wav
# two-pass loudnorm: measure, then apply linear
M=$(ffmpeg -hide_banner -nostats -i assets/audio/mix-raw.wav -af loudnorm=I=-16:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/{/,/}/p')
IL=$(echo "$M" | grep input_i | sed 's/[^0-9.-]//g'); TPK=$(echo "$M" | grep input_tp | sed 's/[^0-9.-]//g'); LR=$(echo "$M" | grep input_lra | sed 's/[^0-9.-]//g'); TH=$(echo "$M" | grep input_thresh | sed 's/[^0-9.-]//g'); OF=$(echo "$M" | grep target_offset | sed 's/[^0-9.-]//g')
ffmpeg -y -loglevel error -i assets/audio/mix-raw.wav -af "loudnorm=I=-16:TP=-1.5:LRA=11:measured_I=$IL:measured_TP=$TPK:measured_LRA=$LR:measured_thresh=$TH:offset=$OF:linear=true" -ar 48000 assets/audio/style-frame-mix.wav
rm assets/audio/mix-raw.wav
ffmpeg -hide_banner -nostats -i assets/audio/style-frame-mix.wav -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:|LRA:" | tail -3
