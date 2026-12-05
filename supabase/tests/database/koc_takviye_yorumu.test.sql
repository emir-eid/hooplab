-- Takviye listesi yorumu (karar 0062 Aşama F): sahibi yalnız okur, yazma yolu yalnız service_role, durum alanları
-- tutarlı. Çalıştırma: npm run test:db. Veriler sentetik, geri alınır.
begin;
create extension if not exists pgtap with schema extensions;

select plan(12);

select ok(
  has_table_privilege('authenticated', 'public.coach_supplement_reviews', 'select')
  and not has_table_privilege('authenticated', 'public.coach_supplement_reviews', 'insert')
  and not has_table_privilege('authenticated', 'public.coach_supplement_reviews', 'update')
  and not has_table_privilege('authenticated', 'public.coach_supplement_reviews', 'delete'),
  'authenticated coach_supplement_reviews üzerinde yalnız SELECT yetkili'
);
select ok(
  has_table_privilege('service_role', 'public.coach_supplement_reviews', 'select,insert')
  and not has_table_privilege('service_role', 'public.coach_supplement_reviews', 'update')
  and not has_table_privilege('service_role', 'public.coach_supplement_reviews', 'delete'),
  'service_role yorum ekler ve okur; güncelleme ve silme yok'
);

insert into auth.users (id, email) values
  ('11111111-1111-4111-8111-111111111111', 'a@test.local'),
  ('22222222-2222-4222-8222-222222222222', 'b@test.local');

set local role service_role;

select lives_ok(
  $$ insert into public.coach_supplement_reviews (user_id, local_date, status, snapshot, content, audit, answer, model, usage)
     values ('11111111-1111-4111-8111-111111111111', '2026-01-15', 'answered', '{"items": []}',
             '[{"type": "text", "text": "Kısa yorum."}]', '{"ok": true, "sentences": [], "problems": []}',
             '{"status": "answered", "sentences": [], "omitted": 0}', 'claude-sonnet-5-5', '{"input_tokens": 1000}') $$,
  'yanıtlanan yorum eklenir'
);
select lives_ok(
  $$ insert into public.coach_supplement_reviews (user_id, local_date, status, snapshot, answer)
     values ('11111111-1111-4111-8111-111111111111', '2026-01-15', 'no_source', '{"items": []}', '{"status": "no_source"}') $$,
  'katalog kalemsiz liste modelsiz kaynaksız eklenir'
);
select lives_ok(
  $$ insert into public.coach_supplement_reviews (user_id, local_date, status, snapshot, answer, error)
     values ('22222222-2222-4222-8222-222222222222', '2026-01-15', 'failed', '{"items": []}',
             '{"status": "failed", "error": "anthropic_529"}', 'anthropic_529') $$,
  'başarısız yorum hata koduyla eklenir'
);
select throws_ok(
  $$ insert into public.coach_supplement_reviews (user_id, local_date, status, snapshot, answer)
     values ('11111111-1111-4111-8111-111111111111', '2026-01-15', 'answered', '{"items": []}', '{"status": "answered"}') $$,
  '23514', null,
  'yanıtlanan yorum yanıtsız ve denetimsiz olamaz'
);
select throws_ok(
  $$ insert into public.coach_supplement_reviews (user_id, local_date, status, snapshot, answer)
     values ('11111111-1111-4111-8111-111111111111', '2026-01-15', 'failed', '{"items": []}', '{"status": "failed"}') $$,
  '23514', null,
  'başarısız yorum hata kodsuz olamaz'
);
select throws_ok(
  $$ insert into public.coach_supplement_reviews (user_id, local_date, status, snapshot, answer)
     values ('11111111-1111-4111-8111-111111111111', '2026-01-15', 'no_source', '{"items": []}', '{"status": "answered"}') $$,
  '23514', null,
  'saklanan yanıtın durumu satırın durumuyla aynı olmalı'
);
select throws_ok(
  $$ insert into public.coach_supplement_reviews (user_id, local_date, status, snapshot, answer)
     values ('11111111-1111-4111-8111-111111111111', '2026-01-15', 'no_source', '[]', '{"status": "no_source"}') $$,
  '23514', null,
  'liste nesne ve items dizisi olmalı'
);

reset role;
set local role authenticated;
set local request.jwt.claims to '{"sub": "11111111-1111-4111-8111-111111111111", "role": "authenticated"}';

select is((select count(*) from public.coach_supplement_reviews)::int, 2, 'A yalnız kendi iki yorumunu görür');
select throws_ok(
  $$ insert into public.coach_supplement_reviews (user_id, local_date, status, snapshot, answer)
     values ('11111111-1111-4111-8111-111111111111', '2026-01-16', 'no_source', '{"items": []}', '{"status": "no_source"}') $$,
  '42501', null,
  'A yorum yazamaz (yalnız Edge Function yazar)'
);

reset role;
set local role anon;
select throws_ok($$ select * from public.coach_supplement_reviews $$, '42501', null, 'anon coach_supplement_reviews tablosunu okuyamaz');

select * from finish();
rollback;
