"""Brahmand kit: caption chunks for one voiced line (pure Python, no audio libraries, no network).

Shared by tools/voices.py (Kokoro), tools/voices_sarvam.py (Sarvam) and tools/rechunk.py (rebuild from word times).

Rules (IMPROVE.md scorecard, "captions readable at 390 px and in sync"):
  - at most 5 words / about 24 characters a chunk, break after punctuation first, no one-word orphan (chunk_words)
  - a chunk is on screen at least MIN_DUR seconds: a shorter one merges into its neighbour (build_chunks)
  - a *key* span never splits across chunks unbalanced: it is closed at the chunk end and reopened in the next
    chunk, so kit/core.js richText highlights the same words the script marks (balance_spans)
  - at most 3 chunk starts in any 1 s window (checked by rechunk.py --check)
"""
import re

MIN_DUR = 0.33       # s: a caption shorter than this is a flash, not a read
MAX_CHARS = 24
MAX_WORDS = 5
TRAIL = ".,!?;:।"    # punctuation that stays outside a closing star


def plain(ws):
    return " ".join(ws).replace("*", "")


def chunk_words(words, max_chars=MAX_CHARS, max_words=MAX_WORDS):
    """Caption chunks: at most max_words / max_chars, break after punctuation first, never a one-word orphan."""
    chunks, cur = [], []
    for w in words:
        cur.append(w)
        p = plain(cur)
        end_punct = w.rstrip("*").endswith((".", "!", "?", ",", "।", ":"))
        if end_punct or len(cur) >= max_words or len(p) >= max_chars:
            chunks.append(cur)
            cur = []
    if cur:
        chunks.append(cur)
    lim = max_chars + 8
    n = lambda ws: len(plain(ws))
    i = 0
    while i < len(chunks):
        if len(chunks[i]) == 1 and len(chunks) > 1:
            if i > 0 and n(chunks[i - 1] + chunks[i]) <= lim:
                chunks[i - 1] += chunks.pop(i); continue
            if i + 1 < len(chunks) and n(chunks[i] + chunks[i + 1]) <= lim:
                chunks[i + 1] = chunks[i] + chunks[i + 1]; chunks.pop(i); continue
            if i > 0 and len(chunks[i - 1]) >= 3:
                chunks[i] = [chunks[i - 1].pop()] + chunks[i]
        i += 1
    return chunks


def star_roles(s):
    """Role of every '*' in s: 'open' (starts a word), 'close' (ends a word) or 'toggle' (stands alone).
    Same rule as kit/core.js richText, so Python checks and the renderer agree."""
    out = []
    for i, ch in enumerate(s):
        if ch != "*":
            continue
        prev = s[i - 1] if i > 0 else " "
        nxt = s[i + 1] if i + 1 < len(s) else " "
        if prev.isspace() and not nxt.isspace():
            out.append("open")
        elif not prev.isspace():
            out.append("close")
        else:
            out.append("toggle")
    return out


def key_state_after(s, state=False):
    """Is a *key* span open at the end of s, given whether one was open at its start?"""
    for r in star_roles(s):
        state = True if r == "open" else False if r == "close" else (not state)
    return state


def is_balanced(s):
    """True when every *span* in s opens and closes inside s (starting closed, ending closed, no double open)."""
    state = False
    for r in star_roles(s):
        if r == "open" and state:
            return False
        if r == "close" and not state:
            return False
        state = True if r == "open" else False if r == "close" else (not state)
    return not state


def _close(word):
    """Append a closing star, before trailing punctuation: 'Kal,' -> 'Kal*,'."""
    core = word.rstrip(TRAIL)
    return (core + "*" + word[len(core):]) if core else word + "*"


def balance_spans(chunks):
    """chunks: list of word lists for one line. Close any *span* left open at a chunk end and reopen it
    at the start of the next chunk. Words stay the same apart from the added stars."""
    out, state = [], False
    for ch in chunks:
        ch = list(ch)
        if state and ch:
            ch[0] = "*" + ch[0]
        end = key_state_after(" ".join(ch), False)
        if end and ch:
            ch[-1] = _close(ch[-1])
        state = end
        out.append(ch)
    return out


def build_chunks(words, wt, start, last, min_dur=MIN_DUR, max_chars=MAX_CHARS):
    """Timed caption chunks for one line.
    words: caption words (with *key* stars); wt: start of each word in s from the line start;
    start: line start on the timeline (s); last: end of voiced audio from the line start (s).
    Returns [{"text", "at", "until"}]; at/until are rounded to ms like voices.json always was."""
    groups = chunk_words(words, max_chars=max_chars)
    lim = max_chars + 8
    fit = max_chars + 2   # about one caption line at 38 U (kit wraps at 0.86 of the width, ~26 characters)

    def timed(gs):
        cs, k = [], 0
        for g in gs:
            cs.append({"w": g, "k": k, "at": round(start + wt[k], 3)}); k += len(g)
        for j, c in enumerate(cs):
            c["until"] = cs[j + 1]["at"] if j + 1 < len(cs) else round(start + last + 0.25, 3)
        return cs

    # merge any chunk shorter than min_dur into a neighbour (previous one when it ends the line or has room,
    # else the next one); if the merged chunk would wrap (> fit), move its last words on to the following chunk
    while len(groups) > 1:
        cs = timed(groups)
        short = [j for j, c in enumerate(cs) if c["until"] - c["at"] < min_dur - 1e-9]
        if not short:
            break
        j = short[0]
        if j + 1 < len(groups) and (j == 0 or len(plain(groups[j - 1] + groups[j])) > lim):
            merged = groups[j] + groups[j + 1]
            rest = groups[j + 2] if j + 2 < len(groups) else None
            while rest is not None and len(merged) > 2 and len(plain(merged)) > fit and len(plain([merged[-1]] + rest)) <= lim:
                rest.insert(0, merged.pop())
            groups[j:j + 2] = [merged]
        else:
            groups[j - 1:j + 1] = [groups[j - 1] + groups[j]]
    out = []
    for c, ws in zip(timed(groups), balance_spans(groups)):
        out.append({"text": " ".join(ws), "at": c["at"], "until": c["until"]})
    return out


def check_line_chunks(chunks, min_dur=MIN_DUR):
    """Problems in one line's chunks: unbalanced spans and flashes shorter than min_dur."""
    errs = []
    for c in chunks:
        if not is_balanced(c["text"]):
            errs.append(f'unbalanced *span*: "{c["text"]}" at {c["at"]}')
        if c["until"] - c["at"] < min_dur - 1e-9:
            errs.append(f'chunk {c["until"] - c["at"]:.2f} s < {min_dur} s: "{c["text"]}" at {c["at"]}')
    return errs


def flash_rate(starts, window=1.0):
    """Most chunk starts inside any window of `window` seconds (closed on the left, open on the right)."""
    s = sorted(starts); best = 0; j = 0
    for i in range(len(s)):
        while s[i] - s[j] >= window - 1e-9:
            j += 1
        best = max(best, i - j + 1)
    return best


def plain_text(s):
    return re.sub(r"\s+", " ", s.replace("*", "")).strip()
