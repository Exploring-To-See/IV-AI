# THE TURF SLAM: player registration

One Vercel project serves three things:

| Piece | Where | What it is |
|---|---|---|
| Public site | `site/` (served at `/`) | The registration page players fill in. |
| Registration API | `api/register/*.js` | Three Vercel Node functions that check the form, hand out upload links and finish the registration. |
| Organiser console | `admin/` (served at `/admin`, or at the root of the admin host) | Sign in, review registrations, view photos and payment screenshots, approve or reject, export CSV. |
| Cleanup job | `api/cron/cleanup.js` | Vercel Cron, once a day: removes unfinished registrations older than 1 hour and their files. |
| Database + files | `supabase/schema.sql` | Supabase Postgres table, organiser list, review function, private image bucket. |

## How a registration flows

Vercel caps a function's request body at 4.5 MB, and each image may be up to 8 MB, so images never pass through our functions. The flow has three steps:

1. **`POST /api/register/start`**: the page sends the form fields plus each image's type and size. The server checks everything, saves a row with status `uploading`, and returns two **signed upload URLs** (one per image, about 2 hours, can't overwrite) and a one-time `upload_token`.
2. **The browser uploads each image straight to Supabase Storage** with a `PUT` to its signed URL (the exact call is below).
3. **`POST /api/register/complete`** with `{id, upload_token}`: the server checks both files exist, are 8 MB or less, and really are JPG, PNG or WebP (it reads the first bytes, so a renamed PDF fails). It then sets the status to `pending_review` and returns a reference like `TS-7KQ2MZ`. If a file fails, both files and the row are deleted and the API returns a 422 that says which image to choose again.

If an upload fails, the page calls **`POST /api/register/abort`** with `{id, upload_token}` to delete the half-made registration.

The `start` request body (JSON, 10 KB max):

```json
{
  "client_token": "uuid v4, one per form session",
  "name": "Ravi Kumar",
  "age": 28,
  "phone": "98765 43210",
  "role": "All rounder",
  "crichero_url": "cricheroes.com/player-profile/123/ravi",
  "tournaments_played": "City League 2025, Monsoon Cup 2024",
  "consent": true,
  "photo": { "type": "image/jpeg", "size": 123456 },
  "payment": { "type": "image/png", "size": 234567 }
}
```

| Field | Rule |
|---|---|
| `name` | Required. 2–80 characters: letters, spaces, apostrophes, hyphens, periods, starting with a letter. |
| `age` | Required. Whole number 5–99 (number or digit string). |
| `phone` | Required, 32 characters max. Spaces, hyphens, dots and brackets are ignored; a leading `00` counts as `+`. Accepted: a 10-digit Indian mobile starting 6–9 (optionally with `0` or `91` in front), stored as `+91…`; or `+` and 8–15 digits for any country, stored as is. Saved in E.164, e.g. `+919876543210`. |
| `role` | Required. Exactly one of `Only batter`, `Only bowler`, `All rounder`, `Wicket keeper`. |
| `crichero_url` | Optional. A cricheroes.com / cricheroes.in link, saved as `https://…`. |
| `tournaments_played` | Required. Trimmed, inner spaces collapsed, 2–300 characters. Players new to tournaments enter `First tournament`. |
| `consent` | Required. Must be `true`. |
| `photo`, `payment` | Required. `type` is `image/jpeg`, `image/png` or `image/webp`; `size` 1 byte to 8 MB. |

Every error comes back as `{ "ok": false, "message": "...", "errors": { "field": "short message" } }`. The field keys are `name, age, phone, role, crichero_url, tournaments_played, consent, photo, payment`.

### The exact browser upload call

This was checked against `@supabase/storage-js` 2.117.2 (`uploadToSignedUrl`). For a non-FormData body, the library itself sends this request:

```js
const r = await fetch(uploads.photo.signedUrl, {
  method: 'PUT',
  headers: { 'content-type': file.type, 'x-upsert': 'false', 'cache-control': 'max-age=3600' },
  body: file, // the File itself (raw bytes), not FormData
});
if (!r.ok) { /* POST /api/register/abort {id, upload_token}, then let the player retry */ }
```

- The token in the URL is the only credential: no `apikey` or `Authorization` header.
- `content-type` must be one of `image/jpeg`, `image/png` or `image/webp`. The bucket refuses anything else.

### Retries and double clicks

The page creates a `client_token` (UUID v4) once per form session and sends it with `start`.

- If that registration is already finished, `start` returns `{ok:true, already:true, reference}`.
- If it's still uploading, `start` returns fresh upload URLs for the same registration. It also issues a new `upload_token` (the old one stops working) and clears any half-uploaded file.

## Data and privacy

