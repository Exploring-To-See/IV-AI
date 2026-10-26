"""Parse a Brahmand script source (.src) and emit timed markdown.

Timing model (T10 brief): spoken time = Devanagari words / 2.4 words per second,
plus GAP seconds after every spoken line (turn change / breath), plus each beat's
hold (reaction beats, visual payoffs), plus CARD seconds for each chapter card
after the first chapter.
Usage: python3 gen.py <src> <out_prefix> [--nocards]
Writes <out_prefix>.script.md, <out_prefix>.chapters.md, <out_prefix>.json
"""
import json, re, sys

WPS = 2.4
GAP = 0.35
CARD = 2.0

def words(dev):
    toks = [t for t in re.split(r"\s+", dev.strip()) if re.search(r"[ऀ-ॿ\w]", t)]
    return len(toks)

def ts(sec):
    sec = int(round(sec))
    return f"{sec//60}:{sec%60:02d}"

def parse(path):
    chapters = []
    ch = beat = None
    pending = None
    for raw in open(path, encoding="utf-8"):
        line = raw.rstrip("\n")
        if line.startswith("# CH "):
            num, title, en = [x.strip() for x in line[5:].split("|")]
            ch = {"num": int(num), "title": title, "en": en, "beats": []}
            chapters.append(ch)
        elif line.startswith("## "):
            parts = [x.strip() for x in line[3:].split("|")]
            hold = 0.0
            for x in parts[2:]:
                if x.startswith("hold="):
                    hold = float(x[5:])
            beat = {"id": parts[0], "label": parts[1], "hold": hold, "visuals": [], "lines": []}
            ch["beats"].append(beat)
        elif line.startswith("V "):
            beat["visuals"].append(line[2:].strip())
        elif re.match(r"^[AB]: ", line):
            pending = {"who": line[0], "dev": line[3:].strip()}
            beat["lines"].append(pending)
        elif line.startswith("~ "):
            pending["roman"] = line[2:].strip()
    return chapters

def build(chapters, cards=True):
    t = 0.0
    totals = {"words": 0, "speech": 0.0, "gaps": 0.0, "holds": 0.0, "cards": 0.0, "lines": 0, "A": 0, "B": 0}
    for ci, ch in enumerate(chapters):
        if cards and ci > 0:
            t += CARD
            totals["cards"] += CARD
            ch["start"] = t - CARD
        else:
            ch["start"] = t
        ch["words"] = 0
        for b in ch["beats"]:
            b["start"] = t
            b["words"] = 0
            for ln in b["lines"]:
                w = words(ln["dev"])
                d = w / WPS
                ln["start"], ln["words"], ln["dur"] = t, w, d
                t += d + GAP
                b["words"] += w
                totals["words"] += w
                totals["speech"] += d
                totals["gaps"] += GAP
                totals["lines"] += 1
                totals[ln["who"]] += w
            t += b["hold"]
            totals["holds"] += b["hold"]
            b["end"] = t
            ch["words"] += b["words"]
        ch["end"] = t
    totals["total"] = t
    return totals

def script_md(chapters):
    out = []
    for ch in chapters:
        out.append(f"### {ch['num']}. {ch['title']} ({ts(ch['start'])}–{ts(ch['end'])})\n")
        for b in ch["beats"]:
            out.append(f"#### {b['id']} · {b['label']} · {ts(b['start'])}–{ts(b['end'])} ({b['words']} words, hold {b['hold']:.1f} s)\n")
            for v in b["visuals"]:
                out.append(f"- {v}")
            out.append("")
            for ln in b["lines"]:
                out.append(f"**{ln['who']}** `{ts(ln['start'])}` · {ln['words']} w · {ln['dur']:.1f} s  ")
                out.append(f"{ln['dev']}  ")
                out.append(f"Caption: {ln['roman']}\n")
    return "\n".join(out)

def chapters_md(chapters, totals):
    out = ["| # | Chapter | Starts | Ends | Words | Length |", "|---|---|---|---|---|---|"]
    for ch in chapters:
        out.append(f"| {ch['num']} | {ch['title']} | {ts(ch['start'])} | {ts(ch['end'])} | {ch['words']} | {ts(ch['end']-ch['start'])} |")
    out.append("")
    out.append(f"Totals: {totals['words']} spoken words in {totals['lines']} lines (A {totals['A']} words, B {totals['B']} words). "
               f"Speech {totals['speech']:.0f} s at {WPS} words/s + line gaps {totals['gaps']:.0f} s ({GAP} s × {totals['lines']}) + holds {totals['holds']:.0f} s + chapter cards {totals['cards']:.0f} s = **{totals['total']:.0f} s ({ts(totals['total'])})**.")
    return "\n".join(out)

if __name__ == "__main__":
    src, prefix = sys.argv[1], sys.argv[2]
    cards = "--nocards" not in sys.argv
    chs = parse(src)
    tot = build(chs, cards)
    open(prefix + ".script.md", "w", encoding="utf-8").write(script_md(chs))
    open(prefix + ".chapters.md", "w", encoding="utf-8").write(chapters_md(chs, tot))
    beats = {b["id"]: {"start": b["start"], "end": b["end"]} for c in chs for b in c["beats"]}
    json.dump({"totals": tot, "beats": beats, "chapters": [{"num": c["num"], "title": c["title"], "en": c["en"], "start": c["start"]} for c in chs]},
              open(prefix + ".json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(chapters_md(chs, tot))
