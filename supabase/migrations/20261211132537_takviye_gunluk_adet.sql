-- Günde kaç tablet (karar 0062 eki, 2026-12-11): etikette miktar tablet / kapsül / ölçek başına yazar. Kullanıcı
-- adedi girerse formda tek tabletin miktarını yazar, günlük toplamı uygulama hesaplar.
--   * dose, form_doses ve components yine GÜNLÜK toplamdır (kıyas, koç ve kısıtlar değişmez).
--   * servings_per_day yalnız gösterim ve düzenleme içindir (tablet başı miktar = günlük / adet).
-- Sınır veri girişi sınırıdır, bilimsel eşik değil: 0,5'lik adımlarla (yarım tablet) en çok 20.

alter table public.supplements
  add column servings_per_day numeric check (
    servings_per_day > 0
    and servings_per_day <= 20
    and servings_per_day * 2 = trunc(servings_per_day * 2)
  ),
  -- Adet ancak bir miktarla anlamlı: dozsuz ve bileşensiz takviyede adet yazılmaz.
  add constraint supplements_servings_has_amount check (
    servings_per_day is null or dose is not null or components is not null
  );

comment on column public.supplements.servings_per_day is
  'Günde kaç tablet / kapsül / ölçek (0,5 adım, en çok 20). dose, form_doses ve components günlük toplamdır; bu sütun yalnız gösterim ve düzenleme içindir.';
