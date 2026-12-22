-- Run after the migration; raises an error if the schema contract is broken.
begin;

do $$
declare
  table_name text;
  table_oid regclass;
begin
  foreach table_name in array array[
    'gemla_products', 'gemla_orders', 'gemla_entitlements', 'gemla_results',
    'gemla_exports', 'gemla_test_runs', 'gemla_audit_logs'
  ] loop
    table_oid := to_regclass(format('gemla_zeta.%I', table_name));
    if table_oid is null then
      raise exception 'Missing gemla_zeta.%', table_name;
    end if;
    if to_regclass(format('public.%I', table_name)) is not null then
      raise exception 'Table public.% still exists', table_name;
    end if;
    if not (select relrowsecurity from pg_class where oid = table_oid) then
      raise exception 'RLS disabled on %', table_oid;
    end if;
    if not (has_table_privilege('service_role', table_oid, 'SELECT')
            and has_table_privilege('service_role', table_oid, 'INSERT')
            and has_table_privilege('service_role', table_oid, 'UPDATE')
            and has_table_privilege('service_role', table_oid, 'DELETE')) then
      raise exception 'Missing service_role privileges on %', table_oid;
    end if;
  end loop;

  if not has_schema_privilege('service_role', 'gemla_zeta', 'USAGE') then
    raise exception 'Missing service_role schema usage';
  end if;

  if (select count(*) from pg_constraint
      where contype = 'f'
        and connamespace = 'gemla_zeta'::regnamespace
        and confrelid in ('gemla_zeta.gemla_products'::regclass,
                         'gemla_zeta.gemla_results'::regclass)) <> 6 then
    raise exception 'Expected six GEMLA foreign keys';
  end if;
end;
$$;

rollback;
