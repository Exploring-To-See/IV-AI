"""Brahmand Ep 01 in 7 daily parts: parse parts.src, time every line for the Short cut and the long cut,
and write the week-1 storyboard files.

Timing model (T21 brief): line = Devanagari words / 2.45 words per second + 0.3 s after the line,
plus each shot's hold; the long cut adds a 1.5 s chapter card before each part. Same idea as gen.py (Gate A),
now per part and per cut.

Checks it runs (and fails loudly on):
  - an unflagged line must appear word for word in the Gate A source (ep01.src); an E line must not;
  - every Short is 90 to 120 s; the long video is 12 to 14 min; the long cold open is 20 to 30 s; the outro is about 20 s;
  - every kit id used is in kit.json; every Short has at least 3 storyboard key frames.

Usage (PowerShell or bash, from the repo root):
  python productions/brahmand/scripts/ep01-parts/src/gen_parts.py
Writes, next to src/: STORYBOARD.md, PARTS.md, KIT-NEEDS.md, FACT-CHECK.md, POSTING.md, timings.json,
  storyboard-data.json (for storyboard-sheet.mjs), voice/partN.short.json and voice/long.json (talking-characters format).
"""
import json, os, re, sys

WPS = 2.45
GAP = 0.3
CARD = 1.5
HOOK_TEXT_S = 2.5
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.dirname(HERE)
REPO = os.path.abspath(os.path.join(OUT, "../../../.."))
GATE_A_SRC = os.path.join(REPO, ".iv-ai/teams/2026-10-26-brahmand/agents/scriptwriter/out/ep01.src")
GATE_A_MD = os.path.join(REPO, "productions/brahmand/scripts/ep01-time-travel.md")  # the approved doc (its Shorts table hooks count as Gate A)
NAMES = {"ISHU": "Ishu", "IVAI": "IV-AI"}
VOICES = {  # provisional: see PARTS.md "Voices"
    "ishu": {"voice": "hm_psi", "speed": 1.04, "gain_db": 0, "fx": "asetrate=24000*1.122462,aresample=24000,atempo=0.890899",
             "note": "Ishu's existing Kokoro voice (productions/ivai-cast/cast/ishu/CHARACTER.md): hm_psi 1.04 then +2 semitones"},
    "ivai": {"voice": "hm_omega", "speed": 0.92, "gain_db": 0, "fx": "",
             "note": "the probe's style-frame voice (hm_omega 0.92, 'Namaste'); the channel-2 IV-AI used hf_beta + chorus: Ishan picks"},
}


def words(dev):
    return len([t for t in re.split(r"\s+", dev.strip()) if re.search(r"[ऀ-ॿ\w]", t)])


def ts(sec, frac=False):
    if frac:
        return f"{int(sec // 60)}:{sec % 60:04.1f}"
    sec = int(round(sec))
    return f"{sec // 60}:{sec % 60:02d}"


def parse(path):
    secs, sec, shot, line = [], None, None, None
    for raw in open(path, encoding="utf-8"):
        s = raw.rstrip("\n")
        if re.match(r"^# (COLD|OUTRO|PART \d+) \|", s):
            head = [x.strip() for x in s[2:].split("|")]
            kind = head[0]
            sec = {"kind": "part" if kind.startswith("PART") else kind.lower(), "num": int(kind.split()[1]) if kind.startswith("PART") else None,
                   "name": head[1], "chapter_en": head[2] if len(head) > 2 else head[1], "meta": {}, "shots": []}
            if sec["kind"] == "part":
                sec["chapter_en"] = head[1]
            secs.append(sec)
        elif (s.startswith("#") and not s.startswith("## ")) or not s.strip():
            continue
        elif sec is not None and not sec["shots"] and re.match(r"^(title|alt|hook|cover|payoff|tease): ", s):
            k, v = s.split(": ", 1)
            sec["meta"][k] = v.strip()
        elif s.startswith("## "):
            parts = [x.strip() for x in s[3:].split("|")]
            shot = {"id": parts[0], "label": parts[1], "hold": 0.0, "kit": [], "only": None, "from": "", "key": False,
                    "draw": "", "chars": [], "panel_label": "", "visual": [], "r916": "", "lines": []}
            for x in parts[2:]:
                k, _, v = x.partition("=")
                if k == "hold": shot["hold"] = float(v)
                elif k == "kit": shot["kit"] = [a.strip() for a in v.split(",") if a.strip()]
                elif k == "only": shot["only"] = v
                elif k == "from": shot["from"] = v
                elif k == "key": shot["key"] = v == "1"
                elif k == "draw": shot["draw"] = v
                elif k == "chars": shot["chars"] = [a.strip() for a in v.split(",") if a.strip()]
                elif k == "label": shot["panel_label"] = v
            sec["shots"].append(shot)
        elif s.startswith("V "):
            shot["visual"].append(s[2:].strip())
        elif s.startswith("R "):
            shot["r916"] = s[2:].strip()
        elif re.match(r"^(ISHU|IVAI)(\[[A-Z,]+\])?: ", s):
            m = re.match(r"^(ISHU|IVAI)(?:\[([A-Z,]+)\])?: (.*)$", s)
            flags = set((m.group(2) or "").split(",")) - {""}
            line = {"who": m.group(1), "flags": flags, "dev": m.group(3).strip(), "roman": ""}
            shot["lines"].append(line)
        elif s.startswith("~ "):
            line["roman"] = s[2:].strip()
        else:
            raise SystemExit(f"unparsed line: {s[:80]}")
    return secs


