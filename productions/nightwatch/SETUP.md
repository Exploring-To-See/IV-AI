# Accounts and keys (Ishan, about 1 hour)

Do these in order. Put every value in **Vercel → nightwatch project → Settings → Environment Variables** (Production and Preview), never in chat or the repo. Admin (`/admin`) shows a tick for each one once it's set.

1. **Admin lock.** Pick a long password. Add `ADMIN_PASSWORD`.
2. **Schedule secret.** Make a random string (PowerShell: `[guid]::NewGuid().ToString("N")`). Add it as `CRON_SECRET` on Vercel, and in GitHub (repo Settings → Secrets and variables → Actions) as `CRON_SECRET`, plus `NIGHTWATCH_URL` = `https://nightwatch-rouge.vercel.app`. The 12 PM / 12 AM run starts working right away.
3. **Database (Neon, free).** neon.tech → sign up → new project "nightwatch", region Singapore (closest to India). Copy the pooled connection string into `DATABASE_URL`. Tell the loop "database added"; it applies `apps/nightwatch/db/schema.sql` and moves the data over.
4. **Instagram (Meta, free).**
   - Make an Instagram account for Nightwatch and switch it to Professional (Business), linked to a Facebook Page "Nightwatch".
   - developers.facebook.com → My Apps → Create app (Business). Add "Instagram" with Facebook Login.
   - In Graph API Explorer, pick the app, add permissions `instagram_basic`, `pages_show_list`, `pages_read_engagement`, `instagram_manage_insights`, generate a user token, then exchange it for a long-lived token (Access Token Debugger → Extend).
   - Add `META_ACCESS_TOKEN` (long-lived token), `META_IG_USER_ID` (the Instagram business account id: Explorer → `me/accounts?fields=instagram_business_account`), `META_GRAPH_VERSION` = `v27.0`.
   - The app stays in Standard Access (only our account uses it), so no App Review is needed.
5. **Claude API (poster reading).** console.anthropic.com → add $5 credit → API key. Add `ANTHROPIC_API_KEY`, and `NIGHTWATCH_EXTRACT_MODEL` = the smallest current Claude model's id from the models page (the loop will tell you which). About $5-10 per 10,000 posts.
6. **Vercel Pro** ($20/month) before the first paid listing: the free plan is non-commercial only.
7. **Later:** WhatsApp Business (OTP at ₹0.115 a message, no SMS paperwork), domain, Razorpay.

After each step, redeploy (Vercel → Deployments → Redeploy) and check `/admin`.
