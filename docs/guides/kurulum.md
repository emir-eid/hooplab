# HoopLab'i kendi hesaplarınla kurmak

HoopLab merkezi bir servis kullanmaz ([karar 0009](../decisions/0009-herkes-kendi-hesabiyla.md)). Veritabanı kendi Supabase projende, Fitbit / Google Health erişimi kendi Google Cloud projende durur. Veri, kota ve olası ücret senin hesabındadır. Sunucu tarafını kurulum sihirbazı kurar ([karar 0023](../decisions/0023-kurulum-sihirbazi-terminalde.md)). Senin işin hesapları açmak ve birkaç konsol ayarı yapmak.

Yalnız denemek istiyorsan kuruluma gerek yok: uygulamayı aç ve giriş ekranında **Demoyu aç**'a dokun (sentetik veri, sunucusuz).

## Ne kadar tutar?

- Supabase ve Google Cloud için ücretsiz plan yeter.
- AI koç isteğe bağlıdır ve kullandıkça ödenir: sahibin ölçümünde ayda birkaç dolar (yalnız günlük özet ~3,4 $; 5 günlük ilk raporun 30 günlük karşılığı geliştirme denemeleri dahil ~6,1 $).
- Apple Developer Programı yalnız TestFlight yolu için gerekir: yıllık 99 USD.
- PWA barındırma ücretsiz planla yapılabilir (sahibin kullandığı: Vercel Hobby, kişisel kullanım).

Rakamların kaynağı ve tarihi [COSTS](../COSTS.md); fiyatlar değişebilir.

> Windows PowerShell "running scripts is disabled" derse komutlarda `npm` yerine `npm.cmd`, `npx` yerine `npx.cmd` yaz.

## Gerekenler

