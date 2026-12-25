import assert from 'node:assert/strict';
import { test } from 'node:test';

import { readPrivacyUrl } from './consent.ts';

test('gizlilik bağlantısı yalnız geçerli bir https adresiyle gösterilir', () => {
  assert.equal(readPrivacyUrl(' https://ornek.test/gizlilik/ '), 'https://ornek.test/gizlilik/');
  for (const bad of [undefined, '', 'ornek.test', 'http://ornek.test', 'https://<adres>']) assert.equal(readPrivacyUrl(bad), null);
});
