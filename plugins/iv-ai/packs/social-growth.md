# Social Growth Stack

Hooks, captions, platform rules and content plans for any brand.

**For:** Creators, marketers and social teams.

**Licence:** Links to sources plus IV-AI notes, install steps and rankings. No third-party code is copied.

**Track record:** One pick per platform, with the overlaps already resolved.

## Stack, in the order to use it

### 1. instagram-agent-skill (ig-reel, ig-caption, ig-viral, ig-human)

- Link: https://github.com/Jakeschincariol/instagram-agent-skill
- What it is: 13 Instagram skills: reel scripts from 26 scored hook formulas, captions, carousels, stories, DMs, replies, profile audit, weekly plan, viral-reel research and a humanizer that strips AI tells.
- Use when: Writing an Instagram reel, caption, carousel or hook, or researching what works in a niche.
- How to use: Copy the ig-* skills, then run /ig-reel, /ig-caption or /ig-plan. ig-human runs on drafts automatically. ig-viral needs reel data, which cloud sandboxes cannot fetch from Instagram. Nothing posts without you.
- Install:

```
git clone https://github.com/Jakeschincariol/instagram-agent-skill.git
cp -r instagram-agent-skill/skills/ig-* ~/.claude/skills/
# or: /plugin marketplace add Jakeschincariol/instagram-agent-skill
#     /plugin install instagram-agent
# your pin: commit d03c56b
```

### 2. marketingskills (Corey Haines)

- Link: https://github.com/coreyhaines31/marketingskills
- What it is: Large marketing skill pack (CRO, copywriting, copy editing, psychology, ads, SEO, email, analytics, social, video and more). product-marketing writes a context doc that every other skill reads first.
- Use when: Writing or editing marketing copy, positioning, ads, emails or CTAs for any brand.
- How to use: 1. Run product-marketing to build the context doc. 2. Use copywriting, then copy-editing. 3. Add marketing-psychology or ad-creative as needed. Install single skills with --skill to keep the set small.
- Install:

```
npx skills add coreyhaines31/marketingskills
npx skills add coreyhaines31/marketingskills --skill cro copywriting
# or: /plugin marketplace add coreyhaines31/marketingskills
#     /plugin install marketing-skills
# your pin: commit 1efedbc
```

### 3. platform-fluency (scrollmark)

- Link: https://github.com/scrollmark/social-skills
- What it is: One of 16 scrollmark social skills: how Instagram, TikTok, YouTube, X and LinkedIn differ in algorithm, formats, conventions and audience. The repo adds hook, trend, voice and video-production skills.
- Use when: Adapting one piece of content across platforms, or checking a platform's current conventions before writing for it.
- How to use: Install platform-fluency alone or the full set. Ask about the target platform before drafting. The sibling skills hook-anatomy, read-the-room and content-autopsy are prose-only; the video-production skills need the repo's Python engine.
- Install:

```
npx skills add scrollmark/social-skills -s platform-fluency   # just this one
npx skills add scrollmark/social-skills                       # all sixteen
# BitSense pins commit 2979f25
```

### 4. vyral content-skills

- Link: https://github.com/vyralcontent/content-skills
- What it is: Seven short-form video skills from a study of viral TikToks, Reels and Shorts: an umbrella script and hook skill, hooks, captions and CTAs, ideas, and per-platform TikTok, Reels and Shorts skills.
- Use when: YouTube Shorts or TikTok scripts and hooks, or a second opinion on short-form hooks and retention.
- How to use: Install the skill you need. Start with viral-short-form for hooks and scripts, then the platform skill. Viral advice never overrides brand rules (no bait hooks, no invented stats).
- Install:

```
npx skills add vyralcontent/content-skills --skill <skill-name>
# e.g. npx skills add vyralcontent/content-skills --skill viral-youtube-shorts
# BitSense pins commit 349e495
```

### 5. claude-youtube

- Link: https://github.com/AgriciDaniel/claude-youtube
- What it is: YouTube growth skill with 14 /youtube commands: channel audit, video SEO, retention scripts, hooks, thumbnail briefs, Shorts, calendar, analytics, repurposing, monetisation and competitor analysis.
- Use when: Publishing or optimising on YouTube: titles, descriptions, scripts, thumbnails, Shorts or a channel audit.
- How to use: 1. Copy the skill into ~/.claude/skills. 2. Run /youtube with a sub-command such as seo, script, thumbnail or audit. 3. It works from data you paste; set YOUTUBE_API_KEY only if you want live channel data.
- Install:

```
git clone https://github.com/AgriciDaniel/claude-youtube.git
cp -r claude-youtube/skills/claude-youtube ~/.claude/skills/claude-youtube
# optional live data: export YOUTUBE_API_KEY=...
# BitSense pins commit 84c3fa6
```

### 6. social-media-skills

- Link: https://github.com/social-media-skills/skills
- What it is: 106 social media skills across 14 topics: brand and voice, planning, writing, video, music, design, growth, community and analytics. Each reads your brand profile first; nothing posts without your go.
- Use when: Planning content types, storyboards, thumbnails, music beds or a release calendar.
- How to use: Run brand-profile first so the others read it. Then pick the matching skill (scripting-and-storyboarding, content-calendar, thumbnail-design, ai-music-and-sound). Avoid before-after-and-transformation for skincare claims.
- Install:

```
npx skills add social-media-skills/skills -g -a claude-code -s '*' -y
# one skill: -s <skill-name>
# or: /plugin marketplace add social-media-skills/skills
#     /plugin install social-media-skills@social-media-skills
# your pin: commit 6e30eeb
```
