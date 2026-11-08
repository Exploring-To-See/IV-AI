#!/bin/bash
# $1 video, $2 music file ("none" for SFX only), $3 out
V=$1; M=$2; O=$3; A=$(dirname $0)/aud
if [ "$M" = none ]; then MUS="anullsrc=r=48000:cl=stereo,atrim=0:15[m]"; IN=""; else IN="-i $M"; fi
SFX="-i $A/rapid_crackle.mp3 -i $A/crackle_burst.mp3 -i $A/airburst.mp3 -i $A/whoosh_impact.mp3 -i $A/chime.mp3"
if [ "$M" = none ]; then
 FC="anullsrc=r=48000:cl=stereo,atrim=0:15[m];[1:a]volume=-8dB,adelay=480|480[c1];[2:a]volume=-13dB,adelay=900|900[c2];[3:a]volume=-9dB,adelay=3630|3630[fw];[4:a]volume=-7dB,adelay=6850|6850[wi];[5:a]volume=-11dB,adelay=9800|9800[ch]"
 ffmpeg -hide_banner -loglevel error -y -i $V $SFX -filter_complex "$FC;[m][c1][c2][fw][wi][ch]amix=inputs=6:normalize=0,atrim=0:15,loudnorm=I=-16:TP=-2,aresample=48000[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart -t 15 $O
else
 FC="[1:a]atrim=0:15.5,asetpts=PTS-STARTPTS,afade=t=in:d=0.3,afade=t=out:st=13.8:d=1.2[m];[2:a]volume=-11dB,adelay=480|480[c1];[3:a]volume=-16dB,adelay=900|900[c2];[4:a]volume=-12dB,adelay=3630|3630[fw];[5:a]volume=-10dB,adelay=6850|6850[wi];[6:a]volume=-13dB,adelay=9800|9800[ch]"
 ffmpeg -hide_banner -loglevel error -y -i $V $IN $SFX -filter_complex "$FC;[m][c1][c2][fw][wi][ch]amix=inputs=6:normalize=0,atrim=0:15,loudnorm=I=-13.5:TP=-2,alimiter=limit=0.79:level=false,aresample=48000[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart -t 15 $O
fi
ffmpeg -hide_banner -i $O -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2
