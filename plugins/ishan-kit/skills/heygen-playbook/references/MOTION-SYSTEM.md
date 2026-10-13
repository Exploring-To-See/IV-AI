# BitSense Money 101 — Motion System v2

This file has two parts:
- **The skills setup** for Claude Code.
- **The motion rules** that the Ep 1 v2 preview follows.

Copy section 3 into `.claude/skills/bitsense-episode/SKILL.md` so every episode uses the same rules.

## 1. Install the skills

Run these in PowerShell from `bitsense-season1/`. The `-a claude-code` flag puts them in `.claude/skills/`. Without it, the skills CLI may install to `.agents/skills/`, which Claude Code might not pick up.

```
npx skills add https://github.com/greensock/gsap-skills -a claude-code
npx skills add LottieFiles/motion-design-skill -a claude-code
npx skills add zanwei/design-dna -a claude-code
npx skills add pbakaus/impeccable -a claude-code
npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend" -a claude-code
npx skills add emilkowalski/skills -a claude-code
npx skills add CloudAI-X/threejs-skills -a claude-code
npx skills add AThevon/genjutsu -a claude-code
```

Then install UI UX Pro Max from inside Claude Code:

```
/plugin marketplace add nextlevelbuilder/ui-ux-pro-max-skill
/plugin install ui-ux-pro-max@ui-ux-pro-max-skill
```

**Verification status of these commands:**
- **Confirmed** from each project's own docs or listings: gsap-skills, motion-design-skill, design-dna, impeccable, taste-skill and ui-ux-pro-max.
- **Repo confirmed, command not:** Emil Kowalski's skill (`emilkowalski/skills`, skill `emil-design-eng`) is confirmed as a repo. The CLI command follows the standard pattern.
- **Unconfirmed:** the Three.js and Genjutsu paths are copied from the Instagram carousel. If either fails, search the repo name on GitHub.

Restart Claude Code after installing.

## 2. Which skill wins when they disagree

1. **Your rules win.** The episode page and the kickoff come first.
2. **Remotion's official skills** own all frame, timing and render mechanics: `useCurrentFrame`, `interpolate`, `spring`, `Sequence`.
3. **Craft skills:**
   - Motion-design and Emil decide choreography, easing and duration.
   - Design DNA holds the tokens.
   - Impeccable, Taste and Genjutsu act as reviewers against generic "AI-looking" output.
4. **Library skills are used only when a scene needs them:**
   - **GSAP:** drive the timeline by frame with `tl.seek(frame / fps)`. Never let it play in real time.
   - **Three.js:** use it through `@remotion/three`.
   - **Lottie:** use it through `@remotion/lottie`.

**Conflicts already resolved:**
- **Bounce.** Impeccable bans bounce easing; motion-design allows overshoot for playful work. Rule: no bounce or overshoot on text, cards or UI. Physical objects that drop (coins, shells, shop items) may land with one damped bounce.
- **Em dashes.** Taste-skill flags them as an AI tell. Your captions must match the script exactly, so they stay in Ep 1. Consider using fewer when you write future scripts.

## 3. BitSense motion rules (for the bitsense-episode skill)

**Personality:** a calm, confident explainer, like a smart elder brother over chai. Premium-leaning: smooth and unhurried, never bouncy.

**Timing:**
- **Signature easing** for about 80% of moves: ease-out quart, roughly `cubic-bezier(0.25, 1, 0.5, 1)`.
- **Exits:** ease-in cubic, shorter than the entrance.
- **Big reveals:** ease-out expo.
- **Durations:** quick 8 frames (0.25 s), standard 14 frames (0.45 s), slow 24 frames (0.8 s).
- **Stagger:** 25–70 ms between items.
- **1/3 rule:** no more than three things move at once.

**Entrance pattern** (the same one everywhere):
- Rise 28 px, blur 7 px → 0, scale 0.96 → 1.
- Never scale up from 0.

**Scene transitions:** the Ledger wipe. The orange line sweeps top to bottom at −6° in 15 frames and reveals the next scene behind it.

**Three layers in every scene:**
- **Primary:** the hero object.
- **Secondary:** contact shadows, labels, particles.
- **Ambient:** drifting dust, slow light breathing, film grain at about 7%.

**Camera:**
- A slow 3–6% push-in during each scene.
- A 2% "heartbeat" thump on the TRUST reveal.

**Captions (karaoke style):**
- Each word appears as it's spoken, rising in and un-blurring.
- The word being spoken lifts 4 px and scales to 1.05.
- Highlight words are orange, with an underline that draws in beneath them.

**3D moments:**
- **L02:** the note flips over to show a plain-paper back.
- **Time elevator:** the next card waits below, tilted −32° and blurred.
- **L07:** the Lydian coin spins on its Y axis.
- **L11:** the phone tilts in.

**Glow:** only the Ledger Line glows. Headlines stay flat.

**Design tokens:** unchanged from the kickoff (navy, Bitcoin orange, cream, gold, teal, brick; Poppins and Inter; safe zone x 80–960, y 240–1480).

## 4. About the v2 preview

The v2 preview was rendered in headless Chromium as HTML/CSS 3D, driven frame by frame. That is the same DOM approach Remotion uses. Each scene in `index.html` (in `ep001-v2-source.zip`) is a `render(t)` function, so porting a scene to a Remotion component is mostly a matter of replacing `t` with `frame / fps`.

What the preview doesn't have:
- **Voice.** Timing is estimated at about 153 wpm; Sarvam's real line durations will replace it.
- **Real sound effects** for the 12 Pixabay sounds; they're synthesized stand-ins.
- **Inter.** Labels use Poppins as a stand-in.
