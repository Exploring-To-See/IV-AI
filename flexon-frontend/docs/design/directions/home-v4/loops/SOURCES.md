# Tile loops (D-31, round 2)

Made on 28 Nov 2026 with HeyGen at Ishan's request ("moving photos", night match broadcast theme; test one first, then the rest). Each loop is 5 s, 4:3, made from the night still of the same business in `../../home-v3/photos/<name>-night.webp` (itself an edit of the day photo). Cost: about 2 credits per night still and 2 per loop; 24 credits for all pictures and loops so far.

| File | Business | Motion |
|---|---|---|
| play-night-web.mp4 | FLEXON PLAY | Backhand volley under floodlights, partner tracks the ball |
| builds-night-web.mp4 | FLEXON BUILDS | Roller lays the green coat, line tape pressed down, haze in the beams |
| events-night-web.mp4 | FLEXON EVENTS | Handshake at the net, crowd applauds, trophy in the foreground |
| venues-night-web.mp4 | FLEXON VENUES | Slow dolly into the lit courts, haze under the roof lights |

Web copies: 720 px wide, H.264, CRF 27, no audio, fast start (410 to 645 KB each). The 1024x768 originals with sound are not in the repository. Check HeyGen's terms for commercial use before public launch.

`<name>-night-loop.mp4` (4.5 s, the files the web app ships in `assets/video/home`) were re-cut on 28 Nov 2026 from the `-web.mp4` files with a 125 ms crossfade at the seam instead of the first 0.75 s dissolve, which showed every player twice for most of a second (`recut.py`; see `assets/video/home/SOURCES.md`).
