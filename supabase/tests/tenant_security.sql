begin;
create extension if not exists pgtap with schema extensions;
set local search_path = public, extensions;
select plan(18);

insert into auth.users (id, aud, role, email, encrypted_password, email_confirmed_at)
values
 ('10000000-0000-0000-0000-000000000001', 'authenticated', 'authenticated', 'owner1@example.test', '', now()),
 ('10000000-0000-0000-0000-000000000002', 'authenticated', 'authenticated', 'owner2@example.test', '', now()),
 ('10000000-0000-0000-0000-000000000003', 'authenticated', 'authenticated', 'member@example.test', '', now());

set local role authenticated;
select set_config('request.jwt.claim.sub', '10000000-0000-0000-0000-000000000001', true);
select set_config('test.tenant_one', public.create_tenant('Firma Eins', 'SKR03')::text, true);
select set_config('test.tenant_two', public.create_tenant('Firma Zwei', 'SKR04')::text, true);
select is((select count(*)::int from public.tenants), 2, 'Eigentümer sieht beide eigenen Mandanten');
select is((select count(*)::int from public.tenant_memberships where role = 'owner'), 2, 'Ersteller ist jeweils Eigentümer');
select public.set_service_interest(current_setting('test.tenant_one')::uuid, 'vectron', true);
select public.set_service_interest(current_setting('test.tenant_two')::uuid, 'rechnung', true);
select is((select count(*)::int from public.tenant_services where tenant_id = current_setting('test.tenant_one')::uuid and service_id = 'vectron'), 1, 'Erste Vormerkung gehört zu Firma Eins');
select is((select count(*)::int from public.tenant_services where tenant_id = current_setting('test.tenant_two')::uuid and service_id = 'vectron'), 0, 'Vormerkungen werden nicht zwischen Firmen geteilt');
select is((select count(*)::int from public.tenant_services where tenant_id = current_setting('test.tenant_two')::uuid and service_id = 'rechnung'), 1, 'Zweite Firma hat eigene Vormerkung');
select throws_ok($$ select public.create_tenant('', 'SKR03') $$, '23514', null, 'Ungültiger Mandant wird abgelehnt');
select is((select count(*)::int from public.tenant_memberships), 2, 'Fehlgeschlagene Anlage hinterlässt keine Mitgliedschaft');

select set_config('request.jwt.claim.sub', '10000000-0000-0000-0000-000000000002', true);
select is((select count(*)::int from public.tenants), 0, 'Fremder Benutzer sieht keine Mandanten');
select is((select count(*)::int from public.tenant_services), 0, 'Fremder Benutzer sieht keine Vormerkungen');
select results_eq($$ with changed as (update public.tenants set name = 'Manipuliert' where id = current_setting('test.tenant_one')::uuid returning 1) select count(*)::int from changed $$, array[0], 'Fremder Benutzer kann Stammdaten nicht ändern');
select throws_ok(format('select public.set_service_interest(%L::uuid, %L, true)', current_setting('test.tenant_one'), 'rechnung'), '42501', null, 'Fremder Benutzer kann keine Vormerkung ändern');
select throws_ok(format('insert into public.tenant_memberships (tenant_id, user_id, role) values (%L::uuid, auth.uid(), %L)', current_setting('test.tenant_one'), 'owner'), '42501', null, 'Fremder Benutzer kann sich nicht selbst berechtigen');
select throws_ok('update public.services set available = true', '42501', null, 'Benutzer kann Verfügbarkeit nicht ändern');
select throws_ok(format('insert into public.tenant_services (tenant_id, service_id) values (%L::uuid, %L)', current_setting('test.tenant_one'), 'rechnung'), '42501', null, 'Direkte Servicezuordnung ist nicht erlaubt');

reset role;
insert into public.tenant_memberships (tenant_id, user_id, role)
values (current_setting('test.tenant_one')::uuid, '10000000-0000-0000-0000-000000000003', 'member');
set local role authenticated;
select set_config('request.jwt.claim.sub', '10000000-0000-0000-0000-000000000003', true);
select is((select count(*)::int from public.tenants), 1, 'Mitglied sieht nur zugeordneten Mandanten');
select is((select count(*)::int from public.tenant_services), 1, 'Mitglied sieht dessen Vormerkungen');
select results_eq($$ with changed as (update public.tenants set name = 'Manipuliert' where id = current_setting('test.tenant_one')::uuid returning 1) select count(*)::int from changed $$, array[0], 'Mitglied ohne Eigentümerrolle kann Stammdaten nicht ändern');
select throws_ok(format('select public.set_service_interest(%L::uuid, %L, true)', current_setting('test.tenant_one'), 'rechnung'), '42501', null, 'Mitglied ohne Eigentümerrolle kann Vormerkungen nicht ändern');
select * from finish();
rollback;
