// Takviye takibi (karar 0062, research/rules/takviye-katalog.json): kaynaklı katalog, doz kıyası, o gün alınacaklar.
// Kişisel doz yok: motor girilen dozu kaynaktaki aralıkla ve resmi üst sınırla kıyaslar, "şu kadar al" demez.
// mg/kg aralıklar en son sabah kilosuyla mutlak doza çevrilir (beslenme hedefiyle aynı kilo). Minerallerde doz
// etiketteki element miktarıdır. Katalog dışı (serbest adlı) takviyeye kıyas yok.

import { isValidWeight } from './nutrition.ts';
import { supplementCatalog } from './supplement-catalog-data.ts';
export { supplementCatalog };

/** Veritabanı CHECK'iyle aynı (supplements.dose_unit, components[].unit; rules-sync testi denetler). */
export const supplementUnits = ['g', 'mg', 'ug', 'iu', 'ml', 'mmol'] as const;
export type SupplementUnit = (typeof supplementUnits)[number];

/** Veritabanı CHECK'iyle aynı (supplements.frequency). */
export const supplementFrequencies = ['daily', 'training_day', 'match_day', 'as_needed'] as const;
export type SupplementFrequency = (typeof supplementFrequencies)[number];

/** Kanıt sınıfları (karar 0062 "Katalog ve kurallar"). */
export const evidenceClasses = ['performance', 'deficiency', 'limited', 'no_benefit', 'high_risk'] as const;
export type EvidenceClass = (typeof evidenceClasses)[number];

/** Kaynaktaki aralığın birimi: mutlak ya da kilo başına. */
export type RangeUnit = SupplementUnit | 'g/kg' | 'mg/kg';

export interface DoseBand {
  min: number;
  max: number;
  unit: RangeUnit;
}

export interface DoseRange {
  /** Birden çok bant (ör. kreatin 3-5 g ya da 0,1 g/kg): kıyas bantların kapsadığı en geniş aralıkla yapılır. */
  bands: readonly DoseBand[];
  /** recommended: kaynağın önerdiği doz; studied: çalışmalarda denenen doz (öneri değil). */
  basis: 'recommended' | 'studied';
  sources: readonly string[];
}

export interface UpperLimit {
  value: number;
  unit: SupplementUnit;
  /** ul: resmi üst sınır; safe_level: resmi güvenli alım düzeyi (UL konamamış); observed_safe_level: gözlenen
   *  güvenli düzey (üstü için veri yetersiz); no_concern_level: bu düzeye kadar güvenlik kaygısı yok (UL değil). */
  kind: 'ul' | 'safe_level' | 'observed_safe_level' | 'no_concern_level';
  /** total: besin + takviye toplamı için; supplement: yalnız takviyeden gelen miktar için. */
  scope: 'total' | 'supplement';
  sources: readonly string[];
}

export interface Finding {
  tone: 'positive' | 'negative' | 'mixed' | 'info' | 'safety';
  text: string;
  sources: readonly string[];
  /** Yalnız bu spor profillerinde gösterilir (karar 0061); yoksa herkese. */
  sport?: readonly string[];
}

export interface CatalogItem {
  /** Katalog kimliği; supplements.catalog_id ve components[].item bununla eşleşir. */
  id: string;
  /** Kuralın kimliği (research/rules/takviye-katalog.json). */
  ruleId: string;
  name: string;
  aliases: readonly string[];
  evidence: EvidenceClass;
  /** Dozun girildiği birimler; ilki varsayılan. Boşsa doz girilmez (ör. kategori). */
  units: readonly SupplementUnit[];
  /** Minerallerde doz etiketteki element miktarıdır (form ayrıca). */
  element: boolean;
  forms: readonly string[];
  range: DoseRange | null;
  upper: UpperLimit | null;
  /** Resmi kurum üst sınır koyamadı (veri yetersiz); "her doz güvenli" anlamına gelmez. upper ile birlikte olmaz. */
  upperNotSet: { sources: readonly string[] } | null;
  /** D vitamini: 1 µg = 40 IU (efsa-2023-d). */
  iuPerUg: number | null;
  /** Nitrat: mmol ↔ mg çevrimi. */
  mgPerMmol: number | null;
  /** Birleşik üründe dozu girilebilen bileşenlerin katalog kimlikleri. */
  components: readonly string[];
  findings: readonly Finding[];
}

export type DoseVerdict =
  | 'below' // kaynaktaki aralığın altında
  | 'in_range' // aralıkta
  | 'above' // aralığın üstünde (üst sınırın altında ya da üst sınır yok)
  | 'above_upper' // resmi üst sınırın (ya da güvenli düzeyin) üstünde
  | 'under_upper' // aralık yok; üst sınırın altında (bu bir öneri değildir)
  | 'no_comparison';

