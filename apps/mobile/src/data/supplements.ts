// Takviye listesi ve günlük işaret (karar 0062): supplements ve supplement_intakes satırları. Erişimi RLS korur
// (karar 0015). Listeden çıkarılan takviye arşivlenir, geçmiş işaretler kalır. Demo modu açıksa bellekteki depoya gider.

import type { Result } from '@/data/daily-log';
import { supplementColumns, toRow, toSupplement, type Supplement, type SupplementInput, type SupplementRow } from '@/data/supplement-view';
import { demoStore } from '@/demo/demo-mode';
import { supabase } from '@/lib/supabase';

const offline = 'Takviyeler alınamadı. İnternetini kontrol edip yeniden dene.';
const failed = 'Kaydedilemedi. Biraz sonra yeniden dene.';

/** Listedeki (arşivlenmemiş) takviyeler, eklenme sırasıyla. */
export async function fetchSupplements(): Promise<Result<Supplement[]>> {
  const demo = demoStore();
  if (demo) return demo.fetchSupplements();
  if (!supabase) return { ok: false, message: offline };
  const { data, error } = await supabase
    .from('supplements')
    .select(supplementColumns)
    .is('archived_at', null)
    .order('created_at', { ascending: true });
  if (error) return { ok: false, message: offline };
  return { ok: true, value: ((data ?? []) as SupplementRow[]).map(toSupplement) };
}

export async function fetchSupplement(id: string): Promise<Result<Supplement | null>> {
  const demo = demoStore();
  if (demo) return demo.fetchSupplement(id);
  if (!supabase) return { ok: false, message: offline };
  const { data, error } = await supabase.from('supplements').select(supplementColumns).eq('id', id).maybeSingle();
  if (error) return { ok: false, message: offline };
  return { ok: true, value: data ? toSupplement(data as SupplementRow) : null };
}

export async function saveSupplement(input: SupplementInput): Promise<Result<null>> {
  const demo = demoStore();
  if (demo) return demo.saveSupplement(input);
  if (!supabase) return { ok: false, message: failed };
  const row = toRow(input);
  const { error } = input.id
    ? await supabase.from('supplements').update(row).eq('id', input.id)
    : await supabase.from('supplements').insert(row);
  return error ? { ok: false, message: failed } : { ok: true, value: null };
}

/** Listeden çıkarır (arşiv); geçmiş işaretler kalır. */
export async function archiveSupplement(id: string): Promise<Result<null>> {
  const demo = demoStore();
  if (demo) return demo.archiveSupplement(id);
  if (!supabase) return { ok: false, message: failed };
  const { error } = await supabase.from('supplements').update({ archived_at: new Date().toISOString() }).eq('id', id);
  return error ? { ok: false, message: failed } : { ok: true, value: null };
}

/** O gün işaretlenen takviyelerin kimlikleri. */
export async function fetchIntakes(localDate: string): Promise<Result<string[]>> {
  const demo = demoStore();
  if (demo) return demo.fetchIntakes(localDate);
  if (!supabase) return { ok: false, message: offline };
  const { data, error } = await supabase.from('supplement_intakes').select('supplement_id').eq('local_date', localDate);
  if (error) return { ok: false, message: offline };
  return { ok: true, value: ((data ?? []) as { supplement_id: string }[]).map((r) => r.supplement_id) };
}

/** İşaret: satır varsa o gün alındı; kaldırılınca satır silinir (karar 0062). Zaten işaretliyse hata sayılmaz. */
export async function setIntake(supplementId: string, localDate: string, taken: boolean): Promise<Result<null>> {
  const demo = demoStore();
  if (demo) return demo.setIntake(supplementId, localDate, taken);
  if (!supabase) return { ok: false, message: failed };
  if (taken) {
    const { error } = await supabase.from('supplement_intakes').insert({ supplement_id: supplementId, local_date: localDate });
    return error && error.code !== '23505' ? { ok: false, message: failed } : { ok: true, value: null };
  }
  const { error } = await supabase
    .from('supplement_intakes')
    .delete()
    .eq('supplement_id', supplementId)
    .eq('local_date', localDate);
  return error ? { ok: false, message: failed } : { ok: true, value: null };
}

/** [from, to] aralığında her takviyenin işaretlendiği gün sayısı ("Listemi yorumla", son 14 gün). */
export async function fetchIntakeCounts(from: string, to: string): Promise<Result<Map<string, number>>> {
  const demo = demoStore();
  if (demo) return demo.fetchIntakeCounts(from, to);
  if (!supabase) return { ok: false, message: offline };
  const { data, error } = await supabase.from('supplement_intakes').select('supplement_id').gte('local_date', from).lte('local_date', to);
  if (error) return { ok: false, message: offline };
  const counts = new Map<string, number>();
  for (const r of (data ?? []) as { supplement_id: string }[]) counts.set(r.supplement_id, (counts.get(r.supplement_id) ?? 0) + 1);
  return { ok: true, value: counts };
}
