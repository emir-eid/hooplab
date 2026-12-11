# 2026-12-11 01:56 — STATE sadeleştirme ve takviye sorusu maliyet kontrolü

- **Faz:** 4 (son rötuşlar sonrası bakım)
- **Durum:** açık (/rep)
- **Model / efor:** Opus 5.5
- **Commit'ler:** `e0dcb69` (Blok 1), `5dda0bf` (Blok 2), Blok 3 commit'i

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

## Blok 2 — Supabase CLI 3.6.0 (02:09)

### Amaç
Kullanıcı isteği: Supabase CLI 3.5.0 → 3.6.0 (2026-12-10'da çıktı).

### Yapılanlar
- `npm install -D -E supabase@3.6.0`: yalnız `package.json` ve kilit. Kilitteki değişenlerin hepsi CLI zincirinde ve geliştirme bağımlılığı (`@supabase/cli-*`, `jose`, `eciesjs`, `@noble/hashes`, `@ecies/ciphers`); `@expo/require-utils` 58.0.4'te kaldı (LESSONS).
- Sürüm notları (`gh release view v3.6.0`): kırıcı CLI değişikliği yok; deneysel özellikler `[experimental.<özellik>] enabled` tablosundan okunur (`stack`, `compute`); bizde yalnız `[experimental.pgdelta]`, zaten bu biçimde. `config validate` geçerli.
- Yerel yığın `npx supabase stop` + `npm run db:start` ile yeniden başlatıldı.
- Doğrulama: pgTAP 343/343, bulut `setup:check` 16/16, yerel (`--local`) 10/10, `migration list --remote` 27 eşit, `db advisors --remote` yalnız bilinen uyarı (sızan şifre koruması, 0015), e2e 7/7, `npm run check` yeşil.
- STATE ortam tablosu, CHANGELOG, LESSONS (Supabase, 3.2-3.5 maddesine 3.6.0 eki).

### Kararlar
- Yeni yerel yığına (`[experimental.stack] enabled`, sabit portsuz) geçilmedi: betikler ve `.env.local` 54321 / 54322'ye bağlı; geçiş ayrı karar (CLI başlatmada yine öneriyor).

### Sorunlar ve hatalar
- `setup:check` yerel bayrağı `--yerel` değil `--local`; ilk deneme sessizce bulut denetimi yaptı, düzeltilip yeniden koşuldu.

### Öğrenilenler
- LESSONS Supabase maddesine 3.6.0 eki.

## Blok 3 — günde kaç tablet (17:00)

### Amaç
/ac'de sorulan iki soruya kullanıcı yanıtı: davetli daveti kabul etmedi (beklemede kalır); takviye formuna "günde kaç tablet" alanı eklensin (etiketteki tablet başı miktar × adet).

### Yapılanlar
- Migration `20261211132537_takviye_gunluk_adet.sql`: `supplements.servings_per_day` (0,5 adım, en çok 20; adet yalnız bir miktarla). Dozlar (`dose`, `form_doses`, `components`) yine günlük toplam; motor, koç girdisi ve toplam kısıtı değişmedi. pgTAP 5 yeni madde ([takviye.test.sql](../../supabase/tests/database/takviye.test.sql)).
- Veri katmanı [supplement-view.ts](../../apps/mobile/src/data/supplement-view.ts): `servingsPerDay`, `servingsValid`, `dailyAmount`, `perServingAmount`, `roundAmount`; `formDosesTotal` 6 ondalığa yuvarlar (kayan nokta artığı numeric toplam kısıtını bozmasın). Birim testleri.
- Form [supplement-edit.tsx](../../apps/mobile/src/app/supplement-edit.tsx): "Günde kaç tablet" bloğu; adet girilince alanlar "Tek tablet", "Günlük toplam (N tablet)" satırı, kıyas günlük toplamla; düzenlemede günlük / adet geri bölünür; adet hatalıyken toplam "—", kıyas gizli, Kaydet kapalı.
- Gösterim: liste "… · 2 tablet", ayrıntı ve Bugün kartı "… · günde 2 tablet" ([copy/supplements.ts](../../apps/mobile/src/copy/supplements.ts) `tabletCount`, `servingsLabel`); demo magnezyumu günde 2 tablet.
- Gözle (390×844, yerel Supabase, sentetik demo hesabı): katalogdan magnezyum, iki form, günde 2 tablet; veritabanına form başına günlük miktarlar ve adet doğru yazıldı; düzenleme tablet başı değerlerle açıldı; Bugün kartı iki satıra sığıyor.
- Doğrulama: pgTAP 348/348, uygulama testleri 269/269, `npm run check` yeşil, e2e 7/7.
- Belgeler: [0062 eki](../decisions/0062-takviye-takibi.md), PRODUCT, DATA-INVENTORY, CHANGELOG.

### Kararlar
- [0062 eki "günde kaç tablet"](../decisions/0062-takviye-takibi.md) — adet yalnız gösterim ve düzenleme için saklanır; doz günlük toplam kalır.

### Sorunlar ve hatalar
- Adet hatalıyken toplam ve kıyas miktarları günlük sayıp yanlış değer gösteriyordu; gözle denemede görüldü, düzeltildi.
- Yerel web önizlemesi: 8082 portu başka bir projenin Expo sunucusundaydı (dokunulmadı), geçici bir yapılandırmayla 8084'te açıldı (commit'lenmedi); ilk açılışta Metro önbelleği "unknown module" verdi, `--clear` ile geçti. Docker Desktop kapalıydı, başlatıldı.
- Denemede yanlışlıkla yerelde "Listemi yorumla"ya basıldı; yerelde koç fonksiyonu çalışmadığı için model çağrısı ve ücret yok.

### Öğrenilenler
- yok (Metro önbelleği ve port çakışması LESSONS "Windows" / "Önizleme"de kayıtlı).

## Açık kalanlar
- Takviye kapsamlı tabanla ilk gerçek soruda maliyet ölçümü (kullanıcı soru sorunca).
- "Listemi yorumla" yanıtındaki 4 `advice_without_source` işaretinin gösterilen yanıtı etkileyip etkilemediğine bakılmadı.
- Günde kaç tablet: buluta (migration), PWA ve iPhone'a yayın (kullanıcı onayladı, bu blokta sırada), ardından cihazda deneme.
- Önceki oturumdan: sonraki TestFlight derlemesi (`expo-haptics`), davetlinin daveti kabul etmesi (2026-12-11: henüz kabul etmedi).

## Sıradaki adım
- Günde kaç tablet yayını (migration buluta, PWA, iPhone EAS update); ardından cihazda deneme.
