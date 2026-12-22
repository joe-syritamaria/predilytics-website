-- Patch 6S Part 2. Complete risk layer, committed closed to clients.
begin;

create extension if not exists pgcrypto;

create table if not exists public.gemla_motif_dictionary (
    motif_id text primary key,
    motif_name text not null,
    label text not null,
    description text,
    default_weight double precision default 1.0,
    severity_default text,
    detection_rule jsonb default '{}'::jsonb,
    enabled boolean default true,
    created_at timestamptz default now(),
    updated_at timestamptz default now()
);

insert into public.gemla_motif_dictionary (
    motif_id,
    motif_name,
    label,
    description,
    default_weight,
    severity_default,
    detection_rule,
    enabled
)
values
    (
        'M2_pressure_spike',
        'pressure_spike',
        'Pressure Spike',
        'Injection pressure is materially above normal range.',
        1.0,
        'medium',
        '{"pressure_zscore": ">2.5"}'::jsonb,
        true
    ),
    (
        'M3_thermal_drift',
        'thermal_drift',
        'Thermal Drift',
        'Temperature behavior suggests drift from stable processing conditions.',
        1.0,
        'medium',
        '{"temperature_drift": ">1.5", "temperature_zscore": ">2.5"}'::jsonb,
        true
    ),
    (
        'M5_cycle_acceleration',
        'cycle_acceleration',
        'Cycle Acceleration',
        'Cycle rate increased beyond expected range, increasing wear accumulation.',
        1.0,
        'medium',
        '{"cycle_rate_zscore": ">2.0"}'::jsonb,
        true
    ),
    (
        'M7_resin_change',
        'resin_change',
        'Resin Change',
        'Material change may alter wear, pressure, heat, or cavitation behavior.',
        1.0,
        'medium',
        '{"resin_change_flag": true}'::jsonb,
        true
    ),
    (
        'M11_maintenance_delay',
        'maintenance_delay',
        'Maintenance Delay',
        'Preventive maintenance appears delayed relative to expected interval.',
        1.0,
        'medium',
        '{"maintenance_delay_factor": ">0.7"}'::jsonb,
        true
    ),
    (
        'M13_shock_event',
        'shock_event',
        'Shock Event',
        'Shock detector indicates a possible abnormal event.',
        1.0,
        'high',
        '{"shock_probability": ">0.65"}'::jsonb,
        true
    ),
    (
        'M17_cavity_imbalance',
        'cavity_imbalance',
        'Cavity Imbalance',
        'Cavity balance signal suggests uneven mold behavior.',
        1.0,
        'medium',
        '{"cavity_imbalance_score": ">0.6"}'::jsonb,
        true
    )
on conflict (motif_id)
do update set
    motif_name = excluded.motif_name,
    label = excluded.label,
    description = excluded.description,
    default_weight = excluded.default_weight,
    severity_default = excluded.severity_default,
    detection_rule = excluded.detection_rule,
    enabled = excluded.enabled,
    updated_at = now();

create table if not exists public.gemla_cycle_scores (
    id uuid primary key default gen_random_uuid(),
    org_id text,
    tool_id text not null,
    machine_id text,
    source text default 'live_monitor',
    created_at timestamptz default now(),

    alpha_current double precision not null,
    alpha_path_score double precision,
    risk_band text,
    path_risk_band text,
    alpha_components jsonb default '[]'::jsonb,

    motifs jsonb default '[]'::jsonb,
    motif_ids jsonb default '[]'::jsonb,
    adl_signature text,
    motif_counts jsonb default '{}'::jsonb,
    primitive_count integer default 0,
    total_repetitions integer default 0,

    gamma_action text,
    gamma_urgency text,
    gamma_confidence double precision,
    gamma_explanation text,
    gamma_reason jsonb default '{}'::jsonb,

    input_features jsonb default '{}'::jsonb,
    ui_summary jsonb default '{}'::jsonb
);

create index if not exists idx_gemla_cycle_scores_tool_time
on public.gemla_cycle_scores(tool_id, created_at desc);

create index if not exists idx_gemla_cycle_scores_org_time
on public.gemla_cycle_scores(org_id, created_at desc);

