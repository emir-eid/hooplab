// PWA derlemesinin saf parçaları (karar 0054): ortam denetimi, Vercel yapılandırması, Google dönüş adresi.
// Yan etkisiz; build-pwa.mjs kullanır, pwa-lib.test.mjs denetler.

// PWA adresi kurulumdan kuruluma değişir (karar 0009): apps/mobile/.env.local'dan okunur, repoda sabit yok.
/** PWA'nın yayınlandığı https kökeni; boşsa PWA yok sayılır. Sır değil. */
export const PWA_ORIGIN_ENV = 'HOOPLAB_PWA_ORIGIN';
/** Yayın komutundaki Vercel proje adı (isteğe bağlı). */
export const VERCEL_PROJECT_ENV = 'HOOPLAB_VERCEL_PROJECT';
export const DEFAULT_VERCEL_PROJECT = 'hooplab-pwa';

/** Google bağlantısı ekranının yolu; uygulamadaki RETURN_PATH ile aynı (me/google-health.tsx). */
export const GOOGLE_RETURN_PATH = '/me/google-health';

/**
 * HOOPLAB_PWA_ORIGIN değerini denetler. Boş: PWA yok (hata değil). Yalnız yolsuz, sorgusuz https kökeni.
 * @returns {{ origin: string | null, problem?: string }}
 */
export function readPwaOrigin(value) {
  const text = value?.trim() ?? '';
  if (!text) return { origin: null };
  const bare = text.replace(/\/+$/, '');
  try {
    const url = new URL(bare);
    if (url.protocol === 'https:' && url.origin === bare) return { origin: url.origin };
  } catch {
    // aşağıdaki açıklama döner
  }
  return { origin: null, problem: `${PWA_ORIGIN_ENV} https://<alan-adı> biçiminde olmalı (yol ve sorgu yok).` };
}

/** Vercel proje adı; ayar yoksa nötr varsayılan. Komut satırı önerisine girdiği için biçimi denetlenir. */
export function vercelProject(value) {
  const name = value?.trim() || DEFAULT_VERCEL_PROJECT;
  if (!/^[a-z0-9][a-z0-9._-]{0,99}$/.test(name)) throw new Error(`${VERCEL_PROJECT_ENV} geçersiz (küçük harf, rakam, . _ -).`);
  return name;
}

/** Supabase'in GHEALTH_WEB_RETURN_URL secret'ına yazılacak tek, sabit adres. */
export function pwaReturnUrl(origin) {
  const url = new URL(GOOGLE_RETURN_PATH, origin);
  if (url.protocol !== 'https:' || url.origin !== origin.replace(/\/+$/, '')) throw new Error(`PWA adresi https kökeni olmalı: ${origin}`);
  return url.href;
}

/**
 * PWA gerçek projeye bağlı derlenir: Supabase adresi ve publishable anahtar şart (ikisi de herkese açık
 * değer, sır değil; CLAUDE.md §2). Gizli anahtar ya da demo bayrağı pakete girmemeli.
 */
export function publicEnvProblems(env) {
  const problems = [];
  const url = env.EXPO_PUBLIC_SUPABASE_URL?.trim() ?? '';
  const key = env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ?? '';
  if (!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(url)) problems.push('EXPO_PUBLIC_SUPABASE_URL bulut proje adresi değil (https://<ref>.supabase.co).');
  if (!key) problems.push('EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY boş.');
  else if (!key.startsWith('sb_publishable_')) problems.push('EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY publishable anahtar değil (sb_publishable_ ile başlamalı).');
  // Web Push açık anahtarı (karar 0058): P-256 noktası, base64url 65 bayt = 87 karakter. Herkese açık değer.
  const vapid = env.EXPO_PUBLIC_VAPID_PUBLIC_KEY?.trim() ?? '';
  if (!/^[A-Za-z0-9_-]{87}$/.test(vapid)) problems.push('EXPO_PUBLIC_VAPID_PUBLIC_KEY yok ya da biçimi bozuk (bildirimler çalışmaz).');
  if (env.EXPO_PUBLIC_HOOPLAB_DEMO_ONLY) problems.push('EXPO_PUBLIC_HOOPLAB_DEMO_ONLY ayarlı: PWA demo değil.');
  const origin = readPwaOrigin(env[PWA_ORIGIN_ENV]);
  if (origin.problem) problems.push(origin.problem);
  if (env.HOOPLAB_WEB_BASE_URL) problems.push('HOOPLAB_WEB_BASE_URL ayarlı: PWA kök adreste static çıktıyla derlenir (manifest yalnız orada, LESSONS).');
  return problems;
}

/**
 * Vercel'de statik klasör olarak yayınlanan çıktının yapılandırması. Rota başına HTML dosyası var
 * (static çıktı; açıklama sayfaları generateStaticParams ile), yönlendirme gerekmez.
 * HTML her açılışta yeniden doğrulanır ki yeni sürüm ana ekran kipinde takılı kalmasın; _expo/static
 * altındaki dosyaların adı içerik özetini taşır, uzun süre önbelleklenir.
 */
export function vercelConfig() {
  return {
    $schema: 'https://openapi.vercel.sh/vercel.json',
    cleanUrls: true,
    trailingSlash: false,
    headers: [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Robots-Tag', value: 'noindex' },
        ],
      },
      // İki Cache-Control kuralı çakışmasın diye kaynaklar ayrık (Vercel'in çakışmada seçtiği belgelenmemiş).
      { source: '/:path((?!_expo/static/).*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=0, must-revalidate' }] },
      { source: '/_expo/static/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/manifest.webmanifest', headers: [{ key: 'Content-Type', value: 'application/manifest+json' }] },
    ],
  };
}
