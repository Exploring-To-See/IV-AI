# Chai Pe AI: brand kit

The look from `../CHANNEL.md` section 7, turned into real files. CHANNEL.md wins if the two ever disagree; change it there first, then here, then rebuild.

![contact sheet](contact-sheet.png)

## 1. Colour tokens (exact, from CHANNEL.md)

| Token | Value | Use |
|---|---|---|
| Paper | `#FFF4E0` | backgrounds |
| Chai | `#6B4226` | body text on Paper, Botu's body |
| Masala | `#FF7A1A` | accent, the key word, CTA, profile picture background |
| Ink | `#1E1A17` | headings, every outline |
| Sahi | `#21A366` | correct / real, "Asli" |
| AI | `#E5484D` | fake / wrong, "AI", warnings |
| Steam | `#FFFFFF` at 80% | Botu's steam, sparkles |

Illustration-only tints (inside Botu's art, never for text or UI): glass `#FFFBF3`, froth `#F5D9AE`, chai liquid `#D98E4A`, body highlight `#8F5C38`. All live in `src/tokens.cjs`.

Ratio on a layout: about 60% Paper, 30% Ink/Chai, 10% Masala. One Masala thing per frame gets the eye; Sahi and AI only ever mean right and wrong.

## 2. Type

Fonts are in `fonts/` (Google Fonts, SIL Open Font License 1.1, licences `fonts/OFL-Baloo2.txt` and `fonts/OFL-Inter.txt`). Baloo 2 has Devanagari, so Hindi headlines work in the same face.

| Role | Font | Size on a 1080 px wide canvas | Line height |
|---|---|---|---|
| Display (thumbnail words, cover title) | Baloo 2 ExtraBold 800 | 150 to 190 | 0.86 to 0.95 |
| H1 (CTA slide) | Baloo 2 ExtraBold 800 | 128 | 0.95 |
| H2 (slide heading) | Baloo 2 ExtraBold 800 | 84 | 0.95 |
| Reel caption | Baloo 2 ExtraBold 800 | 96 to 110 | 1.0 |
| Body, clues | Inter Medium 500 | 36 to 42 | 1.3 |
| Labels, pills, tagline | Inter Bold 700 / ExtraBold 800 | 28 to 44 | 1.2 |

Tagline: "AI seekho, chai ke time mein." in Inter SemiBold, Chai on light, Paper on dark.

## 3. Caption style (burned into every reel and Short)

![caption style](caption-style.png)

- Baloo 2 ExtraBold, white, 6 px Ink outline, the one key word in Masala.
- In CSS: `color:#fff; -webkit-text-stroke:12px #1E1A17; paint-order:stroke fill;` (the 12 px stroke is painted under the fill, so 6 px shows outside the letters).
- 2 lines max, 3 to 5 words a line, centred, in the middle band of the frame: clear of the top bar, the right-hand like and comment buttons and the bottom caption area. Check in the Instagram and YouTube preview before posting.
- Motion: calm ease-out, no bounce on text. Botu may land with one damped bounce.

## 4. Botu

`botu/` has four poses as SVG plus 1024 x 1024 transparent PNG: `wave` (hello, intros), `thinking` (big steam with a steam question mark: questions, "Bewakoof Sawaal"), `surprised` (reveals, "AI ya Asli?", scams), `pointing` (points right at the thing to look at; mirror it with `transform: scaleX(-1)` to point left). `face` is the head only, for small spaces.

Build rules: Ink outline on everything (14 px on the 1024 board), steam is white 80% inside an Ink outline so it reads on Paper and on Masala, two dot eyes with a white glint, Masala cheeks, the Masala collar is the chai-glass holder. He is drawn in `src/botu.cjs`; add a pose there, never redraw him by hand in another tool.

## 5. Layout

- Margins 72 px on 1080 canvases (64 px on the 1280 thumbnail). Corner radius 18 to 40 px on cards, full pill on tags.
- Outlines: 5 to 8 px Ink on cards and pills, 14 to 16 px on big shapes; hard offset shadow `14px 14px 0 Ink` for the one thing to tap.
- Thumbnails (`thumbnail-template/template.html`, 1280 x 720): 0 to 4 big words that never repeat the title, one focal zone (the Masala sun + phone + Botu), bottom-right corner left for YouTube's timestamp, checked at 168 x 94.
- Carousels (`carousel/template.html`, 1080 x 1350): top bar (series pill + `n/total`), one idea per slide, footer with the handle and "Swipe karo". Layouts: `cover`, `content` (crossword grid + clues), `answer` (filled grid in Sahi), `cta` (Masala background, comment keyword in a Paper card).
- Highlight covers: Masala, a Paper disc with Ink ring, one icon in the middle. Same recipe for any new cover.
- YouTube banner: everything with words sits in the centre 1546 x 423 safe area (see `youtube-banner-safe-area-guide.png`, red dashes); only decoration outside it.

## 6. Do and don't

| Do | Don't |
|---|---|
| Use the tokens above as they are | Invent new accent colours or gradients on text |
| Put Botu on Paper, Masala, Ink or footage | Put Botu on a Chai-brown background (his body disappears) |
| One key word in Masala per caption | Colour half the sentence |
| Sahi = real/correct, AI red = fake/wrong, always | Use green or red as decoration |
| Draw apps as generic phones and chat bubbles | Use third-party logos (ChatGPT, Gemini, WhatsApp marks) or real people's faces |
| Write app names as plain text when needed ("ChatGPT") | Claim "free" or any feature on a thumbnail before checking on a phone |
| Keep 0 to 4 words on a thumbnail | Repeat the video title on the thumbnail |
| Ease-out motion, one damped bounce for Botu | Bouncing or wobbling text |

## 7. Files

| Path | What | Size |
|---|---|---|
| `botu/{wave,thinking,surprised,pointing}.svg/.png` | Botu poses | 1024 x 1024, transparent |
| `botu/face.svg/.png` | Botu head only | 872 x 1180, transparent |
| `logo/logo-horizontal.svg/.png` | Botu face + wordmark + tagline | 2754 x 950, transparent |
| `logo/logo-horizontal-reverse.svg/.png` | same, for dark backgrounds | 2754 x 950, transparent |
| `logo/logo-stacked.svg/.png` | waving Botu over wordmark + tagline | 2114 x 2338, transparent |
| `logo/wordmark.svg/.png`, `wordmark-reverse.svg/.png` | "Chai Pe AI" only | 1986 x 416, transparent |
| `profile-picture.svg/.png` | Instagram + YouTube avatar, Botu face on Masala | 1080 x 1080 |
| `youtube-banner.svg/.png` | channel art, text inside the safe area | 2560 x 1440 |
| `youtube-banner-safe-area-guide.png` | same with the safe area drawn (do not upload) | 2560 x 1440 |
| `youtube-watermark.svg/.png` | video watermark (subscribe button) | 150 x 150, transparent |
| `highlights/{start,ai-ya-asli,prompts,scam-pakdo,sawaal}.svg/.png` | Instagram highlight covers | 1080 x 1920 |
| `thumbnail-template/template.html` | long-form thumbnail template (URL parameters) | 1280 x 720 |
| `thumbnail-template/example-chatgpt-pehli-baar.png` | example for "ChatGPT pehli baar, phone pe" | 1280 x 720 |
| `carousel/template.html` | C1 carousel template, 4 layouts, edit `DECK` | 1080 x 1350 |
| `carousel/example-{cover,content,answer,cta}.png` | layout examples with SAMPLE text | 1080 x 1350 |
| `caption-style.png` | caption reference frame | 1080 x 1920 |
| `contact-sheet.png` | everything on one page | 2496 wide |
| `fonts/` | Baloo 2 (700, 800), Inter (500 to 800), OFL licences | |
| `src/` | `build.cjs` (makes every file above), `botu.cjs`, `text.cjs`, `tokens.cjs`, `caption-sample.html` | |

SVG logos, banner and covers have their text converted to outlines, so they open anywhere without the fonts installed. The HTML templates load the fonts from `fonts/`.

## 8. Rebuild and make new ones

PowerShell, from the repo root:

```powershell
npm install --prefix productions/chai-pe-ai/brand/src        # opentype.js + playwright, pinned in src/package.json
npx --prefix productions/chai-pe-ai/brand/src playwright install chromium   # once per machine
node productions/chai-pe-ai/brand/src/build.cjs
```

- New thumbnail: open `thumbnail-template/template.html?kicker=GEMINI&line1=PHOTO&line2=BOLEGI!&ep=Class%202&pose=surprised` in Chrome and screenshot the 1280 x 720 box, or add a line to the `shots` list in `src/build.cjs`.
- New carousel: copy `carousel/template.html`, replace `DECK` (words with row, column, direction and clue; the grid builds itself), then export each slide with `?slide=cover` and so on.
- Check before posting: Instagram handle `@chaipe.ai` and YouTube `@ChaiPeAI` are not yet confirmed free (CHANNEL.md section 2). The handle in the carousel is one field in `DECK`.
