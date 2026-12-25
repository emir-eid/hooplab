// coach-daily ile uygulama arasındaki sözleşme (karar 0032). Bu dosya hiçbir şey içe aktarmaz (yalnız tip):
// uygulama onu Metro'yla doğrudan paketler, Edge Function da aynı dosyayı kullanır. Böylece yanıt biçimi,
// yönlendirme notları ve deneme sınırı iki tarafta ayrı ayrı yazılmaz.

import type { AuditSentence } from './audit.ts';
import type { CoachSnapshot } from './snapshot.ts';

/** Bir gün için en fazla deneme (ilk üretim dahil). Maliyet ayarı, bilimsel eşik değil. */
export const dailyAttemptLimit = 3;

/**
 * Kodla yönlendirme (karar 0032): motorun tanı koymayan notları varsa uygulama kendi sabit yönlendirme
 * metnini gösterir. Metin modele bırakılmaz; burada yalnız hangi notun gösterileceği belirlenir.
 */
export type RoutingNote = 'respiration_high' | 'illness_signs' | 'pain_high';

export function routingNotes(snapshot: CoachSnapshot): RoutingNote[] {
  const notes: RoutingNote[] = [];
  if (snapshot.respiration?.nightHigh === true) notes.push('respiration_high');
  // Gece nabzı, SpO2, cilt sıcaklığı (karar 0039): tek not, uygulama hangi işaretin çıktığını kendi kartında yazar.
  if (snapshot.signs && Object.values(snapshot.signs).some((v) => v === true)) notes.push('illness_signs');
  if (snapshot.pain?.some((p) => p.reasons.includes('high'))) notes.push('pain_high');
  return notes;
}

/**
 * Uygulamaya dönen sonuç. Reddedilen ve başarısız denemede model metni yoktur; uygulama açıklama metinlerini
 * gösterir. `none`: yalnız bakma isteğinde (`?peek=1`) o gün için hiç deneme yok; model çağrılmadı.
 * Başarısız denemenin `error` kodu kişisel veri içermez: `anthropic_<HTTP durumu>`, `anthropic_connection`,
 * `refusal_<kategori>`, `max_tokens`.
 */
export type DailyResponse =
  | {
      status: 'accepted';
      cached: boolean;
      sentences: AuditSentence[];
      /** Denetimden geçmediği için gösterilmeyen cümle sayısı (kısmi kabul, karar 0034); tam kabulde 0. */
      omitted: number;
      /** İlk cümle modelin değil, motorun durum metni (karar 0056): model durum cümlesi denetimden geçmedi. */
      engineStatus?: true;
      /** Özet yazılırken maç işaretli miydi (karar 0036); uygulama bugünkü işaretten farklıysa yeniden yazmayı önerir. */
      matchDay: boolean;
      notes: RoutingNote[];
    }
  | { status: 'rejected'; cached: boolean; notes: RoutingNote[] }
  | { status: 'failed'; cached: boolean; error: string; notes: RoutingNote[] }
  | { status: 'none'; notes: RoutingNote[] }
  | { status: 'invalid'; errors: string[] }
  | { status: 'limit' };

// --- Soru-cevap (karar 0037) ---

/** Günde en fazla soru (kullanıcı kararı, 2026-10-12). Maliyet ayarı, bilimsel eşik değil. */
export const askDailyLimit = 10;

/** Günlük sınırların penceresi (saat): sunucunun saatiyle son 24 saat; istemcinin tarihi sayımı etkilemez. */
export const limitWindowHours = 24;

/** Soru metninin uzunluğu (karakter, kırpılmış). */
export const questionLength = { min: 3, max: 500 } as const;

/**
 * Sorunun sınıfı (karar 0032 "soru sınıflandırma"; Haiku yapılandırılmış çıktıyla verir).
 *   in_scope: kanıt tabanının konusu (yük, toparlanma, uyku, beslenme, sıvı, kas / tendon, ısınma, maç hazırlığı).
 *   supplement: takviye; yanıtın sonuna uygulama sabit doping uyarısını ekler.
 *   medical_red_flag: belirti, ilaç, teşhis; koç yanıt üretmez, uygulama sabit metinle doktora yönlendirir.
 *   out_of_scope: başka konu; sabit metin.
 */
export const questionCategories = ['in_scope', 'supplement', 'medical_red_flag', 'out_of_scope'] as const;
export type QuestionCategory = (typeof questionCategories)[number];
export type AnsweredCategory = Extract<QuestionCategory, 'in_scope' | 'supplement'>;
export type RoutedCategory = Extract<QuestionCategory, 'medical_red_flag' | 'out_of_scope'>;

/** coach-ask istek gövdesi. `snapshot` günlük özetle aynı anlık değerler; yoksa yanıt kişisel değildir. */
export interface AskRequest {
  date: string;
  question: string;
  snapshot: CoachSnapshot | null;
}

/**
 * coach-ask yanıtı; aynı nesne `coach_messages.answer`'da saklanır, uygulama geçmişi oradan okur.
 * `answered`: yalnız denetimden geçen cümleler (kısmi kabul); en az biri kaynağa alıntılı.
 * `no_source`: yanıt hiçbir kaynağa alıntı yapmadı; uygulama "kanıt tabanında kaynak yok" der.
 * `rejected`: kaynaklı cümlelerin hepsi denetimden düştü. `routed`: model çağrılmadı, sabit metin.
 */
