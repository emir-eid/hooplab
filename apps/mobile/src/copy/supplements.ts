// Takviye metinleri (karar 0062): kanıt sınıfı, sıklık, birim, doz kıyası sonucu ve sayfanın doping uyarısı.
// Metin hiçbir zaman "şu kadar al", "bırak" ya da "artır" demez; aralık dışında uzmana yönlendirir. Sayılar
// motordan (packages/engine/src/supplements.ts) ve katalog kuralından gelir; burada elle eşik yazılmaz.

import {
  catalogItem,
  compareComponents,
  compareDose,
  type ComponentDose,
  type DoseComparison,
  type EvidenceClass,
  type Finding,
  type NoComparisonReason,
  type SupplementFrequency,
  type SupplementUnit,
  type UpperLimit,
} from '@hooplab/engine';

import { limitWindowHours, supplementReviewDailyLimit, supplementReviewWindowDays } from '../../../../supabase/functions/_shared/coach/contract.ts';

import { dopingWarning } from './coach-ask.ts';

export const evidenceLabels: Record<EvidenceClass, string> = {
  performance: 'Performans için iyi kanıt',
  deficiency: 'Eksiklikte anlamlı',
  limited: 'Sınırlı ya da karışık kanıt',
  no_benefit: 'Yarar gösterilmedi',
  high_risk: 'Yüksek riskli kategori',
};

/** Kanıt sınıfının tek cümlelik okunuşu (karar 0062 "Katalog ve kurallar"). */
export const evidenceNotes: Record<EvidenceClass, string> = {
  performance: 'Performans için yararı en tutarlı gösterilen takviyelerden. Bulgular ve kaynakları aşağıda.',
  deficiency: 'Eksiklik varsa yararlı. Eksiklik kan değeriyle anlaşılır; uygulama kan değeri sormaz, ölçüm için doktoruna danış.',
  limited: 'Kanıt sınırlı ya da çalışmalar farklı sonuç veriyor.',
  no_benefit: 'Yeterli beslenen sporcuda yararı gösterilmedi.',
  high_risk: 'Etikette yazmayan yasaklı madde en sık bu tür ürünlerde bulunuyor.',
};

export const frequencyLabels: Record<SupplementFrequency, string> = {
  daily: 'Her gün',
  training_day: 'Antrenman günü',
  match_day: 'Maç günü',
  as_needed: 'Gerektikçe',
};

export const unitLabels: Record<SupplementUnit, string> = {
  g: 'g',
  mg: 'mg',
  ug: 'µg',
  iu: 'IU',
  ml: 'mL',
  mmol: 'mmol',
};

export const toneLabels: Record<Finding['tone'], string> = {
  positive: 'Olumlu',
  negative: 'Olumsuz',
  mixed: 'Karışık',
  info: 'Bilgi',
  safety: 'Güvenlik',
};

const upperKindLabels: Record<UpperLimit['kind'], string> = {
  ul: 'resmi üst sınır',
  safe_level: 'resmi güvenli alım düzeyi',
  observed_safe_level: 'gözlenen güvenli düzey',
  no_concern_level: 'güvenlik kaygısı doğurmayan düzey',
};

const aboveUpperLabels: Record<UpperLimit['kind'], string> = {
  ul: 'Resmi üst sınırın üstünde',
  safe_level: 'Resmi güvenli düzeyin üstünde',
  observed_safe_level: 'Gözlenen güvenli düzeyin üstünde',
  no_concern_level: 'Kaygısız düzeyin üstünde',
};

const upperScopeNotes: Record<UpperLimit['scope'], string> = {
  total: 'besin ve takviyeden gelen toplam için',
  supplement: 'yalnız takviyeden gelen miktar için',
};

const reasonTexts: Record<NoComparisonReason, string> = {
  custom: 'Katalog dışı takviye: kaynaklı yorum ve doz kıyası yok.',
  unknown_item: 'Bu kalem katalogda bulunamadı: kaynaklı yorum ve doz kıyası yok.',
  no_dose: 'Doz girilmedi. Etiketteki dozu girersen kaynaktaki aralıkla kıyaslanır.',
  no_reference: 'Kaynaklarda kıyaslanacak bir doz aralığı ya da üst sınır yok.',
  upper_not_set:
    'Resmi kurumlar bu vitamin için üst sınır koyamadı, çünkü yüksek dozun etkisine dair veri yetersiz. Bu, her dozun güvenli olduğu anlamına gelmez.',
  needs_weight: 'Kaynaktaki aralık kilo başına; kıyas için sabah kilosu gerekir.',
  unit_mismatch: 'Girilen birim kaynaktaki birime çevrilemiyor.',
};

