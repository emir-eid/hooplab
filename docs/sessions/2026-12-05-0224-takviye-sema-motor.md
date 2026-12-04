# 2026-12-05 02:24 — takviye modülü Aşama C-D (şema, katalog, motor)

- **Faz:** 4 (son rötuşlar sonrası kapsam genişletme)
- **Durum:** kapandı (/kapat, 2026-12-05 02:33)
- **Model / efor:** Opus 5.5 (kaynak okuma ajanları: Opus 5.5, 3 paralel)
- **Commit'ler:** `a52d481` (Blok 1), kapanış commit'i

## Blok 1 — Aşama C-D: şema, kaynaklı katalog ve doz kıyası (02:24)

### Amaç
Karar [0062](../decisions/0062-takviye-takibi.md) uygulama sırasının C (takviye listesi ve günlük işaret şeması; RLS, pgTAP) ve D (katalog kuralları ve motor) aşamaları. Sayılar kurala girmeden önce kaynak metninde yeniden okunur.

### Yapılanlar
- **Şema:** migration [20261204231021_takviye.sql](../../supabase/migrations/20261204231021_takviye.sql): `supplements` (katalog kimliği ya da serbest ad, form, doz + birim birlikte, bileşen dozları jsonb, sıklık, arşiv) ve `supplement_intakes` (takviye + gün; işaret yalnız kendi takviyesine konur, yabancı anahtar RLS'yi aştığı için politika sahibi ayrıca denetler; güncelleme yok). pgTAP [takviye.test.sql](../../supabase/tests/database/takviye.test.sql) 24 madde; yerelde 321/321. Politika gevşetilip (`with check (true)`, anon'a SELECT) testin kırıldığı görüldü, geri alınınca geçti. Bulut push'u bilerek yapılmadı (aşağıda).
- **Katalog:** [rules/takviye-katalog.json](../../research/rules/takviye-katalog.json), 32 kalem: 5 performans, 3 eksiklik, 9 sınırlı, 12 yarar gösterilmedi, 3 yüksek riskli kategori. Her aralık, üst sınır ve bulgu cümlesi kaynak kimliğine bağlı; basketbola / takım sporuna özgü bulgular `sport` ile işaretli. 231 kaynak, 101 kural. 80 kaynak dosyasının "Bağlı kurallar" bölümü güncellendi.
- **Motor:** [supplements.ts](../../packages/engine/src/supplements.ts): `compareDose` (aralığın altında / aralıkta / üstünde / üst sınırın üstünde / üst sınırın altında / kıyas yok ve nedeni), mg/kg bantları sabah kilosuyla, birden çok bandın kapsadığı en geniş aralık, kütle birimleri arası çevrim, D vitamininde IU (1 µg = 40 IU), nitratta mmol ↔ mg (62), `compareComponents`, `findingsFor` (profil), `searchCatalog` (Türkçe harf farkını yok sayar), `supplementsForDay` (Bugün kartı). Veri dosyası [supplement-catalog.mjs](../../tools/research/supplement-catalog.mjs) ile üretilir ve denetlenir. Testler: [supplements.test.ts](../../packages/engine/test/supplements.test.ts) 13 test; `rules-sync` birim ve sıklık listelerini migration CHECK'leriyle karşılaştırır.
- **Koç:** katalog `coach_scope` taşır; `coach-kb.mjs` onu Aşama F'ye kadar pakete almaz (test eklendi). Paket yeniden üretildi; yalnız kurala bağlı olmayan gonzalez-2026 özeti değişti. Sahibinin parmak izi aynı, dağıtım gerekmedi.
- **Kaynak metninde yeniden okuma:** 21 kaynağın doz ve sınır sayıları üç ajanla Europe PMC / EFSA tam metninden okundu (hathcock-2006 yalnız PubMed özeti, efsa-2012-o3 yalnız özet). Kurala giren sayıların hepsi doğrulandı.
- Belgeler: 0062'ye altıncı kıyas sonucu ve "Ek: Aşama C-D"; DATA-INVENTORY'de yeni veri türü satırı; CHANGELOG. COSTS değişmedi (yeni servis ya da sır yok).
- Doğrulama: `npm run check` yeşil (araçlar 119, motor 193, uygulama 246, fonksiyonlar 179; gizlilik bekçisi ve kaynak doğrulayıcı temiz), `npm run test:db` 321/321.

### Kararlar
- [0062](../decisions/0062-takviye-takibi.md) eki: kıyas sonuçlarına "üst sınırın altında" eklendi (aralığı olmayan, yalnız üst sınırı olan kalemler için; öneri değil).
- Okumanın sonuçları: omega-3'te ISSN 2025'te genel doz önerisi yok, aralık konmadı (yalnız 5 g/gün güvenlik kaygısı yok düzeyi); koenzim Q10'da ISSN 2026 tablosunun 30-600 mg aralığı kullanılmadı (öneri mi kapsam mı belirsiz; yalnız gözlenen güvenli düzey 1200 mg); vişnede ISSN önerisi 60-90 mL seyreltilmiş konsantre; kolajen 15-30 g yazarların önerisi; ashwagandha 500-600 mg hipotez üretici doz analizi; melatonin "6-10 mg" yalnız özette geçtiği için kullanılmadı.
- Bulut migration'ı Aşama E'ye bırakıldı: arayüz şemayı doğrularsa düzeltme aynı migration dosyasında yapılabilir. O zamana kadar `setup:check` yereli bir migration önde gösterir.
- `guest-2021` "Uygulamada kullanılan sayılar" bölümü ("uygulama doz hesaplamaz") koçun tabanında olduğu için Aşama F'de koç dağıtımıyla güncellenir.

### Sorunlar ve hatalar
- gonzalez-2026 kaynak dosyasındaki not, tablo aralıklarının hepsi için "yazarlar açıkça çalışma kapsamı diyor" diyordu; tam metinde dipnot yalnız üç bileşiği anıyor ve ardındaki cümle hakem yorumu gibi duruyor. Not düzeltildi (LESSONS).
- schoofs-2024 çinko üst sınırını EFSA'ya bağlıyor ama kaynak olarak UL görüşünü değil EFSA 2014 referans değer görüşünü gösteriyor; kuralın notuna yazıldı.

### Öğrenilenler
- LESSONS "Literatür ve kaynaklar": tutum bildirgelerinin doz tablolarındaki aralığın öneri mi çalışma kapsamı mı olduğu dipnot ve metinle birlikte okunur.

## Açık kalanlar
- Bulut migration push'u (Aşama E'de, arayüzle birlikte; önce `--dry-run`, sonra `migration list --remote`, `db advisors`).
- Aşama E (Ben → Takviyelerim, Bugün kartı, demo verisi, 390×844) ve F (istek üzerine koç yorumu, `guest-2021` sayı bölümü, koç dağıtımı, COSTS ve DATA-INVENTORY).
- Protein tozu katalogda yok (0062 listesinde yoktu); serbest adla girilebilir.

## Sıradaki adım
- Takviye modülü Aşama E: Ben → Takviyelerim ve Bugün kartı (390×844 gözle), demo verisi, bulut migration'ı.
