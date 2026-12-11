-- Takviye listesi ve günlük işaret (karar 0062): tek sahip RLS, katalog ya da serbest ad, doz + birim birlikte,
-- bileşen biçimi, sıklık, başkasının takviyesine işaret konamaz, işaretin yalnız durumu (aldım / almadım)
-- güncellenir, silme zinciri.
-- Çalıştırma: npm run test:db. Veriler sentetik, geri alınır.
begin;
create extension if not exists pgtap with schema extensions;

select plan(39);

insert into auth.users (id, email) values
  ('11111111-1111-4111-8111-111111111111', 'a@test.local'),
  ('22222222-2222-4222-8222-222222222222', 'b@test.local');

set local role authenticated;
set local request.jwt.claims to '{"sub": "11111111-1111-4111-8111-111111111111", "role": "authenticated"}';

-- Liste
select lives_ok(
  $$ insert into public.supplements (id, catalog_id, dose, dose_unit)
     values ('aaaaaaaa-0000-4000-8000-000000000001', 'kreatin', 5, 'g') $$,
  'A katalogdan takviye ekler'
);
select lives_ok(
  $$ insert into public.supplements (id, custom_name, frequency)
     values ('aaaaaaaa-0000-4000-8000-000000000002', 'Marka X karışımı', 'as_needed') $$,
  'A serbest adla, dozsuz takviye ekler'
);
select lives_ok(
  $$ insert into public.supplements (id, catalog_id, form, dose, dose_unit, frequency, components)
     values ('aaaaaaaa-0000-4000-8000-000000000003', 'multivitamin', 'tablet', 1, 'g', 'training_day',
             '[{"item": "d-vitamini", "dose": 25, "unit": "ug"}, {"item": "cinko", "dose": 10, "unit": "mg"}]') $$,
  'A birleşik ürünü bileşen dozlarıyla ekler'
);
select throws_ok(
  $$ insert into public.supplements (catalog_id, custom_name) values ('kreatin', 'Kreatin') $$,
  '23514', null,
  'katalog ve serbest ad birlikte olmaz'
);
select throws_ok(
  $$ insert into public.supplements (frequency) values ('daily') $$,
  '23514', null,
  'ne katalog ne serbest ad olmaz'
);
select throws_ok(
  $$ insert into public.supplements (catalog_id, dose) values ('kreatin', 5) $$,
  '23514', null,
  'birimsiz doz olmaz'
);
select throws_ok(
  $$ insert into public.supplements (catalog_id, dose_unit) values ('kreatin', 'g') $$,
  '23514', null,
  'dozsuz birim olmaz'
);
select throws_ok(
  $$ insert into public.supplements (catalog_id, dose, dose_unit) values ('kreatin', 5, 'kasik') $$,
  '23514', null,
  'bilinmeyen birim reddedilir'
);
select throws_ok(
  $$ insert into public.supplements (catalog_id, dose, dose_unit) values ('kreatin', 0, 'g') $$,
  '23514', null,
  'sıfır doz reddedilir'
);
select throws_ok(
  $$ insert into public.supplements (catalog_id, frequency) values ('kreatin', 'weekly') $$,
  '23514', null,
  'bilinmeyen sıklık reddedilir'
);
select throws_ok(
  $$ insert into public.supplements (catalog_id) values ('Kreatin Monohidrat') $$,
  '23514', null,
  'katalog kimliği biçimi denetlenir'
);
select throws_ok(
  $$ insert into public.supplements (custom_name) values ('  boşluklu ') $$,
  '23514', null,
  'serbest ad baştaki / sondaki boşlukla kaydedilmez'
);
select throws_ok(
  $$ insert into public.supplements (catalog_id, components) values ('multivitamin', '[{"item": "cinko", "dose": 10}]') $$,
  '23514', null,
  'birimsiz bileşen reddedilir (eksik alan süzgeçten kaçmaz)'
);
select throws_ok(
  $$ insert into public.supplements (catalog_id, components)
     values ('multivitamin', '[{"item": "cinko", "dose": 10, "unit": "mg", "not": "x"}]') $$,
  '23514', null,
  'bileşende fazladan alan reddedilir'
);
select throws_ok(
  $$ insert into public.supplements (catalog_id, components) values ('multivitamin', '[]') $$,
  '23514', null,
  'boş bileşen listesi reddedilir (bileşen yoksa alan boş kalır)'
);
select throws_ok(
  $$ insert into public.supplements (user_id, catalog_id)
     values ('22222222-2222-4222-8222-222222222222', 'kreatin') $$,
  '42501', null,
  'A, B adına takviye ekleyemez'
);

-- Günlük işaret
select lives_ok(
  $$ insert into public.supplement_intakes (supplement_id, local_date)
     values ('aaaaaaaa-0000-4000-8000-000000000001', '2026-01-05'),
            ('aaaaaaaa-0000-4000-8000-000000000003', '2026-01-05') $$,
  'A takviyelerini işaretler'
);
select throws_ok(
  $$ insert into public.supplement_intakes (supplement_id, local_date)
     values ('aaaaaaaa-0000-4000-8000-000000000001', '2026-01-05') $$,
  '23505', null,
  'aynı takviye aynı gün ikinci kez işaretlenemez'
);
select throws_ok(
  $$ update public.supplement_intakes set local_date = '2026-01-06' $$,
  '42501', null,
  'işaretin günü güncellenemez (yalnız durum)'
);
select is(
  (select status from public.supplement_intakes where supplement_id = 'aaaaaaaa-0000-4000-8000-000000000001'),
  'taken',
  'durum verilmezse alındı (eski uygulama sürümü)'
);
select lives_ok(
  $$ update public.supplement_intakes set status = 'skipped'
     where supplement_id = 'aaaaaaaa-0000-4000-8000-000000000003' and local_date = '2026-01-05' $$,
  'A kararını almadım olarak değiştirir'
);
select is(
  (select status from public.supplement_intakes where supplement_id = 'aaaaaaaa-0000-4000-8000-000000000003'),
  'skipped',
  'almadım kaydedildi'
);
select throws_ok(
  $$ update public.supplement_intakes set status = 'belki' $$,
  '23514', null,
  'durum yalnız taken ya da skipped'
);

