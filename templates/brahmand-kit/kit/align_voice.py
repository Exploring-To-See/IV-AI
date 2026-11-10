"""Align a real HeyGen voice take onto the script's Roman words (shared by every part's tools/est_voices.py).

HeyGen returns word and character timings for the Devanagari TTS text, which has more words than the
Roman script (numbers spelled out, IV-AI read as four syllables). So we align by SENTENCE, then by word:

  1. Script sentences: a script word ending in . ? ! closes a sentence.
  2. Take sentences: from the character timings, a । . ? ! followed by a space (or the end) closes one.
     Without character timings, the N-1 longest pauses between words are the sentence breaks.
  3. Both must have the same count, else we stop and print both lists side by side (fix the TTS text).
  4. Inside a sentence, script word k starts at the take word whose index matches its share of the
     sentence's spoken words (spoken(w) = how many words it is when read aloud).

Also writes an SRT file (Roman Hinglish, numbers as digits) to upload as closed captions: YouTube's
subtitle upload and Instagram's caption toggle let viewers switch them on, so nothing is burned in.
"""
import re, sys

END = (".", "?", "!")


def _script_sentences(words):
    out, cur = [], []
    for i, w in enumerate(words):
        cur.append(i)
        if w["w"].endswith(END):
            out.append(cur); cur = []
    if cur: out.append(cur)
    return out


def _take_sentences_chars(chars):
    segs, start = [], None
    for i, c in enumerate(chars):
        ch = c["text"]
        if start is None and ch.strip(): start = c["start_time"]
        nxt = chars[i + 1]["text"] if i + 1 < len(chars) else " "
        if ch in ("।", ".", "?", "!") and not nxt.strip() and start is not None:
            segs.append((start, c["start_time"])); start = None
    if start is not None: segs.append((start, chars[-1]["end_time"]))
    return segs


def _take_sentences_gaps(tw, n):
    gaps = sorted(range(1, len(tw)), key=lambda i: tw[i]["start_time"] - tw[i - 1]["end_time"], reverse=True)[: n - 1]
    cuts = sorted(gaps); segs, a = [], 0
    for c in cuts + [len(tw)]:
        segs.append((tw[a]["start_time"], tw[c - 1]["end_time"])); a = c
    return segs


def align(words, take, spoken):
    """words: script words [{w, at, end, line, ...}] (edited in place). take: {"words": [...], "characters": [...]}.
    spoken(w) -> number of spoken words for script word w."""
    tw = take["words"]
    ss = _script_sentences(words)
    segs = _take_sentences_chars(take["characters"]) if take.get("characters") else _take_sentences_gaps(tw, len(ss))
    if len(segs) != len(ss):
        print(f"ALIGN FAILED: script has {len(ss)} sentences, take has {len(segs)}.", file=sys.stderr)
        for k in range(max(len(ss), len(segs))):
            a = " ".join(words[i]["w"] for i in ss[k]) if k < len(ss) else "-"
            b = " ".join(x["text"] for x in tw if k < len(segs) and segs[k][0] - 0.01 <= x["start_time"] <= segs[k][1] + 0.01) if k < len(segs) else "-"
            print(f"{k + 1:3d}  {a[:60]:60s} | {b[:60]}", file=sys.stderr)
        sys.exit(2)
    for idx, (a, b) in zip(ss, segs):
        inside = [x for x in tw if a - 0.01 <= x["start_time"] <= b + 0.01] or [{"start_time": a, "end_time": b}]
        sp = [max(1, spoken(words[i]["w"])) for i in idx]; tot = sum(sp); n = len(inside); cum = 0
        for i, s in zip(idx, sp):
            j0 = min(n - 1, round(cum / tot * n)); j1 = min(n - 1, max(j0, round((cum + s) / tot * n) - 1))
            words[i]["at"] = round(inside[j0]["start_time"], 3); words[i]["end"] = round(inside[j1]["end_time"], 3)
            cum += s
    return words


def _ts(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def write_srt(words, path, max_words=7):
    """One cue per short phrase (breaks at punctuation or max_words), Roman script words as written."""
    cues, cur = [], []
    P = END + (",", ":")
    for i, w in enumerate(words):
        cur.append(w)
        if w["w"].endswith(P): cues.append(cur); cur = []; continue
        if len(cur) >= max_words:
            ahead = next((k for k in range(i + 1, len(words)) if words[k]["w"].endswith(P)), len(words) - 1) - i
            if ahead > 2: cues.append(cur); cur = []   # never leave a 1-2 word orphan before the punctuation
    if cur: cues.append(cur)
    out = []
    for k, c in enumerate(cues, 1):
        end = max(c[-1]["end"], c[0]["at"] + 0.8)
        if k < len(cues): end = min(end + 0.25, cues[k][0]["at"])
        out.append(f"{k}\n{_ts(c[0]['at'])} --> {_ts(end)}\n{' '.join(x['w'] for x in c)}\n")
    path.write_text("\n".join(out), encoding="utf-8")
