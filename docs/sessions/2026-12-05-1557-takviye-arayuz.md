# 2026-12-05 02:35 — takviye modülü Aşama E (arayüz)

- **Faz:** 4 (son rötuşlar sonrası kapsam genişletme)
- **Durum:** kapandı (/kapat, 2026-12-05 23:10)
- **Model / efor:** Opus 5.5
- **Commit'ler:** `1681c13` (Blok 1), `844bcf6` (Blok 2), `b8d8734` (yayın), kapanış commit'i

## Blok 1 — Aşama E: Takviyelerim, Bugün kartı, demo, bulut migration'ı (15:57)

### Amaç
Karar [0062](../decisions/0062-takviye-takibi.md) uygulama sırasının E aşaması: Ben → Takviyelerim (liste, katalog araması, doz kıyası ve bulgular, doping uyarısı), Bugün'de işaret kartı (o gün alınacaklar; hedef ve seri yok), demo verisi, 390×844 gözle doğrulama, bulut migration'ı.

### Yapılanlar
- **Veri:** [data/supplements.ts](../../apps/mobile/src/data/supplements.ts) (liste, tek kayıt, kaydet, arşiv, günün işaretleri, işaret koy / kaldır; demo moduna yönlenir), [data/supplement-view.ts](../../apps/mobile/src/data/supplement-view.ts) (satır dönüşümü, ad, günün bağlamı: seans ya da antrenman / yüksek gün tipi = antrenman günü, maç işareti = maç günü) ve testi.
- **Metin:** [copy/supplements.ts](../../apps/mobile/src/copy/supplements.ts): kanıt sınıfı, sıklık, birim, kıyas sonucu metni (aralık dışında "doktorunla ya da diyetisyeninle konuş", üst sınır aşımında uyarı rengi ve "tıbbi değerlendirme değil"), kilo başına aralığın açıklaması ("Kaynaktaki 3-6 mg/kg sabah kilonla (… kg) çevrildi"), doz özeti, liste sonucu (kategoride "Yüksek riskli"), sayfa doping uyarısı. Testi: kıyas metni bütün katalog × örnek doz × kilo için doz önermiyor, altı sonucun hepsi üretiliyor.
- **Doping uyarısı:** koçtaki sabit uyarı (0038) + kontaminasyon sıklığı. Oran için yeni kural dosyası [rules/takviye-sayfa.json](../../research/rules/takviye-sayfa.json) (`takviye-kontaminasyon-sikligi`, al-saad-2026, geyer-2004, mancin-2026; 102 kural); `coach_scope` taşıdığı için koç paketine girmez, sahibinin koç girdisi aynı. Üç kaynak dosyasının "Bağlı kurallar" bölümü güncellendi.
- **Ekranlar:** [Takviyelerim](../../apps/mobile/src/app/(tabs)/me/supplements.tsx), [ayrıntı](../../apps/mobile/src/app/(tabs)/me/supplement.tsx) (kanıt, doz kıyası, bileşen kıyasları, profile göre süzülmüş bulgular ve kaynakları, düzenle, listeden çıkar), [ekle / düzenle](../../apps/mobile/src/app/supplement-edit.tsx) (katalog araması ya da katalog dışı ad, form, doz ve birim, bileşen dozları, sıklık), [Bugün kartı](../../apps/mobile/src/components/supplement-card.tsx) (tek dokunuş, iyimser güncelleme, "Gerektikçe" kapalı satır), Ben'de "Takviyelerim" satırı, [kaynak satırı](../../apps/mobile/src/components/source-line.tsx), onay simgesi.
- **Demo:** beş sentetik kalem (aralıkta, aralığın altında, üst sınırın altında, maç günü, katalog dışı); dün her gün alınanlar işaretli.
- **Gözle (390×844, web):** demoda Bugün kartı, işaret, açılır satır, liste, ayrıntı, ekleme (pre-workout bileşeni), düzenleme (magnezyum üst sınır aşımı, uyarı rengi); yerel Supabase'te sentetik kullanıcıyla ekleme (201), işaret (201), sayfa yenilenince kalıcı, işaret kaldırma (204), listeden çıkarma (204).
- **Bulut:** `migration list --remote` (yalnız `20261204231021` eksik), `db push --remote --dry-run`, `db push --remote --yes`; liste eşit (24); `db advisors --remote` yalnız bilinen sızan şifre uyarısı; anahtarsız (anon) okuma ve ekleme iki tabloda da 42501.
- Doğrulama: `npm run check` yeşil (araçlar 119, motor 193, uygulama 254, fonksiyonlar 179; gizlilik ve kaynak denetimi temiz), `npm run e2e` 7/7.

