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
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
    "findings": [
      {
        "tone": "positive",
        "text": "Tekrarlı yüksek şiddetli eforların olduğu sporlarda (takım sporları gibi) ve kuvvet antrenmanına uyumda yararı en iyi gösterilmiş takviyelerden biri.",
        "sources": [
          "maughan-2018",
          "almeida-2026"
        ]
      },
      {
        "tone": "mixed",
        "text": "Kuvvet ve güçte yarar tutarlı; dayanıklılık ve toparlanmada kanıt karışık.",
        "sources": [
          "almeida-2026"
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
        "tone": "safety",
        "text": "Çalışmalarda yan etki bildirimi plasebo kadar; kandaki kreatinin değeri yükselir ama ölçülen böbrek fonksiyonu değişmez. Uzun vadeli veri sınırlı.",
        "sources": [
          "kreider-2025",
          "almeida-2026"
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
    "iuPerUg": 40,
    "mgPerMmol": null,
    "components": [],
    "findings": [
      {
        "tone": "info",
        "text": "Sporcuların yarısından fazlasında D vitamini yetersiz; kış ve ilkbaharda ve salon sporlarında risk daha yüksek.",
        "sources": [
          "farrokhyar-2014"
        ]
      },
      {
        "tone": "info",
        "text": "Basketbolcularda yetersizlik çok yaygın; kandaki 25(OH)D düzeyinin düzenli ölçülmesi öneriliyor.",
        "sources": [
          "stojanovic-2021"
        ],
        "sport": [
          "basketbol"
        ]
      },
      {
        "tone": "mixed",
        "text": "Takviye düşük düzeyi normale çıkarır; ama sporcularda genel kas kuvvetine etkisi gösterilmedi. Yarar eksiklik varsa beklenir; düzeyi kan testi gösterir, ölçüm için doktorunla konuş.",
        "sources": [
          "zhang-2019",
          "stojanovic-2021"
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
    "forms": [],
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
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
    "findings": [
      {
        "tone": "mixed",
        "text": "Dolaylı kas hasarı belirteçleri azalabilir; kas ağrısına etkisi belirsiz, egzersiz sonrası inflamasyon belirteçleri düşmüyor.",
        "sources": [
          "jager-2025"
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
        "tone": "safety",
        "text": "İshal, tat bozukluğu ve kanama eğilimi biraz daha sık; yüksek dozda LDL kolesterol hafif artar.",
        "sources": [
          "chang-2023",
          "efsa-2012-o3"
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
          "min": 15,
          "max": 30,
          "unit": "g"
        }
      ],
      "basis": "recommended",
      "sources": [
        "buchalski-2026",
        "bischof-2024"
      ]
    },
    "upper": null,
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
        "text": "Antrenmanın kas kuvvetine sağladığı artışa ek katkı yapmadı; yaklaşık 5 g'lık dozlarda tendonda gruplar arası fark yok.",
        "sources": [
          "buchalski-2026"
        ]
      },
      {
        "tone": "info",
        "text": "Çalışmalarda antrenmandan yaklaşık 1 saat önce, C vitaminiyle birlikte alındı; bu zamanlama mekanizmaya dayanıyor, doğrudan kıyaslanmadı.",
        "sources": [
          "buchalski-2026",
          "shaw-2017"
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
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
    "findings": [
      {
        "tone": "mixed",
        "text": "Aerobik dayanıklılıkta orta düzeyde yarar, ama her bağlamda beklenmemeli; kuvvet antrenmanına ek yararı kanıtlanmadı.",
        "sources": [
          "li-2026",
          "lee-2026"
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
        "text": "Kullanıma başladıktan haftalar sonra karaciğer hasarı vakaları bildirildi. Çalışmalarda 180 güne kadar kan değerleri normal kaldı, ama bu nadir hasarı dışlamaz.",
        "sources": [
          "bjornsson-2020",
          "coope-2026"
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
        "tone": "negative",
        "text": "Egzersize bağlı kramp için çalışma yok; kramp ile elektrolit dengesi arasında tutarlı ilişki bulunmadı.",
        "sources": [
          "garrison-2020",
          "costa-2026"
        ]
      },
      {
        "tone": "mixed",
        "text": "Uykuya etkisi tutarsız, kanıt kesinliği düşük.",
        "sources": [
          "lopresti-2026"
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
        "tone": "safety",
        "text": "Üst sınırın dayanağı ishal; ağızdan magnezyumun en sık yan etkisi mide-bağırsak yakınmaları.",
        "sources": [
          "efsa-2024-mg",
          "garrison-2020"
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
      "q10"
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
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
    "findings": [
      {
        "tone": "negative",
        "text": "Kandaki düzeyi yükseltir, ama performansa etkisi küçük ve tutarsız; doz ile etki arasında tutarlı ilişki yok, kanıt kesinliği düşük.",
        "sources": [
          "deng-2025",
          "talebi-2024"
        ]
      },
      {
        "tone": "mixed",
        "text": "Egzersize bağlı kas hasarı belirteçlerini düşürüyor.",
        "sources": [
          "talebi-2024"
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
        "schoofs-2024"
      ]
    },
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
        "tone": "safety",
        "text": "Uzun süreli yüksek çinko bakır eksikliğine ve kansızlığa yol açabilir; vakalar yaklaşık 50 mg/gün ve üstünde bildirildi.",
        "sources": [
          "dutta-2026"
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
        "efsa-2023-folat"
      ]
    },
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
        "tone": "info",
        "text": "D vitaminiyle birlikte kemik yoğunluğunda küçük artış sporcu olmayanlarda görüldü; sporcuda D3 + K2 çalışması yok. K vitamini için üst sınır ve K2 için referans değer konmamış.",
        "sources": [
          "kuang-2020",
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
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [
      "d-vitamini",
      "k2-vitamini"
    ],
    "findings": [
      {
        "tone": "info",
        "text": "Sporcuda D3 ve K2'nin birlikte kullanımını inceleyen çalışma yok; K2'nin toparlanmaya etkisi görülmedi.",
        "sources": [
          "kuang-2020",
          "lithgow-2025"
        ]
      },
      {
        "tone": "mixed",
        "text": "D vitamininin yararı eksiklik varsa beklenir; düzeyi kan testi gösterir, ölçüm için doktorunla konuş.",
        "sources": [
          "zhang-2019",
          "stojanovic-2021"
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
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [
      "b6-vitamini",
      "folat"
    ],
    "findings": [
      {
        "tone": "negative",
        "text": "Kısa süreli hafif B vitamini eksiklikleri bile performansı etkilemedi; yeterli beslenen kişide takviye performansı artırmıyor.",
        "sources": [
          "lukaski-2004"
        ]
      },
      {
        "tone": "safety",
        "text": "Birleşik ürünlerde B6 miktarı yüksek olabilir; B6'nın üst sınırı 12 mg/gün.",
        "sources": [
          "efsa-2023-b6"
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
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [
      "d-vitamini",
      "b6-vitamini",
      "folat",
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
        "text": "Yatmadan önce alınan ZMA uykuyu ve ertesi sabahki performansı iyileştirmedi.",
        "sources": [
          "edwards-2024"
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
        "tone": "safety",
        "text": "Gaz, bulantı ve baş ağrısı bildirildi.",
        "sources": [
          "leelakanok-2023"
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
      "lipoik asit"
    ],
    "evidence": "no_benefit",
    "units": [
      "mg"
    ],
    "element": false,
    "forms": [],
    "range": null,
    "upper": null,
    "iuPerUg": null,
    "mgPerMmol": null,
    "components": [],
    "findings": [
      {
        "tone": "negative",
        "text": "Performans ve antioksidan etkisi için kanıt zayıf; sporcuda sistematik derleme yok.",
        "sources": [
          "gonzalez-2026"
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
