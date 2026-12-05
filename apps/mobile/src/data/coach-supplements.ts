// "Listemi yorumla" (karar 0062 Aşama F): uygulama takviye listesini, motorun doz kıyasını ve son 14 günde işaretlenen
// gün sayısını coach-supplements'a gönderir; son yorumu coach_supplement_reviews'tan okur (sahibi okur, RLS). Günlük
// sağlık değerleri (HRV, uyku, yük) gitmez. Demo modunda API çağrılmaz, sentetik yorum döner.

import type {
  ReviewItem,
  StoredSupplementReview,
  SupplementReviewResponse,
} from '../../../../supabase/functions/_shared/coach/contract.ts';

import { coachNotConfigured, coachOffline } from '@/copy/coach';
import type { Result } from '@/data/daily-log';
export { buildReviewItems } from '@/data/supplement-review-items';
import { demoStore } from '@/demo/demo-mode';
import { supabase } from '@/lib/supabase';

/** Tek çağrı ve bir yeniden deneme (supplement-review.ts reviewTimeout); istemci biraz daha bekler. */
const timeoutMs = 120_000;

const storedStatuses = ['answered', 'no_source', 'rejected', 'failed'];
const isStored = (v: unknown): v is StoredSupplementReview => storedStatuses.includes((v as { status?: unknown } | null)?.status as string);
const isResponse = (v: unknown): v is SupplementReviewResponse =>
  isStored(v) || ['invalid', 'limit'].includes((v as { status?: unknown } | null)?.status as string);

export interface ReviewEntry {
  createdAt: string;
  answer: StoredSupplementReview;
  demo: boolean;
}

export async function reviewSupplements(localDate: string, items: ReviewItem[]): Promise<Result<SupplementReviewResponse>> {
  const demo = demoStore();
  if (demo) return demo.reviewSupplements();
  if (!supabase) return { ok: false, message: coachOffline };
  const { data, error } = await supabase.functions.invoke<unknown>('coach-supplements', { body: { date: localDate, items }, timeout: timeoutMs });
  if (!error) return isResponse(data) ? { ok: true, value: data } : { ok: false, message: coachOffline };
  const context = (error as { context?: unknown }).context;
  if (context instanceof Response) {
    let body: unknown = null;
    try {
      body = await context.clone().json();
    } catch {
      body = null;
    }
    if (isResponse(body)) return { ok: true, value: body };
    if (context.status === 503) return { ok: false, message: coachNotConfigured };
  }
  return { ok: false, message: coachOffline };
}

/** Bugünkü yorumlar, en yeni önce (gösterilen yorum ve kalan hak). */
export async function fetchTodayReviews(localDate: string): Promise<Result<ReviewEntry[]>> {
  const demo = demoStore();
  if (demo) return demo.fetchTodayReviews();
  if (!supabase) return { ok: false, message: coachOffline };
  const { data, error } = await supabase
    .from('coach_supplement_reviews')
    .select('created_at, answer')
    .eq('local_date', localDate)
    .order('created_at', { ascending: false });
  if (error) return { ok: false, message: 'Koçun yorumu yüklenemedi.' };
  return {
    ok: true,
    value: (data ?? []).flatMap((r) => (isStored(r.answer) ? [{ createdAt: r.created_at as string, answer: r.answer, demo: false }] : [])),
  };
}
