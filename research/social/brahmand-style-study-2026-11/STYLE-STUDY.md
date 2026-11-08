# IV-AI Brahmand: how 10 illustrated-storytelling pages do it (8 Nov 2026)

Ishan, 8 Nov, on Reel 1 with Ishu: "Looks better but characters look bad. Off beat. Little value addition and very average script. Remove Ishu. IV-AI is enough. Focus on story narration and illustration with the IV-AI satellite being the hero. Research 10 more Instagram pages of similar style and study how to do."

This adds 10 pages to `../brahmand-instagram-2026-11/COMPETITORS.md` (which already covers Kurzgesagt, Zack D. Films, Astrum, Cleo Abram, Veritasium, Getsetfly, Antriksh, FactTechz and the big repost pages).

## How this was gathered (and its limits)

- **Instagram itself was not opened** (it refuses automated readers; CLAUDE.md). These pages post the same vertical videos to Instagram Reels and YouTube Shorts, so the videos were studied on YouTube.
- **YouTube, metadata only, no login, no cookies** (`yt-dlp --flat-playlist`, 8 Nov 2026): each channel's newest 24 to 40 Shorts with YouTube's rounded view counts. Files in `data/`. Then each Short was compared with **its own channel's median**, so a 10× hit means "10 times this channel's normal", which is fair across channels of different sizes.
- **Not measured:** the videos themselves (first frames, cut rate, on-screen text, script). The per-video download hit YouTube's bot check ("Sign in to confirm you're not a bot") on all 6 tries, so per the house rule we stopped: no cookies. Section 5 lists 8 Shorts for a person to watch and note.
- **Instagram follower counts:** the trackers now load only in a browser; the ones found are given with their source. Views are lifetime counts on 8 Nov.

## 1. The 10 pages

| # | Page | Style | Size (source, date) | Shorts median (n) | Best Shorts vs their own median | Weakest |
|---|---|---|---|---|---|---|
| 1 | **Primal Space** | Clean 2D motion-graphics animation of real machines and events; one calm narrator | YouTube 1.95M subs (yt-dlp, 8 Nov) | 66K (40) | "There's so much buried underground 😱" **36×**; "How Voyager 2 Escaped the Sun's Gravity" **21×**; "The Silk Heist That Ended China's Monopoly" **21×**; "How Stanley Kubrick Filmed The Space Odyssey" 17×; "How The Sun Kept Voyager On Course" 15× | "Why Galaxies Are Racing Away From Us" 0.4× |
| 2 | **What If** | 3D-animated scenario simulations, one narrator | YouTube 8.99M (yt-dlp) | 37K (40) | "What If We Nuked a Hurricane?" **15×**; "What If You Spent a Nanosecond in a Black Hole?" **12×**; "What If Voyager 1 Crashed on an Alien Planet?" 5× | "What If the Oceans Caught Fire?" 0.1×; "Solar Storms Can Black Out Cities. Is Your Home Ready?" 0.3× |
| 3 | **MinuteEarth** | Hand-drawn 2D animation, a narrator with a playful voice | YouTube 3.34M (yt-dlp) | 129K (40) | "The Coyote Paradox" **12×**; "Why do humans stop growing?" 6×; "Why do female creatures eat their partner?" 4× | "What makes some sunsets so spectacular?" 0.14× |
| 4 | **Animagraffs** | Detailed 3D animated cutaways of machines | YouTube 1.94M (yt-dlp) | 98K (11) | "How an airliner APU works" **12×**; "How airliner brakes work" 12×; thrust reversers 8× | "What the underlying frame of an airliner looks like" 0.5× |
| 5 | **The Infographics Show** | Recurring 2D cartoon characters, one narrator, high stakes | YouTube 15.5M (yt-dlp); Instagram about 103K (IQFluence, 20 Oct 2026) | 303K (40) | "What Happens When You Are Shot" **10×**; war and military stakes 5 to 10× | "Shrimps Heart is in its Head" 0.35× |
| 6 | **TED-Ed** | Animated lessons, a different illustrator each time | YouTube 23M (yt-dlp) | 130K (24) | "Would you take the road less traveled?" 4× | "How can you overcome writer's block?" 0.3× |
| 7 | **Hashem Al-Ghaili** | Science news clips and AI-animated futures | YouTube 1.2M (yt-dlp); his largest audience is on Facebook (reports cite 30M+, older and promotional) | 4.3K (40) | "Flying car" **256×**; "Black Hole Apocalypse" **196×** | soft self-help and announcements 0.3× |
| 8 | **Think School** (India) | Hinglish business and science stories, motion graphics over a host | YouTube 6.62M (yt-dlp) | 79K (40) | "Why Elon Musk Wants to Bomb Mars" **18×**; "Ex-ISRO Scientist Reveals Space Secrets!" **13×**; "He Left ISRO to Build an 'Illegal' Company" 8× | investing comparisons 0.3× |
| 9 | **Peepoye** (India) | Hinglish explainers of viral stories | YouTube 1.28M (yt-dlp) | 7.8K (40) | "Ravi Kishan Ke Memes Ke Peeche Ki Asli Kahani!" 7× (the story *behind* something everyone has seen) | lectures ("Kya ... sahi hai?") 0.2× |
| 10 | **NASA's rover accounts** (Perseverance, Curiosity) | A machine telling its own story in the first person ("I"), written by a JPL team | Perseverance's account had about 2.2M followers in Feb 2021 (phys.org) and a later report put it above 2.9M (Yahoo); NASA is now folding mission accounts into @NASAMars (Yahoo/futurezone reports) | text and photo posts, not Shorts | The Curiosity team tried first and third person and "got more feedback in first person" (Forbes 2012, as quoted in the archived copy) | — |