create index if not exists idx_gemla_cycle_scores_risk_band
on public.gemla_cycle_scores(risk_band);

create index if not exists idx_gemla_cycle_scores_gamma_urgency
on public.gemla_cycle_scores(gamma_urgency);

create table if not exists public.gemla_tool_path_state (
    tool_id text primary key,
    org_id text,
    machine_id text,
    updated_at timestamptz default now(),
    last_score_id uuid references public.gemla_cycle_scores(id) on delete set null,
    alpha_current double precision,
    alpha_path_score double precision,
    risk_band text,
    path_risk_band text,
    recent_alpha_scores jsonb default '[]'::jsonb,
    recent_motifs jsonb default '[]'::jsonb,
    adl_signature text,
    gamma_action text,
    gamma_urgency text,
    gamma_confidence double precision,
    state jsonb default '{}'::jsonb
);




-- GEMLA Risk Layer Hardening Migration
-- Apply this AFTER the Cursor-created 20260425_gemla_risk_layer.sql migration.
-- It is intentionally additive/idempotent and does not drop or rewrite data.


-- -----------------------------------------------------------------------------
-- 1. updated_at trigger support
-- -----------------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

drop trigger if exists trg_gemla_motif_dictionary_updated_at on public.gemla_motif_dictionary;
create trigger trg_gemla_motif_dictionary_updated_at
before update on public.gemla_motif_dictionary
for each row
execute function public.set_updated_at();

drop trigger if exists trg_gemla_tool_path_state_updated_at on public.gemla_tool_path_state;
create trigger trg_gemla_tool_path_state_updated_at
before update on public.gemla_tool_path_state
for each row
execute function public.set_updated_at();

