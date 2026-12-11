// Takviye listesinin satır dönüşümleri ve günün bağlamı (karar 0062). Saf fonksiyonlar; veri erişimi data/supplements.ts.

import {
  catalogItem,
  supplementFrequencies,
  supplementUnits,
  type ComponentDose,
  type DayType,
  type SupplementFrequency,
  type SupplementUnit,
} from '@hooplab/engine';

export interface Supplement {
  id: string;
  catalogId: string | null;
  customName: string | null;
  form: string | null;
  dose: number | null;
  unit: SupplementUnit | null;
  /** Birden çok formlu ürün (2026-12-07): form başına miktar (birim `unit`); varsa dose toplamdır, form boştur. */
  formDoses: FormDose[] | null;
  components: ComponentDose[] | null;
  /**
   * Günde kaç tablet / kapsül / ölçek (2026-12-11). dose, formDoses ve components yine günlük toplamdır; bu alan
   * yalnız gösterim ve düzenleme içindir (tablet başı miktar = günlük / adet).
   */
  servingsPerDay: number | null;
  frequency: SupplementFrequency;
  archivedAt: string | null;
}

export interface FormDose {
  form: string;
  dose: number;
}

/** Kaydedilecek alanlar; id varsa güncellenir. */
export type SupplementInput = Omit<Supplement, 'id' | 'archivedAt'> & { id?: string };

export interface SupplementRow {
  id: string;
  catalog_id: string | null;
  custom_name: string | null;
  form: string | null;
  dose: number | string | null;
  dose_unit: string | null;
  form_doses?: unknown;
  components: unknown;
  servings_per_day?: number | string | null;
  frequency: string;
  archived_at: string | null;
}

export const supplementColumns = 'id, catalog_id, custom_name, form, dose, dose_unit, form_doses, components, servings_per_day, frequency, archived_at';

const isUnit = (u: unknown): u is SupplementUnit => typeof u === 'string' && (supplementUnits as readonly string[]).includes(u);
const isFrequency = (f: unknown): f is SupplementFrequency =>
  typeof f === 'string' && (supplementFrequencies as readonly string[]).includes(f);

function toComponents(raw: unknown): ComponentDose[] | null {
  if (!Array.isArray(raw)) return null;
  const list = raw.flatMap((c: unknown) => {
    const o = c as { item?: unknown; dose?: unknown; unit?: unknown };
    return typeof o?.item === 'string' && typeof o.dose === 'number' && isUnit(o.unit) ? [{ item: o.item, dose: o.dose, unit: o.unit }] : [];
  });
  return list.length > 0 ? list : null;
}

function toFormDoses(raw: unknown): FormDose[] | null {
  if (!Array.isArray(raw)) return null;
  const list = raw.flatMap((f: unknown) => {
    const o = f as { form?: unknown; dose?: unknown };
    return typeof o?.form === 'string' && typeof o.dose === 'number' && o.dose > 0 ? [{ form: o.form, dose: o.dose }] : [];
  });
  return list.length >= 2 ? list : null;
}

/**
 * Ondalık kayan nokta artığını siler (0,1 + 0,2 = 0,30000000000000004). Veritabanı toplamı numeric olarak tam
 * hesaplar; gönderilen sayı da onunla aynı ondalık yazımda olmalı. Girdiler en çok 2 ondalık, adet 0,5 adımlı:
 * 6 ondalık yeter.
 */
export function roundAmount(value: number): number {
  return Math.round(value * 1e6) / 1e6;
}

/** Form miktarlarının toplamı (veritabanı CHECK'i dose'un tam bu toplam olmasını ister). */
export function formDosesTotal(list: readonly FormDose[]): number {
  return roundAmount(list.reduce((sum, f) => sum + f.dose, 0));
}

/** Veritabanı CHECK'iyle aynı: 0,5 adımlı, 0'dan büyük, en çok 20 (veri girişi sınırı, bilimsel eşik değil). */
export const servingsMax = 20;
export function servingsValid(n: number | null): n is number {
  return n !== null && n > 0 && n <= servingsMax && Number.isInteger(n * 2);
}

/** Tablet başı miktardan günlük toplam. Adet yoksa miktar zaten günlüktür. */
export function dailyAmount(perServing: number, servings: number | null): number {
  return servings === null ? perServing : roundAmount(perServing * servings);
}

/** Kayıttaki günlük toplamdan tablet başı miktar (düzenleme formu için). */
export function perServingAmount(daily: number, servings: number | null): number {
  return servings === null ? daily : roundAmount(daily / servings);
}

function toServings(raw: unknown): number | null {
  const n = raw === null || raw === undefined ? null : Number(raw);
  return n !== null && Number.isFinite(n) && servingsValid(n) ? n : null;
}