def in_cut(item_only, flags, cut):
    """cut is 'S' (the daily Short) or 'L' (the Saturday long video)."""
    if item_only and item_only != cut:
        return False
    if cut == "S" and "L" in flags:
        return False
    if cut == "L" and "S" in flags:
        return False
    return True


def time_section(sec, cut, t0=0.0):
    """Lay one section out for one cut. Returns end time; writes start/end on shots and lines under keys S/L."""
    t = t0
    for sh in sec["shots"]:
        if not in_cut(sh["only"], set(), cut):
            continue
        lines = [ln for ln in sh["lines"] if in_cut(None, ln["flags"], cut)]
        if not lines:
            continue
        sh.setdefault("t", {})[cut] = [t, None]
        for ln in lines:
            w = words(ln["dev"])
            d = w / WPS
            ln.setdefault("t", {})[cut] = [t, t + d]
            ln["words"], ln["dur"] = w, d
            t += d + GAP
        t += sh["hold"]
        sh["t"][cut][1] = t
    return t


def norm(s):
    return re.sub(r"\s+", " ", s.strip())


def check_flags(secs):
    gate = set()
    for raw in open(GATE_A_SRC, encoding="utf-8"):
        if re.match(r"^[AB]: ", raw):
            gate.add(norm(raw[3:]))
    md = open(GATE_A_MD, encoding="utf-8").read()
    for m in re.finditer(r"[AB]: ([^·|]+?)(?= · | [AB]: )", md[md.index("\n## 7. Shorts cut points"):md.index("\n## 8. ")]):
        gate.add(norm(m.group(1)))
    errors = []
    for sec in secs:
        for sh in sec["shots"]:
            for ln in sh["lines"]:
                verbatim = norm(ln["dev"]) in gate
                if not ln["flags"] & {"N", "E"} and not verbatim:
                    errors.append(f"{sh['id']}: unflagged but not word for word from Gate A: {ln['dev'][:40]}")
                if "E" in ln["flags"] and verbatim:
                    errors.append(f"{sh['id']}: flagged E but word for word from Gate A: {ln['dev'][:40]}")
                if not ln["roman"]:
                    errors.append(f"{sh['id']}: line without a caption")
                if re.search(r"[ऀ-ॿ]", ln["roman"]):
                    errors.append(f"{sh['id']}: Devanagari in a caption (on-screen text must be Roman)")
            for v in sh["visual"] + [sh["r916"], sh["panel_label"]]:
                for q in re.findall(r'"([^"]*)"', v):
                    if re.search(r"[ऀ-ॿ]", q) and not v.startswith("[") is False:
                        pass
    return errors


def onscreen_devanagari(secs):
    """Quoted on-screen strings in visuals must be Roman; quoted Devanagari is allowed only as a cue word (On "...")."""
    bad = []
    for sec in secs:
        for k in ("title", "hook", "cover"):
            if re.search(r"[ऀ-ॿ]", sec["meta"].get(k, "")):
                bad.append(f"{sec['name']}: Devanagari in {k}")
        for sh in sec["shots"]:
            if re.search(r"[ऀ-ॿ]", sh["panel_label"] + sh["r916"]):
                bad.append(f"{sh['id']}: Devanagari in panel label or 9:16 note")
            for v in sh["visual"]:
                for m in re.finditer(r'"([^"]*)"', v):
                    q = m.group(1)
                    before = v[max(0, m.start() - 12):m.start()]
                    if re.search(r"[ऀ-ॿ]", q) and not re.search(r"(On|on|पर) $", before):
                        bad.append(f"{sh['id']}: on-screen Devanagari {q}")
    return bad


