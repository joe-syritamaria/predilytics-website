-- Patch 6S Part 3. No backfills: incompatible existing rows abort this transaction.
begin;

alter table public.aeal_agents
  add constraint aeal_agents_agent_type_check check (agent_type in ('predictor', 'validator', 'controller')),
  add constraint aeal_agents_status_check check (status in ('active', 'paused', 'retired'));
alter table public.aeal_prediction_runs
  add constraint aeal_prediction_runs_status_check check (status in ('candidate', 'superseded', 'evaluated', 'published')),
  alter column raw_output set default '{}'::jsonb,
  alter column raw_output set not null,
  alter column feature_digest set default '{}'::jsonb,
  alter column feature_digest set not null,
  drop constraint aeal_prediction_runs_agent_id_fkey,
  add constraint aeal_prediction_runs_agent_id_fkey foreign key (agent_id)
    references public.aeal_agents(id) on delete restrict;
alter table public.aeal_validation_runs
  alter column validation_payload set default '{}'::jsonb,
  alter column validation_payload set not null,
  drop constraint aeal_validation_runs_validator_agent_id_fkey,
  add constraint aeal_validation_runs_validator_agent_id_fkey foreign key (validator_agent_id)
    references public.aeal_agents(id) on delete restrict;
alter table public.aeal_decisions
  add constraint aeal_decisions_decision_check check (decision in ('publish', 'downweight', 'reject', 'escalate')),
  alter column rationale set default '{}'::jsonb,
  alter column rationale set not null;
alter table public.aeal_challenges
  add constraint aeal_challenges_challenge_reason_check check (challenge_reason in ('anomaly', 'drift', 'bias', 'disagreement', 'manual_review')),
  add constraint aeal_challenges_status_check check (status in ('open', 'resolved', 'dismissed')),
  add constraint aeal_challenges_severity_check check (severity in ('low', 'medium', 'high')),
  alter column severity set not null;
alter table public.aeal_outcomes
  add constraint aeal_outcomes_outcome_type_check check (outcome_type in ('failure', 'reset', 'maintenance_event', 'no_failure_window_close')),
  alter column outcome_payload set default '{}'::jsonb,
  alter column outcome_payload set not null;
alter table public.aeal_agent_scores
  alter column hypothetical_reward set not null,
  alter column hypothetical_slash set not null,
  alter column score_payload set default '{}'::jsonb,
  alter column score_payload set not null;
alter table public.aeal_shadow_economics
  add constraint aeal_shadow_economics_event_type_check check (event_type in ('stake', 'reward', 'slash', 'adjustment'));

-- The oracle patch's eight columns, defaults, nullability, FKs and index were
-- verified in the live catalog; preserve the existing stronger mold_id NOT NULL.
commit;