export type AskResponse =
  | {
      status: 'answered';
      category: AnsweredCategory;
      sentences: AuditSentence[];
      omitted: number;
      /** Soruyla bugünün sayıları gitti mi. */
      withNumbers: boolean;
    }
  | { status: 'no_source'; category: AnsweredCategory }
  | { status: 'rejected'; category: AnsweredCategory }
  | { status: 'routed'; category: RoutedCategory }
  | { status: 'failed'; category: QuestionCategory | null; error: string }
  | { status: 'invalid'; errors: string[] }
  | { status: 'limit' };

/** Saklanan (geçmişte gösterilen) yanıt türleri. */
export type StoredAskResponse = Exclude<AskResponse, { status: 'invalid' } | { status: 'limit' }>;

// --- Haftalık yorum (karar 0052) ---

/** Bir hafta için en fazla deneme (ilk yazım dahil). Maliyet ayarı, bilimsel eşik değil. */
export const weeklyAttemptLimit = 2;

/** Yorum yalnız en son bu kadar biten hafta için yazılır; daha eskisinde saklanan okunur, yenisi yazılmaz. */
export const weeklyWritableWeeks = 2;

/**
 * coach-weekly yanıtı. Yalnız biten hafta; `none`: yalnız bakma isteğinde hafta için hiç deneme yok, model çağrılmadı.
 * Reddedilen ve başarısız denemede model metni yoktur.
 */
export type WeeklyResponse =
  | {
      status: 'accepted';
      cached: boolean;
      sentences: AuditSentence[];
      /** Denetimden geçmeyen (ya da alıntısız kopya) cümle sayısı. */
      omitted: number;
      /** Denetimden geçtiği halde 7 cümle sınırı yüzünden gösterilmeyen cümle sayısı. */
      trimmed: number;
    }
  | { status: 'rejected'; cached: boolean }
  | { status: 'failed'; cached: boolean; error: string }
  | { status: 'none' }
  | { status: 'invalid'; errors: string[] }
  | { status: 'limit' }
  /** Hafta `weeklyWritableWeeks`'ten eski: yeni yorum yazılmaz. */
  | { status: 'too_old' };

// --- Takviye listesi yorumu (karar 0062 Aşama F, "Listemi yorumla") ---

/** Günde en fazla yorum (karar 0062). Maliyet ayarı, bilimsel eşik değil. */
export const supplementReviewDailyLimit = 3;
/** Listede en fazla kalem; veri girişi sınırı. */
export const supplementReviewItemsMax = 20;
/** Alınma sayısının penceresi (gün, bugün dahil; karar 0062 "son 14 gün"). */
export const supplementReviewWindowDays = 14;

/** Motorun doz kıyası sonucu (packages/engine `DoseVerdict`; enum aynı, Edge Function motoru içe aktarmaz). */
export const reviewVerdicts = ['below', 'in_range', 'above', 'above_upper', 'under_upper', 'no_comparison'] as const;
export type ReviewVerdict = (typeof reviewVerdicts)[number];
export const reviewUnits = ['g', 'mg', 'ug', 'iu', 'ml', 'mmol'] as const;
export const reviewFrequencies = ['daily', 'training_day', 'match_day', 'as_needed'] as const;
export const reviewUpperKinds = ['ul', 'safe_level', 'observed_safe_level', 'no_concern_level'] as const;

/** Bir doz ve motorun kıyası: kalemin kendi dozu ya da birleşik üründe bir bileşen. */
export interface ReviewDose {
  /** Katalog kimliği (kalemin ya da bileşenin). */
  catalogId: string;
  /** Gösterilen ad (ör. "Kafein"). */
  label: string;
  dose: number;
  unit: (typeof reviewUnits)[number];
  verdict: ReviewVerdict;
  /** Kıyasta kullanılan mutlak aralık (kilo başına bantlar sabah kilosuyla çevrilmiş). */
  range: { min: number; max: number; unit: (typeof reviewUnits)[number]; basis: 'recommended' | 'studied' } | null;
  upper: { value: number; unit: (typeof reviewUnits)[number]; kind: (typeof reviewUpperKinds)[number]; scope: 'total' | 'supplement' } | null;
}

export interface ReviewItem {
  name: string;
  /** Katalog dışı (serbest adlı) kalemde null; yorum yapılmaz. */
  catalogId: string | null;
  form: string | null;
  frequency: (typeof reviewFrequencies)[number];
  /** Son 14 günde (bugün dahil) "aldım" işaretlenen gün sayısı. */
  takenDays: number;
  /** Son 14 günde "almadım" işaretlenen gün sayısı (2026-12-06; eski uygulama göndermez). */
  skippedDays?: number;
  doses: ReviewDose[];
}

/** coach-supplements istek gövdesi. Günlük sağlık değerleri (HRV, uyku, yük) gitmez (karar 0062 "Koç"). */
export interface SupplementReviewRequest {
  date: string;
  items: ReviewItem[];
}

/**
 * coach-supplements yanıtı; aynı nesne `coach_supplement_reviews.answer`'da saklanır. `no_source`: listede katalog
 * kalemi yok ya da yanıt hiçbir kaynağa alıntı yapmadı. Doping uyarısını uygulama her zaman ekler.
 */
export type SupplementReviewResponse =
  | { status: 'answered'; sentences: AuditSentence[]; omitted: number }
  | { status: 'no_source' }
  | { status: 'rejected' }
  | { status: 'failed'; error: string }
  | { status: 'invalid'; errors: string[] }
  | { status: 'limit' };

export type StoredSupplementReview = Exclude<SupplementReviewResponse, { status: 'invalid' } | { status: 'limit' }>;