def md_cell(s):
    return s.replace("|", "/").replace("\n", " ")


def caption_md(r):
    return re.sub(r"\*([^*]+)\*", r"**\1**", r)


def build(secs):
    parts = [s for s in secs if s["kind"] == "part"]
    cold = next(s for s in secs if s["kind"] == "cold")
    outro = next(s for s in secs if s["kind"] == "outro")
    # Short cut: each part from 0
    for p in parts:
        p["len_S"] = time_section(p, "S", 0.0)
    # Long cut: cold open, then card + part for each part, then outro
    t = time_section(cold, "L", 0.0)
    cold["len_L"] = t
    cold["start_L"] = 0.0
    for p in parts:
        p["card_L"] = t
        t += CARD
        p["start_L"] = p["card_L"]
        end = time_section(p, "L", t)
        p["len_L"] = end - p["card_L"]
        t = end
    outro["start_L"] = t
    t = time_section(outro, "L", t)
    outro["len_L"] = t - outro["start_L"]
    total_L = t
    return parts, cold, outro, total_L


def stats(sec, cut):
    w = {"ISHU": 0, "IVAI": 0}
    n = 0
    for sh in sec["shots"]:
        if cut not in sh.get("t", {}):
            continue
        for ln in sh["lines"]:
            if cut in ln.get("t", {}):
                w[ln["who"]] += ln["words"]
                n += 1
    return w, n


def storyboard_md(parts, cold, outro, total_L):
    o = []
    o.append("# Brahmand Ep 01, week 1 storyboard: \"Time Travel\" in 7 daily parts\n")
    o.append("Generated by `src/gen_parts.py` from `src/parts.src`; edit the source and re-run, never this file. "
             "Key frames for every part: `storyboard-sheet.png` (built by `src/storyboard-sheet.mjs`). "
             "Overview, cuts and the long-video plan: `PARTS.md`. Posting copy: `POSTING.md`.\n")
    o.append("**Cast:** **Ishu** (the curious one, an adult man; design not approved yet) and **IV-AI** (the gold-foil space probe from the style frame, the one who knows). "
             "**Text rule:** everything on screen is English or Roman script (captions are the spoken Hinglish in Roman letters); the Devanagari column is only the text Kokoro reads.\n")
    o.append("**Columns.** *Short* = time inside that day's Short (the 9:16 upload). *Long* = time inside the Saturday long video. "
             "Times are computed (Devanagari words ÷ 2.45 + 0.3 s per line + holds), not measured; replace them with the voiced timeline after Kokoro. "
             "Flags after a line: **N** new line (not in the Gate A script), **E** edited from Gate A, **S** Short only, **L** long cut only; no flag = word for word from Gate A. "
             "*Kit* ids are explained in `KIT-NEEDS.md`. *9:16* says what moves into the centre column (a second layout of the same scene, not a crop).\n")
    o.append("**9:16 layout conventions.** Hook text and the HINDI tag in the top third for the first 2.5 s; captions in the band y 1060 to 1300 (BRAND.md section 4); "
             "the speaker chip above the caption; nothing important in the bottom platform-UI zone or under the right-hand buttons (T22 sets the exact safe zone). "
             "\"Stack as 1.02\" = IV-AI in the upper third over the sky, the caption band, Ishu head-and-shoulders below it.\n")

    def table(sec, cuts):
        o.append("| Shot | Short | Long | Speaker | TTS line (Devanagari, voice only) | On-screen caption (Roman) | Visual (16:9 master) | Kit | 9:16 |")
        o.append("|---|---|---|---|---|---|---|---|---|")
        for sh in sec["shots"]:
            tt = sh.get("t", {})
            if not tt:
                continue
            tS = f"{ts(tt['S'][0], True)}–{ts(tt['S'][1], True)}" if "S" in tt else "—"
            tL = f"{ts(tt['L'][0])}–{ts(tt['L'][1])}" if "L" in tt else "—"
            spk, dev, rom = [], [], []
            for ln in sh["lines"]:
                fl = ",".join(sorted(ln["flags"]))
                tag = f" `{fl}`" if fl else ""
                spk.append(NAMES[ln["who"]])
                dev.append(f"**{NAMES[ln['who']]}:** {ln['dev']}{tag}")
                rom.append(f"**{NAMES[ln['who']]}:** {caption_md(ln['roman'])}")
            seen = []
            for x in spk:
                if x not in seen:
                    seen.append(x)
            vis = " ".join(sh["visual"]) + (f" Hold {sh['hold']:.1f} s." if sh["hold"] else "")
            lab = f"**{sh['id']}** {sh['label']}" + (" (key frame)" if sh["key"] else "")
            o.append("| " + " | ".join(md_cell(x) for x in [lab, tS, tL, ", ".join(seen), "<br>".join(dev), "<br>".join(rom), vis, ", ".join(sh["kit"]), sh["r916"]]) + " |")
        o.append("")

    o.append(f"## Cold open (long video only, {cold['len_L']:.1f} s)\n")
    table(cold, "L")
    for p in parts:
        m = p["meta"]
        wS, nS = stats(p, "S")
        o.append(f"## Part {p['num']}: {p['chapter_en']}\n")
        o.append(f"- **Short:** {p['len_S']:.1f} s, {nS} lines (Ishu {wS['ISHU']} words, IV-AI {wS['IVAI']} words). **Long-video chapter:** {ts(p['start_L'])} to {ts(p['start_L'] + p['len_L'])} ({p['len_L']:.1f} s with the {CARD} s chapter card).")
        o.append(f"- **Hook text (9:16, 0 to {HOOK_TEXT_S} s):** \"{m['hook']}\" + HINDI tag. **Short title:** {m['title']}")
        o.append(f"- **Payoff:** {m['payoff']}")
        o.append(f"- **Tomorrow tease:** {m['tease']}\n")
        table(p, "SL")
    o.append(f"## Outro (long video only, {outro['len_L']:.1f} s)\n")
    table(outro, "L")
    return "\n".join(o)


