-- Takviye listesi ve günlük işaret (karar 0062, Aşama C; research/rules/takviye-katalog.json). Tek sahip deseni
-- karar 0015'teki gibi. Doz kıyası ve yorum saklanmaz: packages/engine her gösterimde katalogla hesaplar.
-- CHECK'ler veri girişi doğrulamasıdır, bilimsel eşik değildir.
--
--   * supplements: kullanıcının takviye listesi. Satır ya katalogdan bir kalem (catalog_id) ya da serbest ad
--     (custom_name); ikisinden biri. Form, doz ve birim isteğe bağlı (doz ve birim birlikte). Minerallerde doz
--     etiketteki element miktarıdır. Birleşik üründe bileşen dozları isteğe bağlı (components). Listeden çıkarılan
--     takviye arşivlenir (archived_at); geçmiş işaretler kalır. Katalog kimliği veritabanında denetlenmez (katalog
--     uygulamada); bilinmeyen kimlik motorda "kıyas yok" olur.
--   * supplement_intakes: günlük "alındı" işareti. Satır varsa o gün alındı; işaret kaldırılınca satır silinir
--     (maç günü işaretindeki gibi, karar 0036). Güncelleme yok.

create function private.valid_supplement_components(components jsonb)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select jsonb_typeof(components) = 'array'
    and jsonb_array_length(components) between 1 and 12
    and not exists (
      select 1
      from jsonb_array_elements(components) as e(c)
      -- Eksik alan NULL üretir; coalesce olmadan satır süzgeçten kaçar (LESSONS "Supabase").
      where not coalesce(
        jsonb_typeof(e.c -> 'item') = 'string'
        and (e.c ->> 'item') ~ '^[a-z0-9]+(-[a-z0-9]+)*$'
        and length(e.c ->> 'item') <= 40
        and jsonb_typeof(e.c -> 'dose') = 'number'
        and (e.c ->> 'dose')::numeric > 0
        and (e.c ->> 'dose')::numeric <= 100000
        and jsonb_typeof(e.c -> 'unit') = 'string'
        and (e.c ->> 'unit') = any (array['g', 'mg', 'ug', 'iu', 'ml', 'mmol'])
        and (select count(*) from jsonb_object_keys(e.c)) = 3,
        false
      )
    )
$$;

comment on function private.valid_supplement_components(jsonb) is
  'supplements.components biçim denetimi: [{"item": "<katalog kimliği>", "dose": n, "unit": "mg"}] (karar 0062).';

create table public.supplements (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  catalog_id text check (catalog_id ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and length(catalog_id) <= 40),
  custom_name text check (custom_name = btrim(custom_name) and length(custom_name) between 1 and 60),
  form text check (form = btrim(form) and length(form) between 1 and 40),
  dose numeric check (dose > 0 and dose <= 100000),
  dose_unit text check (dose_unit = any (array['g', 'mg', 'ug', 'iu', 'ml', 'mmol'])),
  components jsonb check (private.valid_supplement_components(components)),
  frequency text not null default 'daily'
    check (frequency = any (array['daily', 'training_day', 'match_day', 'as_needed'])),
  archived_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- Katalogdan ya da serbest ad; ikisi birden ya da hiçbiri değil.
  constraint supplements_catalog_or_custom check (num_nonnulls(catalog_id, custom_name) = 1),
  -- Doz birimsiz, birim dozsuz olmaz.
  constraint supplements_dose_has_unit check ((dose is null) = (dose_unit is null))
);

comment on table public.supplements is
  'Kullanıcının takviye listesi (karar 0062): katalog kalemi ya da serbest ad, form, doz, sıklık. Kıyas packages/engine''de, saklanmaz.';

-- Liste sorgusu ve RLS süzgeci için.
create index supplements_user_idx on public.supplements (user_id);

create trigger supplements_set_updated_at
  before update on public.supplements
  for each row execute function private.set_updated_at();

alter table public.supplements enable row level security;

revoke all on table public.supplements from anon;
grant select, insert, update, delete on table public.supplements to authenticated;

create policy "sahibi okur" on public.supplements
  for select to authenticated
  using ((select auth.uid()) = user_id);

create policy "sahibi ekler" on public.supplements
  for insert to authenticated
  with check ((select auth.uid()) = user_id);

create policy "sahibi günceller" on public.supplements
  for update to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "sahibi siler" on public.supplements
  for delete to authenticated
  using ((select auth.uid()) = user_id);

create table public.supplement_intakes (
  supplement_id uuid not null references public.supplements (id) on delete cascade,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  local_date date not null,
  created_at timestamptz not null default now(),
  primary key (supplement_id, local_date)
);

comment on table public.supplement_intakes is
  'Takviyenin alındığı günler (karar 0062). Satır yoksa o gün işaretlenmemiş; hedef ve seri yok.';

-- Günlük sorgu (user_id, local_date) ve RLS süzgeci için.
create index supplement_intakes_user_date_idx on public.supplement_intakes (user_id, local_date);

alter table public.supplement_intakes enable row level security;

revoke all on table public.supplement_intakes from anon;
grant select, insert, delete on table public.supplement_intakes to authenticated;

create policy "sahibi okur" on public.supplement_intakes
  for select to authenticated
  using ((select auth.uid()) = user_id);

-- Yabancı anahtar RLS'yi aşar: başkasının takviye kimliğine işaret konmasın diye takviyenin sahibi de denetlenir.
create policy "sahibi kendi takviyesine ekler" on public.supplement_intakes
  for insert to authenticated
  with check (
    (select auth.uid()) = user_id
    and exists (
      select 1 from public.supplements s
      where s.id = supplement_id and s.user_id = (select auth.uid())
    )
  );

create policy "sahibi siler" on public.supplement_intakes
  for delete to authenticated
  using ((select auth.uid()) = user_id);
