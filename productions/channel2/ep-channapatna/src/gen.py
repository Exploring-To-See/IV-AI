#!/usr/bin/env python3
"""Re-time the Channapatna episode storyboard from ep.src.json.
Usage: python3 gen.py            -> writes timing.json, prints a report, refreshes the GEN blocks in ../STORYBOARD.md
Timing rule (scriptwriter memory): spoken seconds = Devanagari words / wps, plus a short gap per line, plus explicit 'Holds' for silent screen time."""
import json, re, sys, os
here = os.path.dirname(os.path.abspath(__file__))
d = json.load(open(os.path.join(here, 'ep.src.json'), encoding='utf-8'))
wps = d['meta']['wps']; gap = d['meta']['line_gap']

def words(t):
    t = re.sub(r'\[[^\]]*\]', ' ', t)          # bracketed notes are not spoken
    return len([w for w in re.split(r'\s+', t.strip()) if w])

def mmss(x):
    x = int(round(x)); return f"{x//60}:{x%60:02d}"

t = 0.0
rows = []
for s in d['shots']:
    w = words(s.get('time_vo', s['vo']))
    spoken = w / wps
    dur = spoken + gap + s.get('hold', 0)
    rows.append(dict(id=s['id'], ch=s['ch'], start=t, dur=dur, words=w, spoken=spoken, hold=s.get('hold', 0)))
    t += dur
total = t
tw = sum(r['words'] for r in rows)

ch_rows = []
for c in d['chapters']:
    rs = [r for r in rows if r['ch'] == c['n']]
    ch_rows.append(dict(n=c['n'], name=c['name'], roman=c['roman'], start=rs[0]['start'], end=rs[-1]['start'] + rs[-1]['dur'],
                        words=sum(r['words'] for r in rs), holds=sum(r['hold'] for r in rs), shots=len(rs)))