def chapters_yt(parts, cold, outro):
    rows = [f"0:00 {cold['chapter_en']}"]
    for p in parts:
        rows.append(f"{ts(p['start_L'])} {p['num']}. {p['chapter_en']}")
    rows.append(f"{ts(outro['start_L'])} {outro['chapter_en']}")
    return "\n".join(rows)


def kit_md(secs, kit):
    first, uses = {}, {}
    order = []
    for sec in secs:
        if sec["kind"] == "cold":
            continue
        for sh in sec["shots"]:
            for k in sh["kit"]:
                if k not in kit:
                    raise SystemExit(f"kit id not in kit.json: {k} (shot {sh['id']})")
                uses.setdefault(k, []).append(sh["id"])
                if k not in first:
                    first[k] = sh["id"]
                    order.append(k)
    # cold open and outro last (they only reuse)
    for sec in secs:
        if sec["kind"] in ("cold",):
            for sh in sec["shots"]:
                for k in sh["kit"]:
                    uses.setdefault(k, []).append(sh["id"])
                    if k not in first:
                        first[k] = sh["id"]; order.append(k)
    always = ["captions", "hook-text", "part-pill", "chapter-card"]
    o = ["| # | Asset (kit id) | First use | Used in (shots) | What it must do | Status | Credit / licence |", "|---|---|---|---|---|---|---|"]
    n = 0
    for k in always:
        n += 1
        v = kit[k]
        where = "every Short" if k in ("captions", "hook-text", "part-pill") else "every chapter of the long cut"
        o.append(f"| {n} | {v['name']} (`{k}`) | 1.01 | {where} | {v['what']} | {v['status']} | {v['credit']} |")
    for k in order:
        if k in always:
            continue
        n += 1
        v = kit[k]
        u = uses[k]
        parts_used = sorted({x.split('.')[0] for x in u})
        o.append(f"| {n} | {v['name']} (`{k}`) | {first[k]} | {len(u)} shots ({', '.join(u)}) | {v['what']} | {v['status']} | {v['credit']} |")
    unused = [k for k in kit if not k.startswith("_") and k not in uses and k not in always]
    return "\n".join(o), n, unused


