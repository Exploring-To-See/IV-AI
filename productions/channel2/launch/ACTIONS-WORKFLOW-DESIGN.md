# Design: running the daily Short generator on GitHub Actions (design only)

27 Oct 2026. Author: T20 (motion designer, video editor, voice). **This is a design. No workflow file exists, no Actions run was made, nothing was uploaded.** Ishan has **not** accepted GitHub's terms for this use (section 6); until he does, the default route is the PowerShell one in section 7, which needs no Actions at all.

What it is for: `templates/shorts/aaj-ka-zila/tools/make_short.mjs` turns one `zila.json` into a mastered 1080 x 1920 Short, an SRT and a description. This note says how that command could run on GitHub's free hosted runners so a Short is made without Ishan's PC being on, how it could be put on YouTube as **private**, and where a human must say yes.

Numbers below come from pages opened on 27 Oct 2026 unless marked "R11" (`research/niche/channel2-2026-10/compute-and-cadence.md`, 26 Oct, official pages read there) or "my estimate".

## 1. What a Short costs to make (measured and estimated)

Measured on the 4-CPU cloud container (HyperFrames 0.8.150, software GL): voices 8.6 to 10 s (+5.4 s model load), mouth and captions 0.14 s, audio master 3.4 s, preview render 53 s, **final render 155 s**, mux 1.7 s (`templates/shorts/aaj-ka-zila/template.md`). R11 measured the 2-core runner shape at 1.2x to 2.0x the 4-CPU time for a shader plate; a DOM template scene has no such benchmark, so use the same range.

| Step on a 2-vCPU runner | Minutes (my estimate) | Pessimistic |
|---|---|---|
| Checkout, Node, `npm ci`, restore caches | 1.0 | 1.5 |
| Python venv + Kokoro (cached after the first run; first run downloads torch CPU and the model, about 330 MB for the model alone) | 0.5 | 1.0 |
| Voices + mouth + captions | 0.5 | 1.0 |
| Preview render (540 x 960) | 1.1 | 1.8 |
| Final render (1080 x 1920) | 3.1 | 5.2 |
| Encode for upload, checks, artifact upload | 0.7 | 1.0 |
| **Per Short** | **about 7 min** | **about 11.5 min** |

A runner starts with no Chrome for HyperFrames. How the pinned CLI finds a browser on a clean Ubuntu runner is **untested** (on the cloud container `HYPERFRAMES_BROWSER_PATH` points at a preinstalled headless shell). The first job of the first real run has to settle it; add 1 to 3 minutes until the browser is cached.

**Month.** 30 Shorts is **about 210 to 345 minutes**, 10 to 17% of the **2,000 free minutes** a GitHub Free account gets on private repositories (artifact storage 500 MB, cache 10 GB per repo; Linux 2-core overage $0.006 a minute; billing page, 27 Oct 2026). Add one weekly long video (R11: 760 to 1,500 min a month if every lit plate is new) and a month with 30 Shorts and 4 longs can still stay inside 2,000, but not by a wide margin in the first month. Without a payment method on the account, "usage is blocked once your quota runs out" (same page), so a runaway loop cannot bill Ishan.

## 2. Shape of the workflows (two files, no environments)

**Why two.** A deployment "environment" with required reviewers is the normal approval gate, but GitHub's own page says "Users with GitHub Free plans can only configure environments for public repositories" and on a private Free repo "any configured protection rules or environment secrets will be ignored." This repo must stay private (Remotion licence, `CLAUDE.md`), and making it public is not an option. So the gate is built from two workflows that only Ishan can start by hand. (If Ishan ever buys GitHub Pro, private-repo environments work: up to 6 required reviewers, one approval releases the job and secrets stay locked until then. The price was not read on the pages opened.)

