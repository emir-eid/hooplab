# 2026-12-11 01:56 — STATE sadeleştirme ve takviye sorusu maliyet kontrolü

- **Faz:** 4 (son rötuşlar sonrası bakım)
- **Durum:** açık (/rep)
- **Model / efor:** Opus 5.5
- **Commit'ler:** Blok 1 commit'i

## Blok 1 — STATE sadeleştirme ve takviye sorusu maliyet kontrolü (01:56)

### Amaç
/ac'deki iki alternatif: 2026-12-07 denetiminin önerisiyle STATE özet bloğunu küçültmek (her oturum açılışında bağlama yükleniyor) ve takviye kapsamlı tabanla ilk gerçek takviye sorusunun maliyetini ölçmek (STATE Sıradaki işler 2).

### Yapılanlar
- **STATE sadeleştirme:** "Son değişiklikler" paragrafındaki 21 eski kayıt (2026-11-17 → 2026-12-07) ve AI koç riskinin ölçüm geçmişi [archive/STATE-2026-12-11.md](../archive/STATE-2026-12-11.md) dosyasına olduğu gibi taşındı (göreli bağlantılar arşiv klasörüne göre düzeltildi, hepsinin hedefi var). [STATE.md](../STATE.md)'de son kayıt ve arşiv bağlantısı kaldı; AI koç maddesi güncel sayılarla kısaltıldı. SessionStart hook çıktısı ~26,7 KB → ~16,3 KB.
- **Takviye sorusu maliyeti:** `npm run coach:usage -- --ay 2026-12` ve `coach_messages` üzerinde salt okunur sayı sorgusu (`--remote --read-only`; yalnız sayı, durum, sınıf sütunları, soru metni okunmadı). Aralık 1-11 toplam 0,871 $ (30 günlük karşılık 2,38 $). Takviye sınıfında tek soru var, 2026-12-03'te, yani takviye kapsamlı taban (2026-12-05) ve derin tarama (2026-12-06) yayınlanmadan önce: genel tabanla yanıtlandı (önbelleğe yazma 115.101 token, `no_source`, ~0,29 $). Yeni tabanla (~0,8 $ tahmin) gerçek soru henüz yok; ölçüm ilk soruya kaldı. Toplam soru 5, haftalık yorum 1 (buluttan sayıldı). "Listemi yorumla" tek çağrı 0,123 $ (2026-12-06 ölçümü), denetçi sorun kodu `advice_without_source` 4.
- Gizlilik bekçisi `--all` temiz (1144 dosya).

### Kararlar
- yok (arşive taşıma `/kapat` adım 8'in mevcut kuralı; satır sınırı aşılmadan bağlam yükü için uygulandı).

### Sorunlar ve hatalar
- İlk sayı sorgusu `coach_messages.role` sütunu olmadığı için 400 verdi; tablo her satırda tek yanıt tutuyor, filtre kaldırıldı.

### Öğrenilenler
- yok

## Açık kalanlar
- Takviye kapsamlı tabanla ilk gerçek soruda maliyet ölçümü (kullanıcı soru sorunca).
- "Listemi yorumla" yanıtındaki 4 `advice_without_source` işaretinin gösterilen yanıtı etkileyip etkilemediğine bakılmadı.
- Supabase CLI 3.6.0 çıktı (kurulu 3.5.0); kullanıcı yükseltme istedi.
- Önceki oturumdan: cihazda deneme ve "günde kaç tablet" kararı, sonraki TestFlight derlemesi (`expo-haptics`), davetlinin daveti kabul etmesi.

## Sıradaki adım
- Supabase CLI 3.5.0 → 3.6.0 (kullanıcı isteği); ardından STATE'teki sıra.
