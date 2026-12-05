# 2026-12-05 02:35 — takviye modülü Aşama E (arayüz)

- **Faz:** 4 (son rötuşlar sonrası kapsam genişletme)
- **Durum:** açık (/rep)
- **Model / efor:** Opus 5.5
- **Commit'ler:** Blok 1 commit'i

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

## Açık kalanlar
- Aşama F (koç yorumu, dağıtım) ve ardından iPhone (EAS update) ile PWA yayını (kullanıcı kararı: birlikte).

## Sıradaki adım
- Takviye modülü, Aşama F.
