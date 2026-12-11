import assert from 'node:assert/strict';
import { test } from 'node:test';

import { dailyAmount, formDosesTotal, intakeCounts, intakeMap, supplementDay, supplementDeck, perServingAmount, servingsValid, supplementName, toRow, toSupplement, type SupplementRow } from './supplement-view.ts';

const row: SupplementRow = {
  id: 'a',
  catalog_id: 'kreatin',
  custom_name: null,
  form: null,
  dose: '5',
  dose_unit: 'g',
  components: [{ item: 'kafein', dose: 150, unit: 'mg' }, { item: 'x' }],
  frequency: 'training_day',
  archived_at: null,
};

test('satır dönüşümü: numeric metin sayıya, bozuk bileşen atılır', () => {
  const s = toSupplement(row);
  assert.equal(s.dose, 5);
  assert.equal(s.unit, 'g');
  assert.deepEqual(s.components, [{ item: 'kafein', dose: 150, unit: 'mg' }]);
  assert.equal(s.frequency, 'training_day');
  assert.equal(supplementName(s), 'Kreatin monohidrat');
});

test('kayıt gövdesi: doz birimsiz gitmez, katalog kaleminde serbest ad yok', () => {
  const body = toRow({ ...toSupplement(row), customName: 'x', dose: 5, unit: null, components: [] });
  assert.equal(body.dose, null);
  assert.equal(body.dose_unit, null);
  assert.equal(body.custom_name, null);
  assert.equal(body.components, null);
  const custom = toRow({ ...toSupplement(row), catalogId: null, customName: 'Probiyotik' });
  assert.equal(custom.custom_name, 'Probiyotik');
  assert.equal(supplementName({ catalogId: null, customName: 'Probiyotik' }), 'Probiyotik');
});

test('günün bağlamı: seans ya da antrenman / yüksek gün tipi antrenman günüdür', () => {
  assert.deepEqual(supplementDay({ sessions: 0, dayType: 'rest', matchDay: false }), { training: false, match: false });
  assert.deepEqual(supplementDay({ sessions: 1, dayType: 'rest', matchDay: false }), { training: true, match: false });
  assert.deepEqual(supplementDay({ sessions: 0, dayType: 'high', matchDay: true }), { training: true, match: true });
});

test('işaret durumu: eski satır alındı sayılır; günlük harita ve 14 günlük sayım ayrı ayrı (karar 0062 eki)', () => {
  const rows = [
    { supplement_id: 'a', status: 'taken' },
    { supplement_id: 'b', status: 'skipped' },
    { supplement_id: 'c', status: null },
    { supplement_id: 'a', status: 'skipped' },
  ];
  assert.deepEqual([...intakeMap(rows.slice(0, 3))], [['a', 'taken'], ['b', 'skipped'], ['c', 'taken']]);
  assert.deepEqual(intakeCounts(rows).get('a'), { taken: 1, skipped: 1 });
  assert.deepEqual(intakeCounts(rows).get('c'), { taken: 1, skipped: 0 });
});

test('deste: kararı verilmemiş ve ertelenmemiş olanlar, liste sırasıyla; özet sayıları', () => {
  const mk = (id: string) => ({ ...toSupplement(row), id });
  const due = [mk('a'), mk('b'), mk('c'), mk('d')];
  const status = new Map([['a', 'taken' as const], ['c', 'skipped' as const]]);
  const deck = supplementDeck(due, status, (id) => id === 'd');
  assert.deepEqual(deck.queue.map((s) => s.id), ['b']);
  assert.deepEqual([deck.taken, deck.skipped, deck.later], [1, 1, 1]);
});

test('birden çok form: satır dönüşümü, toplam doz ve tek form ayrımı (2026-12-07)', () => {
  const multi = toSupplement({ ...row, catalog_id: 'magnezyum', dose: '200', dose_unit: 'mg', form: null, components: null, form_doses: [{ form: 'sitrat', dose: 120 }, { form: 'malat', dose: 80 }] });
  assert.deepEqual(multi.formDoses, [{ form: 'sitrat', dose: 120 }, { form: 'malat', dose: 80 }]);
  // Kayıt: dose form miktarlarının toplamı, form boş (veritabanı CHECK'i).
  const out = toRow({ ...multi, dose: 999, form: 'sitrat' });
  assert.equal(out.dose, 200);
  assert.equal(out.form, null);
  assert.deepEqual(out.form_doses, multi.formDoses);
  // Tek eleman form_doses sayılmaz; tek formda form_doses yok.
  assert.equal(toSupplement({ ...row, form_doses: [{ form: 'sitrat', dose: 120 }] }).formDoses, null);
  assert.equal(toRow({ ...toSupplement(row), form: 'sitrat' }).form_doses, null);
  assert.equal(formDosesTotal([{ form: 'a', dose: 0.5 }, { form: 'b', dose: 1.25 }]), 1.75);
});

test('günde kaç tablet: günlük toplam tablet başı × adet, düzenlemede geri bölünür; kayan nokta artığı yok', () => {
  assert.equal(dailyAmount(33.33, 3), 99.99);
  assert.equal(dailyAmount(0.1, 3), 0.3);
  assert.equal(dailyAmount(5, null), 5);
  assert.equal(perServingAmount(99.99, 3), 33.33);
  assert.equal(perServingAmount(150, 1.5), 100);
  assert.equal(formDosesTotal([{ form: 'a', dose: 0.1 }, { form: 'b', dose: 0.2 }]), 0.3);
  // Veritabanı CHECK'iyle aynı: 0,5 adım, 0 < n <= 20.
  for (const n of [0.5, 1, 1.5, 20]) assert.equal(servingsValid(n), true, String(n));
  for (const n of [0, -1, 1.3, 20.5, null]) assert.equal(servingsValid(n), false, String(n));
});

test('günde kaç tablet: satırdan okunur, miktarsız takviyede gönderilmez', () => {
  const s = toSupplement({ ...row, servings_per_day: '1.5' });
  assert.equal(s.servingsPerDay, 1.5);
  assert.equal(toSupplement({ ...row, servings_per_day: '1.3' }).servingsPerDay, null);
  assert.equal(toSupplement(row).servingsPerDay, null);
  assert.equal(toRow(s).servings_per_day, 1.5);
  const bare = toRow({ ...s, catalogId: null, customName: 'x', dose: null, unit: null, components: null });
  assert.equal(bare.servings_per_day, null);
});
