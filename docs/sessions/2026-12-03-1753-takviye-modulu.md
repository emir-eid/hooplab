# 2026-12-03 17:53 — takviye modülü (literatür, karar, şema, motor, arayüz)

- **Faz:** 4 (son rötuşlar sonrası kapsam genişletme)
- **Durum:** açık (/rep)
- **Model / efor:** Opus 5.5 (literatür ajanları: Opus 5.5, 5 paralel)
- **Commit'ler:** (Blok 1 commit'i bu raporla birlikte)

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

## Açık kalanlar
- Aşama B-F (karar 0062, şema, motor, arayüz, koç yorumu).
- Takviye kaynakları kurallara bağlanınca koç tabanına girer; soru-cevap maliyeti etkisi 0062'de ele alınır.

## Sıradaki adım
- Aşama B: 0062 karar kaydı (takviye takibi, doz kıyası, koçun takviye kaynakları) ve PRODUCT modül 7.