out = dict(total_s=round(total, 1), total_mmss=mmss(total), words=tw, shots=rows, chapters=ch_rows)
json.dump(out, open(os.path.join(here, 'timing.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

# ---- checks
warn = []
for r in rows:
    if r["words"] > 60: warn.append(f"shot {r['id']}: {r['words']} words in one line ({r['spoken']:.1f} s), consider splitting")
first3 = 0; acc = 0
for s in d['shots']:
    w = words(s.get('time_vo', s['vo']))
    if acc + w / wps <= 3.0: first3 += w; acc += w / wps
    else: first3 += int((3.0 - acc) * wps); break
print(f"TOTAL {mmss(total)} ({total:.0f} s)  words {tw}  shots {len(rows)}  first-3s words {first3}")
for c in ch_rows: print(f"  ch{c['n']} {mmss(c['start'])}-{mmss(c['end'])}  {c['words']} words  holds {c['holds']} s  {c['name']}")
lo, hi = d['meta']['target_min'] * 60, d['meta']['target_max'] * 60
print('IN RANGE' if lo <= total <= hi else 'OUT OF RANGE (8 to 10 min)')
cold = [r for r in rows if r['ch'] == 0]; cold_end = cold[-1]['start'] + cold[-1]['dur']
print(f"cold open ends at {cold_end:.1f} s (target about 30)")
for w in warn: print('WARN', w)
# markers for beats
for s, r in zip(d['shots'], rows):
    if s.get('beat'): print(f"  beat at {mmss(r['start'])} ({r['start']/total*100:.0f}% in): shot {s['id']}: {s['beat']}")

# ---- markdown blocks
def esc(x): return x.replace('|', '\\|')
blocks = {}
lines = ["| # | Chapter (paste into the YouTube description) | Starts | Ends | Words | Holds (s) |", "|---|---|---|---|---|---|"]
for c in ch_rows:
    lines.append(f"| {c['n']} | {c['name']} / {c['roman']} | {mmss(c['start'])} | {mmss(c['end'])} | {c['words']} | {c['holds']:g} |")
lines.append(f"| | **Total** | 0:00 | **{mmss(total)}** | **{tw}** | {sum(r['hold'] for r in rows):g} |")
lines.append("")
lines.append("Description-ready chapter list:")
lines.append("")
lines.append("```")
for c in ch_rows: lines.append(f"{mmss(c['start'])} {c['roman']}")
lines.append("```")
blocks['chapters'] = "\n".join(lines)

SRC = d['sources']
out_lines = []
for c in d['chapters']:
    out_lines.append(f"#### Chapter {c['n']}: {c['name']}  ({c['roman']})")
    out_lines.append("")
    out_lines.append("| Shot | Time | VO (Devanagari) and Roman caption | On-screen visual | Map or data used | Motion | Numbers on screen and source | Tool |")
    out_lines.append("|---|---|---|---|---|---|---|---|")
    for s, r in zip(d['shots'], rows):
        if s['ch'] != c['n']: continue
        nums = "; ".join(f"{n} [{k}]" for n, k in s['nums']) if s['nums'] else "none"
        vo = f"**{s['who']}:** {esc(s['vo'])}<br>*{esc(s['cap'])}*"
        if s.get('hold'): vo += f"<br>Holds: {s['hold']:g} s silent"
        if s.get('beat'): vo += f"<br>**Beat:** {esc(s['beat'])}"
        out_lines.append(f"| {s['id']} | {mmss(r['start'])} ({r['dur']:.0f} s) | {vo} | {esc(s['vis'])} | {esc(s['data'])} | {esc(s['motion'])} | {esc(nums)} | {esc(s['tool'])} |")
    out_lines.append("")
blocks['shots'] = "\n".join(out_lines)

sh = ["| # | Short (30 to 60 s) | Cut from | Length (computed) | Hook (first 2 s) | Note |", "|---|---|---|---|---|---|"]
idx = {r['id']: r for r in rows}
for x in d['shorts']:
    rs = [idx[i] for i in x['shots']]
    ln = sum(r['dur'] for r in rs)
    span = f"{x['shots'][0]} to {x['shots'][-1]}" if len(x['shots']) > 1 else x['shots'][0]
    sh.append(f"| {x['n']} | {x['name']} | shots {', '.join(x['shots'])} (first at {mmss(rs[0]['start'])}) | {ln:.0f} s | {esc(x['hook'])} | {esc(x['note'])} |")
    if ln > 60: print(f"WARN short {x['n']} is {ln:.0f} s (over 60)")
    if ln < 25: print(f"WARN short {x['n']} is {ln:.0f} s (under 25; add a shot or a hold)")
    print(f"  short {x['n']}: {ln:.0f} s")
blocks['shorts'] = "\n".join(sh)


bt = ["| Time | % in | Shot | Device |", "|---|---|---|---|"]
for sx, rx in zip(d['shots'], rows):
    if sx.get('beat'): bt.append(f"| {mmss(rx['start'])} | {rx['start']/total*100:.0f}% | {sx['id']} | {esc(sx['beat'])} |")
blocks['beats'] = "\n".join(bt)
durs = sorted(rows, key=lambda r: -r['dur'])
blocks['stats'] = (f"- Computed length **{mmss(total)}** ({total:.0f} s), {tw} spoken words, {len(rows)} shots, average shot {total/len(rows):.1f} s, silent holds {sum(r['hold'] for r in rows):g} s in total.\n"
  f"- Longest shots: " + ", ".join(f"{r['id']} ({r['dur']:.0f} s)" for r in durs[:6]) + ". In the build, split each of these into two or three picture changes (the Motion cell gives the first one) so the picture changes at least every 8 s.\n"
  f"- Cold open (chapter 0) runs 0:00 to {mmss(cold_end)}; first 3 s carry {first3} words (limit 7 for a 3-second hook).")

sp = ["| ID | Source | Opened? |", "|---|---|---|"]
blocks['sources'] = "\n".join(f"- **{k}**: {v}" for k, v in SRC.items())

md_path = os.path.join(here, '..', 'STORYBOARD.md')
if os.path.exists(md_path):
    md = open(md_path, encoding='utf-8').read()
    for k, v in blocks.items():
        md = re.sub(rf'(<!-- GEN:{k} -->).*?(<!-- /GEN:{k} -->)', lambda m: m.group(1) + "\n" + v + "\n" + m.group(2), md, flags=re.S)
    open(md_path, 'w', encoding='utf-8').write(md)
    print('STORYBOARD.md refreshed')
