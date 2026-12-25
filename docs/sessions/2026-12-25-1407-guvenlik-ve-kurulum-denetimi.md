# 2026-12-25 12:55 — denetim bakımı, güvenlik ve kurulum denetimi, düzeltmeler

- **Faz:** 4 (bakım)
- **Durum:** kapandı (/kapat, 2026-12-25 23:34)
- **Model / efor:** Opus 5.5 (ana oturum); subagent'lar: denetimler Opus, düzeltmeler Sonnet + orta, web okuma Haiku
- **Commit'ler:** `005b850`, `3e31628` ve kapanış commit'i

## Blok 1 — denetim bakımı, güvenlik ve kurulum denetimi, düzeltmeler (14:07)

### Amaç
2026-12-21 haftalık denetimini kabul edip bulgularını kapatmak. Sonra kullanıcının istediği iki kapsamlı denetimi (bütün geçmişte güvenlik / kişisel bilgi sızıntısı; yabancı bir geliştiricinin kendi hesaplarıyla kurabilmesi) paralel subagent'larla yapmak ve bulguları kullanıcının seçtiği kapsamda düzeltip yayınlamak.

### Yapılanlar
- **Denetim (2026-12-21) kabul edildi** ([rapor](../audits/2026-12-21.md)).
  - `semver` 6.3.1 → 6.3.2 ve 7.8.5 → 7.8.6 (`npm update semver`; Dependabot #28, #29). `@expo/require-utils` yine 58.0.6'ya kaydı, kilitte elle 58.0.4'e döndü (LESSONS).
  - `react-native-best-practices` `c957b4e0`'a değiştirilmeden kopyalandı ([THIRD_PARTY_NOTICES](../../.claude/skills/THIRD_PARTY_NOTICES.md)); değişiklik Bundle Mode kurulumu ve multithreading başvuruları, mevcut not kapsıyor.
  - Davetli işi (0061 sıra 6) kullanıcı kararıyla kalıcı olarak gündemden çıktı (STATE "Beklemede": yok).
- **Güvenlik / gizlilik denetimi** (subagent, salt okuma; 250 commit, bütün dallar, silinmiş dosyalar, görseller ve meta veri, GitHub ayarları, RLS, Edge Functions, OAuth). Sonuç sarı:
  - Gerçek sır yok, commit e-postaları noreply, RLS 29/29.
  - Geçmişten çıkarılan kişisel doz bilgisi üç commit'te GitHub'da SHA ile hâlâ açılıyor (2026-12-07 olayı, iki ek commit bulundu).
- **Kurulum denetimi** (subagent; temiz klonda `npm ci`, testler, demo derlemesi gerçekten koşuldu). Sonuç: kurulabilir; sahibin Supabase / Google / EAS projesine sessiz bağlanma yok. Bulgular:
  - Sihirbaz sahibin PWA adresini zorla yazıyordu.
  - PWA yolu belgesizdi.
  - Yabancıya davetli rıza ekranı çıkıyordu.
  - Belgelerde eskimiş bilgiler vardı.
- **Gizlilik (ana oturum):** STATE'teki commit kimliği ve açıklaması `private/ops.md`'ye taşındı; güncel ağaçta kimlik yok. GitHub Destek isteğinin metni kullanıcıya verildi (süreç docs.github.com'dan doğrulandı). Takviye listesi anlatımları kullanıcı kararıyla kaldı.
- **GitHub (ana oturum):**
  - `main-koruma` ruleset'i: force push ve silme kapalı, doğrudan push açık.
  - Dependabot #31 `domutils` "not_used" olarak kapatıldı (react-native-svg → css-select 5; SvgCss / SvgXml / SvgUri kullanılmıyor). Push'tan sonra aynı gün yayınlanan beş `domutils` bildirimi (#32-#36, aynı yol) de aynı gerekçeyle kapatıldı; açık uyarı 0.
- **Koç ve hesap güvenliği** (subagent A, [0063](../decisions/0063-koc-sinirlari-hesap-bayragi-ilk-hesap.md)):
  - `coach_call_claims` ve `claim_coach_call` (atomik hak; günlük sınırlar son 24 saat).
  - Haftalık yorum yalnız son 2 biten hafta (`too_old`; uygulamada açıklama).
  - Şifre bayrağı `app_metadata`'da, tetikleyiciyle kalkıyor.
  - İlk hesap rızalı başlıyor.
  - Gizlilik bağlantısı `EXPO_PUBLIC_PRIVACY_URL`'den geliyor.
  - Migration'lar `20261225103420`, `20261225103429`, `20261225103931`; yeni pgTAP `koc_cagri_hakki`, `sifre_bayragi`, `ilk_hesap_sahip`.
- **Kurulum** (subagent B):
  - Yapılandırma değerleri: `HOOPLAB_PWA_ORIGIN` (yoksa web-return "atlandı"), `HOOPLAB_VERCEL_PROJECT`; `VAPID_SUBJECT` PWA ya da Supabase adresinden.
  - Anthropic anahtarı yoksa "atlandı (isteğe bağlı)".
  - [kurulum.md](../guides/kurulum.md)'ye PWA, maliyet ve doğrulanmış TestFlight bölümleri eklendi.
  - README'de SDK 58 ve durum satırı düzeltildi; [SETUP](../SETUP.md)'ın başına "sahibin makinesi" uyarısı kondu.
  - İngilizce özet [setup-en.md](../guides/setup-en.md) yazıldı, CLAUDE.md §6'ya tek istisna eklendi (ana oturum).
- **Yayın (ana oturum):**
  - Supabase: `db push --dry-run`, sonra `db push --remote --yes` (3 migration); `migration list --remote` 31 eşit.
  - Fonksiyonlar: `coach-ask`, `coach-daily`, `coach-weekly`, `coach-supplements` (`--use-api`); kimliksiz istek dördünde 401.
  - Bulutta salt okuma: bayrak eski yerde 0 / yeni yerde 1, profillerin rıza durumu değişmedi, `authenticated` RPC'yi çağıramıyor.
  - `db advisors --remote`: yalnız bilinen sızan şifre uyarısı.
  - EAS: `EXPO_PUBLIC_PRIVACY_URL` production ortamına eklendi (plaintext); iPhone EAS update (`--platform ios`, çalışma zamanı `fadc82e…`, grup `2747ad4b…`).
  - PWA: `npm run pwa:build` ve `vercel deploy --prod` (`app.hooplab.dev`; canlı `entry-*.js` yerelle aynı; `/.env.local` ve `/.vercel/project.json` 404).
  - Claude canlı PWA'yı 390×844 demo moduyla denedi: son 2 haftada "Koç yorumu yaz", üçüncü haftada "Koç yorumu yalnız son 2 biten hafta için yazılır."
  - `setup:check` 16/16.
- **Doğrulama:** `npm run check` yeşil (araçlar 125, paketler 196, uygulama 271, fonksiyonlar 195; gizlilik bekçisi ağaç ve geçmiş, 355 kaynak / 111 kural), pgTAP 368/368 ve e2e 8/8 (subagent A, birleşmiş ağaçta).

### Kararlar
- [0063 Koç çağrı sınırları, hesap bayrağı ve ilk hesap](../decisions/0063-koc-sinirlari-hesap-bayragi-ilk-hesap.md).
- Davetli işi kalıcı olarak gündem dışı; tekrar gündeme gelirse kullanıcı hatırlatır.
- Takviye listesini ele veren belge cümleleri kalır (kullanıcı: önemli değil).
- İngilizce kurulum özeti belgelerde tek dil istisnası (CLAUDE.md §6).

### Sorunlar ve hatalar
- `npm update semver` sabit `@expo/require-utils`'i yine 58.0.6'ya çekti; kilitte elle geri alındı (LESSONS'a tekrar tarihi).
- Subagent B, ana oturumun mesajıyla aktarılan kullanıcı kararına rağmen CLAUDE.md'yi değiştirmedi; satırı ana oturum ekledi (LESSONS "Git ve süreç").
- Kimliği public STATE'te duran commit için ikinci ve üçüncü commit de bulundu; kimlikler repodan çıktı, ama önceki STATE sürümlerinde geçmişte duruyor (Destek isteği üçünü de kaldırınca anlamsızlaşır).
- PWA'da sayfa yeniden yüklenince demo kapanıyor; canlı denemede uygulama içinden gezinildi (bilinen davranış).

### Öğrenilenler
- LESSONS: `require-utils` tekrarı (2026-12-25, `npm update semver`); kural dosyası değişikliği alt ajana verilmez.

## Açık kalanlar
- Kapanışta (2026-12-25 23:34): iki push'un CI koşuları yeşil, açık Dependabot uyarısı 0.
- GitHub Destek isteği (kullanıcı; metin bu oturumda verildi, kimlikler `private/ops.md`). Kapanınca üç commit için `gh api …/commits/<sha>` 404 doğrulanır.
- Şifre bayrağı ve ilk hesap akışı cihazda ve bulut Auth'unda gerçek kayıtla denenmedi (yerel testler).
- Güvenlik raporunun yapılmayan düşük maddeleri: push uç noktasını bilinen servislerle sınırlama, `push-test` / elle `ghealth-sync` hız sınırı, OAuth state'in tarayıcıya bağlanması (profil kısıtı pratikte engelliyor), Dependabot güvenlik güncellemeleri ayarı, sağlayıcı dışı sır kalıpları.
- Sihirbazın yeni soruları (PWA adresi) gerçek terminalde etkileşimli denenmedi.

## Sıradaki adım
- Güvenlik raporunun kalan düşük maddeleri (isteğe bağlı; STATE "Sıradaki işler" 1) ya da kullanıcının yönlendireceği iş.
