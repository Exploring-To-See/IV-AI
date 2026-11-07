# Ishu as the approved render, on the rooftop (7 Nov 2026)

Ishan, 7 Nov, on the painted Ishu: "The Ishu looks bad. Replace with this if possible, extract the face and create a render character to use" (the hero render, `cast-final/reference/ishu-hero.png`, the same file he sent).

Method: HeyGen `reference_to_video` (heygen-video-1, 9:16, 768p, "quality") with three references: the hero render (HeyGen asset 3511a7e2e9ca4dcfab2a51b932558645, for face and outfit), IV-AI's satellite render (asset cdfa9d0ab1904a5292daddc545cde097) and our empty style-frame rooftop (`rooftop-empty.jpg`, asset ccbf62d660fc4f148cb536d74e2687f7). The prompt asks for the character reference's 3D render style, so the whole shot (rooftop, chai, string lights, city, satellite) is one consistent look. No lip sync: Ishu reacts, IV-AI narrates.

| Clip | Video id | Length | What happens | Reel 1 section |
|---|---|---|---|---|
| r1-lookup | 45f0235d668f45249b295ddd930ffd59 | 6 s | IV-AI floats down above the string lights; Ishu looks up in wonder and smiles | opening |
| r2-point | 26753a5e72e444749cef88bb57d432e7 | 8 s | Ishu points at the sky, a shooting star crosses; IV-AI looks too | light-speed rule |
| r3-phone | adfb79052cd2412994eb2ca70dbff516 | 8 s | IV-AI floats up to his phone; he grins | "time travel is real... your phone" |
| r4-think | 19740d791128495dad9d2d656883269a | 8 s | chin on hand, thinking; IV-AI tilts curiously | train puzzle |
| r5-surprised | e70010e4a3554d7d9212f2e13ab472fd | 6 s | hands up, then hands on head; IV-AI does a full spin | the big idea |

Likeness held in all five (face, quiff, stubble, shirt print, chain, kada, watch). Cost: **41 premium credits** for the five (1,168 → 1,127; about 1 credit per second, much more than `image_to_video` at about 3 per clip). Text on these shots moved to a slim strip at the top (`strip()` in `../reel1-sf.js`) so it never covers IV-AI or Ishu.
