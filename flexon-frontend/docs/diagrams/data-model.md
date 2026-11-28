# FLEXON data model

The entities of `src/contract/**` as tables of `docs/supabase-schema.sql`. There are about forty tables, too many for one readable picture. The first diagram is the overview: the eight entities everything hangs from. The five after it zoom into one area each, with at most eight entities. Each box lists its key and the few fields that explain the relations. The full columns are in the schema file.

Not drawn, because they stand alone or only hold settings: `settings`, `sports`, `organisers`, `schedule_drafts` (one draft per tournament), `tournament_photos`, `champions`, `outbox`, `code_requests`, `razorpay_events`, `audit_log` (names any entity by id, with no foreign keys) and `enquiries`.

## 1. Overview

```mermaid
erDiagram
    TOURNAMENT ||--|{ CATEGORY : "has"
    CATEGORY ||--o{ ENTRY : "takes"
    ENTRY }o--o{ PLAYER : "one or two players"
    ENTRY |o--o| TEAM : "a league entry is a team"
    TOURNAMENT ||--o{ TIE : "league ties"
    TIE ||--|{ MATCH : "one match per tie match"
    CATEGORY ||--o{ MATCH : "plays"
    ENTRY |o--o{ MATCH : "side A or side B"
    MATCH ||--o{ MATCH_EVENT : "log, replayed into the score"

    TOURNAMENT {
        text id PK
        text type "singles, doubles, league"
        text status "upcoming, live, completed, cancelled"
        date starts_on
        timestamptz published_at
    }
    CATEGORY {
        text id PK
        text tournament_id FK
        jsonb rules "ScoringRules (C-17)"
        integer max_entries
        bigint fee_paise
    }
    ENTRY {
        text id PK
        text number UK "FX-2471"
        text category_id FK
        text team_id FK "league only"
        text status "seven states"
    }
    PLAYER {
        text id PK
        uuid user_id FK
        numeric rating "2.00 to 6.00"
    }
    TEAM {
        text id PK
        text entry_id FK
        text owner_mobile "registered owner"
    }
    TIE {
        text id PK
        text team_a_id FK
        text team_b_id FK
        timestamptz starts_at "the lineup window follows it"
    }
    MATCH {
        text id PK
        text category_id FK
        text tie_id FK
        smallint court
        text status "scheduled to completed"
        jsonb result "set once, corrected by organisers"
    }
    MATCH_EVENT {
        text match_id PK
        integer seq PK "from 0"
        text client_id UK "unique per match"
        text type
    }
```

