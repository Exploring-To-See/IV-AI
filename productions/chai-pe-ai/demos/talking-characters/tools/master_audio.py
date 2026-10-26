"""Master the dialogue: two-pass ffmpeg loudnorm to -14 LUFS integrated, true peak <= -1.5 dBTP, 48 kHz stereo.

Reads audio/mix-raw.wav, writes assets/dialogue.wav (the track the composition plays) and prints the
measured loudness of the result plus a silence report, so the mix can be checked without listening.

Run (from this demo folder):  python tools/master_audio.py      Needs ffmpeg on PATH (winget install Gyan.FFmpeg).
"""
import json, re, subprocess, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent.parent
TARGET = dict(I=-14.0, TP=-1.5, LRA=11.0)


def ff(args):
    return subprocess.run(["ffmpeg", "-hide_banner", "-nostats", *args], capture_output=True, text=True).stderr


def main():
    src, out = HERE / "audio" / "mix-raw.wav", HERE / "assets" / "dialogue.wav"
    out.parent.mkdir(exist_ok=True)
    # dual-mono stereo first: players and the HyperFrames render output stereo, and a mono file measured
    # as mono reads 3 dB quieter than the same file played on two channels
    flt = "pan=stereo|c0=c0|c1=c0,loudnorm=I={I}:TP={TP}:LRA={LRA}".format(**TARGET)
    log = ff(["-i", str(src), "-af", flt + ":print_format=json", "-f", "null", "-"])
    m = json.loads(log[log.rindex("{"): log.rindex("}") + 1])
    second = (flt + ":measured_I={input_i}:measured_TP={input_tp}:measured_LRA={input_lra}"
              ":measured_thresh={input_thresh}:offset={target_offset}:linear=true").format(**m)
    ff(["-y", "-i", str(src), "-af", second, "-ar", "48000", "-ac", "2", "-c:a", "pcm_s16le", str(out)])

    r = ff(["-i", str(out), "-af", "ebur128=peak=true", "-f", "null", "-"])
    i = float(re.findall(r"I:\s+(-?[\d.]+) LUFS", r)[-1])
    tp = float(re.findall(r"Peak:\s+(-?[\d.]+) dBFS", r)[-1])
    sil = re.findall(r"silence_(start|end): (-?[\d.]+)", ff(["-i", str(out), "-af", "silencedetect=n=-45dB:d=0.2", "-f", "null", "-"]))
    print(f"input  {m['input_i']} LUFS, true peak {m['input_tp']} dBTP")
    print(f"output {i} LUFS, true peak {tp} dBTP -> {out.relative_to(HERE)}")
    print("silences over 0.2 s:", [(float(a), float(b)) for (_, a), (_, b) in zip(sil[::2], sil[1::2])])
    ok = abs(i - TARGET["I"]) <= 1.0 and tp <= TARGET["TP"] + 0.1
    print("PASS" if ok else "CHECK: loudness or peak off target")
    return 0 if ok else 1


if __name__ == "__main__":
    sys.exit(main())
