-- Nightwatch database (Postgres 16, Neon). Apply with: psql "$DATABASE_URL" -f db/schema.sql
-- Mirrors lib/types.ts (what the frontend reads) and lib/ingest/types.ts (what the pipeline keeps).
create extension if not exists pg_trgm;

-- Where data comes from: ticket platforms, venues, promoters. Ishan approves each weekly.
create table if not exists sources (
  id text primary key,
  type text not null check (type in ('platform','venue','promoter')),
  city text not null,                       -- city slug, or 'india' for national platforms
  name text not null,
  url text,
  instagram text,
  method text not null check (method in ('instagram-business-discovery','partner-feed','allevents-api','jsonld-permitted','manual')),
  status text not null default 'candidate' check (status in ('candidate','approved','paused','rejected')),
  evidence text, verified boolean default false, note text,
  score int, vet_reasons text[], decided_by text, decided_at timestamptz,
  added_by text default 'research', added_at timestamptz default now(),
  last_fetched_at timestamptz, last_error text
);
create index if not exists sources_city on sources (city, status);

create table if not exists venues (
  id text primary key, slug text unique not null, name text not null, city text not null, area text,
  kind text, address text, lat double precision, lng double precision, instagram text, phone text,
  usual_entry jsonb, claimed boolean default false, source_id text references sources(id), created_at timestamptz default now()
);
create index if not exists venues_name_trgm on venues using gin (name gin_trgm_ops);

create table if not exists promoters (
  id text primary key, slug text unique not null, name text not null, cities text[] default '{}', genres text[] default '{}',
  instagram text, about text, claimed boolean default false, source_id text references sources(id), created_at timestamptz default now()
);

create table if not exists artists (
  id text primary key, slug text unique not null, name text not null, genres text[] default '{}', based_in text,
  instagram text, links jsonb default '[]', international boolean default false, created_at timestamptz default now()
);
create index if not exists artists_name_trgm on artists using gin (name gin_trgm_ops);

-- One row per night. visibility: live (shown), review (waiting for a person), unconfirmed (badge), archived (over).
create table if not exists events (
  id text primary key, slug text unique not null, title text not null, city text not null, area text,
  night date not null, starts_at timestamptz, ends_at timestamptz, time_tentative boolean default false,
  venue_id text references venues(id), venue_name text,
  promoter_ids text[] default '{}', artist_ids text[] default '{}', artist_names text[] default '{}', genres text[] default '{}',
  status text not null default 'announced' check (status in ('announced','on-sale','few-left','sold-out','postponed','cancelled')),
  visibility text not null default 'review' check (visibility in ('live','review','unconfirmed','archived')),
  price_from int, tiers jsonb default '[]', entry jsonb default '{}', booking jsonb default '[]',
  images text[] default '{}', description text, ticket_url text,
  source_ids text[] default '{}', source_urls text[] default '{}', misses int default 0, last_seen_at timestamptz,
  featured boolean default false, pick boolean default false, palette jsonb,
  created_at timestamptz default now(), updated_at timestamptz default now()
);
create index if not exists events_city_night on events (city, night) where visibility in ('live','unconfirmed');
create index if not exists events_title_trgm on events using gin (title gin_trgm_ops);

-- Material changes only (date, time, venue, lineup, price, status). Drives "Changed" lines and alerts.
create table if not exists event_changes (
  id bigserial primary key, event_id text references events(id) on delete cascade,
  field text not null, from_value text, to_value text, at timestamptz default now(), notified boolean default false
);

-- Anything a machine was not sure about. A person approves, edits or rejects it in /admin.
create table if not exists review_queue (
  id bigserial primary key, source_id text references sources(id), event_id text references events(id),
  candidate jsonb not null, reason text not null,
  state text not null default 'open' check (state in ('open','approved','edited','rejected')),
  decided_by text, decided_at timestamptz, created_at timestamptz default now()
);
create index if not exists review_open on review_queue (state, created_at);

create table if not exists ingest_runs (
  id bigserial primary key, at timestamptz default now(), report jsonb not null
);

-- People. Phone is the account; it's verified by OTP. No email.
create table if not exists users (
  id text primary key, phone text unique not null, city text, created_at timestamptz default now(), last_seen_at timestamptz
);

-- One row per consent given or withdrawn (DPDP Act s.6). Never updated, only appended.
create table if not exists consents (
  id bigserial primary key, user_id text references users(id) on delete cascade,
  purpose text not null check (purpose in ('alerts','marketing-whatsapp','marketing-sms','push')),
  granted boolean not null, notice_version text not null, channel text, ip text, user_agent text,
  at timestamptz default now()
);

create table if not exists follows (
  user_id text references users(id) on delete cascade, kind text not null check (kind in ('artist','venue','promoter','city','genre')),
  target_id text not null, created_at timestamptz default now(), primary key (user_id, kind, target_id)
);
create table if not exists saves (
  user_id text references users(id) on delete cascade, event_id text references events(id) on delete cascade,
  created_at timestamptz default now(), primary key (user_id, event_id)
);
create table if not exists push_subscriptions (
  id bigserial primary key, user_id text references users(id) on delete cascade, endpoint text unique not null,
  keys jsonb not null, created_at timestamptz default now()
);

-- Outbound Book clicks: the main traffic metric. No personal data needed.
create table if not exists clicks (
  id bigserial primary key, event_id text, booking_kind text, at timestamptz default now()
);

-- Organiser submissions and claims from /partners.
create table if not exists leads (
  id bigserial primary key, intent text not null, fields jsonb not null, state text default 'new', created_at timestamptz default now()
);
