-- "İlk girişte şifre değiştir" bayrağı app_metadata'da; yalnız şifre özeti değişince kalkar (migration
-- 20261225103429). Çalıştırma: npm run test:db. Veriler sentetik, geri alınır.
begin;
create extension if not exists pgtap with schema extensions;

select plan(5);

insert into auth.users (id, email, encrypted_password, raw_app_meta_data, raw_user_meta_data) values
  ('33333333-3333-4333-8333-333333333333', 'c@test.local', 'ozet-1', '{"provider": "email", "must_change_password": true}', '{}');

update auth.users set raw_user_meta_data = '{"must_change_password": false}', encrypted_password = 'ozet-1'
where id = '33333333-3333-4333-8333-333333333333';
select is(
  (select raw_app_meta_data->>'must_change_password' from auth.users where id = '33333333-3333-4333-8333-333333333333'),
  'true',
  'şifre değişmeden bayrak kalır'
);

update auth.users set encrypted_password = 'ozet-2' where id = '33333333-3333-4333-8333-333333333333';
select ok(
  (select not raw_app_meta_data ? 'must_change_password' from auth.users where id = '33333333-3333-4333-8333-333333333333'),
  'şifre değişince bayrak kalkar'
);
select is(
  (select raw_app_meta_data->>'provider' from auth.users where id = '33333333-3333-4333-8333-333333333333'),
  'email',
  'öbür meta veri korunur'
);

-- Yönetici sonradan bayrağı yeniden açar (Auth şifreden ayrı bir güncellemeyle yazar).
update auth.users set raw_app_meta_data = raw_app_meta_data || '{"must_change_password": true}'
where id = '33333333-3333-4333-8333-333333333333';
select is(
  (select raw_app_meta_data->>'must_change_password' from auth.users where id = '33333333-3333-4333-8333-333333333333'),
  'true',
  'bayrak yeniden açılabilir'
);

select ok(
  not has_function_privilege('authenticated', 'public.clear_must_change_password()', 'execute'),
  'tetikleyici işlevi uygulama rolüne kapalı'
);

select * from finish();
rollback;
