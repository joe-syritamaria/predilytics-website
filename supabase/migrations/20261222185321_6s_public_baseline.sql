-- Patch 6S Part 3: complete public baseline for NEW databases only.
-- Existing production: verify the final schema, then record this version; NEVER execute it.
-- Supabase platform supplies roles, auth.uid(), public schema and standard extensions.
begin;
-- Read-only catalog snapshot of public before Patch 6S; no application rows.
-- Project krkemxpcfcbvifxewsww, captured 2026-12-22.

CREATE TABLE public."org_module_entitlements" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "org_id" uuid NOT NULL,
  "module_key" text NOT NULL,
  "is_enabled" boolean DEFAULT true NOT NULL,
  "config" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public."mold_state_snapshots" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "org_id" uuid NOT NULL,
  "mold_id" uuid NOT NULL,
  "snapshot_time" timestamp with time zone DEFAULT now() NOT NULL,
  "model_version" text NOT NULL,
  "z_fill_mean" double precision,
  "z_pack_mean" double precision,
  "drift_mean" double precision,
  "entropy_mean" double precision,
  "cross_entropy_mean" double precision,
  "thermal_proxy_mean" double precision,
  "variability_index_mean" double precision,
  "z_fill_std" double precision,
  "z_pack_std" double precision,
  "drift_std" double precision,
  "entropy_std" double precision,
  "cross_entropy_std" double precision,
  "thermal_proxy_std" double precision,
  "variability_index_std" double precision,
  "state_payload" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "created_by" text
);

CREATE TABLE public."mold_forecasts" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "org_id" uuid NOT NULL,
  "mold_id" uuid NOT NULL,
  "snapshot_id" uuid,
  "forecast_time" timestamp with time zone DEFAULT now() NOT NULL,
  "model_version" text NOT NULL,
  "health_score" double precision,
  "uncertainty_index" double precision,
  "hazard_rate" double precision,
  "rul_p10_cycles" bigint,
  "rul_p50_cycles" bigint,
  "rul_p90_cycles" bigint,
  "failure_probability_30k" double precision,
  "failure_probability_50k" double precision,
  "failure_probability_80k" double precision,
  "failure_probability_120k" double precision,
  "failure_probability_curve" jsonb DEFAULT '[]'::jsonb NOT NULL,
  "failure_cone_summary" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "forecast_payload" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "created_by" text
);

CREATE TABLE public."mold_registry" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "public_id" text NOT NULL,
  "country" text NOT NULL,
  "region_state" text NOT NULL,
  "years_in_existence" integer NOT NULL,
  "ownership_type" text NOT NULL,
  "mold_cost_original" numeric(12,2) NOT NULL,
  "mold_cost_registry" numeric(12,2) NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public."mold_identifiers" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "mold_id" uuid NOT NULL,
  "owner_company" text NOT NULL,
  "owner_mold_id" text NOT NULL,
  "active" boolean DEFAULT true NOT NULL,
  "valid_from" timestamp with time zone DEFAULT now() NOT NULL,
  "valid_to" timestamp with time zone
);

CREATE TABLE public."mold_registry_events" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "mold_id" uuid NOT NULL,
  "current_state" text NOT NULL,
  "comments" text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public."maintenance_resets" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "org_id" uuid NOT NULL,
  "mold_id" uuid NOT NULL,
  "registry_event_id" uuid,
  "reset_type" text NOT NULL,
  "status" text DEFAULT 'pending'::text NOT NULL,
  "z_fill_restore_factor" double precision,
  "z_pack_restore_factor" double precision,
  "drift_restore_factor" double precision,
  "entropy_restore_factor" double precision,
  "notes" text,
  "reset_payload" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "applied_at" timestamp with time zone,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "created_by" text
);

CREATE TABLE public."official_oracle_snapshots" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "org_id" uuid NOT NULL,
  "mold_id" uuid NOT NULL,
  "forecast_id" uuid,
  "snapshot_time" timestamp with time zone DEFAULT now() NOT NULL,
  "model_version" text NOT NULL,
  "official_health_score" double precision,
  "official_rul_p50_cycles" bigint,
  "official_failure_probability_120k" double precision,
  "official_hazard_rate" double precision,
  "signed_hash" text,
  "signature" text,
  "is_settlement_snapshot" boolean DEFAULT false NOT NULL,
  "oracle_payload" jsonb DEFAULT '{}'::jsonb NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "created_by" text,
  "source_prediction_run_id" uuid,
  "source_decision_id" uuid,
  "predicted_rul_cycles" numeric,
  "predicted_rul_hours" numeric,
  "failure_probability" numeric,
  "confidence_score" numeric
);

CREATE TABLE public."org_subscriptions" (
  "org_id" uuid NOT NULL,
  "plan" text NOT NULL,
  "status" text NOT NULL,
  "current_period_end" timestamp with time zone,
  "updated_at" timestamp with time zone DEFAULT now() NOT NULL,
  "stripe_subscription_id" text
);

CREATE TABLE public."orgs" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "name" text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "stripe_customer_id" text,
  "clerk_org_id" text
);

CREATE TABLE public."mold_predictions" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "org_id" uuid NOT NULL,
  "created_by" text NOT NULL,
  "payload" jsonb NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "forecast_id" uuid,
  "prediction_type" text DEFAULT 'v1'::text
);

