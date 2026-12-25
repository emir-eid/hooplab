# 0063. Koç çağrı sınırları, hesap bayrağı ve ilk hesap

- **Durum:** Kabul edildi
- **Tarih:** 2026-12-25
- **İlgili:** [0032](0032-ai-koc-tasarimi.md), [0037](0037-koc-soru-cevap.md), [0052](0052-haftalik-koc-yorumu.md), [0061](0061-profil-kaynak-spor-cinsiyet.md), [0062](0062-takviye-takibi.md), [oturum raporu](../sessions/2026-12-25-1407-guvenlik-ve-kurulum-denetimi.md)

## Bağlam
2026-12-25 güvenlik denetimi üç açık buldu:
1. Haftalık koç yorumu bitmiş her hafta için yazılabiliyordu, alt sınır yoktu. Deneme sınırı istemciden gelen `weekStart` başına sayılıyordu; eski pazartesiler gönderilerek sınırsız Sonnet çağrısı yapılabiliyordu.
2. Günlük sınırlar (soru, günlük özet, takviye yorumu) "say, modeli çağır, yaz" biçimindeydi; aynı anda gelen isteklerin hepsi sınırı geçiyordu. Gün istemci tarihinden ±1 gün payla alındığı için günlük soru sınırı fiilen üç katına çıkabiliyordu.
3. "İlk girişte şifre değiştir" bayrağı `user_metadata`'daydı; kullanıcı `auth.updateUser({ data })` ile kendisi silebiliyordu.

Ayrıca kurulum denetimi, kendi Supabase'iyle sıfırdan kuran kişinin ilk açılışta davetli rıza ekranını gördüğünü buldu: rıza yalnız 20261116225532 anında var olan hesaplar için doldurulmuştu.

Kısıt: maliyet işlerinde kalite ve doğruluk pazarlık konusu değil; zarar ön ödemeli krediyle sınırlı olsa da kredi bitince koç durur.

## Seçenekler
1. **Uygulama katmanında sıkılaştırma** (Edge Function içinde sayım, istemci tarihi yerine sunucu tarihi): basit, ama aynı anda gelen isteklerde yarış kalır.
2. **Veritabanında atomik hak ayırma** (`claim_coach_call` RPC: kullanıcı × tür başına advisory lock, pencerede sayım, sınırın altındaysa satır ekleme; model çağrısından önce): yarışı kapatır; bir tablo ve bir migration ekler.
3. **Bayrak için RPC ile temizleme**: kullanıcı RPC'yi şifre değiştirmeden çağırıp bayrağı silebilirdi.
4. **Bayrak `app_metadata`'da, temizleme `auth.users` tetikleyicisinde** (yalnız şifre özeti değişince): kullanıcının ayrı bir silme yolu yok.
5. **Rıza için:** ilk hesap sahibidir / sihirbaz sorsun / metni nötrleştir.

## Karar
2, 4 ve "ilk hesap sahibidir" seçildi (rıza için kullanıcı kararı). Koç çağrısından önce `coach_call_claims` tablosunda atomik olarak hak ayrılır (yalnız `service_role`; içerik tutulmaz). Soru, günlük özet ve takviye yorumu sunucunun son 24 saatine göre sayılır; istemci tarihi yalnız içeriği seçer. Haftalık yorum yalnız kullanıcının saat dilimine göre son 2 bitmiş hafta için yazılır (daha eskisi `too_old`), deneme sınırı hafta başına. Şifre bayrağı `app_metadata.must_change_password`'da durur, şifre özeti değişince tetikleyici kaldırır. `profiles` boşken açılan ilk hesap rızalı (`sahip`) başlar; sonrakiler (davetliler) eskisi gibi rıza ekranını görür. Gizlilik politikası bağlantısı `EXPO_PUBLIC_PRIVACY_URL`'den gelir, yoksa gizlenir.

## Sonuçlar
- Akşam üç günlük özet hakkını kullanan, ertesi sabah 24 saat dolmadan yeni özet alamaz (kabul edildi).
- Şifre bayrağı yalnız arayüz kapısıdır; geçici şifreyi bilen biri API'ye yine erişebilir (davet akışında şifre kullanıcıya özel iletildiği için kabul edildi).
- Güncellenmemiş uygulama `too_old` yanıtını genel hata gibi gösterir; PWA ve iPhone güncellemesi aynı gün yayınlandı.
- Yeni bir koç türü eklenirse `coach_call_claims.kind` kısıtı ve RPC çağrısı birlikte güncellenir.
- Yeniden değerlendirme: koç gerçek kullanımda sık "hak bitti"ye takılırsa pencere ya da sınır gözden geçirilir; Supabase Auth ileride kullanıcının yazamadığı bir "şifre değiştir" mekanizması sunarsa tetikleyici kaldırılır.
