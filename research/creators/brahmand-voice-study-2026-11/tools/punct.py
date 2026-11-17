# Pause after each punctuation mark in a TTS text, from the take's word timings. Usage: python -I punct.py <tts.txt> <words.json>
import json,re,sys
txt=open(sys.argv[1]).read().strip(); W=json.load(open(sys.argv[2]))['words']
toks=[]
for raw in re.split(r'\s+',txt):
    parts=re.split(r'-',raw)
    for k,p in enumerate(parts):
        end=re.findall(r'[।.?!:,]+$',p); core=re.sub(r'[।.?!:,"“”]','',p)
        if not core: 
            if toks and end: toks[-1][1]=end[0]
            continue
        toks.append([core, end[0] if (end and k==len(parts)-1) else ''])
print(len(toks),len(W))
if len(toks)!=len(W):
    for i,(a,b) in enumerate(zip(toks,W)):
        if a[0]!=b['text']: print('mismatch at',i,a,b['text']); break
from collections import defaultdict
d=defaultdict(list)
for i in range(min(len(toks),len(W))-1):
    g=W[i+1]['start_time']-W[i]['end_time']
    if toks[i][1]: d[toks[i][1]].append(round(g,2))
for k,v in d.items():
    import statistics as s
    print(repr(k),'n',len(v),'none(<0.25)',sum(x<0.25 for x in v),'mean %.2f'%s.mean(v), sorted(v))