- Git ve Node.js 22 veya üstü
- Supabase hesabı (ücretsiz plan yeter; hesap başına en fazla 2 aktif ücretsiz proje)
- Fitbit cihazının bağlı olduğu Google hesabı
- iPhone ve App Store'dan **Expo Go**
- AI koç için (isteğe bağlı): Anthropic Console hesabı ve bir API anahtarı ([platform.claude.com](https://platform.claude.com)). Kullanım kadar ödenir, Claude aboneliğinden ayrıdır; ön ödemeli kredi ve kapalı otomatik yükleme harcamaya kesin bir tavan koyar

## 1. Repo

```bash
git clone https://github.com/emir-eid/hooplab.git
cd hooplab
npm install
```

## 2. Supabase projesi

1. [supabase.com/dashboard](https://supabase.com/dashboard) → **New project**. Ad serbest, bölge sana en yakın olan, veritabanı şifresini bir şifre yöneticisine kaydet.
2. Bilgisayarda bir kez CLI girişi yap (tarayıcı açılır):

   ```bash
   npx supabase login
   ```

   Bu giriş hesabındaki tüm projelere tam yetki verir; ortak bir bilgisayarda iş bitince `npx supabase logout`.

## 3. Google Cloud (Fitbit verisi için)

[Google Health bağlantısı rehberinde](google-health-baglantisi.md) §1-4a'yı izle:

- proje
- Google Health API
- OAuth izin ekranı (Testing, kendini test kullanıcısı yap)
- **Web application** istemcisi

Geri dönüş adresi (Authorized redirect URI) şu biçimdedir:

```
https://<supabase-proje-kimligin>.supabase.co/functions/v1/ghealth-callback
```

İsteğe bağlı: izin ekranında Supabase adresi yerine kendi alan adının görünmesi için Google'ın geri döndüğü küçük bir statik sayfa kullanılabilir ([0053](../decisions/0053-alan-adi-ve-google-yayin.md)): sayfayı yayınla (`GHEALTH_CALLBACK_URL` ile `npm run site`), adresini (`https://<alan-adin>/oauth/google/`) Google istemcisine ek geri dönüş adresi ve Supabase secrets'a `GHEALTH_REDIRECT_URI` olarak yaz.

Proje kimliği Supabase panosunda Project Settings → General'da yazar. Emin değilsen 4. adımdan sonra sihirbaz adresi tam olarak yazar.

İstemcinin JSON dosyasını indir ve repo dışında bir klasöre koy. Dosya istemci sırrını içerir: repoya, sohbete veya paylaşılan bir klasöre koyma.

## 4. Kurulum sihirbazı

```bash
npm run setup -- --google-json <indirdigin-json-dosyasinin-yolu>
```

Sihirbaz önce durumu denetler ve bir liste basar. Listedeki her maddenin durumu şu etiketlerden biridir:

- **tamam:** hazır
- **kurulacak:** sihirbaz kuracak
- **atlandı:** isteğe bağlı parça kurulmamış (AI koç, PWA); eksik sayılmaz
- **senin adımın:** konsolda senin yapacağın iş
- **bekliyor:** önceki bir adıma bağlı

Sonra eksikleri tek tek onayına sunarak kurar:

1. Hesabındaki projelerden birini seçtirir ve bu klasörü ona bağlar.
2. Uygulamanın bağlantı değerlerini `apps/mobile/.env.local` dosyasına yazar. Yalnız publishable anahtar yazılır, gizli anahtar asla.
3. Veritabanı şemasını kurar. Önce neyin uygulanacağını gösterir.
4. Google istemci kimliğini ve sırrını Supabase secrets'a yazar.
5. İsteğe bağlı iki şeyi sorar; ikisini de boş geçebilirsin ve bunun için etkileşimli bir terminal gerekir:
   - AI koçun Anthropic API anahtarı (gizli giriş, yazarken yıldız görünür). Supabase secrets'a `ANTHROPIC_API_KEY` olarak yazılır; boşsa koç kapalı kalır.
   - PWA adresi ([aşağıda](#isteğe-bağlı-pwa-iphoneda-ana-ekrandan-bilgisayarsız)). `apps/mobile/.env.local` dosyasına `HOOPLAB_PWA_ORIGIN` olarak yazılır.

   Bu iki soru diğer adımlardan önce gelir.
6. Saatlik senkronun paylaşılan sırrını üretir ve hem Supabase secrets'a hem Vault'a yazar.
7. Vault'a proje adresini yazar.
8. PWA bildirimleri için Web Push (VAPID) anahtar çiftini üretir: üç değer Supabase secrets'a, açık anahtar `apps/mobile/.env.local` dosyasına (`EXPO_PUBLIC_VAPID_PUBLIC_KEY`), çiftin yedeği repo dışına (`../private/push/vapid.json`) yazılır. Sunucuda zaten bir çift varsa yenisini üretmez (telefondaki bildirim aboneliği bozulur).
9. PWA adresi verildiyse PWA'nın Google dönüş adresini (`GHEALTH_WEB_RETURN_URL`) Supabase secrets'a yazar. Sır değil, ayardır; PWA'da Google bağlantısından sonra uygulamaya dönülebilmesi için gerekir.
10. Edge Functions'ı dağıtır (Docker gerekmez).

Denetim ayrıca saatlik senkronun ve 15 dakikalık bildirim zamanlayıcısının açık olduğuna bakar; ikisini de şema kurar.

Sır değerleri ekrana basılmaz. Sihirbazı istediğin kadar yeniden çalıştırabilirsin; yalnız eksik olanı kurar.

## 5. Senin adımların

Sihirbaz bitince "Senin yapman gerekenler" listesini basar. Yeni bir projede genellikle şunlardır:

1. **Giriş hesabın:** Supabase panosu → Authentication → Users → **Add user → Create new user**. E-posta ve şifreni gir, **Auto Confirm User** işaretli olsun.
2. **Yeni kaydı kapat:** Authentication → Sign In / Providers → **Allow new users to sign up** kapalı. Açık kalırsa uygulamanın paketindeki adresi bulan herkes hesap açabilir. E-posta sağlayıcısının kendisi açık kalmalı, yoksa sen de giremezsin.
3. **Google'daki geri dönüş adresi:** sihirbaz farklı bulursa doğru adresi yazar. Google Cloud'da düzelt, JSON'u yeniden indir.

Sonra denetle:

```bash
npm run setup:check
```

Bütün maddeler **tamam** olmalı; kurmadığın isteğe bağlı parçalar **atlandı** görünür, bu da sorun değil. Bu komut hiçbir şeyi değiştirmez; bir şey ters giderse ilk bakılacak yer burası.

## 6. Uygulama

```bash
npm run mobile
```

1. Terminaldeki QR kodu iPhone kamerasıyla okut; uygulama Expo Go'da açılır. iPhone ile bilgisayar aynı Wi-Fi'da olmalı. Farklı bir ağdaysan (mobil veri): bir kez `npm i -g @expo/ngrok@4.1.3`, sonra `npm run mobile:tunnel`; terminalde çıkan `exp://…` bağlantısını telefonda aç.
2. 5. adımda açtığın hesapla giriş yap.
3. **Ben → Google Health → Google Health'e bağlan.** İzin ekranında "Google hasn't verified this app" uyarısı çıkar, çünkü uygulama senin projen. **Advanced → Go to …** seç ve istenen izinlerin hepsini onayla.

Son 90 günün verisi birkaç dakikada gelir, sonra saatte bir kendiliğinden güncellenir.

## İsteğe bağlı: PWA (iPhone'da ana ekrandan, bilgisayarsız)

Aynı uygulamanın web çıktısını kendi adresinde yayınlayıp iPhone'da ana ekrana eklersin. Apple üyeliği ve açık bir bilgisayar gerekmez. Sınırı: titreşim yok ([karar 0054](../decisions/0054-pwa-yedek-yolu.md)). Yayınlanan adres herkese açıktır; veriyi giriş ve RLS korur, bu yüzden 5. adımdaki "yeni kayıt kapalı" ayarı şart.

Önce 4. adım bitmiş olmalı: derleme, sihirbazın `apps/mobile/.env.local` dosyasına yazdığı Supabase değerlerini ve Web Push açık anahtarını (VAPID) ister.

1. **Derle** (repo kökünden):

   ```bash
   npm run pwa:build
   ```

   Çıktı `apps/mobile/dist-pwa` klasöründe statik dosyalardır; `https` veren herhangi bir statik barındırmaya, **alan adının kökünde** yayınlanabilir (alt yol olmaz). Derleme, Vercel için `vercel.json` de yazar; başka bir barındırmada uzantısız adreslerin (`/explain/hrv` → `explain/hrv.html`) çalışmasını sen ayarlarsın.

2. **Yayınla.** Vercel örneği (Hobby planı, kişisel kullanım). Proje adını sen seçersin; `apps/mobile/.env.local` dosyasına `HOOPLAB_VERCEL_PROJECT=<proje-adi>` yazarsan derleme sonunda basılan komutta görünür (yoksa `hooplab-pwa`).

   ```bash
   npx vercel login
   npx vercel project add <proje-adi>
   npx vercel deploy apps/mobile/dist-pwa --project <proje-adi> --prod --yes
   ```

   Komutu repo kökünden çalıştır ve çıktıdaki `Aliased` satırından adresi al. Kendi alan adını istersen: `npx vercel domains add <alan-adi> <proje-adi>`.

3. **Adresi sihirbaza ver.** `apps/mobile/.env.local` dosyasına yolsuz `https` adresini yaz (ya da sihirbaz sorduğunda gir), sonra sihirbazı yeniden çalıştır:

   ```
   HOOPLAB_PWA_ORIGIN=https://<pwa-adresin>
   ```

   ```bash
   npm run setup
   ```

   Sihirbaz `GHEALTH_WEB_RETURN_URL` = `<adres>/me/google-health` yazmayı önerir. Google Cloud istemcisine PWA adresini eklemen gerekmez: Google yine 3. adımdaki Supabase adresine döner, oradan PWA'ya yönlendirilir.

4. **iPhone'da:** adresi Safari'de aç → Paylaş → **Ana Ekrana Ekle**. Ana ekrandaki simgeden aç, giriş yap, Google Health'i bağla.
5. **Bildirimler (Web Push):** ana ekrandaki uygulamada **Ben → Bildirimler**'den hatırlatmayı aç ve izin ver (iOS 16.4 ve sonrası, yalnız ana ekrana eklenmiş uygulamada). **Deneme bildirimi gönder** ile dene. VAPID çiftini sihirbaz üretti; yedeği `../private/push/vapid.json` dosyasında, repoya koyma.

Kod güncellenince 1. ve 2. adımı yeniden çalıştır.

## İsteğe bağlı: TestFlight ile kalıcı kurulum

Expo Go bilgisayar açıkken çalışır. Uygulamayı telefonda kalıcı kurmak için Apple Developer Programı üyeliği (yıllık ücretli) ve bir Expo hesabı gerekir. iOS derlemesi Mac'siz, EAS bulutunda yapılır. EAS komutları repo kökünden `npm run eas -- <komut>` ile çalışır: sarmalayıcı `apps/mobile/.env.local` değerlerini EAS CLI'a verir ([.env.example](../../apps/mobile/.env.example)).

1. `npm run eas -- login`, sonra `npm run eas -- init` ile kendi EAS projeni aç.
2. `init` komutunun `apps/mobile/app.json`'a yazdığı proje kimliğini ve sahibini oradan sil, `apps/mobile/.env.local`'a yaz (`HOOPLAB_EAS_PROJECT_ID`, `HOOPLAB_EAS_OWNER`). Kendi seçtiğin paket kimliğini de ekle (`HOOPLAB_IOS_BUNDLE_ID`).
3. Bu üç değeri ve iki `EXPO_PUBLIC_SUPABASE_*` değerini EAS'ta "production" ortam değişkeni yap (`npm run eas -- env:create`; denetim `npm run eas -- env:list --environment production`). Hepsi herkese açık değerlerdir, sır koyma.
4. **İlk derleme ve TestFlight gönderimi** etkileşimlidir, kendi terminalinde çalıştır:

   ```bash
   npm run eas -- build --platform ios --profile production --auto-submit
   ```

   EAS Apple hesabınla giriş ister (şifre ve doğrulama kodu yalnız terminale), ardından dağıtım sertifikasını, profili, push anahtarını, App Store Connect kaydını ve gönderim anahtarını kendisi kurar. "HoopLab" adı alınmışsa kayda ek bir sonek verir; telefondaki ad değişmez.
5. Sonunda yazdırdığı "ASC App ID" numarasını `apps/mobile/.env.local`'a `HOOPLAB_ASC_APP_ID` olarak yaz. Sonraki gönderimler girişsiz yapılabilir: aynı komuta `--non-interactive` ekle.
6. Telefonda **TestFlight** uygulamasından kur. Bir TestFlight derlemesi 90 gün geçerlidir; en geç üç ayda bir yeniden derle.

Sonradan yalnız JavaScript, stil veya görsel değiştiyse yeni derleme gerekmez: `npm run eas -- update --channel production --environment production --platform ios --message "..."`. Paket, izin, eklenti veya SDK değiştiyse 4. adımı yeniden çalıştır. Ayrıntı ve gerekçe: [karar 0024](../decisions/0024-eas-derleme-ve-guncelleme.md).

## Haftalık

Google, Testing modundaki kişisel projelerde izni 7 günde bir düşürür. OAuth uygulaması "In production"a alınırsa bu sınır kalkar ([karar 0053](../decisions/0053-alan-adi-ve-google-yayin.md), 2026-10-26 ölçüldü). İzin düşerse **Ben → Google Health**'te **Yeniden bağlan** görünür; bir dokunuş yeter.

## Sorun giderme

| Belirti | Bak |
|---|---|
| Giriş ekranında "Bağlantı ayarlanmadı" | `npm run setup` çalışmamış veya `.env.local` sonradan değişmiş. Değer değiştiyse Metro'yu yeniden başlat. |
| Google Health'te "Sunucuda Google Health kurulumu eksik" | `npm run setup:check`. Genellikle Google sırları veya fonksiyonlar eksiktir. |
| `setup:check`'te "Supabase projesi — Proje durumu INACTIVE" | Ücretsiz plan 7 gün istek gelmezse projeyi duraklatır. Panodan **Restore**. |
| İzin ekranında `redirect_uri_mismatch` | Google'daki geri dönüş adresi 3. adımdakiyle harfi harfine aynı olmalı (sonda `/` yok). |

## Geliştirici notu: yerel Supabase

Docker Desktop açıkken sihirbaz yerel yığına karşı da çalışır:

```bash
npm run db:start
npm run setup -- --local --google-json <sentetik-json>
```

Yerel modda sırlar `supabase/functions/.env`'e yazılır (gitignore'lu). Gerçek Google dosyası kendiliğinden okunmaz; sahte Google ile deneme için [SETUP](../SETUP.md) §9 (uygulama sahibinin makine rehberi).
