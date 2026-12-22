create table public.tenants (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(btrim(name)) between 1 and 150),
  street text check (length(street) <= 150),
  house_number text check (length(house_number) <= 20),
  postal_code text check (length(postal_code) <= 20),
  city text check (length(city) <= 100),
  country text check (length(country) <= 100),
  vat_id text check (length(vat_id) <= 32 and vat_id ~ '^[A-Za-z0-9 ./-]+$'),
  economic_id text check (length(economic_id) <= 32 and economic_id ~ '^[A-Za-z0-9 ./-]+$'),
  chart_of_accounts text not null check (chart_of_accounts in ('SKR03', 'SKR04')),
  created_at timestamptz not null default now()
);

create table public.tenant_memberships (
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null check (role in ('owner', 'admin', 'member')),
  created_at timestamptz not null default now(),
  primary key (tenant_id, user_id)
);
create index tenant_memberships_user_id_idx on public.tenant_memberships (user_id);

create table public.services (
  id text primary key,
  name text not null,
  description text not null,
  available boolean not null default false,
  sort_order integer not null
);
create table public.tenant_services (
  tenant_id uuid not null references public.tenants(id) on delete cascade,
  service_id text not null references public.services(id),
  created_at timestamptz not null default now(),
  primary key (tenant_id, service_id)
);

alter table public.tenants enable row level security;
alter table public.tenant_memberships enable row level security;
alter table public.services enable row level security;
alter table public.tenant_services enable row level security;

-- Definer avoids recursive membership policies; callers cannot choose a user ID.
create function public.is_tenant_member(p_tenant_id uuid, p_owner_only boolean default false)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (
    select 1 from public.tenant_memberships
    where tenant_id = p_tenant_id and user_id = (select auth.uid())
      and (not p_owner_only or role = 'owner')
  );
$$;
revoke all on function public.is_tenant_member(uuid, boolean) from public;
grant execute on function public.is_tenant_member(uuid, boolean) to authenticated;

create policy "members read tenants" on public.tenants for select to authenticated
  using (public.is_tenant_member(id));
create policy "owners update tenants" on public.tenants for update to authenticated
  using (public.is_tenant_member(id, true))
  with check (public.is_tenant_member(id, true));
create policy "users read own memberships" on public.tenant_memberships for select to authenticated
  using (user_id = (select auth.uid()));
create policy "authenticated read services" on public.services for select to authenticated using (true);
create policy "members read tenant services" on public.tenant_services for select to authenticated
  using (public.is_tenant_member(tenant_id));

revoke all on public.tenants, public.tenant_memberships, public.services, public.tenant_services from anon, authenticated;
grant select on public.tenants, public.tenant_memberships, public.services, public.tenant_services to authenticated;
grant update (name, street, house_number, postal_code, city, country, vat_id, economic_id, chart_of_accounts)
  on public.tenants to authenticated;

create function public.create_tenant(
  p_name text, p_chart_of_accounts text, p_street text default null,
  p_house_number text default null, p_postal_code text default null,
  p_city text default null, p_country text default null,
  p_vat_id text default null, p_economic_id text default null
) returns uuid language plpgsql security definer set search_path = '' as $$
declare v_id uuid;
begin
  if auth.uid() is null then raise exception 'Authentication required' using errcode = '42501'; end if;
  insert into public.tenants (name, chart_of_accounts, street, house_number, postal_code, city, country, vat_id, economic_id)
  values (p_name, p_chart_of_accounts, p_street, p_house_number, p_postal_code, p_city, p_country, p_vat_id, p_economic_id)
  returning id into v_id;
  insert into public.tenant_memberships (tenant_id, user_id, role) values (v_id, auth.uid(), 'owner');
  return v_id;
end;
$$;
revoke all on function public.create_tenant(text, text, text, text, text, text, text, text, text) from public;
grant execute on function public.create_tenant(text, text, text, text, text, text, text, text, text) to authenticated;

create function public.set_service_interest(p_tenant_id uuid, p_service_id text, p_interested boolean)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.is_tenant_member(p_tenant_id, true) then
    raise exception 'Owner membership required' using errcode = '42501';
  end if;
  if p_interested is null then raise exception 'Interest must be specified'; end if;
  if p_interested then
    insert into public.tenant_services (tenant_id, service_id) values (p_tenant_id, p_service_id)
    on conflict do nothing;
  else
    delete from public.tenant_services where tenant_id = p_tenant_id and service_id = p_service_id;
  end if;
end;
$$;
revoke all on function public.set_service_interest(uuid, text, boolean) from public;
grant execute on function public.set_service_interest(uuid, text, boolean) to authenticated;

insert into public.services (id, name, description, available, sort_order) values
  ('vectron', 'Vectron-Konvertierung', 'Kassendaten für die weitere Verarbeitung vorbereiten.', false, 1),
  ('kassenmeldepflicht', 'Kassenmeldepflicht', 'Meldungen und Änderungen besser im Blick behalten.', false, 2),
  ('dsfinvk', 'Kassen-Schnittstelle DSFinV-K', 'Kassenexporte nachvollziehbar vorbereiten.', false, 3),
  ('pruefbericht', 'E-Rechnung: Prüfbericht-Tresor', 'Prüfung und Nachweise zusammen denken.', false, 4),
  ('rechnung', 'Online-Rechnungsschreibung', 'Rechnungsprozesse einfacher organisieren.', false, 5);
