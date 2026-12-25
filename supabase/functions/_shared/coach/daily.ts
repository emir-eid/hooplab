// Koçun günlük özeti (karar 0032): anlık değerler → doğrulama → Claude (citations) → denetçi (gerekirse kısmi kabul,
// karar 0034) → kayıt.
// Ağ ve veritabanı dışarıdan verilir (CoachStore, MessagesApi); bu modül saf akıştır ve testlidir
// (tests/coach/daily.test.ts, SDK sahte bir Anthropic sunucusuyla çalışır).
//
// Maliyet koruması: aynı gün için kayıt varsa model çağrılmaz, saklanan sonuç döner. Yeniden üretme yalnız
// istekle (`regenerate`) ve günde sınırlı denemeyle. Günlüklere ve hata kodlarına kişisel değer yazılmaz.

import type Anthropic from 'npm:@anthropic-ai/sdk@0.128.0';

import { auditResponse, salvageAudit, salvageOptions, statusSentence, type AuditResult, type ResponseBlock, type ResponseCitation, type SalvageOptions } from './audit.ts';
import { dailyAttemptLimit, limitWindowHours, routingNotes, type DailyResponse, type RoutingNote } from './contract.ts';
import { dailyDocuments } from './documents.ts';
import { isFitnessKb, profileRuleId, selectForRules, withoutAppNumbers, type Kb } from './kb.ts';
import { promptForKb, snapshotForKb } from './profile-prompt.ts';
import { attentionMetrics, parseSnapshot, presentMetrics, snapshotRuleIds, type CoachSnapshot } from './snapshot.ts';

export const coachModel = 'claude-sonnet-5-5';
/** Başlangıç eforu (karar 0032); ilk ölçümle ayarlanır. */
export const coachEffort = 'medium';
export const fallbackBeta = 'server-side-fallback-2026-07-01';
/** Düşünme yanıtla aynı sınırı paylaşır; özet kısa olsa da kesilmesin. */
export const coachMaxTokens = 16_000;
export { dailyAttemptLimit, routingNotes, type DailyResponse, type RoutingNote };

export const systemPrompt = `Sen HoopLab'in koçusun. Kullanıcı profesyonel bir basketbolcu; uygulamayı yalnız kendisi kullanıyor.
Görevin: "Günün sayıları" belgesindeki değerleri kanıt tabanındaki kaynak özetlerine dayanarak yorumlayan kısa bir günlük özet yazmak.

Kurallar:
- Sayıları sen hesaplamazsın. Yalnız "Günün sayıları" belgesinde yazan sayıları, yazıldığı gibi kullan; yuvarlama, toplama, yüzde hesabı yapma. Belgede olmayan sayı yazma.
- Rakam içeren her cümlede o sayının geçtiği "Günün sayıları" bloğuna alıntı yap. Kaynak özetlerindeki sayıları (saat, gün, g/kg, yüzde) cümleye yazma: bir kaynağın sayısı gerekiyorsa aynı değer günün sayıları bloğunda varsa onu alıntıla, yoksa sayısız anlat.
- Her öneri ve yorum cümlesi en az bir kaynak belgesine alıntı yapsın. Kaynaklarda dayanağı olmayan öneri yazma; dayanak yoksa "kanıt tabanında bunun için yeterli kaynak yok" de.
- "Tahmin" yazan değerlerden söz ederken aynı cümlede "tahmin" sözcüğünü kullan.
- Teşhis koyma, hastalık adı verme. Ölçülmeyen bir şeyi ölçülmüş gibi sunma. Risk ve sakatlık tahmini dili kullanma.
- Maç günüyse toparlanma dili yerine maça hazırlık dili kullan: ısınma, karbonhidrat ve sıvı, maç sonrası toparlanma; her biri kaynaklı. Maç günü de toplam cümle sınırı aynı: hazırlık konularının her birini tek cümleyle anlat, toparlanma ölçümlerinden yalnız en önemlisini yaz. Belgede maç öncesi öğün, sıvı ya da şekerleme saati varsa onları saatleriyle kullan.
- Yarın maç varsa bugün maçtan önceki gündür: karbonhidrat ve o gecenin uykusu için birer cümle, kaynaklı. Dün maç vardıysa bugün maçtan sonraki gündür: düşük HRV ya da kısa uyku maçla ilgili olabilir diye bağlam ver, toparlanma için bir cümle yaz; günün durumunu değiştirme, maç için ayrı eşik yok.
- Belgede seyahat bloğu varsa: yolculuk günü seyahat yorgunluğu için, jet lag varsa uyum tahmini ve yerel saate geçiş için birer kaynaklı cümle yaz; uyum günü bir tahmindir, "tahmin" de. Melatonin önerme.
- Türkçe yaz; "â" harfini kullanma (hala, zeka, kar). Sen diye hitap et.
- Biçim: başlıksız, listesiz düz cümleler; toplam 5-7 cümle, her cümle en fazla 22 kelime ve tek bir fikir. Uygulama cümleleri konularına göre (toparlanma, yük ve vücut, beslenme) kendisi gruplar.
- İlk cümle yalnız günün durumu ve nedeni, şu kalıpla: "Günün durumu <durum>; nedeni: <neden>." Durumu ve nedeni günün sayıları belgesindeki durum bloğunda yazdığı gibi ver ve o bloğa alıntı yap. Bu cümleye öneri ya da yorum koyma; "çünkü", "nedeniyle", "yüzünden", "için" gibi bağlaç kullanma. Öneri varsa sonraki cümlede kaynaklı yaz. Sonra her konu için en fazla iki cümle: en önemli değer ve varsa bugün için bir öneri. Her şeyi anlatmaya çalışma; bandın içindeki, olağan değerleri atla.
- Parantez içinde açıklama yazma, kaynak metnini cümlede tekrar etme, "yani" ile aynı şeyi yeniden söyleme. Belge adlarını ve kural kimliklerini yazma.`;

