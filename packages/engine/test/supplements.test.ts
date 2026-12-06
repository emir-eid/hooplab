// Takviye doz kıyası ve günlük işaret (karar 0062): katalog research/rules/takviye-katalog.json'dan üretilir.
// Sayılar test içinde katalogdan okunur; kural değişince beklenti de değişir, kıyasın mantığı sabit kalır.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

import {
  catalogItem,
  compareComponents,
  compareDose,
  convertDose,
  findingsFor,
  searchCatalog,
  supplementCatalog,
  supplementsForDay,
  type CatalogItem,
  type SupplementFrequency,
} from '../src/index.ts';

const repo = fileURLToPath(new URL('../../../', import.meta.url));
const item = (id: string): CatalogItem => {
  const found = catalogItem(id);
  assert.ok(found, id);
  return found;
};
const cmp = (catalogId: string | null, dose: number | null, unit: Parameters<typeof compareDose>[0]['unit'], kg: number | null = null) =>
  compareDose({ catalogId, dose, unit }, kg);

test('veri dosyası kural dosyasıyla aynı (üretilmiş dosya elle değişmemiş)', () => {
  execFileSync(process.execPath, ['tools/research/supplement-catalog.mjs', '--check'], { cwd: repo, stdio: 'pipe' });
});

test('katalog: kimlikler tekil, bileşenler katalogda, bulgusuz kalem yok', () => {
  const ids = supplementCatalog.map((i) => i.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const i of supplementCatalog) {
    assert.ok(i.findings.length > 0, i.id);
    for (const c of i.components) assert.ok(ids.includes(c), `${i.id} → ${c}`);
    // Aralık ya da üst sınır varsa dozu girilebilir olmalı.
    if (i.range || i.upper) assert.ok(i.units.length > 0, i.id);
  }
});

test('kreatin: mutlak aralık; kiloyla 0,1 g/kg bandı aralığı genişletir; yükleme dozu aralığın üstünde', () => {
  const k = item('kreatin');
  const [abs, perKg] = k.range!.bands;
  assert.deepEqual([abs!.unit, perKg!.unit], ['g', 'g/kg']);
  assert.equal(cmp('kreatin', abs!.min, 'g').verdict, 'in_range');
  assert.equal(cmp('kreatin', abs!.max, 'g').verdict, 'in_range');
  assert.equal(cmp('kreatin', abs!.min - 1, 'g').verdict, 'below');
  assert.equal(cmp('kreatin', abs!.max + 1, 'g').verdict, 'above', 'kilo yok: yalnız mutlak bant');
  const kg = 95;
  const r = cmp('kreatin', perKg!.max * kg, 'g', kg);
  assert.equal(r.verdict, 'in_range');
  assert.deepEqual(r.range, { min: abs!.min, max: perKg!.max * kg, unit: 'g', basis: 'recommended' });
  assert.equal(cmp('kreatin', 20, 'g', kg).verdict, 'above');
  assert.equal(cmp('kreatin', 5000, 'mg').verdict, 'in_range', 'mg girilse de çevrilir');
});

test('kafein: yalnız kilo başına aralık; kilo yoksa ya da geçersizse kıyas yok', () => {
  const [band] = item('kafein').range!.bands;
  assert.equal(band!.unit, 'mg/kg');
  assert.deepEqual(cmp('kafein', 200, 'mg').reason, 'needs_weight');
  assert.deepEqual(cmp('kafein', 200, 'mg', 10).reason, 'needs_weight', 'kilo sınır dışı');
  const kg = 80;
  assert.equal(cmp('kafein', band!.min * kg, 'mg', kg).verdict, 'in_range', 'alt sınır dahil');
  assert.equal(cmp('kafein', band!.max * kg, 'mg', kg).verdict, 'in_range', 'üst sınır dahil');
  assert.equal(cmp('kafein', band!.max * kg + 1, 'mg', kg).verdict, 'above');
  assert.equal(cmp('kafein', band!.min * kg - 1, 'mg', kg).verdict, 'below');
});