/** Ondalıklı sayının Türkçe kısa gösterimi: gereksiz sıfır yok, ondalık ayırıcı virgül. */
// Katalogdaki form adları küçük harfle saklanır (kayıtlı değerle eşleşme bozulmasın diye); ekranda ilk harf
// Türkçe kurala göre büyütülür ("sitrat" → "Sitrat", "iyot" → "İyot"). "L-treonat" gibi zaten büyük olan değişmez.
export function formLabel(form: string): string {
  const first = form.charAt(0);
  return first.toLocaleUpperCase('tr-TR') + form.slice(1);
}

export function formatAmount(value: number): string {
  const digits = value >= 100 ? 0 : value >= 10 ? 1 : 2;
  // 1'in altında iki anlamlı basamak: küçük doz sıfır görünmesin.
  const rounded = value > 0 && value < 1 ? Number(value.toPrecision(2)) : Number(value.toFixed(digits));
  const [int = '', frac] = String(rounded).split('.');
  // Binlik ayırıcı nokta (uygulamanın geri kalanı gibi: 3.700 kcal).
  const grouped = int.length > 4 ? int.replace(/\B(?=(\d{3})+(?!\d))/g, '.') : int;
  return frac ? `${grouped},${frac}` : grouped;
}

export function formatDose(value: number, unit: SupplementUnit): string {
  return `${formatAmount(value)} ${unitLabels[unit]}`;
}

/** "2 tablet" (2026-12-11). Kapsül ve ölçek de "tablet" diye anılır; formdaki not söyler. */
export function tabletCount(n: number): string {
  return `${formatAmount(n)} tablet`;
}

/** "günde 2 tablet". */
export function servingsLabel(n: number): string {
  return `günde ${tabletCount(n)}`;
}

export interface VerdictCopy {
  /** Kısa sonuç (liste satırı ve başlık). */
  short: string;
  /** Açıklama cümleleri. */
  body: string;
  /** Uyarı rengiyle gösterilir (yalnız üst sınır aşımı; tıbbi değerlendirme değildir). */
  warn: boolean;
}

const talk = 'Dozu doktorunla ya da diyetisyeninle konuş.';

function rangeText(c: DoseComparison): string {
  if (!c.range) return '';
  const span =
    c.range.min === c.range.max
      ? formatDose(c.range.min, c.range.unit)
      : `${formatAmount(c.range.min)}-${formatDose(c.range.max, c.range.unit)}`;
  return c.range.basis === 'recommended' ? `Kaynağın önerdiği aralık ${span}.` : `Çalışmalarda denenen aralık ${span} (öneri değil).`;
}

function upperText(upper: UpperLimit): string {
  return `${capitalize(upperKindLabels[upper.kind])} ${formatDose(upper.value, upper.unit)} (${upperScopeNotes[upper.scope]}).`;
}

function capitalize(text: string): string {
  return text.charAt(0).toLocaleUpperCase('tr') + text.slice(1);
}

/**
 * Kilo başına bantların okunuşu: "Kaynaktaki 3-6 mg/kg, sabah kilonla (78,4 kg) çevrildi." Aralık kilo başına
 * değilse ya da kıyas kilosuz yapıldıysa boş.
 */
function perKgText(catalogId: string | null, weightKg: number | null): string {
  const item = catalogId ? catalogItem(catalogId) : null;
  const bands = item?.range?.bands.filter((b) => b.unit === 'g/kg' || b.unit === 'mg/kg') ?? [];
  if (bands.length === 0 || weightKg === null) return '';
  const spans = bands.map((b) => (b.min === b.max ? `${formatAmount(b.min)} ${b.unit}` : `${formatAmount(b.min)}-${formatAmount(b.max)} ${b.unit}`));
  return `Kaynaktaki ${spans.join(' ve ')} sabah kilonla (${formatAmount(weightKg)} kg) çevrildi.`;
}