## 2. What the winners have in common

1. **A real thing, then a twist.** The biggest Shorts name a specific object or event and promise something surprising about it: Voyager 2 escaping the Sun's gravity, a silk heist, nuking a hurricane, an airliner's brakes. Abstract ideas lose ("why galaxies are racing away" 0.4×, "what makes sunsets spectacular" 0.14×).
2. **Spacecraft are stories.** Voyager appears three times among the top Shorts of two different channels (Primal Space 21× and 15×, What If 5×). A machine with a mission, a problem and a clever fix is a story arc for free.
3. **"How it actually worked" beats "what it is".** Primal Space and Animagraffs win with mechanism told as an event: *how* Voyager escaped, *how* Kubrick filmed it, *how* the brakes stop a plane.
4. **Extreme, concrete scenarios.** What If's top two are an absurd act ("nuke a hurricane") and an impossible exposure ("a nanosecond in a black hole"). The image is in the title.
5. **One clear protagonist.** Primal Space follows one machine; MinuteEarth follows one animal; The Infographics Show uses recurring characters. Nobody splits attention across a cast and a narrator.
6. **India angle multiplies.** Think School's space Shorts with ISRO or Musk-on-Mars stakes beat its own median 13 to 18×. Peepoye wins with "the real story behind" something Indians already know.
7. **What flops:** lectures and questions to the viewer ("Is your home ready?", "Kya ... sahi hai?"), soft self-help, announcements, generic lists.

## 3. Why Reel 1 felt "average" against these

- **Two characters, one story.** IV-AI narrated while Ishu reacted: attention split, and the reactions added no information.
- **The story was abstract.** "Time travel is real, light's speed is the same for everyone" is the 0.4× kind of idea. Hawking's party is a good hook, but the Reel left it after 15 s and became a lecture.
- **No machine, no mission.** Our hero is a satellite, but nothing in Reel 1 used that.
- **Pictures illustrated the words instead of carrying the story.** The winners show the event happening (the probe swinging past Jupiter); we showed labels and cards.

## 4. The new format: "IV-AI's log"

**IV-AI, a satellite, tells true space stories in the first person, the way NASA's rovers did, as a fellow machine who knows what it is like out there.**

- **Hero:** IV-AI only. On screen in most shots, doing things in the story (flying alongside Voyager, watching the Sun, ducking a solar storm), with its screen face reacting. No human cast.
- **Voice:** Manav, as IV-AI, first person: "Main IV-AI hoon. Aaj ek aisi machine ki kahani, jo 1977 se ghar nahi lauti." Hinglish, warm, a little cheeky, never a lecture.
- **Story shape (60 to 75 s):** a hook that names a real thing plus its twist (0 to 3 s) → the mission and the problem (to about 20 s) → the clever trick or the turn (to about 45 s) → the payoff number or image (to about 60 s) → IV-AI's personal line, plus the question the next Reel answers.
- **Topics that fit the data:** real spacecraft and missions with a twist (Voyager, Chandrayaan-3, Aditya-L1, Mangalyaan, Hubble's blurry first photos, JWST's unfolding, the Apollo 13 fix), extreme what-ifs IV-AI can live through (a nanosecond near a black hole, a solar storm hitting a satellite), and "the real story behind" things Indians know (ISRO's rocket on a bicycle, Chandrayaan's landing spot).
- **Illustration:** one painted or rendered world per Reel, in which IV-AI moves through the story (the style-frame look, cosmos in three.js and shaders, HeyGen motion for IV-AI's actions), with the camera following IV-AI rather than cutting between labels. On-screen text only for the hook, one key number, and the end line.
- **Time travel (Week 1)** still works, retold this way: IV-AI is the clock that runs fast in orbit (GPS satellites are its cousins), so it tells the story from the inside.

## 5. To watch (a person, on a phone; the bot check stopped us)

For each, note: the first frame, the first spoken words, the on-screen text, the cut rate, and the last line. `youtube.com/shorts/<id>`:
Primal Space "There's so much buried underground" (9PzCorKnZag) · Primal Space "How Voyager 2 Escaped the Sun's Gravity" (search the channel) · What If "What If You Spent a Nanosecond in a Black Hole?" (VZ27faCr8UU) · What If "What If We Nuked a Hurricane?" (dyFZlc2h3wk) · MinuteEarth "The Coyote Paradox" (RYCVihgO3g8) · Animagraffs "How an airliner APU works" (06ByuQugBpU) · Think School "Why Elon Musk Wants to Bomb Mars" · The Infographics Show "What Happens When You Are Shot" (V15wrmD5VFs).

## Sources
- YouTube channel Shorts listings via yt-dlp, 8 Nov 2026 (`data/*.json`).
- IQFluence report on The Infographics Show, Instagram about 103K (20 Oct 2026): https://iqfluence.io/public/free-influencer-reports/is-the-infographics-show-reliable
- Perseverance's first-person account and follower growth: https://phys.org/news/2021-02-perseverance-million-mile-journey-nasa-mars.html ; NASA folding mission accounts: https://www.yahoo.com/news/amid-nasa-cuts-popular-social-163400852.html and https://futurezone.at/digital-life/mars-rover-curiosity-perseverance-x-twitter-social-media-nasa-abdrehen-ausschalten-deaktivieren/403049354
- Curiosity's first-person finding (Forbes 2012, archived copy): https://attrition.org/pipermail/infowarrior/2012-August/008911.html
- Hashem Al-Ghaili's Facebook reach: https://www.deutschland.de/en/topic/culture/communication-media/science-explainer-with-seven-million-fans