- **Where data lives:** form fields are in the Supabase table `public.registrations`. Images are in the **private** bucket `registration-uploads` under `registrations/<registration id>/photo-<random>.<ext>` and `.../payment-<random>.<ext>`.
- **The public site can't read anything back.** The anon key has no access to the table or the bucket (all privileges revoked, row level security on). Only our functions, using the service-role key, can write.
- **Organisers** (accounts listed in `public.organisers`) can:
  - read registrations (but not the upload secret)
  - change only status and note, through `review_registration()`
  - view images through signed links that expire after **60 seconds**
- **Upload tokens** are stored only as SHA-256 hashes, so a leaked database row can't be used to finish or abort someone's registration.
- **CSV export** contains file paths, never image links. It includes `phone` and `tournaments_played`. Any cell starting with `=`, `+`, `-` or `@` gets a leading `'` so a spreadsheet can't run it as a formula, which means phone numbers show as `'+919876543210`.
- **Unfinished registrations** (still `uploading` after 1 hour) are deleted with their files by the daily cleanup.
- **When the tournament is over:** export the CSV, then delete the rows and the bucket's files. That way phone photos and payment screenshots aren't kept longer than needed.
- **Keep this repo private.** Never put the service-role key in any file, chat or commit.

## One-time setup (Supabase)

1. Create a Supabase project. In **Dashboard → SQL → New query**, paste all of `supabase/schema.sql` and run it. It's safe to run again later.
2. **Authentication → Users → Add user → Create new user** for each organiser: email, strong password, tick *Auto Confirm User*.
3. Open `supabase/create-organiser.sql`, change the email, and run it in the SQL editor. Repeat for each organiser.
4. **Authentication → Providers → Email:** consider turning off *Allow new users to sign up*, so nobody can create their own account. Organisers are added by you; even if someone signs up, they get "No access".
5. **Project Settings → API:** copy the **Project URL** and the **anon public** key into `admin/js/config.js`. Both are safe to publish. Copy the **service_role** key too, but **only** into Vercel (next section).

## Vercel

Environment variables (**Project → Settings → Environment Variables**, Production and Preview). The names are in `.env.example`:

| Name | Value |
|---|---|
| `SUPABASE_URL` | Project URL, e.g. `https://abcd1234.supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | The service_role key (secret) |
| `CRON_SECRET` | A long random string; Vercel Cron sends it as `Authorization: Bearer <CRON_SECRET>` |

Make a random `CRON_SECRET` in PowerShell:

```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }))
```

Deploy from this folder (Node 22 runtime, set by `package.json`):

```powershell
cd productions\turf-slam-registration
npm install
npm test
npx vercel          # preview deploy; follow the prompts the first time
npx vercel --prod   # production
```

The admin console's own address:
1. In **Project → Settings → Domains**, add `turfslam-admin.vercel.app` (or your own admin domain).
2. If the domain differs, change `turfslam-admin.vercel.app` in `vercel.json`. It appears twice: in the rewrite and in the admin headers.

On that host, `/` opens the console. On the main host the console is also at `/admin`.

**Cron:** the Hobby plan only allows daily cron jobs, so `vercel.json` runs cleanup at 03:17 UTC every day. On a Pro plan you can change the schedule to `17 * * * *` (hourly). To run it by hand:

```powershell
$secret = "<CRON_SECRET>"
Invoke-RestMethod -Method Get -Uri "https://<your-site>.vercel.app/api/cron/cleanup" -Headers @{ Authorization = "Bearer $secret" }
```

## Frontend config

The site reads `site/config.js`:

```js
window.TURF_SLAM_CONFIG = { apiBase: '' };
```

- `apiBase: ''` means "same origin": the page calls `/api/register/start` and so on.
- If `TURF_SLAM_CONFIG` is missing, the page runs in preview mode and sends nothing.

### Security headers (vercel.json)

- **Every page:** `nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy`, a `Permissions-Policy` that turns off camera, mic and location (`<input type=file>` still works), and `COOP`.
- **Site CSP:** scripts only from the site itself (no inline `<script>` and no `onclick=` attributes). Styles from self, inline styles and Google Fonts. Images from self, `data:` and `blob:` (for previews). `connect-src 'self' https://*.supabase.co`, which the upload PUT needs.
- **Admin CSP:** the same idea, plus the pinned jsdelivr script (with an SRI hash) and images from `*.supabase.co`. The console is also `noindex` and never cached.
- `.vercelignore` keeps `supabase/`, `tests/`, `brand/` and this README out of the deployment, so they aren't served as static files.

### Abuse limits

- `start` refuses bodies over 10 KB (`complete` and `abort` refuse over 2 KB).
- A soft per-IP limit allows 12 `start` calls per 10 minutes per running function instance (answer: 429 with `Retry-After`). Serverless instances don't share memory, so this slows down one noisy client but is not a hard quota. For a hard limit, add a Vercel Firewall rate-limit rule on `/api/register/start`.
- Every request must be JSON. The API sends no CORS headers, so other websites can't call it from a browser.