/** Motorun kıyas sonucunun metni (karar 0062 "Doz kıyası"). `context` verilirse kilo başına aralığın çevrimi yazılır. */
export function verdictCopy(
  c: DoseComparison,
  context?: { catalogId: string | null; weightKg: number | null; /** Doz cetvelde yazıyorsa metinde tekrarlanmaz. */ omitDose?: boolean },
): VerdictCopy {
  const dose = c.dose && !context?.omitDose ? `Senin dozun ${formatDose(c.dose.value, c.dose.unit)}.` : '';
  const perKg = c.range && context ? perKgText(context.catalogId, context.weightKg) : '';
  const join = (...parts: string[]) => parts.filter(Boolean).join(' ');
  switch (c.verdict) {
    case 'below':
      return { short: 'Aralığın altında', body: join(dose, rangeText(c), perKg, talk), warn: false };
    case 'in_range':
      return { short: 'Aralıkta', body: join(dose, rangeText(c), perKg), warn: false };
    case 'above':
      return {
        short: 'Aralığın üstünde',
        body: join(dose, rangeText(c), perKg, c.upper ? upperText(c.upper) : '', talk),
        warn: false,
      };
    case 'above_upper':
      return {
        short: aboveUpperLabels[c.upper!.kind],
        body: join(dose, upperText(c.upper!), talk, 'Bu bir tıbbi değerlendirme değil.'),
        warn: true,
      };
    case 'under_upper':
      return {
        short: 'Üst sınırın altında',
        body: join(dose, upperText(c.upper!), 'Kaynakta önerilen bir aralık yok; bu bir öneri değil.'),
        warn: false,
      };
    case 'no_comparison':
      return { short: 'Kıyas yok', body: reasonTexts[c.reason ?? 'no_dose'], warn: false };
  }
}

/** Kontaminasyon sıklığı (kural `takviye-kontaminasyon-sikligi`, takviye-sayfa.json); supplements.test.ts bağı denetler. */
export const contamination = {
  min: 9,
  max: 15,
  rule: 'takviye-kontaminasyon-sikligi',
  sources: ['al-saad-2026', 'geyer-2004', 'mancin-2026'],
} as const;

/**
 * Takviyelerim sayfasının doping uyarısı (karar 0062 "Doping uyarısı"): koçtaki sabit uyarı (0038) ve
 * kontaminasyon sıklığı. Her zaman gösterilir.
 */
export const pageDopingWarning = {
  title: dopingWarning.title,
  body: `${dopingWarning.body} Çalışmalarda test edilen ticari takviyelerin yaklaşık %${contamination.min}-${contamination.max}'inde etikette yazmayan yasaklı ya da onaysız madde bulundu; en sık pre-workout, kilo verme ve kas yapma ürünlerinde. Sertifika riski azaltır ama güvence değildir: ürünü ve partisini sertifika kuruluşunun kendi listesinden kontrol et.`,
  sources: [...dopingWarning.sources, ...contamination.sources],
} as const;

export const supplementsIntro =
  'Kullandığın takviyeler ve dozları. Uygulama dozunu kaynaktaki aralıkla kıyaslar; doz önermez.';

export const supplementCardFooter = 'Sağa kaydır: aldım. Sola: almadım. Yukarı ya da aşağı: sonra sor. Hedef ya da seri tutulmaz.';

/** Bugün destesi (karar 0062 eki, 2026-12-06): kaydırma yönleri ve düğmeler aynı adı taşır. */
export const deckActions = {
  taken: 'Aldım',
  skipped: 'Almadım',
  later: 'Sonra',
} as const;

/** Destenin üstünde kalan kart sayısı; ilerleme, başarı değil. */
export function deckRemaining(count: number): string {
  return count === 1 ? 'Son takviye' : `${count} takviye kaldı`;
}

/** Deste bitince özet satırı. */
export function deckSummary(taken: number, skipped: number, later: number): { title: string; detail: string } {
  const parts = [taken > 0 ? `${taken} aldım` : null, skipped > 0 ? `${skipped} almadım` : null].filter(Boolean);
  if (later > 0) {
    return { title: later === 1 ? '1 takviye sonra sorulacak' : `${later} takviye sonra sorulacak`, detail: parts.join(' · ') };
  }
  return { title: 'Bugünküler işaretli', detail: parts.join(' · ') };
}

export const deckAskNow = 'Şimdi sor';

/** Ekran okuyucu: kartın kaydırma yerine düğmelerle de karar verildiği. */
export const deckHint = 'Kaydırarak ya da aşağıdaki düğmelerle karar ver.';

/** Bugün kartında "Gerektikçe" satırı. */
export function asNeededLabel(count: number): string {
  return `Gerektikçe (${count})`;
}

