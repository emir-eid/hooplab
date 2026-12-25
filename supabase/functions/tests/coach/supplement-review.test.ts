// Takviye listesi yorumu (karar 0062 Aşama F): gövde doğrulama, belge, kaynak seçimi, akış (sahte Anthropic sunucusu).

import assert from 'node:assert/strict';
import { test } from 'node:test';

import Anthropic from '@anthropic-ai/sdk';

import { reviewFrequencies, reviewUpperKinds, reviewVerdicts, type ReviewItem } from '../../_shared/coach/contract.ts';
import { kbRules, kbSources } from '../../_shared/coach/kb-data.ts';
import { DEFAULT_PROFILE, forProfile } from '../../_shared/coach/kb.ts';
import {
  buildReviewRequest,
  parseReviewBody,
  reviewBlocks,
  reviewRuleIds,
  reviewTitle,
  runReview,
  supplementReviewDailyLimit,
  type NewReviewRow,
  type ReviewStore,
} from '../../_shared/coach/supplement-review.ts';
import { isAdviceOrInterpretation } from '../../_shared/coach/audit.ts';
import { claimer } from './claims.ts';
import { createFakeAnthropic, message } from './fake-anthropic.ts';

const kb = forProfile({ sources: kbSources, rules: kbRules }, DEFAULT_PROFILE, 'supplement');
const general = forProfile({ sources: kbSources, rules: kbRules }, DEFAULT_PROFILE);
const USER = '11111111-1111-4111-8111-111111111111';
const NOW = new Date('2026-01-15T07:30:00Z');
const DATE = '2026-01-15';

const creatine: ReviewItem = {
  name: 'Kreatin monohidrat',
  catalogId: 'kreatin',
  form: null,
  frequency: 'daily',
  takenDays: 10,
  doses: [{ catalogId: 'kreatin', label: 'Kreatin monohidrat', dose: 5, unit: 'g', verdict: 'in_range', range: { min: 3, max: 7.84, unit: 'g', basis: 'recommended' }, upper: null }],
};
const custom: ReviewItem = { name: 'Sentetik probiyotik', catalogId: null, form: null, frequency: 'as_needed', takenDays: 0, doses: [] };

function memoryStore() {
  const rows: NewReviewRow[] = [];
  const store: ReviewStore = {
    claim: claimer(),
    async insert(row) {
      rows.push(structuredClone(row));
    },
  };
  return { store, rows };
}

function setup() {
  const fake = createFakeAnthropic();
  const client = new Anthropic({ apiKey: 'sk-ant-test', baseURL: 'https://anthropic.test', fetch: fake.fetch, maxRetries: 0 });
  const { store, rows } = memoryStore();
  const run = (body: unknown = { date: DATE, items: [creatine, custom] }) => runReview({ userId: USER, body, now: NOW }, { store, messages: client.beta.messages, kb });
  return { fake, rows, run };
}

test('gövde: geçerli liste; bilinmeyen katalog kimliği, katalog dışında kıyas, gün sayısı ve uzunluk reddedilir', () => {
  assert.deepEqual(parseReviewBody({ date: DATE, items: [creatine, custom] }, NOW, kb), { ok: true, date: DATE, items: [creatine, custom] });
  const bad = (body: unknown, k = kb) => {
    const r = parseReviewBody(body, NOW, k);
    assert.equal(r.ok, false);
    return r.ok ? '' : r.errors.join();
  };
  assert.match(bad({ date: DATE, items: [] }), /items/);
  assert.match(bad({ date: DATE, items: [{ ...creatine, catalogId: 'uydurma' }] }), /katalogda yok/);
  assert.match(bad({ date: DATE, items: [{ ...custom, doses: creatine.doses }] }), /katalog dışı/);
  assert.match(bad({ date: DATE, items: [{ ...creatine, takenDays: 15 }] }), /takenDays/);
  // "Almadım" günleri (2026-12-06): isteğe bağlı; alındı günleriyle birlikte pencereyi aşamaz.
  const withSkipped = { ...creatine, skippedDays: 3 };
  assert.deepEqual(parseReviewBody({ date: DATE, items: [withSkipped] }, NOW, kb), { ok: true, date: DATE, items: [withSkipped] });
  assert.match(bad({ date: DATE, items: [{ ...creatine, skippedDays: 5 }] }), /skippedDays/);
  assert.match(bad({ date: DATE, items: [{ ...creatine, skippedDays: -1 }] }), /skippedDays/);
  assert.match(bad({ date: DATE, items: [{ ...creatine, skippedDays: 1.5 }] }), /skippedDays/);
  assert.match(bad({ date: DATE, items: [{ ...creatine, name: 'x'.repeat(61) }] }), /name/);
  assert.match(bad({ date: DATE, items: [{ ...creatine, doses: [{ ...creatine.doses[0]!, verdict: 'iyi' }] }] }), /verdict/);
  assert.match(bad({ date: DATE, items: [creatine], hrv: 60 }), /bilinmeyen alan/);
  assert.match(bad({ date: DATE, items: [{ ...creatine, hrv: 60 }] }), /bilinmeyen alan/);
  // Kapsamsız tabanda katalog kuralı yok: katalog kalemi kabul edilmez.
  assert.match(bad({ date: DATE, items: [creatine] }, general), /katalogda yok/);
});