CREATE TABLE public."org_members" (
  "org_id" uuid NOT NULL,
  "user_id" text NOT NULL,
  "role" text NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public."user_permission_overrides" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "org_id" uuid NOT NULL,
  "user_id" text NOT NULL,
  "permission_key" text NOT NULL,
  "is_enabled" boolean NOT NULL,
  "reason" text,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL
);

CREATE TABLE public."download_events" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "os" text NOT NULL,
  "download_url" text NOT NULL,
  "ip_address" text,
  "user_agent" text,
  "referrer" text,
  "clerk_user_id" text
);

CREATE TABLE public."aeal_agents" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "agent_key" text NOT NULL,
  "agent_type" text NOT NULL,
  "status" text DEFAULT 'active'::text NOT NULL,
  "model_name" text,
  "model_version" text,
  "owner_module" text,
  "notes" text
);

CREATE TABLE public."aeal_prediction_runs" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "mold_id" uuid NOT NULL,
  "snapshot_id" uuid,
  "agent_id" uuid NOT NULL,
  "model_version" text,
  "predicted_rul_cycles" numeric,
  "predicted_rul_hours" numeric,
  "failure_probability" numeric,
  "confidence_score" numeric,
  "hazard_score" numeric,
  "raw_output" jsonb,
  "feature_digest" jsonb,
  "status" text DEFAULT 'candidate'::text NOT NULL
);

CREATE TABLE public."aeal_validation_runs" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "mold_id" uuid NOT NULL,
  "snapshot_id" uuid,
  "primary_run_id" uuid NOT NULL,
  "validator_agent_id" uuid NOT NULL,
  "benchmark_rul_cycles" numeric,
  "benchmark_rul_hours" numeric,
  "deviation_score" numeric,
  "anomaly_score" numeric,
  "drift_score" numeric,
  "bias_score" numeric,
  "challenge_flag" boolean DEFAULT false NOT NULL,
  "validation_payload" jsonb
);

CREATE TABLE public."aeal_decisions" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "mold_id" uuid NOT NULL,
  "snapshot_id" uuid,
  "primary_run_id" uuid NOT NULL,
  "selected_run_id" uuid,
  "decision" text NOT NULL,
  "accepted_confidence" numeric,
  "aggregate_reliability_score" numeric,
  "escalation_flag" boolean DEFAULT false NOT NULL,
  "rationale" jsonb
);

CREATE TABLE public."aeal_challenges" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "mold_id" uuid NOT NULL,
  "prediction_run_id" uuid NOT NULL,
  "validation_run_id" uuid,
  "challenge_reason" text NOT NULL,
  "status" text DEFAULT 'open'::text NOT NULL,
  "severity" text DEFAULT 'medium'::text,
  "resolution_notes" text,
  "resolved_at" timestamp with time zone
);

CREATE TABLE public."aeal_outcomes" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "mold_id" uuid NOT NULL,
  "source_event_id" uuid,
  "source_reset_id" uuid,
  "outcome_type" text NOT NULL,
  "actual_rul_cycles" numeric,
  "actual_rul_hours" numeric,
  "outcome_payload" jsonb
);

CREATE TABLE public."aeal_agent_scores" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "agent_id" uuid NOT NULL,
  "mold_id" uuid,
  "prediction_run_id" uuid,
  "outcome_id" uuid,
  "error_score" numeric,
  "reliability_score" numeric,
  "anomaly_penalty" numeric,
  "bias_penalty" numeric,
  "drift_penalty" numeric,
  "hypothetical_reward" numeric DEFAULT 0,
  "hypothetical_slash" numeric DEFAULT 0,
  "score_payload" jsonb
);

CREATE TABLE public."aeal_shadow_economics" (
  "id" uuid DEFAULT gen_random_uuid() NOT NULL,
  "created_at" timestamp with time zone DEFAULT now() NOT NULL,
  "agent_id" uuid NOT NULL,
  "mold_id" uuid,
  "prediction_run_id" uuid,
  "decision_id" uuid,
  "event_type" text NOT NULL,
  "amount" numeric NOT NULL,
  "unit" text DEFAULT 'shadow_mpx'::text NOT NULL,
  "balance_after" numeric,
  "notes" text
);

ALTER TABLE public."org_module_entitlements" ADD CONSTRAINT "org_module_entitlements_module_key_check" CHECK ((module_key = ANY (ARRAY['overview'::text, 'health'::text, 'risk_basic'::text, 'risk_advanced'::text, 'market_read'::text, 'market_trade'::text, 'registry_read'::text, 'registry_write'::text, 'api_access'::text, 'oracle_access'::text, 'admin_access'::text])));

ALTER TABLE public."org_module_entitlements" ADD CONSTRAINT "org_module_entitlements_org_id_module_key_key" UNIQUE (org_id, module_key);

ALTER TABLE public."org_module_entitlements" ADD CONSTRAINT "org_module_entitlements_pkey" PRIMARY KEY (id);

ALTER TABLE public."mold_state_snapshots" ADD CONSTRAINT "mold_state_snapshots_pkey" PRIMARY KEY (id);

ALTER TABLE public."mold_forecasts" ADD CONSTRAINT "mold_forecasts_pkey" PRIMARY KEY (id);

ALTER TABLE public."mold_registry" ADD CONSTRAINT "mold_registry_mold_cost_original_check" CHECK ((mold_cost_original >= (0)::numeric));

