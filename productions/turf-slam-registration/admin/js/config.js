/*
 * THE TURF SLAM — organiser console config.
 *
 * Paste your Supabase Project URL and the anon PUBLIC key
 * (Dashboard → Project Settings → API). Both are meant to be public:
 * the anon key can do nothing on its own here, because every table and the
 * upload bucket are locked down by row level security in supabase/schema.sql.
 *
 * NEVER put the service_role key in this file. It lives only in Vercel's
 * environment variables (SUPABASE_SERVICE_ROLE_KEY).
 */
window.TURF_SLAM_ADMIN_CONFIG = {
  SUPABASE_URL: 'https://YOUR-PROJECT-REF.supabase.co',
  SUPABASE_ANON_KEY: 'YOUR-ANON-PUBLIC-KEY',
  BUCKET: 'registration-uploads',
  EVENT_NAME: 'THE TURF SLAM',
};
