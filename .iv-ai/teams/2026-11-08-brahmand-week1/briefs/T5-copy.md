# T5 (copywriter): final publish packs for all 9 posts, the long video, bios and descriptions

Inputs: `v6-ivai-log/REEL1.md` and `WEEK1.md` (posting copy per Reel), `productions/brahmand/launch/kit-v2/LAUNCH-KIT.md` (sections 2, 3, 6, 7: bio, channel description, teaser, trailer, checklist), `FACT-CHECK.md` (sources for each Reel).

Do:
1. Load these skills: `plugins/marketing-kit/skills/ig-caption/SKILL.md`, `ig-human`, `viral-captions-and-ctas`, `copy-editing` and `copywriting`.
2. Write each post's publish pack:
   - **Instagram caption.** The first line is the search sentence, in plain English. Then 2 to 3 short lines of story in English with a light Hinglish touch. Then a send- or save-driving CTA that is not engagement bait. Then a "Sources:" line. Then exactly 3 hashtags.
   - **YouTube Short description.** 2 lines plus the sources.
   - **Pinned comment.** A question people want to answer.
   - **Story text** for the day.
3. **Long video description.**
   - 2 opening lines.
   - Chapters with timestamps from the outline in `WEEK1.md`.
   - Sources for every chapter (FACT-CHECK ids → URLs).
   - The AI-voice disclosure line.
4. Re-check the Instagram bio (150 characters at most, counted by script) and the YouTube channel description. Strip AI tells, using `ig-human`'s list.
5. Every source line names real sources from FACT-CHECK. No invented stats, no follower promises.

Deliverable: `agents/copywriter/out/PUBLISH-PACKS.md` (one section per post plus the long video, bio and channel description), with character counts where platforms have limits.

Accept:
- All 9 posts, the long video, the bio and the description are done.
- The bio is 150 characters or fewer, counted.
- Each caption has exactly 3 hashtags.
- No AI-tell phrases from `ig-human`'s list (state that you checked).

## Report (end your final message with this block)
```
REPORT
status: done | blocked | failed
deliverables: [paths]
acceptance: [each criterion: pass/fail + evidence]
requests: [{ act, to, subject, body, needs_human }]
lessons: [one-line durable lessons]
skills_used: [names]
```
