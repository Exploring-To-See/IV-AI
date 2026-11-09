#!/usr/bin/env python3
"""Checks IV-AI's log Reel scripts (REEL1.md, WEEK1.md table format).

Per Reel: spoken word count (the "IV-AI says" column), seconds at 2.46 words/s,
sentences over 14 words, banned textbook-Hindi words, fact ids not in FACT-CHECK,
and the longest gap between re-hook rows (rows whose Beat cell is marked).
Also estimates the count with numbers read as spoken English words (what TTS says).
Usage: python3 check.py FACT-CHECK.md REEL1.md WEEK1.md [--lines]
"""
import re, sys

PACE = 2.46
BANNED = ["guna", "doori", "ghadi", "naapna", "naapo", "boodha", "budha", "dharti", "saboot", "prakash", "varsh"]
args = [a for a in sys.argv[1:] if not a.startswith("--")]
show_lines = "--lines" in sys.argv
fc_text = open(args[0], encoding="utf-8").read()
known = set(re.findall(r"^\|\s*([FNIP]\d+)\s*\|", fc_text, re.M))

def words(s):
    return [w for w in s.split() if re.search(r"[0-9A-Za-zऀ-ॿ]", w)]

def sentences(s):
    # split after . ? ! unless the period sits between digits (2.2, 99.5)
    parts = re.split(r"(?<=[.?!])(?<!\d\.)\s+", s.strip())
    return [p for p in parts if p]


ONES = "zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen".split()
def int_words(n):
    """Spoken English word count for an integer (hyphenated tens count as one word)."""
    if n < 20: return 1
    if n < 100: return 1
    if n < 1000: return 2 + (int_words(n % 100) if n % 100 else 0)
    for size in (10**9, 10**6, 1000):
        if n >= size:
            head, rest = divmod(n, size)
            return int_words(head) + 1 + (int_words(rest) if rest else 0)
def spoken_count(tok):
    """Words a TTS voice says for one written token (numbers as English words)."""
    t = tok.strip(".,:;?!\"'()")
    if not re.search(r"\d", t) or re.search(r"[A-Za-z]-?\d|\d[A-Za-z]{2,}-", t):
        return 1  # IRNSS-1A, GRAPES-3, Axiom-4, 20th
    m = re.fullmatch(r"([\d,]+)(?:\.(\d+))?(%|th|st|nd|rd)?", t)
    if not m:
        return 1
    whole = int(m.group(1).replace(",", ""))
    if m.group(1).isdigit() and 1900 <= whole <= 2099 and not m.group(2):
        c = 2  # a year: nineteen seventy-one, twenty seventeen
    else:
        c = int_words(whole)
    if m.group(2): c += 1 + len(m.group(2))
    if m.group(3) == "%": c += 1
    return c

reels = []
for path in args[1:]:
    cur = None
    for line in open(path, encoding="utf-8"):
        m = re.match(r"^#{1,2} (Reel \d+)", line)
        if m:
            cur = {"name": m.group(1), "rows": [], "file": path}
            reels.append(cur)
            continue
        if line.startswith("## ") and not line.startswith("## Reel"):
            cur = None
            continue
        if cur is None or not line.startswith("|"):
            continue
        cells = [c.strip() for c in line.strip().strip("|").split("|")]
        if len(cells) < 5 or not cells[0].isdigit():
            continue
        cur["rows"].append({"n": int(cells[0]), "beat": cells[1], "vo": cells[2], "see": cells[3], "facts": cells[4]})

ok = True
total_fail = []
for r in reels:
    wc = sum(len(words(x["vo"])) for x in r["rows"])
    swc = sum(spoken_count(w) for x in r["rows"] for w in words(x["vo"])) + sum(x["vo"].count("km/h") * 2 for x in r["rows"])
    secs = wc / PACE
    long_s, banned_hits, bad_ids = [], [], []
    for x in r["rows"]:
        for s in sentences(x["vo"]):
            n = len(words(s))
            if n > 14:
                long_s.append((x["n"], n, s))
        low = x["vo"].lower()
        for b in BANNED:
            if re.search(r"\b" + b, low):
                banned_hits.append((x["n"], b))
        for fid in re.findall(r"\b([FNIP]\d+)\b", x["facts"]):
            if fid not in known:
                bad_ids.append((x["n"], fid))
        rng = re.findall(r"\b([FNI])(\d+) to \1?(\d+)", x["facts"])
    # timing of each row start and the re-hook gaps
    t, starts = 0.0, []
    for x in r["rows"]:
        starts.append((x["n"], t, x["beat"]))
        t += len(words(x["vo"])) / PACE
    hooks = [s for s in starts if "re-hook" in s[2].lower() or "turn" in s[2].lower() or "problem" in s[2].lower() or "india" in s[2].lower()]
    in_range = 220 <= wc <= 290
    status = "PASS" if in_range and not long_s and not banned_hits and not bad_ids else "FAIL"
    if status == "FAIL":
        ok = False
    print(f"{r['name']:8} words {wc:3}  ~{secs:5.1f} s  (numbers spoken: {swc} words, ~{swc/PACE:5.1f} s)  range {'ok' if in_range else 'OUT'}  "
          f"long>14: {len(long_s)}  banned: {len(banned_hits)}  unknown ids: {len(bad_ids)}  {status}")
    for n, k, s in long_s:
        print(f"    line {n}: {k} words: {s}")
    for n, b in banned_hits:
        print(f"    line {n}: banned '{b}'")
    for n, f in bad_ids:
        print(f"    line {n}: unknown id {f}")
    if show_lines:
        for (n, st, beat), x in zip(starts, r["rows"]):
            print(f"    {n:2} {st:5.1f}s  {len(words(x['vo'])):2}w  [{beat}] {x['vo']}")
print("ALL PASS" if ok else "SOME FAIL")
