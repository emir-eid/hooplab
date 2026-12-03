# 2026-12-03 17:53 — takviye modülü (literatür, karar, şema, motor, arayüz)

- **Faz:** 4 (son rötuşlar sonrası kapsam genişletme)
- **Durum:** kapandı (/kapat, 2026-12-03 20:51)
- **Model / efor:** Opus 5.5 (literatür ajanları: Opus 5.5, 5 paralel)
- **Commit'ler:** `2b2f440` (Blok 1), `58e6c7d` (Blok 2), kapanış commit'i

## Blok 1 — Aşama A: takviye literatür taraması (20:08)

### Amaç
Kullanıcı Takviye bölümü istedi: kullandığı takviyeleri listeleyebileceği giriş, günlük alındı / alınmadı işareti, takviye ve doza göre olumlu / olumsuz kaynaklı yorum. Ayrıca takviye literatürünün zayıf olduğunu söyledi. Kapsam kararları (kullanıcı, 2026-12-03): günlük işaret Bugün'de kart, liste ve yorumlar Ben → Takviyelerim; giriş kaynaklı katalogdan + serbest metin (serbest olana yorum yok); yorumu motor üretir (dozu kaynaktaki aralıkla kıyaslar, kişisel doz önermez), koç yorumu istek üzerine. Plan: A literatür, B karar kaydı (0062), C şema, D motor, E arayüz, F koç. Bu blok A.