```
queue/shorts/<id>/zila.json   (committed, Ishan or the team)
          |
          v   workflow_dispatch  (input: id)              [A: short-render.yml]
   render preview + final, check, loudness, SRT, description
          |  upload-artifact  (3 days)  + job summary: sha256, length, -14 LUFS reading, FACTS.md link
          v
   ISHAN: opens the run page, downloads the preview, LISTENS and WATCHES, reads FACTS.md
          |
          v   workflow_dispatch  (inputs: run_id, phrase "UPLOAD PRIVATE")   [B: short-upload-private.yml]
   download artifact of run_id -> YouTube videos.insert, privacyStatus "private" -> print the Studio link
          |
          v
   ISHAN: opens YouTube Studio, checks, and sets Public or Schedule himself. No workflow ever does this.
```

**A. `short-render.yml`** (trigger `workflow_dispatch` only; no `push`, no `schedule` until the first manual runs are clean).
- `permissions: contents: read` and nothing else; `runs-on: ubuntu-24.04` pinned (not `latest`); `timeout-minutes: 25`; `concurrency: group: short-render` so two runs do not fight over minutes.
- Steps: `actions/checkout`, `actions/setup-node` (Node 22), cache `~/.npm`, `renders/*/work` is **not** cached (voices are per-Short), cache the Hugging Face model folder and the pip wheel cache keyed on the `kokoro==0.9.4` line, `pip install torch --index-url https://download.pytorch.org/whl/cpu` then `pip install kokoro==0.9.4 soundfile numpy`, `npm ci` in the template folder, then
  `DO_NOT_TRACK=1 HYPERFRAMES_NO_TELEMETRY=1 node tools/make_short.mjs queue/shorts/$ID/zila.json --check` and `... --final --skip-voice`.
- Every third-party action pinned **by full commit SHA**, vetted first (`skill-vetting`-style, the same rule as third-party skills in `CLAUDE.md`); prefer plain `run:` steps over marketplace actions; `actions/upload-artifact` and `actions/checkout` are GitHub's own and still get a SHA.
- Output: one artifact `short-<id>-<sha>` holding `-short.mp4`, `-preview-540x960.mp4`, `.srt`, `-description.txt`, `timings.json`, `FACTS.md`; `retention-days: 3`. A job summary prints the loudness line, the duration, the file hashes and the four "stop" checks of section 5 as unticked boxes.
- **Secrets used: none.** Kokoro, HyperFrames and ffmpeg need no key. No `pull_request`, no `pull_request_target`.

**B. `short-upload-private.yml`** (trigger `workflow_dispatch` only; inputs `run_id` and `phrase` that must equal `UPLOAD PRIVATE`, otherwise the first step fails).
- `permissions: actions: read, contents: read`. It downloads the artifact of `run_id` with `gh run download` (token only), checks the `.mp4` hash against the render run's summary, reads the title and description from `-description.txt`.
- Calls YouTube Data API `videos.insert` with **`status.privacyStatus: "private"`** and `selfDeclaredMadeForKids: false`, uploads `.srt` with `captions.insert`. It never sets `publishAt`, never sets public, never calls `videos.update`. Printing the Studio URL is its last act.
- Secrets used: `YT_CLIENT_ID`, `YT_CLIENT_SECRET`, `YT_REFRESH_TOKEN` (section 3). Only this workflow reads them. The step is written so that a bash `set -x` can never echo them (pass them as `env:` to one script, not on a command line).
- Instagram is **not** automated: the Graph API needs a public `video_url` (R11), which breaks "nothing public". Ishan downloads the artifact and posts the Reel from his phone, as the plan already says.

## 3. Secrets, tokens and what can go wrong with them

| Secret | Where it comes from | Rules |
|---|---|---|
| `YT_CLIENT_ID`, `YT_CLIENT_SECRET` | a Google Cloud project Ishan creates, YouTube Data API v3 enabled, an OAuth client of type "Desktop app" | repository secrets, never in the repo, never in chat |
| `YT_REFRESH_TOKEN` | Ishan runs one local consent flow on his own PC for scope `https://www.googleapis.com/auth/youtube.upload` (the narrowest of the four scopes the `videos.insert` page lists) | stored as a repository secret; the team never sees it |

