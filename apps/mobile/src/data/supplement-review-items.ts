// "Listemi yorumla" isteğinin kalemleri (karar 0062 Aşama F): ad, form, sıklık, son 14 günde aldım / almadım gün sayısı
// ve motorun doz kıyası. Saf modül; supplement-review-items.test.ts gövdeyi sunucunun doğrulamasından geçirir.

import { catalogItem, compareComponents, compareDose, type DoseComparison } from '@hooplab/engine';

import type { ReviewDose, ReviewItem } from '../../../../supabase/functions/_shared/coach/contract.ts';
import { supplementName, type IntakeCounts, type Supplement } from './supplement-view.ts';

/** Koça giden form: tek form ya da birden çok formun adları (sözleşme en çok 40 karakter; sığmazsa genel ad). */
function reviewForm(s: Supplement): string | null {
  if (!s.formDoses) return s.form;
  const joined = s.formDoses.map((f) => f.form).join(' + ');
  return joined.length <= 40 ? joined : 'birden çok form';
}

function reviewDose(catalogId: string, label: string, dose: number, unit: ReviewDose['unit'], c: DoseComparison): ReviewDose {
  // Kıyas yapıldıysa doz kıyasın biriminde gider (aralık ve üst sınırla aynı birim; model birim çevirmez).
  const shown = c.dose ?? { value: dose, unit };
  return {
    catalogId,
    label,
    dose: shown.value,
    unit: shown.unit,
    verdict: c.verdict,
    range: c.range,
    upper: c.upper ? { value: c.upper.value, unit: c.upper.unit, kind: c.upper.kind, scope: c.upper.scope } : null,
  };
}

/**
 * İstek gövdesinin kalemleri: ad, form, sıklık, son 14 günde işaretlenen gün sayısı ve motorun kıyası (kalemin dozu
 * ve girilen bileşenler). Katalog dışı kalemde kıyas yok.
 */
export function buildReviewItems(list: readonly Supplement[], weightKg: number | null, days: ReadonlyMap<string, IntakeCounts>): ReviewItem[] {
  return list.map((s) => {
    const doses: ReviewDose[] = [];
    if (s.catalogId && s.dose !== null && s.unit) {
      doses.push(reviewDose(s.catalogId, supplementName(s), s.dose, s.unit, compareDose({ catalogId: s.catalogId, dose: s.dose, unit: s.unit }, weightKg)));
    }
    if (s.catalogId) {
      for (const [i, c] of compareComponents(s.components, weightKg).entries()) {
        const component = s.components![i]!;
        doses.push(reviewDose(c.item, catalogItem(c.item)?.name ?? c.item, component.dose, component.unit, c.comparison));
      }
    }
    return {
      name: supplementName(s),
      catalogId: s.catalogId,
      form: reviewForm(s),
      frequency: s.frequency,
      takenDays: days.get(s.id)?.taken ?? 0,
      skippedDays: days.get(s.id)?.skipped ?? 0,
      doses,
    };
  });
}

