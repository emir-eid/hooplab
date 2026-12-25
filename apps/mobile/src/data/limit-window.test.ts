import assert from 'node:assert/strict';
import { test } from 'node:test';

import { countInWindow } from './limit-window.ts';

test('kalan hak: yalnız son 24 saatteki denemeler sayılır, yerel güne bakılmaz', () => {
  const now = new Date('2026-01-15T08:00:00Z');
  assert.equal(countInWindow(['2026-01-15T07:59:00Z', '2026-01-14T09:00:00Z', '2026-01-14T07:59:00Z'], now), 2);
  assert.equal(countInWindow([], now), 0);
});
