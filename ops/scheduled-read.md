# Scheduled task: Master Repo deep read

- **Id:** `trig_01MmG1ZTjwZjHv2BApeUdLKa`
- **Schedule:** every 4 hours at :33 UTC (`33 */4 * * *`), auto-approve, no notifications
- **Started on demand by:** the web app's Read now button (`fire_trigger` through the Claude Code Remote connector), or any Claude session with the scheduling tools
- **Created:** 12 Oct 2026 in the Master Repo project's cloud session

## What it does
1. Finds library entries with status `queued` in the web app database.
2. Clones each GitHub repo (shallow, read only), stores up to 25 key files per entry, and fills in summary, use-when, how-to-use, install, comparison, tags and repo health. Marks unreadable links once and never retries them.
3. Flags overlaps for Ishan to decide; never archives anything itself.
4. Rebuilds the master README, saves it to `meta/readme` and to the Master Repo project as `claude/MASTER_README.md`.
5. Records the run in `meta/sync`.

## Not yet
It does not sync with this repo. Until it does (roadmap Phase 2, item 5), run the merge by hand from a Claude Code session: export the database items, let the newer copy of each entry win, then `node scripts/library.mjs build`, commit, and write repo-only entries back to the database.

## Its prompt
The full prompt is stored on the scheduled task; list it with the scheduling tools (`list_triggers`) and edit it with `update_trigger`. Keep this file in step when it changes.


## 14 Oct update
YouTube links are now read with yt-dlp (metadata, chapters and auto-subtitles; no video download). Instagram, X and any site WebFetch refuses are never fetched by another route: the read marks them `unreadable` with `learn: {state: "waiting"}` so the nightly IV-AI link learner (`ops/link-learner.md`) can look at them in Ishan's Chrome.