## Tests

```powershell
npm test
```

- `tests/validate.test.mjs` covers validation, the CricHeroes link rules, file limits, magic bytes and the reference format.
- `tests/handlers.test.mjs` runs `start`, `complete`, `abort` and `cleanup` against an in-memory fake of the database and storage.

## The page and the brand assets

- `site/page.html` is the one source for the registration page. It is published as the Claude artifact (preview mode, nothing is sent) and built into the deployed page with `node scripts/build-site.mjs`, which writes `site/index.html` and moves the script into `site/app.js` (the site CSP allows no inline script). Run the build after every edit to `page.html`.
- With `site/config.js` present the page submits for real; without it (the artifact) it says it is a preview and never shows a success screen.
- `brand/turf-slam-logo-clean-1855w.png` is the original logo with "PURE COMMUNITY CRICKET" and its glow removed, cut along the transparent gap under the letters; nothing in the lettering, crown or ball was redrawn. `brand/turf-slam-logo-master-3710w.png` is a 2× Lanczos upscale of it for print, so it adds pixels but no new detail. `site/assets/turf-slam-logo-1200.webp` is the web copy.
- The logo is not a vector. Its gold foil, ball and brushed "THE" are photographic texture, and tracing them to SVG would replace the texture with flat shapes, which changes the logo. True endless-zoom quality needs the logo's original vector or layered source file from whoever designed it.
- The deployed page self-hosts its three fonts in `site/fonts/` (Barlow, Barlow Condensed, Big Shoulders Display; SIL Open Font License 1.1, latin and latin-ext), so a slow Google Fonts fetch never swaps in a wider fallback. The artifact copy still loads them from Google Fonts.
- Design styles applied (IV-AI `style-library`): S3 Listicle build (the numbered team sheet that fills in as the player types, with matching numbers on each field) and S9 Tool-card list (the chip above the sheet and the chunky pills).
- `brand/turf-night-original.png` is the supplied turf photo; the page uses WebP copies at 1122 px (phones) and a 2× upscale (desktop).

## Design editions (artifacts only)

Three alternative looks for the same page, built from Ishan's "15 editing styles" list (`research/styles/README.md`). Each keeps the seven fields and the page script byte for byte, and is excluded from the Vercel deploy by `.vercelignore`.

| File | Style | Artifact |
|---|---|---|
| `site/design-lemmino.html` | LEMMiNO: letterboxed cinematic dark, one gold accent, chapter cards | https://claude.ai/artifact/3AGWwAZASJUWctWdzetvho |
| `site/design-kurzgesagt.html` | Kurzgesagt: flat-vector floodlit stadium over the real photo | https://claude.ai/artifact/Vj4xVey6a43kbv6NZk7u7F |
| `site/design-floodlit.html` | Floodlit, now a top-down ground: one screen on desktop, the form on a green 22-yard strip with chalk creases and stumps at both ends, the 30-yard circle on a mown outfield; a ₹3,000 UPI pay card (QR regenerated from Ishan's code, copyable UPI ID) on the left and the photo and payment-screenshot uploads on the right (both fold into the form on phones and tablets); a still logo that stays on top as a sticky header (it shrinks into a band with a chalk crease once the page scrolls); its ball is Bally, a cartoon character and the player's companion: it drops in on load, then hops from field to field with the player (the field in use, or the one mid-screen when a swipe settles), winks and nods at a correct entry, shakes its head at a mistake, does a move per role (duck, spin, flip, leap), says cheese for the photo and shows hearts for the payment screenshot (`brand/bally-companion*.png`). Play: (hover, poke with escalating reactions, hold, drag and throw it round the screen, shake it dizzy, double-click for a flip; it watches the field in use, nods as you type, grins as entries land, winces at errors, goes starry-eyed when everything is filled, cheers on submit, and falls asleep when left alone; no words; faces in `brand/bally-expressions.png`), red-ball progress, one delivery per completed entry and bails on a valid submit. Motion off under reduced motion | https://claude.ai/artifact/UeiT5Zshs3tdB88bNsxuuQ |
| `site/design-johnnyharris.html` | Johnny Harris: the ground as a marked-up map, seven-stop route, dossier form | https://claude.ai/artifact/2sXZPHAbSA1mGXfwTorYey |

To make one of them the live page: copy it over `site/page.html`, self-host that edition's own Google Fonts in `site/fonts/` (the build swaps the Google Fonts link for `fonts/fonts.css`, which today holds only Barlow, Barlow Condensed and Big Shoulders Display), then run `node scripts/build-site.mjs` and rerun the checks.
