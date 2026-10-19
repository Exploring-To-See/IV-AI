-- ============================================================
--  Add an organiser (someone who can use the admin console)
--
--  1. Supabase Dashboard → Authentication → Users → Add user →
--     "Create new user": their email + a strong password, tick
--     "Auto Confirm User".
--  2. Replace the email below and run this in the SQL editor.
--  Safe to run twice.
-- ============================================================

insert into public.organisers (user_id, email)
select u.id, u.email
from auth.users u
where lower(u.email) = lower('organiser@example.com')   -- <- change this
on conflict (user_id) do update set email = excluded.email;

-- Check: should list the organiser.
select o.email, o.created_at from public.organisers o order by o.created_at;

-- Remove an organiser (they keep their login but lose all access):
-- delete from public.organisers where lower(email) = lower('organiser@example.com');