ALTER TABLE public."mold_registry" ADD CONSTRAINT "mold_registry_mold_cost_registry_check" CHECK ((mold_cost_registry >= (0)::numeric));

ALTER TABLE public."mold_registry" ADD CONSTRAINT "mold_registry_pkey" PRIMARY KEY (id);

ALTER TABLE public."mold_registry" ADD CONSTRAINT "mold_registry_public_id_key" UNIQUE (public_id);

ALTER TABLE public."mold_registry" ADD CONSTRAINT "mold_registry_years_in_existence_check" CHECK ((years_in_existence >= 0));

ALTER TABLE public."mold_identifiers" ADD CONSTRAINT "mold_identifiers_pkey" PRIMARY KEY (id);

ALTER TABLE public."mold_registry_events" ADD CONSTRAINT "mold_registry_events_pkey" PRIMARY KEY (id);

ALTER TABLE public."maintenance_resets" ADD CONSTRAINT "maintenance_resets_pkey" PRIMARY KEY (id);

ALTER TABLE public."maintenance_resets" ADD CONSTRAINT "maintenance_resets_reset_type_check" CHECK ((reset_type = ANY (ARRAY['partial'::text, 'full'::text, 'recalibration'::text])));

ALTER TABLE public."maintenance_resets" ADD CONSTRAINT "maintenance_resets_status_check" CHECK ((status = ANY (ARRAY['pending'::text, 'applied'::text, 'rejected'::text])));

ALTER TABLE public."official_oracle_snapshots" ADD CONSTRAINT "official_oracle_snapshots_pkey" PRIMARY KEY (id);

ALTER TABLE public."org_subscriptions" ADD CONSTRAINT "org_subscriptions_pkey" PRIMARY KEY (org_id);

ALTER TABLE public."org_subscriptions" ADD CONSTRAINT "org_subscriptions_plan_check" CHECK ((plan = ANY (ARRAY['free'::text, 'pro'::text, 'enterprise'::text])));

ALTER TABLE public."org_subscriptions" ADD CONSTRAINT "org_subscriptions_status_check" CHECK ((status = ANY (ARRAY['active'::text, 'past_due'::text, 'canceled'::text])));

ALTER TABLE public."orgs" ADD CONSTRAINT "orgs_pkey" PRIMARY KEY (id);

ALTER TABLE public."mold_predictions" ADD CONSTRAINT "mold_predictions_pkey" PRIMARY KEY (id);

ALTER TABLE public."mold_predictions" ADD CONSTRAINT "mold_predictions_prediction_type_check" CHECK ((prediction_type = ANY (ARRAY['v1'::text, 'v2'::text])));

ALTER TABLE public."org_members" ADD CONSTRAINT "org_members_pkey" PRIMARY KEY (org_id, user_id);

ALTER TABLE public."org_members" ADD CONSTRAINT "org_members_role_check" CHECK ((role = ANY (ARRAY['owner'::text, 'admin'::text, 'member'::text])));

ALTER TABLE public."user_permission_overrides" ADD CONSTRAINT "user_permission_overrides_org_id_user_id_permission_key_key" UNIQUE (org_id, user_id, permission_key);

ALTER TABLE public."user_permission_overrides" ADD CONSTRAINT "user_permission_overrides_pkey" PRIMARY KEY (id);

ALTER TABLE public."download_events" ADD CONSTRAINT "download_events_pkey" PRIMARY KEY (id);

ALTER TABLE public."aeal_agents" ADD CONSTRAINT "aeal_agents_agent_key_key" UNIQUE (agent_key);

ALTER TABLE public."aeal_agents" ADD CONSTRAINT "aeal_agents_pkey" PRIMARY KEY (id);

ALTER TABLE public."aeal_prediction_runs" ADD CONSTRAINT "aeal_prediction_runs_pkey" PRIMARY KEY (id);

ALTER TABLE public."aeal_validation_runs" ADD CONSTRAINT "aeal_validation_runs_pkey" PRIMARY KEY (id);

ALTER TABLE public."aeal_decisions" ADD CONSTRAINT "aeal_decisions_pkey" PRIMARY KEY (id);

ALTER TABLE public."aeal_challenges" ADD CONSTRAINT "aeal_challenges_pkey" PRIMARY KEY (id);

ALTER TABLE public."aeal_outcomes" ADD CONSTRAINT "aeal_outcomes_pkey" PRIMARY KEY (id);

ALTER TABLE public."aeal_agent_scores" ADD CONSTRAINT "aeal_agent_scores_pkey" PRIMARY KEY (id);

ALTER TABLE public."aeal_shadow_economics" ADD CONSTRAINT "aeal_shadow_economics_pkey" PRIMARY KEY (id);

ALTER TABLE public."org_module_entitlements" ADD CONSTRAINT "org_module_entitlements_org_id_fkey" FOREIGN KEY (org_id) REFERENCES orgs(id) ON DELETE CASCADE;

ALTER TABLE public."mold_state_snapshots" ADD CONSTRAINT "mold_state_snapshots_mold_id_fkey" FOREIGN KEY (mold_id) REFERENCES mold_registry(id) ON DELETE CASCADE;

ALTER TABLE public."mold_state_snapshots" ADD CONSTRAINT "mold_state_snapshots_org_id_fkey" FOREIGN KEY (org_id) REFERENCES orgs(id) ON DELETE CASCADE;

