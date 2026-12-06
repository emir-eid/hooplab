// Takviye listesi ve günlük işaret (karar 0062): supplements ve supplement_intakes satırları. Erişimi RLS korur
// (karar 0015). Listeden çıkarılan takviye arşivlenir, geçmiş işaretler kalır. Demo modu açıksa bellekteki depoya gider.

import type { Result } from '@/data/daily-log';
import {
  intakeCounts,
  intakeMap,
  supplementColumns,
  toRow,
  toSupplement,
  type IntakeCounts,
  type IntakeRow,
  type IntakeStatus,
  type Supplement,
  type SupplementInput,
  type SupplementRow,
} from '@/data/supplement-view';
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

/** O günün kararları: takviye kimliği → alındı / alınmadı. Satırı olmayan takviyede karar yok. */
export async function fetchIntakes(localDate: string): Promise<Result<Map<string, IntakeStatus>>> {
  const demo = demoStore();
  if (demo) return demo.fetchIntakes(localDate);
  if (!supabase) return { ok: false, message: offline };
  const { data, error } = await supabase.from('supplement_intakes').select('supplement_id, status').eq('local_date', localDate);
  if (error) return { ok: false, message: offline };
  return { ok: true, value: intakeMap((data ?? []) as IntakeRow[]) };
}

/**
 * Günün kararı (karar 0062 eki, 2026-12-06): alındı ya da alınmadı yazılır, null karar satırını siler. Önceki karar
 * verilirse doğru işlem seçilir (yoksa ekle, varsa yalnız durumu güncelle). Aynı karar zaten varsa hata sayılmaz.
 */
export async function setIntake(
  supplementId: string,
  localDate: string,
  status: IntakeStatus | null,
  previous: IntakeStatus | null,
): Promise<Result<null>> {
  const demo = demoStore();
  if (demo) return demo.setIntake(supplementId, localDate, status);
  if (!supabase) return { ok: false, message: failed };
  const table = supabase.from('supplement_intakes');
  if (status === null) {
    const { error } = await table.delete().eq('supplement_id', supplementId).eq('local_date', localDate);
    return error ? { ok: false, message: failed } : { ok: true, value: null };
  }
  if (previous === null) {
    const { error } = await table.insert({ supplement_id: supplementId, local_date: localDate, status });
    if (!error) return { ok: true, value: null };
    // Başka bir cihaz aynı gün karar verdiyse satır vardır: durumu güncelle.
    if (error.code !== '23505') return { ok: false, message: failed };
  }
  const { error } = await supabase
    .from('supplement_intakes')
    .update({ status })
    .eq('supplement_id', supplementId)
    .eq('local_date', localDate);
  return error ? { ok: false, message: failed } : { ok: true, value: null };
}

/** [from, to] aralığında her takviyenin alındı ve alınmadı işaretlenen gün sayısı ("Listemi yorumla", son 14 gün). */
export async function fetchIntakeCounts(from: string, to: string): Promise<Result<Map<string, IntakeCounts>>> {
  const demo = demoStore();
  if (demo) return demo.fetchIntakeCounts(from, to);
  if (!supabase) return { ok: false, message: offline };
  const { data, error } = await supabase
    .from('supplement_intakes')
    .select('supplement_id, status')
    .gte('local_date', from)
    .lte('local_date', to);
  if (error) return { ok: false, message: offline };
  return { ok: true, value: intakeCounts((data ?? []) as IntakeRow[]) };
}
