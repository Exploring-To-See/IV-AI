"""Kokoro (free, local, Apache-2.0) speaks the two lines; writes assets/audio/{ishu,ivai}.wav and src/lines.json.
Voices: Ishu hm_psi 1.04, IV-AI hf_beta 1.0 (the two Hindi voices not used by Tara, Pathik, Botu or Dadi).
Run (from this folder, in the Kokoro venv):  python src/voices.py"""
import json, sys, numpy as np, soundfile as sf, os
from kokoro import KPipeline
os.makedirs('assets/audio', exist_ok=True)
LINES = {'ishu': {'voice': 'hm_psi', 'speed': 1.04, 'text': 'नमस्ते! मैं ईशु।'},
         'ivai': {'voice': 'hf_beta', 'speed': 1.0, 'text': 'और मैं, आई वी, ए आई!'}}
variants = json.loads(sys.argv[1]) if len(sys.argv) > 1 else {}
p = KPipeline(lang_code='h', repo_id='hexgrad/Kokoro-82M')
meta = {}
for who, c in LINES.items():
    text = variants.get(who, c['text'])
    chunks = [a.numpy() for _, _, a in p(text, voice=c['voice'], speed=c['speed'])]
    a = np.concatenate(chunks)
    sf.write(f'assets/audio/{who}.wav', a, 24000)
    meta[who] = {**c, 'text': text, 'seconds': round(len(a) / 24000, 3)}
    print(who, meta[who])
json.dump(meta, open('src/lines.json', 'w'), ensure_ascii=False, indent=1)
