# 2026-12-20 02:51 — takviye sorusu maliyeti ve "Listemi yorumla" denetçi düzeltmesi

- **Faz:** 4 (son rötuşlar sonrası bakım)
- **Durum:** kapandı (/kapat, 2026-12-20 13:44)
- **Model / efor:** Opus 5.5; Blok 2'de subagent'lar Sonnet (skill: düşük, CLI: orta)
- **Commit'ler:** `a94ab19` (Blok 1), `28c3885` (Blok 2), kapanış commit'i

## Blok 1 — takviye sorusu maliyeti, "Listemi yorumla" denetim işaretleri ve kıyas metni düzeltmesi (02:51)

### Amaç
/ac'deki ilk iş (takviye kapsamlı tabanla ilk gerçek takviye sorusunun maliyeti) ve ardından ikinci alternatif: 2026-12-06'daki tek "Listemi yorumla" yanıtındaki 4 `advice_without_source` işaretinin gösterilen yanıtı etkileyip etkilemediği. Bulunan hatanın düzeltilmesi kullanıcı onayıyla.

### Yapılanlar
- **Maliyet:** `npm run coach:usage -- --ay 2026-12`: Aralık 1-20 toplam 0,871 $ (12-11 ölçümüyle aynı; 30 günlük karşılık 1,31 $). `coach_messages` üzerinde salt okuma (`--remote --read-only`; tarih, sınıf, durum, önbellek token'ı; soru metni okunmadı): 2026-11-25'ten beri iki soru (12-03 takviye, eski taban, `no_source`; 12-05 genel). Takviye kapsamlı tabanla hâlâ gerçek soru yok; ölçüm ilk soruya kaldı. Ücretsiz ön tahmin aracı (`tools/coach-eval/run.ts --dry`) yalnız günlük özeti kapsıyor.
- **Yan bulgu:** son günlük özet ve son check-in 2026-12-05; senkron sağlıklı (son başarılı 2026-12-20 02:17). Özetlerin kesilmesi hata değil, check-in yapılmadığı için (özet check-in'den sonra yazılır, 0033).
- **Denetim işaretleri:** `coach_supplement_reviews` salt okuma: yanıt 13 cümle, işaretli 4 cümlenin (0, 7, 9, 12) hiçbiri `audit.shown`'da değil; kullanıcıya 9 cümle ve "denetimden geçmedi" notu gösterildi. Kaynaksız öneri ekrana çıkmamış.
- **Kök neden:** 4 cümlenin metni yalnız yerelde okundu (repoya ve rapora yazılmadı). 1'i gerçek kaynaksız öneri (doktora danışma; kurala göre doğru düştü). 3'ü motorun doz kıyasının modelce aynen aktarılmış hali; düşmelerinin sebebi bizim blok metnimiz ([supplement-review.ts](../../supabase/functions/_shared/coach/supplement-review.ts) `doseText`): "kaynağın **önerdiği** aralık" ve "(**öneri** değil)" `öner` köküne, "(yalnız takviye **için**)" cümle sonundaki "için" emrine takılıyordu. Aralıklı ya da takviye kapsamlı üst sınırlı her kıyas düşüyordu (sistematik). Sıklık metnindeki "gerektikçe" de `gerek` köküne takılıyordu (modelin aktarmasıyla aynı risk).
- **Düzeltme (denetçi gevşetilmedi):** blok metni değişti: "kaynaktaki doz aralığı", "çalışmalarda denenen aralık …, yalnız çalışma kapsamı", ", besin ve takviye toplamı" / ", yalnız takviyeden gelen miktar", sıklık "ihtiyaç duydukça". Uygulamanın kendi ekran metni (`apps/mobile/src/copy/supplements.ts`) denetçiden geçmediği için değişmedi.
- **Bekçi:** [supplement-review.test.ts](../../supabase/functions/tests/coach/supplement-review.test.ts) "belge: kıyas metni öneri sayılmaz": bütün sıklık × karar × aralık türü × üst sınır türü × kapsam birleşimlerinde blok metni ve her parçası (`.`, `;`, `,` ile bölünmüş) `isAdviceOrInterpretation` = false. Eski "gerektikçe" ve "yalnız takviye için" geri konunca test kırmızı (elle denendi, geri alındı).
- **Doğrulama:** `npm run check` yeşil (araçlar 120, paketler 196, uygulama 269, fonksiyonlar 189; tip denetimi, gizlilik bekçisi 1147 dosya ve geçmiş, kaynak doğrulayıcı 355 / 111).
- **Bulut:** `projects list` tek bağlı proje `hooplab`; değişen modülü diğer koç fonksiyonları yalnız `import type` ile kullanıyor, yalnız `coach-supplements` dağıtıldı (`functions deploy coach-supplements --yes`): v4 → v5, ACTIVE, `verify_jwt=true` korundu. Girişsiz ve sahte jetonlu istek 401. Uygulama derlemesi gerekmez.

### Kararlar
- yok (denetçi kuralı değişmedi; motor metni ona uyduruldu, kalite ilkesi).

### Sorunlar ve hatalar
- Gerçek çağrıyla doğrulanmadı: "Listemi yorumla" ücretli (~0,12 $) ve kullanıcının verisiyle çalışıyor; Claude tetiklemedi. Kullanıcı bir dahaki basışta kıyas cümlelerinin `shown`'a girdiği buluttan salt okumayla kontrol edilir.

### Öğrenilenler
- LESSONS "Claude API (koç)": motorun modele verdiği ve modelin aynen aktaracağı metin denetçinin öneri / emir sözcükleriyle çakışmamalı.

## Blok 2 — kopyalanmış skill güncellemesi ve Supabase CLI 3.7.0 (03:38)

### Amaç
Kullanıcı isteği: STATE'te yapılabilir kalan işleri subagent'larla, her işe uygun model ve eforla yürütmek. Kullanıcının kullanmasını bekleyen iki kontrol (takviye sorusu maliyeti, düzeltilmiş yorum) ve TestFlight derlemesi (mağazaya gönderim, ayrı onay; son tarih ~2027-02-15) bu turda yapılamadı.

### Yapılanlar
- **Skill güncellemesi** (subagent: Sonnet, düşük efor): `animate-expo`, `apple-design`, `review-animations` emilkowalski/skills `afa942f602af8fdd8f3bb4cd7fc984847f3975d3` (2026-12-13) sürümüne, değiştirilmeden (tarball scratchpad'e açılıp kopyalandı); yalnız üç `SKILL.md` değişti, eklenen / silinen dosya yok, lisans MIT. [THIRD_PARTY_NOTICES.md](../../.claude/skills/THIRD_PARTY_NOTICES.md) SHA'ları güncellendi. Kaynaktaki değişiklik: boş çağrıda yalnız karşılama yazma kuralı yumuşadı (#64), vurgu ifadeleri sadeleşti ("absolute", "REQUIRED"; #63), sona kaynağın tanıtım sayfasına bağlantı eklendi. Fark ana oturumda gözden geçirildi.
- **Supabase CLI 3.6.0 → 3.7.0** (subagent: Sonnet, orta efor): sürüm notlarındaki tek kırıcı değişiklik `warehouse enable --install-fdw`'nin kalkması (kullanmıyoruz); `db advisors` artık kullanımdan kalkma notu yazıyor (çalışıyor, çıktı aynı). Yalnız `package.json` ve kilit; kilitte yalnız CLI zinciri (`@supabase/cli-*` 3.7.0; artık gerekmeyen `eciesjs`, `@ecies/ciphers`, `@noble/*` düştü); `@expo/require-utils` 58.0.4'te. Fark ana oturumda gözden geçirildi.
- **Doğrulama (CLI):** `config validate` geçerli; yerel yığın `stop` + `db:start`; pgTAP 348/348; `setup:check` bulut 16/16, yerel 10/10; `migration list --remote` 28 eşit; `db advisors --remote` yalnız bilinen sızan şifre uyarısı; `npm run check` yeşil; e2e 7/7. Bulutta yazma yok.

### Kararlar
- yok

### Sorunlar ve hatalar
- yok

### Öğrenilenler
- LESSONS "Supabase" CLI satırına 3.7.0 notu.

## Açık kalanlar
- Takviye kapsamlı tabanla ilk gerçek soruda maliyet ölçümü (kullanıcı soru sorunca).
- Düzeltmeden sonraki ilk "Listemi yorumla" yanıtında kıyas cümlelerinin gösterildiğinin kontrolü (buluttan salt okuma).
- Sonraki TestFlight derlemesi (`expo-haptics`, en geç ~2027-02-15); davetli daveti kabul etmedi (beklemede); GitHub Destek isteği isteğe bağlı.

## Sıradaki adım
- STATE'teki ilk iş: ilk gerçek takviye sorusunda maliyet ölçümü ve düzeltmeden sonraki ilk takviye yorumunun kontrolü (ikisi de kullanıcı kullanınca); şu an yapılabilir başka iş yok; sonraki TestFlight derlemesi en geç ~2027-02-15 (ayrı onay).