test('belge: her kalem ayrı blok; kıyas motorun sonucu, katalog dışı kalem yalnız not', () => {
  const [a, b] = reviewBlocks([creatine, custom]);
  assert.equal(a!.id, 'supplement.0');
  assert.match(a!.text, /Son 14 günde 10 gün işaretli/);
  const [s] = reviewBlocks([{ ...creatine, skippedDays: 3 }]);
  assert.match(s!.text, /Son 14 günde 10 gün "aldım", 3 gün "almadım" işaretli; kalan günlerde işaret yok/);
  assert.match(a!.text, /Kreatin monohidrat 5 g: kaynaktaki aralıkta; kaynaktaki doz aralığı 3-7,84 g/);
  assert.match(b!.text, /katalog dışı/);
  for (const block of [a!, b!]) assert.doesNotMatch(block.text, /â/);
});

test('belge: kıyas metni öneri sayılmaz (model aynen aktarır; denetçi düşürmesin)', () => {
  // 2026-12-20: "kaynağın önerdiği aralık", "(öneri değil)", "(yalnız takviye için)" kaynaksız öneri sayılıp ilk
  // gerçek yorumda 3 kıyas cümlesini düşürdü. Bütün sıklık / karar / aralık / üst sınır birleşimleri denenir.
  const items: ReviewItem[] = [];
  for (const frequency of reviewFrequencies)
    for (const verdict of reviewVerdicts)
      for (const basis of ['recommended', 'studied'] as const)
        for (const kind of [...reviewUpperKinds, null])
          for (const scope of ['total', 'supplement'] as const)
            items.push({
              ...creatine,
              frequency,
              skippedDays: 2,
              doses: [
                {
                  ...creatine.doses[0]!,
                  verdict,
                  range: { min: 3, max: 5, unit: 'g', basis },
                  upper: kind === null ? null : { value: 10, unit: 'g', kind, scope },
                },
              ],
            });
  items.push({ ...creatine, doses: [] });
  for (const block of reviewBlocks(items)) {
    // Model blok cümlesini de, kıyasın tek parçasını da ayrı cümle yazabilir.
    const pieces = block.text.split(/(?<=\.)\s+|;\s*|,\s*/).filter(Boolean);
    for (const piece of [block.text, ...pieces]) assert.equal(isAdviceOrInterpretation(piece), false, piece);
  }
});

test('kaynak seçimi: listedeki katalog kalemlerinin ve her zaman giden kuralların kaynakları; tabanın tamamı değil', () => {
  const ids = reviewRuleIds([creatine, custom], kb);
  assert.deepEqual(ids, ['takviye-kreatin', 'takviye-doping-riski', 'takviye-kontaminasyon-sikligi']);
  const { params, layout } = buildReviewRequest([creatine, custom], kb);
  const docs = (params.messages[0]!.content as { type: string; title?: string }[]).filter((c) => c.type === 'document');
  assert.equal(docs.at(-1)!.title, reviewTitle);
  assert.ok(docs.some((d) => d.title === 'antonio-2021'));
  // Yalnız seçilen kuralların kaynakları + "Takviye listen" belgesi; tabanın tamamı değil.
  const expected = new Set(kb.rules.filter((r) => ids.includes(r.id)).flatMap((r) => r.sources));
  assert.equal(docs.length, expected.size + 1);
  assert.ok(docs.length < kb.sources.length / 5, `${docs.length} belge`);
  assert.equal(layout.length, docs.length);
  assert.match(String(params.system), /Kişisel doz önerme/);
});

