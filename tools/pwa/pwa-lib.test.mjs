import assert from 'node:assert/strict';
import { test } from 'node:test';

import {
  DEFAULT_VERCEL_PROJECT,
  GOOGLE_RETURN_PATH,
  publicEnvProblems,
  pwaReturnUrl,
  readPwaOrigin,
  vercelConfig,
  vercelProject,
} from './pwa-lib.mjs';

const ENV = {
  EXPO_PUBLIC_SUPABASE_URL: 'https://ornekproje.supabase.co',
  EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_ornek',
  EXPO_PUBLIC_VAPID_PUBLIC_KEY: 'B'.repeat(87),
};

test('dönüş adresi PWA kökeni ve uygulamanın Google ekranı yolu', () => {
  assert.equal(pwaReturnUrl('https://app.ornek.test'), `https://app.ornek.test${GOOGLE_RETURN_PATH}`);
  assert.equal(pwaReturnUrl('https://app.ornek.test/'), 'https://app.ornek.test/me/google-health');
  assert.throws(() => pwaReturnUrl());
});

test('dönüş adresi yalnız https kökeninden', () => {
  assert.throws(() => pwaReturnUrl('http://app.ornek.test'));
  assert.throws(() => pwaReturnUrl('https://app.ornek.test/alt'));
});

test('PWA adresi ayarı: boş hata değil, yalnız https kökeni', () => {
  assert.deepEqual(readPwaOrigin(undefined), { origin: null });
  assert.deepEqual(readPwaOrigin('  '), { origin: null });
  assert.deepEqual(readPwaOrigin('https://app.ornek.test/'), { origin: 'https://app.ornek.test' });
  for (const bad of ['app.ornek.test', 'http://app.ornek.test', 'https://app.ornek.test/alt', 'https://app.ornek.test?a=1']) {
    assert.ok(readPwaOrigin(bad).problem, bad);
  }
  assert.equal(publicEnvProblems({ ...ENV, HOOPLAB_PWA_ORIGIN: 'http://app.ornek.test' }).length, 1);
});

test('Vercel proje adı: ayardan, yoksa nötr varsayılan', () => {
  assert.equal(vercelProject(undefined), DEFAULT_VERCEL_PROJECT);
  assert.equal(vercelProject('benim-pwa'), 'benim-pwa');
  assert.throws(() => vercelProject('ad; rm'));
});

test('PWA ortamı: bulut adresi ve publishable anahtar şart', () => {
  assert.deepEqual(publicEnvProblems(ENV), []);
  assert.equal(publicEnvProblems({}).length, 3);
  assert.equal(publicEnvProblems({ ...ENV, EXPO_PUBLIC_VAPID_PUBLIC_KEY: 'kisa' }).length, 1);
  assert.equal(publicEnvProblems({ ...ENV, EXPO_PUBLIC_SUPABASE_URL: 'http://127.0.0.1:54321' }).length, 1);
  assert.equal(publicEnvProblems({ ...ENV, EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY: 'sb_secret_ornek' }).length, 1);
});

test('PWA ortamı: demo bayrağı ve alt yol kabul edilmez', () => {
  assert.equal(publicEnvProblems({ ...ENV, EXPO_PUBLIC_HOOPLAB_DEMO_ONLY: '1' }).length, 1);
  assert.equal(publicEnvProblems({ ...ENV, HOOPLAB_WEB_BASE_URL: '/app' }).length, 1);
});

test('Vercel: önbellek kuralları ayrık, HTML her açılışta doğrulanır', () => {
  const config = vercelConfig();
  assert.equal(config.cleanUrls, true);
  const cache = config.headers.filter((h) => h.headers.some((x) => x.key === 'Cache-Control'));
  assert.equal(cache.length, 2);
  const html = new RegExp(`^${cache[0].source.replace('/:path', '/')}$`);
  assert.ok(html.test('/explain/hrv'));
  assert.ok(!html.test('/_expo/static/js/web/entry-abc.js'));
  assert.match(cache[1].headers[0].value, /immutable/);
  assert.ok(!('rewrites' in config));
});