### Kararlar
- [0062](../decisions/0062-takviye-takibi.md) "Ek: Aşama E": sayfa uyarısındaki oran ayrı kurala bağlandı; antrenman günü tanımı (seans ya da antrenman / yüksek gün tipi); kilo başına aralıkta kullanılan kilo metinde yazılır; doz alanı olmayan kategoride liste sonucu bileşen aşımı ya da "Yüksek riskli".
- Kullanıcı kararı: yeni ekranlar iPhone'a (EAS update) ve PWA'ya Aşama F ile birlikte gider.

### Sorunlar ve hatalar
- Gözle bakınca düzeltilenler: "Resmi üst sınır üstünde" → "Resmi üst sınırın üstünde"; mg/kg aralığı hangi kiloyla çevrildiği söylenmeden gösteriliyordu; pre-workout satırı bileşen dozu girilmişken "Doz yok · Kıyas yok" diyordu; bileşen adları iki satıra kırılıyordu; çok küçük doz "0" görünüyordu.
- Testte `\b` Türkçe harfi kelime sınırı saydı ("alım" içindeki "al"), yanlış alarm verdi (LESSONS).

### Öğrenilenler
- LESSONS "Git ve süreç": JS düzenli ifadesinde `\b` yalnız ASCII; Türkçe metinde `(?<!\p{L})…(?!\p{L})` ve `u` bayrağı.

## Blok 2 — Aşama F: takviye koç yorumu ve dağıtım (22:55)

### Amaç
Karar [0062](../decisions/0062-takviye-takibi.md) Aşama F: istek üzerine koç yorumu ("Listemi yorumla", günde 3), takviye kataloğu yalnız takviye sorusunda koça, `guest-2021` sayı bölümü, koç dağıtımı, maliyet; ardından iPhone ve PWA yayını (kullanıcı kararı: E ve F birlikte).

### Yapılanlar
- **Kapsamlı taban:** [coach-kb.mjs](../../tools/research/coach-kb.mjs) `coach_scope` dosyalarının kurallarını `scope` alanıyla pakete koyar; [kb.ts](../../supabase/functions/_shared/coach/kb.ts) `forProfile(kb, profil, scope)` kapsamsız istekte onları süzer. Testler: kapsamsız istekte katalog kuralı ve yalnız onun kaynağı yok; takviye kapsamında var, `scope` modele gitmez.
- **Takviye sorusu:** [ask.ts](../../supabase/functions/_shared/coach/ask.ts) `supplement` sınıfında takviye kapsamlı taban (198 kaynak) ve `supplementPromptAddendum` (kişisel doz yok, olumsuz bulgu ve güvenlik, eksiklikte kan değeri); [coach-ask](../../supabase/functions/coach-ask/index.ts) iki taban kurar. Test: takviye isteği kapsamlı tabanla ve ekle, kapsamdaki soru eskisiyle.
- **"Listemi yorumla":** sözleşme [contract.ts](../../supabase/functions/_shared/coach/contract.ts), akış [supplement-review.ts](../../supabase/functions/_shared/coach/supplement-review.ts) (gövde doğrulama, "Takviye listen" belgesi, listedeki kalemlerin kaynakları, denetçi, kayıt; katalog kalemi yoksa model çağrılmaz), fonksiyon [coach-supplements](../../supabase/functions/coach-supplements/index.ts), migration [20261205193146_koc_takviye_yorumu.sql](../../supabase/migrations/20261205193146_koc_takviye_yorumu.sql) ve pgTAP (12 madde; toplam 333/333). Testler: [supplement-review.test.ts](../../supabase/functions/tests/coach/supplement-review.test.ts) 7 test.
- **Uygulama:** [supplement-review-card.tsx](../../apps/mobile/src/components/supplement-review-card.tsx) (Takviyelerim, doping uyarısının üstünde), [coach-supplements.ts](../../apps/mobile/src/data/coach-supplements.ts), saf kalem üretimi [supplement-review-items.ts](../../apps/mobile/src/data/supplement-review-items.ts) (test: uygulamanın gövdesi sunucunun doğrulamasından geçer), son 14 günün işaret sayısı, dayanak etiketi, demo yorumu (kaynakları katalogla denetlenir). 390×844 demoda gözle.
- **guest-2021** sayı bölümü güncellendi (kafein 3-6 mg/kg katalog kıyası); sahibinin koç parmak izi gerekçesiyle yenilendi (kural ve kaynak sayısı aynı).
- **Bulut:** `db push --remote --dry-run`, `--yes`; migration eşit (25); `npm run setup -- --redeploy --yes` 10 fonksiyon (coach-supplements yeni), setup:check 16/16; `coach-supplements` oturumsuz istekte reddeder; `coach_supplement_reviews` anon 42501; advisors yalnız bilinen uyarı.
- Doğrulama: `npm run check` yeşil (araçlar 119, motor 193, uygulama 256, fonksiyonlar 188), `npm run test:db` 333/333.

