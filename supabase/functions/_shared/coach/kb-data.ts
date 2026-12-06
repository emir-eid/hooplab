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
    "id": "al-saad-2026",
    "title": "Systematic review of undeclared prohibited substances and pharmacological adulterants in dietary supplements: prevalence, detection, and risks in sport",
    "authors": [
      "Al-Saad N",
      "Aljaal S",
      "Alessa J",
      "Santhosh ME"
    ],
    "year": 2026,
    "type": "systematic-review",
    "doi": "10.3389/fspor.2026.1740663",
    "pmid": "41908212",
    "journal": "Frontiers in Sports and Active Living",
    "population": "Piyasadaki takviyeleri laboratuvarda analiz eden çalışmalar; PRISMA ile 12.031 kayıttan 44 çalışma",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Analiz edilen ticari takviyelerin yaklaşık onda biri ile yedide biri, etikette yazmayan yasaklı madde veya onaysız farmakolojik madde içeriyor.\n- Bulunan maddeler çoğunlukla uyarıcılar ve anabolik ajanlar.\n- Kontaminasyon en sık pre-workout, kilo verme ve kas yapma ürünlerinde görülüyor.\n- Yazarlar, istemeden doping riskini azaltmak için daha sıkı üretim standartları, daha geniş analiz ve sporcu eğitimi öneriyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 9-15 | % | Test edilen ticari takviyelerde yasaklı veya onaysız madde bulunma oranı, çalışmalar genelinde yaklaşık band (özet) |\n\n## Sınırlılıklar\n\n- Meta-analiz değil; oran bandı havuzlanmış bir tahmin değil, çalışmaların özetlenmesi.\n- Dahil edilen çalışmaların tasarımları çok farklı; yazarlar heterojenliği kendileri sınırlılık olarak belirtiyor.\n- Oran, ürün seçimine (yüksek riskli kategorilerin ağırlığı) ve ülkeye göre değişir; tek bir ürünün riski olarak okunmamalı.\n- Yazarlar çıkar çatışması bildirmiyor.\n- Tam metin okundu (PMC13021601); ilgili bölümler hedefli okundu, 9-15 bandı metinde yalnız özette geçiyor."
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
    "id": "alf-2013",
    "title": "Ubiquinol supplementation enhances peak power production in trained athletes: a double-blind, placebo controlled study",
    "authors": [
      "Alf D",
      "Schmidt ME",
      "Siebrecht SC"
    ],
    "year": 2013,
    "type": "rct",
    "doi": "10.1186/1550-2783-10-24",
    "pmid": "23627788",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "Olimpiyat hazırlığındaki genç Alman sporcular (kano, kürek, yüzme, hokey, golf, atletizm), n=100 (53 erkek, 47 kadın), yaş 19,9 ± 2,3",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Altı hafta boyunca günde 300 mg ubikinol (CoQ10'un indirgenmiş formu) alan sporcularda bisiklet ergometresinde ölçülen güç, plasebo grubundan biraz daha fazla arttı.\n- Her iki grup da antrenmanla gelişti; ubikinolün ek katkısı küçük.\n- Çalışma sporcuların olağan antrenmanı ve beslenmesi sürerken yapıldı (diyet kontrolü yok).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 300 | mg/gün | Denenen ubikinol dozu, 6 hafta (5 × 60 mg kapsül; tam metin) |\n| +0,08 | W/kg | Ubikinol ile plasebo arasındaki güç artışı farkı (p<0,03) |\n| +2,5 | % | Aynı farkın yüzde karşılığı |\n| 100 | kişi | Örneklem |\n\n## Sınırlılıklar\n\n- Çalışma ubikinol üreticisi (Kaneka Pharma Europe) ve kapsül üreticisi (Capsugel) tarafından finanse edilmiş (tam metin, \"Competing interests\").\n- Ölçülen değer 4 mmol laktat eşiğindeki güç; maksimum sprint veya sıçrama ölçülmedi.\n- Sporcu meta-analizleri (lu-2026, deng-2025) bu tekil olumlu bulguyu genel olarak doğrulamıyor.\n- Takım sporu ve basketbol yok.\n- Tam metin okundu (PMC3661336)."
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
    "id": "andres-2017",
    "title": "Creatine and creatine forms intended for sports nutrition",
    "authors": [
      "Andres S",
      "Ziegenhagen R",
      "Trefflich I",
      "Pevny S",
      "Schultrich K"
    ],
    "year": 2017,
    "type": "narrative-review",
    "doi": "10.1002/mnfr.201600772",
    "pmid": "28019093",
    "journal": "Molecular Nutrition & Food Research",
    "population": "Kreatin monohidrat ve diğer kreatin formları üzerine insan çalışmalarının güvenlik odaklı derlemesi; yazarlar Alman Federal Risk Değerlendirme Enstitüsü (BfR) ve Köln Alman Spor Üniversitesi Biyokimya Enstitüsünden",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kreatin takviyesinde ara sıra mide-bağırsak şikayeti, kas krampı ve kilo artışı bildiriliyor.\n- Kreatin monohidratı değerlendiren birçok resmi kurum, sağlıklı yetişkinde (hamile ve emziren kadınlar hariç) günde 3 g alımın güvenlik kaygısı doğurmasının olası olmadığı sonucuna varmış.\n- Monohidrat dışındaki formların (piruvat, sitrat, malat, etil ester, fosfat, orotat, magnezyum şelat vb.) güvenlik verisi sınırlı; günde 3 g ile çoğunun kaygı doğurması beklenmiyor, ama kreatin orotat, kreatin fosfat ve magnezyum kreatin şelat için ayrıca güvenlik soruları tartışılıyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 3 | g/gün | Resmi kurum değerlendirmelerine göre sağlıklı yetişkinde güvenlik kaygısı beklenmeyen kreatin alımı (bir üst sınır değil; daha yüksek dozların güvensiz olduğu anlamına gelmez) |\n\n## Sınırlılıklar\n\n- Resmi bir kurum görüşü değil, resmi kurum çalışanlarının yazdığı derleme; aktardığı kurum görüşleri (ör. EFSA 2004) ayrıca okunmadı.\n- 3 g/gün bir üst sınır (UL) değil; spor beslenmesinde yaygın 3-5 g/gün aralığının alt ucu.\n- Performans etkinliğini değerlendirmiyor.\n- Yazarlarda sektör bağlantısı yok (kamu kurumu).\n- Yalnız özet okundu (tam metin kapalı); sayı yalnız özetten."
  },
  {
    "id": "antonio-2021",
    "title": "Common questions and misconceptions about creatine supplementation: what does the scientific evidence really show?",
    "authors": [
      "Antonio J",
      "Candow DG",
      "Forbes SC",
      "Gualano B",
      "Jagim AR",
      "Kreider RB"
    ],
    "year": 2021,
    "type": "narrative-review",
    "doi": "10.1186/s12970-021-00412-w",
    "pmid": "33557850",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "Sporcular, egzersiz yapan bireyler, yaşlılar ve hasta grupları üzerine yapılmış çalışmaların derlemesi (11 uzmandan oluşan ISSN yazar grubu); tek bir örneklem yok",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kreatin monohidrat önerilen dozlarda iyi tolere ediliyor; böbrek hasarı, saç dökülmesi, susuzluk ve kramp gibi yaygın iddialar kanıtla desteklenmiyor.\n- Yükleme fazı zorunlu değil: düşük günlük doz da kastaki kreatin deposunu artırıyor, yalnız doygunluğa daha geç (yaklaşık 4 hafta) ulaşılıyor.\n- Yükleme fazı ilk günlerde vücut suyunu artırıyor; bu, kilonun kısa sürede 1-3 kg artmasının ana sebebi.\n- Yüklemenin ardından günlük sürdürme dozuna geçiliyor; hangi yolun seçileceği sporcunun hedefine ve takvimine bağlı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 3-5 | g/gün | Önerilen günlük doz (sürdürme veya yüklemesiz kullanım) |\n| 0,1 | g/kg/gün | Vücut ağırlığına göre önerilen günlük doz |\n| 20-25 | g/gün | Yükleme fazı, gün içine bölünmüş (ör. 4-5 kez 5 g) |\n| 0,3 | g/kg/gün | Vücut ağırlığına göre yükleme dozu |\n| 5-7 | gün | Yükleme fazının süresi |\n| 4 | hafta (en az) | Yüklemesiz 3-5 g/gün ile benzer kas doygunluğuna ulaşma süresi |\n| 1-3 | kg | Yükleme fazında (20 g/gün, 5-7 gün) tipik kilo artışı, çoğu su |\n\n## Sınırlılıklar\n\n- Sistematik derleme değil; uzman grubunun anlatı türü derlemesi.\n- Yazarların büyük çoğunluğu kreatin üreticisi bir şirketin (Alzchem) bilim kurulunda yer alıyor veya endüstri destekli araştırma yapmış; ilk yazar ISSN'in yöneticisi.\n- Basketbola veya takım sporuna özgü bir analiz yok.\n- 3-5 g/gün ve 0,1 g/kg/gün özetten; yükleme dozları, süreleri, 4 haftalık süre ve 1-3 kg kilo artışı tam metinden alındı.\n- Tam metin okundu (PMC7871530)."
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
    "id": "ashtary-larky-2026",
    "title": "Creatine supplementation in soccer players: a systematic review",
    "authors": [
      "Ashtary-Larky D",
      "Candow DG",
      "Antonio J",
      "Quiceno C",
      "Angelini F"
    ],
    "year": 2026,
    "type": "systematic-review",
    "doi": "10.1080/15502783.2026.2735569",
    "pmid": "42826085",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "Her yaş ve düzeyde kadın ve erkek futbolcular; 41 çalışma (28 randomize paralel, 2 randomize çapraz, 11 randomize olmayan / doğrulanamayan kontrollü çalışma)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Futbol gibi tekrarlı sprint, sıçrama ve ivmelenme içeren sporlarda kreatin mantıklı bir aday, ama futbola özgü çalışmaların sonuçları tutarsız.\n- Bazı çalışmalarda tekrarlı sprint, anaerobik güç ve kuvvette olumlu sonuç var; dikey sıçrama ve teknik becerilerde sonuç karışık; yön değiştirme ve dayanıklılıkta tutarlı bir yarar yok.\n- Toparlanma ve yorgunluk çıktıları büyük ölçüde etkisiz ya da tutarsız.\n- Vücut ağırlığı sık artıyor, özellikle yüklemeden sonra; yağsız kütle artışı kanıtı sınırlı.\n- Kanıt kesinliği (GRADE) performans, vücut kompozisyonu ve toparlanma alanlarının hepsinde \"çok düşük\"; çalışmalar farklı olduğu için meta-analiz yapılmadı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 41 | çalışma | Derlemeye giren futbol çalışması (45 rapor) |\n| çok düşük | GRADE | Performans, vücut kompozisyonu ve toparlanma alanlarında kanıt kesinliği |\n\n## Sınırlılıklar\n\n- Nitel sentez; etki büyüklüğü hesaplanmadı.\n- Çalışmaların bir kısmı randomize değil; örneklemler küçük; amatör, genç ve profesyonel oyuncular karışık.\n- Futbol, basketbola en yakın çok çalışılmış takım sporu ama aktarım dolaylı.\n- Çıkar çatışması: Candow kreatin üreticilerinin (Alzchem, Create, Iovate) bilim kurulunda; Antonio ISSN'in kurucusu ve kreatin markalarına danışman; ilk yazar beslenme sektöründe çalışıyor. Buna rağmen sonuç temkinli.\n- Tam metin okundu (PMC13644428)."
  },
  {
    "id": "aussieker-2023",
    "title": "Collagen Protein Ingestion during Recovery from Exercise Does Not Increase Muscle Connective Protein Synthesis Rates",
    "authors": [
      "Aussieker T",
      "Hilkens L",
      "Holwerda AM",
      "Fuchs CJ",
      "Houben LHP"
    ],
    "year": 2023,
    "type": "rct",
    "doi": "10.1249/MSS.0000000000003214",
    "pmid": "37202878",
    "journal": "Medicine & Science in Sports & Exercise",
    "population": "Rekreasyonel sporcular, n=45 (30 erkek, 15 kadın); tek direnç antrenmanı sonrası 30 g whey, 30 g kolajen veya plasebo",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Direnç antrenmanından sonra alınan whey proteini kas lifi proteini yapımını plaseboya göre artırdı; aynı miktarda kolajen artırmadı.\n- Kastaki bağ dokusu proteini yapımını ne whey ne kolajen plaseboya göre anlamlı biçimde artırdı.\n- Kolajen, kas yapımını başlatan lösin ve esansiyel (vücudun yapamadığı) amino asitler bakımından whey'den çok daha fakir; kanda lösin artışı whey'de daha büyüktü.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 30 | g | Antrenman sonrası tek doz whey veya kolajen (tam metin) |\n| 3,00 / 0,79 | g | 30 g'daki lösin: whey / kolajen (tam metin, içerik tablosu) |\n| 13,13 / 4,63 | g | 30 g'daki esansiyel amino asit toplamı: whey / kolajen (tam metin, içerik tablosu) |\n| 0,040-0,041 / 0,036 / 0,032 | %/saat | Kas lifi proteini yapım hızı: whey / kolajen / plasebo; yalnız whey plasebodan farklı (özette 0,041, sonuçlar bölümünde 0,040) |\n\n## Sınırlılıklar\n\n- Tek antrenman sonrası 5 saatlik ölçüm; uzun dönem kas kazancı ölçülmedi.\n- Rekreasyonel sporcular; elit sporcu değil.\n- Laboratuvar başkanı, kolajen üreten firmalar (Gelita, PB Leiner) dahil şirketlerden araştırma fonu ve danışmanlık aldığını beyan ediyor (tam metin).\n- Tam metin okundu (PMC10487367)."
  },
  {
    "id": "avula-2025",
    "title": "A Comparison of British and US Pharmacopoeia Standards for Quality of Ashwagandha Dietary Supplements in Commerce",
    "authors": [
      "Avula B",
      "Katragunta K",
      "Tatapudi KK",
      "Wang YH",
      "Chittiboyina AG"
    ],
    "year": 2025,
    "type": "cross-sectional",
    "doi": "10.1002/ptr.70148",
    "pmid": "41386716",
    "journal": "Phytotherapy Research",
    "population": "Satıştaki 25 ashwagandha takviyesi ve bitki örnekleri; laboratuvar analizi (HPLC)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Satıştaki ashwagandha takviyelerinin içerik kalitesi çok değişken; ürünlerin önemli bir kısmı İngiliz ve ABD farmakopesi (resmi kalite kitabı) standartlarını karşılamıyor.\n- Başarısızlığın ana nedeni ürünlerde kök yerine kısmen yaprak bulunması; geleneksel kullanım yalnız köktür.\n- Yaprak içeriği çoğu zaman etikette belirtilmemiş; yazarlar kaynak doğrulaması ve daha sıkı kalite denetimi istiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 10 / 25 | ürün | İki farmakope standardını birden karşılayan ürün sayısı (yalnız özetten) |\n| 2 | ürün | Kökten yapıldığı doğrulanabilen ürün sayısı (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Özetteki ifadeden \"kökten yapıldığı doğrulanan 2 ürün\" sayısının 25 ürünün tamamına mı yoksa standartları karşılayan 10 ürüne mi ait olduğu net değil; katalogda yalnız 10/25 sayısı kullanılmalı.\n- Ürünlerin hangi ülkeden alındığı özette yazmıyor; doping maddesi ya da ağır metal taraması yapılmamış, yalnız bitkinin kendi bileşenleri ölçülmüş.\n- Yazarlar çıkar çatışması beyan etmemiş; bjornsson-2020'deki ürün analizlerini yapan ekip.\n- Yalnız özet okundu (PMC kaydında yalnız özet var)."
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
    "id": "baker-2020",
    "title": "Physiological mechanisms determining eccrine sweat composition",
    "authors": [
      "Baker LB",
      "Wolfe AS"
    ],
    "year": 2020,
    "type": "narrative-review",
    "doi": "10.1007/s00421-020-04323-7",
    "pmid": "32124007",
    "journal": "European Journal of Applied Physiology",
    "population": "Ekrin ter bileşimi üzerine fizyoloji derlemesi; sağlıklı kişiler ve sporcular",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Terde magnezyum ve çinko, sodyum ve klora göre çok düşük (mikromolar düzeyde) konsantrasyonlarda bulunur.\n- Eksikliği olmayan sağlıklı kişilerde besinle alınan çinko, demir, kalsiyum ve bakır miktarı terdeki konsantrasyonu değiştirmiyor.\n- Antrenmanın terdeki eser element ve vitamin konsantrasyonunu değiştirdiğine dair bilgi yok denecek kadar az.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0,02-0,40 | mmol/L | Terde magnezyum konsantrasyonu aralığı (tam metin, Tablo 1) |\n| yaklaşık 0,5-10 | mg/L | Aynı aralığın mg karşılığı (Mg mol kütlesi 24 g/mol ile bizim çevirimiz) |\n| 0,7-0,95 | mmol/L | Plazmada magnezyum (karşılaştırma; tam metin, Tablo 1) |\n| 0,1-20 | µmol/L | Terde çinko konsantrasyonu aralığı (tam metin, Tablo 1) |\n\n## Sınırlılıklar\n\n- Anlatı derlemesi; aralıklar farklı yöntemli çalışmalardan derlenmiş.\n- Yazarlar Gatorade Sports Science Institute (PepsiCo) çalışanı; spor içeceği üreticisiyle bağ.\n- Tam metin okundu (PMC7125257)."
  },
  {
    "id": "balshaw-2022",
    "title": "The effect of specific bioactive collagen peptides on function and muscle remodeling during human resistance training",
    "authors": [
      "Balshaw TG",
      "Funnell MP",
      "McDermott E",
      "Maden-Wilkinson TM",
      "Abela S"
    ],
    "year": 2022,
    "type": "rct",
    "doi": "10.1111/apha.13903",
    "pmid": "36433662",
    "journal": "Acta Physiologica",
    "population": "Sağlıklı genç erkekler, n=39 (kolajen 19, plasebo 20); 15 hafta, haftada 3 alt vücut direnç antrenmanı (balshaw-2023 ile aynı kohort)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Antrenman boyunca her gün kolajen peptidi alan grupta uyluk ön kası (kuadriseps) ve antrenen kasların toplam hacmi (MRI) plaseboya göre biraz daha fazla arttı.\n- Maksimal kuvvet artışı (izometrik ve 1 tekrar maksimum) iki grupta aynıydı.\n- Elektrikle uyarılan kasılma kuvveti ve bir kasın lif açısı kolajen grubunda daha fazla arttı; diğer kaslarda fark yok.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 15 | g/gün | Kolajen peptidi dozu, her gün (tam metin) |\n| 15 | hafta | Antrenman ve takviye süresi (tam metin) |\n| +15,2 / +10,3 | % | Kuadriseps hacmi artışı: kolajen / plasebo (p = 0,032; tam metin) |\n| +15,7 / +11,4 | % | Antrenen kasların toplam hacim artışı: kolajen / plasebo (p = 0,026; tam metin) |\n\n## Sınırlılıklar\n\n- Katılımcılar sağlıklı genç erkekler; elit sporcu değil.\n- Kas hacmi farkı orta büyüklükte; kuvvete yansımadı.\n- Finansman Collagen Research Institute (Kiel); takviye üretici firmanın ürünleriydi (tam metin).\n- Düzeltme (erratum) yayımlandı: 10.1111/apha.13952; geri çekme değil.\n- Tam metin okundu (PMC10078466)."
  },
  {
    "id": "balshaw-2023",
    "title": "The Effect of Specific Bioactive Collagen Peptides on Tendon Remodeling during 15 wk of Lower Body Resistance Training",
    "authors": [
      "Balshaw TG",
      "Funnell MP",
      "McDermott EJ",
      "Maden-Wilkinson TM",
      "Massey GJ"
    ],
    "year": 2023,
    "type": "rct",
    "doi": "10.1249/MSS.0000000000003242",
    "pmid": "37436929",
    "journal": "Medicine & Science in Sports & Exercise",
    "population": "Sağlıklı, rekreasyonel aktif genç erkekler, n=39 (kolajen 19, plasebo 20); 15 hafta, haftada 3 alt vücut direnç antrenmanı",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Direnç antrenmanı süresince her gün kolajen peptidi alan grup ile plasebo grubu arasında patellar tendon kalınlığında (MRI ile ölçülen kesit alanı) fark çıkmadı.\n- Tendon sertliği, Young modülü (tendon dokusunun kendi sertliği), uzama ve gerinim de iki grupta benzer değişti; tendon antrenmanla iki grupta da güçlendi.\n- Yazarların sonucu: bu popülasyonda kolajen peptidi, antrenmanın tendonda yarattığı yeniden yapılanmayı artırmadı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 15 | g/gün | Kolajen peptidi dozu, her gün (yalnız özetten) |\n| 15 | hafta | Antrenman ve takviye süresi (yalnız özetten) |\n| 39 | kişi | Analiz edilen katılımcı (yalnız özetten) |\n| +17,3 / +20,9 | % | Patellar tendon sertliği artışı: kolajen / plasebo; gruplar arası fark yok (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Katılımcılar rekreasyonel aktif genç erkekler; elit sporcu veya tendinopati hastası değil.\n- Ölçülen tendon yapısı ve mekanik özellikler; sakatlık, ağrı veya performans ölçülmedi.\n- Aynı kohorttan yayımlanan kas makalesi (balshaw-2022) Collagen Research Institute (Kiel; üretici bağlantılı) tarafından finanse edildi ve takviye üretici firmanın ürünüydü; bu makalenin kendi finansman beyanı okunamadı. Üretici bağlantısına rağmen sonuç null.\n- Yalnız özet okundu (tam metin kapalı)."
  },
  {
    "id": "baltazar-martins-2019",
    "title": "Prevalence and patterns of dietary supplement use in elite Spanish athletes",
    "authors": [
      "Baltazar-Martins G",
      "Brito de Souza D",
      "Aguilar-Navarro M",
      "Muñoz-Guerra J",
      "Plata MdM"
    ],
    "year": 2019,
    "type": "cross-sectional",
    "doi": "10.1186/s12970-019-0296-5",
    "pmid": "31319850",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "İspanyol yüksek performans sporcuları, bireysel ve takım sporları, n=527 (346 erkek, 181 kadın); anket",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sporcuların üçte ikisi son bir yılda en az bir takviye kullanmış; kullananlar çoğunlukla birden fazla ürünü birlikte alıyor.\n- Kullananların önemli bir kısmı takviyelerini bir uzmana danışmadan kendisi düzenliyor.\n- Kullananların büyük çoğunluğu, bir ürünün güvenliğini ve kalitesini (doping riski dahil) kontrol edebileceği bir platform bilmiyor; çoğu takviyelerin üretici tarafından denetlendiğini düşünüyor.\n- Kullanılan takviyelerin bir kısmı IOC sınıflamasında kanıtı zayıf ürünler.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 64 | % | Son bir yılda en az bir takviye kullanan sporcu oranı (337 / 527) |\n| 3 (1-12) | ürün | Kullananlarda aynı dönemde kullanılan takviye sayısı, ortanca (aralık) |\n| 42 | % | Kullananlarda takviyeyi kimseye danışmadan kendi düzenleyenler |\n| 81 | % | Kullananlarda takviye güvenliğini / kalitesini kontrol edecek bir platform bilmeyenler |\n\n## Sınırlılıklar\n\n- Tek ülke, kendi bildirimine dayalı anket; basketbola ayrı sonuç yok.\n- Kullanım yaygınlığı yaş, cinsiyet, spor ve düzeye göre değişiyor.\n- Tam metin okundu (PMC6639916)."
  },
  {
    "id": "barforoush-2025",
    "title": "The Effect of Tart Cherry on Sleep Quality and Sleep Disorders: A Systematic Review",
    "authors": [
      "Barforoush F",
      "Ebrahimi S",
      "Abdar MK",
      "Khademi S",
      "Morshedzadeh N"
    ],
    "year": 2025,
    "type": "systematic-review",
    "doi": "10.1002/fsn3.70923",
    "pmid": "40964149",
    "journal": "Food Science & Nutrition",
    "population": "Genel popülasyon (sporcu değil); 7 girişimsel çalışma",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Yedi çalışmanın üçünde vişne tüketimi sonrası uyku süresi, uyku verimi veya uykuya dalma süresinde iyileşme bildirildi.\n- Üç çalışmada melatonin düzeyi arttı; iki çalışmada iltihap/oksidatif stres belirteçleri azaldı.\n- Yazarlar kanıtın sınırlı ve heterojen olduğunu, iyi tasarlanmış yeni denemeler gerektiğini vurguluyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Dozlar çalışmalar arasında çok farklı olduğundan, kaynak yalnız \"vişnenin uykuya etkisine dair kanıt sınırlı\" ifadesine dayanak olur.\n\n## Sınırlılıklar\n\n- Popülasyon sporcu değil.\n- Meta-analiz yapılmadı; çalışma sayısı az, doz ve süreler heterojen.\n- Daha düşük profilli bir dergi.\n- Yalnız özet okundu (PubMed özeti; açık erişim PMC12438961)."
  },
  {
    "id": "barsan-2023",
    "title": "Difference in Levels of Vitamin D between Indoor and Outdoor Athletes: A Systematic Review and Meta-Analysis",
    "authors": [
      "Bârsan M",
      "Chelaru VF",
      "Râjnoveanu AG",
      "Popa ȘL",
      "Socaciu AI"
    ],
    "year": 2023,
    "type": "meta-analysis",
    "doi": "10.3390/ijms24087584",
    "pmid": "37108748",
    "journal": "International Journal of Molecular Sciences",
    "population": "Salon ve açık alan sporcuları; 33 çalışmadan 93 örneklem, toplam n=5150 (çeşitli ülkeler, enlemler ve mevsimler)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Karıştırıcı etkenler hesaba katılmadan bakıldığında açık alan sporcularının D vitamini düzeyi salon sporcularından biraz yüksek, fark anlamlılık sınırında.\n- Aynı mevsim içinde kıyaslandığında salon ve açık alan sporcuları arasında anlamlı fark yok.\n- Mevsim, enlem ve köken birlikte modele girince salonda antrenman yapanlarda düzey yaklaşık 4,4 ng/mL düşük çıkıyor; yazarlar bu farkı küçük buluyor.\n- Yazarlara göre takviye ihtiyacı yalnız antrenmanın salonda ya da açık havada yapılmasına göre belirlenmemeli.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 5150 | sporcu | Havuzlanan toplam örneklem (33 çalışma) |\n| 3,73 | ng/mL | Düzeltmesiz analizde açık alan lehine fark (p = 0,052) |\n| 4,446 | ng/mL | Mevsim, enlem ve köken düzeltmeli modelde salon sporcularının daha düşük düzeyi |\n| 29,32 | ng/mL | Bütün sporcuların havuzlanmış ortalama 25(OH)D düzeyi |\n\n## Sınırlılıklar\n\n- Heterojenlik çok yüksek (I² yaklaşık %100); çok değişkenli model 6 belirleyiciyle kuruldu, yorum dikkat ister.\n- Kesitsel çalışmaların havuzu; takviye kullanımı, giyim ve güneş maruziyeti ölçülmedi.\n- Basketbola özgü alt analiz yok.\n- Sayılar tam metinde doğrulandı. Tam metin okundu (PMC10147028)."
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
    "id": "bischof-2024",
    "title": "Impact of Collagen Peptide Supplementation in Combination with Long-Term Physical Training on Strength, Musculotendinous Remodeling, Functional Recovery, and Body Composition in Healthy Adults: A Systematic Review with Meta-analysis",
    "authors": [
      "Bischof K",
      "Moitzi AM",
      "Stafilidis S",
      "König D"
    ],
    "year": 2024,
    "type": "meta-analysis",
    "doi": "10.1007/s40279-024-02079-0",
    "pmid": "39060741",
    "journal": "Sports Medicine",
    "population": "Sağlıklı yetişkinler (17 yaş üstü), çoğu sporcu değil; 19 RCT, toplam 768 katılımcı; kolajen peptidi çoğunlukla en az 8 hafta, antrenmanla birlikte",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Antrenmanla birlikte uzun süre her gün alınan kolajen peptidi yağsız kütle, tendon morfolojisi, kas mimarisi ve maksimal kuvvette küçük-orta düzeyde ek kazanç ile ilişkili.\n- Kas hasarı oluşturan egzersizden 48 saat sonra reaktif kuvvetin toparlanmasında da küçük bir yarar görülüyor.\n- Kanıt kesinliği vücut kompozisyonu için orta, tendon morfolojisi ve mekanik özellikleri için çok düşük, diğer çıktılar için düşük.\n- Yazarlar, tendon ve kas uyumu için mevcut gerekçenin en az 8 hafta süreyle günde 15 g olduğunu belirtiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 15 | g/gün | En sık kullanılan doz (12 çalışma) ve yazarların önerdiği gerekçe; en az 8 hafta (tam metin) |\n| 3-30 | g/gün | Dahil edilen çalışmalardaki doz aralığı (tam metin) |\n| 50, 80, 500 | mg | Üç çalışmada kolajenle birlikte verilen C vitamini miktarları (tam metin) |\n| 8 | hafta | Uzun süreli etkiler için en kısa kullanım süresi (özet ve tam metin) |\n| 0,67 | SMD | Tendon morfolojisi etki büyüklüğü; kesinlik çok düşük (özet) |\n| 0,19 | SMD | Maksimal kuvvet etki büyüklüğü (özet) |\n\n## Sınırlılıklar\n\n- Tendon çıktılarında kanıt kesinliği çok düşük; sonuçlar küçük örneklemli çalışmalara dayanıyor.\n- Yalnız iki çalışma çok antrenmanlı sporcularla yapılmış; basketbola özgü veri yok.\n- Ölçülen tendon yapısı ve kuvvet; sakatlık sıklığı ölçülmedi.\n- Tam metin okundu (PMC11561013)."
  },
  {
    "id": "bjornsson-2020",
    "title": "Ashwagandha-induced liver injury: A case series from Iceland and the US Drug-Induced Liver Injury Network",
    "authors": [
      "Björnsson HK",
      "Björnsson ES",
      "Avula B",
      "Khan IA",
      "Jonasson JG",
      "Ghabril M"
    ],
    "year": 2020,
    "type": "cross-sectional",
    "doi": "10.1111/liv.14393",
    "pmid": "31991029",
    "journal": "Liver International",
    "population": "Ashwagandha içeren takviyeye bağlanan karaciğer hasarı olguları; 5 hasta (İzlanda ve ABD DILIN)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Ashwagandha içeren takviyeler, başka nedenler dışlandıktan sonra karaciğer hasarıyla ilişkilendirilmiş; ürünlerde kimyasal analizle ashwagandha doğrulanmış, başka toksik madde bulunmamış.\n- Tablo genellikle kolestatik veya karışık tip; sarılık ve uzun süren kaşıntı ön planda.\n- Belirtiler kullanıma başladıktan birkaç hafta sonra ortaya çıkıyor; karaciğer yetmezliği gelişmemiş, testler aylar içinde normale dönmüş.\n- Yazarlar hasarın doza bağlı olabileceğini öne sürüyor, ama bu kesin değil.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 2-12 | hafta | Kullanıma başlamadan belirtilere kadar geçen süre |\n| 1-5 | ay | Karaciğer testlerinin normale dönme süresi (4 hasta) |\n| 450-1.350 | mg/gün | İzlanda olgularında etiketteki günlük doz (tam metin) |\n\n## Sınırlılıklar\n\n- Vaka serisi; yalnız 5 hasta, sıklık veya risk oranı hesaplanamaz.\n- 4 hasta başka takviyeler de kullanıyordu; birinde rhodiola da olası neden.\n- Dozlar etiketten alınmış, ölçülmemiş.\n- Tam metin okundu (PMC8041491)."
  },
  {
    "id": "black-2018",
    "title": "Adding omega‐3 fatty acids to a protein‐based supplement during pre‐season training results in reduced muscle soreness and the better maintenance of explosive power in professional Rugby Union players",
    "authors": [
      "Black KE",
      "Witard OC",
      "Baker D",
      "Healey P",
      "Lewis V"
    ],
    "year": 2018,
    "type": "rct",
    "doi": "10.1080/17461391.2018.1491626",
    "pmid": "29985775",
    "journal": "European Journal of Sport Science",
    "population": "20 profesyonel rugby oyuncusu (Super Rugby), 5 haftalık sezon öncesi kampı; plasebo kontrollü saha çalışması",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Günde iki kez içilen protein içeceğine balık yağı eklenen grupta, 5 haftanın sonunda alt vücut kas ağrısı plasebo grubuna göre daha iyi seyretti (orta düzeyde fark).\n- Dikey sıçrama (CMJ) tepe kuvveti balık yağı grubunda arttı, plasebo grubunda düştü (orta düzeyde fark).\n- 20. günden sonra öz bildirilen yorgunlukta orta düzeyde yarar görüldü; stres, ruh hali ve uykuda anlamlı bir etki yoktu.\n- Yazarlar bu sonucu maçlar arası süre kısa olduğunda toparlanmaya yardım olarak yorumluyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 20 | oyuncu | Örneklem (tam metin, kabul edilmiş el yazması) |\n| 5 | hafta | Takviye süresi (tam metin) |\n| 0,75 | SMD | Alt vücut kas ağrısındaki değişim farkı, 35. gün (tam metin) |\n| +4,6 / -3,4 | % | CMJ tepe kuvvetindeki değişim, balık yağı / plasebo, 35. gün (SMD 0,60) (tam metin) |\n| 551 + 551 | mg EPA + DHA | İçecekteki miktar (toplam omega-3 1.546 mg); günde iki içecek (tam metin) |\n\nGünlük toplam doz: Yöntem bölümü oyuncuların günde iki adet 200 mL içecek içtiğini ve plasebonun besin içeriğini \"200 mL başına\" verdiğini yazıyor. Omega-3 içeriği (1.546 mg omega-3; 551 mg EPA + 551 mg DHA) ise \"içecekler şunu içeriyordu\" diye birimsiz veriliyor. Özetteki \"1546 mg içeren takviye, günde iki kez\" ifadesiyle birlikte okunduğunda bu miktar büyük olasılıkla içecek başına; bu durumda günlük toplam yaklaşık 2,2 g EPA + DHA (3,1 g toplam omega-3) olur. Metin bunu açıkça söylemediği için günlük toplam katalogda kullanılmaz. Yaghoobi 2026 aynı çalışmayı \"yaklaşık 1,1 g/gün\" diye aktarıyor; bu, tek içeceğin miktarı olabilir.\n\n## Sınırlılıklar\n\n- Küçük örneklem (20 oyuncu); analiz tartışmalı \"magnitude-based inference\" yöntemiyle yapıldı (p değeri yerine \"muhtemelen yararlı\" olasılıkları).\n- Balık yağı protein, karbonhidrat ve yağ içeren hazır bir içecekle verildi; etki tek başına omega-3'e ayrıştırılamaz.\n- Ürün ticari bir balık yağlı içecekti (üretici yöntemde adıyla geçiyor); kabul edilmiş el yazmasında finansman bilgisi yok.\n- Tam metin okundu (Stirling Üniversitesi deposundaki kabul edilmiş el yazması; dergi sürümü değil)."
  },
  {
    "id": "blancquaert-2019",
    "title": "Predicting and Testing Bioavailability of Magnesium Supplements",
    "authors": [
      "Blancquaert L",
      "Vervaet C",
      "Derave W"
    ],
    "year": 2019,
    "type": "rct",
    "doi": "10.3390/nu11071663",
    "pmid": "31330811",
    "journal": "Nutrients",
    "population": "15 ticari magnezyum ürünü in vitro; in vivo faz A 10 sağlıklı erkek, faz B 30 sağlıklı yetişkin (15 erkek, 15 kadın), 18-50 yaş, rekreasyonel aktif; sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Piyasadaki 15 magnezyum ürünü arasında çözünme ve emilim farkı çok büyük; laboratuvar testleri insandaki emilimi doğru öngördü.\n- En iyi ürün magnezyum oksit + gliserofosfat tableti, en kötü ürün yalnız magnezyum oksit tableti çıktı. Yani aynı tuzu içeren ürünler arasında da formülasyon belirleyici.\n- Daha az elementel magnezyum içeren ama iyi çözünen ürün, daha fazla elementel magnezyum içeren kötü çözünen üründen daha çok emildi; çözünürlük, etiketteki elementel miktardan daha önemli.\n- Yazarlar, organik tuzların (ör. sitrat) inorganik tuzlardan (ör. oksit) genelde daha biyoyararlı olduğunu, ama oksidin birim ağırlıkta daha fazla elementel magnezyum taşıdığını hatırlatıyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| %60 | elementel Mg oranı | Magnezyum oksit: 750 mg MgO = 450 mg elementel Mg (tam metin) |\n| 196 / 450 | mg elementel Mg | İyi emilen ürün (oksit + gliserofosfat) / kötü emilen ürün (oksit) tablet içeriği (tam metin) |\n| +6,2 / +4,6 | % | Serum magnezyumunda en yüksek artış, iyi / kötü ürün (özet) |\n| 6,87 / 0,31 | mM·dk | Eğri altı alan, iyi / kötü ürün (özet) |\n| 250 / 350 | mg/gün | Takviye magnezyumu üst sınırı, Avrupa / ABD (tam metinde ikincil aktarım; birincil kaynak efsa-2024-mg) |\n\n## Sınırlılıklar\n\n- Tek doz, yalnız iki ürün; uzun süreli kullanım ve diğer formlar (glisinat, treonat vb.) test edilmedi.\n- Ürünleri bir üretici (Oystershell) sağladı; yazarlar üreticinin tasarım ve analizde rol almadığını belirtiyor.\n- Tam metin okundu (PMC6683096)."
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
    "id": "brendler-2025",
    "title": "Ashwagandha: Is It Safe? Part 1: A Regulatory Review",
    "authors": [
      "Brendler T",
      "Al-Mondhiry R",
      "Lang L",
      "Marles R",
      "Tallon M"
    ],
    "year": 2025,
    "type": "narrative-review",
    "doi": "10.1002/ptr.70151",
    "pmid": "41420287",
    "journal": "Phytotherapy Research",
    "population": "Ülkelerin ve AB'nin ashwagandha düzenlemeleri (insan çalışması değil)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Danimarka, kendi gıda enstitüsünün (DTU) 2020 risk değerlendirmesine dayanarak 2023'te ashwagandhayı gıda takviyelerinde yasakladı.\n- Hollanda (RIVM, Mart 2024) tüketicilere kullanmamayı önerdi ve 2025'te takviyelerde yasak önerisi yayımladı; Fransa (ANSES, Nisan 2024) tiroid, karaciğer veya kalp hastalığı olanlara, gebe ve emzirenlere, sedatif (sakinleştirici / uyku ilacı) kullananlara ve 18 yaş altına kullanmamayı önerdi.\n- AB gıda güvenliği kurumları başkanlarının çalışma grubu (HoA) Haziran 2024'te ashwagandhanın AB çapında yasaklanmasına götürebilecek süreci (Madde 8) önceliklendirmeyi önerdi.\n- Avustralya (TGA) Şubat 2024'te karaciğer bildirimleri üzerine uyarı yayımladı; ABD'de diyet takviyesi olarak satılıyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 2023 | yıl | Danimarka'nın takviyede yasakladığı yıl (tam metin) |\n| 2024 | yıl | ANSES ve RIVM uyarıları, HoA önerisi, TGA uyarısı (tam metin) |\n| 12 / 7 / 4 | bildirim | TGA'ya gelen karaciğer bildirimi / ashwagandhadan şüphelenilen / başka bileşenin sorumlu olmadığı düşünülen (tam metin) |\n| 10 | mg/gün | Polonya'nın koyduğu en yüksek günlük withanolid miktarı (tam metin) |\n\n## Sınırlılıklar\n\n- Yalnız olgusal düzenleyici bilgi için kullanılır; güvenlik yorumu için kaynak değildir. Metin düzenleyicilerin kararlarını eleştiren bir dil taşıyor.\n- Yazar bağlantıları: makalede \"çıkar çatışması yok\" yazıyor, ama yazarların bağlı olduğu kurumlar arasında takviye sanayisi derneği (Complementary Medicines Australia), bir sanayi hukuk bürosu (Amin Wasserman Gurnani LLP) ve bir düzenleme danışmanlığı şirketi (Legal Foods Ltd.) var.\n- Aktarılan kurum belgelerinin (DTU, ANSES, RIVM, HoA, TGA) kendilerinin DOI'si yok; bilgiler bu derleme üzerinden alınıyor.\n- Düzenlemeler hızlı değişiyor; bilgi makalenin yazıldığı tarihe (2025 sonu) ait.\n- Tam metin okundu (PMC13436186)."
  },
  {
    "id": "brien-2006",
    "title": "Bromelain as an adjunctive treatment for moderate-to-severe osteoarthritis of the knee: a randomized placebo-controlled pilot study",
    "authors": [
      "Brien S",
      "Lewith G",
      "Walker AF",
      "Middleton R",
      "Prescott P"
    ],
    "year": 2006,
    "type": "rct",
    "doi": "10.1093/qjmed/hcl118",
    "pmid": "17121765",
    "journal": "QJM",
    "population": "Orta-ağır diz osteoartriti olan hastalar, n=47 (31 tamamladı); çift kör, plasebo kontrollü pilot çalışma; sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- On iki hafta bromelain, diz ağrısı, sertlik ve işlevi ölçen WOMAC skorunda plasebodan farklı bir iyileşme sağlamadı.\n- Yaşam kalitesi (SF-36) ve alt ölçeklerde de fark yok; iki grup da işlev alt ölçeğinde benzer biçimde iyileşti.\n- Yan etkiler genellikle hafifti.\n- Yazarlar bromelaini bu hastalıkta ek tedavi olarak etkili bulmuyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 800 | mg/gün | Denenen bromelain dozu, 12 hafta |\n| 0,27 | p değeri | Toplam WOMAC'ta grup farkı; anlamlı değil |\n\n## Sınırlılıklar\n\n- Pilot çalışma, küçük örneklem ve yüksek bırakma oranı (47'den 31).\n- Popülasyon diz osteoartriti olan hastalar; sporcuya aktarılabilirliği sınırlı.\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "buchalski-2026",
    "title": "Collagen Supplementation on Tendon-Related Structural and Performance Outcomes: A Systematic Review",
    "authors": [
      "Buchalski A",
      "Jeanfavre M",
      "Altorelli C",
      "Leff G"
    ],
    "year": 2026,
    "type": "systematic-review",
    "doi": "10.3390/jfmk11010130",
    "pmid": "41900537",
    "journal": "Journal of Functional Morphology and Kinesiology",
    "population": "Direnç veya pliometrik antrenman yapan sağlıklı yetişkinler, 18-52 yaş; 8 RCT, toplam 257 kişi (246 erkek, 11 kadın); süre 3-15 hafta",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Tendon kesit alanını ölçen dört çalışmanın üçünde kolajen grubu plaseboya göre daha fazla artış gösterdi.\n- Tendon sertliği ve Young modülünde gruplar arası fark yalnız yüksek dozlu (15-30 g/gün) çalışmalarda görüldü; yaklaşık 5 g'lık dozlar yalnız grup içi değişim gösterdi.\n- Kolajen, antrenmanın kas kuvvetine sağladığı artışa ek katkı yapmadı.\n- Yazarlar kolajenin antrenmandan yaklaşık 60 dakika önce alınmasını öneriyor; gerekçe, kolajene özgü amino asitlerin kanda yaklaşık bir saatte zirve yapması (mekanizma temelli öneri, doğrudan karşılaştırma değil).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 15-30 | g/gün | Tendon sertliği ve Young modülünde gruplar arası fark gösteren doz aralığı (özet ve tam metin) |\n| ~5 | g/gün | Yalnız grup içi değişim gösteren düşük doz (özet) |\n| ≥50 | mg | Kolajenle birlikte önerilen C vitamini (özet) |\n| ~60 | dakika | Antrenmandan önce önerilen alım zamanı; mekanizmaya dayalı (tam metin) |\n| ≥70 | % 1RM | Etkinin görüldüğü direnç antrenmanı yoğunluğu (özet) |\n\n## Sınırlılıklar\n\n- Meta-analiz yapılmadı; sonuçlar anlatısal sentez.\n- Örneklemler küçük, protokoller (kolajen türü, doz, zamanlama, C vitamini) heterojen.\n- Yazarların tendon kesit alanı ve sertliği için verdiği \"GRADE A\" (güçlü kanıt) değerlendirmesi, aynı konuda bischof-2024'ün verdiği çok düşük kesinlikle çelişiyor; kanıt gücü ifadesi için bischof-2024 esas alınmalı.\n- Zamanlama önerisi yazarların klinik muhakemesine dayanıyor.\n- Tam metin okundu (PMC13028264)."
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
    "id": "cammilleri-2025",
    "title": "Toxic metals and metalloids in collagen supplements of fish and jellyfish origin: Risk assessment for daily intake",
    "authors": [
      "Cammilleri G",
      "Tortorici M",
      "Pantano L",
      "Galluzzo FG",
      "Pulvirenti A"
    ],
    "year": 2025,
    "type": "cross-sectional",
    "doi": "10.1515/med-2025-1141",
    "pmid": "40292256",
    "journal": "Open Medicine",
    "population": "İtalya pazarındaki deniz kaynaklı (balık ve denizanası) kolajen takviyeleri; 65 marka incelendi, türü etikette yazan 4 marka, 120 örnek (ICP-MS)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Deniz kaynaklı kolajen takviyelerinde en çok arsenik, ardından kurşun bulundu; cıva örneklerin küçük bir kısmında saptandı.\n- Markalar arasında büyük fark vardı.\n- Hiçbir örnek AB'nin gıdadaki en yüksek sınırlarını aşmadı; önerilen dozda tahmini günlük alım, tolere edilebilir alımın altında kaldı.\n- Yazarlar, birden fazla takviyeden gelen birikimli yükün düzenlemelerde hesaba katılmasını öneriyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0,59 | mg/kg | Arsenik ortalaması (en yüksek örnek 1,11; tam metin) |\n| 0,13-0,14 | mg/kg | Kurşun ortalaması (özette 0,13, tablo toplamında 0,138; tam metin) |\n| 12 | % | Cıvanın saptandığı örnek oranı (tam metin) |\n| 3 | mg/kg | Karşılaştırılan AB sınırı: kurşun ve kadmiyum (tam metin) |\n| 120 | örnek | 4 marka; her markada 5 üretim partisinden 6'şar örnek (tam metin) |\n\n## Sınırlılıklar\n\n- Yalnız deniz kaynaklı ürünler; sığır ve domuz kaynaklı kolajen peptitleri incelenmedi.\n- Yalnız etiketinde tür yazan 4 marka analiz edildi; pazarı temsil etmeyebilir.\n- Ağır metal analizi; doping (yasaklı madde) kontaminasyonu incelenmedi.\n- Finansman İtalya Sağlık Bakanlığı; yazarlardan biri derginin baş editörü (beyan edilmiş).\n- Tam metin okundu (PMC12032979)."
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
    "id": "chandarana-2026",
    "title": "Why Serum Magnesium Fails: A Narrative Review of Magnesium Biochemistry, Compartmental Exchange, and Endpoint Selection for Supplementation Trials",
    "authors": [
      "Chandarana J",
      "Butani K"
    ],
    "year": 2026,
    "type": "narrative-review",
    "doi": "10.1080/27697061.2026.2719468",
    "pmid": "42647115",
    "journal": "Journal of the American Nutrition Association",
    "population": "Magnezyum durumu ölçüm yöntemleri üzerine derleme; sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kandaki (serum) magnezyum vücuttaki toplam magnezyumun yüzde 1'inden azıdır ve böbrekle kemik tarafından sıkı dengelenir.\n- Bu yüzden dokularda belirgin eksikliği olan biri normal serum değeriyle görünebilir.\n- Aynı kişide tekrarlanan ölçümlerdeki doğal oynama, takviyeyle beklenen değişim kadar ya da ondan büyük; tek bir kişinin takviye yanıtını kan testiyle izlemek güvenilir değil.\n- Kırmızı kan hücresi magnezyumu birkaç aylık grup çalışmaları için en uygun gösterge sayılıyor, kişisel izlem için değil.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| <1 | % | Serum magnezyumun toplam vücut magnezyumu içindeki payı (yalnız özetten) |\n| yaklaşık 12 | % | Serum Mg için referans değişim değeri (aynı kişide anlamlı sayılacak en küçük değişim; yalnız özetten) |\n| yaklaşık 22 | % | Eritrosit Mg için kritik fark (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Anlatı derlemesi; sistematik tarama değil.\n- Sporculara özgü veri yok.\n- Yalnız özet okundu (tam metin kapalı)."
  },
  {
    "id": "chang-2023",
    "title": "Safety of Supplementation of Omega-3 Polyunsaturated Fatty Acids: A Systematic Review and Meta-Analysis of Randomized Controlled Trials",
    "authors": [
      "Chang JP",
      "Tseng PT",
      "Zeng BS",
      "Chang CH",
      "Su H",
      "Chou PH"
    ],
    "year": 2023,
    "type": "meta-analysis",
    "doi": "10.1016/j.advnut.2023.08.003",
    "pmid": "37567449",
    "journal": "Advances in Nutrition",
    "population": "90 randomize kontrollü çalışmanın katılımcıları; çeşitli hasta ve sağlıklı gruplar, sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Omega-3 kullananlarda plaseboya göre ishal, tat bozukluğu ve kanama eğilimi biraz daha sık bildiriliyor.\n- Sırt ağrısı omega-3 grubunda daha az görülüyor.\n- Kesin olarak omega-3'e bağlanan ciddi bir yan etki bildirilmemiş.\n- Reçeteli ürünlerde kullanılan dozlar jenerik ürünlerden yüksek; kanama eğilimi reçeteli ürünlerle daha çok ilişkili (tam metin).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 1,26 (95% GA 1,03-1,54) | olasılık oranı (OR) | Kanama eğilimi, omega-3'e karşı plasebo (tam metin) |\n| 1,26 (95% GA 1,06-1,50) | OR | İshal (tam metin) |\n| 3,48 (95% GA 1,79-6,76) | OR | Tat bozukluğu (disguzi) (tam metin) |\n| ~3,06 / ~2,32 | g/gün | Reçeteli / jenerik omega-3 çalışmalarında ortalama doz |\n\n## Sınırlılıklar\n\n- Popülasyon karışık (hastalar ağırlıkta); sporcuya özgü değil.\n- Yan etki raporlama standardı çalışmalar arasında farklı.\n- Kanama eğilimi için net bir doz eşiği verilmiyor.\n- Tam metin okundu (PMC10721469)."
  },
  {
    "id": "cheah-2021",
    "title": "Effect of Ashwagandha (Withania somnifera) extract on sleep: A systematic review and meta-analysis",
    "authors": [
      "Cheah KL",
      "Norhayati MN",
      "Husniati Yaacob L",
      "Abdul Rahman R"
    ],
    "year": 2021,
    "type": "meta-analysis",
    "doi": "10.1371/journal.pone.0257843",
    "pmid": "34559859",
    "journal": "PLOS ONE",
    "population": "Yetişkinler (sağlıklı, stresli ve insomnili); 5 randomize kontrollü çalışma, toplam 400 katılımcı; sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Ashwagandha ekstresi genel uyku üzerinde küçük ama anlamlı bir iyileşme sağlıyor.\n- Etki insomni tanısı olanlarda, 600 mg/gün ve üstü dozlarda ve en az 8 haftalık kullanımda daha belirgin.\n- Sabah zinde uyanma ve kaygı düzeyi de iyileşiyor; yaşam kalitesinde fark yok.\n- Ciddi yan etki bildirilmemiş, ama uzun süreli güvenlik verisi yetersiz.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| -0,59 (95% GA -0,75 ile -0,42) | SMD | Genel uyku etkisi |\n| ≥600 | mg/gün | Etkinin daha belirgin olduğu doz alt grubu |\n| ≥8 | hafta | Etkinin daha belirgin olduğu süre alt grubu |\n| 120-600 | mg/gün | Çalışmalarda kullanılan doz aralığı (tam metin) |\n\n## Sınırlılıklar\n\n- Yalnız 5 çalışma; heterojenlik orta (I² %62).\n- Sporcularda uyku çalışılmamış.\n- Tam metin okundu (PMC8462692)."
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
    "id": "chu-2017",
    "title": "Lower Serum Zinc Concentration Despite Higher Dietary Zinc Intake in Athletes: A Systematic Review and Meta-analysis",
    "authors": [
      "Chu A",
      "Holdaway C",
      "Varma T",
      "Petocz P",
      "Samman S"
    ],
    "year": 2017,
    "type": "meta-analysis",
    "doi": "10.1007/s40279-017-0818-8",
    "pmid": "29164533",
    "journal": "Sports Medicine",
    "population": "12 kesitsel çalışma; antrenmanlı sporcular ve hareketsiz kontroller (serum çinko analizinde 9, besinle alım analizinde 8 çalışma)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sporcuların çinko durumu kesitsel çalışmalarda hareketsiz kişilerle karşılaştırıldı.\n- Sporcularda serum çinko daha düşük bulundu, oysa sporcular besinlerle daha fazla çinko alıyordu.\n- Yazarlar bunun sporcuların çinko gereksiniminin daha yüksek olabileceğine işaret ettiğini söylüyor; bunun performansa etkisi ya da takviye gerektirip gerektirmediği incelenmedi.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| -0,93 (-1,62 ile -0,23) | µmol/L | Sporcularda serum çinko farkı (kontrollere göre; yalnız özetten) |\n| 2,57 (0,97-4,16) | mg/gün | Sporcularda besinle çinko alımı farkı (kontrollere göre; yalnız özetten) |\n\n## Sınırlılıklar\n\n- Kesitsel çalışmalar; neden-sonuç kurulamaz.\n- Serum çinko egzersizden hemen sonra geçici değişebilir; ölçüm zamanı çalışmalar arasında farklı.\n- Crossref yayın yılı 2017 (baskı 2018).\n- Yalnız özet okundu (tam metin kapalı)."
  },
  {
    "id": "clark-2008",
    "title": "24-Week study on the use of collagen hydrolysate as a dietary supplement in athletes with activity-related joint pain",
    "authors": [
      "Clark KL",
      "Sebastianelli W",
      "Flechsenhar KR",
      "Aukermann DF",
      "Meza F"
    ],
    "year": 2008,
    "type": "rct",
    "doi": "10.1185/030079908x291967",
    "pmid": "18416885",
    "journal": "Current Medical Research and Opinion",
    "population": "Üniversite takım ve kulüp sporcuları, eklem hastalığı yok, aktiviteyle ilişkili eklem ağrısı; n=147 randomize, 97 analiz edildi",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Eklem hastalığı olmayan ama sporda eklem ağrısı yaşayan sporcularda 24 hafta kolajen hidrolizatı, ağrıyı plaseboya göre biraz daha fazla azalttı.\n- Fark hem hekim değerlendirmesinde hem sporcunun kendi değerlendirmesinde (yürürken, ayakta, dinlenirken, yük taşırken) görüldü.\n- Diz ağrısı olan alt grupta fark daha belirgindi ve koşu ile yön değiştirmedeki ağrıyı da kapsıyordu.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 10 | g/gün | Kolajen hidrolizatı (sıvı form) (yalnız özetten) |\n| 24 | hafta | Takviye süresi (yalnız özetten) |\n| 97 / 147 | kişi | Analiz edilebilen / randomize edilen sporcu (yalnız özetten) |\n| -1,11 / -0,46 | VAS puanı | Yürürken eklem ağrısındaki değişim: kolajen / plasebo (p = 0,007; yalnız özetten) |\n\n## Sınırlılıklar\n\n- Katılımcıların üçte biri analiz dışı kaldı; bu sonucu yanlı kılabilir.\n- Farklar küçük; ağrı öznel ölçekle (VAS) ölçüldü.\n- Üniversite sporcuları; elit / profesyonel değil. Performans ve sakatlık ölçülmedi.\n- IOC konsensüsünün (maughan-2018) kolajen hidrolizatı için dayandığı kaynaklardan biri.\n- Yalnız özet okundu (tam metin kapalı)."
  },
  {
    "id": "clenin-2015",
    "title": "Iron deficiency in sports – definition, influence on performance and therapy",
    "authors": [
      "Clénin G",
      "Cordes M",
      "Huber A",
      "Schumacher YO",
      "Noack P",
      "Scales J"
    ],
    "year": 2015,
    "type": "expert-opinion",
    "doi": "10.4414/smw.2015.14196",
    "pmid": "26512429",
    "journal": "Swiss Medical Weekly",
    "population": "Sporcular (15 yaş üstü erkek ve kadın; çocuk ve genç ergen eşikleri ayrı); uzman önerisi niteliğinde derleme",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sporcularda demir eksikliği sık; anemi olsun olmasın performansı etkileyebileceği için tedavi edilmeli.\n- Takip için temel kan paneli hemoglobin, hematokrit, MCV, MCH ve serum ferritin; yılda iki kez tekrar öneriliyor.\n- Tedavi önce beslenme danışmanlığı, sonra ağız yoluyla demir; damar yolu yalnız özel durumlarda.\n- **Ferritin normal veya yüksekken uzun süreli günlük demir (ağızdan ya da damardan) anlamsız ve zararlı olabilir.**\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| < 15 | µg/L ferritin | 15 yaş üstü sporcuda boş demir deposu |\n| 15-30 | µg/L ferritin | Düşük demir deposu |\n| 30 | µg/L ferritin | Eksiklik için önerilen kesim değeri (15 yaş üstü) |\n| 50 | µg/L ferritin | Elit sporcuda irtifa kampı öncesi hedef |\n\n## Sınırlılıklar\n\n- Uzman görüşüne dayanan öneriler; sistematik derleme değil.\n- Eşikler doğrudan performans sonucuna göre doğrulanmış değil.\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "clifford-2019",
    "title": "The effects of vitamin C and E on exercise-induced physiological adaptations: a systematic review and Meta-analysis of randomized controlled trials",
    "authors": [
      "Clifford T",
      "Jeffries O",
      "Stevenson EJ",
      "Davies KAB"
    ],
    "year": 2019,
    "type": "meta-analysis",
    "doi": "10.1080/10408398.2019.1703642",
    "pmid": "31851538",
    "journal": "Critical Reviews in Food Science and Nutrition",
    "population": "Denetimli antrenman programındaki (≥4 hafta) yetişkinler; aerobik adaptasyon için 9, kuvvet antrenmanı adaptasyonu için 9 randomize kontrollü çalışma",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- C ve/veya E vitamini takviyesi aerobik antrenmanla gelen VO2max ve dayanıklılık artışını azaltmamış.\n- Kuvvet antrenmanında yağsız kütle ve kuvvet kazanımında da takviyenin olumsuz etkisi gösterilmemiş.\n- Yaş, sonuçları değiştirmemiş.\n- Yazarlara göre bu vitaminler işlevsel adaptasyonu engellemiyor; yine de daha büyük ve yeterli güçte çalışmalar gerekli.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| -0,14 (95% GA -0,43 ile 0,15) | SMD | VO2max kazanımı, vitamin C/E'ye karşı plasebo; anlamlı fark yok |\n| -0,07 (95% GA -0,36 ile 0,23) | SMD | Kuvvet antrenmanında yağsız kütle kazanımı; anlamlı fark yok |\n\n## Sınırlılıklar\n\n- Çalışmalar küçük; hücresel düzeydeki körleşmeyi (ör. mitokondri belirteçleri) değil, işlevsel sonuçları inceliyor.\n- Özetteki kuvvet sonucu (SMD ve güven aralığı) kendi içinde tutarsız görünüyor; tam metin açık erişimde olmadığı için doğrulanamadı ve bu sayı kullanılmıyor.\n- Crossref'te çevrimiçi yayın yılı 2019, basılı sayı 2020.\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "coates-2025",
    "title": "No Effect of Topical Application of a Commercial Magnesium Gel on Exercise Recovery in Active Individuals",
    "authors": [
      "Coates AM",
      "Patel DV",
      "Binet ER",
      "Gibala MJ"
    ],
    "year": 2025,
    "type": "rct",
    "doi": "10.1123/ijsnem.2025-0034",
    "pmid": "40537122",
    "journal": "International Journal of Sport Nutrition and Exercise Metabolism",
    "population": "Sağlıklı, aktif yetişkinler, n=35; 40 dakikalık yokuş aşağı koşu ile kas hasarı oluşturuldu",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Çift kör, paralel gruplu çalışmada iki uyluğa egzersizden 10 dakika önce ve hemen sonra magnezyum jeli ya da plasebo jel sürüldü.\n- Magnezyum jeli kas ağrısını, diz ekstansör kuvvetini, kas hasarı belirteci CK'yı ve enflamasyon belirteci IL-6'yı plasebodan farklı etkilemedi.\n- Yazarlar jeldeki dozun ya da uygulama şeklinin yetersiz kalmış olabileceğini not ediyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 35 | kişi | Katılımcı sayısı |\n| 0,53 | mg/mL | Jeldeki magnezyum konsantrasyonu (yalnız özetten) |\n| 24-48 | saat | Ölçüm zamanları (egzersizden sonra); hiçbir zamanda grup farkı yok |\n\n## Sınırlılıklar\n\n- Tek bir ticari jel ve tek bir uygulama şekli denendi.\n- Sporcu değil, aktif yetişkinler; alışılmamış egzersiz modeli.\n- Ağızdan magnezyum hakkında bilgi vermez.\n- Yalnız özet okundu (tam metin kapalı)."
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
    "id": "cook-2011",
    "title": "Skill execution and sleep deprivation: effects of acute caffeine or creatine supplementation - a randomized placebo-controlled trial",
    "authors": [
      "Cook CJ",
      "Crewther BT",
      "Kilduff LP",
      "Drawer S",
      "Gaviglio CM"
    ],
    "year": 2011,
    "type": "rct",
    "doi": "10.1186/1550-2783-8-2",
    "pmid": "21324203",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "Elit erkek ragbi oyuncuları, n=10; her oyuncu 10 deneme (5'i normal uyku, 5'i kısıtlı uyku)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- 3-5 saat uyuyan oyuncularda plasebo alındığında basit bir pas becerisinin isabeti, normal uykuya göre belirgin düştü.\n- Testten 1,5 saat önce alınan tek doz kreatin ya da kafein bu düşüşü önledi; iki kreatin dozu ve iki kafein dozu arasında fark yoktu.\n- Yazarlar, saat farkıyla yolculuk gibi uykunun bozulduğu durumlarda tek doz kreatinin beceri kaybını azaltabileceğini öne sürüyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 10 | oyuncu | Örneklem (elit ragbi) |\n| 3-5 | saat | Kısıtlı uyku süresi (normal: 7-9 saat) |\n| 50 ve 100 | mg/kg | Test öncesi tek kreatin dozu (çalışma protokolü, öneri değil) |\n| 1,5 | saat | Doz ile test arası süre |\n\n## Sınırlılıklar\n\n- Çok küçük örneklem; tek ve basit bir beceri testi (maç koşulu değil).\n- Uyku kısıtı kısmi ve tek gecelik.\n- Bulgu tekrar edilmedi; uykusuzlukta kreatin kanıtı genel olarak seyrek.\n- Tam metin okundu (PMC3049131)."
  },
  {
    "id": "coope-2026",
    "title": "Back to the Roots: Safety and Tolerability of Standardised Ashwagandha (Withania somnifera) Root Extract in Healthy Adults—A Systematic Review of Biomarkers and Adverse Events",
    "authors": [
      "Coope OC",
      "Willems MET",
      "Levington A",
      "Tallon MJ",
      "Roman-Viñas B",
      "Spurr TJ"
    ],
    "year": 2026,
    "type": "systematic-review",
    "doi": "10.3390/ph19050725",
    "pmid": "42198398",
    "journal": "Pharmaceuticals",
    "population": "Sağlıklı yetişkinler; 23 randomize çalışma, toplam 2.317 katılımcı; yalnız tek bileşenli, standart kök ekstresi",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Standart kök ekstresi incelenen doz ve sürelerde karaciğer, böbrek, kan, hormon ve kalp-damar belirteçlerini normal aralığın dışına çıkarmamış.\n- Ekstreye bağlanan ciddi yan etki yok; hafif mide yakınması, baş ağrısı ve uyku hali seyrek ve plasebo gruplarında da görülmüş.\n- Kortizolde düşüş tutarlı; testosterondaki artış fizyolojik sınırlar içinde.\n- 180 günden uzun kullanım için veri yok.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 125-600 | mg/gün | Güvenliği incelenen doz aralığı |\n| 180 | gün | Verinin bulunduğu en uzun kullanım süresi |\n| 600 | mg/gün, 6-12 hafta | Çalışmaların çoğunda kullanılan doz ve süre (tam metin) |\n\n## Sınırlılıklar\n\n- Randomize çalışmalar, nadir ve kişiye özgü (idiyosenkratik) karaciğer hasarını yakalayacak büyüklükte değil; vaka raporlarındaki riski dışlamaz.\n- Çoğu çalışma tek bir ticari ekstreyle (KSM-66) yapılmış.\n- Çıkar çatışması: iki yazar özel şirketlerde çalışmış; iki yazar takviye sanayisinden danışmanlık ve konuşma ücreti almış (tam metin).\n- Tam metin okundu (PMC13209861)."
  },
  {
    "id": "coope-2026b",
    "title": "Ashwagandha Root Extract Stabilises Physiological Stress Responses in Male and Female Team Sports Athletes During Pre-Season Training",
    "authors": [
      "Coope OC",
      "Otaegui E",
      "Suárez M",
      "Levington A",
      "Abad-Sangrà M"
    ],
    "year": 2026,
    "type": "rct",
    "doi": "10.3390/nu18020230",
    "pmid": "41599843",
    "journal": "Nutrients",
    "population": "Yarı profesyonel takım sporcuları (rugby, sutopu, futbol; İspanya), n=56 (her grupta 14 erkek + 14 kadın), sezon öncesi hazırlık dönemi",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sezon öncesi 42 gün boyunca günde 600 mg kök ekstresi (KSM-66) alan takım sporcularında, plasebo grubunda görülen stres hormonu artışı görülmedi (kadınlarda tükürük kortizolü, erkeklerde kortizon).\n- Kuvvet ve dayanıklılık testlerinin çoğunda (1-RM squat, bench press, deadlift, clean, durarak uzun atlama, el kavrama, Bronco koşu testi) gruplar arasında fark çıkmadı; iki grup da antrenmanla gelişti.\n- Erkeklerde dikey sıçrama (CMJ) ashwagandha grubunda arttı, plasebo grubunda azaldı. Kadınlarda algılanan toparlanma, kas ağrısı ve yorgunluk puanları iyileşti; erkeklerde algıda fark yok.\n- Tükürük testosteronu, DHEA-S ve testosteron/kortizol oranında fark yok. Her grupta birer yan etki bildirildi.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 600 | mg/gün | Kök ekstresi (KSM-66, %5 üstü withanolid), 42 gün (tam metin) |\n| 56 | kişi | 28 ashwagandha, 28 plasebo; her grupta 14 erkek, 14 kadın (tam metin) |\n| 57,9 → 61,1 / 54,7 → 52,2 | cm | Erkeklerde CMJ, ashwagandha / plasebo, başlangıç → 42. gün; grup × zaman p=0,0003 (tam metin, Tablo 6) |\n| +3,2 / -2,5 | cm | Erkeklerde CMJ değişimi, ashwagandha / plasebo (yukarıdaki ortalamalardan hesaplandı) |\n| 9 | test | Erkeklerde ölçülen kuvvet / performans testi; 7'sinde gruplar arası fark yok, pull-up'ta iki grup da arttı (tam metin, Tablo 6) |\n\n## Sınırlılıklar\n\n- Basketbolcu yok; rugby, sutopu ve futbol oyuncuları. Cinsiyet başına grup 14 kişi; çok sayıda çıktı test edildi, çıktılar arası çoklu karşılaştırma düzeltmesi yok.\n- Kolay ulaşılabilir örneklem; beslenme kaydı tutulmadı; bazı kuvvet testlerinde başlangıçta gruplar farklıydı.\n- Ürün üretici (Ixoreal Biomed) tarafından sağlandı. İki yazar takviye sanayisinden danışmanlık ve konuşma ücreti aldığını beyan ediyor; dış fon yok.\n- Bu çalışma li-2026 meta-analizine dahil.\n- Tam metin okundu (PMC12845468)."
  },
  {
    "id": "cordova-2017",
    "title": "Effect of magnesium supplementation on muscular damage markers in basketball players during a full season",
    "authors": [
      "Córdova Martínez A",
      "Fernández-Lázaro D",
      "Mielgo-Ayuso J",
      "Seco Calvo J",
      "Caballero García A"
    ],
    "year": 2017,
    "type": "cohort",
    "doi": "10.1684/mrh.2017.0424",
    "pmid": "28816171",
    "journal": "Magnesium Research",
    "population": "İspanya profesyonel liginden 12 elit erkek basketbolcu (takviye alan) ve 12 amatör üniversite basketbolcusu (karşılaştırma); bir tam sezon",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Profesyonel basketbolcular sezon boyunca magnezyum laktat aldı; kan örnekleri sekizer hafta arayla dört kez alındı.\n- Serum magnezyumu sezonun ortasında (mart) düştü, sezon sonunda (nisan) yeniden yükseldi.\n- Kas hasarı belirteçleri sezon boyunca değişmedi; yalnız kreatinin dalgalandı.\n- Yazarlar takviyenin doku hasarını önleyebileceğini söylüyor, ama plasebo grubu olmadığı için bu sonuç tasarımla desteklenmiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 400 | mg/gün | Oyunculara verilen magnezyum (laktat formu); yalnız özetten |\n| 1,69 → 1,56 | mg/dL | Serum Mg: ekim → mart (sezon ortası düşüş); yalnız özetten |\n| 1,79 | mg/dL | Serum Mg: nisan (sezon sonu); yalnız özetten |\n| 12 | kişi | Takviye alan profesyonel basketbolcu sayısı |\n\n## Sınırlılıklar\n\n- Plasebo yok; karşılaştırma grubu farklı düzeyde oynayan ve takviye almayan öğrenciler, yani kontrollü değil.\n- Çok küçük örneklem.\n- Serum magnezyumu vücut magnezyumunu iyi yansıtmaz (chandarana-2026).\n- Yalnız özet okundu (tam metin kapalı); tarsitano-2024 tam metnindeki özet de aynı bilgiyi veriyor."
  },
  {
    "id": "costa-2026",
    "title": "Risk Factors for Exercise-Associated Muscle Cramps: A Systematic Review With Meta-Analysis",
    "authors": [
      "Costa LdS",
      "Correa VAF",
      "de Oliveira VF",
      "Jahn AJS",
      "Aliano GB",
      "Nunes GS"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.1002/mus.70389",
    "pmid": "42693659",
    "journal": "Muscle & Nerve",
    "population": "Kramp açısından izlenen sporcular (çoğunlukla dayanıklılık yarışları); 9 boylamsal çalışma, toplam 11.274 katılımcı",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- İncelenen 36 olası risk etkeninden yalnız üçü krampla anlamlı ilişkili çıktı.\n- En güçlü risk etkeni daha önce kramp yaşamış olmak.\n- Kramp yaşayanlarda yarış sonrası potasyum (orta kanıt) ve magnezyum (sınırlı kanıt) daha yüksekti.\n- Hidrasyon durumu ve elektrolit dengesi ile kramp arasında tutarlı bir ilişki bulunmadı; bu, krampı yalnız sıvı/tuz kaybına bağlayan yaklaşımı sorgulatıyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| ~4,4 | kat (odds) | Önceki kramp öyküsü olanlarda yeni kramp olasılığı (özet) |\n\n## Sınırlılıklar\n\n- Bulguların çoğu sınırlı veya çok sınırlı kanıta dayanıyor.\n- Çalışmalar ağırlıklı olarak dayanıklılık yarışlarından; basketbola özgü veri yok.\n- Takviye denemesi değil, risk etkeni analizi; sodyum takviyesinin etkisini doğrudan test etmiyor.\n- Yalnız özet okundu (PubMed özeti; açık erişim PMC13644889)."
  },
  {
    "id": "daab-2026",
    "title": "Effects of Tart Cherry Juice Supplementation on Recovery from Exercise-Induced Muscle Damage in Athletes: A Systematic Review and Meta-Analysis",
    "authors": [
      "Daab W",
      "Bouzid MA",
      "Nassis GP",
      "Arumugam A",
      "Ammar A",
      "Pojskić H"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.1186/s40798-026-00993-3",
    "pmid": "41945263",
    "journal": "Sports Medicine - Open",
    "population": "Antrenmanlı sporcular (futbol, ragbi, dayanıklılık dahil); 19 çalışma, toplam 385 katılımcı, 13 çalışma yalnız erkek",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Vişne (Montmorency) suyu, kas hasarı oluşturan egzersizden sonra maksimal kuvvetin toparlanmasını iyileştirdi; ancak çalışmalar arasındaki tutarsızlık yüksek.\n- Dikey sıçrama yalnız 48. saatte daha iyi toparlandı; CRP 48 saate kadar daha düşük kaldı.\n- Kas ağrısı, CK, IL-6 ve TNF-α'da birleştirilmiş anlamlı etki bulunmadı.\n- Bazı anlamlı sonuçlar tek tek çalışmalara bağlı; kanıt kesinliği çok düşük ile orta arasında.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 2 × 30 | mL/gün | Dahil edilen çalışmalarda tipik doz: Montmorency konsantresi, 100-130 mL'ye seyreltilmiş (tam metin, Tablo 1) |\n| 4-7 | gün | Egzersizden önce başlama süresi; kullanım 2-3 gün sonrasına kadar sürüyor (tam metin, Tablo 1) |\n| 320 | mg/gün | Bir ragbi çalışmasında verilen toplam antosiyanin (tam metin, Tablo 1) |\n| 1,12 / 1,29 | ES | Maksimal kuvvet toparlanması, 24 / 48 saat (özet) |\n\n## Sınırlılıklar\n\n- Heterojenlik yüksek (I² %69-93); kanıt kesinliği çoğunlukla düşük veya çok düşük.\n- Kas hasarı protokolleri ve vişne ürünü biçimi (konsantre, toz) çalışmalar arasında farklı.\n- Basketbola özgü çalışma yok.\n- Yazarlar finansman almadığını bildiriyor.\n- Tam metin okundu (PMC13057130)."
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
    "id": "davis-2021",
    "title": "Evaluation of Omega-3 Status in Professional Basketball Players",
    "authors": [
      "Davis JK",
      "Freese EC",
      "Wolfe AS",
      "Basham SA",
      "Stein KM"
    ],
    "year": 2021,
    "type": "cross-sectional",
    "doi": "10.1519/JSC.0000000000004023",
    "pmid": "34143763",
    "journal": "Journal of Strength and Conditioning Research",
    "population": "119 profesyonel basketbolcu, sezon öncesi sağlık taraması; kurutulmuş kan lekesiyle omega-3 indeksi",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Profesyonel basketbolcularda kandaki omega-3 düzeyi (omega-3 indeksi: kırmızı kan hücresi zarındaki EPA + DHA oranı) ortalama %5 civarında; oyuncuların çoğu %8 hedefinin altında.\n- Oyuncuların yaklaşık üçte biri hiç balık yemiyor, üçte ikiye yakını haftada iki porsiyondan az yiyor.\n- Omega-3 takviyesi kullanan oyuncu çok az; kullananların dozu ve sıklığı çok farklı.\n- Haftalık balık tüketimi arttıkça omega-3 indeksi de artıyor (orta düzeyde ilişki).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 5,02 ± 1,19 | % | Ortalama omega-3 indeksi, 119 profesyonel basketbolcu (yalnız özetten) |\n| 2,84-9,76 | % | Omega-3 indeksi aralığı (yalnız özetten) |\n| 31 | % | Haftada hiç balık yemeyen oyuncu oranı (yalnız özetten) |\n| 12 / 119 | oyuncu | Omega-3 takviyesi kullanan oyuncu (yalnız özetten) |\n| 0,58 | r | Omega-3 indeksi ile haftalık balık tüketimi arasındaki korelasyon (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Kesitsel; takviyenin etkisini değil durumu gösteriyor.\n- Ligin adı özette belirtilmiyor (\"profesyonel\"); yazarlar bir spor içeceği markasının araştırma enstitüsünde (Gatorade Sports Science Institute, PubMed adres bilgisi) çalışıyor; çıkar çatışması tam metinde kontrol edilemedi.\n- Beslenme bilgisi öz bildirime dayanıyor.\n- %8 hedefi kalp sağlığı literatüründen geliyor; sporcu performansı için doğrulanmış bir eşik değil.\n- Yalnız özet okundu (tam metin açık erişimde değil)."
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
    "id": "demay-2024",
    "title": "Vitamin D for the Prevention of Disease: An Endocrine Society Clinical Practice Guideline",
    "authors": [
      "Demay MB",
      "Pittas AG",
      "Bikle DD",
      "Diab DL",
      "Kiely ME"
    ],
    "year": 2024,
    "type": "consensus",
    "doi": "10.1210/clinem/dgae290",
    "pmid": "38828931",
    "journal": "The Journal of Clinical Endocrinology & Metabolism",
    "population": "Belirlenmiş bir D vitamini tedavi veya test endikasyonu olmayan genel nüfus; sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- 75 yaş altı sağlıklı yetişkinlerde, önerilen günlük alımın (DRI) üstünde ve test yapılmadan verilen D takviyesi hastalık önleme amacıyla önerilmiyor.\n- Genel nüfusta ve obezite veya koyu ten gibi gruplarda rutin 25(OH)D testi önerilmiyor; hastalık önleme için hedef kan düzeyi kanıtla tanımlanamadı.\n- Takviye gereken 50 yaş üstü kişilerde aralıklı yüksek doz yerine günlük kullanım öneriliyor.\n- Kılavuz, tedavi veya test endikasyonu olan kişileri (ör. kemik hastalığı) kapsamıyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 75 | yaş | Bu yaşın altındaki sağlıklı yetişkinlerde DRI üstü ampirik takviye önerilmiyor |\n\n## Sınırlılıklar\n\n- Sporcular ayrı bir grup olarak ele alınmadı; yoğun antrenman, kapalı salon ve kış koşulları için özel öneri yok.\n- Öneriler GRADE ile \"öneri (suggest)\" düzeyinde, yani koşullu.\n- PubMed'de 2025 yılına ait iki erratum kaydı var; özetteki öneriler değişmemiş görünüyor.\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "deng-2025",
    "title": "Coenzyme Q10 supplementation increases blood concentrations but shows limited and inconsistent effects on exercise performance: a systematic review and meta-analysis",
    "authors": [
      "Deng H",
      "Song T",
      "Yin M",
      "Xu K",
      "Zhong Y",
      "Mohd NB"
    ],
    "year": 2025,
    "type": "meta-analysis",
    "doi": "10.1017/S0007114525106211",
    "pmid": "41457257",
    "journal": "British Journal of Nutrition",
    "population": "Sağlıklı yetişkinler; 24 randomize plasebo kontrollü çalışma (antrenmanlı ve antrenmansız)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- CoQ10 takviyesi kandaki CoQ10 düzeyini güvenilir biçimde yükseltiyor.\n- Performans etkisi küçük ve tutarsız: kronik kullanımda görülen küçük fayda, aykırı çalışmalar çıkarılınca sağlamlığını yitiriyor; akut kullanımda fayda yok.\n- Anaerobik güç ve kuvvette belirgin değişiklik yok; öznel yorgunlukta azalma işareti var.\n- Doza veya süreye bağlı tutarlı bir ilişki bulunamadı; kanıt kesinliği çok düşük ile düşük arası.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Dayanak: özet doz aralığı veya etki büyüklüğü vermiyor; koç bu kaynağı \"performans etkisi kanıtlanmadı\" yorumu için kullanır.\n\n## Sınırlılıklar\n\n- Çalışmalar arasında heterojenlik yüksek; yanlılık riski orta ile yüksek arası.\n- Sporcu alt grubundaki fayda kararsız.\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "derozas-2025",
    "title": "l-Carnitine and Alpha-Lipoic Acid Fail to Improve Anaerobic and Aerobic Performance in Trained Cyclists Despite a Reduction in Blood Lactate Concentration",
    "authors": [
      "de Rozas A",
      "Pérez-Díaz JJ",
      "Muros JJ",
      "Sánchez-Muñoz C",
      "Rufían-Henares JÁ"
    ],
    "year": 2025,
    "type": "rct",
    "doi": "10.3390/nu17132227",
    "pmid": "40647331",
    "journal": "Nutrients",
    "population": "Antrenmanlı erkek bisikletçiler, n=41 (19 takviye, 22 plasebo), yaş 36 ± 12; çift kör",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Dört hafta asetil-L-karnitin ve ALA birlikte, maksimal aerobik gücü, Wingate tepe gücünü, sıçramayı (CMJ) ve yorgunluk ölçütlerini plasebodan farklı değiştirmedi.\n- Takviye grubunda ikinci Wingate testinden sonra kan laktatı biraz daha düşüktü, ama bu performansa yansımadı.\n- Yazarlar karışımı ergojenik bulmuyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 300 | mg/gün | Karışımdaki ALA dozu (1200 mg/gün asetil-L-karnitin, B1 ve B12 ile birlikte), 4 hafta |\n| 41 | kişi | Örneklem |\n\n## Sınırlılıklar\n\n- Karma ürün; etki ALA'ya ayrı ayrı bağlanamaz.\n- Popülasyon orta yaşlı dayanıklılık sporcuları; takım sporu yok.\n- Kamu fonlu; yazarlar çıkar çatışması bildirmiyor (tam metin).\n- Tam metin okundu (PMC12252364)."
  },
  {
    "id": "deruisseau-2002",
    "title": "Sweat Iron and Zinc Losses during Prolonged Exercise",
    "authors": [
      "DeRuisseau KC",
      "Cheuvront SN",
      "Haymes EM",
      "Sharp RG"
    ],
    "year": 2002,
    "type": "cohort",
    "doi": "10.1123/ijsnem.12.4.428",
    "pmid": "12500986",
    "journal": "International Journal of Sport Nutrition and Exercise Metabolism",
    "population": "9 erkek ve 9 kadın rekreasyonel bisikletçi; ılıman ortamda (23 °C) 2 saat orta şiddette bisiklet",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- İki saatlik egzersiz boyunca terdeki demir ve çinko ölçüldü.\n- Terdeki çinko konsantrasyonu egzersiz sürdükçe azaldı; kadın ve erkek arasında fark yoktu.\n- Besinle alınan çinko terdeki çinkoyla ilişkili değildi.\n- İki saatte terle kaybedilen çinko, önerilen günlük alımın küçük bir kısmıydı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 9 / 8 | % (önerilen günlük alımın) | 2 saatte terle çinko kaybı: erkek / kadın (yalnız özetten) |\n| 2 | saat | Egzersiz süresi |\n| 18 | kişi | Katılımcı sayısı |\n\n## Sınırlılıklar\n\n- Ilıman ortam ve orta şiddet; sıcakta ve maç temposunda kayıp farklı olabilir.\n- Elit sporcu değil, küçük örneklem.\n- Yalnız özet okundu (tam metin kapalı)."
  },
  {
    "id": "diederichsen-2022",
    "title": "Vitamin K2 and D in Patients With Aortic Valve Calcification: A Randomized Double-Blinded Clinical Trial",
    "authors": [
      "Diederichsen ACP",
      "Lindholt JS",
      "Möller S",
      "Øvrehus KA",
      "Auscher S"
    ],
    "year": 2022,
    "type": "rct",
    "doi": "10.1161/CIRCULATIONAHA.121.057008",
    "pmid": "35465686",
    "journal": "Circulation",
    "population": "Aort kapağında kireçlenme (AVC skoru 300 AU üstü) olan toplumdan erkekler, n=365, ortalama yaş 71, 24 ay",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Günlük MK-7 ile D vitamini birlikte 2 yıl kullanıldığında aort kapağı kireçlenmesinin ilerlemesi plaseboya göre değişmedi.\n- Aort ve koroner arter kireçlenmesi, kapak ameliyatı, ölüm ve kalp-damar olayları da farklı değildi.\n- K vitamini durumunu gösteren kan belirteci (dp-ucMGP) belirgin düştü; yani belirteç değişti ama klinik sonuç değişmedi.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 365 | kişi | Randomize edilen erkek |\n| 720 / 25 | µg/gün | MK-7 ve D vitamini dozu, 24 ay |\n| -212 / 45 | pmol/L | dp-ucMGP değişimi: MK-7 + D / plasebo |\n\n## Sınırlılıklar\n\n- Yaşlı ve kapak kireçlenmesi olan erkekler; genç sporcuya aktarılamaz.\n- Takviye grubu hem K2 hem D aldı; K2'nin ayrı etkisi test edilmedi.\n- PMC'de açık (PMC9047644) ama tam metin bu oturumda indirilemedi.\n- Yalnız özet okundu (PubMed özeti)."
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
    "id": "doma-2021",
    "title": "The effect of branched-chain amino acid on muscle damage markers and performance following strenuous exercise: a systematic review and meta-analysis",
    "authors": [
      "Doma K",
      "Singh U",
      "Boullosa D",
      "Connor JD"
    ],
    "year": 2021,
    "type": "meta-analysis",
    "doi": "10.1139/apnm-2021-0110",
    "pmid": "34612716",
    "journal": "Applied Physiology, Nutrition, and Metabolism",
    "population": "Kas hasarı oluşturan egzersiz yapan genç yetişkinler; 25 çalışma, toplam 479 katılımcı (yaş ortalaması yaklaşık 24, katılımcıların yaklaşık dörtte biri kadın)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- BCAA, ağır egzersizden 48 saat sonra kandaki kas hasarı belirteçlerini (CK, LDH, miyoglobin) plaseboya göre küçük-orta düzeyde düşürüyor.\n- Kas ağrısı 24. ve 48. saatlerde plaseboya göre daha az; etki küçükten büyüğe değişen bir aralıkta.\n- Kas performansının toparlanmasında (kuvvet, sıçrama vb.) 24. ve 48. saatte plaseboya göre anlamlı fark yok; yani BCAA toparlanmayı performans açısından hızlandırmıyor.\n- Yazarlar doz ile etki arasında bir ilişki bildiriyor, ancak pratikteki değeri belirsiz.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| -0,41 | SMD | Kas hasarı belirteçleri, egzersizden 48 saat sonra, BCAA - plasebo (p<0,05) |\n| -0,28 ile -0,61 | SMD aralığı | Kas ağrısı, 24. saat, BCAA - plasebo |\n| -0,41 ile -0,92 | SMD aralığı | Kas ağrısı, 48. saat, BCAA - plasebo (p<0,01) |\n| 0,08 ile 0,21 | SMD aralığı | Kas performansı, 24-48. saat; anlamlı değil (p>0,05) |\n\n## Sınırlılıklar\n\n- Katılımcıların günlük toplam protein alımı kontrol edilmiyor; yeterli protein alan sporcuda ek yarar bu çalışmadan çıkarılamaz.\n- Özette doz aralığı verilmiyor; uygulamada doz önerisi bu kaynağa dayandırılmaz.\n- Popülasyon ortalama vücut ağırlığı yaklaşık 71 kg olan genç yetişkinler; elit basketbolcuya özgü değil.\n- Biyobelirteç ve ağrı azalması, maç performansına aktarılmış bir yarar anlamına gelmiyor.\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "doma-2022",
    "title": "The Paradoxical Effect of Creatine Monohydrate on Muscle Damage Markers: A Systematic Review and Meta-Analysis",
    "authors": [
      "Doma K",
      "Ramachandran AK",
      "Boullosa D",
      "Connor J"
    ],
    "year": 2022,
    "type": "meta-analysis",
    "doi": "10.1007/s40279-022-01640-z",
    "pmid": "35218552",
    "journal": "Sports Medicine",
    "population": "23 çalışma; kreatin grubunda 240, plasebo grubunda 229 kişi (ortalama yaş yaklaşık 24, yaklaşık %10 kadın)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Tek bir kas hasarı yaratan seanstan sonra kreatin alanlarda dolaylı kas hasarı belirteçleri (kandaki kreatin kinaz, laktat dehidrojenaz, miyoglobin) 48-90 saat içinde daha düşük.\n- Haftalarca antrenmanla birlikte kreatin kullanıldığında ise son seanstan 24 saat sonra bu belirteçler kreatin grubunda daha yüksek; yani etki uzun kullanımda tersine dönüyor.\n- İnflamasyon, oksidatif stres ve kas ağrısında (DOMS) gruplar arasındaki farklar anlamlı değil.\n- Yazarlar bunu \"paradoks\" olarak adlandırıyor; uzun kullanımdaki yüksek hasar belirtecinin antrenman uyumunu mu gösterdiği yoksa ek yük mü olduğu bilinmiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 23 | çalışma | Analize giren çalışma sayısı |\n| -1,09 | SMD | Kas hasarı belirteçleri, tek seans sonrası 48-90 saat (kreatinde daha düşük, anlamlı) |\n| 0,95 | SMD | Kas hasarı belirteçleri, haftalarca antrenmanla kullanımda son seanstan 24 saat sonra (kreatinde daha yüksek, anlamlı) |\n| 48-90 | saat | Tek seans sonrası düşüşün görüldüğü zaman aralığı |\n\n## Sınırlılıklar\n\n- Kas hasarı belirteçleri dolaylı ölçümler; performans dönüşüyle birebir örtüşmüyor.\n- Çalışmalar küçük, protokoller farklı; heterojenlik yüksek (I² %67-83).\n- Takım sporu maçına özgü değil; laboratuvar ortamında hasar yaratan egzersizler.\n- Yazarlarda çıkar çatışması yok.\n- Tam metin okundu (PMC9213373)."
  },
  {
    "id": "drummond-2023",
    "title": "Is melatonin as an ergogenic hormone a myth? a systematic review and meta-analysis",
    "authors": [
      "Drummond FR",
      "Drummond LR",
      "Campos HO",
      "Fernandes JGRP",
      "da Costa Monteiro M",
      "Lara HFG"
    ],
    "year": 2023,
    "type": "meta-analysis",
    "doi": "10.1007/s12020-023-03498-1",
    "pmid": "37658244",
    "journal": "Endocrine",
    "population": "Sağlıklı bireyler, sporcular ve egzersiz yapanlar; 21 çalışma sistematik derlemede, 19'u meta-analizde",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Melatonin takviyesi aerobik performansı (zamana karşı test, VO2) ve kuvveti değiştirmedi.\n- Yalnız bir antioksidan enzimde (GPx) artış görüldü.\n- Yazarlara göre melatonin performans artırıcı değil; ancak egzersiz sonrası toparlanmaya katkı yapabilir.\n- Egzersiz, melatonin salgısını egzersizden hemen sonra veya 60 dakika sonra değiştirmedi.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Özette doz yok; kaynak yalnız \"melatonin performans artırıcı değil\" ifadesine dayanak olur (etki büyüklükleri sıfıra yakın, ör. zamana karşı test -0,04).\n\n## Sınırlılıklar\n\n- Doz ve zamanlama bilgisi özette yok; tam metne erişilemedi.\n- Uyku ölçülmedi.\n- Bulgular guo-2026 ile çelişiyor; iki kaynak birlikte kullanılmalı.\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "duiven-2021",
    "title": "Undeclared Doping Substances are Highly Prevalent in Commercial Sports Nutrition Supplements",
    "authors": [
      "Duiven E",
      "van Loon LJC",
      "Spruijt L",
      "Koert W",
      "de Hon OM"
    ],
    "year": 2021,
    "type": "cross-sectional",
    "doi": "10.52082/jssm.2021.328",
    "pmid": "34211326",
    "journal": "Journal of Sports Science and Medicine",
    "population": "Hollanda web mağazalarından alınan 66 yüksek riskli sporcu takviyesi (21 marka; hormon düzenleme, kas kazanımı, yağ yakımı veya enerji iddiası taşıyan ürünler); ürün analizi",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Bilinçli olarak yüksek riskli kategorilerden seçilen ürünlerin üçte birinden fazlasında etikette yazmayan doping maddesi bulundu.\n- Bulunan maddeler arasında uyarıcılar (ör. DMAA, oksilofrin), anabolik steroidler, bir beta-2 agonist (higenamin) ve bir beta bloker vardı.\n- Önerilen dozda kullanıldığında bazı ürünler istemeden doping ihlaline yol açabilecek düzeyde madde içeriyordu; birkaç ürün ayrıca doğrudan sağlık riski taşıyordu.\n- Analizler akredite bir takviye test laboratuvarında yapıldı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 38 | % | Beyan edilmemiş doping maddesi içeren ürün oranı (25/66); YALNIZ yüksek riskli ürün örnekleminde, genel takviye piyasası oranı değil (özet) |\n| 4,5 | % | Önerilen kullanımla sağlık riski de taşıyan ürün oranı (3/66), aynı yüksek riskli örneklemde (özet) |\n\n## Sınırlılıklar\n\n- Örneklem rastgele değil, bilinçli olarak yüksek riskli ürünlerden seçildi; %38 oranı tüm takviyelere genellenemez.\n- Tek ülkenin web mağazaları; küçük örneklem.\n- Yalnız özet okundu (PubMed özeti; PMC8219275 kaydında da yalnız özet ve kilit noktalar erişilebildi)."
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
    "id": "dutra-2020",
    "title": "The Effects of Strength Training Combined with Vitamin C and E Supplementation on Skeletal Muscle Mass and Strength: A Systematic Review and Meta-Analysis",
    "authors": [
      "Dutra MT",
      "Martins WR",
      "Ribeiro ALA",
      "Bottaro M"
    ],
    "year": 2020,
    "type": "meta-analysis",
    "doi": "10.1155/2020/3505209",
    "pmid": "31970196",
    "journal": "Journal of Sports Medicine",
    "population": "En az 4 hafta kuvvet antrenmanı yapan genç ve yaşlı yetişkinler; 7 plasebo kontrollü çalışma, kuvvet meta-analizi 3 çalışma; sporcu yok",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kuvvet antrenmanıyla birlikte yüksek doz C ve E vitamini, kuvvet artışını plaseboya göre değiştirmedi.\n- Takviye kas büyümesini artırmadı; yaşlı erkeklerde yapılan bir çalışmada kas kalınlığı ve bacak yağsız kütlesi artışı takviye grubunda daha küçüktü.\n- Gençlerdeki iki çalışmada kas kütlesi artışı iki grupta benzerdi; bazı kuvvet ölçümlerinde artış plasebo grubunda daha fazlaydı.\n- Yazarlar bu takviyenin kas büyümesini desteklemediğini ve zamanla azaltabileceğini söylüyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 1000 | mg/gün C vitamini | Çalışmaların çoğunda kullanılan doz (tam metin, Tablo 1) |\n| 235-600 | mg/gün E vitamini | Çalışmalarda kullanılan doz aralığı (bir çalışmada 400 IU; tam metin, Tablo 1) |\n| +3,4 / +1,9 | mm | Yaşlı erkeklerde 12 haftada rektus femoris kalınlık artışı: plasebo / C + E (tam metin, Bjørnsen çalışması) |\n\n## Sınırlılıklar\n\n- Az sayıda ve küçük çalışma; kuvvet meta-analizi yalnız 3 çalışma.\n- Hipertrofiyi azaltan en net bulgu sedanter yaşlı erkeklerden; gençlerde kas kütlesi farkı yok.\n- Sporcu veya takım sporu popülasyonu yok.\n- Kamu fonlu; yazarlar çıkar çatışması bildirmiyor (tam metin).\n- Tam metin okundu (PMC6973181)."
  },
  {
    "id": "dutta-2026",
    "title": "Zinc-Induced Hematologic Toxicities: A Systematic Review of Descriptive Studies",
    "authors": [
      "Dutta A",
      "Chaudhary V",
      "Kumari S",
      "Rohita",
      "Sharma KK",
      "Pal B"
    ],
    "year": 2026,
    "type": "systematic-review",
    "doi": "10.1007/s12011-026-05136-z",
    "pmid": "42087025",
    "journal": "Biological Trace Element Research",
    "population": "Vaka sunumları ve vaka serileri; 34 yayın, 37 hasta (1972-2025); sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Aşırı çinko alımı bakır metabolizmasını bozarak bakır eksikliğine ve buna bağlı kan hücresi düşüklüklerine (anemi, nötropeni) yol açabiliyor.\n- Vakaların neredeyse hepsinde anemi, hepsinde düşük serum bakırı var; kaynak çoğunlukla takviye, takma diş yapıştırıcısı veya madeni para yutma.\n- Çinko kesilip bakır verilince kan değerleri genelde haftalar-aylar içinde düzeliyor; sinir sistemi bulguları daha yavaş ve bazen eksik düzeliyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| ~50 ile > 1500 | mg elementel Zn/gün | Hematolojik toksisite bildirilen vakalardaki günlük çinko aralığı (haftalar-yıllar) |\n\n## Sınırlılıklar\n\n- Yalnız vaka düzeyinde kanıt; doz-yanıt ilişkisi ve sıklık çıkarılamaz.\n- Uyarı amaçlı kullanılmalı, eşik olarak değil (eşik için schoofs-2024 / EFSA).\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "edwards-2024",
    "title": "Effects of an Acute Dose of Zinc Monomethionine Asparate and Magnesium Asparate (ZMA) on Subsequent Sleep and Next-Day Morning Performance (Countermovement Jumps, Repeated Sprints and Stroop Test)",
    "authors": [
      "Edwards BJ",
      "Adam RL",
      "Drummond D",
      "Gallagher C",
      "Pullinger SA",
      "Hulton AT"
    ],
    "year": 2024,
    "type": "rct",
    "doi": "10.3390/nu16152466",
    "pmid": "39125347",
    "journal": "Nutrients",
    "population": "Rekreasyonel antrenmanlı erkekler, n=19; tekrarlı ölçümlü, dengelenmiş sıralı üç koşul (hap yok, plasebo, ZMA), her biri iki gece",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- İki gece yatmadan önce alınan ZMA, aktimetri ile ölçülen uykuyu ve öznel uyku değerlendirmesini iyileştirmedi.\n- Ertesi sabah tekrarlı sprint performansında ve bilişsel testte (Stroop) yarar yok.\n- Dikey sıçrama ZMA'da plasebodan yüksek çıktı, ama hiç hap almama koşulundan farklı değildi; yazarlar farkın plasebo koşulundaki düşüşten kaynaklandığını tartışıyor. Yani ZMA'ya bağlanabilecek bir sıçrama yararı yok.\n- Katılımcıların besinle çinko, magnezyum ve B6 alımı yeterliydi; sonuç eksikliği olmayan, uyku düzeni iyi kişiler için geçerli.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 30 | mg | ZMA dozundaki çinko, yatmadan yaklaşık 30 dk önce 3 kapsül (tam metin, yöntem) |\n| 450 | mg | ZMA dozundaki magnezyum (tam metin, yöntem) |\n| 10,5 | mg | ZMA dozundaki B6 vitamini (tam metin, yöntem) |\n| 2 | gece | Uygulama süresi; uykuda etki görülmedi (özet) |\n\n## Sınırlılıklar\n\n- Küçük örneklem ve yalnız iki gecelik akut kullanım; uzun süreli kullanımın etkisi test edilmedi.\n- Uyku polisomnografi ile değil aktimetri ile ölçüldü.\n- Eksikliği veya uyku sorunu olan sporcuya genellenemez.\n- Yazarlar çıkar çatışması bildirmiyor.\n- Tam metin okundu (PMC11313716); yöntem, sonuçlar ve tartışmanın ilgili bölümleri hedefli okundu."
  },
  {
    "id": "efsa-2012-o3",
    "title": "Scientific Opinion on the Tolerable Upper Intake Level of eicosapentaenoic acid (EPA), docosahexaenoic acid (DHA) and docosapentaenoic acid (DPA)",
    "authors": [
      "EFSA NDA Panel"
    ],
    "year": 2012,
    "type": "consensus",
    "doi": "10.2903/j.efsa.2012.2815",
    "journal": "EFSA Journal",
    "population": "Avrupa genel nüfusu (çocuklar ve yetişkinler); sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Veriler EPA, DHA ve DPA için (tek tek ya da birlikte) resmi bir üst sınır (UL) koymaya yetmiyor.\n- Uzun süreli takviyede birlikte alınan EPA+DHA yaklaşık 5 g/gün'e kadar kendiliğinden kanama riskini artırmıyor; ürünün oksidasyona karşı dayanıklı olması şartı var.\n- Yetişkinlerde 5 g/gün'e kadar EPA+DHA ve tek başına 1,8 g/gün'e kadar EPA güvenlik kaygısı doğurmuyor; tek başına DHA için bu düzey yaklaşık 1 g/gün.\n- Yüksek dozlarda LDL kolesterolde küçük bir artış görülüyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 5 | g/gün EPA+DHA | Yetişkinlerde güvenlik kaygısı doğurmayan üst düzey (resmi UL değil) |\n| 1,8 | g/gün EPA | Tek başına EPA için güvenlik kaygısı doğurmayan düzey |\n| ~1 | g/gün DHA | Tek başına DHA için güvenlik kaygısı doğurmayan düzey (genel nüfus) |\n| 2-6 | g/gün EPA+DHA | Bu aralıkta LDL kolesterolde yaklaşık %3 artış |\n| 250-500 | mg/gün EPA+DHA | Kalp-damar sağlığı için Avrupa yetişkin beslenme önerisi |\n\n## Sınırlılıklar\n\n- 2012 tarihli; tek başına DHA için güvenli düzey 2026'da yeniden değerlendirildi ve 1 g/gün korundu (EFSA 2026, ayrı kaynak).\n- Bu sayılar resmi bir UL değil, \"güvenlik kaygısı yok\" düzeyi; sporculara özgü veri yok.\n- PubMed'de dizinli değil; özet Crossref kaydından okundu.\n- Yalnız özet okundu (Crossref'teki özet)."
  },
  {
    "id": "efsa-2014-biotin",
    "title": "Scientific Opinion on Dietary Reference Values for biotin",
    "authors": [
      "EFSA NDA Panel"
    ],
    "year": 2014,
    "type": "consensus",
    "doi": "10.2903/j.efsa.2014.3580",
    "journal": "EFSA Journal",
    "population": "Genel nüfus (AB); sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Biotin (B7) birkaç karboksilaz enziminin yardımcısıdır; beslenmeye bağlı eksikliği nadirdir.\n- Gereksinim hesaplanamadığından yeterli alım (AI) gözlenen alımlara göre verildi.\n- SCF üst sınır türetemedi; gözlenen alım düzeylerinin genel nüfus için risk oluşturmadığını belirtti.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 40 | µg/gün | Yetişkin yeterli alım (AI) |\n\n## Sınırlılıklar\n\n- Üst sınırın olmaması veri eksikliğinden; yüksek dozun laboratuvar testlerini bozması bu görüşün konusu değil (li-2017, li-2020).\n- Sporcuya özgü değil.\n- Tam metin okundu (EFSA Journal PDF, EFSA sitesinin arşiv kopyası; PubMed'de dizinli değil)."
  },
  {
    "id": "efsa-2014-niasin",
    "title": "Scientific Opinion on Dietary Reference Values for niacin",
    "authors": [
      "EFSA NDA Panel"
    ],
    "year": 2014,
    "type": "consensus",
    "doi": "10.2903/j.efsa.2014.3759",
    "journal": "EFSA Journal",
    "population": "Genel nüfus (AB); sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Niasin, nikotinik asit ve nikotinamid için ortak addır; vücut bir kısmını triptofan amino asidinden üretir.\n- AB'de iki ayrı üst sınır var (SCF 2002, bu görüşte aktarılıyor): serbest nikotinik asit ve nikotinamid için ayrı değerler; gebelik ve emzirmede veri yetersiz olduğundan uygulanmıyor.\n- Nikotinik asit sınırı, düşük dozda görülen ara sıra yüz kızarması (flushing) bulgusuna 3 kat güvenlik payı uygulanarak türetildi.\n- Nikotinamid sınırı, diyabet hastalarında yan etki görülmeyen düzeye 2 kat güvenlik payı uygulanarak türetildi.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 10 | mg/gün | Yetişkin serbest nikotinik asit UL (SCF 2002) |\n| 900 | mg/gün | Yetişkin nikotinamid UL (SCF 2002) |\n| 30 | mg/gün | Ara sıra flushing görülen nikotinik asit alımı (nikotinik asit UL'sinin dayanağı) |\n| 25 | mg/kg/gün | Nikotinamid için diyabet hastalarında yan etki görülmeyen düzey (NOAEL) |\n\n## Sınırlılıklar\n\n- Üst sınırlar bu görüşte türetilmedi; SCF 2002 görüşünden aktarılıyor (SCF görüşünün DOI'si yok).\n- Metin \"serbest nikotinik asit\" diyor; sınırın besindeki niasini kapsamadığı açıkça yazılmamış. Katalogda kapsam \"takviye\" olarak kullanılır (IOM de sentetik formlarla sınırlıyor, iom-1998).\n- Sporcuya özgü değil.\n- Tam metin okundu (EFSA Journal PDF, Wiley sayfasının arşiv kopyası; PubMed'de dizinli değil)."
  },
  {
    "id": "efsa-2014-pantotenik",
    "title": "Scientific Opinion on Dietary Reference Values for pantothenic acid",
    "authors": [
      "EFSA NDA Panel"
    ],
    "year": 2014,
    "type": "consensus",
    "doi": "10.2903/j.efsa.2014.3581",
    "journal": "EFSA Journal",
    "population": "Genel nüfus (AB); sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Pantotenik asit (B5) koenzim A'nın yapı taşıdır; besinlerde çok yaygın olduğu için eksikliği nadirdir.\n- Gereksinim hesaplanamadığından yeterli alım (AI) gözlenen alımlara göre verildi.\n- SCF üst sınır türetemedi; toksisitesi düşük ve günde 2 g'a kadar dozların kullanıldığı klinik çalışmalar genel nüfus için risk göstermedi.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 5 | mg/gün | Yetişkin yeterli alım (AI) |\n| 2 | g/gün | Risk görülmeyen klinik çalışmalarda kullanılan en yüksek doz (SCF 2002, bu görüşte aktarılıyor) |\n\n## Sınırlılıklar\n\n- Üst sınırın olmaması veri eksikliğinden.\n- Sporcuya özgü değil.\n- Tam metin okundu (EFSA Journal PDF, EFSA sitesinin arşiv kopyası; PubMed'de dizinli değil)."
  },
  {
    "id": "efsa-2014-zn",
    "title": "Scientific Opinion on Dietary Reference Values for zinc",
    "authors": [
      "EFSA NDA Panel"
    ],
    "year": 2014,
    "type": "consensus",
    "doi": "10.2903/j.efsa.2014.3844",
    "pmid": "42087959",
    "journal": "EFSA Journal",
    "population": "Genel nüfus; yetişkin referans ağırlığı erkekte 68,1 kg, kadında 58,5 kg; sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- EFSA, çinko gereksinimini dışkıyla kaybedilen çinkoya dayanarak hesapladı ve beslenmedeki fitatın emilimi azaltıcı etkisini hesaba kattı.\n- Bu yüzden önerilen alım tek bir sayı değil; günlük fitat alımına göre değişen bir aralık.\n- Yetişkinde gereksinim vücut ağırlığıyla ilişkili; ağırlığa göre düzeltildiğinde cinsiyet farkı kalmıyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 9,4-16,3 | mg/gün | Yetişkin erkek önerilen alımı (PRI); fitat alımı 300-1200 mg/gün aralığına göre |\n| 7,5-12,7 | mg/gün | Yetişkin erkek ortalama gereksinimi (AR); aynı fitat aralığına göre |\n\n## Sınırlılıklar\n\n- Üst sınır bu görüşün konusu değil (özette yok); üst sınır için schoofs-2024 ikincil aktarımı kullanılır.\n- Sporcunun ter ve antrenman kayıpları ayrıca ele alınmıyor.\n- Yalnız özet okundu (PubMed özeti; PMC13136992 yalnız PDF, indirilemedi)."
  },
  {
    "id": "efsa-2015-b12",
    "title": "Scientific Opinion on Dietary Reference Values for cobalamin (vitamin B12)",
    "authors": [
      "EFSA NDA Panel"
    ],
    "year": 2015,
    "type": "consensus",
    "doi": "10.2903/j.efsa.2015.4150",
    "pmid": "42109795",
    "journal": "EFSA Journal",
    "population": "Genel nüfus (AB); sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- B12 için yetişkin yeterli alımı (AI), birkaç kan belirtecinin normal aralıkta kaldığı alım düzeyine göre verildi.\n- Sağlıklı kişide besinden ya da takviyeden fazla B12 ile ilişkili yan etki bulunmadı; bu yüzden üst sınır türetilemedi (SCF 2000).\n- Emilimi bozuk hastalarda uzun süre yüksek doz oral ya da iğne ile B12 kullanımında yan etki görülmedi.\n- Bağırsaktaki özel taşıyıcı sistem doyunca B12 yalnız pasif yolla ve çok az emilir.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 4 | µg/gün | Yetişkin yeterli alım (AI) |\n| 1-5 | mg/gün | Emilimi bozuk hastalarda uzun süre yan etkisiz kullanılan dozlar |\n| 1-2 | % | Taşıyıcı sistem doyduğunda yüksek oral dozdan pasif emilen pay |\n\n## Sınırlılıklar\n\n- Üst sınırın olmaması yan etki bulunamamasından; çok yüksek dozların uzun süreli etkisi sağlıklı kişide sistematik incelenmemiş.\n- Sporcuya özgü değil.\n- Tam metin okundu (EFSA Journal PDF, Wiley sayfasının arşiv kopyası; PMC13151598 kaydı da var)."
  },
  {
    "id": "efsa-2015-mg",
    "title": "Scientific Opinion on Dietary Reference Values for magnesium",
    "authors": [
      "EFSA NDA Panel"
    ],
    "year": 2015,
    "type": "consensus",
    "doi": "10.2903/j.efsa.2015.4186",
    "pmid": "42109801",
    "journal": "EFSA Journal",
    "population": "Genel nüfus (AB'de dokuz ülkenin beslenme anketleri); sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- EFSA, magnezyum için ortalama gereksinim belirleyemedi; sağlıklı nüfusun gözlenen alımlarına dayanan yeterli alım (AI) değerleri koydu.\n- Yetişkin erkek ve kadın için ayrı yeterli alım değeri var; gebelik ve emzirmede ek ihtiyaç kanıtı bulunmadı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 350 | mg/gün | Yetişkin erkek yeterli alımı (toplam alım hedefi, üst sınır değil) |\n| 300 | mg/gün | Yetişkin kadın yeterli alımı |\n\n## Sınırlılıklar\n\n- Değerler gözlenen alıma dayanıyor; sporcu ihtiyacını özel olarak ele almıyor.\n- Üst sınır bu görüşün konusu değil (üst sınır için efsa-2024-mg).\n- Yalnız özet okundu (PubMed özeti; PMC13151575 yalnız PDF, indirilemedi)."
  },
  {
    "id": "efsa-2016-tiamin",
    "title": "Dietary reference values for thiamin",
    "authors": [
      "EFSA NDA Panel"
    ],
    "year": 2016,
    "type": "consensus",
    "doi": "10.2903/j.efsa.2016.4653",
    "pmid": "42006014",
    "journal": "EFSA Journal",
    "population": "Genel nüfus (AB); sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Tiamin (B1) gereksinimi enerji alımına bağlı olarak verilir.\n- SCF, ağızdan yüksek tiamin alımının yan etkilerine dair insan verisi kısıtlı ve doz-yanıt çalışması olmadığı için üst sınır (UL) belirleyemedi.\n- Tiamin emilimi günde 5 mg'ın üzerinde azalır; emilen fazla tiamin idrarla atılır.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 5 | mg/gün | Bu alımın üzerinde tiamin emilimi azalır |\n\n## Sınırlılıklar\n\n- Üst sınırın olmaması veri eksikliğinden; yüksek dozun güvenli olduğu kanıtlanmış değil (iom-1998 ile birlikte okunmalı).\n- Sporcuya özgü değil.\n- Tam metin okundu (PMC13088889)."
  },
  {
    "id": "efsa-2017-k",
    "title": "Dietary reference values for vitamin K",
    "authors": [
      "EFSA NDA Panel"
    ],
    "year": 2017,
    "type": "consensus",
    "doi": "10.2903/j.efsa.2017.4780",
    "pmid": "32625486",
    "journal": "EFSA Journal",
    "population": "Genel nüfus (tüm yaş ve cinsiyet grupları); sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- EFSA, K vitamini için ortalama gereksinim belirleyemedi; yalnız yeterli alım (AI) değeri koydu.\n- Menakinonlar (K2) hakkındaki kanıt yetersiz bulunduğu için yeterli alım yalnız filokinon (K1) için tanımlandı.\n- K vitamini için bir üst alım sınırı (UL) yok; SCF uygun kanıt bulamamıştı ve bu görüş UL'yi yeniden ele almadı (tam metin).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 1 | µg/kg vücut ağırlığı/gün | Filokinon yeterli alımı (tüm gruplar) |\n| 70 | µg/gün | Yetişkin filokinon yeterli alımı |\n\n## Sınırlılıklar\n\n- K2 için referans değer yok; K2 dozları bu değerle kıyaslanamaz.\n- UL olmaması \"yüksek doz güvenli\" demek değildir; yalnız kanıt yetersizliğini gösterir.\n- Tam metin okundu (PMC7010012)."
  },
  {
    "id": "efsa-2017-riboflavin",
    "title": "Dietary Reference Values for riboflavin",
    "authors": [
      "EFSA NDA Panel"
    ],
    "year": 2017,
    "type": "consensus",
    "doi": "10.2903/j.efsa.2017.4919",
    "pmid": "32625611",
    "journal": "EFSA Journal",
    "population": "Genel nüfus (AB); sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Riboflavin (B2) için resmi üst sınır yok.\n- SCF, yüksek riboflavin alımının yan etkisine dair klinik kanıt yeterli olmadığı için üst sınır türetemedi.\n- Besinden ya da takviyeden yüksek riboflavin alımıyla bildirilmiş yan etki yok.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Kaynak \"riboflavin için üst sınır konamadı\" ifadesinin dayanağıdır.\n\n## Sınırlılıklar\n\n- Üst sınırın olmaması veri eksikliğinden (iom-1998 ile birlikte okunmalı).\n- Sporcuya özgü değil.\n- Tam metin okundu (PMC7010026)."
  },
  {
    "id": "efsa-2021-ala",
    "title": "Scientific opinion on the relationship between intake of alpha-lipoic acid (thioctic acid) and the risk of insulin autoimmune syndrome",
    "authors": [
      "EFSA NDA Panel",
      "Turck D",
      "Castenmiller J",
      "de Henauw S",
      "Hirsch-Ernst KI"
    ],
    "year": 2021,
    "type": "consensus",
    "doi": "10.2903/j.efsa.2021.6577",
    "pmid": "34122657",
    "journal": "EFSA Journal",
    "population": "Genel nüfus; literatürdeki 49 vaka raporunun ve ilgili verinin değerlendirmesi (Avrupa Komisyonu talebiyle); sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Takviye olarak alınan alfa lipoik asit (ALA), belirli doku tipi genlerini (HLA-DRB1*04:06, *04:03) taşıyan kişilerde insülin otoimmün sendromu riskini artırıyor. Bu sendromda vücut insüline karşı antikor üretir ve tekrarlayan, bazen bayılmaya varan kan şekeri düşmeleri olur.\n- Yatkın kişiler genetik test yapılmadan belirlenemiyor.\n- İncelenen bütün vakalarda ALA bırakıldıktan sonra sendrom haftalar ile aylar içinde düzeldi.\n- Sendromun görülmeyeceği bir doz eşiği belirlenemiyor; eşik kişiden kişiye değişiyor olabilir. Besinlerdeki doğal ALA ile ilişkili vaka yok.\n- Sendrom nadir; Avrupa'da Japonya'dakinden (2017-2018'de 100.000 kişide yaklaşık 0,017) daha seyrek olduğu düşünülüyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 49 | vaka | Literatürdeki ALA ile ilişkili insülin otoimmün sendromu vakası; 20'si Avrupa'da (tam metin) |\n| 7-120 | gün | ALA başlangıcından belirtilere kadar geçen süre; doz ile süre arasında ilişki yok (tam metin) |\n| yok | — | Güvenli doz eşiği belirlenemedi; resmi üst sınır yok |\n\n## Sınırlılıklar\n\n- Görev yalnız insülin otoimmün sendromu riskiyle sınırlı; ALA'nın öteki olası yan etkileri değerlendirilmedi.\n- Kanıt vaka raporlarına dayanıyor; sıklık kesin hesaplanamıyor ve tanı konmamış vakalar olabilir.\n- Tam metinde Danimarka DTU'nun sıçan verisinden hesapladığı 42 mg/gün \"üst güvenli alım\" alıntılanıyor; bu EFSA'nın kendi değeri değil ve EFSA eşik belirlenemez diyor. Uygulamada üst sınır olarak kullanılmaz.\n- Tam metin okundu (PMC8173454)."
  },
  {
    "id": "efsa-2022-zn",
    "title": "Safety of zinc l‐carnosine as a Novel food pursuant to Regulation (EU) 2015/2283 and the bioavailability of zinc from this source in the context of Directive 2002/46/EC on food supplements",
    "authors": [
      "EFSA NDA Panel"
    ],
    "year": 2022,
    "type": "consensus",
    "doi": "10.2903/j.efsa.2022.7332",
    "pmid": "35706682",
    "journal": "EFSA Journal",
    "population": "Yetişkinler; yeni gıda (novel food) olarak çinko L-karnozinin güvenlik ve biyoyararlanım değerlendirmesi; sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- EFSA, takviye kaynağı olarak başvurulan çinko L-karnozinin güvenliğini değerlendirdi.\n- Metin, Avrupa Gıda Bilimsel Komitesi'nin (SCF) 2003'te yetişkinler için koyduğu çinko üst sınırını aktarıyor; sınır 14 haftaya kadar süren takviye çalışmalarına dayanıyor ve gebe ile emzikli kadınları da kapsıyor.\n- Ürünün kendisi için sonuç olumsuz: parçacıklı yapısı yeterince tanımlanmadığı için güvenliği kanıtlanmadı ve bu formdan çinkonun biyoyararlanımı belirlenemedi.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 25 | mg/gün | Yetişkin çinko üst sınırı (UL), SCF 2003; gebe ve emzikliler dahil (tam metin) |\n| 14 | hafta | UL'nin dayandığı takviye çalışmalarının en uzun süresi (tam metin) |\n| yaklaşık 25 | mg Zn | Başvurulan günlük en yüksek kullanım (112,5 mg çinko L-karnozin) içindeki çinko (tam metin) |\n\n## Sınırlılıklar\n\n- Görüş çinko L-karnozin hakkında; UL yalnız aktarılıyor, yeniden değerlendirilmiyor.\n- UL'nin \"besin ve takviye toplamı\" kapsamı bu metinde ayrıca yazmıyor; SCF tanımından geliyor.\n- Sporculara özel değil.\n- Tam metin okundu (PMC9186148)."
  },
  {
    "id": "efsa-2023-b6",
    "title": "Scientific opinion on the tolerable upper intake level for vitamin B6",
    "authors": [
      "EFSA NDA Panel"
    ],
    "year": 2023,
    "type": "consensus",
    "doi": "10.2903/j.efsa.2023.8006",
    "pmid": "37207271",
    "journal": "EFSA Journal",
    "population": "Genel nüfus (yetişkinler, gebe ve emzikliler, çocuklar); sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Aşırı B6 alımı ile periferik nöropati arasındaki ilişki iyi biliniyor; üst sınır bu yan etkiye göre konuldu.\n- İnsan verisinden ve köpek çalışmasından hesaplanan iki değerin orta noktası aşağı yuvarlanarak yetişkin sınırı belirlendi.\n- Sınır besin ve takviyeden gelen toplam alıma ve bütün B6 formlarına uygulanır (tam metin).\n- Avrupa'da sınırı yalnız yüksek dozlu B6 takviyesini düzenli kullananların aşabileceği belirtiliyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 12 | mg/gün | Yetişkin B6 üst sınırı (UL); toplam alım, tüm B6 formları |\n| 50 | mg/gün | İnsan verisinden referans nokta; belirsizlik faktörü 4 |\n\n## Sınırlılıklar\n\n- Genel nüfus için; sporcuya özel değil.\n- B kompleks ürünlerinde B6 dozu sık sık bu sınırı aşabilir; uygulama ürünün etiketteki B6 miktarını ayrıca kıyaslamalı.\n- Tam metin okundu (PMC10189633)."
  },
  {
    "id": "efsa-2023-d",
    "title": "Scientific opinion on the tolerable upper intake level for vitamin D, including the derivation of a conversion factor for calcidiol monohydrate",
    "authors": [
      "EFSA NDA Panel"
    ],
    "year": 2023,
    "type": "consensus",
    "doi": "10.2903/j.efsa.2023.8145",
    "pmid": "37560437",
    "journal": "EFSA Journal",
    "population": "Genel nüfus (yetişkinler, ergenler, çocuklar); sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- EFSA, D vitamini için güvenli üst alım sınırını (UL) yeniden belirledi; kritik yan etki olarak kalıcı hiperkalsiüri seçildi.\n- İki RCT'de yan etki görülen en düşük doz temel alınıp bir belirsizlik payıyla bölünerek yetişkin sınırı hesaplandı.\n- D2 ve D3 aynı değerde sayılıyor; D vitamini eşdeğeri (VDE) birimi kullanılıyor.\n- Avrupa'da bu sınırı yalnız yüksek dozlu takviyeyi düzenli kullananların aşabileceği belirtiliyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 100 | µg VDE/gün | Yetişkin ve 11-17 yaş üst sınırı (UL) |\n| 250 | µg/gün | Yan etki görülen en düşük doz (LOAEL) |\n| 2,5 | katsayı | LOAEL'e uygulanan belirsizlik faktörü |\n| 1 µg = 40 | IU | D2/D3 için µg ile IU çevrimi (tam metin) |\n| 2,5 nmol/L = 1 | ng/mL | Serum 25(OH)D birim çevrimi (tam metin) |\n\n## Sınırlılıklar\n\n- Genel nüfus için; sporculara özel bir sınır değil.\n- Sınır toplam alıma (besin + takviye) uygulanır.\n- Tam metin okundu (PMC10407748)."
  },
  {
    "id": "efsa-2023-folat",
    "title": "Scientific opinion on the tolerable upper intake level for folate",
    "authors": [
      "EFSA NDA Panel"
    ],
    "year": 2023,
    "type": "consensus",
    "doi": "10.2903/j.efsa.2023.8353",
    "pmid": "37965303",
    "journal": "EFSA Journal",
    "population": "Genel nüfus (yetişkinler, gebe ve emzikliler, çocuklar, bebekler); sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Üst sınır için kritik risk, B12 eksikliği olan kişilerde yüksek folik asidin nörolojik bulguların ilerlemesine yol açması.\n- Bilişsel gerileme, kolorektal ve prostat kanseri ile nedensel ilişki için kanıt yetersiz bulundu.\n- SCF'nin önceki sınırları korundu; sınır folik asit ve onaylı 5-MTHF tuzlarının toplamına uygulanır.\n- Besinlerdeki doğal folat için yüksek alım riski kanıtı yok ve doğal folata üst sınır uygulanmaz (tam metin).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 1000 | µg/gün | Yetişkin üst sınırı (UL); folik asit + 5-MTHF tuzları (takviye ve zenginleştirilmiş besin), doğal folat hariç |\n\n## Sınırlılıklar\n\n- Genel nüfus için; sporcuya özel değil.\n- Tam metin okundu (PMC10641704)."
  },
  {
    "id": "efsa-2024-fe",
    "title": "Scientific opinion on the tolerable upper intake level for iron",
    "authors": [
      "EFSA NDA Panel"
    ],
    "year": 2024,
    "type": "consensus",
    "doi": "10.2903/j.efsa.2024.8819",
    "pmid": "38868106",
    "journal": "EFSA Journal",
    "population": "Genel nüfus (yetişkinler, gebe ve emzikliler, çocuklar, bebekler); sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Vücutta demir birikiminin organlara zarar verdiği biliniyor ama hiçbir grup için üst sınır (UL) belirlenemedi.\n- Bunun yerine, takviyede siyah dışkı görülmeyen dozlara dayanan bir \"güvenli alım düzeyi\" konuldu; bu, üst sınırdan daha sınırlı bir kavram çünkü riskin başladığı düzey tanımlı değil.\n- Güvenli düzey, doktor gözetiminde demir alan kişilere uygulanmaz; eksiklik tedavisinde bu düzey ve üstü dozlar kullanılabiliyor (tam metin).\n- Kalıtsal hemokromatoz, demir birikimine yatkınlık yaratan bir durum olarak ele alınıyor (tam metin).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 40 | mg/gün | Yetişkin güvenli alım düzeyi (toplam alım); UL değil |\n| 20-25 | mg/gün | Siyah dışkı görülmeyen takviye dozu (yaklaşık 15 mg/gün besin alımına ek) |\n| 35 | mg/gün | 15-17 yaş güvenli alım düzeyi |\n\n## Sınırlılıklar\n\n- \"Güvenli alım düzeyi\" bir üst sınır değildir; arayüzde öyle etiketlenmeli.\n- Dayanak bulgusu (siyah dışkı) kendi başına zararlı değil; ihtiyatlı bir uç nokta.\n- Tam metin okundu (PMC11167337)."
  },
  {
    "id": "efsa-2024-mg",
    "title": "Safety of magnesium l‐threonate as a novel food pursuant to regulation (EU) 2015/2283 and bioavailability of magnesium from this source in the context of Directive 2002/46/EC",
    "authors": [
      "EFSA NDA Panel"
    ],
    "year": 2024,
    "type": "consensus",
    "doi": "10.2903/j.efsa.2024.8656",
    "pmid": "38481468",
    "journal": "EFSA Journal",
    "population": "Yetişkinler (gebe ve emzikliler hariç); sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Magnezyum L-treonat takviye kaynağı olarak güvenli bulundu ve magnezyumun bu formdan emildiği kabul edildi.\n- Önerilen en yüksek günlük 3000 mg L-treonat bileşiğinin yalnız yaklaşık 250 mg'ı magnezyumdur; bu da takviye magnezyumu için üst sınıra eşittir. **Üst sınır bileşiğin (tuzun) ağırlığına değil, içindeki elementel magnezyuma uygulanır.**\n- Görüş, SCF'nin 2001'de koyduğu sınırı aktarıyor: dayanak, takviye magnezyumla görülen hafif ishal. Sınır kolay ayrışan tuzlar (klorür, sülfat, aspartat, laktat) ve magnezyum oksit gibi bileşiklerden gelen takviye magnezyumuna uygulanır; besinlerdeki doğal magnezyumu kapsamaz (tam metin).\n- Aynı metin, EFSA 2015 yeterli alım değerlerini de aktarıyor (erkek 350, kadın 300 mg/gün).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 250 | mg elementel Mg/gün | Takviye magnezyumu üst sınırı (UL), yetişkin; besindeki magnezyum dahil değil |\n| 250 | mg/gün | SCF'nin yan etki görülmeyen dozu (NOAEL), belirsizlik faktörü 1 (tam metin) |\n| 3000 mg ≈ 250 | mg Mg | 3000 mg magnezyum L-treonat içindeki elementel magnezyum |\n| 7,5-8,8 | % | Magnezyum L-treonatın magnezyum içeriği (tam metin, üretim partileri) |\n\n## Sınırlılıklar\n\n- Biyoyararlanım yalnız \"bu formdan magnezyum emiliyor\" düzeyinde değerlendirildi; diğer formlarla kıyas yapılmadı.\n- Üst sınır genel nüfus içindir; sporculara özel değil.\n- Tam metin okundu (PMC10934248)."
  },
  {
    "id": "efsa-2026-dha",
    "title": "Scientific Opinion on the tolerable upper intake level for supplemental docosahexaenoic acid",
    "authors": [
      "EFSA Panel on Nutrition",
      "Novel Foods and Food Allergens (NDA)",
      "Turck D",
      "Bohn T",
      "Cámara M",
      "Castenmiller J"
    ],
    "year": 2026,
    "type": "consensus",
    "doi": "10.2903/j.efsa.2026.9858",
    "pmid": "41542352",
    "journal": "EFSA Journal",
    "population": "Tüm yaş grupları (bebek, çocuk, ergen, yetişkin, gebe ve emziren); en az 8 hafta yalnız DHA (EPA/DHA < 0,3) verilen insan çalışmalarının sistematik derlemesi",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Tek başına (ya da ağırlıkla) DHA içeren takviyeler için kendiliğinden kanama riski kritik etki olarak seçildi.\n- Doz-yanıt ilişkisini kuracak veri yetersiz olduğu için resmi üst sınır (UL) konamadı.\n- Bunun yerine, yan etki görülmeyen alımlara dayanan güvenli alım düzeyi 2012'deki gibi günde 1 g DHA olarak korundu.\n- Bu düzey her kimyasal form (trigliserit, etil ester, fosfolipid) ve kaynak (balık yağı konsantresi, alg, kril) için geçerli; EPA/DHA oranı 0,3'ün altındaki ürünleri kapsıyor.\n- 2012 görüşündeki EPA + DHA toplamı için 5 g/gün ve tek başına EPA için 1,8 g/gün \"güvenlik kaygısı yok\" değerleri bu görüşte değiştirilmedi (yalnız DHA değerlendirildi).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 1 | g/gün DHA | Yalnız DHA (EPA/DHA < 0,3) için güvenli alım düzeyi; resmi UL değil (tam metin) |\n| 0,3 | EPA/DHA oranı | Bu oranın altındaki ürünler \"yalnız DHA\" sayılır (tam metin) |\n| 8 | hafta | Değerlendirmeye alınan en kısa takviye süresi (tam metin) |\n\n## Sınırlılıklar\n\n- Güvenli alım düzeyi UL değildir; üstünde zarar kanıtlandığı anlamına gelmez, yalnız bu düzeyin üstü için veri yetersizdir.\n- Sporculara özgü değerlendirme yok; Amerikan futbolcularında 2-6 g/gün DHA çalışmaları derlemede yer alıyor ama güvenli düzeyi değiştirmedi.\n- Tam metin okundu (PMC12802091)."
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
    "id": "elosegui-2022",
    "title": "Interaction Between Caffeine and Creatine When Used as Concurrent Ergogenic Supplements: A Systematic Review",
    "authors": [
      "Elosegui S",
      "López-Seoane J",
      "Martínez-Ferrán M",
      "Pareja-Galeano H"
    ],
    "year": 2022,
    "type": "systematic-review",
    "doi": "10.1123/ijsnem.2021-0262",
    "pmid": "35016154",
    "journal": "International Journal of Sport Nutrition and Exercise Metabolism",
    "population": "10 çalışma; kafein ve kreatini birlikte kullanan sağlıklı ve aktif kişiler (spor dalı karışık)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kreatin yüklemesinden sonra egzersiz öncesi alınan tek doz kafein, kafeinin performans etkisini bozmuyor gibi görünüyor (3 çalışma); bir çalışmada ise yalnız kafein tek başına yararlı bulundu.\n- Kreatin yüklemesi boyunca her gün kafein de alındığında 2 çalışmada kreatinin yararı kayboldu, 3 çalışmada etkileşim görülmedi, 1 çalışmada iki takviye birbirini güçlendirdi.\n- Önerilen olası sebepler: iki maddenin kasın gevşeme süresine zıt etkisi ve birlikte alındığında artan mide-bağırsak şikayeti.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 10 | çalışma | Derlemeye giren çalışma sayısı |\n| 2 / 3 / 1 | çalışma | Yükleme boyunca günlük kafeinde: yararı bozan / etkileşim yok / sinerji |\n\n## Sınırlılıklar\n\n- Az sayıda ve küçük çalışma; protokoller çok farklı; meta-analiz yapılmadı.\n- Basketbol ya da takım sporuna özgü değil.\n- Yalnız özet okundu (tam metin kapalı); sayılar yalnız özetten."
  },
  {
    "id": "farrokhyar-2014",
    "title": "Prevalence of Vitamin D Inadequacy in Athletes: A Systematic-Review and Meta-Analysis",
    "authors": [
      "Farrokhyar F",
      "Tabasinejad R",
      "Dao D",
      "Peterson D",
      "Ayeni OR",
      "Hadioonzadeh R"
    ],
    "year": 2014,
    "type": "meta-analysis",
    "doi": "10.1007/s40279-014-0267-6",
    "pmid": "25277808",
    "journal": "Sports Medicine",
    "population": "Sporcular; 23 çalışma, 2313 sporcu (%76 erkek, yaş ortalaması 22,5)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sporcuların yarısından fazlasında D vitamini yetersizliği var; oran coğrafyaya göre değişiyor.\n- Kış ve ilkbahar aylarında, salon sporlarında ve yüksek enlemde yetersizlik riski artıyor.\n- Sakatlık sık görülüyor ama D vitamini durumuyla ilişkisi bu verilerle netleşmiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| < 32 | ng/mL | Bu çalışmada yetersizlik tanımı (serum 25(OH)D) |\n| 56 (%95 GA 44-67) | % | Sporcularda yetersizlik yaygınlığı |\n| 1,85 (1,27-2,70) | RR | Kış ve ilkbahar mevsiminde yetersizlik riski |\n| 1,19 (1,09-1,30) | RR | Salon sporlarında yetersizlik riski |\n\n## Sınırlılıklar\n\n- Çalışmalar arasında ölçüm yöntemi ve tanım farklı; heterojenlik yüksek.\n- Sakatlık verisi yalnız 7 çalışmadan; nedensellik kurulamıyor.\n- Eşik ng/mL biriminde; nmol/L çevrimi ayrı kaynağa dayanmalı (efsa-2023-d tam metninde 2,5 nmol/L = 1 ng/mL).\n- Yalnız özet okundu (PubMed özeti)."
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
    "id": "feinberg-2023",
    "title": "Nutritional Supplement and Dietary Interventions as a Prophylaxis or Treatment of Sub-Concussive Repetitive Head Impact and Mild Traumatic Brain Injury: A Systematic Review",
    "authors": [
      "Feinberg C",
      "Dickerson Mayes K",
      "Jarvis RC",
      "Carr C",
      "Mannix R"
    ],
    "year": 2023,
    "type": "systematic-review",
    "doi": "10.1089/neu.2022.0498",
    "pmid": "36680752",
    "journal": "Journal of Neurotrauma",
    "population": "15 çalışma (10 RCT), 1.139 kişi; hafif beyin hasarı geçirenler ya da tekrarlayan kafa darbesine maruz kalanlar (çoğunlukla Amerikan futbolcuları)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Hafif beyin hasarı ve tekrarlayan kafa darbeleri için incelenen 8 besin / takviye müdahalesinden yalnız omega-3, melatonin ve bir çam kabuğu özütü birden fazla çalışmada sınandı.\n- Kafa darbesine maruz kalan sporcularda nörotravmayı önlemek için en güçlü kanıt omega-3 için.\n- Melatonin ve çam kabuğu özütü uzun süren sarsıntı belirtilerinde yararlı olabilir; daha fazla çalışma gerekli.\n- 15 çalışmanın 7'si düşük yanlılık riskli.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 15 / 10 | çalışma / RCT | Dahil edilen çalışmalar (yalnız özetten) |\n| 1.139 | kişi | Toplam katılımcı (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Omega-3 kanıtı çoğunlukla Amerikan futbolunda bir kan belirtecine (nörofilament hafif zincir, NfL: sinir hücresi hasarında kana geçen bir protein) dayanıyor; sarsıntı sıklığı ya da iyileşme süresi gibi klinik sonuçlar ölçülmedi.\n- Basketbolda kafa darbesi maruziyeti çok daha düşük; basketbolda çalışma yok.\n- Amerikan futbolu çalışmalarında kullanılan DHA dozları (2-6 g/gün) EFSA'nın yalnız DHA için güvenli düzeyinin (1 g/gün) üstünde.\n- Yalnız özet okundu (tam metin açık erişimde değil)."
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
    "id": "fernandez-landa-2023",
    "title": "Effects of Creatine Monohydrate on Endurance Performance in a Trained Population: A Systematic Review and Meta-analysis",
    "authors": [
      "Fernández-Landa J",
      "Santibañez-Gutierrez A",
      "Todorovic N",
      "Stajer V",
      "Ostojic SM"
    ],
    "year": 2023,
    "type": "meta-analysis",
    "doi": "10.1007/s40279-023-01823-2",
    "pmid": "36877404",
    "journal": "Sports Medicine",
    "population": "Antrenmanlı kişiler; 13 plasebo kontrollü çalışma",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Antrenmanlı kişilerde kreatin monohidrat dayanıklılık performansını değiştirmiyor; etki sıfıra çok yakın.\n- Yayın yanlılığına karşı yapılan düzeltmeden sonra da sonuç aynı kalıyor.\n- Kreatinin yararı kısa ve yüksek şiddetli eforlarla sınırlı; uzun süreli aerobik performans için kullanılmasını destekleyen kanıt yok.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 13 | çalışma | Analize giren çalışma sayısı |\n| -0,07 | SMD | Dayanıklılık performansı (%95 GA -0,32 ile 0,18; anlamsız) |\n\n## Sınırlılıklar\n\n- Dayanıklılık testleri çeşitli (zamana karşı, tükenene kadar vb.); takım sporuna özgü değil.\n- Örneklemler küçük.\n- Yazarlarda kreatin sektörü bağlantısı özette bildirilmemiş.\n- Yalnız özet okundu (tam metin kapalı); sayılar yalnız özetten."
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
    "id": "fischer-1984",
    "title": "Effect of zinc supplementation on copper status in adult man",
    "authors": [
      "Fischer PW",
      "Giroux A",
      "L'Abbé MR"
    ],
    "year": 1984,
    "type": "rct",
    "doi": "10.1093/ajcn/40.4.743",
    "pmid": "6486080",
    "journal": "The American Journal of Clinical Nutrition",
    "population": "Sağlıklı yetişkin erkekler (Kanada); çinko ya da plasebo, 6 hafta; örneklem sayısı özette yok",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sağlıklı erkeklere 6 hafta boyunca günde iki kez çinko ya da plasebo verildi ve bakır durumu bakıra bağlı enzimlerle izlendi.\n- Çinko grubunda kırmızı kan hücresindeki bakır-çinko süperoksit dismutaz (bakıra bağlı bir enzim) aktivitesi 6. haftada plaseboya göre anlamlı düştü.\n- Plazma bakırı ve bakıra bağlı başka bir kan enzimi değişmedi; yani bakır durumu kan bakırı normalken bozulmaya başlayabiliyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 2 × 25 | mg/gün | Verilen çinko (toplam 50 mg/gün); yalnız özetten |\n| 50 | mg/gün | Günlük toplam çinko dozu |\n| 6 | hafta | Süre; enzim düşüşü 6. haftada anlamlı (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Örneklem sayısı ve randomizasyon özette belirtilmemiş (PubMed \"kontrollü klinik çalışma\" olarak sınıflıyor).\n- Kısa süre; klinik bakır eksikliği değil, erken biyokimyasal belirteç.\n- Yalnız özet okundu (tam metin kapalı)."
  },
  {
    "id": "fornalik-2026",
    "title": "Hormonal Modulation with Withania somnifera: Systematic Review and Meta-Analysis of Randomized-controlled Trials",
    "authors": [
      "Fornalik M",
      "Malkiewicz A",
      "Adamczak D",
      "Nawrocki F",
      "Zielinska A"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.1055/a-2802-8363",
    "pmid": "41740946",
    "journal": "Planta Medica",
    "population": "Yetişkinler; 23 plasebo kontrollü randomize çalışma, toplam 1.706 katılımcı",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Ashwagandha kortizolü belirgin biçimde düşürüyor.\n- TSH ve T3 değişmiyor, ama tiroid hormonu T4 küçük bir miktar artıyor.\n- Testosteron erkeklerde artıyor, kadınlarda artmıyor; östradiol iki cinsiyette de değişmiyor.\n- Etkiler ürünün withanolid içeriğine göre değişiyor olabilir; çalışmalar arası farklılık yüksek.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| -1,18 | SMD | Kortizol (yalnız özetten) |\n| 0,61 | µg/dL | T4'teki ortalama artış (yalnız özetten) |\n| 57,43 / 5,09 | ng/dL | Testosterondaki ortalama fark: erkek / kadın (kadında anlamsız) (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Heterojenlik yüksek; bazı hormonlar için az çalışma var.\n- Katılımcılar sporcu değil; çoğu stresli ya da klinik popülasyon.\n- PROSPERO'da kayıtlı (CRD42024611576); yazarlar çıkar çatışması beyan etmemiş.\n- Yalnız özet okundu; tam metne erişilemedi."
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
    "id": "gallagher-2024",
    "title": "Effects of Supplementing Zinc Magnesium Aspartate on Sleep Quality and Submaximal Weightlifting Performance, following Two Consecutive Nights of Partial Sleep Deprivation",
    "authors": [
      "Gallagher C",
      "Austin V",
      "Dunlop KA",
      "Dally J",
      "Taylor K"
    ],
    "year": 2024,
    "type": "rct",
    "doi": "10.3390/nu16020251",
    "pmid": "38257144",
    "journal": "Nutrients",
    "population": "16 antrenmanlı erkek; iki gece üst üste 4 saat uyku (kısmi uykusuzluk); ZMA, plasebo ve hapsız kontrol koşulları",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Çift kör, randomize ve dengelenmiş sıralı çalışmada kısmi uykusuz iki gece öncesinde ZMA, plasebo ya da hiçbir şey verilmedi.\n- ZMA, hareket ölçerle ölçülen uyku süresini, uyku verimini, uykuya dalma süresini ve uykunun bölünmesini değiştirmedi.\n- Ertesi sabah bench press ve squatta güç ve hız değerleri, yorgunluk algısı koşullar arasında farklı değildi.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 30 / 450 / 10,5 | mg | Kullanılan ZMA'nın içeriği: çinko / magnezyum / B6 (tam metin) |\n| 16 | kişi | Katılımcı sayısı |\n| 4 | saat | Her iki gecedeki uyku süresi |\n\n## Sınırlılıklar\n\n- Kısa süre (iki gece) ve küçük örneklem.\n- Uyku hareket ölçerle (aktigrafi) ölçüldü, uyku laboratuvarında değil.\n- Çıkar çatışması beyanı yok.\n- Tam metin okundu (PMC10820214)."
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
    "id": "garrison-2020",
    "title": "Magnesium for skeletal muscle cramps",
    "authors": [
      "Garrison SR",
      "Korownyk CS",
      "Kolber MR",
      "Allan GM",
      "Musini VM",
      "Sekhon RK"
    ],
    "year": 2020,
    "type": "meta-analysis",
    "doi": "10.1002/14651858.CD009402.pub3",
    "pmid": "32956536",
    "journal": "Cochrane Database of Systematic Reviews",
    "population": "11 RCT, 735 kişi (idiyopatik kramplı, çoğu yaşlı yetişkin; gebelik krampı; karaciğer sirozu); sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Yaşlı yetişkinlerdeki sık görülen kramplarda magnezyum, kramp sayısını, şiddetini ve süresini plaseboya göre anlamlı biçimde azaltmadı.\n- Gebelikteki kramplar için sonuçlar çelişkili.\n- **Egzersize bağlı kramp için hiç RCT bulunmadı**; sporcularda kramp önleme iddiası kanıtsız.\n- Ağız yoluyla magnezyum çoğunlukla ishal gibi mide-bağırsak yan etkileri yapıyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| -0,18 (-0,84 ile 0,49) | kramp/hafta | 4. haftada haftalık kramp sayısı farkı (idiyopatik kramp; orta kesinlik) |\n| 1,04 (0,84 ile 1,29) | RR | Kramplarda en az %25 azalma görenlerin oranı (yüksek kesinlik) |\n| %11-37 (kontrol %10-14) | kişi oranı | Magnezyum grubunda mide-bağırsak yan etkisi |\n\n## Sınırlılıklar\n\n- Sporcu ve egzersize bağlı kramp verisi yok.\n- Gebelik çalışmalarının yanlılık riski yüksek.\n- Yazarlardan biri dahil edilen bir çalışmanın yazarı.\n- Yalnız özet okundu (PubMed özeti; açık erişim PMC8094171, tam metin indirilemedi)."
  },
  {
    "id": "ge-2026",
    "title": "Effects of acute or short-term oral sodium bicarbonate supplementation on high-intensity intermittent exercise performance and physiological responses in team-sport athletes: a systematic review and meta-analysis",
    "authors": [
      "Ge X",
      "Sun H",
      "Wu C",
      "Liu S"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.3389/fnut.2026.1936178",
    "pmid": "42781544",
    "journal": "Frontiers in Nutrition",
    "population": "Takım sporcuları; 20 randomize çalışma, toplam 241 sporcu (178 erkek, 63 kadın; futbol, basketbol, hokey, sutopu, ragbi; gençten elite kadar)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Tek doz veya kısa süreli sodyum bikarbonat, takım sporlarındaki yüksek şiddetli aralıklı egzersiz performansında küçük bir ortalama yarar sağlıyor; tahmin aralığı sıfırı kestiği için bazı sporcularda yarar görülmeyebilir.\n- Tekrarlı sprint, ortalama güç, aralıklı dayanıklılık ve iş kapasitesinde net bir etki yok.\n- Cinsiyet, doz, alım sıklığı ve form gibi etkenlerin sonucu değiştirdiği gösterilemedi.\n- Yazarlar kullanımın işe, kişinin yanıtına ve sindirim toleransına göre bireyselleştirilmesini öneriyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0,23 | Hedges' g | Aralıklı yüksek şiddetli performansa ortalama etki (%95 GA 0,07-0,39; kanıt kesinliği düşük) |\n| -0,22 ile 0,68 | Hedges' g | %95 tahmin aralığı; sıfırı kestiği için bireysel yanıt değişken |\n| 0,2-0,5 | g/kg | Dahil edilen çalışmalardaki doz aralığı (20 çalışmanın 13'ünde 0,3 g/kg) |\n\n## Sınırlılıklar\n\n- Çalışmaların örneklemleri küçük (7-25 kişi); toplam örneklem önceden belirlenen yeterli bilgi büyüklüğünün altında.\n- Basketbol yalnız 3 çalışmada var; popülasyon gençlerden profesyonellere kadar karışık.\n- Kanıt kesinliği performans için düşük, kan belirteçleri için düşük ile çok düşük arasında.\n- Etki büyüklüğü özetten; doz aralığı, 13 çalışmada 0,3 g/kg kullanımı, örneklem büyüklükleri ve spor dağılımı tam metinden alındı.\n- Tam metin okundu (PMC13599727)."
  },
  {
    "id": "gencer-2021",
    "title": "Effect of Long-Term Marine ɷ-3 Fatty Acids Supplementation on the Risk of Atrial Fibrillation in Randomized Controlled Trials of Cardiovascular Outcomes: A Systematic Review and Meta-Analysis",
    "authors": [
      "Gencer B",
      "Djousse L",
      "Al-Ramady OT",
      "Cook NR",
      "Manson JE"
    ],
    "year": 2021,
    "type": "meta-analysis",
    "doi": "10.1161/CIRCULATIONAHA.121.055654",
    "pmid": "34612056",
    "journal": "Circulation",
    "population": "7 kardiyovasküler sonuç RCT'si, 81.210 kişi (ortalama yaş 65, %39 kadın), ağırlıklı ortalama izlem 4,9 yıl; dozlar 1-4 g/gün aralığında",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Uzun süreli omega-3 takviyesi alan gruplarda atriyal fibrilasyon (AF: kulakçıkların düzensiz kasıldığı ritim bozukluğu) plaseboya göre daha sık görüldü.\n- Risk artışı günde 1 g'ın üzerindeki dozları sınayan çalışmalarda daha büyüktü; dozla birlikte risk de arttı.\n- Günde 1 g ve altındaki dozlarda artış küçük ve bir duyarlılık analizinde istatistiksel olarak anlamsızlaştı.\n- Yazarlar AF riskinin kalp-damar yararıyla birlikte tartılması gerektiğini söylüyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 1,25 (GA 1,07-1,46) | HR | AF riski, tüm dozlar (tam metin) |\n| 1,49 (GA 1,04-2,15) | HR | AF riski, günde 1 g üzerini sınayan çalışmalar (tam metin) |\n| 1,12 (GA 1,03-1,22) | HR | AF riski, günde 1 g ve altı (Knapp-Hartung ile 1,08, anlamsız) (tam metin) |\n| 1,11 (GA 1,06-1,15) | HR | Her ek 1 g/gün için AF riski (meta-regresyon, 1-4 g/gün aralığında) (tam metin) |\n| %25 / %49 | göreli artış | HR 1,25 ve 1,49'un yüzde karşılığı (tüm dozlar / günde 1 g üzeri) |\n| 65 | yaş | Katılımcıların ortalama yaşı (tam metin) |\n\n## Sınırlılıklar\n\n- Katılımcılar yaşlı ve kalp-damar riski taşıyan kişiler; genç sporculara doğrudan taşınamaz.\n- Yüksek doz kollarının bir kısmı ilaç olarak saf EPA (etil ester) kullanıyor; besin takviyesi ürünlerinden farklı.\n- AF bazı çalışmalarda önceden tanımlı sonuç değil, yan etki ya da hastaneye yatış nedeni olarak kaydedildi.\n- Bazı yazarların ilaç ve cihaz şirketlerinden hibe beyanı var.\n- Tam metin okundu (PMC9109217)."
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
    "id": "geyer-2004",
    "title": "Analysis of Non-Hormonal Nutritional Supplements for Anabolic-Androgenic Steroids - Results of an International Study",
    "authors": [
      "Geyer H",
      "Parr MK",
      "Mareck U",
      "Reinhart U",
      "Schrader Y",
      "Schänzer W"
    ],
    "year": 2004,
    "type": "cross-sectional",
    "doi": "10.1055/s-2004-819955",
    "pmid": "14986195",
    "journal": "International Journal of Sports Medicine",
    "population": "13 ülkede 215 tedarikçiden 2000-2001'de satın alınan 634 hormon içermeyen besin takviyesi (ürün analizi)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Etiketinde hormon olmayan takviyelerin yaklaşık yedide birinde, etikette yazmayan anabolik-androjenik steroid (çoğunlukla testosteron ve nandrolon prohormonları) bulundu.\n- Prohormon satmayan firmaların ürünlerinde de kontaminasyon vardı, ama prohormon satan firmalara göre daha az.\n- Çok küçük miktarlar bile önemli: toplamda 1 mikrogramın üzerinde nandrolon prohormonu alımı birkaç saat boyunca pozitif doping testine yol açtı.\n- Bu nedenle bir takviyenin \"hormon içermiyor\" diye satılması doping açısından güvence değil.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 14,8 | % | Etikette yazmayan anabolik steroid içeren ürün oranı (94/634) (özet) |\n| 21,1 | % | Prohormon da satan firmaların ürünlerinde pozitif oran (özet) |\n| 9,6 | % | Prohormon satmayan firmaların ürünlerinde pozitif oran (özet) |\n| 1 | µg | Bu toplam miktarın üzerinde nandrolon prohormonu alımı birkaç saat pozitif test verdi (özet) |\n\n## Sınırlılıklar\n\n- Veriler 2000-2001 piyasasından; bugünkü oranları temsil etmeyebilir.\n- Yalnız 11 anabolik steroid arandı; uyarıcı gibi diğer yasaklı maddeler kapsam dışı.\n- Ürünlerin yaklaşık %10'unda matris etkisi yüzünden güvenilir sonuç alınamadı.\n- Yalnız özet okundu (PubMed özeti)."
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
    "id": "gierczuk-2025",
    "title": "Effects of Ashwagandha (Withania somnifera) Supplementation on Special Endurance and Response Time of Elite Wrestlers",
    "authors": [
      "Gierczuk D",
      "Jówko E",
      "Zawadzki W",
      "Cieśliński I",
      "Sadowski J"
    ],
    "year": 2025,
    "type": "rct",
    "doi": "10.1519/JSC.0000000000005234",
    "pmid": "40845216",
    "journal": "Journal of Strength and Conditioning Research",
    "population": "Milli takım düzeyinde güreşçiler, hazırlık dönemi (örneklem büyüklüğü özette yok)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Çift kör, plasebo kontrollü bu çalışmada elit güreşçiler 8 hafta boyunca günde 600 mg ashwagandha ekstresi ya da plasebo aldı.\n- Güreşe özgü dayanıklılık (kukla ile tekrarlı atış testi), doğru tepki sayısı ve seçimli tepki süresi iki grupta da antrenmanla iyileşti.\n- Ashwagandha grubunun plasebodan daha fazla geliştiği hiçbir çıktı yok; yazarlar antrenmanın ötesinde ek fayda görmüyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 600 | mg/gün | Ekstre dozu (yalnız özetten) |\n| 8 | hafta | Kullanım süresi (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Örneklem büyüklüğü, ekstrenin türü ve fon kaynağı özette yok; tam metne erişilemedi.\n- Dövüş sporu; basketbola aktarımı dolaylı. Tepki süresi testi bilgisayar tabanlı, sahadaki karar hızının birebir ölçüsü değil.\n- li-2026 meta-analizine dahil değil.\n- Yalnız özet okundu."
  },
  {
    "id": "glaister-2022",
    "title": "Short-Term Creatine Supplementation and Repeated Sprint Ability—A Systematic Review and Meta-Analysis",
    "authors": [
      "Glaister M",
      "Rhodes L"
    ],
    "year": 2022,
    "type": "meta-analysis",
    "doi": "10.1123/ijsnem.2022-0072",
    "pmid": "36041731",
    "journal": "International Journal of Sport Nutrition and Exercise Metabolism",
    "population": "14 çift kör plasebo kontrollü RCT, 18-60 yaş; tekrarlı sprint testi (5-20 sprint, her biri en çok 10 saniye, araları en çok 90 saniye); spor dalı sınırlaması yok",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- 3-7 günlük yüksek doz kreatin (yükleme) tekrarlı sprint testlerinde ortalama gücü artırıyor.\n- En yüksek güçte ve sprintler boyunca yorulmada (performans düşüşünde) anlamlı fark yok; yani sporcu ilk sprintte daha güçlü olmuyor ve son sprintlerde daha az yorulmuyor.\n- Yükleme vücut ağırlığını yaklaşık 0,8 kg artırıyor.\n- Yazarlar, kas kreatini ölçülmeden yapılan çalışmalar yüzünden sonucun doğrulanması gerektiğini söylüyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 14 | RCT | Analize giren çalışma sayısı |\n| 0,61 | SMD | Tekrarlı sprintte ortalama güç, kreatin lehine (anlamlı) |\n| 0,41 | SMD | Tepe güç (anlamsız) |\n| 0,08 | SMD | Yorgunluk / performans düşüşü (anlamsız) |\n| 0,79 | kg | Vücut ağırlığı artışı, plaseboya göre |\n| ~20 | g/gün | Çalışmalardaki doz, 3-7 gün (çalışma protokolü, öneri değil) |\n\n## Sınırlılıklar\n\n- Yalnız kısa süreli yükleme incelendi; uzun süreli düşük doz kapsam dışı.\n- Çalışmaların çoğu küçük; spor dalı ve test biçimi (koşu, bisiklet) karışık; basketbola özgü değil.\n- Yazarlar kreatin sektörüyle bağlantı bildirmemiş (özette çıkar beyanı yok).\n- Yalnız özet okundu (tam metin kapalı); sayılar yalnız özetten."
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
    "id": "gonzalez-2026",
    "title": "International Society of Sports Nutrition position stand: effects of dietary antioxidants on exercise and sports performance",
    "authors": [
      "Gonzalez DE",
      "Dickerson BL",
      "Roberts BM",
      "Kurtz JA",
      "S Waldman H",
      "Gonzalez AM"
    ],
    "year": 2026,
    "type": "position-stand",
    "doi": "10.1080/15502783.2026.2629828",
    "pmid": "41701327",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "Sporcular ve egzersiz yapan bireyler; literatür taramasına dayalı ISSN görüşü (tek bir örneklem yok)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Antioksidanlar toparlanmayı destekleyebilir, ama fizyolojik düzeyin çok üstündeki dozlarda antrenman adaptasyonunu engelleyebilir; kronik yüksek doz kullanım adaptasyonu körleştirebilir.\n- Önce düzenli egzersizin artırdığı vücudun kendi antioksidan savunması ve tam besinler gelir; takviye yetersizlik, yetersiz beslenme veya yoğun yüklenme dönemleri için ayrılmalı.\n- Karar verirken hedef (toparlanma mı adaptasyon mu) ve sezon dönemi gözetilmeli.\n- Adaptasyonu bozmadan kullanılabilecek en iyi kanıtlı seçenekler arasında omega-3, kreatin, vişne (tart cherry) ve astaksantin sayılıyor; çoğu diğer bileşiğin etkinliği zayıf veya düşük.\n- C ve E vitamini için performans ve toparlanma verileri karışık veya sınırlı (tam metin).\n\n## Uygulamada kullanılan sayılar\n\nÖNEMLİ: Tablo 2 aralıklarının öneri mi yoksa yayınlanmış çalışmaların kapsamı mı olduğu belirsiz. Tablonun dipnotu \"çalışmaların kapsamı\" der ama yalnız alfa lipoik asit, ashwagandha ve kurkumini anar; ardından gelen cümle yazar beyanından çok yayımlanmış metinde kalmış bir hakem yorumuna benziyor (2026-12-05 tam metin okuması). Bu yüzden koenzim Q10 aralığı doz kıyasında kullanılmadı. Kanıt düzeyleri tablodaki \"performans / antioksidan\" sütunlarından alınmıştır (tam metin).\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 1.000-6.000 | mg/gün EPA+DHA, 6-12 hafta | Omega-3; kanıt düzeyi performans orta, antioksidan orta-yüksek; adaptasyonu bozmayanlar arasında (özet ve tablo) |\n| 100-1.800 | mg/gün, 6 aya kadar | Alfa lipoik asit; çalışma kapsamı, kanıt düzeyi performans ve antioksidan için zayıf/düşük (tablo ve metin) |\n| 240-1.250 | mg/gün, ≥4-12 hafta | Ashwagandha; çalışma kapsamı, kanıt düzeyi performans zayıf-orta, antioksidan zayıf/düşük (tablo) |\n| 30-600 | mg/gün, 2-12 hafta | Koenzim Q10; tablo aralığı (öneri mi kapsam mı belirsiz, yukarıdaki not), kanıt düzeyi performans zayıf/düşük, antioksidan orta (tablo) |\n| 30-300 | mg/gün | Koenzim Q10; sağlıklı sporcu çalışmalarında kullanılan aralık (tam metin) |\n| 0,1 | g/kg/gün | Kreatin; adaptasyonu bozmayanlar arasında (özet) |\n| 60-90 | mL/gün | Vişne (tart cherry) konsantresi, suyla seyreltilmiş, 7-14 gün; bölüm 11.22 bunu öneri olarak sunuyor (\"should aim for\"; tabloda \"juice\"). Doz kıyasında kullanılır (takviye-visne) (tam metin) |\n\n## Sınırlılıklar\n\n- Bir position stand; derlenen bileşiklerin çoğunda kanıt az sayıda ve küçük çalışmaya dayanıyor (ör. ALA için egzersiz çalışması yalnız birkaç tane).\n- Tablodaki doz aralıkları öneri değil, yayınlanmış çalışmaların kapsamı; koç bunları \"önerilen doz\" diye sunmamalı.\n- Bromelain ele alınmıyor.\n- Çıkar çatışması: yazarların çoğu takviyelerle ilgili araştırma hibesi veya dış fon almış; bazıları sanayiye danışmanlık yapmış (tam metin).\n- Tam metin okundu (PMC12915426)."
  },
  {
    "id": "grabs-2017",
    "title": "Rutoside and Hydrolytic Enzymes Do Not Attenuate Marathon-Induced Inflammation",
    "authors": [
      "Grabs V",
      "Kersten A",
      "Haller B",
      "Braun S",
      "Nieman DC"
    ],
    "year": 2017,
    "type": "rct",
    "doi": "10.1249/MSS.0000000000001116",
    "pmid": "27753739",
    "journal": "Medicine & Science in Sports & Exercise",
    "population": "Sağlıklı erkek maratoncular (elit değil), n=138, yaş 42 ± 11; Münih Maratonu 2013; çift kör, plasebo kontrollü",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Yarıştan bir hafta önce ve iki hafta sonra alınan rutozid + bromelain + tripsin karışımı, yarış sonrası enflamasyon artışını plasebodan farklı değiştirmedi (IL-6, IL-10, hs-CRP, lökosit).\n- Yarış sonrası iki haftada üst solunum yolu enfeksiyonu geçiren kişi oranı iki grupta neredeyse aynıydı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 540-1080 | mg/gün | Karışımdaki bromelain dozu (rutozid 600-1200, tripsin 288-576 mg/gün ile) |\n| 50,0 / 51,5 | % | Yarış sonrası 2 haftada en az bir üst solunum yolu enfeksiyonu: karışım / plasebo |\n| 138 | kişi | Örneklem |\n\n## Sınırlılıklar\n\n- Karma ürün; etki bromelaine ayrı bağlanamaz.\n- Elit olmayan, orta yaşlı dayanıklılık koşucuları.\n- Finansman bilgisi okunmadı; aynı denemenin alt analizi (schoenfeld-2026) üreticinin (MUCOS Pharma) kısmi destek verdiğini bildiriyor.\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "grgic-2021",
    "title": "International Society of Sports Nutrition position stand: sodium bicarbonate and exercise performance",
    "authors": [
      "Grgic J",
      "Pedisic Z",
      "Saunders B",
      "Artioli GG",
      "Schoenfeld BJ",
      "McKenna MJ"
    ],
    "year": 2021,
    "type": "position-stand",
    "doi": "10.1186/s12970-021-00458-w",
    "pmid": "34503527",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "Sodyum bikarbonat ve egzersiz performansı literatürünün derlemesi; erkek ve kadın sporcular (dövüş sporları, bisiklet, koşu, yüzme, kürek); tek bir örneklem yok",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sodyum bikarbonat, yaklaşık 30 saniye ile 12 dakika süren yüksek şiddetli işlerde, tek veya tekrarlı yüklenmelerde performansı artırıyor; erkek ve kadında etkili.\n- Tek doz kullanımda belli bir eşiğin altında etki görülmüyor; eşiğin biraz üstündeki doz en iyi sonucu veriyor, daha yüksek doz ek fayda getirmeden yan etkiyi artırıyor.\n- Yarış gününden önceki birkaç güne yayılan kullanım da etkili ve yarış günü sindirim şikayeti riskini azaltabiliyor.\n- En sık yan etkiler şişkinlik, bulantı, kusma ve karın ağrısı; düşük doz, erken alım, karbonhidratlı öğünle birlikte alım ve enterik kaplı kapsül bunları azaltabiliyor.\n- Etkinin bir kısmı plasebo kaynaklı görünüyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0,2 | g/kg | Tek doz kullanımda etki için en düşük doz |\n| 0,3 | g/kg | Tek doz kullanımda en uygun doz |\n| 0,4-0,5 | g/kg | Tek dozda ek fayda yok, yan etki sıklığı ve şiddeti artıyor (üst sınır uyarısı) |\n| 60-180 | dk | Tek dozun egzersiz veya maçtan önce alınma aralığı |\n| 3-7 | gün | Çok günlük protokolün süresi |\n| 0,4-0,5 | g/kg/gün | Çok günlük protokolde toplam günlük doz |\n| 0,1-0,2 | g/kg | Çok günlük protokolde öğün başına bölünmüş doz (kahvaltı, öğle, akşam) |\n\n## Sınırlılıklar\n\n- Takım sporlarına veya basketbola özgü bir sonuç maddesi yok; kanıt çoğunlukla bireysel yüksek şiddetli işlerden geliyor.\n- Yazarlardan bazıları endüstri destekli araştırma yapmış veya takviye şirketlerinin danışma kurulunda yer almış.\n- Dozlar özetten alındı ve tam metinde aynı oldukları doğrulandı.\n- Tam metin okundu (PMC8427947)."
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
    "id": "grieshober-2018",
    "title": "Vitamin D Insufficiency Among Professional Basketball Players: A Relationship to Fracture Risk and Athletic Performance",
    "authors": [
      "Grieshober JA",
      "Mehran N",
      "Photopolous C",
      "Fishman M",
      "Lombardo SJ"
    ],
    "year": 2018,
    "type": "cross-sectional",
    "doi": "10.1177/2325967118774329",
    "pmid": "29845086",
    "journal": "Orthopaedic Journal of Sports Medicine",
    "population": "NBA Combine katılımcıları 2009-2013 (elit erkek basketbol adayları), n=279",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- NBA'e aday elit basketbolcuların yaklaşık dörtte üçünde kandaki 25(OH)D düzeyi 30 ng/mL'nin altında; üçte birinde 20 ng/mL'nin de altında.\n- D vitamini düzeyi kırık öyküsünü öngörmedi; beklenenin tersine, stres kırığı geçirmiş oyuncuların ortalama düzeyi daha yüksekti.\n- Düzeyi düşük oyuncuların draft edilme oranı daha düşüktü; bu bir ilişki, D vitamininin performansı belirlediğini göstermez.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 279 | oyuncu | Ölçüm yapılan NBA Combine katılımcısı |\n| 73,5 | % | 30 ng/mL altı (eksik + yetersiz) |\n| 32,3 | % | Eksik: 20 ng/mL altı |\n| 41,2 | % | Yetersiz: 20-30 ng/mL |\n| 26,5 | % | Yeterli: 30 ng/mL üstü |\n| 30,7 / 25,1 | ng/mL | Ortalama 25(OH)D: stres kırığı öyküsü olan / olmayan (p = 0,04) |\n\n## Sınırlılıklar\n\n- Geriye dönük tanımlayıcı çalışma; kırık öyküsü ile D düzeyi aynı anda ölçüldü, sıra ve nedensellik bilinmiyor.\n- Draft durumu performansın dolaylı bir göstergesi; karıştırıcı etkenler (ten rengi, boy, kökeni) ayrıca incelenmedi.\n- Eşikler Endocrine Society 2011 kesim değerleri; başka kılavuzlar farklı eşik kullanıyor.\n- Aynı veri setinin yaygınlık analizi Fishman 2016'da (eşik 32 ng/mL) yayımlandı.\n- Sayılar tam metinde doğrulandı. Tam metin okundu (PMC5964858)."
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
    "id": "gu-2026",
    "title": "Effects of vitamin D supplementation on vitamin D status and physical performance in football players: A systematic review and meta-analysis",
    "authors": [
      "Gu J",
      "Zhang Y",
      "Xiao L"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.1371/journal.pone.0362552",
    "pmid": "42993750",
    "journal": "PLOS One",
    "population": "Futbol ve futsal oyuncuları; 9 bağımsız çalışma (7 RCT, 2 randomize olmayan), n=312",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- D takviyesi futbolcularda kan düzeyini belirgin yükseltti.\n- Sıçrama, sprint, aerobik kapasite ve kas performansında plaseboya göre anlamlı bir değişiklik olmadı.\n- Kanıtın kesinliği (GRADE) sıçrama ve kas performansında düşük, sprint ve aerobik kapasitede çok düşük.\n- Çalışmaların çoğu kış döneminde, 6-8 hafta süren, günlük birkaç bin IU'luk takviyeyle yapıldı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 9 / 312 | çalışma / oyuncu | Bağımsız çalışma ve katılımcı sayısı |\n| 1,41 (0,90 ile 1,92) | Hedges g | 25(OH)D artışı (yalnız RCT'ler) |\n| 0,21 (-0,10 ile 0,53) | Hedges g | Sıçrama performansı (anlamsız) |\n| -0,03 (-0,40 ile 0,34) | Hedges g | Sprint performansı (anlamsız) |\n| 0,00 (-0,45 ile 0,45) | Hedges g | Aerobik kapasite (anlamsız) |\n| 5000-6000 | IU/gün | Tablodaki çalışmaların çoğunda kullanılan doz, 6-8 hafta |\n\n## Sınırlılıklar\n\n- Her sonuçta 4-6 çalışma ve küçük örneklemler; kesinlik düşük.\n- Futbol ve futsal; basketbol dahil değil, ama tekrarlı sprint ve sıçrama içeren bir takım sporu.\n- PROSPERO'da önceden kayıtlı; yazarlar çıkar çatışması beyan etmemiş.\n- Sayılar tam metinde doğrulandı. Tam metin okundu (PMC13742961)."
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
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kafein çalışmaların çoğunda, ama hepsinde değil, performansı kısa vadede artırıyor: kas dayanıklılığı, hareket hızı ve kuvvet, sprint, sıçrama ve fırlatma gibi alanlarda küçük ile orta düzeyde yarar bildiriliyor.\n- Performansı tutarlı olarak artıran doz vücut ağırlığının kilogramı başına 3-6 mg; en düşük etkili doz belirsiz, 2 mg/kg kadar düşük olabilir. 9 mg/kg gibi çok yüksek dozlar yan etkileri belirgin artırıyor ve yarar için gerekli görünmüyor.\n- En sık kullanılan zamanlama egzersizden 60 dakika önce; sakız gibi biçimlerde bekleme süresi daha kısa olabilir.\n- Kişiler arasında performans yanıtı ve uykuya, kaygıya olumsuz etkileri farklı; bunda genetik, alışılmış kafein tüketimi ve kişisel yanıt rol oynuyor.\n- Kafein dikkat ve uyanıklığı çoğu kişide iyileştiriyor; uykusuzluk koşullarında bazı kişilerde bilişsel ve fiziksel performansa katkı sağlayabiliyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 3-6 | mg/kg | Takviye kataloğunda kafein doz kıyası aralığı (`takviye-kafein`); motor sabah kilosuyla mutlak doza çevirir ve kullanıcının dozunu kıyaslar, doz önermez (karar 0062) |\n\nKafein sorularında koçun da dayanağı (soru-cevap, karar 0037).\n\n## Sınırlılıklar\n\n- Bildirge çok sayıda spor dalını ve antrenmansız kişileri kapsıyor; basketbola özgü bulgular için liu-2026.\n- Kafeinin uykuya etkisi kişiye göre değişiyor; uyku izlemesiyle (walsh-2021) birlikte düşünülür.\n- Yalnız özet ve bildirge maddeleri okundu (açık erişim, PMC7777221)."
  },
  {
    "id": "guo-2026",
    "title": "Timing-dependent effects of melatonin supplementation on exercise performance and exercise-induced muscle damage: a systematic review and meta-analysis",
    "authors": [
      "Guo J",
      "Zhou L",
      "Gu J",
      "Sun J",
      "Liu G",
      "Wei C"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.3389/fnut.2026.1742464",
    "pmid": "41769636",
    "journal": "Frontiers in Nutrition",
    "population": "Sporcular ve fiziksel olarak aktif bireyler; 19 RCT, toplam 266 katılımcı (13 çalışma rekabetçi/profesyonel sporcu, çoğunlukla futbol ve voleybol; 5 çalışma 18 yaş ve altı)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Melatonin patlayıcı güçte küçük, dayanıklılık performansında orta düzeyde iyileşme ve kas hasarı belirteci CK'da azalma ile ilişkili bulundu.\n- Etki, akşam alındığında ve egzersizle arada 6 saatten fazla olduğunda daha belirgin.\n- Gündüz alımında üç çalışma uyuşukluk veya dikkat azalması bildirdi; on altı çalışma yan etki bildirmedi.\n- Ölçülen çıktı performans ve kas hasarı; uyku kalitesi bu analizin konusu değil.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 3-10 | mg | Dahil edilen çalışmalardaki doz aralığı (tam metin) |\n| 6-10 | mg | Alt grup analizinde daha büyük iyileşme gösteren doz (özet ve tam metin) |\n| 19:00-22:00 | saat | Akşam/gece alımı yapan çalışmalardaki alım zamanı veya yatmadan önce (tam metin) |\n| >6 | saat | Daha iyi sonuçla ilişkili alım ile egzersiz arası süre (özet) |\n| 0,58 | SMD | Dayanıklılık performansı etki büyüklüğü (özet) |\n\n## Sınırlılıklar\n\n- Çalışmalar çok küçük (10-30 kişi); toplam 266 katılımcı.\n- Performans bulguları drummond-2023 ile çelişiyor (orada aerobik ve kuvvet performansında etki yok).\n- Gündüz alımında uyuşukluk bildirildi; zamanlama güvenlik açısından önemli.\n- Uyku ölçülmedi; sporcuda uyku için doğrudan dayanak değil.\n- Tam metin okundu (PMC12946080)."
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
    "id": "han-2024",
    "title": "Effects of vitamin D3 supplementation on strength of lower and upper extremities in athletes: an updated systematic review and meta-analysis of randomized controlled trials",
    "authors": [
      "Han Q",
      "Xiang M",
      "An N",
      "Tan Q",
      "Shao J"
    ],
    "year": 2024,
    "type": "meta-analysis",
    "doi": "10.3389/fnut.2024.1381301",
    "pmid": "38860160",
    "journal": "Frontiers in Nutrition",
    "population": "Sağlıklı sporcular, 10 RCT, n=354 (D3 185, plasebo 169); çeşitli spor dalları ve ülkeler",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- D3 takviyesi sporcularda kandaki 25(OH)D düzeyini plaseboya göre belirgin yükseltti.\n- El kavrama, bench press 1-RM, dikey sıçrama ve quadriceps kuvveti birlikte değerlendirildiğinde anlamlı bir artış yok.\n- Tek tek bakıldığında yalnız quadriceps (diz ekstansiyon) kasılma kuvvetinde küçük-orta, anlamlı bir artış var; dikey sıçrama ve bench press değişmedi.\n- Yazarlar çalışma sayısı az olduğu için genel bir yarar iddia edilemeyeceğini belirtiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 10 / 354 | RCT / sporcu | Dahil edilen çalışma ve katılımcı sayısı |\n| 0,18 (-0,02 ile 0,37) | SMD | Dört kuvvet ölçümünün toplam etkisi (p = 0,08, anlamsız) |\n| 0,57 (0,04 ile 1,11) | SMD | Quadriceps kasılma kuvveti (p = 0,04) |\n| 0,21 (-0,09 ile 0,50) | SMD | Dikey sıçrama (p = 0,17, anlamsız) |\n\n## Sınırlılıklar\n\n- Çalışmalar küçük (10-57 katılımcı) ve başlangıç D düzeyleri farklı; eksik ve yeterli sporcular ayrı analiz edilemedi.\n- 25(OH)D farkı (MD 14,76) raporlanıyor; birim metinde açık yazılmadığı için bu sayı uygulamada kullanılmaz.\n- Yazarlar bir devlet spor beslenmesi merkezinde çalışıyor; ticari çıkar beyan edilmemiş.\n- Basketbola özgü alt analiz yok.\n- Sayılar tam metinde doğrulandı. Tam metin okundu (PMC11163122)."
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
    "id": "hathcock-2006",
    "title": "Risk assessment for coenzyme Q10 (Ubiquinone)",
    "authors": [
      "Hathcock JN",
      "Shao A"
    ],
    "year": 2006,
    "type": "expert-opinion",
    "doi": "10.1016/j.yrtph.2006.05.006",
    "pmid": "16814438",
    "journal": "Regulatory Toxicology and Pharmacology",
    "population": "CoQ10 klinik çalışmalarının katılımcıları (risk değerlendirmesi); sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Bulantı gibi mide-bağırsak yakınmaları 60 mg ile 1.200 mg arasında doza göre artmıyor; bu yüzden etken maddeye bağlanamıyor.\n- Klasik üst sınır (UL) hesaplanamadığı için \"gözlenen güvenli düzey\" (OSL) yöntemi kullanılmış.\n- Güvenlik kanıtı 1.200 mg/gün'e kadar güçlü; daha yüksek dozlar yan etkisiz denenmiş, ama güvenli demek için veri yetersiz.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 1.200 | mg/gün | CoQ10 için gözlenen güvenli düzey (OSL); bu düzeyin üstü için güvenlik verisi yetersiz |\n\n## Sınırlılıklar\n\n- 2006 tarihli; resmi bir kurum görüşü değil, iki yazarlı hakemli risk değerlendirmesi.\n- OSL yöntemi, klasik UL hesaplamasından daha az muhafazakar.\n- Yalnız özet okundu (PubMed özeti)."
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
    "id": "heffernan-2019",
    "title": "The Role of Mineral and Trace Element Supplementation in Exercise and Athletic Performance: A Systematic Review",
    "authors": [
      "Heffernan SM",
      "Horner K",
      "De Vito G",
      "Conway GE"
    ],
    "year": 2019,
    "type": "systematic-review",
    "doi": "10.3390/nu11030696",
    "pmid": "30909645",
    "journal": "Nutrients",
    "population": "Egzersiz yapan kişiler ve sporcular; 128 çalışmadan 130 deney (demir 29, magnezyum 22, çinko 9, kalsiyum 11 ve diğerleri)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Mineral ve eser element takviyesinin sporcuda performansı artırdığına dair kanıt genel olarak zayıf.\n- Kalitesi \"güçlü\" sayılabilecek çalışma yalnız demir ve magnezyum için var; bunlar olası istisnalar (demir belirli biyolojik durumlarda).\n- Çinko için yalnız 9 deney var ve kalitesi güçlü değil; bakır için uygun çalışma bulunamadı.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Kaynak \"mineral takviyesi eksiklik yoksa performans için önerilmez\" ifadesinin dayanağıdır; etki büyüklüğü birleştirilmedi.\n\n## Sınırlılıklar\n\n- Meta-analiz yok; çalışmalar çok farklı popülasyon ve protokollerde.\n- Yazarlardan biri bir firmadan araştırma fonu aldığını beyan ediyor.\n- Tam metin okundu (PMC6471179); aktarılan bulgular özetle aynı."
  },
  {
    "id": "hemila-2017a",
    "title": "Zinc Acetate Lozenges May Improve the Recovery Rate of Common Cold Patients: An Individual Patient Data Meta-Analysis",
    "authors": [
      "Hemilä H",
      "Fitzgerald JT",
      "Petrus EJ",
      "Prasad A"
    ],
    "year": 2017,
    "type": "meta-analysis",
    "doi": "10.1093/ofid/ofx059",
    "pmid": "28480298",
    "journal": "Open Forum Infectious Diseases",
    "population": "3 randomize plasebo kontrollü çalışmanın bireysel hasta verisi; soğuk algınlığı olan 199 yetişkin; sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Çinko asetat pastili kullanan hastalar soğuk algınlığından plasebo grubuna göre yaklaşık üç kat daha hızlı iyileşti.\n- 5. günde çinko grubunda iyileşenlerin oranı plasebo grubundakinin yaklaşık 2,6 katıydı.\n- Etki yaşa, cinsiyete, sigaraya, alerjiye ve başlangıçtaki hastalık şiddetine göre değişmedi; ciddi yan etki görülmedi.\n- Çalışmaların ikisi yalnız belirtileri 24 saatten kısa süredir olan hastaları aldı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 80-92 | mg/gün | Pastillerden alınan elementel çinko (tam metin) |\n| 3,1 (2,1-4,7) | oran | İyileşme hızı oranı (tam metin) |\n| 70 / 27 | % | 5. günde iyileşen: çinko / plasebo (tam metin) |\n| 24 | saat | Çalışmaların ikisinde belirti başlangıcından tedaviye en fazla süre (tam metin) |\n\n## Sınırlılıklar\n\n- Yalnız 3 çalışma ve 199 hasta; çalışmaların ikisi aynı araştırma grubundan.\n- Doz üst sınırın üstünde; yalnız birkaç günlük kullanım incelendi.\n- Fon yok, çıkar çatışması beyanı yok.\n- Tam metin okundu (PMC5410113)."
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
    "id": "hew-butler-2015",
    "title": "Statement of the Third International Exercise-Associated Hyponatremia Consensus Development Conference, Carlsbad, California, 2015",
    "authors": [
      "Hew-Butler T",
      "Rosner MH",
      "Fowkes-Godek S",
      "Dugas JP",
      "Hoffman MD",
      "Lewis DP"
    ],
    "year": 2015,
    "type": "consensus",
    "doi": "10.1097/JSM.0000000000000221",
    "pmid": "26102445",
    "journal": "Clinical Journal of Sport Medicine",
    "population": "Egzersizle ilişkili hiponatremi konusunda uluslararası uzman paneli (16 yazar); egzersiz yapan bireyler",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Egzersizle ilişkili hiponatremi (kan sodyumunun düşmesi) için üçüncü uluslararası konsensüs bildirgesidir (Carlsbad, 2015).\n- Başlığa göre kapsamı, bu durumun tanımı, önlenmesi ve yönetimi üzerine uzman uzlaşısıdır; içerik bu oturumda doğrulanmadı.\n- Aynı bildirge British Journal of Sports Medicine'de de yayımlanmıştır (DOI 10.1136/bjsports-2015-095004).\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. PubMed kaydında özet yok ve tam metin açık erişimde değil; sayı ancak tam metin okunduktan sonra eklenebilir.\n\n## Sınırlılıklar\n\n- 2015 tarihli; sonraki bulgularla güncellenmesi gerekebilir.\n- Tam metin ve özet okunamadı; sayı alınmadı."
  },
  {
    "id": "hijlkema-2022",
    "title": "The impact of nutrition on tendon health and tendinopathy: a systematic review",
    "authors": [
      "Hijlkema A",
      "Roozenboom C",
      "Mensink M",
      "Zwerver J"
    ],
    "year": 2022,
    "type": "systematic-review",
    "doi": "10.1080/15502783.2022.2104130",
    "pmid": "35937777",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "Tendinopati veya tendon sağlığı üzerine 19 insan çalışması (9 RCT); sporcular ve genel yetişkinler; Aşil, patellar, omuz (rotator manşet) ve dirsek tendonları",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Beslenmenin tendinopatiyi (aşırı kullanıma bağlı tendon ağrısı ve bozulması) önleme ve tedavideki etkisine bakan çalışmalar az ve birbirinden çok farklı; meta-analiz yapılamadı.\n- 14 takviye çalışmasında en sık kullanılan bileşen kolajen kaynaklı peptitlerdi; çoğu ürün birden fazla bileşen içeriyordu.\n- Takviyeyi egzersiz tedavisiyle birleştirmek klinik ve fonksiyonel sonuçlarda daha iyi görünüyor; ama yazarlar kesin bir beslenme önerisi verilemeyeceğini söylüyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 19 | çalışma | Derlemeye alınan toplam çalışma (tam metin) |\n| 14 | çalışma | Takviye inceleyen çalışma (tam metin) |\n| 9 / 2 | çalışma | RCT sayısı / bunlardan düşük yanlılık riskli olan (tam metin) |\n| 4 | çalışma | Patellar tendonu inceleyen çalışma (biri tek vaka; tam metin) |\n\n## Sınırlılıklar\n\n- Çalışmaların çoğu küçük ve yanlılık riski taşıyor; ürünler çok bileşenli olduğundan kolajenin tek başına etkisi ayrılamıyor.\n- Patellar tendinopatide (jumper's knee) kolajeni tek başına sınayan sonuçlanmış RCT yok.\n- Yazarlardan biri (Mensink M), sonradan başlayan JUMPFOOD (patellar tendinopatide kolajen ve C vitamini) çalışmasının protokolünde de yazar.\n- Tam metin okundu (PMC9354648)."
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
    "id": "hoffman-2017",
    "title": "A Placebo-Controlled Trial of Riboflavin for Enhancement of Ultramarathon Recovery",
    "authors": [
      "Hoffman MD",
      "Valentino TR",
      "Stuempfle KJ",
      "Hassid BV"
    ],
    "year": 2017,
    "type": "rct",
    "doi": "10.1186/s40798-017-0081-4",
    "pmid": "28349501",
    "journal": "Sports Medicine - Open",
    "population": "161 km Western States ultramaratonu koşucuları; analiz edilen 32 bitiren (18 riboflavin, 14 plasebo)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Koşucular yarış başlamadan hemen önce ve 90. km'de riboflavin ya da plasebo kapsülü aldı (çift kör).\n- Riboflavin grubunda yarış sırasında ve bitişte kas ağrısı daha düşüktü.\n- Yarıştan 3 ve 5 gün sonra 400 m koşu süreleri riboflavin grubunda daha iyiydi; iki grupta da ağrı 5. günde, performans 10. günde başlangıca döndü.\n- Yazarlar sonucu ön bulgu olarak sunuyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 100 | mg | Kapsül başına riboflavin; iki kez (yarış öncesi ve 90. km) |\n| 32 | kişi | Analize giren bitiren koşucu |\n| 3 ve 5 | gün | 400 m koşunun riboflavin grubunda daha hızlı olduğu yarış sonrası günler |\n\n## Sınırlılıklar\n\n- Küçük örneklem; tekrarlanmamış tek çalışma.\n- Ultra dayanıklılık yarışı; basketbol gibi kısa ve tekrarlı yüklenmelere aktarımı belirsiz.\n- Finansman: yarış vakfı ve bir aile vakfı; yazarlar çıkar çatışması bildirmiyor.\n- Tam metin okundu (PMC5368102)."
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
    "id": "iom-1998",
    "title": "Dietary Reference Intakes for Thiamin, Riboflavin, Niacin, Vitamin B6, Folate, Vitamin B12, Pantothenic Acid, Biotin, and Choline",
    "authors": [
      "Institute of Medicine"
    ],
    "year": 1998,
    "type": "consensus",
    "doi": "10.17226/6015",
    "pmid": "23193625",
    "journal": "National Academies Press",
    "population": "ABD ve Kanada genel nüfusu (yaş ve yaşam evresi gruplarına göre); sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- ABD / Kanada resmi referans raporu; B vitaminleri ve kolin için gereksinim ve üst sınırları (UL) veriyor.\n- Yetişkinde yalnız niasin, B6, folat ve kolin için üst sınır konabildi; niasin ve folat sınırları yalnız takviye ve zenginleştirilmiş besindeki formlara uygulanıyor.\n- Tiamin, riboflavin, B12, pantotenik asit ve biotin için uygun veri olmadığından üst sınır konmadı.\n- Rapor, üst sınır konamamasının yüksek alımın güvenli olduğu anlamına gelmediğini, veri ihtiyacını gösterdiğini açıkça belirtiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 35 | mg/gün | Yetişkin (19 yaş ve üstü) niasin UL; takviye ve zenginleştirilmiş besindeki formlar |\n| 100 | mg/gün | Yetişkin B6 UL (AB değeri 12 mg/gün; katalogda EFSA esas) |\n| 1000 | µg/gün | Yetişkin folat UL; takviye ve zenginleştirilmiş besindeki formlar |\n\n## Sınırlılıklar\n\n- 1998 tarihli; AB değerleri (EFSA) bazı vitaminlerde farklı ve daha ihtiyatlı (ör. B6, nikotinik asit). Katalogda AB değerleri esas alınır.\n- Genel nüfus için; sporcuya özgü değil.\n- Özet bölümü tam metin okundu (NAP \"Summary\" sayfasının arşiv kopyası; Tablo S-2 ve üst sınır bölümü). Bölüm ayrıntıları okunmadı."
  },
  {
    "id": "isenmann-2020",
    "title": "The effects of alpha lipoic acid on muscle strength recovery after a single and a short-term chronic supplementation - a study in healthy well-trained individuals after intensive resistance and endurance training",
    "authors": [
      "Isenmann E",
      "Trittel L",
      "Diel P"
    ],
    "year": 2020,
    "type": "rct",
    "doi": "10.1186/s12970-020-00389-y",
    "pmid": "33261642",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "Kuvvet ve dayanıklılık antrenmanı deneyimli sağlıklı erkekler, n=17; çift kör, plasebo kontrollü çapraz desen",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Tek bir yoğun antrenmandan sonra ALA, kas hasarı ve kuvvet toparlanmasında plasebodan farklı değildi.\n- Altı günlük yoğun antrenman haftasında plasebo grubunda squat maksimal kuvveti başlangıca göre düştü, ALA grubunda düşmedi; enflamasyon belirteci IL-6 yalnız plasebo grubunda arttı.\n- Kas hasarı belirteçlerinde (CK, miyoglobin) gruplar arası anlamlı fark yok; antioksidan belirteçlerde etki görülmedi (tam metin).\n- Yazarlar sonucu \"olası etki\" diye sunuyor ve daha fazla çalışma istiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 150 | mg | Tek uygulamada denenen ALA dozu (tam metin) |\n| 300 | mg/gün | 6 günlük yoğun antrenman haftasında, antrenmandan 2 saat önce ve hemen sonra bölünmüş (tam metin) |\n| 17 | kişi | Örneklem |\n\n## Sınırlılıklar\n\n- Küçük örneklem ve çok kısa süre.\n- Farklar çoğunlukla grup içi değişimlere dayanıyor; CK ve miyoglobinde grup x zaman etkileşimi anlamlı değil (tam metin).\n- Sporcu düzeyi antrenmanlı amatör; takım sporu yok.\n- Yazarlar çıkar çatışması bildirmiyor.\n- Tam metin okundu (PMC7708149)."
  },
  {
    "id": "jacinto-2022",
    "title": "Whey Protein Supplementation Is Superior to Leucine-Matched Collagen Peptides to Increase Muscle Thickness During a 10-Week Resistance Training Program in Untrained Young Adults",
    "authors": [
      "Jacinto JL",
      "Nunes JP",
      "Gorissen SH",
      "Capel DM",
      "Bernardes AG"
    ],
    "year": 2022,
    "type": "rct",
    "doi": "10.1123/ijsnem.2021-0265",
    "pmid": "35042187",
    "journal": "International Journal of Sport Nutrition and Exercise Metabolism",
    "population": "Antrenmansız sağlıklı genç yetişkinler, n=22; 10 hafta direnç antrenmanı",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kolajene lösin eklenerek iki takviyenin lösin miktarı eşitlendi; buna rağmen 10 haftalık antrenmanda kas kalınlığı whey grubunda daha fazla arttı.\n- Kuvvet ve güç artışı iki grupta benzerdi.\n- Kolajen, kas büyümesi açısından whey'in yerini tutmadı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 35 | g | Whey veya kolajen (kolajene 2 g serbest lösin eklenmiş) dozu, antrenman sonrası ve dinlenme günlerinde akşam (yalnız özetten) |\n| 10 | hafta | Antrenman süresi (yalnız özetten) |\n| 8,4 / 5,6 | % | Uyluk dış kası (vastus lateralis) kalınlık artışı: whey / kolajen (yalnız özetten) |\n| 10,1 / 6,0 | % | Pazı kası (biceps) kalınlık artışı: whey / kolajen (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Örneklem küçük ve antrenmansız; sporcu değil.\n- Plasebo grubu yok; yalnız iki protein karşılaştırıldı.\n- Yalnız özet okundu (tam metin kapalı)."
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
    "id": "jager-2025",
    "title": "International Society of Sports Nutrition Position Stand: Long-Chain Omega-3 Polyunsaturated Fatty Acids",
    "authors": [
      "Jäger R",
      "Heileson JL",
      "Abou Sawan S",
      "Dickerson BL",
      "Leonard M",
      "Kreider RB"
    ],
    "year": 2025,
    "type": "position-stand",
    "doi": "10.1080/15502783.2024.2441775",
    "pmid": "39810703",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "Sağlıklı yetişkinler ve sporcular; literatür taramasına dayalı ISSN görüşü (tek bir örneklem yok)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sporcular omega-3 yetersizliği açısından daha riskli olabilir; balık ağırlıklı beslenme ve takviye, kandaki düzeyi yükseltmenin etkili yolları.\n- EPA ve DHA aerobik egzersizde dayanıklılığı ve kalp-damar işlevini destekleyebilir; gençlerde kas büyümesine ek katkısı beklenmez, kuvvet etkisi doza ve süreye bağlı.\n- Toparlanma bölümünün özeti: dolaylı kas hasarı belirteçleri azalabilir, öznel kas ağrısı üzerindeki etki belirsiz, egzersiz sonrası inflamasyon belirteçleri düşmüyor (tam metin). Özet bölümündeki \"ağrıyı azaltabilir\" ifadesi bu temkinli sonuçla birlikte okunmalı.\n- Uyku kalitesi ve kafa darbelerine karşı koruma için de olumlu işaretler var, ama kanıt sınırlı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| ~1,4 | g/gün EPA+DHA | Omega-3 Index'i gözlenen düzeyden %8 hedefine çıkarmak için gereken ek alım (tam metin) |\n| 8 | % | Omega-3 Index hedef değeri (tam metin) |\n| 2,145 + 0,858 | g/gün EPA + DHA | 4 hafta; yokuş aşağı koşu sonrası 24. saatte ağrı plaseboya göre daha az olan çalışma örneği (tam metin) |\n| 4,5 | g/gün balık yağı (2,28 g EPA + 1,58 g DHA) | 10 hafta kuvvet antrenmanı; yağsız kütlede plaseboya göre fark yok (tam metin) |\n\n## Sınırlılıklar\n\n- Bir position stand; sistematik derleme yöntemi ve kanıt derecelendirmesi kullanılmamış.\n- Tek bir önerilen doz aralığı açıkça verilmiyor; tablodaki dozlar tek tek çalışmalardan.\n- Yazarların bir kısmı takviye sanayisiyle bağlantılı (danışmanlık, sanayi çalışanı, araştırma hibeleri); çıkar çatışması beyanı uzun.\n- Tam metin okundu (PMC11737053)."
  },
  {
    "id": "jagim-2023",
    "title": "International society of sports nutrition position stand: energy drinks and energy shots",
    "authors": [
      "Jagim AR",
      "Harty PS",
      "Tinsley GM",
      "Kerksick CM",
      "Gonzalez AM"
    ],
    "year": 2023,
    "type": "position-stand",
    "doi": "10.1080/15502783.2023.2171314",
    "pmid": "36862943",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "Enerji içeceği ve enerji shot'ı çalışmalarının derlemesi; sağlıklı yetişkinler ve sporcular",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Enerji içeceklerinin performans etkisinin ana kaynağı kafein (ve şekerli olanlarda karbonhidrat); diğer bileşenlerin ek katkısı belirlenmemiş.\n- B vitaminleri bu ürünlerde çok yaygın; en sık bulunan B6 ve porsiyon başına miktarı günlük referans değerin birkaç katı.\n- Yüksek doz niasinin egzersiz kapasitesini düşürüp yağ kullanımını köreltebileceğine dair sınırlı kanıt var.\n- Nikotinik asit flushing yapar, nikotinamid yapmaz.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 6,2 | mg | En çok satan enerji içecek / shot'larında porsiyon başına ortalama B6 (ürünlerin %72'sinde B6 var) |\n| 280 | mg | Egzersiz kapasitesini düşürdüğü bildirilen yüksek niasin dozu (sınırlı kanıt) |\n\n## Sınırlılıklar\n\n- Yazarların çoğunun takviye ve içecek sektörüyle danışmanlık, fon veya bilim kurulu bağları beyanlı; ISSN sektörden destek alıyor.\n- Ürün verisi ABD pazarından.\n- Tam metin okundu (PMC9987737)."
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
    "id": "javaid-2024",
    "title": "Bleeding Risk in Patients Receiving Omega‐3 Polyunsaturated Fatty Acids: A Systematic Review and Meta‐Analysis of Randomized Clinical Trials",
    "authors": [
      "Javaid M",
      "Kadhim K",
      "Bawamia B",
      "Cartlidge T",
      "Farag M"
    ],
    "year": 2024,
    "type": "meta-analysis",
    "doi": "10.1161/JAHA.123.032390",
    "pmid": "38742535",
    "journal": "Journal of the American Heart Association",
    "population": "11 RCT, 120.643 hasta (kardiyovasküler çalışmalar; arka planda antiplatelet ilaç kullanan çok sayıda hasta)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Omega-3 alan ve almayan gruplar arasında toplam kanama olaylarında fark yok; beyin içi kanama, hemorajik inme ve mide-bağırsak kanamasında da fark yok.\n- Riskin arttığı tek alt grup yüksek dozda saf EPA (ilaç) alan hastalar; burada göreli risk yaklaşık %50 artıyor ama mutlak artış küçük.\n- Kanama riski EPA dozuyla ilişkili; aspirin gibi antiplatelet ilaçların birlikte kullanılmasıyla ilişkili değil.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 1,09 (GA 0,91-1,31) | RR | Toplam kanama, omega-3'e karşı kontrol (tam metin) |\n| 2,6 / 2,4 | % | Kanama sıklığı, omega-3 / kontrol (tam metin) |\n| 1,50 (GA 1,13-1,99) | RR | Toplam kanama, yüksek doz saf EPA alt grubu (tam metin) |\n| 0,6 | % | Yüksek doz saf EPA'da mutlak kanama artışı (zarar için gereken sayı 166) (tam metin) |\n\n## Sınırlılıklar\n\n- Popülasyon kalp hastaları; sporcuya özgü değil.\n- Çalışma düzeyinde meta-analiz; hasta düzeyinde ilaç etkileşimi incelenemedi. Varfarin gibi antikoagülanlar ayrıca analiz edilmedi.\n- Çalışma, ilaç olarak saf EPA üreten bir şirketin (Amarin) eğitim hibesiyle desteklendi.\n- Tam metin okundu (PMC11179820)."
  },
  {
    "id": "jolliffe-2025",
    "title": "Vitamin D supplementation to prevent acute respiratory infections: systematic review and meta-analysis of stratified aggregate data",
    "authors": [
      "Jolliffe DA",
      "Camargo CA",
      "Sluyter JD",
      "Aglipay M",
      "Aloia JF"
    ],
    "year": 2025,
    "type": "meta-analysis",
    "doi": "10.1016/S2213-8587(24)00348-6",
    "pmid": "39993397",
    "journal": "The Lancet Diabetes & Endocrinology",
    "population": "Genel nüfus, bütün yaş grupları; 40 çift kör RCT, n=61.589 (sporcuya özgü değil)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Yeni büyük denemeler eklenince D takviyesinin akut solunum yolu enfeksiyonunu önleyici etkisi istatistiksel olarak anlamlı olmaktan çıktı.\n- Yaş, başlangıç D düzeyi, doz büyüklüğü ve sıklığı etkiyi değiştirmedi; düzeyi en düşük olanlarda da yarar görülmedi.\n- Ciddi yan etki sıklığı D ve plasebo arasında aynı.\n- Huni grafiğinde yayın yanlılığı işareti var.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 40 / 61.589 | çalışma / kişi | Ana karşılaştırma |\n| 0,94 (0,88 ile 1,00) | OR | En az bir solunum yolu enfeksiyonu, D vs plasebo (p = 0,057) |\n| 0,98 (0,80 ile 1,20) | OR | Başlangıç 25(OH)D 25 nmol/L altı olanlar (tam metin) |\n| 0,96 (0,90 ile 1,04) | OR | En az bir ciddi yan etki |\n\n## Sınırlılıklar\n\n- Sporcuya özgü alt analiz yok; yoğun antrenman yükü olanlarda sonuç farklı olabilir.\n- Enfeksiyon tanımları çalışmadan çalışmaya değişiyor.\n- 2025'te bir erratum yayımlandı (10.1016/S2213-8587(25)00158-5); ana sonuçlar bu oturumda tam metinde okundu.\n- Sayılar tam metinde doğrulandı. Tam metin okundu (PMC12056739)."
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
    "id": "kaspy-2023",
    "title": "The effects of branched-chain amino acids on muscle protein synthesis, muscle protein breakdown and associated molecular signalling responses in humans: an update",
    "authors": [
      "Kaspy MS",
      "Hannaian SJ",
      "Bell ZW",
      "Churchward-Venne TA"
    ],
    "year": 2023,
    "type": "narrative-review",
    "doi": "10.1017/S0954422423000197",
    "pmid": "37681443",
    "journal": "Nutrition Research Reviews",
    "population": "İnsanlarda BCAA ile kas protein sentezi ve yıkımını inceleyen çalışmaların anlatı derlemesi (dinlenme ve direnç egzersizi sonrası)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- BCAA (özellikle lösin) kas protein sentezini başlatan mTOR sinyal yolunu harekete geçiriyor ve protein yıkımı göstergelerini azaltıyor.\n- Yeni çalışmalar BCAA'nın kas protein sentezini geçici olarak artırabildiğini gösteriyor; eski çalışmalarda bu artış görülmemişti.\n- Ancak BCAA'nın sentez üzerindeki etkisi, tüm esansiyel amino asitleri içeren tam bir protein kaynağının (ör. süt proteini) etkisinden daha küçük.\n- Pratik sonuç: amaç kas protein sentezi ise BCAA, tam proteinin yerini tutmuyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Özette sayısal değer yok; kaynak, \"tam protein BCAA'dan üstündür\" gerekçesi için nitel dayanak olarak kullanılır.\n\n## Sınırlılıklar\n\n- Sistematik derleme veya meta-analiz değil, anlatı derlemesi.\n- Çoğu çalışma akut (saatler süren) sentez ölçümü; uzun vadeli kas kazanımı veya performans sonucu değil.\n- Yayın çevrimiçi 2023'te çıktı (Crossref yılı 2023), basılı sayısı 2024.\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "kazeminasab-2025",
    "title": "The Effects of Creatine Supplementation on Upper- and Lower-Body Strength and Power: A Systematic Review and Meta-Analysis",
    "authors": [
      "Kazeminasab F",
      "Kerchi AB",
      "Sharafifard F",
      "Zarreh M",
      "Forbes SC"
    ],
    "year": 2025,
    "type": "meta-analysis",
    "doi": "10.3390/nu17172748",
    "pmid": "40944139",
    "journal": "Nutrients",
    "population": "69 RCT, 1937 yetişkin (antrenmanlı ve antrenmansız, kadın ve erkek, genç ve yaşlı); basketbola veya takım sporuna özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kreatin, direnç antrenmanıyla birlikte kullanıldığında squat ve bench press gibi çok eklemli hareketlerde, dikey sıçramada ve kısa sprint gücünde (Wingate testi) plaseboya göre küçük ama anlamlı artış sağlıyor.\n- El kavrama kuvvetinde ve leg press'te anlamlı fark çıkmıyor; yani etki her testte görülmüyor.\n- Antrenman geçmişine göre bakıldığında artışlar antrenmanlı katılımcılarda anlamlı, antrenmansızlarda anlamlı değil; \"antrenmanlı sporcuda kreatin işe yaramaz\" görüşünü desteklemiyor.\n- Kadınlarda ve yaşlılarda etkiler daha küçük ya da anlamsız.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 69 | RCT | Analize giren çalışma sayısı (1937 katılımcı) |\n| 1,48 | cm | Dikey sıçramada plaseboya göre ortalama fark, kreatin + egzersiz (tüm katılımcılar) |\n| 1,61 | cm | Dikey sıçramada fark, yalnız antrenmanlı katılımcılar (30 müdahale); antrenmansızlarda 0,47 cm, anlamsız |\n| 5,64 | kg | Squat kuvvetinde fark (tüm katılımcılar) |\n| 6,46 | kg | Squat kuvvetinde fark, antrenmanlı katılımcılar (20 müdahale); antrenmansızlarda anlamsız |\n| 47,8 | W | Wingate tepe gücünde fark (tüm katılımcılar) |\n| 74,8 | W | Wingate tepe gücünde fark, antrenmanlı katılımcılar (13 müdahale); antrenmansızlarda anlamsız |\n\n## Sınırlılıklar\n\n- Popülasyon karışık; elit ya da profesyonel sporcu ayrı analiz edilmiyor, \"antrenmanlı\" geniş bir tanım.\n- Çalışmaların doz, süre ve antrenman protokolleri farklı.\n- Bir yazar (Forbes) kreatin satan şirketlere danışmanlık yapmış, kreatin bağışı almış ve ISSN danışmanı.\n- Tam metin okundu (PMC12430374); antrenmanlı / antrenmansız alt grup sayıları tam metinden, diğerleri özetten ve tam metinde aynı."
  },
  {
    "id": "kennedy-2020",
    "title": "Effect of Coenzyme Q10 on statin-associated myalgia and adherence to statin therapy: A systematic review and meta-analysis",
    "authors": [
      "Kennedy C",
      "Köller Y",
      "Surkova E"
    ],
    "year": 2020,
    "type": "meta-analysis",
    "doi": "10.1016/j.atherosclerosis.2020.03.006",
    "pmid": "32179207",
    "journal": "Atherosclerosis",
    "population": "Statine bağlı kas ağrısı olan yetişkin hastalar; 8 RCT incelendi, 7'si (321 hasta) meta-analizde; sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Statine bağlı kas ağrısı olan hastalarda CoQ10 ağrıyı plasebodan anlamlı biçimde azaltmadı.\n- Statin tedavisine devam eden hasta oranında da fark yok.\n- Dahil edilen sekiz çalışmadan yalnız ikisi olumlu sonuç bildirmiş.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| -0,42 (%95 GA -1,47 ile 0,62) | ağrı skorunda ortalama fark | CoQ10'a karşı plasebo; anlamlı değil |\n| 0,99 (%95 GA 0,81 ile 1,20) | göreli risk | Statine devam oranı; fark yok |\n\n## Sınırlılıklar\n\n- Küçük çalışmalar (37-76 kişi); popülasyon sporcu değil.\n- Daha yeni kovacic-2025 küçük bir azalma buluyor; iki meta-analiz çelişiyor.\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "kerkhoffs-2004",
    "title": "A double blind, randomised, parallel group study on the efficacy and safety of treating acute lateral ankle sprain with oral hydrolytic enzymes",
    "authors": [
      "Kerkhoffs GMMJ",
      "Struijs PAA",
      "de Wit C",
      "Rahlfs VW",
      "Zwipp H"
    ],
    "year": 2004,
    "type": "rct",
    "doi": "10.1136/bjsm.2002.004150",
    "pmid": "15273178",
    "journal": "British Journal of Sports Medicine",
    "population": "Akut tek taraflı dış bilek burkulması olan 721 hasta, 16-53 yaş; 27 Avrupa hastanesi; sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Bilek burkulmasında rutozid + bromelain + tripsin karışımı (Phlogenzym), ikili karışımlar, maddelerin tek tek kullanımı (bromelain tek başına dahil) ve plasebo sekiz grupta karşılaştırıldı.\n- Yedinci gündeki ağrı, hareket açıklığı ve şişlik sonuçlarında karışım plasebodan, ikililerden veya tek maddelerden üstün değildi; plasebo grubunun ağrı azalması karışımdan bile biraz fazlaydı.\n- Yalnız bileklik kullanmayan küçük alt grupta karışım lehine sonuç çıktı; yazarlar bunun ayrıca araştırılmasını öneriyor.\n- Bütün tedavilerin toleransı iyi bulundu.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 721 | hasta | Örneklem |\n| 60,3 / 73,3 | % | 7. günde yürürken ağrıdaki medyan azalma: karışım / plasebo |\n\n## Sınırlılıklar\n\n- Hastalar genel popülasyondan; elit sporcu yok.\n- Ürün dozları ve finansman bilgisi özette yok (karışım üreticisinin desteği olası, okunmadı).\n- Alt grup bulgusu önceden planlanmış ana sonuç değil.\n- Yalnız özet okundu (PubMed özeti; PMC1724873 kaydında gövde metni alınamadı)."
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
    "id": "kirmse-2024",
    "title": "Collagen Peptide Supplementation during Training Does Not Further Increase Connective Tissue Protein Synthesis Rates",
    "authors": [
      "Kirmse M",
      "Lottmann TM",
      "Volk NR",
      "De Marées M",
      "Holwerda AM"
    ],
    "year": 2024,
    "type": "rct",
    "doi": "10.1249/MSS.0000000000003519",
    "pmid": "39086044",
    "journal": "Medicine & Science in Sports & Exercise",
    "population": "Rekreasyonel sporcu genç erkekler, n=25; 1 hafta yoğun direnç antrenmanı",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Bir haftalık yoğun direnç antrenmanında günde iki kez kolajen peptidi almak, kanda kolajene özgü amino asitleri (glisin, prolin, hidroksiprolin) artırdı.\n- Buna rağmen kastaki bağ dokusu proteinlerinin ve kas liflerinin yapım hızı plaseboyla aynı kaldı.\n- Kolajenin \"bağ dokusunu besleyerek\" yapımı artırdığı düşüncesi bu doğrudan ölçümde desteklenmedi.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 2 × 15 | g/gün | Kolajen peptidi dozu (yalnız özetten) |\n| 1 | hafta | Antrenman ve takviye süresi (yalnız özetten) |\n| 1,97 / 2,00 | %/gün | Kas bağ dokusu protein yapım hızı: kolajen / plasebo, fark yok (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Süre kısa (1 hafta); uzun dönem etkisi bu çalışmadan çıkarılamaz.\n- Kas içindeki bağ dokusu ölçüldü; tendon ölçülmedi.\n- Rekreasyonel sporcular; elit sporcu değil.\n- Yalnız özet okundu (tam metin kapalı)."
  },
  {
    "id": "koehler-2007",
    "title": "Serum testosterone and urinary excretion of steroid hormone metabolites after administration of a high-dose zinc supplement",
    "authors": [
      "Koehler K",
      "Parr MK",
      "Geyer H",
      "Mester J",
      "Schänzer W"
    ],
    "year": 2007,
    "type": "cohort",
    "doi": "10.1038/sj.ejcn.1602899",
    "pmid": "17882141",
    "journal": "European Journal of Clinical Nutrition",
    "population": "Düzenli egzersiz yapan 14 sağlıklı erkek, 22-33 yaş; çalışma öncesi besinle çinko alımı 11,9-23,2 mg/gün (yeterli)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Çinko içeren ZMA ürünü verildikten sonra serum testosteronu ve idrarla atılan steroid hormon ürünleri ölçüldü.\n- ZMA kanda ve idrarda çinkoyu artırdı.\n- Serum toplam ve serbest testosteron ile idrardaki testosteron yıkım ürünleri değişmedi.\n- Yazarlar, besinle çinkosu yeterli kişilerde ZMA'nın testosteronu etkilemediği sonucuna varıyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 14 | kişi | Katılımcı sayısı (yalnız özetten) |\n| 11,9-23,2 | mg/gün | Başlangıçta besinle çinko alımı (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Özet kontrol grubu ya da randomizasyon bilgisi vermiyor (PubMed \"klinik çalışma\" olarak sınıflıyor); bu yüzden kohort olarak işaretlendi.\n- Küçük örneklem, kısa süre; performans ölçülmedi.\n- Crossref yayın yılı 2007 (çevrim içi), baskı 2009.\n- Yalnız özet okundu (tam metin kapalı)."
  },
  {
    "id": "kovacic-2025",
    "title": "Effects of coenzyme Q10 supplementation on myopathy in statin-treated patients: a systematic review and meta-analysis",
    "authors": [
      "Kovacic S",
      "Habicht SD",
      "Eckert GP"
    ],
    "year": 2025,
    "type": "meta-analysis",
    "doi": "10.1017/jns.2025.10043",
    "pmid": "41158831",
    "journal": "Journal of Nutritional Science",
    "population": "Statin kullanan yetişkin hastalar; 7 RCT (389 hasta); sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Statine bağlı kas yakınmaları olan hastalarda CoQ10, kas ağrısının şiddetini küçük ölçüde azalttı.\n- Yedi çalışmanın dördünde anlamlı düşüş, üçünde değişiklik yok.\n- Denenen dozlar 100-600 mg/gün, süre 30-90 gün.\n- Yazarlar öneri için daha fazla araştırma gerektiğini söylüyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| -0,96 (%95 GA -1,88 ile -0,03) | puan (0-10 ağrı ölçeği) | Kas ağrısı şiddetinde ortalama fark, rastgele etkiler modeli |\n| 100-600 | mg/gün | Çalışmalarda denenen CoQ10 dozu (öneri değil) |\n\n## Sınırlılıklar\n\n- Etki kırılgan: tek bir çalışma çıkarıldığında birkaç analizde anlamlılık kayboluyor (tam metin, Tablo 3 duyarlılık analizi).\n- Popülasyon statin kullanan hastalar; sporcuya aktarılamaz.\n- Finansman: Society for Applied Vitamin Research (GVF, Jena); yazarlar çıkar çatışması bildirmiyor (tam metin).\n- Aynı soruyu soran kennedy-2020 etki bulmuyor.\n- Tam metin okundu (PMC12554813)."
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
    "id": "kreider-2022",
    "title": "Bioavailability, Efficacy, Safety, and Regulatory Status of Creatine and Related Compounds: A Critical Review",
    "authors": [
      "Kreider RB",
      "Jäger R",
      "Purpura M"
    ],
    "year": 2022,
    "type": "narrative-review",
    "doi": "10.3390/nu14051035",
    "pmid": "35268011",
    "journal": "Nutrients",
    "population": "Kreatin formları üzerine insan ve hayvan çalışmalarının eleştirel derlemesi; tek bir örneklem yok",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Biyoyararlanım, etkinlik ve güvenlik için güçlü kanıtı olan tek kreatin kaynağı monohidrat; profesyonel kuruluşların önerdiği ve dünya genelinde onaylı form da bu.\n- Diğer formların (HCl, tamponlu kreatin, etil ester, sitrat, piruvat vb.) monohidrattan daha iyi emildiği ya da daha etkili olduğu insan çalışmasıyla gösterilmemiş; bazıları aynı ağırlıkta daha az kreatin içeriyor.\n- Kreatin HCl'nin çok daha yüksek biyoyararlanım iddiası, çok farklı asitlikte ölçülmüş bir suda çözünürlük farkına ve sıçanlarda yapılan bir modellemeye dayanıyor; çözünürlük biyoyararlanım demek değil.\n- Kontrolsüz üretimde disiyandiamid, dihidrotriazin, dimetil sülfat, tiyoüre gibi üretim artıkları ve cıva, kurşun gibi ağır metaller bildirilmiş; üretim kalitesi kaynağa göre değişiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 87,9 | % | Monohidratın ağırlıkça kreatin içeriği |\n| 78,2 | % | Kreatin HCl'nin ağırlıkça kreatin içeriği |\n\n## Sınırlılıklar\n\n- Sistematik derleme değil; yazarların eleştirel değerlendirmesi.\n- Güçlü çıkar çatışması: Kreider kreatin üreticisi Alzchem'in bilim kurulu başkanı; Jäger ve Purpura bu şirkette çalışırken kreatin patentleri almış ve sektöre danışmanlık yapıyor. Monohidratı (özellikle tek bir üreticinin ürününü) öne çıkaran yorumlar bu bağlamda okunmalı.\n- HCl ile ilgili \"indeksli insan çalışması yok\" tespiti 2022 tarihli; sonrasında küçük karşılaştırmalı çalışmalar yayımlandı.\n- Tam metin okundu (PMC8912867)."
  },
  {
    "id": "kreider-2025",
    "title": "Safety of creatine supplementation: analysis of the prevalence of reported side effects in clinical trials and adverse event reports",
    "authors": [
      "Kreider RB",
      "Gonzalez DE",
      "Hines K",
      "Gil A",
      "Bonilla DA"
    ],
    "year": 2025,
    "type": "systematic-review",
    "doi": "10.1080/15502783.2025.2488937",
    "pmid": "40198156",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "685 klinik kreatin çalışması (kreatin alan 12.839, plasebo alan 13.452 katılımcı; ortalama yaş yaklaşık 30) ve dünya genelindeki yan etki bildirim veritabanları",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kreatin alan gruplarda yan etki bildiren çalışma oranı, plasebo gruplarındakiyle pratikte aynı.\n- Çalışma bazında sindirim şikayeti ve kas krampı/ağrısı kreatinde biraz daha sık görünüyor; katılımcı bazında bakıldığında bu fark anlamlı değil.\n- Böbrek fonksiyon belirteçleri dahil incelenen 49 yan etkinin hiçbirinde gruplar arasında anlamlı fark yok.\n- Yan etki bildirim veritabanlarında kreatinin adı çok nadir geçiyor; geçtiği kayıtların çoğunda başka kreatin türleri veya başka takviyeler de var.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0,166 | g/kg/gün | Çalışmalarda kullanılan ortalama kreatin monohidrat dozu (yaklaşık 12,5 g/gün) |\n| 64,7 | gün | Ortalama kullanım süresi (çalışmalar 14 yıla kadar) |\n| 13,2 / 13,7 | % | Yan etki bildiren çalışma oranı: plasebo / kreatin (fark anlamlı değil) |\n| 4,21 / 4,60 | % | Yan etki bildiren katılımcı oranı: plasebo / kreatin (fark anlamlı değil) |\n\n## Sınırlılıklar\n\n- Çalışmalar dozda, sürede ve popülasyonda çok heterojen; sporculara özgü bir alt analiz yok.\n- Yan etki bildirim veritabanı ve sosyal medya analizi gözlemsel ve seçilim yanlılığına açık.\n- İlk yazar kreatin üreticisi bir şirketin (Alzchem) bilim kurulu başkanı; bir yazar da aynı şirketin danışma kurulunda.\n- Sayılar özetten alındı ve tam metinde aynı oldukları doğrulandı.\n- Tam metin okundu (PMC11983583)."
  },
  {
    "id": "krzywanski-2020",
    "title": "Vitamin B12 Status and Optimal Range for Hemoglobin Formation in Elite Athletes",
    "authors": [
      "Krzywański J",
      "Mikulski T",
      "Pokrywka A",
      "Młyńczak M",
      "Krysztofiak H"
    ],
    "year": 2020,
    "type": "cross-sectional",
    "doi": "10.3390/nu12041038",
    "pmid": "32283824",
    "journal": "Nutrients",
    "population": "Polonyalı elit atletizm sporcuları, 243 kişi (189 kuvvet, 54 dayanıklılık), 6 yılda 1131 aç karnına kan örneği",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Elit atletlerde B12 eksikliğine hiç rastlanmadı; ortalama düzey yüksekti.\n- Sporcuların yaklaşık üçte biri B12 iğnesi kullandığını bildirdi; dayanıklılık sporcularında daha sık.\n- Hemoglobin, B12 çok düşük düzeylerden yaklaşık 400 pg/mL'ye kadar artıyor; 700 pg/mL'den sonra değişmiyor.\n- Yazarlar düzenli B12 izlemini ve 400 pg/mL altında dikkat edilmesini öneriyor (kurum eşiği değil).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 243 | kişi | Elit atlet sayısı (1131 örnek) |\n| 739 | pg/mL | Ortalama serum B12 (eksiklik yok) |\n| 34 | % | B12 iğnesi kullandığını bildiren sporcular |\n| 400 / 700 | pg/mL | Hemoglobinin arttığı üst düzey / bu düzeyden sonra değişmediği düzey |\n\n## Sınırlılıklar\n\n- Gözlemsel; neden-sonuç göstermez. 400-700 pg/mL aralığı yazarların önerisi, kural eşiği olarak kullanılmaz.\n- Atletizm sporcuları; basketbolcuya aktarım dolaylı.\n- Tam metin okundu (PMC7230602)."
  },
  {
    "id": "kuang-2020",
    "title": "The combination effect of vitamin K and vitamin D on human bone quality: a meta-analysis of randomized controlled trials",
    "authors": [
      "Kuang X",
      "Liu C",
      "Guo X",
      "Li K",
      "Deng Q",
      "Li D"
    ],
    "year": 2020,
    "type": "meta-analysis",
    "doi": "10.1039/c9fo03063h",
    "pmid": "32219282",
    "journal": "Food & Function",
    "population": "8 RCT, 971 kişi; sporcu değil (popülasyon özette belirtilmiyor)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- K ve D vitaminleri birlikte verildiğinde toplam kemik mineral yoğunluğunda küçük bir artış görülüyor.\n- Karboksillenmemiş osteokalsin (K vitamini yetersizliği belirteci) birlikte kullanımda düşüyor.\n- Yazarlar K2 formunun daha olumlu olabileceğini öne sürüyor.\n- Sporcularda D3 + K2 birlikte kullanımına dair bu kaynakta veri yok.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0,316 (0,031 ile 0,601) | etki büyüklüğü | K + D birlikte, toplam kemik mineral yoğunluğu |\n| < 500 | µg/gün | Anlamlı artış görülen K2 / belirtilmemiş K vitamini alt grubunun dozu |\n\n## Sınırlılıklar\n\n- Sporcu değil; popülasyon özetten doğrulanamadı, basketbolcuya aktarılamaz.\n- Çalışma sayısı az, kemik sonuçları vekil ölçüm (kırık değil).\n- Yalnız özet okundu (PubMed özeti).\n- Geri çekilmiş çalışma kontrolü (2026-12-06): tam metin erişilemedi (yayıncı 403, PMC yok); dahil edilen denemeler Crossref'teki kaynakça listesinden çıkarıldı (8 deneme: Iwamoto 2000, Ushiroyama 2002, Braam 2003, Panis 2006, Bolton-Smith 2007, Je 2011, Moschonis 2011, Kanellakis 2012). Bunların hiçbiri suistimal nedeniyle geri çekilen MK-4 denemelerinden değil; PubMed'de \"Retracted Publication\" etiketi ve Crossref'te geri çekme bildirimi yok.\n- Aynı kontrolde görülen: denemelerin üçü K1 (filokinon), en az ikisi ilaç dozunda MK-4 (45 mg/gün), ikisi K1 veya MK-7 (100 µg/gün) eklenmiş süt ürünü kullanıyor (özetlerden). Takviye dozunda MK-7 kapsülüyle yapılmış deneme yok; bulgu MK-7 takviyesine doğrudan aktarılamaz."
  },
  {
    "id": "laaksonen-1995",
    "title": "Ubiquinone supplementation and exercise capacity in trained young and older men",
    "authors": [
      "Laaksonen R",
      "Fogelholm M",
      "Himberg JJ",
      "Laakso J",
      "Salorinne Y"
    ],
    "year": 1995,
    "type": "rct",
    "doi": "10.1007/BF00964121",
    "pmid": "8789577",
    "journal": "European Journal of Applied Physiology and Occupational Physiology",
    "population": "Antrenmanlı erkekler, n=19 (11 genç, 22-38 yaş; 8 yaşlı, 60-74 yaş); çift kör, plasebo kontrollü çapraz desen",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Altı hafta günde 120 mg ubikinon (CoQ10) kandaki CoQ10'u yükseltti, ama VO2max'ı değiştirmedi.\n- Uzun süreli testte (60 dakika orta şiddet, ardından tükenene kadar artan yük) tükenme süresi plaseboda CoQ10'dan daha uzundu.\n- Oksidatif hasar belirteci MDA ne takviyeden ne egzersizden etkilendi.\n- Yazarlar CoQ10'u antrenmanlı erkeklerde ergojenik bulmuyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 120 | mg/gün | Denenen ubikinon dozu, 6 hafta |\n| 85,7 / 82,1 | dakika | Gençlerde tükenme süresi: plasebo / CoQ10 (tedavi etkisi p=0,0003) |\n| 58,5 / 59,0 | mL/kg/dk | Gençlerde VO2max: plasebo / CoQ10 (fark yok) |\n\n## Sınırlılıklar\n\n- Küçük örneklem, eski çalışma, görece düşük doz.\n- Dayanıklılık testi; sprint veya kuvvet ölçülmedi.\n- Yalnız özet okundu (Europe PMC özeti; açık tam metin yok)."
  },
  {
    "id": "lak-2025",
    "title": "Does creatine cause hair loss? A 12-week randomized controlled trial",
    "authors": [
      "Lak M",
      "Forbes SC",
      "Ashtary-Larky D",
      "Dadkhahfar S",
      "Robati RM"
    ],
    "year": 2025,
    "type": "rct",
    "doi": "10.1080/15502783.2025.2495229",
    "pmid": "40265319",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "Direnç antrenmanlı sağlıklı erkekler, 18-40 yaş; 45 kişi randomize, 38 kişi tamamladı",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- 12 hafta boyunca günde 5 g kreatin monohidrat ya da plasebo verildi; yükleme yapılmadı.\n- Toplam ve serbest testosteron, DHT ve DHT/testosteron oranında gruplar arasında fark yok.\n- Saç yoğunluğu, folikül sayısı ve saç kalınlığı gibi doğrudan saç ölçümlerinde de fark yok.\n- Saçı doğrudan ölçen ilk çalışma; daha önceki DHT artışı bulgusundan farklı olarak yükleme içermiyor ve daha uzun.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 12 | hafta | Çalışma süresi |\n| 5 | g/gün | Çalışmadaki doz, yüklemesiz (çalışma protokolü, öneri değil) |\n| 38 | kişi | Çalışmayı tamamlayan katılımcı (saç analizinde 37) |\n\n## Sınırlılıklar\n\n- Tek ve orta büyüklükte bir çalışma; yazarların \"güçlü kanıt\" yorumu tek RCT için iddialı.\n- Yükleme dozu denenmedi; DHT artışı bildirilen çalışma yükleme içeriyordu.\n- Kadınlar ve genetik saç dökülmesi yatkınlığı ayrıca incelenmedi.\n- Çıkar çatışması: Forbes, Antonio ve Tinsley kreatin ya da takviye sektörüyle bağlantılı.\n- Tam metin okundu (PMC12020143)."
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
    "id": "lappe-2008",
    "title": "Calcium and Vitamin D Supplementation Decreases Incidence of Stress Fractures in Female Navy Recruits",
    "authors": [
      "Lappe J",
      "Cullen D",
      "Haynatzki G",
      "Recker R",
      "Ahlf R"
    ],
    "year": 2008,
    "type": "rct",
    "doi": "10.1359/jbmr.080102",
    "pmid": "18433305",
    "journal": "Journal of Bone and Mineral Research",
    "population": "ABD Deniz Kuvvetleri kadın acemileri, 8 haftalık temel eğitim, n=5201 (protokolü tamamlayan 3700)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Ağır temel eğitim sırasında günlük kalsiyum ve D vitamini alan kadın acemilerde stres kırığı plaseboya göre yaklaşık beşte bir daha az görüldü.\n- Etki hem bütün katılımcılarda hem de eğitimi tamamlayanlarda benzer.\n- Kalsiyum ve D birlikte verildiği için etkinin hangisinden geldiği ayrılamıyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 5201 | kişi | Randomize edilen kadın acemi |\n| 2000 / 800 | mg/gün / IU/gün | Kalsiyum ve D vitamini dozu |\n| 5,3 / 6,6 | % | Stres kırığı sıklığı: takviye / plasebo (tüm katılımcılar, p = 0,0026) |\n| 20 | % | Göreli azalma |\n\n## Sınırlılıklar\n\n- Sporcu değil, asker; kadın; erkek basketbolcuya doğrudan aktarılamaz.\n- D vitamini tek başına test edilmedi; başlangıç D düzeyine göre analiz özette yok.\n- Katılımcıların yaklaşık üçte biri çalışmayı tamamlamadı.\n- Yalnız özet okundu (PubMed özeti)."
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
    "id": "lee-2024b",
    "title": "High-intensity resistance training and collagen supplementation improve patellar tendon adaptations in professional female soccer athletes",
    "authors": [
      "Lee J",
      "Robshaw DC",
      "Erskine RM"
    ],
    "year": 2024,
    "type": "rct",
    "doi": "10.1113/EP092106",
    "pmid": "39207908",
    "journal": "Experimental Physiology",
    "population": "İngiltere Kadınlar Championship profesyonel futbolcuları, n=11 (kolajen 6, plasebo 5); 10 haftalık sezon öncesi (haftada 3 gün kuvvet, pliometrik veya saha antrenmanı)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Profesyonel kadın futbolcularda sezon öncesi antrenmanlardan hemen önce kolajen ve C vitamini alan grupta patellar tendon sertliği ve Young modülü (tendon dokusunun kendi sertliği) plaseboya göre daha fazla arttı.\n- Tendon kalınlığı antrenmanla arttı ama gruplar arasında fark yoktu.\n- Yazarlar sonucun performans ve sakatlık riski için olumlu olabileceğini söylüyor; ancak bunlar ölçülmedi.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 30 | g | Antrenmandan hemen önce hidrolize kolajen (tam metin) |\n| 500 | mg | Kolajenle birlikte C vitamini (tam metin) |\n| 10 | hafta | Sezon öncesi süre (tam metin) |\n| 11 | kişi | Toplam oyuncu (6 kolajen, 5 plasebo; tam metin) |\n| +15,4 / +4,6 | % | Patellar tendon sertliği artışı: kolajen / plasebo (P = 0,002; tam metin) |\n\n## Sınırlılıklar\n\n- Örneklem çok küçük (11 oyuncu); rastgele atama eşleştirilmiş çiftlerle yapıldı.\n- Kadın futbolcular; erkek ve basketbol oyuncusuna genellenmesi belirsiz.\n- Sakatlık, ağrı veya saha performansı ölçülmedi.\n- Finansman yok, çıkar çatışması yok beyanı (tam metin).\n- `lee-2024` kimliği aynı laboratuvarın J Nutr çalışmasına (yedekte) ayrıldığı için `b` eki kullanıldı.\n- Tam metin okundu (PMC12576002)."
  },
  {
    "id": "lee-2026",
    "title": "Adjunctive Ashwagandha (Withania somnifera) Supplementation and Resistance-Training Adaptations in Healthy Adults: A Systematic Review and Random-Effects Meta-Analysis of Muscular Strength, Chest Circumference, and Body Composition",
    "authors": [
      "Lee JC",
      "Heo AS"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.3390/nu18172815",
    "pmid": "42738987",
    "journal": "Nutrients",
    "population": "Kuvvet antrenmanı yapan sağlıklı yetişkinler; 4 randomize kontrollü çalışma, 3'ü havuzlandı (toplam 161 kişi)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Ashwagandha ilk bakışta bench press ve alt vücut 1-RM kazanımlarını plasebodan fazla artırıyor gibi görünüyor.\n- Daha sıkı istatistik düzeltmesiyle (HKSJ) bu fark anlamlılığını kaybediyor ve her sonuç tek bir etkili çalışmaya bağlı.\n- Vücut yağında güvenilir bir etki yok.\n- Yazarların sonucu: kuvvet antrenmanına ek olarak anlamlı bir fayda henüz kanıtlanmadı; kanıt kesinliği düşük ile çok düşük arası.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 500-600 | mg/gün standart ekstre | Havuzlanan çalışmalarda kullanılan doz (tam metin) |\n| 8-12 | hafta | Havuzlanan çalışmaların süresi (tam metin) |\n| 0,60 (95% GA 0,20-1,01) | SMD | Bench press 1-RM; HKSJ düzeltmesiyle anlamsız |\n\n## Sınırlılıklar\n\n- Çok az çalışma; istatistiksel olarak kırılgan sonuç.\n- Havuzlanan üç çalışmanın hepsi ashwagandha üreticileri tarafından finanse edilmiş ya da ürünü onlar sağlamış (tam metin).\n- Derleme protokolü önceden kaydedilmemiş; bazı veri tabanlarına erişilememiş.\n- Tam metin okundu (PMC13567585)."
  },
  {
    "id": "leelakanok-2023",
    "title": "Efficacy and safety of bromelain: A systematic review and meta-analysis",
    "authors": [
      "Leelakanok N",
      "Petchsomrit A",
      "Janurai T",
      "Saechan C",
      "Sunsandee N"
    ],
    "year": 2023,
    "type": "meta-analysis",
    "doi": "10.1177/02601060231173732",
    "pmid": "37157782",
    "journal": "Nutrition and Health",
    "population": "Çeşitli klinik durumlardaki hastalar; 54 makale, 39'u meta-analizde; sporcu ve egzersiz çalışması ayrıca analiz edilmemiş",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Ağızdan alınan bromelain emiliyor ve kanda enzim etkinliğini koruyor.\n- Ağrıyı kontrollere göre çok az ama anlamlı biçimde azaltıyor; klinik önemi sınırlı.\n- Sinüzitte etkili olabilir, kalp-damar hastalıklarında etkili değil.\n- Bildirilen yan etkiler gaz, bulantı ve baş ağrısı; büyük bir sağlık riski bildirilmemiş.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| -0,27 (95% GA -0,45 ile -0,08) | ağrı skorunda ortalama fark | Ağızdan bromelain, kontrole karşı (9 çalışma) |\n\n## Sınırlılıklar\n\n- Egzersize bağlı kas ağrısı veya toparlanma için ayrı sonuç yok; popülasyon sporcu değil.\n- Özette doz aralığı verilmiyor.\n- Yalnız özet okundu (PubMed özeti)."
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
    "id": "lewis-2020",
    "title": "Are There Benefits from the Use of Fish Oil Supplements in Athletes? A Systematic Review",
    "authors": [
      "Lewis NA",
      "Daniels D",
      "Calder PC",
      "Castell LM",
      "Pedlar CR"
    ],
    "year": 2020,
    "type": "systematic-review",
    "doi": "10.1093/advances/nmaa050",
    "pmid": "32383739",
    "journal": "Advances in Nutrition",
    "population": "32 plasebo kontrollü RCT; rekreasyonelden elit / profesyonele sporcular (ortalama yaş 24,9; RCT'lerin %70'i erkeklerde); arama Nisan 2019'a kadar",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sporculara özgü ilk sistematik derleme; yalnız sporcularda yapılmış plasebo kontrollü çalışmaları kapsıyor.\n- Reaksiyon zamanı, ruh hali, bisikletçilerde kalp-damar yanıtı, kas toparlanması, bir enflamasyon belirteci (TNF-α) ve egzersiz sonrası nitrik oksit yanıtında tutarlı etkiler bildirildi.\n- Dayanıklılık performansı, akciğer fonksiyonu, kas kuvveti ve antrenmanın sağladığı gelişim (adaptasyon) üzerinde belirgin etki görülmedi.\n- Çalışmalarda olumsuz etki az bildirildi; yalnız 4 RCT etki büyüklüğü raporladı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 32 | RCT | Sporcularda yapılmış dahil edilen çalışma (yalnız özetten) |\n| 24,9 ± 4,5 | yaş | Katılımcıların ortalama yaşı (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Meta-analiz yapılmadı; sonuçlar çalışma sayımına dayanıyor ve etki büyüklüğü verilmiyor.\n- Çalışmaların çoğu küçük; yöntem kalitesi (PEDro) 6 ile 11 arasında değişiyor.\n- Arama 2019'da bitiyor; sonraki çalışmalar yok.\n- Yalnız özet okundu (PMC kaydında tam metin açık değil)."
  },
  {
    "id": "li-2017",
    "title": "Association of Biotin Ingestion With Performance of Hormone and Nonhormone Assays in Healthy Adults",
    "authors": [
      "Li D",
      "Radulescu A",
      "Shrestha RT",
      "Root M",
      "Karger AB"
    ],
    "year": 2017,
    "type": "cohort",
    "doi": "10.1001/jama.2017.13705",
    "pmid": "28973622",
    "journal": "JAMA",
    "population": "6 sağlıklı yetişkin (2 kadın, 4 erkek; ortalama yaş 38); 4 analiz cihazında 37 laboratuvar testi",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Katılımcılar bir hafta boyunca, piyasadaki takviyelerde yaygın olan günlük 10 mg biotin aldı; testler önce, 7. gün ve bıraktıktan bir hafta sonra ölçüldü.\n- Biotin-streptavidin bağlanmasını kullanan testlerin bir kısmında klinik önemde sapma görüldü; bu yöntemi kullanmayan testlerde hiç görülmedi.\n- Sapma test tipine göre yön değiştirdi: yarışmalı testler yanlış yüksek, sandviç testler yanlış düşük sonuç verdi.\n- Etkilenebilen testler arasında TSH ve tiroid hormonları, paratiroid hormonu, 25(OH) D vitamini ve ferritin var.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 10 | mg/gün | Denenen biotin dozu (7 gün); makaleye göre takviyelerde yaygın doz |\n| 9 / 23 | test | Biotinli testlerden sapma gösterenler (%39); biotinsiz 14 testte hiç |\n\n## Sınırlılıklar\n\n- Randomize olmayan, çok küçük (n=6) çapraz düzen; sonuç cihaza ve üreticiye göre değişir.\n- 2017'de bir düzeltme (erratum) yayımlandı; geri çekme yok.\n- Yalnız özet ve \"Key Points\" okundu (PMC5818818 kaydında gövde metni alınamadı)."
  },
  {
    "id": "li-2020",
    "title": "AACC Guidance Document on Biotin Interference in Laboratory Tests",
    "authors": [
      "Li D",
      "Ferguson A",
      "Cervinski MA",
      "Lynch KL",
      "Kyle PB"
    ],
    "year": 2020,
    "type": "consensus",
    "doi": "10.1093/jalm/jfz010",
    "pmid": "32445355",
    "journal": "The Journal of Applied Laboratory Medicine",
    "population": "Laboratuvar uzmanları ve klinisyenler için kılavuz (AACC Academy); vaka raporları ve in vivo / in vitro çalışmaların derlemesi",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kanda yüksek biotin, biotin-streptavidin yöntemi kullanan testlerde yarışmalı testleri yanlış yüksek, sandviç testleri yanlış düşük gösterebilir.\n- Hatanın başladığı biotin düzeyi testten teste ve üreticiden üreticiye değişir.\n- Vaka raporları ve çalışmalar, takviye biotinin klinik önemde test hatalarına yol açabildiğini gösteriyor.\n- Kılavuz, laboratuvarların ve hekimlerin bu hatayı önlemesi ve tanıması için öneriler veriyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Kaynak \"biotin hatası test ve üreticiye göre değişir\" ifadesinin dayanağıdır.\n\n## Sınırlılıklar\n\n- Kılavuz düzeyinde; testten önce biotini bırakma süresi gibi ayrıntılar tam metinde, okunmadı (uygulamada süre kullanılmaz).\n- Yalnız özet okundu."
  },
  {
    "id": "li-2026",
    "title": "Effects of Withania somnifera (Ashwagandha) Supplementation on Exercise Performance: A Systematic Review and Three-Level Meta-Analysis",
    "authors": [
      "Li X",
      "Li H",
      "Yao S",
      "Hou Y",
      "Chi A"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.3390/nu18121915",
    "pmid": "42356302",
    "journal": "Nutrients",
    "population": "Çoğunlukla genç yetişkinler ve sporcular; 13 randomize kontrollü çalışma, toplam 599 katılımcı (cinsiyet bilgisi kısmen eksik)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Ashwagandha egzersiz performansını ortalamada orta düzeyde iyileştiriyor, ama tahmin aralığı sıfırı kesiyor; yani her bağlamda fayda beklenmemeli.\n- En tutarlı etki aerobik dayanıklılıkta; kuvvette etki olumlu ama belirsiz, patlayıcı güç ve kas dayanıklılığında net fayda yok.\n- Kanıtla en iyi desteklenen ekstre dozu 500-600 mg/gün; 1.000 mg/gün grubunda çok az veri var ve sonuç anlamlı değil.\n- Yazarlar güvenliğin dikkatle ele alınması gerektiğini ve yeni çalışmalarda yan etki izlemenin şart olduğunu vurguluyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 500-600 | mg/gün ekstre | Kanıtla en iyi desteklenen doz aralığı (özet ve tam metin) |\n| 0,47 (95% GA 0,25-0,69) | Hedges g | Genel performans etkisi |\n| 0,54 (95% GA 0,22-0,85) | Hedges g | Aerobik dayanıklılık (kesinlik orta) |\n| 0,18 (95% GA -0,18-0,54) | Hedges g | Patlayıcı güç; net fayda yok (tam metin) |\n| 2-12 | hafta | Çalışmalardaki tipik kullanım süresi (tam metin) |\n\n## Sınırlılıklar\n\n- Heterojenlik orta-yüksek (I² %60); formülasyonlar standart değil.\n- Basketbola özgü performans testi yok; cinsiyet bilgisi kısmen eksik.\n- Doz analizleri yazarlara göre hipotez üretici.\n- Yazarlar çıkar çatışması beyan etmemiş.\n- Tam metin okundu (PMC13304793)."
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
    "id": "liang-2026c",
    "title": "No ergogeniceffect of β-alanine on repeated sprint ability: a systematic review and multilevel meta-analysis of randomized controlled trials",
    "authors": [
      "Liang W",
      "Kong D",
      "Wang Y",
      "Yu T",
      "Chen M",
      "Huang W"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.3389/fnut.2026.1818755",
    "pmid": "41971372",
    "journal": "Frontiers in Nutrition",
    "population": "Sağlıklı genç yetişkinler (ortalama yaş 16-28; çoğu erkek; rekreasyonel sporculardan elite futbolculara kadar); 17 randomize kontrollü çalışma",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- En az 2 haftalık beta-alanin kullanımı, tekrarlı sprint yeteneğinde ortalama performansı, tepe performansı veya yorgunluğa bağlı düşüşü iyileştirmiyor.\n- Bu sonuç toplam doz, süre, egzersiz türü ve antrenman düzeyine göre değişmiyor.\n- Yazarlar, tekrarlı sprintin daha çok fosfokreatin yenilenmesine dayandığını, beta-alaninin asit tamponlama etkisinin bu işe uymadığını düşünüyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| -0,018 | SMD | Ortalama tekrarlı sprint performansı (%95 GA -0,207 ile 0,170; anlamlı değil) |\n| 0,205 | SMD | Tepe tekrarlı sprint performansı (%95 GA -0,073 ile 0,483; anlamlı değil) |\n| 3,2-6,4 | g/gün | Dahil edilen çalışmalardaki günlük doz aralığı (3-10 hafta) |\n\n## Sınırlılıklar\n\n- Yalnız tekrarlı sprint yeteneğini inceliyor; basketbola özgü değil.\n- Çalışmaların yaklaşık yarısında yavaş salımlı tek bir ticari form kullanılmış.\n- Etki büyüklükleri özetten; doz aralığı, süre ve popülasyon özellikleri tam metinden alındı.\n- Tam metin okundu (PMC13061858)."
  },
  {
    "id": "lithgow-2025",
    "title": "The effects of vitamin K2 on recovery from muscle damaging resistance exercise in young and older adults – The TAKEOVER randomised controlled trial.",
    "authors": [
      "Lithgow H",
      "Johnston L",
      "Ho F",
      "Dunning E",
      "Nakada S",
      "Celis-Morales C"
    ],
    "year": 2025,
    "type": "rct",
    "doi": "10.1249/MSS.0000000000003901",
    "pmid": "41843412",
    "journal": "Medicine & Science in Sports & Exercise",
    "population": "Sağlıklı genç (18-40 yaş) ve yaşlı (65+) yetişkinler; 71 kişi tamamladı (35 genç, 36 yaşlı); sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- 12 haftalık K2 (MK-7) takviyesi kandaki MK-7 düzeyini artırdı.\n- Kas hasarı yaratan direnç egzersizinden sonraki toparlanmada kuvvet, fonksiyon, kas ağrısı ve inflamasyon değişmedi.\n- Yalnız yaşlı grupta bazı sinir-kas ve kan belirteçlerinde farklar görüldü; yazarlar bunu daha fazla araştırılacak bir işaret olarak sunuyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 240 | µg/gün | Denenen MK-7 dozu, 12 hafta; toparlanmaya etkisi yok |\n\n## Sınırlılıklar\n\n- Sporcu değil; tek bir egzersiz seansı sonrası toparlanma ölçüldü.\n- Çalışma K2 üreticisi (Kappa Bioscience AS) tarafından fonlandı ve kapsüller aynı firmadan geldi (tam metin); yazarlardan biri firmadan araştırma fonu aldığını beyan ediyor.\n- Crossref yılı 2025, PubMed baskı yılı 2026.\n- Tam metin okundu (PMC7618900)."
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
    "id": "lopresti-2026",
    "title": "Magnesium Supplementation for Sleep in Adults: A Systematic  Review of Randomized Controlled Trials",
    "authors": [
      "Lopresti AL",
      "Smith SJ",
      "Drummond PD"
    ],
    "year": 2026,
    "type": "systematic-review",
    "doi": "10.1080/19390211.2026.2719670",
    "pmid": "42661485",
    "journal": "Journal of Dietary Supplements",
    "population": "Yetişkinler; uyku sonuçları için 12 RCT, kramp veya hareket bozukluğuna bağlı uyku sorunu için ayrıca 3 RCT; sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Tek başına verilen magnezyumun uykuya etkisi çalışmalar arasında tutarsız; kanıtın kesinliği düşük ile çok düşük arası.\n- Uykusuzlukta rutin tedavi olarak önerilmesini destekleyen kanıt yok.\n- Bazı yetişkinlerde öznel uyku ölçümlerinde küçük yarar olabilir, ama bu da tutarlı değil.\n- Formlar, elementel dozlar ve süreler çalışmalar arasında çok farklı.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Koç uyku için magnezyum sorusunda bu kaynağa dayanarak \"kanıt zayıf ve tutarsız\" der; doz önerisi verilmez.\n\n## Sınırlılıklar\n\n- Sporcu değil; sonuçlar meta-analizle değil anlatısal olarak birleştirildi.\n- Tüketici giyilebilir cihaz ölçümleri dahil farklı ölçüm yöntemleri karışık.\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "lu-2026",
    "title": "The effects of coenzyme Q10 supplementation on exercise-induced oxidative stress and related physiological outcomes in athletes: a systematic review and meta-analysis",
    "authors": [
      "Lu S",
      "Zhong W",
      "Wang H"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.1007/s13205-026-05076-4",
    "pmid": "42798689",
    "journal": "3 Biotech",
    "population": "Sporcular ve sporcuya yakın antrenmanlı bireyler; 24 randomize çalışma (613 kişi), 15'i (330 kişi) en az bir nicel analizde",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sporcularda CoQ10 takviyesi VO2max'ı değiştirmiyor; kas hasarı belirteci CK, enflamasyon belirteçleri (IL-6, TNF-α), toplam antioksidan kapasite, kan basıncı ve anaerobik eşikte de birleşik etki yok.\n- Oksidatif hasar belirteci MDA ana analizde anlamlı değil; yalnız duyarlılık analizinde CoQ10 lehine çıkıyor ve yazarlar bu sinyali \"kırılgan\" buluyor.\n- Oksidatif stresin veya toparlanma yükünün çok yüksek olduğu çalışmalarda anlatısal olarak daha tutarlı işaretler var, ama genel bir ergojenik ya da fizyolojik yarar desteklenmiyor.\n- Protokol önceden kayıtlı (PROSPERO CRD420261370320); 24 çalışmanın 23'ünde yanlılık riski \"bazı endişeler\", birinde yüksek.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 24 | çalışma | Sistematik derlemeye alınan sporcu / antrenmanlı birey çalışması (613 kişi) |\n| 0,03 (%95 GA -0,32 ile 0,39) | SMD | VO2max, CoQ10'a karşı kontrol (7 çalışma); etki yok |\n| -0,96 (%95 GA -2,07 ile 0,15) | SMD | MDA ana analiz (5 çalışma); anlamlı değil |\n\n## Sınırlılıklar\n\n- Çalışmaların çoğu küçük; heterojenlik yüksek (MDA için I² %73).\n- Doz, form (ubikinon / ubikinol) ve süre çalışmalar arasında farklı; dozlar özette verilmiyor.\n- Basketbol veya takım sporuna özgü alt analiz yok.\n- Aynı soruyu soran qu-2025 kas hasarı belirteçlerinde düşüş buluyor; iki meta-analiz çelişiyor.\n- Yalnız özet okundu (PubMed özeti; PMC13612792 kaydında gövde metni alınamadı)."
  },
  {
    "id": "lukaski-2004",
    "title": "Vitamin and mineral status: effects on physical performance",
    "authors": [
      "Lukaski HC"
    ],
    "year": 2004,
    "type": "narrative-review",
    "doi": "10.1016/j.nut.2004.04.001",
    "pmid": "15212745",
    "journal": "Nutrition",
    "population": "Fiziksel olarak aktif kişiler ve sporcular üzerine çalışmaların derlemesi",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kısa süreli, hafif B vitamini eksikliklerinin performansa etkisi görülmemiş.\n- Ağır folat ve B12 eksikliği anemiye yol açarak dayanıklılığı düşürüyor.\n- Vitaminlerin aksine hafif mineral eksiklikleri (demir, magnezyum) bile performansı bozabiliyor.\n- Yeterli beslenen kişide vitamin ve mineral takviyesi performansı artırmıyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Kaynak \"beslenmesi yeterli sporcuda B vitamini / multivitamin takviyesi performansı artırmaz\" ifadesinin dayanağıdır.\n\n## Sınırlılıklar\n\n- Eski ve sistematik olmayan derleme.\n- Yalnız özet okundu (PubMed özeti)."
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
    "id": "malm-1997",
    "title": "Effects of ubiquinone-10 supplementation and high intensity training on physical performance in humans",
    "authors": [
      "Malm C",
      "Svensson M",
      "Ekblom B",
      "Sjödin B"
    ],
    "year": 1997,
    "type": "rct",
    "doi": "10.1046/j.1365-201X.1997.00198.x",
    "pmid": "9401591",
    "journal": "Acta Physiologica Scandinavica",
    "population": "Genç sağlıklı erkekler, n=18 (9 CoQ10, 9 plasebo); 22 günlük takviye içinde 5 gün yüksek yoğunluklu anaerobik (sprint) antrenman",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kısa süreli yoğun sprint antrenmanı döneminde CoQ10 alan grubun tekrarlı sprint (10 × 10 saniye bisiklet) performansındaki artış, plasebo grubununkinden anlamlı biçimde küçük kaldı.\n- Antrenman seanslarında yapılan toplam iş artışı da CoQ10 grubunda daha düşüktü.\n- VO2max, submaksimal oksijen tüketimi, algılanan zorluk, laktat ve nabızda gruplar arasında fark yoktu.\n- Yazarların yorumu: yüksek yoğunluklu antrenmanla birlikte CoQ10, performans gelişimini plaseboya göre azaltabilir.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 10 × 10 | saniye | Tekrarlı sprint testi; plasebo grubunun gelişimi daha büyük (p<0,001) |\n| 22 | gün | Takviye süresi (5 gün yoğun antrenman dahil) |\n\n## Sınırlılıklar\n\n- Çok küçük örneklem (grup başı 9) ve eski çalışma.\n- Özette randomizasyon yöntemi ve CoQ10 dozu yazmıyor; PubMed türü \"Controlled Clinical Trial\".\n- Sporcu değil, genç sağlıklı erkekler; kısa süre.\n- Mekanizma ölçülmedi; aynı grubun 1999 çalışmasında (Svensson ve ark., doi 10.1123/ijsn.9.2.166) takviye kas içi CoQ10 düzeyini artırmadı.\n- Yalnız özet okundu (Europe PMC özeti; açık tam metin yok)."
  },
  {
    "id": "mancin-2026",
    "title": "Reducing the Risk of Unintentional Doping From Supplements: A Practical Guide for Athletes and Support Teams",
    "authors": [
      "Mancin L",
      "Close GL",
      "Jeukendrup A",
      "Freschi M",
      "Pugh J",
      "Sala M"
    ],
    "year": 2026,
    "type": "narrative-review",
    "doi": "10.1155/tsm2/5919439",
    "pmid": "42639281",
    "journal": "Translational Sports Medicine",
    "population": "Sporcular ve destek ekipleri; 2000-2025 literatürünün yapılandırılmış anlatı derlemesi (kanıt düzeyi V)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kontaminasyon riski ürün türüne göre çok değişiyor; en riskli olanlar çok bileşenli ürünler, pre-workout, kilo verme ve kas yapma ürünleri, \"testosteron artırıcılar\" ve takviye gibi satılan SARM'lar.\n- Informed Sport, NSF Certified for Sport, BSCG, NZVT ve Cologne List gibi bağımsız sertifika programları kontaminasyon olasılığını azaltıyor, ama yazarlara göre bu bir güvence değil, risk azaltma aracı: sertifika durumu değişebilir, logo kötüye kullanılabilir, her parti test edilmeyebilir.\n- Ürün ve parti durumunun ambalaja güvenmek yerine resmi veritabanından kontrol edilmesi öneriliyor; doping kurallarında katı sorumluluk geçerli olduğu için istemeden alım da ihlal sayılabiliyor.\n- Takviye kullanımı rutin bir alışkanlık olarak değil, bireysel, belgelenen ve kontrollü bir müdahale olarak görülmeli; kreatin ve kafein en tutarlı kanıta sahip.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 40-70 | % | Sporcularda takviye kullanım yaygınlığı için sık bildirilen aralık; spora, düzeye ve yönteme göre değişir (tam metin, giriş) |\n\n## Sınırlılıklar\n\n- Sistematik derleme değil; öneriler büyük ölçüde konsensüs ve uzman sentezine dayanıyor (SORT B/C).\n- Sertifika programlarının riski ne kadar azalttığına dair ölçülmüş bir oran sunmuyor.\n- Yazarlar çıkar çatışması bildirmiyor.\n- Tam metin okundu (PMC13501120); yöntem, sonuçlar ve tartışmanın ilgili bölümleri hedefli okundu."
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
    "id": "markun-2021",
    "title": "Effects of Vitamin B12 Supplementation on Cognitive Function, Depressive Symptoms, and Fatigue: A Systematic Review, Meta-Analysis, and Meta-Regression",
    "authors": [
      "Markun S",
      "Gravestock I",
      "Jäger L",
      "Rosemann T",
      "Pichierri G"
    ],
    "year": 2021,
    "type": "meta-analysis",
    "doi": "10.3390/nu13030923",
    "pmid": "33809274",
    "journal": "Nutrients",
    "population": "16 RCT, 6276 katılımcı; belirgin B12 eksikliği veya ileri nörolojik hastalığı olmayan yetişkinler (çoğu orta yaş ve yaşlı); sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- B12 tek başına ya da folik asitle (B kompleks) verildiğinde bilişsel işlevin hiçbir alanında etki bulunmadı.\n- Depresyon belirtilerinde genel bir etki görülmedi.\n- Nedeni bilinmeyen yorgunluk için yalnız bir çalışma bulundu; bu yüzden yorgunluk analizi yapılamadı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 16 | RCT | Derlemeye alınan çalışma sayısı |\n| 6276 | kişi | Toplam katılımcı |\n\n## Sınırlılıklar\n\n- Sporcu değil; çalışmaların çoğu daha yaşlı kişilerde.\n- Yorgunluk için kanıt yokluğu, etkisizlik kanıtı değil.\n- Tam metin okundu (PMC8000524)."
  },
  {
    "id": "martinez-ferran-2023",
    "title": "Antioxidant vitamin supplementation on muscle adaptations to resistance training: A double-blind, randomized controlled trial",
    "authors": [
      "Martínez-Ferrán M",
      "Berlanga LA",
      "Barcelo-Guido O",
      "Matos-Duarte M",
      "Vicente-Campos D"
    ],
    "year": 2023,
    "type": "rct",
    "doi": "10.1016/j.nut.2022.111848",
    "pmid": "36283241",
    "journal": "Nutrition",
    "population": "Kuvvet antrenmanlı erkekler, n=23 (12 C + E vitamini, 11 plasebo); 10 hafta hipertrofi programı, günlük 300 kcal enerji fazlası ve yeterli protein",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- On haftalık hipertrofi programında bench press ve squat maksimal kuvveti her iki grupta benzer biçimde arttı.\n- Üst gövde yağsız kütle artışı ve dominant el kavrama kuvveti artışı yalnız plasebo grubunda anlamlıydı; takviye grubunda toplam veya bölgesel yağsız kütle artmadı.\n- Yazarlar C ve E vitamininin üst gövde kuvvet ve kas büyümesi uyumunu körleştirmiş olabileceğini söylüyor.\n- Takviye grubunda enerji fazlasına bağlı iç organ yağı artışı görülmedi; plasebo grubunda görüldü.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 23 | kişi | Örneklem (antrenmanlı erkek) |\n| 10 | hafta | Antrenman ve takviye süresi |\n\n## Sınırlılıklar\n\n- Küçük örneklem; gruplar arası farklar çoğunlukla küçük etki büyüklüğünde.\n- Vitamin dozları özette yok.\n- Takım sporu yok.\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "martinez-negrin-2020",
    "title": "The effect of dietary (poly)phenols on exercise-induced physiological adaptations: A systematic review and meta-analysis of human intervention trials",
    "authors": [
      "Martinez-Negrin G",
      "Acton JP",
      "Cocksedge SP",
      "Bailey SJ",
      "Clifford T"
    ],
    "year": 2020,
    "type": "meta-analysis",
    "doi": "10.1080/10408398.2020.1860898",
    "pmid": "33356471",
    "journal": "Critical Reviews in Food Science and Nutrition",
    "population": "En az 2 hafta denetimli egzersiz yapan yetişkinler; 22 çalışma; sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Polifenol takviyesi, antrenmanla gelen kas kuvveti, tepe güç ve VO2max artışını değiştirmedi.\n- Egzersiz kapasitesi (dayanıklılık süresi gibi) ölçümlerinde orta düzey artış görüldü.\n- Yağ kaybı ve yağsız kütle artışında genel etki yok; izoflavonlar yağsız kütlede küçük artışa işaret ediyor.\n- Resveratrol iki çalışmada antrenman uyumunu bozma eğilimi gösterdi (anlamlılık sınırında).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0,67 (%95 GA 0,25 ile 1,09) | SMD | Egzersiz kapasitesi, polifenol lehine |\n| -0,54 (%95 GA -1,15 ile 0,07) | SMD | Resveratrolün uyuma etkisi (2 çalışma); anlamlı değil (p=0,08) |\n| 22 | çalışma | Dahil edilen çalışma sayısı |\n\n## Sınırlılıklar\n\n- En sık incelenen polifenoller izoflavon ve yeşil çay; sporcu popülasyonu az.\n- Resveratrol bulgusu yalnız iki çalışmaya dayanıyor.\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "martinho-2022",
    "title": "Oral Branched-Chain Amino Acids Supplementation in Athletes: A Systematic Review",
    "authors": [
      "Martinho DV",
      "Nobari H",
      "Faria A",
      "Field A",
      "Duarte D",
      "Sarmento H"
    ],
    "year": 2022,
    "type": "systematic-review",
    "doi": "10.3390/nu14194002",
    "pmid": "36235655",
    "journal": "Nutrients",
    "population": "Sporcular ve düzenli antrenman yapan kişiler; ağızdan BCAA alınan 24 çalışma (2298 kayıttan seçildi)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- BCAA anabolik sinyalleri artırma eğiliminde, ancak sporcularda performansa ve vücut kompozisyonuna yararı ihmal edilebilir düzeyde.\n- Direnç antrenmanı yapanlarda egzersiz sonrası kas ağrısını azaltıyor; dayanıklılık sporlarında bulgular tutarsız.\n- Çalışmaların çoğu günlük toplam protein alımını bildirmiyor; bu yüzden görülen yararlar temkinle yorumlanmalı.\n- Tam metinde aktarılan bir çalışmada, vücut ağırlığı başına yaklaşık 1,67 g protein alan direnç sporcularında BCAA ile plasebo arasında kayda değer fark çıkmamış; yazarlar yeterli protein alımında BCAA'nın kuvvet ve kas kazanımı yararının sorgulandığını belirtiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 24 | çalışma | Derlemeye alınan sporcu çalışması sayısı (özet) |\n| yaklaşık 1,67 | g/kg | Bu protein alımında (metinde gün birimi açıkça yazılmamış) BCAA ile plasebo arasında kayda değer fark bulunmayan tek çalışma örneği (tam metin, tartışma bölümü) |\n\n## Sınırlılıklar\n\n- Meta-analiz yok; etki büyüklüğü verilmiyor.\n- BCAA protokolleri (doz, süre, zamanlama) çalışmalar arasında çok farklı.\n- 1,67 g/kg bulgusu tek bir çalışmaya dayanıyor; genel bir eşik olarak kullanılmaz.\n- Dış finansman yok; yazarlar çıkar çatışması bildirmiyor.\n- Tam metin okundu (PMC9571679); yöntem, sonuçlar ve tartışmanın ilgili bölümleri hedefli okundu."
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
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Beslenme performansa küçük ama değerli bir katkı yapar; takviyelerin bu programa katkısı daha da küçüktür. Takviye kararından önce beslenmenin tam bir değerlendirmesi yapılmalı.\n- Performansı doğrudan artırdığı iddia edilen takviyelerin çoğunun kanıtı yok; belirli kullanım senaryolarında iyi kanıtı olanlar kafein, kreatin monohidrat, nitrat, sodyum bikarbonat ve olasılıkla beta-alanin. Yanıt kişiden kişiye çok değişir (genetik, bağırsak florası, alışılmış beslenme).\n- Kafein: tipik kullanım egzersizden yaklaşık 60 dakika önce vücut ağırlığının kilogramı başına 3-6 mg; tekrarlı sprint ve takım oyunu etkinliklerinde performansa katkısı bildirilmiş. 9 mg/kg ve üstü dozlar yararı artırmıyor; bulantı, kaygı ve uykusuzluk gibi yan etkileri artırıyor.\n- Kreatin monohidrat: yükleme yaklaşık 20 g/gün (dörde bölünmüş) 5-7 gün, ardından 3-5 g/gün sürdürme; tekrarlı yüksek yoğunluklu eforlu sporlarda (takım sporları gibi) ve kuvvet antrenmanı uyumlarında yararlı. Yüklemeden sonra çoğunlukla su tutulmasına bağlı 1-2 kg kilo artışı olabilir; uygun protokolle uzun süreli kullanımda olumsuz sağlık etkisi bildirilmemiş.\n- Performans takviyesi yarışmada kullanılmadan önce antrenmanda ya da yarışmayı taklit eden koşullarda denenmeli.\n- Doping riski: takviyeler etiketinde yazmayan yasaklı madde içerebilir. WADA kurallarında kesin sorumluluk geçerli olduğu için bilmeden alınan yasaklı madde de doping ihlali sayılır; fizyolojik etkisi olmayacak kadar küçük bir miktar bile pozitif sonuç verebilir. Bağımsız kuruluşların denetim programları riski azaltır ama hiçbir ürün için tam güvence yoktur. Sporcu, olası küçük kazancın bir doping ihlali riskine değip değmediğini dikkatle tartmalı; takviyeye başlamadan önce uzman desteği alınması güçlü biçimde öneriliyor.\n- Sağlık amaçlı takviyelerde en umut verici adaylar D vitamini ve probiyotikler; tek başına yüksek doz antioksidanlar (C ve E vitamini) antrenman uyumunu köreltebilir.\n\n## Uygulamada kullanılan sayılar\n\nTakviye sorularında koçun dayanağı (soru-cevap, karar 0037) ve doping uyarısının kaynağı (karar 0038). 2026-12-06'dan beri kolajen kaleminin doz aralığı (`takviye-kolajen`; motor dozu kıyaslar, önermez):\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 5-15 | g | Jelatin, 50 mg C vitaminiyle; kolajen / jelatin bölümü (2026-12-06 tam metinde okundu, PMC5867441) |\n| 10 | g/gün | Kolajen hidrolizatı için yaklaşık doz; kolajen / jelatin bölümü (2026-12-06 tam metinde okundu) |\n\n## Sınırlılıklar\n\n- Uzman uzlaşısı; bulgular yazarların taradığı çalışmalara dayanıyor, çoğu basketbola özgü değil.\n- Kontaminasyonun gerçek yaygınlığı bilinmiyor; incelenen ürün örneklemleri rastgele değil.\n- 2018 tarihli; WADA yasaklılar listesi her yıl güncellenir.\n- Tam metin okundu (açık erişim, PMC5867441)."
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
    "id": "mcclung-2018",
    "title": "Iron, Zinc, and Physical Performance",
    "authors": [
      "McClung JP"
    ],
    "year": 2018,
    "type": "narrative-review",
    "doi": "10.1007/s12011-018-1479-7",
    "pmid": "30112658",
    "journal": "Biological Trace Element Research",
    "population": "Demir ve çinko durumu ile fiziksel performans çalışmaları; anlatı derlemesi",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Demir veya çinko durumu kötü olan kişilerde fiziksel performans düşüyor.\n- Durumu yeterli olan kişide önerilen günlük alımın üstüne çıkmanın performansa yararı gösterilmemiş.\n- Çinko eksikliğinin sıklığı, güvenilir bir çinko durumu göstergesi olmadığı için tam bilinmiyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Kaynak \"çinko takviyesi eksiklik yoksa performans için önerilmez\" ifadesinin dayanağıdır.\n\n## Sınırlılıklar\n\n- Sistematik değil; tek yazarlı kısa derleme.\n- Crossref yılı 2018, PubMed baskı yılı 2019 (dosya kimliği 2019).\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "mccubbin-2022",
    "title": "Modelling sodium requirements of athletes across a variety of exercise scenarios – Identifying when to test and target, or season to taste",
    "authors": [
      "McCubbin AJ"
    ],
    "year": 2022,
    "type": "expert-opinion",
    "doi": "10.1080/17461391.2022.2083526",
    "pmid": "35616504",
    "journal": "European Journal of Sport Science",
    "population": "Gerçek katılımcı yok; futbol maçı, elit maraton ve 160 km ultramaraton senaryoları için matematiksel model",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Egzersiz sırasında sodyum yerine koymanın amacı, kan sodyumunu vücut suyu düzeyine göre sabit tutmak olarak ele alınıyor.\n- Sodyum ihtiyacını belirleyen başlıca iki şey: sıvı kaybının ne kadarının yerine konduğu ve terin sodyum yoğunluğu.\n- Futbol maçı ve elit maraton senaryolarında hiçbir gerçekçi durumda hedefli sodyum gerekmedi; sporcu sodyumu damak tadına göre alabilir.\n- Hedefli sodyum ve ter testi ancak çok uzun egzersiz, sıvı kaybının %80'inden fazlasının yerine konması ve yüksek ter sodyumu bir aradaysa gerekli görünüyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| >80 | % | Hedefli sodyumun gerekli olabileceği sıvı yerine koyma oranı (özet) |\n| ≥40 | mmol/L | Hedefli sodyumun gerekli olabileceği ter sodyumu (özet) |\n| 20-80 | mmol/L | Modellenen ter sodyumu aralığı (özet) |\n| 0,5-2,5 | L/sa | Modellenen ter oranı aralığı (özet) |\n\n## Sınırlılıklar\n\n- Matematiksel modelleme; deneysel veya klinik çalışma değil, tek yazarlı.\n- Basketbol modellenmedi; en yakın senaryo futbol maçı.\n- Sonuçlar arayüzde tahmin olarak etiketlenmeli.\n- Crossref yılı 2022 (çevrimiçi yayın); dergi sayısı 2023.\n- Yalnız özet okundu (PubMed özeti)."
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
    "id": "mcglory-2019",
    "title": "Omega‐3 fatty acid supplementation attenuates skeletal muscle disuse atrophy during two weeks of unilateral leg immobilization in healthy young women",
    "authors": [
      "Mcglory C",
      "Gorissen SHM",
      "Kamal M",
      "Bahniwal R",
      "Hector AJ"
    ],
    "year": 2019,
    "type": "rct",
    "doi": "10.1096/fj.201801857RRR",
    "pmid": "30629458",
    "journal": "The FASEB Journal",
    "population": "20 sağlıklı genç kadın (yaş 22 ± 3); immobilizasyondan 4 hafta önce başlayan takviye, 2 hafta tek bacak immobilizasyonu, 2 hafta toparlanma",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Bacak 2 hafta hareketsiz bırakıldığında kas hacmi kaybı omega-3 grubunda kontrol grubuna (ayçiçek yağı) göre daha azdı.\n- Omega-3 grubunda kas hacmi 2 haftalık toparlanmanın sonunda başlangıç düzeyine döndü; kontrol grubunda dönmedi.\n- Kas protein sentezi hızı omega-3 grubunda bütün ölçüm noktalarında daha yüksekti; yazarlar etkiyi buna bağlıyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 14 / 8 | % | 2 haftalık immobilizasyonda kas hacmi kaybı, kontrol / omega-3 (yalnız özetten) |\n| 5 | g/gün n-3 yağ asidi | Denenen doz, immobilizasyondan 4 hafta önce başlayarak (öneri değil) (yalnız özetten) |\n| 20 | kişi | Örneklem (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Tek, küçük çalışma; yalnız genç kadınlar, sporcu değil.\n- Takviye sakatlıktan önce başlıyor; sakatlık sonrası başlanan kullanım sınanmadı.\n- Doz yüksek (5 g/gün); EPA ve DHA dağılımı özette verilmiyor.\n- Yalnız özet okundu (tam metin açık erişimde değil)."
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
    "id": "mckenney-1994",
    "title": "A Comparison of the Efficacy and Toxic Effects of Sustained- vs Immediate-Release Niacin in Hypercholesterolemic Patients",
    "authors": [
      "McKenney JM",
      "Proctor JD",
      "Harris S",
      "Chinchili VM"
    ],
    "year": 1994,
    "type": "rct",
    "doi": "10.1001/jama.1994.03510330050033",
    "pmid": "8309029",
    "journal": "JAMA",
    "population": "Yüksek kolesterollü 46 yetişkin (23 sürekli salımlı, 23 hemen salımlı nikotinik asit); sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Nikotinik asidin yavaş (sürekli) salımlı ve hemen salımlı formları 500 mg'dan 3000 mg/gün'e kademeli artan dozlarla, her basamak 6 hafta, karşılaştırıldı.\n- Yavaş salımlı formu alanların yarısından fazlasında karaciğer toksisitesi gelişti; hemen salımlı formda hiç görülmedi.\n- Hemen salımlı formda çalışmayı bırakmanın başlıca nedeni damar genişlemesine bağlı belirtiler (flushing) ve yorgunluktu; yavaş salımlıda sindirim şikayetleri ve karaciğer enzimlerinde artış.\n- Yazarlar yavaş salımlı formun karaciğer için zararlı olduğu sonucuna varıyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 12 / 23 | kişi | Yavaş salımlı nikotinik asit kolunda karaciğer toksisitesi gelişenler (%52) |\n| 500-3000 | mg/gün | Çalışmada kademeli kullanılan dozlar (ilaç dozları) |\n\n## Sınırlılıklar\n\n- Hasta popülasyonu ve ilaç dozları; takviye dozlarının çok üstünde.\n- Küçük örneklem (n=46); eski çalışma.\n- PubMed kaydında DOI yok; DOI Crossref'te başlıkla eşlendi.\n- Yalnız özet okundu."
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
    "id": "mendes-2018",
    "title": "Efficacy of proteolytic enzyme bromelain on health outcomes after third molar surgery. Systematic review and meta-analysis of randomized clinical trials",
    "authors": [
      "Mendes M",
      "do Nascimento-Junior E",
      "Reinheimer D",
      "Martins-Filho P"
    ],
    "year": 2018,
    "type": "meta-analysis",
    "doi": "10.4317/medoral.22731",
    "pmid": "30573710",
    "journal": "Medicina Oral Patología Oral y Cirugia Bucal",
    "population": "Gömülü yirmi yaş dişi çekilen sağlıklı genç yetişkinler; 6 RCT; sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Diş cerrahisinden sonra bromelain, ilk 24 saatte ve 7. günde ağrıyı plasebo ya da tedavisizliğe göre küçük-orta düzeyde azalttı.\n- İlk hafta yaşam kalitesinin bazı alanlarında (görünüm, sosyal yalnızlık, uyku) iyileşme var.\n- Yüz şişliğinde ve ağız açıklığı kısıtlılığında etki bulunmadı.\n- Yazarlar doğrudan karşılaştırmalı, daha kaliteli çalışmalar istiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| -0,49 (%95 GA -0,82 ile -0,17) | SMD | İlk 24 saatte ağrı, bromelain lehine |\n| -0,52 (%95 GA -0,79 ile -0,24) | SMD | 7. günde ağrı, bromelain lehine |\n\n## Sınırlılıklar\n\n- Cerrahi model; spor yaralanmasına aktarılabilirliği bilinmiyor.\n- Çalışmalar arasında doz ve kullanım süresi farklı.\n- Yazarlar çıkar çatışması bildirmiyor (tam metin).\n- Tam metin okundu (PMC6344017)."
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
    "id": "miller-2021",
    "title": "An Evidence-Based Review of the Pathophysiology, Treatment, and Prevention of Exercise-Associated Muscle Cramps",
    "authors": [
      "Miller KC",
      "McDermott BP",
      "Yeargin SW",
      "Fiol A",
      "Schwellnus MP"
    ],
    "year": 2021,
    "type": "narrative-review",
    "doi": "10.4085/1062-6050-0696.20",
    "pmid": "34185846",
    "journal": "Journal of Athletic Training",
    "population": "Sporcular ve fiziksel olarak aktif bireyler (literatürün eleştirel derlemesi; sistematik derleme değil)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Egzersizle ilişkili kas krampları tek bir nedene (yalnız sıvı veya tuz kaybı) değil, kişiye özgü birçok etkenin bir araya gelmesine bağlanıyor.\n- Akut krampta ilk tedavi, belirtiler geçene kadar hafif statik germe.\n- Korunmada ayrıntılı öykü alınıp kişinin kendi risk etkenleri hedeflenmeli; \"daha çok su iç\" gibi genel tavsiyeler daha az etkili görülüyor.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Özette sodyum veya sıvı dozu yok; kaynak yalnız \"kramp yalnız sodyum eksikliği değildir, kişiye özgü yaklaşım gerekir\" ifadesine dayanak olur.\n\n## Sınırlılıklar\n\n- Sistematik derleme değil; eleştirel derleme.\n- Sayısal öneriler tam metinde olabilir, ancak tam metin okunamadı.\n- Crossref yılı 2021 (çevrimiçi yayın); dergi sayısı 2022.\n- Yalnız özet okundu (PubMed özeti; PMC8775277'de ücretsiz, açık erişim lisansı yok)."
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
    "id": "minto-2017",
    "title": "Definition of a tolerable upper intake level of niacin: a systematic review and meta-analysis of the dose-dependent effects of nicotinamide and nicotinic acid supplementation",
    "authors": [
      "Minto C",
      "Vecchio MG",
      "Lamprecht M",
      "Gregori D"
    ],
    "year": 2017,
    "type": "meta-analysis",
    "doi": "10.1093/nutrit/nux011",
    "pmid": "28541582",
    "journal": "Nutrition Reviews",
    "population": "47 çalışma, 11.741 kişi; çoğu dislipidemi veya kalp-damar hastası, bir kısmı sağlıklı yetişkin",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Nikotinik asit ve nikotinamid takviyesinde yan etkilerin hangi dozlarda başladığını doz-yanıt modeliyle inceliyor.\n- Kolesterol hastalarında nikotinik asidin yan etkileri, diğer tedavilerde kullanılanlardan daha yüksek dozlarda ortaya çıkıyor.\n- Yalnız nikotinik asit alan sağlıklı kişilerde ciddi yan etkiler 1000 mg/gün'ün altındaki dozlarda da görüldü.\n- Yazarlar ABD ve AB üst sınırlarının çok ihtiyatlı olabileceğini, sağlıklı ve hasta kişiler için ayrı sınır düşünülebileceğini öne sürüyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 47 | çalışma | Derlemeye alınan çalışma sayısı (11.741 kişi) |\n| 1000 | mg/gün | Sağlıklı kişilerde ciddi yan etkilerin görüldüğü dozların üst ucu (bu dozun altında da görüldü) |\n| 35 / 10 | mg/gün | Makalenin aktardığı nikotinik asit üst sınırları: ABD / AB |\n\n## Sınırlılıklar\n\n- Çalışmaların çoğu hasta popülasyonunda ve ilaç dozlarında; sağlıklı sporcuya aktarımı sınırlı.\n- Yazarlardan biri özel bir araştırma şirketinde (ZETA Research); finansman ayrıntısı özetten görülmüyor.\n- Resmi üst sınırı değiştirmez; yalnız bağlam verir.\n- Yalnız özet okundu."
  },
  {
    "id": "miyamoto-2025",
    "title": "Collagen Peptide Supplementation Enhances Muscle–Tendon Stiffness and Explosive Strength: A 16-wk Randomized Controlled Trial",
    "authors": [
      "Miyamoto N",
      "Ishihara K",
      "Oshima T",
      "Kawai M",
      "Oritani Y"
    ],
    "year": 2025,
    "type": "rct",
    "doi": "10.1249/MSS.0000000000003814",
    "pmid": "40623147",
    "journal": "Medicine & Science in Sports & Exercise",
    "population": "Sağlıklı sedanter genç erkekler, n=50 (kolajen 25, plasebo 25); 16 hafta, antrenman yok",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Antrenman yapmayan genç erkeklerde 16 hafta her gün kolajen peptidi içeceği, baldır kasının ve Aşil tendonunun sertliğini artırdı; plasebo grubunda değişiklik olmadı.\n- Hızlı kuvvet üretimi (kuvvet gelişim hızı) yalnız kolajen grubunda arttı; maksimal kuvvet ve kas / tendon kalınlığı iki grupta da değişmedi.\n- Yazarlar, kas sertliğindeki artışın hızlı kuvvet üretimine katkı yaptığını düşünüyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 10 | g/gün | Kolajen peptidi dozu (yalnız özetten) |\n| 16 | hafta | Takviye süresi (yalnız özetten) |\n| 0,38 | Cohen d | Aşil tendonu sertliğindeki grup içi artışın etki büyüklüğü (yalnız özetten) |\n| 0,53 | Cohen d | Normalize kuvvet gelişim hızındaki grup içi artışın etki büyüklüğü (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Katılımcılar sedanter ve antrenman yapmadı; sporcuya genellenmesi belirsiz.\n- Özetteki anlamlılıklar grup içi değişim; gruplar arası etkileşim özette verilmemiş.\n- Yazarların bir kısmı kolajen üreten bir firmanın (Morinaga) Ar-Ge biriminden.\n- Yalnız özet okundu (tam metin kapalı)."
  },
  {
    "id": "mohammadi-2026",
    "title": "Effects of alpha-lipoic acid supplementation on cardiometabolic risk factors: A systematic review and dose-response meta-analysis",
    "authors": [
      "Mohammadi S",
      "Ashtary-Larky D",
      "Alaghemand N",
      "Alavi I",
      "Erfanian-Salim M"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.1016/j.numecd.2025.104370",
    "pmid": "41077538",
    "journal": "Nutrition, Metabolism and Cardiovascular Diseases",
    "population": "Yetişkinler, çoğu metabolik risk taşıyan veya hastalığı olan; 63 RCT; sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- ALA takviyesi insülin direncini (HOMA-IR), açlık kan şekerini, HbA1c'yi ve açlık insülinini küçük ölçüde düşürdü.\n- Vücut ağırlığı, beden kitle indeksi, bel çevresi ve yağ kütlesinde de küçük azalma var.\n- LDL, HDL kolesterol ve kan basıncında anlamlı etki yok.\n- Kan şekerini düşüren bu etki, şeker düşürücü ilaç kullananlarda ilaçla birlikte düşünülmesi gereken bir noktadır (bizim çıkarımımız; kaynak etkileşim incelemiyor).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| -0,74 (%95 GA -1,17 ile -0,31) | HOMA-IR birimi | İnsülin direncindeki ortalama fark |\n| -5,28 | mg/dL | Açlık kan şekerindeki ortalama fark |\n| 63 | RCT | Dahil edilen çalışma sayısı |\n\n## Sınırlılıklar\n\n- Popülasyon ağırlıklı olarak metabolik hastalık veya risk taşıyan yetişkinler; sağlıklı genç sporcuya aktarılamaz.\n- Fazla kilolu yetişkinlerdeki daha sıkı bir meta-analiz (Luo ve ark. 2025, BMJ Open) HOMA-IR ve açlık şekerinde anlamlı etki bulmadı.\n- Heterojenlik ve dozlar özette verilmiyor.\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "montain-2007",
    "title": "Sweat Mineral-Element Responses during 7 h of Exercise-Heat Stress",
    "authors": [
      "Montain SJ",
      "Cheuvront SN",
      "Lukaski HC"
    ],
    "year": 2007,
    "type": "cohort",
    "doi": "10.1123/ijsnem.17.6.574",
    "pmid": "18156662",
    "journal": "International Journal of Sport Nutrition and Exercise Metabolism",
    "population": "Sıcağa alışık 7 kişi (6 erkek, 1 kadın); 5 × 60 dakika koşu bandı, iki farklı sıcaklıkta",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Yedi saate yayılan sıcakta egzersiz boyunca terdeki mineraller tekrar tekrar ölçüldü.\n- Terdeki sodyum, potasyum, kalsiyum, magnezyum ve bakır saatler boyunca başlangıçtaki düzeyde kaldı.\n- Terdeki çinko ilk saatten sonra belirgin azaldı; vücut çinkoyu korur gibi davranıyor.\n- Ter hızı eser element konsantrasyonunu etkilemedi; ilk ölçüme dayanarak yapılan çinko kaybı hesapları kaybı abartır.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 1265 | ng/mL | Terde ortalama magnezyum (27 °C; yaklaşık 1,3 mg/L), 7 saat boyunca sabit (yalnız özetten) |\n| 42-45 | % | İlk saatten sonra terdeki çinkonun azalması (yalnız özetten) |\n| 7 | kişi | Katılımcı sayısı |\n\n## Sınırlılıklar\n\n- Çok küçük örneklem; ter sırttan alınan tek bölgeden toplandı.\n- Koşu bandında sabit tempo; takım sporu yükü değil.\n- Yalnız özet okundu (tam metin kapalı)."
  },
  {
    "id": "moraes-2026",
    "title": "Vitamin D and the Risk of Stress Fractures in Athletes and Military Personnel: A Systematic Review and Meta-analysis",
    "authors": [
      "Moraes BF",
      "Leitão CVFS",
      "Rodrigues VMS",
      "Dressler HB",
      "Paixão JC"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.1177/03635465261441254",
    "pmid": "42226402",
    "journal": "The American Journal of Sports Medicine",
    "population": "Asker ve sporcular; stres kırığı olan ve olmayan grupları kıyaslayan 15 gözlemsel çalışma, n=4183",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Stres kırığı geçirenlerde kandaki 25(OH)D düzeyi, geçirmeyenlerden ortalama biraz daha düşük.\n- Bu fark askerlerde ve erkeklerde anlamlı; sporcu ve kadın alt gruplarında anlamlı fark bulunamadı.\n- Çalışmalar arasındaki farkın yarısından fazlasını kontrol grubunun başlangıç D durumu açıklıyor.\n- Çalışma bir ilişki gösteriyor; takviyenin kırığı önlediğini test etmiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 15 / 4183 | çalışma / kişi | Dahil edilen gözlemsel çalışma ve katılımcı |\n| -5,82 (-10,35 ile -1,29) | nmol/L | Stres kırığı olanlarda ortalama 25(OH)D farkı (tüm örnek) |\n| -7,33 | nmol/L | Askerlerde fark |\n| -9,14 | nmol/L | Erkeklerde fark |\n| 53,8 | % | Başlangıç D durumunun açıkladığı heterojenlik (meta-regresyon) |\n\n## Sınırlılıklar\n\n- Gözlemsel çalışmalar (kanıt düzeyi 3); D düzeyi çoğu zaman kırıktan sonra ölçüldü.\n- Sporcu alt grubunda çalışma ve katılımcı az; \"ilişki yok\" sonucu güç yetersizliğinden de kaynaklanabilir.\n- Basketbola özgü veri ayrı verilmemiş.\n- Yalnız özet okundu (PubMed özeti)."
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
    "id": "mott-2019",
    "title": "Effect of vitamin K on bone mineral density and fractures in adults: an updated systematic review and meta-analysis of randomised controlled trials",
    "authors": [
      "Mott A",
      "Bradley T",
      "Wright K",
      "Cockayne ES",
      "Shearer MJ"
    ],
    "year": 2019,
    "type": "meta-analysis",
    "doi": "10.1007/s00198-019-04949-0",
    "pmid": "31076817",
    "journal": "Osteoporosis International",
    "population": "Ağız yoluyla K vitamini (K1 veya K2) veren 36 RCT; ağırlıkla menopoz sonrası veya osteoporozlu yetişkinler; sporcu yok",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Menopoz sonrası veya osteoporozlu kişilerde K vitamini klinik kırıkları azaltıyor gibi görünüyor, ama yalnız yanlılık riski düşük çalışmalara bakılınca etki sınırda anlamsız.\n- Omur kırığında fark yok.\n- Bel omurgası kemik yoğunluğunda görülen küçük artış, yanlılık riski yüksek çalışmalar çıkarılınca anlamlılığını kaybediyor.\n- Diğer gruplar (erkekler, gençler) için sonuç çıkaracak kadar çalışma yok.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 36 | RCT | Dahil edilen çalışma |\n| 0,72 (0,55 ile 0,95) | OR | Herhangi bir klinik kırık, K vitamini vs kontrol |\n| 0,76 (0,58 ile 1,01) | OR | Aynı sonuç, yalnız düşük yanlılık riskli çalışmalar |\n| 0,96 (0,83 ile 1,11) | OR | Omur kırığı |\n| 1,63 | % | Bel omurgası kemik yoğunluğu, 2. yıl farkı (yanlılık riski yüksek çalışmalar çıkınca anlamsız) |\n\n## Sınırlılıklar\n\n- Sporcu, genç yetişkin veya erkek popülasyonu yok denecek kadar az; basketbolcuya aktarılamaz.\n- K1, MK-4 (ilaç dozu dahil) ve MK-7 birlikte değerlendirildi; MK-7 takviyesine özgü sonuç özette yok.\n- 2020'de bir düzeltme yayımlandı (10.1007/s00198-020-05586-8); içeriği bu oturumda okunmadı.\n- Yalnız özet okundu (PubMed özeti)."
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
    "id": "muhamad-2023",
    "title": "The Role of Vitamin B6 in Peripheral Neuropathy: A Systematic Review",
    "authors": [
      "Muhamad R",
      "Akrivaki A",
      "Papagiannopoulou G",
      "Zavridis P",
      "Zis P"
    ],
    "year": 2023,
    "type": "systematic-review",
    "doi": "10.3390/nu15132823",
    "pmid": "37447150",
    "journal": "Nutrients",
    "population": "20 makale (vaka raporları ve klinik çalışmalar); periferik nöropatili hastalar, sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kanda yüksek B6, genellikle takviye kullanımından sonra, ağırlıkla duyu sinirlerini etkileyen aksonal tipte bir nöropatiye yol açabiliyor.\n- Piridoksin bırakılınca hastalar belirtilerinde düzelme bildiriyor.\n- Düşük B6 düzeyinin nöropatiye doğrudan yol açtığına dair sağlam kanıt yok.\n- İzin verilen günlük dozlardaki B6, zaten nöropatisi olan hastalarda zararlı bulunmamış.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 20 | makale | Derlemeye alınan makale sayısı |\n\n## Sınırlılıklar\n\n- Yalnız PubMed taranmış; çalışmaların çoğu vaka raporu, nicel sentez yok.\n- Sporcuya özgü değil.\n- Tam metin okundu (PMC10343656)."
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
    "id": "myung-2023",
    "title": "Effects of intermittent or single high-dose vitamin D supplementation on risk of falls and fractures: a systematic review and meta-analysis",
    "authors": [
      "Myung SK",
      "Cho H"
    ],
    "year": 2023,
    "type": "meta-analysis",
    "doi": "10.1007/s00198-023-06761-3",
    "pmid": "37120684",
    "journal": "Osteoporosis International",
    "population": "Aralıklı veya tek seferlik yüksek doz D vitamini veren 15 RCT; katılımcılar çoğunlukla yaşlı yetişkinler",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Aralıklı (ör. aylık, yıllık) veya tek seferlik yüksek doz D vitamini düşme ve kırık riskini azaltmadı.\n- Kırıkta yarar yalnız küçük çalışmalarda görüldü; 1000 ve üstü katılımcılı çalışmalarda kayboluyor.\n- D3 ile yapılan çalışmalarda düşme riskinde istatistiksel sınırda bir artış var.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 15 | RCT | Dahil edilen çalışma |\n| 1,03 (0,98 ile 1,09) | RR | Düşme (11 çalışma) |\n| 0,99 (0,87 ile 1,14) | RR | Kırık (11 çalışma) |\n| 1,06 (0,99 ile 1,15) | RR | D3 ile düşme (7 çalışma, p = 0,051) |\n\n## Sınırlılıklar\n\n- Çalışmalar çoğunlukla yaşlılarda; genç sporcuda düşme ve kırık riski farklı.\n- Doz şemaları (aylık, yıllık, tek doz) ve miktarlar çok farklı; heterojenlik orta.\n- Yalnız özet okundu (PubMed özeti)."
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
    "id": "nault-2024",
    "title": "Zinc for prevention and treatment of the common cold",
    "authors": [
      "Nault D",
      "Machingo TA",
      "Shipper AG",
      "Antiporta DA",
      "Hamel C"
    ],
    "year": 2024,
    "type": "meta-analysis",
    "doi": "10.1002/14651858.CD014914.pub2",
    "pmid": "38719213",
    "journal": "Cochrane Database of Systematic Reviews",
    "population": "34 RCT (15 önleme, 19 tedavi), 8526 katılımcı; 22 çalışma yetişkinlerde, 12 çalışma çocuklarda; sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Cochrane derlemesi çinkonun soğuk algınlığını önleme ve tedavi etkisini plaseboyla karşılaştırdı.\n- Önlemede çinkonun soğuk algınlığına yakalanma riskini azalttığı gösterilemedi (düşük kesinlik).\n- Tedavide hastalık süresi kısalabilir, ama çalışmalar arasında çok büyük tutarsızlık var (düşük kesinlik).\n- Tedavi amaçlı kullanımda bulantı ve ağızda kötü tat gibi ciddi olmayan yan etkiler arttı (orta kesinlik).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0,93 (0,85-1,01) | RR | Önleme: soğuk algınlığı riski (düşük kesinlik; yalnız özetten) |\n| -2,37 (-4,21 ile -0,53) | gün | Tedavi: hastalık süresinde ortalama fark; I² yüzde 97, düşük kesinlik (yalnız özetten) |\n| 1,34 (1,15-1,55) | RR | Tedavi: ciddi olmayan yan etki riski (orta kesinlik; yalnız özetten) |\n| 34 | RCT | Dahil edilen çalışma sayısı |\n\n## Sınırlılıklar\n\n- Çinko formu, yolu (pastil, şurup, burun spreyi) ve dozu çok farklı; sonuçlar bu çeşitlilikten etkileniyor.\n- Çocuk ve yetişkin çalışmaları birlikte.\n- Hemilä ve arkadaşları derlemenin yöntemini ayrı bir yazıda eleştirdi (bu yazı kütüphaneye eklenmedi).\n- Yalnız özet okundu (PMC11078591 tam metni Europe PMC üzerinden alınamadı)."
  },
  {
    "id": "neubronner-2010",
    "title": "Enhanced increase of omega-3 index in response to long-term n-3 fatty acid supplementation from triacylglycerides versus ethyl esters",
    "authors": [
      "Neubronner J",
      "Schuchardt JP",
      "Kressel G",
      "Merkel M",
      "von Schacky C"
    ],
    "year": 2010,
    "type": "rct",
    "doi": "10.1038/ejcn.2010.239",
    "pmid": "21063431",
    "journal": "European Journal of Clinical Nutrition",
    "population": "150 gönüllü yetişkin, 6 ay; aynı EPA + DHA dozu trigliserit ya da etil ester formunda, ya da plasebo (mısır yağı)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Aynı miktarda EPA + DHA, trigliserit (balıktaki doğal yapıya yakın) ya da etil ester (konsantre takviyelerde sık kullanılan) formunda verildi.\n- İki form da omega-3 indeksini (kırmızı kan hücresindeki EPA + DHA oranı) 3. ve 6. ayda anlamlı olarak artırdı.\n- Trigliserit formunda artış daha hızlı ve daha büyüktü.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 1,01 + 0,67 | g/gün EPA + DHA | Her iki formda verilen doz (öneri değil) (yalnız özetten) |\n| 186 / 161 | % | 3. ayda omega-3 indeksindeki artış, trigliserit / etil ester (yalnız özetten) |\n| 197 / 171 | % | 6. ayda omega-3 indeksindeki artış, trigliserit / etil ester (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Tek RCT; sporcu değil. Form farkının performans ya da toparlanmaya yansıyıp yansımadığı ölçülmedi.\n- Yazarlardan biri (von Schacky) omega-3 indeksi kavramını ilk tanımlayanlardan (Harris ve von Schacky 2004); çıkar çatışması tam metinde kontrol edilemedi.\n- Crossref yayın yılı 2010 (çevrimiçi), basılı sayı 2011.\n- Yalnız özet okundu (açık erişim kopyası bot doğrulaması arkasında, açılmadı)."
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
    "id": "nielsen-2004",
    "title": "A moderately high intake compared to a low intake of zinc depresses magnesium balance and alters indices of bone turnover in postmenopausal women",
    "authors": [
      "Nielsen FH",
      "Milne DB"
    ],
    "year": 2004,
    "type": "cohort",
    "doi": "10.1038/sj.ejcn.1601867",
    "pmid": "15116072",
    "journal": "European Journal of Clinical Nutrition",
    "population": "Menopoz sonrası 25 kadın (21'i protokolü tam tamamladı), metabolik ünitede; 90 gün yüksek çinko; sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kontrollü diyetle beslenen kadınlarda düşük ve orta-yüksek çinko alımı dönemleri karşılaştırıldı.\n- Orta-yüksek çinko alımı dışkı ve idrarla magnezyum kaybını artırdı ve magnezyum dengesini düşürdü.\n- Bu dozda bakır metabolizmasında kemik açısından olumsuz bir değişiklik görülmedi.\n- Yazarlar, magnezyum alımı düşük kişilerde yüksek çinkonun sorun olabileceğini not ediyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 53 | mg/gün | Orta-yüksek çinko alımı (yalnız özetten) |\n| 90 | gün | Yüksek çinko dönemi (yalnız özetten) |\n| 25 | kişi | Katılımcı sayısı |\n\n## Sınırlılıklar\n\n- Menopoz sonrası kadınlar; genç erkek sporcuya genellenmesi sınırlı.\n- Dönemler sıralı; çinko karşılaştırması randomize değil (randomizasyon bakır grupları için).\n- Yalnız özet okundu (tam metin kapalı)."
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
    "id": "owens-2018",
    "title": "Vitamin D and the Athlete: Current Perspectives and New Challenges",
    "authors": [
      "Owens DJ",
      "Allison R",
      "Close GL"
    ],
    "year": 2018,
    "type": "narrative-review",
    "doi": "10.1007/s40279-017-0841-9",
    "pmid": "29368183",
    "journal": "Sports Medicine",
    "population": "Sporcular (derleme; kendi çalışmaları ve başka sporcu çalışmaları)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kan düzeyini yeterli kabul edilen sınırın çok üstüne çıkaran yüksek dozların sporcuda ek bir performans yararı gösterilmedi.\n- Sporcularda 25(OH)D ile kemik sağlığı arasında tutarlı bir ilişki bulunmuyor; egzersizin kemiğe etkisi bunu örtüyor olabilir.\n- Çok yüksek kan düzeyleri toksik olabilir; yüksek doz takviyenin vitamin D metabolizmasını ters yönde etkileyebildiğine dair veri var.\n- Siyah sporcularda toplam 25(OH)D düşük görünse de serbest (kullanılabilir) D benzer olabilir; patoloji yoksa rutin tarama yanlış takviyeye yol açabilir.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 75 | nmol/L | Yeterlilik sınırı; bunun çok üstüne çıkarmanın ergojenik etkisi yok (tam metin) |\n| 180 | nmol/L | US IOM'a göre bu düzeyin üstü toksik olabilir (tam metin) |\n\n## Sınırlılıklar\n\n- Anlatı derlemesi (uzman görüşü); sistematik arama yok.\n- Gatorade Sports Science Institute destekli ek sayıda yayımlandı.\n- Hedef düzey önerisi sporcuya özgü bir konsensüs değil; yazarlar yeni eşikler gerektiğini söylüyor.\n- Tam metin okundu (PMC5790847)."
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
    "id": "pardo-2021",
    "title": "Bioavailability of magnesium food supplements: A systematic review",
    "authors": [
      "Pardo MR",
      "Garicano Vilar E",
      "San Mauro Martín I",
      "Camina Martín MA"
    ],
    "year": 2021,
    "type": "systematic-review",
    "doi": "10.1016/j.nut.2021.111294",
    "pmid": "34111673",
    "journal": "Nutrition",
    "population": "Farklı magnezyum formlarını karşılaştıran insan çalışmaları; 433 kayıttan 14 çalışma; sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Magnezyum takviyesi formlarının biyoyararlanımını karşılaştıran tek sistematik derleme.\n- İnorganik formlar (ör. oksit) organik formlardan (ör. sitrat) daha az biyoyararlı görünüyor.\n- Emilen magnezyum oranı alınan doza bağlı.\n- Önceden eksikliği olmayan sağlıklı kişilerde her form fizyolojik düzeyi koruyabiliyor; yaşlılar, hastalar veya düzeyi düşük olanlar için bu kesin değil.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Özette form bazında sayı verilmiyor; kaynak yalnız \"organik formlar genelde daha biyoyararlı\" ve \"eksikliği olmayanda form farkı sınırlı\" ifadelerinin dayanağı.\n\n## Sınırlılıklar\n\n- Hangi formların (glisinat, treonat, malat vb.) dahil edildiği özetten bilinmiyor; bu formlar için ayrı karşılaştırma iddia edilemez.\n- Çalışmalar küçük ve yöntemleri (idrar, serum) farklı.\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "pashayee-khamene-2024",
    "title": "Creatine supplementation protocols with or without training interventions on body composition: a GRADE-assessed systematic review and dose-response meta-analysis",
    "authors": [
      "Pashayee-Khamene F",
      "Heidari Z",
      "Asbaghi O",
      "Ashtary-Larky D",
      "Goudarzi K"
    ],
    "year": 2024,
    "type": "meta-analysis",
    "doi": "10.1080/15502783.2024.2380058",
    "pmid": "39042054",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "143 RCT (154 etki büyüklüğü); aktif, antrenmanlı ve sedanter, kadın ve erkek, genç ve yaşlı katılımcılar karışık",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kreatin vücut ağırlığını plaseboya göre ortalama 1 kg'ın biraz altında artırıyor; bu artış yaş, cinsiyet ve aktivite düzeyinden bağımsız.\n- Yağsız kütle tahmini de benzer miktarda artıyor; ama bu artış yalnız direnç antrenmanıyla (ya da direnç ve aerobik antrenman birlikte) yapılan çalışmalarda belirgin.\n- Vücut yağ yüzdesi hafifçe düşüyor.\n- Sürdürme dozu içeren protokollerde etkiler daha büyük.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 143 | RCT | Analize giren çalışma sayısı |\n| 0,86 | kg | Vücut ağırlığı artışı, plaseboya göre (%95 GA 0,76-0,96; I² %0) |\n| 0,82 | kg | Yağsız kütle tahmini artışı (%95 GA 0,57-1,06) |\n| -0,28 | puan (%) | Vücut yağ yüzdesi değişimi |\n\n## Sınırlılıklar\n\n- Yağsız kütle DXA, biyoimpedans gibi yöntemlerle tahmin ediliyor; artan vücut suyu da bu tahmine giriyor.\n- Popülasyon çok karışık; elit sporcuya özgü alt analiz yok.\n- Yazarlardan bazıları (Ashtary-Larky, Forbes, Candow) kreatin sektörüyle bağlantılı.\n- Tam metin okundu (PMC11268231)."
  },
  {
    "id": "paulsen-2014",
    "title": "Vitamin C and E supplementation hampers cellular adaptation to endurance training in humans: a double-blind, randomised, controlled trial",
    "authors": [
      "Paulsen G",
      "Cumming KT",
      "Holden G",
      "Hallén J",
      "Rønnestad BR",
      "Sveen O"
    ],
    "year": 2014,
    "type": "rct",
    "doi": "10.1113/jphysiol.2013.267419",
    "pmid": "24492839",
    "journal": "The Journal of Physiology",
    "population": "Genç kadın ve erkekler; 54 kişi, 11 haftalık dayanıklılık antrenmanı (çoğunlukla koşu); elit sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Günlük C ve E vitamini, antrenmanla gelen VO2max ve koşu performansı artışını plaseboya göre değiştirmemiş.\n- Buna karşın kastaki mitokondri oluşumu belirteçleri (COX4, PGC-1α) yalnız plasebo grubunda artmış, vitamin grubunda artmamış.\n- Yazarlar bu hücresel körleşme nedeniyle dayanıklılık antrenmanı sırasında antioksidan takviyesinde temkin öneriyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 1.000 + 235 | mg/gün C vitamini + mg/gün E vitamini | Hücresel adaptasyonu körelten günlük doz, 11 hafta |\n| 8 ± 5 | % | VO2max artışı; vitamin ve plasebo gruplarında aynı |\n\n## Sınırlılıklar\n\n- Körleşme hücresel belirteçlerde görüldü; ölçülen performans testlerine yansımadı.\n- Dayanıklılık antrenmanı; basketbol veya kuvvet antrenmanına doğrudan genellenemez.\n- PMC kaydı (PMC4001759) var, ama tam metin indirilemedi.\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "peeling-2023",
    "title": "Considerations for the Consumption of Vitamin and Mineral Supplements in Athlete Populations",
    "authors": [
      "Peeling P",
      "Sim M",
      "McKay AKA"
    ],
    "year": 2023,
    "type": "narrative-review",
    "doi": "10.1007/s40279-023-01875-4",
    "pmid": "37358750",
    "journal": "Sports Medicine",
    "population": "Sporcular (elit dahil); derleme",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sporcuda vitamin ve minerallerde öncelik besindir; enerji alımı yetersiz olan sporcu, B vitaminleri gibi kullanılan besin öğelerini yerine koyamayabilir.\n- B12 ve folat, demirle birlikte kan yapımı için önemlidir.\n- Takviye gerekiyorsa ürün batch test edilmiş olmalı; doz, zamanlama ve etkileşimler değerlendirilmeli.\n- İğne veya serum (damar yolu) ile vitamin vermek ağır ve süren eksikliklere bırakılır; spor hekimiyle düşünülmeli, uygulama yolu anti-doping kuralları açısından değerlendirilmelidir.\n\n## Uygulamada kullanılan sayılar\n\nDoğrudan sayı alınmadı. Kaynak \"önce besin; damar yolu ile vitamin yalnız ağır eksiklikte\" ifadesinin dayanağıdır.\n\n## Sınırlılıklar\n\n- Anlatı derlemesi; sistematik değil.\n- Makale bir sektör bilim enstitüsünün (GSSI) uzman paneline sunulan konuşmaya dayanıyor; toplantı katılımı ve yazım ücreti bu kurumca karşılanmış.\n- Tam metin okundu (PMC10721676)."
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
    "id": "philips-2023",
    "title": "Ashwagandha-induced liver injury—A case series from India and literature review",
    "authors": [
      "Philips CA",
      "Valsan A",
      "Theruvath AH",
      "Ravindran R",
      "Oommen TT"
    ],
    "year": 2023,
    "type": "cross-sectional",
    "doi": "10.1097/HC9.0000000000000270",
    "pmid": "37756041",
    "journal": "Hepatology Communications",
    "population": "Hindistan'da birden çok merkezde, tek bileşenli ashwagandha ürünüyle ilişkilendirilen karaciğer hasarı olguları; 8 hasta (23 olgudan seçilmiş)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Başka bitki ya da ilaç içermeyen, saf ashwagandha ürünleriyle karaciğer hasarı gelişmiş; ürün analizinde katkı veya kirlilik bulunmamış.\n- Tablo çoğunlukla sarılık ve kaşıntıyla giden, safra akışının bozulduğu (kolestatik) bir hepatit.\n- Önceden kronik karaciğer hastalığı olan hastalarda ağır seyretmiş; bu grupta kronik hastalık üzerine akut karaciğer yetmezliğiyle gelen 3 hasta ölmüş.\n- Karaciğeri önceden sağlıklı olanlarda hasar uzun sürmüş ama kendiliğinden düzelmiş.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 8 | hasta | Tek bileşenli ürünle ilişkili olgu sayısı (tam metin) |\n| 5 / 3 | hasta | Önceden kronik karaciğer hastalığı olan / ölen (ölenlerin hepsi bu gruptan) (tam metin) |\n| 41 (14-540) | gün | Kullanıma başlamadan belirtilere kadar ortanca süre (en kısa-en uzun) (tam metin) |\n\n## Sınırlılıklar\n\n- Retrospektif vaka serisi; sıklık veya risk hesaplanamaz.\n- Dozlar ürüne göre çok farklı (toz halinde günde 10-15 g'dan ekstre olarak 500 mg'a); çoğu etiket bilgisi.\n- Nedensellik RUCAM ile 6 hastada \"olası\", 2 hastada \"mümkün\".\n- Yazarlar çıkar çatışması beyan etmemiş.\n- Tam metin okundu (PMC10531359)."
  },
  {
    "id": "pitman-2019",
    "title": "Revisiting Oral Fluoroquinolone and Multivalent Cation Drug-Drug Interactions: Are They Still Relevant?",
    "authors": [
      "Pitman SK",
      "Hoang UTP",
      "Wi CH",
      "Alsheikh M",
      "Hiner DA"
    ],
    "year": 2019,
    "type": "narrative-review",
    "doi": "10.3390/antibiotics8030108",
    "pmid": "31370320",
    "journal": "Antibiotics",
    "population": "Ağızdan alınan kinolon antibiyotikleri ile çok değerlikli katyon (Mg, Ca, Al, Fe, Zn) etkileşimi çalışmalarının derlemesi",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Magnezyum, kalsiyum, alüminyum, demir ve çinko gibi iki ve üç değerlikli mineraller, kinolon antibiyotiklerle bağırsakta birleşerek antibiyotiğin emilimini azaltıyor.\n- Etki en büyük alüminyum ve magnezyumlu antasitlerle; çinkolu multivitaminlerle de belirgin.\n- Mineral ve antibiyotik arasına yeterli zaman bırakmak etkileşimi gideriyor; zamanlama ilaca göre değişiyor.\n- Emilim azalınca tedavi başarısızlığı ve direnç gelişimi riski artıyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 85 | % | Siprofloksasin + alüminyum-magnezyumlu antasit: AUC ortalama azalması (tam metin, Tablo 1) |\n| 22 | % | Levofloksasin + magnezyum oksit: AUC ortalama azalması (tam metin, Tablo 1) |\n| 23 | % | Siprofloksasin + çinko ve bakır içeren multivitamin: AUC ortalama azalması (tam metin, Tablo 1) |\n| 6 | saat | Antasit siprofloksasinden 6 saat sonra alındığında biyoyararlanım değişmedi (tam metin) |\n\n## Sınırlılıklar\n\n- Derleme; sporculara özgü değil.\n- Tetrasiklinleri kapsamıyor.\n- Fon ve çıkar çatışması yok.\n- Tam metin okundu (PMC6784105)."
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
    "id": "prasad-1996",
    "title": "Zinc status and serum testosterone levels of healthy adults",
    "authors": [
      "Prasad AS",
      "Mantzoros CS",
      "Beck FWJ",
      "Hess JW",
      "Brewer GJ"
    ],
    "year": 1996,
    "type": "cross-sectional",
    "doi": "10.1016/s0899-9007(96)80058-x",
    "pmid": "8875519",
    "journal": "Nutrition",
    "population": "40 sağlıklı erkek (20-80 yaş, kesitsel); 4 genç erkekte deneysel çinko kısıtlaması; hafif çinko eksikliği olan 9 yaşlı erkekte çinko takviyesi",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Hücre içi çinko ile kandaki testosteron arasında olumlu bir ilişki bulundu.\n- Genç erkeklerde 20 hafta çinkodan fakir beslenme testosteronu belirgin düşürdü.\n- Hafif çinko eksikliği olan yaşlı erkeklerde 6 ay çinko takviyesi testosteronu yükseltti.\n- Bulgu, testosteron etkisinin eksiklikte ortaya çıktığını gösteriyor; çinkosu yeterli kişilerde artış gösterilmedi.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 20 | hafta | Gençlerde çinko kısıtlaması süresi (yalnız özetten) |\n| 4 / 9 | kişi | Kısıtlama yapılan genç erkek / takviye alan eksik yaşlı erkek sayısı (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Deneysel kollar çok küçük ve kontrolsüz.\n- Eski çalışma; sporcu yok.\n- Yalnız özet okundu (tam metin kapalı)."
  },
  {
    "id": "prokopidis-2022",
    "title": "Effects of creatine supplementation on memory in healthy individuals: a systematic review and meta-analysis of randomized controlled trials",
    "authors": [
      "Prokopidis K",
      "Giannos P",
      "Triantafyllidis KK",
      "Kechagias KS",
      "Forbes SC"
    ],
    "year": 2022,
    "type": "meta-analysis",
    "doi": "10.1093/nutrit/nuac064",
    "pmid": "35984306",
    "journal": "Nutrition Reviews",
    "population": "Sağlıklı kişiler; 10 RCT (8'i meta-analizde), yaş aralığı 11-76",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kreatin, sağlıklı kişilerde hafıza ölçümlerinde plaseboya göre küçük bir iyileşme gösteriyor.\n- Bu etki yaşlılardan (66-76 yaş) geliyor; genç grupta (11-31 yaş) fark yok.\n- Doz, süre ve cinsiyet sonucu değiştirmiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0,29 | SMD | Hafıza, tüm sağlıklı katılımcılar (anlamlı) |\n| 0,88 | SMD | Hafıza, 66-76 yaş (anlamlı) |\n| 0,03 | SMD | Hafıza, 11-31 yaş (anlamsız; %95 GA -0,14 ile 0,20) |\n| 66-76 | yaş | Etkinin görüldüğü yaş grubu |\n| 11-31 | yaş | Etkinin görülmediği yaş grubu |\n\n## Sınırlılıklar\n\n- Az sayıda ve küçük çalışma; genel analizde heterojenlik yüksek (I² %66).\n- Dergide istatistiksel \"çift sayım\" eleştirisi yayımlandı (yazara mektup, DOI 10.1093/nutrit/nuac108); genel etki ihtiyatla okunmalı.\n- Sporculara özgü değil; uykusuzluk gibi stres koşulları ayrı analiz edilmedi.\n- Çıkar çatışması: Candow ve Forbes kreatin sektörüyle bağlantılı (danışmanlık, bağış).\n- Tam metin okundu (PMC9999677)."
  },
  {
    "id": "qu-2025",
    "title": "Can coenzyme Q10 supplementation reduce exercise-induced muscle damage and oxidative stress in athletes? A systematic review and meta-analysis",
    "authors": [
      "Qu H",
      "Qu Y"
    ],
    "year": 2025,
    "type": "meta-analysis",
    "doi": "10.1016/j.ctcp.2025.102001",
    "pmid": "40367843",
    "journal": "Complementary Therapies in Clinical Practice",
    "population": "Sporcular; 17 kontrollü çalışma (440 kişi)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sporcularda CoQ10, egzersize bağlı kas hasarı belirteçleri CK ve LDH'yi ve oksidatif hasar belirteci MDA'yı küçük ölçüde düşürüyor.\n- Toplam antioksidan kapasitede anlamlı değişiklik yok.\n- CK düşüşü günde 300 mg ve üstü dozların alt grubunda, LDH düşüşü 14 günlük kullanımda belirgin.\n- Kanıt kalitesi düşük ile çok düşük arası; yazarlar bulguyu \"umut verici ama doğrulanmalı\" diye sunuyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| -71,8 (%95 GA -124,3 ile -19,3) | IU/L | CK'deki ortalama fark, CoQ10'a karşı kontrol |\n| -70,0 (%95 GA -131,9 ile -8,1) | IU/L | LDH'deki ortalama fark |\n| 17 | çalışma | Meta-analize alınan sporcu çalışması (440 kişi) |\n\n## Sınırlılıklar\n\n- Kanıt kalitesi düşük-çok düşük; çalışmalar küçük.\n- Yalnız kan belirteçleri; performans veya işlevsel toparlanma sonucu yok.\n- Daha yeni ve kayıtlı protokollü lu-2026 aynı belirteçlerde etki bulmuyor; iki meta-analiz çelişiyor.\n- Yalnız özet okundu (PubMed özeti; açık tam metin yok)."
  },
  {
    "id": "raihan-2026",
    "title": "Creatine supplementation and kidney function in healthy, physically active adults: a systematic review and meta-analysis and the evidence gap in directly measured glomerular filtration",
    "authors": [
      "Raihan FA",
      "Supriyanta A"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.1007/s11255-026-05495-5",
    "pmid": "43050022",
    "journal": "International Urology and Nephrology",
    "population": "Sağlıklı, fiziksel olarak aktif yetişkinler (18-45 yaş); 12 RCT (356 randomize, 325 analiz)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kreatin, kandaki kreatinin değerini güvenilir biçimde yükseltiyor; bu artış kullanılan doz protokolünden bağımsız görünüyor.\n- Üre değişmiyor.\n- Önceki \"böbreğe zararsız\" sonuçlarının çoğu, kreatininden hesaplanan böbrek filtrasyonu tahminlerine dayanıyor; kreatin bu değeri kendisi yükselttiği için bu tahminler yanıltıcı olabilir.\n- Kreatinine dayanmadan filtrasyonu doğrudan ölçen yalnız bir küçük çalışma var ve değişiklik bulmadı. Yazarlara göre veriler böbreğe etkisizlikle uyumlu, ama güvenliği kanıtlamıyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 12,1 | µmol/L | Serum kreatinin artışı, plaseboya göre (%95 GA 8,4-15,8) |\n| 0,14 | mg/dL | Aynı artışın yaklaşık mg/dL karşılığı (yazarların çevirisi) |\n| 1 | çalışma | Filtrasyonu kreatinine dayanmadan ölçen çalışma sayısı (51Cr-EDTA; %43 kayıp) |\n\n## Sınırlılıklar\n\n- Kanıt kesinliği düşük ile çok düşük arası; 46 raporun 32'sine ulaşılamamış.\n- Çalışmalar kısa süreli; uzun vadeli böbrek verisi yok.\n- Yazarlar kreatin sektörüyle bağlantı olmadığını beyan ediyor (bağımsız).\n- Yalnız özet okundu (tam metin kapalı); sayılar yalnız özetten."
  },
  {
    "id": "rajaie-2026",
    "title": "A GRADE-Assessed Dose-Response Meta-Analysis on the Effects of Ashwagandha and Withanolides on Thyroid Hormones, Morning Serum Cortisol, and Morning Salivary Cortisol Levels",
    "authors": [
      "Rajaie SH",
      "Mohseni-Takalloo S",
      "Sangsefidi ZS",
      "Nimrouzi M",
      "Hashempur MH"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.1080/19390211.2026.2768187",
    "pmid": "43127897",
    "journal": "Journal of Dietary Supplements",
    "population": "Yetişkinler; en az 2 hafta süren 13 randomize kontrollü çalışma",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Ashwagandha sabah kan kortizolünü düşürüyor ve düşüş doz ile withanolid miktarı arttıkça büyüyor.\n- Tükürük kortizolü ve TSH için doz ilişkisi zayıf ve keşif düzeyinde.\n- Tiroid hormonlarına etkisi için kanıt sınırlı ve sonuçsuz; yazarlar bunu hipotez üretici olarak görüyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| -0,42 | µg/dL / 100 mg/gün | Sabah serum kortizolünde doz başına değişim (yalnız özetten) |\n| 13 | RCT | Analize giren çalışma sayısı (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Az sayıda çalışma; tiroid ve tükürük kortizolü sonuçları kırılgan.\n- Katılımcılar sporcu değil.\n- Çıktı başına GRADE düzeyleri özette yok; tam metne erişilemedi.\n- Yalnız özet okundu."
  },
  {
    "id": "ramezani-2019",
    "title": "The effect of glutamine supplementation on athletic performance, body composition, and immune function: A systematic review and a meta-analysis of clinical trials",
    "authors": [
      "Ramezani Ahmadi A",
      "Rayyani E",
      "Bahreini M",
      "Mansoori A"
    ],
    "year": 2019,
    "type": "meta-analysis",
    "doi": "10.1016/j.clnu.2018.05.001",
    "pmid": "29784526",
    "journal": "Clinical Nutrition",
    "population": "18 yaş üstü sporcularda glutamin klinik denemeleri; sistematik derlemede 47 çalışma, meta-analizde 25 deneme (Ocak 2017'ye kadar)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Glutamin takviyesinin sporcularda bağışıklık sistemi göstergelerine, aerobik performansa (VO2max) ve vücut kompozisyonuna genel olarak etkisi yok.\n- Tek anlamlı bulgular küçük: biraz daha fazla kilo kaybı; çok yüksek dozda (vücut ağırlığı başına 200 mg/kg üzeri) nötrofil sayısında düşüş; dipeptit formunda egzersiz sonrası kan şekerinde hafif artış.\n- Uygulama için ana mesaj: glutaminin sporcuda performans, bağışıklık veya toparlanma yararına dair kanıt yok.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| -1,36 (%95 GA -2,55 ile -0,16) | kg (WMD) | Vücut ağırlığı değişimi, glutamin - kontrol (özet) |\n| 200 | mg/kg | Nötrofil sayısında düşüş görülen doz eşiği (üzeri); bağışıklık yararı olarak yorumlanmaz (özet) |\n| 0,51 | mmol/l (WMD) | Glutamin dipeptit sonrası egzersiz sonrası kan şekeri artışı (özet) |\n\n## Sınırlılıklar\n\n- Literatür taraması Ocak 2017'de bitiyor; sonraki çalışmalar dahil değil.\n- Özette nötrofil bulgusunun güven aralığı sıfırı kapsarken p=0,03 bildiriliyor; bu bulgu zayıf kabul edilmeli.\n- Dozlar, süreler ve glutamin formları çalışmalar arasında farklı.\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "ranchordas-2017",
    "title": "Antioxidants for preventing and reducing muscle soreness after exercise",
    "authors": [
      "Ranchordas MK",
      "Rogerson D",
      "Soltani H",
      "Costello JT"
    ],
    "year": 2017,
    "type": "systematic-review",
    "doi": "10.1002/14651858.CD009789.pub2",
    "pmid": "29238948",
    "journal": "Cochrane Database of Systematic Reviews",
    "population": "16-55 yaş arası, sedanterden orta düzeyde antrenmanlıya; 50 randomize plasebo kontrollü çalışma, toplam 1.089 katılımcı (%88 erkek)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Yüksek doz antioksidan takviyesi egzersiz sonrası kas ağrısını istatistiksel olarak biraz azaltıyor, ama bu fark pratikte anlamlı sayılacak büyüklükte değil.\n- Tüm çalışmalarda önerilen günlük miktarın üstünde dozlar kullanılmış; yüksek ve normal doz karşılaştırması yok.\n- Öznel toparlanma için kanıt yok; yan etkiler hakkında veri sınırlı.\n- Kanıt kalitesi orta ile düşük arası; çalışmaların çoğunda yanlılık riski yüksek.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| -0,30 (95% GA -0,56 ile -0,04) | SMD | İlk 6 saatte kas ağrısı, antioksidana karşı plasebo |\n\n## Sınırlılıklar\n\n- 50 çalışmanın 47'sinde yanlılık riski yüksek; dozlar, zamanlama ve egzersiz türü çok farklı.\n- Kadın katılımcı az; elit sporcu yok.\n- Özet kesildiği için 24-96. saat sonuçları buraya alınmadı. Bu sonuçlar ve klinik önem eşiği BJSM'deki özet yayında (Ranchordas 2020, PMID 30054340) var; o yayın ayrı kaynak olarak eklenmedi.\n- PMC kaydı (PMC6486214) var, ama tam metin indirilemedi.\n- Yalnız özet okundu (PubMed özeti)."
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
    "id": "rhodes-2017",
    "title": "Performance and Side Effects of Supplementation with N-Acetylcysteine: A Systematic Review and Meta-Analysis",
    "authors": [
      "Rhodes K",
      "Braakhuis A"
    ],
    "year": 2017,
    "type": "meta-analysis",
    "doi": "10.1007/s40279-017-0677-3",
    "pmid": "28102488",
    "journal": "Sports Medicine",
    "population": "Egzersiz performansı ölçülen yetişkinler ve sporcular; performans analizi 7 çalışma, yan etki analizi 17 çalışma",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- N-asetilsistein (NAC; vücudun kendi antioksidanı glutatyonun yapı taşı) takviyesi spor performansını anlamlı biçimde artırmadı.\n- Yan etki olasılığı plaseboya göre anlamlı farklı değil, ama doz arttıkça yan etkilerin arttığına dair bir işaret var.\n- Yazarlar NAC'ı şu aşamada performans için önermiyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0,29 (%95 GA -0,67 ile 1,25) | % | Ortalama performans değişimi (zaman denemesi güç eşdeğeri); anlamlı değil |\n| 1,2-20,0 | g/gün | Çalışmalarda denenen NAC dozu aralığı (ortalama 5,8 g/gün; öneri değil) |\n| 1,11 (%95 GA 0,88 ile 1,39) | olasılık oranı | Yan etki, NAC'a karşı plasebo |\n\n## Sınırlılıklar\n\n- Az sayıda ve küçük çalışma; raporlama kalitesi zayıf.\n- Takım sporu yok.\n- Yalnız özet okundu (PubMed özeti)."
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
    "id": "rojano-ortega-2022",
    "title": "Effects of vitamin D supplementation on muscle function and recovery after exercise-induced muscle damage: A systematic review",
    "authors": [
      "Rojano-Ortega D",
      "Berral-de la Rosa FJ"
    ],
    "year": 2022,
    "type": "systematic-review",
    "doi": "10.1111/jhn.13084",
    "pmid": "36149089",
    "journal": "Journal of Human Nutrition and Dietetics",
    "population": "Kas hasarı oluşturan egzersiz yapan sağlıklı kişiler ve sporcular; 11 çalışma (orta metodolojik kalite)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Bir haftadan uzun süren düzenli D takviyesi, egzersiz sonrası kas hasarı ve enflamasyon belirteçlerini azaltıyor görünüyor.\n- Kas fonksiyonu, kas ağrısı ve oksidatif stres üzerindeki olası olumlu etkiler doğrulanmış değil.\n- Yazarlar etkili ve güvenli doz için yeni çalışmalar gerektiğini söylüyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 11 | çalışma | Dahil edilen çalışma (10'u 7 günden uzun takviye, 1'i egzersizden 24 saat önce tek doz) |\n| 2000 | IU/gün | Olumlu etki görülen en düşük doz (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Meta-analiz yok; sonuç nitel sentez.\n- Çalışmalar küçük ve orta kalitede; başlangıç D düzeyi ve egzersiz modeli farklı.\n- Belirteç değişimi (kas hasarı enzimleri, sitokinler) performansın geri dönüşüyle aynı şey değil.\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "ronn-2020",
    "title": "The effect of vitamin MK-7 on bone mineral density and microarchitecture in postmenopausal women with osteopenia, a 3-year randomized, placebo-controlled clinical trial",
    "authors": [
      "Rønn SH",
      "Harsløf T",
      "Oei L",
      "Pedersen SB",
      "Langdahl BL"
    ],
    "year": 2020,
    "type": "rct",
    "doi": "10.1007/s00198-020-05638-z",
    "pmid": "33030563",
    "journal": "Osteoporosis International",
    "population": "Osteopenik menopoz sonrası kadınlar, n=142, 3 yıl; iki grup da D3 (ve kalsiyum) aldı",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- D3 ve kalsiyuma eklenen günlük MK-7, K vitamini durumunu gösteren karboksillenmemiş osteokalsini belirgin düşürdü.\n- Buna rağmen 3 yılın sonunda kemik yoğunluğu, kemik yıkım belirteçleri ve kemik mikromimarisi gruplar arasında farklı değildi.\n- Bir yıllık ara analizde görülen mikromimari iyileşmesi 3. yılda kayboldu.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 142 | kişi | Randomize edilen kadın |\n| 375 | µg/gün | MK-7 dozu, 3 yıl, D3 üzerine eklenmiş |\n| -65,2 / -0,03 | % | Karboksillenmemiş osteokalsin değişimi, 1. yıl: MK-7 / plasebo |\n\n## Sınırlılıklar\n\n- Menopoz sonrası osteopenik kadınlar; genç erkek sporcuya aktarılamaz.\n- Sonuç vekil ölçümler (kemik yoğunluğu, mikromimari); kırık sonucu yok.\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "santoandre-2023",
    "title": "The Influence of n-3PUFA Supplementation on Muscle Strength, Mass, and Function: A Systematic Review and Meta-Analysis",
    "authors": [
      "Santo André HC",
      "Esteves GP",
      "Barreto GC",
      "Longhini F",
      "Dolan E"
    ],
    "year": 2023,
    "type": "meta-analysis",
    "doi": "10.1016/j.advnut.2022.11.005",
    "pmid": "36811583",
    "journal": "Advances in Nutrition",
    "population": "14 RCT, 1.443 sağlıklı genç ve yaşlı yetişkin (913 kadın, 520 erkek); sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Omega-3 takviyesi kas kütlesini ve kas fonksiyonunu (yürüme, kalkma gibi testler) plaseboya göre değiştirmedi.\n- Kas kuvvetinde çok küçük ama istatistiksel olarak anlamlı bir artış görüldü.\n- Sonuç yaşa (60 altı / üstü), doza (günde 2 g altı / üstü) ve direnç antrenmanıyla birlikte kullanılıp kullanılmamasına göre değişmedi.\n- Çalışmaların yanlılık riski yüksek; kanıt kesinliği \"orta\" olarak değerlendirildi.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0,07 (GA -0,02 / 0,17) | SMD | Kas kütlesi; anlamsız (tam metin) |\n| 0,03 (GA -0,09 / 0,15) | SMD | Kas fonksiyonu; anlamsız (tam metin) |\n| 0,12 (GA 0,004 / 0,24) | SMD | Kas kuvveti; çok küçük, anlamlı (tam metin) |\n| 14 / 1.443 | RCT / kişi | Dahil edilen çalışma ve katılımcı sayısı (tam metin) |\n\n## Sınırlılıklar\n\n- Sporculara özgü alt analiz yok; katılımcıların çoğu kadın ve önemli kısmı yaşlı.\n- Çalışmaların genel yanlılık riski yüksek.\n- Yazarlar çalışma için finansman almadıklarını ve çıkar çatışması olmadığını beyan ediyor.\n- Tam metin okundu (PMC10103001)."
  },
  {
    "id": "santos-2011",
    "title": "Magnesium intake is associated with strength performance in elite basketball, handball and volleyball players",
    "authors": [
      "Aguiar Santos D",
      "Nunes Matias C",
      "Monteiro CP",
      "Silva AM",
      "Rocha PM"
    ],
    "year": 2011,
    "type": "cross-sectional",
    "doi": "10.1684/mrh.2011.0290",
    "pmid": "21983266",
    "journal": "Magnesium Research",
    "population": "Elit erkek basketbol, hentbol ve voleybol oyuncuları (Portekiz); örneklem sayısı özette yok",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Elit takım sporcularında 7 günlük besin kaydına göre magnezyum alımı, önerilen günlük alımın anlamlı biçimde altındaydı.\n- Magnezyum alımı yüksek olan oyuncular gövde ve el kavrama kuvvetinde, sıçrama testlerinde ve izokinetik diz kuvvetinde daha iyiydi; ilişki toplam enerji alımından bağımsızdı.\n- Bu bir ilişki çalışması; magnezyum takviyesinin performansı artırdığını göstermez.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| önerilenin altında | - | Ortalama magnezyum alımı önerilen günlük alımla kıyas (sayısal değer özette yok; yalnız özetten) |\n| 0,1 | p eşiği | Regresyon modellerinde anlamlılık eşiği p<0,1 (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Kesitsel; nedensellik kurulamaz.\n- Anlamlılık eşiği gevşek (p<0,1); örneklem sayısı özette verilmemiş.\n- Besin kaydına dayalı alım tahmini; kan veya doku magnezyumu ölçülmedi.\n- Yalnız özet okundu (tam metin kapalı)."
  },
  {
    "id": "saunders-2016",
    "title": "β-alanine supplementation to improve exercise capacity and performance: a systematic review and meta-analysis",
    "authors": [
      "Saunders B",
      "Elliott-Sale K",
      "Artioli GG",
      "Swinton PA",
      "Dolan E",
      "Roschel H"
    ],
    "year": 2016,
    "type": "meta-analysis",
    "doi": "10.1136/bjsports-2016-096396",
    "pmid": "27797728",
    "journal": "British Journal of Sports Medicine",
    "population": "Sağlıklı bireyler (antrenmanlı ve antrenmansız); 40 çift kör plasebo kontrollü çalışma, toplam 1461 katılımcı",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Düzenli beta-alanin kullanımının egzersize genel etkisi küçük ama anlamlı.\n- Etkinin büyüklüğü egzersizin süresine bağlı; 0,5-10 dakikalık işlerde kapasite (tükenene kadar) testlerinde etki, performans (zamana karşı) testlerinden daha büyük.\n- Antrenman düzeyi, işin aralıklı veya sürekli olması ve toplam alınan miktar sonucu değiştirmiyor.\n- Sodyum bikarbonatla birlikte kullanım, plaseboya karşı en büyük etkiyi veriyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0,18 | etki büyüklüğü | Genel etki (%95 GA 0,08-0,28) |\n| ~0,50 | etki büyüklüğü | 0,5-10 dk süren kapasite testleri |\n| ~0,11 | etki büyüklüğü | 0,5-10 dk süren performans testleri (anlamlı değil) |\n| 0,43 | etki büyüklüğü | Bikarbonatla birlikte kullanım, plaseboya karşı |\n\n## Sınırlılıklar\n\n- Özette doz aralığı yok; doz kıyası için trexler-2015 kullanılmalı.\n- Takım sporuna veya basketbola özgü analiz yok.\n- Crossref yayın yılı 2016 (çevrimiçi yayın), dergi baskısı 2017; dosya adı baskı yılını, year alanı Crossref yılını izliyor.\n- Açık erişim tam metin yok.\n- Yalnız özet okundu (PubMed özeti)."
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
    "id": "schoenfeld-2026",
    "title": "Exercise-induced changes in hemostasis markers in marathon runners: effects of enzyme supplementation and determinants",
    "authors": [
      "Schoenfeld J",
      "Grabs V",
      "Nieman DC",
      "Holdenrieder S",
      "Haller B"
    ],
    "year": 2026,
    "type": "rct",
    "doi": "10.3389/fphys.2026.1843994",
    "pmid": "42369610",
    "journal": "Frontiers in Physiology",
    "population": "Erkek maratoncular, n=118 (64 enzim, 54 plasebo), yaş 42 ± 11; grabs-2017 denemesinin önceden tanımlı alt analizi",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Bromelain içeren enzim + flavonoid karışımı, maraton sonrası pıhtılaşma ve pıhtı çözme belirteçlerini (D-dimer, PAI-1, tPA, protrombin parçası, trombin üretimi), trombosit kümelenmesini ve trombosit sayısını plasebodan farklı değiştirmedi.\n- Maraton koşmak bu belirteçleri geçici olarak yükseltti; değişimler yaş, bitirme süresi ve vücut yağıyla ilişkiliydi, takviyeyle değil.\n- Bromelainin laboratuvarda trombosit işlevini baskıladığı biliniyor; bu sağlıklı koşucularda ölçülebilir bir pıhtılaşma değişikliğine dönüşmedi.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 540-1080 | mg/gün | Karışımdaki bromelain dozu, yarıştan 1 hafta önce ve 2 hafta sonra |\n| 118 | kişi | Alt analiz örneklemi |\n\n## Sınırlılıklar\n\n- Karma ürün; antikoagülan (kan sulandırıcı) ilaç kullananlar incelenmedi, bu kişiler için güvence değildir.\n- Çalışmaya üretici MUCOS Pharma GmbH kısmi destek vermiş; sponsorun analize katılmadığı bildiriliyor (tam metin).\n- Elit olmayan, orta yaşlı erkekler.\n- Tam metin okundu (PMC13303608)."
  },
  {
    "id": "schoofs-2024",
    "title": "Zinc Toxicity: Understanding the Limits",
    "authors": [
      "Schoofs H",
      "Schmit J",
      "Rink L"
    ],
    "year": 2024,
    "type": "narrative-review",
    "doi": "10.3390/molecules29133130",
    "pmid": "38999082",
    "journal": "Molecules",
    "population": "Çinko toksisitesi üzerine insan ve hayvan çalışmalarının anlatı derlemesi; sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Yetişkin için çinko üst alım sınırı Avrupa'da (EFSA) 25 mg/gün, ABD'de (FDA) 40 mg/gün olarak aktarılıyor; bu sınırın üstünde bakır dengesinin bozulma riski var.\n- Yazarlar, yüksek çinko alımında görülen bulantı, karın krampı, ishal ve demir-bakır emiliminin bozulması nedeniyle EFSA'nın 25 mg sınırını daha makul buluyor.\n- Çinko takviyelerinde tuzun türü elementel çinko oranını belirliyor (ör. çinko sülfat heptahidrat yaklaşık %22,7 çinko).\n- Normal beslenmeyle zehirlenme olası değil; risk takviye ve diğer kaynaklarda.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 25 | mg/gün | EFSA yetişkin üst sınırı (ikincil aktarım; metin EFSA 2014 çinko DRV görüşü ve EFSA'nın 2024 tarihli SCF/NDA üst sınır özetini kaynak gösteriyor) (tam metin) |\n| 40 | mg/gün | FDA (ABD) üst sınırı (tam metin) |\n| 50 mg × 3/gün | mg elementel Zn | 6 hafta alımda bulantı, iştahsızlık ve karın krampı bildirilen çalışma (220 mg çinko sülfat = 50 mg Zn) (tam metin) |\n\n## Sınırlılıklar\n\n- Üst sınır ikincil aktarım; EFSA/SCF'nin birincil çinko üst sınır metni DOI'li bulunamadı. Metin dayanağı olarak efsa-2014-zn'yi ve EFSA'nın DOI'siz 2024 üst sınır özetini gösteriyor.\n- Sistematik değil.\n- Tam metin okundu (PMC11243279)."
  },
  {
    "id": "schuchardt-2017",
    "title": "Intestinal Absorption and Factors Influencing Bioavailability of Magnesium- An Update",
    "authors": [
      "Schuchardt JP",
      "Hahn A"
    ],
    "year": 2017,
    "type": "narrative-review",
    "doi": "10.2174/1573401313666170427162740",
    "pmid": "29123461",
    "journal": "Current Nutrition & Food Science",
    "population": "İnsan ve hayvan emilim çalışmalarının anlatı derlemesi; sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Magnezyum biyoyararlanımını en çok alınan doz ve kişinin magnezyum durumu belirliyor; tuz türünün etkisi sanıldığından küçük.\n- Bazı çalışmalarda organik tuzlar biraz daha iyi emiliyor, bazılarında fark yok; hangi formun en iyi olduğu belirsiz.\n- Gün içine bölünmüş küçük dozların göreli emilimi tek seferlik büyük dozdan daha yüksek.\n- Lif, fitat ve oksalat emilimi azaltıyor; protein ve bazı sindirilmeyen karbonhidratlar artırıyor.\n- Vücut magnezyumu depolamadığı için fazla emilen kısım idrarla atılıyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 30-50 | % | Günde yaklaşık 370 mg alımda bağırsaktan emilim oranı (tam metin) |\n| 64,0 / 54,3 | % | Bebeklerde aynı 20 mg yükün bölünmüş / tek seferde verildiğindeki emilimi (tam metin; yetişkine aktarılmaz) |\n\n## Sınırlılıklar\n\n- Sistematik değil; seçilen çalışmalar yazarlara bağlı.\n- Glisinat / bisglisinat gibi formlar için ayrı veri yok.\n- Tam metin okundu (PMC5652077)."
  },
  {
    "id": "schuette-1994",
    "title": "Bioavailability of Magnesium Diglycinate vs Magnesium Oxide in Patients with Ileal Resection",
    "authors": [
      "Schuette SA",
      "Lashner BA",
      "Janghorbani M"
    ],
    "year": 1994,
    "type": "rct",
    "doi": "10.1177/0148607194018005430",
    "pmid": "7815675",
    "journal": "Journal of Parenteral and Enteral Nutrition",
    "population": "İnce bağırsağın son kısmı (ileum) ameliyatla çıkarılmış 12 hasta; sağlıklı kişi ya da sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Çift kör, randomize çapraz çalışmada izotopla işaretli magnezyum diglisinat ile magnezyum oksidin emilimi karşılaştırıldı.\n- Tüm hastalarda ortalama emilim iki formda neredeyse aynıydı.\n- Oksidi en kötü emen 4 hastada diglisinat yaklaşık iki kat daha iyi emildi; diglisinat tüm hastalarda daha iyi tolere edildi.\n- Yazarlar glisinatın bir kısmının bağırsakta farklı bir yolla (dipeptit taşıyıcısı) emildiğini düşünüyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 12 | hasta | Katılımcı sayısı |\n| 100 | mg | Tek seferlik test dozu (yalnız özetten) |\n| yüzde 23,5 / 22,8 | emilim | Diglisinat / oksit, tüm grup (fark yok; yalnız özetten) |\n| yüzde 23,5 / 11,8 | emilim | Diglisinat / oksit, emilimi en bozuk 4 hasta (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Hasta grubu (bağırsak rezeksiyonu); sağlıklı kişiye ve sporcuya genellenemez.\n- Çok küçük örneklem, tek doz.\n- Yalnız özet okundu (tam metin kapalı)."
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
    "id": "shannon-2022",
    "title": "Dietary Inorganic Nitrate as an Ergogenic Aid: An Expert Consensus Derived via the Modified Delphi Technique",
    "authors": [
      "Shannon OM",
      "Allen JD",
      "Bescos R",
      "Burke L",
      "Clifford T",
      "Easton C"
    ],
    "year": 2022,
    "type": "consensus",
    "doi": "10.1007/s40279-022-01701-3",
    "pmid": "35604567",
    "journal": "Sports Medicine",
    "population": "12 uzmandan oluşan panel (modifiye Delphi, 3 tur, 222 ifade); ifadeler sporcular ve sağlıklı yetişkinlerdeki çalışmalara dayanıyor",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Nitratın performans etkisi, aerobik kapasitesi çok yüksek kişilerde azalıyor; kullanım düşünülürken bu dikkate alınmalı.\n- Panel, tek seferlik ve birkaç güne yayılan kullanım için ayrı doz aralıkları ve son dozun egzersizden birkaç saat önce alınmasını öneriyor.\n- Güvenlik açısından nitratın tercihen sebze ve sebze suyundan alınması öneriliyor; tek seferlik orta-yüksek doz güvenli kabul ediliyor, uzun süreli kullanımın güvenliği belirsiz.\n- İfadelerin çoğu için panel kanıtı yetersiz buldu.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 8-16 | mmol | Tek seferlik (akut) önerilen nitrat dozu (yaklaşık 496-992 mg) |\n| 4-16 | mmol/gün | Birkaç gün/hafta süren (kronik) kullanımda önerilen doz |\n| 2-4 | saat | Son dozun egzersizden önce alınma aralığı |\n| ~16 | mmol | Tek seferlik kullanımda güvenli kabul edilen üst düzey |\n| 60 | ml/kg/dk | VO2peak bu değerin üzerindeyse etki azalıyor |\n\n## Sınırlılıklar\n\n- Uzman görüşü; 222 ifadenin yalnız 39'unda uzlaşı sağlandı, %60,4'ü için kanıt yetersiz bulundu.\n- Takım sporlarına özgü bir öneri yok; takım sporu meta-analizi (szymocha-2026) belirli doz önerisi için kanıtın yetmediğini söylüyor.\n- Uzun süreli kullanımın güvenliği belirsiz.\n- Dozlar, zamanlama ve güvenlik sınırı özetten; mmol-mg karşılığı (496-992 mg) tam metindeki ifade tablosundan alındı.\n- Tam metin okundu (PMC9474378)."
  },
  {
    "id": "shaw-2017",
    "title": "Vitamin C–enriched gelatin supplementation before intermittent activity augments collagen synthesis",
    "authors": [
      "Shaw G",
      "Lee-Barthel A",
      "Ross ML",
      "Wang B",
      "Baar K"
    ],
    "year": 2017,
    "type": "rct",
    "doi": "10.3945/ajcn.116.138594",
    "pmid": "27852613",
    "journal": "The American Journal of Clinical Nutrition",
    "population": "Sağlıklı erkekler, n=8 (sporcu değil); çift kör çapraz tasarım",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- C vitaminli jelatin dozu arttıkça kanda kolajen yapımında kullanılan amino asitler (glisin, prolin, hidroksiprolin) yükseldi; zirve alımdan yaklaşık 1 saat sonra.\n- Kısa bir ip atlama egzersizinden 1 saat önce 15 g jelatin alındığında kolajen sentezi belirteci (PINP) plaseboya göre yaklaşık iki katına çıktı.\n- Laboratuvarda üretilmiş bağ dokusu, jelatin sonrası alınan serumla beslendiğinde daha fazla kolajen içerdi.\n- Çalışma, jelatin/kolajenin egzersizden önce alınması fikrinin kurucu deneyidir.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 15 | g | Kolajen sentezi belirtecini artıran jelatin dozu (özet) |\n| 5 | g | Denenen düşük doz (özet) |\n| 1 | saat | Egzersizden önce alım zamanı; amino asit zirvesi (özet) |\n\n## Sınırlılıklar\n\n- Örneklem çok küçük (n=8); yalnız erkekler.\n- Ölçülen şey kan belirteci ve laboratuvar dokusu; sakatlık veya tendon yapısı ölçülmedi.\n- Egzersiz çok kısa (6 dakika ip atlama); basketbol yüküne genellenmesi belirsiz.\n- C vitamini miktarı özette yok; tam metinden doğrulanmadı.\n- Yalnız özet okundu (PubMed özeti; PMC5183725'te ücretsiz)."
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
    "id": "shing-2015",
    "title": "Acute protease supplementation effects on muscle damage and recovery across consecutive days of cycle racing",
    "authors": [
      "Shing CM",
      "Chong S",
      "Driller MW",
      "Fell JW"
    ],
    "year": 2015,
    "type": "rct",
    "doi": "10.1080/17461391.2014.1001878",
    "pmid": "25604346",
    "journal": "European Journal of Sport Science",
    "population": "Yüksek düzeyde antrenmanlı yarışmacı bisikletçiler, n=15 (8 bromelain, 7 plasebo), yaş yaklaşık 22; 6 günlük etap yarışı; çift kör",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Altı gün süren yarış boyunca kas hasarı belirteçleri (CK, LDH, miyoglobin) her iki grupta da benzer biçimde yükseldi; bromelain bu artışı azaltmadı.\n- Bromelain grubunda dördüncü gün yorgunluk hissi daha düşüktü.\n- Testosteronun yarış boyunca korunmasında bromelain lehine sınırda bir eğilim vardı (p=0,05).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 1000 | mg/gün | Denenen bromelain dozu, yarış boyunca |\n| 15 | kişi | Örneklem |\n\n## Sınırlılıklar\n\n- Çok küçük örneklem; öznel yorgunluktaki fark tek bir günde.\n- Bisiklet; takım sporu yok.\n- Yalnız özet okundu (PubMed özeti)."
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
    "id": "silva-2022",
    "title": "Factors that Moderate the Effect of Nitrate Ingestion on Exercise Performance in Adults: A Systematic Review with Meta-Analyses and Meta-Regressions",
    "authors": [
      "Silva KVC",
      "Costa BD",
      "Gomes AC",
      "Saunders B",
      "Mota JF"
    ],
    "year": 2022,
    "type": "meta-analysis",
    "doi": "10.1093/advances/nmac054",
    "pmid": "35580578",
    "journal": "Advances in Nutrition",
    "population": "Sağlıklı yetişkinler; 123 randomize kontrollü çalışma, toplam 1705 katılımcı (yalnız sporcular değil)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Nitratın egzersiz performansına genel etkisi çok küçük ama anlamlı.\n- Pancar suyu ve nitrattan zengin diyet etkili; nitrat tuzu takviyeleri etkili bulunmadı.\n- Ağız bakterilerine zarar veren uygulamalar (ör. antiseptik gargara) nitratın etkisini azaltıyor.\n- Etki en belirgin 2-10 dakika süren egzersizlerde ve oksijenin azaldığı koşullarda.\n- Tek seferlik kullanımda dozla etki artıyor; birkaç günlük kullanımda ise orta doz yüksek dozdan daha iyi sonuç veriyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0,101 | SMD | Genel performans etkisi (%95 GA 0,051-0,151) |\n| 5-14,9 | mmol | Tek seferlik kullanımda en etkili doz aralığı |\n| 150 | dk (en az) | Tek seferlik dozun egzersizden önce alınma süresi |\n| 5-9,9 | mmol/gün | 2 gün veya daha uzun kullanımda en etkili doz aralığı |\n\n## Sınırlılıklar\n\n- Popülasyon sağlıklı yetişkinler; sonuçlar sporculara aktarılıyor, sporcuya özgü alt analiz yok.\n- Genel etki çok küçük; takım sporu bağlamında doz-yanıt ilişkisi gösterilemedi (szymocha-2026).\n- Tam metin PMC'de var (PMC9526841) ama Europe PMC üzerinden indirilemedi, açık erişim olarak işaretli değil.\n- Yalnız özet okundu (PubMed özeti)."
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
    "id": "singh-1992",
    "title": "Chronic multivitamin-mineral supplementation does not enhance physical performance",
    "authors": [
      "Singh A",
      "Moses FM",
      "Deuster PA"
    ],
    "year": 1992,
    "type": "rct",
    "doi": "10.1249/00005768-199206000-00017",
    "pmid": "1602947",
    "journal": "Medicine & Science in Sports & Exercise",
    "population": "Sağlıklı, fiziksel olarak aktif 22 erkek; çift kör plasebo kontrollü, 90 gün",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Yüksek dozlu multivitamin-mineral takviyesi, iyi beslenen aktif erkeklerde maksimal aerobik kapasiteyi değiştirmedi.\n- 90 dakikalık dayanıklılık koşusundaki fizyolojik yanıtlar ve kas kuvveti/dayanıklılığı da değişmedi.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 48,5 → 46,2 | mL/kg/dk | Takviye grubunda VO2max, önce → yaklaşık 12 hafta sonra; anlamlı artış yok |\n\n## Sınırlılıklar\n\n- Örneklem çok küçük; eski çalışma.\n- Kombine takviye; tek bir B vitamininin etkisi ayrıştırılamaz.\n- DOI PubMed'de yok; Crossref aramasıyla bulunup doğrulandı.\n- Yalnız özet okundu (PubMed özeti)."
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
    "id": "smid-2024",
    "title": "Effects of Oral Iron Supplementation on Blood Iron Status in Athletes: A Systematic Review, Meta-Analysis and Meta-Regression of Randomized Controlled Trials",
    "authors": [
      "Šmid AN",
      "Golja P",
      "Hadžić V",
      "Abazović E",
      "Drole K",
      "Paravlic AH"
    ],
    "year": 2024,
    "type": "meta-analysis",
    "doi": "10.1007/s40279-024-01992-8",
    "pmid": "38407751",
    "journal": "Sports Medicine",
    "population": "Sağlıklı yetişkin aktif kişiler ve sporcular; 13 RCT, 449 kişi (432 kadın, 17 erkek; tam metin)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Ağız yoluyla demir takviyesi sporcularda ferritini artırıyor; hemoglobin ve transferrin satürasyonu değişmiyor.\n- Ferritindeki artış asıl olarak başlangıç ferritini çok düşük olanlarda görülüyor; ferritini yüksek olanda etki çok az ya da yok.\n- VO2max'ta yalnız küçük bir artış eğilimi var (anlamlı değil).\n- Yararlı protokoller 6-8 hafta sürüyor; daha kısa protokoller etkisiz. Yazarlar izlenmeyen rutin demir takviyesinin önerilmediğini ve mide-bağırsak yan etkilerinin uyumu bozduğunu vurguluyor (tam metin).\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 1,27 (0,44 ile 2,10) | SMD | Takviye ile serum ferritin artışı |\n| ≤ 12 | µg/L ferritin | Belirgin yarar görülen başlangıç ferritin düzeyi |\n| 16-100 | mg elementel demir/gün | Hematolojik yarar görülen doz aralığı, 6-8 hafta |\n| 0,49 (-0,09 ile 1,07) | SMD | VO2max; anlamlı değil |\n\n## Sınırlılıklar\n\n- Katılımcıların büyük çoğunluğu kadın; erkek basketbolcuya aktarımı sınırlı.\n- Kanıt kalitesi orta ile düşük arası (GRADE).\n- Tam metin okundu (PMC11127818)."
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
    "id": "spencer-1994",
    "title": "Inhibitory effects of zinc on magnesium balance and magnesium absorption in man.",
    "authors": [
      "Spencer H",
      "Norris C",
      "Williams D"
    ],
    "year": 1994,
    "type": "cohort",
    "doi": "10.1080/07315724.1994.10718438",
    "pmid": "7836627",
    "journal": "Journal of the American College of Nutrition",
    "population": "Yetişkin erkekler, metabolik araştırma ünitesinde üç grup (farklı kalsiyum alımlarıyla); örneklem sayısı özette yok",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Metabolik ünitede yatan erkeklerde yüksek dozda çinko eklenmesinin magnezyum emilimine ve magnezyum dengesine etkisi ölçüldü.\n- Üç grup birlikte değerlendirildiğinde yüksek çinko magnezyum emilimini ve dengesini anlamlı azalttı.\n- Tek tek gruplarda etki yalnız orta kalsiyum alımında anlamlıydı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 142 | mg/gün | Verilen çinko (çinko sülfat; yalnız özetten) |\n| 230 / 500 / 800 | mg/gün | Gruplardaki kalsiyum alımı (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Doz, ürünlerdeki olağan dozların çok üstünde.\n- Örneklem küçük; randomizasyon yok.\n- Yalnız özet okundu (tam metin kapalı)."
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
    "id": "stojanovic-2021",
    "title": "Vitamin D in Basketball Players: Current Evidence and Future Directions",
    "authors": [
      "Stojanović E",
      "Radovanović D",
      "Hew-Butler T",
      "Hamar D",
      "Jakovljević V"
    ],
    "year": 2021,
    "type": "meta-analysis",
    "doi": "10.1177/19417381211019343",
    "pmid": "34085865",
    "journal": "Sports Health: A Multidisciplinary Approach",
    "population": "Basketbolcular; 15 çalışma (yetersizlik yaygınlığı için 14 çalışma, 527 oyuncu)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Basketbolcularda D vitamini yetersizliği çok yaygın; yazarlar 25(OH)D'nin düzenli taranmasını öneriyor.\n- Takviye 25(OH)D düzeyini normal aralığa çıkarıyor; yüksek günlük doz artışı belirgin biçimde büyütüyor.\n- Takviyenin kemik sağlığı ve fiziksel performans üzerindeki olumlu etkisine dair veri az.\n- Vücut yağı arttıkça takviyeye 25(OH)D yanıtı zayıflıyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 77 (%95 GA 70-84) | % | Basketbolcularda D vitamini yetersizliği birleşik yaygınlığı |\n| 25,39 | nmol/L | 4000 IU/gün ve 4000 IU/hafta takviye ile 25(OH)D ortalama artışı |\n| 100,01 | nmol/L | 10.000 IU/gün takviye ile 25(OH)D ortalama artışı |\n| -0,80 | r | 25(OH)D değişimi ile vücut yağı arasındaki korelasyon |\n\n## Sınırlılıklar\n\n- Kanıt düzeyi 3; çalışma sayısı ve örneklemler küçük.\n- \"Yetersizlik\" eşiği özette verilmiyor; çalışmalar arasında tanım farklı olabilir.\n- Performans ve kemik sonuçları için birleştirilebilir veri az.\n- Yalnız özet okundu (PubMed özeti; açık erişim PMC9112709, tam metin indirilemedi)."
  },
  {
    "id": "stone-2002",
    "title": "Preliminary Comparison of Bromelain and Ibuprofen for Delayed Onset Muscle Soreness Management",
    "authors": [
      "Stone MB",
      "Merrick MA",
      "Ingersoll CD",
      "Edwards JE"
    ],
    "year": 2002,
    "type": "rct",
    "doi": "10.1097/00042752-200211000-00009",
    "pmid": "12466693",
    "journal": "Clinical Journal of Sport Medicine",
    "population": "Son 3 ayda üst vücut kuvvet antrenmanı yapmamış gönüllüler; 40 kişi alındı, 39'u tamamladı; sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Dirsek bükücü kaslarda eksantrik egzersizle gecikmiş kas ağrısı oluşturulmuş; bromelain, ibuprofen, plasebo ve kontrol grupları karşılaştırılmış.\n- Hiçbir ölçümde (ağrı, hareket açıklığı, kuvvet kaybı) gruplar arasında fark çıkmamış.\n- Bromelain de ibuprofen de bu modelde kas ağrısını veya işlev kaybını düzeltmemiş.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 300 | mg, günde 3 kez | Denenen bromelain dozu; etkisiz bulundu |\n\n## Sınırlılıklar\n\n- Küçük ve eski bir \"ön\" çalışma; tek kas grubu, antrenmansız kişiler.\n- Grup başına örneklem küçük; küçük etkileri saptama gücü düşük.\n- Yalnız özet okundu (PubMed özeti)."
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
    "id": "talebi-2024",
    "title": "The effects of coenzyme Q10 supplementation on biomarkers of exercise-induced muscle damage, physical performance, and oxidative stress: A GRADE-assessed systematic review and dose-response meta-analysis of randomized controlled trials",
    "authors": [
      "Talebi S",
      "Pourgharib Shahi MH",
      "Zeraattalab-Motlagh S",
      "Asoudeh F",
      "Ranjbar M",
      "Hemmati A"
    ],
    "year": 2024,
    "type": "meta-analysis",
    "doi": "10.1016/j.clnesp.2024.01.015",
    "pmid": "38479900",
    "journal": "Clinical Nutrition ESPEN",
    "population": "Yetişkinler; 28 randomize kontrollü çalışma, toplam 830 katılımcı (çoğu Asya'da yapılmış)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- CoQ10, egzersize bağlı kas hasarı belirteçlerini (CK, LDH, miyoglobin) ve lipid peroksidasyonunu (MDA) düşürüyor.\n- Total antioksidan kapasitede anlamlı değişiklik yok.\n- Etki doza bağlı: günlük doz arttıkça belirteçlerdeki düşüş de artıyor.\n- Fiziksel performans sonuçlarında anlamlı etki yok.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| -50,6 | IU/L | CK'deki ortalama fark, CoQ10'a karşı kontrol |\n| -52,1 | IU/L | LDH'deki ortalama fark |\n| -23,1 | IU/L CK, her 100 mg/gün için | Doz-yanıt eğimi |\n\n## Sınırlılıklar\n\n- Çalışmaların çoğu Asya'da yapılmış; yazarlar genellenebilirlik konusunda uyarıyor.\n- Yalnız kan belirteçleri; toparlanmanın işlevsel karşılığı (performans) gösterilmedi.\n- Yalnız özet okundu (PubMed özeti)."
  },
  {
    "id": "tarsitano-2024",
    "title": "Effects of magnesium supplementation on muscle soreness in different type of physical activities: a systematic review",
    "authors": [
      "Tarsitano MG",
      "Quinzi F",
      "Folino K",
      "Greco F",
      "Oranges FP"
    ],
    "year": 2024,
    "type": "systematic-review",
    "doi": "10.1186/s12967-024-05434-x",
    "pmid": "38970118",
    "journal": "Journal of Translational Medicine",
    "population": "4 çalışma, toplam 73 katılımcı (60 erkek, 13 kadın), 19-27 yaş; rekreasyonel koşucular ve takım sporcuları dahil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Yalnız magnezyumun tek başına verildiği, sağlıklı fiziksel aktif kişilerde kas ağrısını inceleyen çalışmalar tarandı; ölçütlere 4 çalışma uydu.\n- Çalışmalar magnezyumun kas ağrısını azalttığını, toparlanmayı ve performansı desteklediğini bildiriyor.\n- Dahil edilen çalışmalardan biri plasebosuz basketbol çalışması (cordova-2017); meta-analiz yapılmadı.\n- Yazarların zamanlama ve gereksinim üzerine önerileri bu kadar az veriyle güçlü değil.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 4 | çalışma | Dahil edilen çalışma sayısı (tam metin) |\n| 73 | kişi | Toplam katılımcı (tam metin) |\n\n## Sınırlılıklar\n\n- Çok az ve küçük çalışma; meta-analiz yok.\n- Çalışmaların biri kontrolsüz; formlar ve dozlar farklı.\n- Sonuç bölümü verinin taşıyabileceğinden iddialı.\n- Tam metin okundu (PMC11227245)."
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
    "id": "theuwissen-2013",
    "title": "Effect of low-dose supplements of menaquinone-7 (vitamin K2) on the stability of oral anticoagulant treatment: dose–response relationship in healthy volunteers",
    "authors": [
      "Theuwissen E",
      "Teunissen KJ",
      "Spronk HMH",
      "Hamulyák K",
      "Ten Cate H"
    ],
    "year": 2013,
    "type": "cohort",
    "doi": "10.1111/jth.12203",
    "pmid": "23530987",
    "journal": "Journal of Thrombosis and Haemostasis",
    "population": "Sağlıklı gönüllüler, n=18 (15'i hedef INR'ye ulaştı); 4 hafta asenokumarol (K vitamini antagonisti) sonrası artan dozda MK-7",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- K vitamini antagonisti (varfarin grubundan kan sulandırıcı) kullanan kişilerde günlük düşük doz MK-7 bile ilacın etkisini azaltabiliyor.\n- Günde 45 µg MK-7, grubun ortalama INR değerini (pıhtılaşma süresinin ölçüsü) yaklaşık %40 düşürdü.\n- 10 ve 20 µg/gün dozlar bile katılımcıların en az %40 ve %60'ında klinik olarak anlamlı INR düşüşüne yol açtı.\n- Yazarlar bu ilaçları kullananların MK-7 takviyesinden kaçınmasını öneriyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 10 / 20 / 45 | µg/gün | Sırayla verilen MK-7 dozları (her biri 2 hafta) |\n| 40 | % | 45 µg/gün ile grup ortalamasında INR düşüşü (yaklaşık) |\n| 40 / 60 | % | 10 / 20 µg/gün ile klinik olarak anlamlı INR düşüşü görülen katılımcı oranı (en az) |\n\n## Sınırlılıklar\n\n- Randomize olmayan, tek gruplu artan doz çalışması; kontrol grubu yok (bu yüzden `cohort` olarak sınıflandı).\n- Hasta değil, ilacı çalışma için kullanan sağlıklı gönüllüler; ilaç asenokumarol (varfarin değil, aynı grup).\n- İlk yazarın kurumu K vitamini üzerine çalışan bir Ar-Ge şirketi (VitaK); çıkar çatışması olasılığı.\n- Yalnız özet okundu (PubMed özeti)."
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
    "id": "trexler-2015",
    "title": "International society of sports nutrition position stand: Beta-Alanine",
    "authors": [
      "Trexler ET",
      "Smith-Ryan AE",
      "Stout JR",
      "Hoffman JR",
      "Wilborn CD",
      "Sale C"
    ],
    "year": 2015,
    "type": "position-stand",
    "doi": "10.1186/s12970-015-0090-y",
    "pmid": "26175657",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "Beta-alanin literatürünün derlemesi; sağlıklı bireyler, sporcular ve yaşlılar; tek bir örneklem yok",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Beta-alanin kastaki karnozini artırarak hücre içi asit tamponlamasına katkı veriyor; bu artış birkaç haftalık düzenli kullanım gerektiriyor.\n- Önerilen dozlarda sağlıklı kişilerde güvenli görünüyor; bildirilen tek yan etki karıncalanma (parestezi).\n- Karıncalanma, günlük dozu küçük porsiyonlara bölerek veya yavaş salımlı form kullanarak azaltılabiliyor; tek seferde büyük doz önerilmiyor.\n- Performans etkisi en çok 1-4 dakika süren, sonu açık işlerde belirgin; kuvvet ve uzun dayanıklılık için kanıt yetersiz.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 4-6 | g/gün | Önerilen günlük doz |\n| 2-4 | hafta (en az) | Performans etkisi için gereken en kısa kullanım süresi |\n| 4 | hafta | Karnozinin belirgin arttığı süre; başka takviyeyle birlikte kullanımda da en az bu süre |\n| 1,6 | g | Karıncalanmayı azaltmak için bölünmüş porsiyon büyüklüğü |\n| 1-4 | dk | Etkinin en belirgin olduğu iş süresi |\n\n## Sınırlılıklar\n\n- 10 yıldan eski; daha yeni bir ISSN, IOC veya ACSM beta-alanin görüşü bulunamadı.\n- Takım sporlarına özgü bir sonuç maddesi yok; tekrarlı sprint için daha yeni meta-analiz yarar göstermedi (liang-2026c).\n- Yazarlardan bazıları takviye endüstrisiyle bağlantılı.\n- Dozlar özetten alındı ve tam metinde aynı oldukları doğrulandı.\n- Tam metin okundu (PMC4501114)."
  },
  {
    "id": "van-der-beek-1994",
    "title": "Thiamin, riboflavin and vitamin B6: impact of restricted intake on physical performance in man",
    "authors": [
      "van der Beek EJ",
      "van Dokkum W",
      "Wedel M",
      "Schrijver J",
      "van den Berg H"
    ],
    "year": 1994,
    "type": "rct",
    "doi": "10.1080/07315724.1994.10718459",
    "pmid": "7706598",
    "journal": "Journal of the American College of Nutrition",
    "population": "24 sağlıklı erkek; 11 hafta kontrollü diyet; sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Çift kör, faktöriyel düzende B1, B2 ve B6 tek tek ya da birlikte kısıtlandı; diyet bu vitaminleri Hollanda önerilerinin en çok %55'i kadar sağladı, diğer vitaminler takviye edildi.\n- Kısıtlanan kişilerde kandaki vitamin düzeyleri ve enzim belirteçleri bozuldu; sağlığa zarar görülmedi.\n- Aerobik kapasite (VO2max), laktat birikme eşiği ve bu eşikteki oksijen kullanımı belirgin düştü.\n- Düşüş tek bir vitamine bağlanamadı; üç vitaminin benzer ama toplanmayan etkisi olduğu düşünüldü.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 11 | hafta | Kısıtlama süresi |\n| 55 | % | Diyetin B1, B2, B6'yı karşıladığı en yüksek oran (Hollanda önerilerine göre) |\n| 11,6 | % | VO2max düşüşü |\n| 7,0 | % | Laktat birikme eşiğinde (OBLA) düşüş |\n\n## Sınırlılıklar\n\n- Deneysel eksiklik modeli; takviyenin yeterli beslenen kişide yararını göstermez.\n- Küçük örneklem, sporcu olmayan erkekler; eski çalışma.\n- Yalnız özet okundu."
  },
  {
    "id": "van-der-merwe-2009",
    "title": "Three Weeks of Creatine Monohydrate Supplementation Affects Dihydrotestosterone to Testosterone Ratio in College-Aged Rugby Players",
    "authors": [
      "van der Merwe J",
      "Brooks NE",
      "Myburgh KH"
    ],
    "year": 2009,
    "type": "rct",
    "doi": "10.1097/JSM.0b013e3181b8b52f",
    "pmid": "19741313",
    "journal": "Clinical Journal of Sport Medicine",
    "population": "Üniversite çağında erkek ragbi oyuncuları, n=20; çift kör plasebo kontrollü çapraz desen, yarışma sezonunda",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Oyuncular 7 gün yükleme (25 g/gün kreatin, glikozla), ardından 14 gün sürdürme (5 g/gün) yaptı.\n- Testosteron değişmedi, ama daha güçlü etkili bir androjen olan DHT yüklemeden sonra belirgin arttı ve sürdürme döneminde de yüksek kaldı.\n- DHT/testosteron oranı da arttı; yazarlar kreatinin testosteronun DHT'ye dönüşümünü artırıyor olabileceğini öne sürüyor.\n- Saç ölçülmedi; \"kreatin saç döker\" iddiası bu hormon bulgusundan türetildi.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 20 | oyuncu | Örneklem |\n| 56 | % | Yüklemeden (7 gün) sonra DHT artışı |\n| 40 | % | Sürdürmeden (14 gün daha) sonra DHT'nin başlangıca göre yüksekliği |\n| 36 / 22 | % | DHT/testosteron oranı artışı: yükleme sonrası / sürdürme sonrası |\n| 25 | g/gün | Yükleme dozu (çalışma protokolü, öneri değil) |\n\n## Sınırlılıklar\n\n- Küçük örneklem, kısa süre; bulgu sonraki bir çalışmada (lak-2025, yüklemesiz) tekrar edilmedi.\n- DHT değerleri normal fizyolojik aralıkta kaldı (lak-2025 tam metnindeki aktarım).\n- Saç dökülmesi ölçülmedi.\n- Yalnız özet okundu (tam metin kapalı); sayılar yalnız özetten."
  },
  {
    "id": "van-hunsel-2025",
    "title": "Impact of Regulatory Action on Dose Maximalization for Vitamin B6 Dietary Supplements on the Reporting Pattern for Neuropathy",
    "authors": [
      "van Hunsel F",
      "Scholl J",
      "Vrolijk M",
      "Ekhart C"
    ],
    "year": 2025,
    "type": "cross-sectional",
    "doi": "10.1002/pds.70108",
    "pmid": "39888171",
    "journal": "Pharmacoepidemiology and Drug Safety",
    "population": "Hollanda farmakovijilans merkezi (Lareb) spontan bildirim sistemine 2023 sonuna kadar gelen B6 ve nöropati bildirimleri (224 bildirim); genel nüfus",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Hollanda, Ekim 2018'de takviyelerde günlük B6 dozunu en çok 21 mg ile sınırladı.\n- Bu düzenlemeden sonra çok yüksek dozlu nöropati bildirimleri neredeyse kayboldu; 2019'un ikinci yarısından itibaren bildirim sayısı azaldı.\n- Daha düşük dozlu ürünlerle ilişkilendirilen nöropati vakaları bildirilmeye devam ediyor.\n- Bildirilen günlük doz, kandaki B6 düzeyinin değişkenliğinin yalnız küçük bir kısmını açıklıyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 21 | mg/gün | Hollanda'nın 2018'de takviyeye getirdiği günlük azami B6 dozu (ulusal düzenleme, AB üst sınırı değil) |\n| 224 | bildirim | B6 ve nöropati bildirimleri (2023 sonuna kadar) |\n| 15 | % | Kan B6 düzeyindeki değişkenliğin bildirilen dozla açıklanan payı |\n\n## Sınırlılıklar\n\n- Spontan bildirimler; nedensellik kanıtlamaz, eksik ve seçici bildirim olabilir.\n- Sporcuya özgü değil.\n- Tam metin okundu (PMC11779544)."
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
    "id": "wall-2012",
    "title": "Acute pantothenic acid and cysteine supplementation does not affect muscle coenzyme A content, fuel selection, or exercise performance in healthy humans",
    "authors": [
      "Wall BT",
      "Stephens FB",
      "Marimuthu K",
      "Constantin-Teodosiu D",
      "Macdonald IA"
    ],
    "year": 2012,
    "type": "rct",
    "doi": "10.1152/japplphysiol.00807.2011",
    "pmid": "22052867",
    "journal": "Journal of Applied Physiology",
    "population": "8 sağlıklı genç erkek (ortalama yaş ~23); sporcu değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Bir hafta boyunca yüksek doz pantotenik asit ve sistein ile kastaki koenzim A (enerji üretiminde gereken yardımcı molekül) artırılmaya çalışıldı; çift kör, plaseboyla, sıralı tasarım.\n- Takviye dinlenmedeki kas koenzim A düzeyini değiştirmedi.\n- Yüksek tempolu bisiklet sırasında yakıt kullanımı (yağ / karbonhidrat), kas metabolitleri ve iş çıktısı plaseboyla aynı kaldı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 1,5 | g/gün | Pantotenik asit dozu (aynı miktarda sisteinle birlikte, 1 hafta) |\n| 8 | kişi | Katılımcı sayısı |\n\n## Sınırlılıklar\n\n- Çok küçük örneklem ve kısa süre; sporcu değil.\n- Pantotenik asit sisteinle birlikte verildi; tek başına etkisi ayrılamaz.\n- Yalnız özet okundu."
  },
  {
    "id": "walsh-2019",
    "title": "Nutrition and Athlete Immune Health: New Perspectives on an Old Paradigm",
    "authors": [
      "Walsh NP"
    ],
    "year": 2019,
    "type": "narrative-review",
    "doi": "10.1007/s40279-019-01160-3",
    "pmid": "31691927",
    "journal": "Sports Medicine",
    "population": "Sporcu bağışıklığı ve beslenme üzerine uzman derlemesi; sporcular",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Bağışıklığı \"güçlendirme\" amacıyla kullanılan takviyelerin sporcularda yararı sınırlı; antrenmanın bağışıklığı baskıladığına dair eski görüşün kanıtı zayıf.\n- Belirgin çinko eksikliği bağışıklığı azaltır; dengeli beslenme bu yüzden temel.\n- Yazar, soğuk algınlığı başladığında kısa süreli çinko pastili kullanımını bu genel kuralın istisnası sayıyor.\n- Piyasadaki birçok pastilde çinko çok az ya da emilimi bozan katkılar var.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 75 | mg/gün | Aktarılan meta-analizde pastillerle alınan elementel çinko (tam metin) |\n| yaklaşık 3 gün (%33) | süre | Belirtiler başladıktan sonraki 24 saat içinde başlanınca soğuk algınlığı süresindeki kısalma, aktarılan meta-analiz (tam metin) |\n\n## Sınırlılıklar\n\n- Uzman derlemesi; sistematik değil.\n- Gatorade Sports Science Institute uzman paneli sunumuna dayanıyor; GSSI toplantı masrafı ve yazım ücreti ödedi.\n- Tam metin okundu (PMC6901425)."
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
    "id": "wang-2017",
    "title": "The effect of magnesium supplementation on muscle fitness: a meta-analysis and systematic review",
    "authors": [
      "Wang R",
      "Chen C",
      "Liu W",
      "Zhou T",
      "Xun P",
      "He K"
    ],
    "year": 2017,
    "type": "meta-analysis",
    "doi": "10.1684/mrh.2018.0430",
    "pmid": "29637897",
    "journal": "Magnesium Research",
    "population": "14 RCT; sporcu veya fiziksel olarak aktif 215 kişi (yaş ort. 24,9), antrenmansız sağlıklı 95 kişi, yaşlı veya alkol bağımlısı 232 kişi",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Magnezyum takviyesinin kas kuvveti ve gücüne olumlu etkisi yaşlılarda ve alkol bağımlılarında daha belirgin.\n- Sporcularda ve aktif kişilerde (magnezyum durumu görece iyi olanlarda) belirgin bir yarar görülmedi.\n- Yazarlar faydanın asıl olarak magnezyum eksikliği olanlarda beklenebileceğini söylüyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0,87 (-0,12 ile 1,86) | WMD | Kas kuvveti; anlamlı değil |\n| 3,28 (-14,94 ile 21,50) | WMD | Kas gücü; anlamlı değil |\n\n## Sınırlılıklar\n\n- Sabit etkiler modeli; çalışmalar arasında popülasyon ve ölçüm farklı.\n- Sporcu alt grubunun ayrı etki büyüklüğü özette verilmiyor.\n- Yalnız özet okundu (PubMed özeti)."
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
    "id": "wilborn-2004",
    "title": "Effects of Zinc Magnesium Aspartate (ZMA) Supplementation on Training Adaptations and Markers of Anabolism and Catabolism",
    "authors": [
      "Wilborn CD",
      "Kerksick CM",
      "Campbell BI",
      "Taylor LW",
      "Marcello BM",
      "Rasmussen CJ"
    ],
    "year": 2004,
    "type": "rct",
    "doi": "10.1186/1550-2783-1-2-12",
    "pmid": "18500945",
    "journal": "Journal of the International Society of Sports Nutrition",
    "population": "Direnç antrenmanlı erkekler, n=42; çift kör, plasebo kontrollü, 8 hafta standart direnç antrenmanı",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- 8 hafta ticari bir ZMA ürünü, plaseboya göre toplam ve serbest testosteronu, IGF-1'i, kortizolü, vücut kompozisyonunu, 1-RM kuvvetini, kas dayanıklılığını ve anaerobik kapasiteyi değiştirmedi.\n- Serum çinkosu biraz arttı ama fark istatistiksel olarak anlamlı değildi.\n- Yazarlar, sporcuların çoğunun çinko ve magnezyumu besinlerle yeterince aldığını ve eksikliği olmayanlarda ZMA'nın antrenman uyumunu artırmadığını vurguluyor.\n- Daha önce testosteron artışı bildiren tek çalışmanın sonucu bu denemede tekrarlanmadı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 30 | mg | Günlük çinko (monometiyonin ve aspartat), yatmadan 30-60 dk önce 4 kapsül (tam metin, yöntem) |\n| 450 | mg | Günlük magnezyum (aspartat) (tam metin, yöntem) |\n| 11 | mg | Günlük B6 vitamini (tam metin, yöntem) |\n| 0,50 | p | Toplam testosteron değişimi, ZMA ile plasebo arasında fark yok (tam metin, sonuçlar) |\n| 11-17 | % | Serum çinkosundaki anlamsız artış (özet; p=0,12) |\n\n## Sınırlılıklar\n\n- Kullanılan ürün saf ZMA değil: tam metne göre her günlük dozda mucuna pruriens tohumu (L-Dopa için standardize) ve 20-hidroksiekdison içeren bitkisel bir karışım da vardı; sonuç yalnız bu ürün için geçerli.\n- Çalışma, ürünü satan firmanın araştırma hibesiyle finanse edildi; yazarlar verilerin bağımsız toplandığını ve analiz edildiğini belirtiyor.\n- Katılımcılarda başlangıçta çinko veya magnezyum eksikliği hedeflenmedi; eksikliği olan sporcuya genellenemez.\n- Örneklem küçük ve çalışma eski.\n- Tam metin okundu (PMC2129161); yöntem, sonuçlar ve tartışmanın ilgili bölümleri hedefli okundu."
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
    "id": "witkowski-2011",
    "title": "Methods of assessment of magnesium status in humans: a systematic review",
    "authors": [
      "Witkowski M",
      "Hubert J",
      "Mazur A"
    ],
    "year": 2011,
    "type": "systematic-review",
    "doi": "10.1684/mrh.2011.0292",
    "pmid": "22064327",
    "journal": "Magnesium Research",
    "population": "Sağlıklı insanlarda magnezyum takviyesi ve kısıtlaması çalışmaları; 21 yayın, 20 aday gösterge",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Magnezyum durumunu gösterdiği öne sürülen 20 farklı ölçüm, takviye ve kısıtlama deneylerinde sistematik olarak değerlendirildi.\n- Serum/plazma magnezyumu, kırmızı kan hücresi magnezyumu ve idrarla magnezyum atılımı beslenme değişikliğine yanıt verdi.\n- Diğer göstergeler için sonuç çıkaracak kadar veri yoktu; çalışmaların çoğu takviye çalışmasıydı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 21 | yayın | Dahil edilen yayın sayısı (yalnız özetten) |\n| 20 | gösterge | Değerlendirilen aday gösterge sayısı (yalnız özetten) |\n\n## Sınırlılıklar\n\n- Tarama 2008'de bitiyor.\n- Sporcu ya da yoğun terleyen kişiler ayrıca incelenmedi.\n- Yalnız özet okundu (tam metin kapalı)."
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
    "id": "yaghoobi-2026",
    "title": "Effects of LC n-3 PUFA Supplementation on Muscle Pain, Function, and Damage Markers in Healthy Young to Middle-Aged Adults Following Acute or Chronic Exercise: A Systematic Review and Meta-Analysis of Randomized Controlled Trials",
    "authors": [
      "Yaghoobi E",
      "Pashaei F",
      "Allsopp GL",
      "Retallack M",
      "Charalambous N"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.3390/nu18091447",
    "pmid": "42124047",
    "journal": "Nutrients",
    "population": "Sağlıklı genç ve orta yaşlı yetişkinler (antrenmanlı ve antrenmansız); sistematik derlemede 43 çalışma, meta-analizde 9 plasebo kontrollü eksantrik egzersiz RCT'si",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Kas hasarı yaratan eksantrik egzersiz modellerinde omega-3 (EPA + DHA), plaseboya göre gecikmiş kas ağrısını (DOMS) orta düzeyde, CK'yı küçük-orta düzeyde azalttı; kuvvet ve hareket açıklığı en kötü anda daha iyi korundu.\n- 43 çalışmanın tümüne bakıldığında sonuçlar tutarsız (\"belirsiz\"); çalışmaların çoğu küçük ve yöntem sorunları taşıyor.\n- Dozlar (günde birkaç on mg'dan 6 g'a kadar) ve süreler (aynı gün ile 10 hafta arası) o kadar farklı ki etkili doz ya da süre çıkarılamadı.\n- Yazarlar gelecekteki çalışmaların başlangıç omega-3 durumunu (omega-3 indeksi) ölçmesini öneriyor; mevcut çalışmaların çoğu ölçmemiş.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| -0,75 (GA -1,14 / -0,36) | Hedges g | DOMS, 9 eksantrik egzersiz RCT'si, plaseboya göre (tam metin) |\n| -0,40 (GA -0,70 / -0,10) | Hedges g | CK, plaseboya göre; heterojenlik yok (tam metin) |\n| 0,45 (GA 0,07 / 0,83) | Hedges g | En kötü andaki kas kuvveti (tam metin) |\n| 9 / 43 | çalışma | Meta-analize giren / sistematik derlemedeki çalışma sayısı (tam metin) |\n| 18,8 mg - 6,4 g | /gün EPA + DHA | Çalışmalarda denenen doz aralığı (öneri değil) (tam metin) |\n\n## Sınırlılıklar\n\n- Etki laboratuvarda kas hasarı yaratılan modellerde; elit sporcu ve maç / antrenman yükü altında doğrudan ölçülmedi.\n- Meta-analiz yalnız 9 küçük RCT'ye dayanıyor; DOMS'ta orta heterojenlik (I² %45).\n- Yazarlardan biri omega-3 indeksi test şirketiyle ücretli hizmet ilişkisi ve bir kril yağı üreticisinden ürün / plasebo desteği beyan ediyor.\n- Tam metin okundu (PMC13165459)."
  },
  {
    "id": "zdzieblik-2017",
    "title": "Improvement of activity-related knee joint discomfort following supplementation of specific collagen peptides",
    "authors": [
      "Zdzieblik D",
      "Oesser S",
      "Gollhofer A",
      "König D"
    ],
    "year": 2017,
    "type": "rct",
    "doi": "10.1139/apnm-2016-0390",
    "pmid": "28177710",
    "journal": "Applied Physiology, Nutrition, and Metabolism",
    "population": "Sporda fonksiyonel diz ağrısı olan genç sporcular, n=139; 12 hafta",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Sporda diz ağrısı yaşayan genç sporcularda 12 hafta kolajen peptidi, aktivite sırasındaki ağrıyı plaseboya göre biraz daha fazla azalttı; hekim değerlendirmesi de aynı yöndeydi.\n- Dinlenme sırasındaki ağrıda gruplar arası fark yoktu.\n- Kolajen grubunda ek tedavi (ör. fizyoterapi) kullanımı azaldı.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 5 | g/gün | Kolajen peptidi dozu (yalnız özetten) |\n| 12 | hafta | Takviye süresi (yalnız özetten) |\n| 19,5 / 13,9 | VAS puanı | Aktivite sırasındaki ağrı azalması: kolajen / plasebo (p = 0,046; ölçek özette belirtilmemiş; yalnız özetten) |\n\n## Sınırlılıklar\n\n- Fark küçük ve istatistiksel sınırda (p = 0,046); klinik önemi belirsiz.\n- Yazarlardan biri Collagen Research Institute'ten (Kiel; üretici bağlantılı).\n- Elit sporcu değil; performans ve sakatlık ölçülmedi.\n- Düzeltme (erratum) yayımlandı: 10.1139/apnm-2017-0693; geri çekme değil.\n- Yalnız özet okundu (tam metin kapalı)."
  },
  {
    "id": "zhang-2019",
    "title": "Effect of vitamin D supplementation on upper and lower limb muscle strength and muscle power in athletes: A meta-analysis",
    "authors": [
      "Zhang L",
      "Quan M",
      "Cao ZB"
    ],
    "year": 2019,
    "type": "meta-analysis",
    "doi": "10.1371/journal.pone.0215826",
    "pmid": "31039170",
    "journal": "PLOS ONE",
    "population": "Sporcular; 8 RCT, 284 sporcu",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- D vitamini takviyesi sporcularda genel kas kuvvetini değiştirmiyor.\n- Alt ekstremite kuvvetinde küçük-orta düzeyde bir artış görülüyor; üst ekstremite ve sıçrama gücünde etki yok.\n- Salonda antrenman yapan sporcularda etki daha belirgin.\n- Sporcular için en uygun 25(OH)D düzeyi tanımlanmış değil.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0,05 (-0,39 ile 0,48) | SMD | Genel kas kuvveti; anlamlı değil |\n| 0,55 (0,12 ile 0,98) | SMD | Alt ekstremite kuvveti |\n| 0,05 (-0,24 ile 0,34) | SMD | Patlayıcı güç (dikey sıçrama); anlamlı değil |\n| 0,48 (0,06 ile 0,90) | SMD | Salon sporcuları alt grubu |\n| 29-93 | nmol/L | Dahil edilen çalışmalarda başlangıç 25(OH)D aralığı (tam metin) |\n\n## Sınırlılıklar\n\n- Örneklem küçük; kuvvet ölçüm protokolleri çalışmalar arasında farklı.\n- Doz protokolleri çok çeşitli (tam metin tablosunda haftalık ve günlük dozlar karışık).\n- Tam metin okundu (PMC6490896)."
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
  },
  {
    "id": "zhu-2026",
    "title": "Does chronic polyphenol supplementation modify resistance training-induced strength and muscle morphology adaptations in adults? A systematic review and multilevel meta-analysis of randomized controlled trials",
    "authors": [
      "Zhu Y",
      "Shi N",
      "Wang C",
      "Yan J",
      "Chen H"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.3389/fnut.2026.1906384",
    "pmid": "42729406",
    "journal": "Frontiers in Nutrition",
    "population": "Yapılandırılmış kuvvet antrenmanı yapan yetişkinler; 11 RCT (360 kişi); sporcuya özgü değil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Uzun süreli polifenol takviyesi (bitkisel antioksidan bileşikler; ör. vişne, kakao, yeşil çay özleri), kuvvet antrenmanıyla gelen kuvvet artışına küçük ve istatistiksel olarak belirsiz bir katkı gösterdi.\n- Yağsız kütle ve doğrudan kas yapısı ölçümlerinde etki sıfıra yakın.\n- Yani polifenoller kuvvet antrenmanı uyumunu belirgin biçimde ne artırıyor ne de azaltıyor; kanıt kesinliği düşük-çok düşük.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0,25 (%95 GA -0,01 ile 0,51) | Hedges g | Kuvvet uyumu; anlamlı değil (8 çalışma kümesi, 257 kişi) |\n| 0,13 (%95 GA -0,07 ile 0,33) | Hedges g | Yağsız kütle / kas miktarı; anlamlı değil |\n| 11 | RCT | Dahil edilen çalışma sayısı |\n\n## Sınırlılıklar\n\n- Az sayıda çalışma; polifenol türleri ve dozları çok farklı.\n- Sporcu ve takım sporu popülasyonu yok.\n- Tam metin okundu (PMC13562237)."
  },
  {
    "id": "zhu-2026b",
    "title": "Effects of Withania somnifera (L.) Dunal (Ashwagandha) on cognitive and physical function in adults: a systematic review and meta-analysis",
    "authors": [
      "Zhu X",
      "Zeng Q",
      "Lei Y",
      "Xu D"
    ],
    "year": 2026,
    "type": "meta-analysis",
    "doi": "10.3389/fphar.2026.1799467",
    "pmid": "42199854",
    "journal": "Frontiers in Pharmacology",
    "population": "Yetişkinler; 20 randomize kontrollü çalışma, toplam 1.249 katılımcı (testosteron analizindeki çalışmaların çoğu Hindistan'da, 30-75 yaş erkekler)",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Ashwagandha kanda testosteronu plaseboya göre küçük ölçüde artırıyor; bu sonucun kesinliği orta düzeyde.\n- Kas kuvvetinde ortalama bir artış görünüyor ama kanıt kesinliği düşük; antrenmanlı kişilerdeki daha büyük etki yalnız iki çalışmaya dayanıyor.\n- Vücut ağırlığı ve yağ oranında etki yok.\n- Bellek ve dikkat gibi bilişsel ölçümlerde küçük-orta iyileşmeler bildiriliyor.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| 0,33 (95% GA 0,13-0,54) | SMD | Testosteron; 7 RCT, 488 kişi; GRADE orta (tam metin) |\n| 0,58 (95% GA 0,12-1,04) | SMD | Kas kuvveti; 4 RCT; GRADE düşük (tam metin) |\n| 2 | çalışma | Fiziksel olarak aktif kişilerde kuvvet alt grubu (SMD 1,03) (tam metin) |\n| 225-675 | mg/gün | Çalışmalarda kullanılan ekstre dozları; en sık 600 mg/gün, 8 hafta (tam metin) |\n\n## Sınırlılıklar\n\n- Testosteron çalışmalarının katılımcıları çoğunlukla orta yaşlı, stresli ya da fazla kilolu erkekler; genç elit sporcu yok.\n- Hiçbir çıktıda 10 çalışma olmadığından yayın yanlılığı test edilemedi.\n- Ekstre türleri, bitki kısmı ve withanolid içeriği çalışmalar arasında farklı; bazı çalışmalar içeriği bildirmemiş.\n- Dahil edilen RCT'lerin önemli bir kısmı ticari ekstrelerle yapılmış; yazarlar kendileri için çıkar çatışması beyan etmemiş.\n- Tam metin okundu (PMC13199302)."
  },
  {
    "id": "zoller-2004",
    "title": "Iron supplementation in athletes—first do no harm",
    "authors": [
      "Zoller H",
      "Vogel W"
    ],
    "year": 2004,
    "type": "narrative-review",
    "doi": "10.1016/j.nut.2004.04.006",
    "pmid": "15212743",
    "journal": "Nutrition",
    "population": "Sporcularda demir takviyesi üzerine derleme; elit sporcu gözlemleri dahil",
    "summary": "## Ne söylüyor (kendi cümlelerimizle)\n\n- Demir takviyesi genelde performansı artırmıyor, ama elit sporcularda yaygın kullanılıyor.\n- Egzersizin kendisi hemoglobin ve ferritini düşürerek eksikliği taklit edebiliyor; gerçek eksikliği ayırmak için ek testler gerekebiliyor.\n- Uzun süre demir kullanan elit sporcularda vücut demir depolarının arttığı sık görülüyor.\n- Gelişigüzel takviye, kalıtsal hemokromatoz yatkınlığı olanlarda demir birikimine yol açabilir ve çölyak ya da kolon kanseri gibi altta yatan hastalıkları maskeleyebilir.\n\n## Uygulamada kullanılan sayılar\n\n| Değer | Birim | Bağlam / koşul |\n|---|---|---|\n| ~1 | % | Kuzey Avrupa kökenlilerde HFE C282Y homozigotluğu sıklığı (gereksiz takviye riski bağlamı) |\n\n## Sınırlılıklar\n\n- Eski ve sistematik olmayan derleme.\n- Yalnız özet okundu (PubMed özeti)."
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
    "id": "takviye-alfa-lipoik-asit",
    "module": "takviye-katalog",
    "description": "Alfa lipoik asit: sınırlı kanıt (sporcuda yalnız küçük çalışmalar), güvenlik notu (insülin otoimmün sendromu). Kıyas yok; EFSA güvenli bir doz eşiği belirleyemedi.",
    "value": {
      "name": "Alfa lipoik asit",
      "aliases": [
        "ala",
        "lipoik asit",
        "tiyoktik asit",
        "alpha lipoic acid"
      ],
      "evidence": "limited",
      "units": [
        "mg"
      ],
      "findings": [
        {
          "tone": "mixed",
          "text": "Sporcuda sistematik derleme yok, yalnız birkaç küçük çalışma var. Antrenmanlı 17 erkekte yoğun bir antrenman haftasında squat kuvvetinin düşmesini önledi, ama kas hasarı belirteçlerinde gruplar arası fark anlamlı değildi.",
          "sources": [
            "isenmann-2020",
            "gonzalez-2026"
          ]
        },
        {
          "tone": "negative",
          "text": "Antrenmanlı bisikletçilerde 4 hafta ALA ve L-karnitin birlikte aerobik ve anaerobik performansı ve sıçramayı değiştirmedi. ISSN de performans ve antioksidan etkisi için kanıtı zayıf buluyor.",
          "sources": [
            "derozas-2025",
            "gonzalez-2026"
          ]
        },
        {
          "tone": "info",
          "text": "Çoğu metabolik risk taşıyan yetişkinlerde insülin direncini ve açlık kan şekerini küçük ölçüde düşürdü (açlık şekerinde ortalama 5,28 mg/dL); sağlıklı genç sporcuda anlamı bilinmiyor. Şeker düşüren ilaç kullanılıyorsa doktorla konuşulmalı.",
          "sources": [
            "mohammadi-2026"
          ]
        },
        {
          "tone": "safety",
          "text": "Avrupa Gıda Güvenliği Otoritesi'ne (EFSA) göre ALA, belirli genetik yapıdaki kişilerde ağır kan şekeri düşmelerine yol açan insülin otoimmün sendromu riskini artırıyor; bu kişiler testsiz belirlenemiyor ve güvenli bir doz eşiği yok. Terleme, titreme, baş dönmesi veya bayılma olursa ALA bırakılır ve doktora gidilir; bildirilen vakalar bırakınca düzeldi.",
          "sources": [
            "efsa-2021-ala"
          ]
        }
      ],
      "upper_not_set": {
        "sources": [
          "efsa-2021-ala"
        ]
      }
    },
    "appliesTo": "Ben → Takviyelerim, bulgular (karar 0062)",
    "notes": "Egzersiz / sporcuda alfa lipoik asit sistematik derlemesi bulunamadı (inbox 2026-12-03; 2026-12-06 iki ayrı PubMed sorgusuyla yeniden doğrulandı). Kanıt sınıfı no_benefit'ten limited'a çekildi: 'yarar yok' gösterilmedi, kanıt yetersiz (bir küçük olumlu toparlanma çalışması, bir olumsuz performans çalışması). upper_not_set: EFSA (efsa-2021-ala) insülin otoimmün sendromu için doz eşiği belirlenemez diyor; EFSA tam metninde alıntılanan Danimarka DTU'nun 42 mg/gün değeri (sıçan verisi) EFSA'nın kendi değeri değil ve DOI'li birincil yayını yok, kullanılmadı. Sporcuda ALA'nın antrenman uyumuna etkisini ölçen insan çalışması yok (yalnız sıçanda E vitamini + ALA ile mitokondri biyogenezinde azalma, yedekte).",
    "sources": [
      "isenmann-2020",
      "gonzalez-2026",
      "derozas-2025",
      "mohammadi-2026",
      "efsa-2021-ala"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-antioksidan-adaptasyon",
    "module": "takviye-sayfa",
    "description": "Takviyelerim sayfasında, listede antioksidan grubundan bir kalem (C vitamini, E vitamini, koenzim Q10, alfa lipoik asit, vişne / polifenol, NAC) varken gösterilecek not: kronik yüksek doz antioksidan antrenman uyumunu körleştirebilir, ama etki bileşiğe göre değişir. C + E vitamini dayanıklılıkta hücresel uyumu, kuvvet antrenmanında kas büyümesini azaltabilir; CoQ10 için yoğun sprint antrenmanında küçük bir olumsuz sinyal var; polifenoller kuvvet uyumunu belirgin değiştirmiyor; NAC performansı artırmıyor. Takviye hedefe (toparlanma mı uyum mu) ve sezon dönemine göre düşünülür.",
    "value": {
      "items": [
        "takviye-c-vitamini",
        "takviye-e-vitamini",
        "takviye-koenzim-q10",
        "takviye-alfa-lipoik-asit",
        "takviye-visne"
      ]
    },
    "appliesTo": "Koç: takviye sorusu ve \"Listemi yorumla\" (takviye kapsamı). Takviyelerim sayfa notu olarak gösterimi Takviyelerim tasarım işinde (karar 0062 eki, 2026-12-06).",
    "notes": "Kalem bulguları aynı uyarıyı tek tek taşıyor; bu kural birden fazla antioksidan aynı listede olduğunda tekrarı tek nota toplamak ve katalogda kalemi olmayan polifenol / NAC verisine yer açmak için. Sayfa notu istenmezse zhu-2026 ve martinez-negrin-2020, vişne kaleminin (takviye-visne, başka konu) bulgularına önerilebilir; rhodes-2017 ancak NAC kalemi açılırsa kullanılır.",
    "sources": [
      "gonzalez-2026",
      "paulsen-2014",
      "clifford-2019",
      "dutra-2020",
      "malm-1997",
      "zhu-2026",
      "martinez-negrin-2020",
      "rhodes-2017"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-ashwagandha",
    "module": "takviye-katalog",
    "description": "Ashwagandha: sınırlı kanıt; sporcuda performans faydası tutarsız, güvenlik notları (karaciğer, tiroid, düzenleyici kısıtlar, ürün kalitesi). Doz kıyası meta-analizde en iyi desteklenen 500-600 mg/gün ekstre (doz analizi hipotez üretici, dozlar arası fark anlamlı değil; öneri değil).",
    "value": {
      "name": "Ashwagandha",
      "aliases": [
        "withania",
        "hint ginsengi",
        "ashwaganda"
      ],
      "evidence": "limited",
      "units": [
        "mg"
      ],
      "range": {
        "bands": [
          {
            "min": 500,
            "max": 600,
            "unit": "mg"
          }
        ],
        "basis": "studied",
        "sources": [
          "li-2026"
        ]
      },
      "findings": [
        {
          "tone": "mixed",
          "text": "Karışık gruplarda ortalama küçük-orta bir performans artışı görülüyor, en tutarlısı aerobik dayanıklılıkta; ama her durumda beklenmemeli. Kuvvet antrenmanına ek yararı kanıtlanmadı.",
          "sources": [
            "li-2026",
            "lee-2026"
          ]
        },
        {
          "tone": "mixed",
          "text": "Takım sporcularında 42 günlük sezon öncesi çalışmada kuvvet, kavrama ve koşu dayanıklılığı testlerinin çoğunda plasebodan fark çıkmadı. Yalnız erkeklerde dikey sıçramada küçük fark (+3,2 cm'e karşı -2,5 cm) ve kadınlarda hissedilen toparlanmada iyileşme görüldü; ürün üreticiden geldi.",
          "sources": [
            "coope-2026b"
          ],
          "sport": [
            "basketbol"
          ]
        },
        {
          "tone": "negative",
          "text": "Milli takım güreşçilerinde 8 haftalık kullanım, spora özgü dayanıklılık ve tepki süresinde antrenmanın sağladığının ötesinde ek fayda sağlamadı.",
          "sources": [
            "gierczuk-2025"
          ]
        },
        {
          "tone": "mixed",
          "text": "Testosteronu biraz artırıyor, ama çalışmaların çoğu orta yaşlı erkeklerde; takım sporcularında ölçülen tek çalışmada değişmedi. Bu artış kas ya da performans kazancının kanıtı değil.",
          "sources": [
            "zhu-2026b",
            "coope-2026b"
          ]
        },
        {
          "tone": "info",
          "text": "Stres hormonu kortizolü düşürüyor ve düşüş dozla büyüyor. Takım sporcularında, plasebo grubunda yoğun hazırlık döneminde görülen stres hormonu artışı ashwagandha grubunda görülmedi.",
          "sources": [
            "fornalik-2026",
            "rajaie-2026",
            "coope-2026b"
          ]
        },
        {
          "tone": "mixed",
          "text": "Uykuda küçük iyileşme; etki 600 mg/gün ve üstünde ve en az 8 haftada daha belirgin. Sporcu çalışması değil.",
          "sources": [
            "cheah-2021"
          ]
        },
        {
          "tone": "safety",
          "text": "Kullanıma başladıktan haftalar sonra, saf ürünlerle de karaciğer hasarı bildirildi; önceden karaciğer hastalığı olan 3 hasta öldü. Çalışmalarda 180 güne kadar normal kalan kan değerleri bu nadir hasarı dışlamaz; sarılık veya geçmeyen kaşıntıda kullanım bırakılıp doktora gidilmeli.",
          "sources": [
            "bjornsson-2020",
            "philips-2023",
            "coope-2026"
          ]
        },
        {
          "tone": "safety",
          "text": "Tiroid hormonu T4'ü biraz artırabiliyor (ortalama 0,61 µg/dL), ama bu etki henüz kesin değil. Tiroid hastalığı olan ya da tiroid ilacı kullananlar doktora danışmalı.",
          "sources": [
            "fornalik-2026",
            "rajaie-2026"
          ]
        },
        {
          "tone": "info",
          "text": "Danimarka 2023'te takviyelerde yasakladı; Hollanda kullanılmamasını, Fransa tiroid, karaciğer ya da kalp hastalığı olanlara ve sakinleştirici ilaç kullananlara kullanmamayı önerdi. AB'de yasağa götürebilecek süreç önerildi; ABD'de takviye olarak satılıyor.",
          "sources": [
            "brendler-2025"
          ]
        },
        {
          "tone": "safety",
          "text": "İncelenen 25 üründen yalnız 10'u iki resmi kalite standardını birden karşıladı; çoğunda kök yerine kısmen, bazen etikette yazmayan yaprak vardı. İçeriği bağımsız test edilmiş ürün, etiketle kutunun uyuşma ihtimalini artırır.",
          "sources": [
            "avula-2025"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "notes": "Basketbolcuda çalışma yok; takım sporu bulgusu rugby / sutopu / futbol oyuncularından (coope-2026b). Sporcuda uykuyu ölçen sistematik derleme yok. Performans RCT'lerinin çoğu iki ticari ekstreyle (KSM-66, Sensoril) ve üretici ürünü ya da fonuyla yapılmış; fon etkisini ölçen ayrı yayın bulunamadı. WADA listesinde değil; ashwagandha ürünlerinde yasaklı madde kontaminasyonunu ölçen çalışma bulunamadı, genel takviye kontaminasyon riski geçerli. Sedatif, tiroid ilacı veya bağışıklık baskılayıcıyla klinik etkileşim çalışması yok; sedatif uyarısı ANSES'ten (brendler-2025 üzerinden). brendler-2025 yalnız olgusal düzenleyici bilgi için kullanılır (yazar bağlantıları kaynak dosyasında). fornalik-2026, rajaie-2026, gierczuk-2025 ve avula-2025 sayıları yalnız özetten (inbox 2026-12-06).",
    "sources": [
      "li-2026",
      "lee-2026",
      "coope-2026b",
      "gierczuk-2025",
      "zhu-2026b",
      "fornalik-2026",
      "rajaie-2026",
      "cheah-2021",
      "bjornsson-2020",
      "philips-2023",
      "coope-2026",
      "brendler-2025",
      "avula-2025"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-b-kompleks",
    "module": "takviye-katalog",
    "description": "B kompleks: beslenmesi yeterli olanda yarar gösterilmedi; eksiklik performansı bozar. Kıyas dozu girilen bileşenlerde (B1, B2, B3 iki form, B5, B6, folik asit, biotin, B12); üst sınırı olanlar B3, B6 ve folik asit.",
    "value": {
      "name": "B kompleks",
      "aliases": [
        "b vitamini",
        "b complex"
      ],
      "evidence": "no_benefit",
      "units": [],
      "components": [
        "b1-vitamini",
        "b2-vitamini",
        "nikotinamid",
        "nikotinik-asit",
        "b5-vitamini",
        "b6-vitamini",
        "folat",
        "biotin",
        "b12-vitamini"
      ],
      "findings": [
        {
          "tone": "info",
          "text": "11 hafta boyunca B1, B2 ve B6'yı ihtiyacın yaklaşık yarısı kadar alan erkeklerde aerobik kapasite (VO2max) %11,6 düştü: eksiklik performansı bozar. Bu, yeterli beslenen kişide takviyenin performansı artırdığı anlamına gelmez.",
          "sources": [
            "van-der-beek-1994"
          ]
        },
        {
          "tone": "negative",
          "text": "Yeterli beslenen kişide B vitamini takviyesi performansı artırmıyor; eksikliği olmayanlarda B12 ve B kompleks zihinsel performansı ve ruh halini de iyileştirmedi (16 çalışma, 6276 kişi). Sporcuda B vitamini takviyesini inceleyen sistematik derleme yok.",
          "sources": [
            "lukaski-2004",
            "markun-2021"
          ]
        },
        {
          "tone": "info",
          "text": "Enerji içeceklerinin etkisi kafein ve şekerden gelir; içerdikleri yüksek doz B vitaminlerinin performansa katkısı gösterilmedi.",
          "sources": [
            "jagim-2023"
          ]
        },
        {
          "tone": "safety",
          "text": "Birleşik ürünlerde B6 yüksek olabilir; B6'nın üst sınırı 12 mg/gün ve daha düşük dozlu ürünlerle de sinir hasarı bildirimleri var.",
          "sources": [
            "efsa-2023-b6",
            "van-hunsel-2025"
          ]
        },
        {
          "tone": "safety",
          "text": "Etikette 'niasin' nikotinik asit ise AB üst sınırı 10 mg/gün, nikotinamid ise 900 mg/gün; formu girersen doğru sınırla kıyaslanır.",
          "sources": [
            "efsa-2014-niasin"
          ]
        },
        {
          "tone": "safety",
          "text": "Biotin içeren ürünler (bir çalışmada günde 10 mg) tiroid, D vitamini ve ferritin gibi kan testlerini yanlış gösterebilir; kan testinden önce doktora ve laboratuvara söyle.",
          "sources": [
            "li-2017"
          ]
        },
        {
          "tone": "info",
          "text": "Sporcuda B vitaminlerinde öncelik besindir; iğne veya serumla vitamin yalnız doğrulanmış ağır eksiklikte ve spor hekimi kararıyla düşünülür, çünkü uygulama yolu anti-doping kurallarına takılabilir.",
          "sources": [
            "peeling-2023"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, bileşen kıyası ve bulgular (karar 0062)",
    "notes": "Eski bulgu 'Kısa süreli hafif B vitamini eksiklikleri bile performansı etkilemedi' (lukaski-2004) van der Beek 1994 ile çelişiyordu: 11 haftalık hafif kısıtlama VO2max'ı %11,6 düşürdü; cümle kaldırıldı, yerine iki ayrı bulgu (eksiklik zararlı / yeterli beslenmede takviye yararsız) kondu. Sporcuda B vitamini SR / MA'sı, basketbol veya takım sporu RCT'si yok (2026-12-06 taraması). Niasin formu etikette yazmıyorsa hangi kalemle kıyaslanacağı ürün kararıdır; 'niasin' takma adı ihtiyatlı olarak nikotinik asit kalemine bağlıdır.",
    "sources": [
      "van-der-beek-1994",
      "lukaski-2004",
      "markun-2021",
      "jagim-2023",
      "efsa-2023-b6",
      "van-hunsel-2025",
      "efsa-2014-niasin",
      "li-2017",
      "peeling-2023"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-b1-vitamini",
    "module": "takviye-katalog",
    "description": "B1 vitamini (tiamin): yeterli beslenmede yarar gösterilmedi; eksiklik performansı bozar. Aralık yok; resmi üst sınır konamadı (AB ve ABD).",
    "value": {
      "name": "B1 vitamini (tiamin)",
      "aliases": [
        "tiamin",
        "thiamine",
        "thiamin",
        "vitamin b1",
        "b1"
      ],
      "evidence": "no_benefit",
      "units": [
        "mg"
      ],
      "upper": null,
      "upper_not_set": {
        "sources": [
          "efsa-2016-tiamin",
          "iom-1998"
        ]
      },
      "findings": [
        {
          "tone": "info",
          "text": "11 hafta boyunca B1, B2 ve B6'yı ihtiyacın yaklaşık yarısı kadar alan erkeklerde aerobik kapasite (VO2max) %11,6 düştü: eksiklik performansı bozar. Bu, yeterli beslenen kişide takviyenin performansı artırdığı anlamına gelmez.",
          "sources": [
            "van-der-beek-1994"
          ]
        },
        {
          "tone": "negative",
          "text": "Yeterli beslenen kişide vitamin takviyesi performansı artırmıyor.",
          "sources": [
            "lukaski-2004"
          ]
        },
        {
          "tone": "info",
          "text": "Tiamin için resmi üst sınır konamadı; kurumlar bunun veri eksikliğinden kaynaklandığını, yüksek dozun güvenli olduğu anlamına gelmediğini belirtiyor. Günde 5 mg'ın üstünde emilim azalır, fazlası idrarla atılır.",
          "sources": [
            "efsa-2016-tiamin",
            "iom-1998"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "notes": "Sporcuda tiamin takviyesinin performansa etkisini ölçen tek RCT (Webster 1997, tiamin türevi, n=14, etki yok) yedekte; kütüphaneye alınmadı.",
    "sources": [
      "van-der-beek-1994",
      "lukaski-2004",
      "efsa-2016-tiamin",
      "iom-1998"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-b12-vitamini",
    "module": "takviye-katalog",
    "description": "B12 vitamini (kobalamin): yarar yalnız eksiklikte; eksikliği olmayanda yorgunluk, biliş ve performans yararı gösterilmedi. Aralık yok; resmi üst sınır konamadı (AB ve ABD).",
    "value": {
      "name": "B12 vitamini (kobalamin)",
      "aliases": [
        "kobalamin",
        "cobalamin",
        "siyanokobalamin",
        "cyanocobalamin",
        "metilkobalamin",
        "methylcobalamin",
        "vitamin b12",
        "b12"
      ],
      "evidence": "deficiency",
      "units": [
        "ug",
        "mg"
      ],
      "upper": null,
      "upper_not_set": {
        "sources": [
          "efsa-2015-b12",
          "iom-1998"
        ]
      },
      "findings": [
        {
          "tone": "negative",
          "text": "Eksikliği olmayan kişilerde B12 takviyesi zihinsel performansı ve ruh halini iyileştirmedi (16 çalışma, 6276 kişi, çoğu sporcu değil); yorgunluk için yeterli çalışma yok.",
          "sources": [
            "markun-2021"
          ]
        },
        {
          "tone": "negative",
          "text": "243 elit atlette B12 eksikliği görülmedi ama sporcuların %34'ü B12 iğnesi kullanıyordu. Hemoglobin B12 yaklaşık 400 pg/mL'ye kadar artıyor, 700 pg/mL'den sonra değişmiyordu; yeterli düzeyde fazlası kan yapımına katkı sağlamıyor.",
          "sources": [
            "krzywanski-2020"
          ]
        },
        {
          "tone": "info",
          "text": "Ağır B12 eksikliği kansızlık yaparak dayanıklılığı düşürür; yarar eksiklikte beklenir.",
          "sources": [
            "lukaski-2004"
          ]
        },
        {
          "tone": "info",
          "text": "Sporcuda öncelik besindir; iğne veya serumla vitamin yalnız doğrulanmış ağır eksiklikte ve spor hekimi kararıyla düşünülür, çünkü uygulama yolu anti-doping kurallarına takılabilir.",
          "sources": [
            "peeling-2023"
          ]
        },
        {
          "tone": "info",
          "text": "B12 için resmi üst sınır yok; günde 1-5 mg'lık uzun süreli kullanımda yan etki bildirilmedi. Yüksek oral dozun yalnız %1-2'si emilir.",
          "sources": [
            "efsa-2015-b12"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "notes": "Kanıt sınıfı 'deficiency': yarar eksiklik (kansızlık) düzeltilince beklenir (lukaski-2004). 400-700 pg/mL aralığı krzywanski-2020 yazarlarının önerisi, kural eşiği değil. Varsayılan birim µg (1000 µg = 1 mg).",
    "sources": [
      "markun-2021",
      "krzywanski-2020",
      "lukaski-2004",
      "peeling-2023",
      "efsa-2015-b12",
      "iom-1998"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-b2-vitamini",
    "module": "takviye-katalog",
    "description": "B2 vitamini (riboflavin): toparlanma için tek küçük çalışmada olumlu sinyal (ultramaraton); yeterli beslenmede performans yararı gösterilmedi. Aralık yok; resmi üst sınır konamadı (AB ve ABD).",
    "value": {
      "name": "B2 vitamini (riboflavin)",
      "aliases": [
        "riboflavin",
        "riboflavine",
        "vitamin b2",
        "b2"
      ],
      "evidence": "limited",
      "units": [
        "mg"
      ],
      "upper": null,
      "upper_not_set": {
        "sources": [
          "efsa-2017-riboflavin",
          "iom-1998"
        ]
      },
      "findings": [
        {
          "tone": "mixed",
          "text": "Tek bir küçük ultramaraton çalışmasında (32 koşucu) yarış sırasında alınan riboflavin kas ağrısını azalttı ve yarıştan 3 ve 5 gün sonra koşu hızını daha iyi korudu. Bulgu tekrarlanmadı ve basketbol gibi kısa, tekrarlı yüklenmelerde denenmedi.",
          "sources": [
            "hoffman-2017"
          ]
        },
        {
          "tone": "info",
          "text": "11 hafta boyunca B1, B2 ve B6'yı ihtiyacın yaklaşık yarısı kadar alan erkeklerde aerobik kapasite (VO2max) %11,6 düştü: eksiklik performansı bozar. Bu, yeterli beslenen kişide takviyenin performansı artırdığı anlamına gelmez.",
          "sources": [
            "van-der-beek-1994"
          ]
        },
        {
          "tone": "info",
          "text": "Riboflavin için resmi üst sınır yok ve yüksek alımla bildirilmiş yan etki bulunmuyor; kurumlar bunun veri eksikliğinden kaynaklandığını, yüksek dozun güvenli olduğu anlamına gelmediğini belirtiyor.",
          "sources": [
            "efsa-2017-riboflavin",
            "iom-1998"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "notes": "Kanıt sınıfı 'limited': tek RCT (hoffman-2017) ultra dayanıklılıkta ve tekrarlanmamış. Çalışmada kullanılan 100 mg x 2 doz aralık olarak girilmedi (tek çalışma, öneri değil).",
    "sources": [
      "hoffman-2017",
      "van-der-beek-1994",
      "efsa-2017-riboflavin",
      "iom-1998"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-b5-vitamini",
    "module": "takviye-katalog",
    "description": "B5 vitamini (pantotenik asit): performans yararı gösterilmedi. Aralık yok; resmi üst sınır konamadı (AB ve ABD).",
    "value": {
      "name": "B5 vitamini (pantotenik asit)",
      "aliases": [
        "pantotenik asit",
        "pantothenic acid",
        "kalsiyum pantotenat",
        "calcium pantothenate",
        "vitamin b5",
        "b5"
      ],
      "evidence": "no_benefit",
      "units": [
        "mg"
      ],
      "upper": null,
      "upper_not_set": {
        "sources": [
          "efsa-2014-pantotenik",
          "iom-1998"
        ]
      },
      "findings": [
        {
          "tone": "negative",
          "text": "Bir haftada günde 1,5 g pantotenik asit (sisteinle birlikte) kastaki enerji koenzimini (koenzim A) artırmadı ve dayanıklılık performansını değiştirmedi; 8 sağlıklı erkekte.",
          "sources": [
            "wall-2012"
          ]
        },
        {
          "tone": "info",
          "text": "Pantotenik asit için resmi üst sınır yok; günde 2 g'a kadar dozların denendiği klinik çalışmalarda risk görülmedi. Günlük yeterli alım 5 mg.",
          "sources": [
            "efsa-2014-pantotenik"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "sources": [
      "wall-2012",
      "efsa-2014-pantotenik",
      "iom-1998"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-b6-vitamini",
    "module": "takviye-katalog",
    "description": "B6 vitamini: yeterli beslenmede yarar gösterilmedi; güvenlik notu (nöropati; düşük dozlu ürünlerle de bildirim var). Aralık yok; resmi üst sınır 12 mg/gün (toplam alım, bütün formlar).",
    "value": {
      "name": "B6 vitamini",
      "aliases": [
        "piridoksin",
        "vitamin b6"
      ],
      "evidence": "no_benefit",
      "units": [
        "mg"
      ],
      "upper": {
        "value": 12,
        "unit": "mg",
        "kind": "ul",
        "scope": "total",
        "sources": [
          "efsa-2023-b6"
        ]
      },
      "findings": [
        {
          "tone": "negative",
          "text": "Yeterli beslenen kişide vitamin takviyesi performansı artırmıyor.",
          "sources": [
            "lukaski-2004"
          ]
        },
        {
          "tone": "safety",
          "text": "Aşırı B6 sinir hasarına (periferik nöropati) yol açabilir; üst sınırı genelde yalnız yüksek dozlu B6 takviyesini düzenli kullananlar aşar.",
          "sources": [
            "efsa-2023-b6"
          ]
        },
        {
          "tone": "safety",
          "text": "Yüksek B6'ya bağlı sinir hasarı çoğunlukla duyu sinirlerini etkiler (uyuşma, his kaybı); takviye bırakılınca belirtilerin gerilediği bildirilmiştir.",
          "sources": [
            "muhamad-2023"
          ]
        },
        {
          "tone": "safety",
          "text": "Hollanda takviyelerde günlük B6'yı 21 mg ile sınırladıktan sonra sinir hasarı bildirimleri azaldı; ancak daha düşük dozlu ürünlerle ilişkilendirilen vakalar da bildirilmeye devam ediyor.",
          "sources": [
            "van-hunsel-2025"
          ]
        },
        {
          "tone": "info",
          "text": "Enerji içeceklerinin bir porsiyonunda ortalama 6,2 mg B6 bulunabiliyor; B6 takviyesiyle birlikte günlük üst sınır (12 mg) aşılabilir.",
          "sources": [
            "jagim-2023",
            "efsa-2023-b6"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "notes": "Hollanda'nın 21 mg/gün sınırı ulusal düzenlemedir, AB üst sınırı değil; motor kıyası 12 mg (efsa-2023-b6) ile yapar. Enerji içeceği B6 değeri ABD ürünlerinden (jagim-2023).",
    "sources": [
      "lukaski-2004",
      "efsa-2023-b6",
      "muhamad-2023",
      "van-hunsel-2025",
      "jagim-2023"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-bcaa",
    "module": "takviye-katalog",
    "description": "BCAA: yeterli protein alımında yarar gösterilmedi. Kıyas yok.",
    "value": {
      "name": "BCAA",
      "aliases": [
        "dallı zincirli amino asit",
        "lösin",
        "bcaa"
      ],
      "evidence": "no_benefit",
      "units": [
        "g"
      ],
      "findings": [
        {
          "tone": "mixed",
          "text": "Ağır egzersizden sonra kas ağrısını ve hasar belirteçlerini biraz azaltır, ama kuvvet ve sıçramanın toparlanmasını hızlandırmaz.",
          "sources": [
            "doma-2021"
          ]
        },
        {
          "tone": "negative",
          "text": "Kas protein sentezinde tam proteinin yerini tutmaz; sporcuda performans ve vücut kompozisyonuna yararı ihmal edilebilir.",
          "sources": [
            "kaspy-2023",
            "martinho-2022"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, bulgular (karar 0062)",
    "sources": [
      "doma-2021",
      "kaspy-2023",
      "martinho-2022"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-beta-alanin",
    "module": "takviye-katalog",
    "description": "Beta-alanin: performans için iyi kanıt (olasılıkla). Doz kıyası 4-6 g/gün.",
    "value": {
      "name": "Beta-alanin",
      "aliases": [
        "beta alanin",
        "beta-alanine",
        "betaalanin"
      ],
      "evidence": "performance",
      "units": [
        "g",
        "mg"
      ],
      "range": {
        "bands": [
          {
            "min": 4,
            "max": 6,
            "unit": "g"
          }
        ],
        "basis": "recommended",
        "sources": [
          "trexler-2015"
        ]
      },
      "findings": [
        {
          "tone": "positive",
          "text": "En az 2-4 haftalık düzenli kullanımla, en çok 1-4 dakika süren işlerde performansı artırır; genel etki küçük.",
          "sources": [
            "trexler-2015",
            "saunders-2016"
          ]
        },
        {
          "tone": "negative",
          "text": "Tekrarlı sprint yeteneğini iyileştirmiyor.",
          "sources": [
            "liang-2026c"
          ]
        },
        {
          "tone": "safety",
          "text": "Bilinen tek yan etki karıncalanma; günlük doz yaklaşık 1,6 g'lık porsiyonlara bölünerek azaltılabilir.",
          "sources": [
            "trexler-2015"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "sources": [
      "trexler-2015",
      "saunders-2016",
      "liang-2026c"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-bikarbonat",
    "module": "takviye-katalog",
    "description": "Sodyum bikarbonat: performans için iyi kanıt. Doz kıyası 0,2-0,5 g/kg (tek dozda en az 0,2, en uygun 0,3; birkaç güne yayılan kullanımda günlük 0,4-0,5 g/kg bölünmüş); kilo yoksa kıyas yok.",
    "value": {
      "name": "Sodyum bikarbonat",
      "aliases": [
        "bikarbonat",
        "karbonat",
        "sodium bicarbonate"
      ],
      "evidence": "performance",
      "units": [
        "g"
      ],
      "range": {
        "bands": [
          {
            "min": 0.2,
            "max": 0.5,
            "unit": "g/kg"
          }
        ],
        "basis": "recommended",
        "sources": [
          "grgic-2021"
        ]
      },
      "findings": [
        {
          "tone": "positive",
          "text": "Yaklaşık 30 saniye ile 12 dakika süren yüksek şiddetli işlerde performansı artırır.",
          "sources": [
            "grgic-2021"
          ]
        },
        {
          "tone": "info",
          "text": "Tek dozda en uygun miktar 0,3 g/kg, egzersizden 60-180 dakika önce; 0,4-0,5 g/kg tek dozda ek yarar getirmeden yan etkiyi artırır. Birkaç güne yayılan kullanımda günlük 0,4-0,5 g/kg öğünlere bölünür.",
          "sources": [
            "grgic-2021"
          ]
        },
        {
          "tone": "mixed",
          "text": "Takım sporcularında aralıklı yüksek şiddetli egzersizde küçük ortalama yarar; tekrarlı sprintte etki yok ve bazı sporcularda yarar görülmeyebilir.",
          "sources": [
            "ge-2026"
          ],
          "sport": [
            "basketbol"
          ]
        },
        {
          "tone": "safety",
          "text": "Şişkinlik, bulantı ve karın ağrısı sık; karbonhidratlı öğünle ya da daha erken alım bunları azaltabilir.",
          "sources": [
            "grgic-2021"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "sources": [
      "grgic-2021",
      "ge-2026"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-biotin",
    "module": "takviye-katalog",
    "description": "Biotin (B7): performans yararı gösterilmedi; güvenlik notu (kan testlerini bozabilir). Aralık yok; resmi üst sınır konamadı (AB ve ABD).",
    "value": {
      "name": "Biotin (B7)",
      "aliases": [
        "biotin",
        "biyotin",
        "vitamin b7",
        "b7",
        "vitamin h"
      ],
      "evidence": "no_benefit",
      "units": [
        "ug",
        "mg"
      ],
      "upper": null,
      "upper_not_set": {
        "sources": [
          "efsa-2014-biotin",
          "iom-1998"
        ]
      },
      "findings": [
        {
          "tone": "safety",
          "text": "Günde 10 mg biotin bir hafta sonra biotin kullanan kan testlerinin %39'unda sapma yaptı (tiroid hormonları, D vitamini, ferritin dahil; yanlış yüksek ya da yanlış düşük). Kan testinden önce biotin kullandığını doktora ve laboratuvara söyle.",
          "sources": [
            "li-2017"
          ]
        },
        {
          "tone": "safety",
          "text": "Laboratuvar tıbbı kılavuzuna göre biotinin yol açtığı hata testten teste ve üreticiye göre değişir; hangi testin etkilendiği önceden bilinmeyebilir.",
          "sources": [
            "li-2020"
          ]
        },
        {
          "tone": "negative",
          "text": "Yeterli beslenen kişide vitamin takviyesi performansı artırmıyor.",
          "sources": [
            "lukaski-2004"
          ]
        },
        {
          "tone": "info",
          "text": "Biotin için resmi üst sınır yok; günlük yeterli alım 40 µg iken takviyelerde 10 mg gibi çok daha yüksek dozlar yaygın.",
          "sources": [
            "efsa-2014-biotin",
            "li-2017"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "notes": "Varsayılan birim µg; etikette mg yazıyorsa mg seçilir. Troponin (kalp krizi testi) üzerindeki etkiye dair Roche yazarlı veri (Mumma 2020) yedekte; bulgularda troponin ayrıca anılmadı.",
    "sources": [
      "li-2017",
      "li-2020",
      "lukaski-2004",
      "efsa-2014-biotin",
      "iom-1998"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-bromelain",
    "module": "takviye-katalog",
    "description": "Bromelain: sporcuda yarar gösterilmedi (sporcuda sistematik derleme yok). Kıyas yok.",
    "value": {
      "name": "Bromelain",
      "aliases": [
        "ananas enzimi"
      ],
      "evidence": "no_benefit",
      "units": [
        "mg"
      ],
      "findings": [
        {
          "tone": "negative",
          "text": "Egzersizle oluşturulan kas ağrısında ağrıyı, hareket açıklığını ve kuvvet kaybını düzeltmedi; klinik durumlarda ağrıdaki azalma çok küçük.",
          "sources": [
            "stone-2002",
            "leelakanok-2023"
          ]
        },
        {
          "tone": "negative",
          "text": "Etap yarışındaki bisikletçilerde kas hasarı belirteçlerini azaltmadı. 138 maratoncuda bromelain içeren enzim karışımı yarış sonrası enflamasyonu ve üst solunum yolu enfeksiyonu sıklığını değiştirmedi (%50,0'a karşı %51,5).",
          "sources": [
            "shing-2015",
            "grabs-2017"
          ]
        },
        {
          "tone": "negative",
          "text": "721 kişilik bilek burkulması çalışmasında bromelain, tek başına da enzim karışımı içinde de ağrı, şişlik ve hareket açıklığında plasebodan iyi değildi. Diz kireçlenmesinde (osteoartrit) de 12 haftada plasebodan farksızdı.",
          "sources": [
            "kerkhoffs-2004",
            "brien-2006"
          ]
        },
        {
          "tone": "mixed",
          "text": "Diş cerrahisi sonrası ağrıyı küçük-orta ölçüde azalttı ama şişliği azaltmadı; spor yaralanmasına aktarılabilirliği bilinmiyor.",
          "sources": [
            "mendes-2018"
          ]
        },
        {
          "tone": "safety",
          "text": "Gaz, bulantı ve baş ağrısı bildirildi.",
          "sources": [
            "leelakanok-2023"
          ]
        },
        {
          "tone": "safety",
          "text": "Sağlıklı maratoncularda bromelain içeren enzim karışımı pıhtılaşma ve trombosit belirteçlerini değiştirmedi. Kan sulandırıcı ilaç kullananlarda veri yok; bu durumda kullanım doktorla konuşulur.",
          "sources": [
            "schoenfeld-2026"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, bulgular (karar 0062)",
    "notes": "Sporcuda bromelain sistematik derlemesi bulunamadı (inbox 2026-12-03; 2026-12-06 yeniden doğrulandı). grabs-2017, schoenfeld-2026 ve kerkhoffs-2004'teki ürünler bromelaini rutozid / tripsinle birlikte içeriyor (kerkhoffs-2004'te tek başına bromelain kolu da var); bulgu metinleri bunu söylüyor. Bromelain-antibiyotik etkileşimi için yalnız 1978 tarihli, okunamayan bir tetrasiklin çalışması, ağızdan bromelain alerjisi için yalnız mesleki soluma vakaları bulundu; bulgu yazılmadı.",
    "sources": [
      "stone-2002",
      "leelakanok-2023",
      "shing-2015",
      "grabs-2017",
      "kerkhoffs-2004",
      "brien-2006",
      "mendes-2018",
      "schoenfeld-2026"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-c-vitamini",
    "module": "takviye-katalog",
    "description": "C vitamini: sınırlı kanıt, güvenlik notu (yüksek doz antrenman uyumunu körleştirebilir). Kıyas yok.",
    "value": {
      "name": "C vitamini",
      "aliases": [
        "vitamin c",
        "askorbik asit"
      ],
      "evidence": "limited",
      "units": [
        "mg",
        "g"
      ],
      "findings": [
        {
          "tone": "negative",
          "text": "Kas ağrısındaki azalma pratikte anlamlı değil.",
          "sources": [
            "ranchordas-2017"
          ]
        },
        {
          "tone": "safety",
          "text": "Günlük 1000 mg C ve 235 mg E vitamini, dayanıklılık antrenmanında kasın hücresel uyumunu körleştirdi; dayanıklılık ve kuvvet artışı ise azalmadı. Kronik yüksek doz antioksidan, antrenman uyumunu körleştirebilir.",
          "sources": [
            "paulsen-2014",
            "clifford-2019",
            "gonzalez-2026"
          ]
        },
        {
          "tone": "safety",
          "text": "Kuvvet antrenmanıyla birlikte yüksek doz C ve E vitamini kuvvet artışını değiştirmedi ve kas büyümesini artırmadı. Yaşlı erkeklerde ve antrenmanlı genç erkeklerde yapılan küçük çalışmalarda kas kütlesi artışı takviye alanlarda daha azdı; diğer gençlerde fark görülmedi.",
          "sources": [
            "dutra-2020",
            "martinez-ferran-2023"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, bulgular (karar 0062)",
    "sources": [
      "ranchordas-2017",
      "paulsen-2014",
      "clifford-2019",
      "gonzalez-2026",
      "dutra-2020",
      "martinez-ferran-2023"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-cinko",
    "module": "takviye-katalog",
    "description": "Çinko: durumu yeterli olanda performansa yarar gösterilmedi; soğuk algınlığında kısa süreli pastil kullanımı için karışık kanıt; güvenlik notu (yüksek doz bakır eksikliği, antibiyotik etkileşimi). Aralık yok; üst sınır 25 mg/gün (SCF 2003, EFSA 2022 görüşünde aktarılıyor; toplam alım). Doz element miktarıdır.",
    "value": {
      "name": "Çinko",
      "aliases": [
        "zinc",
        "cinko"
      ],
      "evidence": "no_benefit",
      "units": [
        "mg"
      ],
      "element": true,
      "forms": [
        "glukonat",
        "sülfat",
        "pikolinat",
        "bisglisinat",
        "sitrat"
      ],
      "upper": {
        "value": 25,
        "unit": "mg",
        "kind": "ul",
        "scope": "total",
        "sources": [
          "efsa-2022-zn"
        ]
      },
      "findings": [
        {
          "tone": "negative",
          "text": "Çinko durumu yeterli olanda önerilen alımın üstüne çıkmanın performansa yararı gösterilmedi.",
          "sources": [
            "mcclung-2018",
            "heffernan-2019"
          ]
        },
        {
          "tone": "info",
          "text": "Sporcularda kandaki çinko, hareketsiz kişilere göre biraz düşük bulundu (0,93 µmol/L), oysa sporcular günde 2,57 mg daha fazla çinko alıyordu. Bunun performansa etkisi ve takviye gerektirip gerektirmediği gösterilmedi.",
          "sources": [
            "chu-2017"
          ]
        },
        {
          "tone": "info",
          "text": "İki saatlik egzersizde terle kaybedilen çinko, önerilen günlük alımın yüzde 8-9'u kadar; terleme sürdükçe terdeki çinko yüzde 42-45 azalıyor, yani vücut çinkoyu koruyor.",
          "sources": [
            "deruisseau-2002",
            "montain-2007",
            "baker-2020"
          ]
        },
        {
          "tone": "mixed",
          "text": "Çinko soğuk algınlığını önlemedi. Hastalık başladıktan sonra kullanıldığında süreyi ortalama 2,37 gün kısaltabilir, ama çalışmalar çok tutarsız ve bulantı, ağızda kötü tat gibi hafif yan etkiler arttı.",
          "sources": [
            "nault-2024"
          ]
        },
        {
          "tone": "positive",
          "text": "Belirtilerin ilk gününde başlanan çinko asetat pastilleri iyileşmeyi hızlandırdı: 5. günde iyileşenler yüzde 70'e karşı yüzde 27. Bu çalışmalarda günlük çinko (80-92 mg) üst sınırın üstündeydi ve yalnız birkaç gün kullanıldı.",
          "sources": [
            "hemila-2017a"
          ]
        },
        {
          "tone": "info",
          "text": "Sporcularda bağışıklık takviyelerinin yararı genelde sınırlı; uzmanlar çinko pastilini soğuk algınlığı başladığında kısa süreli kullanımda istisna sayıyor.",
          "sources": [
            "walsh-2019"
          ]
        },
        {
          "tone": "negative",
          "text": "Besinle zaten yeterli çinko alan antrenmanlı erkeklerde yüksek dozlu çinko-magnezyum ürünü (ZMA) testosteronu değiştirmedi.",
          "sources": [
            "koehler-2007"
          ]
        },
        {
          "tone": "info",
          "text": "Çinko eksikliği testosteronu düşürür ve eksik kişide çinko onu düzeltebilir; bu çok küçük çalışmalara dayanıyor ve eksiklik yoksa böyle bir etki gösterilmedi.",
          "sources": [
            "prasad-1996",
            "koehler-2007"
          ]
        },
        {
          "tone": "safety",
          "text": "Uzun süreli yüksek çinko bakır eksikliğine ve kansızlığa yol açabilir; vakalar yaklaşık 50 mg/gün ve üstünde bildirildi.",
          "sources": [
            "dutta-2026",
            "schoofs-2024"
          ]
        },
        {
          "tone": "safety",
          "text": "Sağlıklı erkeklerde günde 50 mg çinko, 6 haftada bakıra bağlı bir enzimin (süperoksit dismutaz) aktivitesini düşürdü; bakır durumu kandaki bakır normalken de bozulmaya başlayabilir.",
          "sources": [
            "fischer-1984"
          ]
        },
        {
          "tone": "safety",
          "text": "Çinko ve çinkolu multivitaminler, kinolon grubu antibiyotiklerle (ör. siprofloksasin) aynı anda alınınca antibiyotiğin emilimini azaltır. Antibiyotik kullanırken alım saatini doktor ya da eczacıyla planla.",
          "sources": [
            "pitman-2019"
          ]
        },
        {
          "tone": "info",
          "text": "Yüksek çinko (günde 53 ile 142 mg arası) magnezyum emilimini ve dengesini azalttı; ürünlerdeki olağan dozlarda bu etkileşim incelenmedi.",
          "sources": [
            "spencer-1994",
            "nielsen-2004"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "notes": "Üst sınır: SCF 2003 çinko UL görüşü DOI'siz; 25 mg/gün değeri DOI'li EFSA 2022 görüşünden (efsa-2022-zn, tam metin) alınır. \"Toplam alım\" kapsamı SCF tanımından; EFSA 2022 metni bunu ayrıca yazmıyor. schoofs-2024 ikincil aktarım olarak bulgu kaynağında kalır. ABD üst sınırı (IOM 2001, 10.17226/10026) DOI'si doğrulandı ama değer tam metinden okunamadı, eklenmedi. Soğuk algınlığı bulgularındaki dozlar üst sınırın üstünde; bu bir doz önerisi değil. Sporcuda çinko takviyesinin performans veya toparlanma SR/RCT'si yok (tarama 2026-12-06).",
    "sources": [
      "mcclung-2018",
      "heffernan-2019",
      "chu-2017",
      "deruisseau-2002",
      "montain-2007",
      "baker-2020",
      "nault-2024",
      "hemila-2017a",
      "walsh-2019",
      "koehler-2007",
      "prasad-1996",
      "dutta-2026",
      "schoofs-2024",
      "fischer-1984",
      "pitman-2019",
      "spencer-1994",
      "nielsen-2004",
      "efsa-2022-zn"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-coklu-kullanim",
    "module": "takviye-sayfa",
    "description": "Takviyelerim sayfasında, listede birden fazla takviye olduğunda gösterilecek not: elit sporcuların üçte ikisi takviye kullanıyor ve kullananlar ortanca 3 ürünü birlikte alıyor; çoğu bunu danışmadan yapıyor ve ürün güvenliğini kontrol edecek bir yol bilmiyor. Listedeki her ürün ayrı bir kontaminasyon riski taşır (takviye-kontaminasyon-sikligi); listeyi bir spor hekimi veya diyetisyenle gözden geçirmek ve bağımsız sertifikalı ürün seçmek riski azaltır ama güvence değildir. Takviyelerin birbiriyle etkileşimini sporcuda inceleyen sistematik derleme yok.",
    "value": {
      "elite_use_pct": 64,
      "elite_median_products": 3,
      "unaware_of_check_pct": 81
    },
    "appliesTo": "Koç: takviye sorusu ve \"Listemi yorumla\" (takviye kapsamı). Takviyelerim sayfa notu olarak gösterimi Takviyelerim tasarım işinde (karar 0062 eki, 2026-12-06).",
    "notes": "Sayılar baltazar-martins-2019 tam metninden (İspanyol yüksek performans sporcuları, n=527; basketbola ayrı sonuç yok). Takviye-takviye etkileşimi SR'si 2026-12-06 taramasında bulunamadı. 'Her ürün ayrı risk' ifadesi al-saad-2026'nın ürün başına kontaminasyon sıklığından çıkarım; toplam riski hesaplamaz.",
    "sources": [
      "baltazar-martins-2019",
      "al-saad-2026",
      "mancin-2026"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-d-vitamini",
    "module": "takviye-katalog",
    "description": "D vitamini: eksiklikte anlamlı; sporcuda performans yararı gösterilmedi. Aralık yok (uygulama kan değeri sormaz); resmi üst sınır 100 µg/gün D vitamini eşdeğeri (yetişkin, bütün kaynaklardan toplam alım). IU girilirse 1 µg = 40 IU (D2 ve D3).",
    "value": {
      "name": "D vitamini",
      "aliases": [
        "d3",
        "d3 vitamini",
        "kolekalsiferol",
        "vitamin d"
      ],
      "evidence": "deficiency",
      "units": [
        "ug",
        "iu"
      ],
      "iu_per_ug": 40,
      "iu_per_ug_sources": [
        "efsa-2023-d"
      ],
      "upper": {
        "value": 100,
        "unit": "ug",
        "kind": "ul",
        "scope": "total",
        "sources": [
          "efsa-2023-d"
        ]
      },
      "findings": [
        {
          "tone": "info",
          "text": "Sporcuların yarısından fazlasında D vitamini yetersiz; kış ve ilkbaharda risk daha yüksek.",
          "sources": [
            "farrokhyar-2014"
          ]
        },
        {
          "tone": "info",
          "text": "Basketbolcularda yetersizlik çok yaygın: NBA'e aday oyuncuların %73,5'inde kandaki D düzeyi (25(OH)D) 30 ng/mL'nin altında bulundu.",
          "sources": [
            "grieshober-2018",
            "stojanovic-2021"
          ],
          "sport": [
            "basketbol"
          ]
        },
        {
          "tone": "info",
          "text": "Salonda antrenman yapan sporcularda D düzeyi açık havada çalışanlardan yalnız biraz düşük; asıl farkı mevsim ve enlem yaratıyor.",
          "sources": [
            "barsan-2023"
          ]
        },
        {
          "tone": "negative",
          "text": "Sporcu çalışmalarının toplamında D takviyesi genel kuvveti ve sıçramayı artırmadı; yalnız diz ekstansiyon (ön bacak) kuvvetinde küçük bir artış görüldü.",
          "sources": [
            "han-2024",
            "zhang-2019"
          ]
        },
        {
          "tone": "negative",
          "text": "Futbolcularda D takviyesi kan düzeyini yükseltti ama sıçrama, sprint ve dayanıklılığı değiştirmedi (9 çalışma, 312 oyuncu; kanıt kesinliği düşük).",
          "sources": [
            "gu-2026"
          ],
          "sport": [
            "basketbol"
          ]
        },
        {
          "tone": "mixed",
          "text": "Küçük çalışmalarda düzenli D takviyesi egzersiz sonrası kas hasarı belirteçlerini azalttı; kuvvetin geri dönüşüne ve kas ağrısına etkisi doğrulanmadı.",
          "sources": [
            "rojano-ortega-2022"
          ]
        },
        {
          "tone": "info",
          "text": "Stres kırığı geçiren asker ve erkeklerde D düzeyi ortalama 5,82 nmol/L daha düşük bulundu; sporcularda bu ilişki gösterilemedi, NBA verisinde de düzey kırık öyküsünü öngörmedi.",
          "sources": [
            "moraes-2026",
            "grieshober-2018"
          ]
        },
        {
          "tone": "mixed",
          "text": "Ağır eğitim alan kadın askerlerde kalsiyumla birlikte verilen D vitamini stres kırığını %20 azalttı; sporcuda ve D tek başına böyle bir deneme yok.",
          "sources": [
            "lappe-2008"
          ]
        },
        {
          "tone": "negative",
          "text": "Genel nüfusta D takviyesi solunum yolu enfeksiyonlarını anlamlı azaltmadı (40 çalışma, 61.589 kişi); kan düzeyi düşük olanlarda da fark görülmedi.",
          "sources": [
            "jolliffe-2025"
          ]
        },
        {
          "tone": "mixed",
          "text": "Takviye düşük kan düzeyini yükseltir; yarar daha çok eksiklik varsa beklenir. Endokrinoloji kılavuzu 75 yaş altı sağlıklı yetişkinlerde rutin testi önermiyor; sporcu için ayrı bir hedef düzey yok, ölçüm gerekip gerekmediğini doktorunla konuş.",
          "sources": [
            "zhang-2019",
            "stojanovic-2021",
            "demay-2024"
          ]
        },
        {
          "tone": "info",
          "text": "Sporcu odaklı bir uzman derlemesine göre kan düzeyini 75 nmol/L'nin çok üstüne çıkarmanın ek performans yararı yok; 180 nmol/L üstü zararlı olabilir.",
          "sources": [
            "owens-2018"
          ]
        },
        {
          "tone": "safety",
          "text": "Aylık ya da yıllık tek seferde alınan çok yüksek dozlar düşme ve kırığı önlemedi; D3 ile düşmede sınırda bir artış görüldü (çalışmalar çoğunlukla yaşlılarda).",
          "sources": [
            "myung-2023"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "notes": "owens-2018 anlatı derlemesidir (düzey 4); sporcuya özgü hedef 25(OH)D düzeyi için konsensüs veya sistematik derleme bulunamadığı için kullanıldı. demay-2024 genel nüfus kılavuzudur, sporcuları ayrıca ele almaz. gu-2026 futbol / futsal verisidir; tekrarlı sprint ve sıçrama içeren takım sporu olduğu için basketbol etiketiyle gösterilir. lappe-2008 ve moraes-2026'daki askeri popülasyon sporcuya doğrudan aktarılmaz; bulgu metninde belirtildi.",
    "sources": [
      "farrokhyar-2014",
      "grieshober-2018",
      "stojanovic-2021",
      "barsan-2023",
      "han-2024",
      "zhang-2019",
      "gu-2026",
      "rojano-ortega-2022",
      "moraes-2026",
      "lappe-2008",
      "jolliffe-2025",
      "demay-2024",
      "owens-2018",
      "myung-2023",
      "efsa-2023-d"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-d3-k2",
    "module": "takviye-katalog",
    "description": "D3 + K2 birleşik ürün: D vitamini gibi değerlendirilir (eksiklikte anlamlı); K2 eklemenin ek yararı gösterilmedi. Kıyas D vitamini bileşeninin dozu girilirse onun üst sınırıyla. K2 bileşeni K vitamini antagonisti kan sulandırıcılarla etkileşir.",
    "value": {
      "name": "D3 + K2",
      "aliases": [
        "d3k2",
        "d3 k2"
      ],
      "evidence": "deficiency",
      "units": [],
      "components": [
        "d-vitamini",
        "k2-vitamini"
      ],
      "findings": [
        {
          "tone": "info",
          "text": "Sporcuda D3 ve K2'nin birlikte kullanımını inceleyen çalışma yok; K2 tek başına toparlanmayı değiştirmedi.",
          "sources": [
            "kuang-2020",
            "lithgow-2025"
          ]
        },
        {
          "tone": "negative",
          "text": "Sporcu olmayanlarda D'ye K2 eklemek 3 yılda kemik yoğunluğunu değiştirmedi; 24 ay birlikte kullanım yaşlı erkeklerde kalp kapağı ve damar kireçlenmesini yavaşlatmadı.",
          "sources": [
            "ronn-2020",
            "diederichsen-2022"
          ]
        },
        {
          "tone": "mixed",
          "text": "D vitamini takım sporcularında sıçrama ve sprinti değiştirmedi; yararı eksiklik varsa beklenir. Düzeyi kan testi gösterir, ölçüm için doktorunla konuş.",
          "sources": [
            "gu-2026",
            "zhang-2019",
            "stojanovic-2021"
          ]
        },
        {
          "tone": "safety",
          "text": "Varfarin gibi K vitamini antagonisti kan sulandırıcı kullananlarda günde 10-20 µg K2 bile ilacın etkisini azaltabilir; bu ilaçları kullanıyorsan ürünü doktoruna danışmadan kullanma.",
          "sources": [
            "theuwissen-2013"
          ]
        },
        {
          "tone": "safety",
          "text": "Aylık ya da yıllık tek seferde alınan çok yüksek D dozları düşme ve kırığı önlemedi; D3 ile düşmede sınırda bir artış görüldü (çalışmalar çoğunlukla yaşlılarda).",
          "sources": [
            "myung-2023"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, bileşen kıyası ve bulgular (karar 0062)",
    "notes": "Sporcuda D3 + K2 birlikte RCT veya sistematik derleme 2026-12-06 taramasında yeniden arandı, bulunamadı. ronn-2020 ve diederichsen-2022 sporcu dışı (menopoz sonrası kadın, yaşlı erkek) popülasyonlardır.",
    "sources": [
      "kuang-2020",
      "lithgow-2025",
      "ronn-2020",
      "diederichsen-2022",
      "gu-2026",
      "zhang-2019",
      "stojanovic-2021",
      "theuwissen-2013",
      "myung-2023"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-demir",
    "module": "takviye-katalog",
    "description": "Demir: eksiklikte anlamlı, kan değeri gerekir. Aralık yok; resmi güvenli alım düzeyi 40 mg/gün (toplam alım, UL değil; doktor gözetimindeki tedaviye uygulanmaz). Doz element miktarıdır.",
    "value": {
      "name": "Demir",
      "aliases": [
        "iron",
        "ferröz",
        "demir hapı"
      ],
      "evidence": "deficiency",
      "units": [
        "mg"
      ],
      "element": true,
      "forms": [
        "ferröz sülfat",
        "ferröz fumarat",
        "ferröz glukonat",
        "demir bisglisinat"
      ],
      "upper": {
        "value": 40,
        "unit": "mg",
        "kind": "safe_level",
        "scope": "total",
        "sources": [
          "efsa-2024-fe"
        ]
      },
      "findings": [
        {
          "tone": "positive",
          "text": "Ferritini düşük sporcularda 6-8 haftalık takviye demir depolarını artırır; ferritini yüksek olanda etki çok az ya da yok.",
          "sources": [
            "smid-2024"
          ]
        },
        {
          "tone": "negative",
          "text": "Ferritin normal ya da yüksekken uzun süreli demir anlamsız ve zararlı olabilir; gelişigüzel kullanım demir birikimine yol açabilir ve altta yatan hastalığı gizleyebilir.",
          "sources": [
            "clenin-2015",
            "zoller-2004"
          ]
        },
        {
          "tone": "safety",
          "text": "Güvenli alım düzeyi doktorun eksiklik için önerdiği tedaviye uygulanmaz; demiri kan testine göre doktorunla planla.",
          "sources": [
            "efsa-2024-fe",
            "clenin-2015"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "sources": [
      "efsa-2024-fe",
      "smid-2024",
      "clenin-2015",
      "zoller-2004"
    ],
    "scope": "supplement"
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
    "id": "takviye-e-vitamini",
    "module": "takviye-katalog",
    "description": "E vitamini: sınırlı kanıt, güvenlik notu (yüksek doz antrenman uyumunu körleştirebilir). Kıyas yok.",
    "value": {
      "name": "E vitamini",
      "aliases": [
        "vitamin e",
        "tokoferol"
      ],
      "evidence": "limited",
      "units": [
        "mg"
      ],
      "findings": [
        {
          "tone": "safety",
          "text": "Günlük 1000 mg C ve 235 mg E vitamini, dayanıklılık antrenmanında kasın hücresel uyumunu körleştirdi; dayanıklılık ve kuvvet artışı ise azalmadı. Kronik yüksek doz antioksidan, antrenman uyumunu körleştirebilir.",
          "sources": [
            "paulsen-2014",
            "clifford-2019",
            "gonzalez-2026"
          ]
        },
        {
          "tone": "safety",
          "text": "Kuvvet antrenmanıyla birlikte yüksek doz C ve E vitamini kuvvet artışını değiştirmedi ve kas büyümesini artırmadı. Yaşlı erkeklerde ve antrenmanlı genç erkeklerde yapılan küçük çalışmalarda kas kütlesi artışı takviye alanlarda daha azdı; diğer gençlerde fark görülmedi.",
          "sources": [
            "dutra-2020",
            "martinez-ferran-2023"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, bulgular (karar 0062)",
    "sources": [
      "paulsen-2014",
      "clifford-2019",
      "gonzalez-2026",
      "dutra-2020",
      "martinez-ferran-2023"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-elektrolit",
    "module": "takviye-katalog",
    "description": "Elektrolit / sodyum tableti: kramp önleme için yarar gösterilmedi. Kıyas yok (kullanıcı ter ölçümü girmez).",
    "value": {
      "name": "Elektrolit",
      "aliases": [
        "tuz tableti",
        "sodyum",
        "elektrolit tableti",
        "isotonik"
      ],
      "evidence": "no_benefit",
      "units": [
        "mg"
      ],
      "findings": [
        {
          "tone": "negative",
          "text": "Kramp ile sıvı ve elektrolit dengesi arasında tutarlı ilişki bulunmadı; en güçlü risk etkeni daha önce kramp yaşamış olmak. Kramp tek nedenli değil, 'daha çok tuz al' gibi genel öneriler daha az etkili.",
          "sources": [
            "costa-2026",
            "miller-2021"
          ]
        },
        {
          "tone": "info",
          "text": "Futbol maçı benzeri senaryolarda hedefli sodyum gerekmedi; sodyum damak tadına göre alınabilir (modelleme, ölçüm değil).",
          "sources": [
            "mccubbin-2022"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, bulgular (karar 0062)",
    "sources": [
      "costa-2026",
      "miller-2021",
      "mccubbin-2022"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-folat",
    "module": "takviye-katalog",
    "description": "Folik asit: yeterli beslenmede yarar gösterilmedi. Aralık yok; resmi üst sınır 1000 µg/gün (folik asit ve 5-MTHF; besindeki doğal folat hariç; ABD sınırı da aynı).",
    "value": {
      "name": "Folik asit",
      "aliases": [
        "folat",
        "b9",
        "metilfolat",
        "5-mthf"
      ],
      "evidence": "no_benefit",
      "units": [
        "ug",
        "mg"
      ],
      "upper": {
        "value": 1000,
        "unit": "ug",
        "kind": "ul",
        "scope": "supplement",
        "sources": [
          "efsa-2023-folat",
          "iom-1998"
        ]
      },
      "findings": [
        {
          "tone": "negative",
          "text": "Yeterli beslenen kişide vitamin takviyesi performansı artırmıyor; ağır folat eksikliği ise kansızlıkla dayanıklılığı düşürür.",
          "sources": [
            "lukaski-2004"
          ]
        },
        {
          "tone": "safety",
          "text": "Yüksek folik asit, B12 eksikliği olan kişide sinir sistemi bulgularının ilerlemesine yol açabilir.",
          "sources": [
            "efsa-2023-folat"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "notes": "IOM 1998 da yetişkin folat üst sınırını 1000 µg/gün koyar ve yalnız takviye ve zenginleştirilmiş besindeki formlara uygular; EFSA değeriyle aynı, kapsam aynı.",
    "sources": [
      "lukaski-2004",
      "efsa-2023-folat",
      "iom-1998"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-glutamin",
    "module": "takviye-katalog",
    "description": "Glutamin: sporcuda yarar gösterilmedi. Kıyas yok.",
    "value": {
      "name": "Glutamin",
      "aliases": [
        "l-glutamin",
        "glutamine"
      ],
      "evidence": "no_benefit",
      "units": [
        "g"
      ],
      "findings": [
        {
          "tone": "negative",
          "text": "Sporcularda bağışıklık, aerobik performans ve vücut kompozisyonuna genel olarak etkisi yok.",
          "sources": [
            "ramezani-2019"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, bulgular (karar 0062)",
    "sources": [
      "ramezani-2019"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-k2-vitamini",
    "module": "takviye-katalog",
    "description": "K2 vitamini: sporcuda yarar gösterilmedi. Kıyas yok: resmi kurum üst sınır koyamadı (veri yetersiz) ve K2 için referans değer yok. K vitamini antagonisti kan sulandırıcılarla etkileşir.",
    "value": {
      "name": "K2 vitamini",
      "aliases": [
        "menakinon",
        "mk-7",
        "vitamin k2"
      ],
      "evidence": "no_benefit",
      "units": [
        "ug"
      ],
      "findings": [
        {
          "tone": "negative",
          "text": "12 haftalık K2, kas hasarı oluşturan egzersizden sonra toparlanmayı değiştirmedi.",
          "sources": [
            "lithgow-2025"
          ]
        },
        {
          "tone": "negative",
          "text": "K vitamini, menopoz sonrası kadınlarda kemik yoğunluğunu ve omur kırığını güvenilir biçimde değiştirmedi; genç erkek ve sporcu için çalışma yok.",
          "sources": [
            "mott-2019"
          ]
        },
        {
          "tone": "negative",
          "text": "D vitamini alan kemik yoğunluğu düşük kadınlarda 3 yıl boyunca eklenen K2 kemik yoğunluğunu ve kemik yapısını değiştirmedi.",
          "sources": [
            "ronn-2020"
          ]
        },
        {
          "tone": "info",
          "text": "D vitaminiyle birlikte verilen K vitamini sporcu olmayanlarda kemik yoğunluğunda küçük bir artış gösterdi; bu denemelerin çoğu K1 ya da ilaç dozunda MK-4 kullandı, sporcuda D3 + K2 çalışması yok.",
          "sources": [
            "kuang-2020"
          ]
        },
        {
          "tone": "safety",
          "text": "Varfarin gibi K vitamini antagonisti kan sulandırıcı kullananlarda günde 10-20 µg K2 bile ilacın etkisini azaltabilir; bu ilaçları kullanıyorsan K2'yi doktoruna danışmadan kullanma.",
          "sources": [
            "theuwissen-2013"
          ]
        },
        {
          "tone": "info",
          "text": "K vitamini için resmi üst sınır konamadı ve K2 için referans değer yok; bu, her dozun güvenli olduğu anlamına gelmez.",
          "sources": [
            "efsa-2017-k"
          ]
        }
      ],
      "upper_not_set": {
        "sources": [
          "efsa-2017-k"
        ]
      }
    },
    "appliesTo": "Ben → Takviyelerim, bulgular (karar 0062)",
    "notes": "theuwissen-2013 randomize olmayan tek gruplu artan doz çalışmasıdır (düzey 3, cohort olarak sınıflandı); etkileşim için daha yüksek düzeyde kaynak bulunamadı. kuang-2020'nin dahil ettiği denemeler 2026-12-06'da kaynakça listesinden kontrol edildi; geri çekilmiş MK-4 denemesi yok, ama çoğu K1 veya ilaç dozunda MK-4 (kaynak dosyasında not). IOM 2001'in K vitamini üst sınırı tam metne erişilemediği için kaynak yapılmadı.",
    "sources": [
      "lithgow-2025",
      "mott-2019",
      "ronn-2020",
      "kuang-2020",
      "theuwissen-2013",
      "efsa-2017-k"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-kafein",
    "module": "takviye-katalog",
    "description": "Kafein: performans için iyi kanıt. Doz kıyası 3-6 mg/kg (sabah kilosuyla); kilo yoksa kıyas yok.",
    "value": {
      "name": "Kafein",
      "aliases": [
        "caffeine",
        "kafein tableti",
        "kahve"
      ],
      "evidence": "performance",
      "units": [
        "mg"
      ],
      "range": {
        "bands": [
          {
            "min": 3,
            "max": 6,
            "unit": "mg/kg"
          }
        ],
        "basis": "recommended",
        "sources": [
          "guest-2021",
          "maughan-2018"
        ]
      },
      "findings": [
        {
          "tone": "positive",
          "text": "Sprint, sıçrama, kuvvet ve çeviklikte küçük ile orta düzeyde yarar; tipik alım egzersizden yaklaşık 60 dakika önce.",
          "sources": [
            "guest-2021",
            "maughan-2018"
          ]
        },
        {
          "tone": "positive",
          "text": "Basketbolcularda düşük-orta doz sprint, sıçrama ve çeviklikte küçük yarar gösterdi; serbest atış ve üçlük isabetinde göstermedi.",
          "sources": [
            "liu-2026"
          ],
          "sport": [
            "basketbol"
          ]
        },
        {
          "tone": "negative",
          "text": "Takım sporlarında yorgunken karar verme ve beceriye yararı gösterilmedi; maç içi teknik performansta birleşik etki yok.",
          "sources": [
            "xie-2026",
            "zhou-2026"
          ],
          "sport": [
            "basketbol"
          ]
        },
        {
          "tone": "safety",
          "text": "9 mg/kg gibi çok yüksek dozlar yararı artırmadan yan etkileri artırır. Egzersiz sonrası uykuyu kötüleştirebilir; kişiler arasında yanıt farklı.",
          "sources": [
            "guest-2021",
            "zhang-2026b"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "sources": [
      "guest-2021",
      "maughan-2018",
      "liu-2026",
      "xie-2026",
      "zhou-2026",
      "zhang-2026b"
    ],
    "scope": "supplement"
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
    "id": "takviye-kilo-verme",
    "module": "takviye-katalog",
    "description": "Kilo verme / yağ yakıcı ürün: kontaminasyon riski en yüksek kategorilerden. Kıyas yok.",
    "value": {
      "name": "Kilo verme ürünü",
      "aliases": [
        "yağ yakıcı",
        "fat burner",
        "termojenik"
      ],
      "evidence": "high_risk",
      "units": [],
      "findings": [
        {
          "tone": "safety",
          "text": "Etikette yazmayan uyarıcı ve yasaklı madde en sık bu kategoride bulunuyor; bazı ürünler önerilen dozda doping ihlaline ve doğrudan sağlık riskine yol açabilecek düzeyde madde içeriyordu.",
          "sources": [
            "al-saad-2026",
            "duiven-2021"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, bulgular (karar 0062)",
    "sources": [
      "al-saad-2026",
      "duiven-2021"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-koenzim-q10",
    "module": "takviye-katalog",
    "description": "Koenzim Q10: sınırlı kanıt. Aralık yok (doz ile etki arasında tutarlı ilişki bulunmadı); gözlenen güvenli düzey 1200 mg/gün (üstü için veri yetersiz, UL değil).",
    "value": {
      "name": "Koenzim Q10",
      "aliases": [
        "coq10",
        "ubikinon",
        "ubiquinol",
        "ubikinol",
        "q10",
        "koenzim q10"
      ],
      "evidence": "limited",
      "units": [
        "mg"
      ],
      "upper": {
        "value": 1200,
        "unit": "mg",
        "kind": "observed_safe_level",
        "scope": "supplement",
        "sources": [
          "hathcock-2006"
        ]
      },
      "findings": [
        {
          "tone": "negative",
          "text": "Kandaki düzeyi yükseltir, ama performansa etkisi küçük ve tutarsız; sporcularda yapılan 24 çalışmanın birleşik analizinde VO2max (aerobik kapasite) değişmedi. Doz ile etki arasında tutarlı ilişki yok.",
          "sources": [
            "deng-2025",
            "talebi-2024",
            "lu-2026"
          ]
        },
        {
          "tone": "mixed",
          "text": "Kas hasarı belirteçlerinde sporcu meta-analizleri çelişkili: biri kas hasarı belirteci CK'de ortalama 71,8 IU/L düşüş buldu (kanıt kalitesi düşük), daha yeni ve daha sıkı olanı etki bulmadı.",
          "sources": [
            "talebi-2024",
            "qu-2025",
            "lu-2026"
          ]
        },
        {
          "tone": "mixed",
          "text": "Olimpiyata hazırlanan 100 sporcuda 6 hafta ubikinol (CoQ10'un bir formu), eşikteki gücü plaseboya göre %2,5 daha fazla artırdı. Tek çalışma, üretici tarafından finanse edilmiş ve sporcu meta-analizleri bu etkiyi doğrulamıyor.",
          "sources": [
            "alf-2013",
            "lu-2026"
          ]
        },
        {
          "tone": "safety",
          "text": "Kısa yoğun sprint antrenmanı döneminde CoQ10 alanların tekrarlı sprint gelişimi plasebodan küçük kaldı; antrenmanlı erkeklerde uzun testte tükenme süresi biraz kısaldı (82,1'e karşı 85,7 dakika). Küçük ve eski çalışmalar, ama yoğun dönemde antrenman uyumunu körleştirebileceğine işaret ediyor.",
          "sources": [
            "malm-1997",
            "laaksonen-1995"
          ]
        },
        {
          "tone": "info",
          "text": "Kolesterol ilacı statin kullananlarda kas ağrısı için meta-analizler çelişkili: biri 0-10 ölçeğinde yaklaşık 1 puanlık (0,96) azalma buldu, diğeri etki bulmadı. Statin kullanılıyorsa karar doktorla verilir.",
          "sources": [
            "kovacic-2025",
            "kennedy-2020"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "notes": "ISSN antioksidan bildirgesinin tablosundaki 30-600 mg/gün kullanılmadı: tablonun 'yayınlanmış çalışmaların kapsamı' dipnotu yalnız bazı bileşikleri anıyor ve yazar beyanı değil gibi duruyor (2026-12-05 tam metin okuması). 2026-12-06 derin tarama: iki sporcu meta-analizi kas hasarı belirteçlerinde çelişiyor (qu-2025 düşüş, lu-2026 etki yok); basketbolcuda CoQ10 çalışması yok; ubikinol / ubikinon kıyası için yalnız 12 kişilik bir emilim çalışması bulundu (yedekte), form bulgusu yazılmadı. CoQ10-warfarin etkileşimine dair tek RCT (Thromb Haemost 2002) abstract'sız mektup olduğu için kullanılmadı.",
    "sources": [
      "deng-2025",
      "talebi-2024",
      "lu-2026",
      "qu-2025",
      "alf-2013",
      "malm-1997",
      "laaksonen-1995",
      "kovacic-2025",
      "kennedy-2020",
      "hathcock-2006"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-kolajen",
    "module": "takviye-katalog",
    "description": "Kolajen peptidi / jelatin: sınırlı kanıt. Doz kıyası 5-15 g/gün (IOC konsensüsü: 5-15 g jelatin + 50 mg C vitamini; kolajen hidrolizatı yaklaşık 10 g/gün). Çalışmalarda 3-30 g/gün kullanıldı; eski 15-30 g bandı tek bir anlatısal derlemenin önerisiydi ve 15 g/gün ile etkisiz sonuç veren büyük bir RCT nedeniyle kıyas bandından çıkarıldı. Resmi üst sınır yok.",
    "value": {
      "name": "Kolajen",
      "aliases": [
        "kolajen peptidi",
        "collagen",
        "jelatin"
      ],
      "evidence": "limited",
      "units": [
        "g"
      ],
      "range": {
        "bands": [
          {
            "min": 5,
            "max": 15,
            "unit": "g"
          }
        ],
        "basis": "recommended",
        "sources": [
          "maughan-2018"
        ]
      },
      "findings": [
        {
          "tone": "mixed",
          "text": "Antrenmanla birlikte en az 8 hafta her gün alındığında yağsız kütle, tendon yapısı ve kuvvette küçük-orta ek kazanç; tendonla ilgili kanıtın kesinliği çok düşük.",
          "sources": [
            "bischof-2024"
          ]
        },
        {
          "tone": "negative",
          "text": "Sağlıklı genç erkeklerde 15 hafta antrenman boyunca günde 15 g kolajen, MRI ile ölçülen tendon kalınlığında ve tendon sertliğinde plaseboya göre ek fark yaratmadı; tendon iki grupta da antrenmanla benzer güçlendi.",
          "sources": [
            "balshaw-2023"
          ]
        },
        {
          "tone": "mixed",
          "text": "Kolajen, antrenmanın getirdiği maksimal kuvvet artışına ek katkı yapmadı. MRI ile ölçülen bir çalışmada uyluk kası hacmi biraz daha fazla arttı (%15,2'ye karşı %10,3), ama bu kuvvete yansımadı.",
          "sources": [
            "buchalski-2026",
            "balshaw-2022"
          ]
        },
        {
          "tone": "info",
          "text": "Kolajen tam bir protein değil: 30 g'ında kas yapımını başlatan amino asit lösinden whey'e göre çok daha az var (0,79'a karşı 3,00 g) ve antrenman sonrası kas proteini yapımını whey artırdı, kolajen artırmadı. Lösin eşitlense bile 10 haftada kas kalınlığı whey'de daha fazla arttı (%8,4'e karşı %5,6).",
          "sources": [
            "aussieker-2023",
            "jacinto-2022"
          ]
        },
        {
          "tone": "negative",
          "text": "Bir haftalık yoğun antrenmanda günde 2 × 15 g kolajen, kanda kolajenin yapı taşlarını artırdı ama kastaki bağ dokusunun yapım hızını plaseboya göre değiştirmedi.",
          "sources": [
            "kirmse-2024"
          ]
        },
        {
          "tone": "positive",
          "text": "Eklem hastalığı olmadan sporda eklem veya diz ağrısı yaşayan üniversite ve genç sporcularda 12-24 hafta kolajen, ağrıyı plaseboya göre biraz daha fazla azalttı. Farklar küçüktü; bir çalışmada katılımcıların üçte biri analiz dışı kaldı, diğerinde bir yazar üreticiyle bağlantılıydı.",
          "sources": [
            "clark-2008",
            "zdzieblik-2017"
          ]
        },
        {
          "tone": "mixed",
          "text": "Profesyonel kadın futbolcularda sezon öncesi antrenmandan hemen önce kolajen ve C vitamini alan grupta diz kapağı tendonunun sertliği plaseboya göre daha fazla arttı (%15,4'e karşı %4,6). Yalnız 11 oyuncu vardı; sakatlık ve saha performansı ölçülmedi.",
          "sources": [
            "lee-2024b"
          ],
          "sport": [
            "basketbol"
          ]
        },
        {
          "tone": "mixed",
          "text": "Antrenman yapmayan genç erkeklerde 16 hafta kolajen, Aşil tendonu ve baldır kası sertliğini ve hızlı kuvvet üretimini artırdı, maksimal kuvveti değiştirmedi. Örneklem antrenmansızdı ve yazarların bir kısmı üretici firmadandı; sporcuya genellenmesi belirsiz.",
          "sources": [
            "miyamoto-2025"
          ]
        },
        {
          "tone": "mixed",
          "text": "Tendinopatide (aşırı kullanıma bağlı tendon ağrısı) kolajen içeren takviyeleri egzersiz tedavisine eklemek umut verici görünüyor, ama çalışmalar az, küçük ve çoğu birden fazla bileşen içeriyor. Patellar tendinopatide (jumper's knee) kolajeni tek başına sınayan sonuçlanmış çalışma yok.",
          "sources": [
            "hijlkema-2022"
          ]
        },
        {
          "tone": "info",
          "text": "IOC konsensüsü jelatin ve kolajeni düşük riskli sayıyor; ağrıda azalma ve kolajen yapımında artış mümkün görünüyor, ama elit sporcuda performans ya da sakatlıktan dönüş yararı gösterilmedi.",
          "sources": [
            "maughan-2018"
          ]
        },
        {
          "tone": "info",
          "text": "Çalışmalarda günde 3-30 g arası kullanıldı; daha yüksek dozun daha fazla yarar getirdiği tutarlı biçimde gösterilmedi (günde 15 g ile etkisiz sonuç veren büyük bir çalışma da var).",
          "sources": [
            "bischof-2024",
            "balshaw-2023"
          ]
        },
        {
          "tone": "info",
          "text": "Çalışmalarda antrenmandan yaklaşık 1 saat önce, C vitaminiyle birlikte alındı; bu zamanlama mekanizmaya dayanıyor, doğrudan kıyaslanmadı.",
          "sources": [
            "buchalski-2026",
            "shaw-2017"
          ]
        },
        {
          "tone": "safety",
          "text": "Deniz kaynaklı kolajen takviyelerinde arsenik ve kurşun ölçülebilir düzeyde bulundu; 120 örneğin hiçbiri AB sınırını aşmadı ama markalar arası fark büyüktü. Sığır ve domuz kaynaklı kolajen için benzer bir ölçüm bulunamadı.",
          "sources": [
            "cammilleri-2025"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "notes": "Üst sınır: kolajen peptidi / jelatin için resmi kurumun (EFSA, NIH ODS, IOM) koyduğu ya da değerlendirip koyamadığı bir üst sınır bulunamadı; IOC (maughan-2018) yalnız 'düşük risk' diyor. Bu yüzden upper: null ve upper_not_set eklenmedi (upper_not_set 'resmi kurum veri yetersizliğinden koyamadı' anlamına geliyor; burada değerlendiren bir kurum yok). Aralık maughan-2018'e (konsensüs, düzey 1) dayanıyor. ÖN KOŞUL: research/sources/maughan-2018.md 'Uygulamada kullanılan sayılar' tablosunda henüz kolajen satırı yok (kaynak ortak, bu aşamada dokunulmadı); şu iki satır eklenmeli (tam metin, PMC5867441): '| 5-15 | g | Jelatin, 50 mg C vitaminiyle (kolajen / jelatin bölümü) |' ve '| 10 | g/gün | Kolajen hidrolizatı için yaklaşık doz (kolajen / jelatin bölümü) |'; Bağlı kurallar listesine `rules/takviye-katalog.json` → `takviye-kolajen` eklenmeli. Sığır / domuz kaynaklı kolajende ağır metal ölçen hakemli çalışma ve basketbolcuda kolajen RCT'si bulunamadı (aday-kolajen.md, Bulunamayanlar).",
    "sources": [
      "bischof-2024",
      "balshaw-2023",
      "buchalski-2026",
      "balshaw-2022",
      "aussieker-2023",
      "jacinto-2022",
      "kirmse-2024",
      "clark-2008",
      "zdzieblik-2017",
      "lee-2024b",
      "miyamoto-2025",
      "hijlkema-2022",
      "maughan-2018",
      "shaw-2017",
      "cammilleri-2025"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-kontaminasyon-sikligi",
    "module": "takviye-sayfa",
    "description": "Takviyelerim sayfasındaki doping uyarısı kontaminasyon sıklığını söyler: test edilen ticari takviyelerin yaklaşık %9-15'inde etikette yazmayan yasaklı ya da onaysız madde bulundu; bağımsız sertifika riski azaltır ama güvence değildir. Uyarı her zaman gösterilir; kullanıcıya özel bir eşik değildir.",
    "value": {
      "contamination_pct": [
        9,
        15
      ]
    },
    "appliesTo": "Ben → Takviyelerim, sayfa sonundaki doping uyarısı (karar 0062)",
    "notes": "9-15 bandı al-saad-2026 özetinden (çalışmalar genelinde yaklaşık band, havuzlanmış tahmin değil); geyer-2004 hormon içermeyen ürünlerde %14,8 ile bandı destekler (2000-2001 piyasası). Sertifikanın güvence olmadığı mancin-2026'dan. Metin bandı 'yaklaşık' diye verir, tek ürünün riski diye sunmaz.",
    "sources": [
      "al-saad-2026",
      "geyer-2004",
      "mancin-2026"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-kreatin",
    "module": "takviye-katalog",
    "description": "Kreatin monohidrat: kuvvet ve güç için iyi kanıt; takım sporu ve tekrarlı sprintte kanıt daha zayıf, dayanıklılıkta etkisiz. Doz kıyası 3-5 g/gün ya da 0,1 g/kg/gün (ikisinin kapsadığı en geniş aralık); yükleme dönemi aralığın üstünde görünür ve bulguda açıklanır. Resmi üst sınır konmamış; resmi değerlendirmelerde 3 g/gün kaygısız düzey (bulguda, kıyasa girmez).",
    "value": {
      "name": "Kreatin monohidrat",
      "aliases": [
        "kreatin",
        "creatine",
        "monohidrat"
      ],
      "evidence": "performance",
      "units": [
        "g"
      ],
      "range": {
        "bands": [
          {
            "min": 3,
            "max": 5,
            "unit": "g"
          },
          {
            "min": 0.1,
            "max": 0.1,
            "unit": "g/kg"
          }
        ],
        "basis": "recommended",
        "sources": [
          "antonio-2021"
        ]
      },
      "findings": [
        {
          "tone": "positive",
          "text": "Direnç antrenmanıyla birlikte squat, bench press, dikey sıçrama ve kısa sprint gücünde küçük ama anlamlı artış var (sıçramada ortalama 1,48 cm). Etki antrenmanlı kişilerde belirgin, antrenmansızlarda, kadınlarda ve yaşlılarda daha küçük ya da yok.",
          "sources": [
            "kazeminasab-2025",
            "maughan-2018",
            "almeida-2026"
          ]
        },
        {
          "tone": "mixed",
          "text": "IOC, takım sporları gibi tekrarlı patlayıcı eforlu sporlarda yararlı sayıyor; ama tekrarlı sprint testlerinde yalnız ortalama güç artıyor, en yüksek güç ve sprintler boyunca yorulma değişmiyor. En çok çalışılan takım sporu olan futbolda sonuçlar tutarsız ve kanıtın kesinliği çok düşük.",
          "sources": [
            "maughan-2018",
            "glaister-2022",
            "ashtary-larky-2026"
          ],
          "sport": [
            "basketbol"
          ]
        },
        {
          "tone": "negative",
          "text": "Antrenmanlı kişilerde dayanıklılık performansına etkisi yok; yararı kısa ve patlayıcı eforlarla sınırlı.",
          "sources": [
            "fernandez-landa-2023"
          ]
        },
        {
          "tone": "mixed",
          "text": "Toparlanmada sonuç çift yönlü: tek ağır antrenmandan sonra kas hasarı belirteçleri (kandaki CK gibi) 48-90 saat içinde daha düşük, haftalarca antrenmanla birlikte kullanımda ise antrenmandan 24 saat sonra daha yüksek bulundu. Kas ağrısında anlamlı fark yok; toparlanmayı hızlandırdığı gösterilmiş değil.",
          "sources": [
            "doma-2022",
            "almeida-2026"
          ]
        },
        {
          "tone": "mixed",
          "text": "Sağlıklı kişilerde hafızaya küçük bir yarar bulundu, ama bu etki yaşlılardan (66-76 yaş) geliyor; 11-31 yaş arasında fark yok.",
          "sources": [
            "prokopidis-2022"
          ]
        },
        {
          "tone": "info",
          "text": "Elit ragbi oyuncularında 3-5 saatlik uykudan sonra tek doz kreatin, pas isabetindeki düşüşü kafein kadar önledi. 10 oyunculu tek bir çalışma; uykusuzlukta kanıt henüz erken aşamada.",
          "sources": [
            "cook-2011"
          ],
          "sport": [
            "basketbol"
          ]
        },
        {
          "tone": "info",
          "text": "Yükleme isteğe bağlı: 5-7 gün 20-25 g/gün alınırsa bu dönemde doz aralığın üstünde görünür ve kilo 1-3 kg artabilir (çoğu su). Yüklemesiz günlük dozla kas deposu yaklaşık 4 haftada dolar.",
          "sources": [
            "antonio-2021"
          ]
        },
        {
          "tone": "info",
          "text": "Uzun süreli kullanımda vücut ağırlığı ortalama 0,86 kg artıyor; artışın çoğu yağsız kütlede (yağ dışındaki doku ve su) ölçülüyor. Sıçrama ve sprint ağırlıklı sporda bu artış hesaba katılmalı.",
          "sources": [
            "pashayee-khamene-2024"
          ]
        },
        {
          "tone": "info",
          "text": "Kafeinle birlikte: yüklemeden sonra egzersiz öncesi tek doz kafein sorun çıkarmıyor gibi; yükleme boyunca her gün kafein alınması bazı çalışmalarda kreatinin yararını azalttı. Kanıt az ve tutarsız.",
          "sources": [
            "elosegui-2022"
          ]
        },
        {
          "tone": "info",
          "text": "HCl, tamponlu kreatin ve etil ester gibi formların monohidrattan daha iyi emildiği ya da daha etkili olduğu insan çalışmasıyla gösterilmedi; aynı ağırlıkta daha az kreatin içerebilirler (HCl'de yüzde 78,2, monohidratta yüzde 87,9). Çalışmaların neredeyse tamamı monohidratla yapıldı.",
          "sources": [
            "kreider-2022"
          ]
        },
        {
          "tone": "safety",
          "text": "Çalışmalarda yan etki bildirimi plasebo kadar. Avrupa'daki resmi değerlendirmeler sağlıklı yetişkinde günde 3 g'a kadar güvenlik kaygısı görmüyor; bu bir üst sınır değil, değerlendirilmiş bir düzey ve uzun vadeli veri sınırlı.",
          "sources": [
            "kreider-2025",
            "andres-2017",
            "almeida-2026"
          ]
        },
        {
          "tone": "safety",
          "text": "Kandaki kreatinin yaklaşık 0,14 mg/dL yükselir; bu, kreatininden hesaplanan böbrek değerini olduğundan kötü gösterebilir, tahlili yorumlayan hekimin kreatin kullanımını bilmesi önemli. Ölçülen böbrek fonksiyonunda bozulma görülmedi, ama böbreği doğrudan ölçen çalışma çok az; güvenlik kanıtı dolaylı.",
          "sources": [
            "raihan-2026",
            "kreider-2025",
            "almeida-2026"
          ]
        },
        {
          "tone": "safety",
          "text": "Saç dökülmesi iddiası, yükleme yapan 20 ragbi oyuncusunda DHT hormonunun yüzde 56 yükseldiği tek bir çalışmaya dayanıyor; saçı doğrudan ölçen yüklemesiz 12 haftalık bir RCT'de ne DHT'de ne saçta fark bulundu. Kanıt az, ama iddiayı desteklemiyor.",
          "sources": [
            "van-der-merwe-2009",
            "lak-2025"
          ]
        },
        {
          "tone": "safety",
          "text": "Üretim kalitesi kaynağa göre değişiyor: kontrolsüz üretimde disiyandiamid ve dihidrotriazin gibi üretim artıkları ve ağır metal bildirilmiş. Bağımsız kuruluşça test edilmiş (parti testli) ürün riski azaltır ama sıfırlamaz.",
          "sources": [
            "kreider-2022",
            "mancin-2026"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "notes": "2026-12-06 derin tarama (inbox 2026-12-06-takviye-derin). Profesyonel / elit basketbolcuda kreatin RCT'si bulunamadı; takım sporu bulgusu futbol ve tekrarlı sprint verisine dayanıyor ve sport alanıyla işaretli. Konküzyon için sporcuda RCT yok, zamanlama (antrenman öncesi / sonrası) için SR yok; bu yüzden bulgu yazılmadı. duan-2026 (HCl ve etil esteri monohidrattan üstün bulan küçük RCT, eşit olmayan kreatin miktarı) kütüphaneye alınmadı; form bulgusu kreider-2022'ye dayanıyor ve bu kaynakta güçlü üretici çıkar çatışması var. Güvenlik ve form kaynaklarının çoğu (antonio-2021, kreider-2025, kreider-2022, lak-2025) kreatin sektörüyle bağlantılı; bağımsız dengeleyiciler raihan-2026, andres-2017, doma-2022, fernandez-landa-2023. andres-2017'deki 3 g/gün upper alanına konmadı: kaynak resmi görüşün kendisi değil (EFSA 2004 okunamadı) ve 5 g/gün gibi yaygın dozları 'üst sınır aşımı' gibi gösterirdi.",
    "sources": [
      "kazeminasab-2025",
      "maughan-2018",
      "almeida-2026",
      "glaister-2022",
      "ashtary-larky-2026",
      "fernandez-landa-2023",
      "doma-2022",
      "prokopidis-2022",
      "cook-2011",
      "antonio-2021",
      "pashayee-khamene-2024",
      "elosegui-2022",
      "kreider-2022",
      "kreider-2025",
      "andres-2017",
      "raihan-2026",
      "van-der-merwe-2009",
      "lak-2025",
      "mancin-2026"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-magnezyum",
    "module": "takviye-katalog",
    "description": "Magnezyum: sınırlı kanıt; yarar eksiklikte beklenir. Aralık yok; takviyeden gelen magnezyum için üst sınır 250 mg/gün (SCF 2001, EFSA 2024 görüşünde aktarılıyor; element miktarı, besindeki magnezyum hariç). Doz element miktarıdır; form yalnız yorumda. Kan magnezyumu durumu iyi yansıtmaz.",
    "value": {
      "name": "Magnezyum",
      "aliases": [
        "magnesium",
        "mg"
      ],
      "evidence": "limited",
      "units": [
        "mg"
      ],
      "element": true,
      "forms": [
        "sitrat",
        "oksit",
        "glisinat / bisglisinat",
        "L-treonat",
        "malat",
        "klorür",
        "laktat",
        "aspartat",
        "kompleks (birden çok form)"
      ],
      "upper": {
        "value": 250,
        "unit": "mg",
        "kind": "ul",
        "scope": "supplement",
        "sources": [
          "efsa-2024-mg"
        ]
      },
      "findings": [
        {
          "tone": "negative",
          "text": "Magnezyum durumu iyi olan sporcularda kas kuvveti ve gücüne yararı görülmedi; yarar eksiklikte beklenir.",
          "sources": [
            "wang-2017",
            "heffernan-2019"
          ]
        },
        {
          "tone": "info",
          "text": "Elit basketbol, hentbol ve voleybolcularda magnezyum alımı çoğu zaman önerilenin altındaydı ve alımı yüksek olanlar kuvvet ve sıçrama testlerinde daha iyiydi. Bu bir ilişki; takviyenin performansı artırdığını göstermez.",
          "sources": [
            "santos-2011"
          ],
          "sport": [
            "basketbol"
          ]
        },
        {
          "tone": "info",
          "text": "Profesyonel basketbolcularda sezon boyunca magnezyum alınırken kas hasarı belirteçleri değişmedi. Karşılaştırma için plasebo grubu olmadığından bu bir yarar kanıtı sayılmaz.",
          "sources": [
            "cordova-2017"
          ],
          "sport": [
            "basketbol"
          ]
        },
        {
          "tone": "mixed",
          "text": "Ağızdan magnezyumun egzersiz sonrası kas ağrısını azalttığını bildiren yalnız 4 küçük çalışma var (toplam 73 kişi); toparlanma için kanıt zayıf.",
          "sources": [
            "tarsitano-2024"
          ]
        },
        {
          "tone": "negative",
          "text": "Cilde sürülen magnezyum jeli, yorucu egzersizden sonra kas ağrısını, kuvvet kaybını ve kas hasarı belirtecini (CK) plasebodan farklı etkilemedi.",
          "sources": [
            "coates-2025"
          ]
        },
        {
          "tone": "negative",
          "text": "Egzersize bağlı kramp için çalışma yok; kramp ile elektrolit dengesi arasında tutarlı ilişki bulunmadı.",
          "sources": [
            "garrison-2020",
            "costa-2026"
          ]
        },
        {
          "tone": "mixed",
          "text": "Uykuya etkisi tutarsız, kanıt kesinliği düşük. Antrenmanlı erkeklerde magnezyum içeren ZMA, kısa uykulu gecelerde uykuyu iyileştirmedi.",
          "sources": [
            "lopresti-2026",
            "gallagher-2024"
          ]
        },
        {
          "tone": "info",
          "text": "Kan, idrar ve kırmızı kan hücresindeki magnezyum beslenmedeki değişikliğe yanıt verir; ama kandaki magnezyum vücuttakinin yüzde 1'inden azıdır. Normal bir kan değeri dokulardaki eksikliği dışlamaz, tek ölçümle takviyenin etkisi de izlenemez.",
          "sources": [
            "chandarana-2026",
            "witkowski-2011"
          ]
        },
        {
          "tone": "info",
          "text": "Terdeki magnezyum azdır (litrede yaklaşık 0,5-10 mg) ve saatlerce terlemede de değişmez; kayıp, ter miktarıyla artar.",
          "sources": [
            "baker-2020",
            "montain-2007"
          ]
        },
        {
          "tone": "info",
          "text": "Organik tuzlar (ör. sitrat) oksitten biraz daha iyi emilebilir, ama alınan doz, kişinin magnezyum durumu ve ürünün çözünürlüğü formdan daha belirleyici; gün içine bölünmüş doz daha iyi emilir.",
          "sources": [
            "pardo-2021",
            "schuchardt-2017",
            "blancquaert-2019"
          ]
        },
        {
          "tone": "info",
          "text": "Bağırsak ameliyatı geçirmiş 12 hastada glisinat ortalamada oksit kadar emildi; emilimi en bozuk 4 hastada daha iyi emildi (yüzde 23,5'e karşı 11,8) ve mideyi daha az rahatsız etti. Sağlıklı kişide ve sporcuda formları kıyaslayan çalışma yok.",
          "sources": [
            "schuette-1994"
          ]
        },
        {
          "tone": "safety",
          "text": "Üst sınırın dayanağı ishal; ağızdan magnezyumun en sık yan etkisi mide-bağırsak yakınmaları.",
          "sources": [
            "efsa-2024-mg",
            "garrison-2020"
          ]
        },
        {
          "tone": "safety",
          "text": "Magnezyum, kinolon grubu antibiyotiklerle (ör. siprofloksasin, levofloksasin) aynı anda alınınca antibiyotiğin emilimini azaltır. Antibiyotik kullanırken alım saatini doktor ya da eczacıyla planla.",
          "sources": [
            "pitman-2019"
          ]
        },
        {
          "tone": "info",
          "text": "Yüksek çinko (günde 53 ile 142 mg arası) magnezyum emilimini ve dengesini azalttı; ürünlerdeki olağan dozlarda bu etkileşim incelenmedi.",
          "sources": [
            "spencer-1994",
            "nielsen-2004"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "notes": "Form kıyası: insanda glisinatı oksitle kıyaslayan tek randomize çalışma bağırsak ameliyatlı hastalarda (schuette-1994); sağlıklı kişide ve sporcuda glisinat / bisglisinat, L-treonat ve malatı başka formlarla kıyaslayan çalışma bulunamadı (inbox 2026-12-03, tarama 2026-12-06). Birden çok formu karıştıran \"kompleks\" ürünler için insan verisi yok; kıyas etiketteki toplam elementel magnezyumla yapılır, form üstünlüğü iddiası desteklenmez. Basketbola özgü veri yalnız kesitsel (santos-2011) ve plasebosuz (cordova-2017). Sporcuda magnezyum-uyku RCT'si ve egzersiz krampı RCT'si yok.",
    "sources": [
      "wang-2017",
      "heffernan-2019",
      "santos-2011",
      "cordova-2017",
      "tarsitano-2024",
      "coates-2025",
      "garrison-2020",
      "costa-2026",
      "lopresti-2026",
      "gallagher-2024",
      "chandarana-2026",
      "witkowski-2011",
      "baker-2020",
      "montain-2007",
      "pardo-2021",
      "schuchardt-2017",
      "blancquaert-2019",
      "schuette-1994",
      "efsa-2024-mg",
      "pitman-2019",
      "spencer-1994",
      "nielsen-2004"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-melatonin",
    "module": "takviye-katalog",
    "description": "Melatonin: sınırlı kanıt. Doz kıyası çalışmalarda denenen 3-10 mg (öneri değil).",
    "value": {
      "name": "Melatonin",
      "aliases": [
        "uyku hormonu"
      ],
      "evidence": "limited",
      "units": [
        "mg"
      ],
      "range": {
        "bands": [
          {
            "min": 3,
            "max": 10,
            "unit": "mg"
          }
        ],
        "basis": "studied",
        "sources": [
          "guo-2026"
        ]
      },
      "findings": [
        {
          "tone": "mixed",
          "text": "Akşam alındığında dayanıklılık ve patlayıcı güçte küçük-orta iyileşme ve kas hasarı belirtecinde düşüş ile ilişkili.",
          "sources": [
            "guo-2026"
          ]
        },
        {
          "tone": "negative",
          "text": "Aerobik performansı ve kuvveti artırmadı; performans artırıcı sayılmıyor.",
          "sources": [
            "drummond-2023"
          ]
        },
        {
          "tone": "safety",
          "text": "Gündüz alımında uyuşukluk ve dikkat azalması bildirildi. Sporcuda uyku üzerine derleme yok.",
          "sources": [
            "guo-2026"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "notes": "Sporcuda melatoninin uykuya etkisini ölçen sistematik derleme ya da konsensüs bulunamadı (inbox 2026-12-03, 'Bulunamayanlar').",
    "sources": [
      "guo-2026",
      "drummond-2023"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-multivitamin",
    "module": "takviye-katalog",
    "description": "Multivitamin / mineral: beslenmesi yeterli olanda yarar gösterilmedi. Kıyas yalnız dozu girilen bileşenlerde.",
    "value": {
      "name": "Multivitamin",
      "aliases": [
        "multivitamin mineral",
        "multi"
      ],
      "evidence": "no_benefit",
      "units": [],
      "components": [
        "d-vitamini",
        "b1-vitamini",
        "b2-vitamini",
        "nikotinamid",
        "b5-vitamini",
        "b6-vitamini",
        "folat",
        "biotin",
        "b12-vitamini",
        "cinko",
        "demir",
        "magnezyum"
      ],
      "findings": [
        {
          "tone": "negative",
          "text": "İyi beslenen aktif kişilerde yüksek dozlu multivitamin-mineral aerobik kapasiteyi, dayanıklılığı ve kuvveti değiştirmedi.",
          "sources": [
            "singh-1992",
            "lukaski-2004"
          ]
        },
        {
          "tone": "safety",
          "text": "Birden çok ürün birlikte kullanılırsa aynı vitamin ve mineral üst üste binebilir; bileşen dozlarını girersen her biri kendi üst sınırıyla kıyaslanır.",
          "sources": [
            "efsa-2023-b6",
            "schoofs-2024",
            "efsa-2024-fe"
          ]
        },
        {
          "tone": "safety",
          "text": "Biotin içeren ürünler (bir çalışmada günde 10 mg) tiroid, D vitamini ve ferritin gibi kan testlerini yanlış gösterebilir; kan testinden önce doktora ve laboratuvara söyle.",
          "sources": [
            "li-2017"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, bileşen kıyası ve bulgular (karar 0062)",
    "notes": "Biotin bulgusu yüksek dozlu biotin içeren ürünler içindir; multivitaminlerin çoğunda biotin daha düşüktür (doz girilirse görülür).",
    "sources": [
      "singh-1992",
      "lukaski-2004",
      "efsa-2023-b6",
      "schoofs-2024",
      "efsa-2024-fe",
      "li-2017"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-nikotinamid",
    "module": "takviye-katalog",
    "description": "Nikotinamid (B3): yeterli beslenmede yarar gösterilmedi. Aralık yok; resmi üst sınır 900 mg/gün (AB, yetişkin; gebelik ve emzirmede uygulanmaz).",
    "value": {
      "name": "Nikotinamid (B3)",
      "aliases": [
        "nikotinamid",
        "niasinamid",
        "nicotinamide",
        "niacinamide",
        "b3 nikotinamid"
      ],
      "evidence": "no_benefit",
      "units": [
        "mg"
      ],
      "upper": {
        "value": 900,
        "unit": "mg",
        "kind": "ul",
        "scope": "supplement",
        "sources": [
          "efsa-2014-niasin"
        ]
      },
      "findings": [
        {
          "tone": "negative",
          "text": "Yeterli beslenen kişide vitamin takviyesi performansı artırmıyor.",
          "sources": [
            "lukaski-2004"
          ]
        },
        {
          "tone": "info",
          "text": "Nikotinamid, B3'ün yüz kızarması ve sıcaklık hissi (flushing) yapmayan formudur; AB üst sınırı 900 mg/gün.",
          "sources": [
            "efsa-2014-niasin",
            "jagim-2023"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "notes": "Değer SCF 2002'den, efsa-2014-niasin içinde aktarılıyor; diyabet hastalarındaki 25 mg/kg/gün yan etkisiz düzeye 2 kat pay uygulanarak türetildi. Kapsam 'supplement': EFSA metni form bazlı sınır veriyor, besindeki niasini kapsadığını yazmıyor; IOM sınırı da yalnız sentetik formlar için. ABD (IOM) formları ayırmadan niasin için 35 mg/gün koyar; katalogda AB değeri esas. NMN / nikotinamid ribozit gibi NAD öncülleri bu kaleme dahil değil.",
    "sources": [
      "lukaski-2004",
      "efsa-2014-niasin",
      "jagim-2023"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-nikotinik-asit",
    "module": "takviye-katalog",
    "description": "Nikotinik asit (B3, niasin): performans yararı yok; flushing ve yüksek dozda karaciğer riski. Aralık yok; resmi üst sınır 10 mg/gün (AB, serbest nikotinik asit, yetişkin).",
    "value": {
      "name": "Nikotinik asit (B3, niasin)",
      "aliases": [
        "niasin",
        "niacin",
        "nikotinik asit",
        "nicotinic acid",
        "vitamin b3",
        "b3"
      ],
      "evidence": "no_benefit",
      "units": [
        "mg"
      ],
      "upper": {
        "value": 10,
        "unit": "mg",
        "kind": "ul",
        "scope": "supplement",
        "sources": [
          "efsa-2014-niasin"
        ]
      },
      "findings": [
        {
          "tone": "safety",
          "text": "Nikotinik asit düşük dozlarda bile yüz kızarması, sıcaklık ve kaşıntı (flushing) yapabilir; AB üst sınırı bu yüzden 10 mg/gün (30 mg/gün'de ara sıra görülen flushing'e göre).",
          "sources": [
            "efsa-2014-niasin"
          ]
        },
        {
          "tone": "safety",
          "text": "Gram düzeyindeki ilaç dozlarında, özellikle yavaş salımlı nikotinik asit karaciğeri bozabilir: bir çalışmada bu formu alan 23 kolesterol hastasının 12'sinde karaciğer toksisitesi gelişti. Takviye dozları bunun çok altındadır.",
          "sources": [
            "mckenney-1994"
          ]
        },
        {
          "tone": "info",
          "text": "47 çalışmalık bir derlemeye göre resmi sınırlar (AB 10 mg, ABD 35 mg) çok ihtiyatlı olabilir; yine de sağlıklı kişilerde ciddi yan etkiler 1000 mg/gün'ün altındaki dozlarda da görüldü.",
          "sources": [
            "minto-2017"
          ]
        },
        {
          "tone": "negative",
          "text": "Yüksek doz niasinin (280 mg) egzersiz kapasitesini düşürüp yağ kullanımını köreltebileceğine dair sınırlı kanıt var; performans yararı gösterilmedi.",
          "sources": [
            "jagim-2023"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "notes": "Değer SCF 2002'den, efsa-2014-niasin içinde aktarılıyor; 30 mg/gün'de görülen ara sıra flushing'e 3 kat pay uygulanarak türetildi. Kapsam 'supplement': metin 'serbest nikotinik asit' diyor. 'niasin' / 'vitamin b3' takma adları ihtiyatlı olarak bu kaleme bağlı (form bilinmiyorsa düşük sınır); etiket nikotinamid diyorsa takviye-nikotinamid seçilir. ABD (IOM) değeri 35 mg/gün (formları ayırmaz).",
    "sources": [
      "efsa-2014-niasin",
      "mckenney-1994",
      "minto-2017",
      "jagim-2023"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-nitrat",
    "module": "takviye-katalog",
    "description": "Nitrat (pancar suyu): performans için iyi kanıt, etkisi küçük. Doz kıyası 4-16 mmol (birkaç gün süren kullanım 4-16 mmol/gün, tek seferlik 8-16 mmol); mg girilirse 1 mmol = 62 mg (kaynaktaki 8-16 mmol = 496-992 mg karşılığı).",
    "value": {
      "name": "Nitrat (pancar suyu)",
      "aliases": [
        "pancar suyu",
        "pancar",
        "beetroot",
        "nitrate"
      ],
      "evidence": "performance",
      "units": [
        "mmol",
        "mg"
      ],
      "mg_per_mmol": 62,
      "mg_per_mmol_sources": [
        "shannon-2022"
      ],
      "range": {
        "bands": [
          {
            "min": 4,
            "max": 16,
            "unit": "mmol"
          }
        ],
        "basis": "recommended",
        "sources": [
          "shannon-2022"
        ]
      },
      "findings": [
        {
          "tone": "positive",
          "text": "Performansa etkisi küçük ama anlamlı; en belirgin 2-10 dakika süren işlerde. Son doz egzersizden 2-4 saat önce alınır.",
          "sources": [
            "silva-2022",
            "shannon-2022"
          ]
        },
        {
          "tone": "positive",
          "text": "Takım sporcularında takım sporuna özgü testlerde küçük yarar; belirli bir doz önerisi için kanıt yok.",
          "sources": [
            "szymocha-2026"
          ],
          "sport": [
            "basketbol"
          ]
        },
        {
          "tone": "info",
          "text": "Pancar suyu ve nitrattan zengin sebze etkili, nitrat tuzu tabletleri etkili bulunmadı; antiseptik gargara etkiyi azaltır. Aerobik kapasitesi çok yüksek kişilerde etki küçülür.",
          "sources": [
            "silva-2022",
            "shannon-2022"
          ]
        },
        {
          "tone": "safety",
          "text": "Sebze kaynaklı nitrat tercih edilir; tek seferlik orta-yüksek doz güvenli kabul ediliyor, uzun süreli kullanımın güvenliği belirsiz.",
          "sources": [
            "shannon-2022"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "sources": [
      "shannon-2022",
      "silva-2022",
      "szymocha-2026"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-omega-3",
    "module": "takviye-katalog",
    "description": "Omega-3 (EPA + DHA): sınırlı ya da karışık kanıt. Aralık yok (tutum bildirgesinde genel doz önerisi yok); yetişkinde 5 g/gün EPA + DHA'ya kadar güvenlik kaygısı yok (resmi UL değil). Yalnız ya da ağırlıkla DHA içeren üründe (EPA/DHA < 0,3) güvenli düzey 1 g/gün DHA (efsa-2026-dha); motor tek üst sınır taşıdığı için bu bulgu olarak verilir. Uzun süreli kullanımda günde 1 g üzerinde atriyal fibrilasyon riski artıyor (yaşlı, kalp riski taşıyan popülasyon; gencer-2021). Doz etiketteki EPA + DHA toplamıdır, balık yağı ağırlığı değil.",
    "value": {
      "name": "Omega-3 (EPA + DHA)",
      "aliases": [
        "omega 3",
        "balık yağı",
        "fish oil",
        "epa",
        "dha"
      ],
      "evidence": "limited",
      "units": [
        "g",
        "mg"
      ],
      "upper": {
        "value": 5,
        "unit": "g",
        "kind": "no_concern_level",
        "scope": "supplement",
        "sources": [
          "efsa-2012-o3"
        ]
      },
      "findings": [
        {
          "tone": "mixed",
          "text": "Laboratuvarda kas hasarı yaratan egzersizden sonra kas ağrısı ve CK (kas hasarında kana geçen bir enzim) biraz daha az yükseldi, kuvvet biraz daha iyi korundu (9 küçük çalışma). Tüm çalışmalara bakınca sonuç tutarsız, etkili doz belirlenemedi ve egzersiz sonrası enflamasyon belirteçleri düşmüyor.",
          "sources": [
            "yaghoobi-2026",
            "jager-2025"
          ]
        },
        {
          "tone": "mixed",
          "text": "Profesyonel rugby oyuncularında 5 haftalık sezon öncesinde protein içeceğine eklenen balık yağı kas ağrısını azalttı; sıçrama kuvveti plasebodaki %3,4 düşüşe karşı %4,6 arttı. Çalışma küçük (20 oyuncu) ve etki omega-3'e tek başına ayrılamıyor.",
          "sources": [
            "black-2018"
          ],
          "sport": [
            "basketbol"
          ]
        },
        {
          "tone": "negative",
          "text": "Kas kütlesini ve kas fonksiyonunu artırmadı, kuvvette çok küçük bir artış görüldü (14 çalışma, çoğu sporcu değil). Sporcu çalışmalarında dayanıklılık performansı ve antrenmanın sağladığı gelişim üzerinde de belirgin etki yok.",
          "sources": [
            "santoandre-2023",
            "lewis-2020"
          ]
        },
        {
          "tone": "mixed",
          "text": "Sporcularda yapılan çalışmalarda reaksiyon zamanında ve ruh halinde iyileşme tekrar tekrar bildirildi; çalışmalar küçük ve ortak bir etki büyüklüğü hesaplanmadı.",
          "sources": [
            "lewis-2020"
          ]
        },
        {
          "tone": "info",
          "text": "Tek bir küçük çalışmada (20 genç kadın) bacak 2 hafta hareketsiz kalmadan önce başlanan yüksek doz omega-3 ile kas hacmi kaybı %8, plaseboda %14 oldu. Sporcuda ve sakatlıktan sonra başlanan kullanımda sınanmadı.",
          "sources": [
            "mcglory-2019"
          ]
        },
        {
          "tone": "info",
          "text": "Profesyonel basketbolcularda kandaki omega-3 düzeyi (omega-3 indeksi) ortalama %5 ölçüldü; çoğu oyuncu %8 hedefinin altındaydı ve yaklaşık üçte biri hiç balık yemiyordu (119 oyuncu).",
          "sources": [
            "davis-2021"
          ],
          "sport": [
            "basketbol"
          ]
        },
        {
          "tone": "info",
          "text": "Kandaki omega-3 düzeyi düşük sporcularda hedef düzeye ulaşmak için günde yaklaşık 1,4 g ek EPA + DHA gerekiyor (balıkla ya da takviyeyle).",
          "sources": [
            "jager-2025"
          ]
        },
        {
          "tone": "info",
          "text": "Aynı EPA + DHA miktarı trigliserit formunda alındığında kandaki omega-3 düzeyi etil ester formuna göre biraz daha çok yükseldi (6 ayda %197'ye karşı %171 artış); iki form da düzeyi belirgin artırdı. Sporcularda çalışılmadı.",
          "sources": [
            "neubronner-2010"
          ]
        },
        {
          "tone": "info",
          "text": "Kafa darbesine sık maruz kalan sporcularda (çoğunlukla Amerikan futbolu) omega-3, sinir hücresi hasarını gösteren bir kan belirtecinin artışını azalttı. Sarsıntı sıklığı ya da iyileşme süresi ölçülmedi; basketbolda çalışılmadı.",
          "sources": [
            "feinberg-2023"
          ]
        },
        {
          "tone": "safety",
          "text": "Kalp hastalığı riski taşıyan, ortalama 65 yaşındaki kişilerde yıllarca süren omega-3 takviyesi kalp ritmi bozukluğu (atriyal fibrilasyon) riskini %25 artırdı; günde 1 g'ın üzerindeki dozlarda artış %49'du. Genç sporcuda çalışılmadı; çarpıntı ya da düzensiz nabız olursa doktora başvurulmalı.",
          "sources": [
            "gencer-2021"
          ]
        },
        {
          "tone": "safety",
          "text": "Büyük kalp çalışmalarında ciddi kanama artmadı, aspirin gibi ilaçlarla birlikte kullananlarda da artmadı; hafif kanama eğilimi biraz daha sık bildirildi. Kan sulandırıcı ilaç kullanılıyorsa doktora danışılmalı.",
          "sources": [
            "javaid-2024",
            "chang-2023"
          ]
        },
        {
          "tone": "safety",
          "text": "İshal ve tat bozukluğu plaseboya göre daha sık; günde 2-6 g EPA + DHA aralığında LDL kolesterol hafifçe (yaklaşık %3) artar.",
          "sources": [
            "chang-2023",
            "efsa-2012-o3"
          ]
        },
        {
          "tone": "safety",
          "text": "Ağırlıkla DHA içeren ürünlerde (ör. alg yağı) Avrupa Gıda Güvenliği Otoritesi'nin güvenli kabul ettiği düzey günde 1 g DHA'dır; bu resmi bir üst sınır değil, yan etki görülmeyen en yüksek düzeydir.",
          "sources": [
            "efsa-2026-dha"
          ]
        }
      ],
      "forms": [
        "trigliserit",
        "etil ester",
        "kril yağı (fosfolipid)",
        "alg yağı (DHA ağırlıklı)"
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "notes": "Aranıp bulunamayan kanıt (inbox 2026-12-06, omega-3 'Bulunamayanlar'): basketbolcuda omega-3 takviyesi RCT'si, takım sporunda sprint / sıçrama meta-analizi, varfarin gibi antikoagülanlarla etkileşim için DOI'li sistematik derleme, genç sporcuda atriyal fibrilasyon riski, tendon ve uyku için insan RCT'si. black-2018 düzey 3 (tek RCT) ama elit takım sporunda sıçramayı ölçen tek doğrudan veri olduğu için kullanıldı; günlük toplam doz metinde açık değil (büyük olasılıkla içecek başına 1,1 g EPA + DHA, günde iki içecek), katalogda kullanılmadı. mcglory-2019 ve neubronner-2010 tek RCT; konularında (immobilizasyon, form) daha üst düzey kaynak bulunamadı. feinberg-2023 kanıtı klinik sonuca değil kan belirtecine dayanıyor. lewis-2020 yalnız özetten okundu. Sporculara özgü kontaminasyon / doping bulgusu yok; genel uyarı ortak kuraldan gelir.",
    "sources": [
      "yaghoobi-2026",
      "jager-2025",
      "black-2018",
      "santoandre-2023",
      "lewis-2020",
      "mcglory-2019",
      "davis-2021",
      "neubronner-2010",
      "feinberg-2023",
      "gencer-2021",
      "javaid-2024",
      "chang-2023",
      "efsa-2012-o3",
      "efsa-2026-dha"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-pre-workout",
    "module": "takviye-katalog",
    "description": "Pre-workout (antrenman öncesi karışım): kontaminasyon riski en yüksek kategorilerden. Kıyas yalnız dozu girilen bileşenlerde.",
    "value": {
      "name": "Pre-workout",
      "aliases": [
        "antrenman öncesi",
        "preworkout",
        "pre workout"
      ],
      "evidence": "high_risk",
      "units": [],
      "components": [
        "kafein",
        "beta-alanin",
        "kreatin",
        "nitrat"
      ],
      "findings": [
        {
          "tone": "safety",
          "text": "Etikette yazmayan yasaklı madde en sık pre-workout, kilo verme ve kas yapma ürünlerinde bulunuyor; yüksek riskli kategorilerden seçilen ürünlerin üçte birinden fazlasında doping maddesi çıktı.",
          "sources": [
            "al-saad-2026",
            "duiven-2021"
          ]
        },
        {
          "tone": "info",
          "text": "Çok bileşenli ürünlerde her bileşenin miktarını görmek zor; bileşen dozlarını girersen her biri kendi kaynağıyla kıyaslanır.",
          "sources": [
            "mancin-2026"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, bileşen kıyası ve bulgular (karar 0062)",
    "sources": [
      "al-saad-2026",
      "duiven-2021",
      "mancin-2026"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-testosteron-artirici",
    "module": "takviye-katalog",
    "description": "'Testosteron artırıcı' ve kas yapma ürünleri: kontaminasyon riski en yüksek kategorilerden. Kıyas yok.",
    "value": {
      "name": "Testosteron artırıcı",
      "aliases": [
        "test booster",
        "kas yapıcı",
        "prohormon"
      ],
      "evidence": "high_risk",
      "units": [],
      "findings": [
        {
          "tone": "safety",
          "text": "Hormon içermediği söylenen takviyelerin yaklaşık yedide birinde etikette yazmayan anabolik steroid bulundu; çok küçük bir miktar bile pozitif doping testine yol açtı.",
          "sources": [
            "geyer-2004"
          ]
        },
        {
          "tone": "safety",
          "text": "'Testosteron artırıcılar' ve kas yapma ürünleri kontaminasyon riski en yüksek kategoriler arasında.",
          "sources": [
            "mancin-2026",
            "al-saad-2026"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, bulgular (karar 0062)",
    "sources": [
      "geyer-2004",
      "mancin-2026",
      "al-saad-2026"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-visne",
    "module": "takviye-katalog",
    "description": "Vişne (Montmorency) konsantresi: sınırlı kanıt. Doz kıyası 60-90 mL/gün konsantre (ISSN antioksidan bildirgesinin önerisi, suyla seyreltilmiş); çalışmalarda sık kullanılan 2 × 30 mL/gün.",
    "value": {
      "name": "Vişne konsantresi",
      "aliases": [
        "vişne suyu",
        "tart cherry",
        "montmorency"
      ],
      "evidence": "limited",
      "units": [
        "ml"
      ],
      "range": {
        "bands": [
          {
            "min": 60,
            "max": 90,
            "unit": "ml"
          }
        ],
        "basis": "recommended",
        "sources": [
          "gonzalez-2026",
          "daab-2026"
        ]
      },
      "findings": [
        {
          "tone": "mixed",
          "text": "Kas hasarı oluşturan egzersizden sonra kuvvetin toparlanmasını iyileştirdi, ama çalışmalar tutarsız; kas ağrısında etki yok.",
          "sources": [
            "daab-2026"
          ]
        },
        {
          "tone": "mixed",
          "text": "Uykuya etkisi için kanıt sınırlı ve tutarsız.",
          "sources": [
            "barforoush-2025"
          ]
        },
        {
          "tone": "info",
          "text": "Çalışmalarda sık kullanılan rejim günde 2 × 30 mL konsantre, egzersizden birkaç gün önce başlayıp sonrasında sürdürülerek; en uygun doz belirlenmiş değil.",
          "sources": [
            "daab-2026"
          ]
        },
        {
          "tone": "info",
          "text": "Antrenman uyumunu bozmadan kullanılabilecek seçenekler arasında sayılıyor.",
          "sources": [
            "gonzalez-2026"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, doz kıyası ve bulgular (karar 0062)",
    "sources": [
      "daab-2026",
      "barforoush-2025",
      "gonzalez-2026"
    ],
    "scope": "supplement"
  },
  {
    "id": "takviye-zma",
    "module": "takviye-katalog",
    "description": "ZMA (çinko, magnezyum, B6): testosteron, kuvvet ve uykuya yarar gösterilmedi. Kıyas yalnız dozu girilen bileşenlerde.",
    "value": {
      "name": "ZMA",
      "aliases": [
        "çinko magnezyum",
        "zinc magnesium aspartate"
      ],
      "evidence": "no_benefit",
      "units": [],
      "components": [
        "cinko",
        "magnezyum",
        "b6-vitamini"
      ],
      "findings": [
        {
          "tone": "negative",
          "text": "8 hafta ZMA testosteronu, kuvveti ve vücut kompozisyonunu değiştirmedi.",
          "sources": [
            "wilborn-2004"
          ]
        },
        {
          "tone": "negative",
          "text": "Besinle zaten yeterli çinko alan antrenmanlı erkeklerde ZMA testosteronu değiştirmedi.",
          "sources": [
            "koehler-2007"
          ]
        },
        {
          "tone": "negative",
          "text": "Yatmadan önce alınan ZMA uykuyu ve ertesi sabahki performansı iyileştirmedi.",
          "sources": [
            "edwards-2024"
          ]
        },
        {
          "tone": "negative",
          "text": "İki gece üst üste 4 saat uyuyan antrenmanlı erkeklerde ZMA uykuyu ve ertesi sabahki ağırlık kaldırma performansını değiştirmedi.",
          "sources": [
            "gallagher-2024"
          ]
        },
        {
          "tone": "info",
          "text": "Yüksek çinko (günde 53 ile 142 mg arası) magnezyum emilimini ve dengesini azalttı; ZMA'daki olağan dozlarda bu etkileşim incelenmedi.",
          "sources": [
            "spencer-1994",
            "nielsen-2004"
          ]
        }
      ]
    },
    "appliesTo": "Ben → Takviyelerim, bileşen kıyası ve bulgular (karar 0062)",
    "notes": "Bileşenlerin üst sınırları takviye-cinko ve takviye-magnezyum kurallarından gelir. Çinko-magnezyum emilim etkileşimi yalnız yüksek çinko dozlarında ölçüldü.",
    "sources": [
      "wilborn-2004",
      "koehler-2007",
      "edwards-2024",
      "gallagher-2024",
      "spencer-1994",
      "nielsen-2004"
    ],
    "scope": "supplement"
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
