// OTOMATİK ÜRETİLDİ: node tools/research/supplement-catalog.mjs. Elle değiştirme; kaynak
// research/rules/takviye-katalog.json (karar 0062). Her sayı ve cümle kuraldaki kaynak kimliklerine bağlı.

import type { CatalogItem } from './supplements.ts';

export const supplementCatalog: readonly CatalogItem[] = [
  {
    "id": "kreatin",
    "ruleId": "takviye-kreatin",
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
    "element": false,
    "forms": [],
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
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "kafein",
    "ruleId": "takviye-kafein",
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
    "element": false,
    "forms": [],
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
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "bikarbonat",
    "ruleId": "takviye-bikarbonat",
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
    "element": false,
    "forms": [],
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
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "beta-alanin",
    "ruleId": "takviye-beta-alanin",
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
    "element": false,
    "forms": [],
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
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "nitrat",
    "ruleId": "takviye-nitrat",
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
    "element": false,
    "forms": [],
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
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": 62,
    "components": [],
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
  {
    "id": "d-vitamini",
    "ruleId": "takviye-d-vitamini",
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
    "element": false,
    "forms": [],
    "range": null,
    "upper": {
      "value": 100,
      "unit": "ug",
      "kind": "ul",
      "scope": "total",
      "sources": [
        "efsa-2023-d"
      ]
    },
    "upperNotSet": null,
    "iuPerUg": 40,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "demir",
    "ruleId": "takviye-demir",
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
    "range": null,
    "upper": {
      "value": 40,
      "unit": "mg",
      "kind": "safe_level",
      "scope": "total",
      "sources": [
        "efsa-2024-fe"
      ]
    },
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "omega-3",
    "ruleId": "takviye-omega-3",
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
    "element": false,
    "forms": [
      "trigliserit",
      "etil ester",
      "kril yağı (fosfolipid)",
      "alg yağı (DHA ağırlıklı)"
    ],
    "range": null,
    "upper": {
      "value": 5,
      "unit": "g",
      "kind": "no_concern_level",
      "scope": "supplement",
      "sources": [
        "efsa-2012-o3"
      ]
    },
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
    ]
  },
  {
    "id": "kolajen",
    "ruleId": "takviye-kolajen",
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
    "element": false,
    "forms": [],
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
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "visne",
    "ruleId": "takviye-visne",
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
    "element": false,
    "forms": [],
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
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "melatonin",
    "ruleId": "takviye-melatonin",
    "name": "Melatonin",
    "aliases": [
      "uyku hormonu"
    ],
    "evidence": "limited",
    "units": [
      "mg"
    ],
    "element": false,
    "forms": [],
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
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "ashwagandha",
    "ruleId": "takviye-ashwagandha",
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
    "element": false,
    "forms": [],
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
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "magnezyum",
    "ruleId": "takviye-magnezyum",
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
    "range": null,
    "upper": {
      "value": 250,
      "unit": "mg",
      "kind": "ul",
      "scope": "supplement",
      "sources": [
        "efsa-2024-mg"
      ]
    },
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "koenzim-q10",
    "ruleId": "takviye-koenzim-q10",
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
    "element": false,
    "forms": [],
    "range": null,
    "upper": {
      "value": 1200,
      "unit": "mg",
      "kind": "observed_safe_level",
      "scope": "supplement",
      "sources": [
        "hathcock-2006"
      ]
    },
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "c-vitamini",
    "ruleId": "takviye-c-vitamini",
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
    "element": false,
    "forms": [],
    "range": null,
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "e-vitamini",
    "ruleId": "takviye-e-vitamini",
    "name": "E vitamini",
    "aliases": [
      "vitamin e",
      "tokoferol"
    ],
    "evidence": "limited",
    "units": [
      "mg"
    ],
    "element": false,
    "forms": [],
    "range": null,
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "cinko",
    "ruleId": "takviye-cinko",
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
    "range": null,
    "upper": {
      "value": 25,
      "unit": "mg",
      "kind": "ul",
      "scope": "total",
      "sources": [
        "efsa-2022-zn"
      ]
    },
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "b6-vitamini",
    "ruleId": "takviye-b6-vitamini",
    "name": "B6 vitamini",
    "aliases": [
      "piridoksin",
      "vitamin b6"
    ],
    "evidence": "no_benefit",
    "units": [
      "mg"
    ],
    "element": false,
    "forms": [],
    "range": null,
    "upper": {
      "value": 12,
      "unit": "mg",
      "kind": "ul",
      "scope": "total",
      "sources": [
        "efsa-2023-b6"
      ]
    },
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "folat",
    "ruleId": "takviye-folat",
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
    "element": false,
    "forms": [],
    "range": null,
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
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "b1-vitamini",
    "ruleId": "takviye-b1-vitamini",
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
    "element": false,
    "forms": [],
    "range": null,
    "upper": null,
    "upperNotSet": {
      "sources": [
        "efsa-2016-tiamin",
        "iom-1998"
      ]
    },
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "b2-vitamini",
    "ruleId": "takviye-b2-vitamini",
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
    "element": false,
    "forms": [],
    "range": null,
    "upper": null,
    "upperNotSet": {
      "sources": [
        "efsa-2017-riboflavin",
        "iom-1998"
      ]
    },
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "nikotinamid",
    "ruleId": "takviye-nikotinamid",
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
    "element": false,
    "forms": [],
    "range": null,
    "upper": {
      "value": 900,
      "unit": "mg",
      "kind": "ul",
      "scope": "supplement",
      "sources": [
        "efsa-2014-niasin"
      ]
    },
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "nikotinik-asit",
    "ruleId": "takviye-nikotinik-asit",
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
    "element": false,
    "forms": [],
    "range": null,
    "upper": {
      "value": 10,
      "unit": "mg",
      "kind": "ul",
      "scope": "supplement",
      "sources": [
        "efsa-2014-niasin"
      ]
    },
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "b5-vitamini",
    "ruleId": "takviye-b5-vitamini",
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
    "element": false,
    "forms": [],
    "range": null,
    "upper": null,
    "upperNotSet": {
      "sources": [
        "efsa-2014-pantotenik",
        "iom-1998"
      ]
    },
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "biotin",
    "ruleId": "takviye-biotin",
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
    "element": false,
    "forms": [],
    "range": null,
    "upper": null,
    "upperNotSet": {
      "sources": [
        "efsa-2014-biotin",
        "iom-1998"
      ]
    },
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "b12-vitamini",
    "ruleId": "takviye-b12-vitamini",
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
    "element": false,
    "forms": [],
    "range": null,
    "upper": null,
    "upperNotSet": {
      "sources": [
        "efsa-2015-b12",
        "iom-1998"
      ]
    },
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "k2-vitamini",
    "ruleId": "takviye-k2-vitamini",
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
    "element": false,
    "forms": [],
    "range": null,
    "upper": null,
    "upperNotSet": {
      "sources": [
        "efsa-2017-k"
      ]
    },
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
    ]
  },
  {
    "id": "d3-k2",
    "ruleId": "takviye-d3-k2",
    "name": "D3 + K2",
    "aliases": [
      "d3k2",
      "d3 k2"
    ],
    "evidence": "deficiency",
    "units": [],
    "element": false,
    "forms": [],
    "range": null,
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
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
  {
    "id": "b-kompleks",
    "ruleId": "takviye-b-kompleks",
    "name": "B kompleks",
    "aliases": [
      "b vitamini",
      "b complex"
    ],
    "evidence": "no_benefit",
    "units": [],
    "element": false,
    "forms": [],
    "range": null,
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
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
  {
    "id": "multivitamin",
    "ruleId": "takviye-multivitamin",
    "name": "Multivitamin",
    "aliases": [
      "multivitamin mineral",
      "multi"
    ],
    "evidence": "no_benefit",
    "units": [],
    "element": false,
    "forms": [],
    "range": null,
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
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
  {
    "id": "zma",
    "ruleId": "takviye-zma",
    "name": "ZMA",
    "aliases": [
      "çinko magnezyum",
      "zinc magnesium aspartate"
    ],
    "evidence": "no_benefit",
    "units": [],
    "element": false,
    "forms": [],
    "range": null,
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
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
  {
    "id": "bcaa",
    "ruleId": "takviye-bcaa",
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
    "element": false,
    "forms": [],
    "range": null,
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "glutamin",
    "ruleId": "takviye-glutamin",
    "name": "Glutamin",
    "aliases": [
      "l-glutamin",
      "glutamine"
    ],
    "evidence": "no_benefit",
    "units": [
      "g"
    ],
    "element": false,
    "forms": [],
    "range": null,
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "bromelain",
    "ruleId": "takviye-bromelain",
    "name": "Bromelain",
    "aliases": [
      "ananas enzimi"
    ],
    "evidence": "no_benefit",
    "units": [
      "mg"
    ],
    "element": false,
    "forms": [],
    "range": null,
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "alfa-lipoik-asit",
    "ruleId": "takviye-alfa-lipoik-asit",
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
    "element": false,
    "forms": [],
    "range": null,
    "upper": null,
    "upperNotSet": {
      "sources": [
        "efsa-2021-ala"
      ]
    },
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
    ]
  },
  {
    "id": "elektrolit",
    "ruleId": "takviye-elektrolit",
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
    "element": false,
    "forms": [],
    "range": null,
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "pre-workout",
    "ruleId": "takviye-pre-workout",
    "name": "Pre-workout",
    "aliases": [
      "antrenman öncesi",
      "preworkout",
      "pre workout"
    ],
    "evidence": "high_risk",
    "units": [],
    "element": false,
    "forms": [],
    "range": null,
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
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
  {
    "id": "kilo-verme",
    "ruleId": "takviye-kilo-verme",
    "name": "Kilo verme ürünü",
    "aliases": [
      "yağ yakıcı",
      "fat burner",
      "termojenik"
    ],
    "evidence": "high_risk",
    "units": [],
    "element": false,
    "forms": [],
    "range": null,
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  {
    "id": "testosteron-artirici",
    "ruleId": "takviye-testosteron-artirici",
    "name": "Testosteron artırıcı",
    "aliases": [
      "test booster",
      "kas yapıcı",
      "prohormon"
    ],
    "evidence": "high_risk",
    "units": [],
    "element": false,
    "forms": [],
    "range": null,
    "upper": null,
    "upperNotSet": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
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
  }
];
