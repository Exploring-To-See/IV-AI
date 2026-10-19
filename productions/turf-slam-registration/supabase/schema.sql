-- ============================================================
--  THE TURF SLAM — player registration schema
--
--  Run in the Supabase SQL editor (Dashboard → SQL → New query).
--  Idempotent: safe to run again after edits.
--
--  Who can do what
--    anon (the public site)   nothing at all. The site only talks to the
--                             Vercel functions, which use the service role.
--    authenticated organiser  read registrations (not the upload secret),
--                             review them through review_registration(),
--                             read the uploaded images (signed URLs).
--    service_role (functions) everything; it bypasses RLS.
-- ============================================================

create extension if not exists pgcrypto;

-- ------------------------------------------------------------
-- 1) Tables
-- ------------------------------------------------------------
create table if not exists public.registrations (
  id                uuid primary key default gen_random_uuid(),
  reference         text unique
                    check (reference is null or reference ~ '^TS-[A-HJ-NP-Z2-9]{6}$'),
  client_token      uuid not null unique,
  name              text not null check (char_length(name) between 2 and 80),
  age               smallint not null check (age between 5 and 99),
  phone             text not null check (phone ~ '^\+[1-9][0-9]{7,14}$'),
  role              text not null
                    check (role in ('Only batter', 'Only bowler', 'All rounder', 'Wicket keeper')),
  crichero_url      text
                    check (crichero_url is null or (char_length(crichero_url) <= 300 and crichero_url like 'https://%')),
  tournaments_played text not null check (char_length(tournaments_played) between 2 and 300),
  consent_at        timestamptz not null,
  photo_path        text,
  payment_path      text,
  upload_token_hash text,
  status            text not null default 'uploading'
                    check (status in ('uploading', 'pending_review', 'approved', 'rejected', 'failed')),
  organiser_note    text check (organiser_note is null or char_length(organiser_note) <= 1000),
  created_at        timestamptz not null default now(),
  completed_at      timestamptz,
  reviewed_at       timestamptz,
  reviewed_by       uuid references auth.users (id) on delete set null
);

create index if not exists registrations_status_created_idx on public.registrations (status, created_at desc);
create index if not exists registrations_created_idx on public.registrations (created_at desc);

create table if not exists public.organisers (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  email      text,
  created_at timestamptz not null default now()
);

-- ------------------------------------------------------------
-- 2) Helper: is the signed-in user an organiser?
-- ------------------------------------------------------------
create or replace function public.is_organiser()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (select 1 from public.organisers o where o.user_id = auth.uid());
$$;

revoke all on function public.is_organiser() from public, anon;
grant execute on function public.is_organiser() to authenticated, service_role;

-- ------------------------------------------------------------
-- 3) Privileges. Postgres/Supabase grant broadly by default; take it back.
-- ------------------------------------------------------------
revoke all on table public.registrations from public, anon, authenticated;
revoke all on table public.organisers    from public, anon, authenticated;

-- Organisers read every column except the upload secret.
-- (Column grant: the console must name its columns; `select *` is refused.)
grant select (
  id, reference, client_token, name, age, phone, role, crichero_url, tournaments_played,
  consent_at, photo_path, payment_path, status, organiser_note,
  created_at, completed_at, reviewed_at, reviewed_by
) on table public.registrations to authenticated;

grant select on table public.organisers to authenticated;

grant all on table public.registrations to service_role;
grant all on table public.organisers    to service_role;

-- ------------------------------------------------------------
-- 4) Row level security
-- ------------------------------------------------------------
alter table public.registrations enable row level security;
alter table public.organisers    enable row level security;

drop policy if exists "organisers read registrations" on public.registrations;
create policy "organisers read registrations"
  on public.registrations for select
  to authenticated
  using (public.is_organiser());

drop policy if exists "organiser reads own row" on public.organisers;
create policy "organiser reads own row"
  on public.organisers for select
  to authenticated
  using (user_id = auth.uid());

-- No insert/update/delete policies: only the service role writes rows.

-- ------------------------------------------------------------
-- 5) Review: the only write an organiser can make.
-- ------------------------------------------------------------
create or replace function public.review_registration(p_id uuid, p_status text, p_note text default null)
returns table (id uuid, status text, organiser_note text, reviewed_at timestamptz, reviewed_by uuid)
language plpgsql
security definer
set search_path = ''
as $$
#variable_conflict use_column
declare
  v_note text := nullif(btrim(coalesce(p_note, '')), '');
begin
  if auth.uid() is null or not public.is_organiser() then
    raise exception 'Not an organiser' using errcode = '42501';
  end if;
  if p_status not in ('approved', 'rejected', 'pending_review') then
    raise exception 'Status must be approved, rejected or pending_review' using errcode = '22023';
  end if;
  if v_note is not null and char_length(v_note) > 1000 then
    raise exception 'Note must be 1000 characters or fewer' using errcode = '22023';
  end if;

  return query
  update public.registrations r
     set status         = p_status,
         organiser_note = v_note,
         reviewed_at    = case when p_status = 'pending_review' then null else now() end,
         reviewed_by    = case when p_status = 'pending_review' then null else auth.uid() end
   where r.id = p_id
     and r.status in ('pending_review', 'approved', 'rejected')
  returning r.id, r.status, r.organiser_note, r.reviewed_at, r.reviewed_by;

  if not found then
    raise exception 'Registration not found or not ready for review' using errcode = 'P0002';
  end if;
end;
$$;

revoke all on function public.review_registration(uuid, text, text) from public, anon;
grant execute on function public.review_registration(uuid, text, text) to authenticated;

-- ------------------------------------------------------------
-- 6) Storage: private bucket for photos and payment screenshots
-- ------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('registration-uploads', 'registration-uploads', false, 8388608,
        array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public             = false,
      file_size_limit    = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

-- Organisers may read objects in this bucket (needed for createSignedUrl).
-- No insert/update/delete policies for anon or authenticated: uploads arrive
-- only through signed upload URLs issued by the service role.
drop policy if exists "organisers read registration uploads" on storage.objects;
create policy "organisers read registration uploads"
  on storage.objects for select
  to authenticated
  using (bucket_id = 'registration-uploads' and public.is_organiser());
