"""Build IV-AI-Brahmand-Week1-Plan.pdf (v2; Brahmand-Week1-Plan.pdf is v1) from the repo's own files (POSTING.md, PARTS.md, cast-v3 images).

Run from the repo root:  python3 productions/brahmand/plan-pdf/build.py
"""
import html
import re
import subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
PARTS_DIR = ROOT / "productions/brahmand/scripts/ep01-parts"
CAST = ROOT / "productions/brahmand/cast-v3"

posting = (PARTS_DIR / "POSTING.md").read_text(encoding="utf-8")


def block(text, label):
    """Text after **label:** up to the next **Field:** or heading; code fences unwrapped."""
    m = re.search(r"\*\*" + re.escape(label) + r"(?: \([^)]*\))?:\*\*(.*?)(?=\n\*\*[A-Z][^*]*:\*\*|\n## |\n---|\Z)", text, re.S)
    if not m:
        return ""
    body = m.group(1).strip()
    body = re.sub(r"^```\w*\n?|\n?```$", "", body.strip(), flags=re.M).strip()
    return body


def esc(s):
    return html.escape(s).replace("\n", "<br>")


parts = []
for m in re.finditer(r"^## Part (\d) · (\d+) s · ([^\n]+)\n(.*?)(?=^## )", posting, re.S | re.M):
    num, secs, day, body = m.groups()
    title_block = block(body, "YouTube Shorts title")
    title, _, hinglish = title_block.partition("\nHinglish option:")
    parts.append({
        "num": num, "secs": secs, "day": day.replace("(proposal)", "").strip(),
        "title": title.strip(), "hinglish": hinglish.strip(),
        "desc": block(body, "Description"),
        "pinned": block(body, "Pinned comment"),
        "ig": block(body, "Instagram Reel caption"),
        "cover": block(body, "Cover text"),
    })
assert len(parts) == 7, f"expected 7 parts, parsed {len(parts)}"

long_sec = posting[posting.index("## Saturday long video"):]
titles = re.findall(r"^\d\. (.+)$", long_sec, re.M)[:3]
hinglish_long = re.search(r"Hinglish option: (.+)", long_sec).group(1)
thumb = block(long_sec, "Thumbnail text")
long_desc = block(long_sec, "Description")
long_pinned = block(long_sec, "Pinned comment")

rows = "".join(
    f"<tr><td>{p['day']}</td><td>Part {p['num']}</td><td>{p['secs']} s</td><td>{esc(p['title'])}</td><td>{esc(p['cover'])}</td></tr>"
    for p in parts
)

cards = "".join(f"""
<section class="card">
  <h3>Part {p['num']} · {p['day']} · {p['secs']} s</h3>
  <div class="grid3">
    <div>
      <p class="lab">YouTube Shorts title</p><p class="big">{esc(p['title'])}</p>
      <p class="lab">Cover text (Reel and Short)</p><p class="big">{esc(p['cover'])}</p>
      <p class="lab">Pinned comment</p><p>{esc(p['pinned'])}</p>
    </div>
    <div>
      <p class="lab">Instagram Reel caption</p><pre>{html.escape(p['ig'])}</pre>
    </div>
    <div>
      <p class="lab">YouTube description</p><pre class="small">{html.escape(p['desc'])}</pre>
    </div>
  </div>
</section>""" for p in parts)

