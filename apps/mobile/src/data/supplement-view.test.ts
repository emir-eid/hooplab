import assert from 'node:assert/strict';
import { test } from 'node:test';

import { supplementDay, supplementName, toRow, toSupplement, type SupplementRow } from './supplement-view.ts';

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