def facts_md(facts):
    o = ["| ID | Claim | Gate A beat | Used in (new shots) | Source | Status | Change from the re-cut |", "|---|---|---|---|---|---|---|"]
    for f in facts:
        o.append("| " + " | ".join(md_cell(x) for x in [f["id"], f["claim"], f["gate_a_beat"], f["used"], f["source"], f["status"], f["change"] or "none"]) + " |")
    return "\n".join(o)


def chunks(dev, roman):
    """TTS chunks (split at sentence ends) and the same number of caption chunks, for make_voices.py.
    Tries the caption's own punctuation first; otherwise splits the caption words in proportion to the
    TTS chunks' word counts, never inside a *key word* span. Returns (tts, caption, matched_by_punctuation)."""
    d = [x.strip() for x in re.split(r"(?<=[।?!])\s+", dev.strip()) if x.strip()]
    for pat in (r"(?<=[.?!])\s+(?=[*A-Z0-9\"])", r"(?<=[.?!:])\s+"):
        r = [x.strip() for x in re.split(pat, roman.strip()) if x.strip()]
        if len(r) == len(d):
            return d, r, True
    if len(d) == 1:
        return d, [roman], True
    cw = roman.split()
    dw = [words(x) for x in d]
    total = sum(dw)
    cuts, acc = [], 0
    for n in dw[:-1]:
        acc += n
        k = round(acc / total * len(cw))
        # move the cut out of a *...* span
        while 0 < k < len(cw) and " ".join(cw[:k]).count("*") % 2 == 1:
            k += 1
        cuts.append(min(max(k, (cuts[-1] + 1) if cuts else 1), len(cw) - 1))
    r, prev = [], 0
    for k in cuts + [len(cw)]:
        r.append(" ".join(cw[prev:k])); prev = k
    if any(not x for x in r):
        return [dev], [roman], False
    return d, r, False


def voice_json(title, items):
    lines, mism = [], 0
    for ln, hold in items:
        d, r, ok = chunks(ln["dev"], ln["roman"])
        mism += 0 if ok else 1
        lines.append({"who": ln["who"].lower(), "tts": d, "caption": r, "hold_after": round(hold, 2)})
    return {"title": title, "gap_seconds": GAP, "lead_in_seconds": 0.0, "tail_seconds": 1.0,
            "characters": VOICES, "lines": lines}, mism


