"""Reel breakdown: everything you need to study a short video, made locally.

Usage:  python breakdown.py <video.mp4> [--out DIR] [--no-transcript] [--whisper-model small]
Writes into DIR (default: <video dir>/breakdown):
  contact-1fps.jpg      1 frame per second, timestamped, 8 columns
  hook-2fps.jpg         first 12 s at 2 fps, larger (the hook is where the craft is)
  cuts.txt              scene cuts (ffmpeg scene > 0.2, grouped within 0.5 s) and average shot length
  audio.txt             integrated loudness, LRA, true peak, and silences (-35 dB, 0.4 s)
  transcript.txt        timed lines from a local faster-whisper run (nothing leaves the machine)
  summary.json          all of the above as data
Needs ffmpeg on PATH. Transcript needs `pip install faster-whisper` (optional).
Never uploads anything. Keep GEMINI_API_KEY unset when you use the watch skill alongside it.
"""
from __future__ import annotations

import argparse, json, re, subprocess, sys, wave
from pathlib import Path

FONT_CANDIDATES = ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", "C:/Windows/Fonts/arialbd.ttf", "/System/Library/Fonts/Supplemental/Arial Bold.ttf"]


def run(args: list[str]) -> str:
    return subprocess.run(args, capture_output=True, text=True).stderr


def font_opt() -> str:
    for f in FONT_CANDIDATES:
        if Path(f).exists():
            return "fontfile=" + f.replace(":", "\\:") + ":"
    return ""


def probe(video: Path) -> dict:
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_type,width,height,r_frame_rate", "-of", "json", str(video)], capture_output=True, text=True).stdout
    d = json.loads(out)
    v = next((s for s in d["streams"] if s["codec_type"] == "video"), {})
    n, den = (v.get("r_frame_rate", "0/1").split("/") + ["1"])[:2]
    return {"duration": float(d["format"]["duration"]), "width": v.get("width"), "height": v.get("height"), "fps": round(float(n) / float(den or 1), 2), "audio": any(s["codec_type"] == "audio" for s in d["streams"])}


def sheets(video: Path, out: Path, duration: float) -> None:
    f = font_opt()
    rows = max(1, int(duration // 8) + 1)
    stamp = f"drawtext={f}text='%{{pts\\:hms}}':x=6:y=6:fontsize=20:fontcolor=yellow:box=1:boxcolor=black@0.7"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(video), "-vf", f"fps=1,scale=270:-1,{stamp},tile=8x{rows}:padding=4:color=white", "-frames:v", "1", str(out / "contact-1fps.jpg")])
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-t", "12", "-i", str(video), "-vf", f"fps=2,scale=360:-1,{stamp.replace('fontsize=20', 'fontsize=22')},tile=6x4:padding=4:color=white", "-frames:v", "1", str(out / "hook-2fps.jpg")])


def cuts(video: Path) -> list[float]:
    err = run(["ffmpeg", "-v", "info", "-i", str(video), "-vf", "select='gt(scene,0.2)',showinfo", "-an", "-f", "null", "-"])
    ts = [float(x) for x in re.findall(r"pts_time:([0-9.]+)", err)]
    grouped, last = [], -9.0
    for t in ts:
        if t - last > 0.5:
            grouped.append(round(t, 2))
        last = t
    return grouped


def audio(video: Path) -> dict:
    e = run(["ffmpeg", "-hide_banner", "-i", str(video), "-af", "ebur128=peak=true", "-f", "null", "-"])
    summary = e[e.rfind("Summary:"):]
    get = lambda k: (re.search(k + r":\s*(-?[0-9.]+)", summary) or [None, None])[1]
    s = run(["ffmpeg", "-hide_banner", "-i", str(video), "-af", "silencedetect=n=-35dB:d=0.4", "-f", "null", "-"])
    starts = [float(x) for x in re.findall(r"silence_start: ([0-9.]+)", s)]
    ends = [float(x) for x in re.findall(r"silence_end: ([0-9.]+)", s)]
    return {"integrated_lufs": get("I"), "lra_lu": get("LRA"), "true_peak_dbfs": get("Peak"), "silences": [[round(a, 2), round(b, 2)] for a, b in zip(starts, ends)]}


def transcript(video: Path, out: Path, model_name: str) -> list[list]:
    try:
        from faster_whisper import WhisperModel
        import numpy as np
    except ImportError:
        return []
    wav = out / "audio16k.wav"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(video), "-ac", "1", "-ar", "16000", str(wav)])
    w = wave.open(str(wav))
    a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(np.float32) / 32768
    segs, info = WhisperModel(model_name, device="cpu", compute_type="int8").transcribe(a, word_timestamps=True)
    words = [[round(x.start, 2), round(x.end, 2), x.word.strip()] for s in segs for x in (s.words or [])]
    wav.unlink(missing_ok=True)
    return words


def lines(words: list[list]) -> list[str]:
    out, cur, t0 = [], [], None
    for s, e, w in words:
        t0 = s if t0 is None else t0
        cur.append(w)
        if (w.endswith((".", "?", "!")) and len(cur) > 2) or len(cur) >= 12:
            out.append(f"{t0:6.2f}-{e:6.2f}  {' '.join(cur)}"); cur, t0 = [], None
    if cur:
        out.append(f"{t0:6.2f}-        {' '.join(cur)}")
    return out


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("video"); ap.add_argument("--out"); ap.add_argument("--no-transcript", action="store_true"); ap.add_argument("--whisper-model", default="small")
    a = ap.parse_args()
    video = Path(a.video).resolve()
    out = Path(a.out) if a.out else video.parent / "breakdown"
    out.mkdir(parents=True, exist_ok=True)
    info = probe(video)
    sheets(video, out, info["duration"])
    c = cuts(video)
    shots = len(c) + 1
    info["cuts"], info["average_shot_s"] = c, round(info["duration"] / shots, 2)
    (out / "cuts.txt").write_text(f"{len(c)} cuts, average shot {info['average_shot_s']} s\n" + " ".join(f"{t:.2f}" for t in c) + "\n")
    if info["audio"]:
        info["loudness"] = audio(video)
        L = info["loudness"]
        (out / "audio.txt").write_text(f"Integrated {L['integrated_lufs']} LUFS, LRA {L['lra_lu']} LU, true peak {L['true_peak_dbfs']} dBFS\nSilences (-35 dB, >=0.4 s): {L['silences']}\n")
        if not a.no_transcript:
            w = transcript(video, out, a.whisper_model)
            info["words"] = w
            (out / "transcript.txt").write_text("\n".join(lines(w)) + "\n" if w else "(no transcript: pip install faster-whisper, or no speech)\n")
    (out / "summary.json").write_text(json.dumps(info, indent=1))
    print(f"{video.name}: {info['duration']:.1f}s {info['width']}x{info['height']} @{info['fps']}fps, {len(c)} cuts (avg shot {info['average_shot_s']}s) -> {out}")


if __name__ == "__main__":
    sys.exit(main())
