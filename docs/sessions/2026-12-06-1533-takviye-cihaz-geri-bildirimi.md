# 2026-12-06 15:33 — takviye cihazda deneme ve geri bildirim

- **Faz:** 4 (son rötuşlar sonrası kapsam genişletme)
- **Durum:** açık (/rep)
- **Model / efor:** Opus 5.5
- **Commit'ler:** `fa9e288` (Blok 1), Blok 2 rep commit'i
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

## Açık kalanlar
- Bugün kartı kaydırmalı deste ("almadım" kaydı için migration).
- Takviyelerim tasarımı (önce maket): bileşen adları iki satıra kırılıyor; iki yeni sayfa notu (çoklu kullanım, antioksidan adaptasyonu) gösterilmiyor.
- Blok 1 ve 2'nin uygulama değişiklikleri telefonda ve PWA'da değil (yayın tasarımdan sonra).
- Takviye sorusu maliyeti: ilk soru ~0,8 $ tahmin (310 bin token önbelleğe yazma); ilk gerçek soruda ölçülür; soruya göre kaynak seçimi ileride ayrı iş olabilir.
- Dependabot: 2026-12-03'te açılan 5 uyarı (`cross-spawn` kritik, `ws` yüksek, `minimatch`, `terser`, `node-forge`) incelenmedi.

## Sıradaki adım
- Bugün takviye kartı, kaydırmalı deste.
