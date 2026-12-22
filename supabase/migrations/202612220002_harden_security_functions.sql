create schema if not exists app_security;
revoke all on schema app_security from public, anon, authenticated;

create index tenant_services_service_id_idx on public.tenant_services (service_id);

create or replace function app_security.is_tenant_member(p_tenant_id uuid, p_owner_only boolean default false)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.tenant_memberships
    where tenant_id = p_tenant_id
      and user_id = (select auth.uid())
      and (not p_owner_only or role = 'owner')
  );
$$;
revoke all on function app_security.is_tenant_member(uuid, boolean) from public;
grant usage on schema app_security to authenticated;
grant execute on function app_security.is_tenant_member(uuid, boolean) to authenticated;

drop policy "members read tenants" on public.tenants;
drop policy "owners update tenants" on public.tenants;
drop policy "members read tenant services" on public.tenant_services;
create policy "members read tenants" on public.tenants for select to authenticated
  using (app_security.is_tenant_member(id));
create policy "owners update tenants" on public.tenants for update to authenticated
  using (app_security.is_tenant_member(id, true))
  with check (app_security.is_tenant_member(id, true));
create policy "members read tenant services" on public.tenant_services for select to authenticated
  using (app_security.is_tenant_member(tenant_id));

drop function public.is_tenant_member(uuid, boolean);

create function app_security.create_tenant(
  p_name text, p_chart_of_accounts text, p_street text,
  p_house_number text, p_postal_code text, p_city text,
  p_country text, p_vat_id text, p_economic_id text
) returns uuid language plpgsql security definer set search_path = '' as $$
declare v_id uuid;
begin
  if auth.uid() is null then
    raise exception 'Authentication required' using errcode = '42501';
  end if;
  insert into public.tenants (
    name, chart_of_accounts, street, house_number, postal_code,
    city, country, vat_id, economic_id
  )
  values (
    p_name, p_chart_of_accounts, p_street, p_house_number, p_postal_code,
    p_city, p_country, p_vat_id, p_economic_id
  )
  returning id into v_id;
  insert into public.tenant_memberships (tenant_id, user_id, role)
  values (v_id, auth.uid(), 'owner');
  return v_id;
end;
$$;
revoke all on function app_security.create_tenant(text, text, text, text, text, text, text, text, text) from public;
grant execute on function app_security.create_tenant(text, text, text, text, text, text, text, text, text) to authenticated;

create or replace function public.create_tenant(
  p_name text, p_chart_of_accounts text, p_street text default null,
  p_house_number text default null, p_postal_code text default null,
  p_city text default null, p_country text default null,
  p_vat_id text default null, p_economic_id text default null
) returns uuid language sql volatile security invoker set search_path = '' as $$
  select app_security.create_tenant(
    p_name, p_chart_of_accounts, p_street, p_house_number, p_postal_code,
    p_city, p_country, p_vat_id, p_economic_id
  );
$$;
revoke all on function public.create_tenant(text, text, text, text, text, text, text, text, text) from public;
grant execute on function public.create_tenant(text, text, text, text, text, text, text, text, text) to authenticated;

create function app_security.set_service_interest(
  p_tenant_id uuid, p_service_id text, p_interested boolean
) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not app_security.is_tenant_member(p_tenant_id, true) then
    raise exception 'Owner membership required' using errcode = '42501';
  end if;
  if p_interested is null then
    raise exception 'Interest must be specified';
  end if;
  if p_interested then
    insert into public.tenant_services (tenant_id, service_id)
    values (p_tenant_id, p_service_id)
    on conflict do nothing;
  else
    delete from public.tenant_services
    where tenant_id = p_tenant_id and service_id = p_service_id;
  end if;
end;
$$;
revoke all on function app_security.set_service_interest(uuid, text, boolean) from public;
grant execute on function app_security.set_service_interest(uuid, text, boolean) to authenticated;

create or replace function public.set_service_interest(
  p_tenant_id uuid, p_service_id text, p_interested boolean
) returns void language sql volatile security invoker set search_path = '' as $$
  select app_security.set_service_interest(p_tenant_id, p_service_id, p_interested);
$$;
revoke all on function public.set_service_interest(uuid, text, boolean) from public;
grant execute on function public.set_service_interest(uuid, text, boolean) to authenticated;
