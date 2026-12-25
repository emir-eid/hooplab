// Koçun günlük sınırları sunucuda son 24 saate göre sayılır (claim_coach_call); kalan hak bilgisi de aynı pencereden.

import { limitWindowHours } from '../../../../supabase/functions/_shared/coach/contract.ts';

/** `createdAt` damgalarından kaçı pencerenin içinde. */
export function countInWindow(createdAt: readonly string[], now: Date): number {
  const since = now.getTime() - limitWindowHours * 3_600_000;
  return createdAt.filter((t) => Date.parse(t) > since).length;
}