ALTER TABLE public."mold_forecasts" ADD CONSTRAINT "mold_forecasts_mold_id_fkey" FOREIGN KEY (mold_id) REFERENCES mold_registry(id) ON DELETE CASCADE;

ALTER TABLE public."mold_forecasts" ADD CONSTRAINT "mold_forecasts_org_id_fkey" FOREIGN KEY (org_id) REFERENCES orgs(id) ON DELETE CASCADE;

ALTER TABLE public."mold_forecasts" ADD CONSTRAINT "mold_forecasts_snapshot_id_fkey" FOREIGN KEY (snapshot_id) REFERENCES mold_state_snapshots(id) ON DELETE SET NULL;

ALTER TABLE public."mold_identifiers" ADD CONSTRAINT "mold_identifiers_mold_id_fkey" FOREIGN KEY (mold_id) REFERENCES mold_registry(id) ON DELETE CASCADE;

ALTER TABLE public."mold_registry_events" ADD CONSTRAINT "mold_registry_events_mold_id_fkey" FOREIGN KEY (mold_id) REFERENCES mold_registry(id) ON DELETE CASCADE;

ALTER TABLE public."maintenance_resets" ADD CONSTRAINT "maintenance_resets_mold_id_fkey" FOREIGN KEY (mold_id) REFERENCES mold_registry(id) ON DELETE CASCADE;

ALTER TABLE public."maintenance_resets" ADD CONSTRAINT "maintenance_resets_org_id_fkey" FOREIGN KEY (org_id) REFERENCES orgs(id) ON DELETE CASCADE;

ALTER TABLE public."maintenance_resets" ADD CONSTRAINT "maintenance_resets_registry_event_id_fkey" FOREIGN KEY (registry_event_id) REFERENCES mold_registry_events(id) ON DELETE SET NULL;

ALTER TABLE public."official_oracle_snapshots" ADD CONSTRAINT "official_oracle_snapshots_forecast_id_fkey" FOREIGN KEY (forecast_id) REFERENCES mold_forecasts(id) ON DELETE SET NULL;

ALTER TABLE public."official_oracle_snapshots" ADD CONSTRAINT "official_oracle_snapshots_mold_id_fkey" FOREIGN KEY (mold_id) REFERENCES mold_registry(id) ON DELETE CASCADE;

ALTER TABLE public."official_oracle_snapshots" ADD CONSTRAINT "official_oracle_snapshots_org_id_fkey" FOREIGN KEY (org_id) REFERENCES orgs(id) ON DELETE CASCADE;

ALTER TABLE public."official_oracle_snapshots" ADD CONSTRAINT "official_oracle_snapshots_source_decision_id_fkey" FOREIGN KEY (source_decision_id) REFERENCES aeal_decisions(id) ON DELETE SET NULL;

ALTER TABLE public."official_oracle_snapshots" ADD CONSTRAINT "official_oracle_snapshots_source_prediction_run_id_fkey" FOREIGN KEY (source_prediction_run_id) REFERENCES aeal_prediction_runs(id) ON DELETE SET NULL;

ALTER TABLE public."org_subscriptions" ADD CONSTRAINT "org_subscriptions_org_id_fkey" FOREIGN KEY (org_id) REFERENCES orgs(id) ON DELETE CASCADE;

ALTER TABLE public."mold_predictions" ADD CONSTRAINT "mold_predictions_forecast_id_fkey" FOREIGN KEY (forecast_id) REFERENCES mold_forecasts(id) ON DELETE SET NULL;

ALTER TABLE public."mold_predictions" ADD CONSTRAINT "mold_predictions_org_id_fkey" FOREIGN KEY (org_id) REFERENCES orgs(id) ON DELETE CASCADE;

ALTER TABLE public."org_members" ADD CONSTRAINT "org_members_org_id_fkey" FOREIGN KEY (org_id) REFERENCES orgs(id) ON DELETE CASCADE;

ALTER TABLE public."user_permission_overrides" ADD CONSTRAINT "user_permission_overrides_org_id_fkey" FOREIGN KEY (org_id) REFERENCES orgs(id) ON DELETE CASCADE;

ALTER TABLE public."aeal_prediction_runs" ADD CONSTRAINT "aeal_prediction_runs_agent_id_fkey" FOREIGN KEY (agent_id) REFERENCES aeal_agents(id);

ALTER TABLE public."aeal_prediction_runs" ADD CONSTRAINT "aeal_prediction_runs_mold_id_fkey" FOREIGN KEY (mold_id) REFERENCES mold_registry(id) ON DELETE CASCADE;

ALTER TABLE public."aeal_prediction_runs" ADD CONSTRAINT "aeal_prediction_runs_snapshot_id_fkey" FOREIGN KEY (snapshot_id) REFERENCES mold_state_snapshots(id) ON DELETE SET NULL;

ALTER TABLE public."aeal_validation_runs" ADD CONSTRAINT "aeal_validation_runs_mold_id_fkey" FOREIGN KEY (mold_id) REFERENCES mold_registry(id) ON DELETE CASCADE;

ALTER TABLE public."aeal_validation_runs" ADD CONSTRAINT "aeal_validation_runs_primary_run_id_fkey" FOREIGN KEY (primary_run_id) REFERENCES aeal_prediction_runs(id) ON DELETE CASCADE;

