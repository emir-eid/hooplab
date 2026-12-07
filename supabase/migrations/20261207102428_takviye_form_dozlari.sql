-- Birden çok formlu ürün (karar 0062 eki, 2026-12-07): magnezyum sitrat + glisinat gibi. Kullanıcı formları birlikte
-- seçer, her formun element miktarını girer; kıyas toplamla yapılır (üst sınır toplam element içindir).
--   * form_doses: [{"form": "<katalogdaki form adı>", "dose": n}]; 2-8 form, birim dose_unit.
--   * form_doses varken dose toplamdır ve form boştur (tek form form sütununda kalır).

create function private.valid_supplement_form_doses(form_doses jsonb)
returns boolean
language sql
immutable
set search_path = ''
as $$
  select jsonb_typeof(form_doses) = 'array'
    and jsonb_array_length(form_doses) between 2 and 8
    and not exists (
      select 1
      from jsonb_array_elements(form_doses) as e(f)
      -- Eksik alan NULL üretir; coalesce olmadan satır süzgeçten kaçar (LESSONS "Supabase").
      where not coalesce(
        jsonb_typeof(e.f -> 'form') = 'string'
        and (e.f ->> 'form') = btrim(e.f ->> 'form')
        and length(e.f ->> 'form') between 1 and 40
        and jsonb_typeof(e.f -> 'dose') = 'number'
        and (e.f ->> 'dose')::numeric > 0
        and (e.f ->> 'dose')::numeric <= 100000
        and (select count(*) from jsonb_object_keys(e.f)) = 2,
        false
      )
    )
$$;

comment on function private.valid_supplement_form_doses(jsonb) is
  'supplements.form_doses biçim denetimi: [{"form": "sitrat", "dose": n}], 2-8 form (karar 0062 eki).';

-- Form miktarlarının toplamı (numeric, yuvarlama yok). Biçim geçersizse NULL döner; biçimi öbür CHECK reddeder.
create function private.supplement_form_doses_sum(form_doses jsonb)
returns numeric
language sql
immutable
set search_path = ''
as $$
  select sum((e.f ->> 'dose')::numeric)
  from jsonb_array_elements(form_doses) as e(f)
  where jsonb_typeof(e.f -> 'dose') = 'number'
$$;

alter table public.supplements
  add column form_doses jsonb check (private.valid_supplement_form_doses(form_doses)),
  -- form_doses varken dose tam olarak form miktarlarının toplamı ve form boş: kıyas toplamla yapılır.
  add constraint supplements_form_doses_total check (
    form_doses is null
    or (form is null and dose is not null and dose = private.supplement_form_doses_sum(form_doses))
  );

comment on column public.supplements.form_doses is
  'Birden çok formlu üründe form başına element miktarı (birim dose_unit); dose bunların toplamı, form boş.';
