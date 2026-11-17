# Delivery metrics for one voice track: pace, pauses, run length, pitch (Praat via parselmouth), loudness spread.
# Usage: python -I delivery.py <audio> <words.json>   (words.json = HeyGen create_speech timings, or whisper_words.py output)
# Needs: pip install praat-parselmouth numpy
import json, sys, statistics as st, numpy as np, parselmouth
mp3, wj = sys.argv[1], sys.argv[2]
W = json.load(open(wj))['words']
dur = W[-1]['end_time'] - W[0]['start_time']
words = [w for w in W if w['text'].strip() and any(c.isalnum() for c in w['text'])]
n = len(words)
print(f"tokens {n}, span {dur:.1f}s, rate {n/dur*60:.0f} wpm, {n/dur:.2f} w/s")
gaps = [words[i+1]['start_time']-words[i]['end_time'] for i in range(n-1)]
g = np.array(gaps)
print("gaps >=0.25s:", int((g>=0.25).sum()), " >=0.5s:", int((g>=0.5).sum()), " >=0.8s:", int((g>=0.8).sum()), " max", round(g.max(),2))
big = g[g>=0.25]; print("pause len (>=0.25) mean %.2f sd %.2f min %.2f max %.2f" % (big.mean(), big.std(), big.min(), big.max()))
# runs between pauses >=0.25s
runs=[];c=1
for x in gaps:
    if x>=0.25: runs.append(c); c=1
    else: c+=1
runs.append(c); print("mean words per run %.1f (sd %.1f)" % (np.mean(runs), np.std(runs)))
# pitch
snd = parselmouth.Sound(mp3)
p = snd.to_pitch(time_step=0.01, pitch_floor=70, pitch_ceiling=400)
f0 = p.selected_array['frequency']; t = p.xs()
v = f0[f0>0]
st_ = 12*np.log2(v/np.median(v))
print("F0 median %.0f Hz, SD %.2f st, PVQ(sd/mean) %.3f, 5-95%% range %.1f st" % (np.median(v), st_.std(), v.std()/v.mean(), np.percentile(st_,95)-np.percentile(st_,5)))
inten = snd.to_intensity(minimum_pitch=70); iv = inten.values[0]; iv = iv[iv>50]
print("intensity SD %.1f dB" % iv.std())
# per sentence: split at gaps >=0.35 following sentence enders unknown; use runs at >=0.35
segs=[]; s=0
for i,x in enumerate(gaps):
    if x>=0.35: segs.append((s,i)); s=i+1
segs.append((s,n-1))
rates=[];ranges=[];means=[]
for a,b in segs:
    t0,t1=words[a]['start_time'],words[b]['end_time']
    if t1-t0<0.8: continue
    rates.append((b-a+1)/(t1-t0))
    m=(t>=t0)&(t<=t1)&(f0>0); seg=f0[m]
    if len(seg)>20:
        s2=12*np.log2(seg/np.median(v)); ranges.append(np.percentile(s2,90)-np.percentile(s2,10)); means.append(np.median(s2))
print("phrases %d: rate mean %.2f w/s, CV %.2f; phrase pitch range (10-90) mean %.1f st sd %.1f; phrase median pitch sd %.2f st" % (len(rates), np.mean(rates), np.std(rates)/np.mean(rates), np.mean(ranges), np.std(ranges), np.std(means)))