ALTER TABLE public."aeal_validation_runs" ADD CONSTRAINT "aeal_validation_runs_snapshot_id_fkey" FOREIGN KEY (snapshot_id) REFERENCES mold_state_snapshots(id) ON DELETE SET NULL;

ALTER TABLE public."aeal_validation_runs" ADD CONSTRAINT "aeal_validation_runs_validator_agent_id_fkey" FOREIGN KEY (validator_agent_id) REFERENCES aeal_agents(id);

ALTER TABLE public."aeal_decisions" ADD CONSTRAINT "aeal_decisions_mold_id_fkey" FOREIGN KEY (mold_id) REFERENCES mold_registry(id) ON DELETE CASCADE;

ALTER TABLE public."aeal_decisions" ADD CONSTRAINT "aeal_decisions_primary_run_id_fkey" FOREIGN KEY (primary_run_id) REFERENCES aeal_prediction_runs(id) ON DELETE CASCADE;

ALTER TABLE public."aeal_decisions" ADD CONSTRAINT "aeal_decisions_selected_run_id_fkey" FOREIGN KEY (selected_run_id) REFERENCES aeal_prediction_runs(id) ON DELETE SET NULL;

ALTER TABLE public."aeal_decisions" ADD CONSTRAINT "aeal_decisions_snapshot_id_fkey" FOREIGN KEY (snapshot_id) REFERENCES mold_state_snapshots(id) ON DELETE SET NULL;

ALTER TABLE public."aeal_challenges" ADD CONSTRAINT "aeal_challenges_mold_id_fkey" FOREIGN KEY (mold_id) REFERENCES mold_registry(id) ON DELETE CASCADE;

ALTER TABLE public."aeal_challenges" ADD CONSTRAINT "aeal_challenges_prediction_run_id_fkey" FOREIGN KEY (prediction_run_id) REFERENCES aeal_prediction_runs(id) ON DELETE CASCADE;

ALTER TABLE public."aeal_challenges" ADD CONSTRAINT "aeal_challenges_validation_run_id_fkey" FOREIGN KEY (validation_run_id) REFERENCES aeal_validation_runs(id) ON DELETE SET NULL;

ALTER TABLE public."aeal_outcomes" ADD CONSTRAINT "aeal_outcomes_mold_id_fkey" FOREIGN KEY (mold_id) REFERENCES mold_registry(id) ON DELETE CASCADE;

ALTER TABLE public."aeal_outcomes" ADD CONSTRAINT "aeal_outcomes_source_event_id_fkey" FOREIGN KEY (source_event_id) REFERENCES mold_registry_events(id) ON DELETE SET NULL;

ALTER TABLE public."aeal_outcomes" ADD CONSTRAINT "aeal_outcomes_source_reset_id_fkey" FOREIGN KEY (source_reset_id) REFERENCES maintenance_resets(id) ON DELETE SET NULL;

ALTER TABLE public."aeal_agent_scores" ADD CONSTRAINT "aeal_agent_scores_agent_id_fkey" FOREIGN KEY (agent_id) REFERENCES aeal_agents(id) ON DELETE CASCADE;

ALTER TABLE public."aeal_agent_scores" ADD CONSTRAINT "aeal_agent_scores_mold_id_fkey" FOREIGN KEY (mold_id) REFERENCES mold_registry(id) ON DELETE SET NULL;

ALTER TABLE public."aeal_agent_scores" ADD CONSTRAINT "aeal_agent_scores_outcome_id_fkey" FOREIGN KEY (outcome_id) REFERENCES aeal_outcomes(id) ON DELETE SET NULL;

ALTER TABLE public."aeal_agent_scores" ADD CONSTRAINT "aeal_agent_scores_prediction_run_id_fkey" FOREIGN KEY (prediction_run_id) REFERENCES aeal_prediction_runs(id) ON DELETE SET NULL;

ALTER TABLE public."aeal_shadow_economics" ADD CONSTRAINT "aeal_shadow_economics_agent_id_fkey" FOREIGN KEY (agent_id) REFERENCES aeal_agents(id) ON DELETE CASCADE;

ALTER TABLE public."aeal_shadow_economics" ADD CONSTRAINT "aeal_shadow_economics_decision_id_fkey" FOREIGN KEY (decision_id) REFERENCES aeal_decisions(id) ON DELETE SET NULL;

ALTER TABLE public."aeal_shadow_economics" ADD CONSTRAINT "aeal_shadow_economics_mold_id_fkey" FOREIGN KEY (mold_id) REFERENCES mold_registry(id) ON DELETE SET NULL;

ALTER TABLE public."aeal_shadow_economics" ADD CONSTRAINT "aeal_shadow_economics_prediction_run_id_fkey" FOREIGN KEY (prediction_run_id) REFERENCES aeal_prediction_runs(id) ON DELETE SET NULL;

CREATE INDEX idx_mold_forecasts_mold_id ON public.mold_forecasts USING btree (mold_id);

CREATE INDEX idx_aeal_shadow_econ_mold_created ON public.aeal_shadow_economics USING btree (mold_id, created_at DESC);

CREATE INDEX idx_aeal_outcomes_event ON public.aeal_outcomes USING btree (source_event_id);

CREATE INDEX idx_aeal_prediction_runs_mold_created ON public.aeal_prediction_runs USING btree (mold_id, created_at DESC);

CREATE UNIQUE INDEX mold_identifiers_active_unique ON public.mold_identifiers USING btree (mold_id) WHERE (active = true);

