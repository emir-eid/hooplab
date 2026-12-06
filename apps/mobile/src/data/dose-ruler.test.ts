import assert from 'node:assert/strict';
import { test } from 'node:test';

import { compareDose } from '@hooplab/engine';

import { rulerGeometry } from './dose-ruler.ts';

const geo = (catalogId: string, dose: number, unit: Parameters<typeof compareDose>[0]['unit'], kg: number | null = null) =>
  rulerGeometry(compareDose({ catalogId, dose, unit }, kg), catalogId);

test('aralıkta doz: işaretçi şeridin içinde; eksen en büyük değerin ötesinde', () => {
  const g = geo('kreatin', 5, 'g', 78.4)!;
  assert.ok(g.band);
  assert.ok(g.pin.at >= g.band.from && g.pin.at <= g.band.to);
  assert.ok(g.band.to < 1 && g.pin.at < 1);
  assert.equal(g.pin.value, 5);
});

test('üst sınır aşımı: işaretçi çentiğin sağında; üst sınır kıyas birimine çevrilir', () => {
  const g = geo('b6-vitamini', 25, 'mg')!;
  assert.ok(g.upper);
  assert.equal(g.upper.value, 12);
  assert.ok(g.pin.at > g.upper.at);
  // D vitamini IU ile girilse de eksen ve üst sınır aynı birimde.
  const d = geo('d-vitamini', 2000, 'iu')!;
  assert.ok(d.upper && d.pin.at < d.upper.at);
});

test('aralık ve üst sınır yoksa cetvel yok (üst sınır belirlenemedi, katalog dışı, doz yok)', () => {
  assert.equal(geo('b12-vitamini', 500, 'ug'), null);
  assert.equal(rulerGeometry(compareDose({ catalogId: null, dose: 5, unit: 'g' }, null), null), null);
  assert.equal(rulerGeometry(compareDose({ catalogId: 'kreatin', dose: null, unit: null }, null), 'kreatin'), null);
});

test('oranlar 0-1 arasında kalır', () => {
  for (const [id, dose, unit] of [['kafein', 900, 'mg'], ['magnezyum', 1, 'mg'], ['omega-3', 20, 'g']] as const) {
    const g = geo(id, dose, unit, 80);
    if (!g) continue;
    for (const v of [g.pin.at, g.band?.from ?? 0, g.band?.to ?? 0, g.upper?.at ?? 0]) assert.ok(v >= 0 && v <= 1, `${id} ${v}`);
  }
});
