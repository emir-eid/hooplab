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
  components: ComponentDose[] | null;
  frequency: SupplementFrequency;
  archivedAt: string | null;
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
  components: unknown;
  frequency: string;
  archived_at: string | null;
}

export const supplementColumns = 'id, catalog_id, custom_name, form, dose, dose_unit, components, frequency, archived_at';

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
    components: toComponents(row.components),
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
    form: input.form,
    dose: hasDose ? input.dose : null,
    dose_unit: hasDose ? input.unit : null,
    components: input.components && input.components.length > 0 ? input.components : null,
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
