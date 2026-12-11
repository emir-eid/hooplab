# 0062. Takviye takibi: liste ve günlük işaret, kaynaklı katalog, motorun doz kıyası, istek üzerine koç yorumu

- **Durum:** Kabul edildi
- **Tarih:** 2026-12-03
- **İlgili:** [0038](0038-takviye-ve-doping.md) (takviye ve doping; bu karar onu genişletir), [0032](0032-ai-koc-tasarimi.md), [0037](0037-koc-soru-cevap.md), [0036](0036-mac-gunu-isareti.md) (maç günü), [0029](0029-beslenme-ve-hidrasyon.md) (gün tipi, kilo), [0061](0061-profil-kaynak-spor-cinsiyet.md) (profil), PRODUCT §3 modül 7, oturum raporu [2026-12-03 takviye modülü](../sessions/2026-12-03-1753-takviye-modulu.md), literatür [inbox 2026-12-03](../../research/inbox/2026-12-03-takviye.md)

## Bağlam
Takviye şimdiye kadar yalnız koça soru sorulunca konuşuluyordu (0038): kaynak 4 bildirge ve bir meta-analiz, kişisel doz yok. Kullanıcı (2026-12-03) üç şey istedi: (1) kullandığı takviyeleri girebileceği bir liste, (2) günlük alıp almadığını işaretleyeceği bir liste, (3) takviye ve doza göre olumlu / olumsuz, kaynaklı yorum. Takviye literatürünün zayıf olduğunu da söyledi; aynı gün 29 konuda tarama yapıldı ve 75 kaynak eklendi (Aşama A).

Kısıtlar: sayıları kod hesaplar, her eşik bir kurala ve kaynağa bağlıdır (CLAUDE.md §3); teşhis ve kişisel reçete yok; takviyede her zaman doping uyarısı; girdi yükü düşük (kullanıcı ayrıntılı ölçüm girmez); alt çubukta zaten 5 sekme var; koçun soru-cevabı tabanın tamamını okur, taban büyürse her sorunun maliyeti artar.

## Seçenekler
Yer:
1. **Bugün'de günlük işaret kartı, Ben → Takviyelerim'de liste ve yorumlar.** Günlük iş tek dokunuş; yönetim nadiren.
2. Ayrı 6. sekme: iOS'ta bir sekme "Diğer"e düşer.
3. Koç sekmesinin içinde: günlük işaret için her gün Koç'a girmek gerekir.

Giriş:
1. **Kaynaklı katalogdan seçim + serbest metin.** Katalog dışı takviyeye yorum yapılmaz, yalnız "kaynak yok" ve doping uyarısı.
2. Yalnız serbest metin: eşleştirme zayıf, kaynaklı yorum güvenilmez.
3. Yalnız katalog: katalog dışı ürün hiç girilemez.

Yorum:
1. **Motor kıyaslar, kişisel öneri yok; koç yorumu istek üzerine.** Motor girilen dozu kaynaktaki aralıkla ve resmi üst sınırla kıyaslar, sabit kaynaklı metin gösterir.
2. Yalnız kanıt düzeyi, doz kıyası yok (0038 olduğu gibi).
3. Her açılışta koç yorumu: maliyet ve denetim yükü.

Mineral dozu:
1. **Etiketteki element miktarı + form.** Üst sınırlar element üzerinden tanımlı (efsa-2024-mg); form yalnız yorumda kullanılır.
2. Tuz ağırlığı + form, uygulama çevirir: çevirme oranı yalnız oksit ve treonat için kaynaklı (blancquaert-2019, efsa-2024-mg); sitrat ve glisinatta yapılamaz.

## Karar
Hepsinde birinci seçenek (kullanıcı kararı, 2026-12-03). Ayrıntılar:

**Veri.** Kullanıcının takviye listesi ve günlük işaretler Supabase'te, RLS arkasında, yalnız kullanıcının kendi satırları (0015). Liste satırı: katalog kimliği ya da serbest ad (ikisinden biri), isteğe bağlı form, doz ve birim, birleşik üründe isteğe bağlı bileşen dozları, sıklık (her gün / antrenman günü / maç günü / gerektikçe), arşiv anı. Günlük işaret: takviye + gün; satır varsa o gün alındı (maç günü işaretindeki gibi), işaret kaldırılınca satır silinir. Doz kıyası ve yorum saklanmaz, her gösterimde hesaplanır. Kişisel sağlık verisidir: repoda, demoda (yalnız sentetik) ve koça istenmeden giden değerlerde yok.

