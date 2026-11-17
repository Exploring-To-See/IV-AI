# Word timings for any voice track (theirs or ours) in the same JSON shape as HeyGen's words.json,
# so delivery.py can measure it. Usage: python -I whisper_words.py <audio> <out.json> [language, e.g. en or hi]
# Needs: pip install faster-whisper numpy, and ffmpeg on PATH. Runs locally; nothing is uploaded.
import json, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
audio, out = sys.argv[1], sys.argv[2]
lang = sys.argv[3] if len(sys.argv) > 3 else None
m = WhisperModel("small", device="cpu", compute_type="int8")
# decode with ffmpeg (avoids PyAV version clashes), 16 kHz mono float32
pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", audio, "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
segs, info = m.transcribe(np.frombuffer(pcm, np.float32), language=lang, word_timestamps=True, vad_filter=False)
words = []
for s in segs:
    for w in s.words:
        words.append({"text": w.word.strip(), "start_time": round(w.start, 3), "end_time": round(w.end, 3)})
json.dump({"duration": info.duration, "words": words}, open(out, "w", encoding="utf-8"), ensure_ascii=False)
print(len(words), "words ->", out)