export type NoComparisonReason =
  | 'custom' // serbest adlı takviye: katalog dışı
  | 'unknown_item' // katalogda olmayan kimlik
  | 'no_dose' // doz girilmemiş
  | 'no_reference' // kaynakta aralık ve üst sınır yok
  | 'upper_not_set' // aralık yok; resmi kurum üst sınır koyamadı (veri yetersiz)
  | 'needs_weight' // aralık kilo başına, sabah kilosu yok
  | 'unit_mismatch'; // girilen birim kaynağın birimine çevrilemiyor

export interface DoseComparison {
  verdict: DoseVerdict;
  reason: NoComparisonReason | null;
  /** Kıyasta kullanılan mutlak aralık (kilo başına bantlar kiloyla çevrilmiş), kaynağın biriminde. */
  range: { min: number; max: number; unit: SupplementUnit; basis: DoseRange['basis'] } | null;
  upper: UpperLimit | null;
  /** Girilen doz, kıyas biriminde. */
  dose: { value: number; unit: SupplementUnit } | null;
  /** Gösterilecek kaynaklar: aralığın ve üst sınırın kaynakları. */
  sources: readonly string[];
}

const byId = new Map(supplementCatalog.map((item) => [item.id, item]));

export function catalogItem(id: string): CatalogItem | null {
  return byId.get(id) ?? null;
}

