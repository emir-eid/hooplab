# 2026-12-06 15:33 — takviye cihazda deneme ve geri bildirim

- **Faz:** 4 (son rötuşlar sonrası kapsam genişletme)
- **Durum:** kapandı (/kapat, 2026-12-10 23:27)
- **Model / efor:** Opus 5.5
- **Commit'ler:** `fa9e288` (Blok 1), `94005c2` (Blok 2), `9e70fee` (Blok 3), `69f43b1` ve `6b37f1b` (Blok 4 ve yayın), `c369e26` ve `3a16d3f` (Blok 5 ve yayın), `00455fc`, `7a747a7`, `9536590`, `f7602b7` (Blok 6, yayın ve gizlilik düzeltmesi; geçmiş yeniden yazıldı), `7f10a92` ve `28389c2` (Blok 7), kapanış commit'i
- **Ajanlar:** 8 paralel literatür ajanı (Opus 5.5; tarama ve kaynak dosyaları)

## Blok 1 — cihaz denemesi geri bildirimi, form adları ve magnezyum kompleks (16:06)

### Amaç
Takviye modülünü (Aşama E-F, 2026-12-05 yayını) kullanıcı iPhone'da denedi; geri bildirimi işlere bölmek ve hızlı düzeltmeleri yapmak.

### Yapılanlar
- **Cihaz denemesi (kullanıcı):** güncelleme geldi, ekranlar ve koç yorumu çalışıyor. Beş bulgu (ayrıntı ve kişisel liste `private/journal`): birleşik B vitamini ürününde yalnız B6 ve folik asit girilebiliyor; Bugün'deki işaret listesi çok yer kaplıyor (kaydırmalı deste istendi); Takviyelerim tasarımı eksik hissettiriyor; form adları küçük harfle; kullanılan takviyeler için performans / toparlanma / güç / elit sporcu odaklı derin araştırma istendi.
- **Form adları:** [copy/supplements.ts](../../apps/mobile/src/copy/supplements.ts) `formLabel` ilk harfi Türkçe kurala göre büyütür ("sitrat" → "Sitrat", "iyot" → "İyot"); katalogdaki değer değişmedi, böylece kayıtlı `supplements.form` değerleri eşleşmeye devam eder. [Ayrıntı](../../apps/mobile/src/app/(tabs)/me/supplement.tsx) ve [ekle / düzenle](../../apps/mobile/src/app/supplement-edit.tsx) ekranlarında kullanılıyor. Test: [supplements.test.ts](../../apps/mobile/src/copy/supplements.test.ts) (katalogdaki hiçbir form ekranda küçük harfle başlamaz).
- **Magnezyum:** [takviye-katalog.json](../../research/rules/takviye-katalog.json) formlarına "kompleks (birden çok form)" eklendi (birden çok formu bir arada içeren ürünler için); motor kataloğu ve koç paketi yeniden üretildi (sahibinin koç parmak izi aynı; kural ve kaynak sayısı aynı).
- **B kompleks:** motor üst sınırı olmayan bileşende zaten "kıyas yok" diyor; eksik olan B1, B2, B3, B5, B7, B12'nin kaynaklı katalog kalemleri. Araştırma işine bırakıldı.
- **Gözle (390×844, web, demo):** Magnezyum ekleme formunda form çipleri büyük harfle, "Kompleks (birden çok form)" görünüyor.
- Doğrulama: `npm run check` yeşil (araçlar 119, motor 193, uygulama 257, fonksiyonlar 188).
- Telefona ve PWA'ya yayınlanmadı (araştırmadan sonra birlikte); koç fonksiyonları dağıtılmadı (`coach-supplements` form listesini katalogdan görmez, yalnız kayıtlı formu alır).

### Kararlar
- [0062](../decisions/0062-takviye-takibi.md) "Ek: cihaz geri bildirimi": form adı ekranda büyütülür, veri değişmez; magnezyumda kompleks formu; "almadım" ayrı kaydedilir (kullanıcı kararı); iş sırası: araştırma → Bugün kartı kaydırmalı deste → Takviyelerim tasarımı.

### Sorunlar ve hatalar
- Python ile test dosyasına satır eklerken metin modunda yazım satır sonlarını CRLF yaptı ve kaçışsız bir dize dosyaya NUL baytı koydu (git dosyayı ikili gördü). Dosyalar bayt modunda LF'ye çevrildi, test döngüsü yeniden yazıldı (LESSONS "Windows", tekrar tarihi eklendi).
- Koç paketi testi katalog değişince kırmızı oldu (beklenen bekçi); `coach-kb.mjs` ile yeniden üretildi.

