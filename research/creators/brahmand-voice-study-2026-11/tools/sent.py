# Per-sentence rate, pitch level and range, contour similarity and final falls. Usage: python -I sent.py <tts.txt> <words.json> <audio>
import json,re,sys,numpy as np,parselmouth
txt=open(sys.argv[1]).read().strip(); W=json.load(open(sys.argv[2]))['words']
toks=[]
for raw in re.split(r'\s+',txt):
    parts=raw.split('-')
    for k,p in enumerate(parts):
        end=re.findall(r'[।.?!:]+$',p); core=re.sub(r'[।.?!:,"“”]','',p)
        if not core:
            if toks and end: toks[-1][1]=end[0]
            continue
        toks.append([core, end[0] if (end and k==len(parts)-1) else ''])
snd=parselmouth.Sound(sys.argv[3]); p=snd.to_pitch(0.01,70,400); f0=p.selected_array['frequency']; t=p.xs()
ref=np.median(f0[f0>0])
sents=[];s=0
for i,(w,e) in enumerate(toks):
    if e in ('।','.','?','!') or i==len(toks)-1: sents.append((s,i)); s=i+1
contours=[]
rows=[]
for a,b in sents:
    t0,t1=W[a]['start_time'],W[b]['end_time']; n=b-a+1
    m=(t>=t0)&(t<=t1)&(f0>0); seg=12*np.log2(f0[m]/ref)
    if len(seg)<15: continue
    r=n/(t1-t0); rows.append((r,np.median(seg),np.percentile(seg,90)-np.percentile(seg,10)))
    x=np.interp(np.linspace(0,len(seg)-1,20),np.arange(len(seg)),seg); contours.append(x-x.mean())
    print(f"{t0:6.1f} {n:3d}w {r:4.2f}w/s med{np.median(seg):+5.1f}st rng{rows[-1][2]:4.1f}  "+' '.join(x[0] for x in toks[a:b+1])[:70])
R=np.array(rows); print("sentences",len(R),"rate mean %.2f CV %.2f; median-pitch SD %.2f st; range mean %.1f"%(R[:,0].mean(),R[:,0].std()/R[:,0].mean(),R[:,1].std(),R[:,2].mean()))
C=np.array(contours); cc=np.corrcoef(C); iu=np.triu_indices(len(C),1); print("mean pairwise contour correlation %.2f"%cc[iu].mean())
# share of sentences ending with falling final third
falls=[i for i,c in enumerate(C) if not c[-4:].mean()<c[:-4].mean()-1]; print("sentences NOT ending in a fall >1 st:",len(falls),"of",len(C),"idx",falls)