/** Türkçe büyük / küçük harf ve aksan farkını yok sayan arama anahtarı. */
function searchKey(text: string): string {
  return text
    .toLocaleLowerCase('tr')
    .replace(/ı/g, 'i')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

/** Ad ve eş adlarda arama: önce baştan eşleşenler, sonra içinde geçenler; katalog sırası korunur. */
export function searchCatalog(query: string): CatalogItem[] {
  const q = searchKey(query);
  if (!q) return [...supplementCatalog];
  const keys = (item: CatalogItem) => [item.name, ...item.aliases].map(searchKey);
  const prefix = supplementCatalog.filter((item) => keys(item).some((k) => k.startsWith(q) || k.includes(` ${q}`)));
  const inner = supplementCatalog.filter((item) => !prefix.includes(item) && keys(item).some((k) => k.includes(q)));
  return [...prefix, ...inner];
}

const massFactor: Partial<Record<SupplementUnit, number>> = { g: 1_000_000, mg: 1000, ug: 1 };

/** Dozu `to` birimine çevirir; çevrilemiyorsa null. Kütle birimleri birbirine; IU ve mmol yalnız kalemin kaynaklı çevrimiyle. */
export function convertDose(value: number, from: SupplementUnit, to: SupplementUnit, item: CatalogItem): number | null {
  if (from === to) return value;
  const toUg = (v: number, unit: SupplementUnit): number | null => {
    const f = massFactor[unit];
    if (f !== undefined) return v * f;
    if (unit === 'iu' && item.iuPerUg) return v / item.iuPerUg;
    if (unit === 'mmol' && item.mgPerMmol) return v * item.mgPerMmol * 1000;
    return null;
  };
  const fromUg = (ug: number, unit: SupplementUnit): number | null => {
    const f = massFactor[unit];
    if (f !== undefined) return ug / f;
    if (unit === 'iu' && item.iuPerUg) return ug * item.iuPerUg;
    if (unit === 'mmol' && item.mgPerMmol) return ug / 1000 / item.mgPerMmol;
    return null;
  };
  const ug = toUg(value, from);
  return ug === null ? null : fromUg(ug, to);
}

/** Kayan nokta artığı sınır kıyasını bozmasın (ör. 0,3 g/kg × 80 kg). */
const EPS = 1e-9;
const lt = (a: number, b: number) => a < b - EPS * Math.max(1, Math.abs(b));
const gt = (a: number, b: number) => a > b + EPS * Math.max(1, Math.abs(b));

/** Bandın mutlak karşılığı; kilo başına bantta kilo yoksa null. */
function absoluteBand(band: DoseBand, weightKg: number | null): { min: number; max: number; unit: SupplementUnit } | null {
  if (band.unit === 'g/kg' || band.unit === 'mg/kg') {
    if (weightKg === null || !isValidWeight(weightKg)) return null;
    return { min: band.min * weightKg, max: band.max * weightKg, unit: band.unit === 'g/kg' ? 'g' : 'mg' };
  }
  return { min: band.min, max: band.max, unit: band.unit };
}

export interface DoseInput {
  catalogId: string | null;
  dose: number | null;
  unit: SupplementUnit | null;
}

function noComparison(reason: NoComparisonReason, item: CatalogItem | null): DoseComparison {
  return { verdict: 'no_comparison', reason, range: null, upper: item?.upper ?? null, dose: null, sources: [] };
}

/**
 * Girilen dozu kaynaktaki aralıkla ve üst sınırla kıyaslar (karar 0062 "Doz kıyası"). Üst sınır aşımı aralıktan
 * önce gelir. Aralığın birden çok bandı varsa (mutlak ve kilo başına) kıyas bantların kapsadığı en geniş aralıkla
 * yapılır; kilo yoksa yalnız mutlak bantlar kullanılır.
 */
export function compareDose(input: DoseInput, weightKg: number | null): DoseComparison {
  if (input.catalogId === null) return noComparison('custom', null);
  const item = catalogItem(input.catalogId);
  if (!item) return noComparison('unknown_item', null);
  if (input.dose === null || input.unit === null || !(input.dose > 0)) return noComparison('no_dose', item);
  if (!item.range && !item.upper) {
    if (item.upperNotSet) return { ...noComparison('upper_not_set', item), sources: item.upperNotSet.sources };
    return noComparison('no_reference', item);
  }

  const bands = item.range ? item.range.bands.map((b) => absoluteBand(b, weightKg)) : [];
  const usable = bands.filter((b): b is NonNullable<typeof b> => b !== null);
  if (item.range && usable.length === 0 && !item.upper) return noComparison('needs_weight', item);

  // Kıyas birimi: aralık varsa ilk kullanılabilir bandın birimi, yoksa üst sınırın birimi.
  const unit = usable[0]?.unit ?? item.upper!.unit;
  const dose = convertDose(input.dose, input.unit, unit, item);
  if (dose === null) return noComparison('unit_mismatch', item);

  const sources = [...new Set([...(item.range?.sources ?? []), ...(item.upper?.sources ?? [])])];
  const doseOut = { value: dose, unit };

  if (item.upper) {
    const upper = convertDose(item.upper.value, item.upper.unit, unit, item);
    if (upper !== null && gt(dose, upper)) {
      return { verdict: 'above_upper', reason: null, range: null, upper: item.upper, dose: doseOut, sources };
    }
  }

  if (usable.length === 0) {
    // Aralık yok (ya da kilo başına ve kilo yok); üst sınırın altında.
    if (item.range) return { ...noComparison('needs_weight', item), dose: doseOut };
    return { verdict: 'under_upper', reason: null, range: null, upper: item.upper, dose: doseOut, sources };
  }

  const converted = usable.map((b) => ({
    min: convertDose(b.min, b.unit, unit, item)!,
    max: convertDose(b.max, b.unit, unit, item)!,
  }));
  const min = Math.min(...converted.map((b) => b.min));
  const max = Math.max(...converted.map((b) => b.max));
  const range = { min, max, unit, basis: item.range!.basis };
  const verdict: DoseVerdict = lt(dose, min) ? 'below' : gt(dose, max) ? 'above' : 'in_range';
  return { verdict, reason: null, range, upper: item.upper, dose: doseOut, sources };
}

export interface ComponentDose {
  item: string;
  dose: number;
  unit: SupplementUnit;
}

/** Birleşik üründe yalnız dozu girilen bileşenler kıyaslanır (karar 0062). */
export function compareComponents(
  components: readonly ComponentDose[] | null,
  weightKg: number | null,
): { item: string; comparison: DoseComparison }[] {
  return (components ?? []).map((c) => ({
    item: c.item,
    comparison: compareDose({ catalogId: c.item, dose: c.dose, unit: c.unit }, weightKg),
  }));
}

/** Kalemin bulguları, profilin sporuna göre süzülmüş (karar 0061: basketbola özgü bulgu fitness'ta gösterilmez). */
export function findingsFor(item: CatalogItem, sport: string): Finding[] {
  return item.findings.filter((f) => !f.sport || f.sport.includes(sport));
}

export interface ListedSupplement {
  frequency: SupplementFrequency;
  archivedAt: string | null;
}

/**
 * Bugün kartı (karar 0062 "Günlük işaret"): her gün olanlar; antrenman günü olanlar o gün antrenman varsa; maç
 * günü olanlar maç işareti varsa. "Gerektikçe" olanlar ayrı. Arşivlenenler yok. Sayı, hedef ve seri yok.
 */
export function supplementsForDay<T extends ListedSupplement>(
  list: readonly T[],
  day: { training: boolean; match: boolean },
): { due: T[]; asNeeded: T[] } {
  const active = list.filter((s) => s.archivedAt === null);
  const due = active.filter(
    (s) =>
      s.frequency === 'daily' ||
      (s.frequency === 'training_day' && day.training) ||
      (s.frequency === 'match_day' && day.match),
  );
  return { due, asNeeded: active.filter((s) => s.frequency === 'as_needed') };
}
