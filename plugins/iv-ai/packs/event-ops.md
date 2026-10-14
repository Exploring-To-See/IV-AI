# Event Ops Stack

Registration, auctions, print kits and AI coaching for sports events.

**For:** Event organisers and sports leagues (done-for-you service).

**Licence:** Your own code. Licence it directly or deliver it as a service.

**Track record:** Built from your own repos: sell as a service or licence, not as third-party content.

## Stack, in the order to use it

### 1. Champions League registration and auction

- Link: https://github.com/Exploring-To-See/Champions-League-Project
- What it is: Registration web app for an 8-sport tournament with a combined skill index, live jersey customiser, photo compression, admin console with CSV export, and "On the Block" captain and admin auction views. Supabase with schema and RLS.
- Use when: Running a franchise auction or multi-sport registration (1727 CL, PCC, Turf Slam).
- How to use: Deploy on Vercel with Supabase; schema.sql is in supabase/.

### 2. Monsoon Pickle League registration and console

- Link: https://github.com/rg6830303/Pickleball-Tournament
- What it is: One repo, one Vercel project, two domains: a public registration site and a login-protected organiser console, plain HTML/CSS/JS on Supabase, routed by host-based rewrites in vercel.json.
- Use when: Building a registration site with UPI payment screenshots, jersey preview and an admin console for any tournament.
- How to use: Copy vercel.json's host-based rewrites to serve two apps from one repo. Config lives in site/js/config.js and admin/js/config.js.

### 3. Python print collateral pipeline (MPL)

- What it is: How you produced all Monsoon Pickle League print and social assets in code: Python with ReportLab, Pillow, OpenCV, pypdf, pikepdf and fontTools, output to print-ready PDF and PNG.
- Use when: Producing posters, sponsor boards, gates, backdrops, stickers, scoresheets or matchday decks for an event.
- How to use: Script each asset at true print size, generate PDF and PNG from the same source, and build contact sheets for review.
- Install:

```
pip install reportlab pillow opencv-python pypdf pikepdf fonttools
```

### 4. Ishan AI Coach (headless running coach)

- Link: https://github.com/rg6830303/Ishan-AI-Coach
- What it is: Headless AI running-coach library: engines do the maths, the coach writes the words, with templated during-run cues and an evaluation harness (12/12 metrics passing).
- Use when: Adding AI coaching or any "numbers from code, words from AI" feature to an app.
- How to use: Import the engines and coaching modules; bring your own UI. The coach returns text and audio bytes.

### 5. Sprint Society web app

- Link: https://github.com/Exploring-To-See/Sprint-Society
- What it is: AI run-club web app by Kendu Entertainment: React client, Express API, Supabase Postgres, Vercel, Claude API coaching, Strava sync, admin and runner roles.
- Use when: Starting any community or membership web app with roles, AI features and a Supabase backend.
- How to use: Follow docs/DEPLOYMENT.md (Vercel + Supabase). The agent council and Superpowers skills live in .claude/.