### Kararlar
- [0062](../decisions/0062-takviye-takibi.md) "Ek: Aşama F": alınma oranı yerine işaretlenen gün sayısı (model hesap yapmaz); yorumda tabanın tamamı değil listedeki kalemlerin kaynakları, önbelleksiz; katalog kalemi yoksa model çağrılmaz.
- Maliyet tahmini COSTS'ta (takviye sorusu ilk ~0,29 $, yorum ~0,06-0,10 $); gerçek değer ilk kullanımda ölçülür.

### Sorunlar ve hatalar
- Yerel uçtan uca deneme (sahte Anthropic) yapılamadı: Docker yeniden başladıktan sonra 54321'i Claude uygulamasının başka projeye açık bir bağlantısı tutuyordu, yerel yığın açılmadı (LESSONS "Windows"). Yerel yığın kapalı kaldı. Akış sahte SDK testleriyle, sözleşme ortak testle doğrulandı.
- Demo dayanak sayfasında etiket ve alt satır aynıydı ("Takviye listen"); alt satır "Uygulamanın doz kıyası" yapıldı.

### Öğrenilenler
- LESSONS "Windows": Supabase ağ geçidi portu kapalıyken geçici port olarak başka bağlantıya verilebilir.

### Yayın (rep commit'i `844bcf6`'dan sonra, kullanıcı onayı)
- **PWA:** `pwa:build`, `vercel deploy apps/mobile/dist-pwa --project hooplab-app --prod --yes` → `app.hooplab.dev`; `/`, manifest, `/me/supplements` 200; `.env.local`, `.vercel/project.json`, `package.json` 404; `noindex`; canlı `entry-*.js` yerel derlemeyle aynı.
- **iPhone (EAS update, production):** ilk deneme platformsuz yapıldı; CLI `app.json`'a alan yazdı ve parmak izi derlemeyle uyuşmadı (`7ca826d…` ≠ `fadc82e…`). `app.json` geri alındı, `--platform ios` ile yeniden yayınlandı (`fadc82e…`, derleme 0.1.0 (6) ile aynı), yanlış iki grup `update:delete` ile silindi (LESSONS "Expo", 0024 komutu güncellendi). Telefonda uygulama ilk soğuk açılışta indirir, sonraki açılışta uygular.

## Açık kalanlar
- Cihazda deneme: Takviyelerim, Bugün kartı, "Listemi yorumla" (iPhone'da uygulamayı iki kez kapatıp açınca güncelleme gelir).
- Gerçek maliyet ilk takviye sorusunda ve ilk "Listemi yorumla"da ölçülür.
- Yerel Supabase kapalı: 54321 boşalınca `npm run db:start`.

## Sıradaki adım
- Cihazda deneme ve ilk gerçek yorumun maliyet ölçümü.
