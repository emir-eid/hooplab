// Koçun veritabanı ve ortam katmanı. Veritabanına yalnız service_role istemcisiyle (RLS'i atlar) erişilir;
// bu yüzden her sorgu user_id ile açıkça daraltılır (google-health/service.ts gibi).

import type { SupabaseClient } from 'npm:@supabase/supabase-js@2.117.2';

import type { AskStore, NewAskRow } from './ask.ts';
import { DEFAULT_PROFILE, type KbProfile } from './kb.ts';
import type { CoachStore, NewSummaryRow, SummaryRow } from './daily.ts';
import type { NewReviewRow, ReviewStore } from './supplement-review.ts';
import type { NewWeeklyRow, WeeklyRow, WeeklyStore } from './weekly.ts';

export interface CoachEnv {
  apiKey: string;
  /** Yalnız yerel denemedeki sahte sunucu için; bulutta boş (SDK varsayılanı). */
  baseURL?: string;
}

/** Anahtar yoksa null: fonksiyon 503 döner. Değer hiçbir yere yazılmaz. */
export function readCoachEnv(get: (key: string) => string | undefined): CoachEnv | null {
  const apiKey = get('ANTHROPIC_API_KEY');
  if (!apiKey) return null;
  const baseURL = get('COACH_ANTHROPIC_BASE_URL');
  return baseURL ? { apiKey, baseURL } : { apiKey };
}

function dbError(where: string, error: { code?: string } | null): Error {
  return new Error(`${where}: veritabanı hatası ${error?.code ?? 'bilinmiyor'}`);
}

/**
 * Kullanıcının profili (karar 0061); koçun tabanı buna göre süzülür (kb.ts forProfile). Satır yoksa veritabanının
 * varsayılanı (sahibinin profili). Okuma hatası sessizce varsayılana düşmez: başka profilin kuralları modele gitmesin.
 */
export async function readProfile(db: SupabaseClient, userId: string): Promise<KbProfile> {
  const { data, error } = await db.from('profiles').select('data_source, sport, sex').eq('user_id', userId).maybeSingle();
  if (error) throw dbError('profiles', error);
  if (!data) return DEFAULT_PROFILE;
  return { source: data.data_source as string, sport: data.sport as string, sex: (data.sex as string | null) ?? null };
}

/**
 * Model çağrısından önce hak ayırır (claim_coach_call: kilit, say, ekle tek işlemde). Hata sınırı açmaz: fırlatır.
 */
async function claimCall(
  db: SupabaseClient,
  userId: string,
  kind: 'ask' | 'daily' | 'weekly' | 'supplement_review',
  limit: number,
  window: { windowHours?: number; scope?: string },
): Promise<boolean> {
  const { data, error } = await db.rpc('claim_coach_call', {
    p_user_id: userId,
    p_kind: kind,
    p_limit: limit,
    p_window_hours: window.windowHours ?? null,
    p_scope: window.scope ?? null,
  });
  if (error) throw dbError('claim_coach_call', error);
  return data === true;
}

/**
 * Kullanıcının saklı saat dilimi: Google Health senkronununki, yoksa bildirim tercihindeki; ikisi de yoksa null.
 * Yalnız haftalık yorumun alt sınırında kullanılır (en fazla bir günlük fark yaratır).
 */
export async function readTimeZone(db: SupabaseClient, userId: string): Promise<string | null> {
  for (const table of ['health_sync_status', 'notification_prefs'] as const) {
    const { data, error } = await db.from(table).select('time_zone').eq('user_id', userId).maybeSingle();
    if (error) throw dbError(table, error);
    if (data?.time_zone) return data.time_zone as string;
  }
  return null;
}

export function supabaseCoachStore(db: SupabaseClient): CoachStore {
  return {
    async listDay(userId, localDate) {
      const { data, error } = await db
        .from('coach_summaries')
        .select('status, created_at, audit, error, match_day:snapshot->matchDay')
        .eq('user_id', userId)
        .eq('local_date', localDate)
        .order('created_at', { ascending: false });
      if (error) throw dbError('coach_summaries okunamadı', error);
      return (data ?? []) as SummaryRow[];
    },
    claim: (userId, limit, windowHours) => claimCall(db, userId, 'daily', limit, { windowHours }),
    async insert(row: NewSummaryRow) {
      const { error } = await db.from('coach_summaries').insert(row);
      if (error) throw dbError('coach_summaries yazılamadı', error);
    },
  };
}

export function supabaseAskStore(db: SupabaseClient): AskStore {
  return {
    claim: (userId, limit, windowHours) => claimCall(db, userId, 'ask', limit, { windowHours }),
    async insert(row: NewAskRow) {
      const { error } = await db.from('coach_messages').insert(row);
      if (error) throw dbError('coach_messages yazılamadı', error);
    },
  };
}

export function supabaseWeeklyStore(db: SupabaseClient): WeeklyStore {
  return {
    async listWeek(userId, weekStart) {
      const { data, error } = await db
        .from('coach_weekly_summaries')
        .select('status, created_at, audit, error')
        .eq('user_id', userId)
        .eq('week_start', weekStart)
        .order('created_at', { ascending: false });
      if (error) throw dbError('coach_weekly_summaries okunamadı', error);
      return (data ?? []) as WeeklyRow[];
    },
    claim: (userId, weekStart, limit) => claimCall(db, userId, 'weekly', limit, { scope: weekStart }),
    async insert(row: NewWeeklyRow) {
      const { error } = await db.from('coach_weekly_summaries').insert(row);
      if (error) throw dbError('coach_weekly_summaries yazılamadı', error);
    },
  };
}

export function supabaseReviewStore(db: SupabaseClient): ReviewStore {
  return {
    claim: (userId, limit, windowHours) => claimCall(db, userId, 'supplement_review', limit, { windowHours }),
    async insert(row: NewReviewRow) {
      const { error } = await db.from('coach_supplement_reviews').insert(row);
      if (error) throw dbError('coach_supplement_reviews yazılamadı', error);
    },
  };
}