test('akış: kaynaklı ve listeye alıntılı yorum kabul edilir, kaydedilir', async () => {
  const { fake, rows, run } = setup();
  const { layout } = buildReviewRequest([creatine, custom], kb);
  const srcIndex = layout.findIndex((e) => e.kind === 'source' && e.sourceId === 'antonio-2021');
  const listIndex = layout.length - 1;
  const listBlock = reviewBlocks([creatine, custom])[0]!;
  fake.reply({
    kind: 'message',
    message: message([
      { type: 'text', text: 'Kreatin kuvvet antrenmanına uyumda yararı en iyi gösterilen takviyelerden', citations: [{ type: 'char_location', document_index: srcIndex, document_title: 'antonio-2021', start_char_index: 0, end_char_index: 10, cited_text: '…', file_id: null }] },
      { type: 'text', text: '. ' },
      { type: 'text', text: 'Dozun kaynaktaki aralıkta', citations: [{ type: 'content_block_location', document_index: listIndex, document_title: reviewTitle, start_block_index: 0, end_block_index: 1, cited_text: listBlock.text, file_id: null }] },
      { type: 'text', text: '.' },
    ]),
  });
  const result = await run();
  assert.equal(result.httpStatus, 200);
  assert.equal(result.body.status, 'answered');
  if (result.body.status === 'answered') {
    assert.equal(result.body.sentences.length, 2);
    assert.deepEqual(result.body.sentences[1]!.numbers, ['supplement.0']);
  }
  assert.equal(rows.length, 1);
  assert.equal(rows[0]!.status, 'answered');
  assert.deepEqual(rows[0]!.snapshot.items, [creatine, custom]);
});

test('akış: katalog kalemi yoksa model çağrılmaz, kaynaksız kaydedilir', async () => {
  const { fake, rows, run } = setup();
  const result = await run({ date: DATE, items: [custom] });
  assert.deepEqual(result.body, { status: 'no_source' });
  assert.equal(fake.requests.length, 0);
  assert.equal(rows[0]!.content, null);
});

test('akış: alıntısız yanıt kaynaksız, günlük sınır aşılınca model çağrılmaz', async () => {
  const { fake, rows, run } = setup();
  fake.reply({ kind: 'message', message: message([{ type: 'text', text: 'Kreatin iyidir.' }]) });
  assert.deepEqual((await run()).body, { status: 'no_source' });
  for (let i = 1; i < supplementReviewDailyLimit; i++) {
    fake.reply({ kind: 'message', message: message([{ type: 'text', text: 'Kreatin iyidir.' }]) });
    await run();
  }
  const limited = await run();
  assert.equal(limited.httpStatus, 429);
  assert.equal(fake.requests.length, supplementReviewDailyLimit);
  assert.equal(rows.length, supplementReviewDailyLimit);
});

test('akış: API hatası kodla kaydedilir', async () => {
  const { fake, rows, run } = setup();
  // İstek başına bir yeniden deneme (reviewTimeout): iki hata.
  fake.reply({ kind: 'error', status: 529, type: 'overloaded_error' });
  fake.reply({ kind: 'error', status: 529, type: 'overloaded_error' });
  const result = await run();
  assert.equal(result.httpStatus, 502);
  assert.deepEqual(result.body, { status: 'failed', error: 'anthropic_529' });
  assert.equal(rows[0]!.error, 'anthropic_529');
});

test('günlük sınır: aynı anda gelen ve farklı tarihli istekler de tek sınırı paylaşır', async () => {
  const { fake, run } = setup();
  const dates = [-1, 0, 1].map((d) => new Date(Date.parse(`${DATE}T00:00:00Z`) + d * 86_400_000).toISOString().slice(0, 10));
  for (let i = 0; i < supplementReviewDailyLimit; i++) fake.reply({ kind: 'message', message: message([{ type: 'text', text: 'Kreatin iyidir.' }]) });
  const results = await Promise.all(Array.from({ length: 9 }, (_, i) => run({ date: dates[i % 3], items: [creatine] })));
  assert.equal(results.filter((r) => r.httpStatus === 429).length, 9 - supplementReviewDailyLimit);
  assert.equal(fake.requests.length, supplementReviewDailyLimit);
});
