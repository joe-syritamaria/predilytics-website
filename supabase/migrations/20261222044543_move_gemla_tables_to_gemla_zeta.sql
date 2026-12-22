begin;

create schema gemla_zeta;

-- Moving the tables preserves rows, indexes, constraints, and foreign keys.
alter table public.gemla_products set schema gemla_zeta;
alter table public.gemla_orders set schema gemla_zeta;
alter table public.gemla_entitlements set schema gemla_zeta;
alter table public.gemla_results set schema gemla_zeta;
alter table public.gemla_exports set schema gemla_zeta;
alter table public.gemla_test_runs set schema gemla_zeta;
alter table public.gemla_audit_logs set schema gemla_zeta;

-- These tables are accessed by the server's service role, which bypasses RLS.
alter table gemla_zeta.gemla_products enable row level security;
alter table gemla_zeta.gemla_orders enable row level security;
alter table gemla_zeta.gemla_entitlements enable row level security;
alter table gemla_zeta.gemla_results enable row level security;
alter table gemla_zeta.gemla_exports enable row level security;
alter table gemla_zeta.gemla_test_runs enable row level security;
alter table gemla_zeta.gemla_audit_logs enable row level security;

grant usage on schema gemla_zeta to service_role;
grant all privileges on all tables in schema gemla_zeta to service_role;

notify pgrst, 'reload schema';

commit;