-- B'nin takviyesi; A ona işaret koyamaz.
set local request.jwt.claims to '{"sub": "22222222-2222-4222-8222-222222222222", "role": "authenticated"}';
insert into public.supplements (id, catalog_id) values ('bbbbbbbb-0000-4000-8000-000000000001', 'kafein');
select is((select count(*) from public.supplements)::int, 1, 'B, A''nın takviyelerini görmez');
select is((select count(*) from public.supplement_intakes)::int, 0, 'B, A''nın işaretlerini görmez');
update public.supplement_intakes set status = 'taken';

set local request.jwt.claims to '{"sub": "11111111-1111-4111-8111-111111111111", "role": "authenticated"}';
select throws_ok(
  $$ insert into public.supplement_intakes (supplement_id, local_date)
     values ('bbbbbbbb-0000-4000-8000-000000000001', '2026-01-05') $$,
  '42501', null,
  'A, B''nin takviyesine işaret koyamaz'
);
select is(
  (select status from public.supplement_intakes where supplement_id = 'aaaaaaaa-0000-4000-8000-000000000003'),
  'skipped',
  'B, A''nın kararını değiştiremez'
);

-- Takviye silinince işaretleri de silinir; arşivlenince kalır.
update public.supplements set archived_at = now() where id = 'aaaaaaaa-0000-4000-8000-000000000003';
delete from public.supplements where id = 'aaaaaaaa-0000-4000-8000-000000000001';
select is(
  (select array_agg(supplement_id::text) from public.supplement_intakes),
  array['aaaaaaaa-0000-4000-8000-000000000003'],
  'silinen takviyenin işareti silinir, arşivlenenin işareti kalır'
);


-- Birden çok formlu ürün (2026-12-07): form başına miktar, dose toplam, form boş.
select lives_ok(
  $$ insert into public.supplements (catalog_id, dose, dose_unit, form_doses)
     values ('magnezyum', 300, 'mg', '[{"form": "sitrat", "dose": 200}, {"form": "glisinat / bisglisinat", "dose": 100}]') $$,
  'A magnezyumu iki formla ekler (toplam 300 mg)'
);
select throws_ok(
  $$ insert into public.supplements (catalog_id, dose, dose_unit, form_doses)
     values ('magnezyum', 250, 'mg', '[{"form": "sitrat", "dose": 200}, {"form": "malat", "dose": 100}]') $$,
  '23514', null,
  'toplam form miktarlarına eşit olmalı'
);
select throws_ok(
  $$ insert into public.supplements (catalog_id, form, dose, dose_unit, form_doses)
     values ('magnezyum', 'sitrat', 300, 'mg', '[{"form": "sitrat", "dose": 200}, {"form": "malat", "dose": 100}]') $$,
  '23514', null,
  'form miktarları varken tek form yazılmaz'
);
select throws_ok(
  $$ insert into public.supplements (catalog_id, dose, dose_unit, form_doses)
     values ('magnezyum', 200, 'mg', '[{"form": "sitrat", "dose": 200}]') $$,
  '23514', null,
  'tek form form_doses ile değil form sütunuyla yazılır'
);
select throws_ok(
  $$ insert into public.supplements (catalog_id, dose, dose_unit, form_doses)
     values ('magnezyum', 300, 'mg', '[{"form": "sitrat", "dose": 200, "x": 1}, {"form": "malat", "dose": 100}]') $$,
  '23514', null,
  'form miktarında bilinmeyen alan reddedilir'
);
-- Günde kaç tablet (2026-12-11): doz günlük toplam, adet yalnız gösterim için; 0,5 adım, en çok 20, miktarsız olmaz.
select lives_ok(
  $$ insert into public.supplements (catalog_id, dose, dose_unit, servings_per_day)
     values ('magnezyum', 300, 'mg', 2) $$,
  'günlük toplam ve günde 2 tablet yazılır'
);
select lives_ok(
  $$ insert into public.supplements (catalog_id, components, servings_per_day)
     values ('b-kompleks', '[{"item": "b12-vitamini", "dose": 10, "unit": "ug"}]', 1.5) $$,
  'yalnız bileşenli üründe yarım tabletli adet yazılır'
);
select throws_ok(
  $$ insert into public.supplements (catalog_id, dose, dose_unit, servings_per_day)
     values ('magnezyum', 300, 'mg', 1.3) $$,
  '23514', null,
  'adet 0,5 adımlı olmalı'
);
select throws_ok(
  $$ insert into public.supplements (catalog_id, dose, dose_unit, servings_per_day)
     values ('magnezyum', 300, 'mg', 21) $$,
  '23514', null,
  'adet en çok 20'
);
select throws_ok(
  $$ insert into public.supplements (custom_name, servings_per_day) values ('Marka Y', 2) $$,
  '23514', null,
  'dozsuz ve bileşensiz takviyede adet olmaz'
);
reset role;
set local role anon;
select throws_ok($$ select * from public.supplements $$, '42501', null, 'anon supplements tablosunu okuyamaz');

select * from finish();
rollback;