page = f"""<!doctype html><html><head><meta charset="utf-8"><title>IV-AI Brahmand Week 1 Plan</title>
<style>
@page {{ size: A4; margin: 14mm 13mm; }}
body {{ font: 9.5pt/1.4 "Inter", "Segoe UI", system-ui, sans-serif; color: #15172a; }}
h1 {{ font-size: 26pt; margin: 0 0 4px; letter-spacing: .5px; }}
h2 {{ font-size: 15pt; margin: 18px 0 8px; border-bottom: 2px solid #ffb547; padding-bottom: 4px; }}
h3 {{ font-size: 12pt; margin: 0 0 6px; }}
.sub {{ color: #555; margin: 0 0 14px; }}
.box {{ background: #f4f1ea; border-radius: 8px; padding: 10px 14px; margin: 10px 0; }}
img {{ width: 100%; border-radius: 6px; display: block; }}
table {{ border-collapse: collapse; width: 100%; font-size: 9.5pt; }}
th, td {{ border-bottom: 1px solid #ddd; padding: 5px 6px; text-align: left; vertical-align: top; }}
th {{ background: #0b1026; color: #f5f0e6; }}
.card {{ border: 1px solid #ddd; border-radius: 8px; padding: 10px 12px; margin: 0 0 12px; page-break-inside: avoid; }}
.grid3 {{ display: grid; grid-template-columns: 0.9fr 1fr 1.3fr; gap: 10px; }}
.grid3 > div {{ min-width: 0; }}
img.fit {{ width: auto; max-width: 100%; margin: 0 auto; }}
.row {{ display: flex; gap: 10px; align-items: flex-start; margin-top: 8px; page-break-inside: avoid; }}
.row img {{ max-height: 82mm; width: auto; max-width: 100%; }}
.lab {{ font-size: 8pt; text-transform: uppercase; letter-spacing: .6px; color: #8a6200; margin: 6px 0 1px; font-weight: 700; }}
.big {{ font-weight: 700; margin: 0; }}
p {{ margin: 0 0 4px; }}
pre {{ white-space: pre-wrap; overflow-wrap: anywhere; font: 7.6pt/1.35 "Inter", system-ui, sans-serif; background: #f7f7f9; padding: 5px 7px; border-radius: 5px; margin: 0; }}
pre.small {{ font-size: 6.6pt; }}
.brk {{ page-break-before: always; }}
ol li, ul li {{ margin-bottom: 3px; }}
.two {{ display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }}
</style></head><body>

<h1>IV-AI BRAHMAND · Week 1 plan</h1>
<p class="sub">Episode 1: "Time Travel" · 7 daily parts + the Saturday long video · v2, 27 Oct 2026, with your answers · nothing is published until you say go</p>

<div class="box"><b>How it works.</b> Every day one part (107 to 118 s) goes out as a YouTube Short and an Instagram Reel. On Saturday the 7 parts become one 13:41 YouTube video with chapters. All on-screen text is English; the characters speak Hindi + English.</div>

<h2>1. Your answers (27 Oct)</h2>
<ul>
<li><b>Name:</b> IV-AI Brahmand (every channel is "IV-AI &lt;name&gt;"). Wordmark: IV-AI in marigold over BRAHMAND.</li>
<li><b>Ishu:</b> the 3D toy, now modelled on your 7 photos (page 2).</li>
<li><b>Captions:</b> (a) the spoken Hinglish in English letters, word for word ("3a"). <b>Titles:</b> English ("English language"). Tell us if we read either short answer wrong.</li>
<li><b>Voice:</b> Sarvam. 8 voices tested for about Rs 1; our picks: Ishu = Kabir, IV-AI = Anand (documentary). Listen to the samples first.</li>
</ul>
<h2>Still to pick (nothing is animated until you approve)</h2>
<ol>
<li><b>Approve Ishu v3</b>, or say what to change (hair, face, beard, shirt).</li>
<li><b>Voices:</b> Kabir + Anand, or the runners-up (Aditya, Ashok). 18 s dialogue sample sent with this PDF.</li>
<li><b>Thumbnail:</b> A (question), B (statement), or test both.</li>
<li><b>Handles:</b> check @IVAIBrahmand (YouTube) and @ivai.brahmand (Instagram) are free.</li>
<li><b>Calendar:</b> Part 1 on Sunday through Part 7 on Saturday morning; long video Saturday evening.</li>
</ol>

<div class="brk"></div>
<h2>2. The cast</h2>
<p><b>IV-AI</b>: the gold-foil space probe you liked, now named IV-AI.</p>
<img class="fit" src="ivai-pair.png" style="max-height:62mm">
<p style="margin-top:8px"><b>Ishu v3: the 3D toy, modelled on your photos</b>: the swept fringe, thick straight brows, full cheeks, stubble with a darker chin, the broad smile, the silver chain, the kada on the right wrist, the watch on the left, an open-collar printed shirt. Below: on the rooftop with IV-AI; smile, talk, think, surprised, wink.</p>
<img class="fit" src="ishu-v3.jpg" style="max-height:150mm">

<div class="brk"></div>
<h2>3. The channel page (English only)</h2>
<img class="fit" src="{(CAST / 'page/mock-youtube-channel.png').as_uri()}" style="max-height:78mm">
<p class="lab">Thumbnail options for the long video: A (left) and B (right)</p>
<img src="thumbs-v3.jpg">
<div class="row">
  <div style="width:38%"><p class="lab">Instagram profile</p><img src="{(CAST / 'page/mock-instagram-profile.png').as_uri()}"></div>
  <div style="width:22%"><p class="lab">Reel cover</p><img src="{(CAST / 'page/reel-cover/reel-cover-example.png').as_uri()}"></div>
  <div style="width:40%"><p class="lab">Instagram grid</p><img src="{(CAST / 'page/instagram-grid-mock.png').as_uri()}"></div>
</div>

<div class="brk"></div>
<h2>4. Week 1 at a glance</h2>
<table><tr><th>Day</th><th>Part</th><th>Length</th><th>Short / Reel title</th><th>Cover text</th></tr>{rows}
<tr><td>Saturday evening</td><td>Long video</td><td>13:41</td><td>{esc(titles[0])}</td><td>{esc(thumb.split('(')[0])}</td></tr></table>

<div class="box"><b>Every upload:</b> "Not made for kids"; our own sound only; no altered-content label (cartoon characters, AI voices) unless a scene looks photoreal; schedule as private, then publish after your go. Instagram: cover set, max 5 hashtags, first comment = the pinned question.</div>

<h2>5. Daily posting details</h2>
{cards}

<div class="brk"></div>
<h2>6. Saturday long video</h2>
<p class="lab">Title options</p><ol>{''.join(f'<li>{esc(t)}</li>' for t in titles)}</ol>
<p class="lab">Thumbnail text</p><p>{esc(thumb)}</p>
<p class="lab">Pinned comment</p><p>{esc(long_pinned)}</p>
<p class="lab">Description (chapters + sources)</p><pre class="small">{html.escape(long_desc)}</pre>

<h2>7. Your week</h2>
<ul>
<li><b>Before launch:</b> approve the picks in section 1, check the handles.</li>
<li><b>Each evening (about 10 min):</b> watch tomorrow's part, reply "go" or a change.</li>
<li><b>Each day after posting (about 15 min):</b> pin the comment, reply to the first comments.</li>
<li><b>Saturday:</b> approve the long video and its thumbnail.</li>
</ul>
<p class="sub">Full files in the repo: productions/brahmand/scripts/ep01-parts/ (POSTING.md, STORYBOARD.md, storyboard-sheet.png, FACT-CHECK.md) and productions/brahmand/cast-v3/ (APPROVAL-SHEET.png), productions/brahmand/voice-test/ (voice samples).</p>
</body></html>"""

out_html = HERE / "plan.html"
out_html.write_text(page, encoding="utf-8")
pdf = HERE / "IV-AI-Brahmand-Week1-Plan.pdf"
js = f"""
const {{ chromium }} = require('playwright');
(async () => {{
  const b = await chromium.launch();
  const p = await b.newPage();
  await p.goto('{out_html.as_uri()}', {{ waitUntil: 'networkidle' }});
  await p.pdf({{ path: '{pdf}', format: 'A4', printBackground: true, margin: {{ top: '14mm', bottom: '14mm', left: '13mm', right: '13mm' }} }});
  await b.close();
}})();
"""
subprocess.run(["node", "-e", js], check=True)
print(pdf)
