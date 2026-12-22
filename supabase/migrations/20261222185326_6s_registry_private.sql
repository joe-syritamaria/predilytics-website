-- Patch 6S Part 1, migration B. Deploy/test the website server routes first.
begin;
drop policy if exists "public read mold registry"        on public.mold_registry;
drop policy if exists "public read mold registry events" on public.mold_registry_events;
drop policy if exists "public read mold identifiers"     on public.mold_identifiers;
revoke all on public.mold_registry, public.mold_registry_events, public.mold_identifiers
  from anon, authenticated;
commit;