Known traps, from the pages read:
- **A refresh token from an app whose consent screen is in "Testing" status "is issued a refresh token expiring in 7 days"** (Google OAuth page, 27 Oct 2026). So either the consent screen is moved to "In production" (an unverified external app shows a warning screen but works for its own owner; verification rules for the upload scope were not read), or Ishan re-authorises every week. Plan for the weekly re-authorisation until the other path is tested. A token also dies after six months unused, on password change with Gmail scopes, or when revoked.
- **Private-by-default is contested in the docs.** The current `videos.insert` page says "Videos uploaded from unverified API projects are not restricted to private viewing mode"; R11 found an old revision-history entry (28 Jul 2020) saying they are. Both outcomes keep the gate: the upload is explicitly `private`. If YouTube locks it private for good, the audit form is the way out (R11). Test with one throwaway video before relying on it.
- `videos.insert` costs 1 unit from a separate "Video Uploads" bucket of 100 calls a day (the page, 27 Oct 2026); 30 uploads a month is nowhere near it.
- Secrets are masked in logs only when GitHub knows them; do not print, base64 or transform them. Rotate by deleting the secret and the Google OAuth client.
- No secret goes into a workflow that runs on a fork or on a pull request. The repo is private and has no forks; keep it that way.

## 4. Artifacts and storage

Free private repos get **500 MB** of artifact storage, shared with Packages; storage "accrues hourly", usage over the allowance is $0.25 per GB-month, and deleting an artifact stops future charges but not hours already counted (billing page, 27 Oct 2026). The delivery render of the example is **39.5 MB** (`--quality delivery`) plus 5.6 MB preview. Ten Shorts waiting for review is about 450 MB, which is the whole allowance. So: `retention-days: 3`, delete the artifact right after the private upload, and re-encode the upload copy to CRF 20 with ffmpeg (YouTube re-encodes anyway): measured **12.9 MB** for the example (26 s of ffmpeg on 4 CPUs), a third of the delivery file, so ten waiting Shorts fit in about 130 MB. Log files and job summaries do not count toward artifact storage.

## 5. The human gate: what Ishan checks before he types the phrase

1. **Listen** to the preview with sound (Kokoro grades its own Hindi C; Whisper small is not a human ear).
2. **Read `FACTS.md`** and open at least the registry/PIB line for the number he cares about; any row not `VERIFIED-PRIMARY` is a flag.
3. **Look at the first frame** (it is the thumbnail frame) and the end card.
4. **Rules:** no AI face of a deity, guru or saint; no outer India boundary; no ranking of places; no advice. The template cannot draw any of these, but a new photo or a new JSON can.

Only then run workflow B. Making it public or scheduling it stays in YouTube Studio, by hand, every time.

## 6. Risks, in order of how much they matter