test('kayan nokta: kilo başına sınırdaki doz aralıkta sayılır', () => {
  const [band] = item('bikarbonat').range!.bands;
  // 0,3 × 80 gibi çarpımlar ikili tabanda tam çıkmaz.
  for (const kg of [70, 80, 93.7]) {
    assert.equal(cmp('bikarbonat', band!.min * kg, 'g', kg).verdict, 'in_range', `${kg} alt`);
    assert.equal(cmp('bikarbonat', band!.max * kg, 'g', kg).verdict, 'in_range', `${kg} üst`);
  }
});

test('üst sınır aralıktan önce gelir; aralık yoksa sınırın altı "under_upper"', () => {
  const d = item('d-vitamini');
  assert.equal(d.range, null);
  assert.equal(d.upper!.unit, 'ug');
  assert.equal(cmp('d-vitamini', d.upper!.value, 'ug').verdict, 'under_upper', 'sınıra eşit aşım değil');
  assert.equal(cmp('d-vitamini', d.upper!.value + 1, 'ug').verdict, 'above_upper');
  // IU çevrimi kaynaklı katsayıyla.
  assert.equal(cmp('d-vitamini', d.upper!.value * d.iuPerUg!, 'iu').verdict, 'under_upper');
  assert.equal(cmp('d-vitamini', d.upper!.value * d.iuPerUg! + 1, 'iu').verdict, 'above_upper');
  const q = item('koenzim-q10');
  assert.equal(cmp('koenzim-q10', q.upper!.value + 1, 'mg').verdict, 'above_upper');
});

test('birim çevrilemezse kıyas yok; IU yalnız D vitamininde, mmol ↔ mg yalnız nitratta', () => {
  assert.equal(cmp('magnezyum', 100, 'iu').reason, 'unit_mismatch');
  assert.equal(cmp('kreatin', 5, 'ml').reason, 'unit_mismatch');
  const n = item('nitrat');
  assert.equal(convertDose(1, 'mmol', 'mg', n), n.mgPerMmol);
  const [band] = n.range!.bands;
  assert.equal(cmp('nitrat', band!.min * n.mgPerMmol!, 'mg').verdict, 'in_range');
  assert.equal(convertDose(1, 'mmol', 'mg', item('kreatin')), null);
  assert.equal(convertDose(2, 'g', 'mg', item('kreatin')), 2000);
  assert.equal(convertDose(500, 'ug', 'mg', item('folat')), 0.5);
});

test('kıyas yok nedenleri: serbest ad, bilinmeyen kalem, doz yok, kaynakta aralık ve sınır yok', () => {
  assert.equal(cmp(null, 5, 'g').reason, 'custom');
  assert.equal(cmp('olmayan-kalem', 5, 'g').reason, 'unknown_item');
  assert.equal(cmp('kreatin', null, null).reason, 'no_dose');
  assert.equal(cmp('kreatin', 0, 'g').reason, 'no_dose');
  assert.equal(cmp('bcaa', 5, 'g').reason, 'no_reference');
  for (const r of [cmp(null, 5, 'g'), cmp('bcaa', 5, 'g')]) assert.equal(r.verdict, 'no_comparison');
});

test('kıyas sonucu kaynakları taşır: aralığın ve üst sınırın kaynakları', () => {
  const r = cmp('kreatin', 4, 'g');
  assert.deepEqual(r.sources, item('kreatin').range!.sources);
  const d = cmp('d-vitamini', 10, 'ug');
  assert.deepEqual(d.sources, item('d-vitamini').upper!.sources);
});

test('birleşik ürün: yalnız dozu girilen bileşen kıyaslanır, her biri kendi kaynağıyla', () => {
  const mv = item('multivitamin');
  assert.ok(mv.components.includes('b6-vitamini') && mv.components.includes('d-vitamini'));
  const b6 = item('b6-vitamini').upper!;
  const out = compareComponents(
    [
      { item: 'b6-vitamini', dose: b6.value + 1, unit: 'mg' },
      { item: 'd-vitamini', dose: 25, unit: 'ug' },
    ],
    null,
  );
  assert.deepEqual(out.map((c) => [c.item, c.comparison.verdict]), [
    ['b6-vitamini', 'above_upper'],
    ['d-vitamini', 'under_upper'],
  ]);
  assert.deepEqual(compareComponents(null, null), []);
});