export const userInstruction = 'Bugünün özetini yaz.';

/**
 * Kısmi kabul (karar 0034) ve durum yedeği (karar 0056): model durum cümlesi denetimden geçmezse özet reddedilmez,
 * yerine motorun durum metni öne konur.
 */
export const dailySalvageOptions: SalvageOptions = { ...salvageOptions, statusFallback: true };

/** Kaydedilen bir deneme (coach_summaries satırının kullandığımız kısmı). */
export interface SummaryRow {
  status: 'accepted' | 'rejected' | 'failed';
  created_at: string;
  audit: AuditResult | null;
  error: string | null;
  /** Özetin yazıldığı anlık değerlerdeki maç işareti (snapshot->matchDay). */
  match_day: boolean | null;
}

export interface NewSummaryRow {
  user_id: string;
  local_date: string;
  status: SummaryRow['status'];
  snapshot: CoachSnapshot;
  content: ResponseBlock[] | null;
  audit: AuditResult | null;
  error: string | null;
  model: string | null;
  fallback: boolean;
  usage: Record<string, unknown> | null;
}

export interface CoachStore {
  /** O günün denemeleri, en yeni önce. */
  listDay(userId: string, localDate: string): Promise<SummaryRow[]>;
  /** Bir yazma hakkı ayırır (atomik); son `windowHours` saatte sınır doluysa false. */
  claim(userId: string, limit: number, windowHours: number): Promise<boolean>;
  insert(row: NewSummaryRow): Promise<void>;
}

/** SDK'nın beta messages yüzeyinin kullandığımız kısmı. */
export interface MessagesApi {
  create(
    params: Anthropic.Beta.Messages.MessageCreateParamsNonStreaming,
    options?: { timeout?: number; maxRetries?: number },
  ): Promise<Anthropic.Beta.Messages.BetaMessage>;
}

export interface DailyResult {
  httpStatus: number;
  body: DailyResponse;
}

/** Sporcunun yerel günü, sunucunun UTC gününden en fazla bir gün sapabilir (saat dilimi payı). */
export function isPlausibleDate(localDate: string, now: Date): boolean {
  const day = Date.parse(`${localDate}T00:00:00Z`);
  const today = Date.parse(`${now.toISOString().slice(0, 10)}T00:00:00Z`);
  return Math.abs(day - today) <= 86_400_000;
}