interface ListedDose {
  catalogId: string | null;
  dose: number | null;
  unit: SupplementUnit | null;
  components: readonly ComponentDose[] | null;
  formDoses?: readonly { form: string; dose: number }[] | null;
  servingsPerDay?: number | null;
}

/**
 * Doz özeti: dozu (birden çok formda form başına miktarlar ve toplam) ya da (doz alanı olmayan birleşik üründe) girilen
 * bileşen dozları; hiçbiri yoksa "Doz yok".
 */
export function doseSummary(s: ListedDose): string {
  const base = baseDoseSummary(s);
  return s.servingsPerDay && base !== 'Doz yok' ? `${base} · ${servingsLabel(s.servingsPerDay)}` : base;
}

function baseDoseSummary(s: ListedDose): string {
  if (s.dose !== null && s.unit && s.formDoses && s.formDoses.length > 1) {
    const unit = s.unit;
    return `${formatDose(s.dose, unit)} (${s.formDoses.map((f) => `${formLabel(f.form)} ${formatDose(f.dose, unit)}`).join(' + ')})`;
  }
  if (s.dose !== null && s.unit) return formatDose(s.dose, s.unit);
  const parts = (s.components ?? []).map((c) => `${catalogItem(c.item)?.name ?? c.item} ${formatDose(c.dose, c.unit)}`);
  return parts.length > 0 ? parts.join(', ') : 'Doz yok';
}

/**
 * Liste satırındaki kısa sonuç. Doz alanı olmayan kategoride (ör. pre-workout) bileşenlerden biri üst sınırı
 * aşıyorsa o; değilse kategori yüksek riskliyse bu söylenir.
 */
export function listVerdict(s: ListedDose, weightKg: number | null): string {
  const item = s.catalogId ? catalogItem(s.catalogId) : null;
  if (item && item.units.length === 0) {
    const over = compareComponents(s.components, weightKg).find((c) => c.comparison.verdict === 'above_upper');
    if (over) return verdictCopy(over.comparison).short;
    if (item.evidence === 'high_risk') return 'Yüksek riskli';
  }
  return verdictCopy(compareDose({ catalogId: s.catalogId, dose: s.dose, unit: s.unit }, weightKg)).short;
}

// --- "Listemi yorumla" (karar 0062 Aşama F) ---

export const reviewCardTitle = 'Koçun yorumu';
export const reviewAction = 'Listemi yorumla';
export const reviewAgainAction = 'Yeniden yorumla';
export const reviewWriting = 'Koç listeni yorumluyor. Yarım dakika kadar sürebilir.';
export const reviewIntro = `Koç listeni kaynaklarla yorumlar. Koça takviye adları, dozlar, motorun kıyası ve son ${supplementReviewWindowDays} günde işaretlediğin gün sayısı gider; HRV, uyku gibi günlük değerler gitmez.`;
export const reviewFooter = 'Doz kıyası uygulamanın hesabından, yorumlar kaynak özetlerinden. Doz önerisi ya da tanı değil.';
export const reviewDemoNote = 'Demo: önceden yazılmış sentetik yorum; yapay zeka çağrılmadı.';
export const reviewLimit = `Son ${limitWindowHours} saatte ${supplementReviewDailyLimit} yorum hakkı doldu; daha sonra yeniden isteyebilirsin.`;
export const reviewNoSource = {
  title: 'Kaynaklı yorum yok',
  body: 'Listende katalogdaki bir takviye yok ya da koç kaynaklarda dayanak bulamadı. Katalog dışı takviyeye yorum yapılmaz.',
};
export const reviewRejected = {
  title: 'Yorum gösterilmiyor',
  body: 'Koçun yazdığı cümleler kaynak denetiminden geçmedi. Biraz sonra yeniden isteyebilirsin.',
};
export const reviewFailedTitle = 'Koç yorum yazamadı';
export const reviewInvalid = 'Liste biçim denetiminden geçmedi, koça gönderilmedi.';

export function reviewRemaining(used: number): string {
  const left = Math.max(0, supplementReviewDailyLimit - used);
  return left > 0 ? `${left} yorum hakkın kaldı.` : reviewLimit;
}

// --- Takviyelerim tasarımı (2026-12-06; maket design/maketler/takviyelerim.html) ---

/** Listede ve ayrıntıdaki kısa kanıt etiketi (uzun adı evidenceLabels). */
export const evidenceShort: Record<EvidenceClass, string> = {
  performance: 'İyi kanıt',
  deficiency: 'Eksiklikte',
  limited: 'Sınırlı',
  no_benefit: 'Yarar yok',
  high_risk: 'Yüksek risk',
};

