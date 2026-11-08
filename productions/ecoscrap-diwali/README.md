# EcoScrap Renewables FZ-LLC: Happy Diwali (15 s, 9:16)

Corporate Diwali greeting for EcoScrap, made on 8 Nov 2026 from the brand banner Ishan uploaded.

## Deliverables (`out/`)
- `EcoScrap-Happy-Diwali-15s-1080x1920.mp4`: the master. 1080×1920, 24 fps, H.264 + AAC, 15.0 s, -14.1 LUFS, -1.8 dBFS peak
- `preview-540x960.mp4`: light preview for phones
- `cover.jpg`: still at 12 s, for the WhatsApp or Reels cover
- `contact-sheet.png`: one frame every 2 s of the HeyGen clip

## How it was made
1. **First frame** (`frame/frame.html`, shot with Playwright to `frame/first.jpg`): the EcoScrap logo cut from the banner (world-map dots removed, black keyed out by brightness into `logo_a.png`), "Happy DIWALI" in Great Vibes and Cinzel Decorative, the line "May this festival of lights spark a greener, brighter tomorrow" (Cinzel), five clay diyas and the banner's gold arcs. Fonts are OFL, from Fontsource.
2. **HeyGen** `image_to_video` (heygen-video-1, 1080p, 15 s, prompt enhancement "quality"), video id `7f59ff5aeddb4040b96b5fa2e03763bd`, seed 2306058066. The prompt locks the logo and every word, and animates only the diya flames, gold and white fireworks behind the logo, gold dust, bokeh and one gleam across the logo ring. Output 1080×1890 with its own fireworks sound.
3. **Finish** (ffmpeg): scaled and centre-cropped to 1080×1920, 0.4 s fade in and 0.6 s fade out; music bed from the HeyGen catalog ("warm celebratory instrumental Indian theme, shehnai, sitar, bansuri, soft dholak", id `5a3faa00034b4fe799e0d60603bb6a92`) with HeyGen's fireworks audio 11 dB under it, normalised to -14 LUFS and limited.

## Cost
12 HeyGen premium credits (1,127 before, 1,115 after). Music from the HeyGen catalog, no extra charge.

## QA
- Logo, wordmark, tagline, icons and greeting stay readable in every sampled frame (contact sheet, 14.5 s frame checked).
- Mid-clip (about 2 to 8 s) the fireworks pass behind the logo and get busy; the text stays readable.
- Not yet heard by a person: listen once before posting.
- Not posted anywhere. Ishan or EcoScrap publishes.