CREATE INDEX idx_aeal_agent_scores_mold_created ON public.aeal_agent_scores USING btree (mold_id, created_at DESC);

CREATE INDEX idx_mold_state_snapshots_mold_id ON public.mold_state_snapshots USING btree (mold_id);

CREATE INDEX idx_official_oracle_snapshots_mold_created ON public.official_oracle_snapshots USING btree (mold_id, created_at DESC);

CREATE INDEX idx_aeal_agent_scores_agent_created ON public.aeal_agent_scores USING btree (agent_id, created_at DESC);

CREATE INDEX idx_aeal_prediction_runs_snapshot ON public.aeal_prediction_runs USING btree (snapshot_id);

CREATE INDEX idx_mold_state_snapshots_mold_time ON public.mold_state_snapshots USING btree (mold_id, snapshot_time DESC);

CREATE INDEX idx_mold_state_snapshots_org_id ON public.mold_state_snapshots USING btree (org_id);

CREATE INDEX idx_maintenance_resets_event_id ON public.maintenance_resets USING btree (registry_event_id);

CREATE INDEX idx_aeal_challenges_status ON public.aeal_challenges USING btree (status, created_at DESC);

CREATE INDEX idx_aeal_agents_status ON public.aeal_agents USING btree (status);

CREATE INDEX idx_aeal_decisions_primary ON public.aeal_decisions USING btree (primary_run_id);

CREATE INDEX idx_mold_forecasts_org_id ON public.mold_forecasts USING btree (org_id);

CREATE INDEX idx_official_oracle_snapshots_mold_id ON public.official_oracle_snapshots USING btree (mold_id);

CREATE INDEX idx_official_oracle_snapshots_mold_time ON public.official_oracle_snapshots USING btree (mold_id, snapshot_time DESC);

CREATE UNIQUE INDEX org_subscriptions_stripe_subscription_id_key ON public.org_subscriptions USING btree (stripe_subscription_id);

CREATE INDEX idx_aeal_challenges_mold_created ON public.aeal_challenges USING btree (mold_id, created_at DESC);

CREATE INDEX idx_user_permission_overrides_org_user ON public.user_permission_overrides USING btree (org_id, user_id);

CREATE INDEX idx_aeal_validation_runs_mold_created ON public.aeal_validation_runs USING btree (mold_id, created_at DESC);

CREATE INDEX download_events_os_idx ON public.download_events USING btree (os);

CREATE INDEX idx_maintenance_resets_mold_id ON public.maintenance_resets USING btree (mold_id);

CREATE INDEX idx_aeal_agents_type ON public.aeal_agents USING btree (agent_type);

CREATE INDEX idx_aeal_decisions_mold_created ON public.aeal_decisions USING btree (mold_id, created_at DESC);

CREATE INDEX download_events_created_at_idx ON public.download_events USING btree (created_at DESC);

CREATE INDEX idx_aeal_validation_runs_primary ON public.aeal_validation_runs USING btree (primary_run_id);

CREATE INDEX idx_aeal_shadow_econ_agent_created ON public.aeal_shadow_economics USING btree (agent_id, created_at DESC);

CREATE INDEX idx_mold_forecasts_mold_time ON public.mold_forecasts USING btree (mold_id, forecast_time DESC);

CREATE INDEX idx_maintenance_resets_org_id ON public.maintenance_resets USING btree (org_id);

CREATE INDEX idx_official_oracle_snapshots_org_id ON public.official_oracle_snapshots USING btree (org_id);

CREATE INDEX idx_aeal_challenges_status_created ON public.aeal_challenges USING btree (status, created_at DESC);

CREATE INDEX idx_aeal_outcomes_mold_created ON public.aeal_outcomes USING btree (mold_id, created_at DESC);

CREATE INDEX download_events_clerk_user_id_idx ON public.download_events USING btree (clerk_user_id);

CREATE INDEX mold_identifiers_owner_mold_id_idx ON public.mold_identifiers USING btree (owner_mold_id);

CREATE INDEX idx_aeal_validation_runs_validator ON public.aeal_validation_runs USING btree (validator_agent_id);

CREATE INDEX mold_registry_events_mold_id_created_at_idx ON public.mold_registry_events USING btree (mold_id, created_at DESC);

CREATE INDEX mold_registry_public_id_idx ON public.mold_registry USING btree (public_id);

CREATE INDEX idx_org_module_entitlements_org_id ON public.org_module_entitlements USING btree (org_id);

CREATE INDEX idx_aeal_outcomes_reset ON public.aeal_outcomes USING btree (source_reset_id);

CREATE INDEX idx_aeal_prediction_runs_agent ON public.aeal_prediction_runs USING btree (agent_id);

CREATE OR REPLACE FUNCTION public.set_updated_at()
 RETURNS trigger
 LANGUAGE plpgsql
AS $function$
begin
  new.updated_at = now();
  return new;
end;
$function$
;