**Reading guide.** A tournament has categories, and everything that is played belongs to a category: entries go into it and matches are played in it. An entry is one player, a pair (two players through `entry_players`), or, in a league, a team. The team row points back at its entry, which is where the fee, approval and waitlist live. A league adds ties between two teams, and each tie owns one match per tie match of the league (men's doubles, mixed ...). A match's sides point at entries once they are decided. Its score is **not stored**: it is the scoring engine's replay of `match_events`, an append-only log keyed by `(match_id, seq)` with `client_id` unique per match, so a resent offline queue lands once and in order. Places, standings, the league table and the lineup window are derived on reading and never stored (C-13, C-15, C-30).

## 2. Tournament set-up and entries

```mermaid
erDiagram
    TOURNAMENT ||--|| REGISTRATION_FORM : "has"
    TOURNAMENT ||--|{ CATEGORY : "has"
    CATEGORY ||--o| DRAW : "one draw"
    CATEGORY ||--o{ ENTRY : "takes"
    ENTRY ||--|{ ENTRY_PLAYER : "positions 0 and 1"
    PLAYER ||--o{ ENTRY_PLAYER : "plays in"
    ENTRY ||--o| PARTNER_INVITE : "waits for partner"

    TOURNAMENT {
        text id PK
        text client_id UK "a repeat publish is safe"
    }
    REGISTRATION_FORM {
        text tournament_id PK
        jsonb fields "required, optional, off"
        timestamptz closes_at
        text when_full "waitlist or close"
    }
    CATEGORY {
        text id PK
        text eligibility "men, women, mixed, open"
        numeric rating_ceiling
        smallint age_min
    }
    DRAW {
        text category_id PK
        jsonb groups "entry ids, Group A first"
        text status "draft or confirmed"
    }
    ENTRY {
        text id PK
        text status
        timestamptz paid_at "orders the waitlist"
        timestamptz checked_in_at
    }
    ENTRY_PLAYER {
        text entry_id PK
        text player_id PK
        boolean is_active "unique per category while true"
    }
    PARTNER_INVITE {
        text entry_id PK
        text token_hash UK
        timestamptz hold_until "48 hours"
    }
    PLAYER {
        text id PK
    }
```

**Reading guide.** The registration form is one row per tournament: the field states, the organiser's own questions and the entry controls (dates, approval, full policy, refund policy, partner hold). Each category has at most one draw. `entry_players` carries a partial unique index on `(category_id, player_id) where is_active`, which is what makes `duplicate_entry` hold: a player has at most one live entry in a category. A pair whose partner has not confirmed has one `entry_players` row and a `partner_invites` row. Only the hash of the link token is stored, and the hold ends after 48 hours (D-18).

## 3. Money

```mermaid
erDiagram
    ENTRY ||--o{ ORDER : "attempts to pay"
    ORDER |o--o| PAYMENT : "captured by the webhook"
    ENTRY ||--o{ PAYMENT : "at most one live"
    PAYMENT ||--o{ REFUND : "refunded in part or whole"
    TOURNAMENT ||--o{ PAYMENT : "summed for Entries"
    USER ||--o{ PAYMENT : "paid_by"

    ENTRY {
        text id PK
        text payment_id FK
    }
    ORDER {
        text id PK
        text entry_id FK "one open order per entry"
        text gateway_order_id UK
        text status "created, paid, failed, cancelled"
    }
    PAYMENT {
        text id PK
        text gateway_payment_id UK "the webhook inserts once"
        bigint amount_paise
        bigint gateway_fee_paise
        bigint refunded_paise
        text method "upi, card, netbanking, desk"
    }
    REFUND {
        text id PK
        text payment_id FK
        bigint amount_paise
        text status "requested, processed, declined"
    }
    TOURNAMENT {
        text id PK
    }
    USER {
        uuid id PK
    }
```

**Reading guide.** Money is integer paise everywhere. An order is one attempt to pay an entry's fee, and only one can be open at a time. A payment exists only once Razorpay's webhook has been verified, or once an organiser takes the fee at the desk (`method = desk`, no gateway fee). `gateway_payment_id` is unique, so a webhook delivered twice adds nothing, and a partial unique index keeps one live payment per entry. Refunds hang off a payment, and `refunded_paise` never exceeds the amount. The Entries tiles are sums over payments in a scope (C-28), never stored totals.

## 4. League

```mermaid
erDiagram
    TOURNAMENT ||--o| LEAGUE_SETTINGS : "a league has"
    LEAGUE_SETTINGS ||--|{ LEAGUE_TIE_MATCH : "tie format"
    TOURNAMENT ||--o{ TEAM : "enters"
    TEAM ||--o{ SQUAD_MEMBER : "squad of players"
    TEAM ||--o{ TIE : "team A or team B"
    TIE ||--o{ LINEUP : "one per team"
    TIE ||--|{ MATCH : "one per tie match"

    LEAGUE_SETTINGS {
        text tournament_id PK
        smallint squad_min
        smallint squad_max
        smallint lineup_window_minutes "30"
    }
    LEAGUE_TIE_MATCH {
        text tournament_id PK
        text id PK
        text category "mens, womens, mixed"
        smallint players "1 or 2"
    }
    TEAM {
        text id PK
        uuid owner_user_id FK
        text owner_mobile
        boolean is_access_on
    }
    SQUAD_MEMBER {
        text team_id PK
        text player_id PK
        text plays_in "mens or womens"
        text invite_status "sent or confirmed"
    }
    TIE {
        text id PK
        text stage "round robin, semi-final, final"
        timestamptz starts_at
    }
    LINEUP {
        text tie_id PK
        text team_id PK
        jsonb picks "tie match to players"
        timestamptz approved_at
    }
    TOURNAMENT {
        text id PK
    }
    MATCH {
        text id PK
        text tie_match_id
    }
```

**Reading guide.** A league tournament has one `league_settings` row and an ordered list of tie matches, which together are the format of every tie. Teams have an owner, who logs in with the registered mobile, and an access switch the organiser controls. Squad members are only eligible once they confirm their WhatsApp invite. A tie between two teams has one lineup per team (tie match to players). A lineup is readable by its own team and by organisers, and by the other team only from the tie's start (L-13, the `lineups_read` policy). A playoff tie may exist before its teams are known (C-19). The lineup window is never stored: it is 30 minutes before `starts_at` and moves with the tie.

## 5. Match day: courts, referees and scoring

```mermaid
erDiagram
    COURT ||--o| COURT_PIN : "hashed PIN"
    COURT ||--o{ REFEREE_SESSION : "for the venue day"
    COURT ||--o| REFEREE_PRESENCE : "last heartbeat"
    COURT ||--o{ MATCH : "court number"
    MATCH ||--o| SCORER_LOCK : "one scoring session"
    MATCH ||--o{ MATCH_EVENT : "append-only log"
    MATCH ||--o{ MATCH_CORRECTION : "organiser corrections"

    COURT {
        smallint number PK
        text referee_name
        text stream_url "YouTube only"
    }
    COURT_PIN {
        smallint court PK
        text pin_hash "bcrypt, no client reads"
        timestamptz pin_set_at
    }
    REFEREE_SESSION {
        uuid id PK
        smallint court FK
        timestamptz pin_set_at "a new PIN ends it"
    }
    REFEREE_PRESENCE {
        smallint court PK
        integer queued_count
        timestamptz last_seen_at
    }
    MATCH {
        text id PK
        text status "one live per court"
        timestamptz called_at "late-arrival clock"
        jsonb score_cache "written by submit-score"
    }
    SCORER_LOCK {
        text match_id PK
        uuid session_id "bound to the session (SEC-04)"
    }
    MATCH_EVENT {
        text match_id PK
        integer seq PK
        text client_id UK
        text body_hash "idempotency_mismatch"
    }
    MATCH_CORRECTION {
        bigint id PK
        text match_id FK
        text reason
    }
```

**Reading guide.** Courts are numbered and carry their referee and their YouTube link. The PIN lives only as a hash in `court_pins`, which no client role can read. A referee session is tied to one court for the venue day, and a new PIN ends it (D-C16). A partial unique index allows at most one live or suspended match per court. A match has at most one scorer lock, bound to the server session that holds it. Its log in `match_events` cannot be updated or deleted (trigger), and a trigger refuses a gap in `seq` (`sequence_gap`). An undo is a new event, never a delete. Results are changed only by organisers, and every change is a row in `match_corrections` and in `audit_log` (L-12).

## 6. People, follows, alerts and photos

```mermaid
erDiagram
    USER ||--o| PLAYER : "a player profile"
    PLAYER ||--o| PLAYER_CONTACT : "private details"
    USER ||--o{ FOLLOW : "follows"
    USER ||--o{ ALERT : "receives"
    USER ||--o{ PUSH_SUBSCRIPTION : "browsers"
    USER ||--o{ MEDIA : "uploads"
    PLAYER |o--o| MEDIA : "squad photo"

    USER {
        uuid id PK "auth.users"
        text mobile UK
        text active_role "player, owner, organiser"
    }
    PLAYER {
        text id PK
        uuid user_id FK
        numeric rating
        text photo_media_id FK
    }
    PLAYER_CONTACT {
        text player_id PK
        text mobile UK "the login"
        date date_of_birth "age groups"
    }
    FOLLOW {
        bigint id PK
        text match_id FK "or a tournament"
        text tournament_id FK
        text_array category_ids "null is all"
    }
    ALERT {
        text id PK
        text audience "player or owner"
        text kind "sixteen kinds"
        boolean is_read
    }
    PUSH_SUBSCRIPTION {
        text endpoint PK
        uuid user_id FK
    }
    MEDIA {
        text id PK
        text purpose "cover, gallery, entry, squad"
        text owner_id "tournament, player or team"
        text bucket
    }
```

**Reading guide.** A Supabase Auth user may have a player profile. Roles are not stored on the user: being a player means having a `players` row, an owner a team that names the user or their mobile, and an organiser a row on the `organisers` allow-list. `active_role` is only the role the session acts in. Public profile fields live in `players`, and private ones (mobile, email, date of birth) in `player_contacts`, which only the player and organisers can read. Follows are a match or a tournament (all categories or chosen ones). Every alert comes from a real event (C-14) and carries its sentence as data (`kind` and `body`), so it can be translated. A photo's bytes are in Storage, while its `media` row says what it is for and whose it is. `owner_id` points at a tournament, a player or a team, so it is not a foreign key.