/**
 * Kaynak gönderimi ayarları (maliyet ölçümü, 2026-10-09; ölçüm `tools/coach-eval/`). Değiştirilmesi kullanıcı kararıdır.
 */
export interface SourceOptions {
  /** 'all': bulunan her ölçüm; 'attention': yalnız dikkat isteyenler (snapshot.ts attentionMetrics). */
  selection?: 'all' | 'attention';
  /** false: özetlerden "Uygulamada kullanılan sayılar" bölümü çıkarılır. */
  appNumbers?: boolean;
}

/**
 * Üretimdeki kaynak ayarı (kullanıcı kararı, 2026-10-10; karar 0035): yalnız dikkat isteyen ölçümlerin kaynakları,
 * özetler tam. Ölçüm: çağrı başına ~%21 daha az, denetimden geçme oranı aynı düzeyde.
 */
export const coachSourceOptions: SourceOptions = { selection: 'attention' };

export function buildRequest(input: CoachSnapshot, kb: Kb, options: SourceOptions = coachSourceOptions): {
  params: Anthropic.Beta.Messages.MessageCreateParamsNonStreaming;
  layout: ReturnType<typeof dailyDocuments>['layout'];
} {
  // Profilde olmayan alanlar (fitness: maç, yük artış notu) düşer; sahibinde aynı nesne (karar 0061 sıra 4).
  const snapshot = snapshotForKb(input, kb);
  const metrics = options.selection === 'attention' ? attentionMetrics(snapshot) : presentMetrics(snapshot);
  // Ölçümün kuralı profilin sürümüne çevrilir (karar 0061); sahibinde kimlikler aynı kalır.
  const ruleIds = snapshotRuleIds(snapshot, metrics).map((id) => profileRuleId(kb, id));
  // Fitness'ta durum dili kuralı ve kaynağı da gider (gunun-durumu-dil-fitness); sahibinin tabanında bu kural yok.
  if (metrics.includes('status') && isFitnessKb(kb)) ruleIds.push('gunun-durumu-dil-fitness');
  const selected = selectForRules(kb, ruleIds).sources;
  const sources = options.appNumbers === false ? selected.map(withoutAppNumbers) : selected;
  const { documents, layout } = dailyDocuments(snapshot, kb, sources);
  return {
    layout,
    params: {
      model: coachModel,
      max_tokens: coachMaxTokens,
      system: promptForKb(systemPrompt, kb, { statusTone: true, cycle: true }),
      thinking: { type: 'adaptive' },
      output_config: { effort: coachEffort },
      betas: [fallbackBeta],
      fallbacks: 'default',
      messages: [{ role: 'user', content: [...documents, { type: 'text', text: userInstruction }] }],
    },
  };
}

/** API hatasının kişisel veri içermeyen kodu: HTTP durumu ya da bağlantı. */
export function errorCode(error: unknown): string {
  const status = (error as { status?: unknown } | null)?.status;
  return typeof status === 'number' ? `anthropic_${status}` : 'anthropic_connection';
}

function present(row: SummaryRow, cached: boolean, notes: RoutingNote[]): DailyResult {
  if (row.status === 'accepted' && row.audit) {
    const { sentences, shown, engineStatus } = row.audit;
    const visible = shown ? shown.flatMap((i) => (sentences[i] ? [sentences[i]] : [])) : sentences;
    const matchDay = row.match_day === true;
    const omitted = sentences.length - visible.length;
    if (engineStatus) {
      return { httpStatus: 200, body: { status: 'accepted', cached, sentences: [engineStatus, ...visible], omitted, engineStatus: true, matchDay, notes } };
    }
    return { httpStatus: 200, body: { status: 'accepted', cached, sentences: visible, omitted, matchDay, notes } };
  }
  if (row.status === 'failed') {
    return { httpStatus: cached ? 200 : 502, body: { status: 'failed', cached, error: row.error ?? 'unknown', notes } };
  }
  return { httpStatus: 200, body: { status: 'rejected', cached, notes } };
}