export function toSupplement(row: SupplementRow): Supplement {
  const dose = row.dose === null ? null : Number(row.dose);
  const unit = isUnit(row.dose_unit) ? row.dose_unit : null;
  return {
    id: row.id,
    catalogId: row.catalog_id,
    customName: row.custom_name,
    form: row.form,
    dose: dose !== null && Number.isFinite(dose) && unit ? dose : null,
    unit: dose !== null && unit ? unit : null,
    formDoses: toFormDoses(row.form_doses),
    components: toComponents(row.components),
    servingsPerDay: toServings(row.servings_per_day),
    frequency: isFrequency(row.frequency) ? row.frequency : 'daily',
    archivedAt: row.archived_at,
  };
}

/** Veritabanı satırı (insert / update gövdesi). Doz birimsiz, birim dozsuz gitmez (CHECK ile aynı). */
export function toRow(input: SupplementInput) {
  const hasDose = input.dose !== null && input.unit !== null;
  return {
    catalog_id: input.catalogId,
    custom_name: input.catalogId === null ? input.customName : null,
    // Birden çok form: dose toplam, form boş (veritabanı CHECK'i). Tek formda form sütunu.
    form: input.formDoses ? null : input.form,
    dose: input.formDoses && hasDose ? formDosesTotal(input.formDoses) : hasDose ? input.dose : null,
    dose_unit: hasDose ? input.unit : null,
    form_doses: input.formDoses && hasDose ? input.formDoses : null,
    components: input.components && input.components.length > 0 ? input.components : null,
    // Adet ancak bir miktarla anlamlı (veritabanı CHECK'i).
    servings_per_day:
      servingsValid(input.servingsPerDay) && (hasDose || (input.components?.length ?? 0) > 0) ? input.servingsPerDay : null,
    frequency: input.frequency,
  };
}

/** Listede ve kartta görünen ad: katalog adı ya da serbest ad. */
export function supplementName(s: Pick<Supplement, 'catalogId' | 'customName'>): string {
  if (s.catalogId) return catalogItem(s.catalogId)?.name ?? s.catalogId;
  return s.customName ?? 'Takviye';
}

/**
 * Bugün kartının gün bağlamı (karar 0062 "Günlük işaret"): antrenman günü, o gün seans kaydı ya da antrenman
 * gün tipi (antrenman, yüksek yük) varsa; maç günü, maç işareti varsa.
 */
export function supplementDay(input: { sessions: number; dayType: DayType | null; matchDay: boolean }): {
  training: boolean;
  match: boolean;
} {
  return {
    training: input.sessions > 0 || input.dayType === 'training' || input.dayType === 'high',
    match: input.matchDay,
  };
}

/** Günün kararı (karar 0062 eki, 2026-12-06): alındı ya da alınmadı. Satır yoksa karar yok. */
export type IntakeStatus = 'taken' | 'skipped';

export interface IntakeRow {
  supplement_id: string;
  /** Eski satırlarda ve eski uygulamada yazılanlarda veritabanı varsayılanı 'taken'. */
  status: string | null;
}

export interface IntakeCounts {
  taken: number;
  skipped: number;
}

function toStatus(raw: string | null): IntakeStatus {
  return raw === 'skipped' ? 'skipped' : 'taken';
}

export function intakeMap(rows: readonly IntakeRow[]): Map<string, IntakeStatus> {
  return new Map(rows.map((r) => [r.supplement_id, toStatus(r.status)]));
}

export function intakeCounts(rows: readonly IntakeRow[]): Map<string, IntakeCounts> {
  const counts = new Map<string, IntakeCounts>();
  for (const r of rows) {
    const c = counts.get(r.supplement_id) ?? { taken: 0, skipped: 0 };
    c[toStatus(r.status)] += 1;
    counts.set(r.supplement_id, c);
  }
  return counts;
}

/**
 * Bugün destesi (karar 0062 eki): o gün alınacaklardan kararı verilmemiş ve ertelenmemiş olanlar, liste sırasıyla.
 * Özet: kararı verilenlerin sayısı; ertelenen sayısı ayrı ("Şimdi sor" için).
 */
export function supplementDeck(
  due: readonly Supplement[],
  status: ReadonlyMap<string, IntakeStatus>,
  isLater: (id: string) => boolean,
): { queue: Supplement[]; taken: number; skipped: number; later: number } {
  const queue: Supplement[] = [];
  let taken = 0;
  let skipped = 0;
  let later = 0;
  for (const s of due) {
    const st = status.get(s.id);
    if (st === 'taken') taken += 1;
    else if (st === 'skipped') skipped += 1;
    else if (isLater(s.id)) later += 1;
    else queue.push(s);
  }
  return { queue, taken, skipped, later };
}