**Katalog ve kurallar.** Katalog `research/rules/` içinde bir kural dosyasıdır; her kalem bir kural: ad ve eş adlar, formlar, birim, kanıt sınıfı, doz aralığı ve üst sınır (varsa), olumlu ve olumsuz bulgular, güvenlik notları; her sayı ve her cümle kaynak kimliğine bağlı. Kanıt sınıfları:
- *Performans için iyi kanıt* (IOC + ISSN): kreatin, kafein, bikarbonat, beta-alanin, nitrat.
- *Eksiklikte anlamlı, kan değeri gerekir*: D vitamini, demir (ve onların birleşikleri). Uygulama kan değeri sormaz; yorum "eksiklik varsa yararlı, ölçüm için doktor" der.
- *Sınırlı ya da karışık kanıt*: omega-3, kolajen, vişne, melatonin, ashwagandha, magnezyum, CoQ10.
- *Yarar gösterilmedi*: BCAA (yeterli proteinde), glutamin, ZMA, bromelain, alfa lipoik asit, B kompleks ve multivitamin (beslenmesi yeterli olanda), K2 (sporcuda D3 + K2 için çalışma yok).
- *Güvenlik notu*: ashwagandha (karaciğer hasarı vaka serisi), yüksek doz çinko (bakır eksikliği), gereksiz demir, B6 (nöropati, üst sınır), yüksek doz C ve E vitamini (adaptasyonu körleştirebilir), birleşik pre-workout / kilo verme / "testosteron artırıcı" ürünler (kontaminasyon riski en yüksek kategoriler).

**Doz kıyası (motor, `packages/engine`).** Sonuç şunlardan biri: *kaynaktaki aralığın altında*, *aralıkta*, *aralığın üstünde*, *resmi üst sınırın üstünde*, *üst sınırın altında* (kaynakta aralık yok, yalnız üst sınır var: D vitamini, demir, magnezyum gibi; bu bir öneri değildir; Aşama D'de eklendi), *kıyas yok* (doz girilmemiş, kaynakta aralık yok, serbest metin ya da mg/kg dozda kilo yok). mg/kg dozlar (kafein, bikarbonat, kreatin 0,1 g/kg) en son sabah kilosuyla hesaplanır. Minerallerde kıyas element miktarı üzerinden. Birleşik üründe yalnız dozu girilen bileşen kıyaslanır. D vitamininde IU ve µg kabul edilir (1 µg = 40 IU, efsa-2023-d). Metin hiçbir zaman "şu kadar al", "bırak" ya da "artır" demez; aralık dışında "doktorun ya da diyetisyeninle konuş" der. Üst sınır aşımı uyarı rengiyle gösterilir ama tıbbi değerlendirme değildir. Sayıların hepsi kurala girmeden önce kaynak metninde yeniden okunur.

**Günlük işaret.** Bugün kartında yalnız o gün alınması gerekenler: her gün olanlar; antrenman günü olanlar o gün seans kaydı ya da antrenman gün tipi varsa; maç günü olanlar maç işareti varsa. "Gerektikçe" olanlar kapalı ayrı satırda. Kart sayıyı saymaz, hedef ya da seri ("streak") göstermez.

**Koç.**
- Koçun tabanına yalnız bir kuralın gösterdiği kaynak girer (2026-12-03, `forProfile`); kurala bağlanmamış kaynak koça gitmez. Eski kaynakların hepsi bağlı olduğu için sahibinin koç girdisi değişmedi.
- Takviye katalog kuralları ve kaynakları yalnız takviye sorusunda (`supplement` sınıfı) ve "Listemi yorumla" isteğinde modele gider; kapsamdaki (`in_scope`) sorular ve günlük / haftalık özet onları görmez. Böylece takviye tabanının büyümesi takviye dışı soruların maliyetini değiştirmez.
- "Listemi yorumla" (Ben → Takviyelerim): yalnız kullanıcı isteyince; Anthropic'e takviye adları (serbest adlar dahil), dozlar, formlar, sıklık, motorun kıyas sonucu ve son 14 günde alınma oranı gider; HRV, uyku, yük gibi günlük sağlık değerleri gitmez. Günde en çok 3 yorum; tahmini ~0,15 $ / yorum (Aşama F'de ölçülür). Yanıt soru-cevapla aynı denetimden geçer (her cümle kaynağa ya da motor sonucuna alıntılı, kişisel doz yok), doping uyarısı kodla eklenir.