/** Kanıt noktasının renk anahtarı (palet: statusInk / noticeInk / inkMuted). */
export const evidenceTone: Record<EvidenceClass, 'green' | 'blue' | 'yellow' | 'muted' | 'red'> = {
  performance: 'green',
  deficiency: 'blue',
  limited: 'yellow',
  no_benefit: 'muted',
  high_risk: 'red',
};

/** Ayrıntıdaki bulgu sekmeleri: Özet her gruptan katalog sırasıyla ilk (en güçlü) bulguyu gösterir. */
export type FindingTab = 'summary' | 'benefit' | 'limits' | 'safety';
export const findingTabLabels: Record<FindingTab, string> = {
  summary: 'Özet',
  benefit: 'Yararı',
  limits: 'Sınırları',
  safety: 'Güvenlik',
};
const tabOfTone: Record<Finding['tone'], Exclude<FindingTab, 'summary'>> = {
  positive: 'benefit',
  mixed: 'limits',
  negative: 'limits',
  info: 'limits',
  safety: 'safety',
};
export const summaryHeads: Record<Exclude<FindingTab, 'summary'>, string> = {
  benefit: 'En güçlü yarar',
  limits: 'Sınırı',
  safety: 'Güvenlik',
};

export function findingGroups(findings: readonly Finding[]): Record<FindingTab, Finding[]> {
  const groups: Record<FindingTab, Finding[]> = { summary: [], benefit: [], limits: [], safety: [] };
  for (const f of findings) groups[tabOfTone[f.tone]].push(f);
  for (const tab of ['benefit', 'limits', 'safety'] as const) if (groups[tab][0]) groups.summary.push(groups[tab][0]);
  return groups;
}

export function findingTabOf(f: Finding): Exclude<FindingTab, 'summary'> {
  return tabOfTone[f.tone];
}

/** Liste "ne zaman"a göre gruplanır (kullanıcı kararı, 2026-12-06). */
export const frequencyGroupLabels: Record<SupplementFrequency, string> = {
  daily: 'Her gün',
  training_day: 'Antrenman günü',
  match_day: 'Maç günü',
  as_needed: 'Gerektikçe',
};

/** Çoklu kullanım notu (kural `takviye-coklu-kullanim`); listede en az iki takviye varken. Test bağı denetler. */
const multiUse = { elitePct: 64, medianProducts: 3, unawarePct: 81 } as const;
export const multiUseNote = {
  rule: 'takviye-coklu-kullanim',
  minItems: 2,
  ...multiUse,
  sources: ['baltazar-martins-2019', 'al-saad-2026', 'mancin-2026'],
  title: 'Birden çok takviye',
  body: `Bir çalışmada elit sporcuların %${multiUse.elitePct}'ü takviye kullanıyordu; kullananlar genellikle ${multiUse.medianProducts} ürünü birlikte alıyordu ve %${multiUse.unawarePct}'i ürünün güvenli olup olmadığını nasıl kontrol edeceğini bilmiyordu. Her ürün ayrı kontaminasyon riski taşır; takviyelerin birbiriyle etkileşimini sporcuda inceleyen derleme yok. Listeni bir spor hekimi ya da diyetisyenle gözden geçir.`,
} as const;

/** Antioksidan notu (kural `takviye-antioksidan-adaptasyon`): ilgili kalemlerin ayrıntısında. Test bağı denetler. */
export const antioxidantNote = {
  rule: 'takviye-antioksidan-adaptasyon',
  items: ['c-vitamini', 'e-vitamini', 'koenzim-q10', 'alfa-lipoik-asit', 'visne'],
  sources: ['gonzalez-2026', 'paulsen-2014', 'clifford-2019', 'dutra-2020', 'malm-1997', 'zhu-2026', 'martinez-negrin-2020', 'rhodes-2017'],
  title: 'Antioksidanlar ve antrenman uyumu',
  body: 'Uzun süre yüksek doz alınan antioksidanlar antrenman uyumunu köreltebilir; etki bileşiğe göre değişir. C ve E vitamini dayanıklılıkta hücresel uyumu, kuvvet antrenmanında kas büyümesini azaltabilir; koenzim Q10 için yoğun sprint antrenmanında küçük bir olumsuz işaret var; polifenoller kuvvet uyumunu belirgin değiştirmiyor.',
} as const;