-- -----------------------------------------------------------------------------
-- 2. Data-integrity constraints
-- Use NOT VALID to avoid failing on any historical rows, while still enforcing
-- the constraint for future inserts/updates.
-- -----------------------------------------------------------------------------
do $$
begin
    if not exists (select 1 from pg_constraint where conname = 'gemla_motif_dictionary_severity_default_chk') then
        alter table public.gemla_motif_dictionary
        add constraint gemla_motif_dictionary_severity_default_chk
        check (severity_default is null or severity_default in ('low', 'medium', 'high', 'critical')) not valid;
    end if;

    if not exists (select 1 from pg_constraint where conname = 'gemla_motif_dictionary_weight_chk') then
        alter table public.gemla_motif_dictionary
        add constraint gemla_motif_dictionary_weight_chk
        check (default_weight is null or default_weight >= 0) not valid;
    end if;

    if not exists (select 1 from pg_constraint where conname = 'gemla_motif_dictionary_detection_rule_json_chk') then
        alter table public.gemla_motif_dictionary
        add constraint gemla_motif_dictionary_detection_rule_json_chk
        check (detection_rule is null or jsonb_typeof(detection_rule) = 'object') not valid;
    end if;

    if not exists (select 1 from pg_constraint where conname = 'gemla_cycle_scores_alpha_current_chk') then
        alter table public.gemla_cycle_scores
        add constraint gemla_cycle_scores_alpha_current_chk
        check (alpha_current >= 0) not valid;
    end if;

    if not exists (select 1 from pg_constraint where conname = 'gemla_cycle_scores_alpha_path_score_chk') then
        alter table public.gemla_cycle_scores
        add constraint gemla_cycle_scores_alpha_path_score_chk
        check (alpha_path_score is null or alpha_path_score >= 0) not valid;
    end if;

    if not exists (select 1 from pg_constraint where conname = 'gemla_cycle_scores_risk_band_chk') then
        alter table public.gemla_cycle_scores
        add constraint gemla_cycle_scores_risk_band_chk
        check (risk_band is null or risk_band in ('normal', 'watch', 'high', 'critical')) not valid;
    end if;

    if not exists (select 1 from pg_constraint where conname = 'gemla_cycle_scores_path_risk_band_chk') then
        alter table public.gemla_cycle_scores
        add constraint gemla_cycle_scores_path_risk_band_chk
        check (path_risk_band is null or path_risk_band in ('normal', 'watch', 'high', 'critical')) not valid;
    end if;

    if not exists (select 1 from pg_constraint where conname = 'gemla_cycle_scores_gamma_urgency_chk') then
        alter table public.gemla_cycle_scores
        add constraint gemla_cycle_scores_gamma_urgency_chk
        check (gamma_urgency is null or gamma_urgency in ('normal', 'watch', 'medium', 'high', 'critical')) not valid;
    end if;

    if not exists (select 1 from pg_constraint where conname = 'gemla_cycle_scores_gamma_confidence_chk') then
        alter table public.gemla_cycle_scores
        add constraint gemla_cycle_scores_gamma_confidence_chk
        check (gamma_confidence is null or (gamma_confidence >= 0 and gamma_confidence <= 1)) not valid;
    end if;

    if not exists (select 1 from pg_constraint where conname = 'gemla_cycle_scores_counts_chk') then
        alter table public.gemla_cycle_scores
        add constraint gemla_cycle_scores_counts_chk
        check (
            primitive_count >= 0
            and total_repetitions >= 0
            and total_repetitions >= primitive_count
        ) not valid;
    end if;

    if not exists (select 1 from pg_constraint where conname = 'gemla_cycle_scores_json_shapes_chk') then
        alter table public.gemla_cycle_scores
        add constraint gemla_cycle_scores_json_shapes_chk
        check (
            (alpha_components is null or jsonb_typeof(alpha_components) = 'array')
            and (motifs is null or jsonb_typeof(motifs) = 'array')
            and (motif_ids is null or jsonb_typeof(motif_ids) = 'array')
            and (motif_counts is null or jsonb_typeof(motif_counts) = 'object')
            and (gamma_reason is null or jsonb_typeof(gamma_reason) = 'object')
            and (input_features is null or jsonb_typeof(input_features) = 'object')
            and (ui_summary is null or jsonb_typeof(ui_summary) = 'object')
        ) not valid;
    end if;

    if not exists (select 1 from pg_constraint where conname = 'gemla_tool_path_state_alpha_current_chk') then
        alter table public.gemla_tool_path_state
        add constraint gemla_tool_path_state_alpha_current_chk
        check (alpha_current is null or alpha_current >= 0) not valid;
    end if;

    if not exists (select 1 from pg_constraint where conname = 'gemla_tool_path_state_alpha_path_score_chk') then
        alter table public.gemla_tool_path_state
        add constraint gemla_tool_path_state_alpha_path_score_chk
        check (alpha_path_score is null or alpha_path_score >= 0) not valid;
    end if;

    if not exists (select 1 from pg_constraint where conname = 'gemla_tool_path_state_risk_band_chk') then
        alter table public.gemla_tool_path_state
        add constraint gemla_tool_path_state_risk_band_chk
        check (risk_band is null or risk_band in ('normal', 'watch', 'high', 'critical')) not valid;
    end if;

    if not exists (select 1 from pg_constraint where conname = 'gemla_tool_path_state_path_risk_band_chk') then
        alter table public.gemla_tool_path_state
        add constraint gemla_tool_path_state_path_risk_band_chk
        check (path_risk_band is null or path_risk_band in ('normal', 'watch', 'high', 'critical')) not valid;
    end if;

    if not exists (select 1 from pg_constraint where conname = 'gemla_tool_path_state_gamma_urgency_chk') then
        alter table public.gemla_tool_path_state
        add constraint gemla_tool_path_state_gamma_urgency_chk
        check (gamma_urgency is null or gamma_urgency in ('normal', 'watch', 'medium', 'high', 'critical')) not valid;
    end if;

    if not exists (select 1 from pg_constraint where conname = 'gemla_tool_path_state_gamma_confidence_chk') then
        alter table public.gemla_tool_path_state
        add constraint gemla_tool_path_state_gamma_confidence_chk
        check (gamma_confidence is null or (gamma_confidence >= 0 and gamma_confidence <= 1)) not valid;
    end if;

    if not exists (select 1 from pg_constraint where conname = 'gemla_tool_path_state_json_shapes_chk') then
        alter table public.gemla_tool_path_state
        add constraint gemla_tool_path_state_json_shapes_chk
        check (
            (recent_alpha_scores is null or jsonb_typeof(recent_alpha_scores) = 'array')
            and (recent_motifs is null or jsonb_typeof(recent_motifs) = 'array')
            and (state is null or jsonb_typeof(state) = 'object')
        ) not valid;
    end if;