def main():
    secs = parse(os.path.join(HERE, "parts.src"))
    errs = check_flags(secs) + onscreen_devanagari(secs)
    if errs:
        print("\n".join(errs)); raise SystemExit(1)
    parts, cold, outro, total_L = build(secs)
    kit = json.load(open(os.path.join(HERE, "kit.json"), encoding="utf-8"))
    facts = json.load(open(os.path.join(HERE, "facts.json"), encoding="utf-8"))

    problems = []
    for p in parts:
        if not 90 <= p["len_S"] <= 120:
            problems.append(f"Part {p['num']} Short is {p['len_S']:.1f} s (needs 90 to 120)")
        if sum(1 for sh in p["shots"] if sh["key"]) < 3:
            problems.append(f"Part {p['num']} has fewer than 3 key frames")
        first = p["shots"][0]
        if "S" not in first.get("t", {}):
            problems.append(f"Part {p['num']}: first shot is not in the Short")
    if not 20 <= cold["len_L"] <= 30: problems.append(f"cold open {cold['len_L']:.1f} s")
    if not 18 <= outro["len_L"] <= 22: problems.append(f"outro {outro['len_L']:.1f} s")
    if not 720 <= total_L <= 840: problems.append(f"long video {total_L:.0f} s")
    if problems:
        print("\n".join(problems)); raise SystemExit(1)

    # timings.json + storyboard data
    tj = {"model": {"words_per_second": WPS, "gap_after_line_s": GAP, "chapter_card_s": CARD, "hook_text_s": HOOK_TEXT_S},
          "long_total_s": round(total_L, 2), "cold_open_s": round(cold["len_L"], 2), "outro_s": round(outro["len_L"], 2), "parts": []}
    sb = {"parts": []}
    for p in parts:
        wS, nS = stats(p, "S")
        wL, nL = stats(p, "L")
        tj["parts"].append({"part": p["num"], "chapter": p["chapter_en"], "short_s": round(p["len_S"], 2), "short_lines": nS, "short_words": wS,
                            "long_start_s": round(p["start_L"], 2), "long_len_s": round(p["len_L"], 2), "long_lines": nL,
                            "shots": [{"id": sh["id"], **{k: [round(a, 2), round(b, 2)] for k, (a, b) in sh.get("t", {}).items()}} for sh in p["shots"]]})
        panels = []
        for sh in p["shots"]:
            if not sh["key"] or "S" not in sh.get("t", {}):
                continue
            ln = next(l for l in sh["lines"] if "S" in l.get("t", {}))
            panels.append({"id": sh["id"], "label": sh["label"], "t": round(sh["t"]["S"][0], 1), "draw": sh["draw"], "chars": sh["chars"],
                           "text": sh["panel_label"], "speaker": NAMES[ln["who"]], "caption": re.sub(r"\*", "", ln["roman"]),
                           "hook": p["meta"]["hook"] if sh is p["shots"][0] else "", "tease": "tomorrow" in sh["panel_label"].lower()})
        sb["parts"].append({"num": p["num"], "chapter": p["chapter_en"], "title": p["meta"]["title"], "len": round(p["len_S"], 1),
                            "hook": p["meta"]["hook"], "panels": panels})
    json.dump(tj, open(os.path.join(OUT, "timings.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    json.dump(sb, open(os.path.join(HERE, "storyboard-data.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

    # voice scripts (talking-characters format; hold_after is extra and ignored by make_voices.py)
    os.makedirs(os.path.join(OUT, "voice"), exist_ok=True)
    mism_total = 0
    for p in parts:
        items = []
        for sh in p["shots"]:
            ls = [l for l in sh["lines"] if "S" in l.get("t", {})]
            for i, l in enumerate(ls):
                items.append((l, sh["hold"] if i == len(ls) - 1 else 0.0))
        vj, mm = voice_json(f"Brahmand Ep01 Part {p['num']} (Short)", items)
        mism_total += mm
        json.dump(vj, open(os.path.join(OUT, "voice", f"part{p['num']}.short.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    items = []
    for sec in [cold] + parts + [outro]:
        for sh in sec["shots"]:
            ls = [l for l in sh["lines"] if "L" in l.get("t", {})]
            for i, l in enumerate(ls):
                items.append((l, sh["hold"] if i == len(ls) - 1 else 0.0))
    vj, mm = voice_json("Brahmand Ep01 long video", items)
    mism_total += mm
    json.dump(vj, open(os.path.join(OUT, "voice", "long.json"), "w", encoding="utf-8"), ensure_ascii=False, indent=1)

    open(os.path.join(OUT, "STORYBOARD.md"), "w", encoding="utf-8").write(storyboard_md(parts, cold, outro, total_L))

    # PARTS.md
    rows = ["| Part | Chapter (long video) | Short title (English) | Hook text (9:16) | Short | Lines (Ishu / IV-AI words) | Long chapter | Payoff |", "|---|---|---|---|---|---|---|---|"]
    for p in parts:
        wS, nS = stats(p, "S")
        rows.append(f"| {p['num']} | {p['chapter_en']} | {p['meta']['title'].replace(' | ', ' · ')} | {p['meta']['hook']} | **{p['len_S']:.1f} s** | {nS} ({wS['ISHU']} / {wS['IVAI']}) | {ts(p['start_L'])} ({p['len_L']:.0f} s) | {md_cell(p['meta']['payoff'])} |")
    long_rows = ["| Segment | Starts | Length | Notes |", "|---|---|---|---|", f"| Cold open (long only) | 0:00 | {cold['len_L']:.1f} s | flash-forwards, the big question, title card |"]
    for p in parts:
        long_rows.append(f"| Card + Part {p['num']}: {p['chapter_en']} | {ts(p['start_L'])} | {p['len_L']:.1f} s | {CARD} s chapter card; Short-only hook/tease lines swapped for long-cut bridges |")
    long_rows.append(f"| Outro (long only) | {ts(outro['start_L'])} | {outro['len_L']:.1f} s | comment ask, next question, 5 s closing hold; YouTube end screen over the last 20 s |")
    long_rows.append(f"| **Total** | | **{ts(total_L)} ({total_L:.0f} s)** | target 12 to 14 min |")
    allS = sum(p["len_S"] for p in parts)
    nlines = {k: 0 for k in "NESL"}
    tot_lines = 0
    for sec in secs:
        for sh in sec["shots"]:
            for ln in sh["lines"]:
                tot_lines += 1
                for f in ln["flags"]:
                    nlines[f] += 1
    soft_cta = next(sh for p in parts for sh in p["shots"] if sh["id"] == "2.09L")["t"]["L"][0]
    rehook = next(p for p in parts if p["num"] == 5)["start_L"]
    rep = {
        "{{OVERVIEW}}": "\n".join(rows),
        "{{LONG}}": "\n".join(long_rows),
        "{{CHAPTERS_YT}}": chapters_yt(parts, cold, outro),
        "{{TOTAL_L}}": f"{ts(total_L)} ({total_L:.0f} s)",
        "{{SHORTS_SUM}}": f"{allS:.0f} s ({ts(allS)})",
        "{{SHORT_RANGE}}": f"{min(p['len_S'] for p in parts):.1f} to {max(p['len_S'] for p in parts):.1f} s",
        "{{COLD}}": f"{cold['len_L']:.1f} s", "{{OUTRO}}": f"{outro['len_L']:.1f} s",
        "{{N_LINES}}": str(tot_lines), "{{N_NEW}}": str(nlines["N"]), "{{N_EDIT}}": str(nlines["E"]),
        "{{N_VERB}}": str(tot_lines - nlines["N"] - nlines["E"]), "{{N_S}}": str(nlines["S"]), "{{N_L}}": str(nlines["L"]),
        "{{SOFT_CTA}}": f"{ts(soft_cta)} ({100 * soft_cta / total_L:.0f}%)", "{{REHOOK}}": f"{ts(rehook)} ({100 * rehook / total_L:.0f}%)",
        "{{CHUNK_MISMATCH}}": str(mism_total),
    }
    tw = {"ISHU": 0, "IVAI": 0}
    longest = (0, "")
    for p in parts:
        w, _ = stats(p, "S")
        for k in tw: tw[k] += w[k]
        for sh in p["shots"]:
            for ln in sh["lines"]:
                if "S" in ln.get("t", {}) and ln["dur"] > longest[0]:
                    longest = (ln["dur"], f"{NAMES[ln['who']]} in {sh['id']}, {ln['dur']:.1f} s ({ln['words']} words)")
    rep["{{IVAI_SHARE}}"] = f"{100 * tw['IVAI'] / (tw['IVAI'] + tw['ISHU']):.0f}%"
    rep["{{LONGEST}}"] = longest[1]
    for p in parts:
        rep[f"{{{{P{p['num']}_S}}}}"] = f"{p['len_S']:.0f} s"
        rep[f"{{{{P{p['num']}_L}}}}"] = ts(p["start_L"])
    for name in ("PARTS", "POSTING"):
        t = open(os.path.join(HERE, f"{name.lower()}.tmpl.md"), encoding="utf-8").read()
        for k, v in rep.items():
            t = t.replace(k, v)
        left = re.findall(r"\{\{[^}]*\}\}", t)
        if left:
            raise SystemExit(f"{name}: unfilled {left}")
        open(os.path.join(OUT, f"{name}.md"), "w", encoding="utf-8").write(t)

    ktab, nkit, unused = kit_md(secs, kit)
    t = open(os.path.join(HERE, "kit.tmpl.md"), encoding="utf-8").read().replace("{{KIT}}", ktab).replace("{{N_KIT}}", str(nkit)).replace("{{UNUSED}}", ", ".join(unused) or "none")
    open(os.path.join(OUT, "KIT-NEEDS.md"), "w", encoding="utf-8").write(t)
    t = open(os.path.join(HERE, "facts.tmpl.md"), encoding="utf-8").read().replace("{{FACTS}}", facts_md(facts))
    open(os.path.join(OUT, "FACT-CHECK.md"), "w", encoding="utf-8").write(t)

    print(f"Shorts: " + ", ".join(f"P{p['num']} {p['len_S']:.1f}s" for p in parts))
    print(f"Long: cold {cold['len_L']:.1f}s, " + ", ".join(f"P{p['num']} @{ts(p['start_L'])} {p['len_L']:.1f}s" for p in parts) + f", outro {outro['len_L']:.1f}s, total {ts(total_L)} ({total_L:.0f}s)")
    print(f"lines {tot_lines}: new {nlines['N']}, edited {nlines['E']}, Short-only {nlines['S']}, long-only {nlines['L']}; kit assets {nkit}; unused kit ids: {unused}; caption chunk mismatches {mism_total}")


if __name__ == "__main__":
    main()
