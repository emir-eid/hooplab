// Takviye metinleri (karar 0062): sayfa uyarısı kurala ve kaynağına bağlı, kıyas metni doz önermez.

import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { compareDose, supplementCatalog, type DoseComparison } from '@hooplab/engine';

import { sources } from './sources.ts';
import { contamination, formatAmount, formLabel, pageDopingWarning, verdictCopy } from './supplements.ts';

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
