-- Koç çağrılarında atomik sınır (güvenlik denetimi, 2026-12-25). Önceki desen "satır say, modeli çağır, sonucu yaz"
-- idi: aynı anda gelen istekler hepsi sınırı geçiyordu; gün de istemcinin tarihinden (±1 gün) alındığı için günlük
-- sınır fiilen üç katına çıkabiliyordu. Artık Edge Function modeli çağırmadan önce burada bir hak ayırır.
--
--   * coach_call_claims: ayrılan bir hak = bir satır. İçerik yok (soru, sayı, yanıt tutulmaz).
--   * claim_coach_call: kullanıcı ve tür başına kilit alır, penceredeki satırları sayar, sınırın altındaysa ekler.
--     Pencere sunucunun saatiyle (p_window) ya da sabit bir anahtarla (p_scope: haftalık yorumun haftası).

create table public.coach_call_claims (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  kind text not null check (kind = any (array['ask', 'daily', 'weekly', 'supplement_review'])),
  scope date,
  claimed_at timestamptz not null default now()
);

comment on table public.coach_call_claims is
  'Koç çağrısı sınırı için ayrılan haklar. Yalnız Edge Functions (service_role); politika yok.';

create index coach_call_claims_user_kind_idx on public.coach_call_claims (user_id, kind, claimed_at desc);

alter table public.coach_call_claims enable row level security;

revoke all on table public.coach_call_claims from anon, authenticated, service_role;

-- Güncelleme ve silme yok: hak geri alınmaz; hesap silinince cascade ile gider.
grant select, insert on table public.coach_call_claims to service_role;

-- security invoker: yalnız service_role çağırır, tablo yetkisi ona yeter.
create function public.claim_coach_call(
  p_user_id uuid,
  p_kind text,
  p_limit integer,
  p_window_hours integer default null,
  p_scope date default null
) returns boolean
language plpgsql
volatile
security invoker
set search_path = ''
as $$
begin
  -- İşlem sonuna kadar sürer; aynı kullanıcının aynı türdeki istekleri sıraya girer. Kilitten sonraki sayım
  -- (read committed) öncekinin eklediği satırı görür.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_user_id::text || ':' || p_kind, 0));
  if (
    select count(*)
    from public.coach_call_claims c
    where c.user_id = p_user_id
      and c.kind = p_kind
      and (p_window_hours is null or c.claimed_at > now() - pg_catalog.make_interval(hours => p_window_hours))
      and (p_scope is null or c.scope = p_scope)
  ) >= p_limit then
    return false;
  end if;
  insert into public.coach_call_claims (user_id, kind, scope) values (p_user_id, p_kind, p_scope);
  return true;
end;
$$;

revoke execute on function public.claim_coach_call(uuid, text, integer, integer, date) from public, anon, authenticated;
grant execute on function public.claim_coach_call(uuid, text, integer, integer, date) to service_role;

-- Geçiş: bugüne kadarki denemeler sayılmaya devam etsin (yayın anında sınır sıfırlanmasın).
insert into public.coach_call_claims (user_id, kind, scope, claimed_at)
select user_id, 'ask', null::date, created_at from public.coach_messages where created_at > now() - interval '24 hours'
union all
select user_id, 'daily', null, created_at from public.coach_summaries where created_at > now() - interval '24 hours'
union all
select user_id, 'supplement_review', null, created_at from public.coach_supplement_reviews where created_at > now() - interval '24 hours'
union all
select user_id, 'weekly', week_start, created_at from public.coach_weekly_summaries;