test('bulgular profile göre: basketbola özgü bulgu fitness profilinde gösterilmez', () => {
  const k = item('kafein');
  const tagged = k.findings.filter((f) => f.sport);
  assert.ok(tagged.length > 0);
  assert.equal(findingsFor(k, 'basketbol').length, k.findings.length);
  assert.equal(findingsFor(k, 'fitness').length, k.findings.length - tagged.length);
});

test('arama: Türkçe harf ve büyük-küçük farkı yok sayılır, önce baştan eşleşenler', () => {
  assert.equal(searchCatalog('KREATİN')[0]?.id, 'kreatin');
  assert.equal(searchCatalog('cinko')[0]?.id, 'cinko');
  assert.equal(searchCatalog('balik yagi')[0]?.id, 'omega-3');
  assert.ok(searchCatalog('d3').some((i) => i.id === 'd-vitamini'));
  assert.equal(searchCatalog('').length, supplementCatalog.length);
  assert.deepEqual(searchCatalog('qqqq'), []);
});

test('o gün alınacaklar: her gün; antrenman ve maç günü olanlar o gün varsa; gerektikçe ayrı; arşiv yok', () => {
  const s = (id: string, frequency: SupplementFrequency, archivedAt: string | null = null) => ({ id, frequency, archivedAt });
  const list = [
    s('a', 'daily'),
    s('b', 'training_day'),
    s('c', 'match_day'),
    s('d', 'as_needed'),
    s('e', 'daily', '2026-01-01T00:00:00Z'),
  ];
  const ids = (day: { training: boolean; match: boolean }) => {
    const r = supplementsForDay(list, day);
    return [r.due.map((x) => x.id), r.asNeeded.map((x) => x.id)];
  };
  assert.deepEqual(ids({ training: false, match: false }), [['a'], ['d']]);
  assert.deepEqual(ids({ training: true, match: false }), [['a', 'b'], ['d']]);
  assert.deepEqual(ids({ training: false, match: true }), [['a', 'c'], ['d']]);
});

test('resmi üst sınır konamayan vitamin: kıyas yok, gerekçe ve kurum kaynağı taşır (2026-12-06)', () => {
  for (const id of ['b1-vitamini', 'b2-vitamini', 'b5-vitamini', 'biotin', 'b12-vitamini']) {
    const it = item(id);
    assert.equal(it.upper, null, id);
    assert.ok(it.upperNotSet && it.upperNotSet.sources.length > 0, id);
  }
  const r = cmp('b12-vitamini', 1000, 'ug');
  assert.equal(r.verdict, 'no_comparison');
  assert.equal(r.reason, 'upper_not_set');
  assert.deepEqual(r.sources, item('b12-vitamini').upperNotSet!.sources);
  // Üst sınırı ya da aralığı olan kalemde upperNotSet yok.
  for (const it of supplementCatalog) if (it.upper) assert.equal(it.upperNotSet, null, it.id);
});

test('niasinin iki formu ayrı üst sınırla kıyaslanır; B kompleks bütün B vitaminlerini bileşen alır', () => {
  assert.equal(cmp('nikotinik-asit', 50, 'mg').verdict, 'above_upper');
  assert.equal(cmp('nikotinamid', 50, 'mg').verdict, 'under_upper');
  const b = item('b-kompleks').components;
  for (const c of ['b1-vitamini', 'b2-vitamini', 'nikotinamid', 'nikotinik-asit', 'b5-vitamini', 'b6-vitamini', 'biotin', 'folat', 'b12-vitamini']) {
    assert.ok(b.includes(c), c);
  }
});

test('bileşen listesi veritabanının sınırını aşmaz (supplements.components en çok 12)', () => {
  for (const it of supplementCatalog) assert.ok(it.components.length <= 12, `${it.id}: ${it.components.length}`);
});
