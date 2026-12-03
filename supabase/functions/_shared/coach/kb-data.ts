// OTOMATİK ÜRETİLDİ: node tools/research/coach-kb.mjs. Elle değiştirme; kaynak research/sources ve
// research/rules (kendi özetlerimiz, telifli metin yok). Karar 0032.

import type { KbRule, KbSource } from './kb.ts';

export const kbSources: readonly KbSource[] = [
  {
    "id": "ackerman-2023",
    "title": "Methodology for studying Relative Energy Deficiency in Sport (REDs): a narrative review by a subgroup of the International Olympic Committee (IOC) consensus on REDs",
    "authors": [
      "Ackerman KE",
      "Rogers MA",
      "Heikura IA",
      "Burke LM",
      "Stellingwerff T",
      "Hackney AC",
      "Verhagen E",
      "Schley S",
      "Saville GH",
      "Mountjoy M",
      "Holtzman B"
    ],
    "year": 2023,
    "type": "narrative-review",
    "doi": "10.1136/bjsports-2023-107359",
    "pmid": "37752010",
    "journal": "British Journal of Sports Medicine",
    "population": "REDs araştırmaları (IOC REDs konsensüsünün alt grubu)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- REDs üzerine bilginin çoğu sınırlı çalışmalardan çıkarılmış ya da aktarılmış; standart ölçüm protokolü olmadığı için çalışmalar karşılaştırılamıyor.\n- Temel terimlerin tanımı, çalışma tasarımları, kan ölçümleri ve REDs sonuçlarının nasıl ölçüleceği \"tercih edilen\", \"kullanılan ve önerilen\" ve \"olası\" yöntemler diye sınıflanıyor.\n- Amaç, araştırma yöntemini standartlaştırıp önleme, tanı ve tedaviyi güçlendirmek.\n\n## Uygulamada kullanılan sayılar\n\nSayı kullanılmıyor. Enerji yeterliliği öğün kaydıyla da hesaplanmıyor: alımın yanında egzersiz harcaması ve yağsız kütle gerekir, bunların ölçümü araştırmada bile standart değil (karar 0030).\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| — | — | — |\n\n## Sınırlılıklar\n\n- Anlatı derlemesi; araştırma yöntemi rehberi, sahada kullanım için bir eşik vermiyor.\n- BMJ sayfası otomatik erişime kapalı (LESSONS, Literatür); yalnız özet okundu."
  },
  {
    "id": "alavi-2022",
    "title": "Real-time alerting system for COVID-19 and other stress events using wearable data",
    "authors": [
      "Alavi A",
      "Bogu GK",
      "Wang M",
      "Rangan ES",
      "Brooks AW",
      "Wang Q"
    ],
    "year": 2022,
    "type": "cohort",
    "doi": "10.1038/s41591-021-01593-2",
    "pmid": "34845389",
    "journal": "Nature Medicine",
    "population": "Fitbit veya Apple Watch kullanan 3.318 yetişkin (genel nüfus, sporcu değil); 84'ü SARS-CoV-2 ile enfekte",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Gece dinlenik nabzını (gece yarısından sabaha, adım atılmayan dakikalar) kişinin kendi geçmişinin medyanıyla kıyaslayan basit bir uyarı kuralı (NightSignal) ileriye dönük olarak denendi.\n- Kırmızı uyarı: iki gece üst üste gece nabzı medyanın en az 4 atım/dk üstünde. 3 atım/dk'lık bir ara düzey de var; yazarlar bu sayıyı medyanların aylar içindeki olağan oynamasından seçmiş.\n- COVID-19'u yakalama oranı yaklaşık %80, uyarısız gün oranı (özgüllük) %87,7. Sinyal belirtilerden ortalama 3 gün önce görüldü.\n- Uyarılar yalnız enfeksiyonda değil, stres, alkol, seyahat, aşı ve tatil dönemlerinde de çıktı. Yedi gece sonra kişisel medyan çoğu kişide kararlı hale geliyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Medyanın en az 4 üstü, iki gece üst üste | atım/dk | Gece nabzı notu (tanı değil) |\n| 7 gece | gece | Kişisel medyan için en az gece sayısı |\n\n## Sınırlılıklar\n\n- Doğrulama yalnız COVID-19'a karşı; diğer hastalıklar için temiz bir referans yok. Özgüllük alarm günü başına; COVID olmayanlarda üç haftada ortalama bir gün uyarı var (yanlış alarm sık).\n- Popülasyon sporcu değil; ağır antrenman, geç maç ve seyahat sporcuda daha çok yanlış alarm üretebilir.\n- Makaledeki ölçü cihazın ham nabzından hesaplanan gece ortalaması; HoopLab'in aldığı Google Health günlük dinlenik nabzı aynı ölçü değil (aktarım varsayım). Makalede taban o geceye kadarki bütün gecelerin medyanı; HoopLab önceki 28 günün medyanını alır (uyarlama).\n- Kıdemli yazarın şirket ortaklıkları var (cihaz üreticisi değil); kod açık."
  },
  {
    "id": "almeida-2026",
    "title": "Creatine Supplementation Across Health and Performance Outcomes: An Umbrella Review of Systematic Reviews and Meta-Analyses",
    "authors": [
      "Almeida NR",
      "Santos MAF",
      "Fernandes JR",
      "Brito MA",
      "Costa KF",
      "Soto DAS",
      "Pérez DV",
      "Aedo-Muñoz E",
      "Aidar FJ",
      "Barreto LBM",
      "Nóbrega OT",
      "Brito CJ"
    ],
    "year": 2026,
    "type": "systematic-review",
    "doi": "10.3390/nu18223776",
    "pmid": "43092893",
    "journal": "Nutrients",
    "population": "45 sistematik derleme (meta-analizli); çoğu sağlıklı, aktif ya da sporcu; derlemelerin yaklaşık beşte biri klinik grupları da içeriyor",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kreatin bazı kuvvet, güç, yağsız kütle ve fiziksel fonksiyon ölçümlerinde yarar gösteriyor; direnç antrenmanıyla birlikte bulgular daha tutarlı.\n- Dayanıklılık, toparlanma, inflamasyon ve ruh sağlığı sonuçlarında kanıt karışık ya da sonuca göre değişiyor.\n- Kandaki kreatinin yükseliyor, ama doğrudan ölçülen böbrek fonksiyonu (GFR) ve idrardaki böbrek hasarı belirteçleri değişmiyor; uzun vadeli böbrek güvenliği verisi sınırlı.\n- Hiçbir derleme yöntem kalitesinde yüksek güven almadı, yaklaşık yarısı kritik düşük; derlemeler aynı çalışmaları tekrar kullandığı için uyumlu sonuçlar bağımsız tekrar sayılmamalı.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Koçun kreatin sorularında dengeleyici dayanağı: kuvvet ve güçte yarar tutarlı, toparlanmada belirsiz; kan kreatinin değerinin yükselmesi tek başına böbrek hasarı anlamına gelmez, uzun vadeli veri sınırlı. Doz yalnız kreider-2017'de yazdığı gibi aktarılır. Tahlil sonucunu yorumlamaz, böbrek sorusunda hekime yönlendirir.\n\n## Sınırlılıklar\n\n- Şemsiye derleme: yeni veri değil, derlemelerin değerlendirmesi; derlemelerin kalitesi düşük.\n- Popülasyon karışık (klinik gruplar dahil); basketbola özgü değil.\n- Yalnız özet okundu (PubMed özeti; açık erişim PMC13806941)."
  },
  {
    "id": "altini-2021",
    "title": "What Is behind Changes in Resting Heart Rate and Heart Rate Variability? A Large-Scale Analysis of Longitudinal Measurements Acquired in Free-Living",
    "authors": [
      "Altini M",
      "Plews D"
    ],
    "year": 2021,
    "type": "cohort",
    "doi": "10.3390/s21237932",
    "pmid": "34883936",
    "journal": "Sensors",
    "population": "Bir HRV uygulamasının 28.175 kullanıcısı; 5 yılda yaklaşık 9 milyon sabah ölçümü (genel ve sporcu kullanıcılar karışık)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Antrenmandan sonraki sabah HRV yaklaşık %4,6, nabız yalnız yaklaşık %1,3 değişti (ikisi de küçük etki); HRV antrenman stresine nabızdan daha duyarlı.\n- Yoğun alkol ve hastalık nabzı yaklaşık %6 yükseltti, HRV'yi %10-12 düşürdü (büyük-orta etki).\n- HRV strese duyarlı ama özgül değil: düşüş antrenmandan, alkolden, hastalıktan ya da döngüden gelebilir.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Antrenman sonrası nabız değişimi küçük, alkol ve hastalıkta büyük | ilke | Nabız tek başına durumu değiştirmez, bilgi notu olur; gece işaretleri (0039) hastalık yönünü ayrıca izler (karar 0041) |\n\n## Sınırlılıklar\n\n- Ölçüm sabah uyanınca telefon kamerasıyla kısa kayıt; gece bileklik ölçümü değil. Stres olayları kullanıcının kendi etiketi.\n- Birinci yazar HRV4Training uygulamasının geliştiricisi (çıkar çatışması makalede belirtilmiş).\n- Yalnız özet okundu (tam metin açık: PMC8659706)."
  },
  {
    "id": "amoutzopoulos-2020",
    "title": "Portion size estimation in dietary assessment: a systematic review of existing tools, their strengths and limitations",
    "authors": [
      "Amoutzopoulos B",
      "Page P",
      "Roberts C",
      "Roe M",
      "Cade J",
      "Steer T",
      "Baker R",
      "Hawes T",
      "Galloway C",
      "Yu D",
      "Almiron-Roig E"
    ],
    "year": 2020,
    "type": "systematic-review",
    "doi": "10.1093/nutrit/nuz107",
    "pmid": "31999347",
    "journal": "Nutrition Reviews",
    "population": "Porsiyon tahmin araçları (334 çalışma, 542 araç; 21 doğrulama çalışması); genel nüfus",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Porsiyonu fazla ya da az tahmin etmek, beslenme kaydındaki ölçüm hatasının ana kaynaklarından.\n- Araçların yaklaşık yarısı üç boyutlu (mutfak ölçüleri gibi), yarısı iki boyutlu (fotoğraf atlası gibi); doğrulama çalışmalarının azı yüksek kaliteli.\n- Görsele dayanan araçlar besin modellerinden ve mutfak ölçülerinden daha isabetli bulundu. Araç seçilirken pratiklik ve kullanılacak ortama uygunluk da gözetilmeli.\n\n## Uygulamada kullanılan sayılar\n\nSayı kullanılmıyor. Ev ölçüsünün yanında gram karşılığının yazılması ve hatanın açıklamada anlatılması bu derlemeye dayanıyor (karar 0030).\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| — | — | — |\n\n## Sınırlılıklar\n\n- Genel nüfus; sporcuya özgü değil. Çalışmaların kalitesi düşük.\n- Yalnız özet okundu."
  },
  {
    "id": "andrade-2020",
    "title": "Is the Acute: Chronic Workload Ratio (ACWR) Associated with Risk of Time-Loss Injury in Professional Team Sports? A Systematic Review of Methodology, Variables and Injury Risk in Practical Situations",
    "authors": [
      "Andrade R",
      "Wik EH",
      "Rebelo-Marques A",
      "Blanch P",
      "Whiteley R",
      "Espregueira-Mendes J",
      "Gabbett TJ"
    ],
    "year": 2020,
    "type": "systematic-review",
    "doi": "10.1007/s40279-020-01308-6",
    "pmid": "32572824",
    "journal": "Sports Medicine",
    "population": "Profesyonel / elit yetişkin takım sporcuları; 20 çalışma, 1234 sporcu (hepsi erkek, ortalama yaş 24)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Çalışmaların çoğu, oranın görece yüksek olduğu dönemlerde sakatlık riskinin düşük veya orta orana göre daha yüksek olduğunu buluyor.\n- Yöntemler çok dağınık: çalışmaların hemen hepsi bağlı (coupled) hesap ve 1 haftaya 4 haftalık pencere kullanıyor, ama 14 farklı aralık sınıflaması var ve neredeyse hiçbiri aynı değil. Bu, önerilerin gücünü sınırlıyor.\n- Seans RPE ve toplam mesafe en sık kullanılan yük ölçüleri.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan eşik alınmadı. 7 / 28 günlük pencerenin yaygın olduğunun ve aralık sınırlarında uzlaşı olmadığının dayanağı.\n\n## Sınırlılıklar\n\n- Yalnız erkek sporcular; basketbol az temsil ediliyor.\n- Yalnız özet okundu."
  },
  {
    "id": "aragon-2026",
    "title": "International Society of Sports Nutrition position stand: diets for body weight reduction",
    "authors": [
      "Aragon AA",
      "Campbell BI",
      "Schoenfeld BJ",
      "Stout JR",
      "Kalman D",
      "Arciero PJ",
      "Arent SM",
      "Kreider RB",
      "Taylor LW",
      "Bannock L",
      "Wildman REC",
      "Kerksick CM",
      "Antonio J"
    ],
    "year": 2026,
    "type": "position-stand",
    "doi": "10.1080/15502783.2026.2740266",
    "pmid": "42867412",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "Sağlıklı, fiziksel olarak aktif yetişkinler ve sporcular; gerekince fazla kilolu / obez klinik çalışmalardan da yararlanılıyor (ISSN tutum bildirgesi)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kilo vermeye yönelik diyetler enerji açığının büyüklüğü, açığın sürekli ya da dönemli olması ve makro besin dağılımına göre ayrılıyor; seçim kişinin tercihine, toleransına ve hedefine göre yapılmalı.\n- Sürekli kalori açığında yağsız kütleyi korumanın iki vazgeçilmez aracı kuvvet antrenmanı ve yeterli protein; belirleyici olan günlük toplam protein, öğünlere dağılımı ikinci planda.\n- Genel nüfusta kilo verirken günde 1,2-1,6 g/kg protein yeterli görülüyor; kuvvet antrenmanıyla 1,6-2,2 g/kg kas yapımını en iyi destekleyebiliyor; zayıf ve kuvvet antrenmanlı kişilerde kalori açığı sürerken 1,9-3,2 g/kg yağsız kütleyi korumayı en üst düzeye çıkarabiliyor.\n- Aktif kişilerde ve sporcularda proteini günde en az üç proteinli öğüne yaymak, uzun süren açıkta yağsız kütleyi ve performansı korumaya yardım edebilir; öğün sıklığının kendisi kilo kaybını belirlemiyor.\n- Aralıklı oruç türleri sürekli kısıtlamadan farklı sonuç vermiyor; karbonhidrat-yağ oranı tercihe bırakılabilir. Ketojenik diyet yağ kaybettiriyor ama yağsız kütleyi daha çok düşürme eğiliminde. Çok düşük enerjili diyetler kısa vadede daha hızlı ama uzun vadede üstün değil ve yağsız kütle kaybı riskini artırıyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı; uygulamanın protein hedefi (1,2-2,0 g/kg, `protein-gunluk`) enerji dengesindeki sporcu içindir ve değişmedi. Bu kaynak koçun kalori açığı / kilo verme sorularındaki dayanağıdır (kural notu). Uygulamada kilo verme dönemi modu yok.\n\n## Sınırlılıklar\n\n- Önerilerin bir kısmı kuvvet sporu ve vücut kompozisyonu odaklı; basketbolda kilo verme dönemine özgü çalışma ayrıca belirtilmiyor.\n- Bildirge kafa kafaya dehidratasyonla kilo düşürmeyi, ilaçları (GLP-1) ve cerrahiyi kapsamıyor.\n- Yazarların bir kısmının sanayiyle bağı var; bildirgede beyan edilmiş.\n- Enerji açığı düşük enerji yeterliliği (REDs) riskini taşır; bu yön için mountjoy-2023.\n- Yalnız özet ve 15 bildirge maddesi okundu (PubMed özeti)."
  },
  {
    "id": "argent-2022",
    "title": "Recommendations for Determining the Validity of Consumer Wearables and Smartphones for the Estimation of Energy Expenditure: Expert Statement and Checklist of the INTERLIVE Network",
    "authors": [
      "Argent R",
      "Hetherington-Rauth M",
      "Stang J",
      "Tarp J",
      "Ortega FB",
      "Molina-Garcia P",
      "Schumann M",
      "Bloch W",
      "Cheng S",
      "Grøntved A",
      "Brønd JC",
      "Ekelund U",
      "Sardinha LB",
      "Caulfield B"
    ],
    "year": 2022,
    "type": "consensus",
    "doi": "10.1007/s40279-022-01665-4",
    "pmid": "35260991",
    "journal": "Sports Medicine",
    "population": "INTERLIVE ağının uzman bildirgesi; tüketici giyilebilirleri ve telefonlarla enerji harcaması geçerlilik çalışmalarının yöntemini inceleyen sistematik tarama (62 çalışma)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Tüketici cihazlarının enerji harcaması tahminini doğrulamak için ortak bir yöntem öneriyor: günlük toplam için referans çift etiketli su (7-14 gün), belirli bir seans için dolaylı kalorimetri.\n- İncelenen 62 çalışmanın yalnız 5'i (%8) serbest yaşam koşullarında yapılmış; çoğu laboratuvarda. Günlük toplamın doğruluğu en az çalışılmış alan.\n- Kullanıcılar bu değeri diyet ve kilo yönetiminde kullandığı için geçerliliğin önemli olduğunu, ama yöntemlerin çalışmadan çalışmaya çok değiştiğini vurguluyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Günlük toplamın doğruluğu az çalışılmış | ilke | Bugün'deki günlük toplam tahmin olarak gösterilir; alımla karşılaştırılmaz (karar 0043) |\n\n## Sınırlılıklar\n\n- Hata büyüklüğü vermiyor; yöntem ve kanıt boşluğu için kaynak.\n- Tam metin okundu (Europe PMC, PMC9325806)."
  },
  {
    "id": "bache-mathiesen-2024",
    "title": "Causal inference did not detect any effect of jump load on knee complaints in elite men's volleyball",
    "authors": [
      "Bache-Mathiesen LK",
      "Bahr R",
      "Sattler T",
      "Fagerland MW",
      "Whiteley R",
      "Skazalski C"
    ],
    "year": 2024,
    "type": "cohort",
    "doi": "10.1111/sms.14635",
    "pmid": "38671558",
    "journal": "Scandinavian journal of medicine & science in sports",
    "population": "Elit erkek voleybolcular, n=65 (102 oyuncu-sezon), 3 sezon",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Giyilebilir ölçerle sıçrama sayısı ve yüksekliği kaydedildi, diz şikayetleri haftalık anketle izlendi.\n- Haftalık sıçrama yükünün diz şikayeti başlaması, kötüleşmesi veya düzelmesi üzerine kesin bir etkisi bulunamadı.\n- Sıçrama yükü ile diz sorunu arasındaki ilişki basit değil; tek başına sıçrama sayısı risk göstergesi sayılmamalı.\n\n## Uygulamada kullanılan sayılar\n\nSayı alınmadı; yalnız nitel bulgu (eşleme veya gerekçe) için kullanılır.\n\n## Sınırlılıklar\n\n- Voleybol; nedensel çıkarım modelin varsayımlarına bağlı."
  },
  {
    "id": "bahr-2014",
    "title": "Jump frequency may contribute to risk of jumper's knee: a study of interindividual and sex differences in a total of 11,943 jumps video recorded during training and matches in young elite volleyball players",
    "authors": [
      "Bahr MA",
      "Bahr R"
    ],
    "year": 2014,
    "type": "cross-sectional",
    "doi": "10.1136/bjsports-2014-093593",
    "pmid": "24782482",
    "journal": "British journal of sports medicine",
    "population": "Genç elit voleybolcular, 16-18 yaş, n=44 (26 erkek, 18 kadın); 1 haftalık antrenman ve 10 maç videosu",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Bir haftalık antrenman ve maçlarda oyuncu başına sıçrama sayısı videodan sayıldı; toplam 11.943 sıçrama.\n- Aynı takımda oyuncular arasında sıçrama sayısı çok farklı; sıçrama sıklığı, patellar tendinopatinin (jumper's knee) risk etkenlerinden biri olabilir.\n- Sıçramaların çoğu antrenmanda; maç, toplam maruziyetin daha küçük kısmı.\n\n## Uygulamada kullanılan sayılar\n\nSayı alınmadı; yalnız nitel bulgu (eşleme veya gerekçe) için kullanılır.\n\n## Sınırlılıklar\n\n- Voleybol, basketbol değil; sakatlık sonucu ölçülmedi, yalnız maruziyet."
  },
  {
    "id": "baker-2007",
    "title": "Progressive dehydration causes a progressive decline in basketball skill performance",
    "authors": [
      "Baker LB",
      "Dougherty KA",
      "Chow M",
      "Kenney WL"
    ],
    "year": 2007,
    "type": "rct",
    "doi": "10.1249/mss.0b013e3180574b02",
    "pmid": "17596779",
    "journal": "Medicine and Science in Sports and Exercise",
    "population": "17-28 yaş erkek basketbolcular, n=17; randomize çapraz desen",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Oyuncular sıcak ortamda %1, 2, 3 ve 4 su kaybına getirildi ya da sıvı alarak kayıpsız kaldı; ardından maçı taklit eden 80 dakikalık bir beceri dizisi yaptı.\n- Koşu, savunma kayması, sıçrama ve şut performansı su kaybı arttıkça kademeli düştü.\n- Düşüşün istatistiksel olarak anlamlı olduğu ilk düzey %2 kayıptı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| %2 | vücut ağırlığı | Basketbolda becerinin anlamlı düştüğü kayıp; kayıp notunun basketbola özgü dayanağı |\n\n## Sınırlılıklar\n\n- Su kaybı maçtan önce sıcak ortamda yürüyüşle oluşturuldu; maç içinde oluşan kayıpla birebir aynı değil.\n- Küçük örneklem. Çalışma NIH destekli; ilk yazar 2009'da Gatorade Sports Science Institute çalışanı olarak görünüyor (osterberg-2009), 2007'deki bağlantısı özetten belli değil.\n- Yalnız özet okundu."
  },
  {
    "id": "bellenger-2016",
    "title": "Monitoring Athletic Training Status Through Autonomic Heart Rate Regulation: A Systematic Review and Meta-Analysis",
    "authors": [
      "Bellenger CR",
      "Fuller JT",
      "Thomson RL",
      "Davison K",
      "Robertson EY",
      "Buckley JD"
    ],
    "year": 2016,
    "type": "meta-analysis",
    "doi": "10.1007/s40279-016-0484-2",
    "pmid": "26888648",
    "journal": "Sports Medicine",
    "population": "Dayanıklılık sporcuları; 27 çalışma derlemede, 24'ü meta-analizde",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Performansı artıran antrenman dönemlerinde dinlenik vagal HRV (rMSSD) küçük ölçüde arttı.\n- Aşırı yüklenme (performansın düştüğü dönem) dinlenik HRV'yi pek değiştirmedi; egzersiz sonrası HRV ve nabız toparlanması ise hem olumlu uyumda hem aşırı yüklenmede arttı.\n- Sonuç: HRV tek başına olumlu ve olumsuz uyumu ayırt etmeye yetmeyebilir; ek göstergeler gerekir.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| HRV tek başına karar vermez | ilke | Günün durumu HRV, dinlenik nabız ve uykuyla birlikte okunur; arayüz \"teşhis\" değil \"izleme\" dili kullanır |\n\n## Sınırlılıklar\n\n- Dayanıklılık sporcuları; ölçüm protokolleri farklı. Basketbol yok.\n- Yalnız özet okundu."
  },
  {
    "id": "bonneval-2025",
    "title": "Validity of Heart Rate Variability Measured with Apple Watch Series 6 Compared to Laboratory Measures",
    "authors": [
      "Bonneval L",
      "Wing D",
      "Sharp S",
      "Tristao Parra M",
      "Moran R",
      "LaCroix A",
      "Godino J"
    ],
    "year": 2025,
    "type": "cross-sectional",
    "doi": "10.3390/s25082380",
    "pmid": "40285070",
    "journal": "Sensors",
    "population": "Sağlıklı yetişkinler, n=78 (20-75 yaş); laboratuvarda dinlenme, konuşma, film izleme ve yürüyüş öncesi / sonrası",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Apple Watch Series 6'nın Breathe oturumlarında ölçtüğü değerler aynı anda alınan 3 derivasyonlu EKG ile kıyaslandı.\n- En iyi uyum dinlenirken görüldü: atımlar arası süre ve nabızda neredeyse tam uyum (ortalama mutlak yüzde hata ~%1).\n- HRV'nin dayandığı normal atım aralıklarında uyum orta düzeydeydi (dinlenirken ortalama mutlak yüzde hata ~%31).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| ~%1 | MAPE | Dinlenirken Apple Watch nabzı doğru (`nabiz-olcu-apple`) |\n| ~%31 | MAPE | HRV'nin dayandığı aralıklarda hata büyük (`hrv-olcu-apple`) |\n\n## Sınırlılıklar\n\n- Laboratuvar koşulu, kısa kayıtlar; uyku içi ölçüm değil.\n- Tek model (Series 6); sporcu değil.\n- Yalnız özet okundu (tam metin açık: PMC12031371)."
  },
  {
    "id": "bosquet-2008",
    "title": "Is heart rate a convenient tool to monitor over-reaching? A systematic review of the literature",
    "authors": [
      "Bosquet L",
      "Merkari S",
      "Arvisais D",
      "Aubert AE"
    ],
    "year": 2008,
    "type": "meta-analysis",
    "doi": "10.1136/bjsm.2007.042200",
    "pmid": "18308872",
    "journal": "British Journal of Sports Medicine",
    "population": "Yarışmacı sporcular; antrenman yükünün artırıldığı çalışmalar (kısa süreli ≤ 2 hafta ve uzun süreli müdahaleler ayrı)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kısa süreli yüklenmede dinlenik nabız orta düzeyde arttı; uzun süreli yüklenmede dinlenik değerler değişmedi, egzersiz nabzı biraz düştü.\n- Değişimler küçük-orta büyüklükte; sporcunun günden güne oynaması içinde kalabiliyor, bu yüzden tek başına pratik bir aşırı yüklenme göstergesi değil.\n- Nabız ve HRV değişimi ancak başka işaret ve belirtilerle birlikte yorumlanınca anlam kazanıyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Nabız tek başına durumu değiştirmez | ilke | Günün durumunda nabız yalnız HRV de bandın altındayken \"Toparlan\"a katkı verir; tek başına bilgi notu (karar 0041) |\n\n## Sınırlılıklar\n\n- Çalışmalar 2008 öncesi, çoğu sabah ya da yatarak kısa kayıt; gece bileklik ölçümü yok. Basketbola özgü veri yok.\n- Yalnız özet okundu (tam metin ücretli)."
  },
  {
    "id": "bourdon-2017",
    "title": "Monitoring Athlete Training Loads: Consensus Statement",
    "authors": [
      "Bourdon PC",
      "Cardinale M",
      "Murray A",
      "Gastin P",
      "Kellmann M",
      "Varley MC",
      "Gabbett TJ",
      "Coutts AJ",
      "Burgess DJ",
      "Gregson W",
      "Cable NT"
    ],
    "year": 2017,
    "type": "consensus",
    "doi": "10.1123/IJSPP.2017-0208",
    "pmid": "28463642",
    "journal": "International Journal of Sports Physiology and Performance",
    "population": "Sporcular (2016 Doha uzman konferansı, çeşitli sporlar)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Antrenman ve maç yükünü izlemenin ne olduğunu, neden yapıldığını ve uygulamada nasıl kullanıldığını ortak bir çerçevede topluyor.\n- İzlemenin amacını sakatlık ve hastalık riskini azaltmak ve sporcunun hazırlığını yönetmek olarak tanımlıyor; bunun için hem sporcunun algıladığı zorlanmayı (iç yük, ör. seans RPE) hem yapılan işi (dış yük) kullanan çok yönlü yaklaşımları ele alıyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Seans yüklerinden günlük ve haftalık yük izlemenin çerçevesi.\n\n## Sınırlılıklar\n\n- Konferans uzlaşısı; belirli eşikler için kanıt düzeyini tek tek değerlendirmiyor.\n- Yalnız özet okundu."
  },
  {
    "id": "buchheit-2014",
    "title": "Monitoring training status with HR measures: do all roads lead to Rome?",
    "authors": [
      "Buchheit M"
    ],
    "year": 2014,
    "type": "narrative-review",
    "doi": "10.3389/fphys.2014.00073",
    "pmid": "24578692",
    "journal": "Frontiers in Physiology",
    "population": "Dayanıklılık ve takım sporu sporcuları üzerine yayınlanmış çalışmalar (derleme)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Dinlenik nabız, dinlenik HRV, egzersiz ve egzersiz sonrası nabız farklı şeyleri gösterir; her birinin gürültüsü (günden güne oynama) ve anlamlı değişim eşiği farklıdır.\n- Anlamlı değişim eşiği sporcunun kendi günden güne oynamasının bir kesri olarak tanımlanabilir (bazı yazarlar 0,5 × CV, bazıları 1 × CV kullanmış).\n- Gece kaydı en standart koşul gibi görünür, ama bütün gecenin HRV'si uyku evrelerinin dağılımından ve uyanmalardan etkilenir; yorumlaması zordur. Gece ölçülecekse derin uyku (yavaş dalga uykusu) dönemleri daha kararlı bir sinyal verir.\n- HRV'nin düşmesi her zaman yorgunluk değildir (doyum); HRV'yi nabızla birlikte okumak yorumu güçlendirir. Önceki günün yükü gece HRV'sini etkiler.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Gece HRV'si olarak derin uyku RMSSD | ilke | Bütün gece ortalaması yerine (Google Health `deepSleepRootMeanSquareOfSuccessiveDifferencesMilliseconds`) |\n| Anlamlı değişim = kişisel oynamanın kesri | ilke | Bant ± 0,5 SD; aynı yöntem dinlenik nabıza da uygulanır |\n\n## Sınırlılıklar\n\n- Tek yazarlı anlatı derlemesi (kanıt düzeyi 4). Sayısal tablolar başka çalışmalardan derlenmiş.\n- Açık erişimli tam metin okundu (PMC3936188)."
  },
  {
    "id": "buck-2022",
    "title": "Evaluation of Meal Carbohydrate Counting Errors in Patients with Type 1 Diabetes",
    "authors": [
      "Buck S",
      "Krauss C",
      "Waldenmaier D",
      "Liebing C",
      "Jendrike N",
      "Högel J",
      "Pfeiffer BM",
      "Haug C",
      "Freckmann G"
    ],
    "year": 2022,
    "type": "cross-sectional",
    "doi": "10.1055/a-1493-2324",
    "pmid": "34034353",
    "journal": "Experimental and Clinical Endocrinology & Diabetes",
    "population": "Tip 1 diyabetli yetişkinler (n=74), karbonhidrat sayımı eğitimi almış; sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Katılımcılar 24 standart öğünün karbonhidratını tahmin etti; gerçek değer tartıyla hesaplandı.\n- Karbonhidrat ortanca %28 eksik tahmin edildi; karbonhidratı yüksek öğünlerde eksik tahmin daha büyüktü (%34).\n- Tahmin tekrarlandıkça hata belirgin azaldı; yazarlar düzenli alıştırma öneriyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| ≈ %28 | eksik tahmin (karbonhidrat) | Açıklamada: göz kararı tahmin eğitimli kişide bile belirgin eksik kalıyor; eşik olarak kullanılmaz |\n\n## Sınırlılıklar\n\n- Diyabet popülasyonu, sporcuya aktarım varsayım; laboratuvar öğünleri.\n- Yazarların bir kısmı diyabet teknolojisi şirketleriyle çalışıyor (çıkar beyanı var).\n- Yalnız özet okundu."
  },
  {
    "id": "buist-2007",
    "title": "No effect of a graded training program on the number of running-related injuries in novice runners: a randomized controlled trial",
    "authors": [
      "Buist I",
      "Bredeweg SW",
      "van Mechelen W",
      "Lemmink KA",
      "Pepping GJ",
      "Diercks RL"
    ],
    "year": 2007,
    "type": "rct",
    "doi": "10.1177/0363546507307505",
    "pmid": "17940147",
    "journal": "American Journal of Sports Medicine",
    "population": "Acemi koşucular, n=532; 6,7 km'lik rekreasyonel koşuya hazırlık",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Haftalık artışı %10 kuralına göre sınırlayan 13 haftalık kademeli program, standart 8 haftalık programla karşılaştırıldı.\n- Koşu sakatlığı sıklığı iki grupta neredeyse aynıydı (%20,8 ve %20,3); kademeli program sakatlığı önlemedi.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| %20,8 / %20,3 | sakatlık sıklığı | Sabit artış kuralı rekreasyonel bireyde doğrulanmadı; fitness profilinde yük artış notu gösterilmez (`yuk-artis-notu-fitness`) |\n\n## Sınırlılıklar\n\n- Yalnız acemi koşucular ve koşu; kuvvet antrenmanına doğrudan aktarılamaz.\n- Çevrimiçi 2007, baskı 2008 (Crossref yılı 2007).\n- Sayılar özetten okundu."
  },
  {
    "id": "bull-2020",
    "title": "World Health Organization 2020 guidelines on physical activity and sedentary behaviour",
    "authors": [
      "Bull FC",
      "Al-Ansari SS",
      "Biddle S",
      "Borodulin K",
      "Buman MP",
      "Cardon G",
      "Carty C",
      "Chaput JP",
      "Chastin S",
      "Chou R",
      "Dempsey PC",
      "DiPietro L",
      "Ekelund U",
      "Firth J",
      "Friedenreich CM",
      "Garcia L",
      "Gichu M",
      "Jago R",
      "Katzmarzyk PT",
      "Lambert E",
      "Leitzmann M",
      "Milton K",
      "Ortega FB",
      "Ranasinghe C",
      "Stamatakis E",
      "Tiedemann A",
      "Troiano RP",
      "van der Ploeg HP",
      "Wari V",
      "Willumsen JF"
    ],
    "year": 2020,
    "type": "consensus",
    "doi": "10.1136/bjsports-2020-102955",
    "pmid": "33239350",
    "journal": "British Journal of Sports Medicine",
    "population": "Yetişkinler 18-64 yaş (çocuk, yaşlı, gebe ve kronik hastalık için ayrı öneriler); DSÖ kılavuz geliştirme grubu",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Yetişkinler haftada en az 150-300 dakika orta yoğunlukta ya da en az 75-150 dakika yüksek yoğunlukta aerobik etkinlik yapmalı, ya da ikisinin eşdeğer bir karışımını (güçlü öneri).\n- Haftada 2 ya da daha fazla gün, bütün büyük kas gruplarını çalıştıran, orta ya da daha yüksek yoğunlukta kas güçlendirme etkinliği öneriliyor (güçlü öneri). Daha yüksek kuvvet hacminin ek faydası için doz-yanıt kanıtı bulunamadı.\n- Biraz etkinlik hiç yoktan iyidir; eski \"en az 10 dakikalık parçalar\" şartı kaldırıldı, her süre sayılır.\n- Yoğunluk tanımı: orta yoğunluk dinlenmenin 3 ile 6 katı enerji (MET) ve 0-10 algılanan zorluk ölçeğinde genellikle 5 ya da 6; yüksek yoğunluk 6 MET ve üstü, ölçekte genellikle 7 ya da 8.\n- 300 dakika orta ya da 150 dakika yüksek yoğunluğun üstü ek fayda sağlayabilir (koşullu öneri).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 150-300 | dk / hafta | Orta yoğunlukta aerobik etkinlik |\n| 75-150 | dk / hafta | Yüksek yoğunlukta aerobik etkinlik |\n| 2 | gün / hafta | Kas güçlendirme, en az |\n| 5-6 / 7-8 | 0-10 ölçek | Orta / yüksek yoğunluğun algılanan zorluk karşılığı; uygulamada seans RPE'si bununla sınıflanır |\n\n## Sınırlılıklar\n\n- Genel yetişkin nüfusu için; sporcuya özgü değil (fitness profilinde aranan da bu).\n- Makale \"eşdeğer karışım\" için bir oran vermiyor; uygulama orta ve yüksek dakikaları birleştirmez, ayrı gösterir.\n- Seans RPE'si (CR10) ile kılavuzun 0-10 algılanan zorluk ölçeğini eşlemek bir varsayımdır.\n- Sayılar PMC'deki tam metinden okundu (PMC7719906, 18-64 yaş öneri kutusu ve Tablo 1 sözlük)."
  },
  {
    "id": "burger-2024",
    "title": "Athlete Monitoring Systems in Elite Men's Basketball: Challenges, Recommendations, and Future Perspectives",
    "authors": [
      "Burger J",
      "Henze AS",
      "Voit T",
      "Latzel R",
      "Moser O"
    ],
    "year": 2024,
    "type": "narrative-review",
    "doi": "10.1155/2024/6326566",
    "pmid": "39464392",
    "journal": "Translational Sports Medicine",
    "population": "Elit erkek basketbol üzerine yayınlanmış çalışmalar (derleme)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Seans RPE yöntemi profesyonel basketbolda iyi çalışılmış ve kolay uygulanan bir iç yük ölçüsü. Öznel olduğu için sporcunun bilerek ya da bilmeyerek çarpıtabileceği de hatırlatılıyor.\n- İyi oluş için bilimsel altın standart çok boyutlu anketler. Pratikte ise sporcular ve antrenörler kısa, uyarlanmış anketleri tercih ediyor; bunların çoğu doğrulanmamış.\n- Profesyonel erkek basketbolcuların iyi oluşunu inceleyen az sayıdaki çalışma çoğunlukla Hooper ve Mackinnon'un önerilerine dayanan puanlamalar kullanıyor. \"Hooper indeksi\" genellikle yorgunluk, stres, uyku ve kas ağrısı puanlarının toplamı.\n- Uyku kalitesi için basit bir Likert maddesi, uyku süresine ek olarak düşük maliyetli bir seçenek.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Bu kaynak iki şeye dayanak: kısa, beş maddelik bir sabah anketi basketboldaki yaygın uygulamayla uyumlu, ama doğrulanmış bir ölçek değil.\n\n## Sınırlılıklar\n\n- Anlatı derlemesi (düzey 4); sistematik arama yok.\n- Kısa anketlerin doğrulanmamış olduğunu kendisi vurguluyor. HoopLab'deki check-in bir izleme aracıdır, tanı aracı değildir.\n- Açık erişimli tam metin okundu (PMC11511587)."
  },
  {
    "id": "capling-2017",
    "title": "Validity of Dietary Assessment in Athletes: A Systematic Review",
    "authors": [
      "Capling L",
      "Beck KL",
      "Gifford JA",
      "Slater G",
      "Flood VM",
      "O'Connor H"
    ],
    "year": 2017,
    "type": "systematic-review",
    "doi": "10.3390/nu9121313",
    "pmid": "29207495",
    "journal": "Nutrients",
    "population": "Sporcular (18 çalışma; 11'inde kendi bildirdikleri enerji alımı çift işaretli suyla ölçülen harcamayla karşılaştırıldı)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Genel nüfus için geliştirilen beslenme kayıt yöntemleri sporculara da aynı biçimde uygulanıyor, ama sporcuya özgü durumlar doğruluğu etkiliyor.\n- Kendi bildirilen enerji alımı, çift işaretli suyla ölçülen harcamaya göre ortalama %19 eksik çıktı (meta-analizde büyük etki).\n- Yöntemler arasında fark büyük; eksik ya da yanlış bildirim sık. Sporcuda sağlam doğrulama çalışması az.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| ≈ %19 | eksik bildirim (enerji) | Açıklamada: kaydın gerçek alımın altında kalabileceği; eşik olarak kullanılmaz |\n\n## Sınırlılıklar\n\n- Çalışmaların çoğu küçük; sporcu türleri karışık, basketbola özgü değil.\n- Enerji için; karbonhidrat ve protein için ayrı bir eksik bildirim oranı verilmiyor.\n- Yalnız özet okundu."
  },
  {
    "id": "chan-2024",
    "title": "The Relationship between Training Load and Injury Risk in Basketball: A Systematic Review",
    "authors": [
      "Chan CC",
      "Yung PS",
      "Mok KM"
    ],
    "year": 2024,
    "type": "systematic-review",
    "doi": "10.3390/healthcare12181829",
    "pmid": "39337170",
    "journal": "Healthcare (Basel)",
    "population": "Basketbolda yük ve sakatlık çalışmaları; 14 çalışma (profesyonel, kolej ve genç oyuncular)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- 14 çalışmanın 11'i yük ile sakatlık arasında en azından kısmen anlamlı bir ilişki buluyor; yük iç, dış veya ikisiyle ölçülmüş, çoğu mutlak yük kullanıyor.\n- Düşük kronik yük ve ani yük değişimleri riski artırıyor görünüyor; maç başına oynanan dakikadaki ani artış da sakatlıkla ilişkili.\n- Basketbolda oranı yalnız iki çalışma incelemiş ve sonuçları çelişiyor (weiss-2017, ferioli-2020); \"oranı 1-1,5 arasında tutmak sakatlığı azaltır\" diyen bir kanıt yok. Yazarlar oranın sahada temkinli kullanılmasını istiyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan eşik alınmadı. Basketbolda ani yük artışının izlenmeye değer olduğunun, ama oran eşiklerinin bu sporda doğrulanmadığının dayanağı.\n\n## Sınırlılıklar\n\n- Çalışmaların kalitesi karışık (dördü \"zayıf\"); sakatlık tanımları farklı; anlatı sentezi, meta-analiz yok.\n- Açık erişimli tam metnin ilgili bölümleri okundu (PMC11431307)."
  },
  {
    "id": "chen-2020",
    "title": "Validity of the Use of Wrist and Forehead Temperatures in Screening the General Population for COVID-19: A Prospective Real-World Study",
    "authors": [
      "Chen G",
      "Xie J",
      "Dai G",
      "Zheng P",
      "Hu X",
      "Lu H"
    ],
    "year": 2020,
    "type": "cross-sectional",
    "doi": "10.18502/ijph.v49iS1.3670",
    "pmid": "34268206",
    "journal": "Iranian Journal of Public Health",
    "population": "528 kişi; temassız kızılötesi termometreyle bilek ve alın ölçümü, kulak termometresiyle karşılaştırma",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Bilek cilt sıcaklığı çekirdek sıcaklığının yaklaşık 1 °C altında okuyor ve onunla uyumu zayıf.\n- Fark, kişinin bulunduğu ortama (içeri / dışarıdan gelme) göre değişiyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Cilt sıcaklığı notunun \"bu bir ateş ölçümü değil; şüphede termometreyle ölç\" demesinin dayanağı.\n\n## Sınırlılıklar\n\n- Tek noktalık el termometresi ölçümü, takılı bir sensör değil; Fitbit'e aktarım dolaylı."
  },
  {
    "id": "chevance-2022",
    "title": "Accuracy and Precision of Energy Expenditure, Heart Rate, and Steps Measured by Combined-Sensing Fitbits Against Reference Measures: Systematic Review and Meta-analysis",
    "authors": [
      "Chevance G",
      "Golaszewski NM",
      "Tipton E",
      "Hekler EB",
      "Buman M",
      "Welk GJ",
      "Patrick K",
      "Godino JG"
    ],
    "year": 2022,
    "type": "meta-analysis",
    "doi": "10.2196/35626",
    "pmid": "35416777",
    "journal": "JMIR mHealth and uHealth",
    "population": "Nabız sensörlü Fitbit cihazları (Charge HR, Surge, Charge 2, Versa ve diğerleri); 52 çalışma, 1628 katılımcı; enerji harcaması 19 çalışmada (çoğu dolaylı kalorimetri, biri çift etiketli su)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Nabız ve hareketi birlikte kullanan Fitbit'lerin enerji harcamasını referans yöntemlerle karşılaştıran Bland-Altman meta-analizi.\n- Yanlılık riski yüksek çalışmalar çıkarıldığında Fitbit dakikada ortalama 2,77 kcal az tahmin ediyor; tek bir ölçümün sapması dakikada yaklaşık −12,75 ile +7,41 kcal arasına yayılabiliyor.\n- Az tahmin ve dağınıklık orta-şiddetli yoğunlukta hafif yoğunluğa göre daha büyük; en kötü sonuç bisiklette.\n- Ortalama yanlılık küçük görünse de kişiden kişiye ve ölçümden ölçüme yayılım geniş: tek bir değer güvenilir bir ölçüm sayılmaz.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Ortalama az tahmin, geniş yayılım | ilke | Arayüzde değer \"Tahmin\" etiketli, en yakın 10 kcal'e yuvarlanır (karar 0043) |\n\n## Sınırlılıklar\n\n- Çalışmaların çoğu laboratuvarda ve kısa süreli; takım sporu yok. Eski Fitbit modelleri; Fitbit Air değil.\n- Tam metin okundu (Europe PMC, PMC9047731)."
  },
  {
    "id": "choe-2025",
    "title": "Apple watch accuracy in monitoring health metrics: a systematic review and meta-analysis",
    "authors": [
      "Choe JP",
      "Kang M"
    ],
    "year": 2025,
    "type": "meta-analysis",
    "doi": "10.1088/1361-6579/adca82",
    "pmid": "40199339",
    "journal": "Physiological Measurement",
    "population": "56 çalışma, 270 etki büyüklüğü (enerji 71, nabız 148, adım 51); yetişkinler",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Apple Watch'un enerji harcaması, nabız ve adım ölçümleri referans yöntemlerle kıyaslandı.\n- Nabız ve adım genel olarak doğru; enerji harcamasında bütün alt gruplarda ortalama mutlak yüzde hata %10 geçerlik eşiğini aştı.\n- Doğruluk yaşa, sağlık durumuna, cihaz serisine, etkinliğin türüne ve şiddetine göre değişti.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| %10'un üzerinde (bütün alt gruplarda) | MAPE | Apple'ın enerji harcaması geçerlik eşiğinin dışında; \"tahmin\" olarak gösterilir (`enerji-harcamasi-tahmin-apple`) |\n| %10'un altında | MAPE | Apple nabzı geçerlik eşiği içinde (`nabiz-olcu-apple`) |\n\n## Sınırlılıklar\n\n- Çalışmaların çoğu etkinlik sırasında kısa ölçümler; günlük toplam enerji ve uyku nabzı ayrıca incelenmedi.\n- Sporculara özgü değil.\n- Yalnız özet okundu."
  },
  {
    "id": "collins-2021",
    "title": "UEFA expert group statement on nutrition in elite football. Current evidence to inform practical recommendations and guide future research",
    "authors": [
      "Collins J",
      "Maughan RJ",
      "Gleeson M",
      "Bilsborough J",
      "Jeukendrup A",
      "Morton JP",
      "Phillips SM",
      "Armstrong L",
      "Burke LM",
      "Close GL",
      "Duffield R",
      "Larson-Meyer E",
      "Louis J",
      "Medina D",
      "Meyer F",
      "Rollo I",
      "Sundgot-Borgen J",
      "Wall BT",
      "Boullosa B",
      "Dupont G",
      "Lizarraga A",
      "Res P",
      "Bizzini M",
      "Castagna C",
      "Cowie CM",
      "D'Hooghe M",
      "Geyer H",
      "Meyer T",
      "Papadimitriou N",
      "Vouillamoz M",
      "McCall A"
    ],
    "year": 2021,
    "type": "consensus",
    "doi": "10.1136/bjsports-2019-101961",
    "pmid": "33097528",
    "journal": "British Journal of Sports Medicine",
    "population": "Elit futbolcular, erkek ve kadın (UEFA uzman grubu; ayrıca hakemler ve akademi oyuncuları için ayrı bölümler)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Maçtan önceki gün (MD-1) antrenman genelde hafiftir; kas ve karaciğer glikojenini doldurmak için karbonhidrat günde kilo başına en az 6-8 g olmalı. Oyuncuların gerçek alımı çoğu zaman bunun altında (yaklaşık 4 g/kg) kalıyor; karbonhidrat yağın (gerekirse proteinin) yerine artırılıyor.\n- Maç günü de aynı 6-8 g/kg/gün çerçevesi içinde, başlama saatinden 3-4 saat önce kilo başına 1-3 g karbonhidrat içeren bir öğün öneriliyor. Öğün kolay sindirilmeli; katı bir hedefe uymaktan çok oyuncunun kendini iyi hissetmesi gözetilmeli.\n- Bir gecelik açlıkta karaciğer glikojeni yaklaşık yarıya inebiliyor; bu yüzden maç öncesi öğün özellikle öğle saatindeki maçlarda önemli, önceki günün beslenmesi de hazırlığın parçası.\n- Maça sıvı açığı olmadan başlamak için başlamadan 2-4 saat önce kilo başına 5-7 mL sıvı; maç sırasında ısınmadan sonra ve devre arasında yaklaşık 30-60 g karbonhidrat öneriliyor.\n- Maçtan sonra 4 saat boyunca saatte kilo başına yaklaşık 1 g karbonhidrat; maçtan sonraki gün (MD+1) ve sıkışık fikstürde maçlar arasındaki 48-72 saatte yine 6-8 g/kg/gün. Antrenman günlerinde ihtiyaç yüke göre 3-8 g/kg/gün arasında kayıyor; MD-1 ve MD+1 bu aralığın üst ucunda.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| en az 6-8 | g/kg/gün karbonhidrat | MD-1 (maçtan önceki gün), elit futbol |\n| 6-8 | g/kg/gün karbonhidrat | Maç günü genel çerçeve; MD+1 ve sıkışık fikstürde maçlar arası 48-72 saat |\n| 1-3 | g/kg karbonhidrat | Maç öncesi öğün |\n| 3-4 | saat | Maç öncesi öğün ile başlama arası |\n| 5-7 | mL/kg sıvı | Başlamadan 2-4 saat önce |\n| ≈ 30-60 | g karbonhidrat | Isınmadan sonra ve devre arasında (oyun sırasında ≈ 30-60 g/saat) |\n| ≈ 1 | g/kg/saat karbonhidrat | Maçtan sonraki 4 saat |\n| 3-8 | g/kg/gün karbonhidrat | Antrenman günleri, yüke göre (MD-1 ve MD+1 dışındaki günler için örnek 3-6) |\n\n## Sınırlılıklar\n\n- Futbola özgü; basketbola aktarım bir varsayım. Futbol maçı 90 dakika ve tek devre arası, basketbolda daha sık mola ve oyuncu değişikliği var; enerji ve glikojen maliyeti farklı olabilir. Metin, elit maçın glikojen maliyetinin henüz bilinmediğini kendisi söylüyor.\n- Uzman grubu bildirgesi: sistematik tarama değil, uzmanların bilgi ve deneyimine dayanan anlatı sentezi. Sayılar kişisel doz değil, genel aralık.\n- Akşam maçı için ayrı bir zamanlama verilmiyor; 3-4 saat kuralı başlama saatine göre genel.\n- Yayıncı sayfası otomatik isteğe kapalıydı (BMJ bot doğrulaması); yazarların kabul edilmiş el yazması okundu (Loughborough Üniversitesi deposu, figshare 13270088, CC BY-NC). Son sürümle küçük ifade farkları olabilir; sayılar yayımlanan sürümle karşılaştırılamadı.\n- Yazarların bir kısmının spor beslenmesi şirketleriyle bağı var (biri Gatorade Sports Science Institute / PepsiCo çalışanı, diğerleri danışmanlık ve araştırma desteği); karbonhidrat ve sporcu ürünleri konusunda çıkar çatışması olabilir."
  },
  {
    "id": "conte-2018",
    "title": "Monitoring Training Load and Well-Being During the In-Season Phase in National Collegiate Athletic Association Division I Men's Basketball",
    "authors": [
      "Conte D",
      "Kolb N",
      "Scanlan AT",
      "Santolamazza F"
    ],
    "year": 2018,
    "type": "cohort",
    "doi": "10.1123/ijspp.2017-0689",
    "pmid": "29431544",
    "journal": "International Journal of Sports Physiology and Performance",
    "population": "NCAA Division I erkek basketbolcular, n=10 (6 guard, 4 forvet), sezon içi",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Antrenman ve maç yükü her seansın sonunda seans RPE yöntemiyle, iyi oluş her seanstan önce kaydedildi.\n- Haftalık toplam yük haftadan haftaya çok dalgalandı (ani artışlar). İyi oluş ise ilk 11'ler ile yedekler arasında ve tek maçlı ile iki maçlı haftalar arasında belirgin farklılaşmadı.\n- Basketbolda seans RPE'yi ve seans öncesi iyi oluşu birlikte, her gün toplamanın uygulanabilir olduğunu gösteriyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. `zhang-2026` iyi oluş anketini bu çalışmaya dayandırıyor.\n\n## Sınırlılıklar\n\n- Küçük örneklem (n=10), tek takım, kolej düzeyi.\n- Yalnız özet okundu; anketin maddeleri ve aralığı bu çalışmanın tam metninden doğrulanmadı."
  },
  {
    "id": "danielsson-2020",
    "title": "The mechanism of hamstring injuries - a systematic review",
    "authors": [
      "Danielsson A",
      "Horvath A",
      "Senorski C",
      "Alentorn-Geli E",
      "Garrett WE",
      "Cugat R",
      "Samuelsson K",
      "Hamrin Senorski E"
    ],
    "year": 2020,
    "type": "systematic-review",
    "doi": "10.1186/s12891-020-03658-8",
    "pmid": "32993700",
    "journal": "BMC musculoskeletal disorders",
    "population": "Hamstring yaralanması mekanizmasını inceleyen 26 özgün çalışma",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Hamstring yaralanmalarını gerilme tipi ve sprint tipi mekanizmalar olarak sınıflıyor.\n- Sprint tipi yaralanmalar yüksek hızda koşuda, salınım fazının sonunda kas uzarken kasıldığı anda oluyor.\n\n## Uygulamada kullanılan sayılar\n\nSayı alınmadı; yalnız nitel bulgu (eşleme veya gerekçe) için kullanılır.\n\n## Sınırlılıklar\n\n- Çalışmaların çoğu futbol ve atletizmden; basketbola aktarım varsayım."
  },
  {
    "id": "davis-2022",
    "title": "In-Season Nutrition Strategies and Recovery Modalities to Enhance Recovery for Basketball Players: A Narrative Review",
    "authors": [
      "Davis JK",
      "Oikawa SY",
      "Halson S",
      "Stephens J",
      "O'Riordan S",
      "Luhrs K",
      "Sopena B",
      "Baker LB"
    ],
    "year": 2022,
    "type": "narrative-review",
    "doi": "10.1007/s40279-021-01606-7",
    "pmid": "34905181",
    "journal": "Sports Medicine",
    "population": "Basketbolcular, sezon içi (derleme; çoğu çalışma basketbol ve takım sporları)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sezon içinde toparlanmanın en çok kanıta dayanan dört bileşeni uyku, karbonhidrat, protein ve sıvı.\n- Basketbolcu için günde 5-7 g/kg karbonhidrat öneriliyor. Takım sporlarında orta ile çok yüksek yükte aralık 5-12 g/kg; alt uç orta yük ve az süre alan oyuncu, üst uç çok yoğun yük ve çok dakika oynayan oyuncu için.\n- İki maç arasında 8 saatten az varsa 4 saat boyunca saatte 1,0-1,2 g/kg karbonhidrat öneriliyor.\n- Protein günde 1,2-2,0 g/kg; her 4-5 saatte bir, öğün başına yaklaşık 0,31 g/kg.\n- Ter kaybı biliniyorsa ve iki seans arası kısaysa, kaybedilen her 1 kg için 1,0-1,5 L sıvı; 24 saat veya daha uzun ara varsa öğünlerle birlikte istendiği kadar içmek yeterli.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 5-7 | g/kg/gün karbonhidrat | Antrenman günü (basketbol) |\n| 1,2-2,0 | g/kg/gün protein | Her gün |\n| 0,31 (≈ 0,3) | g/kg öğün başına protein | 4-5 saatte bir |\n| 1,0-1,5 | L sıvı / kg kayıp | Ter testinden sonra, sonraki seansa kısa süre varsa |\n\n## Sınırlılıklar\n\n- Anlatı derlemesi (kanıt düzeyi 4). Sayılar ortak bildirgeye (thomas-2016) ve takım sporu çalışmalarına dayanıyor.\n- Sekiz yazardan beşi Gatorade Sports Science Institute (PepsiCo) çalışanı; sıvı ve karbonhidrat konusunda çıkar çatışması olabilir.\n- Tam metin okundu (açık erişim, CC BY)."
  },
  {
    "id": "day-2004",
    "title": "Monitoring exercise intensity during resistance training using the session RPE scale",
    "authors": [
      "Day ML",
      "McGuigan MR",
      "Brice G",
      "Foster C"
    ],
    "year": 2004,
    "type": "cross-sectional",
    "doi": "10.1519/R-13113.1",
    "pmid": "15142026",
    "journal": "Journal of Strength and Conditioning Research",
    "population": "Genç yetişkinler, n=19 (9 erkek, 10 kadın); yüksek, orta ve düşük yoğunlukta kuvvet antrenmanı, her biri iki kez",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Seanstan 30 dakika sonra verilen tek puan (seans RPE) kuvvet antrenmanının yoğunluğunu ayırt etti: yüksek yoğunluklu seans, orta ve düşük yoğunluklu seanstan daha zor puanlandı.\n- Az tekrarla ağır yük, çok tekrarla hafif yükten daha zor algılandı.\n- Aynı seans tekrarlandığında seans RPE tutarlıydı (ICC 0,88).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0,88 | ICC | Kuvvet antrenmanında seans RPE'sinin güvenilirliği; fitness profilinde `seans-rpe-olcek-fitness` |\n\n## Sınırlılıklar\n\n- Küçük örneklem; tek set ve beş hareketlik laboratuvar protokolü.\n- Sayılar özetten okundu."
  },
  {
    "id": "dejager-2026",
    "title": "Wearable-Derived Heart Rate Variability Across the Menstrual Cycle, Hormonal Contraceptive Use, and Reproductive Life Stages in Females: A Living Systematic Review",
    "authors": [
      "de Jager E",
      "Caulfield B",
      "Angelidi E",
      "MacNamee B",
      "Holden S"
    ],
    "year": 2026,
    "type": "systematic-review",
    "doi": "10.1007/s40279-025-02388-y",
    "pmid": "41545627",
    "journal": "Sports Medicine",
    "population": "Kadınlar (her yaş); giyilebilir / mobil cihazla HRV ölçen 16 çalışma (doğal döngü, hormonal korunma, menopoz, gebelik)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Giyilebilir cihazla ölçülen HRV doğal döngüde döngü başında daha yüksek, sonuna doğru daha düşük; zaman alanı ölçülerinde fark yaklaşık %3-9.\n- Hormonal korunma kullananlarda HRV daha düşük, özellikle döngünün sonunda.\n- Menopozdan sonra ve yaşla HRV düşme eğiliminde.\n- Yazarlar bu farkların kadın kullanıcıya HRV gösterilirken hesaba katılmasını öneriyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| %3-9 | HRV farkı | Döngü başı ile sonu arasında, giyilebilir cihaz; notun \"olabilir\" diliyle yazılmasının dayanağı (`dongu-notu`) |\n\n## Sınırlılıklar\n\n- Evre tanımları çalışmalar arasında farklı; nicel birleştirme (meta-analiz) yapılamadı. Kanıt kalitesi orta.\n- Yaşayan derleme: sonraki sürümlerde bulgular değişebilir.\n- Sayılar özetten ve tam metinden (açık: PMC13198475)."
  },
  {
    "id": "ding-2025",
    "title": "Daily steps and health outcomes in adults: a systematic review and dose-response meta-analysis",
    "authors": [
      "Ding D",
      "Nguyen B",
      "Nau T",
      "Luo M",
      "del Pozo Cruz B",
      "Dempsey PC",
      "Munn Z",
      "Jefferis BJ",
      "Sherrington C",
      "Calleja EA",
      "Hau Chong K",
      "Davis R",
      "Francois ME",
      "Tiedemann A",
      "Biddle SJH",
      "Okely A",
      "Bauman A",
      "Ekelund U",
      "Clare P",
      "Owen K"
    ],
    "year": 2025,
    "type": "meta-analysis",
    "doi": "10.1016/S2468-2667(25)00164-1",
    "pmid": "40713949",
    "journal": "Lancet Public Health",
    "population": "Yetişkinler; sistematik derlemede 57 çalışma (35 kohort), meta-analizlerde 31 çalışma (24 kohort), sonuca göre 61 594-161 176 katılımcı",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Günde 2000 adıma göre daha fazla adım; her nedenden ölüm, kalp-damar hastalığı, demans, depresif belirti ve düşme gibi sonuçlarda daha düşük riskle ilişkili.\n- Birkaç sonuçta riskteki düşüş günde yaklaşık 5000-7000 adımda yavaşlıyor; bazı sonuçlarda 7000'in üstünde de azalmayı sürdürüyor.\n- Yazarlar günde 7000 adımın bazı kişiler için 10 000'den daha gerçekçi ve ulaşılabilir bir hedef olabileceğini, daha hareketli olanlar için 10 000'in hala uygun olduğunu söylüyor; 10 000'in açık bir kanıta dayanmadığını belirtiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 7000 | adım / gün | Gerçekçi bir başvuru noktası (açıklama metni; hedef ya da uyarı değil) |\n| 5000-7000 | adım / gün | Bazı sonuçlarda riskteki düşüşün yavaşladığı aralık (açıklama metni) |\n\n## Sınırlılıklar\n\n- Makalenin bir düzeltme notu var (Lancet Public Health 2025; 10(9): e731, DOI 10.1016/S2468-2667(25)00199-9, PMID 40883040); notun içeriği okunamadı. Okunan PDF'te 7000'e karşı 2000 adımda ölüm risk oranı özette 0,53, kanıt kesinliği tablosunda 0,8 yazıyor. Bu yüzden uygulamada risk oranı kullanılmaz; yalnız ilişkinin yönü ve 7000 başvuru noktası.\n- Gözlemsel çalışmalar; ölüm ve kalp-damar dışındaki sonuçlarda çalışma az, yazarlara göre keşif niteliğinde. Cinsiyete ve cihazın takıldığı yere göre alt analiz yok.\n- Tam metin Universidad Europea ABACUS deposundaki PDF'ten okundu (düzeltmeden önceki mi sonraki mi, belli değil)."
  },
  {
    "id": "ding-2026",
    "title": "Acute:chronic workload ratio and load management for team sports: a multilevel meta-analysis",
    "authors": [
      "Ding L",
      "Weldon A",
      "Xu J",
      "Malone S",
      "Sampaio J",
      "Zhang Z",
      "Zhou Z",
      "Liu X",
      "Han S",
      "Xu K",
      "Wang Y",
      "Yuan P"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.3389/fpubh.2026.1896651",
    "pmid": "42662491",
    "journal": "Frontiers in Public Health",
    "population": "Takım sporcuları; 41 ileriye dönük çalışma, 16'sı meta-analizde (797 sporcu)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Yüksek oran, sakatlık riskindeki artışla küçük-orta düzeyde ilişkili; ancak çalışmalar arasındaki fark çok büyük (I² yaklaşık yüzde 96).\n- İlişki temaslı ve temassız sakatlıklarda daha belirgin; zaman kaybettiren sakatlıklarda ve diğer alt gruplarda anlamlı değil.\n- Sonuç: oran tek başına nedensel ya da tahmin edici bir model olarak kullanılmamalı; bireyselleştirilmiş, çok göstergeli bir yük yönetiminin içinde bağlam veren bir izleme göstergesi olarak okunmalı.\n- Dahil edilen çalışmalarda kayan ortalama ve EWMA, bağlı ve bağsız hesapların hepsi var.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan eşik alınmadı. Oranın HoopLab'de \"bağlam göstergesi\" olarak sunulmasının en güncel ve en yüksek düzeydeki dayanağı.\n\n## Sınırlılıklar\n\n- Yüksek heterojenlik; basketbol çalışması az.\n- Açık erişimli tam metnin ilgili bölümleri okundu (PMC13520966)."
  },
  {
    "id": "dobbs-2019",
    "title": "The Accuracy of Acquiring Heart Rate Variability from Portable Devices: A Systematic Review and Meta-Analysis",
    "authors": [
      "Dobbs WC",
      "Fedewa MV",
      "MacDonald HV",
      "Holmes CJ",
      "Cicone ZS",
      "Plews DJ",
      "Esco MR"
    ],
    "year": 2019,
    "type": "meta-analysis",
    "doi": "10.1007/s40279-019-01061-5",
    "pmid": "30706234",
    "journal": "Sports Medicine",
    "population": "23 doğrulama çalışması, 301 etki büyüklüğü; taşınabilir cihazlar EKG'ye karşı (2017 Temmuz'a kadar yayınlar)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Taşınabilir cihazların HRV değerleri EKG'den küçük ama çok heterojen bir farkla ayrıldı.\n- Hatanın büyüklüğünü ölçünün türü, vücut pozisyonu ve cinsiyet etkiledi; cihazın kendisi etkilemedi.\n- Ölçüler arasında en büyük mutlak hata SDNN'deydi; aykırı değerler çıkarılınca bu fark anlamlılığını yitirdi.\n- Yazarlar küçük hatanın sahada pratiklik karşılığında kabul edilebilir olduğunu söylüyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| SDNN'de hata diğer ölçülerden büyük | ilke | Apple yolunda HRV tek başına durum tetiklemez, yalnız uyku nabzıyla birlikte (`gunun-durumu-apple`) |\n\n## Sınırlılıklar\n\n- 2017'ye kadar olan cihazlar; çoğu göğüs bandı ve parmak / kamera ölçümü. Apple Watch'un bugünkü algoritması kapsamda değil.\n- Heterojenlik çok yüksek (I² ~%79).\n- Yalnız özet okundu."
  },
  {
    "id": "doeven-2018",
    "title": "Postmatch recovery of physical performance and biochemical markers in team ball sports: a systematic review",
    "authors": [
      "Doeven SH",
      "Brink MS",
      "Kosse SJ",
      "Lemmink KAPM"
    ],
    "year": 2018,
    "type": "systematic-review",
    "doi": "10.1136/bmjsem-2017-000264",
    "pmid": "29527320",
    "journal": "BMJ open sport & exercise medicine",
    "population": "Takım top sporları oyuncuları; 28 çalışma",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Maç sonrası toparlanmayı sıçrama ve sprint testleri ile kan göstergeleri (kreatin kinaz, kortizol, testosteron) üzerinden derliyor.\n- Performans testleri toparlandığında kas hasarı göstergeleri hala toparlanmamış olabiliyor.\n- Kreatin kinazın başlangıca dönmesi 72 saate kadar veya daha uzun sürebiliyor; futbol ve ragbi diğer top sporlarından daha uzun toparlanma gerektiriyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Kreatin kinaz toparlanması | ≤ 72 saat veya daha uzun | maç sonrası, takım top sporları |\n\n## Sınırlılıklar\n\n- Çalışmalar arasında yöntem farkı büyük; basketbol verisi sınırlı."
  },
  {
    "id": "doherty-2024",
    "title": "Keeping Pace with Wearables: A Living Umbrella Review of Systematic Reviews Evaluating the Accuracy of Consumer Wearable Technologies in Health Measurement",
    "authors": [
      "Doherty C",
      "Baldwin M",
      "Keogh A",
      "Caulfield B",
      "Argent R"
    ],
    "year": 2024,
    "type": "systematic-review",
    "doi": "10.1007/s40279-024-02077-2",
    "pmid": "39080098",
    "journal": "Sports Medicine",
    "population": "Tüketici giyilebilirlerinin doğruluğunu inceleyen 24 sistematik derleme (şemsiye derleme); enerji harcaması için 8 derleme, 218 çalışma, 7734 katılımcı",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sürekli güncellenen bir şemsiye derleme: tüketici giyilebilirlerinin ölçtüğü her büyüklük için sistematik derlemeleri bir araya getiriyor.\n- Enerji harcamasında cihazlar ortalamada az tahmin ediyor (grup ortalaması yaklaşık dakikada −3 kcal ya da −%3). Tek tek çalışmalardaki hata −%21,27 ile +%14,76 arasında dağılıyor.\n- Yazarlar çalışmalar arasındaki farklılık yüzünden kesin bir doğruluk yargısına varılamayacağını söylüyor; birincil çalışmaların bir kısmı kabul gören bir referans yöntem kullanmamış.\n- Enerji harcamasındaki tek yüksek kaliteli derleme Fitbit'e özgü (chevance-2022).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| −21,27 ile +14,76 | % | Birincil çalışmalarda enerji harcaması hatasının aralığı; yön çoğunlukla az tahmin (açıklama metni, sayı arayüzde kullanılmaz) |\n\n## Sınırlılıklar\n\n- Şemsiye düzeyi: aktivite türüne göre ayrım sınırlı, takım sporu ayrı değerlendirilmemiş.\n- Fitbit Air ve profesyonel sporcular kapsamda değil.\n- Tam metin okundu (Europe PMC, PMC11560992)."
  },
  {
    "id": "duking-2021",
    "title": "Monitoring and adapting endurance training on the basis of heart rate variability monitored by wearable technologies: A systematic review with meta-analysis",
    "authors": [
      "Düking P",
      "Zinner C",
      "Trabelsi K",
      "Reed JL",
      "Holmberg HC",
      "Kunz P",
      "Sperlich B"
    ],
    "year": 2021,
    "type": "meta-analysis",
    "doi": "10.1016/j.jsams.2021.04.012",
    "pmid": "34489178",
    "journal": "Journal of Science and Medicine in Sport",
    "population": "8 çalışma, 9 müdahale, 198 katılımcı; HRV'si giyilebilir cihazla ölçülen dayanıklılık sporcuları",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Giyilebilir cihazla ölçülen HRV'ye göre ayarlanan antrenman, sabit programa göre submaksimal fizyolojik göstergelerde orta düzeyde daha iyi sonuç verdi.\n- Performans ve VO2peak üzerindeki fark küçük ve anlamlı değil; HRV yönlendirmesinde performansta yanıt vermeyen kişi sayısı daha az.\n- HRV grubunda genellikle daha az orta ve yüksek yoğunluklu seans yapıldı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Giyilebilir cihaz HRV'si karar için kullanılabilir | ilke | Bileklik ölçümüyle bant yaklaşımı; etki küçük, arayüz kesinlik iddia etmez |\n\n## Sınırlılıklar\n\n- Dayanıklılık sporcuları, az sayıda çalışma, farklı protokoller.\n- Yalnız özet okundu."
  },
  {
    "id": "elliottsale-2020",
    "title": "The Effects of Oral Contraceptives on Exercise Performance in Women: A Systematic Review and Meta-analysis",
    "authors": [
      "Elliott-Sale KJ",
      "McNulty KL",
      "Ansdell P",
      "Goodall S",
      "Hicks KM",
      "Thomas K",
      "Swinton PA",
      "Dolan E"
    ],
    "year": 2020,
    "type": "meta-analysis",
    "doi": "10.1007/s40279-020-01317-5",
    "pmid": "32666247",
    "journal": "Sports Medicine",
    "population": "Oral kontraseptif kullanan ve doğal döngülü kadınlar; 42 çalışma, n=590",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Hap kullananların performansı doğal döngülü kadınlara göre ortalamada çok az düşük olabilir; grup düzeyindeki etki büyük olasılıkla önemsiz.\n- Hap döngüsü içinde (etken haplar ile ara hafta) performans tutarlı.\n- Kanıt genel bir \"kullan / kullanma\" önerisine yetmiyor; performans öncelikliyse kişisel yaklaşım öneriliyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Hormonal korunmada da döngüye göre antrenman önerisi yapılmamasının dayanağı (`dongu-notu`).\n\n## Sınırlılıklar\n\n- Çalışmaların %83'ü orta, düşük ya da çok düşük kalitede.\n- Yalnız oral kontraseptif; spiral, implant gibi diğer yöntemler kapsam dışı.\n- Özetten okundu (tam metin açık: PMC7497464)."
  },
  {
    "id": "elliottsale-2021",
    "title": "Methodological Considerations for Studies in Sport and Exercise Science with Women as Participants: A Working Guide for Standards of Practice for Research on Women",
    "authors": [
      "Elliott-Sale KJ",
      "Minahan CL",
      "de Jonge XAKJ",
      "Ackerman KE",
      "Sipilä S",
      "Constantini NW",
      "Lebrun CM",
      "Hackney AC"
    ],
    "year": 2021,
    "type": "expert-opinion",
    "doi": "10.1007/s40279-021-01435-8",
    "pmid": "33725341",
    "journal": "Sports Medicine",
    "population": "Spor bilimi araştırmalarında kadın katılımcılar (sporcu ve sporcu olmayan); uzman grubu yöntem kılavuzu",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kadınlarla yapılan spor bilimi çalışmalarında döngü, hormonal korunma, gebelik ve menopoz için ortak terim ve yöntem öneriyor.\n- Düzenli (eumenoreik) döngüyü 21-35 gün uzunluk, yılda en az 9 ardışık adet ve hormon / yumurtlama kanıtıyla tanımlıyor; yalnız takvimle izlenen döngüyü ayrı adlandırıyor.\n- 35 günden uzun döngüyü oligomenore, gebelik dışında art arda en az 3 adetin olmamasını ikincil amenore sayıyor.\n- Döngü özelliklerinin en az iki ay takvimle izlenmesini öneriyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 21-35 | gün | Döngü uzunluğunun düzenli sayıldığı aralık; dışındaki döngüde evre hesaplanmaz (`dongu-evre`) |\n| > 35 | gün | Oligomenore tanımı; yönlendirme notu (`dongu-duzensiz`) |\n\n## Sınırlılıklar\n\n- Araştırma yöntemi kılavuzu, klinik kılavuz değil; uzman görüşü düzeyinde. Döngü uzunluğu aralığı jinekolojik tanımlara dayanır.\n- HoopLab hormon ölçmez: döngü takvim sayımıyla izlenir ve evre \"tahmin\"dir.\n- Sayılar tam metinden okundu (açık: PMC8053180, Tablo 1)."
  },
  {
    "id": "feehan-2018",
    "title": "Accuracy of Fitbit Devices: Systematic Review and Narrative Syntheses of Quantitative Data",
    "authors": [
      "Feehan LM",
      "Geldman J",
      "Sayre EC",
      "Park C",
      "Ezzat AM",
      "Yoo JY",
      "Hamilton CB",
      "Li LC"
    ],
    "year": 2018,
    "type": "systematic-review",
    "doi": "10.2196/10527",
    "pmid": "30093371",
    "journal": "JMIR mHealth and uHealth",
    "population": "Fitbit cihazlarının doğruluğunu inceleyen 67 çalışma; enerji harcaması için kontrollü ortamda 18 çalışma (dolaylı ya da doğrudan kalorimetri), serbest yaşamda 3 çalışma",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kontrollü ortamdaki karşılaştırmaların çok azı ölçülen enerji harcamasına ±%3 yakınlıkta.\n- Hatanın yönü hareketin türüne bağlı: düz zeminde sürekli yürüyüşte Fitbit fazla tahmin ederken, dur-kalklı hareketlerde (ev işi ya da spor benzeri etkinlikler) karşılaştırmaların çoğunda az tahmin ediyor; ortalama hata yaklaşık −%12 ile −%19 arasında.\n- Yazarlar Fitbit'in enerji harcamasını tutarlı biçimde doğru ölçmediği sonucuna varıyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Dur-kalklı ve spor benzeri harekette çoğunlukla az tahmin | ilke | Basketbol seanslarının kalorisi büyük olasılıkla düşük okunur (açıklama metni) |\n\n## Sınırlılıklar\n\n- Modeller çoğunlukla 2015 öncesi; bilek ve gövdeye takılan cihazlar birlikte sentezlenmiş; karşılaştırmalar eşit ağırlıklı (meta-analiz değil).\n- Basketbol ya da sıçramalı hareket ayrıca incelenmemiş; \"spor benzeri\" etkinliklerden aktarım.\n- Tam metin okundu (Europe PMC, PMC6107736)."
  },
  {
    "id": "ferioli-2020",
    "title": "Determining the relationship between load markers and non-contact injuries during the competitive season among professional and semi-professional basketball players",
    "authors": [
      "Ferioli D",
      "La Torre A",
      "Tibiletti E",
      "Dotto A",
      "Rampinini E"
    ],
    "year": 2020,
    "type": "cohort",
    "doi": "10.1080/15438627.2020.1808980",
    "pmid": "32812787",
    "journal": "Research in Sports Medicine",
    "population": "Profesyonel ve yarı profesyonel erkek basketbolcular, n=35 (yaş 24 ± 6), 1-2 sezon; seans RPE iç yükü",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Haftalık ortalama RPE, haftalık yük, maruziyet, haftadan haftaya yük değişimi ve 1:2, 1:3, 1:4 haftalık akut / kronik oranlar incelendi; sonraki haftadaki temassız sakatlıkla ilişki arandı.\n- Hiçbir yük göstergesi temassız sakatlıkla ilişkili çıkmadı ve hiçbiri sakatlığı tahmin edemedi (eğri altındaki alan yaklaşık 0,5, yani şans düzeyi).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Haftadan haftaya yük değişimi | AU | Basketbolda kullanılan bir gösterge; HoopLab'de eşiksiz, yalnız gösterilir |\n\n## Sınırlılıklar\n\n- Küçük örneklem; yalnız temassız sakatlıklar.\n- Yalnız özet okundu. Çevrimiçi yayını 2020, basılı sayısı 2021."
  },
  {
    "id": "finnern-2026",
    "title": "Qualitative and quantitative situational characteristics of muscle strains in sports: a systematic review and meta-analysis",
    "authors": [
      "Finnern LS",
      "Wilke J",
      "Willwacher S",
      "Pasanen K",
      "Hollander K",
      "Dalos D",
      "Welsch GH",
      "Krosshaug T",
      "Edouard P",
      "Gronwald T",
      "Hoenig T"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.1136/bjsports-2025-110327",
    "pmid": "41558842",
    "journal": "British journal of sports medicine",
    "population": "21 video analizi çalışması, 728 temassız veya dolaylı kas zorlanması, çeşitli sporlar",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kas zorlanmalarının çoğu koşuyla ilgili ya da kasın aktifken boyunun değiştiği spora özgü hareketlerde oluyor.\n- Hamstringde dizin tam açılmaya yakın olduğu an, adduktorlarda kalçanın açılıp dışa dönmesiyle hızlı uzama, baldırda diz düzken ayak bileğinin bükülmesi tipik örüntüler.\n\n## Uygulamada kullanılan sayılar\n\nSayı alınmadı; yalnız nitel bulgu (eşleme veya gerekçe) için kullanılır.\n\n## Sınırlılıklar\n\n- Yalnız özet okundu; çalışmaların çoğu futbol."
  },
  {
    "id": "foster-1998",
    "title": "Monitoring training in athletes with reference to overtraining syndrome",
    "authors": [
      "Foster C"
    ],
    "year": 1998,
    "type": "cohort",
    "doi": "10.1097/00005768-199807000-00023",
    "pmid": "9662690",
    "journal": "Medicine & Science in Sports & Exercise",
    "population": "Deneyimli sporcular, n=25",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sporcular antrenmanlarını seans RPE × süre yöntemiyle kaydetti; basit hastalıklar (aşırı antrenmanın sık anılan bir belirtisi) yük, monotonluk ve gerilimle karşılaştırıldı.\n- Monotonluk: haftanın günlük yük ortalamasının, aynı günlük yüklerin standart sapmasına bölümü (gün gün az değişen, tekdüze antrenman yüksek monotonluk verir). Gerilim: haftalık yük × monotonluk.\n- Hastalıkların büyük kısmı, sporcular kendilerine özgü eşikleri aştığında, en çok da gerilimle ilişkili olarak ortaya çıktı. Eşikler sporcuya özgü; evrensel bir değer verilmiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Monotonluk = 7 günün günlük yük ortalaması / standart sapması | - | Dinlenme günü 0 yükle dahil |\n| Gerilim = 7 günlük toplam yük × monotonluk | AU | |\n\nEşik kullanılmaz; sık anılan \"monotonluk 2'nin üstü\" eşiği doğrulanmış bir kaynakta bulunamadı.\n\n## Sınırlılıklar\n\n- Küçük örneklem, sonuç ölçüsü sakatlık değil basit hastalık.\n- Yalnız özet okundu; tanımlar açık erişimli haddad-2017 tam metninden de doğrulandı. Standart sapmanın örneklem mi popülasyon mu olduğu iki kaynakta da yazmıyor; HoopLab örneklem SD'si (n − 1) kullanır."
  },
  {
    "id": "foster-2001",
    "title": "A new approach to monitoring exercise training",
    "authors": [
      "Foster C",
      "Florhaug JA",
      "Franklin J",
      "Gottschall L",
      "Hrovatin LA",
      "Parker S",
      "Doleshal P",
      "Dodge C"
    ],
    "year": 2001,
    "type": "cross-sectional",
    "doi": "10.1519/00124278-200102000-00019",
    "pmid": "11708692",
    "journal": "Journal of Strength and Conditioning Research",
    "population": "Sağlıklı yetişkinler (bisiklet egzersizi) ve basketbol antrenmanı yapan erkekler",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Seans RPE yöntemi, kalp atım hızına dayalı nesnel bir yükle karşılaştırıldı. Hem sabit ve aralıklı bisiklet egzersizinde hem basketbol antrenmanında iki yöntem arasında tutarlı bir ilişki bulundu.\n- Seans RPE ile hesaplanan mutlak değer, kalp atımı yöntemininkinden yüksek çıktı; iki bölümdeki ilişki ise neredeyse aynıydı.\n- Yazarların sonucu: seans RPE, egzersiz türünden bağımsız olarak antrenmanı sayısallaştırmanın geçerli bir yolu.\n\n## Uygulamada kullanılan sayılar\n\nÖlçek ve hesap bu çalışmanın yöntemi; ayrıntılar açık erişimli `haddad-2017` derlemesinden doğrulandı.\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0-10 | RPE (değiştirilmiş CR-10) | Seans bittikten sonra, tüm seans için tek puan |\n| RPE × süre | AU (keyfi birim) | Seans yükü |\n\n## Sınırlılıklar\n\n- Küçük örneklemler; basketbol bölümü kolej düzeyinde.\n- Yalnız özet okundu."
  },
  {
    "id": "fowler-2017",
    "title": "Greater Effect of East versus West Travel on Jet Lag, Sleep, and Team Sport Performance",
    "authors": [
      "Fowler PM",
      "Knez W",
      "Crowcroft S",
      "Mendham AE",
      "Miller J",
      "Sargent C",
      "Halson S",
      "Duffield R"
    ],
    "year": 2017,
    "type": "cohort",
    "doi": "10.1249/MSS.0000000000001374",
    "pmid": "28719491",
    "journal": "Medicine and Science in Sports and Exercise",
    "population": "Fiziksel olarak antrenmanlı erkekler, n=10 (elit veya basketbolcu değil); Avustralya ile Katar arasında 8 saat dilimi, yaklaşık 21 saatlik uçuş, önce batıya sonra doğuya",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Aynı kişiler yolculuktan iki hafta önce ve 8 saat dilimi geçen batı ve doğu yolculuklarının ardından ilk 4 gün, sabah ve akşam test edilmiş (sıçrama, 20 m sürat, Yo-Yo aralıklı koşu; algısal ölçekler; bileklik ve uyku günlüğü).\n- Doğuya yolculuktan sonra uyku daha geç başlayıp daha geç bitmiş, yatakta geçen süre ve uyku süresi kısalmış; batıda ve yolculuk öncesinde bu görülmemiş.\n- Jet lag, yorgunluk ve motivasyon puanları doğuda hem öncesine hem batıya göre kötü; batıda da yolculuk öncesine göre kötü.\n- Aralıklı koşu ve sürat performansı doğu yolculuğundan sonra düşmüş; düşüş özellikle varıştan sonraki ilk 72 saatte belirgin.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 72 | saat | Doğuya uzun uçuştan sonra sürat ve aralıklı koşu performansının en çok etkilendiği dönem (8 saat dilimi, n=10) |\n| Doğu > batı | yön | Uyku, jet lag, yorgunluk ve motivasyon doğu yolculuğundan sonra daha kötü; yönü belirtmek için kullanılır, eşik değil |\n\n## Sınırlılıklar\n\n- Yalnız özet okundu (dergi tam metni açık erişimli değil, PMC'de yok).\n- Küçük örneklem (n=10), antrenmanlı ama elit olmayan erkekler; basketbola özgü değil.\n- Batı yolculuğu her zaman önce, doğu (dönüş) sonra yapılmış; sıra etkisi ve eve dönüşün etkisi yönden ayrılamaz.\n- Uyku bileklikle ve günlükle ölçülmüş; iç saat fazı ölçülmemiş.\n- Makale için yayıncının bir düzeltme notu var (PMID 29337714); içeriği okunamadı. Geri çekilme yok."
  },
  {
    "id": "fox-2020",
    "title": "Losing Sleep Over It: Sleep in Basketball Players Affected by Game But Not Training Workloads",
    "authors": [
      "Fox JL",
      "Scanlan AT",
      "Stanton R",
      "O'Grady CJ",
      "Sargent C"
    ],
    "year": 2020,
    "type": "cohort",
    "doi": "10.1123/ijspp.2019-0676",
    "pmid": "32814308",
    "journal": "International Journal of Sports Physiology and Performance",
    "population": "Yarı profesyonel erkek basketbolcular, n=7; hazırlık ve sezon içi dönem",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Antrenman ve maç yükünü (ivmeölçer PlayerLoad, nabız bölgeleri, seans RPE) ölçüp aynı gecenin uykusunu bileklik ve uyku günlüğüyle izliyor.\n- Maç gecelerinde uykuya dalış saati, antrenman veya maç olmayan gecelere göre daha geç.\n- Yükü yüksek maçlardan sonra yatakta geçen süre ve uyku süresi kısalıyor.\n- Antrenman yükü, düşük de yüksek de olsa, uyku süresini ve kalitesini değiştirmiyor; etki maça özgü.\n- Yazarlar yüksek yüklü maçın ertesi günü için şekerleme ve antrenman / seyahat saatini kaydırmayı öneriyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| (sayı kullanılmıyor) | | Maç gecesi daha geç uykuya dalış ve yüksek yüklü maç sonrası kısa uyku nitel olarak anlatılır; dakika farkı özette yok |\n\n## Sınırlılıklar\n\n- Çok küçük örneklem (7 oyuncu), tek takım, yarı profesyonel düzey.\n- Maç saatleri özette verilmiyor; geç uyku dalışının ne kadarının akşam maçından, ne kadarının yük veya uyarılmışlıktan geldiği ayrıştırılamıyor.\n- Bileklik tabanlı uyku ölçümü; polisomnografiyle doğrulanmış değil.\n- Yalnız özet okundu (Human Kinetics, Europe PMC'de tam metin yok)."
  },
  {
    "id": "fradkin-2010",
    "title": "Effects of warming-up on physical performance: a systematic review with meta-analysis",
    "authors": [
      "Fradkin AJ",
      "Zazryn TR",
      "Smoliga JM"
    ],
    "year": 2010,
    "type": "meta-analysis",
    "doi": "10.1519/JSC.0b013e3181c643a0",
    "pmid": "19996770",
    "journal": "Journal of Strength and Conditioning Research",
    "population": "İnsan çalışmaları, fiziksel aktivite ve spor; 32 yüksek kaliteli çalışma (1966-2008)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Isınmanın performansa etkisini sistematik derleme ve meta-analizle inceliyor; yalnız germe içeren ısınmalar dışarıda bırakılmış.\n- İncelenen ölçütlerin büyük çoğunluğunda yeterli bir ısınmadan sonra performans iyileşmiş.\n- Isınmanın sporcuya zarar verdiğine dair çok az kanıt bulmuş.\n- İyi yürütülmüş randomize kontrollü çalışma az; ısınmanın rolünü netleştirmek için daha fazlası gerekiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| (sayı kullanılmıyor) | | Koç maç günü ısınmanın önemini kaynaklı anlatır; süre veya yoğunluk önermez |\n\n## Sınırlılıklar\n\n- Basketbola özgü değil; çalışmalar farklı spor ve testlerden.\n- Isınma biçimleri (süre, yoğunluk, içerik) çalışmalar arasında farklı; tek bir protokol çıkmıyor.\n- Az sayıda RCT."
  },
  {
    "id": "fukagawa-2022",
    "title": "USDA's FoodData Central: what is it and why is it needed today?",
    "authors": [
      "Fukagawa NK",
      "McKillop K",
      "Pehrsson PR",
      "Moshfegh A",
      "Harnly J",
      "Finley J"
    ],
    "year": 2022,
    "type": "expert-opinion",
    "doi": "10.1093/ajcn/nqab397",
    "pmid": "34893796",
    "journal": "The American Journal of Clinical Nutrition",
    "population": "Yok (besin bileşimi veritabanının tanıtımı; USDA Tarımsal Araştırma Servisi)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- FoodData Central (FDC), USDA'nın besin bileşimi verisini tek yerde toplayan sistem. Beş veri türü var: Foundation Foods, Experimental Foods, SR Legacy, FNDDS ve markalı ürünler.\n- SR Legacy, uzun yıllar kullanılan standart referans veritabanının son, artık güncellenmeyen sürümü; ev ölçülerinin gram karşılıklarını da içeriyor.\n- Amaç, besin değerlerini şeffaf, belgeli ve web üzerinden kolay erişilir kılmak.\n\n## Uygulamada kullanılan sayılar\n\nBu makaleden sayı alınmıyor. Öğün kaydındaki besin listesinin değerleri (100 g'daki karbonhidrat ve protein, ev ölçüsünün gram karşılığı) doğrudan FDC'den, her besinin FDC kimliğiyle alınır: `research/foods/foods.json`.\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| FDC kimliği | — | Her besin satırında; değer FDC API'siyle yeniden doğrulanabilir |\n\n## Sınırlılıklar\n\n- Veritabanı tanıtımı, kanıt düzeyi yok (yöntemsel kaynak). Veri ABD besinlerinden; Türk yemekleri birebir karşılanmıyor, eşleme yaklaşık.\n- Veri kamu malı (CC0 1.0; FDC API kılavuzunda yazıyor). Önerilen atıf: U.S. Department of Agriculture, Agricultural Research Service. FoodData Central, 2019. fdc.nal.usda.gov.\n- Yalnız özet okundu."
  },
  {
    "id": "gabbett-2016",
    "title": "The training—injury prevention paradox: should athletes be training smarter and harder?",
    "authors": [
      "Gabbett TJ"
    ],
    "year": 2016,
    "type": "narrative-review",
    "doi": "10.1136/bjsports-2015-095788",
    "pmid": "26758673",
    "journal": "British Journal of Sports Medicine",
    "population": "Takım sporları çalışmalarının derlemesi (kriket, ragbi ligi, Avustralya futbolu ağırlıklı)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Yüksek yükün kendisinden çok, sporcunun hazır olmadığı ani yük artışlarının sakatlıkla ilişkili olduğunu savunuyor; yüksek kronik yükün koruyucu olabileceğini öne sürüyor.\n- Akut / kronik yük oranını (son haftanın yükü / son haftaların ortalaması) bu fikrin ölçüsü olarak öneriyor.\n- Oranın yaklaşık 0,8-1,3 arasını düşük riskli bölge, 1,5 ve üstünü yüksek riskli bölge olarak tarif ediyor; önerinin bireysel sporlara aktarılmasında temkin istiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| ≥ 1,5 | oran | Akut / kronik yük; \"belirgin artış\" notunun eşiği. Sakatlık tahmini olarak kullanılmaz |\n\n0,8-1,3 aralığı HoopLab'de kullanılmaz ([0025](../../docs/decisions/0025-antrenman-yuku.md)): \"güvenli bölge\" rengi gösterilmez.\n\n## Sınırlılıklar\n\n- Anlatı derlemesi; bölgeler başka takım sporlarından geliyor, basketbolda doğrulanmadı (chan-2024, ferioli-2020).\n- Oranın kendisi sonradan güçlü yöntem eleştirileri aldı (lolli-2017, impellizzeri-2020, impellizzeri-2021).\n- Açık erişimli tam metnin ilgili bölümleri okundu (PMC4789704)."
  },
  {
    "id": "gabbett-2025",
    "title": "From Tissue to System: What Constitutes an Appropriate Response to Loading?",
    "authors": [
      "Gabbett TJ",
      "Oetter E"
    ],
    "year": 2025,
    "type": "narrative-review",
    "doi": "10.1007/s40279-024-02126-w",
    "pmid": "39527327",
    "journal": "Sports medicine (Auckland, N.Z.)",
    "population": "Derleme; sağlıklı sporcular ve rehabilitasyondaki hastalar",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Dokuların yüke verdiği yanıt ve toparlanma süresi birbirinden çok farklıdır; toparlanma burada benzer bir uyarıyı zarar görmeden yeniden alabilmeye hazır olmak diye tanımlanıyor.\n- Çok sıçrama ve sekme (gerilme-kısalma döngüsü) yüklenmesi almış tendonlar için benzer bir dozdan önce yaklaşık 48 saatlik ara öneriliyor.\n- Eksantrik egzersizin yol açtığı kas hasarında benzer büyüklükte iki yük arasında 72 saat veya daha uzun süre gerekebiliyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Tendon: benzer yük öncesi ara | 48 saat | çok sıçramalı / gerilme-kısalma döngüsü yüklenmesi sonrası |\n| Kas: benzer yük öncesi ara | ≥ 72 saat | eksantrik egzersize bağlı kas hasarı sonrası |\n\n## Sınırlılıklar\n\n- Derleme; süreler farklı çalışmalardan derlenmiş, bireysel farklar büyük.\n- Yalnız özet okundu (açık erişimde değil); kullanılan iki süre özette açıkça yazıyor."
  },
  {
    "id": "gallo-2016",
    "title": "Pre-training perceived wellness impacts training output in Australian football players",
    "authors": [
      "Gallo TF",
      "Cormack SJ",
      "Gabbett TJ",
      "Lorenzen CH"
    ],
    "year": 2016,
    "type": "cohort",
    "doi": "10.1080/02640414.2015.1119295",
    "pmid": "26637525",
    "journal": "Journal of Sports Sciences",
    "population": "Profesyonel Avustralya futbolcuları, n=36, 15 beceri antrenmanı",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Oyuncular her sabah antrenmandan önce beş maddelik bir iyi oluş anketi doldurdu (uyku kalitesi, yorgunluk, stres, ruh hali, kas ağrısı); sonuç oyuncunun kendi değerlerine göre z-skoru olarak ifade edildi.\n- Sabah iyi oluş z-skoru −1 olan oyuncuların o günkü antrenmandaki dış yükü (ivmeölçer yükü) küçük ama anlamlı ölçüde düşüktü.\n- Sabah iyi oluşunun, o gün oyuncudan beklenebilecek antrenman yoğunluğu hakkında bilgi verdiği sonucuna varıldı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| z = −1 | kişisel SD | Check-in notu: bugünkü toplam, kendi önceki 4 haftanın ortalamasının 1 SD altındaysa \"alıştığından belirgin düşük\" |\n\n## Sınırlılıklar\n\n- Avustralya futbolu, tek takım, 15 seans; basketbola aktarım varsayım.\n- −1 z-skoru çalışmada bir etki büyüklüğü birimi, doğrulanmış bir uyarı eşiği değil.\n- z-skorunun hangi dönemin ortalaması ve SD'siyle hesaplandığı özetten belli değil; HoopLab kişisel bant penceresini (önceki 4 hafta) kullanıyor.\n- Yalnız özet okundu."
  },
  {
    "id": "gallo-2017",
    "title": "Self-Reported Wellness Profiles of Professional Australian Football Players During the Competition Phase of the Season",
    "authors": [
      "Gallo TF",
      "Cormack SJ",
      "Gabbett TJ",
      "Lorenzen CH"
    ],
    "year": 2017,
    "type": "cohort",
    "doi": "10.1519/JSC.0000000000001515",
    "pmid": "27243912",
    "journal": "Journal of Strength and Conditioning Research",
    "population": "Profesyonel Avustralya futbolcuları, bir takım, yarışma dönemi (1835 kayıt)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sabah iyi oluş z-skoru maçtan sonraki gün belirgin düşüyor; maçtan maça süre (6, 7, 8 gün) ve sezonun dönemi bu düşüşü değiştiriyor.\n- Maç ve maç dışındaki koşullar hesaba katılınca antrenman yükünün haftalık iyi oluş profiline ayrıca etkisi bulunmadı.\n- Yazarlar iyi oluştaki \"kırmızı bayrakların\" sporcunun kendi tipik haftalık profiline göre konmasını öneriyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Check-in'in popülasyon eşiğiyle değil sporcunun kendi geçmişine göre okunmasının ve maç ertesi düşüşün olağan sayılmasının dayanağı.\n\n## Sınırlılıklar\n\n- Avustralya futbolu, tek takım; basketbola aktarım varsayım.\n- HoopLab şimdilik haftanın gününe veya maçtan geçen süreye göre ayrı bir profil kurmuyor; maç ertesi düşüş bu yüzden açıklama metninde anlatılıyor.\n- Yalnız özet okundu."
  },
  {
    "id": "garber-2011",
    "title": "Quantity and Quality of Exercise for Developing and Maintaining Cardiorespiratory, Musculoskeletal, and Neuromotor Fitness in Apparently Healthy Adults",
    "authors": [
      "Garber CE",
      "Blissmer B",
      "Deschenes MR",
      "Franklin BA",
      "Lamonte MJ",
      "Lee IM",
      "Nieman DC",
      "Swain DP"
    ],
    "year": 2011,
    "type": "position-stand",
    "doi": "10.1249/MSS.0b013e318213fefb",
    "pmid": "21694556",
    "journal": "Medicine & Science in Sports & Exercise",
    "population": "Görünüşte sağlıklı yetişkinler (ACSM bildirgesi; her öneri A-D kanıt kategorisiyle)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Her büyük kas grubu haftada 2-3 gün çalıştırılmalı; aynı kas grubunu çalıştıran iki seans arasında en az 48 saat dinlenme öneriliyor (kanıt kategorisi A). Metinde kas büyümesi için 48-72 saatlik ara anılıyor.\n- Aerobik etkinlik: haftada en az 150 dakika orta yoğunlukta (günde 30 dakika, haftada 5 gün) ya da en az 75 dakika yüksek yoğunlukta (günde 20 dakika, haftada 3 gün), ya da ikisinin karışımı.\n- Adım sayısını günde en az 2000 artırıp günde en az 7000 adıma ulaşmak faydalı (kanıt kategorisi B).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 48 | saat | Aynı kas grubunu çalıştıran iki seans arası, en az (açıklama metni) |\n| 2 | gün / hafta | Her büyük kas grubu için kuvvet antrenmanı, en az |\n| 7000 | adım / gün | Faydalı bulunan düzey (kategori B; açıklama metni) |\n\n## Sınırlılıklar\n\n- Bildirge, birincil çalışma değil; her öneri farklı kanıt kategorisinde (A sağlam RKÇ verisi, D panel uzlaşısı).\n- 10 dakikadan kısa parçaları yalnız çok kondisyonsuz kişilerde faydalı saymıştı; DSÖ 2020 (bull-2020) bunu değiştirdi.\n- Tam metin yayıncıda ücretli; Ankara Üniversitesi ders sayfasındaki PDF kopyasından okundu (Tablo 2)."
  },
  {
    "id": "gentle-2014",
    "title": "A randomised trial of pre-exercise meal composition on performance and muscle damage in well-trained basketball players",
    "authors": [
      "Gentle HL",
      "Love TD",
      "Howe AS",
      "Black KE"
    ],
    "year": 2014,
    "type": "rct",
    "doi": "10.1186/1550-2783-11-33",
    "pmid": "25053925",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "İyi antrenmanlı erkek basketbolcular, n=10 (Yeni Zelanda, yaş ortalaması 22; çapraz desen, gece açlığından sonra sabah testi)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Basketbolda maç öncesi öğünün bileşimini doğrudan sınayan az sayıdaki çalışmadan biri: oyuncular aynı enerjili iki öğünden birini yedi, 90 dakika sonra 87 dakikalık bir basketbol maçı simülasyonu yaptı.\n- Öğünlerden biri yalnız karbonhidrat (kilo başına 2 g), diğeri karbonhidrat ve protein (kilo başına 1'er g) içeriyordu.\n- Proteinli öğünden sonra kas hasarı göstergesi (kreatin kinaz) daha az yükseldi, kan şekeri egzersiz boyunca daha yüksek kaldı ve son çeyrekte serbest atış isabeti daha iyiydi. Sıçrama yüksekliğinde fark yoktu; sprintte yalnız bir eğilim görüldü.\n- Proteinli öğün bulantı, geğirme ve şişkinliği artırdı. Yazarlar bunu oyuncuların bu kadar yüksek protein dozuna alışık olmamasına bağlıyor ve maç öncesi öğünün miktar ve zamanlamasının antrenmanda denenerek bulunmasını öneriyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 90 | dakika | Öğün ile maç simülasyonu arası (çalışma deseni, öneri değil) |\n| 2 | g/kg karbonhidrat | Yalnız karbonhidrat öğünü (çalışma dozu) |\n| 1 + 1 | g/kg karbonhidrat + protein | Proteinli öğün (çalışma dozu); mide-bağırsak yakınması arttı |\n\n## Sınırlılıklar\n\n- Küçük örneklem (n=10), yalnız erkek, gerçek maç değil simülasyon; çok sayıda karşılaştırma yapıldı ve bulguların çoğu tek bir ölçümde.\n- Gece açlığından sonra sabah testi; akşam maçı ve gün içinde yenen öğünlerle aynı durum değil.\n- Plasebo veya öğünsüz koşul yok; yalnız iki öğün birbiriyle karşılaştırıldı. Zamanlama (90 dakika) sınanmadı, sabit tutuldu.\n- Protein dozu (1 g/kg) yüksek ve oyunculara yabancıydı; bulantı sonucu bu dozla sınırlı.\n- Whey proteini üretici firma tarafından bağışlandı; yazarlar çıkar çatışması olmadığını bildiriyor.\n- Tam metin okundu (açık erişim, CC BY)."
  },
  {
    "id": "gibson-2016",
    "title": "Accuracy of hands v. household measures as portion size estimation aids",
    "authors": [
      "Gibson AA",
      "Hsu MS",
      "Rangan AM",
      "Seimon RV",
      "Lee CM",
      "Das A",
      "Finch CH",
      "Sainsbury A"
    ],
    "year": 2016,
    "type": "cross-sectional",
    "doi": "10.1017/jns.2016.22",
    "pmid": "27547392",
    "journal": "Journal of Nutritional Science",
    "population": "Sağlıklı yetişkinler (n=67, %70 kadın, ortalama yaş 33); sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Katılımcılar önceden tartılmış 42 besinin miktarını el ölçüleriyle (parmak genişliği, yumruk, başparmak ucu) ve mutfak ölçüleriyle (bardak, kaşık) tahmin etti.\n- Geometrik şekilli besinlerde parmak genişliği yöntemi daha isabetliydi: tahminlerin %80'i gerçek ağırlığın ±%25'i içinde kaldı, mutfak ölçüsünde bu oran %29'du.\n- Şekilsiz besinlerde (pilav, püre, mısır gevreği) yumruk yöntemi de bardak yöntemi de çoğunlukla fazla tahmin etti.\n- Yumruk ortalama yaklaşık 1 bardak (250 mL) geldi, ama erkeklerin yumruğu kadınlarınkinden yaklaşık 100 mL büyüktü; el ölçüsü kişiye göre değişiyor.\n\n## Uygulamada kullanılan sayılar\n\nSayı kullanılmıyor. El ölçüsü yöntemini seçmeme gerekçesi (karar 0030).\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| — | — | — |\n\n## Sınırlılıklar\n\n- Tek çalışma, laboratuvar ortamı, sporcu değil; tahminler hacimden yoğunluk katsayısıyla ağırlığa çevrildi.\n- Tam metin okundu (Europe PMC, PMC4976119)."
  },
  {
    "id": "goncalves-2026",
    "title": "Chat, Gemini and Claude at the dinner table: assessing general-purpose AI tools for carbohydrate counting in the context of type 1 diabetes",
    "authors": [
      "Goncalves S",
      "Coelho C",
      "Pretre L",
      "Roussillon C",
      "Jarlot M",
      "Ducloux C",
      "Penfornis A",
      "Amadou C"
    ],
    "year": 2026,
    "type": "cross-sectional",
    "doi": "10.1016/j.diabres.2025.113031",
    "pmid": "41314475",
    "journal": "Diabetes Research and Clinical Practice",
    "population": "30 öğün; altı diyetisyen ile üç genel amaçlı yapay zeka aracının (fotoğraftan) karbonhidrat tahmini",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Öğün başına ortalama mutlak hata diyetisyenlerde yaklaşık 13 g, yapay zeka araçlarında 20-28 g arasındaydı.\n- 20 g ve üstü fazla tahminler diyetisyenlerde nadirdi, yapay zeka araçlarında belirgin daha sıktı.\n- Yazarlar bu araçların eğitimin yerini tutamayacağı, ancak tamamlayıcı olabileceği sonucuna varıyor.\n\n## Uygulamada kullanılan sayılar\n\nSayı kullanılmıyor. Öğün gramını fotoğraftan yapay zekaya tahmin ettirmeme gerekçesi (karar 0030; CLAUDE.md §3: sayıları kod hesaplar).\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| — | — | — |\n\n## Sınırlılıklar\n\n- Diyabet bağlamı, küçük öğün örneklemi; araçların sürümleri hızla değişiyor.\n- Çevrimiçi yayın 2025 sonu, dergi sayısı 2026.\n- Yalnız özet okundu."
  },
  {
    "id": "gries-1996",
    "title": "Normal oxyhemoglobin saturation during sleep. How low does it go?",
    "authors": [
      "Gries RE",
      "Brooks LJ"
    ],
    "year": 1996,
    "type": "cross-sectional",
    "doi": "10.1378/chest.110.6.1489",
    "pmid": "8989066",
    "journal": "Chest",
    "population": "Gece uyku çalışması (polisomnografi) normal çıkan 350 kişi, 1 ay-85 yaş (184 erkek); uyku laboratuvarı oksimetrisi",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sağlıklı kişilerde gece boyunca ölçülen oksijen doygunluğunun ortanca (medyan) değeri yaklaşık %96-97; gecenin en düşük değeri ise olağan olarak %90 civarına iniyor.\n- Cinsiyet, ırk ve beden kitle indeksi ile ilişki bulunmadı; 60 yaş üstünde değerler daha düşük.\n- Uyku apnesi olanlarda değerler düşük, stabil astımı olanlarda farksız.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Gece medyan doygunluğu 96,5 ± 1,5 (ortalama ± SD) | % | Sağlıklı kişiler, uyku laboratuvarı |\n| 93,5 = 96,5 − 2 × 1,5 (türetilmiş) | % | Gece SpO2 notunun mutlak alt sınırı: gece ortalaması bunun altında (tahmin; makalede eşik olarak geçmiyor) |\n| Gecenin en düşük değeri 90,4 ± 3,1 | % | Tek başına anlamlı değil: gecenin alt sınırı not için kullanılmaz |\n\n## Sınırlılıklar\n\n- Yalnız özet okundu (açık erişim değil). 1996, tek merkez, örneklemde çocuklar da var; genç yetişkinler için ayrı değer yok.\n- Medyan doygunluk Fitbit'in gece ortalamasıyla aynı ölçü değil; laboratuvar oksimetresi ile bileklik farklı."
  },
  {
    "id": "griffin-2019",
    "title": "The Association Between the Acute:Chronic Workload Ratio and Injury and its Application in Team Sports: A Systematic Review",
    "authors": [
      "Griffin A",
      "Kenny IC",
      "Comyns TM",
      "Lyons M"
    ],
    "year": 2019,
    "type": "systematic-review",
    "doi": "10.1007/s40279-019-01218-2",
    "pmid": "31691167",
    "journal": "Sports Medicine",
    "population": "Takım sporlarında akut / kronik oran ve sakatlık çalışmaları (22 makale)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Oranın temassız sakatlıklarla ilişkili olduğunu ve tek başına değil, başka yöntemlerle birlikte çok yönlü bir izleme sisteminin parçası olarak kullanılabileceğini söylüyor.\n- Kayan ortalama ve EWMA yöntemlerinin ikisini de destekleyen çalışmalar var; yazarlar daha duyarlı olduğu için EWMA'yı daha uygun buluyor.\n- En uygun pencere uzunluğu ve yük ölçüsü spora göre değişebilir.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan eşik alınmadı. EWMA seçiminin sistematik derleme düzeyindeki dayanağı.\n\n## Sınırlılıklar\n\n- Çalışmalar arası yöntem farkı büyük; basketbol çalışması az.\n- Yalnız özet okundu."
  },
  {
    "id": "guest-2021",
    "title": "International society of sports nutrition position stand: caffeine and exercise performance",
    "authors": [
      "Guest NS",
      "VanDusseldorp TA",
      "Nelson MT",
      "Grgic J",
      "Schoenfeld BJ",
      "Jenkins NDM",
      "Arent SM",
      "Antonio J",
      "Stout JR",
      "Trexler ET",
      "Smith-Ryan AE",
      "Goldstein ER",
      "Kalman DS",
      "Campbell BI"
    ],
    "year": 2021,
    "type": "position-stand",
    "doi": "10.1186/s12970-020-00383-4",
    "pmid": "33388079",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "Antrenmanlı ve antrenmansız yetişkinler (ISSN tutum bildirgesi)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kafein çalışmaların çoğunda, ama hepsinde değil, performansı kısa vadede artırıyor: kas dayanıklılığı, hareket hızı ve kuvvet, sprint, sıçrama ve fırlatma gibi alanlarda küçük ile orta düzeyde yarar bildiriliyor.\n- Performansı tutarlı olarak artıran doz vücut ağırlığının kilogramı başına 3-6 mg; en düşük etkili doz belirsiz, 2 mg/kg kadar düşük olabilir. 9 mg/kg gibi çok yüksek dozlar yan etkileri belirgin artırıyor ve yarar için gerekli görünmüyor.\n- En sık kullanılan zamanlama egzersizden 60 dakika önce; sakız gibi biçimlerde bekleme süresi daha kısa olabilir.\n- Kişiler arasında performans yanıtı ve uykuya, kaygıya olumsuz etkileri farklı; bunda genetik, alışılmış kafein tüketimi ve kişisel yanıt rol oynuyor.\n- Kafein dikkat ve uyanıklığı çoğu kişide iyileştiriyor; uykusuzluk koşullarında bazı kişilerde bilişsel ve fiziksel performansa katkı sağlayabiliyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Kafein sorularında koçun dayanağı (soru-cevap, karar 0037); uygulama doz hesaplamaz.\n\n## Sınırlılıklar\n\n- Bildirge çok sayıda spor dalını ve antrenmansız kişileri kapsıyor; basketbola özgü bulgular için liu-2026.\n- Kafeinin uykuya etkisi kişiye göre değişiyor; uyku izlemesiyle (walsh-2021) birlikte düşünülür.\n- Yalnız özet ve bildirge maddeleri okundu (açık erişim, PMC7777221)."
  },
  {
    "id": "haddad-2017",
    "title": "Session-RPE Method for Training Load Monitoring: Validity, Ecological Usefulness, and Influencing Factors",
    "authors": [
      "Haddad M",
      "Stylianides G",
      "Djaoui L",
      "Dellal A",
      "Chamari K"
    ],
    "year": 2017,
    "type": "narrative-review",
    "doi": "10.3389/fnins.2017.00612",
    "pmid": "29163016",
    "journal": "Frontiers in Neuroscience",
    "population": "Seans RPE geçerlik ve güvenirlik çalışmaları (çeşitli sporlar, basketbol dahil)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Foster ve arkadaşlarının (2001) değiştirilmiş CR-10 ölçeğini tablo olarak veriyor. Sözel çapalar: 0 dinlenme, 1 çok çok kolay, 2 kolay, 3 orta, 4 biraz zor, 5 zor, 7 çok zor, 10 maksimal. 6, 8 ve 9'un sözel karşılığı yok.\n- Seans yükü, seansın şiddet puanı ile süresinin çarpımıyla tek bir keyfi birim (AU) olarak hesaplanıyor.\n- Yöntemin farklı sporlarda geçerliğini ve güvenirliğini gösteren çalışmaları derliyor; sporcunun ölçeğe önce alışması gerektiğini not ediyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0-10, sözel çapalar 0, 1, 2, 3, 4, 5, 7, 10'da | RPE | Seans kaydı formundaki ölçek |\n| RPE × dakika | AU | Seans yükü (`packages/engine` → `sessionLoad`) |\n\n## Sınırlılıklar\n\n- Anlatı derlemesi (düzey 4); ölçeğin birincil kaynağı `foster-2001`.\n- Açık erişimli tam metin okundu (PMC5673663)."
  },
  {
    "id": "harper-2022",
    "title": "Biomechanical and Neuromuscular Performance Requirements of Horizontal Deceleration: A Review with Implications for Random Intermittent Multi-Directional Sports",
    "authors": [
      "Harper DJ",
      "McBurnie AJ",
      "Santos TD",
      "Eriksrud O",
      "Evans M",
      "Cohen DD",
      "Rhodes D",
      "Carling C",
      "Kiely J"
    ],
    "year": 2022,
    "type": "narrative-review",
    "doi": "10.1007/s40279-022-01693-0",
    "pmid": "35643876",
    "journal": "Sports medicine (Auckland, N.Z.)",
    "population": "Derleme; çok yönlü, kesintili takım sporları",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Yatay yavaşlama (ani duruş) yüksek darbe kuvvetleri ve yükleme hızlarıyla karakterize; en büyük kuvvetler temasın ilk 50 milisaniyesinde.\n- Bu kuvvetler maksimal hızlanmanın ilk adımlarındakinin 2,7 katına kadar çıkabiliyor.\n- Duruşun son adımında quadriceps aktivasyonu maksimal izometrik kasılmanın üstüne çıkıyor ve iş büyük ölçüde eksantrik; kas hasarı ve yaralanma riskiyle ilişkilendiriliyor.\n\n## Uygulamada kullanılan sayılar\n\nSayı alınmadı; yalnız nitel bulgu (eşleme veya gerekçe) için kullanılır.\n\n## Sınırlılıklar\n\n- Derleme; derlenen çalışmaların çoğu laboratuvar koşulunda, küçük örneklemli. Tam metin (açık erişim) okundu."
  },
  {
    "id": "hawker-2011",
    "title": "Measures of adult pain: Visual Analog Scale for Pain (VAS Pain), Numeric Rating Scale for Pain (NRS Pain), McGill Pain Questionnaire (MPQ), Short-Form McGill Pain Questionnaire (SF-MPQ), Chronic Pain Grade Scale (CPGS), Short Form-36 Bodily Pain Scale (SF-36 BPS), and Measure of Intermittent and Constant Osteoarthritis Pain (ICOAP)",
    "authors": [
      "Hawker GA",
      "Mian S",
      "Kendzerska T",
      "French M"
    ],
    "year": 2011,
    "type": "narrative-review",
    "doi": "10.1002/acr.20543",
    "pmid": "22588748",
    "journal": "Arthritis Care & Research",
    "population": "Yetişkinlerde ağrı ölçüm araçları (romatoloji odaklı derleme)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Yetişkinlerde ağrı şiddetini ölçen yaygın araçları (görsel analog ölçek, sayısal derecelendirme ölçeği ve diğerleri) ölçüm özellikleriyle birlikte derliyor.\n- Sayısal derecelendirme ölçeği (NRS), ağrı şiddeti için yerleşik araçlardan biri olarak ele alınıyor.\n\n## Uygulamada kullanılan sayılar\n\nBu kayıttan doğrudan sayı alınmadı. Tam metne erişilemedi; yalnız künye ve başlık doğrulandı. NRS'nin 0-10 aralığı ve uç ifadeleri `todri-2025`'ten.\n\n## Sınırlılıklar\n\n- Klinik (romatoloji) popülasyon; sporcuya özgü değil.\n- Tam metin okunmadı."
  },
  {
    "id": "heneghan-2026",
    "title": "Assessing the impact of menstrual cycle phase on respiration rate, resting heart rate, heart rate variability, nocturnal oxygenation and sleep time using wearable devices",
    "authors": [
      "Heneghan C",
      "Lafon B",
      "Schneider L",
      "Young-Lin N"
    ],
    "year": 2026,
    "type": "cohort",
    "doi": "10.1177/17455057261503611",
    "pmid": "42980658",
    "journal": "Women's Health",
    "population": "Fitbit / Pixel Watch kullanan kadınlar, geriye dönük; 7279 doğal döngü, 1754 hormonal korunma (hap); döngü kullanıcı kaydından; sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Doğal döngüde gece solunum hızı, dinlenik nabız ve HRV evreye göre değişiyor; farklar küçük ama anlamlı.\n- Dinlenik nabız ve solunum adet öncesinde en yüksek; HRV adet öncesinde en düşük, adet sırasında en yüksek.\n- Hormonal korunma (hap) kullananlarda aynı desen daha küçük genlikle görülüyor.\n- Uyku süresi ve gece SpO2 üzerindeki etki ihmal edilebilir. Farklar genellikle ancak birçok döngü ortalandığında fark ediliyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| ~3,0 atım/dk (~%4) | dinlenik nabız | Foliküler ile luteal arası, doğal döngü; uyku nabzı notunun dayanağı (`dongu-notu`) |\n| ~6 ms (~%14) | HRV | Foliküler ile luteal arası, doğal döngü (`dongu-notu`) |\n| ~0,6 nefes/dk | solunum | Foliküler ile luteal arası; HoopLab'in 3 nefes/dk gece eşiğinin çok altında, solunuma not eklenmez |\n| daha küçük genlik | — | Hormonal korunmada; notun zayıflatılmasının dayanağı (`dongu-notu`) |\n\n## Sınırlılıklar\n\n- Yazarlar Google çalışanı ve hissedarı (cihaz ve döngü takibi üreten şirket); çıkar çatışması makalede belirtilmiş.\n- Evreler kullanıcının kaydettiği adet tarihlerinden varsayılmış, hormonla doğrulanmamış.\n- Fitbit / Pixel Watch verisi; Apple Watch'a aktarım varsayımdır. Sporcu değil.\n- Sayılar özetten okundu."
  },
  {
    "id": "hermans-2024",
    "title": "Validity of a Consumer-Based Wearable to Measure Clinical Parameters in Patients With Chronic Obstructive Pulmonary Disease and Healthy Controls: Observational Study",
    "authors": [
      "Hermans F",
      "Arents E",
      "Blondeel A",
      "Janssens W",
      "Cardinaels N",
      "Calders P"
    ],
    "year": 2024,
    "type": "cross-sectional",
    "doi": "10.2196/56027",
    "pmid": "39504450",
    "journal": "JMIR mHealth and uHealth",
    "population": "KOAH hastaları (SpO2 analizi n=19); Fitbit Charge 4'ün gece SpO2'si bilekte referans oksimetreyle 4 gece karşılaştırıldı",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Fitbit'in gece SpO2'si referansa göre ortalama yaklaşık 2 puan yüksek okudu.\n- Referansla uyumu zayıf, geceden geceye değişimi izleme gücü düşük bulundu.\n- Yazarlar bilekliğin uykuda üstüne yatılmasının ölçümü bozabileceğini belirtiyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan eşik alınmadı. Gece SpO2 notunun tek geceye değil son 3 gecenin 2'sine bakmasının ve \"cihaz ölçümü, tıbbi oksimetre değil\" uyarısının dayanağı.\n\n## Sınırlılıklar\n\n- SpO2 yalnız KOAH hastalarında analiz edildi; sağlıklı kişide uykuda doğruluk bilinmiyor. Küçük örneklem."
  },
  {
    "id": "hirshkowitz-2015",
    "title": "National Sleep Foundation's sleep time duration recommendations: methodology and results summary",
    "authors": [
      "Hirshkowitz M",
      "Whiton K",
      "Albert SM",
      "Alessi C",
      "Bruni O",
      "DonCarlos L",
      "Hazen N",
      "Herman J",
      "Katz ES",
      "Kheirandish-Gozal L",
      "Neubauer DN",
      "O'Donnell AE",
      "Ohayon M",
      "Peever J",
      "Rawding R",
      "Sachdeva RC",
      "Setters B",
      "Vitiello MV",
      "Ware JC",
      "Adams Hillard PJ"
    ],
    "year": 2015,
    "type": "consensus",
    "doi": "10.1016/j.sleh.2014.12.010",
    "pmid": "29073412",
    "journal": "Sleep Health",
    "population": "Sağlıklı, uyku bozukluğu olmayan bireyler, yaşam boyu (18 üyeli uzman paneli, RAND/UCLA yöntemi)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Uzman paneli yaş gruplarına göre uygun uyku süresini belirledi: genç yetişkin ve yetişkinde 7-9 saat, yaşlılarda 7-8 saat.\n- Uyku ihtiyacı kişiden kişiye değişir; aralığın dışı uygun olabilir, ama aralıktan çok uzak süreler nadirdir ve sağlık sorununun işareti olabilir ya da sağlığa zarar verebilir.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 7-9 | saat / gece | Yetişkin aralığı; alt ucu `uyku-kisa-fitness`'teki 7 saati destekler |\n\n## Sınırlılıklar\n\n- Sağlıklı genel nüfus; sporcuya özgü değil.\n- Sayılar özetten okundu."
  },
  {
    "id": "hirten-2021",
    "title": "Use of Physiological Data From a Wearable Device to Identify SARS-CoV-2 Infection and Symptoms and Predict COVID-19 Diagnosis: Observational Study",
    "authors": [
      "Hirten RP",
      "Danieletto M",
      "Tomalin L",
      "Choi KH",
      "Zweig M",
      "Golden E",
      "Kaur S",
      "Helmus D",
      "Biello A",
      "Pyzik R",
      "Charney A",
      "Miotto R",
      "Glicksberg BS",
      "Levin M",
      "Nabeel I",
      "Aberg J",
      "Reich D",
      "Charney D",
      "Bottinger EP",
      "Keefer L",
      "Suarez-Farinas M",
      "Nadkarni GN",
      "Fayad ZA"
    ],
    "year": 2021,
    "type": "cohort",
    "doi": "10.2196/26107",
    "pmid": "33529156",
    "journal": "Journal of Medical Internet Research",
    "population": "Sağlık çalışanları (ileriye dönük gözlem, Apple Watch ile sürekli izleme); sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Apple Watch'un gün boyu kaydettiği SDNN'nin günlük ritmi COVID-19 olan ve olmayan katılımcılar arasında farklıydı.\n- Tanıdan önceki ve sonraki haftalarda ve ilk belirti gününde SDNN'nin ortalaması ve günlük ritminin genliği değişti.\n- Yani Apple'ın SDNN'si, tek tek değerleri hatalı olsa da uzun süreli kişisel izlemede fizyolojik bir değişimi taşıyabiliyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Uzun süreli kişisel SDNN izlemesi sinyal taşır (eşik yok) | ilke | Apple'da HRV kişisel bantla gösterilir ama yalnız uyku nabzıyla birlikte duruma girer (`hrv-olcu-apple`) |\n\n## Sınırlılıklar\n\n- Konu enfeksiyon, antrenman yükü değil; model istatistiksel, bireysel karar eşiği vermiyor.\n- Sporcu değil; ölçümler gün boyu, gece penceresine özgü değil.\n- Yazarların çoğunun ticari ilişkileri var (makalede belirtilmiş).\n- Yalnız özet okundu (tam metin açık: PMC7901594)."
  },
  {
    "id": "hooper-1995",
    "title": "Markers for monitoring overtraining and recovery",
    "authors": [
      "Hooper SL",
      "Mackinnon LT",
      "Howard A",
      "Gordon RD",
      "Bachmann AW"
    ],
    "year": 1995,
    "type": "cohort",
    "doi": "10.1249/00005768-199501000-00019",
    "pmid": "7898325",
    "journal": "Medicine & Science in Sports & Exercise",
    "population": "Elit yüzücüler (kadın ve erkek), n=14, 6 aylık sezon",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sporcuların her gün kendi tuttuğu öznel iyi oluş puanları, sezon sonunda performansı düşen ve uzun süre yüksek yorgunluk bildiren (\"bayatlamış\") sporcuları istatistiksel olarak öngördü.\n- Yarış öncesi yükün azaltıldığı dönemde (taper) iyi oluş puanları, yarış derecesindeki iyileşmeyi de öngördü.\n- Yazarların sonucu: öznel iyi oluş puanları aşırı yüklenmeyi ve toparlanmayı izlemenin verimli bir yolu olabilir.\n- Günlük öznel iyi oluş takibi (\"Hooper\" tipi ölçek) bu çizgiden yaygınlaştı. Basketbolda kullanılan dört maddeli biçim (yorgunluk, stres, uyku, kas ağrısı) için bkz. `burger-2024`.\n\n## Uygulamada kullanılan sayılar\n\nBu çalışmadan doğrudan sayı alınmadı. Yalnız özet okunduğu için ölçek aralığı ve madde sayısı bu çalışmadan doğrulanamadı; onlar `zhang-2026`'dan.\n\n## Sınırlılıklar\n\n- Küçük örneklem (n=14), yüzme; basketbola aktarım dolaylı.\n- Yalnız özet okundu; ölçeğin aralığı ve madde ifadeleri tam metinden doğrulanmadı."
  },
  {
    "id": "impellizzeri-2020",
    "title": "Acute:Chronic Workload Ratio: Conceptual Issues and Fundamental Pitfalls",
    "authors": [
      "Impellizzeri FM",
      "Tenan MS",
      "Kempton T",
      "Novak A",
      "Coutts AJ"
    ],
    "year": 2020,
    "type": "expert-opinion",
    "doi": "10.1123/ijspp.2019-0864",
    "pmid": "32502973",
    "journal": "International Journal of Sports Physiology and Performance",
    "population": "Yöntem ve kavram yazısı (popülasyon yok)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Bir göstergeyi değiştirerek sakatlığı azaltmayı önermek, nedensel bir etki varsaymak demek; oran için bu etkiyi doğru biçimde tahmin etmeye çalışan çalışma yok.\n- Oran verisinin bilinen istatistik sorunları var: payı paydaya göre gerçekten normalleştirmiyor (bağsız hesapta bile), belirsiz, gürültü ekliyor ve sakatlıkla ilişkisi tutarlı tek bir yönde değil.\n- Sonuç: oranın yük yönetiminde veya sakatlık riskini azaltma amaçlı antrenman önerilerinde kullanılmasını destekleyen kanıt yok.\n\n## Uygulamada kullanılan sayılar\n\nSayı alınmadı. HoopLab'de oranın renkli \"güvenli / tehlikeli bölge\" veya sakatlık riski olarak sunulmamasının ana gerekçesi ([0025](../../docs/decisions/0025-antrenman-yuku.md)).\n\n## Sınırlılıklar\n\n- Kavramsal yazı; yeni veri yok (ampirik gösterim impellizzeri-2021'de).\n- Yalnız özet okundu."
  },
  {
    "id": "impellizzeri-2021",
    "title": "What Role Do Chronic Workloads Play in the Acute to Chronic Workload Ratio? Time to Dismiss ACWR and Its Underlying Theory",
    "authors": [
      "Impellizzeri FM",
      "Woodcock S",
      "Coutts AJ",
      "Fanchini M",
      "McCall A",
      "Vigotsky AD"
    ],
    "year": 2021,
    "type": "cohort",
    "doi": "10.1007/s40279-020-01378-6",
    "pmid": "33332011",
    "journal": "Sports Medicine",
    "population": "Daha önce yayımlanmış bir takım sporu veri setinin yeniden analizi",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Akut yükü gerçek kronik yük yerine sabit veya rastgele üretilmiş \"kronik\" değerlere bölünce de oranla sakatlık arasında benzer büyüklükte ilişkiler çıkıyor. Yani bulunan ilişkinin çoğu kronik yükten değil, akut yükün yeniden ölçeklenmesinden geliyor.\n- Ne oran ne akut yük tek başına, hiçbir değişken kullanmayan bir modele göre anlamlı bir tahmin üstünlüğü sağlıyor.\n- Yazarlar oranın ve arkasındaki kuramın bırakılmasını, önerilerin ve uzlaşı metinlerinin buna göre güncellenmesini öneriyor.\n\n## Uygulamada kullanılan sayılar\n\nSayı alınmadı. Oranın HoopLab'de sakatlık tahmini olarak kullanılmamasının, yalnız \"alıştığın seviyeye göre\" bağlam olarak gösterilmesinin gerekçesi.\n\n## Sınırlılıklar\n\n- Tek bir yayımlanmış veri setinin yeniden analizi; tür alanı bu yüzden `cohort`.\n- Çevrimiçi yayını 2020, basılı sayısı 2021.\n- Yalnız özet okundu."
  },
  {
    "id": "jager-2017",
    "title": "International Society of Sports Nutrition Position Stand: protein and exercise",
    "authors": [
      "Jäger R",
      "Kerksick CM",
      "Campbell BI",
      "Cribb PJ",
      "Wells SD",
      "Skwiat TM",
      "Purpura M",
      "Ziegenfuss TN",
      "Ferrando AA",
      "Arent SM",
      "Smith-Ryan AE",
      "Stout JR",
      "Arciero PJ",
      "Ormsbee MJ",
      "Taylor LW",
      "Wilborn CD",
      "Kalman DS",
      "Kreider RB",
      "Willoughby DS",
      "Hoffman JR",
      "Krzykowski JL",
      "Antonio J"
    ],
    "year": 2017,
    "type": "position-stand",
    "doi": "10.1186/s12970-017-0177-8",
    "pmid": "28642676",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "Sağlıklı, egzersiz yapan bireyler (ISSN tutum bildirgesi)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Direnç egzersizi ve protein alımı kas protein sentezini birlikte uyarır; protein egzersizden önce ya da sonra alındığında etki artar.\n- Kas kütlesini kazanmak ve korumak için egzersiz yapan çoğu kişide günde 1,4-2,0 g/kg protein yeterli.\n- Kalori açığındaki dönemlerde yağsız kütleyi korumak için daha yüksek alım (2,3-3,1 g/kg/gün) gerekebilir.\n- Öğün başına doz ve dağılım önerileri yaşa ve son egzersize göre değişiyor; dozların gün içine dağıtılması öneriliyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Günlük protein aralığının (1,2-2,0 g/kg, davis-2022) bağımsız bir tutum bildirgesiyle örtüştüğünün dayanağı (1,4-2,0).\n\n## Sınırlılıklar\n\n- Kas kütlesi odaklı; takım sporu toparlanmasına özgü değil.\n- Yalnız özet okundu."
  },
  {
    "id": "janse-van-rensburg-2020",
    "title": "How to manage travel fatigue and jet lag in athletes? A systematic review of interventions",
    "authors": [
      "Janse van Rensburg DCC",
      "Jansen van Rensburg A",
      "Fowler P",
      "Fullagar H",
      "Stevens D",
      "Halson S",
      "Bender A",
      "Vincent G",
      "Claassen-Smithers A",
      "Dunican I",
      "Roach GD",
      "Sargent C",
      "Lastella M",
      "Cronje T"
    ],
    "year": 2020,
    "type": "systematic-review",
    "doi": "10.1136/bjsports-2019-101635",
    "pmid": "32303523",
    "journal": "British Journal of Sports Medicine",
    "population": "Sporcular; sporcu çalışması bulunmayan müdahalelerde sağlıklı yetişkinler. 22 çalışma (14 RCT, 8 RCT dışı); ilaç dışı müdahalelerde 600, ilaç müdahalelerinde 1.202 katılımcı",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Gerçek uçuş veya laboratuvarda kaydırılmış saat koşullarında seyahat yorgunluğu ve jet lag için uygulanan müdahaleleri (egzersiz, uyku, ışık, beslenme; melatonin, uyku ilaçları, uyarıcılar vb.) tarıyor.\n- Seyahat yorgunluğunu yönetmeye yönelik hiçbir çalışma bulunamamış.\n- Jet lag için sporculara özgü yalnız 12 çalışma var; sporcularda jet lag yönetimine dair kanıtın kalitesi düşük.\n- Yazarlar sporcularda, sahada ve birden çok müdahaleyi birlikte ele alan daha iyi tasarlanmış çalışmalar gerektiği sonucuna varıyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| (sayı kullanılmıyor) | | Kanıt düzeyini gösterir: uygulama ve koç seyahat önerilerini \"kanıtı sınırlı, uzman uzlaşısı\" diye sunar, kesin etki vaat etmez |\n\n## Sınırlılıklar\n\n- Yalnız özet okundu (tam metin açık erişimli değil, PMC'de yok).\n- Basketbola özgü değil; sporcu çalışması olmayan müdahalelerde sağlıklı yetişkin verisi kullanılmış.\n- Dahil edilen çalışmalar az, küçük ve tasarımları farklı; özet düzeyinde etki büyüklüğü verilmiyor.\n- Yazarların çoğu janse-van-rensburg-2021 konsensüsünün de yazarı; iki kaynak bağımsız kanıt sayılmaz."
  },
  {
    "id": "janse-van-rensburg-2021",
    "title": "Managing Travel Fatigue and Jet Lag in Athletes: A Review and Consensus Statement",
    "authors": [
      "Janse van Rensburg DC",
      "Jansen van Rensburg A",
      "Fowler PM",
      "Bender AM",
      "Stevens D",
      "Sullivan KO",
      "Fullagar HHK",
      "Alonso JM",
      "Biggins M",
      "Claassen-Smithers A",
      "Collins R",
      "Dohi M",
      "Driller MW",
      "Dunican IC",
      "Gupta L",
      "Halson SL",
      "Lastella M",
      "Miles KH",
      "Nedelec M",
      "Page T",
      "Roach G",
      "Sargent C",
      "Singh M",
      "Vincent GE",
      "Vitale JA",
      "Botha T"
    ],
    "year": 2021,
    "type": "consensus",
    "doi": "10.1007/s40279-021-01502-0",
    "pmid": "34263388",
    "journal": "Sports Medicine",
    "population": "Seyahat eden sporcular (26 araştırmacı ve klinisyenden oluşan uzman paneli, 11 ülke; öneriler büyük ölçüde laboratuvar, genel nüfus ve askeri çalışmalardan aktarılmış)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Seyahat yorgunluğu ile jet lag iki ayrı durumdur. Seyahat yorgunluğu yönden ve saat farkından bağımsız olarak her uzun yolculukta görülebilir; tek bir yolculuktan sonra akut, sezon boyunca tekrar eden yolculuklarla birikimli olabilir. Jet lag ise hızlıca 3 veya daha fazla saat dilimi geçildiğinde ortaya çıkar ve iç saat yeni saate uyunca tamamen geçer.\n- Saat dilimi geçmeyen uçuşlarla ilgili takım sporu çalışmalarında performans göstergelerinde belirgin bir düşüş görülmemiş; buna karşılık uyanıklık, motivasyon ve ruh hali gibi algısal ölçütler kötüleşmiş.\n- Kaba bir kural olarak iç saat batıya gidişte daha hızlı (geciktirme), doğuya gidişte daha yavaş (ilerletme) uyum sağlar. Doğuya 8 saatten fazla gidişte saati ileri değil geri alarak uyum sağlamak daha kolay olabilir.\n- Jet lag yönetiminin temeli uykuyu korumak, ışığa çıkma ve ışıktan kaçınmayı iç saatin en düşük noktasına (CBTmin) göre zamanlamak ve gerekirse hekim denetiminde melatonindir. Yanlış zamanda ışık veya melatonin uyumu ters yöne itebilir.\n- 1-3 günlük kısa ziyaretlerde iç saati kaydırmaya çalışmak yerine uyku ve yemek saatlerini varış yerine uydurmak, uyku borcunu kısa uykularla azaltmak önerilir.\n- Kanıt zayıftır: öneriler ilkelerden ve uzman görüşünden türetilmiştir. Panel, doğrulanmamış jet lag hesaplayıcı uygulamalarına karşı uyarır.\n\n## Uygulamada kullanılan sayılar\n\nNot: \"Görsel\" yazan satırlar makalenin metninde değil, Tablo 4 ve Şekil 4-5 görsellerinde yer alır (yayıncının görsellerinden okundu, metin aramasıyla doğrulanamaz).\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| ≥ 3 | saat dilimi | Hızlı geçişte jet lag beklenir; altında yalnız seyahat yorgunluğu konuşulur |\n| Batı: 0,5 gün / saat dilimi (≈ 2 sa/gün); doğu: 1 gün / saat dilimi (≈ 1 sa/gün) | gün | Müdahalesiz doğal uyum için kaba kural (\"rule of thumb\"); bireysel fark büyük |\n| > 8 | saat (doğu) | Saati geri alarak (geciktirerek) uyum tercih edilebilir |\n| 0-3 (en güçlü), 0-6 (etkili) | saat | CBTmin'in iki yanında ışığa çıkmanın faz kaydırma penceresi; parlak ışık ≥ 2500 lx |\n| ~2 | saat | Melatonin salgısının başlaması (DLMO) olağan yatış saatinden önce |\n| ~7 | saat | CBTmin, DLMO'dan sonra (görsel, Tablo 4); 23:00-07:00 uyuyan için ~04:00 |\n| 1-3 | gün | Kısa ziyaret: iç saat kaydırılmaz, uyku ve yemek saatleri varış yerine uydurulur (görsel, Tablo 4) |\n| ≤ 72 | saat | Varıştan sonra azaltılmış antrenman, yoğunluk ve hareket karmaşıklığı sınırlı (görsel, Şekil 4) |\n| 30-60 | dk/gün | Uçuştan önceki 3-4 günde yatış, kalkış ve yemek saatini hedef yöne kaydırma (görsel, Şekil 5; Şekil 4'te \"en fazla 1 sa\"). Takım sporcularında çoğu zaman uygulanamaz |\n| 7-9 | saat/gün | Uyku hedefi, öncesinde ve sonrasında (görsel, Şekil 4) |\n| ± 6 | saat | Yatmadan önce kafeinden kaçınma (Tablo 3, metin) |\n| < 30 dk, 13:00-16:00 | dk, saat | Varış sonrası kısa şekerleme (görsel, Şekil 4) |\n| 1 | mg/kg | Kafein dozu, sabah ve öğleden sonra erken (görsel, Tablo 4 ve Şekil 4). Kişisel doz: uygulama doz önermez |\n| 0,5-10 (3-5 en uygun) | mg | Melatonin doz aralığı (görsel, Şekil 4). Kişisel doz: uygulama doz önermez |\n\nMelatonin bir takviyedir. Kullanılacaksa önce hekimle konuşulur, güncel WADA listesine bakılır ve bağımsız partide test edilmiş (batch-tested) ürün seçilir; takviyelerde bulaşma yoluyla yasaklı madde riski vardır. Makale de tüm farmakolojik müdahalelerde güncel WADA kurallarının gözetilmesini ister.\n\n## Sınırlılıklar\n\n- Uzman konsensüsü; panelin kendi değerlendirmesine göre sporculara özgü kanıt az ve düşük kaliteli. Öneriler laboratuvar, genel nüfus ve askeri çalışmalardan aktarılmış.\n- Basketbola özgü değil; NBA yalnız seyahat yükü örneği olarak geçiyor.\n- \"Saat dilimi başına gün\" kuralı bir ortalama tahmindir; kronotip ve kişisel farklar uyumu değiştirir. Leota 2022 gibi çalışmalar her iki yön için 1 sa/gün kullanır.\n- Şekillerde iç tutarsızlık var: Şekil 4-5 başlığında batı için \"CBTmin advance\" yazıyor (metin ve Tablo 4 \"delay\" diyor); Şekil 4 uçuş sırasında melatonini \"düşünülebilir\" derken Şekil 5 \"önerilmez\" diyor. Uygulama metindeki ifadeyi esas alır.\n- Önerilerin çoğu tablo ve şekil görsellerinde; tam metin Europe PMC'den (PMC8279034) okundu, görseller yayıncı sunucusundan açıldı.\n- Yazarlar çıkar çatışması bildirmemiş."
  },
  {
    "id": "jasinski-2024",
    "title": "A Novel method for quantifying fluctuations in wearable derived daily cardiovascular parameters across the menstrual cycle",
    "authors": [
      "Jasinski SR",
      "Presby DM",
      "Grosicki GJ",
      "Capodilupo ER",
      "Lee VH"
    ],
    "year": 2024,
    "type": "cohort",
    "doi": "10.1038/s41746-024-01394-0",
    "pmid": "39715818",
    "journal": "npj Digital Medicine",
    "population": "Bilek cihazı (WHOOP) kullanan kadınlar, n=11 590, 45 811 döngü; ortalama döngü ~27 gün",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Aynı kişide dinlenik nabız ve RMSSD döngü boyunca düzenli bir desenle iniş çıkış gösteriyor.\n- Toplulukta dinlenik nabız en düşük ve RMSSD en yüksek döngünün 5. gününde; nabız en yüksek 26., RMSSD en düşük 27. günde, yani bir sonraki adetten hemen önce.\n- Bu dalgalanmanın genliği yaşla ve hormonal korunma kullananlarda küçülüyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Gün 26 / 27 | döngü günü | Nabız en yüksek / RMSSD en düşük (topluluk ortalaması, ~27 günlük döngü); notun adet öncesi evrede verilmesinin dayanağı (`dongu-notu`) |\n| daha küçük genlik | — | Hormonal korunmada (`dongu-notu`) |\n\n## Sınırlılıklar\n\n- Yazarlar WHOOP çalışanı; şirket bu bulguya dayanan ürün geliştiriyor ve \"üreme evresine göre koçluk\" patent başvurusu var (makalede belirtilmiş).\n- Evreler kullanıcı kaydından; hormonla doğrulanmamış. WHOOP verisi; Apple Watch'a aktarım varsayımdır.\n- Sayılar özetten ve tam metinden (açık: PMC11666598)."
  },
  {
    "id": "juliff-2015",
    "title": "Understanding sleep disturbance in athletes prior to important competitions",
    "authors": [
      "Juliff LE",
      "Halson SL",
      "Peiffer JJ"
    ],
    "year": 2015,
    "type": "cross-sectional",
    "doi": "10.1016/j.jsams.2014.02.007",
    "pmid": "24629327",
    "journal": "Journal of Science and Medicine in Sport",
    "population": "Elit Avustralyalı sporcular (bireysel ve takım sporları), n=283, yaş 24±5",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Anket çalışması: sporcuların yaklaşık üçte ikisi son bir yılda önemli bir yarışmadan önceki gecelerde en az bir kez daha kötü uyuduğunu bildirmiş.\n- En sık sorun uykuya dalmakta zorlanma; başlıca neden yarışmayı düşünmek ve gerginlik.\n- Bu kötü uyku duruma bağlı: aynı sporcularda genel bir uyku sorununa işaret etmiyor.\n- Takım sporcularının çoğu kötü uykuyla baş etmek için bir yöntem kullanmıyor; bireysel sporcular daha çok gevşeme ve okuma kullanıyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| %64 | sporcu oranı | Önemli yarışmadan önceki gecelerde en az bir kez kötü uyku bildirimi (son 12 ay, öz bildirim) |\n| %82 | sorun bildirenler içinde oran | Uykuya dalmakta zorlanma, en sık sorun |\n\nMaçtan önceki gece (MD-1) kötü uykunun yaygın ve durumsal olduğunu anlatmak için kullanılır; bir eşik değildir.\n\n## Sınırlılıklar\n\n- Kesitsel, geriye dönük anket; uyku ölçülmemiş, hatırlanan algı soruluyor.\n- \"Önemli yarışma\" tanımı sporcuya bırakılmış; sıradan lig maçı öncesine doğrudan aktarılamaz.\n- Özetteki cinsiyet dağılımı (129 erkek + 157 kadın) toplam n=283 ile tutmuyor; tam metin okunmadığı için netleştirilemedi.\n- Basketbola özgü değil.\n- Yalnız özet okundu (Elsevier, Europe PMC'de tam metin yok)."
  },
  {
    "id": "kalkhoven-2021",
    "title": "Training Load and Injury: Causal Pathways and Future Directions",
    "authors": [
      "Kalkhoven JT",
      "Watsford ML",
      "Coutts AJ",
      "Edwards WB",
      "Impellizzeri FM"
    ],
    "year": 2021,
    "type": "narrative-review",
    "doi": "10.1007/s40279-020-01413-6",
    "pmid": "33400216",
    "journal": "Sports medicine (Auckland, N.Z.)",
    "population": "Derleme; sporcularda yük ve sakatlık ilişkisi",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Yük ölçüleri sakatlığa iki yoldan bağlanabilir: mekanik yük-yanıt yolu ve psiko-fizyolojik yük-yanıt yolu.\n- Mevcut yük ölçüleri ile doku düzeyindeki mekanik yük arasında doğrulama yok; doku hasarını yük ölçülerinden tahmin etmek bu yüzden zayıf.\n- Seans RPE gibi iç yük ölçüleri sakatlık nedenselliğinden muhtemelen fazla uzaktır.\n\n## Uygulamada kullanılan sayılar\n\nSayı alınmadı; yalnız nitel bulgu (eşleme veya gerekçe) için kullanılır.\n\n## Sınırlılıklar\n\n- Derleme; yeni veri yok. Yazarlardan biri ACWR eleştirisinin de yazarı (impellizzeri-2020)."
  },
  {
    "id": "kerksick-2018",
    "title": "ISSN exercise & sports nutrition review update: research & recommendations",
    "authors": [
      "Kerksick CM",
      "Wilborn CD",
      "Roberts MD",
      "Smith-Ryan A",
      "Kleiner SM",
      "Jäger R",
      "Collins R",
      "Cooke M",
      "Davis JN",
      "Galvan E",
      "Greenwood M",
      "Lowery LM",
      "Wildman R",
      "Antonio J",
      "Kreider RB"
    ],
    "year": 2018,
    "type": "narrative-review",
    "doi": "10.1186/s12970-018-0242-y",
    "pmid": "30068354",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "Egzersiz yapan bireyler ve sporcular (ISSN'nin derleme güncellemesi)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Belirli bir performans hedefi olmadan genel fitness yapan biri karbonhidrat ihtiyacını normal bir beslenmeyle (yaklaşık 3-5 g/kg/gün) karşılayabilir.\n- Günde 2-3 saat yoğun antrenman yapan sporcunun karbonhidrat ihtiyacı yaklaşık 5-8 g/kg/gün.\n- Günde 3-6 saat, bir ya da iki seansta yoğun antrenman yapan sporcunun karbonhidrat ihtiyacı yaklaşık 8-10 g/kg/gün (metinde birim \"g/day\" yazılmış; bağlam ve verilen gram aralığı g/kg/gün olduğunu gösteriyor).\n- Protein için orta yoğun antrenmanda 1,2-2,0 g/kg/gün, yüksek hacimli yoğun antrenmanda 1,7-2,2 g/kg/gün; günün içine 3-4 saatte bir dağıtılması öneriliyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 3-5 | g/kg/gün karbonhidrat | Dinlenme günü (genel düzey) |\n| 8-10 | g/kg/gün karbonhidrat | Yoğun gün: maç ya da toplam 3 saat ve üstü seans |\n\n## Sınırlılıklar\n\n- Derneğin derleme güncellemesi (kanıt düzeyi 4); öneriler alıntılanan çalışmalara ve uzman görüşüne dayanıyor.\n- Dinlenme günü için doğrudan bir sayı vermiyor; 3-5 g/kg genel fitness için verilmiş, sporcunun dinlenme gününe aktarım bir varsayım.\n- Tam metin okundu (açık erişim)."
  },
  {
    "id": "kreider-2017",
    "title": "International Society of Sports Nutrition position stand: safety and efficacy of creatine supplementation in exercise, sport, and medicine",
    "authors": [
      "Kreider RB",
      "Kalman DS",
      "Antonio J",
      "Ziegenfuss TN",
      "Wildman R",
      "Collins R",
      "Candow DG",
      "Kleiner SM",
      "Almada AL",
      "Lopez HL"
    ],
    "year": 2017,
    "type": "position-stand",
    "doi": "10.1186/s12970-017-0173-z",
    "pmid": "28615996",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "Egzersiz yapan bireyler ve sporcular; ayrıca klinik gruplar (ISSN tutum bildirgesi)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kreatin monohidrat, antrenman sırasında yüksek yoğunluklu egzersiz kapasitesini ve yağsız kütleyi artırmak için sporcuların kullanabildiği en etkili besin takviyesi olarak değerlendiriliyor; en çok çalışılmış biçim de monohidrat.\n- Kas kreatin depolarını en hızlı artırma yolu yaklaşık 0,3 g/kg/gün kreatin monohidratı 5-7 gün almak, ardından 3-5 g/gün ile sürdürmek. Baştan 3-5 g/gün almak da depoları 3-4 haftada artırıyor, ama bu yolun ilk dönemdeki performans etkisi daha az destekleniyor.\n- Karbonhidrat ya da karbonhidrat ve proteinle birlikte almak kasa geçişi artırıyor gibi görünüyor; performansa ek katkısı belirsiz.\n- Literatürde tutarlı olarak bildirilen tek yan etki kilo artışı; yükleme sırasında kısa süreli su tutulması olabiliyor. Sağlıklı kişilerde uzun süreli kullanımda zararlı bir etki gösteren güçlü kanıt bulunmuyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Kreatin sorularında koçun dayanağı (soru-cevap, karar 0037); uygulama doz hesaplamaz.\n\n## Sınırlılıklar\n\n- Çalışmaların çoğu erkeklerde; bazı çalışmalar kadınlarda kuvvet ve kas kazanımının daha az olabileceğini gösteriyor.\n- Yazarların bir kısmı takviye sektörüyle bağlantılı (bildirgedeki çıkar beyanı); güvenlik ve etkinlik bulguları IOC uzlaşısıyla (maughan-2018) birlikte okunur.\n- Basketbola özgü bir bulgu değil; takım sporlarına aktarım IOC'nin \"tekrarlı yüksek yoğunluklu efor\" değerlendirmesine dayanıyor.\n- Takviye doping açısından ayrıca değerlendirilir (maughan-2018).\n- Tam metin okundu (açık erişim, PMC5469049)."
  },
  {
    "id": "lambe-2026",
    "title": "The accuracy of VO2 max, heart rate and energy expenditure measurements from Google Pixel Watch 3",
    "authors": [
      "Lambe R",
      "Schumann M",
      "Hamilton S",
      "Donnelly L",
      "White T",
      "O'Reilly S",
      "Lally S",
      "Doherty C"
    ],
    "year": 2026,
    "type": "cross-sectional",
    "doi": "10.1371/journal.pone.0356808",
    "pmid": "42743109",
    "journal": "PLOS One",
    "population": "Sağlıklı yetişkinler, n=34 (enerji harcaması analizinde 30); koşu bandında maksimal test, referans dolaylı kalorimetri",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Fitbit'in algoritmalarını kullanan bir Google saatinin enerji harcaması laboratuvarda dolaylı kalorimetriyle karşılaştırılmış.\n- Saat ortalamada hafifçe az tahmin etmiş; ortalama mutlak yüzde hata %15,02 (%95 GA 10,70-19,33).\n- Hata kişiden kişiye çok değişmiş: kişi bazında ortalama mutlak yüzde hata yaklaşık %2 ile %49 arasında.\n- Yazarlar sensör ve yazılım değiştiği için eski Fitbit çalışmalarının sonuçlarının yeni cihazlara taşınamayacağını belirtiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 15 | % | Ortalama mutlak yüzde hata; tipik hata aralığının alt ucu (`enerji-harcamasi-tahmin`) |\n\n## Sınırlılıklar\n\n- Yalnız sürekli koşu bandı testi; aralıklı ya da sıçramalı hareket yok. Pixel Watch 3, Fitbit Air değil.\n- Google çalışmayı fonlamış; yazarlar bağımsız olduklarını belirtiyor.\n- Tam metin okundu (Europe PMC, PMC13577386)."
  },
  {
    "id": "lambe-2026b",
    "title": "The accuracy of Apple Watch measurements: a living systematic review and meta-analysis",
    "authors": [
      "Lambe R",
      "Baldwin M",
      "O'Grady B",
      "Schumann M",
      "Caulfield B",
      "Doherty C"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.1038/s41746-025-02238-1",
    "pmid": "41513748",
    "journal": "npj Digital Medicine",
    "population": "82 doğrulama çalışması, 14 sağlık ölçüsü, toplam ~430.000 katılımcı (ortalama yaş ~41); Eylül 2025'e kadar",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Apple Watch'un ölçtüğü her şeyi kriter yöntemlerle kıyaslayan, güncellenen bir meta-analiz (repodaki `lambe-2026`'dan ayrı makale).\n- Nabız ortalamada çok az düşük ölçülüyor (yaklaşık −0,3 atım/dk) ama tek ölçümde ±7 atım/dk'ya varan oynama olabiliyor.\n- Uyku ve adımda doğruluk orta; enerji harcamasında hata tutarsız ve çoğu zaman büyük.\n- Doğruluk ölçüye, ölçüm koşuluna ve kişinin fizyolojisine göre değişiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Ortalama fark −0,27, uyum sınırı yaklaşık −7 / +7 | atım/dk | Apple nabzı ortalamada doğru; tek gecelik değer değil bant kullanılır (`nabiz-olcu-apple`) |\n| Enerji harcaması hatası tutarsız ve büyük | ilke | Apple'da yakılan enerji \"tahmin\" olarak gösterilir, durum ve beslenme hedefiyle kıyaslanmaz (`enerji-harcamasi-tahmin-apple`) |\n\n## Sınırlılıklar\n\n- Çalışmaların çoğu laboratuvar ve kısa süreli; uzun süreli saha doğrulaması az.\n- Sporculara özgü değil.\n- Yalnız özet okundu (tam metin açık: PMC12823594)."
  },
  {
    "id": "latshang-2013",
    "title": "Are nocturnal breathing, sleep, and cognitive performance impaired at moderate altitude (1,630-2,590 m)?",
    "authors": [
      "Latshang TD",
      "Lo Cascio CM",
      "Stöwhas AC",
      "Grimm M",
      "Stadelmann K",
      "Tesler N"
    ],
    "year": 2013,
    "type": "rct",
    "doi": "10.5665/sleep.3242",
    "pmid": "24293773",
    "journal": "Sleep",
    "population": "800 m altında yaşayan 51 sağlıklı genç erkek (medyan yaş 24); çapraz randomize, 490 m, 1.630 m ve 2.590 m'de uyku çalışması",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sağlıklı genç erkeklerde gece ortalama oksijen doygunluğu alçakta yaklaşık %96.\n- Orta yükseklikte belirgin düşüyor: yaklaşık 1.600 m'de %94, 2.600 m'de %90-91; ikinci gece biraz düzeliyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan eşik alınmadı. Gece SpO2 notunun olası nedenler arasında yüksekliği saymasının dayanağı; genç sağlıklı erkekte alçakta gece ortalamasının notun mutlak alt sınırının üstünde kaldığını da gösteriyor.\n\n## Sınırlılıklar\n\n- Yalnız özet okundu. Yalnız erkekler, kısa süreli (birkaç gün) yükseklik."
  },
  {
    "id": "lea-2022",
    "title": "Convergent Validity of Ratings of Perceived Exertion During Resistance Exercise in Healthy Participants: A Systematic Review and Meta-Analysis",
    "authors": [
      "Lea JWD",
      "O'Driscoll JM",
      "Hulbert S",
      "Scales J",
      "Wiles JD"
    ],
    "year": 2022,
    "type": "meta-analysis",
    "doi": "10.1186/s40798-021-00386-8",
    "pmid": "35000021",
    "journal": "Sports Medicine - Open",
    "population": "Sağlıklı katılımcılar, her yaş; 118 çalışma nitel sentezde, 75 çalışma (99 grup) meta-analizde",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kuvvet antrenmanında algılanan zorluk puanı (RPE), yoğunluk ve fizyolojik zorlanma ölçüleriyle (yük, nabız, laktat, tansiyon, kas elektriği) güçlü ilişkili.\n- Ortalama geçerlilik katsayısı büyük (r = 0,88; %95 GA 0,84-0,91), aerobik egzersizde görülenle aynı düzeyde ya da daha yüksek.\n- Cinsiyet, yaş, antrenman durumu ve kullanılan RPE ölçeği sonucu anlamlı değiştirmedi; çalışmalar arası farklılık çok büyük.\n- RPE kuvvet antrenmanını planlamak ve izlemek için kolay bir yol olabilir.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0,88 | r | Kuvvet antrenmanında RPE'nin geçerliliği; fitness profilinde seans RPE'sinin dayanağı (`seans-rpe-olcek-fitness`) |\n\n## Sınırlılıklar\n\n- Çalışmalar arası heterojenlik çok yüksek (I² %96,1).\n- Çoğunlukla set sonrası RPE'yi inceliyor; tüm seans için tek puanın (seans RPE) güvenilirliği day-2004'te.\n- Sayılar özetten okundu."
  },
  {
    "id": "leota-2022",
    "title": "Eastward Jet Lag is Associated with Impaired Performance and Game Outcome in the National Basketball Association",
    "authors": [
      "Leota J",
      "Hoffman D",
      "Czeisler MÉ",
      "Mascaro L",
      "Drummond SPA",
      "Anderson C",
      "Rajaratnam SMW",
      "Facer-Childs ER"
    ],
    "year": 2022,
    "type": "cohort",
    "doi": "10.3389/fphys.2022.892681",
    "pmid": "35784873",
    "journal": "Frontiers in Physiology",
    "population": "NBA normal sezonu, 2011/12-2020/21 arası 10 sezon, 30 takım, 11.481 maç (takım düzeyinde veri, bireysel oyuncu ölçümü yok)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Jet lag, maçlar arasındaki dinlenme günleri boyunca günde 1 saat uyum varsayılarak hesaplanmış; kalan saat farkına göre maçlar \"doğu jet lag'i\", \"batı jet lag'i\" ve \"jet lag yok\" diye ayrılmış.\n- Ev sahibi takımlar doğu jet lag'iyle oynadığında sayı farkı, ribaund farkı ve isabet oranı farkı (eFG%) kötüleşmiş, galibiyet oranı da sınırda anlamlı biçimde düşmüş. Batı jet lag'inde böyle bir ilişki yok.\n- Doğu jet lag'i büyüdükçe (1 saatten 2 saate) ev sahibinin sayı farkı daha çok düşmüş.\n- Doğuya gidilen ama araya yeterli dinlenme günü giren maçlarda performans, hiç yolculuk yapılmayan maçlardan farklı değil: yeterli toparlanma penceresi doğu dezavantajını ortadan kaldırıyor.\n- Deplasman takımlarında jet lag ile performans arasında anlamlı ilişki bulunmamış.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 1 | saat/gün | Çalışmanın jet lag hesabında kullandığı uyum hızı (her iki yön); bir model varsayımı, ölçüm değil |\n| -6,03 | % | Doğu jet lag'iyle ev sahibi galibiyet oranı değişimi (p = 0,051, sınırda) |\n| -1,29 | sayı | Doğu jet lag'iyle ev sahibi sayı farkı değişimi |\n| -4,53 / -0,72 | sayı | 2 saat / 1 saat doğu jet lag'inde ev sahibi sayı farkı değişimi (1 saat sınırda, p = 0,07) |\n\nBu sayılar takım düzeyinde ortalamalardır; uygulama bunları kişiye tahmin olarak aktarmaz, yalnız \"doğu yönü ve kısa toparlanma basketbolda daha zararlı\" bulgusunu kaynaklı anlatmak için kullanır.\n\n## Sınırlılıklar\n\n- Gözlemsel, geriye dönük lig verisi; nedensellik kurulamaz.\n- Gerçek yolculuk bilgisi yok: her takımın maçtan hemen sonra bir sonraki şehre gittiği varsayılmış (yazarlar da belirtiyor).\n- Bireysel uyku, iç saat veya yük ölçülmemiş; kronotip hesaba katılmamış.\n- Kuzey Amerika içi yolculuk, en fazla 3 saat fark; maç anında hiç 3 saatlik jet lag yok. Kıtalar arası 4+ saatlik yolculuğa doğrudan aktarılamaz.\n- Etki yalnız ev sahibi takımlarda görülmüş; deplasmanda neden görülmediği belirsiz.\n- Bazı yazarların uyku ve giyilebilir şirketlerle (ör. WHOOP, Vanda) bu çalışmayla ilgisiz bağları bildirilmiş.\n- Tam metin Europe PMC'den (PMC9245584) okundu."
  },
  {
    "id": "lian-2005",
    "title": "Prevalence of jumper's knee among elite athletes from different sports: a cross-sectional study",
    "authors": [
      "Lian OB",
      "Engebretsen L",
      "Bahr R"
    ],
    "year": 2005,
    "type": "cross-sectional",
    "doi": "10.1177/0363546504270454",
    "pmid": "15722279",
    "journal": "The American journal of sports medicine",
    "population": "Norveç ulusal düzey elit sporcular, 9 spor, n=613 (basketbol: erkek)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Dokuz sporda patellar tendinopati (jumper's knee) yaygınlığı muayene ve anketle ölçüldü.\n- Yaygınlık sıçrama ve güç gerektiren sporlarda en yüksek: voleybolda yaklaşık yüzde 45, basketbolda yaklaşık yüzde 32; bisiklet ve oryantiringde vaka yok.\n- Sonuç, diz ekstansör mekanizmasına binen sıçrama yükünün patellar tendonla ilişkisini destekliyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Basketbolda patellar tendinopati yaygınlığı | ~%32 | elit erkek basketbolcular, kesitsel |\n\n## Sınırlılıklar\n\n- Kesitsel; yük ölçülmedi, ilişki spor türü üzerinden kuruluyor."
  },
  {
    "id": "liang-2026",
    "title": "Cold-Water Immersion for Post-exercise Recovery: An Overlap-Aware Umbrella Review",
    "authors": [
      "Liang W",
      "Ma X",
      "Sun G",
      "Liu C",
      "Yan X"
    ],
    "year": 2026,
    "type": "systematic-review",
    "doi": "10.1186/s40798-026-01132-8",
    "pmid": "42909756",
    "journal": "Sports Medicine - Open",
    "population": "Egzersiz sonrası soğuk suya girme (soğuk su daldırma) üzerine 14 sistematik derleme / meta-analiz (şemsiye derleme); karışık spor ve antrenman düzeyleri",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Soğuk suyun en tutarlı etkisi egzersizden sonraki kısa sürede hissedilen kas ağrısını (gecikmiş kas ağrısı) azaltması; ama bu etkinin pratikteki önemi belirsiz.\n- Nesnel performans ölçümlerinde ve inflamasyon belirteçlerinde tutarlı bir yarar yok; sonuçlar zamana ve karşılaştırılan yönteme göre değişiyor.\n- Derlemeler büyük ölçüde aynı çalışmaları tekrar kullanıyor (yüksek örtüşme); bu yüzden \"tutarlı\" görünen ağrı bulgusu bağımsız tekrarlar sayılmamalı.\n- Çalışmalarda sık kullanılan sıcaklık ve süreler betimleyicidir; en iyi uygulama reçetesi olarak okunmamalı.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı; sıcaklık ya da süre önerilmez. Koçun toparlanma yöntemi sorularındaki dayanağı (`toparlanma-yontemi-kanit`).\n\n## Sınırlılıklar\n\n- Dahil edilen derlemelerin yöntem kalitesi düşük (2) ya da çok düşük (12; AMSTAR 2).\n- En büyük ağrı etkisi futbola özgü bir derlemeden ve tahmin aralığı sıfırı kesiyor.\n- Kuvvet antrenmanı uyumuna etkisi bu özette ayrıca ele alınmıyor.\n- Yalnız özet okundu (PubMed özeti; açık erişim)."
  },
  {
    "id": "liang-2026b",
    "title": "Effects of contrast water therapy on fatigue recovery in athletes: systematic review and three-level meta-analysis",
    "authors": [
      "Liang P",
      "Chen H",
      "Liu P",
      "Jiang X"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.3389/fphys.2026.2004923",
    "pmid": "43074777",
    "journal": "Frontiers in Physiology",
    "population": "Sporcular; 10 çalışma, toplam 199 sporcu (yaş ortalamaları ~15-26)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kontrast su terapisi (sıcak ve soğuk suya dönüşümlü girme) pasif dinlenmeye göre algılanan zorlanmayı (Borg 1-10) azaltıyor; kanıt kesinliği düşük.\n- Hissedilen kas ağrısında (kesinlik çok düşük) ve kandaki CK'da (kesinlik düşük) anlamlı fark bulunmadı.\n- Yazarlara göre bu, pasif dinlenmeyle eşdeğer olduğunu da göstermiyor; kanıt güçlü bir sonuç için yetersiz.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Koçun kontrast su sorularında dayanağı: yorgunluk hissini azaltabilir, kas ağrısında ve kas hasarı belirtecinde etkisi gösterilmedi, kanıt zayıf. Sıcaklık, süre ya da sıklık reçetesi verilmez.\n\n## Sınırlılıklar\n\n- Az çalışma ve küçük örneklem; ağrı sonucunda çalışmalar arası farklılık çok yüksek.\n- Etkinin görüldüğü tek sonuç öznel bir ölçek.\n- Protokoller (sıcaklık, süre, döngü sayısı) çalışmalar arasında farklı.\n- Yalnız özet okundu (PubMed özeti; açık erişim PMC13789653)."
  },
  {
    "id": "liu-2026",
    "title": "Effects of caffeine intake on exercise performance in basketball players: a systematic review and meta-analysis",
    "authors": [
      "Liu J",
      "Xue R",
      "Zhang X",
      "Huang J",
      "Chen B",
      "Guo L",
      "Cao Y",
      "Girard O"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.3389/fnut.2026.1837912",
    "pmid": "42180581",
    "journal": "Frontiers in Nutrition",
    "population": "Antrenmanlı basketbolcular, 18 kör çapraz çalışma, toplam 288 oyuncu (182 erkek, 106 kadın); çoğu yüksek düzeyde antrenmanlı ya da ulusal düzey",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Basketbolcularda düşük ile orta dozda kafein genel fiziksel performansı küçük düzeyde iyileştirdi: düz sprint ve tekrarlı sprint hızı, tek sıçrama yüksekliği ve çeviklik.\n- Düşük dozlar (2,3-3 mg/kg) serbest atış ve üçlük isabeti ya da top sürme hızı gibi basketbola özgü becerileri anlamlı biçimde iyileştirmedi.\n- Gerçek ya da taklit maçta genel performans göstergeleri ile algılanan kas dayanıklılığı ve gücü düşük dozla arttı.\n- Yazarlar, maça benzer koşullarda anlamlı bir etki için 3 mg/kg'nin üstünde orta bir dozun gerekebileceğini öne sürüyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Kafein sorularında basketbola özgü dayanak (soru-cevap, karar 0037); uygulama doz hesaplamaz.\n\n## Sınırlılıklar\n\n- Katılımcıların çoğu erkek (kadınlar yaklaşık %37); çalışmaların yarısında yanlılık riski \"bazı endişeler\" düzeyinde; yayın yanlılığına dair hafif işaret var.\n- Etkiler küçük; beceri çıktılarında sonuç tutarsız.\n- Tam metin okundu (açık erişim, PMC13191373)."
  },
  {
    "id": "lolli-2017",
    "title": "Mathematical coupling causes spurious correlation within the conventional acute-to-chronic workload ratio calculations",
    "authors": [
      "Lolli L",
      "Batterham AM",
      "Hawkins R",
      "Kelly DM",
      "Strudwick AJ",
      "Thorpe R",
      "Gregson W",
      "Atkinson G"
    ],
    "year": 2017,
    "type": "expert-opinion",
    "doi": "10.1136/bjsports-2017-098110",
    "pmid": "29101104",
    "journal": "British Journal of Sports Medicine",
    "population": "Yöntem yazısı (popülasyon yok)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Yaygın hesapta akut hafta, kronik ortalamanın içinde de yer alıyor (bağlı, \"coupled\" hesap). Pay ile payda aynı veriyi paylaştığı için ikisi arasında matematiksel bir bağ oluşuyor ve bu, gerçekte olmayan bir ilişki üretebiliyor.\n- Başlık ve yayın türü (başyazı) bu eleştiriyi özetliyor; PubMed'de özet yok.\n\n## Uygulamada kullanılan sayılar\n\nSayı alınmadı. Oranın HoopLab'de sakatlık tahmini olarak değil, yalnız bağlam olarak gösterilmesinin gerekçelerinden biri.\n\n## Sınırlılıklar\n\n- Kısa yöntem yazısı; tam metin okunmadı, içerik başlık ve sonraki atıflardan (impellizzeri-2020, ding-2026) çıkarıldı.\n- Çevrimiçi yayını 2017, basılı sayısı 2019."
  },
  {
    "id": "magnusson-2010",
    "title": "The pathogenesis of tendinopathy: balancing the response to loading",
    "authors": [
      "Magnusson SP",
      "Langberg H",
      "Kjaer M"
    ],
    "year": 2010,
    "type": "narrative-review",
    "doi": "10.1038/nrrheum.2010.43",
    "pmid": "20308995",
    "journal": "Nature reviews. Rheumatology",
    "population": "Derleme; insan ve hayvan tendon çalışmaları",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Mekanik yük tendonda kollajen yapımını artırır; bu artış egzersizden yaklaşık 24 saat sonra zirve yapar ve yaklaşık 3 gün yüksek kalır.\n- Kollajen yıkımı da artar ama yapımdan önce zirve yapar; yüklenmenin hemen ardından net denge geçici olarak yıkım yönündedir.\n- Tendon uyum sağlayabilse de tekrarlayan kullanım tendinopatiye yol açabilir.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Kollajen yapımı zirvesi | ~24 saat | egzersiz sonrası |\n| Kollajen yapımının yüksek kaldığı süre | ~3 gün | egzersiz sonrası |\n\n## Sınırlılıklar\n\n- Derleme; zaman çizelgesi sınırlı sayıda deneysel çalışmadan."
  },
  {
    "id": "manresa-rocamora-2021",
    "title": "Heart Rate Variability-Guided Training for Enhancing Cardiac-Vagal Modulation, Aerobic Fitness, and Endurance Performance: A Methodological Systematic Review with Meta-Analysis",
    "authors": [
      "Manresa-Rocamora A",
      "Sarabia JM",
      "Javaloyes A",
      "Flatt AA",
      "Moya-Ramón M"
    ],
    "year": 2021,
    "type": "meta-analysis",
    "doi": "10.3390/ijerph181910299",
    "pmid": "34639599",
    "journal": "International Journal of Environmental Research and Public Health",
    "population": "8 kontrollü çalışma; sedanter, fiziksel olarak aktif ve dayanıklılık sporcusu yetişkinler",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- HRV'ye göre yönlendirilen antrenman, önceden sabitlenmiş programa göre vagal HRV'yi daha çok artırdı; dinlenik nabızda fark yoktu. Aerobik kapasite ve performansta HRV yönlendirmesi lehine küçük ama anlamlı olmayan farklar bulundu.\n- Derleme yöntem odaklı: çalışmaların yarısı tek günlük HRV değerini hareketli bir referansla, diğer yarısı yuvarlanan ortalamayı (üçü 7 gün, biri 3 gün) sabit bir başlangıç döneminden hesaplanan referansla karşılaştırdı.\n- Yuvarlanan ortalama kullanan çalışmaların hepsi referansı 3-4 haftalık bir başlangıç döneminden hesapladı; üçü referansı müdahalenin ortasında bir kez güncelledi.\n- Referans sınırı üç çalışmada ortalama ± 0,5 SD (en küçük anlamlı değişim), üç çalışmada ortalama − 1 SD olarak tanımlandı. Yazarlar en iyi yöntemin (indeks, kayıt pozisyonu, referans) henüz belli olmadığını vurguluyor.\n- Gece (uyku sırasında) HRV ölçümü kullanan çalışma az; çoğu sabah ayakta veya yatarak kısa kayıt kullandı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 7 günlük yuvarlanan ortalama | gün | HRV değeri; tek gece yerine (3 çalışma: Javaloyes 2019 ve 2020, Vesterinen 2016) |\n| Başlangıç dönemi 3-4 hafta | hafta | Kişisel referansın hesaplandığı dönem |\n| Bant = ortalama ± 0,5 SD | SD | Aynı üç çalışmada en küçük anlamlı değişim; bant dışı \"olağan değil\" |\n\n## Sınırlılıklar\n\n- Çalışmalar dayanıklılık sporlarından; takım sporu veya basketbol yok. Yöntem basketbola aktarılıyor (kural notunda belirtildi).\n- Örneklemler küçük, protokoller farklı. Yazarlardan biri HRV ürünlerinden bir kerelik ücret almış.\n- Açık erişimli tam metin okundu (PMC8507742)."
  },
  {
    "id": "maughan-2018",
    "title": "IOC consensus statement: dietary supplements and the high-performance athlete",
    "authors": [
      "Maughan RJ",
      "Burke LM",
      "Dvorak J",
      "Larson-Meyer DE",
      "Peeling P",
      "Phillips SM",
      "Rawson ES",
      "Walsh NP",
      "Garthe I",
      "Geyer H",
      "Meeusen R",
      "van Loon LJC",
      "Shirreffs SM",
      "Spriet LL",
      "Stuart M",
      "Vernec A",
      "Currell K",
      "Ali VM",
      "Budgett RG",
      "Ljungqvist A",
      "Mountjoy M",
      "Pitsiladis YP",
      "Soligard T",
      "Erdener U",
      "Engebretsen L"
    ],
    "year": 2018,
    "type": "consensus",
    "doi": "10.1136/bjsports-2018-099027",
    "pmid": "29540367",
    "journal": "British Journal of Sports Medicine",
    "population": "Yüksek performans sporcuları (IOC uzlaşı bildirgesi; yazarlar arasında WADA temsilcisi var)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Beslenme performansa küçük ama değerli bir katkı yapar; takviyelerin bu programa katkısı daha da küçüktür. Takviye kararından önce beslenmenin tam bir değerlendirmesi yapılmalı.\n- Performansı doğrudan artırdığı iddia edilen takviyelerin çoğunun kanıtı yok; belirli kullanım senaryolarında iyi kanıtı olanlar kafein, kreatin monohidrat, nitrat, sodyum bikarbonat ve olasılıkla beta-alanin. Yanıt kişiden kişiye çok değişir (genetik, bağırsak florası, alışılmış beslenme).\n- Kafein: tipik kullanım egzersizden yaklaşık 60 dakika önce vücut ağırlığının kilogramı başına 3-6 mg; tekrarlı sprint ve takım oyunu etkinliklerinde performansa katkısı bildirilmiş. 9 mg/kg ve üstü dozlar yararı artırmıyor; bulantı, kaygı ve uykusuzluk gibi yan etkileri artırıyor.\n- Kreatin monohidrat: yükleme yaklaşık 20 g/gün (dörde bölünmüş) 5-7 gün, ardından 3-5 g/gün sürdürme; tekrarlı yüksek yoğunluklu eforlu sporlarda (takım sporları gibi) ve kuvvet antrenmanı uyumlarında yararlı. Yüklemeden sonra çoğunlukla su tutulmasına bağlı 1-2 kg kilo artışı olabilir; uygun protokolle uzun süreli kullanımda olumsuz sağlık etkisi bildirilmemiş.\n- Performans takviyesi yarışmada kullanılmadan önce antrenmanda ya da yarışmayı taklit eden koşullarda denenmeli.\n- Doping riski: takviyeler etiketinde yazmayan yasaklı madde içerebilir. WADA kurallarında kesin sorumluluk geçerli olduğu için bilmeden alınan yasaklı madde de doping ihlali sayılır; fizyolojik etkisi olmayacak kadar küçük bir miktar bile pozitif sonuç verebilir. Bağımsız kuruluşların denetim programları riski azaltır ama hiçbir ürün için tam güvence yoktur. Sporcu, olası küçük kazancın bir doping ihlali riskine değip değmediğini dikkatle tartmalı; takviyeye başlamadan önce uzman desteği alınması güçlü biçimde öneriliyor.\n- Sağlık amaçlı takviyelerde en umut verici adaylar D vitamini ve probiyotikler; tek başına yüksek doz antioksidanlar (C ve E vitamini) antrenman uyumunu köreltebilir.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Takviye sorularında koçun dayanağı (soru-cevap, karar 0037) ve doping uyarısının kaynağı (karar 0038). Uygulama doz hesaplamaz.\n\n## Sınırlılıklar\n\n- Uzman uzlaşısı; bulgular yazarların taradığı çalışmalara dayanıyor, çoğu basketbola özgü değil.\n- Kontaminasyonun gerçek yaygınlığı bilinmiyor; incelenen ürün örneklemleri rastgele değil.\n- 2018 tarihli; WADA yasaklılar listesi her yıl güncellenir.\n- Tam metin okundu (açık erişim, PMC5867441)."
  },
  {
    "id": "maupin-2020",
    "title": "The Relationship Between Acute: Chronic Workload Ratios and Injury Risk in Sports: A Systematic Review",
    "authors": [
      "Maupin D",
      "Schram B",
      "Canetti E",
      "Orr R"
    ],
    "year": 2020,
    "type": "systematic-review",
    "doi": "10.2147/OAJSM.S231405",
    "pmid": "32158285",
    "journal": "Open Access Journal of Sports Medicine",
    "population": "Akut / kronik oran ve sakatlık çalışmaları; 27 çalışma, çeşitli sporlar",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Çalışmalar arasında büyük fark var: farklı yük ölçüleri, farklı \"yüksek oran\" tanımları (ör. 1,50-1,80 ya da 1,50 ve üstü) ve farklı karşılaştırma grupları.\n- Yine de oranın hem iç hem dış yük için sakatlık riskiyle ilişkili olabileceği, en düşük riskin yaklaşık 0,80-1,30 aralığında göründüğü ve EWMA'nın daha duyarlı olabileceği sonucuna varıyor.\n- Yöntemin güvenle kullanılmasından önce çözülmesi gereken sorunlar olduğunu kabul ediyor.\n- En yaygın pencere 1 haftalık akut, 4 haftalık kronik yük.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 1,5 | oran | Çalışmaların \"yüksek oran\" alt sınırı olarak en sık kullandığı değer; \"belirgin artış\" notunun eşiği |\n\n## Sınırlılıklar\n\n- Dahil edilen çalışmaların kalite puanları orta (yüzde 48-64).\n- Açık erişimli tam metnin ilgili bölümleri okundu (PMC7047972)."
  },
  {
    "id": "mcdermott-2017",
    "title": "National Athletic Trainers' Association Position Statement: Fluid Replacement for the Physically Active",
    "authors": [
      "McDermott BP",
      "Anderson SA",
      "Armstrong LE",
      "Casa DJ",
      "Cheuvront SN",
      "Cooper L",
      "Kenney WL",
      "O'Connor FG",
      "Roberts WO"
    ],
    "year": 2017,
    "type": "position-stand",
    "doi": "10.4085/1062-6050-52.9.02",
    "pmid": "28985128",
    "journal": "Journal of Athletic Training",
    "population": "Fiziksel aktivite yapan bireyler ve sporcular (NATA tutum bildirgesi)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Ter kaybı = egzersiz öncesi kilo − egzersiz sonrası kilo + egzersizde içilen sıvı − (varsa) idrar; ter oranı bunun egzersiz süresine bölümü (L/saat).\n- Egzersiz sonunda vücut ağırlığı kaybı %2'nin altında tutulmalı (öneri gücü A); en iyi performans için ±%1 aralığı öneriliyor (B).\n- Egzersiz sırasında kilo artmamalı; fazla içmek fizyolojik ya da performans yararı sağlamaz ve hiponatremiye yol açabilir (A).\n- 4 saatten kısa toparlanmada kaybın %100-150'si kadar sıvı alınması gerekebilir. Ter oranını bilmeyen biri için egzersiz sırasında susadıkça içmek, fazla içmeyi önleyen güvenli bir yol.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Ter kaybı formülü (idrar dahil, girilmezse 0) | L | Ter testi |\n| %2 | vücut ağırlığı | Kayıp notu |\n| Kilo artışı > 0 | kg | Fazla içme notu (hiponatremi riski; tanı değil) |\n| %100-150 | kayıp | Sonraki seansa 4 saatten az varsa sıvı hedefi |\n\n## Sınırlılıklar\n\n- Genel aktif bireyler için; basketbola özgü değil (bkz. baker-2007, osterberg-2009).\n- Tam metin okundu (PMC)."
  },
  {
    "id": "mcgowan-2015",
    "title": "Warm-Up Strategies for Sport and Exercise: Mechanisms and Applications",
    "authors": [
      "McGowan CJ",
      "Pyne DB",
      "Thompson KG",
      "Rattray B"
    ],
    "year": 2015,
    "type": "narrative-review",
    "doi": "10.1007/s40279-015-0376-x",
    "pmid": "26400696",
    "journal": "Sports Medicine",
    "population": "Bireysel ve takım sporları sporcuları (derleme)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Aktif ve pasif ısınmanın vücut ısısı, metabolizma, sinir sistemi ve psikoloji üzerinden etki ettiğini anlatıyor.\n- Aktif ısınma bir sonraki efora daha fazla hazırlık sağlıyor; pasif ısıtma enerji depolarını harcamadan vücut ısısını yükseltebiliyor.\n- Isınmanın bitişi ile yarışmanın başlangıcı arasındaki bekleme süresinde vücut ve kas ısısını korumanın önemine dikkat çekiyor.\n- Isınma uygulamalarının uzun süre deneme yanılmayla geliştiğini, son yıllarda kanıtın arttığını; bireysel ve takım sporları için tasarım önerileri sunduğunu belirtiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| (sayı kullanılmıyor) | | Koç maç günü ısınma ve bekleme süresinde sıcak kalmayı kaynaklı anlatır |\n\n## Sınırlılıklar\n\n- Anlatı derlemesi; sistematik bir arama ve nicel birleştirme yok.\n- Basketbola özgü veri sınırlı; öneriler genel takım sporu bağlamında."
  },
  {
    "id": "mclean-2010",
    "title": "Neuromuscular, endocrine, and perceptual fatigue responses during different length between-match microcycles in professional rugby league players",
    "authors": [
      "McLean BD",
      "Coutts AJ",
      "Kelly V",
      "McGuigan MR",
      "Cormack SJ"
    ],
    "year": 2010,
    "type": "cohort",
    "doi": "10.1123/ijspp.5.3.367",
    "pmid": "20861526",
    "journal": "International Journal of Sports Physiology and Performance",
    "population": "Profesyonel rugby ligi oyuncuları (erkek), n=12, aynı takım",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Maçlar arası 5, 7 ve 9 günlük döngülerde sıçrama performansı, algılanan yorgunluk, genel iyi oluş ve kas ağrısı izlendi; antrenman yükü seans RPE yöntemiyle ölçüldü.\n- Maçtan sonraki 48 saatte sıçrama değerleri, yorgunluk algısı, iyi oluş ve kas ağrısı belirgin biçimde kötüleşti.\n- Sıçrama değişkenlerinin çoğu yaklaşık 4 günde başlangıç düzeyine döndü; uygun antrenmanla algısal ölçümlerin de 4 gün içinde toparlanabildiği görüldü.\n- Öznel iyi oluş maddeleri maç yüküne günler içinde tepki veriyor; yani günlük takipte anlamlı sinyal taşıyor.\n\n## Uygulamada kullanılan sayılar\n\nBu çalışmadan doğrudan sayı alınmadı (ölçek aralığı `zhang-2026`'dan). \"Maçtan sonra yaklaşık 48 saat bozulma, yaklaşık 4 günde toparlanma\" gözlemi Faz 2'deki toparlanma yorumları için aday; kural yazılmadan önce tam metin ve basketbol kaynaklarıyla karşılaştırılacak.\n\n## Sınırlılıklar\n\n- Rugby ligi (temaslı); basketbolun yük profili farklı.\n- Küçük örneklem (n=12), tek takım.\n- Yalnız özet okundu."
  },
  {
    "id": "mcnulty-2020",
    "title": "The Effects of Menstrual Cycle Phase on Exercise Performance in Eumenorrheic Women: A Systematic Review and Meta-Analysis",
    "authors": [
      "McNulty KL",
      "Elliott-Sale KJ",
      "Dolan E",
      "Swinton PA",
      "Ansdell P",
      "Goodall S",
      "Thomas K",
      "Hicks KM"
    ],
    "year": 2020,
    "type": "meta-analysis",
    "doi": "10.1007/s40279-020-01319-3",
    "pmid": "32661839",
    "journal": "Sports Medicine",
    "population": "Düzenli döngülü kadınlar (sporcu ve sporcu olmayan); 78 çalışma, 51'i ikili, 73'ü ağ meta-analizinde",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Dayanıklılık ve kuvvet performansı erken foliküler evrede diğer evrelere göre önemsiz derecede düşük olabilir.\n- Etki çok küçük, çalışmalar arası fark büyük ve kanıt kalitesi düşük; bu yüzden döngü evresine göre genel performans önerisi yapılamaz.\n- Yazarlar her kadının kendi tepkisine göre kişisel yaklaşım öneriyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| ES = −0,06 (%95 GA −0,16 / 0,04) | etki büyüklüğü | Erken foliküler ile diğer evreler; döngüye göre antrenman önerisi yapılmamasının dayanağı (`dongu-notu`) |\n| \"düşük\" | GRADE | Kanıt kalitesi |\n\n## Sınırlılıklar\n\n- Evre doğrulaması çalışmalar arasında tutarsız; birçok çalışma düşük kaliteli.\n- Performans ölçümü üzerine; HRV ve toparlanma işaretleriyle ilgili değil.\n- Sayılar özetten okundu (tam metin açık: PMC7497427)."
  },
  {
    "id": "medellin-ruiz-2020",
    "title": "Effectiveness of Training Prescription Guided by Heart Rate Variability Versus Predefined Training for Physiological and Aerobic Performance Improvements: A Systematic Review and Meta-Analysis",
    "authors": [
      "Medellín Ruiz JP",
      "Rubio-Arias JÁ",
      "Clemente-Suarez VJ",
      "Ramos-Campo DJ"
    ],
    "year": 2020,
    "type": "meta-analysis",
    "doi": "10.3390/app10238532",
    "journal": "Applied Sciences",
    "population": "Sağlıklı bireyler (antrenmansız, fiziksel olarak aktif ve iyi antrenmanlı); 8 randomize kontrollü çalışma",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- HRV'ye göre yönlendirilen antrenman, dayanıklılık ölçülerini (VO2max, aerobik güç, eşik hızları) kendi içinde iyileştirdi.\n- Ama önceden planlanmış antrenmanla karşılaştırıldığında hiçbir ölçüde anlamlı üstünlük göstermedi.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Fitness profilinde günün durumunun bir antrenman reçetesi gibi değil, temkinli bir izleme özeti olarak yazılmasının dayanağı (`gunun-durumu-dil-fitness`).\n\n## Sınırlılıklar\n\n- Yalnız 8 çalışma ve dayanıklılık sonuçları; kuvvet antrenmanı yok.\n- PubMed'de dizinli değil; DOI Crossref'te doğrulandı.\n- Özetten okundu."
  },
  {
    "id": "mesas-2023",
    "title": "Is daytime napping an effective strategy to improve sport-related cognitive and physical performance and reduce fatigue? A systematic review and meta-analysis of randomised controlled trials",
    "authors": [
      "Mesas AE",
      "Núñez de Arenas-Arroyo S",
      "Martinez-Vizcaino V",
      "Garrido-Miguel M",
      "Fernández-Rodríguez R",
      "Bizzozero-Peroni B",
      "Torres-Costoso AI"
    ],
    "year": 2023,
    "type": "meta-analysis",
    "doi": "10.1136/bjsports-2022-106355",
    "pmid": "36690376",
    "journal": "British Journal of Sports Medicine",
    "population": "22 RCT, 291 erkek katılımcı (164 antrenmanlı sporcu, 127 fiziksel olarak aktif yetişkin), 18-35 yaş",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Gündüz şekerlemesinin spora ilişkin bilişsel ve fiziksel performansa ve yorgunluk algısına etkisini randomize kontrollü çalışmalardan derliyor.\n- Normal bir gece uykusundan sonra öğleden sonra yapılan şekerleme bilişsel ve fiziksel performansı artırmış, yorgunluk algısını azaltmış.\n- Etki, gece uykusu kısıtlandığında da görülmüş.\n- Fayda en çok 30 dakika ile 1 saatten kısa süren şekerlemelerde ve uyanıştan teste 1 saatten fazla zaman kaldığında ortaya çıkmış.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 30 - <60 | dakika | En çok fayda görülen şekerleme süresi |\n| 12:30 - 16:50 (en sık 14:00) | saat | Çalışmalarda şekerlemenin yapıldığı aralık |\n| > 1 | saat | Uyanış ile performans testi arasındaki süre; fayda bu durumda daha yüksek. Akşam maçında şekerlemenin maça yakın olmaması için bağlam |\n\nMaç günü öğleden sonrası için öneri metninde kullanılır. Şekerleme gece uykusunun yerine geçen bir öneri olarak sunulmaz.\n\n## Sınırlılıklar\n\n- Katılımcıların tamamı erkek; kadınlara genellenemez.\n- Çalışmalar arası heterojenlik yüksek (I² %71-90).\n- Performans testleri laboratuvar ve sahaya özgü testler; gerçek maç performansı değil, basketbola özgü değil.\n- Akşam maçı öncesi şekerlemenin o geceki uykuya etkisi bu derlemede incelenmemiş.\n- Yalnız özet okundu (BMJ tam metni otomatik isteğe kapalı, Europe PMC'de tam metin yok)."
  },
  {
    "id": "miller-2005",
    "title": "Coordinated collagen and muscle protein synthesis in human patella tendon and quadriceps muscle after exercise",
    "authors": [
      "Miller BF",
      "Olesen JL",
      "Hansen M",
      "Døssing S",
      "Crameri RM",
      "Welling RJ",
      "Langberg H",
      "Flyvbjerg A",
      "Kjaer M",
      "Babraj JA",
      "Smith K",
      "Rennie MJ"
    ],
    "year": 2005,
    "type": "cohort",
    "doi": "10.1113/jphysiol.2005.093690",
    "pmid": "16002437",
    "journal": "The Journal of physiology",
    "population": "Sağlıklı genç erkekler, n=14 (8 + 6); 1 saatlik tek bacak diz ekstansiyonu egzersizi",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Ağır ama hasar yapmayan bir egzersizden sonra patellar tendonda ve quadricepste kollajen ve kas proteini yapımı 6. saatte artmış, 24. saatte zirve yapmış.\n- Yapım hızları 72. saate doğru başlangıca yaklaşmış; tendon kollajeni ve kas lif proteini yapımı 72. saatte hala yüksek kalmış.\n- Kas ve tendonda benzer zaman seyri, kas-tendon biriminin birlikte uyum sağladığını düşündürüyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Yapım zirvesi | 24 saat | tendon ve kas, egzersiz sonrası |\n| Gözlem süresi | 72 saat | tendon kollajeni hala yüksek |\n\n## Sınırlılıklar\n\n- Küçük örneklem, sporcu değil; laboratuvar egzersizi (basketbol değil). Randomize değil: egzersiz yapan ve dinlenen bacak karşılaştırması."
  },
  {
    "id": "miller-2020",
    "title": "Analyzing changes in respiratory rate to predict the risk of COVID-19 infection",
    "authors": [
      "Miller DJ",
      "Capodilupo JV",
      "Lastella M",
      "Sargent C",
      "Roach GD",
      "Lee VH",
      "Capodilupo ER"
    ],
    "year": 2020,
    "type": "cohort",
    "doi": "10.1371/journal.pone.0243693",
    "pmid": "33301493",
    "journal": "PLoS ONE",
    "population": "COVID-19 benzeri belirtileri olan 271 yetişkin WHOOP kullanıcısı (81 test pozitif, 190 negatif)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Bileklikten ölçülen gece uykusundaki solunum hızının kişinin kendi olağanından sapması, enfeksiyonun erken işareti olarak modellendi.\n- Model, testi pozitif olanların bir kısmını belirtilerden önceki iki günde, çoğunu belirtilerin üçüncü gününe kadar yakaladı; benzer belirtileri olan negatif kişilere karşı da sınandı.\n- Gece solunumunun kişi içindeki değişimi küçük olduğu için olağandan sapma anlamlı bir sinyal olabiliyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Kaynak, gece solunumunun kişinin kendi geçmişiyle kıyaslanmasının ve tek gecelik belirgin artışın ayrıca söylenmesinin dayanaklarından biri.\n\n## Sınırlılıklar\n\n- Üç yazar WHOOP çalışanı veya hissedarı; ilk yazarın pozisyonu WHOOP destekli.\n- COVID-19'a özgü; başka enfeksiyonlar, sıcak, alkol veya yükseklik gibi etkenler ayrıca incelenmedi.\n- Yalnız özet okundu."
  },
  {
    "id": "miller-2022",
    "title": "A Validation of Six Wearable Devices for Estimating Sleep, Heart Rate and Heart Rate Variability in Healthy Adults",
    "authors": [
      "Miller DJ",
      "Sargent C",
      "Roach GD"
    ],
    "year": 2022,
    "type": "cross-sectional",
    "doi": "10.3390/s22166317",
    "pmid": "36016077",
    "journal": "Sensors",
    "population": "Sağlıklı yetişkinler, n=53 (26 kadın, 27 erkek, yaş ~25); uyku laboratuvarında tek gece, polisomnografi ve EKG ile",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Apple Watch S6 dahil altı cihaz, uyku laboratuvarında tek gece polisomnografi ve EKG ile kıyaslandı.\n- Uyku / uyanıklık ayrımında bütün cihazlar geçerliydi; uyku evrelerini ayırmada hepsi zayıftı (Apple Watch evre uyumu ~%53).\n- Uykuda ve uykudan hemen önce Apple Watch'un nabzı EKG ile çok uyumluydu (ICC 0,96, ortalama fark ~0,5 atım/dk).\n- Aynı koşulda Apple Watch HRV'yi EKG'den hesaplanan RMSSD'ye göre ortalama ~9,6 ms düşük verdi; mutlak fark ~22,5 ms, ICC 0,67; düşük değerlerde fazla, yüksek değerlerde az tahmin etti (orantılı sapma).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0,96 | ICC | Uykuda Apple Watch nabzı EKG'ye karşı; uyku nabzı Apple'da güvenilir işaret (`nabiz-olcu-apple`, `gunun-durumu-apple`) |\n| 0,67 | ICC | Uykuda Apple Watch HRV'si EKG RMSSD'sine karşı; HRV Apple'da tek başına durum tetiklemez (`gunun-durumu-apple`) |\n| Evre uyumu ~%53 | % | Uyku evreleri güvenilir değil; uyku nabzı evreye göre değil bütün uyku penceresinden hesaplanır (`nabiz-olcu-apple`) |\n\n## Sınırlılıklar\n\n- Tek gece, genç ve sağlıklı yetişkinler; sporcu değil.\n- Apple Watch'un HRV değeri SDNN iken referans RMSSD; fark kısmen ölçü farkından gelir.\n- Araştırma grubu WHOOP'tan destek alıyor (makalede belirtilmiş; WHOOP çalışmaya katılmamış).\n- Sayılar tam metinden okundu (açık: PMC9412437, Tablo 6)."
  },
  {
    "id": "morello-2025",
    "title": "Reliability and Validity of Nutrient Assessment Applications for Canadian Endurance Athletes: MyFitnessPal and Cronometer",
    "authors": [
      "Morello O",
      "McPhee L",
      "Kucab M",
      "Bellissimo N",
      "Totosy de Zepetnek JO"
    ],
    "year": 2025,
    "type": "cross-sectional",
    "doi": "10.1111/jhn.70148",
    "pmid": "41133373",
    "journal": "Journal of Human Nutrition and Dietetics",
    "population": "Kanadalı dayanıklılık sporcuları (43 adet 3 günlük besin kaydı); basketbol değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Aynı besin kayıtları iki uygulamaya iki ayrı kişi tarafından girildi ve referans bir veritabanıyla karşılaştırıldı.\n- Kullanıcıların eklediği, doğrulanmamış kayıtların çok olduğu uygulamada (MyFitnessPal) enerji, karbonhidrat ve protein geçerliliği zayıftı.\n- Doğrulanmış veritabanına dayanan uygulamada (Cronometer) karbonhidrat ve protein dahil çoğu besin ögesinde geçerlilik iyiydi, girenler arası tutarlılık yüksekti.\n\n## Uygulamada kullanılan sayılar\n\nSayı kullanılmıyor. Besin listesinin tek, belgeli bir veritabanından (FDC) gelmesi ve serbest besin girişi yerine sabit liste verilmesi bu bulguya dayanıyor (karar 0030).\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| — | — | — |\n\n## Sınırlılıklar\n\n- Gözlemsel; kayıtlar uygulamaya araştırmacılar tarafından girildi (sporcunun kendi kullanımı değil).\n- Yalnız özet okundu."
  },
  {
    "id": "morton-2018",
    "title": "A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults",
    "authors": [
      "Morton RW",
      "Murphy KT",
      "McKellar SR",
      "Schoenfeld BJ",
      "Henselmans M",
      "Helms E",
      "Aragon AA",
      "Devries MC",
      "Banfield L",
      "Krieger JW",
      "Phillips SM"
    ],
    "year": 2018,
    "type": "meta-analysis",
    "doi": "10.1136/bjsports-2017-097608",
    "pmid": "28698222",
    "journal": "British Journal of Sports Medicine",
    "population": "Direnç antrenmanı yapan sağlıklı yetişkinler; 49 randomize çalışma",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Direnç antrenmanı sırasında protein takviyesi kas kütlesi ve kuvvet kazanımını küçük ama anlamlı ölçüde artırdı.\n- Günlük toplam protein yaklaşık 1,6 g/kg'ı geçtikten sonra yağsız kütle kazanımında ek artış görülmedi (kırılma noktası 1,62 g/kg/gün; güven aralığı geniş, 1,03-2,20).\n- Etki yaşla azalıyor, antrenmanlı kişilerde daha belirgin.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| ≈ 1,6 | g/kg/gün protein | Açıklama metni: aralığın ortası; üstü ek kas kazanımı getirmedi (tavan değil) |\n\n## Sınırlılıklar\n\n- Direnç antrenmanı ve kas kütlesi odaklı; basketbol toparlanmasına özgü değil.\n- Kırılma noktasının güven aralığı geniş; bir alt sınır ya da tavan olarak değil, rehber olarak okunur.\n- Tam metin okundu (açık erişim)."
  },
  {
    "id": "mountjoy-2023",
    "title": "2023 International Olympic Committee's (IOC) consensus statement on Relative Energy Deficiency in Sport (REDs)",
    "authors": [
      "Mountjoy M",
      "Ackerman KE",
      "Bailey DM",
      "Burke LM",
      "Constantini N",
      "Hackney AC",
      "Heikura IA",
      "Melin A",
      "Pensgaard AM",
      "Stellingwerff T",
      "Sundgot-Borgen JK",
      "Torstveit MK",
      "Jacobsen AU",
      "Verhagen E",
      "Budgett R",
      "Engebretsen L",
      "Erdener U"
    ],
    "year": 2023,
    "type": "consensus",
    "doi": "10.1136/bjsports-2023-106994",
    "pmid": "37752011",
    "journal": "British Journal of Sports Medicine",
    "population": "Kadın ve erkek sporcular (IOC uzman paneli)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- REDs, düşük enerji yeterliliğine (egzersiz harcamasına göre yetersiz enerji alımı) maruz kalan kadın ve erkek sporcularda görülen sağlık ve performans sonuçlarının toplamı.\n- 2018'den bu yana düşük karbonhidrat alımının rolü, ruh sağlığıyla etkileşim ve erkeklerdeki etkiler üzerine kanıt arttı.\n- Tanı ve risk sınıflaması için klinik bir değerlendirme aracı (REDs CAT2) tanıtılıyor; tanı klinisyen işidir.\n- Vücut kompozisyonu ölçümünün güvenli yapılması ve önleme / tedavi ilkeleri ayrıca ele alınıyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. HoopLab enerji yeterliliğini hesaplamaz (kalori ve yağsız kütle yok); kaynak, uyarı yerine bilgilendirme ve sağlık ekibine yönlendirmenin dayanağı (karar 0029).\n\n## Sınırlılıklar\n\n- Tam metne erişilemedi (yayıncı sayfası otomatik erişime kapalı); yalnız özet okundu. Eşik değerleri bu yüzden kullanılmadı.\n- 2024'te bir düzeltme yayımlandı."
  },
  {
    "id": "munoz-2015",
    "title": "Validity of (Ultra-)Short Recordings for Heart Rate Variability Measurements",
    "authors": [
      "Munoz ML",
      "van Roon A",
      "Riese H",
      "Thio C",
      "Oostenbroek E",
      "Westrik I",
      "de Geus EJ",
      "Gansevoort R",
      "Lefrandt J",
      "Nolte IM",
      "Snieder H"
    ],
    "year": 2015,
    "type": "cross-sectional",
    "doi": "10.1371/journal.pone.0138921",
    "pmid": "26414314",
    "journal": "PLoS One",
    "population": "Genel yetişkin nüfus, n=3387 (Hollanda kohortu); sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- 10 sn, 30 sn ve 120 sn'lik EKG kayıtlarından hesaplanan SDNN ve RMSSD, 4-5 dakikalık kayıtla kıyaslandı.\n- Bütün kayıt sürelerinde ve bütün uyum ölçülerinde RMSSD, SDNN'den daha iyi uyum gösterdi; tek bir 10 sn kayıt bile RMSSD için geçerliydi, SDNN için en az 30 sn ya da birkaç 10 sn kaydın ortalaması önerildi.\n- Uyum kayıt süresi uzadıkça arttı, 120 sn'de iki ölçüde de neredeyse tamdı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Kısa kayıtta SDNN, RMSSD'den daha az güvenilir | ilke | Apple Watch'un kısa, fırsatçı SDNN ölçümlerinin tek tek değil gecelik ortalama olarak kullanılması (`hrv-olcu-apple`) |\n\n## Sınırlılıklar\n\n- Ölçüm dinlenik EKG; bilekte optik sensör ve uyku sırasında ölçüm değil (aktarım varsayım).\n- Genel nüfus; sporcu değil.\n- Yalnız özet okundu (tam metin açık: PMC4586373)."
  },
  {
    "id": "murray-2017",
    "title": "Calculating acute:chronic workload ratios using exponentially weighted moving averages provides a more sensitive indicator of injury likelihood than rolling averages",
    "authors": [
      "Murray NB",
      "Gabbett TJ",
      "Townshend AD",
      "Blanch P"
    ],
    "year": 2017,
    "type": "cohort",
    "doi": "10.1136/bjsports-2016-097152",
    "pmid": "28003238",
    "journal": "British Journal of Sports Medicine",
    "population": "Elit Avustralya futbolu oyuncuları, tek kulüp, n=59, 2 yıl; GPS dış yükü",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Aynı veride akut / kronik oran iki yolla hesaplandı: kayan ortalama ve üstel ağırlıklı ortalama (EWMA). İki yöntemin oranları özellikle orta ve yüksek aralıklarda belirgin biçimde ayrıştı.\n- İki yöntemde de çok yüksek oran (2'nin üstü) temassız sakatlık riskindeki artışla ilişkiliydi; EWMA bu artışı daha duyarlı yakaladı ve sakatlıktaki değişkenliğin daha fazlasını açıkladı.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan eşik alınmadı. EWMA'nın kayan ortalamaya tercih edilmesinin dayanağı.\n\n## Sınırlılıklar\n\n- Tek kulüp, başka spor, dış yük (GPS); HoopLab iç yük (seans RPE) kullanıyor.\n- Oranla ilgili genel yöntem eleştirileri bu çalışma için de geçerli (impellizzeri-2021).\n- Yalnız özet okundu."
  },
  {
    "id": "natarajan-2021",
    "title": "Measurement of respiratory rate using wearable devices and applications to COVID-19 detection",
    "authors": [
      "Natarajan A",
      "Su HW",
      "Heneghan C",
      "Blunt L",
      "O'Connor C",
      "Niehaus L"
    ],
    "year": 2021,
    "type": "cross-sectional",
    "doi": "10.1038/s41746-021-00493-6",
    "pmid": "34526602",
    "journal": "npj Digital Medicine",
    "population": "Fitbit kullanıcıları (sağlıklı yetişkinler, büyük örneklem); doğrulama için uyku laboratuvarı kayıtları; COVID-19 tanılı semptomlu ve semptomsuz kullanıcılar",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Fitbit, solunum hızını uykudaki kalp atımı aralıklarından (solunumun nabzı dalgalandırmasından) hesaplıyor; uyku laboratuvarı ölçümüyle ortalama mutlak hata yaklaşık 0,5 nefes/dk.\n- Sağlıklı yetişkinlerde gece solunum hızının ortalaması yaklaşık 15 nefes/dk; kişiler arası fark büyük (yaş, cinsiyet, beden kitle indeksi ve gece nabzıyla değişiyor). Bu yüzden popülasyon aralığı kişisel değerlendirmeye uygun değil.\n- Kişi içinde ise çok kararlı: 20-24 yaşta 14 günlük değişim katsayısının %90 aralığı yaklaşık %2-9,5 (60 yaş altında ortalama %4-6).\n- COVID-19'da gece solunumu sık sık yükseliyor: belirtilerin başladığı günün çevresindeki bir haftada semptomlu kişilerin yaklaşık üçte birinde en az bir gece olağan değerin 3 nefes/dk üstünde ölçüm görüldü. Tam metindeki ikinci analiz kişinin kendi ortalaması ve SD'sine göre z-skoru kullanıyor (referans, belirtilerden 30-90 gün önceki dönem).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Kişi içi kararlılık (14 günde CV %2-9,5, 20-24 yaş) | % | Kişisel bant yaklaşımının dayanağı; popülasyon aralığı kullanılmaz |\n| Olağanın 3 nefes/dk üstü | nefes/dk | Tek gece notu: son gece kişisel 4 haftalık ortalamanın bu kadar üstündeyse (tanı değil) |\n\n## Sınırlılıklar\n\n- Yazarların hepsi Fitbit çalışanı; çalışma Fitbit tarafından finanse edildi.\n- Popülasyon sporcu değil. Hastalık analizi COVID-19'a özgü; 3 nefes/dk tanımlayıcı bir sayı, doğrulanmış bir uyarı eşiği değil ve özgüllüğü (yanlış alarm oranı) verilmedi.\n- HoopLab'in kullandığı Google Health solunum değeri bu algoritmanın ürün sürümü olabilir, ama sürüm farkı bilinmiyor."
  },
  {
    "id": "nicolo-2020",
    "title": "The Importance of Respiratory Rate Monitoring: From Healthcare to Sport and Exercise",
    "authors": [
      "Nicolò A",
      "Massaroni C",
      "Schena E",
      "Sacchetti M"
    ],
    "year": 2020,
    "type": "narrative-review",
    "doi": "10.3390/s20216396",
    "pmid": "33182463",
    "journal": "Sensors",
    "population": "Sağlık, iş ve spor alanlarında solunum hızı izleme üzerine literatür (derleme)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Solunum hızı temel bir yaşamsal bulgu; hastalıkların yanı sıra duygusal stres, bilişsel yük, sıcak, soğuk, fiziksel efor ve egzersize bağlı yorgunluk gibi pek çok etkene duyarlı.\n- Bu etkenlere duyarlılığı diğer yaşamsal bulguların çoğundan yüksek, ama sporda hala rutin izlenmiyor.\n- Derleme, sporda ve sağlıkta solunum izlemenin amaçlarını ve uygun ölçüm yöntemlerini topluyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Kaynak, solunumdaki bir artışın tek bir nedene (ör. hastalık) bağlanamayacağının dayanağı: not, olası nedenleri sayar ve tanı koymaz.\n\n## Sınırlılıklar\n\n- Anlatı derlemesi (kanıt düzeyi 4); sistematik bir tarama değil.\n- Gece bileklik ölçümüne özgü değil; çoğunlukla egzersiz sırasındaki solunumu ele alıyor.\n- Yalnız özet okundu."
  },
  {
    "id": "nielsen-2014",
    "title": "Excessive progression in weekly running distance and risk of running-related injuries: an association which varies according to type of injury",
    "authors": [
      "Nielsen RO",
      "Parner ET",
      "Nohr EA",
      "Sørensen H",
      "Lind M",
      "Rasmussen S"
    ],
    "year": 2014,
    "type": "cohort",
    "doi": "10.2519/jospt.2014.5164",
    "pmid": "25155475",
    "journal": "Journal of Orthopaedic and Sports Physical Therapy",
    "population": "Sağlıklı acemi koşucular, n=874, 1 yıl izlem (GPS saatli)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Haftalık mesafe artışına göre üç grup (%10'un altı, %10-30, %30'un üstü) arasında genel koşu sakatlığı oranı anlamlı farklı değildi.\n- Yalnız mesafeye bağlı sakatlık türlerinde, %30'un üstünde artıranlarda oran daha yüksek eğilimdeydi, ama anlamlılık sınırında (HR 1,59; %95 GA 0,96-2,66).\n- Yazarlar sonucun keşif amaçlı olduğunu, artış kuralını doğrulamak için deneysel çalışma gerektiğini belirtiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| HR 1,59 (0,96-2,66) | tehlike oranı | Artış eşiğinin genel sakatlıkla ilişkisi gösterilemedi; fitness profilinde yük artış notu gösterilmez (`yuk-artis-notu-fitness`) |\n\n## Sınırlılıklar\n\n- Yalnız acemi koşucular, keşif amaçlı kohort.\n- Sayılar özetten okundu."
  },
  {
    "id": "nuuttila-2022",
    "title": "Reliability and Sensitivity of Nocturnal Heart Rate and Heart-Rate Variability in Monitoring Individual Responses to Training Load",
    "authors": [
      "Nuuttila OP",
      "Seipäjärvi S",
      "Kyröläinen H",
      "Nummela A"
    ],
    "year": 2022,
    "type": "cohort",
    "doi": "10.1123/ijspp.2022-0145",
    "pmid": "35894977",
    "journal": "International Journal of Sports Physiology and Performance",
    "population": "Rekreasyonel koşucular; iki özdeş hafif seans sonrası geceler (n=15) ve 3000 m testi öncesi / sonrası geceler (n=23)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Gece nabzı ve HRV'si (ln RMSSD) iki benzer gece arasında çok tutarlı çıktı; nabızda tutarlılık HRV'den bile biraz yüksekti.\n- Maksimal bir koşu testinden sonraki gece nabız yükseldi, HRV düştü; değişim bütün gecede ve uykunun ilk dört saatinde görüldü, sabaha doğru tahmin edilen değerde görülmedi.\n- Değişim uykunun ilk saatlerinde en belirgindi: gece ölçümü yüklenmeye en duyarlı kesitlerden biri.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Nabız ölçüsü uyku sırasında ölçülen nabız | ilke | Google Health'in NREM nabzı (`nrem_hr_bpm`), HRV ile aynı gece; Google'ın bütün gün verisinden hesaplanan günlük dinlenik nabzı yerine (karar 0041) |\n\n## Sınırlılıklar\n\n- Rekreasyonel koşucular, küçük örneklem; ölçüm göğüs bandıyla. Google'ın NREM nabzı uyku evresine göre hesaplanmış bir ortalama; çalışmadaki 4 saatlik ve bütün gece kesitleriyle aynı ölçü değil (aktarım varsayım).\n- Yalnız özet okundu (tam metin ücretli)."
  },
  {
    "id": "odriscoll-2017",
    "title": "British Thoracic Society Guideline for oxygen use in adults in healthcare and emergency settings",
    "authors": [
      "O'Driscoll BR",
      "Howard LS",
      "Earis J",
      "Mak V"
    ],
    "year": 2017,
    "type": "position-stand",
    "doi": "10.1136/bmjresp-2016-000170",
    "pmid": "28883921",
    "journal": "BMJ Open Respiratory Research",
    "population": "16 yaş üstü hastane ve acil hastaları (ulusal kılavuzun yönetici özeti)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Akut hastalarda hedef oksijen doygunluğu aralığı %94-98.\n- Hedef aralığın içinde bile doygunlukta ani ve en az 3 puanlık bir düşüş, akut bir hastalığın ilk işareti olabileceği için daha kapsamlı değerlendirme (ve oksimetre sinyalinin kontrolü) gerektirir.\n- Sağlıklı kişilerde uykuda doygunluğun kısa süreliğine %90'a ya da altına inmesi olağandır.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| En az 3 puan düşüş | % puan | Gece SpO2 notu: gece ortalaması kişisel medyanın bu kadar altında (son 3 gecenin 2'sinde) |\n\n## Sınırlılıklar\n\n- Hastane hastaları için tedavi hedefleri; uyanıkken parmak ucu ya da sürekli izlem ölçümleri. Evde, uykuda, bileklikten alınan gece ortalamasına aktarım varsayım.\n- Yaşa göre normal aralık tam kılavuzda (Thorax); o metin okunamadı."
  },
  {
    "id": "ogrady-2024",
    "title": "The Validity of Apple Watch Series 9 and Ultra 2 for Serial Measurements of Heart Rate Variability and Resting Heart Rate",
    "authors": [
      "O'Grady B",
      "Lambe R",
      "Baldwin M",
      "Acheson T",
      "Doherty C"
    ],
    "year": 2024,
    "type": "cohort",
    "doi": "10.3390/s24196220",
    "pmid": "39409260",
    "journal": "Sensors",
    "population": "Sağlıklı yetişkinler, n=39, 14 günde 316 ölçüm; referans Polar H10 göğüs bandı + Kubios",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Apple Watch Series 9 ve Ultra 2'nin tekrarlı HRV ve dinlenik nabız ölçümleri iki hafta boyunca göğüs bandıyla kıyaslandı.\n- Apple Watch HRV'yi ortalama ~8 ms düşük verdi; ortalama mutlak yüzde hata ~%29, ortalama mutlak hata ~20 ms; önceden belirlenen ±10 ms eşdeğerlik sınırına girmedi.\n- Dinlenik nabız ise doğruydu: ortalama fark ~0, ortalama mutlak yüzde hata ~%6, mutlak hata ~3,7 atım/dk.\n- Yazarlar HRV'nin performans izlemesinde temkinle yorumlanmasını öneriyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| ~%29 | MAPE | Apple Watch HRV'sinin bireysel hatası büyük; HRV tek başına durum tetiklemez, arayüzde \"tahmin\" (`hrv-olcu-apple`, `gunun-durumu-apple`) |\n| ~%6 | MAPE | Apple Watch dinlenik nabzı doğru; Apple'da durumun dayanağı uyku nabzı (`nabiz-olcu-apple`, `gunun-durumu-apple`) |\n\n## Sınırlılıklar\n\n- Küçük örneklem, sağlıklı yetişkinler; sporcu değil.\n- Ölçümler gündüz dinlenirken; uyku içi ölçüm değil (aktarım varsayım).\n- Yalnız yeni modeller (Series 9, Ultra 2); SE modelleri kapsamda değil.\n- Yalnız özet okundu (tam metin açık: PMC11478500)."
  },
  {
    "id": "osterberg-2009",
    "title": "Pregame urine specific gravity and fluid intake by National Basketball Association players during competition",
    "authors": [
      "Osterberg KL",
      "Horswill CA",
      "Baker LB"
    ],
    "year": 2009,
    "type": "cross-sectional",
    "doi": "10.4085/1062-6050-44.1.53",
    "pmid": "19180219",
    "journal": "Journal of Athletic Training",
    "population": "NBA Yaz Ligi oyuncuları, 5 takım, n=29; her biri iki maçta",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Maç öncesi ve sonrası tartıyla ölçülen ter kaybı maç başına 1,0 ile 4,6 L arasındaydı (ortalama yaklaşık 2,2 L); yaklaşık 20 dakika oynayan oyuncularda 2 L'yi aştı.\n- Maç sırasında içilen sıvı ortalama yaklaşık 1 L'ydi; kaybın ancak yarısı kadar.\n- Oyuncuların yaklaşık yarısı maça idrar yoğunluğuna göre sıvı açığıyla başladı ve maç içindeki içme bunu kapatmadı.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Basketbolda ter kaybının kişiden kişiye ve maçtan maça çok değiştiğinin, bu yüzden kişisel ter testinin dayanağı.\n\n## Sınırlılıklar\n\n- Yaz Ligi; normal sezon maçlarından farklı olabilir. Yazarlar Gatorade Sports Science Institute çalışanı.\n- Yalnız özet okundu."
  },
  {
    "id": "paluch-2022",
    "title": "Daily steps and all-cause mortality: a meta-analysis of 15 international cohorts",
    "authors": [
      "Paluch AE",
      "Bajpai S",
      "Bassett DR",
      "Carnethon MR",
      "Ekelund U",
      "Evenson KR",
      "Galuska DA",
      "Jefferis BJ",
      "Kraus WE",
      "Lee IM",
      "Matthews CE",
      "Omura JD",
      "Patel AV",
      "Pieper CF",
      "Rees-Punia E",
      "Dallmeier D",
      "Klenk J",
      "Whincup PH",
      "Dooley EE",
      "Pettee Gabriel K",
      "Palta P",
      "Pompeii LA",
      "Chernofsky A",
      "Larson MG",
      "Vasan RS",
      "Spartano N",
      "Ballin M",
      "Nordström P",
      "Nordström A",
      "Anderssen SA",
      "Hansen BH",
      "Cochrane JA",
      "Dwyer T",
      "Wang J",
      "Ferrucci L",
      "Liu F",
      "Schrack J",
      "Urbanek J",
      "Saint-Maurice PF",
      "Yamamoto N",
      "Yoshitake Y",
      "Newton RL",
      "Yang S",
      "Shiroma EJ",
      "Fulton JE"
    ],
    "year": 2022,
    "type": "meta-analysis",
    "doi": "10.1016/S2468-2667(21)00302-9",
    "pmid": "35247352",
    "journal": "Lancet Public Health",
    "population": "Yetişkinler, 15 kohort (7 yayımlanmış, 8 yayımlanmamış), n=47 471, 3013 ölüm; yüksek gelirli ülkeler",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Günlük adım arttıkça her nedenden ölüm riski düşüyor. Dörtte birlik dilimlerin ortancaları yaklaşık 3550, 5800, 7850 ve 10 900 adım; en az adım atan dilime göre risk oranları sırasıyla 0,60, 0,55 ve 0,47.\n- Faydanın düzleştiği nokta yaşa göre değişiyor: 60 yaş ve üstünde günde yaklaşık 6000-8000 adım, 60 yaş altında yaklaşık 8000-10 000 adım.\n- Kadın ve erkekte en düşük risk yaklaşık 7000-9000 adımda görülüyor.\n- Toplam adım hesaba katıldıktan sonra adım hızının (kadans) ek bir faydası olup olmadığı yazarlara göre kesin değil.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 6000-8000 | adım / gün | 60 yaş ve üstünde faydanın düzleştiği aralık (açıklama metni; eşik değil) |\n| 8000-10 000 | adım / gün | 60 yaş altında faydanın düzleştiği aralık (açıklama metni; eşik değil) |\n\n## Sınırlılıklar\n\n- Gözlemsel çalışmalar: neden-sonuç ilişkisi kurulamaz; artık karıştırıcılar ve ters nedensellik olabilir; adım tek bir zamanda ölçülmüş.\n- Cihazların çoğu kalçaya takılan ivmeölçerler; bilek cihazları farklı sayabilir.\n- Katılımcılar çoğunlukla yüksek gelirli ülkelerden ve beyaz gönüllüler; sporcuya özgü değil.\n- Sayılar PMC'deki yazar kopyasının tam metninden okundu (PMC9289978)."
  },
  {
    "id": "panagiotakis-2017",
    "title": "Biomechanical analysis of ankle ligamentous sprain injury cases from televised basketball games: Understanding when, how and why ligament failure occurs",
    "authors": [
      "Panagiotakis E",
      "Mok KM",
      "Fong DT",
      "Bull AMJ"
    ],
    "year": 2017,
    "type": "cross-sectional",
    "doi": "10.1016/j.jsams.2017.05.006",
    "pmid": "28587794",
    "journal": "Journal of science and medicine in sport",
    "population": "NBA maçlarında 4 ayak bileği burkulması vakası (televizyon görüntüsü, model tabanlı görüntü eşleme)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Basketbolda ayak bileği burkulmaları sık olarak rakibin ayağına basarak inişte oluyor.\n- Ani içe dönme bağlarda yüksek gerinim yaratıyor; mekanizma birikmiş yükten çok anlık travma.\n\n## Uygulamada kullanılan sayılar\n\nSayı alınmadı; yalnız nitel bulgu (eşleme veya gerekçe) için kullanılır.\n\n## Sınırlılıklar\n\n- Dört vaka; yalnız mekanizma tanımı."
  },
  {
    "id": "pernigoni-2024",
    "title": "Match-related fatigue in basketball: A systematic review",
    "authors": [
      "Pernigoni M",
      "Ferioli D",
      "Calleja-González J",
      "Sansone P",
      "Tessitore A",
      "Scanlan AT",
      "Conte D"
    ],
    "year": 2024,
    "type": "systematic-review",
    "doi": "10.1080/02640414.2024.2409555",
    "pmid": "39374409",
    "journal": "Journal of Sports Sciences",
    "population": "Basketbolcular (farklı düzey ve cinsiyetler); 44 çalışma, 23 Ocak 2024'e kadar",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Basketbol maçı sonrasında ve yoğun maç takviminde yorgunluk tepkilerini performans, fizyolojik belirteç, sporcu bildirimi ve uyku açısından derliyor.\n- Sıçrama ve sürat maç bitiminde düşüyor; düşüş sıçramada (yalnız erkeklerde) ve süratte 24-48 saat sürebiliyor.\n- Kas hasarı belirteçleri ağırlıkla maçtan 13-72 saat sonra, inflamasyon 13-48 saat sonra yüksek; kas ağrısı en çok 24-48 saatte.\n- Uyku ölçütlerinde belirgin bir maç etkisi bulunmamış.\n- Yoğun takvim üzerine çalışma az; erkeklerde kas hasarı, inflamasyon, yorgunluk ve iyi oluşta kötüleşme işaretleri var.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 24-48 | saat | Maç sonrası sıçrama (erkeklerde) ve süratte süren düşüş; MD+1 notunda \"toparlanma ertesi gün sürüyor olabilir\" bağlamı |\n| 24-48 | saat | Kas ağrısının en belirgin olduğu aralık |\n| 13-72 | saat | Kas hasarı belirteçlerinin ağırlıkla yüksek olduğu aralık |\n\nBu aralıklar maç sonrası günler için açıklama bağlamıdır; kullanıcının kendi check-in ve nabız verisi yerine geçmez.\n\n## Sınırlılıklar\n\n- Dahil edilen çalışmalar düzey, cinsiyet ve ölçüm yöntemi bakımından farklı; özette birleşik (meta-analitik) bir etki büyüklüğü verilmiyor.\n- Uykuda etki görülmemesi Roberts 2019 ve Fox 2020 ile çelişiyor gibi; uyku ölçen çalışma sayısı ve yöntemleri özetten okunamıyor.\n- Yoğun takvim (arka arkaya maç) kanıtı sınırlı ve yalnız erkek oyunculardan.\n- Yalnız özet okundu (Taylor & Francis, Europe PMC'de tam metin yok)."
  },
  {
    "id": "plews-2013",
    "title": "Training Adaptation and Heart Rate Variability in Elite Endurance Athletes: Opening the Door to Effective Monitoring",
    "authors": [
      "Plews DJ",
      "Laursen PB",
      "Stanley J",
      "Kilding AE",
      "Buchheit M"
    ],
    "year": 2013,
    "type": "narrative-review",
    "doi": "10.1007/s40279-013-0071-8",
    "pmid": "23852425",
    "journal": "Sports Medicine",
    "population": "Elit dayanıklılık sporcuları (derleme ve olimpik sporcu örnekleri)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- HRV düşüşü olumsuz, artışı olumlu uyum diye okunur; ama elit sporcularda iki yön de olumsuz uyumla birlikte görülebiliyor.\n- Günlük HRV gürültülüdür; tek gün yerine ortalama (yuvarlanan ortalama) kullanılmalı.\n- \"Doyum\" (saturation): çok yüksek vagal aktivitede nabız düşerken HRV de düşebilir; bu yorgunluk değildir. Bu yüzden HRV nabızla birlikte okunur.\n- Her sporcunun kendine özgü bir HRV deseni vardır; anlamlı yorum uzun süreli kişisel izlemeyle mümkün.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Ortalama ile okuma, tek gece değil | ilke | \"Bu gece HRV\" ekranda \"tek gece\" diye etiketlenir; durum 7 günlük ortalamadan |\n| HRV düşüşü nabızla birlikte okunur | ilke | En ağır durum yalnız HRV düşük ve dinlenik nabız yüksekken |\n\n## Sınırlılıklar\n\n- Anlatı derlemesi (kanıt düzeyi 4); örnekler az sayıda elit dayanıklılık sporcusundan. Basketbol yok.\n- Yalnız özet okundu."
  },
  {
    "id": "plews-2014",
    "title": "Monitoring Training With Heart-Rate Variability: How Much Compliance Is Needed for Valid Assessment?",
    "authors": [
      "Plews DJ",
      "Laursen PB",
      "Le Meur Y",
      "Hausswirth C",
      "Kilding AE",
      "Buchheit M"
    ],
    "year": 2014,
    "type": "cohort",
    "doi": "10.1123/ijspp.2013-0455",
    "pmid": "24334285",
    "journal": "International Journal of Sports Physiology and Performance",
    "population": "Antrenmanlı triatlonlular (normal antrenman, fonksiyonel aşırı yüklenme, toparlanma dönemleri)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Haftalık ln rMSSD ortalaması haftanın 1 ila 7 rastgele gününden hesaplandığında ne kadar bilgi kaybedildiği karşılaştırıldı.\n- Aşırı yüklenmeyi yakalama gücü ve performansla ilişki 3-4 günden sonra neredeyse değişmiyor; 1-2 günlük ortalama zayıf kalıyor.\n- Öneri: haftalık değerlendirme için en az 3 geçerli ölçüm.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Haftada en az 3 geçerli ölçüm | gün / 7 gün | 7 günlük ortalama ancak bu kadar değer varsa hesaplanır; 4 haftalık başlangıç bandı için en az 12 |\n\n## Sınırlılıklar\n\n- Triatlonlular, sabah ölçümü. Sayı basketbolcuya ve gece bileklik ölçümüne aktarılıyor.\n- Yalnız özet okundu."
  },
  {
    "id": "reddy-2018",
    "title": "Accuracy of Wrist-Worn Activity Monitors During Common Daily Physical Activities and Types of Structured Exercise: Evaluation Study",
    "authors": [
      "Reddy RK",
      "Pooni R",
      "Zaharieva DP",
      "Senf B",
      "El Youssef J",
      "Dassau E",
      "Doyle Iii FJ",
      "Clements MA",
      "Rickels MR",
      "Patton SR",
      "Castle JR",
      "Riddell MC",
      "Jacobs PG"
    ],
    "year": 2018,
    "type": "cross-sectional",
    "doi": "10.2196/10338",
    "pmid": "30530451",
    "journal": "JMIR mHealth and uHealth",
    "population": "Sağlıklı yetişkinler, n=20 (27,5 ± 6,0 yaş); Fitbit Charge 2 ve Garmin vívosmart HR+; referans taşınabilir dolaylı kalorimetri; maksimal test, serbest ağırlık devresi, koşu bandı ve bisiklette yüksek yoğunluklu aralıklı antrenman, günlük işler",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Fitbit bütün etkinliklerde enerji harcamasını ortalama yaklaşık %19 az tahmin etmiş; ortalama mutlak yüzde hata %25,1.\n- Hata etkinliğe göre değişiyor: koşu bandında aralıklı yüksek yoğunlukta görece küçük, bilek hareketinin az olduğu bisiklette çok büyük (yaklaşık −%42), kuvvet çalışmasında mutlak hata yaklaşık %28.\n- Ölçüm cihazın egzersiz modu seçilerek yapılmış; mod seçilmezse doğruluğun düştüğü belirtiliyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 25 | % | Fitbit'in ortalama mutlak yüzde hatası (bütün etkinlikler); tipik hata aralığının içinde (`enerji-harcamasi-tahmin`) |\n\n## Sınırlılıklar\n\n- Küçük örneklem, eski model (Charge 2). Basketbola özgü sıçrama ve yön değiştirme yok.\n- Tam metin okundu (Europe PMC, PMC6305876)."
  },
  {
    "id": "ren-2024",
    "title": "Assessing pre-season workload variation in professional rugby union players by comparing three acute:Chronic workload ratio models based on playing positions",
    "authors": [
      "Ren X",
      "Boisbluche S",
      "Philippe K",
      "Demy M",
      "Hu X",
      "Ding S",
      "Prioux J"
    ],
    "year": 2024,
    "type": "cohort",
    "doi": "10.1016/j.heliyon.2024.e37176",
    "pmid": "39286196",
    "journal": "Heliyon",
    "population": "Profesyonel ragbi birliği oyuncuları, sezon öncesi; GPS dış yükü",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sezon öncesinde oyuncu mevkilerine göre üç farklı akut / kronik oran modelini (kayan ortalama ve EWMA türevleri) karşılaştırıyor; modeller aynı veriden farklı oranlar üretiyor.\n- Yöntem bölümünde EWMA'yı williams-2017'ye atıfla açıkça yazıyor: bugünkü EWMA = bugünkü yük × λ + (1 − λ) × dünkü EWMA, λ = 2 / (N + 1), akut için N = 7, kronik için N = 28.\n\n## Uygulamada kullanılan sayılar\n\nBu kaynak yalnız williams-2017'deki formülün ve N değerlerinin açık erişimli doğrulamasıdır; kendi bulguları kullanılmıyor.\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| λ = 2 / (N + 1); N = 7 ve 28 | gün | EWMA akut ve kronik yük |\n\n## Sınırlılıklar\n\n- Başka spor, dış yük, sezon öncesi.\n- Açık erişimli tam metnin yöntem bölümü okundu (PMC11402767)."
  },
  {
    "id": "renteria-2024",
    "title": "Early Detection of COVID-19 in Female Athletes Using Wearable Technology",
    "authors": [
      "Rentería LI",
      "Greenwalt CE",
      "Johnson S",
      "Kviatkovsky SA",
      "Dupuit M",
      "Angeles E",
      "Narayanan S",
      "Zeleny T",
      "Ormsbee MJ"
    ],
    "year": 2024,
    "type": "cohort",
    "doi": "10.1177/19417381231183709",
    "pmid": "37401442",
    "journal": "Sports Health",
    "population": "NCAA Division I kadın sporcular; COVID-19 pozitif 33 sporcudan yeterli verisi olan 14'ü (WHOOP, 2020-2021 sezonu)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sporcuların yaklaşık iki haftalık enfeksiyonsuz günleri kişisel başlangıç düzeyi olarak alındı; pozitif testten önceki günler bununla karşılaştırıldı.\n- Gece solunum hızı pozitif testten üç gün önce yükselmeye başladı; dinlenik nabız yükselmesi ve HRV düşüşü testten bir gün önce görüldü.\n- Bileklik verisinin, takım sağlığını izleyen çok yönlü bir yaklaşımın parçası olarak kullanılabileceği sonucuna varıldı.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Sporcularda da gece solunumunun kişisel başlangıç düzeyine göre okunmasının ve diğer ölçümlerden önce değişebileceğinin dayanağı.\n\n## Sınırlılıklar\n\n- Çok küçük örneklem (n=14), yalnız kadın sporcular, tek takım ve tek hastalık.\n- Grup ortalaması düzeyinde anlamlılık; kişi düzeyinde doğruluk verilmedi.\n- Yalnız özet okundu."
  },
  {
    "id": "risch-2022",
    "title": "Investigation of the use of a sensor bracelet for the presymptomatic detection of changes in physiological parameters related to COVID-19: an interim analysis of a prospective cohort study (COVI-GAPP)",
    "authors": [
      "Risch M",
      "Grossmann K",
      "Aeschbacher S",
      "Weideli OC",
      "Kovac M",
      "Pereira F"
    ],
    "year": 2022,
    "type": "cohort",
    "doi": "10.1136/bmjopen-2021-058274",
    "pmid": "35728900",
    "journal": "BMJ Open",
    "population": "Lihtenştayn'da 1.163 yetişkin (ortalama yaş 44); 66 laboratuvarla doğrulanmış COVID-19 vakası; geceleri bileğe takılan sensör bileklik (Ava)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Bilek cilt sıcaklığı enfeksiyonun kuluçka, belirti öncesi ve belirtili dönemlerinde kişinin kendi başlangıç düzeyine göre adım adım yükseldi; belirtili dönemde ortalama artış yaklaşık 0,3 °C.\n- İyileşme döneminde de yaklaşık 0,2 °C yüksek kaldı.\n- Çok sinyalli bir model vakaların yaklaşık üçte ikisini belirtilerden önce yakaladı ama özgüllüğü düşüktü.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| +0,3 | °C | Cilt sıcaklığı notu: gece değeri cihazın kişisel tabanının en az bu kadar üstünde, iki gece üst üste (tahmin) |\n\n## Sınırlılıklar\n\n- 0,3 °C grup düzeyinde ortalama bir etki, doğrulanmış bir uyarı eşiği değil; tek gece için duyarlılık ve özgüllük verilmedi. İyileşmede de yüksek kalması ve geceden geceye oynama yanlış alarm üretebilir.\n- Ara analiz, tek merkez, küçük COVID alt örneklemi. Yazarlardan bazıları cihaz üreticisinin çalışanı.\n- Ölçüm yeri Fitbit'le aynı (bilek), ama cihaz ve algoritma farklı."
  },
  {
    "id": "roach-2019",
    "title": "Interventions to Minimize Jet Lag After Westward and Eastward Flight",
    "authors": [
      "Roach GD",
      "Sargent C"
    ],
    "year": 2019,
    "type": "narrative-review",
    "doi": "10.3389/fphys.2019.00927",
    "pmid": "31417411",
    "journal": "Frontiers in Physiology",
    "population": "Sporcular hedef alınmış (Tokyo 2020 öncesi); öneriler laboratuvarda sağlıklı yetişkinlerden elde edilen faz yanıt eğrilerine dayanıyor",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Uzun uçuştan sonra iç saat bir süre çıkış yerinin saatine göre çalışır; jet lag bu uyumsuzluktan doğar. Batıya gidince iç saatin geri, doğuya gidince ileri kayması gerekir.\n- İç saatin en düşük noktası (CBTmin) olağan uyku saatinden tahmin edilir: 23:00-07:00 uyuyan biri için yaklaşık 04:00. En uykulu ve en düşük performanslı saatler bu noktanın birkaç saat çevresidir.\n- Işık CBTmin'den önce iç saati geri, sonra ileri iter; bu yüzden \"yeni yerde bol güneş al\" tavsiyesi batıda işe yarar ama doğuya uzun yolculukta çelişkili sinyal verip uyumu yavaşlatabilir.\n- Doğuya ve batıya 3, 6, 9 ve 12 saatlik farklar için ışığa çıkma, ışıktan kaçınma ve melatonin takvimi öneriyor. 12 saatlik farkta iç saat geri kaymaya daha yatkın olduğu için geciktirerek uyum daha yaygın.\n- Pratikte asıl hedef kısmi uyumdur: CBTmin yeni yerin gece uykusunun içine düştüğünde uyku ve performans belirgin düzelir; tam uyum daha uzun sürer.\n- Işık ve melatonin takvimlerinin sahadaki etkinliği birlikte test edilmemiş; melatonin tek başına saha çalışmalarının meta-analizinde etkili bulunmuş.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| ~2 sa önce / ~7 sa sonra | saat | Melatonin başlangıcı olağan yatıştan ~2 sa önce; CBTmin melatonin başlangıcından ~7 sa sonra (23:00-07:00 uyuyan için ~04:00) |\n| 2-3 | saat | CBTmin'in iki yanı en uykulu ve en düşük performanslı dönem |\n| ~3 | saat | Yolculuk sırasında batı: CBTmin'den önceki ~3 saatte ışık, sonraki ~3 saatte ışıktan kaçın; doğu: tersi |\n| 3-6 | saat | Işığın en büyük kaymayı yarattığı pencere, CBTmin'in iki yanında (konsensüs 0-3 sa diyor; iki kaynak tam örtüşmüyor) |\n| Batı 3/6/9 sa → kısmi gün 1/2/3, tam gün 4/6/7; doğu 3/6/9 sa → kısmi gün 1/3/5, tam gün 4/6/8; 12 sa → kısmi 6-7, tam 10 | gün | Önerilen ışık ve melatonin takvimi uygulandığında beklenen uyum (modelden; müdahalesiz doğal hız değil). Doğunun daha yavaş olduğunu gösterir |\n| 30-60 | dk/gün | Uçuştan önceki 3-4 günde yatış ve kalkışı hedef yöne kaydırma (isteğe bağlı) |\n| ≤ 1 | saat | Işıktan kaçınma döneminde şekerleme süresi, gece uykusunu bozmasın diye |\n| 3,0 mg; doğu: CBTmin'den ~11,5 sa önce, batı: CBTmin'den ~4 sa sonra | mg, saat | Melatonin dozu ve zamanlaması (kişisel doz). Uygulama doz önermez |\n\nMelatonin bir takviyedir. Makale de sporcu kullanacaksa yasaklı madde listesinin kontrol edilmesini ve saflık ile doz doğruluğu için güvenilir tedarikçi seçilmesini şart koşar. Uygulama melatonini ancak \"hekimle konuş, güncel WADA listesine bak, bağımsız partide test edilmiş (batch-tested) ürün seç\" uyarısıyla anar.\n\n## Sınırlılıklar\n\n- Uzman derlemesi; öneriler laboratuvar faz yanıt eğrilerinden türetilmiş, sporcularda sahada denenmemiş (yazarlar da belirtiyor).\n- Basketbola özgü değil.\n- CBTmin ölçülmüyor, uyku saatinden tahmin ediliyor; takvimler sabit uyku saati ve 13:00 varış varsayıyor.\n- Melatonin zamanlamalarının dayandığı eğriler için uyum iyiliği verisi yok; yazarlar kesinliğin temkinle okunmasını istiyor.\n- Yazarlar janse-van-rensburg-2021 konsensüsünün de yazarları arasında; bağımsız kanıt sayılmaz.\n- Tam metin Europe PMC'den (PMC6684967) okundu. Çıkar çatışması bildirilmemiş."
  },
  {
    "id": "roberts-2019",
    "title": "Effects of training and competition on the sleep of elite athletes: a systematic review and meta-analysis",
    "authors": [
      "Roberts SSH",
      "Teo WP",
      "Warmington SA"
    ],
    "year": 2019,
    "type": "meta-analysis",
    "doi": "10.1136/bjsports-2018-099322",
    "pmid": "30217831",
    "journal": "British Journal of Sports Medicine",
    "population": "Elit sporcular; 54 gözlemsel çalışma, uykunun nesnel ölçüldüğü (toplam uyku süresi ve/veya uyku verimi)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Elit sporcularda uykuyu nesnel ölçen gözlemsel çalışmaları derleyip yarışma ve antrenmanın uykuya etkisini meta-analizle hesaplıyor.\n- Yarışma gecesi, önceki gecelere göre toplam uyku süresi kısalıyor; çalışmaların çoğunda sporcular o gece uyku süresi önerisine ulaşamamış.\n- Akşam başlayan yarışmalarda (18:00 ve sonrası) kayıp, gündüz yarışmalarına göre çok daha büyük; uyku verimi de yalnız akşam yarışmasından sonra düşüyor.\n- Yarışma dışında da sporcular sık sık uyku önerisinin altında kalıyor. Çok erken antrenman (07:00 öncesi), antrenman yükünde ani artış (%25'in üstü), gece geç ya da sabah çok erken yola çıkış, doğuya uçuş ve yüksek rakım uykuyu bozan etkenler arasında.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| ~80 dk daha kısa toplam uyku | dakika | Akşam yarışması (başlangıç ≥ 18:00) gecesi, önceki geceye göre; grup ortalaması |\n| ~20 dk daha kısa toplam uyku | dakika | Gündüz yarışması gecesi, önceki geceye göre |\n| ~60 dk daha kısa toplam uyku | dakika | Tüm yarışma geceleri birlikte, önceki gecelere göre |\n| %3-4 daha düşük uyku verimi | yüzde puan | Yalnız akşam yarışması gecesi; gündüz yarışmasında değişmiyor |\n\nBu sayılar \"maç gecesi uykunun kısalması beklenen bir şey\" açıklamasında bağlam olarak kullanılır; kullanıcının kendi maç gecesi uykusu yine kendi baseline'ıyla kıyaslanır, 80 dk bir eşik değildir.\n\n## Sınırlılıklar\n\n- Farklı sporlardan elit sporcular; basketbola özgü değil, kadın-erkek ayrımı özetten okunamıyor.\n- Çalışmalar gözlemsel; yarışma gecesindeki kaybın nedeni (geç bitiş, uyarılmışlık, seyahat, kafein) ayrıştırılmıyor.\n- Ölçüm aktigrafi ve benzeri cihazlarla; cihazlar arası fark var.\n- Yalnız özet okundu (BMJ tam metni otomatik isteğe kapalı, Europe PMC'de tam metin yok)."
  },
  {
    "id": "roberts-2020",
    "title": "Sex Differences in Resistance Training: A Systematic Review and Meta-Analysis",
    "authors": [
      "Roberts BM",
      "Nuckols G",
      "Krieger JW"
    ],
    "year": 2020,
    "type": "meta-analysis",
    "doi": "10.1519/JSC.0000000000003521",
    "pmid": "32218059",
    "journal": "Journal of Strength and Conditioning Research",
    "population": "Genç ve orta yaşlı kadın ve erkekler, aynı programı izleyen; kas büyümesi 10, üst vücut kuvveti 17, alt vücut kuvveti 23 çalışma",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Aynı kuvvet programında kas büyümesi kadın ve erkekte benzer; fark anlamlı değil.\n- Alt vücutta göreli kuvvet artışı benzer; üst vücutta kadınlar lehine anlamlı bir fark var. Yazarlar bunun nedenini (sinirsel, kassal, öğrenme ya da kısa çalışma süresi) bilmiyor.\n- Kuvvet antrenmanına yanıt cinsiyetler arasında büyük ölçüde benzer.\n\n## Uygulamada kullanılan sayılar\n\nSayı kullanılmaz. Haftalık kuvvet günü kadın ve erkekte aynı tutulur; cinsiyete göre ayrı eşik yok.\n\n## Sınırlılıklar\n\n- Tam metin ücretli ve okunamadı; bulgular PubMed özetinden. Toplam katılımcı sayısı, antrenman geçmişi ve çalışma süreleri görülemedi.\n- Kuvvet sonuçlarında çalışmalar arası farklılık yüksek."
  },
  {
    "id": "roete-2021",
    "title": "A Systematic Review on Markers of Functional Overreaching in Endurance Athletes",
    "authors": [
      "Roete AJ",
      "Elferink-Gemser MT",
      "Otter RTA",
      "Stoter IK",
      "Lamberts RP"
    ],
    "year": 2021,
    "type": "systematic-review",
    "doi": "10.1123/ijspp.2021-0024",
    "pmid": "34108275",
    "journal": "International Journal of Sports Physiology and Performance",
    "population": "Antrenmanlı-profesyonel dayanıklılık sporcuları; 380 makaleden 12 çalışma",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- İşlevsel aşırı yüklenmeyi gösterebilen ölçümler: güç çıktısı, egzersiz sırasındaki (maksimal ve submaksimal) nabız ve nabız toparlanması, algılanan zorluk ve bazı anketler.\n- Maksimal oksijen tüketimi ve HRV parametreleri bu durumu yansıtmadı. Dinlenik nabız geçerli göstergeler arasında yer almıyor.\n- Ruh hali anketi (POMS) aşırı yüklenmeyi akut yorgunluktan ayıramadı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Dinlenik ölçümler tek başına aşırı yüklenmeyi göstermez | ilke | Günün durumu bir izleme özeti; nabız tek başına durumu değiştirmez (karar 0041) |\n\n## Sınırlılıklar\n\n- Dayanıklılık sporcuları, küçük çalışma sayısı; takım sporu yok. Egzersiz içi ölçümler HoopLab'de standart bir testle alınmıyor.\n- Yalnız özet okundu."
  },
  {
    "id": "saw-2016",
    "title": "Monitoring the athlete training response: subjective self-reported measures trump commonly used objective measures: a systematic review",
    "authors": [
      "Saw AE",
      "Main LC",
      "Gastin PB"
    ],
    "year": 2016,
    "type": "systematic-review",
    "doi": "10.1136/bjsports-2015-094758",
    "pmid": "26423706",
    "journal": "British Journal of Sports Medicine",
    "population": "56 özgün çalışma; çeşitli sporlardan sporcular",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Öznel (sporcunun kendi bildirdiği) ve nesnel (kan, nabız vb.) iyi oluş ölçümleri genellikle birbiriyle örtüşmüyor.\n- Öznel ölçümler akut ve kronik antrenman yükündeki değişime nesnel ölçümlerden daha duyarlı ve tutarlı tepki verdi: yük artınca iyi oluş bozuldu, yük azalınca düzeldi.\n- Öznel ölçümler tek başına ya da karma bir izleme sisteminin parçası olarak kullanılabilir.\n- Tam metindeki uygulama notu: puanların anlamlı okunması için sporcunun kendi tekrarlı ölçümlerinden bir başlangıç düzeyi (baseline) gerekir. Sporcu programları çoğunlukla yerleşik ölçeklerden seçilmiş birkaç maddelik kısa, kendi ölçeklerini kullanır; az madde, ölçümün sürdürülebilirliği için önemlidir.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Kişisel baseline'a göre okuma | ilke | Check-in puanları popülasyon eşiğiyle değil, sporcunun kendi geçmişiyle kıyaslanır (Faz 2, `packages/engine`). |\n\n## Sınırlılıklar\n\n- Derlemedeki çalışmalar farklı ölçekler ve sporlar kullanıyor; tek bir ölçek önermiyor.\n- 2014'e kadarki literatür.\n- Açık erişimli tam metin okundu (PMC4789708)."
  },
  {
    "id": "sawka-2007",
    "title": "American College of Sports Medicine position stand. Exercise and fluid replacement",
    "authors": [
      "Sawka MN",
      "Burke LM",
      "Eichner ER",
      "Maughan RJ",
      "Montain SJ",
      "Stachenfeld NS"
    ],
    "year": 2007,
    "type": "position-stand",
    "doi": "10.1249/mss.0b013e31802ca597",
    "pmid": "17277604",
    "journal": "Medicine and Science in Sports and Exercise",
    "population": "Fiziksel aktivite yapan bireyler ve sporcular (ACSM tutum bildirgesi)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Egzersiz sırasında içmenin amacı, su kaybına bağlı vücut ağırlığı kaybının %2'yi geçmesini ve elektrolit dengesinin aşırı bozulmasını önlemek; bu düzeyin üstünde performans bozulabilir.\n- Ter oranı ve terdeki elektrolit kişiden kişiye çok değiştiği için kişiye göre bir sıvı planı öneriliyor.\n- Kişisel ter oranı egzersiz öncesi ve sonrası tartıyla tahmin edilebilir.\n- Egzersizden sonra amaç sıvı ve elektrolit açığını kapatmak; ne kadar hızlı gerektiği sonraki seansa kalan süreye bağlı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| %2 | vücut ağırlığı | Ter testinde seans boyunca kayıp bunu aşarsa not |\n\n## Sınırlılıklar\n\n- 2007 tarihli; güncel NATA bildirgesi (mcdermott-2017) aynı sınırı koruyor.\n- Yalnız özet okundu."
  },
  {
    "id": "schmalenberger-2019",
    "title": "A Systematic Review and Meta-Analysis of Within-Person Changes in Cardiac Vagal Activity across the Menstrual Cycle: Implications for Female Health and Future Studies",
    "authors": [
      "Schmalenberger KM",
      "Eisenlohr-Moul TA",
      "Würth L",
      "Schneider E",
      "Thayer JF",
      "Ditzen B",
      "Jarczok MN"
    ],
    "year": 2019,
    "type": "meta-analysis",
    "doi": "10.3390/jcm8111946",
    "pmid": "31726666",
    "journal": "Journal of Clinical Medicine",
    "population": "Doğal döngülü, menopoz öncesi kadınlar; 37 gözlem çalışması, n=1004 (ince evre kıyasları 21 çalışmadan); sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Aynı kişide tekrarlanan ölçümlerde, vagal kalp aktivitesi (parasempatik HRV) foliküler evreden luteal evreye düşüyor (küçük-orta etki).\n- Düşüş en çok adet öncesi evrede belirgin: adet evresine ve orta-geç foliküler evreye göre büyük etki, ama güven aralıkları geniş ve az çalışmaya dayanıyor.\n- Döngü evresini belirlemek için iki sayım yöntemi var: adetin ilk gününden ileri sayım (yalnız adet ve foliküler evre için güvenilir) ve bir sonraki adetten geri sayım (yumurtlama, luteal ve adet öncesi evreler için gerekli). Luteal evre görece sabit, ~14 gün sayılıyor.\n- Yazarlar HRV kullanan çalışmaların döngü evresini hesaba katmasını öneriyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| d = −0,39 (%95 GA −0,67 / −0,11) | etki büyüklüğü | Foliküler → luteal vagal HRV düşüşü (37 çalışma); döngü notunun dayanağı (`dongu-notu`) |\n| d = −1,17 ve −1,32 | etki büyüklüğü | Adet → adet öncesi ve orta-geç foliküler → adet öncesi (5 ve 8 çalışma); not yalnız adet öncesi evrede (`dongu-notu`) |\n| Gün 1-7 | döngü günü | Adet evresi, ileri sayım (Tablo 2; `dongu-evre`) |\n| Gün −11 / −8 | bir sonraki adete göre | Erken-orta luteal, geri sayım (Tablo 2; `dongu-evre`) |\n| Gün −7 / −1 | bir sonraki adete göre | Adet öncesi evre, geri sayım (Tablo 2; `dongu-evre`) |\n| Gün −15 / −12 | bir sonraki adete göre | Yumurtlama evresi, geri sayım (Tablo 2); HoopLab'in kaba evresinde foliküler içinde sayılır (`dongu-evre`) |\n\n## Sınırlılıklar\n\n- Sporcu değil; ölçümler çoğunlukla laboratuvarda, kısa kayıtlarla. Giyilebilir cihazın gece HRV'sine aktarım varsayımdır (dejager-2026 giyilebilir çalışmalarını derler).\n- Adet öncesi kıyasları az çalışmaya dayanıyor, güven aralıkları geniş.\n- Evre tanımları hormon ölçümüyle değil, takvim sayımıyla; HoopLab da takvim sayımı yapar ve evreyi \"tahmin\" olarak gösterir.\n- Sayılar tam metinden okundu (açık: PMC6912442, özet ve Tablo 2)."
  },
  {
    "id": "schwellnus-2016",
    "title": "How much is too much? (Part 2) International Olympic Committee consensus statement on load in sport and risk of illness",
    "authors": [
      "Schwellnus M",
      "Soligard T",
      "Alonso JM",
      "Bahr R",
      "Clarsen B",
      "Dijkstra HP"
    ],
    "year": 2016,
    "type": "consensus",
    "doi": "10.1136/bjsports-2016-096572",
    "pmid": "27535991",
    "journal": "British Journal of Sports Medicine",
    "population": "Her branştan sporcular (yük ve hastalık riski üzerine uzlaşı)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Hastalıktan önce özgül olmayan belirtilerin görüldüğü bir dönem olabiliyor; bu erken işaretler hastalığın da, aşırı yüklenmenin de belirtisi olabilir.\n- Sporcuların hastalığın belirti öncesi işaretleri için duyarlı araçlarla izlenmesini, izlemenin özellikle yük değişimi, seyahat ve yarışma dönemlerinde sürmesini öneriyor.\n- Ateş vücudun ısı düzenlemesini bozar; üst solunum yolu hastalığından sonra performans birkaç gün düşük kalabilir.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Gece işaretlerinin \"hastalık başlangıcında da, ağır yükte de görülebilir\" diye tek bir nedene bağlanmadan sunulmasının dayanağı.\n\n## Sınırlılıklar\n\n- Başlamış bir hastalığın yönetimi değil, yük ve hastalık riski üzerine. Giyilebilir cihazlardan ve dinlenik nabızdan söz etmiyor."
  },
  {
    "id": "schwellnus-2022a",
    "title": "International Olympic Committee (IOC) consensus statement on acute respiratory illness in athletes part 1: acute respiratory infections",
    "authors": [
      "Schwellnus M",
      "Adami PE",
      "Bougault V",
      "Budgett R",
      "Clemm HH",
      "Derman W"
    ],
    "year": 2022,
    "type": "consensus",
    "doi": "10.1136/bjsports-2022-105759",
    "pmid": "35863871",
    "journal": "British Journal of Sports Medicine",
    "population": "Her branştan sporcular; akut solunum yolu enfeksiyonu (uzlaşı bildirgesi, hekimler için)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Akut solunum yolu enfeksiyonunda antrenman kararı ağırlığa göre verilir: hafif ve orta durumda günlük aktivite genellikle sürer, sporcu antrenmandan önce belirti listesiyle kendini yoklar; ağır (sistemik belirtili) durumda belirtiler geçene kadar dinlenme ve hekim değerlendirmesi önerilir.\n- Sistemik belirtiler arasında doğrulanmış ateş (çekirdek sıcaklığı 38 °C üstü), istirahatte hızlı nabız, yaygın kas / eklem ağrısı, baş ağrısı ve aşırı halsizlik sayılır. Sporcunun kendi listesinde istirahatte çarpıntı ya da baş dönmesi ve \"egzersiz yapacak kadar iyi hissetmemek\" de var.\n- Eski \"boyun kuralı\" (belirti boynun üstündeyse antrenman) verisiz uzman görüşü olarak anılıyor; yerine aşamalı değerlendirme ve hafif bir deneme seansı öneriliyor.\n- Giyilebilir cihaz sinyallerinden (nabız, cilt sıcaklığı, SpO2) söz etmiyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan eşik alınmadı. Gece işaretleri notunun yönlendirme cümlesinin dayanağı: sistemik belirti varsa antrenmana çıkmadan hekime danışmak.\n\n## Sınırlılıklar\n\n- Kontrol listeleri ve ağırlık ölçeği uzman görüşü; yazarlar tam doğrulanmadığını belirtiyor.\n- Yayıncı PDF'i otomatik isteğe kapalıydı; yazarların kurum deposundaki el yazması okundu (son sürümden küçük ifade farkları olabilir)."
  },
  {
    "id": "seidler-2025",
    "title": "One-Year Follow-Up of Clinical and Morphological Outcomes in Elite Athletes With Early-Stage Lower Extremity Tendinopathy",
    "authors": [
      "Seidler M",
      "Svensson RB",
      "Meulengracht C",
      "Christensen KØ",
      "Brushøj C",
      "Kracht M",
      "Hjortshoej MH",
      "Magnusson SP",
      "Bahr R",
      "Kjær M",
      "Couppé C"
    ],
    "year": 2025,
    "type": "cohort",
    "doi": "10.1002/ejsc.12303",
    "pmid": "40261829",
    "journal": "European journal of sport science",
    "population": "Erken evre Aşil veya patellar tendinopatili elit sporcular, n=62, 24 ± 5 yaş",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Erken evre tendinopatili elit sporcular bir yıl izlendi; tek müdahale ağrıya göre etkinlik ayarıydı.\n- Tam metne göre sporculara ağrı izleme modeli verildi: 0-10 ölçekte antrenman sırası ve sonrası ağrı 5'e kadar çıkabilir, ama ertesi sabah azalmış olmalı.\n- Bir yılda işlev ve ağrı puanları belirgin düzeldi.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Antrenman sırası / sonrası ağrı sınırı | NRS 5 | 0-10 sayısal ölçek |\n| Ertesi sabah | azalmış olmalı |  |\n\n## Sınırlılıklar\n\n- Kontrol grubu yok; tendinopatisi olan sporcular. HoopLab yalnız sabah ağrısını kaydettiği için model sabah değerine uyarlanır. Tam metin (açık erişim) okundu."
  },
  {
    "id": "serner-2019",
    "title": "Mechanisms of acute adductor longus injuries in male football players: a systematic visual video analysis",
    "authors": [
      "Serner A",
      "Mosler AB",
      "Tol JL",
      "Bahr R",
      "Weir A"
    ],
    "year": 2019,
    "type": "cross-sectional",
    "doi": "10.1136/bjsports-2018-099246",
    "pmid": "30006458",
    "journal": "British journal of sports medicine",
    "population": "Profesyonel erkek futbolcular, n=17 akut adduktor longus yaralanması (video analizi)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Akut adduktor longus yaralanmalarının çoğu temassız ve oyundaki ani bir değişikliğe hızlı tepki sırasında oldu.\n- Yaralanma anındaki hareketler: yön değiştirme (yüzde 35), şut (yüzde 29), uzanma (yüzde 24), sıçrama (yüzde 12).\n\n## Uygulamada kullanılan sayılar\n\nSayı alınmadı; yalnız nitel bulgu (eşleme veya gerekçe) için kullanılır.\n\n## Sınırlılıklar\n\n- Futbol, küçük örneklem; basketbola aktarım varsayım."
  },
  {
    "id": "shcherbina-2017",
    "title": "Accuracy in Wrist-Worn, Sensor-Based Measurements of Heart Rate and Energy Expenditure in a Diverse Cohort",
    "authors": [
      "Shcherbina A",
      "Mattsson CM",
      "Waggott D",
      "Salisbury H",
      "Christle JW",
      "Hastie T",
      "Wheeler MT",
      "Ashley EA"
    ],
    "year": 2017,
    "type": "cross-sectional",
    "doi": "10.3390/jpm7020003",
    "pmid": "28538708",
    "journal": "Journal of Personalized Medicine",
    "population": "Gönüllü yetişkinler, n=60 (29 erkek, 31 kadın); 7 bileklik (aralarında Fitbit Surge); referans dolaylı kalorimetri; oturma, yürüme, koşu, bisiklet",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Bilekliklerin nabız ölçümü çoğu etkinlikte kabul edilebilir doğrulukta, enerji harcaması tahmini ise belirgin biçimde daha hatalı.\n- Hiçbir cihaz enerji harcamasında %20'nin altında hataya inmemiş. Görevler genelinde medyan hata en düşük Fitbit Surge'de (%27,4), en yüksek %92,6.\n- Hata kişinin özelliklerine göre değişmiş (cinsiyet, beden kitle indeksi, ten rengi).\n- Yazarlar enerji harcaması değerlerinin dikkatle kullanılmasını öneriyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 27,4 | % | Fitbit Surge'ün görevler genelindeki medyan hatası; tipik hata aralığının üst ucuna yakın (`enerji-harcamasi-tahmin`) |\n\n## Sınırlılıklar\n\n- Yalnız sürekli tempolu etkinlikler; aralıklı egzersiz yok. Eski modeller.\n- Tam metin okundu (Europe PMC, PMC5491979)."
  },
  {
    "id": "silbernagel-2007",
    "title": "Continued sports activity, using a pain-monitoring model, during rehabilitation in patients with Achilles tendinopathy: a randomized controlled study",
    "authors": [
      "Silbernagel KG",
      "Thomeé R",
      "Eriksson BI",
      "Karlsson J"
    ],
    "year": 2007,
    "type": "rct",
    "doi": "10.1177/0363546506298279",
    "pmid": "17307888",
    "journal": "The American journal of sports medicine",
    "population": "Aşil tendinopatili hastalar, n=38",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Aşil tendinopatisinde koşu ve sıçramaya ağrı izleme modeliyle devam eden grup ile 6 hafta aktif dinlenen grup karşılaştırıldı.\n- İki grup da 12 ayda belirgin düzeldi; devam eden grupta olumsuz etki görülmedi.\n- Aşil tendinopatisi koşu ve sıçrama içeren sporlarda sık görülen bir aşırı kullanım yaralanması.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Ağrı izleme modeli | NRS ≤ 5 | etkinlik sırası ve sonrası; ertesi sabah azalmış olmalı (ayrıntı seidler-2025 tam metninden) |\n\n## Sınırlılıklar\n\n- Hasta grubu, sağlıklı sporcu değil; yalnız özet okundu. Modelin sayısal ayrıntısı açık erişimli seidler-2025 tam metninden doğrulandı."
  },
  {
    "id": "sims-2023",
    "title": "International society of sports nutrition position stand: nutritional concerns of the female athlete",
    "authors": [
      "Sims ST",
      "Kerksick CM",
      "Smith-Ryan AE",
      "Janse de Jonge XAK",
      "Hirsch KR",
      "Arent SM",
      "Hewlings SJ",
      "Kleiner SM",
      "Bustillo E",
      "Tartar JL",
      "Starratt VG",
      "Kreider RB",
      "Greenwalt C",
      "Rentería LI",
      "Ormsbee MJ",
      "VanDusseldorp TA",
      "Campbell BI",
      "Kalman DS",
      "Antonio J"
    ],
    "year": 2023,
    "type": "position-stand",
    "doi": "10.1080/15502783.2023.2204066",
    "pmid": "37221858",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "Kadın sporcular (üreme çağı, menopoz çevresi ve sonrası); ISSN uzman paneli",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kadın sporcuların hormon profili kişiye göre değişken ve öngörülmesi zor; üreme çağındaki sporcunun hormon durumunu (doğal döngü ya da hormonal korunma) antrenman ve toparlanmayla birlikte izleyerek kendi desenini bulması öneriliyor.\n- Öncelik her dönemde yeterli enerji alımı.\n- Luteal evrede ve haptaki etken haftalarda karbonhidrat ve protein ihtiyacının biraz daha yüksek olabileceğini, kanıtın sınırlı olduğunu belirtiyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Döngünün kişisel olarak izlenip işaretlerin yanına not düşülmesinin dayanağı (`dongu-notu`). Evreye göre beslenme hedefi değiştirilmez (kanıt sınırlı; ayrı iş).\n\n## Sınırlılıklar\n\n- Position stand; evreye özgü beslenme önerilerinin dayandığı çalışmalar az ve küçük.\n- Özetten okundu (tam metin açık: PMC10210857)."
  },
  {
    "id": "smarr-2020",
    "title": "Feasibility of continuous fever monitoring using wearable devices",
    "authors": [
      "Smarr BL",
      "Aschbacher K",
      "Fisher SM",
      "Chowdhary A",
      "Dilchert S",
      "Puldon K"
    ],
    "year": 2020,
    "type": "cohort",
    "doi": "10.1038/s41598-020-78355-6",
    "pmid": "33318528",
    "journal": "Scientific Reports",
    "population": "COVID-19 geçirdiğini bildiren 50 yüzük (Oura) kullanıcısı (%66 erkek, ortalama yaş 44); parmaktan sürekli cilt sıcaklığı",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Cilt sıcaklığının düzeyi kişiden kişiye çok farklı; bu yüzden 38 °C gibi sabit bir sınır uygun değil, kişinin kendi tabanından sapmaya bakmak gerekiyor.\n- Belirti penceresinde ortalama sapma yaklaşık +0,6 °C, ama yayılım geniş (yaklaşık ±1 °C).\n- \"Ateşe benzer gün\" işaretleri çoğu kişide belirtiler bildirilmeden önce görüldü; ateş bildirmeyen bazı kişilerde de çıktı. Yazarlar nabız, HRV ve solunumla birlikte okunmasını öneriyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan eşik alınmadı. Cilt sıcaklığının sabit sınırla değil kişisel tabana göre okunmasının ve notun tek başına bir şey kanıtlamadığının dayanağı.\n\n## Sınırlılıklar\n\n- Küçük örneklem, kendi bildirimi (doğrulanmış tanı yok), kalibre edilmemiş sensör. Çalışmayı cihaz üreticisi destekledi; yazarlardan biri çalışanı.\n- Ölçüm yeri parmak (Fitbit bilek)."
  },
  {
    "id": "soligard-2016",
    "title": "How much is too much? (Part 1) International Olympic Committee consensus statement on load in sport and risk of injury",
    "authors": [
      "Soligard T",
      "Schwellnus M",
      "Alonso JM",
      "Bahr R",
      "Clarsen B",
      "Dijkstra HP",
      "Gabbett T",
      "Gleeson M",
      "Hägglund M",
      "Hutchinson MR",
      "Janse van Rensburg C",
      "Khan KM",
      "Meeusen R",
      "Orchard JW",
      "Pluim BM",
      "Raftery M",
      "Budgett R",
      "Engebretsen L"
    ],
    "year": 2016,
    "type": "consensus",
    "doi": "10.1136/bjsports-2016-096581",
    "pmid": "27535989",
    "journal": "British Journal of Sports Medicine",
    "population": "Elit sporcular (uzman grubu derlemesi, çeşitli sporlar)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Uluslararası Olimpiyat Komitesi'nin topladığı uzman grubu, yük ile sakatlık arasındaki kanıtı derledi. Yükü geniş tanımlıyor: antrenman ve maç yükündeki ani değişimler, sıkışık maç takvimi, psikolojik yük ve seyahat.\n- Kötü yük yönetimini sakatlık için önemli bir risk etkeni olarak görüyor; sporcu, antrenör ve destek ekibi için yük yönetimi ilkeleri veriyor.\n- Yükün, sporcunun iyi oluşu ve sakatlık kayıtlarıyla birlikte izlenmesini öneriyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Yükü izlemenin ve ani yük artışlarını görünür kılmanın en üst düzeydeki gerekçesi.\n\n## Sınırlılıklar\n\n- 2016 tarihli; akut / kronik oranına yönelik sonraki eleştirilerden (lolli-2017, impellizzeri-2020, impellizzeri-2021) önce yazıldı.\n- Yalnız özet okundu. 2017'de yayımlanmış bir düzeltmesi var (10.1136/bjsports-2016-097153); geri çekme değil."
  },
  {
    "id": "sprague-2018",
    "title": "Modifiable risk factors for patellar tendinopathy in athletes: a systematic review and meta-analysis",
    "authors": [
      "Sprague AL",
      "Smith AH",
      "Knox P",
      "Pohlig RT",
      "Grävare Silbernagel K"
    ],
    "year": 2018,
    "type": "meta-analysis",
    "doi": "10.1136/bjsports-2017-099000",
    "pmid": "30054341",
    "journal": "British journal of sports medicine",
    "population": "Patellar tendinopatili ve tendinopatisiz sporcular; 31 çalışma (6 ileriye dönük)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Patellar tendinopati için değiştirilebilir risk etkenlerini derliyor.\n- Hiçbir etken için güçlü kanıt bulunamadı; ayak bileği hareket açıklığı gibi etkenler için kanıt sınırlı ya da çelişkili.\n\n## Uygulamada kullanılan sayılar\n\nSayı alınmadı; yalnız nitel bulgu (eşleme veya gerekçe) için kullanılır.\n\n## Sınırlılıklar\n\n- Çalışmaların çoğu kesitsel; neden-sonuç kurulamıyor."
  },
  {
    "id": "szymocha-2026",
    "title": "Effects of dietary nitrate supplementation in team sport athletes: a systematic review and meta-analysis",
    "authors": [
      "Szymocha M",
      "Nowaczyk PM",
      "Adamczewski J",
      "Durkalec-Michalski K"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.1080/15502783.2026.2751378",
    "pmid": "43059093",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "Takım sporcuları; 24 randomize plasebo kontrollü çalışma, toplam 365 sporcu (277 erkek, 88 kadın)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Nitrat (çoğunlukla pancar suyu) takım sporcularında performansı küçük ama istatistiksel olarak anlamlı biçimde artırıyor; en tutarlı etki takım sporuna özgü performans testlerinde (kanıt kesinliği orta).\n- Etki, birkaç gün süren ve son dozu egzersizden 2-3 saat önce alınan kullanımda görülüyor; tek doz kullanımda net etki yok. İkisi arasındaki fark sağlam değil (kesinlik çok düşük) ve uzun vadeli uyum kanıtı sayılmamalı.\n- Tekrarlı yüksek şiddetli eforlar ve yorgunluğa duyarlı sinir-kas ölçümleri için yalnız ön işaret var (kesinlik çok düşük); tek sprint, kalp-solunum yanıtları ve çoğu kan belirtecinde tutarlı yarar yok.\n- Doz-yanıt ilişkisi bulunamadı; yazarlar belirli bir doz önerisi için kanıtın yetmediğini söylüyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Koçun nitrat sorularında dayanağı: takım sporunda küçük ve bağlama bağlı bir yarar; doz ve zamanlama önerisi verilmez.\n\n## Sınırlılıklar\n\n- Etkiler küçük; sahadaki maç sonucuna yansıması ölçülmedi.\n- Basketbola özgü alt analiz yok; takım sporlarının karışımı.\n- Cinsiyet ve antrenman düzeyinin etkisi belirsiz.\n- Yalnız özet okundu (PubMed özeti; açık erişim PMC13794745)."
  },
  {
    "id": "task-force-1996",
    "title": "Heart rate variability: standards of measurement, physiological interpretation and clinical use. Task Force of the European Society of Cardiology and the North American Society of Pacing and Electrophysiology",
    "authors": [
      "Task Force of the ESC and NASPE"
    ],
    "year": 1996,
    "type": "consensus",
    "doi": "10.1161/01.CIR.93.5.1043",
    "pmid": "8598068",
    "journal": "Circulation",
    "population": "Ölçüm standardı (iki kardiyoloji derneğinin ortak bildirgesi); belirli bir örneklem yok",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- HRV ölçülerinin tanımlarını ve ölçüm koşullarını standartlaştıran temel bildirge.\n- SDNN (normal atımlar arası sürelerin standart sapması) toplam değişkenliği yansıtır ve kaydın süresi uzadıkça büyür; bu yüzden farklı sürelerde alınmış SDNN değerleri birbiriyle kıyaslanmamalıdır.\n- RMSSD (ardışık farkların karekök ortalaması) kısa süreli, ağırlıkla vagal değişkenliği yansıtır; SDNN ile aynı ölçü değildir ve birinin bandı ötekine taşınamaz.\n- PubMed kaydında özet yok; bu maddeler bildirgenin herkesçe bilinen tanımlarıdır, sayısal eşik buradan alınmadı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| SDNN ile RMSSD ayrı ölçü | ilke | Apple yolunda HRV ayrı sütunda tutulur, Fitbit'in RMSSD bandıyla karıştırılmaz (`hrv-olcu-apple`, karar 0061) |\n\n## Sınırlılıklar\n\n- 1996 tarihli; giyilebilir cihazlar ve gece boyu fırsatçı ölçüm o dönemde yoktu.\n- Yalnız künye ve tanımlar kullanıldı; tam metin telifli, okunmadı."
  },
  {
    "id": "thomas-2016",
    "title": "American College of Sports Medicine Joint Position Statement. Nutrition and Athletic Performance",
    "authors": [
      "Thomas DT",
      "Erdman KA",
      "Burke LM"
    ],
    "year": 2016,
    "type": "position-stand",
    "doi": "10.1249/MSS.0000000000000852",
    "pmid": "26891166",
    "journal": "Medicine and Science in Sports and Exercise",
    "population": "Sporcular (ACSM, Academy of Nutrition and Dietetics ve Dietitians of Canada ortak bildirgesi)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Performans ve toparlanma iyi seçilmiş beslenme stratejileriyle desteklenir; besin, sıvı ve takviyenin türü, miktarı ve zamanlaması antrenman ve yarışma koşuluna göre ayarlanır.\n- Sporcunun kişisel bir beslenme planı için spor diyetisyenine yönlendirilmesi öneriliyor.\n- Basketbol derlemesi (davis-2022) bu bildirgeye dayanarak sporcular için 1,2-2,0 g/kg/gün protein aktarıyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı (tam metne erişilemedi). Hedeflerin sporcuya özgü olmasının ve kişisel plan için spor diyetisyenine yönlendirmenin dayanağı.\n\n## Sınırlılıklar\n\n- Tam metin ücretli; yalnız özet ve davis-2022'deki aktarımı okundu. Bildirgenin karbonhidrat aralıkları bu yüzden doğrudan bu kaynaktan alınmadı (davis-2022, kerksick-2018).\n- 2017'de bir düzeltme yayımlandı (Med Sci Sports Exerc 2017;49(1):222)."
  },
  {
    "id": "thorpe-2015",
    "title": "Monitoring Fatigue During the In-Season Competitive Phase in Elite Soccer Players",
    "authors": [
      "Thorpe RT",
      "Strudwick AJ",
      "Buchheit M",
      "Atkinson G",
      "Drust B",
      "Gregson W"
    ],
    "year": 2015,
    "type": "cohort",
    "doi": "10.1123/ijspp.2015-0004",
    "pmid": "25710257",
    "journal": "International Journal of Sports Physiology and Performance",
    "population": "Elit futbolcular, sezon içi 17 günlük yarışma dönemi",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Günlük yüksek şiddetli koşu mesafesindeki dalgalanma ile sabah ölçülen yorgunluk göstergeleri karşılaştırıldı.\n- Sabah yorgunluk puanındaki günlük dalgalanma yükle güçlü ilişkiliydi; HRV ve sıçrama yüksekliğiyle ilişki küçüktü. Kas ağrısı ve uyku kalitesi puanları yükle anlamlı ilişki göstermedi.\n- Yorgunluk puanı ve HRV basit, girişimsiz günlük göstergeler olarak öneriliyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Check-in notunun toplamla birlikte en çok düşen maddeyi göstermesinin dayanağı: maddeler yüke aynı duyarlılıkta değil.\n\n## Sınırlılıklar\n\n- Futbol, küçük örneklem, kısa (17 gün) dönem; basketbola aktarım varsayım.\n- Dış yük GPS mesafesiyle ölçüldü, seans RPE'siyle değil.\n- Yalnız özet okundu."
  },
  {
    "id": "todri-2025",
    "title": "Assessment properties of the Visual Analogue scale, Numeric Rating Scale, Face Pain Scale, and Pain Intensity Subscale of the Brief Pain Inventory in Albanian population with low back pain",
    "authors": [
      "Todri J",
      "Gjini A",
      "Lena O",
      "Nimmaanrat S",
      "Thepsuwan J",
      "Tipchatyotin S"
    ],
    "year": 2025,
    "type": "cross-sectional",
    "doi": "10.1080/07853890.2025.2601406",
    "pmid": "41388783",
    "journal": "Annals of Medicine",
    "population": "Bel ağrılı yetişkinler (Arnavutluk), klinik örneklem",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Bel ağrılı hastalarda görsel analog ölçek, sayısal derecelendirme ölçeği (NRS), yüz ifadeli ağrı ölçeği ve Kısa Ağrı Envanteri'nin şiddet alt ölçeği karşılaştırıldı. Dördü de geçerli bulundu ve aynı tek boyutu ölçtü.\n- Yöntem bölümü NRS'yi 11 basamaklı (NRS-11) bir ölçek olarak tanımlıyor: 0 \"ağrı yok\", 10 \"hayal edilebilecek en kötü ağrı\".\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0-10 (11 basamak) | NRS puanı | Ağrı haritasında bölge başına ağrı / sertlik; 0 = yok, 10 = en kötü |\n\n## Sınırlılıklar\n\n- Klinik bel ağrısı popülasyonu; sporcudaki egzersiz sonrası kas ağrısına aktarım dolaylı. Bu yüzden puan yalnız kişinin kendi geçmişiyle kıyaslanır, popülasyon eşiği kullanılmaz.\n- Açık erişimli tam metin okundu (PMC12704113)."
  },
  {
    "id": "vanrenterghem-2017",
    "title": "Training Load Monitoring in Team Sports: A Novel Framework Separating Physiological and Biomechanical Load-Adaptation Pathways",
    "authors": [
      "Vanrenterghem J",
      "Nedergaard NJ",
      "Robinson MA",
      "Drust B"
    ],
    "year": 2017,
    "type": "expert-opinion",
    "doi": "10.1007/s40279-017-0714-2",
    "pmid": "28283992",
    "journal": "Sports medicine (Auckland, N.Z.)",
    "population": "Kuramsal çerçeve; koşu temelli takım sporları",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Antrenman yükünü iki ayrı yol olarak ele almayı öneriyor: fizyolojik yük (kalp-dolaşım, metabolizma) ve biyomekanik yük (kas, tendon, kemik gibi dokulara binen mekanik gerilim).\n- İki yolun uyum süreleri ve uyum biçimleri farklıdır; fizyolojik bir ölçüyle (ör. nabız, RPE) dokuya binen mekanik yükü tahmin etmek yanıltıcı olabilir.\n- Bu ayrımın yük izleme verilerinin yorumunu ve yeni araştırmaların tasarımını netleştireceğini savunuyor.\n\n## Uygulamada kullanılan sayılar\n\nSayı alınmadı; yalnız nitel bulgu (eşleme veya gerekçe) için kullanılır.\n\n## Sınırlılıklar\n\n- Kuramsal öneri; ampirik doğrulama sunmuyor."
  },
  {
    "id": "vesterinen-2016",
    "title": "Individual Endurance Training Prescription with Heart Rate Variability",
    "authors": [
      "Vesterinen V",
      "Nummela A",
      "Heikura I",
      "Laine T",
      "Hynynen E",
      "Botella J",
      "Häkkinen K"
    ],
    "year": 2016,
    "type": "rct",
    "doi": "10.1249/MSS.0000000000000910",
    "pmid": "26909534",
    "journal": "Medicine & Science in Sports & Exercise",
    "population": "Rekreasyonel dayanıklılık koşucuları, n=40 (HRV grubu ve klasik program grubu)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- 4 haftalık hazırlık döneminden sonra 8 haftalık yoğun dönemde, HRV grubunda orta ve yüksek yoğunluklu seans yalnız sabah HRV'si kişisel en küçük anlamlı değişim bandı içindeyken yapıldı; bant dışındaysa düşük yoğunluk yapıldı.\n- HRV grubu daha az yoğun seansla 3000 m performansını geliştirdi; klasik grupta anlamlı gelişme yoktu. Maksimal oksijen tüketimi iki grupta da arttı.\n- Çıkarım: dinlenik HRV, yoğun seansların zamanlamasını kişiselleştirmek için kullanılabilir.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| Bant içinde → planlanan yoğunluk; bant dışında → düşük yoğunluk | kural | Karar kuralı. Bant yöntemi (7 günlük ort., ± 0,5 SD) Manresa-Rocamora 2021'deki tabloya göre bu çalışmada da kullanıldı |\n| Başlangıç dönemi 4 hafta | hafta | Kişisel referans |\n\n## Sınırlılıklar\n\n- Rekreasyonel koşucular; elit basketbolcu değil. Ölçüm sabah ve göğüs bandıyla; HoopLab gece bileklik ölçümü kullanıyor.\n- Yalnız özet ve derleme tablosu okundu (tam metin ücretli)."
  },
  {
    "id": "walsh-2021",
    "title": "Sleep and the athlete: narrative review and 2021 expert consensus recommendations",
    "authors": [
      "Walsh NP",
      "Halson SL",
      "Sargent C",
      "Roach GD",
      "Nédélec M",
      "Gupta L",
      "Leeder J",
      "Fullagar HH",
      "Coutts AJ",
      "Edwards BJ",
      "Pullinger SA",
      "Robertson CM",
      "Burniston JG",
      "Lastella M",
      "Le Meur Y",
      "Hausswirth C",
      "Bender AM",
      "Grandner MA",
      "Samuels CH"
    ],
    "year": 2021,
    "type": "consensus",
    "doi": "10.1136/bjsports-2020-102025",
    "pmid": "33144349",
    "journal": "British Journal of Sports Medicine",
    "population": "Elit sporcular (uzman konsensüsü ve anlatı derlemesi)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Elit sporcularda alışkanlık haline gelmiş kısa uyku (gecede 7 saatten az) ve parçalı uyku yaygın.\n- Bir ya da daha fazla uykusuz gece performansı düşürür; 1-3 gecelik kısmi uyku kısıtlamasının etkisi daha belirsiz.\n- Genel nüfusta alışkanlık olarak 7 saatten az uyumak solunum yolu enfeksiyonuna yatkınlığı artırıyor.\n- Herkese aynı süreyi (ör. 7-9 saat) önermek yerine sporcunun kendi uyku ihtiyacını gözeten kişisel bir yaklaşım öneriliyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 7 gecelik ortalama uyku < 7 saat → \"kısa\" | saat | Alışkanlık düzeyinde kısa uyku; tek gece değil ortalama okunur. Kişisel uyku ihtiyacı ileride check-in'deki uyku kalitesiyle birlikte değerlendirilir |\n\n## Sınırlılıklar\n\n- Uzman konsensüsü; 7 saat eşiği sporcuya özgü bir deneyden değil, alışkanlık tanımından ve genel nüfus verisinden geliyor.\n- Yazarlardan biri Fitbit dahil şirketlere danışmanlık yapmış.\n- Yalnız özet okundu."
  },
  {
    "id": "watson-2015",
    "title": "Recommended Amount of Sleep for a Healthy Adult: A Joint Consensus Statement of the American Academy of Sleep Medicine and Sleep Research Society",
    "authors": [
      "Watson NF",
      "Badr MS",
      "Belenky G",
      "Bliwise DL",
      "Buxton OM",
      "Buysse D",
      "Dinges DF",
      "Gangwisch J",
      "Grandner MA",
      "Kushida C",
      "Malhotra RK",
      "Martin JL",
      "Patel SR",
      "Quan SF",
      "Tasali E"
    ],
    "year": 2015,
    "type": "consensus",
    "doi": "10.5665/sleep.4716",
    "pmid": "26039963",
    "journal": "Sleep",
    "population": "Sağlıklı yetişkinler, 18-60 yaş (15 uzmanlık paneli, değiştirilmiş RAND yöntemi)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Yetişkinlerin sağlık için düzenli olarak gecede 7 saat ya da daha fazla uyuması öneriliyor.\n- Düzenli olarak 7 saatin altında uyumak kilo artışı, diyabet, yüksek tansiyon, kalp hastalığı ve depresyon gibi olumsuz sonuçlarla, ayrıca bağışıklıkta zayıflama, ağrıda artış ve performans düşüşüyle ilişkili.\n- 9 saatin üstü genç yetişkinler, uyku borcunu kapatanlar ve hastalar için uygun olabilir; diğerlerinde risk belirsiz.\n- Uyku süresinden kaygı duyan kişinin hekime danışması öneriliyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 7 | saat / gece | Yetişkinde düzenli uyku için alt sınır; fitness profilinde `uyku-kisa-fitness` |\n\n## Sınırlılıklar\n\n- Genel yetişkin nüfusu için; sporcuya özgü değil (fitness profilinde aranan da bu).\n- Kişisel uyku ihtiyacını ölçmüyor; alt sınır olarak kullanılır.\n- Sayılar PMC'deki tam metinden okundu (PMC4434546)."
  },
  {
    "id": "weiss-2017",
    "title": "The Relationship Between Training Load and Injury in Men's Professional Basketball",
    "authors": [
      "Weiss KJ",
      "Allen SV",
      "McGuigan MR",
      "Whatman CS"
    ],
    "year": 2017,
    "type": "cohort",
    "doi": "10.1123/ijspp.2016-0726",
    "pmid": "28253031",
    "journal": "International Journal of Sports Physiology and Performance",
    "population": "Profesyonel erkek basketbolcular, bir rekabet sezonu (tek takım); seans RPE iç yükü",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Akut yük bu haftanın seans RPE yükü toplamı, kronik yük önceki 4 haftanın haftalık ortalaması olarak hesaplandı; alt ekstremite aşırı kullanım sakatlıkları haftalık anketle kaydedildi.\n- Oranın 1-1,49 olduğu haftalardan sonra daha az oyuncu sakatlandı; çok düşük, düşük ve yüksek (1,5 ve üstü) oranlarda oran daha yüksekti. Ama oyuncu bazlı modelde oranlar arası farkların hepsi belirsiz çıktı.\n- Yazarlar oyuncuya özgü bir izleme yaklaşımı öneriyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan eşik alınmadı. Seans RPE ile basketbolda haftalık yük izlemenin uygulanabildiğinin örneği; eşik dayanağı olarak yeterli değil.\n\n## Sınırlılıklar\n\n- Tek takım, küçük örneklem; istatistiksel farklar belirsiz.\n- Yalnız özet okundu."
  },
  {
    "id": "wheeler-1996",
    "title": "Macronutrient and energy database for the 1995 Exchange Lists for Meal Planning: a rationale for clinical practice decisions",
    "authors": [
      "Wheeler ML",
      "Franz M",
      "Barrier P",
      "Holler H",
      "Cronmiller N",
      "Delahanty LM"
    ],
    "year": 1996,
    "type": "cross-sectional",
    "doi": "10.1016/S0002-8223(96)00299-4",
    "pmid": "8906142",
    "journal": "Journal of the American Dietetic Association",
    "population": "Yok (değişim listelerindeki besinlerin bileşim veritabanı; diyabet ve kilo kontrolü için öğün planlama)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Değişim listeleri, besinleri benzer karbonhidrat, protein ve yağ içeren gruplara ayırıp her gruba tek bir \"birim\" değeri veren eski bir öğün planlama yöntemi.\n- 1995 listelerindeki besinlerin bileşimi incelendiğinde grup ortalamaları birim değerlerine yakın çıktı, ama besinden besine sapma ve aralık büyüktü.\n- Yöntemin bilimsel temeli ve klinik etkinliği üzerine az araştırma var.\n\n## Uygulamada kullanılan sayılar\n\nSayı kullanılmıyor. \"Porsiyon birimi\" yöntemini seçmeme gerekçesi (karar 0030): grup ortalaması tutsa da tek bir besindeki hata büyük olabilir.\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| — | — | — |\n\n## Sınırlılıklar\n\n- Diyabet ve kilo kontrolü bağlamı, sporcu değil; ABD besinleri.\n- Yalnız özet okundu."
  },
  {
    "id": "williams-2015",
    "title": "Carbohydrate Nutrition and Team Sport Performance",
    "authors": [
      "Williams C",
      "Rollo I"
    ],
    "year": 2015,
    "type": "narrative-review",
    "doi": "10.1007/s40279-015-0399-3",
    "pmid": "26553494",
    "journal": "Sports Medicine",
    "population": "Takım sporu oyuncuları (derleme; çoğu çalışma futbol benzeri aralıklı koşu protokolüyle üniversite düzeyinde erkek oyuncular, birkaçı basketbola uyarlanmış protokol)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Takım sporlarında tekrarlanan kısa sprintler kas glikojenini azaltıyor; glikojen düşükken sonraki sprint ve koşu performansı düşüyor. Maçtan önce kas ve karaciğer karbonhidrat depolarını artırmak yorgunluğu geciktiriyor.\n- Maç öncesi karbonhidrat yüklemesi: futbolcularda 48 saat yüksek karbonhidratlı diyet, düşük karbonhidratlıya göre kas glikojenini yükseltti ve simüle maçta yüksek şiddetli koşuyu artırdı; teknik beceride fark görülmedi.\n- Egzersizden yaklaşık 3 saat önce sindirimi kolay, yüksek karbonhidratlı bir öğün yerleşik öneri. Yazarlara göre maç günü öğününde yüksek glisemik indeksli karbonhidrat, kısa ve yüksek şiddetli efor için düşük glisemik indeksliden daha uygun.\n- Basketbola uyarlanmış bir testte egzersizden 45 dakika önce tek seferde 75 g şeker, ilk çeyrekte kan şekerini düşürdü ve turnike atışı ile sprinti kötüleştirdi; son çeyrekte sprint farkı kalmadı. Maçtan hemen önce büyük bir şeker yüklemesi bu yüzden dikkat ister.\n- Maç ve antrenmandan hemen sonra karbonhidrat glikojeni hızla yeniliyor; ertesi gün yine oynayacak oyuncu için önemli.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| ≈ 3 | saat | Maç öncesi yüksek karbonhidratlı öğün ile egzersiz arası (yerleşik öneri, genel) |\n| 2,5 | g/kg karbonhidrat | Bir çalışmada 3 saat önce yenen yüksek glisemik indeksli öğün; kas glikojeni ≈ %11-15 arttı (çalışma dozu, öneri değil) |\n| 48 | saat | Futbolcularda maç öncesi yüksek karbonhidratlı diyet (yükleme) süresi |\n| 75 g, 45 dk önce | g şeker | Basketbol simülasyonu: ilk çeyrekte hipoglisemi ve beceri düşüşü (kaçınılacak örnek) |\n\n## Sınırlılıklar\n\n- Anlatı derlemesi (kanıt düzeyi 4); çalışmaların çoğu küçük örneklemli (6-10 kişi) ve futbol benzeri laboratuvar protokolleri. Basketbol verisi yalnız uyarlanmış simülasyon testlerinden.\n- Kesin g/kg önerisi vermiyor; 2,5 g/kg bir çalışmanın dozu. Maçtan önceki gün için sayısal bir hedef yok.\n- Gatorade Sports Science Institute (PepsiCo) destekli ek sayıda yayımlandı; ikinci yazar GSSI çalışanı, ilk yazar GSSI'den ücret aldı. Karbonhidrat ve spor içeceği konusunda çıkar çatışması olabilir.\n- Tam metin okundu (açık erişim, CC BY)."
  },
  {
    "id": "williams-2017",
    "title": "Better way to determine the acute:chronic workload ratio?",
    "authors": [
      "Williams S",
      "West S",
      "Cross MJ",
      "Stokes KA"
    ],
    "year": 2017,
    "type": "expert-opinion",
    "doi": "10.1136/bjsports-2016-096589",
    "pmid": "27650255",
    "journal": "British Journal of Sports Medicine",
    "population": "Yöntem mektubu (popülasyon yok)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Akut ve kronik yükü basit kayan ortalama yerine üstel ağırlıklı kayan ortalamayla (EWMA) hesaplamayı öneriyor: yakın günler daha ağır sayılır, yükün birikmesi ve sönmesi daha gerçekçi modellenir.\n- Günlük güncelleme: bugünkü EWMA = bugünkü yük × λ + (1 − λ) × dünkü EWMA; λ = 2 / (N + 1), N gün cinsinden zaman sabiti.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| λ = 2 / (N + 1) | - | EWMA ağırlığı |\n| N = 7 | gün | Akut yük |\n| N = 28 | gün | Kronik yük |\n\n## Sınırlılıklar\n\n- Bir mektup; ampirik karşılaştırma murray-2017'de.\n- Mektubun tam metni açık erişimde değil, okunmadı. Formül ve N değerleri bu mektuba atıf yapan açık erişimli ren-2024 (PMC11402767) tam metninden doğrulandı."
  },
  {
    "id": "williams-2025",
    "title": "2025 Update to the Female Athlete Triad Coalition Consensus Statement Part 2: Clinical Guidelines for Screening, Diagnosis, Treatment, and Return to Play for Adolescents and Adults",
    "authors": [
      "Williams NI",
      "De Souza MJ",
      "Misra M",
      "Nattiv A",
      "Joy E",
      "Barrack M",
      "Ricker EA",
      "Gorrell S",
      "Koltun KJ",
      "O'Donnell E",
      "Mallinson RJ",
      "Salamunes ACC",
      "Woodruff K",
      "Fredericson M",
      "Plessow F"
    ],
    "year": 2025,
    "type": "consensus",
    "doi": "10.1007/s40279-025-02332-0",
    "pmid": "41474492",
    "journal": "Sports Medicine",
    "population": "Ergen ve yetişkin kadın sporcular (Female Athlete Triad Coalition uzman paneli)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kadın sporcu triadının (enerji yetersizliği, adet bozukluğu, kemik sağlığı) taranması, tanısı, tedavisi ve sahaya dönüşü için güncel klinik kılavuz.\n- Adetin kesilmesi (birincil / ikincil amenore) ya da uzamış seyrek adet (oligomenore) için öykü, muayene, laboratuvar ve tanının hekim tarafından yapılmasını öneriyor; hekim deneyimli değilse endokrinoloğa yönlendirme.\n- Enerji yetersizliğine bağlı adet bozukluğu yeterli beslenmeyle geri dönebilir; ama tek bir adetin dönmesi hormonların düzeldiği anlamına gelmez.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Uzun ya da kesilmiş adette yorum yapmadan hekime yönlendirme notunun dayanağı (`dongu-duzensiz`). Teşhis ve tedavi HoopLab'in kapsamında değil (CLAUDE.md §3).\n\n## Sınırlılıklar\n\n- Klinik kılavuz; uygulama tanı koymaz, yalnız yönlendirir. Takvimdeki boşluk (kaydedilmemiş adet) uzun döngü gibi görünebilir; not bu yüzden \"kayıt eksik değilse\" diye yazılır.\n- Tam metinden okundu (açık: PMC12982345, Şekil 4 açıklaması)."
  },
  {
    "id": "xie-2026",
    "title": "Acute caffeine and carbohydrate strategies for fatigue-related sport-specific performance in team-sport athletes: a systematic review and multilevel meta-analysis",
    "authors": [
      "Xie S",
      "Wen X"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.1080/15502783.2026.2731524",
    "pmid": "42908119",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "Takım sporcuları; 23 nicel çalışma kümesi, toplam ~341 sporcu, 11 kümesi futbol (basketbol dahil diğer dallar 4 ya da daha az küme)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kafeinin bilinen fiziksel performans yararı, yorgunluk altında karar verme ve spora özgü beceriye (teknik, taktik, algı-motor görevler) taşınmıyor görünüyor: birleşik etki sıfıra yakın.\n- Egzersiz sırasında içilen karbonhidratın beceriye küçük bir yararı olabilir, ama tahmin belirsiz ve tek bir çalışma kümesine duyarlı.\n- Altı karşılaştırmanın hepsinde kanıtın kesinliği \"çok düşük\" (GRADE). Bulgular ağız çalkalama ya da jel biçimlerine genellenmemeli; iki stratejinin birlikte daha iyi olduğu da gösterilmedi.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Koçun kafein sorularında sınırlayıcı dayanağı: kafeinin şut isabeti, karar verme ya da yorgunken beceriyi artırdığı söylenmez (takım sporlarında kanıt yok).\n\n## Sınırlılıklar\n\n- Çalışmaların çoğu futbol; basketbola aktarım varsayım.\n- Kanıt kesinliği çok düşük; \"etki yok\" değil, \"etki gösterilmedi\" olarak okunur.\n- Kafeinin fiziksel performans yararı için guest-2021 ve basketbolda liu-2026.\n- Yalnız özet okundu (PubMed özeti; açık erişim PMC13715326)."
  },
  {
    "id": "zhang-2026",
    "title": "Effects of Player Characteristics and Periodization Strategies on External and Internal Loads, Wellness, and Recovery in Collegiate Male Basketball Players",
    "authors": [
      "Zhang S",
      "Li M",
      "Xing W",
      "Zheng W",
      "Zhai Z"
    ],
    "year": 2026,
    "type": "cohort",
    "doi": "10.1519/jsc.0000000000005372",
    "pmid": "41432633",
    "journal": "Journal of Strength and Conditioning Research",
    "population": "Üst düzey antrenmanlı kolej erkek basketbolcuları, n=18, aynı takım (Çin üniversite ligi)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Dış yük, iç yük (seans RPE), iyi oluş ve toparlanma sezon boyunca izlendi; en yüksek yükü maç günleri üretti.\n- İyi oluş her sabah saat 10:00'dan önce, basketbolculara uyarlanmış bir çevrim içi anketle toplandı.\n- Anketin beş maddesi var: yorgunluk, uyku kalitesi, kas ağrısı, stres ve ruh hali. Her madde 1-5 aralığında puanlanıyor; toplam iyi oluş puanı beş maddenin toplamı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 5 madde: yorgunluk, uyku kalitesi, kas ağrısı, stres, ruh hali | madde | Sabah, antrenmandan önce |\n| 1-5 | puan / madde | Çalışmada 0,5 adımla; HoopLab tam sayı kullanır ([karar 0017](../../docs/decisions/0017-sabah-check-in-olcegi.md)) |\n| 5-25 | toplam puan | Beş maddenin toplamı |\n\n## Sınırlılıklar\n\n- Kolej düzeyi, tek takım, n=18; profesyonel ligle yük ve takvim farklı.\n- Ölçeğin yönü (yüksek puanın iyi mi kötü mü olduğu) bu kayıt için tam metinden ayrıca not edilmedi. HoopLab tüm maddelerde 5 = en iyi kullanır (karar 0017).\n- Açık erişimli tam metin okundu (PMC13098654)."
  },
  {
    "id": "zhang-2026b",
    "title": "Effects of caffeine supplementation on post-exercise recovery: a systematic review and three-level meta-analysis of perceptual, functional performance, physiological, and sleep outcomes",
    "authors": [
      "Zhang J",
      "Li Y",
      "Wei B",
      "Li X",
      "Xiao Z",
      "Wu X",
      "Ye X",
      "Zhang S"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.3389/fphys.2026.1960237",
    "pmid": "42823978",
    "journal": "Frontiers in Physiology",
    "population": "Randomize kontrollü çalışmalar, 17 çalışma (16'sı nicel sentezde, 120 etki büyüklüğü); egzersiz sonrası toparlanma",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kafein egzersiz sonrası toparlanma sırasında ölçülen işlevsel performansa küçük bir katkı yapabiliyor.\n- Algılanan toparlanmayı (ağrı, yorgunluk hissi) ve fizyolojik belirteçleri belirgin değiştirmiyor.\n- Uyku ile toparlanmayı kötüleştirebiliyor (dört bağımsız çalışma); kanıt kesinliği düşük.\n- Doz, zamanlama ve toparlanma süresinin etkiyi değiştirip değiştirmediği belirlenemedi.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Koçun kafein sorularında, özellikle akşam antrenmanı ya da maç sonrası kafeinde, uyku uyarısının dayanağı (uyku izlemesiyle birlikte, walsh-2021).\n\n## Sınırlılıklar\n\n- İşlevsel performans ve uyku bulgularının anlamlılığı duyarlılık analizlerinde değişiyor; tahmin aralıkları sıfırı kesiyor.\n- Uyku sonucu yalnız dört çalışmaya dayanıyor.\n- Basketbola özgü değil; egzersiz modelleri karışık.\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "zhou-2026",
    "title": "Effects of acute caffeine ingestion on sport-specific skills, physical performance, on-field competition performance, and perceived fatigue in team sport athletes: a systematic review and meta-analysis",
    "authors": [
      "Zhou X",
      "Li CG",
      "Chen J",
      "Dong Y",
      "Wang Y",
      "Wang Y",
      "Cao R",
      "Jin J",
      "Wang P"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.3389/fnut.2026.1943680",
    "pmid": "43101109",
    "journal": "Frontiers in Nutrition",
    "population": "Takım sporcuları; 97 randomize çapraz çalışma, toplam 1.516 sporcu",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Tek seferlik kafein sprint, tekrarlı sprint, çeviklik, sıçrama, kuvvet ve güçte küçük yararlar gösteriyor; üst ekstremite becerilerinde ve maçtaki fiziksel performansta da küçük bir yarar var.\n- Alt ekstremite becerileri, maç içi teknik performans, dayanıklılık ve algılanan yorgunlukta birleşik etki bulunmadı.\n- Doz, form, spor dalı, cinsiyet ve antrenman düzeyinin hiçbiri çoklu karşılaştırma düzeltmesinden sonra etkiyi anlamlı biçimde değiştirmedi; yazarlara göre en iyi protokol ya da kişiye özel öneri için kanıt yetmiyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Koçun kafein sorularında sınırlayıcı dayanağı: kafeinin maç içi teknik performansı ya da yorgunluk hissini iyileştirdiği söylenmez; kişiye göre doz ya da protokol önerilmez (doz yalnız guest-2021'de yazdığı gibi aktarılır).\n\n## Sınırlılıklar\n\n- Basketbola özgü değil; basketbolculardaki meta-analiz için liu-2026.\n- \"Etki bulunmadı\" sonuçları \"etki yok\" diye okunmaz; bazı alt grupların çalışma sayısı az.\n- Yalnız özet okundu (PubMed özeti; açık erişim PMC13809963)."
  }
];

export const kbRules: readonly KbRule[] = [
  {
    "id": "adim-gunluk",
    "module": "aktivite",
    "description": "Günlük adım: kartta büyük sayı bugünün son eşitlemeye kadarki değeri (gün bitmeden eksik); altında dünün tamamı ve bugünden önceki 7 günün ortalaması. Hedef, renk ve uyarı yok. Açıklamada başvuru noktası günde 7000 adım; faydanın düzleştiği aralık 60 yaş altında yaklaşık 8000-10 000, 60 yaş ve üstünde yaklaşık 6000-8000 adım.",
    "value": {
      "average_days": 7,
      "reference_steps": 7000,
      "plateau_under_60": [
        8000,
        10000
      ],
      "plateau_60_plus": [
        6000,
        8000
      ],
      "target": null,
      "alert": false,
      "unit": "adım/gün"
    },
    "appliesTo": "fitness profili; health_daily.steps (Apple Sağlık ya da Google Health günlük toplamı)",
    "notes": "Düzleşme aralıkları 15 kohortun bireysel veri meta-analizinden, yaşa göre (paluch-2022, tam metin). 7000 iki kaynakta birden geçiyor: daha geniş meta-analiz bunu 10 000'den daha gerçekçi bir hedef olarak anıyor (ding-2025), ACSM bildirgesi günde en az 7000 adımı faydalı sayıyor (garber-2011, kategori B). ding-2025'in bir düzeltme notu var ve okunamadı; risk oranı kullanılmaz. Kaynaklar gözlemsel: adım ölüm riskiyle ilişkili, nedeni değil; çoğu kalçaya takılan cihazla ölçüldü. Profilde yaş saklanmadığı için iki aralık da yazılır. Kart hedef koymaz: kullanıcı kendi olağanıyla (7 günlük ortalama) karşılaştırır; 7 günlük pencere uygulamanın öbür ortalamalarıyla aynı, kaynağa dayanmaz. Sporcu (basketbol) profilinde kart yok: antrenman yükü ayrı izlenir.",
    "sources": [
      "paluch-2022",
      "ding-2025",
      "garber-2011"
    ],
    "profile": {
      "sport": [
        "fitness"
      ]
    }
  },
  {
    "id": "agri-olcek",
    "module": "agri",
    "description": "Ağrı haritası: bölge ve taraf başına ağrı / sertlik, sayısal derecelendirme ölçeği (NRS-11) 0-10 tam sayı; 0 = yok, 10 = en kötü.",
    "value": {
      "min": 0,
      "max": 10,
      "step": 1,
      "unit": "NRS"
    },
    "appliesTo": "sabah check-in içinde veya istenince; kişinin kendi geçmişiyle kıyaslanır, popülasyon eşiği yok",
    "notes": "Sporcuya özgü bir NRS kaynağı yok; klinik popülasyondan (todri-2025) yalnız ölçek biçimi alındı, eşik alınmadı.",
    "sources": [
      "todri-2025",
      "hawker-2011"
    ]
  },
  {
    "id": "alim-hedef-kiyasi",
    "module": "beslenme",
    "description": "Günün kayıtlı karbonhidrat ve proteini gün hedefinin (karbonhidrat-gun-tipi, protein-gunluk) aralığıyla yan yana gösterilir: aralığın altında, içinde, üstünde. Değer 'Tahmin' etiketli; eşik ve uyarı yok. Bugün'de halka olarak gösterilir: içte kayıtlı miktar, dışta ince bir yayla hedef aralığı; renk yalnız kategoriyi söyler (karbonhidrat / protein), risk rengi yok (karar 0031). Öğünün proteini öğün dozuna (protein-gunluk: ≈ 0,3 g/kg) ulaştıysa öğün satırında belirtilir. Kilo yoksa kıyas yapılmaz, yalnız gram gösterilir.",
    "value": {
      "label": "Tahmin",
      "risk_color": false,
      "category_color": true,
      "alert": false,
      "positions": [
        "below",
        "within",
        "above"
      ],
      "per_meal_dose_from": "protein-gunluk"
    },
    "appliesTo": "Bugün → Beslenme (kayıtlı öğün varsa)",
    "notes": "Kayıt genellikle gerçek alımın altında kalır: sporcularda enerji ortalama %19 eksik bildiriliyor (capling-2017), eğitimli kişiler bile öğün karbonhidratını ortanca %28 eksik tahmin ediyor (buck-2022, tip 1 diyabet). Bu yüzden 'aralığın altında' kayıt eksikliği de olabilir ve bir uyarı değildir. Öğün dozu davis-2022'den (protein-gunluk); tek öğünün dozu aşmaması bir hata değil.",
    "sources": [
      "capling-2017",
      "buck-2022",
      "amoutzopoulos-2020",
      "davis-2022"
    ]
  },
  {
    "id": "bolge-agri-izleme",
    "module": "kas-tendon",
    "description": "Ağrı izleme modeli, sabah ağrısına uyarlanmış: bir bölgede sabah ağrısı 5'in üstündeyse ya da bölge dün yüklendiyse ve bugünkü sabah ağrısı dünkünden azalmadıysa (dün ağrı vardı) o bölgeye 'tahmin' etiketli bir not düşer.",
    "value": {
      "max_nrs": 5,
      "next_morning": "decrease",
      "unit": "NRS"
    },
    "appliesTo": "ağrı haritası (sabah check-in) ve bölge yükü; bölge ve taraf bazında",
    "notes": "Model tendinopati rehabilitasyonunda kullanılıyor: etkinlik sırası ve sonrası ağrı 0-10 ölçekte 5'e kadar çıkabilir, ertesi sabah azalmış olmalı (seidler-2025 tam metni; ilk kaynak silbernagel-2007). HoopLab yalnız sabah ağrısını kaydettiği için model sabah değerine uyarlanır; bu uyarlama doğrulanmadı. Not tanı değildir; şiddetli, ani başlayan veya şişlikle gelen ağrıda doktora yönlendirilir (CLAUDE.md §3).",
    "sources": [
      "silbernagel-2007",
      "seidler-2025"
    ]
  },
  {
    "id": "bolge-esleme",
    "module": "kas-tendon",
    "description": "Etiket → bölge eşlemesi (nitel, katsayısız). Sıçrama / iniş: patellar tendon, Aşil. Yön değiştirme / ani duruş: quadriceps, adduktor. Sprint: hamstring, baldır, Aşil. Alt vücut kuvvet: quadriceps, hamstring, kalça. Üst vücut kuvvet: omuz. Ayak bileği ve bel modelde yok; yalnız ağrı haritasında.",
    "value": {
      "jump": [
        "patellar_tendon",
        "achilles"
      ],
      "cod": [
        "quadriceps",
        "adductor"
      ],
      "sprint": [
        "hamstring",
        "calf",
        "achilles"
      ],
      "lower_strength": [
        "quadriceps",
        "hamstring",
        "hip"
      ],
      "upper_strength": [
        "shoulder"
      ],
      "not_modeled": [
        "ankle",
        "lower_back"
      ]
    },
    "appliesTo": "bölge yükü ve toparlanma penceresi hesabı",
    "notes": "Sıçrama → patellar tendon: basketbol ve voleybolda yaygınlık en yüksek (lian-2005), sıçrama sıklığı maruziyet olarak (bahr-2014); sıçrama yükünün diz şikayetine nedensel etkisi bulunamadı (bache-mathiesen-2024) ve güçlü bir değiştirilebilir risk etkeni yok (sprague-2018), bu yüzden eşleme maruziyettir, risk değil. Sıçrama ve koşu → Aşil (silbernagel-2007). Ani duruş → quadricepste yüksek eksantrik iş (harper-2022, tam metin). Yön değiştirme → adduktor (serner-2019, finnern-2026). Sprint → hamstring (danielsson-2020, finnern-2026) ve baldır (finnern-2026). Kuvvet etiketleri anatomik eşlemedir; kaynak yalnız toparlanma süresi için (bolge-toparlanma-penceresi). Ayak bileği burkulması basketbolda çoğunlukla rakibin ayağına basmayla oluşan anlık travma (panagiotakis-2017), birikmiş yük değil; bel için kaynaklı bir eşleme yok. Futbol ve voleybol kaynaklarının basketbola aktarımı varsayımdır.",
    "sources": [
      "lian-2005",
      "bahr-2014",
      "silbernagel-2007",
      "harper-2022",
      "serner-2019",
      "danielsson-2020",
      "finnern-2026",
      "panagiotakis-2017",
      "bache-mathiesen-2024",
      "sprague-2018"
    ],
    "profile": {
      "sport": [
        "basketbol"
      ]
    }
  },
  {
    "id": "bolge-esleme-fitness",
    "module": "kas-tendon",
    "description": "Fitness profilinde etiket → bölge eşlemesi (nitel, katsayısız): alt vücut kuvvet: quadriceps, hamstring, kalça; üst vücut kuvvet: omuz. Ayak bileği ve bel modelde yok; yalnız ağrı haritasında.",
    "value": {
      "lower_strength": [
        "quadriceps",
        "hamstring",
        "hip"
      ],
      "upper_strength": [
        "shoulder"
      ],
      "not_modeled": [
        "ankle",
        "lower_back"
      ]
    },
    "appliesTo": "bölge yükü ve toparlanma penceresi hesabı, fitness profili",
    "notes": "Kuvvet etiketleri sporcu sürümündekiyle aynı anatomik eşlemedir; bir eşik değil, hangi dokuların çalıştığını işaretler (vanrenterghem-2017, kalkhoven-2021). Toparlanma süresinin kaynakları bolge-toparlanma-penceresi'nde. Sıçrama, yön değiştirme ve sprint eşlemeleri basketbola ve takım sporlarına özgü kaynaklardan geldiği için fitness'ta yok.",
    "sources": [
      "vanrenterghem-2017",
      "kalkhoven-2021"
    ],
    "profile": {
      "sport": [
        "fitness"
      ]
    }
  },
  {
    "id": "bolge-icerik-etiketleri",
    "module": "kas-tendon",
    "description": "Seans içerik etiketleri: sıçrama / iniş, yön değiştirme / ani duruş, sprint, alt vücut kuvvet, üst vücut kuvvet. Seans RPE'si fizyolojik yükü, etiketler hangi dokuların mekanik olarak çalıştığını işaretler. Türe göre hazır seçili gelir; kullanıcı düzeltir.",
    "value": {
      "tags": [
        "jump",
        "cod",
        "sprint",
        "lower_strength",
        "upper_strength"
      ],
      "defaults_by_kind": {
        "team_practice": [
          "jump",
          "cod",
          "sprint"
        ],
        "game": [
          "jump",
          "cod",
          "sprint"
        ],
        "shooting": [
          "jump"
        ],
        "conditioning": [
          "sprint"
        ],
        "strength": [
          "lower_strength"
        ],
        "mobility": [],
        "rehab": []
      }
    },
    "appliesTo": "her seans kaydı; etiketsiz eski seanslar türün hazır etiketleriyle sayılır ve bu ekranda belirtilir",
    "notes": "Fizyolojik ve biyomekanik yük ayrı yollardır (vanrenterghem-2017); RPE doku yükünü göstermez (kalkhoven-2021), bu yüzden içerik ayrıca işaretlenir. Hazır seçimler bir kullanıcı arayüzü varsayılanıdır, eşik değildir; 30 saniyelik kayıt hedefi için (karar 0027). PRODUCT'taki 'temas' etiketi alınmadı: kaynaklı bir bölge eşlemesi yok.",
    "sources": [
      "vanrenterghem-2017",
      "kalkhoven-2021"
    ],
    "profile": {
      "sport": [
        "basketbol"
      ]
    }
  },
  {
    "id": "bolge-icerik-etiketleri-fitness",
    "module": "kas-tendon",
    "description": "Fitness profilinde seans içerik etiketleri: alt vücut kuvvet, üst vücut kuvvet. Sıçrama / iniş, yön değiştirme / ani duruş ve sprint etiketleri yok. Kuvvet seansında ikisi hazır seçili gelir; kullanıcı düzeltir.",
    "value": {
      "tags": [
        "lower_strength",
        "upper_strength"
      ],
      "defaults_by_kind": {
        "conditioning": [],
        "strength": [
          "lower_strength",
          "upper_strength"
        ],
        "mobility": [],
        "rehab": []
      }
    },
    "appliesTo": "her seans kaydı; etiketsiz eski seanslar türün hazır etiketleriyle sayılır ve bu ekranda belirtilir",
    "notes": "Fizyolojik ve biyomekanik yük ayrı yollardır (vanrenterghem-2017); RPE doku yükünü göstermez (kalkhoven-2021). Sıçrama, yön değiştirme ve sprint eşlemelerinin kaynakları basketbol, voleybol ve futbol (bolge-esleme); fitness'a aktarılmadı. Hazır seçimler bir arayüz varsayılanıdır, eşik değildir.",
    "sources": [
      "vanrenterghem-2017",
      "kalkhoven-2021"
    ],
    "profile": {
      "sport": [
        "fitness"
      ]
    }
  },
  {
    "id": "bolge-toparlanma-penceresi",
    "module": "kas-tendon",
    "description": "Benzer bir yükten önce önerilen ara: tendon bölgeleri (patellar tendon, Aşil) 48 saat; kas bölgeleri (quadriceps, hamstring, adduktor, baldır, kalça, omuz) 72 saat. Pencere içinde yüklenmiş bölge 'toparlanıyor' olarak gösterilir.",
    "value": {
      "tendon_hours": 48,
      "muscle_hours": 72,
      "tendon_regions": [
        "patellar_tendon",
        "achilles"
      ],
      "muscle_regions": [
        "quadriceps",
        "hamstring",
        "adductor",
        "calf",
        "hip",
        "shoulder"
      ],
      "unit": "saat"
    },
    "appliesTo": "bölgeye eşlenen son seanstan bu yana geçen süre; seans saati bilinmiyorsa takvim günüyle (48 saat = bugün ve dün, 72 saat = bugün ve önceki iki gün)",
    "notes": "Süreler gabbett-2025'ten: çok sıçramalı yüklenme sonrası tendonda 48 saat, eksantrik kas hasarında 72 saat veya daha uzun. Tendonda kollajen yapımı 24 saatte zirve yapıp yaklaşık 3 gün yüksek kalır (magnusson-2010, miller-2005); maç sonrası kreatin kinaz 72 saate kadar normale döner (doeven-2018). Süreler 'hasar var' demek değil, benzer bir doz için önerilen aradır. Elle girilen seansların saati yok (yalnız saatle eşleşenlerde var); bu yüzden takvim günü yaklaşımı. Derleme düzeyinde kanıt (düzey 4) ve bireysel farklar büyük; tahmin olarak etiketlenir.",
    "sources": [
      "gabbett-2025",
      "magnusson-2010",
      "miller-2005",
      "doeven-2018"
    ]
  },
  {
    "id": "bolge-yuku",
    "module": "kas-tendon",
    "description": "Bölge yükü = toparlanma penceresi içindeki, o bölgeye eşlenen en az bir etiketi taşıyan seansların seans yükleri toplamı (AU). Seans yükü bölgeler arasında bölünmez; dokuya binen yük değil, o bölgeyi çalıştıran seansların yükü. Kıyas: kendi son 28 gününde aynı uzunluktaki pencerelerin ortalaması; eşik yok.",
    "value": {
      "formula": "sum(session_load for sessions in window if tags ∩ region_tags)",
      "comparison_days": 28,
      "threshold": null,
      "unit": "AU",
      "label": "tahmin"
    },
    "appliesTo": "Vücut görünümü ve bölge ayrıntısı; her bölge için",
    "notes": "Mevcut yük ölçüleri doku düzeyindeki mekanik yükle doğrulanmadı (kalkhoven-2021); bölge yükü bu yüzden yalnız maruziyetin yoğunluğunu gösterir ve 'tahmin' etiketlidir. Bölgeler arası katsayı veya sönüm eğrisi kullanılmaz: kaynağı yok (karar 0027, seçenek B reddedildi). Sıçrama yükü bile tek başına diz şikayetiyle nedensel ilişkili bulunmadı (bache-mathiesen-2024); risk dili ve renk yok. Kıyas penceresi antrenman yükünün kronik penceresiyle aynı (yuk-haftalik).",
    "sources": [
      "vanrenterghem-2017",
      "kalkhoven-2021",
      "bache-mathiesen-2024"
    ]
  },
  {
    "id": "checkin-kisisel",
    "module": "iyi-olus",
    "description": "Sabah check-in toplamının kişisel z-skoru: (bugünkü toplam − önceki 28 gündeki check-in toplamlarının ortalaması) / örneklem SD'si. z ≤ −1 ise \"alıştığından belirgin düşük\" notu düşer ve kendi ortalamasına göre en çok düşen madde yazılır. Günün durumuna girmez.",
    "value": {
      "metric": "total",
      "baseline_days": 28,
      "min_values": 12,
      "sd": "sample",
      "z_note_max": -1,
      "in_day_status": false,
      "unit": "z"
    },
    "appliesTo": "o sabahın check-in'i; yalnız check-in yapılan günler başlangıca girer, bugün dahil değil",
    "notes": "Sabah iyi oluşunun kişisel z-skoru −1 olunca o günkü antrenman çıktısı küçük ama anlamlı düşük bulundu (gallo-2016, Avustralya futbolu); −1 orada bir etki büyüklüğü birimi, doğrulanmış uyarı eşiği değil. Kırmızı bayraklar sporcunun kendi profiline göre konur; maç ertesi düşüş olağan (gallo-2017). Maddeler yüke aynı duyarlılıkta değil, yorgunluk en duyarlısı (thorpe-2015): bu yüzden en çok düşen madde ayrıca gösterilir. Öznel ölçümler yüke nesnel ölçümlerden duyarlı (saw-2016). 28 günlük pencere ve en az 12 değer HRV bandından aktarıldı (plews-2014); check-in'e özgü bir yeterlilik kaynağı bulunamadı. Basketbola aktarım varsayım; check-in doğrulanmış bir ölçek değil (burger-2024, karar 0017). Günün durumuna girmez: birleşim için kaynak yok (karar 0028).",
    "sources": [
      "gallo-2016",
      "gallo-2017",
      "thorpe-2015",
      "saw-2016",
      "plews-2014"
    ]
  },
  {
    "id": "checkin-olcek",
    "module": "iyi-olus",
    "description": "Sabah check-in: beş madde (uyku kalitesi, yorgunluk, kas ağrısı, stres, ruh hali), her biri 1-5 tam sayı; tüm maddelerde 5 = en iyi; toplam 5-25.",
    "value": {
      "items": 5,
      "min": 1,
      "max": 5,
      "step": 1,
      "total_min": 5,
      "total_max": 25,
      "unit": "puan"
    },
    "appliesTo": "her sabah, antrenmandan önce; puanlar kişisel baseline'a göre okunur, popülasyon eşiği yok",
    "notes": "Madde listesi ve 1-5 aralığı basketbol çalışmasından (zhang-2026, tam metin). Çalışmadaki 0,5 adım yerine tam sayı: 30 saniye hedefi ve tek dokunuş (karar 0017). Kısa uyarlanmış anketler doğrulanmış ölçek değildir (burger-2024); bu yüzden check-in yalnız izleme aracıdır.",
    "sources": [
      "zhang-2026",
      "conte-2018",
      "saw-2016",
      "burger-2024",
      "hooper-1995",
      "mclean-2010"
    ]
  },
  {
    "id": "cilt-sicakligi-yuksek",
    "module": "hastalik-isaretleri",
    "description": "Son iki gecenin cilt sıcaklığı, Google Health'in o gece için verdiği kişisel tabanın en az 0,3 °C üstündeyse not düşer. Tanı değil ve ateş ölçümü değil: olası nedenler (hastalık başlangıcı, sıcak oda, alkol, aşı, iyileşme dönemi) sayılır; şüphede termometreyle ölçmesi, belirti varsa doktora başvurması söylenir. Günün durumuna girmez.",
    "value": {
      "above_baseline": 0.3,
      "consecutive_nights": 2,
      "in_day_status": false,
      "unit": "°C"
    },
    "appliesTo": "Google Health gece cilt sıcaklığı ve aynı satırdaki taban sıcaklığı (sapma = gece − taban); en yeni gece bugün ya da dün olmalı, iki gece ardışık takvim günleri",
    "notes": "0,3 °C risch-2022'nin bilekte ölçülmüş grup ortalamasından: doğrulanmış COVID-19'da belirtili dönemde bilek cilt sıcaklığı kişisel tabana göre ortalama 0,3 °C yüksek (iyileşmede 0,2 °C). Bu bir ortalama etki, doğrulanmış bir uyarı eşiği değil; tek gece için duyarlılık / özgüllük yok (tahmin). Cilt sıcaklığı kişiden kişiye çok değiştiği için kişisel tabana göre okunur ve geceden geceye oynaması büyük (smarr-2020, parmak); bu yüzden iki gece üst üste şartı aranır. İki gece sayısı alavi-2022'nin gece nabzı kuralından aktarıldı, cilt sıcaklığında doğrulanmadı. Bilek cilt sıcaklığı çekirdek sıcaklığının ~1 °C altında ve onunla uyumu zayıf (chen-2020): not ateş ölçümü değildir. Google Health tabanının nasıl hesaplandığı belgelenmemiş; Fitbit cilt sıcaklığı için doğrulama çalışması bulunamadı.",
    "sources": [
      "risch-2022",
      "smarr-2020",
      "chen-2020",
      "alavi-2022"
    ]
  },
  {
    "id": "dongu-duzensiz",
    "module": "dongu",
    "description": "Son döngülerden biri 35 günden uzunsa, mevcut döngü 35. günü geçtiyse ya da Sağlık son 6 ayda döngü sapması (düzensiz, seyrek, uzamış adet, sürekli ara kanama) kaydettiyse evre ve not gösterilmez, yorum yapılmaz; 'kayıt eksik değilse bir hekime danış' notu gösterilir.",
    "value": {
      "cycle_days_above": 35,
      "history_cycles": 3,
      "healthkit_deviation_lookback_days": 182,
      "healthkit_deviations": [
        "irregular",
        "infrequent",
        "prolonged",
        "persistent_intermenstrual_bleeding"
      ],
      "action": "hekime_yonlendir",
      "comment": false
    },
    "appliesTo": "Apple Health profili, kadın, döngü takibi açık",
    "notes": "35 günden uzun döngü oligomenore sayılır (elliottsale-2021). Uzamış seyrek adet ve adetin kesilmesinde değerlendirme ve tanı hekim işidir (williams-2025); HoopLab teşhis koymaz, sebep (enerji yetersizliği vb.) söylemez, demir veya başka takviye önermez (CLAUDE.md §3, karar 0061). Takvimde kaydedilmemiş bir adet uzun döngü gibi görünebilir; not bu yüzden 'kayıt eksik değilse' diye yazılır. Sapma kayıtlarını Sağlık uygulaması üretir; 6 aylık geriye bakış yöntem seçimidir (eski bir sapma kaydı süresiz not üretmesin diye).",
    "sources": [
      "williams-2025",
      "elliottsale-2021"
    ],
    "profile": {
      "source": [
        "apple_health"
      ],
      "sex": [
        "kadin"
      ]
    }
  },
  {
    "id": "dongu-evre",
    "module": "dongu",
    "description": "Döngü günü ve kaba evre (tahmin): telefon HealthKit adet kayıtlarından takvim sayımıyla hesaplar. Adet başlangıcı: Sağlık'ta 'döngü başlangıcı' işaretli ya da önceki 7 günde akış kaydı olmayan akış günü. Döngü günü başlangıçtan ileri sayılır (başlangıç günü 1). Gün 1-7 adet; bir sonraki adetten geri sayımla −11 / −8 luteal, −7 / −1 adet öncesi; aradaki günler (yumurtlama dahil) foliküler. Bir sonraki adet tarihi son tam döngülerin uzunluğundan tahmin edilir; en az 2 tam döngü yoksa yalnız gün 1-7 adet ve 8-12 foliküler sayılır, sonrası evresiz. Beklenen uzunluk geçildiyse evre boş kalır.",
    "value": {
      "estimate": true,
      "count": "takvim",
      "phases": [
        "adet",
        "folikuler",
        "luteal",
        "adet_oncesi"
      ],
      "onset_gap_days": 7,
      "menstrual_days": {
        "from": 1,
        "to": 7
      },
      "forward_follicular_days": {
        "from": 8,
        "to": 12
      },
      "luteal_days_before_next": {
        "from": -11,
        "to": -8
      },
      "premenstrual_days_before_next": {
        "from": -7,
        "to": -1
      },
      "regular_cycle_days": {
        "min": 21,
        "max": 35
      },
      "min_cycles_for_backward_count": 2,
      "history_cycles": 3,
      "expected_length": "median"
    },
    "appliesTo": "Apple Health profili, cinsiyet kadın ve döngü takibi açık (profiles.cycle_tracking); buluta yalnız yerel gün, döngü günü ve evre gider (cycle_days)",
    "notes": "Evre sınırları schmalenberger-2019 Tablo 2'den: ileri sayım (28 günlük döngü varsayımı) yalnız adet (gün 1-7) ve orta-geç foliküler (8-12) için güvenilir; yumurtlama (−15 / −12), erken-orta luteal (−11 / −8) ve adet öncesi (−7 / −1) bir sonraki adetten geri sayım ister. HoopLab dört kaba evre kullanır, yumurtlama penceresini foliküler içinde sayar (HRV notu yalnız adet öncesinde, schmalenberger-2019 en büyük farkı orada buldu). Adet başlangıcını ayırmak için 7 günlük boşluk adet evresinin uzunluğundan gelir (yöntem seçimi; lekelenme yeni döngü sayılmasın diye). Düzenli döngü 21-35 gün (elliottsale-2021); dışında kalan döngü uzunluk tahminine girmez, son döngülerden biri dışındaysa evre hesaplanmaz. En az 2 tam döngü şartı elliottsale-2021'in en az iki ay takvim izlemesi önerisinden; son 3 döngünün ortancası yöntem seçimidir (kaynak tek bir sonraki adet tarihini bilir, uygulama tahmin eder; bu yüzden evre 'tahmin'). Hormon ya da yumurtlama testi yok: elliottsale-2021'in tanımıyla bu 'doğal döngü' sayımıdır, eumenore doğrulanmış değildir. elliottsale-2021 uzman görüşü düzeyinde; evre sınırları için meta-analiz (schmalenberger-2019) dayanaktır, 21-35 gün tanımı jinekolojik tanımlardan gelir.",
    "sources": [
      "schmalenberger-2019",
      "elliottsale-2021"
    ],
    "profile": {
      "source": [
        "apple_health"
      ],
      "sex": [
        "kadin"
      ]
    }
  },
  {
    "id": "dongu-notu",
    "module": "dongu",
    "description": "Adet öncesi evrede 'HRV bandın altında' veya 'uyku nabzı bandın üstünde' işaretine 'döngüyle uyumlu olabilir' notu eklenir. Bant, eşik ve günün durumu değişmez. Hormonal korunma 'var' ise not daha zayıf dille yazılır. Döngüye göre antrenman veya beslenme önerisi yapılmaz.",
    "value": {
      "phases": [
        "adet_oncesi"
      ],
      "signals": [
        "hrv_low",
        "rhr_high"
      ],
      "changes_band": false,
      "changes_status": false,
      "weaker_with_contraception": true,
      "training_advice": false
    },
    "appliesTo": "Apple Health profili, kadın, döngü takibi açık; evre 'adet_oncesi' (dongu-evre) ve döngü düzensiz değil",
    "notes": "Vagal HRV foliküler → luteal düşer (schmalenberger-2019, d = −0,39), en çok adet öncesinde; giyilebilir cihazlarda fark %3-9 (dejager-2026). Büyük cihaz kohortlarında luteal evrede dinlenik nabız ~3 atım/dk yüksek, HRV ~%14 düşük (heneghan-2026); topluluk ortalamasında nabız en yüksek döngünün 26., RMSSD en düşük 27. gününde (jasinski-2024). İki kohortun yazarları cihaz üreticisi çalışanı (çıkar çatışması); evreler kullanıcı kaydından. Hormonal korunmada genlik küçülür (heneghan-2026, jasinski-2024; dejager-2026'da korunmada HRV düşük): not 'genelde daha az belirgin' diye zayıflar. Fark kişisel bandın genişliğiyle aynı büyüklükte olduğundan bant ve eşik kaydırılmaz, evreye özel bant için kanıt yok (karar 0061); not işaretin yalnız olası bir açıklamasıdır, başka bir sebebi (hastalık, yük, uyku) dışlamaz. Döngü evresine göre performans farkı önemsiz ve kanıt düşük (mcnulty-2020), hormonal korunmada da (elliottsale-2020): antrenman önerisi yok; sims-2023 kişisel izlemeyi önerir. Apple Watch'ta uyku nabzı ve SDNN'ye aktarım varsayımdır (çalışmalar Fitbit, WHOOP ve laboratuvar HRV'si).",
    "sources": [
      "schmalenberger-2019",
      "dejager-2026",
      "heneghan-2026",
      "jasinski-2024",
      "mcnulty-2020",
      "elliottsale-2020",
      "sims-2023"
    ],
    "profile": {
      "source": [
        "apple_health"
      ],
      "sex": [
        "kadin"
      ]
    }
  },
  {
    "id": "enerji-gosterim",
    "module": "enerji",
    "description": "Yakılan enerji en yakın 10 kcal'e yuvarlanarak gösterilir. Kartta büyük sayı bugünün son senkrona kadarki değeri (gün bitmeden eksik); altında dünün tamamı ve bugünden önceki 7 günün ortalaması. Kartın saatlik grafiği bugünü ve geriye 7 günü saat saat gösterir (karar 0044); saatlik değer de tahmindir ve aynı adımla yuvarlanır.",
    "value": {
      "round_kcal": 10,
      "average_days": 7,
      "hourly_days_back": 7,
      "unit": "kcal"
    },
    "appliesTo": "Bugün'deki Yakılan enerji kartı ve saatlik grafiği, seans satırları, haftalık rapor",
    "notes": "Tek tek ölçümlerin sapması dakikada birkaç kcal'e yayıldığı için (chevance-2022) birler basamağı anlamsız; 10 kcal bir gösterim tercihi, bilimsel eşik değil. 7 günlük pencere uygulamanın öbür ortalamalarıyla aynı (toparlanma-bant); kaynağa dayanmaz, eşik değildir. Saatlik grafikte geriye 7 gün de aynı pencere; senkron bu yüzden bugün ve önceki 7 günün saatlerini çeker. Saatlik değerin ayrı bir doğruluk kaynağı yok: kaynaklar dakika ve etkinlik düzeyinde ölçtü (chevance-2022), saatlik toplam bu hatayı taşır.",
    "sources": [
      "chevance-2022"
    ]
  },
  {
    "id": "enerji-harcamasi-tahmin",
    "module": "enerji",
    "description": "Bilekliğin yakılan enerji değeri (Google Health günlük toplamı ve egzersiz oturumunun kalorisi) ölçüm değil tahmindir. Tipik hata yaklaşık %15-30; dur-kalklı ve spor benzeri harekette çoğunlukla az tahmin. Eşik ve hedef yok, günün durumuna girmez, alımla karşılaştırılmaz (enerji dengesi hesaplanmaz).",
    "value": {
      "typical_error_pct": [
        15,
        30
      ],
      "in_day_status": false,
      "compared_with_intake": false
    },
    "appliesTo": "health_daily.calories_kcal (dinlenirken yakılan dahil günlük toplam) ve exercise_sessions.calories_kcal",
    "notes": "Aralık laboratuvar çalışmalarındaki ortalama ya da medyan mutlak yüzde hatalardan: Fitbit algoritmalı Pixel Watch 3'te %15 (lambe-2026), Fitbit Charge 2'de %25 (reddy-2018), Fitbit Surge'de medyan %27,4 (shcherbina-2017). Kişi bazında hata %2-49'a kadar yayılabiliyor (lambe-2026). Yön çoğunlukla az tahmin (chevance-2022, doherty-2024) ama tutarlı değil; dur-kalklı harekette az tahmin (feehan-2018). Fitbit Air için yayımlanmış geçerlilik çalışması yok, basketbolda bileklik çalışması yok: aralık başka modellerden ve sürekli ya da aralıklı laboratuvar etkinliklerinden aktarıldı. Günlük toplamın serbest yaşamdaki doğruluğu en az çalışılmış alan (argent-2022: 62 çalışmanın 5'i). Alımla karşılaştırmama kaynağın doğrudan önerisi değil, HoopLab'in çıkarımı: harcamadaki bu hata ve kayıtlı alımdaki eksiklik (capling-2017, karar 0030) birleşince günlük fark anlamlı olmaz; düşük enerji yeterliliği zaten hesaplanmaz (enerji-yeterliligi, karar 0029).",
    "sources": [
      "lambe-2026",
      "reddy-2018",
      "shcherbina-2017",
      "chevance-2022",
      "feehan-2018",
      "doherty-2024",
      "argent-2022"
    ],
    "profile": {
      "source": [
        "google_health"
      ]
    }
  },
  {
    "id": "enerji-harcamasi-tahmin-apple",
    "module": "enerji",
    "description": "Apple Watch'un yakılan enerji değeri (aktif + bazal enerji ve antrenmanın kalorisi) ölçüm değil tahmindir. Günün durumuna girmez, beslenme hedefiyle kıyaslanmaz.",
    "value": {
      "mape_above_pct": 10,
      "in_day_status": false,
      "compared_with_intake": false
    },
    "appliesTo": "Apple Health profili: health_daily.calories_kcal (aktif + bazal) ve exercise_sessions.calories_kcal",
    "notes": "Apple Watch'un enerji harcaması meta-analizlerde bütün alt gruplarda %10 geçerlik eşiğinin üzerinde hata verdi (choe-2025) ve hatası tutarsız, çoğu zaman büyük (lambe-2026b). Fitbit sürümündeki %15-30 aralığı Fitbit algoritmalı cihazlardan; Apple için tek bir aralık verilmez, yalnız '%10'dan fazla' denir.",
    "sources": [
      "lambe-2026b",
      "choe-2025"
    ],
    "profile": {
      "source": [
        "apple_health"
      ]
    }
  },
  {
    "id": "enerji-yeterliligi",
    "module": "beslenme",
    "description": "Düşük enerji yeterliliği (REDs) hesaplanmaz ve otomatik uyarı verilmez: öğün kaydı yalnız karbonhidrat ve protein tutar (enerji yok), egzersiz harcaması ve yağsız kütle ölçülmez, kayıt gerçek alımın altında kalabilir. Hedef sayfasında REDs anlatılır ve belirtilerde sağlık ekibine yönlendirilir. Sabah kilosu eşiksiz trend olarak gösterilir.",
    "value": {
      "computed": false,
      "alert": false,
      "weight_trend_threshold": null,
      "intake_based_note": false
    },
    "appliesTo": "beslenme hedefi sayfası ve açıklaması",
    "notes": "IOC 2023 konsensüsü REDs'i egzersiz harcamasına göre yetersiz enerji alımının sonuçları olarak tanımlıyor; tanı klinik bir araçla (CAT2) klinisyen tarafından konuyor (mountjoy-2023). Enerji yeterliliği için alım, egzersiz harcaması ve yağsız kütle gerekir; IOC alt grubu bunların ölçümünün araştırmada bile standart olmadığını yazıyor (ackerman-2023). Sporcuların bildirdiği enerji alımı ortalama %19 eksik (capling-2017). Öğün kaydı eklendiğinde (karar 0030) yeniden değerlendirildi: uyarı ve alıma dayalı not yine yok. Konsensüsün tam metnine erişilemedi; eşik kullanılmadı. CLAUDE.md §3 tıbbi sınır: tanı yok.",
    "sources": [
      "mountjoy-2023",
      "ackerman-2023",
      "capling-2017"
    ]
  },
  {
    "id": "gece-nabzi-yuksek",
    "module": "hastalik-isaretleri",
    "description": "Son iki gecenin uyku nabzı, o gecelerden önceki 28 günün kişisel medyanının en az 4 atım/dk üstündeyse not düşer. Tanı değil: olası nedenler (hastalık başlangıcı, ağır yük, stres, alkol, seyahat, aşı) sayılır, belirti varsa doktora yönlendirilir. Günün durumuna girmez.",
    "value": {
      "above_baseline_median": 4,
      "consecutive_nights": 2,
      "baseline_days": 28,
      "min_baseline_nights": 7,
      "in_day_status": false,
      "unit": "atım/dk"
    },
    "appliesTo": "Google Health'in NREM uyku nabzı (toparlanma.json → nabiz-olcu, karar 0041); en yeni gece bugün ya da dün olmalı, iki gece ardışık takvim günleri",
    "notes": "Sayılar alavi-2022'nin ileriye dönük denenmiş gece nabzı kuralından (NightSignal kırmızı uyarı: iki gece üst üste medyanın en az 4 atım/dk üstü; medyan 7 geceden sonra kararlı). COVID-19'da duyarlılık yaklaşık %80, özgüllük %87,7 (alarm günü başına); stres, alkol, seyahat ve aşıda da uyarı çıkıyor, yanlış alarm sık. Makalede taban o geceye kadarki bütün gecelerin medyanı ve ölçü gece ham nabız ortalaması; HoopLab Google Health'in NREM uyku nabzını (bir gece ölçüsü; 2026-10-14'e kadar bütün gün verisinden hesaplanan günlük dinlenik nabız kullanılıyordu, karar 0041) ve önceki 28 günün medyanını kullanır (aktarım ve uyarlama, tahmin). Sporcuya ya da basketbola özgü doğrulanmış eşik yok. IOC uzlaşısında istirahatte hızlı nabız sistemik hastalık belirtileri arasında (schwellnus-2022a); erken işaretler aşırı yüklenmeyi de gösterebilir (schwellnus-2016). CLAUDE.md §3 tıbbi sınır: tanı yok, yönlendirme var.",
    "sources": [
      "alavi-2022",
      "schwellnus-2022a",
      "schwellnus-2016",
      "nuuttila-2022"
    ]
  },
  {
    "id": "gece-spo2-dusuk",
    "module": "hastalik-isaretleri",
    "description": "Son üç gecenin en az ikisinde gece SpO2 ortalaması %93,5'in altındaysa ya da önceki 28 günün kişisel medyanının en az 3 puan altındaysa not düşer. Tanı değil: cihaz ölçümü; olası nedenler (yükseklik, bilekliğin oturması, hastalık) sayılır, tekrarlarsa ya da nefes darlığı / göğüs ağrısı varsa doktora yönlendirilir. Günün durumuna girmez.",
    "value": {
      "below_pct": 93.5,
      "below_baseline_median": 3,
      "nights_required": 2,
      "nights_window": 3,
      "baseline_days": 28,
      "min_baseline_nights": 7,
      "in_day_status": false,
      "unit": "%"
    },
    "appliesTo": "Google Health'in gece SpO2 ortalaması (uyku sırasında); gecenin alt ve üst sınırı kullanılmaz; en yeni gece bugün ya da dün olmalı; kişisel medyan yoksa yalnız mutlak sınır",
    "notes": "%93,5 gries-1996'dan türetildi: sağlıklı kişilerde gece medyan doygunluğu 96,5 ± 1,5 → ortalama − 2 SD (makalede eşik olarak geçmiyor, tahmin). Gecenin en düşük değerinin olağan olarak %90'a inmesi (gries-1996, odriscoll-2017) nedeniyle gecenin alt sınırı kullanılmaz. 3 puan, BTS kılavuzunda 'hedef aralık içinde bile ani ve en az 3 puanlık düşüş değerlendirme gerektirir' ifadesinden (odriscoll-2017; hastane ve uyanık ölçüm, aktarım varsayım). Son 3 gecenin 2'si şartı cihaz hatası yüzünden: Fitbit gece SpO2'si ortalama ~2 puan yüksek okuyor ve geceden geceye uyumu zayıf (hermans-2024, KOAH hastaları). Alçakta sağlıklı genç erkekte gece ortalaması ~%96, 1.600 m'de ~%94, 2.600 m'de ~%90-91 (latshang-2013): yükseklikte not beklenir. Kişisel medyan için en az gece sayısı gece-nabzi-yuksek ile aynı (alavi-2022'den aktarım). Fitbit gece ortalaması için doğrulanmış bir eşik yok.",
    "sources": [
      "gries-1996",
      "odriscoll-2017",
      "hermans-2024",
      "latshang-2013"
    ]
  },
  {
    "id": "gunun-durumu",
    "module": "toparlanma",
    "description": "Günün durumu: HRV bandın altında ve uyku nabzı bandın üstündeyse 'Toparlan'; HRV bandın dışında (iki yönde) veya uyku kısaysa 'Kontrollü'; hiçbiri yoksa 'Hazır'. Uyku nabzı tek başına durumu değiştirmez; bandın üstündeyse bilgi notu düşer. HRV bandı yoksa durum üretilmez.",
    "value": {
      "requires": [
        "hrv"
      ],
      "recover_when_all": [
        "hrv_low",
        "rhr_high"
      ],
      "caution_when_any": [
        "hrv_low",
        "hrv_high",
        "sleep_short"
      ],
      "note_only": [
        "rhr_high"
      ]
    },
    "appliesTo": "Bugün ekranındaki 'Bugünün durumu'; tanı değil, izleme özeti",
    "notes": "Test edilmiş karar kuralı yalnız HRV'dir: bant içinde planlanan yoğunluk, bant dışında (iki yönde) düşük yoğunluk (vesterinen-2016). HRV tek başına uyumu ayırt etmeyebilir (bellenger-2016) ve HRV düşüşü nabızla birlikte okunur (plews-2013, buchheit-2014); bu yüzden en ağır durum iki otonom işaret aynı yönü gösterdiğinde. Nabız tek başına zayıf bir yorgunluk göstergesi: yüklenmedeki değişimi küçük ve günlük oynama içinde (bosquet-2008), dinlenik ölçümler işlevsel aşırı yüklenmeyi yansıtmadı (roete-2021), antrenmandan sonraki değişimi HRV'ninkinin yaklaşık üçte biri, asıl alkol ve hastalıkta yükseliyor (altini-2021). Bu yüzden tek başına yalnız not (karar 0041; 0021'de tek başına 'Kontrollü'ydü); hastalık yönü gece işaretlerinde ayrıca izlenir (hastalik-isaretleri.json). Uyku kısalığı (walsh-2021) yalnız 'Kontrollü'ye katkı verir. İşaretin kod adı rhr_high korunur; ölçü uyku nabzıdır (nabiz-olcu). Bu birleşim HoopLab'in sentezidir, doğrulanmış bir hazır olma skoru değildir (karar 0021, 0041).",
    "sources": [
      "vesterinen-2016",
      "plews-2013",
      "buchheit-2014",
      "bellenger-2016",
      "bosquet-2008",
      "roete-2021",
      "altini-2021",
      "walsh-2021"
    ],
    "profile": {
      "source": [
        "google_health"
      ]
    }
  },
  {
    "id": "gunun-durumu-apple",
    "module": "toparlanma",
    "description": "Apple Watch'ta günün durumu: HRV bandın altında ve uyku nabzı bandın üstündeyse 'Toparlan'; uyku nabzı bandın üstündeyse veya uyku kısaysa 'Kontrollü'; hiçbiri yoksa 'Hazır'. HRV tek başına durumu değiştirmez; bandın dışındaysa bilgi notu düşer. Uyku nabzı bandı yoksa durum üretilmez.",
    "value": {
      "requires": [
        "sleep_hr"
      ],
      "recover_when_all": [
        "hrv_low",
        "rhr_high"
      ],
      "caution_when_any": [
        "rhr_high",
        "sleep_short"
      ],
      "note_only": [
        "hrv_low",
        "hrv_high"
      ]
    },
    "appliesTo": "Apple Health profilinde Bugün ekranındaki 'Bugünün durumu'; tanı değil, izleme özeti",
    "notes": "Fitbit sürümündeki (gunun-durumu) mantık, ölçülerin güvenilirliğine göre yer değiştirir. Apple Watch HRV'sinin bireysel hatası büyük (ogrady-2024 ~%29; miller-2022 ICC 0,67; dobbs-2019), uyku nabzı ise doğru (miller-2022 ICC 0,96; ogrady-2024 ~%6): bu yüzden durumun dayanağı uyku nabzıdır, HRV tek başına yalnız not olur. En ağır durum yine iki otonom işaret aynı yönü gösterdiğinde (plews-2013, buchheit-2014). Nabzın tek başına zayıf bir yorgunluk göstergesi olduğu bilinir (Fitbit sürümünün notu); Apple'da tek başına yükselmesi yalnız 'Kontrollü'ye götürür, 'Toparlan'a değil; asıl alkol ve hastalıkta belirgin yükselir (altini-2021). HRV'ye dayalı karar kuralı (vesterinen-2016) Apple'da uygulanmaz, çünkü ölçüm hatası bandın genişliğiyle aynı büyüklükte olabilir. Uyku kısalığı (walsh-2021) yalnız 'Kontrollü'ye katkı verir. Bu birleşim HoopLab'in sentezidir, doğrulanmış bir hazır olma skoru değildir (karar 0061).",
    "sources": [
      "vesterinen-2016",
      "plews-2013",
      "buchheit-2014",
      "altini-2021",
      "walsh-2021",
      "miller-2022",
      "ogrady-2024",
      "dobbs-2019"
    ],
    "profile": {
      "source": [
        "apple_health"
      ]
    }
  },
  {
    "id": "gunun-durumu-dil-fitness",
    "module": "toparlanma",
    "description": "Fitness profilinde günün durumu bir antrenman talimatı değil, izleme özeti olarak yazılır: durum adları (Hazır, Kontrollü, Toparlan) ve eşikler aynı kalır; öneri cümleleri antrenmanı değiştirmeyi buyurmaz, kendini nasıl hissettiğine göre ayarlamayı önerir.",
    "value": {
      "tone": "temkinli",
      "thresholds_changed": false
    },
    "appliesTo": "Bugün ekranındaki günün durumu önerisi ve koçun durum cümlesi, fitness profili",
    "notes": "HRV'ye göre yönlendirilen antrenman sağlıklı ve rekreasyonel bireylerde önceden planlanmış antrenmana üstünlük göstermedi (medellin-ruiz-2020, 8 randomize çalışma). Bu yüzden fitness profilinde durum, antrenmanı değiştirme talimatı gibi sunulmaz. Durum mantığı kaynağa göre seçilen gunun-durumu / gunun-durumu-apple kuralından gelir; bu kural yalnız dili belirler.",
    "sources": [
      "medellin-ruiz-2020"
    ],
    "profile": {
      "sport": [
        "fitness"
      ]
    }
  },
  {
    "id": "haftalik-aktivite",
    "module": "aktivite",
    "description": "Haftalık aktivite özeti: kaydedilen kondisyon seanslarının dakikaları seans RPE'sine göre orta (5-6) ve yüksek (7 ve üstü) yoğunluk diye ayrılır; DSÖ önerisi haftada 150-300 dakika orta ya da 75-150 dakika yüksek yoğunluk. Kuvvet seansı (RPE 5 ve üstü) olan gün sayısı; öneri haftada en az 2 gün. Orta ve yüksek dakikalar birleştirilmez; biri alt sınırı geçerse aerobik öneri karşılanmış sayılır.",
    "value": {
      "moderate_minutes": [
        150,
        300
      ],
      "vigorous_minutes": [
        75,
        150
      ],
      "strength_days_min": 2,
      "moderate_rpe": [
        5,
        6
      ],
      "vigorous_rpe_min": 7,
      "strength_rpe_min": 5,
      "same_muscle_rest_hours": 48,
      "aerobic_kinds": [
        "conditioning"
      ],
      "strength_kinds": [
        "strength"
      ],
      "combine_moderate_vigorous": false,
      "unit": "dk/hafta"
    },
    "appliesTo": "fitness profili; training_sessions (kind, duration_min, rpe), haftalık rapor",
    "notes": "Dakikalar ve 2 gün DSÖ 2020 kılavuzundan (bull-2020, güçlü öneri, tam metin); ACSM aynı alt sınırları veriyor ve aynı kas grubu için iki seans arasında en az 48 saat öneriyor (garber-2011). Yoğunluk eşlemesi kılavuzun sözlüğünden: orta yoğunluk 0-10 algılanan zorluk ölçeğinde genellikle 5-6, yüksek 7-8 (bull-2020 Tablo 1); seans RPE'si (CR10, seans-rpe-olcek) ile bu ölçeği eşlemek varsayım, 9-10 yüksek sayılır. Kılavuz 'eşdeğer karışım' için oran vermediği için iki yoğunluk toplanmaz. Kas güçlendirmede 'orta ya da daha yüksek yoğunluk' şartı RPE 5 ve üstüyle karşılanır; kılavuzun 'bütün büyük kas grupları' şartı ölçülemez (set kaydı yok), metin bunu söyler. Kadın ve erkekte kuvvet antrenmanına yanıt benzer (roberts-2020, özet): cinsiyete göre ayrı eşik yok. Yalnız kaydedilen seanslar sayılır: yürüyüş, günlük hareket ve etiketlenmemiş saat antrenmanları girmez, bu yüzden özet etkinliği eksik sayar. Hareketlilik ve rehabilitasyon seansları aerobik sayılmaz.",
    "sources": [
      "bull-2020",
      "garber-2011",
      "roberts-2020"
    ],
    "profile": {
      "sport": [
        "fitness"
      ]
    }
  },
  {
    "id": "hastalik-isareti-yonlendirme",
    "module": "hastalik-isaretleri",
    "description": "Gece işaretlerinden (solunum, nabız, SpO2, cilt sıcaklığı) biri çıktığında uygulama ve koç yalnız sabit metinle yönlendirir: ateş ya da ateşli hissetme, titreme, olağandışı halsizlik, yaygın kas ağrısı, nefes darlığı, göğüs ağrısı, istirahatte çarpıntı ya da baş dönmesi varsa ya da antrenman yapacak kadar iyi hissetmiyorsa antrenmana çıkmadan doktora başvurması; belirti yoksa sonraki gecelere bakması. İşaretler hastalık teşhisi koymaz, yük önerisi değiştirmez.",
    "value": {
      "in_day_status": false,
      "diagnosis": false
    },
    "appliesTo": "gece-nabzi-yuksek, gece-spo2-dusuk, cilt-sicakligi-yuksek ve solunum-tek-gece notları",
    "notes": "Belirti listesi IOC akut solunum yolu enfeksiyonu uzlaşısının sistemik belirtiler ve sporcu kontrol listesinden (schwellnus-2022a): sistemik belirtide dinlenme ve hekim değerlendirmesi. Uzlaşı giyilebilir cihaz sinyallerini hastalık göstergesi olarak doğrulamıyor; bu yüzden not 'hastalığı yakaladık' demez, 'kendini yokla' der. Erken işaretler aşırı yüklenmeyi de gösterebilir (schwellnus-2016). Eski 'boyun kuralı' verisiz uzman görüşü olduğu için kullanılmaz (schwellnus-2022a). CLAUDE.md §3 tıbbi sınır.",
    "sources": [
      "schwellnus-2022a",
      "schwellnus-2016"
    ]
  },
  {
    "id": "hrv-olcu",
    "module": "toparlanma",
    "description": "İzlenen HRV değeri: gece derin uyku dönemindeki RMSSD (ms). Bant ve ortalamalar doğal logaritması (ln) üzerinden hesaplanır, ekranda ms olarak gösterilir.",
    "value": {
      "metric": "deep_sleep_rmssd",
      "transform": "ln",
      "unit": "ms"
    },
    "appliesTo": "Google Health günlük HRV özeti (health_daily.hrv_deep_rmssd_ms)",
    "notes": "Bütün gecenin RMSSD'si uyku evresi dağılımından etkilenir; gece ölçümünde derin uyku dönemleri daha kararlıdır (buchheit-2014). Fitbit uygulamasının gösterdiği gece ortalaması (hrv_rmssd_ms) saklanır ama durum için kullanılmaz (karar 0021). ln dönüşümü HRV izleme çalışmalarının ortak yöntemi (plews-2013, plews-2014). Kaynakların ölçümü çoğunlukla sabah kısa kayıt; gece bileklik ölçümüne aktarım bir varsayımdır.",
    "sources": [
      "buchheit-2014",
      "plews-2013",
      "plews-2014"
    ],
    "profile": {
      "source": [
        "google_health"
      ]
    }
  },
  {
    "id": "hrv-olcu-apple",
    "module": "toparlanma",
    "description": "Apple Watch'ta izlenen HRV değeri: uyku penceresine düşen SDNN örneklerinin gecelik ortalaması (ms). Bant ve ortalamalar doğal logaritma (ln) üzerinden hesaplanır, ekranda ms olarak ve 'tahmin' etiketiyle gösterilir. Gecede örnek yoksa değer boş kalır.",
    "value": {
      "metric": "sleep_sdnn",
      "transform": "ln",
      "unit": "ms",
      "estimate": true
    },
    "appliesTo": "Apple Health profili (health_daily.hrv_sleep_sdnn_ms); Fitbit'in derin uyku RMSSD'si ile karıştırılmaz",
    "notes": "Apple Watch HRV'yi SDNN olarak, kullanıcı hareketsizken fırsat buldukça kısa kayıtlarla ölçer; uykuya özgü bir HRV değeri yoktur. SDNN kayıt süresine bağlıdır ve RMSSD ile aynı ölçü değildir (task-force-1996); kısa kayıtta SDNN RMSSD'den daha az güvenilirdir (munoz-2015), bu yüzden tek örnek değil gecelik ortalama kullanılır. Apple Watch HRV'sinin bireysel hatası büyük: uykuda EKG'ye karşı ICC 0,67 (miller-2022), dinlenirken ortalama mutlak yüzde hata ~%29-31 (ogrady-2024, bonneval-2025); taşınabilir cihazlarda en büyük hata SDNN'de (dobbs-2019). Uzun süreli kişisel SDNN izlemesi yine de fizyolojik değişimi taşıyabiliyor (hirten-2021). ln dönüşümü ve 7/28 günlük bant (toparlanma-bant) RMSSD çalışmalarından gelir; SDNN'de denendiği çalışma yok, aktarım varsayımdır (karar 0061). Gece örnek sayısı ilk iki haftada sahada ölçülür.",
    "sources": [
      "task-force-1996",
      "munoz-2015",
      "dobbs-2019",
      "miller-2022",
      "ogrady-2024",
      "bonneval-2025",
      "hirten-2021"
    ],
    "profile": {
      "source": [
        "apple_health"
      ]
    }
  },
  {
    "id": "jet-lag-uyum",
    "module": "seyahat",
    "description": "Jet lag hızlıca 3 veya daha fazla saat dilimi geçilince beklenir. Kaba kural: iç saat batıya gidişte günde yaklaşık 2 saat (saat dilimi başına yarım gün), doğuya gidişte günde yaklaşık 1 saat (saat dilimi başına bir gün) uyum sağlar. Uygulama kalan uyumu bu hızla gün gün tahmin eder ('Tahmin'); dönüşte, varış yerinde ne kadar uyum sağlandıysa o kadar ters yönde aynı hızla. Doğuya 8 saatten fazla gidişte iç saati geri alarak uyum daha kolay olabilir (notta söylenir, tahmin değişmez). Günün durumu değişmez; jet lag için ayrı eşik yok.",
    "value": {
      "min_time_zones": 3,
      "hours_per_day": {
        "west": 2,
        "east": 1
      },
      "east_delay_above_hours": 8,
      "label": "Tahmin"
    },
    "appliesTo": "saat farkı 3 saat veya daha fazla olan seyahat (varış yerinde ve dönüşten sonra)",
    "notes": "Uyum hızı konsensüsün 'kaba kural'ı (janse-van-rensburg-2021, metin); kişiden kişiye fark büyük. Leota 2022 (NBA) iki yön için de günde 1 saat varsaydı; doğunun basketbolda daha zararlı olduğu bulgusu oradan (lig içi en fazla 3 saat). Doğu yolculuğunun uyku ve performansa daha çok zarar verdiği küçük bir izleme çalışmasından (fowler-2017, 8 saat dilimi, n=10). Uyumun iç saatin en düşük noktasına göre ışıkla hızlandırılabileceği ve 'bol güneş' önerisinin doğuda ters etki yapabileceği anlatı derlemesinden (roach-2019); kişisel ışık penceresi hesaplanmaz (kullanıcı kararı, 2026-10-15).",
    "sources": [
      "janse-van-rensburg-2021",
      "roach-2019",
      "leota-2022",
      "fowler-2017"
    ]
  },
  {
    "id": "jet-lag-varis",
    "module": "seyahat",
    "description": "Varıştan sonraki ilk günler: antrenman düşük-orta yoğunlukta; uyku ve yemek yerel saate göre; kafein yerel sabahta, öğleden sonra geç ve akşam yok. Doğuya uzun yolculuktan sonra sürat ve aralıklı koşu performansı en çok ilk 72 saatte düşüyor. İsteğe bağlı: saat farkı büyükse uçuştan önceki 3-4 günde yatış ve kalkışı hedef yöne günde 30-60 dakika kaydırmak (takım takviminde çoğu zaman uygulanamaz).",
    "value": {
      "first_hours": 72,
      "pre_shift_min_per_day": [
        30,
        60
      ],
      "pre_shift_days": [
        3,
        4
      ]
    },
    "appliesTo": "saat farkı 3 saat veya daha fazla olan seyahat",
    "notes": "Varışta düşük-orta yoğunluk ve kafein zamanlaması konsensüsün metin tablosundan (janse-van-rensburg-2021, Tablo 3). 72 saat: antrenmanlı erkeklerde 8 saat dilimi doğu yolculuğu (fowler-2017, yalnız özet; basketbola özgü değil). Uçuş öncesi kaydırma anlatı derlemesinden (roach-2019, metin); melatonin dozları uygulamada verilmez, melatonin anılırsa hekim ve doping uyarısıyla (takviye-doping-riski).",
    "sources": [
      "janse-van-rensburg-2021",
      "fowler-2017",
      "roach-2019"
    ]
  },
  {
    "id": "karbonhidrat-gun-tipi",
    "module": "beslenme",
    "description": "Günlük karbonhidrat hedefi gün tipine göre (g/kg/gün, sabah kilosuyla): dinlenme 3-5, antrenman 5-7, maç çevresi 6-8, yoğun 8-10. Gün tipi kayıtlardan, bu sırayla: bugün maç varsa (maç takviminde ya da 'Bugün maç var' işaretiyle, ya da maç seansı kaydı; mac-gunu) maç çevresi; seansların toplam süresi 180 dakika veya üstüyse yoğun; dün maç vardıysa ya da yarın maç varsa (mac-oncesi-gun, mac-sonrasi) maç çevresi; seans varsa antrenman; yoksa dinlenme. Kullanıcı gün tipini değiştirebilir.",
    "value": {
      "rest": [
        3,
        5
      ],
      "training": [
        5,
        7
      ],
      "match": [
        6,
        8
      ],
      "high": [
        8,
        10
      ],
      "high_when_minutes_at_least": 180,
      "match_when_kind": [
        "game"
      ],
      "match_day_offsets": [
        -1,
        0,
        1
      ],
      "weight_days": 7,
      "unit": "g/kg/gün"
    },
    "appliesTo": "her gün; kilo son 7 günün sabah kilosu ortalamasından (yoksa son ölçüm)",
    "notes": "Antrenman günü 5-7 basketbol derlemesinden (davis-2022). Maç çevresi 6-8 UEFA uzman grubu bildirgesinden (collins-2021): maçtan önceki gün en az 6-8, maç günü ve maçtan sonraki gün 6-8; futboldan basketbola aktarım varsayım (karar 0046; önceden maç günü yoğun 8-10 sayılıyordu). Dinlenme 3-5 ve yoğun 8-10 ISSN derlemesinden (kerksick-2018): 3-5 genel fitness için, 8-10 günde 3-6 saat yoğun antrenman için; sporcunun dinlenme gününe aktarım varsayım. davis-2022 takım sporlarında 5-12 aralığı veriyor, üst ucu çok dakika oynayan oyuncu için. 180 dakika eşiği kerksick-2018'in '3-6 saat' alt ucu. Ortak bildirgenin (thomas-2016) tam metnine erişilemedi; aralıklar ondan doğrudan alınmadı. Hedef bir rehber aralık, eşik ya da uyarı değil; kişisel plan için spor diyetisyeni (thomas-2016).",
    "sources": [
      "davis-2022",
      "kerksick-2018",
      "thomas-2016",
      "collins-2021"
    ],
    "profile": {
      "sport": [
        "basketbol"
      ]
    }
  },
  {
    "id": "karbonhidrat-gun-tipi-fitness",
    "module": "beslenme",
    "description": "Fitness profilinde günlük karbonhidrat hedefi gün tipine göre (g/kg/gün, sabah kilosuyla): dinlenme 3-5, antrenman 3-5, yoğun 5-8. Maç çevresi gün tipi yok. Gün tipi kayıtlardan, bu sırayla: seansların toplam süresi 120 dakika veya üstüyse yoğun; seans varsa antrenman; yoksa dinlenme. Kullanıcı gün tipini değiştirebilir.",
    "value": {
      "rest": [
        3,
        5
      ],
      "training": [
        3,
        5
      ],
      "high": [
        5,
        8
      ],
      "high_when_minutes_at_least": 120,
      "weight_days": 7,
      "unit": "g/kg/gün"
    },
    "appliesTo": "her gün; kilo son 7 günün sabah kilosu ortalamasından (yoksa son ölçüm)",
    "notes": "Genel bir fitness programındaki kişi (ör. günde 30-40 dakika, haftada 3 kez) karbonhidrat ihtiyacını normal beslenmeyle karşılar: 3-5 g/kg/gün (kerksick-2018, tam metin); bu yüzden antrenman günü dinlenme günüyle aynı aralıkta. Günde 2-3 saat yoğun antrenmanda 5-8 g/kg/gün (kerksick-2018); 120 dakika bu aralığın alt ucu. Sporcu sürümündeki 5-7 (basketbol derlemesi), maç çevresi 6-8 ve yoğun 8-10 fitness'a aktarılmadı. Hedef bir rehber aralık, eşik ya da uyarı değil.",
    "sources": [
      "kerksick-2018"
    ],
    "profile": {
      "sport": [
        "fitness"
      ]
    }
  },
  {
    "id": "kilo-artisi-notu",
    "module": "hidrasyon",
    "description": "Seans sonrası kilo seans öncesinden fazlaysa not: seansta kilo artmamalı, fazla içmek yarar sağlamaz ve hiponatremiye yol açabilir. Tanı değil; baş ağrısı, bulantı, kafa karışıklığı varsa sağlık ekibine.",
    "value": {
      "gain_kg_above": 0,
      "unit": "kg"
    },
    "appliesTo": "ter testi sonucu",
    "notes": "NATA öneri 6 (öneri gücü A): seansta kilo artmamalı, istisna seansa kaçınılmaz bir sıvı açığıyla başlamak (mcdermott-2017). Tartı hassasiyeti nedeniyle küçük artışlar ölçüm hatası olabilir; not bunu söyler.",
    "sources": [
      "mcdermott-2017"
    ]
  },
  {
    "id": "kilo-kaybi-notu",
    "module": "hidrasyon",
    "description": "Seans boyunca kilo kaybı (seans öncesi kilonun yüzdesi olarak, içilen sıvı hesaba katılmadan net değişim) %2 veya üstündeyse not: kayıp önerilen sınırın üstünde.",
    "value": {
      "loss_percent_min": 2,
      "unit": "%"
    },
    "appliesTo": "ter testi sonucu",
    "notes": "%2 sınırı NATA (mcdermott-2017, öneri gücü A) ve ACSM (sawka-2007) bildirgelerinde. Basketbolda becerinin anlamlı düştüğü ilk düzey %2 (baker-2007, randomize çapraz). Net kilo değişimi kullanılır (içilen sıvı zaten vücutta): (öncesi − sonrası) / öncesi.",
    "sources": [
      "mcdermott-2017",
      "sawka-2007",
      "baker-2007"
    ]
  },
  {
    "id": "mac-gunu",
    "module": "mac",
    "description": "Maç günü: maç takviminde bugüne kayıtlı maç ya da Bugün'deki 'Bugün maç var' işareti (karar 0036, 0046). İşaretli gün beslenmede maç çevresi gün tipidir (karbonhidrat-gun-tipi: 6-8 g/kg); günün durumu (gunun-durumu) değişmez. Koç o gün toparlanma dili yerine maça hazırlık dilini kullanır: ısınma, karbonhidrat ve sıvı, maç sonrası toparlanma; her biri bu kuralın kaynaklarına alıntılı. Süre veya miktar önerilmez; maç saati biliniyorsa öğün ve sıvı zamanlaması mac-oncesi-ogun kuralından gelir.",
    "value": {
      "day_type": "match"
    },
    "appliesTo": "maç günü",
    "notes": "Isınma: performansa yararı meta-analizden (fradkin-2010), mekanizma ve bekleme süresinde sıcak kalma anlatı derlemesinden (mcgowan-2015); ikisi de basketbola özgü değil. Karbonhidrat: basketbol derlemesi (davis-2022), ISSN derlemesi (kerksick-2018) ve maç günü çerçevesi UEFA uzman grubu bildirgesinden (collins-2021, futbol). Sıvı: ACSM tutum bildirgesi (sawka-2007) ve NBA'de ter kaybı (osterberg-2009). Maç sonrası toparlanma: takım sporlarında sistematik derleme (doeven-2018); basketbol verisi sınırlı.",
    "sources": [
      "fradkin-2010",
      "mcgowan-2015",
      "davis-2022",
      "kerksick-2018",
      "sawka-2007",
      "osterberg-2009",
      "doeven-2018",
      "collins-2021"
    ],
    "profile": {
      "sport": [
        "basketbol"
      ]
    }
  },
  {
    "id": "mac-gunu-sekerleme",
    "module": "mac",
    "description": "Maç günü öğleden sonra kısa şekerleme isteğe bağlıdır: çalışmalarda yarar en çok 30-60 dakika süren ve 12:30-16:50 arasında yapılan şekerlemelerde, uyanıştan sonra performansa 1 saatten fazla kaldığında görüldü. Gece uykusunun yerine geçmez; maç saati biliniyorsa uyanışın maçtan en az 1 saat önce olması notta söylenir.",
    "value": {
      "minutes": [
        30,
        60
      ],
      "window": [
        "12:30",
        "16:50"
      ],
      "wake_before_hours": 1
    },
    "appliesTo": "maç günü (bilgi notu)",
    "notes": "RCT meta-analizi (mesas-2023; 22 çalışma, 291 erkek, 164'ü sporcu), çalışmalar arası heterojenlik yüksek, testler laboratuvar ve saha testleri, basketbola özgü değil; akşam maçı öncesi şekerlemenin o geceki uykuya etkisi incelenmemiş. Seyahat konsensüsünün (janse-van-rensburg-2021) görsel tablosu 13:00-16:00 arası 30 dakikadan kısa şekerleme diyor; süre farkı açıklamada yazılır, meta-analizin aralığı kullanılır.",
    "sources": [
      "mesas-2023",
      "janse-van-rensburg-2021"
    ],
    "profile": {
      "sport": [
        "basketbol"
      ]
    }
  },
  {
    "id": "mac-oncesi-gun",
    "module": "mac",
    "description": "Maçtan önceki gün (MD-1): maç takviminde yarına kayıtlı maç varsa Bugün'de 'Yarın maç' notu. Beslenmede maç çevresi gün tipi (karbonhidrat-gun-tipi: en az 6-8 g/kg). Maçtan önceki gece uykuya dalmak zorlaşabilir; bu yaygın ve duruma bağlıdır, genel bir uyku sorunu sayılmaz. Günün durumu değişmez; eşik yok.",
    "value": {
      "day_offset": -1,
      "day_type": "match"
    },
    "appliesTo": "maç takviminde ertesi güne maç kayıtlı gün",
    "notes": "Karbonhidrat: UEFA uzman grubu bildirgesi (collins-2021), MD-1 antrenmanı genelde hafif ve karbonhidrat en az 6-8 g/kg; futboldan aktarım. Uyku: elit sporcularda anket (juliff-2015, n=283), önemli yarışma öncesi gecelerde kötü uyku sık (%64) ve en çok uykuya dalmakta zorlanma; öz bildirim, 'önemli yarışma' sıradan lig maçından farklı olabilir. Uyku önceliği genel olarak uzman konsensüsünden (walsh-2021).",
    "sources": [
      "collins-2021",
      "juliff-2015",
      "walsh-2021"
    ],
    "profile": {
      "sport": [
        "basketbol"
      ]
    }
  },
  {
    "id": "mac-oncesi-ogun",
    "module": "mac",
    "description": "Maç saati biliniyorsa maç öncesi öğün ve sıvı zamanlaması: karbonhidratlı, kolay sindirilen ana öğün başlamadan 3-4 saat önce (1-3 g/kg karbonhidrat); başlamadan 2-4 saat önce 5-7 mL/kg sıvı. Gram ve mililitre sabah kilosuyla hesaplanır (karbonhidrat-gun-tipi ile aynı kilo). Rehber aralık; kişisel plan ve mide toleransı antrenmanda denenir.",
    "value": {
      "meal_hours_before": [
        3,
        4
      ],
      "meal_carbs_per_kg": [
        1,
        3
      ],
      "fluid_hours_before": [
        2,
        4
      ],
      "fluid_ml_per_kg": [
        5,
        7
      ]
    },
    "appliesTo": "maç takviminde başlama saati girilmiş maç günü",
    "notes": "Sayılar UEFA uzman grubu bildirgesinden (collins-2021, futbol; yazarların kabul edilmiş el yazması okundu). Takım sporu derlemesi (williams-2015) yaklaşık 3 saat önce kolay sindirilen yüksek karbonhidratlı öğünü yerleşik öneri sayıyor ve maçtan hemen önce büyük şeker yüklemesinin basketbol testinde ilk çeyrekte kan şekerini düşürdüğünü aktarıyor. Basketbola özgü tek öğün çalışması (gentle-2014, n=10) proteinli öğünde mide yakınmasının arttığını gösteriyor; öğünün antrenmanda denenmesi önerisi buradan. Basketbolda maç saatine göre zamanlamayı sınayan çalışma bulunamadı; akşam maçı için ayrı zamanlama verilmiyor.",
    "sources": [
      "collins-2021",
      "williams-2015",
      "gentle-2014"
    ],
    "profile": {
      "sport": [
        "basketbol"
      ]
    }
  },
  {
    "id": "mac-sonrasi",
    "module": "mac",
    "description": "Maç gecesi ve maçtan sonraki gün (MD+1). Maç gecesi uyku kısalır: akşam başlayan maçlarda (18:00 ve sonrası) önceki geceye göre ortalama yaklaşık 80 dakika, gündüz maçlarında yaklaşık 20 dakika. Maçtan sonraki 4 saat saatte yaklaşık 1 g/kg karbonhidrat. MD+1'de beslenme maç çevresi gün tipi (karbonhidrat-gun-tipi: 6-8 g/kg); sıçrama ve sürat 24-48 saat düşük kalabilir, kas ağrısı en çok 24-48 saatte. Günün durumu değişmez; MD+1 notu düşük HRV ve kısa uykunun maçla ilgili olabileceğini söyler. Eşik değil, grup ortalaması.",
    "value": {
      "night_start": "18:00",
      "sleep_shorter_min": {
        "night": 80,
        "day": 20
      },
      "post_carbs_per_kg_per_hour": 1,
      "post_carbs_hours": 4,
      "day_offset": 1,
      "day_type": "match",
      "performance_hours": [
        24,
        48
      ],
      "soreness_hours": [
        24,
        48
      ]
    },
    "appliesTo": "maç günü akşamı ve maçtan sonraki gün",
    "notes": "Uyku: elit sporcularda nesnel uyku ölçen gözlemsel çalışmaların meta-analizi (roberts-2019, 54 çalışma; yalnız özet okundu) ve yarı profesyonel erkek basketbolcularda maç gecesi geç uykuya dalış ve yüksek yüklü maç sonrası kısa uyku (fox-2020, n=7). Basketbol sistematik derlemesi (pernigoni-2024) sıçrama ve süratte 24-48 saat süren düşüş ve 24-48 saatte kas ağrısı buluyor, uykuda belirgin etki bulmuyor; uyku konusunda kaynaklar çelişiyor. Karbonhidrat: collins-2021 (futbol). Toparlanma yöntemleri: doeven-2018. Kişinin kendi maç gecesi uykusu yine kendi aralığıyla okunur; 80 dakika eşik değil.",
    "sources": [
      "roberts-2019",
      "fox-2020",
      "pernigoni-2024",
      "collins-2021",
      "doeven-2018"
    ],
    "profile": {
      "sport": [
        "basketbol"
      ]
    }
  },
  {
    "id": "nabiz-olcu",
    "module": "toparlanma",
    "description": "İzlenen nabız değeri: HRV ile aynı gecenin uyku nabzı (NREM uykudaki ortalama nabız, atım/dk). Google'ın bütün gün verisinden hesaplanan günlük dinlenik nabzı saklanır ama günün durumunda ve gece işaretlerinde kullanılmaz.",
    "value": {
      "metric": "nrem_hr",
      "unit": "atım/dk"
    },
    "appliesTo": "Google Health günlük HRV özeti (health_daily.nrem_hr_bpm)",
    "notes": "Gece nabzı geceden geceye çok tutarlı ve yüklenmeye duyarlı (nuuttila-2022, ICC 0,97-0,98; değişim uykunun ilk saatlerinde ve bütün gecede). Google'ın günlük dinlenik nabzı discovery belgesine göre bütün gün nabız ölçümlerinden hesaplanıyor, yöntemi belgelenmemiş; HoopLab verisinde yumuşatılmış ve cihaz takıldıktan sonra tırmanan bir seri gibi davrandı (günden güne oynaması NREM nabzının yaklaşık yarısı; LESSONS, karar 0041). NREM nabzı uyku evresine göre hesaplanmış ortalama; çalışmalardaki gece kesitleriyle aynı ölçü değil (aktarım varsayım). Ekranda 'Uyku nabzı'.",
    "sources": [
      "nuuttila-2022",
      "buchheit-2014"
    ],
    "profile": {
      "source": [
        "google_health"
      ]
    }
  },
  {
    "id": "nabiz-olcu-apple",
    "module": "toparlanma",
    "description": "Apple Watch'ta izlenen nabız değeri: uyku penceresindeki nabız örneklerinin ortalaması (atım/dk). Uyku evresine göre ayrılmaz. Ekranda 'Uyku nabzı'.",
    "value": {
      "metric": "sleep_hr",
      "unit": "atım/dk"
    },
    "appliesTo": "Apple Health profili (health_daily.sleep_hr_bpm)",
    "notes": "Apple Watch nabzı doğru: uykuda EKG'ye karşı ICC 0,96 (miller-2022), dinlenik nabızda ortalama mutlak yüzde hata ~%6 (ogrady-2024) ve dinlenirken ~%1 (bonneval-2025); meta-analizlerde ortalama fark sıfıra yakın, tek ölçüm ±7 atım/dk oynayabilir (lambe-2026b) ve hata %10 geçerlik eşiğinin altında (choe-2025). Uyku evrelerini ayırmada saatlerin uyumu zayıf (miller-2022, ~%53), bu yüzden Fitbit'teki gibi NREM'e özgü değil bütün uyku penceresinin ortalaması kullanılır. Gece nabzının tutarlılığı ve yüklenmeye duyarlılığı nuuttila-2022'den; evreye ayrılmamış ortalamaya aktarım varsayımdır.",
    "sources": [
      "nuuttila-2022",
      "miller-2022",
      "ogrady-2024",
      "bonneval-2025",
      "lambe-2026b",
      "choe-2025"
    ],
    "profile": {
      "source": [
        "apple_health"
      ]
    }
  },
  {
    "id": "ogun-besin-listesi",
    "module": "beslenme",
    "description": "Öğün kaydı sabit bir besin listesinden yapılır: her besinin ev ölçüsü (ör. 1 kase) ve gramı, 100 g'daki karbonhidrat ve proteini USDA FoodData Central'dan (SR Legacy), FDC kimliğiyle research/foods/foods.json'da. Porsiyon çarpanı 0,5 / 1 / 1,5 / 2 / 3; gramı kod hesaplar. Paketli ürün için etiketten elle karbonhidrat ve protein (gram). Serbest besin araması, kalori ve yapay zeka tahmini yok.",
    "value": {
      "database": "FDC SR Legacy 2018-04",
      "foods_file": "research/foods/foods.json",
      "multipliers": [
        0.5,
        1,
        1.5,
        2,
        3
      ],
      "custom_entry": true,
      "energy": false,
      "ai_estimate": false,
      "unit": "g"
    },
    "appliesTo": "öğün kaydı (Bugün → Beslenme → Öğün ekle)",
    "notes": "Değerler FDC'den betikle alınır ve FDC API'siyle yeniden doğrulanabilir (tools/research/foods-fdc.mjs --online); kaynak kamu malı (CC0). Doğrulanmış tek bir veritabanı, kullanıcı girişli veritabanlarından daha geçerli sonuç veriyor (morello-2025, dayanıklılık sporcuları). El ölçüsü (yumruk, avuç) şekilsiz besinde fazla tahmin ettiriyor ve kişiye göre değişiyor (gibson-2016, sporcu değil); değişim listesinde grup ortalaması tutsa da besinden besine sapma büyük (wheeler-1996). Ev ölçüsünün yanında gram gösterilir (amoutzopoulos-2020). Fotoğraftan yapay zeka tahmini diyetisyenden belirgin hatalı (goncalves-2026) ve CLAUDE.md §3'e aykırı. ABD besinleri Türk yemeklerine yaklaşık eşlenir; çarpanlar görsel seçim, eşik değil.",
    "sources": [
      "fukagawa-2022",
      "morello-2025",
      "gibson-2016",
      "wheeler-1996",
      "amoutzopoulos-2020",
      "goncalves-2026"
    ]
  },
  {
    "id": "protein-gunluk",
    "module": "beslenme",
    "description": "Günlük protein hedefi 1,2-2,0 g/kg/gün (gün tipinden bağımsız), 4-5 saatte bir öğüne bölünmüş, öğün başına yaklaşık 0,3 g/kg.",
    "value": {
      "range": [
        1.2,
        2
      ],
      "per_meal": 0.3,
      "meal_interval_hours": [
        4,
        5
      ],
      "no_added_gain_above": 1.6,
      "unit": "g/kg/gün"
    },
    "appliesTo": "her gün; kilo karbonhidrat hedefiyle aynı",
    "notes": "Aralık ve öğün dozu basketbol derlemesinden (davis-2022: 1,2-2,0 g/kg/gün, 0,31 g/kg her 4-5 saatte; ortak bildirgeye, thomas-2016, dayanıyor). Bağımsız ISSN bildirgesi 1,4-2,0 veriyor (jager-2017). Meta-analizde 1,6 g/kg/gün üstü ek kas kazanımı getirmedi (morton-2018; güven aralığı geniş); açıklamada aralığın ortası olarak anılır, tavan değil. 0,31 yuvarlanarak 0,3. Hedef enerji dengesindeki sporcu içindir; kalori açığı / kilo verme sorularında koçun dayanağı ISSN bildirgesi (aragon-2026: açıkta yağsız kütleyi korumak için kuvvet antrenmanı ve yeterli protein, zayıf ve kuvvet antrenmanlı kişilerde 1,9-3,2 g/kg). Uygulamada kilo verme dönemi modu yok; hedef bu yüzden değişmedi ve REDs riski (enerji-yeterliligi) birlikte anılır.",
    "sources": [
      "davis-2022",
      "jager-2017",
      "morton-2018",
      "thomas-2016",
      "aragon-2026"
    ]
  },
  {
    "id": "seans-rpe-olcek",
    "module": "yuk",
    "description": "Seans RPE: değiştirilmiş CR-10, 0-10 tam sayı; sözel çapalar 0, 1, 2, 3, 4, 5, 7 ve 10'da.",
    "value": {
      "min": 0,
      "max": 10,
      "step": 1,
      "anchors": [
        0,
        1,
        2,
        3,
        4,
        5,
        7,
        10
      ],
      "unit": "RPE"
    },
    "appliesTo": "her seans bittikten sonra, tüm seans için tek puan",
    "notes": "Çapaların ifadeleri açık erişimli derlemeden (haddad-2017) doğrulandı; birincil kaynak foster-2001.",
    "sources": [
      "foster-2001",
      "haddad-2017"
    ],
    "profile": {
      "sport": [
        "basketbol"
      ]
    }
  },
  {
    "id": "seans-rpe-olcek-fitness",
    "module": "yuk",
    "description": "Seans RPE: değiştirilmiş CR-10, 0-10 tam sayı; sözel çapalar 0, 1, 2, 3, 4, 5, 7 ve 10'da.",
    "value": {
      "min": 0,
      "max": 10,
      "step": 1,
      "anchors": [
        0,
        1,
        2,
        3,
        4,
        5,
        7,
        10
      ],
      "unit": "RPE"
    },
    "appliesTo": "her seans bittikten sonra, tüm seans için tek puan",
    "notes": "Ölçek sporcu sürümüyle aynı. Kuvvet antrenmanında RPE yoğunluk ve fizyolojik zorlanmayla güçlü ilişkili (lea-2022, meta-analiz, r = 0,88) ve seans RPE'si kuvvet antrenmanında tutarlı (day-2004, ICC 0,88): fitness profilinde kuvvet seansları da aynı ölçekle puanlanır.",
    "sources": [
      "foster-2001",
      "haddad-2017",
      "lea-2022",
      "day-2004"
    ],
    "profile": {
      "sport": [
        "fitness"
      ]
    }
  },
  {
    "id": "seans-yuku",
    "module": "yuk",
    "description": "Seans yükü = RPE × süre (dakika), keyfi birim (AU).",
    "value": {
      "formula": "rpe * duration_min",
      "unit": "AU"
    },
    "appliesTo": "her seans; maçta süre olarak seansın tamamı (ısınma dahil) kullanılır, oynanan dakika ayrı tutulur",
    "notes": "Yük saklanmaz, packages/engine sessionLoad hesaplar. Maçta tam seans süresi korunur (karar 0025): basketbolda seans RPE ile yük izleyen çalışmalar da (weiss-2017, ferioli-2020) seansın tamamını kullanıyor.",
    "sources": [
      "foster-2001",
      "haddad-2017",
      "burger-2024"
    ]
  },
  {
    "id": "seyahat-yorgunlugu",
    "module": "seyahat",
    "description": "Seyahat günü (saat farkı olsun olmasın): seyahat yorgunluğu yönden ve saat farkından bağımsızdır. Bugün'de yolculuk günü notu: sıvı ve yemeği önceden planla, fırsat oldukça kısa uyku, uyku borcunu yolculukta kapatmaya çalışma, kafein yatmadan en az 6 saat önce kesilir, alkol yok. Saat farkı olmayan uçuşlarda takım sporcularında performans göstergeleri belirgin düşmüyor, ama uyanıklık, ruh hali ve yorgunluk algısı kötüleşiyor. Eşik yok; günün durumu değişmez.",
    "value": {
      "caffeine_before_sleep_hours": 6,
      "alcohol": false
    },
    "appliesTo": "kullanıcının seyahat kaydettiği gidiş ve dönüş günleri",
    "notes": "Uzman konsensüsü (janse-van-rensburg-2021, Tablo 3 metin): seyahat yorgunluğu yönetimi; kafein ve alkol satırları buradan. Sistematik derleme (janse-van-rensburg-2020) seyahat yorgunluğu için hiç müdahale çalışması bulamadı, jet lag için sporcu kanıtı düşük kaliteli: öneriler uzman uzlaşısı olarak sunulur. Gece geç ya da sabah çok erken yola çıkış ve doğuya uçuşun uykuyu bozması elit sporcu meta-analizinden (roberts-2019, yalnız özet).",
    "sources": [
      "janse-van-rensburg-2021",
      "janse-van-rensburg-2020",
      "roberts-2019"
    ],
    "profile": {
      "sport": [
        "basketbol"
      ]
    }
  },
  {
    "id": "seyahat-yorgunlugu-fitness",
    "module": "seyahat",
    "description": "Seyahat günü (saat farkı olsun olmasın): seyahat yorgunluğu yönden ve saat farkından bağımsızdır. Bugün'de yolculuk günü notu: sıvı ve yemeği önceden planla, fırsat oldukça kısa uyku, uyku borcunu yolculukta kapatmaya çalışma, kafein yatmadan en az 6 saat önce kesilir, alkol yok. Eşik yok; günün durumu değişmez.",
    "value": {
      "caffeine_before_sleep_hours": 6,
      "alcohol": false
    },
    "appliesTo": "kullanıcının seyahat kaydettiği gidiş ve dönüş günleri",
    "notes": "Sporcu sürümüyle aynı öneriler (janse-van-rensburg-2021, uzman konsensüsü; janse-van-rensburg-2020: müdahale çalışması yok, öneriler uzman uzlaşısı). Takım sporcularına ve elit sporculara ait performans cümlesi (roberts-2019) fitness profilinde yok.",
    "sources": [
      "janse-van-rensburg-2021",
      "janse-van-rensburg-2020"
    ],
    "profile": {
      "sport": [
        "fitness"
      ]
    }
  },
  {
    "id": "sivi-alim-kaydi",
    "module": "hidrasyon",
    "description": "Gün içinde içilen sıvı hedefsiz kaydedilir: hızlı ekleme 250 / 500 / 750 mL ya da elle mL. Bugün'de günün toplamı (L) gösterilir; o gün ter testi yapıldıysa seans sonrası sıvı hedefi (sivi-hedefi) yanında yazar. Günlük sabit bir su hedefi, renk ya da uyarı yok.",
    "value": {
      "daily_target": null,
      "quick_add_ml": [
        250,
        500,
        750
      ],
      "alert": false,
      "unit": "mL"
    },
    "appliesTo": "su kaydı (+ → Su, Bugün → Beslenme)",
    "notes": "Ter oranı ve elektrolit kaybı kişiden kişiye çok değiştiği için bildirgeler kişisel bir sıvı planı öneriyor (sawka-2007); ter oranını bilmeyen biri için susadıkça içmek fazla içmeyi önleyen güvenli yol (mcdermott-2017). Genel nüfus için verilen günlük su değerleri sporcuya özgü değil (CLAUDE.md §3: popülasyon referansı yalnız sporcu kaynağıyla), bu yüzden hedef olarak kullanılmadı. Hızlı ekleme miktarları bardak / şişe kolaylığı, bilimsel eşik değil.",
    "sources": [
      "sawka-2007",
      "mcdermott-2017"
    ]
  },
  {
    "id": "sivi-hedefi",
    "module": "hidrasyon",
    "description": "Seans sonrası sıvı hedefi: sonraki seansa 4 saatten az varsa kaybedilen her 1 kg için 1,0-1,5 L; daha uzun ara varsa öğünlerle birlikte, susadıkça.",
    "value": {
      "short_recovery_hours_below": 4,
      "liters_per_kg_lost": [
        1,
        1.5
      ],
      "unit": "L"
    },
    "appliesTo": "ter testinde net kilo kaybı varsa",
    "notes": "NATA: 4 saatten kısa toparlanmada kaybın %100-150'si (mcdermott-2017). Basketbol derlemesi: kısa arada kg başına 1,0-1,5 L, 24 saat ve üstünde öğünlerle istendiği kadar (davis-2022). Aradaki (4-24 saat) için iki kaynak da sayı vermiyor; HoopLab 4 saatten uzun her arada öğünlerle içmeyi söyler. Sonraki seansa kalan süre bilinmediği için sonuçta iki durum da yazılır (kısa ara: L aralığı; uzun ara: öğünlerle).",
    "sources": [
      "mcdermott-2017",
      "davis-2022"
    ]
  },
  {
    "id": "solunum-bant",
    "module": "toparlanma",
    "description": "Gece solunum hızının kişisel bandı: son 7 günün ortalaması, önceki 28 günün ortalaması ± 0,5 SD'ye göre (HRV ve dinlenik nabızla aynı yöntem). Yalnız gösterilir; günün durumuna girmez.",
    "value": {
      "metric": "respiratory_rate",
      "rolling_days": 7,
      "baseline_days": 28,
      "sd_multiplier": 0.5,
      "in_day_status": false,
      "unit": "nefes/dk"
    },
    "appliesTo": "Google Health'in gece solunum hızı (nefes/dk); veri yeterliliği toparlanma-veri-yeterliligi ile aynı",
    "notes": "Gece solunumu kişiler arasında çok, kişi içinde az değişiyor (natarajan-2021: 14 günde CV yaklaşık %2-9,5); bu yüzden popülasyon aralığı değil kişisel bant. Sporcularda da kişisel başlangıç düzeyine göre okunmuş (renteria-2024, n=14). Pencereler ve ± 0,5 SD HRV bandından aktarıldı (manresa-rocamora-2021); solunuma özgü doğrulanmış bir bant genişliği bulunamadı. Bandın altı veya üstü bir yorgunluk ya da hazır olma göstergesi olarak doğrulanmadığı için günün durumuna girmez (karar 0028).",
    "sources": [
      "natarajan-2021",
      "renteria-2024",
      "manresa-rocamora-2021"
    ]
  },
  {
    "id": "solunum-tek-gece",
    "module": "toparlanma",
    "description": "Son gecenin solunum hızı, önceki 28 günün kişisel ortalamasının 3 nefes/dk veya daha fazla üstündeyse not düşer. Tanı değil: olası nedenler (hastalık başlangıcı, sıcak, alkol, stres, yükseklik) sayılır, kendini hasta hissediyorsa doktora yönlendirilir.",
    "value": {
      "above_baseline_mean": 3,
      "baseline_days": 28,
      "in_day_status": false,
      "unit": "nefes/dk"
    },
    "appliesTo": "son gece; bant için yeterli veri varsa (toparlanma-veri-yeterliligi)",
    "notes": "3 nefes/dk natarajan-2021'in tanımlayıcı sayısı: COVID-19'da belirtilerin çevresindeki haftada semptomlu kişilerin yaklaşık üçte birinde olağanın en az 3 nefes/dk üstünde bir gece. Doğrulanmış bir uyarı eşiği değil, özgüllüğü verilmedi; tam metindeki z ≥ 2,33 analizi daha hassas ama daha çok yanlış alarm üretebilir, temkinli olan seçildi (karar 0028). Solunum stres, sıcak ve efor gibi pek çok etkene duyarlı (nicolo-2020); bu yüzden not tek bir neden söylemez. Gece solunumu sporcularda diğer ölçümlerden önce değişebiliyor (renteria-2024, miller-2020). CLAUDE.md §3 tıbbi sınır: tanı yok, yönlendirme var.",
    "sources": [
      "natarajan-2021",
      "miller-2020",
      "renteria-2024",
      "nicolo-2020"
    ]
  },
  {
    "id": "takviye-doping-riski",
    "module": "takviye",
    "description": "Takviye sorusunda yanıtın altına uygulama her zaman sabit doping uyarısını ekler (CLAUDE.md §3, karar 0032 ve 0038): takviye etiketinde yazmayan yasaklı madde içerebilir, bilmeden alınan yasaklı madde de ihlal sayılır, bağımsız denetimli ürün riski azaltır ama sıfırlamaz, başlamadan önce uzmana danışılır. Eşik yok.",
    "appliesTo": "koçta takviye sorusu (soru sınıfı supplement)",
    "notes": "Uyarının metni copy/coach-ask.ts dopingWarning; WADA yasaklılar listesi her yıl güncellenir, metin listeyi saymaz, listeye yönlendirir.",
    "sources": [
      "maughan-2018"
    ]
  },
  {
    "id": "takviye-kanit",
    "module": "takviye",
    "description": "Koç takviye sorularını yalnız kanıtı güçlü takviyelerin kaynaklarına dayanarak yanıtlar (PRODUCT modül 7, karar 0038). Performansa doğrudan katkısı için iyi kanıtı olanlar belirli senaryolarda kafein, kreatin monohidrat, nitrat, sodyum bikarbonat ve olasılıkla beta-alanin; doz ve zamanlama yalnız kaynakta yazdığı gibi aktarılır, uygulama kişiye doz hesaplamaz. Kaynağı olmayan takviyede koç 'kaynak yok' der.",
    "appliesTo": "koçta takviye sorusu (soru sınıfı supplement)",
    "notes": "IOC uzlaşısı (maughan-2018) genel çerçeve; kreatin için ISSN tutum bildirgesi (kreider-2017), kafein için ISSN tutum bildirgesi (guest-2021) ve basketbolcularda meta-analiz (liu-2026). Nitrat için takım sporcularında meta-analiz (szymocha-2026): takım sporuna özgü testlerde küçük yarar (kesinlik orta), doz önerisi için kanıt yok. Bikarbonat ve beta-alanin için ayrı kaynak eklenmedi; IOC uzlaşısının özeti yeterli ayrıntıyı taşımıyorsa koç 'kaynak yok' der. Kafeinin sınırları: takım sporlarında yorgunken karar verme ve beceriye yararı gösterilmedi (xie-2026, kesinlik çok düşük); maç içi teknik performansta ve algılanan yorgunlukta birleşik etki yok, kişiye özel protokol için kanıt yok (zhou-2026); egzersiz sonrası uykuyu kötüleştirebilir, algılanan toparlanmayı değiştirmiyor (zhang-2026b). Kreatinin sınırları (almeida-2026, şemsiye derleme): kuvvet ve güçte yarar tutarlı, toparlanmada belirsiz; kan kreatinin değeri yükselir ama ölçülen böbrek fonksiyonu değişmez, uzun vadeli veri sınırlı; derlemelerin yöntem kalitesi düşük. Koç bunları iddiayı sınırlamak için kullanır.",
    "sources": [
      "maughan-2018",
      "kreider-2017",
      "guest-2021",
      "liu-2026",
      "xie-2026",
      "zhang-2026b",
      "zhou-2026",
      "szymocha-2026",
      "almeida-2026"
    ],
    "profile": {
      "sport": [
        "basketbol"
      ]
    }
  },
  {
    "id": "takviye-kanit-fitness",
    "module": "takviye",
    "description": "Koç takviye sorularını yalnız kanıtı güçlü takviyelerin kaynaklarına dayanarak yanıtlar (PRODUCT modül 7, karar 0038). Performansa doğrudan katkısı için iyi kanıtı olanlar belirli senaryolarda kafein, kreatin monohidrat, nitrat, sodyum bikarbonat ve olasılıkla beta-alanin; doz ve zamanlama yalnız kaynakta yazdığı gibi aktarılır, uygulama kişiye doz hesaplamaz. Kaynağı olmayan takviyede koç 'kaynak yok' der.",
    "appliesTo": "koçta takviye sorusu (soru sınıfı supplement)",
    "notes": "IOC uzlaşısı (maughan-2018) genel çerçeve; kreatin için ISSN tutum bildirgesi (kreider-2017), kafein için ISSN tutum bildirgesi (guest-2021). Basketbolculardaki (liu-2026) ve takım sporlarındaki (xie-2026, zhou-2026) kafein ve nitrat (szymocha-2026) çalışmaları fitness profilinde kullanılmaz. Kreatinin sınırları (almeida-2026, şemsiye derleme): kuvvet ve güçte yarar tutarlı, toparlanmada belirsiz; kan kreatinin değeri yükselir ama ölçülen böbrek fonksiyonu değişmez, uzun vadeli veri sınırlı. Kafein egzersiz sonrası uykuyu kötüleştirebilir, algılanan toparlanmayı değiştirmiyor (zhang-2026b). Nitrat, bikarbonat ve beta-alanin için ayrı kaynak yok; koç 'kaynak yok' der.",
    "sources": [
      "maughan-2018",
      "kreider-2017",
      "guest-2021",
      "zhang-2026b",
      "almeida-2026"
    ],
    "profile": {
      "sport": [
        "fitness"
      ]
    }
  },
  {
    "id": "ter-orani",
    "module": "hidrasyon",
    "description": "Ter testi: ter kaybı (L) = seans öncesi kilo − seans sonrası kilo + seansta içilen sıvı − (girildiyse) idrar; ter oranı (L/saat) = ter kaybı / seans süresi. Kilolar kg, sıvı L (1 kg ≈ 1 L).",
    "value": {
      "formula": "pre_kg - post_kg + fluid_l - urine_l",
      "rate": "loss_l / duration_h",
      "urine_default": 0,
      "unit": "L/saat"
    },
    "appliesTo": "seans kaydına bağlı ter testi; seans süresi seanstan",
    "notes": "Formül NATA bildirgesinin ter oranı denkleminden (mcdermott-2017, tam metin); tartıyla ter oranı tahmini ACSM bildirgesinde de var (sawka-2007). Basketbolda maç başına ter kaybı 1-4,6 L arasında değişti (osterberg-2009): kişisel test bu yüzden. Ter testi kişisel ve koşula bağlı bir ölçüm; farklı sıcaklık ve seans türünde tekrarlanır.",
    "sources": [
      "mcdermott-2017",
      "sawka-2007",
      "osterberg-2009"
    ]
  },
  {
    "id": "toparlanma-bant",
    "module": "toparlanma",
    "description": "Kişisel bant: son 7 günün ortalaması, ondan hemen önceki 28 günün günlük değerlerinin ortalaması ± 0,5 SD ile karşılaştırılır. Bandın altı, içi, üstü.",
    "value": {
      "rolling_days": 7,
      "baseline_days": 28,
      "sd_multiplier": 0.5,
      "metrics": [
        "hrv",
        "sleep_hr"
      ]
    },
    "appliesTo": "HRV (ln) ve uyku nabzı (atım/dk, nabiz-olcu); her gün yeniden hesaplanır",
    "notes": "Çalışmalar 7 günlük ortalamayı 3-4 haftalık sabit bir başlangıç döneminden hesaplanan ortalama ± 0,5 SD ile karşıladı ve referansı dönem ortasında güncelledi (manresa-rocamora-2021). Sürekli kullanımda referans her gün kayar; 7 günlük pencereyle çakışmaz, böylece bu haftaki düşüş bandı aşağı çekmez. SD örneklem SD'si (n − 1). Uyku nabzına aynı yöntem uygulanır: anlamlı değişim kişisel günden güne oynamanın kesri (buchheit-2014). Kaynaklar dayanıklılık sporcularından; basketbola aktarım bir varsayımdır.",
    "sources": [
      "manresa-rocamora-2021",
      "vesterinen-2016",
      "buchheit-2014",
      "duking-2021"
    ]
  },
  {
    "id": "toparlanma-veri-yeterliligi",
    "module": "toparlanma",
    "description": "Ortalama ve bant için en az veri: 7 günlük pencerede en az 3 değer, 28 günlük başlangıç penceresinde en az 12 değer (haftada 3). Daha azsa sonuç üretilmez, 'veri yetersiz' gösterilir.",
    "value": {
      "rolling_min_values": 3,
      "baseline_min_values": 12
    },
    "appliesTo": "HRV, uyku nabzı ve 7 gecelik uyku ortalaması",
    "notes": "plews-2014 haftalık HRV ortalaması için en az 3 geçerli ölçüm öneriyor; başlangıç penceresi için haftada 3 × 4 hafta. Aynı alt sınır uyku nabzı ve uyku ortalamasına da uygulanır (doğrudan kaynak yok; tutarlılık için).",
    "sources": [
      "plews-2014"
    ]
  },
  {
    "id": "toparlanma-yontemi-kanit",
    "module": "toparlanma-yontemi",
    "description": "Koç toparlanma yöntemi sorularını (ör. soğuk su / buz banyosu) yalnız kaynağın söylediği kadarıyla yanıtlar: soğuk suyun en tutarlı etkisi kısa vadede hissedilen kas ağrısında; performans ve inflamasyon için tutarlı yarar gösterilmedi. Kontrast su (sıcak-soğuk dönüşümlü) algılanan zorlanmayı azaltabilir; kas ağrısında ve CK'da etkisi gösterilmedi, kanıt zayıf. Sıcaklık, süre ya da sıklık reçetesi verilmez. Kaynağı olmayan yöntemde koç 'kaynak yok' der.",
    "appliesTo": "koçta toparlanma yöntemi sorusu (soru-cevap, karar 0037); uygulamada sayı ya da eşik yok",
    "notes": "Şemsiye derleme (liang-2026, 14 derleme): derlemeler aynı çalışmaları tekrar kullandığı için ağrı bulgusunun tutarlılığı abartılı görünüyor; derlemelerin yöntem kalitesi düşük ya da çok düşük. Çalışmalardaki sıcaklık ve süreler betimleyici, reçete değil. Literatür taraması 2026-11-01'den kullanıcı onayıyla (2026-11-05). Kontrast su için liang-2026b (10 çalışma, 199 sporcu; zorlanmada kesinlik düşük, ağrıda çok düşük); literatür taraması 2026-12-02'den kullanıcı onayıyla (2026-12-03).",
    "sources": [
      "liang-2026",
      "liang-2026b"
    ]
  },
  {
    "id": "uyku-kisa",
    "module": "toparlanma",
    "description": "Son 7 gecenin ortalama uyku süresi (uykuda geçen dakika, şekerlemeler hariç) 7 saatin altındaysa uyku 'kısa'.",
    "value": {
      "min_hours": 7,
      "rolling_nights": 7,
      "unit": "saat"
    },
    "appliesTo": "Google Health uyku oturumları (sleep_sessions.minutes_asleep, şekerleme olmayanlar; bitiş gününe göre)",
    "notes": "walsh-2021 sporcularda alışkanlık haline gelmiş kısa uykuyu gecede 7 saatten az olarak tanımlıyor ve herkese aynı süreyi önermek yerine kişisel ihtiyacı öneriyor. Kişisel uyku ihtiyacı henüz ölçülmüyor; 7 saat bu yüzden alt sınır olarak kullanılır. Tek gece değil ortalama okunur.",
    "sources": [
      "walsh-2021"
    ],
    "profile": {
      "sport": [
        "basketbol"
      ]
    }
  },
  {
    "id": "uyku-kisa-fitness",
    "module": "toparlanma",
    "description": "Son 7 gecenin ortalama uyku süresi (uykuda geçen dakika, şekerlemeler hariç) 7 saatin altındaysa uyku 'kısa'.",
    "value": {
      "min_hours": 7,
      "rolling_nights": 7,
      "unit": "saat"
    },
    "appliesTo": "Google Health uyku oturumları (sleep_sessions.minutes_asleep, şekerleme olmayanlar; bitiş gününe göre)",
    "notes": "Fitness profilinde sporcuya özgü kaynak yerine genel yetişkin konsensüsü: yetişkinde düzenli olarak gecede 7 saat ve üstü (watson-2015, 18-60 yaş, tam metin); yetişkin aralığı 7-9 saat (hirshkowitz-2015). Değer sporcu sürümüyle aynı (7 saat, 7 gecelik ortalama). Kişisel uyku ihtiyacı ölçülmediği için 7 saat alt sınır olarak kullanılır.",
    "sources": [
      "watson-2015",
      "hirshkowitz-2015"
    ],
    "profile": {
      "sport": [
        "fitness"
      ]
    }
  },
  {
    "id": "yuk-artis-notu",
    "module": "yuk",
    "description": "Oran 1,5 veya üstündeyse bilgi notu: 'Bu hafta yük alıştığın seviyenin belirgin üstünde.' Tahmin olarak etiketlenir; sakatlık tahmini değildir. Düşük oran için not veya renk yok.",
    "value": {
      "ratio_min": 1.5,
      "label": "tahmin"
    },
    "appliesTo": "yuk-orani hesaplanabildiğinde, bugün",
    "notes": "1,5, çalışmaların 'yüksek oran' için en sık kullandığı alt sınır (gabbett-2016, maupin-2020); ani yük artışları uzlaşı metinlerinde risk etkeni (soligard-2016). Eşik başka takım sporlarından; basketbolda oran eşikleri doğrulanmadı (chan-2024; weiss-2017 belirsiz, ferioli-2020 ilişki yok). Bu yüzden not bir uyarı ya da risk tahmini değil, 'alıştığından belirgin fazla' bilgisidir (karar 0025).",
    "sources": [
      "gabbett-2016",
      "maupin-2020",
      "andrade-2020",
      "soligard-2016",
      "ding-2026",
      "chan-2024",
      "weiss-2017",
      "ferioli-2020",
      "impellizzeri-2020",
      "impellizzeri-2021"
    ],
    "profile": {
      "sport": [
        "basketbol"
      ]
    }
  },
  {
    "id": "yuk-artis-notu-fitness",
    "module": "yuk",
    "description": "Fitness profilinde 'Bu hafta yük alıştığın seviyenin belirgin üstünde' notu gösterilmez. Yük ve yük oranı yine hesaplanır ve gösterilir; yalnız not ve renk çıkmaz.",
    "value": {
      "shown": false
    },
    "appliesTo": "yuk-orani hesaplanabildiğinde, fitness profili",
    "notes": "Sabit bir haftalık artış kuralı rekreasyonel bireyde sakatlığı önlemedi (buist-2007, randomize çalışma, acemi koşucular) ve artış eşiğinin genel sakatlıkla ilişkisi gösterilemedi (nielsen-2014). Oran eşiklerinin dayandığı akut / kronik oran yönteminin kendisi tartışmalı (impellizzeri-2020). Sporcu sürümündeki 1,5 takım sporlarından geliyor; fitness'a aktarılmadı.",
    "sources": [
      "buist-2007",
      "nielsen-2014",
      "impellizzeri-2020"
    ],
    "profile": {
      "sport": [
        "fitness"
      ]
    }
  },
  {
    "id": "yuk-ewma",
    "module": "yuk",
    "description": "Akut ve kronik yük üstel ağırlıklı ortalama (EWMA) ile: bugünkü = günlük yük × λ + (1 − λ) × dünkü; λ = 2 / (N + 1); akut N = 7, kronik N = 28 gün.",
    "value": {
      "acute_n": 7,
      "chronic_n": 28,
      "lambda": "2/(N+1)",
      "unit": "AU/gün"
    },
    "appliesTo": "yuk-gunluk serisi; ilk kayıt gününden başlar",
    "notes": "EWMA kayan ortalamadan daha duyarlı bulundu (murray-2017, griffin-2019). Formül williams-2017'de; mektup açık erişimde olmadığı için ren-2024 tam metninden doğrulandı. Başlangıç değeri kaynaklarda tanımlı değil; HoopLab ağırlıkları ilk kayıt gününden itibaren normalleştirir (ağırlıklar toplamı 1), yani kayıt öncesi günleri 0 saymaz. Yeterince uzun geçmişte bu, özyinelemeli formülle aynı sonucu verir (karar 0025).",
    "sources": [
      "williams-2017",
      "ren-2024",
      "murray-2017",
      "griffin-2019",
      "andrade-2020"
    ]
  },
  {
    "id": "yuk-gunluk",
    "module": "yuk",
    "description": "Günlük yük = o günün (sporcunun yerel günü) seans yüklerinin toplamı. Seans kaydı olmayan gün 0 yük sayılır.",
    "value": {
      "formula": "sum(session_load)",
      "rest_day_value": 0,
      "unit": "AU"
    },
    "appliesTo": "ilk seans kaydının olduğu günden bugüne her gün",
    "notes": "Dinlenme günü yükün parçasıdır; monotonluk ve ortalamalar 0 yüklü günlerle hesaplanır (foster-1998). Uygulama kaydedilmemiş bir seansı dinlenme gününden ayıramaz; etiketlenmemiş saat oturumları yük bölümünde sayılır ve etiketlemeye bağlanır (karar 0025). İlk kayıttan önceki günler bilinmiyor sayılır, 0 sayılmaz.",
    "sources": [
      "bourdon-2017",
      "foster-1998",
      "haddad-2017"
    ]
  },
  {
    "id": "yuk-haftalik",
    "module": "yuk",
    "description": "Son 7 günün toplam yükü, ondan önceki 7 günün toplamı ve haftadan haftaya değişim; son 28 günün haftalık ortalaması (28 günlük toplam / 4). Yalnız gösterilir, eşik yok.",
    "value": {
      "week_days": 7,
      "average_weeks": 4,
      "unit": "AU"
    },
    "appliesTo": "bugün dahil son 7 / 14 / 28 gün; pencerenin tamamı ilk kayıttan sonraysa hesaplanır",
    "notes": "1 hafta / 4 hafta penceresi akut / kronik yük çalışmalarında en yaygın olanı (andrade-2020). Haftadan haftaya değişim basketbolda incelenmiş ama sakatlıkla ilişkili bulunmamış bir gösterge (ferioli-2020); bu yüzden eşiği ve rengi yok.",
    "sources": [
      "andrade-2020",
      "ferioli-2020",
      "weiss-2017"
    ]
  },
  {
    "id": "yuk-monotonluk",
    "module": "yuk",
    "description": "Monotonluk = son 7 günün günlük yük ortalaması / standart sapması (örneklem SD'si, 0 yüklü günler dahil). Gerilim = son 7 günün toplam yükü × monotonluk. Yalnız gösterilir, eşik yok.",
    "value": {
      "window_days": 7,
      "sd": "sample",
      "threshold": null
    },
    "appliesTo": "son 7 gün ilk kayıttan sonraysa; SD 0 ise (her gün aynı yük) hesaplanmaz",
    "notes": "Foster eşikleri sporcuya özgü buldu, evrensel değer vermedi; sık anılan '2'nin üstü' eşiği doğrulanmış bir kaynakta bulunamadı, kullanılmaz. SD türü kaynaklarda yazmıyor; örneklem SD'si (n − 1) seçildi. Kişisel geçmişe göre yorum ileride, haftalar biriktikçe.",
    "sources": [
      "foster-1998",
      "haddad-2017"
    ]
  },
  {
    "id": "yuk-orani",
    "module": "yuk",
    "description": "Akut / kronik oran = akut EWMA / kronik EWMA. Sakatlık riski olarak değil, 'bu hafta alıştığın seviyenin kaç katı' bağlamı olarak gösterilir. İlk kayıttan bu yana en az 28 gün geçmeden ve kronik yük 0 iken hesaplanmaz.",
    "value": {
      "formula": "ewma_acute / ewma_chronic",
      "min_history_days": 28
    },
    "appliesTo": "bugün",
    "notes": "En güncel meta-analiz oranı tek başına tahmin aracı değil, bağlam göstergesi olarak okumayı öneriyor (ding-2026). Oranın nedensel kanıtı yok ve istatistik sorunları var (lolli-2017, impellizzeri-2020, impellizzeri-2021); bu yüzden 'güvenli bölge' rengi ve risk dili yok. En az geçmiş kronik pencerenin uzunluğu (N = 28).",
    "sources": [
      "williams-2017",
      "andrade-2020",
      "ding-2026",
      "impellizzeri-2020",
      "impellizzeri-2021",
      "lolli-2017"
    ]
  }
];
