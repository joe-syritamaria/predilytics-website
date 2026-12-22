-- Patch 6S Part 1, migration A. Run only this reviewed file in the SQL editor.
begin;

-- 1. Enable RLS. No client policies: these are backend-only.
alter table public.aeal_agents enable row level security;
alter table public.aeal_prediction_runs enable row level security;
alter table public.aeal_validation_runs enable row level security;
alter table public.aeal_decisions enable row level security;
alter table public.aeal_challenges enable row level security;
alter table public.aeal_outcomes enable row level security;
alter table public.aeal_agent_scores enable row level security;
alter table public.aeal_shadow_economics enable row level security;
alter table public.mold_state_snapshots enable row level security;
alter table public.mold_forecasts enable row level security;
alter table public.maintenance_resets enable row level security;
alter table public.official_oracle_snapshots enable row level security;
alter table public.org_module_entitlements enable row level security;
alter table public.user_permission_overrides enable row level security;
alter table public.download_events enable row level security;

-- 2. Remove client access. Tables are listed by name because the database is shared.
revoke all on
  public.aeal_agents,
  public.aeal_prediction_runs,
  public.aeal_validation_runs,
  public.aeal_decisions,
  public.aeal_challenges,
  public.aeal_outcomes,
  public.aeal_agent_scores,
  public.aeal_shadow_economics,
  public.mold_state_snapshots,
  public.mold_forecasts,
  public.maintenance_resets,
  public.official_oracle_snapshots,
  public.org_module_entitlements,
  public.user_permission_overrides,
  public.download_events,
  public.orgs,
  public.org_members,
  public.org_subscriptions,
  public.mold_predictions,
  public.v_latest_mold_forecasts,
  public.v_latest_mold_state_snapshots
from public, anon, authenticated;

grant select, insert, update, delete on
  public.aeal_agents,
  public.aeal_prediction_runs,
  public.aeal_validation_runs,
  public.aeal_decisions,
  public.aeal_challenges,
  public.aeal_outcomes,
  public.aeal_agent_scores,
  public.aeal_shadow_economics,
  public.mold_state_snapshots,
  public.mold_forecasts,
  public.maintenance_resets,
  public.official_oracle_snapshots,
  public.org_module_entitlements,
  public.user_permission_overrides,
  public.download_events,
  public.orgs,
  public.org_members,
  public.org_subscriptions,
  public.mold_predictions,
  public.mold_registry,
  public.mold_registry_events,
  public.mold_identifiers
to service_role;
grant select on
  public.v_latest_mold_forecasts,
  public.v_latest_mold_state_snapshots
to service_role;

-- Registry: stop client writes now; reads stay until migration B.
revoke insert, update, delete, truncate, references, trigger on
  public.mold_registry,
  public.mold_registry_events,
  public.mold_identifiers
from public, anon, authenticated;

-- 3. Views must respect the caller's permissions.
alter view public.v_latest_mold_forecasts       set (security_invoker = true);
alter view public.v_latest_mold_state_snapshots set (security_invoker = true);

-- 4. Drop organization and prediction policies. The app signs in with Clerk and
--    reaches these tables through the backend.
drop policy if exists org_members_select_self_org          on public.org_members;
drop policy if exists org_members_insert_owner_admin       on public.org_members;
drop policy if exists org_members_update_owner_admin       on public.org_members;
drop policy if exists org_members_delete_owner_admin       on public.org_members;
drop policy if exists org_subscriptions_select_members     on public.org_subscriptions;
drop policy if exists org_subscriptions_write_owner_admin  on public.org_subscriptions;
drop policy if exists org_subscriptions_update_owner_admin on public.org_subscriptions;
drop policy if exists orgs_select_members                  on public.orgs;
drop policy if exists orgs_insert_owner_only               on public.orgs;
drop policy if exists orgs_update_owner_only               on public.orgs;
drop policy if exists mold_predictions_select_org          on public.mold_predictions;
drop policy if exists mold_predictions_insert_org          on public.mold_predictions;
drop policy if exists mold_predictions_update_org          on public.mold_predictions;

-- 5. Functions: fixed search_path, no client execution.
alter function public.is_org_member(uuid)           set search_path = public;
alter function public.has_active_subscription(uuid) set search_path = public;
alter function public.set_updated_at()              set search_path = public;
revoke execute on function public.is_org_member(uuid), public.has_active_subscription(uuid),
  public.set_updated_at() from public, anon, authenticated;
grant execute on function public.is_org_member(uuid), public.has_active_subscription(uuid),
  public.set_updated_at() to service_role;

-- 6. New tables and sequences that postgres creates in public start closed to clients.
alter default privileges for role postgres in schema public
  revoke all on tables from anon, authenticated;
alter default privileges for role postgres in schema public
  revoke all on sequences from anon, authenticated;

commit;
