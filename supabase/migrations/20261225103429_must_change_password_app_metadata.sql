-- "İlk girişte şifre değiştir" bayrağı (karar 0061 sıra 6) kullanıcının yazamadığı yere taşınır (güvenlik denetimi,
-- 2026-12-25). Eski yer user_metadata idi: kullanıcı auth.updateUser({ data }) ile kendisi silebiliyordu.
--
--   * Yeni yer: auth.users.raw_app_meta_data->'must_change_password' (yalnız yönetici anahtarı yazar).
--   * Temizleme yalnız bu tetikleyicide: şifre özeti gerçekten değişince bayrak düşer. Kullanıcının bayrağı ayrıca
--     silecek bir yolu yok; Auth aynı şifreyi "yeni şifre" olarak kabul etmez.
--   * Yönetici şifre koyup bayrağı yeniden açarken (tools/admin/invite-user.mjs --set-password) Auth şifreyi ve
--     app_metadata'yı ayrı güncellemelerle, bu sırayla yazar; bayrak açık kalır.

create function public.clear_must_change_password()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.encrypted_password is distinct from old.encrypted_password then
    new.raw_app_meta_data := coalesce(new.raw_app_meta_data, '{}'::jsonb) - 'must_change_password';
  end if;
  return new;
end;
$$;

revoke execute on function public.clear_must_change_password() from public, anon, authenticated;

create trigger on_auth_user_password_changed
  before update of encrypted_password on auth.users
  for each row execute function public.clear_must_change_password();

-- Geçiş: henüz kendi şifresini koymamış hesapların bayrağı yeni yere; eski anahtar herkesten kaldırılır.
update auth.users
set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"must_change_password": true}'::jsonb
where raw_user_meta_data->'must_change_password' = 'true'::jsonb;

update auth.users
set raw_user_meta_data = raw_user_meta_data - 'must_change_password'
where raw_user_meta_data ? 'must_change_password';
