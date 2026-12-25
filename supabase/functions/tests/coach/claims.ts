// Testlerdeki bellek içi hak ayırıcı: claim_coach_call'ın davranışı (say ve ekle tek adımda). Veritabanındaki
// kilit ve pencere pgTAP'te sınanır (supabase/tests/database/koc_cagri_hakki.test.sql).

export function claimer() {
  const used = new Map<string, number>();
  return async (userId: string, limit: number): Promise<boolean> => {
    const n = used.get(userId) ?? 0;
    if (n >= limit) return false;
    used.set(userId, n + 1);
    return true;
  };
}

export function weekClaimer() {
  const perKey = claimer();
  return (userId: string, weekStart: string, limit: number) => perKey(`${userId}:${weekStart}`, limit);
}
