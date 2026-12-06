# GPT design step

Uses Ishan's ChatGPT plan (already paid) for visual design: brand boards, mockups, a brand book and an HTML prototype. Claude then turns the chosen direction into the production code. No API calls, no extra spend.

## When
A product or brand needs a stronger look than Claude's first pass, or Ishan wants two directions to compare.

## Steps
1. **Claude writes the prompts.** Run `/iv-ai:gpt-design <project>`. It writes `research/<project>/gpt-design/PROMPTS.md`: 4 paste-ready messages (brief + Direction A, Direction B, HTML prototypes, brand book PDF) and the file names to send back.
2. **Ishan runs them in ChatGPT.** One new chat, best model, paste messages 1 to 4 in order, wait for each answer.
3. **Ishan sends the results back.** Download every image, HTML file and PDF; attach them in the IV-AI session (or drop them in `research/<project>/gpt-design/<YYYY-MM-DD>/`). Say which direction wins, or which parts to mix.
4. **Claude files and builds.**
   - Saves the files to `research/<project>/gpt-design/<YYYY-MM-DD>/` with a `PICK.md` (what won and why).
   - Extracts tokens (colours, fonts, spacing, radius, motion) into the project's theme.
   - Rebuilds the views on the chosen direction, checks them at 360 and 1440 px, shows Ishan before and after.
   - Files the prompts that worked with `master-repo-librarian`.

## Rules
- ChatGPT output is a reference, not a licence: fonts must be free web fonts; no other brand's logo, name or layout copied.
- Generated images are mockups. Real posters and artist photos come from verified sources.
- Keep project house rules (P0) over anything ChatGPT proposes.
