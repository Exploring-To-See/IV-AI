"""Brahmand kit: rebuild a part's caption chunks from the word times already in its voices.json (free, local:
no TTS call, no network, deterministic), or check them.

    python templates/brahmand-kit/tools/rechunk.py <part dir | voices.json>            rebuild and write voices.json
    python templates/brahmand-kit/tools/rechunk.py <part dir | voices.json> --dry      rebuild, print, don't write
    python templates/brahmand-kit/tools/rechunk.py <part dir | voices.json> --check    exit 1 on any problem

--check fails on: a *key* span not closed inside its chunk, a chunk on screen under 0.33 s, more than 3 chunk
starts in any 1 s window, or chunk text that differs word for word from the line's words.
Rebuilding keeps every caption word identical (only *stars* are added to close and reopen a split span) and
refuses to write if the plain text of any line changes. Words, line times and everything else stay untouched.
"""
import json, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from captions import (MIN_DUR, build_chunks, chunk_words, check_line_chunks, flash_rate,  # noqa: E402
                      plain_text)

MAX_STARTS_PER_S = 3


def load(arg):
    p = Path(arg)
    if p.is_dir():
        p = p / "work" / "voices.json"
    return p, json.loads(p.read_text(encoding="utf-8"))


def line_inputs(ln):
    """words, word offsets from the line start, voiced end from the line start: as voices*.py had them."""
    start = ln["start"]
    words = [w["w"] for w in ln["words"]]
    wt = [w["at"] - start for w in ln["words"]]
    last = ln["chunks"][-1]["until"] - 0.25 - start
    return words, wt, start, last


def check(V):
    errs, starts = [], []
    for i, ln in enumerate(V["lines"]):
        for e in check_line_chunks(ln["chunks"], MIN_DUR):
            errs.append(f"line {i}: {e}")
        joined = plain_text(" ".join(c["text"] for c in ln["chunks"]))
        words = plain_text(" ".join(w["w"] for w in ln["words"]))
        if joined != words:
            errs.append(f'line {i}: chunk text "{joined}" != words "{words}"')
        starts += [c["at"] for c in ln["chunks"]]
    fr = flash_rate(starts)
    if fr > MAX_STARTS_PER_S:
        errs.append(f"{fr} chunk starts in one 1 s window (max {MAX_STARTS_PER_S})")
    durs = [c["until"] - c["at"] for ln in V["lines"] for c in ln["chunks"]]
    stats = {"lines": len(V["lines"]), "chunks": len(starts), "max_starts_in_1s": fr,
             "shortest_chunk_s": round(min(durs), 3), "problems": len(errs)}
    return errs, stats


def legacy(words, wt, start, last):
    """The pre-2026-11-11 chunker (no merge, no span balance), to prove the inputs were rebuilt exactly."""
    cs, k = [], 0
    for ch in chunk_words(words):
        cs.append({"text": " ".join(ch), "at": round(start + wt[k], 3)}); k += len(ch)
    for j, c in enumerate(cs):
        c["until"] = cs[j + 1]["at"] if j + 1 < len(cs) else round(start + last + 0.25, 3)
    return cs


def main():
    if len(sys.argv) < 2:
        print(__doc__); sys.exit(2)
    path, V = load(sys.argv[1])
    flags = set(sys.argv[2:])
    if "--check" in flags:
        errs, stats = check(V)
        for e in errs:
            print("FAIL", e)
        print(json.dumps({"file": str(path), **stats, "result": "FAIL" if errs else "PASS"}))
        sys.exit(1 if errs else 0)

    reproduced = True
    new_lines = []
    for i, ln in enumerate(V["lines"]):
        words, wt, start, last = line_inputs(ln)
        if legacy(words, wt, start, last) != ln["chunks"]:
            reproduced = False
        new = build_chunks(words, wt, start, last)
        before = plain_text(" ".join(c["text"] for c in ln["chunks"]))
        after = plain_text(" ".join(c["text"] for c in new))
        if before != after:
            raise SystemExit(f"line {i}: caption words changed, not writing\n  before: {before}\n  after:  {after}")
        if new != ln["chunks"]:
            print(f"line {i}:")
            for c in ln["chunks"]:
                print(f"   - {c['at']:8.3f} {c['until']:8.3f}  {c['text']}")
            for c in new:
                print(f"   + {c['at']:8.3f} {c['until']:8.3f}  {c['text']}")
        new_lines.append(new)
    print(json.dumps({"legacy_chunker_matches_file": reproduced}))
    for ln, new in zip(V["lines"], new_lines):
        ln["chunks"] = new
    errs, stats = check(V)
    for e in errs:
        print("FAIL", e)
    print(json.dumps({"file": str(path), **stats, "result": "FAIL" if errs else "PASS"}))
    if "--dry" not in flags:
        path.write_text(json.dumps(V, ensure_ascii=False, indent=1), encoding="utf-8")
        print("wrote", path)
    sys.exit(1 if errs else 0)


if __name__ == "__main__":
    main()
