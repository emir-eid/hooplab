// Demo yorumu gerçek yorumun kurallarına uyuyor mu: kaynaklar o kalemin kataloğunda, doz cümleleri listenin bloğunda.

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { supplementCatalog } from '@hooplab/engine';

import { demoSupplementReview } from './demo-supplement-review.ts';

const order = ['kreatin', 'd-vitamini', 'kafein', 'magnezyum'];

test('demo yorumu: her kaynak listedeki bir kalemin bulgusunda, sayı yok, doz cümlesi bloğa alıntılı', () => {
  assert.equal(demoSupplementReview.status, 'answered');
  if (demoSupplementReview.status !== 'answered') return;
  const catalogSources = new Set(
    supplementCatalog.filter((it) => order.includes(it.id)).flatMap((it) => it.findings.flatMap((f) => [...f.sources])),
  );
  for (const sentence of demoSupplementReview.sentences) {
    assert.ok(sentence.sources.length + sentence.numbers.length > 0, sentence.text);
    for (const id of sentence.sources) assert.ok(catalogSources.has(id), `${id}: ${sentence.text}`);
    for (const id of sentence.numbers) assert.match(id, /^supplement\.[0-3]$/);
    assert.doesNotMatch(sentence.text, /\d|â/, sentence.text);
  }
});
