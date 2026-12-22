/*
# Contact form backend tables (server-side only)

1. New Tables
- `contact_messages`
  - `id` (uuid, primary key, auto-generated)
  - `name` (text, not null) — sender name from the contact form
  - `email` (text, not null) — sender email address
  - `message` (text, not null) — message body
  - `ip_hash` (text, nullable) — SHA-256 hash of the sender IP for abuse tracking; never the raw IP
  - `created_at` (timestamptz, defaults to now)

- `contact_rate_limits`
  - `ip_hash` (text, not null) — SHA-256 hash of the sender IP
  - `window_start` (timestamptz, not null) — start of the current rate-limit window
  - `message_count` (integer, not null, default 1) — messages sent in this window
  - Primary key on (`ip_hash`, `window_start`)

2. Security
- Row Level Security is ENABLED on both tables with ZERO policies: no client
  (anon or authenticated) can read or write any row. These tables are only
  touched by the `contact` edge function using the service role, which bypasses
  RLS but still requires explicit grants.

3. Grants
- No grants to `anon` or `authenticated` (the Data API cannot reach these tables at all).
- `service_role` gets exactly what the edge function uses:
  INSERT + SELECT on `contact_messages` (SELECT needed because the insert uses a `.select()`),
  INSERT + SELECT + UPDATE + DELETE on `contact_rate_limits` (the upsert-based rate limiter),
  and nothing else.

4. Important Notes
- The atomic rate-limit check happens inside `upsert` via a conditional
  UPDATE that only advances the window and count when the caller-supplied
  previous values still match, so two simultaneous requests cannot both
  pass the limit. A conflict on the primary key re-inserts with
  `ignore_duplicates` and forces the loser to retry-loop into rejection.
*/

CREATE TABLE IF NOT EXISTS contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  message text NOT NULL,
  ip_hash text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS contact_rate_limits (
  ip_hash text NOT NULL,
  window_start timestamptz NOT NULL,
  message_count integer NOT NULL DEFAULT 1,
  PRIMARY KEY (ip_hash, window_start)
);

CREATE INDEX IF NOT EXISTS idx_contact_messages_created_at
  ON contact_messages (created_at DESC);

ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_rate_limits ENABLE ROW LEVEL SECURITY;

GRANT INSERT, SELECT ON contact_messages TO service_role;
GRANT INSERT, SELECT, UPDATE, DELETE ON contact_rate_limits TO service_role;