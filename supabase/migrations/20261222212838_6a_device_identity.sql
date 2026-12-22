begin;

create table public.devices (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id),
  name text not null,
  kind text not null check (kind in ('desktop', 'edge')),
  credential_hash text not null unique,
  created_by_user_id text,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz,
  revoked_at timestamptz,
  revoked_by text,
  device_info jsonb not null default '{}'::jsonb
);
create index devices_org_revoked_idx on public.devices(org_id, revoked_at);

create table public.pairing_codes (
  id uuid primary key default gen_random_uuid(),
  org_id uuid not null references public.orgs(id),
  code_hash text not null unique,
  created_by_user_id text not null,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default now() + interval '10 minutes',
  used_at timestamptz,
  kind text not null default 'edge' check (kind = 'edge'),
  name_hint text
);
create index pairing_codes_org_expiry_idx on public.pairing_codes(org_id, expires_at) where used_at is null;

alter table public.devices enable row level security;
alter table public.pairing_codes enable row level security;
revoke all on public.devices, public.pairing_codes from public, anon, authenticated;
grant select, insert, update, delete on public.devices, public.pairing_codes to service_role;

-- Serialize code creation per organization so the five-code cap is atomic.
create function public.create_device_pairing_code(p_org_id uuid, p_user_id text, p_code_hash text, p_name_hint text)
returns setof public.pairing_codes language plpgsql security invoker set search_path = '' as $$
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_org_id::text, 0));
  if (select count(*) from public.pairing_codes where org_id=p_org_id and used_at is null and expires_at > now()) >= 5 then
    raise exception 'Wait for an existing code to expire or reuse it.' using errcode='P0001';
  end if;
  return query insert into public.pairing_codes(org_id,created_by_user_id,code_hash,name_hint)
    values(p_org_id,p_user_id,p_code_hash,p_name_hint) returning *;
end;
$$;

-- Consuming a code and creating its device must commit or roll back together.
create function public.pair_device(p_code_hash text, p_name text, p_credential_hash text, p_device_info jsonb)
returns setof public.devices language plpgsql security invoker set search_path = '' as $$
declare pairing public.pairing_codes;
begin
  update public.pairing_codes set used_at=now()
    where code_hash=p_code_hash and used_at is null and expires_at > now()
    returning * into pairing;
  if not found then return; end if;
  return query insert into public.devices(org_id,name,kind,credential_hash,created_by_user_id,device_info)
    values(pairing.org_id,p_name,'edge',p_credential_hash,pairing.created_by_user_id,p_device_info) returning *;
end;
$$;
revoke all on function public.create_device_pairing_code(uuid,text,text,text), public.pair_device(text,text,text,jsonb)
  from public, anon, authenticated;
grant execute on function public.create_device_pairing_code(uuid,text,text,text), public.pair_device(text,text,text,jsonb)
  to service_role;

-- Abort rather than discard unowned rows if the preflight changes before deployment.
do $$ begin
  if exists(select 1 from public.gemla_tool_path_state where org_id is null or btrim(org_id)='') then
    raise exception 'Unowned risk path rows require explicit approval before cleanup.';
  end if;
end $$;
alter table public.gemla_tool_path_state alter column org_id set not null;
alter table public.gemla_tool_path_state drop constraint gemla_tool_path_state_pkey;
alter table public.gemla_tool_path_state add primary key(org_id,tool_id);

commit;