### Yapılanlar
- Tarama: 29 konu, 5 paralel ajan (güçlü kanıtlılar; mikro besin ve eksiklik; omega-3 ve antioksidanlar; toparlanma, tendon, uyku, elektrolit; zayıf kanıtlılar ve kontaminasyon). Kullanıcı kreatin, elektrolit ve kolajeni ayrıca ekletti. PubMed esearch + özet; açık erişimde Europe PMC / NCBI PMC tam metni.
- Bağımsız doğrulama: 97 DOI'nin hepsi Crossref'te başlık ve yılla eşleşti, geri çekme yok (iki Cochrane kaydındaki `update-to` yeni sürüm).
- [Öneri dosyası](../../research/inbox/2026-12-03-takviye.md): 75 kabul, 20 yedek, 3 ret; kullanıcı önerileri toplu onayladı; dosya `işlendi`.
- 75 kaynak dosyası `research/sources/` altında (231 kaynak, 69 kural); kendi özetimiz, okunan metin her dosyada yazılı (yaklaşık yarısı tam metin, hew-butler-2015 hiç okunamadı, sayısız). Kimliğin yılı Crossref `issued` yılıyla eşitlendi (8 dosya yeniden adlandırıldı: ör. `saunders-2016`, `stojanovic-2021`, `miller-2021`).
- Hiçbiri henüz kurala bağlı değil ("Bağlı kurallar: henüz yok, 0062 ile").
- [WATCHLIST](../../research/WATCHLIST.md): "Takviyeler: mikro besin, toparlanma, güvenlik" konusu; ölçüm 45 gün 4, 365 gün 17 sonuç (16'sı ilgili).
- Künye listesi [sources.ts](../../apps/mobile/src/copy/sources.ts) 75 satır.
- Koç tabanı: [kb.ts](../../supabase/functions/_shared/coach/kb.ts) `forProfile` artık yalnız bir kuralın gösterdiği kaynakları koça verir. Eski 156 kaynağın hepsi bir kurala bağlı olduğu için sahibinin koç girdisi bayt bayt aynı (parmak izi testi değişmeden geçti); yeni 75 kaynak koça gitmez, koç maliyeti değişmez. Test eklendi. Koç paketi (`kb-data.ts`) yeniden üretildi; koç fonksiyonları dağıtılmadı (davranış aynı).
- Doğrulama: `validate-sources` çevrimdışı ve `--online` temiz (PubMed 429 alan 4 PMID elle sorgulandı, başlıklar doğru); `npm run check` yeşil.

### Kararlar
- Koçun tabanına yalnız kurala bağlı kaynak girer; bu, takviye kaynaklarının koça ne zaman gideceği tasarımıyla birlikte 0062 içinde kayda geçer (Aşama B).
- Kullanıcının kendi takviye listesi kişisel sağlık verisidir: repoya, rapora ve commit'e girmez; konu listesinde yalnız genel tarama konuları var.

### Sorunlar ve hatalar
- Ajanlar Crossref yılını frontmatter'a yazınca kimlikteki yıl 8 dosyada farklı kaldı (doğrulayıcı ±1 toleranslı olduğu için hata vermedi); toplu yeniden adlandırma ile düzeltildi.
- "Tam metin okundu" diyen dosyaların bir kısmında ajanlar yalnız ilgili bölümleri (doz, sonuç, finansman) taradı; kurala sayı geçirmeden önce sayı kaynak metinde yeniden okunacak (Aşama D).
- Europe PMC tarama sırasında sık zaman aşımına düştü; NCBI PMC yedek oldu.

### Öğrenilenler
- LESSONS "Literatür ve kaynaklar": kaynak kimliğinin yılı Crossref `issued` yılı; çevrimiçi doğrulamada PubMed 429 uyarıdır, elle tekrar sorgulanır.

## Blok 2 — Aşama B: 0062 karar kaydı ve PRODUCT (20:49)

### Amaç
Takviye modülünün kapsamını ve tasarımını karar kaydına geçirmek; kalan dört ürün sorusunu kullanıcıya sormak.

### Yapılanlar
- Kullanıcı kararları (2026-12-03, dördü de önerilen): minerallerde etiketteki element miktarı + form (form yalnız yorumda); birleşik üründe bileşen dozu isteğe bağlı (yalnız kaynaklı üst sınırı olan bileşenler); sıklık her gün / antrenman günü / maç günü / gerektikçe; "Listemi yorumla"da Anthropic'e liste + motor bulguları + 14 günlük alınma oranı gider, günlük sağlık değerleri gitmez.
- [0062](../decisions/0062-takviye-takibi.md): veri modeli (liste ve günlük işaret, satır varsa alındı), katalog kuralları ve beş kanıt sınıfı, motorun doz kıyası (altında / aralıkta / üstünde / üst sınırın üstünde / kıyas yok; mg/kg dozda sabah kilosu; D vitamininde IU ve µg), Bugün kartı (hedef ve seri yok), koç (yalnız kurala bağlı kaynak; takviye kuralları yalnız takviye sorusunda ve istek üzerine yorumda; günde en çok 3), doping uyarısının kontaminasyon kaynakları, profil, uygulama sırası C-F.
- [0038](../decisions/0038-takviye-ve-doping.md) durum satırı "genişletildi: 0062"; kararlar dizini; [PRODUCT](../PRODUCT.md) modül 7, kullanıcı girdileri tablosuna takviye satırı, aday kaynaklar satırı.
- `npm run check` yeşil.

### Kararlar
- [0062 Takviye takibi](../decisions/0062-takviye-takibi.md): liste ve günlük işaret, kaynaklı katalog, motorun doz kıyası, istek üzerine koç yorumu.

### Sorunlar ve hatalar
- yok

### Öğrenilenler
- yok

## Açık kalanlar
- Kişisel gözlem (sahibinin örnek verdiği takviye listesi) private/journal'a kaydedildi.
- Aşama C-F (şema, motor ve katalog kuralları, arayüz, koç yorumu). DATA-INVENTORY (C) ve COSTS (F) o commit'lerde güncellenir.
- Katalog sayıları kurala girmeden önce kaynak metninde yeniden okunur (Blok 1 notu).

## Sıradaki adım
- Aşama C: şema (takviye listesi, günlük işaret; RLS, pgTAP; önce yerel, sonra bulut) ve DATA-INVENTORY.
