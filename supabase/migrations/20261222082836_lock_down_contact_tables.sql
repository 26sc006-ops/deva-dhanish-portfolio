/*
# Lock down contact tables from client roles

1. Purpose
- The platform applied default table-wide grants to `anon` and `authenticated`
  on the new contact tables. RLS with zero policies already blocks every
  client operation, but these explicit REVOKEs remove the grants entirely so
  only the `contact` edge function (service role) can ever touch the data.

2. Security
- `contact_messages`: all privileges revoked from anon + authenticated.
- `contact_rate_limits`: all privileges revoked from anon + authenticated.
- service_role grants from the earlier migration are untouched.
*/

REVOKE ALL ON contact_messages FROM anon, authenticated;
REVOKE ALL ON contact_rate_limits FROM anon, authenticated;