# Team brief: research the AI-channel niche before we build (monetisation first)

Ishan's feedback (25 Oct): "you didn't even do research and built. Find top viewed YouTube and Instagram accounts of these nature, learn, create plans and present me topics, character, video type etc. Idea is monetisation."

"These nature" = (a) channels that teach AI to normal people (India Hindi/Hinglish and global English), (b) faceless AI-made cartoon / animated / story channels like @ai.veerse's path 1 (kids' 3D cartoons made with free local video models, Claude-written), (c) mascot or character-led explainer channels, (d) Instagram AI creators and carousel pages.

Output folder: `research/niche/ai-channels-2026-10/` (one file per task, named in your brief). Context: `productions/chai-pe-ai/CHANNEL.md` (what we already drafted; challenge it freely) and `productions/chai-pe-ai/research/README.md` (the reference post).

Rules:
- Real numbers only, each with its source and the date pulled. Unknown = "unknown", never a guess. Mark creator self-reported income as "claimed".
- YouTube may be read with yt-dlp (no login, no cookies). Setup if missing: `env no_proxy=localhost,127.0.0.1 NO_PROXY=localhost,127.0.0.1 pip install --break-system-packages -U --pre "yt-dlp[default]"`, add `--js-runtimes node`. Use metadata only (`--flat-playlist`, `--print`, `--skip-download`, `ytsearchN:`); do not download videos. Pace requests (a few seconds apart, at most ~60 requests). A 429, bot check or login wall: stop that route and say so.
- Instagram and X refuse automated readers: do not scrape them by any route. Use web search, articles, ranking lists and third-party stats pages that WebFetch is allowed to read, and say which.
- No paid tools or APIs. No logins. Nothing public. Never write a model identifier into files.
- Keep the method, not the material: learn formats, never copy content.

Every file ends with: "What this means for Ishan" (5-10 bullet takeaways) and a sources list. End your final message with:
REPORT
status: done | partial | blocked
deliverables: [paths]
key_findings: [5-10 one-liners with numbers + source]
gaps: [what you could not get and why]