### Öğrenilenler
- LESSONS "Windows": Python metin modu CRLF dersi bir kez daha tekrarlandı (2026-12-06).

## Blok 2 — takviye derin taraması, katalog ve koç (19:08)

### Amaç
Kullanıcının istediği "kendi takviyelerim için çok daha derin araştırma" (performans, güç, toparlanma, elit / basketbol, zamanlama, etkileşim, güvenlik, doping) ve B kompleksin eksik bileşenleri; sonuçların kataloğa, motora ve koça işlenmesi.

### Yapılanlar
- **Maliyet ölçümü (önce):** ilk gerçek "Listemi yorumla" 48.333 girdi / 2.662 çıktı token'ı, 0,123 $ (tahmin 0,06-0,10 $); denetçi 4 cümleyi `advice_without_source` işaretledi. Aşama F'den sonra takviye sorusu yok. `coach:usage` takviye listesi yorumlarını saymıyordu: [usage-lib.mjs](../../tools/coach-usage/usage-lib.mjs) `coach_supplement_reviews`'u ayrı satırda sayar (test).
- **Tarama:** 8 paralel ajan (kreatin; omega-3; D3 + K2; magnezyum ve çinko; B vitaminleri; ashwagandha; kolajen; koenzim Q10, ALA, bromelain, antioksidan adaptasyonu ve çoklu kullanım), PubMed / Europe PMC / Crossref. 258 aday; bağımsız betikle 257 DOI Crossref'te başlık ve yılla eşleşti, geri çekme yok, kütüphanede olan yok (DOI'siz 1 aday ret). Öneriler [inbox 2026-12-06](../../research/inbox/2026-12-06-takviye-derin.md).
- **Kullanıcı kararı:** kabul önerilen 124 kaynağın hepsi. 124 kaynak dosyası `research/sources/` altında (355 kaynak); sayılar mümkünse tam metinde yeniden okundu, okunamayanlar "yalnız özet" diye işaretli. `kuang-2020` geri çekilmiş MK-4 çalışması içermiyor (kaynakçadan), ama çoğu K1 / ilaç dozu MK-4: not eklendi.
- **Katalog** [takviye-katalog.json](../../research/rules/takviye-katalog.json): 32 → 39 kalem (B1, B2, nikotinamid 900 mg, nikotinik asit 10 mg, B5, biotin, B12); kreatin, omega-3, D vitamini, K2, D3 + K2, magnezyum, çinko (üst sınır efsa-2022-zn), ZMA, B6, folat, B kompleks (9 bileşen), multivitamin (12 bileşen), ashwagandha, kolajen (aralık IOC 5-15 g, maughan-2018), koenzim Q10, ALA (sınırlı kanıt, insülin otoimmün sendromu), bromelain, C ve E vitamini bulguları yeniden yazıldı. [takviye-sayfa.json](../../research/rules/takviye-sayfa.json): `takviye-coklu-kullanim`, `takviye-antioksidan-adaptasyon` (koça gider; sayfada gösterimi tasarım işinde). 111 kural. Bulgulardaki her sayının atıf yapılan kaynakta geçtiği betikle denetlendi (111 bulgu, eksik 0). Kaynakların "Bağlı kurallar" bölümü iki yönlü eşitlendi.
- **Motor:** `upperNotSet` (resmi kurum üst sınır koyamadı) ve `upper_not_set` kıyas gerekçesi ([supplements.ts](../../packages/engine/src/supplements.ts), üretici [supplement-catalog.mjs](../../tools/research/supplement-catalog.mjs)); metin "bu, her dozun güvenli olduğu anlamına gelmez" ([copy/supplements.ts](../../apps/mobile/src/copy/supplements.ts)). Testler: üst sınırsız vitaminler, niasinin iki formu, B kompleks bileşenleri, bileşen sayısı ≤ 12 (veritabanı CHECK'i). Künye listesi 124 kaynakla ([copy/sources.ts](../../apps/mobile/src/copy/sources.ts)).
- **Koç:** paket yeniden üretildi; takviye kapsamlı taban 199 → 322 kaynak, ~399 → ~647 bin karakter (~310 bin token). Genel taban yalnız maughan-2018'in sayı bölümüyle değişti (kolajen dozu; "uygulama doz hesaplamaz" artık doğru değildi), sahibinin parmak izi gerekçesiyle yenilendi. "Listemi yorumla" belge sınırı testi sabit 15 yerine "seçilen kuralların kaynakları + liste" oldu.
- **Bulut:** `coach-daily`, `coach-ask`, `coach-weekly`, `coach-supplements` dağıtıldı; ardından düzeltilmiş `setup --redeploy` ile 10 fonksiyon; oturumsuz istek 401; `setup:check` 16/16.
- **Araç düzeltmeleri:** `npm run setup -- --redeploy` kurulacak adım yokken dağıtmıyordu ([setup.mjs](../../tools/setup/setup.mjs)); kaynak doğrulayıcı PubMed'deki kitap kaydının (`iom-1998`) başlığını `booktitle`'dan okur ([validate-sources.mjs](../../tools/research/validate-sources.mjs)).
- **Gözle (390×844, demo):** B kompleks formunda 9 bileşen; ayrıntıda B1 / B12 "Kıyas yok" + üst sınır belirlenemedi metni ve kurum kaynakları, nikotinik asit 20 mg "Resmi üst sınırın üstünde".
- Doğrulama: `npm run check` yeşil (araçlar 120, motor 196, uygulama 257, fonksiyonlar 188); `research:check:online` temiz (355 kaynak, 111 kural).
- Telefona ve PWA'ya yayınlanmadı (tasarım işlerinden sonra birlikte).

### Kararlar
- [0062](../decisions/0062-takviye-takibi.md) "Ek: derin tarama": `upper_not_set` yalnız kurumun koyamadığı kalemde (kreatinde 3 g/gün BfR düzeyi bulgu, üst sınır değil); niasin iki kalem, "niasin" takma adı ihtiyatla nikotinik aside; multivitaminde nikotinik asit yok (12 bileşen); kolajen aralığı IOC; iki sayfa kuralı koça gider.

### Sorunlar ve hatalar
- `setup --redeploy` hiçbir şey dağıtmadan "Kurulum tamam" dedi; fonksiyon sürümlerinden fark edildi (önceki gün çalışmasının sebebi yeni fonksiyonun "kurulacak" görünmesiydi). Düzeltildi, yeniden doğrulandı (LESSONS).
- Online doğrulayıcı `iom-1998` için "başlık eşleşmiyor (0,00)": PubMed Bookshelf kaydında `title` boş (LESSONS).
- Multivitamin 13 bileşene çıkınca veritabanı sınırını (12) aşacaktı; birleştirmeden sonra fark edildi, nikotinik asit çıkarıldı, test eklendi.
- Ajan önerilerinde: aşama 1 raporundaki "25 üründen 2'si" ifadesi özetten net çıkmadı (yalnız 10/25 kullanıldı); bir ajan iki kaynak iddiasını (cinsiyet, yazarın ticari bağı) dayanaksız bulup düzeltti; tam metin okuması iki bulguyu zayıflattı (ALA'da CK farkı anlamlı değil; antioksidan-hipertrofi en net yaşlı sedanterde).

### Öğrenilenler
- LESSONS "Supabase": `setup --redeploy` düzeltmesi ve dağıtımın fonksiyon sürümünden doğrulanması.
- LESSONS "Literatür ve kaynaklar": PubMed Bookshelf kaydında başlık `booktitle`'da; koç paketinde "Uygulamada kullanılan sayılar" bölümü genel tabana girer (paylaşılan kaynağa satır eklemek parmak izini değiştirir).

## Blok 3 — Bugün takviye kartı, kaydırmalı deste (19:33)

### Amaç
Kullanıcının istediği kaydırmalı deste: sağ aldım, sol almadım, yukarı / aşağı sonra sor (bir sonraki açılışta yeniden sorulur); Bugün'de daha az yer; "almadım" kaydedilir (kullanıcı kararı, Blok 1).

### Yapılanlar
- **Şema:** [20261206161433_takviye_almadim.sql](../../supabase/migrations/20261206161433_takviye_almadim.sql): `supplement_intakes.status` (`taken` | `skipped`, varsayılan `taken`: eski uygulama yalnız alındı yazar); yalnız `status` sütununa güncelleme yetkisi ve sahibi politikası (gün ve takviye yine güncellenemez). pgTAP 29 madde (toplam 338/338): varsayılan, almadım'a geçiş, geçersiz durum 23514, B A'nın kararını değiştiremez, gün güncellenemez.
- **Veri:** [data/supplements.ts](../../apps/mobile/src/data/supplements.ts) günün kararları haritası, `setIntake(id, gün, durum | null, önceki)` (yoksa ekle, varsa yalnız durumu güncelle, null siler; başka cihaz eklediyse 23505'te güncelle), 14 günlük aldım / almadım sayımı; saf yardımcılar ve `supplementDeck` [supplement-view.ts](../../apps/mobile/src/data/supplement-view.ts) (testli); demo deposu aynı biçimde.
- **Sonra sor:** [supplement-later.ts](../../apps/mobile/src/data/supplement-later.ts): kayıt yok, bellekte; uygulama arka plandan dönünce boşalır; "Şimdi sor" hemen geri getirir.
- **Kart:** [supplement-card.tsx](../../apps/mobile/src/components/supplement-card.tsx) baştan: üstte kaydırılan kart (UI iş parçacığında paylaşılan değerler, Gesture Handler 3 hook API'si, `'worklet'` geri çağrılar), arkada sıradakinin kenarı; bırakışta izdüşüm (Apple sönüm biçimi) kart genişliğinin %35'ini (yatay) ya da 90 pt'yi (dikey) geçerse o yöne uçar (220 ms ease-out), karar `scheduleOnRN` ile React'e; geçmezse yay (400 ms, sönüm 0,8, hızla); kart o yönde en az 32 pt gitmemişse karar yok. Kaydırırken yöne göre zemin tonu (en çok %12) ve görünür köşede damga. Üç düğme (Almadım / Sonra / Aldım), ekran okuyucu için üç eylem. Hareketi Azalt: uçmaz, solar. Deste bitince tek satır özet ("Bugünküler işaretli · 2 aldım · 1 almadım" ya da "1 takviye sonra sorulacak" + "Şimdi sor"); açılınca satır başına Almadım / Aldım seçimi, seçiliye yeniden dokunmak kararı kaldırır. "Gerektikçe" desteye girmez.
- **Koç:** "Listemi yorumla" kalemine isteğe bağlı `skippedDays` (sözleşme, doğrulama: alındı günleriyle birlikte en çok 14; belge "N gün aldım, M gün almadım işaretli"); eski uygulama göndermezse eski metin. Testler.
- **Bulut:** `db push --remote --dry-run`, `--yes`; migration eşit (26); advisors yalnız bilinen uyarı; anon okuma ve güncelleme 42501; `coach-supplements` dağıtıldı, oturumsuz 401.
- **Gözle (390×844, web, demo):** deste, sağa kaydırma (damga ve ton sürükleme ortasında yakalandı, bırakınca aldım), düğmeler, sonra sor ve şimdi sor, özet, listeden karar değiştirme ve kaldırma.
- Doğrulama: `npm run check` yeşil, `npm run test:db` 338/338, `npm run e2e` 7/7. Telefona ve PWA'ya yayınlanmadı.

### Kararlar
- [0062](../decisions/0062-takviye-takibi.md) "Ek: kaydırmalı deste": eşikler, "sonra sor" kayıtsız ve oturumluk, `status` sütunu, titreşim yok (`expo-haptics` native modül: yeni derleme ister, OTA ile gitmez).

### Sorunlar ve hatalar
- Web'de kart hiç hareket etmedi: `block: scrollGesture` worklet geri çağrılı pan'i web'de hiç etkinleştirmiyor (block kaldırılınca sentetik işaretçiyle dönüş ölçüldü). Native'de block kaldı, web'de yok (kartın `touch-action: none`'ı tarayıcı kaydırmasını durduruyor). Native'de kartın üstünden başlayan dikey kaydırma sayfayı kaydırmaz (cihazda denenecek).
- Tarayıcı otomasyonunun `left_click_drag`'i tek adımda gittiği için hareketi tetiklemedi; adım adım `PointerEvent` (fare türü) ile ölçüldü.
- Sağa çekip hızla merkeze geri getirip bırakmak "almadım" yazdı (ters yöne hız izdüşümü). En az 32 pt ve aynı yön koşulu eklendi.
- İlk damga yerleşimi adı örtüyordu; sağa kayan kartta damga ekran dışına çıkıyordu: damgalar alt şeride, yöne göre görünen köşeye; kalan sayısı sağ üste.
- Web'de `accessibilityState.checked` `aria-checked`'e geçmedi; `aria-checked` doğrudan verildi.

### Öğrenilenler
- LESSONS "Expo / React Native": Gesture Handler 3'te `block` web'de worklet pan'ini etkinleştirmiyor; sentetik işaretçiyle sürükleme ölçümü; web'de `aria-checked`.

## Blok 4 — Takviyelerim tasarımı (2026-12-07 01:19)

### Amaç
Kullanıcının "teknik olarak çalışıyor ama tasarımsal olarak eksik" dediği Takviyelerim ekranları: önce maket, sonra uygulama (kullanıcı kararları: liste "ne zaman"a göre; Özet sekmesi açık; ince ayar cihazda incelemeden sonra).

### Yapılanlar
- **Maket:** [design/maketler/takviyelerim.html](../../design/maketler/takviyelerim.html) (390×844, açık / koyu; `frontend-design` yön): tek cesur öğe doz cetveli (aralık şerit, resmi üst sınır çentik, doz işaretçi); veriler sentetik. Gözle düzeltme: aralığı da üst sınırı da olmayan bileşende cetvel yerine "sınır yok" (boş çizgide işaretçi yanıltıcı).
- **Cetvel:** geometri [data/dose-ruler.ts](../../apps/mobile/src/data/dose-ruler.ts) (motorun kıyasından; üst sınır kıyas birimine çevrilir; aralık ve üst sınır yoksa null; testli), çizim [components/dose-ruler.tsx](../../apps/mobile/src/components/dose-ruler.tsx) küçük ve büyük boy (büyükte uçlar, üst sınır ve "Senin dozun" etiketli; ekran okuyucu metni okur).
- **Liste:** [supplements.tsx](../../apps/mobile/src/app/(tabs)/me/supplements.tsx) "ne zaman"a göre gruplu; satır [supplement-row.tsx](../../apps/mobile/src/components/supplement-row.tsx): kısa doz, küçük cetvel, kanıt noktası ([evidence-dot.tsx](../../apps/mobile/src/components/evidence-dot.tsx)), kalemde ya da bileşende üst sınır aşımında kırmızı işaret; en az iki takviyede çoklu kullanım notu.
- **Ayrıntı:** [supplement.tsx](../../apps/mobile/src/app/(tabs)/me/supplement.tsx): kanıt etiketi, büyük cetvelli kıyas (metin dozu tekrarlamaz: `verdictCopy` `omitDose`), sekmeli bulgular (Özet her gruptan ilk bulgu, "Bütün bulgular"; Yararı / Sınırları / Güvenlik; satır, ton soldaki çizgide), antioksidan kalemlerinde uyum notu.
- **Form:** [supplement-edit.tsx](../../apps/mobile/src/app/supplement-edit.tsx): bileşen satırı kısa ad + açıklama ("B2 vitamini" / "riboflavin"; iki satıra kırılma bitti), canlı küçük cetvel ya da "sınır yok"; doz alanı ve üst sınırı aşan bileşen için canlı büyük cetvel; kilo başına aralık için sabah kilosu okunur.
- **Metin:** [copy/supplements.ts](../../apps/mobile/src/copy/supplements.ts): kısa kanıt etiketleri ve renk anahtarı, sekme grupları (`findingGroups`), "ne zaman" grup adları, `multiUseNote` ve `antioxidantNote` (takviye-sayfa.json kurallarına testle bağlı: değerler, kaynaklar, kalemler; sayılar sabitten).
- **Gözle (390×844, web, demo):** liste, Kreatin ayrıntısı (cetvel, sekmeler), B kompleks formu (B1 "sınır yok", nikotinamid cetveli, B6 25 mg üst sınır kartı).
- Doğrulama: `npm run check` yeşil, `npm run e2e` 7/7.

### Kararlar
- Kullanıcı: liste "ne zaman"a göre; Özet sekmesiyle açılır; ince ayar cihazda incelemeden sonra.
- [0062](../decisions/0062-takviye-takibi.md) "Ek: Takviyelerim tasarımı".

### Sorunlar ve hatalar
- Bekçi test (`hardcoded-numbers.test.ts`) çoklu kullanım notundaki elle yazılmış yüzdeleri yakaladı; metin kuralın sabitlerinden üretildi.
- Kıyas metni cetveldeki dozu tekrarlıyordu; cetvel çizilince doz cümlesi atlanır.

### Öğrenilenler
- yok (mevcut dersler uygulandı: sayılar sabitten, gözle doğrulama).

### Yayın (rep commit'i `69f43b1`'den sonra, kullanıcı onayı)
- **PWA:** `pwa:build`, `vercel deploy apps/mobile/dist-pwa --project hooplab-app --prod --yes` → `app.hooplab.dev`; `/`, `/me/supplements`, manifest 200; `.env.local`, `package.json`, `.vercel/project.json` 404; `X-Robots-Tag: noindex`; canlı `entry-*.js` yerel derlemeyle aynı.
- **iPhone (EAS update, production, `--platform ios`):** çalışma zamanı `fadc82e…` (0.1.0 (6) derlemesiyle aynı; native modül eklenmedi), update grubu `db55cd9b…`; `app.json` değişmedi. Telefonda ilk soğuk açılışta iner, sonraki açılışta uygulanır.

## Blok 5 — birden çok formlu ürün ve seçmeli bileşenler (2026-12-07 13:39)

### Amaç
Kullanıcı geri bildirimi (cihazda deneme sonrası, "her şey gayet iyi"): magnezyum gibi ürünlerde formları birlikte seçip her formun miktarını aynı anda girmek (aynı takviyeyi üç kez eklememek); B kompleks, D3 + K2, multivitaminde de işi kolaylaştırmak.

### Yapılanlar
- **Şema:** [20261207102428_takviye_form_dozlari.sql](../../supabase/migrations/20261207102428_takviye_form_dozlari.sql): `supplements.form_doses` (`[{form, dose}]`, 2-8 form, birim `dose_unit`; biçim denetimi `private.valid_supplement_form_doses`); kısıt: `form_doses` varken `form` boş ve `dose` tam olarak form miktarlarının toplamı (`private.supplement_form_doses_sum`, numeric). pgTAP 34 madde (toplam 343/343). Bulutta: dry-run, push, eşit (27), advisors yalnız bilinen uyarı, anon 42501.
- **Veri:** [supplement-view.ts](../../apps/mobile/src/data/supplement-view.ts) `formDoses`, `formDosesTotal`; kayıtta dose toplamdan, form boş; tek eleman çok form sayılmaz (testli). Demo magnezyumu iki formlu (sitrat 120 + glisinat 80).
- **Form:** [supplement-edit.tsx](../../apps/mobile/src/app/supplement-edit.tsx): form çipleri çoklu seçim (tek form: tek doz alanı; iki ve fazlası: form başına satır, toplam, toplamla canlı cetvel ve kıyas; her seçili formun miktarı zorunlu); birleşik üründe önce bileşen çipleri, yalnız seçilenlerin alanı (düzenlemede kayıtlı bileşenler seçili gelir).
- **Gösterim:** liste "200 mg · 2 form"; ayrıntı ve özet "200 mg (Sitrat 120 mg + Glisinat / bisglisinat 80 mg)"; koça form adları ("sitrat + malat"; 40 karakteri aşarsa "birden çok form") ve toplam doz (testli, sunucu doğrulamasından geçer).
- **Erişilebilirlik:** `Chip` web'de `aria-checked` taşır (LESSONS'taki RN Web davranışı).
- **Gözle (390×844, demo):** çok formlu magnezyum düzenleme, B kompleks bileşen çipleri ve seçilenlerin alanları; cetvelde "Senin dozun 200 mg" iki satıra kırılıp metne biniyordu: etiket kutusu genişletildi, tek satır.
- Doğrulama: `npm run check` yeşil, pgTAP 343/343, `npm run e2e` 7/7.

- **Yayın** (rep commit'i `c369e26`'dan sonra, kullanıcı onayı): PWA (`app.hooplab.dev`; `/`, `/me/supplements` 200, sır dosyaları 404, `noindex`, canlı `entry-*.js` yerelle aynı) ve iPhone EAS update (`--platform ios`, çalışma zamanı `fadc82e…` derlemeyle aynı, grup `5b193792…`, `app.json` değişmedi).

### Kararlar
- [0062](../decisions/0062-takviye-takibi.md) "Ek: birden çok form ve seçmeli bileşenler": kıyas toplam element miktarıyla (üst sınır toplam içindir); form başına ayrı kıyas yok.

### Sorunlar ve hatalar
- Docker Desktop kapalıydı (gece yeniden başlama); `db:start` önce Docker API hatasıyla düştü, Docker başlatılınca açıldı.
- Cetvel etiketi dar kutuda kırılıp alttaki metnin üstüne biniyordu (düzeltildi).

### Öğrenilenler
- yok.

## Blok 6 — magnezyum uyarısı ve Bugün kartının tasarımı (2026-12-07 14:17)

### Amaç
Kullanıcı bildirimi: çok formlu bir magnezyum ürününde "üst sınırın üstünde" uyarısı çıktı, formlar ayrı girilirken çıkmıyordu (ürün ve doz ayrıntısı `private/journal`). Bugün destesinde kart boş görünüyor (ad sol üstte küçük).

### Yapılanlar
- **Uyarı incelemesi:** hata değil. Formların toplamı EFSA'nın takviye magnezyumu üst sınırını (250 mg/gün, besin dahil değil; dayanak ishal, efsa-2024-mg) aşıyor. Ayrı kayıtlarda her form tek başına kıyaslandığı için toplam aşım görünmüyordu (asıl eksik buydu, Blok 5 çözdü). Kullanıcıya etiketteki değerin tuz ağırlığı mı element mi olduğunu kontrol etmesi söylendi.
- **Doz notu:** form "bir kerede aldığın miktar" diyordu; aralıklar ve üst sınır günlük. [supplement-edit.tsx](../../apps/mobile/src/app/supplement-edit.tsx) notları "günde aldığın toplam; tablet başına yazıyorsa tablet sayısıyla çarp" (tek doz, form başına, bileşen).
- **Kart:** [supplement-card.tsx](../../apps/mobile/src/components/supplement-card.tsx) kart yüzü yeniden: üstte kanıt etiketi ve kalan sayısı, ortada büyük ad (`title2`) ve doz satırı (çok formda "200 mg · Sitrat + Malat + Glisinat", birleşik üründe bileşen sayısı, antrenman / maç günü etiketi), altta yön ipuçları (← Almadım, ↕ Sonra, Aldım →); kart oynayınca ipuçları söner, damga (zeminsiz) yerini alır; "Sonra" damgası ortada. Kart yüksekliği 124 → 188.
- **Gözle (390×844, demo):** kart dinlenik ve sürükleme ortasında (ipucu sönük, damga ve ton görünür, arkadaki kart derinlik verir).
- Doğrulama: `npm run check` yeşil, `npm run e2e` 7/7.

- **Yayın** (kullanıcı onayı): PWA (`app.hooplab.dev`; `/`, `/me/supplements` 200, sır dosyaları 404, `noindex`, canlı `entry-*.js` yerelle aynı) ve iPhone EAS update (`--platform ios`, çalışma zamanı `fadc82e…`, grup `9f87eb89…`, `app.json` değişmedi).
- **Gizlilik kaçağı:** ilk rep commit'i kullanıcının ürün içeriğini ve günlük dozunu rapora ve STATE'e yazdı ve push'landı. Kullanıcı kararıyla (seçenek 2) geçmiş yeniden yazıldı: `filter-branch` ile son üç commit'te o üç satır genel ifadeye çevrildi (yeni kimlikler `00455fc`, `7a747a7` (artık boş), `9536590`; son ağaç öncekiyle birebir aynı), `--force-with-lease` ile push'landı; yerel yedek dal ve `refs/original` silindi. Eski commit GitHub'da kimliğiyle hâlâ açılıyor (sahipsiz nesne); tam temizlik GitHub Destek isteği ister (kullanıcı işi). Ayrıntı `private/journal`'da (LESSONS).

### Kararlar
- Kıyas toplam günlük miktarla (karar 0062 eki, Blok 5); "günde kaç tablet" alanı önerildi, kullanıcı kararı bekliyor (girdi yükü).

### Sorunlar ve hatalar
- İlk denemede damga ipucunu tam örtmüyordu ve koyu zemini tonla uyuşmuyordu; ipuçları sürüklemede sönecek biçimde değiştirildi.

### Öğrenilenler
- yok.

## Blok 7 — güvenlik kontrolü ve Dependabot (2026-12-10 23:03)

### Amaç
Kullanıcı isteği (acil): haftalık denetimin "sarı" sonucu (5 incelenmemiş Dependabot uyarısı) ve 2026-12-07 sızıntısının kopyalanıp kopyalanmadığı; ardından "kritik sızıntı var mı" sorusu.

### Yapılanlar
- **Dependabot (5 açık uyarı):** hepsi geliştirme zincirinde (Expo CLI, Metro, RN hata ayıklayıcı, `@expo/fingerprint`); uygulama paketinde, PWA'da ve Edge Functions'ta yok. Dördü sürüm aralığı içinde `npm update` ile yamalandı (yalnız `package-lock.json`): `cross-spawn` 7.0.6 → 7.1.2 (kritik), `ws` 7.5.13 → 7.5.15 ve 8.23.0 → 8.23.2 (yüksek), `terser` 5.51.2 → 5.51.4, `node-forge` 1.4.3 → 1.4.4. `minimatch` 10.2.6 (orta): yama yalnız 11.0.8'de, `@expo/fingerprint` `^10.2.6` istiyor; gerekçeyle kapatıldı (yalnız geliştirme makinesinde dosya eşleştirme; sonraki SDK yükseltmesinde yeniden bakılır).
- **Tuzak tekrarı:** `npm update` sabit `@expo/require-utils`'i yine 58.0.6'ya çekti; kilitte 58.0.4'e elle döndürüldü, `npm ci` (LESSONS, tekrar tarihi).
- **Doğrulama:** iOS parmak izi önce ve sonra `fadc82e…` (derlemeyle aynı, OTA sürer); `npm run check` yeşil; `npm run e2e` 7/7; web geliştirme sunucusu yeni paketlerle açıldı.
- **Sızıntı kopyası:** fork 0, yıldız 0, izleyen 0; son 14 günde web görüntüleme 0; klonlar (2026-12-07: 96 / 32 tekil) CI işlerinin klonlarıyla uyumlu. Eski commit kimliğiyle hâlâ açılıyor (GitHub Destek isteği kullanıcı işi; kullanıcı önemsiz buldu).
- **Kritik sızıntı taraması (salt okuma):** GitHub secret scanning 0 uyarı (açık, push koruması açık); gizlilik bekçisi tüm geçmiş temiz; bütün geçmişte Anthropic, Supabase secret / service_role JWT, Google API / OAuth, özel anahtar, GitHub, Expo token kalıpları 0; `.env` / `private/` / anahtar dosyası hiç commit edilmemiş; commit e-postaları yalnız GitHub noreply; içerikteki e-posta ve telefon eşleşmeleri yalnız test / şablon / bekçi testleri.

- **GitHub'da:** push sonrası `cross-spawn`, `ws`, `terser`, `node-forge` uyarıları kendiliğinden "fixed"; `minimatch` (#21) "tolerable risk" ile kapatıldı. Bu sırada 2026-12-10'da açılmış 3 yeni uyarı (`css-what` < 8.1.0, orta) çıktı: uygulama paketinde, `react-native-svg` → `css-select` 5 → `css-what` 6.2.2; uygulama `SvgCss` / `SvgXml` / `SvgUri` kullanmıyor (kodda yok, güvenilmeyen CSS ayrıştırılmıyor), `react-native-svg`'nin son sürümü (15.16.2) de `css-select ^5.1.0` istiyor, yama ana sürüm dışında: #25-27 "vulnerable code not used" ile kapatıldı. Açık uyarı 0.

### Kararlar
- `minimatch` uyarısı gerekçeyle kapatıldı (kullanıcı onayı): geliştirme aracı, yama Expo'nun izin verdiği aralığın dışında.
- `css-what` (#25-27) "not used" ile kapatıldı (kullanıcının "Dependabot'a da gir" isteği): zafiyetli yol (SVG içinde CSS ayrıştırma) uygulamada kullanılmıyor; `react-native-svg` `css-select` 6'ya geçince yeniden bakılır.

### Sorunlar ve hatalar
- `npm update` sabit paketi yeniden kırık sürüme çekti (bilinen ders); kilit elle düzeltildi.

### Öğrenilenler
- LESSONS "Expo": `@expo/require-utils` dersine 2026-12-10 tekrarı (`npm update <paket>` da sabiti bozabiliyor).

## Blok 7 sonrası (kayıt dışı iş, 2026-12-10)
- Kullanıcının CV'si için salt okunur bir proje raporu hazırlandı (test, CI, yapay zeka katmanı, maliyet ve güvenlik olguları; `coach:usage` salt okunur). Dosya değişmedi; içerik sohbette.

## Açık kalanlar
- Cihazda deneme: Bugün kartının yeni yüzü, birden çok formlu ürün ve seçmeli bileşenler (yayında); "günde kaç tablet" alanı önerisi kullanıcı kararı bekliyor.
- Titreşim: sonraki TestFlight derlemesine `expo-haptics` (en geç ~2027-02-15).
- Takviye sorusu maliyeti: ilk soru ~0,8 $ tahmin; ilk gerçek soruda ölçülür (soruya göre kaynak seçimi ayrı iş olabilir).
- GitHub Destek: geçmişten çıkarılan commit kimliğiyle açılıyor; kullanıcı önemsiz buldu (isteğe bağlı).
- Dependabot: `minimatch` ve `css-what` uyarıları kapatıldı; sonraki Expo SDK / `react-native-svg` yükseltmesinde yeniden bakılır.

## Sıradaki adım
- Kullanıcının cihazda denemesi ve geri bildirimi; ardından STATE'teki sıra.
