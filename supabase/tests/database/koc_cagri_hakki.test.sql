-- Koç çağrısı hakkı (claim_coach_call): sınır, pencere, haftalık anahtar ve yalnız service_role.
-- Çalıştırma: npm run test:db. Veriler sentetik, geri alınır.
begin;
create extension if not exists pgtap with schema extensions;

select plan(12);

select ok(
  not has_table_privilege('authenticated', 'public.coach_call_claims', 'select,insert,update,delete')
  and not has_table_privilege('anon', 'public.coach_call_claims', 'select,insert,update,delete'),
  'uygulama rolleri coach_call_claims tablosuna erişemez'
);
select ok(
  has_table_privilege('service_role', 'public.coach_call_claims', 'select,insert')
  and not has_table_privilege('service_role', 'public.coach_call_claims', 'update')
  and not has_table_privilege('service_role', 'public.coach_call_claims', 'delete'),
  'service_role hak ekler ve okur; güncelleme ve silme yok'
);
select ok(
  has_function_privilege('service_role', 'public.claim_coach_call(uuid, text, integer, integer, date)', 'execute')
  and not has_function_privilege('authenticated', 'public.claim_coach_call(uuid, text, integer, integer, date)', 'execute')
  and not has_function_privilege('anon', 'public.claim_coach_call(uuid, text, integer, integer, date)', 'execute'),
  'claim_coach_call yalnız service_role ile çağrılır'
);

insert into auth.users (id, email) values
  ('11111111-1111-4111-8111-111111111111', 'a@test.local'),
  ('22222222-2222-4222-8222-222222222222', 'b@test.local');

set local role service_role;

select ok(public.claim_coach_call('11111111-1111-4111-8111-111111111111', 'ask', 2, 24), 'birinci hak verilir');
select ok(public.claim_coach_call('11111111-1111-4111-8111-111111111111', 'ask', 2, 24), 'ikinci hak verilir');
select ok(not public.claim_coach_call('11111111-1111-4111-8111-111111111111', 'ask', 2, 24), 'sınır dolunca verilmez');
select ok(public.claim_coach_call('11111111-1111-4111-8111-111111111111', 'daily', 2, 24), 'öbür tür ayrı sayılır');
select ok(public.claim_coach_call('22222222-2222-4222-8222-222222222222', 'ask', 2, 24), 'öbür kullanıcı ayrı sayılır');

-- Pencere dışındaki hak sayılmaz.
insert into public.coach_call_claims (user_id, kind, claimed_at) values
  ('22222222-2222-4222-8222-222222222222', 'supplement_review', now() - interval '25 hours');
select ok(public.claim_coach_call('22222222-2222-4222-8222-222222222222', 'supplement_review', 1, 24), '24 saatten eski hak sayılmaz');

-- Haftalık: pencere yok, hafta başına.
select ok(public.claim_coach_call('11111111-1111-4111-8111-111111111111', 'weekly', 1, null, '2026-01-12'), 'haftanın hakkı verilir');
select ok(
  not public.claim_coach_call('11111111-1111-4111-8111-111111111111', 'weekly', 1, null, '2026-01-12')
  and public.claim_coach_call('11111111-1111-4111-8111-111111111111', 'weekly', 1, null, '2026-01-19'),
  'aynı hafta dolu, başka hafta açık'
);

reset role;
set local role authenticated;
set local request.jwt.claims to '{"sub": "11111111-1111-4111-8111-111111111111", "role": "authenticated"}';
select throws_ok(
  $$ select public.claim_coach_call('11111111-1111-4111-8111-111111111111', 'ask', 100, 24) $$,
  '42501', null,
  'kullanıcı hak ayıramaz'
);

select * from finish();
rollback;
