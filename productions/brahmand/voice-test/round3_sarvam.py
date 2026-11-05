"""Voice test round 3 (5 Nov 2026): Reel 1 v3's opening exchange in candidate Sarvam voices.
Run: python productions/brahmand/voice-test/round3_sarvam.py   (reads SARVAM_API_KEY from .env; never prints it)"""
import base64, json, os, subprocess
from pathlib import Path
import requests
ROOT = Path(__file__).resolve().parents[3]; OUT = Path(__file__).resolve().parent / "round3" / "raw"; OUT.mkdir(parents=True, exist_ok=True)
for line in (ROOT / ".env").read_text().splitlines():
    if line.startswith("SARVAM_API_KEY="): KEY = line.split("=", 1)[1].strip()
S = json.loads((ROOT / "productions/brahmand/scripts/ep01-parts/voice-v3/part1.short.json").read_text(encoding="utf-8"))
LINES = S["lines"][:6]
VOICES = {"ishu": [("aditya_hi_conversational", 1.05), ("shubh_hi_stories_mixed", 1.05), ("sunny_hi_reels", 1.05)],
          "ivai": [("ashok_hi_character", 1.0), ("anand_hi_documentary", 1.0)]}
chars = 0
for who, cands in VOICES.items():
    for spk, pace in cands:
        for i, ln in enumerate(LINES):
            if ln["who"] != who: continue
            text = " ".join(ln["tts"]); f = OUT / f"{who}-{spk}-{i}.wav"
            if f.exists(): continue
            r = requests.post("https://api.sarvam.ai/text-to-speech", timeout=120, headers={"api-subscription-key": KEY, "Content-Type": "application/json"},
                              json={"text": text, "language_code": "hi-IN", "model": "bulbul:v4-flash", "speaker": spk, "pace": pace, "speech_sample_rate": 48000})
            r.raise_for_status(); f.write_bytes(base64.b64decode(r.json()["audios"][0])); chars += len(text)
print(json.dumps({"characters_sent": chars, "approx_cost_inr": round(chars / 1000 * 2, 2)}))
