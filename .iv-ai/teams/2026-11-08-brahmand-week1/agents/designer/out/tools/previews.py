# Run from the repo root (PowerShell or bash):
#   python .iv-ai/teams/2026-11-08-brahmand-week1/agents/designer/out/tools/previews.py productions/brahmand/launch/kit-v2/out .iv-ai/teams/2026-11-08-brahmand-week1/agents/designer/out/render .iv-ai/teams/2026-11-08-brahmand-week1/agents/designer/out/render/preview
# Make true-size previews (Lanczos) of before (kit-v2/out) and after (designer render) assets.
import sys, os
from PIL import Image, ImageDraw
before, after, dest = sys.argv[1], sys.argv[2], sys.argv[3]
covers = ['cover-0a-meet-ivai','cover-0b-trailer','cover-r1-gps','cover-r2-flying-clocks','cover-r3-muons','cover-r4-head-feet','cover-r5-black-hole','cover-r6-astronauts','cover-r7-past']
THUMBS = {'before': ['thumb-a-is-time-travel-real','thumb-b-every-day','thumb-c-time-bends'], 'after': ['thumb-a-future-yes-past','thumb-b-time-bends','thumb-c-36-min-younger']}
for tag, src in (('before', before), ('after', after)):
    d = os.path.join(dest, tag); os.makedirs(d, exist_ok=True)
    for c in covers:
        im = Image.open(os.path.join(src, c + '.jpg')).convert('RGB')
        im.resize((390, 693), Image.LANCZOS).save(os.path.join(d, c + '@390.jpg'), quality=92)
        g = im.crop((0, 240, 1080, 1680)).resize((129, 172), Image.LANCZOS)  # one grid tile on a 390 px phone
        g.save(os.path.join(d, c + '@grid129.jpg'), quality=92)
    for t in THUMBS[tag]:
        im = Image.open(os.path.join(src, t + '.jpg')).convert('RGB')
        im.resize((320, 180), Image.LANCZOS).save(os.path.join(d, t + '@320.jpg'), quality=92)
        im.resize((168, 94), Image.LANCZOS).save(os.path.join(d, t + '@168.jpg'), quality=92)
    pp = Image.open(os.path.join(src, 'profile-picture-800.png')).convert('RGB')
    for sz in (110, 32):
        t = pp.resize((sz, sz), Image.LANCZOS); m = Image.new('L', (sz, sz), 0); ImageDraw.Draw(m).ellipse((0, 0, sz - 1, sz - 1), fill=255)
        o = Image.new('RGB', (sz, sz), (0, 0, 0)); o.paste(t, (0, 0), m); o.save(os.path.join(d, f'profile@{sz}.png'))
    b = Image.open(os.path.join(src, 'youtube-banner-2560x1440.jpg')).convert('RGB')
    b.resize((640, 360), Image.LANCZOS).save(os.path.join(d, 'banner@640.jpg'), quality=92)
    b.crop((507, 508, 2053, 931)).resize((390, 107), Image.LANCZOS).save(os.path.join(d, 'banner-mobile@390.jpg'), quality=92)
    hl = 'highlight-1-start-here-v2.jpg' if tag == 'before' else 'highlight-1-start-here-v3.jpg'
    h = Image.open(os.path.join(src, hl)).convert('RGB').crop((0, 420, 1080, 1500)).resize((64, 64), Image.LANCZOS)
    m = Image.new('L', (64, 64), 0); ImageDraw.Draw(m).ellipse((0, 0, 63, 63), fill=255); o = Image.new('RGB', (64, 64)); o.paste(h, (0, 0), m)
    o.save(os.path.join(d, 'highlight-start@64.png'))
print('ok')
