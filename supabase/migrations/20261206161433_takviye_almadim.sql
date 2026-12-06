-- Takviye işaretinde "almadım" (karar 0062 eki, 2026-12-06): Bugün kartı kaydırmalı desteye dönüyor; sağ aldım,
-- sol almadım, yukarı / aşağı sonra sor (kayıt yok, yalnız uygulama oturumunda). "Almadım" kaydedilir ki o gün
-- yeniden sorulmasın ve "Listemi yorumla" alınan ve alınmayan günleri ayrı sayabilsin.
--   * status: taken (alındı) | skipped (alınmadı). Varsayılan taken: eski uygulama sürümü yalnız alındı yazar.
--   * Karar değişince yalnız status güncellenir (sütun düzeyinde yetki); gün ve takviye yine güncellenemez.
--     Kararı geri almak satırı siler.

alter table public.supplement_intakes
  add column status text not null default 'taken' check (status in ('taken', 'skipped'));

comment on table public.supplement_intakes is
  'Takviyenin o gün alınıp alınmadığı (karar 0062): status taken ya da skipped. Satır yoksa o gün karar verilmemiş; hedef ve seri yok.';
comment on column public.supplement_intakes.status is
  'taken: alındı; skipped: alınmadı ("almadım"). Kararı değiştirmek yalnız bu sütunu günceller.';

grant update (status) on table public.supplement_intakes to authenticated;

create policy "sahibi kararını değiştirir" on public.supplement_intakes
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);