| # | Risk | What the page says / what I know | Mitigation |
|---|---|---|---|
| 1 | **GitHub's terms for Actions.** Ishan has **not** accepted this risk. | GitHub's "Additional Product Terms", Actions section (opened 27 Oct 2026): "You may only access and use GitHub Actions to develop and test your application(s)"; for GitHub-hosted runners, use "for any other activity unrelated to the production, testing, deployment, or publication of the software project" is prohibited; "don't use Actions as a content delivery network or as part of a serverless application"; "Misuse of GitHub Actions may result in termination of jobs, restrictions in your ability to use GitHub Actions." Rendering a channel's videos is **not obviously** "production of the software project", although this repo is the project that holds the generator and the content | Do not start with channel renders. Use Actions first for what is clearly inside the terms: `hyperframes check` and a render of the **example** on every change to the template (that is testing the software). Run channel Shorts on the PowerShell route until Ishan accepts the grey area in writing. If he accepts, the worst case in the text is that jobs end or Actions access is restricted: nothing is lost that is not also on his PC. Re-read the terms before the first run; they change |
| 2 | Free minutes run out | 2,000 a month, then blocked without a card | section 1 shows 210 to 345 minutes for 30 Shorts; watch the usage page; no card on file |
| 3 | A free runner is slower than measured | one benchmark, a shader plate, 1.2x (R11) | job `timeout-minutes: 25`; fall back to PowerShell |
| 4 | Chrome / fonts differ on the runner | untested | fonts and GSAP ship in the folder; the example render is the regression test; compare one frame's hash against the container render the first time |
| 5 | Hugging Face download fails or rate-limits (Kokoro) | untested | cache the model; pin `kokoro==0.9.4`; the voice step fails loudly, nothing is uploaded |
| 6 | The OAuth token dies (7 days in Testing) | Google OAuth page | section 3; the upload workflow fails with "invalid_grant" and nothing else happens |
| 7 | Nothing public by accident | The only publishing call is `videos.insert` with `private`; no `publishAt`; no Instagram call | the review in section 5; a `grep` step in workflow B fails the job if `privacyStatus` is anything but `private` |
| 8 | The repo has to stay private | public repos get unlimited minutes but Remotion licence and unlicensed sources forbid it (`CLAUDE.md`) | do not change visibility to save minutes |
| 9 | Inauthentic-content exposure | YouTube judges the channel, not the file (`monetisation.md`) | the pipeline makes the sources and the questions the product; vary the hook and chart each day |

## 7. The route that needs no Actions (default)

On Ishan's Windows PC (PowerShell; one-time setup is in `templates/shorts/aaj-ka-zila/template.md`):

```powershell
$env:DO_NOT_TRACK = 1; $env:HYPERFRAMES_NO_TELEMETRY = 1
cd templates/shorts/aaj-ka-zila
copy example shorts\<id>          # new folder: edit zila.json, drop in the two photos, write FACTS.md
node tools/make_short.mjs shorts/<id>/zila.json            # 540 x 960 preview in about 1.5 min on a 4-CPU box
# watch and listen to renders\<id>\<id>-preview-540x960.mp4, read FACTS.md
node tools/make_short.mjs shorts/<id>/zila.json --final --skip-voice
# upload by hand: YouTube Studio on the phone or browser, set "Private", paste <id>-description.txt, add <id>.srt
```

It makes the same files, on hardware he owns, with no terms question, no secrets and no token expiry; the cost is that the PC has to be on and he has to run two commands. A hand upload to Studio as Private is the same gate with one more click. A GPU (`--browser-gpu`) may speed the render on Windows (R11 A.3, untested on his card); the DOM template does not need it.

## 8. What would make me say "turn it on"

1. Ishan accepts the section 6 risk 1 in writing (or chooses to keep Actions for tests only).
2. One manual run of workflow A on the **example**: green, the file hash close to the container render, browser install solved, minutes per run recorded.
3. One throwaway private upload through workflow B with a test video, then deleted: proves the token, the scope, the "private" behaviour and the 7-day token plan.
4. The first five channel Shorts are watched end to end by Ishan before any cron is added.

Until then: **do not add a workflow file**.

## Sources opened for this note (27 Oct 2026)

- GitHub, "GitHub Terms for Additional Products and Features", Actions section: https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features
- GitHub Docs, "Manage environments" (Free plans and private repos; required reviewers): https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments
- GitHub Docs, Actions billing (2,000 minutes, 500 MB, per-minute prices): https://docs.github.com/en/billing/concepts/product-billing/github-actions
- GitHub Docs, GITHUB_TOKEN (did not state default permissions; set `permissions:` explicitly): https://docs.github.com/en/actions/concepts/security/github_token
- Google, YouTube Data API `videos.insert`: https://developers.google.com/youtube/v3/docs/videos/insert
- Google, OAuth 2.0 (refresh token expiry in Testing status): https://developers.google.com/identity/protocols/oauth2
- R11 `research/niche/channel2-2026-10/compute-and-cadence.md` for runner specs, the 2-core benchmark, YouTube and Instagram API notes.