export interface DailyInput {
  userId: string;
  body: unknown;
  regenerate: boolean;
  /** Yalnız bak: o gün deneme yoksa model çağrılmaz, `none` döner (uygulama check-in'i bekliyor). */
  peek?: boolean;
  now: Date;
}

export async function runDaily(input: DailyInput, deps: { store: CoachStore; messages: MessagesApi; kb: Kb }): Promise<DailyResult> {
  const parsed = parseSnapshot(input.body);
  if (!parsed.ok) return { httpStatus: 400, body: { status: 'invalid', errors: parsed.errors } };
  const snapshot = parsed.snapshot;
  if (!isPlausibleDate(snapshot.date, input.now)) {
    return { httpStatus: 400, body: { status: 'invalid', errors: ['snapshot.date: bugünden en fazla bir gün sapabilir'] } };
  }
  const notes = routingNotes(snapshot);

  const rows = await deps.store.listDay(input.userId, snapshot.date);
  const latest = rows[0];
  if (latest && !input.regenerate) {
    // Günün kabul edilmiş özeti varsa o gösterilir; yoksa en son denemenin sonucu.
    return present(rows.find((r) => r.status === 'accepted') ?? latest, true, notes);
  }
  if (!latest && input.peek) return { httpStatus: 200, body: { status: 'none', notes } };
  if (!(await deps.store.claim(input.userId, dailyAttemptLimit, limitWindowHours))) return { httpStatus: 429, body: { status: 'limit' } };

  const { params, layout } = buildRequest(snapshot, deps.kb);
  const base = { user_id: input.userId, local_date: snapshot.date, snapshot };

  let message: Anthropic.Beta.Messages.BetaMessage;
  try {
    message = await deps.messages.create(params);
  } catch (error) {
    const row: NewSummaryRow = { ...base, status: 'failed', content: null, audit: null, error: errorCode(error), model: null, fallback: false, usage: null };
    await deps.store.insert(row);
    return present({ status: 'failed', created_at: input.now.toISOString(), audit: null, error: row.error, match_day: snapshot.matchDay }, false, notes);
  }

  const usage = message.usage as unknown as Record<string, unknown>;
  const fallback =
    message.content.some((b) => b.type === 'fallback') || (message.usage.iterations ?? []).some((it) => it.type === 'fallback_message');

  if (message.stop_reason === 'refusal' || message.stop_reason === 'max_tokens') {
    const error = message.stop_reason === 'refusal' ? `refusal_${message.stop_details?.category ?? 'unknown'}` : 'max_tokens';
    await deps.store.insert({ ...base, status: 'failed', content: null, audit: null, error, model: message.model, fallback, usage });
    return present({ status: 'failed', created_at: input.now.toISOString(), audit: null, error, match_day: snapshot.matchDay }, false, notes);
  }

  // Düşünme ve yedek blokları saklanmaz; yalnız metin ve alıntılar.
  const content = message.content.flatMap((b): ResponseBlock[] =>
    b.type === 'text' ? [{ type: 'text', text: b.text, citations: (b.citations ?? null) as readonly ResponseCitation[] | null }] : [],
  );
  const checked = auditResponse(content, layout);
  // Kısmi kabul (karar 0034): geçmeyen cümleler atılır; kalan özet koşulları sağlamıyorsa ret.
  // Tam geçen yanıtta da alıntısız kopyalar ayıklanır; `shown` yalnız bir cümle atıldıysa kaydedilir.
  // Durum cümlesi kalmadıysa motorun durum metni öne konur (karar 0056).
  const shown = salvageAudit(checked, layout, dailySalvageOptions);
  const trimmed = shown !== null && shown.length < checked.sentences.length;
  const engineStatus = shown ? statusSentence(checked, shown, layout) : undefined;
  const audit: AuditResult = { ...checked, ...(trimmed ? { shown } : {}), ...(engineStatus ? { engineStatus } : {}) };
  const status = checked.ok || shown ? 'accepted' : 'rejected';
  await deps.store.insert({ ...base, status, content, audit, error: null, model: message.model, fallback, usage });
  return present({ status, created_at: input.now.toISOString(), audit, error: null, match_day: snapshot.matchDay }, false, notes);
}
