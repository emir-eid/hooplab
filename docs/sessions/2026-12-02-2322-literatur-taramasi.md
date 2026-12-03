# 2026-12-02 23:22 — Aralık literatür taraması ve zamanlanmış görevler

- **Faz:** 4
- **Durum:** açık (/rep)
- **Model / efor:** Opus 5.5
- **Commit'ler:** `5911c89` (Blok 1), Blok 2 commit'i

## Blok 1 — Kaçan literatür taraması, davetli işi beklemede (23:22)

### Amaç
2026-12-02 denetiminin iki düşük bulgusunu kapatmak: 2026-11-30 haftalık denetimi ve 2026-12-01 aylık literatür taraması neden zamanında çıkmadı; tarama elle yapılsın. Kullanıcı kararıyla davetli işi beklemeye alınsın (davetli daveti henüz kabul etmedi).

### Yapılanlar
- Zamanlanmış görevler incelendi (`list_scheduled_tasks`, `list_task_runs`): iki görev de açık ve zamanlaması doğru; pazartesi / ayın 1'i uygulama kapalıydı, ikisi 2026-12-01 12:25'te telafi çalıştı. Haftalık denetim raporunu yazdı ([2026-12-02 denetimi](../audits/2026-12-02.md), bu commit'le repoya girdi). Aylık tarama klasörsüz (geçici çalışma alanında) açıldı; klasöre geçiş ve PubMed betiği onaya düştü, reddedildi, PubMed'e istek gitmedi.
- Tarama bu oturumda görev talimatına göre yapıldı: WATCHLIST'teki 12 sorgu, son 45 gün, yayın türü filtresi; 32 sonuç, önceden önerilmiş 4 sonuç elendi; 10 aday seçildi, DOI'leri Crossref'te başlık ve yılla doğrulandı, geri çekme kaydı yok. Çıktı: [research/inbox/2026-12-02.md](../../research/inbox/2026-12-02.md) (durum: bekliyor). `research/sources` ve `rules` değişmedi. Betikler repo dışında (oturumun geçici klasörü).
- STATE: sıradaki işler literatür kararı ve görev ayarı; davetli işi "Beklemede" altına alındı; Otomasyonlar notuna 2026-12-01 eklendi.
- Doğrulama: gizlilik bekçisi `--all` temiz (893 dosya), kaynak doğrulayıcı temiz (152 kaynak, 69 kural).

### Kararlar
- Davetli işi (0061 sıra 6) beklemede; davetli kabul edince sıraya döner (kullanıcı kararı).

### Sorunlar ve hatalar
- Görevin klasörü ve izin modu araçla değiştirilemiyor; kullanıcı görev sayfasından ayarlayacak (Açık kalanlar).
- İlk yazma denemesinde bash heredoc tırnak hatası verdi; dosya Write aracıyla yazıldı.

### Öğrenilenler
- LESSONS: klasörsüz / onay isteyen zamanlanmış görev ilk ağ veya yazma adımında durur, durum yine "succeeded" görünür.

## Blok 2 — Literatür adaylarının kararı ve 4 kaynak (2026-12-03 13:20)

### Amaç
2026-12-02 inbox'taki 10 adayı kullanıcıyla tek tek konuşup karara bağlamak; kabul edilenleri kaynak olarak eklemek, kurallara bağlamak ve koça ulaştırmak.

### Yapılanlar
- Adaylar mevcut kurallarla karşılaştırılarak tek tek konuşuldu: 4 kabul (nitrat, kafein, kontrast su, kreatin), 6 ret (hidrasyon konsensüsü, nöromüsküler antrenman, protein içeceği, tekrarlanan yüklenme etkisi, toparlanma yöntemleri ağ meta-analizi, egzersiz sırasında sıvı); gerekçeler [inbox](../../research/inbox/2026-12-02.md)'ta, durum işlendi.
- Kaynaklar: [szymocha-2026](../../research/sources/szymocha-2026.md), [zhou-2026](../../research/sources/zhou-2026.md), [liang-2026b](../../research/sources/liang-2026b.md), [almeida-2026](../../research/sources/almeida-2026.md) (yalnız PubMed özeti okundu; kendi cümlelerimizle).
- Kurallar: `takviye-kanit` (nitrat artık "kaynak yok" değil; kafein ve kreatin sınırları), `takviye-kanit-fitness` (kreatin sınırları), `toparlanma-yontemi-kanit` (kontrast su). `apps/mobile/src/copy/sources.ts` 4 künye.
- Koç paketi yeniden üretildi (156 kaynak, 69 kural); sahibinin koç girdisi parmak izi testi bilinçli olarak güncellendi (kaynak 122 → 126, kural 51 aynı).
- Bulut: `coach-ask`, `coach-daily`, `coach-weekly` dağıtıldı (`--use-api --yes`); `setup:check` 16/16, girişsiz `coach-ask` 401.
- Doğrulama: `npm run check` yeşil, `research:check:online` temiz.

### Kararlar
- Kullanıcı ilkesi: ayrıntılı ölçüm / girdi isteyen öneri değersiz sayılır (ter oranı, tartı); hidrasyon adayları bu gerekçeyle reddedildi. Kaynak eklemede tercih, koçu sınırlayan ve girdi istemeyen kaynaklar.
- Zayıf kanıtla sıralama veren kaynak (ağ meta-analizi) koçun aşırı iddia riskini artırdığı için alınmadı.

### Sorunlar ve hatalar
- Supabase CLI 3.3.0 gerçek ortama dağıtımda ajan modunda onay istiyor (`HostedMutationConsentRequiredError`); `--yes` ile geçildi (CLAUDE.md §7, LESSONS'taki `--yes` kuralıyla aynı). `--project-ref` 3.x'te kullanımdan kalkıyor, `--remote=<ref>` kullanıldı.

### Öğrenilenler
- yok (yeni ders yok; CLI 3.5.0 çıktı, yükseltme ayrı iş).

## Açık kalanlar
- Kullanıcı: `hooplab-aylik-literatur` (ve gerekirse `hooplab-haftalik-denetim`) görev sayfasında Edit → klasör `E:\HoopLab\code`, onay istemeyen izin modu.
- Koç yeni kaynaklarla canlı denenmedi (ör. soru-cevapta "Pancar suyu işe yarar mı?").
- Davetli işi beklemede.
- Supabase CLI 3.5.0 çıktı (bizde 3.3.0).

## Sıradaki adım
- Zamanlanmış görevlerin klasörü ve izni (kullanıcı).
