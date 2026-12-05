---
description: Write paste-ready ChatGPT prompts for two design directions, then intake the results
argument-hint: "<project> [intake]"
---

# /iv-ai:gpt-design

Follow `ops/gpt-design.md`. Project: $ARGUMENTS

- **No `intake`:** read the project's brief, house rules and current views, then write `research/<project>/gpt-design/PROMPTS.md` in the shape of `research/nightwatch/gpt-design/PROMPTS.md`: 4 messages (brief + Direction A, Direction B, single-file HTML prototypes, brand book PDF), sample content from the project's own data, and the list of files to send back. Ask Ishan, as multiple choice, which two directions to brief if they aren't set.
- **`intake`:** file the returned images, HTML and PDF under `research/<project>/gpt-design/<YYYY-MM-DD>/`, write `PICK.md`, extract tokens into the project theme, rebuild the chosen views, check at 360 and 1440 px, and show before and after.
