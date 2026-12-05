-- Takviye listesi yorumu (karar 0062 Aşama F, "Listemi yorumla"). Yorumu `coach-supplements` Edge Function yazar
-- (service_role); kullanıcı yalnız kendi yorumlarını okur. Tek sahip deseni karar 0015'teki gibi.
--
--   * coach_supplement_reviews: bir istek = bir satır. Günlük sınırı (3) fonksiyon satır sayarak uygular.
--     - status: answered (denetimden geçen cümleler), no_source (katalog kalemi yok ya da kaynağa alıntı yok),
--       rejected (kaynaklı cümleler denetimden düştü), failed (hata kodu).
--     - snapshot: isteğe giden liste (adlar, dozlar, motorun kıyası, son 14 günde işaretlenen gün sayısı; günlük
--       sağlık değeri yok). Şema _shared/coach/contract.ts ReviewItem.
--     - content, audit: modelin yanıt blokları ve denetçinin sonucu (tanı için). no_source'ta model çağrılmamış olabilir.
--     - answer: uygulamaya dönen ve gösterilen yanıt (contract.ts StoredSupplementReview).
--     - model, fallback, usage: yanıtı veren model, sunucu taraflı yedek, token kullanımı (maliyet ölçümü, COSTS).

create table public.coach_supplement_reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  local_date date not null,
  status text not null check (status in ('answered', 'no_source', 'rejected', 'failed')),
  snapshot jsonb not null check (jsonb_typeof(snapshot) = 'object' and jsonb_typeof(snapshot->'items') = 'array'),
  content jsonb check (content is null or jsonb_typeof(content) = 'array'),
  audit jsonb check (audit is null or jsonb_typeof(audit) = 'object'),
  answer jsonb not null check (jsonb_typeof(answer) = 'object' and answer->>'status' = status),
  error text check (error is null or length(error) between 1 and 200),
  model text check (model is null or length(model) between 1 and 100),
  fallback boolean not null default false,
  usage jsonb check (usage is null or jsonb_typeof(usage) = 'object'),
  created_at timestamptz not null default now(),
  -- Yanıtlanan ve reddedilen yorumda model yanıtı ve denetim var; başarısızda hata kodu; kaynaksızda model olmayabilir.
  constraint coach_supplement_reviews_status_fields check (
    case status
      when 'failed' then error is not null and content is null
      when 'no_source' then error is null
      else content is not null and audit is not null and model is not null and error is null
    end
  )
);

comment on table public.coach_supplement_reviews is
  'Takviye listesi yorumu (karar 0062 Aşama F). Yazan yalnız coach-supplements Edge Function (service_role); sahibi okur.';

create index coach_supplement_reviews_user_date_idx on public.coach_supplement_reviews (user_id, local_date, created_at desc);

alter table public.coach_supplement_reviews enable row level security;

revoke all on table public.coach_supplement_reviews from anon, authenticated;

-- Sahibi okur (son yorum). Yorumu uygulama yazamaz: kaynak seçimi, alıntı ve sayı denetimi sunucuda.
grant select on table public.coach_supplement_reviews to authenticated;

create policy "sahibi okur" on public.coach_supplement_reviews
  for select to authenticated
  using ((select auth.uid()) = user_id);

-- Edge Function service_role ile yazar (RLS'i atlar). Silme yok: kayıt maliyet ve denetim geçmişidir;
-- hesap silinince cascade ile gider.
grant select, insert on table public.coach_supplement_reviews to service_role;
