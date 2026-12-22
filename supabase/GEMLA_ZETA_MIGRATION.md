# Move GEMLA tables to `gemla_zeta`

Migration: `supabase/migrations/20261222044543_move_gemla_tables_to_gemla_zeta.sql`.

The migration moves all seven existing GEMLA tables from `public` to
`gemla_zeta` in a transaction. Rows, indexes, foreign keys, and existing table
grants and policies stay attached to the tables. RLS is enabled on each table;
the application's server-side service role bypasses RLS. The new schema grants
usage only to `service_role`, with explicit table privileges for that role.

## Deployment

1. In the hosted project's Data API settings, add `gemla_zeta` to **Exposed
   schemas**, keeping the existing entries. `supabase/config.toml` configures
   the local stack only. See the [Supabase custom-schema guide](https://supabase.com/docs/guides/api/using-custom-schemas).
2. Coordinate applying the migration with deploying the updated application.
   Old application code queries `public`; new code queries `gemla_zeta`.
   GEMLA requests can fail between these steps. Pause GEMLA checkout during
   this window and verify successful Stripe webhook delivery afterward.
3. Run `supabase/tests/gemla_zeta_schema.sql` against the migrated database.
   It checks the table locations, RLS, foreign keys, and service-role access
   without changing data. Then verify a known user's entitlement and a test
   checkout through the application.

Apply only the new migration to the existing database. Leave both historical
paid-access migration files unchanged; replaying either after the move could
recreate GEMLA tables in `public`. Update any external SQL or integrations that
still use `public.gemla_*`.
