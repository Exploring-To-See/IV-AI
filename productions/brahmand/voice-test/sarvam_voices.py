"""Sarvam Bulbul voice test for IV-AI Brahmand: candidate voices for Ishu and IV-AI, then one short dialogue.

Run from the repo root (PowerShell):  python productions/brahmand/voice-test/sarvam_voices.py [dialogue ISHU_VOICE IVAI_VOICE]
Reads SARVAM_API_KEY from the environment or the repo's .env; never prints it. Paid: about Rs 1 per 1,000 characters
(CHANNEL.md section 7); the full candidate run is about 1,100 characters.
"""
import base64
import json
import os
import subprocess
import sys
from pathlib import Path

import requests

ROOT = Path(__file__).resolve().parents[3]
OUT = Path(__file__).resolve().parent / "samples"
env_file = ROOT / ".env"
if not os.environ.get("SARVAM_API_KEY") and env_file.exists():
    for line in env_file.read_text().splitlines():
        if line.startswith("SARVAM_API_KEY="):
            os.environ["SARVAM_API_KEY"] = line.split("=", 1)[1].strip()
KEY = os.environ.get("SARVAM_API_KEY")
if not KEY:
    raise SystemExit("SARVAM_API_KEY is not set: add it to .env or the environment.")

MODEL = "bulbul:v4-flash"
# Lines from Episode 1 Part 1 (scripts/ep01-parts/voice/part1.short.json), Devanagari with English words kept English.
ISHU_LINE = "क्यों? इतने बड़े scientist की party में, एक भी guest नहीं आया? Wait... time travel सच में possible है?"
IVAI_LINE = "स्टीफ़न हॉकिंग ने एक party रखी। और एक भी मेहमान नहीं आया। क्योंकि invitation, party ख़त्म होने के बाद भेजे गए थे।"
CANDIDATES = {
    "ishu": ["rahul_hi_conversational", "aditya_hi_conversational", "kabir_hi_conversational", "sunny_hi_reels"],
    "ivai": ["anand_hi_documentary", "mahesh_hi_documentary", "ashok_hi_character", "advait_hi_character"],
}
DIALOGUE = [
    ("ivai", "स्टीफ़न हॉकिंग ने एक party रखी। और एक भी मेहमान नहीं आया।"),
    ("ishu", "क्यों? इतने बड़े scientist की party में, कोई नहीं आया?"),
    ("ivai", "क्योंकि invitation, party ख़त्म होने के बाद भेजे गए थे। सिर्फ़ future से आने वाले ही पहुँच सकते थे।"),
    ("ishu", "मतलब... time travel का test? ये तो genius है!"),
]
chars = 0


def tts(text, speaker, path, pace=1.0):
    global chars
    r = requests.post("https://api.sarvam.ai/text-to-speech", timeout=120,
                      headers={"api-subscription-key": KEY, "Content-Type": "application/json"},
                      json={"text": text, "language_code": "hi-IN", "model": MODEL, "speaker": speaker, "pace": pace, "speech_sample_rate": 24000})
    if r.status_code != 200:
        raise SystemExit(f"{speaker}: HTTP {r.status_code} {r.text[:300]}")
    chars += len(text)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_bytes(base64.b64decode(r.json()["audios"][0]))
    return path


def loudnorm(src, dst):
    """-14 LUFS, saved as a 160 kbps mp3 (small enough to play on a phone)"""
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(src), "-af", "loudnorm=I=-14:TP=-1.5:LRA=11", "-ar", "48000", "-ac", "1", "-b:a", "160k", str(dst)], check=True)


if len(sys.argv) > 1 and sys.argv[1] == "dialogue":
    ishu_v, ivai_v = sys.argv[2], sys.argv[3]
    parts = []
    for i, (who, line) in enumerate(DIALOGUE):
        raw = tts(line, ishu_v if who == "ishu" else ivai_v, OUT / "dialogue" / f"{i:02d}-{who}.wav", pace=1.05 if who == "ishu" else 0.95)
        parts.append(raw)
    lst = OUT / "dialogue" / "list.txt"
    lst.write_text("".join(f"file '{p.name}'\n" for p in parts))
    joined = OUT / "dialogue" / "joined.wav"
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst), "-af", "apad=pad_dur=0.25", str(joined)], check=True)
    loudnorm(joined, OUT / f"dialogue-{ishu_v}-x-{ivai_v}.mp3")
else:
    for who, line in (("ishu", ISHU_LINE), ("ivai", IVAI_LINE)):
        for v in CANDIDATES[who]:
            raw = tts(line, v, OUT / "raw" / f"{who}-{v}.wav", pace=1.05 if who == "ishu" else 0.95)
            loudnorm(raw, OUT / f"{who}-{v}.mp3")
            print("ok", who, v)
print(json.dumps({"characters_sent": chars, "approx_cost_inr": round(chars / 1000, 2)}))