end;
$$;

-- -----------------------------------------------------------------------------
-- 3. Extra indexes for live dashboard, history, analytics, and motif filtering
-- -----------------------------------------------------------------------------
create index if not exists idx_gemla_cycle_scores_machine_time
on public.gemla_cycle_scores(machine_id, created_at desc)
where machine_id is not null;

create index if not exists idx_gemla_cycle_scores_tool_path_band_time
on public.gemla_cycle_scores(tool_id, path_risk_band, created_at desc);

create index if not exists idx_gemla_cycle_scores_tool_gamma_time
on public.gemla_cycle_scores(tool_id, gamma_urgency, created_at desc);

create index if not exists idx_gemla_cycle_scores_adl_signature
on public.gemla_cycle_scores(adl_signature)
where adl_signature is not null;

create index if not exists idx_gemla_cycle_scores_motif_ids_gin
on public.gemla_cycle_scores using gin (motif_ids);

create index if not exists idx_gemla_cycle_scores_motif_counts_gin
on public.gemla_cycle_scores using gin (motif_counts);

create index if not exists idx_gemla_cycle_scores_input_features_gin
on public.gemla_cycle_scores using gin (input_features);

create index if not exists idx_gemla_tool_path_state_org_updated
on public.gemla_tool_path_state(org_id, updated_at desc)
where org_id is not null;

create index if not exists idx_gemla_tool_path_state_machine_updated
on public.gemla_tool_path_state(machine_id, updated_at desc)
where machine_id is not null;

create index if not exists idx_gemla_tool_path_state_gamma_urgency
on public.gemla_tool_path_state(gamma_urgency);

create index if not exists idx_gemla_tool_path_state_state_gin
on public.gemla_tool_path_state using gin (state);

create index if not exists idx_gemla_motif_dictionary_enabled
on public.gemla_motif_dictionary(enabled);

-- -----------------------------------------------------------------------------
-- 4. Latest-risk view for dashboards/reporting
-- -----------------------------------------------------------------------------
create or replace view public.gemla_latest_tool_risk as
select
    s.tool_id,
    s.org_id,
    s.machine_id,
    s.updated_at,
    s.last_score_id,
    s.alpha_current,
    s.alpha_path_score,
    s.risk_band,
    s.path_risk_band,
    s.adl_signature,
    s.gamma_action,
    s.gamma_urgency,
    s.gamma_confidence,
    s.state
from public.gemla_tool_path_state s;

-- -----------------------------------------------------------------------------
-- 5. Grants
-- Keep frontend access routed through FastAPI/service role. Do not grant anon or
-- authenticated broad table access here.
-- -----------------------------------------------------------------------------
do $$
begin
    if to_regrole('service_role') is not null then
        execute 'grant select, insert, update, delete on public.gemla_motif_dictionary to service_role';
        execute 'grant select, insert, update, delete on public.gemla_cycle_scores to service_role';
        execute 'grant select, insert, update, delete on public.gemla_tool_path_state to service_role';
        execute 'grant select on public.gemla_latest_tool_risk to service_role';
    end if;
end;
$$;


alter table public.gemla_motif_dictionary enable row level security;
alter table public.gemla_cycle_scores enable row level security;
alter table public.gemla_tool_path_state enable row level security;
alter view public.gemla_latest_tool_risk set (security_invoker = true);
revoke all on
  public.gemla_motif_dictionary,
  public.gemla_cycle_scores,
  public.gemla_tool_path_state,
  public.gemla_latest_tool_risk
from public, anon, authenticated;
grant select, insert, update, delete on
  public.gemla_motif_dictionary,
  public.gemla_cycle_scores,
  public.gemla_tool_path_state
to service_role;
grant select on public.gemla_latest_tool_risk to service_role;
alter function public.set_updated_at() set search_path = public;

revoke execute on function public.set_updated_at() from public, anon, authenticated;
grant execute on function public.set_updated_at() to service_role;
commit;