**Doping uyarısı.** Takviyelerim sayfasında ve her koç takviye yanıtında sabit metin (0038), artık kontaminasyon sıklığına da dayanır (al-saad-2026, geyer-2004; ~%9-15). Metin WADA listesine ve bağımsız test edilmiş ürüne yönlendirir; sertifikanın riski sıfırlamadığını söyler (mancin-2026).

**Profil.** Katalog iki profilde de aynı; basketbol / takım sporuna özgü bulgular (ör. stojanovic-2021, ge-2026) fitness profilinde gösterilmez ya da genel kaynakla değiştirilir (0061 sürüm kuralları).

**Uygulama sırası.** C şema (RLS, pgTAP), D katalog kuralları ve motor (testli), E arayüz (Ben → Takviyelerim, Bugün kartı, demo, 390×844), F koç yorumu ve dağıtım.

## Sonuçlar
- 0038'in "kişisel doz yok" ilkesi korunur ama genişler: uygulama artık kullanıcının dozunu kaynaktaki aralıkla kıyaslar; yine de doz önermez.
- Kabul edilen sınırlar: kan değeri girilmediği için D vitamini ve demirde yorum koşulludur; etiketteki element miktarı yanlış girilirse kıyas yanlış olur (alan adı ve ipucu bunu söyler); çinko üst sınırının DOI'li birincil kaynağı yok, ikincil aktarımla kullanılır ve kaynak satırında belirtilir; formlar arası emilim farkı için insan çalışması az, form yorumu temkinli.
- Yeni veri türü: takviye listesi ve günlük işaret (DATA-INVENTORY ve COSTS Aşama C ve F'de güncellenir).
- Koç maliyeti: takviye sorularında taban büyür (Aşama F'de ölçülür); takviye dışı sorular ve günlük özet etkilenmez.
- **Yeniden değerlendirme:** takviye yorumu sık "kıyas yok" dönerse katalog doz alanları gözden geçirilir; aylık taramada (WATCHLIST "Takviyeler: mikro besin...") yeni konsensüs ya da üst sınır görüşü gelirse kural güncellenir; WADA listesi veya IOC uzlaşısı güncellenirse doping metni; takviye soruları "kaynak yok" ile dönüyorsa yeni tarama.

## Ek: Aşama C-D (2026-12-05)
- **Şema:** `supplements` (katalog kimliği ya da serbest ad, form, doz + birim birlikte, bileşenler, sıklık, arşiv) ve `supplement_intakes` (takviye + gün; işaret yalnız kendi takviyesine konur, yabancı anahtar RLS'yi aştığı için politika takviyenin sahibini de denetler). Birimler `g, mg, ug, iu, ml, mmol`; birimler ve sıklıklar motorla aynı (`rules-sync` testi). Migration `20261204231021_takviye.sql`, pgTAP `takviye.test.sql` (24 madde; politika gevşetilince kırıldığı görüldü).
- **Katalog:** `research/rules/takviye-katalog.json`, 32 kalem (5 performans, 3 eksiklik, 9 sınırlı, 12 yarar gösterilmedi, 3 yüksek riskli kategori); motor verisi `tools/research/supplement-catalog.mjs` ile üretilir (`packages/engine/src/supplement-catalog-data.ts`). Aralık iki türlü: kaynağın önerisi ya da çalışmalarda denenen (öneri değil); üst sınır dört türlü: resmi UL, resmi güvenli düzey (demir), gözlenen güvenli düzey (koenzim Q10), güvenlik kaygısı doğurmayan düzey (omega-3). Birden çok bant varsa (kreatin 3-5 g ya da 0,1 g/kg) kıyas bantların kapsadığı en geniş aralıkla yapılır.
- **Sayılar** kurala girmeden önce kaynak metninde yeniden okundu (2026-12-05, oturum raporu). Sonuçları: omega-3 için tutum bildirgesinde genel doz önerisi yok, aralık konmadı; ISSN antioksidan bildirgesinin tablosundaki koenzim Q10 aralığının öneri mi çalışma kapsamı mı olduğu belirsiz, kullanılmadı; vişnede ISSN önerisi (60-90 mL seyreltilmiş konsantre) kullanıldı.
- **Koç:** katalog dosyası `coach_scope` alanı taşır; koç paketi (`coach-kb.mjs`) onu Aşama F'ye kadar almaz. Sahibinin koç girdisi değişmedi (parmak izi aynı). `guest-2021` kaynağının "Uygulamada kullanılan sayılar" bölümü ("uygulama doz hesaplamaz") koçun tabanında olduğu için Aşama F'de, koç dağıtımıyla birlikte güncellenir.

## Ek: Aşama E (2026-12-05)
- **Ekranlar:** Ben → Takviyelerim (liste: doz özeti, sıklık, kısa kıyas sonucu; her zaman görünen doping uyarısı), ayrıntı (kanıt sınıfı, doz kıyası, girilen bileşenlerin ayrı kıyası, profile göre süzülmüş kaynaklı bulgular; düzenle, listeden çıkar = arşiv), ekle / düzenle formu (katalog araması ya da katalog dışı ad, form, doz ve birim, bileşen dozları, sıklık), Bugün kartı (o gün alınacaklar, tek dokunuş; "Gerektikçe" kapalı satır; sayı, hedef, seri yok). Demo beş sentetik kalem.
- **Antrenman günü** Bugün kartında: o gün seans kaydı ya da gün tipi antrenman / yüksek; maç günü: maç işareti.
- **Doping uyarısı:** koçtaki sabit metin (0038) + kontaminasyon sıklığı (yaklaşık %9-15) + sertifikanın güvence olmadığı. Oran ayrı kural dosyasında (`rules/takviye-sayfa.json`, `takviye-kontaminasyon-sikligi`); dosya `coach_scope` taşır, koç paketine Aşama F'ye kadar girmez.
- **Metin:** kilo başına aralıkta kullanılan kilo yazılır; doz alanı olmayan kategoride (pre-workout vb.) liste sonucu bileşen üst sınırı aşıyorsa o, değilse "Yüksek riskli". Üst sınır aşımı uyarı rengiyle, "tıbbi değerlendirme değil" notuyla.
- **Bulut:** migration `20261204231021_takviye` 2026-12-05'te buluta gitti (advisors temiz, anon 42501). Yeni ekranlar iPhone ve PWA'ya Aşama F ile birlikte yayınlanır (kullanıcı kararı).

## Ek: Aşama F (2026-12-05)
- **Kapsamlı taban:** `coach_scope` taşıyan kural dosyaları (takviye kataloğu, `takviye-sayfa`) pakete `scope` alanıyla girer; `forProfile(kb, profil, 'supplement')` yalnız takviye kapsamlı istekte onları ve kaynaklarını ekler. Kapsamsız istekte (günlük özet, haftalık yorum, kapsamdaki soru) girdi değişmez; `guest-2021`'in sayılar bölümü güncellendiği için sahibinin parmak izi gerekçesiyle yenilendi.
- **Takviye sorusu** (`supplement` sınıfı): takviye kapsamlı tabanla (198 kaynak) ve ek sistem kurallarıyla yanıtlanır (kişisel doz yok; olumsuz bulgu ve güvenlik notu da söylenir; eksiklik takviyesinde kan değeri için doktor). Doping uyarısı eskisi gibi uygulamada.
- **"Listemi yorumla":** `coach-supplements` Edge Function, `coach_supplement_reviews` tablosu (sahibi okur, yalnız fonksiyon yazar; pgTAP). Uygulama listeyi ve motorun kıyasını gönderir (kıyas birimi aralık / üst sınırla aynı; model birim çevirmez); "son 14 günde alınma oranı" yerine işaretlenen gün sayısı gider, çünkü oran sıklığa göre değişir ve model hesap yapmaz. Yalnız listedeki katalog kalemlerinin ve doping / kontaminasyon kurallarının kaynakları gider (tabanın tamamı değil, önbellek yok). Katalog kalemi yoksa model çağrılmaz (`no_source`). Yanıt soru-cevap denetçisinden geçer; doz cümleleri "Takviye listen" belgesine alıntılıdır. Günde en fazla 3.
- **Maliyet:** tahmin (COSTS); ilk gerçek yorum ve takviye sorusunda ölçülür.

## Ek: cihaz geri bildirimi (2026-12-06)
- Kullanıcı modülü iPhone'da denedi ([rapor](../sessions/2026-12-06-1533-takviye-cihaz-geri-bildirimi.md)). Kararlar:
- **Form adı:** katalogda küçük harfle kalır (kayıtlı değerle eşleşme), ekranda ilk harf Türkçe kurala göre büyütülür (`formLabel`).
- **Magnezyum:** "kompleks (birden çok form)" formu; tek forma bağlı bulgu yok, form yorumu zaten temkinli.
- **Birleşik B vitamini:** B1, B2, B3, B5, B7, B12 kaynaklı katalog kalemi olarak eklenecek; resmi üst sınırı olmayan bileşende kıyas "üst sınır belirlenmemiş" der (motor bugün de böyle).
- **Bugün kartı:** satır listesi yerine kaydırmalı deste (sağ: aldım, sol: almadım, yukarı / aşağı: sonra sor, bir sonraki açılışta yeniden gelir); düğmeli eşdeğeri zorunlu (ekran okuyucu). **"Almadım" kaydedilir** (kullanıcı kararı): o gün yeniden sorulmaz, koç yorumuna "işaretlenen gün" yanında "almadım" günü de doğru gider. Şema değişikliği gerekir.
- **Sıra:** kullanılan takviyeler için derin araştırma (performans, güç, toparlanma, elit / basketbol, zamanlama, etkileşim, doping riski) → kaydırmalı deste → Takviyelerim tasarımı (önce maket).

## Ek: derin tarama (2026-12-06)
- Katalogdaki 11 kalem için performans, güç, toparlanma, elit / basketbol, zamanlama, etkileşim, güvenlik ve doping odaklı tarama ([inbox](../../research/inbox/2026-12-06-takviye-derin.md)); kullanıcı 124 kaynağın hepsini onayladı (355 kaynak, 111 kural). Bulgular yeniden yazıldı; her sayı atıf yapılan kaynakta.
- **Üst sınır belirlenemedi:** resmi kurumun veri yetersizliğinden üst sınır koyamadığı kalemde `upper_not_set` (B1, B2, B5, biotin, B12, K2, alfa lipoik asit); aralık da yoksa motor `upper_not_set` gerekçesiyle kıyas yapmaz, metin "bu, her dozun güvenli olduğu anlamına gelmez" der. Kurumun hiç değerlendirmediği kalemde (kolajen, ashwagandha) yok. Kreatinde 3 g/gün (BfR) bir değerlendirme düzeyi, üst sınır değil: bulgu olarak.
- **B vitaminleri:** yedi yeni kalem; niasin iki kalem (nikotinamid 900 mg, nikotinik asit 10 mg; AB üst sınırı, yalnız takviye); formu yazmayan "niasin" ihtiyatla nikotinik aside eşlenir. B kompleks 9 bileşen; multivitamin 12 bileşen (veritabanı sınırı; nikotinik asit yok, multivitaminlerde B3 çoğunlukla nikotinamid).
- **Kolajen aralığı:** IOC'nin 5-15 g jelatin + C vitamini (maughan-2018); önceki 15-30 g tek anlatı derlemesine dayanıyordu.
- **Sayfa kuralları:** `takviye-coklu-kullanim`, `takviye-antioksidan-adaptasyon` koçun takviye kapsamına girer; Takviyelerim'de gösterimi tasarım işinde karara bağlanır.
- **Koç maliyeti:** takviye kapsamlı taban ~310 bin token; ilk takviye sorusu ~0,8 $ (COSTS). Kalite kısılmadı; soruya göre kaynak seçimi ayrı iş olarak düşünülebilir.

## Ek: kaydırmalı deste (2026-12-06)
- **Bugün kartı:** kararı verilmemiş ve ertelenmemiş takviyeler deste; sağa kaydır aldım, sola almadım, yukarı / aşağı sonra sor. Bırakışta izdüşüm yatayda kart genişliğinin %35'ini, dikeyde 90 pt'yi geçerse karar; kart o yönde en az 32 pt gitmiş olmalı (merkeze geri bırakmak karar değil). Her yönün düğmesi ve ekran okuyucu eylemi var. Hareketi Azalt: kart uçmaz, solar.
- **"Almadım":** `supplement_intakes.status` (`taken` | `skipped`, varsayılan `taken`); yalnız durum güncellenir, karar kaldırılınca satır silinir. "Listemi yorumla" 14 günde alındı ve alınmadı günlerini ayrı alır (`skippedDays`, isteğe bağlı).
- **"Sonra sor":** kayıt yok; uygulama oturumunda bellekte, arka plandan dönünce yeniden sorulur; özet satırında "Şimdi sor".
- **Deste bitince:** tek satır özet; açılınca satır başına Almadım / Aldım; seçiliye yeniden dokunmak kararı kaldırır. "Gerektikçe" desteye girmez.
- **Titreşim yok:** `expo-haptics` native modül, yeni TestFlight derlemesi ister (OTA ile gitmez); sonraki derlemede karar anında hafif darbe eklenir.

## Ek: Takviyelerim tasarımı (2026-12-07)
- Maket `design/maketler/takviyelerim.html`. Tek cesur öğe **doz cetveli**: kaynağın aralığı yeşil şerit, resmi üst sınır kırmızı çentik, girilen doz işaretçi; geometri motorun kıyasından (`data/dose-ruler.ts`), aralık ve üst sınır yoksa cetvel çizilmez ("sınır yok").
- **Liste** "ne zaman"a göre gruplu (kullanıcı kararı); satırda küçük cetvel ve kanıt noktası (renk + etiket), üst sınır aşımı kırmızı işaret; en az iki takviyede çoklu kullanım notu (`takviye-coklu-kullanim`).
- **Ayrıntı:** büyük cetvel; bulgular sekmeli (Özet: her gruptan katalog sırasıyla ilk bulgu; Yararı = olumlu; Sınırları = karışık, olumsuz, bilgi; Güvenlik); antioksidan kalemlerinde uyum notu (`takviye-antioksidan-adaptasyon`).
- **Form:** bileşen satırı kısa ad + açıklama, canlı küçük cetvel; doz ve üst sınırı aşan bileşen için canlı büyük cetvel.

## Ek: birden çok form ve seçmeli bileşenler (2026-12-07)
- **Birden çok formlu ürün** (ör. magnezyum sitrat + glisinat): formlar birlikte seçilir, form başına element miktarı girilir (`supplements.form_doses`); `dose` toplamdır (veritabanı kısıtı), `form` boştur. Kıyas toplamla yapılır, çünkü resmi üst sınır toplam element içindir; form başına ayrı kıyas yok. Koça form adları ve toplam gider.
- **Birleşik ürün:** önce üründeki bileşenler seçilir, yalnız onların miktarı sorulur.

## Ek: günde kaç tablet (2026-12-11)
- **Sorun:** etiket miktarı tablet / kapsül / ölçek başına yazar; formda günlük toplamı kullanıcı elle çarpıyordu (cihaz geri bildirimi, kullanıcı kararı 2026-12-11).
- **Karar:** formda isteğe bağlı "Günde kaç tablet" alanı (0,5 adım, en çok 20; veri girişi sınırı, bilimsel eşik değil). Adet girilince doz, form ve bileşen alanlarına etiketteki gibi tek tabletin miktarı yazılır; günlük toplamı uygulama hesaplar ve canlı gösterir.
- **Saklama:** `dose`, `form_doses` ve `components` yine **günlük toplamdır**; `supplements.servings_per_day` yalnız gösterim ve düzenleme içindir (tablet başı = günlük / adet). Bu yüzden motorun kıyası, koçun girdisi (parmak izi) ve veritabanındaki toplam kısıtı değişmedi. Adet ancak bir miktarla yazılır (kısıt).
- **Gösterim:** liste "200 mg · 2 tablet", ayrıntı ve Bugün kartı "... · günde 2 tablet". Kapsül ve ölçek de "tablet" diye anılır; formdaki not söyler.
- Kayan nokta artığı (0,1 + 0,2) veritabanının numeric toplam kısıtını bozabileceği için gönderilen miktarlar 6 ondalığa yuvarlanır.
