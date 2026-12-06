// Takviye metinleri (karar 0062): sayfa uyarısı kurala ve kaynağına bağlı, kıyas metni doz önermez.

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { compareDose, supplementCatalog, type DoseComparison } from '@hooplab/engine';

import { sources } from './sources.ts';
import { antioxidantNote, contamination, findingGroups, formatAmount, formLabel, multiUseNote, pageDopingWarning, verdictCopy } from './supplements.ts';

const rulesFile = new URL('../../../../research/rules/takviye-sayfa.json', import.meta.url);

test('kontaminasyon sıklığı takviye-kontaminasyon-sikligi kuralının değeri ve kaynakları', () => {
  const doc = JSON.parse(readFileSync(rulesFile, 'utf8')) as { rules: { id: string; value: { contamination_pct: number[] }; sources: string[] }[] };
  const rule = doc.rules.find((r) => r.id === contamination.rule);
  assert.ok(rule);
  assert.deepEqual(rule.value.contamination_pct, [contamination.min, contamination.max]);
  assert.deepEqual([...contamination.sources].sort(), [...rule.sources].sort());
  for (const id of pageDopingWarning.sources) assert.ok(id in sources, id);
  assert.match(pageDopingWarning.body, /WADA/);
  assert.match(pageDopingWarning.body, new RegExp(`%${contamination.min}-${contamination.max}`));
});

test('kıyas metni doz önermez, aralık dışında uzmana yönlendirir', () => {
  const weights = [null, 78];
  const verdicts = new Set<string>();
  for (const item of supplementCatalog) {
    for (const unit of item.units) {
      for (const dose of [0.001, 1, 50, 400, 5000, 99999]) {
        for (const w of weights) {
          const c = compareDose({ catalogId: item.id, dose, unit }, w);
          verdicts.add(c.verdict);
          const copy = verdictCopy(c);
          const text = `${copy.short} ${copy.body}`;
          assert.doesNotMatch(text, /(?<!\p{L})(al|alın|bırak|artır|azalt|kes)(?!\p{L})/iu, `${item.id} ${dose}${unit}: ${text}`);
          assert.doesNotMatch(text, /â/);
          assert.doesNotMatch(text, /undefined|NaN/);
          if (c.verdict === 'below' || c.verdict === 'above' || c.verdict === 'above_upper') assert.match(text, /doktorunla ya da diyetisyeninle/);
          assert.equal(copy.warn, c.verdict === 'above_upper');
        }
      }
    }
  }
  // Örnek dozlar bütün sonuçları üretiyor (metinlerin hepsi denendi).
  assert.deepEqual([...verdicts].sort(), ['above', 'above_upper', 'below', 'in_range', 'no_comparison', 'under_upper']);
});

test('kıyas yok nedeni metne çevrilir', () => {
  const c: DoseComparison = compareDose({ catalogId: null, dose: null, unit: null }, null);
  assert.match(verdictCopy(c).body, /Katalog dışı/);
  assert.match(verdictCopy(compareDose({ catalogId: 'kafein', dose: 200, unit: 'mg' }, null)).body, /sabah kilosu/);
});

test('kilo başına aralık kiloyla birlikte açıklanır', () => {
  const c = compareDose({ catalogId: 'kafein', dose: 200, unit: 'mg' }, 78.4);
  const body = verdictCopy(c, { catalogId: 'kafein', weightKg: 78.4 }).body;
  assert.match(body, /3-6 mg\/kg/);
  assert.match(body, /78,4 kg/);
});

test('sayı gösterimi Türkçe ve kısa', () => {
  assert.equal(formatAmount(5), '5');
  assert.equal(formatAmount(0.25), '0,25');
  assert.equal(formatAmount(234.0000001), '234');
  assert.equal(formatAmount(12.34), '12,3');
  assert.equal(formatAmount(0.001), '0,001');
  assert.equal(formatAmount(2000), '2000');
  assert.equal(formatAmount(10000), '10.000');
});

test('form adı ekranda Türkçe kurala göre büyük harfle başlar', () => {
  assert.equal(formLabel('sitrat'), 'Sitrat');
  assert.equal(formLabel('glisinat / bisglisinat'), 'Glisinat / bisglisinat');
  assert.equal(formLabel('iyot'), 'İyot');
  assert.equal(formLabel('L-treonat'), 'L-treonat');
  for (const item of supplementCatalog) {
    for (const f of item.forms) assert.ok(!/^\p{Ll}/u.test(formLabel(f)), `${item.id}: ${f}`);
  }
});

test('sayfa notları takviye-sayfa.json kurallarına bağlı: değerler, kaynaklar, kalemler', () => {
  type PageRule = { id: string; value: Record<string, unknown>; sources: string[] };
  const doc = JSON.parse(readFileSync(rulesFile, 'utf8')) as { rules: PageRule[] };
  const multi = doc.rules.find((r) => r.id === multiUseNote.rule)!;
  assert.deepEqual(multi.value, { elite_use_pct: multiUseNote.elitePct, elite_median_products: multiUseNote.medianProducts, unaware_of_check_pct: multiUseNote.unawarePct });
  assert.deepEqual([...multiUseNote.sources].sort(), [...multi.sources].sort());
  for (const n of [multiUseNote.elitePct, multiUseNote.medianProducts, multiUseNote.unawarePct]) assert.match(multiUseNote.body, new RegExp(`${n}`));
  const anti = doc.rules.find((r) => r.id === antioxidantNote.rule)!;
  assert.deepEqual((anti.value.items as string[]).map((id) => id.replace(/^takviye-/, '')), [...antioxidantNote.items]);
  assert.deepEqual([...antioxidantNote.sources].sort(), [...anti.sources].sort());
  for (const id of antioxidantNote.items) assert.ok(supplementCatalog.some((i) => i.id === id), id);
  for (const id of [...multiUseNote.sources, ...antioxidantNote.sources]) assert.ok(id in sources, id);
  for (const t of [multiUseNote.body, antioxidantNote.body]) assert.doesNotMatch(t, /â/);
});

test('bulgu sekmeleri: her bulgu bir sekmede; özet her gruptan ilk bulgu', () => {
  for (const item of supplementCatalog) {
    const g = findingGroups(item.findings);
    assert.equal(g.benefit.length + g.limits.length + g.safety.length, item.findings.length, item.id);
    assert.ok(g.summary.length >= 1 && g.summary.length <= 3, item.id);
  }
});
