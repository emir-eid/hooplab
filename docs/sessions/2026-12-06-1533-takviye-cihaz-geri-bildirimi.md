# 2026-12-06 15:33 — takviye cihazda deneme ve geri bildirim

- **Faz:** 4 (son rötuşlar sonrası kapsam genişletme)
- **Durum:** açık (/rep)
- **Model / efor:** Opus 5.5
- **Commit'ler:** Blok 1 rep commit'i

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

## Açık kalanlar
- Takviye araştırması (kullanılan takviyeler ve B vitaminleri; liste `private/journal/2026-12-06-1606-takviye-cihaz-geri-bildirimi.md`).
- Bugün kartı kaydırmalı deste ("almadım" kaydı için migration).
- Takviyelerim tasarımı (önce maket).
- Gerçek takviye çağrılarının maliyet ölçümü (`coach:usage`).
- Blok 1'in değişiklikleri telefonda ve PWA'da değil.

## Sıradaki adım
- Takviye araştırması.
