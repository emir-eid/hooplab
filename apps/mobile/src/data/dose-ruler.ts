// Doz cetveli geometrisi (karar 0062 eki, Takviyelerim tasarımı 2026-12-06): motorun kıyas sonucunu tek bir eksene
// koyar. Kaynağın aralığı şerit, resmi üst sınır çentik, girilen doz işaretçi; hepsi 0-1 arası oran. Sayılar
// motordan gelir (compareDose); burada eşik yazılmaz. Aralık da üst sınır da yoksa cetvel çizilmez (null): boş
// çizgide işaretçinin konumu hiçbir şey anlatmaz.

import { catalogItem, convertDose, type DoseComparison, type SupplementUnit } from '@hooplab/engine';

export interface RulerGeometry {
  unit: SupplementUnit;
  /** Eksenin sağ ucu (birim cinsinden); en büyük değerin biraz ötesi. */
  max: number;
  band: { from: number; to: number; min: number; maxValue: number } | null;
  upper: { at: number; value: number } | null;
  pin: { at: number; value: number };
}

/** Eksen en büyük değerden bu kadar uzun: işaretçi ve çentik kenara yapışmasın (görsel seçim). */
const HEADROOM = 1.25;

export function rulerGeometry(c: DoseComparison, catalogId: string | null): RulerGeometry | null {
  if (c.verdict === 'no_comparison' || !c.dose) return null;
  const unit = c.dose.unit;
  const item = catalogId ? catalogItem(catalogId) : null;
  const upperValue = c.upper && item ? convertDose(c.upper.value, c.upper.unit, unit, item) : null;
  if (!c.range && upperValue === null) return null;
  const max = Math.max(c.range?.max ?? 0, upperValue ?? 0, c.dose.value) * HEADROOM;
  const at = (v: number) => Math.min(1, Math.max(0, v / max));
  return {
    unit,
    max,
    band: c.range ? { from: at(c.range.min), to: at(c.range.max), min: c.range.min, maxValue: c.range.max } : null,
    upper: upperValue !== null ? { at: at(upperValue), value: upperValue } : null,
    pin: { at: at(c.dose.value), value: c.dose.value },
  };
}
