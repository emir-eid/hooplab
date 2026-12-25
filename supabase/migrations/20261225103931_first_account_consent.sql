-- Projede açılan ilk hesap sahibidir (kullanıcı kararı, 2026-12-25). Kendi Supabase'iyle sıfırdan kuran kişiye
-- davetli rıza ekranı çıkıyordu: 20261116225532 yalnız o an var olan hesapları rızalı saymıştı, sonradan açılan her
-- profil boş başlıyordu. Artık profiles boşken açılan satır rızalı başlar; sonrakiler (davetliler) eskisi gibi boş.
-- Var olan satırlara dokunulmaz.

create or replace function private.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  first_account boolean;
begin
  -- Aynı anda açılan iki hesap da "ilk" sayılmasın: kilit işlem bitene kadar sürer, ikinci kayıt birincinin satırını
  -- kilitten sonraki sorguda görür.
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended('private.create_profile_for_new_user', 0));
  first_account := not exists (select 1 from public.profiles);
  insert into public.profiles (user_id, consented_at, consent_version)
  values (
    new.id,
    case when first_account then now() end,
    case when first_account then 'sahip' end
  )
  on conflict (user_id) do nothing;
  return new;
end;
$$;

revoke all on function private.create_profile_for_new_user() from public, anon, authenticated;