CREATE OR REPLACE FUNCTION public.is_org_member(_org_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE
AS $function$
  select exists (
    select 1
    from public.org_members m
    where m.org_id = _org_id
      and m.user_id = auth.uid()::text
  );
$function$
;

CREATE OR REPLACE FUNCTION public.has_active_subscription(_org_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE
AS $function$
  select exists (
    select 1
    from public.org_subscriptions s
    where s.org_id = _org_id
      and s.status = 'active'
  );
$function$
;

CREATE VIEW public."v_latest_mold_forecasts" AS  SELECT DISTINCT ON (mold_id) id,
    org_id,
    mold_id,
    snapshot_id,
    forecast_time,
    model_version,
    health_score,
    uncertainty_index,
    hazard_rate,
    rul_p10_cycles,
    rul_p50_cycles,
    rul_p90_cycles,
    failure_probability_30k,
    failure_probability_50k,
    failure_probability_80k,
    failure_probability_120k,
    failure_probability_curve,
    failure_cone_summary,
    forecast_payload,
    created_at,
    created_by
   FROM mold_forecasts f
  ORDER BY mold_id, forecast_time DESC;

CREATE VIEW public."v_latest_mold_state_snapshots" AS  SELECT DISTINCT ON (mold_id) id,
    org_id,
    mold_id,
    snapshot_time,
    model_version,
    z_fill_mean,
    z_pack_mean,
    drift_mean,
    entropy_mean,
    cross_entropy_mean,
    thermal_proxy_mean,
    variability_index_mean,
    z_fill_std,
    z_pack_std,
    drift_std,
    entropy_std,
    cross_entropy_std,
    thermal_proxy_std,
    variability_index_std,
    state_payload,
    created_at,
    created_by
   FROM mold_state_snapshots s
  ORDER BY mold_id, snapshot_time DESC;

CREATE POLICY "public read mold registry" ON public."mold_registry" AS PERMISSIVE FOR SELECT TO PUBLIC USING (true);

CREATE POLICY "public read mold identifiers" ON public."mold_identifiers" AS PERMISSIVE FOR SELECT TO PUBLIC USING (true);

CREATE POLICY "public read mold registry events" ON public."mold_registry_events" AS PERMISSIVE FOR SELECT TO PUBLIC USING (true);

CREATE POLICY "org_subscriptions_select_members" ON public."org_subscriptions" AS PERMISSIVE FOR SELECT TO PUBLIC USING (is_org_member(org_id));

CREATE POLICY "org_subscriptions_update_owner_admin" ON public."org_subscriptions" AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_org_member(org_id)) WITH CHECK (is_org_member(org_id));

CREATE POLICY "org_subscriptions_write_owner_admin" ON public."org_subscriptions" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_org_member(org_id));

CREATE POLICY "orgs_insert_owner_only" ON public."orgs" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (true);

CREATE POLICY "orgs_select_members" ON public."orgs" AS PERMISSIVE FOR SELECT TO PUBLIC USING (is_org_member(id));

CREATE POLICY "orgs_update_owner_only" ON public."orgs" AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_org_member(id)) WITH CHECK (is_org_member(id));

CREATE POLICY "mold_predictions_insert_org" ON public."mold_predictions" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK ((is_org_member(org_id) AND has_active_subscription(org_id) AND (created_by = (auth.uid())::text)));

CREATE POLICY "mold_predictions_select_org" ON public."mold_predictions" AS PERMISSIVE FOR SELECT TO PUBLIC USING ((is_org_member(org_id) AND has_active_subscription(org_id)));

CREATE POLICY "mold_predictions_update_org" ON public."mold_predictions" AS PERMISSIVE FOR UPDATE TO PUBLIC USING ((is_org_member(org_id) AND has_active_subscription(org_id))) WITH CHECK ((is_org_member(org_id) AND has_active_subscription(org_id)));

CREATE POLICY "org_members_delete_owner_admin" ON public."org_members" AS PERMISSIVE FOR DELETE TO PUBLIC USING (is_org_member(org_id));

CREATE POLICY "org_members_insert_owner_admin" ON public."org_members" AS PERMISSIVE FOR INSERT TO PUBLIC WITH CHECK (is_org_member(org_id));

CREATE POLICY "org_members_select_self_org" ON public."org_members" AS PERMISSIVE FOR SELECT TO PUBLIC USING (is_org_member(org_id));

CREATE POLICY "org_members_update_owner_admin" ON public."org_members" AS PERMISSIVE FOR UPDATE TO PUBLIC USING (is_org_member(org_id)) WITH CHECK (is_org_member(org_id));

ALTER TABLE public."mold_registry" ENABLE ROW LEVEL SECURITY;

ALTER TABLE public."mold_identifiers" ENABLE ROW LEVEL SECURITY;

ALTER TABLE public."mold_registry_events" ENABLE ROW LEVEL SECURITY;

ALTER TABLE public."org_subscriptions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE public."orgs" ENABLE ROW LEVEL SECURITY;

ALTER TABLE public."mold_predictions" ENABLE ROW LEVEL SECURITY;

ALTER TABLE public."org_members" ENABLE ROW LEVEL SECURITY;

GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."org_module_entitlements" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."org_module_entitlements" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."org_module_entitlements" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."mold_state_snapshots" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."mold_state_snapshots" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."mold_state_snapshots" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."mold_forecasts" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."mold_forecasts" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."mold_forecasts" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."mold_registry" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."mold_registry" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."mold_registry" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."mold_identifiers" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."mold_identifiers" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."mold_identifiers" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."mold_registry_events" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."mold_registry_events" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."mold_registry_events" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."maintenance_resets" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."maintenance_resets" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."maintenance_resets" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."official_oracle_snapshots" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."official_oracle_snapshots" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."official_oracle_snapshots" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."org_subscriptions" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."org_subscriptions" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."org_subscriptions" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."orgs" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."orgs" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."orgs" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."mold_predictions" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."mold_predictions" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."mold_predictions" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."org_members" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."org_members" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."org_members" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."user_permission_overrides" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."user_permission_overrides" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."user_permission_overrides" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."v_latest_mold_forecasts" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."v_latest_mold_forecasts" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."v_latest_mold_forecasts" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."v_latest_mold_state_snapshots" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."v_latest_mold_state_snapshots" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."v_latest_mold_state_snapshots" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."download_events" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."download_events" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."download_events" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_agents" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_agents" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_agents" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_prediction_runs" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_prediction_runs" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_prediction_runs" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_validation_runs" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_validation_runs" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_validation_runs" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_decisions" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_decisions" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_decisions" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_challenges" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_challenges" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_challenges" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_outcomes" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_outcomes" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_outcomes" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_agent_scores" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_agent_scores" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_agent_scores" TO "service_role";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_shadow_economics" TO "anon";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_shadow_economics" TO "authenticated";
GRANT INSERT, SELECT, UPDATE, DELETE, TRUNCATE, REFERENCES, TRIGGER, MAINTAIN ON public."aeal_shadow_economics" TO "service_role";

GRANT EXECUTE ON FUNCTION set_updated_at() TO PUBLIC;

GRANT EXECUTE ON FUNCTION set_updated_at() TO "anon";

GRANT EXECUTE ON FUNCTION set_updated_at() TO "authenticated";

GRANT EXECUTE ON FUNCTION set_updated_at() TO "service_role";

GRANT EXECUTE ON FUNCTION is_org_member(uuid) TO PUBLIC;

GRANT EXECUTE ON FUNCTION is_org_member(uuid) TO "anon";

GRANT EXECUTE ON FUNCTION is_org_member(uuid) TO "authenticated";

GRANT EXECUTE ON FUNCTION is_org_member(uuid) TO "service_role";

GRANT EXECUTE ON FUNCTION has_active_subscription(uuid) TO PUBLIC;

GRANT EXECUTE ON FUNCTION has_active_subscription(uuid) TO "anon";

GRANT EXECUTE ON FUNCTION has_active_subscription(uuid) TO "authenticated";

GRANT EXECUTE ON FUNCTION has_active_subscription(uuid) TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT INSERT ON TABLES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT SELECT ON TABLES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT UPDATE ON TABLES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT DELETE ON TABLES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT TRUNCATE ON TABLES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT REFERENCES ON TABLES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT TRIGGER ON TABLES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT MAINTAIN ON TABLES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT INSERT ON TABLES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT SELECT ON TABLES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT UPDATE ON TABLES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT DELETE ON TABLES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT TRUNCATE ON TABLES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT REFERENCES ON TABLES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT TRIGGER ON TABLES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT MAINTAIN ON TABLES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT INSERT ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT SELECT ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT UPDATE ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT DELETE ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT TRUNCATE ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT REFERENCES ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT TRIGGER ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT MAINTAIN ON TABLES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT EXECUTE ON FUNCTIONS TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT EXECUTE ON FUNCTIONS TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT EXECUTE ON FUNCTIONS TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT SELECT ON SEQUENCES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT UPDATE ON SEQUENCES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT USAGE ON SEQUENCES TO "anon";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT SELECT ON SEQUENCES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT UPDATE ON SEQUENCES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT USAGE ON SEQUENCES TO "authenticated";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT SELECT ON SEQUENCES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT UPDATE ON SEQUENCES TO "service_role";

ALTER DEFAULT PRIVILEGES FOR ROLE postgres IN SCHEMA public GRANT USAGE ON SEQUENCES TO "service_role";

-- Patch 6S Part 1, migration A. Run only this reviewed file in the SQL editor.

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

-- Patch 6S Part 1, migration B. Deploy/test the website server routes first.

drop policy if exists "public read mold registry"        on public.mold_registry;
drop policy if exists "public read mold registry events" on public.mold_registry_events;
drop policy if exists "public read mold identifiers"     on public.mold_identifiers;
revoke all on public.mold_registry, public.mold_registry_events, public.mold_identifiers
  from anon, authenticated;

-- =========================================================
-- SEED INITIAL AEAL AGENTS
-- =========================================================

insert into public.aeal_agents (
  agent_key,
  agent_type,
  status,
  model_name,
  model_version,
  owner_module,
  notes
)
values
  (
    'primary_rul_model_v1',
    'predictor',
    'active',
    'primary_rul_model',
    '1.0.0',
    'app.services.aeal_predictor_service',
    'Primary internal RUL forecasting model'
  ),
  (
    'benchmark_survival_v1',
    'validator',
    'active',
    'benchmark_survival',
    '1.0.0',
    'app.services.aeal_validator_service',
    'Baseline challenger model for survival / degradation comparison'
  ),
  (
    'anomaly_rules_v1',
    'validator',
    'active',
    'anomaly_rules',
    '1.0.0',
    'app.services.aeal_validator_service',
    'Rules-based anomaly and consistency validator'
  ),
  (
    'aeal_controller_v1',
    'controller',
    'active',
    'aeal_controller',
    '1.0.0',
    'app.services.aeal_controller_service',
    'Internal AEAL publish / reject / escalate decision engine'
  )
on conflict (agent_key) do nothing;
commit;
