-- Projede açılan ilk hesap sahibidir: rıza dolu başlar; sonraki hesaplar (davetliler) boş (migration
-- 20261225103931). Çalıştırma: npm run test:db. Veriler sentetik, geri alınır.
begin;
create extension if not exists pgtap with schema extensions;

select plan(3);

-- Sıfır kurulum: hiç profil yok (yerel tohum satırları bu işlem içinde silinir).
delete from public.profiles;

insert into auth.users (id, email) values ('44444444-4444-4444-8444-444444444444', 'ilk@test.local');
select ok(
  (select consented_at is not null and consent_version = 'sahip' from public.profiles where user_id = '44444444-4444-4444-8444-444444444444'),
  'ilk hesap rızalı açılır'
);

insert into auth.users (id, email) values ('55555555-5555-4555-8555-555555555555', 'davetli@test.local');
select ok(
  (select consented_at is null and consent_version is null from public.profiles where user_id = '55555555-5555-4555-8555-555555555555'),
  'ikinci hesap rızasız açılır'
);
select ok(
  (select consented_at is not null from public.profiles where user_id = '44444444-4444-4444-8444-444444444444'),
  'ilk hesabın rızası değişmez'
);

select * from finish();
rollback;
