// Uygulamanın kurduğu "Listemi yorumla" gövdesi sunucunun doğrulamasından geçiyor mu (sözleşme iki tarafta aynı).

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { kbRules, kbSources } from '../../../../supabase/functions/_shared/coach/kb-data.ts';
import { DEFAULT_PROFILE, forProfile } from '../../../../supabase/functions/_shared/coach/kb.ts';
import { parseReviewBody, reviewBlocks } from '../../../../supabase/functions/_shared/coach/supplement-review.ts';
import { buildReviewItems } from './supplement-review-items.ts';
import type { Supplement } from './supplement-view.ts';

const base: Omit<Supplement, 'id'> = { catalogId: null, customName: null, form: null, dose: null, unit: null, formDoses: null, components: null, servingsPerDay: null, frequency: 'daily', archivedAt: null };
const list: Supplement[] = [
  { ...base, id: 'a', catalogId: 'kreatin', dose: 5, unit: 'g' },
  { ...base, id: 'b', catalogId: 'd-vitamini', dose: 2000, unit: 'iu' },
  { ...base, id: 'c', catalogId: 'kafein', dose: 200, unit: 'mg', frequency: 'match_day' },
  { ...base, id: 'd', catalogId: 'magnezyum', form: 'sitrat', dose: 400, unit: 'mg', frequency: 'as_needed' },
  { ...base, id: 'e', catalogId: 'pre-workout', components: [{ item: 'kafein', dose: 300, unit: 'mg' }] },
  { ...base, id: 'f', catalogId: 'omega-3' },
  { ...base, id: 'g', customName: 'Sentetik probiyotik' },
];
const kb = forProfile({ sources: kbSources, rules: kbRules }, DEFAULT_PROFILE, 'supplement');
const NOW = new Date('2026-01-15T07:30:00Z');

test('uygulamanın gövdesi sunucuda geçerli; kıyas birimi aralıkla aynı, günlük sağlık değeri yok', () => {
  for (const weight of [78.4, null]) {
    const items = buildReviewItems(list, weight, new Map([['a', { taken: 12, skipped: 2 }], ['b', { taken: 3, skipped: 0 }]]));
    const parsed = parseReviewBody({ date: '2026-01-15', items }, NOW, kb);
    assert.ok(parsed.ok, parsed.ok ? '' : parsed.errors.join('\n'));
    assert.equal(items[0]!.takenDays, 12);
    assert.equal(items[0]!.skippedDays, 2);
    assert.equal(items[2]!.skippedDays, 0);
    assert.equal(items[6]!.doses.length, 0);
    // D vitamini IU'dan üst sınırın birimine (µg) çevrilmiş gider.
    assert.equal(items[1]!.doses[0]!.unit, items[1]!.doses[0]!.upper?.unit);
    assert.deepEqual(items[4]!.doses.map((d) => d.catalogId), ['kafein']);
    assert.deepEqual(Object.keys(items[0]!).sort(), ['catalogId', 'doses', 'form', 'frequency', 'name', 'skippedDays', 'takenDays']);
    for (const block of reviewBlocks(items)) assert.doesNotMatch(block.text, /undefined|NaN/);
  }
});

test('birden çok form: koça formların adları ve toplam doz gider; uzun ad genel ada iner (2026-12-07)', () => {
  const multi: Supplement = { ...base, id: 'm', catalogId: 'magnezyum', dose: 200, unit: 'mg', formDoses: [{ form: 'sitrat', dose: 120 }, { form: 'malat', dose: 80 }] };
  const long: Supplement = { ...multi, id: 'n', formDoses: [{ form: 'glisinat / bisglisinat', dose: 100 }, { form: 'kompleks (birden çok form)', dose: 100 }] };
  const items = buildReviewItems([multi, long], 78.4, new Map());
  assert.equal(items[0]!.form, 'sitrat + malat');
  assert.equal(items[0]!.doses[0]!.dose, 200);
  assert.equal(items[1]!.form, 'birden çok form');
  const parsed = parseReviewBody({ date: '2026-01-15', items }, NOW, kb);
  assert.ok(parsed.ok, parsed.ok ? '' : parsed.errors.join('\n'));
});
