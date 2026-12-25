// Takviye listesi yorumu (karar 0062 Aşama F, "Listemi yorumla"): uygulama listeyi ve motorun doz kıyasını gönderir;
// fonksiyon doğrular, günlük sınırı uygular, listedeki katalog kalemlerinin kaynaklarını seçer, Sonnet'e "Takviye
// listen" belgesiyle sorar, soru-cevapla aynı denetçiden geçirir ve kaydeder. Günlük sağlık değerleri gitmez.
// Ağ ve veritabanı dışarıdan verilir; bu modül saf akıştır ve testlidir (tests/coach/supplement-review.test.ts).
//
// Doz kıyasını motor (packages/engine `compareDose`) uygulamada hesaplar; model yalnız aktarır. Doping uyarısını
// uygulama her yanıtta ekler. Katalog dışı kalem için yorum yok; listede katalog kalemi yoksa model çağrılmaz.

import type Anthropic from 'npm:@anthropic-ai/sdk@0.128.0';

import { auditResponse, type AuditResult, type ResponseBlock, type ResponseCitation } from './audit.ts';
import { judgeAnswer, supplementPromptAddendum } from './ask.ts';
import {
  limitWindowHours,
  reviewFrequencies,
  reviewUnits,
  reviewUpperKinds,
  reviewVerdicts,
  supplementReviewDailyLimit,
  supplementReviewItemsMax,
  supplementReviewWindowDays,
  type ReviewDose,
  type ReviewItem,
  type StoredSupplementReview,
  type SupplementReviewResponse,
} from './contract.ts';
import { coachEffort, coachMaxTokens, coachModel, errorCode, fallbackBeta, isPlausibleDate, type MessagesApi } from './daily.ts';
import { numbersDocument, sourceDocument, type DocumentEntry, type DocumentParam, type NumbersBlock } from './documents.ts';
import { profileRuleId, selectForRules, type Kb } from './kb.ts';
import { promptForKb } from './profile-prompt.ts';

export { supplementReviewDailyLimit };

/** Tek çağrı; soru-cevaptaki yanıt süresiyle aynı (ücretsiz planın 150 sn sınırı içinde). */
export const reviewTimeout = { timeout: 55_000, maxRetries: 1 } as const;

export const reviewTitle = 'Takviye listen';
const reviewContext =
  "Sporcunun takviye listesi; dozları kendisi girdi, doz kıyasını HoopLab'in hesap motoru kaynaktaki aralık ve üst sınırla yaptı. Her blok bir takviye.";

/** Listedeki her kalemle her zaman giden takviye kuralları (doping, kontaminasyon). */
const alwaysRules = ['takviye-doping-riski', 'takviye-kontaminasyon-sikligi'] as const;

export const reviewSystemPrompt = `Sen HoopLab'in koçusun. Kullanıcı profesyonel bir basketbolcu; uygulamayı yalnız kendisi kullanıyor.
Görevin: kullanıcının takviye listesini "${reviewTitle}" belgesine ve kanıt tabanındaki kaynak özetlerine dayanarak kısaca yorumlamak.

Kurallar:
- Her yorum cümlesi en az bir kaynak belgesine alıntı yapsın. Kaynak özetlerinde dayanağı olmayan bilgi ekleme; genel bilgini kullanma.
- Listedeki her takviye için en fazla iki cümle yaz: kaynaklardaki yarar ya da yararın gösterilmediği, varsa güvenlik notu.
- Doz kıyasını yalnız "${reviewTitle}" belgesindeki o takviyenin bloğunu alıntılayarak aktar; yeniden hesaplama, yorumlama ya da düzeltme önerme.
- İşaretlenen gün sayısını yargılama; düzen, seri ya da hedef üzerine öneri yapma.
- Belgede "katalog dışı" yazan takviyeden söz etme.
- Rakam içeren her cümlede sayı, alıntıladığın metinde yazdığı gibi geçmeli. Hesap yapma: toplama, çarpma, birim çevirme, yuvarlama yok.
- Kaynak başka bir spordan ya da başka bir topluluktan geliyorsa bunu bir kez söyle.
- Teşhis koyma, hastalık adı verme. Ürün ya da marka önerme; doping uyarısını uygulama kendisi ekler.
- Türkçe yaz; "â" harfini kullanma (hala, zeka, kar). Sen diye hitap et.
- Biçim: başlıksız, listesiz düz cümleler; toplam 3-10 cümle, her cümle en fazla 25 kelime ve tek bir fikir.
- Parantez içinde açıklama yazma. Belge adlarını ve kaynak kimliklerini yazma.${supplementPromptAddendum}`;

export const userInstructionReview = 'Takviye listemi yorumla.';

// --- Gövde doğrulama ---

const catalogIdPattern = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const controlChars = /[\u0000-\u001f\u007f]/;
const isText = (v: unknown, max: number): v is string =>
  typeof v === 'string' && v.trim() === v && v.length >= 1 && v.length <= max && !controlChars.test(v);
const isAmount = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v) && v > 0 && v <= 100_000;
const oneOf = <T extends string>(list: readonly T[], v: unknown): v is T => typeof v === 'string' && (list as readonly string[]).includes(v);

/** Katalog kalemi tabanda kural olarak var mı (takviye kapsamlı taban). */
export const catalogRuleId = (catalogId: string) => `takviye-${catalogId}`;

function parseDose(input: unknown, at: string, kb: Kb, errors: string[]): ReviewDose | null {
  if (typeof input !== 'object' || input === null) {
    errors.push(`${at}: nesne olmalı`);
    return null;
  }
  const o = input as Record<string, unknown>;
  const before = errors.length;
  if (!(typeof o.catalogId === 'string' && catalogIdPattern.test(o.catalogId) && kb.rules.some((r) => r.id === catalogRuleId(o.catalogId as string)))) {
    errors.push(`${at}.catalogId: katalogda yok`);
  }
  if (!isText(o.label, 60)) errors.push(`${at}.label: 1-60 karakter`);
  if (!isAmount(o.dose)) errors.push(`${at}.dose: geçersiz`);
  if (!oneOf(reviewUnits, o.unit)) errors.push(`${at}.unit: geçersiz`);
  if (!oneOf(reviewVerdicts, o.verdict)) errors.push(`${at}.verdict: geçersiz`);
  const r = o.range as Record<string, unknown> | null | undefined;
  if (r !== null && !(typeof r === 'object' && r && isAmount(r.min) && isAmount(r.max) && (r.max as number) >= (r.min as number) && oneOf(reviewUnits, r.unit) && oneOf(['recommended', 'studied'], r.basis))) {
    errors.push(`${at}.range: geçersiz`);
  }
  const u = o.upper as Record<string, unknown> | null | undefined;
  if (u !== null && !(typeof u === 'object' && u && isAmount(u.value) && oneOf(reviewUnits, u.unit) && oneOf(reviewUpperKinds, u.kind) && oneOf(['total', 'supplement'], u.scope))) {
    errors.push(`${at}.upper: geçersiz`);
  }
  if (errors.length > before) return null;
  return {
    catalogId: o.catalogId as string,
    label: o.label as string,
    dose: o.dose as number,
    unit: o.unit as ReviewDose['unit'],
    verdict: o.verdict as ReviewDose['verdict'],
    range: (r ?? null) as ReviewDose['range'],
    upper: (u ?? null) as ReviewDose['upper'],
  };
}

export type ReviewBody = { ok: true; date: string; items: ReviewItem[] } | { ok: false; errors: string[] };

export function parseReviewBody(input: unknown, now: Date, kb: Kb): ReviewBody {
  if (typeof input !== 'object' || input === null || Array.isArray(input)) return { ok: false, errors: ['body: nesne olmalı'] };
  const o = input as Record<string, unknown>;
  const errors: string[] = [];
  for (const key of Object.keys(o)) if (!['date', 'items'].includes(key)) errors.push(`body.${key}: bilinmeyen alan`);

  const date = typeof o.date === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(o.date) && !Number.isNaN(Date.parse(`${o.date}T00:00:00Z`)) ? o.date : null;
  if (!date) errors.push('body.date: YYYY-MM-DD olmalı');
  else if (!isPlausibleDate(date, now)) errors.push('body.date: bugünden en fazla bir gün sapabilir');

  const items: ReviewItem[] = [];
  if (!Array.isArray(o.items) || o.items.length < 1 || o.items.length > supplementReviewItemsMax) {
    errors.push(`body.items: 1-${supplementReviewItemsMax} kalem`);
  } else {
    o.items.forEach((raw, i) => {
      const at = `items.${i}`;
      if (typeof raw !== 'object' || raw === null) return void errors.push(`${at}: nesne olmalı`);
      const it = raw as Record<string, unknown>;
      const before = errors.length;
      for (const key of Object.keys(it)) if (!['name', 'catalogId', 'form', 'frequency', 'takenDays', 'skippedDays', 'doses'].includes(key)) errors.push(`${at}.${key}: bilinmeyen alan`);
      if (!isText(it.name, 60)) errors.push(`${at}.name: 1-60 karakter`);
      if (it.catalogId !== null && !(typeof it.catalogId === 'string' && kb.rules.some((r) => r.id === catalogRuleId(it.catalogId as string)))) {
        errors.push(`${at}.catalogId: katalogda yok`);
      }
      if (it.form !== null && !isText(it.form, 40)) errors.push(`${at}.form: 1-40 karakter`);
      if (!oneOf(reviewFrequencies, it.frequency)) errors.push(`${at}.frequency: geçersiz`);
      if (!(Number.isInteger(it.takenDays) && (it.takenDays as number) >= 0 && (it.takenDays as number) <= supplementReviewWindowDays)) {
        errors.push(`${at}.takenDays: 0-${supplementReviewWindowDays}`);
      }
      if (
        it.skippedDays !== undefined &&
        !(
          Number.isInteger(it.skippedDays) &&
          (it.skippedDays as number) >= 0 &&
          (it.skippedDays as number) + ((Number.isInteger(it.takenDays) ? it.takenDays : 0) as number) <= supplementReviewWindowDays
        )
      ) {
        errors.push(`${at}.skippedDays: 0-${supplementReviewWindowDays}, alındı günleriyle birlikte en çok ${supplementReviewWindowDays}`);
      }
      const doses: ReviewDose[] = [];
      if (!Array.isArray(it.doses) || it.doses.length > 13) errors.push(`${at}.doses: en fazla 13`);
      else if (it.catalogId === null && it.doses.length > 0) errors.push(`${at}.doses: katalog dışı kalemde kıyas olmaz`);
      else it.doses.forEach((d, j) => {
        const dose = parseDose(d, `${at}.doses.${j}`, kb, errors);
        if (dose) doses.push(dose);
      });
      if (errors.length === before) {
        items.push({
          name: it.name as string,
          catalogId: (it.catalogId as string | null) ?? null,
          form: (it.form as string | null) ?? null,
          frequency: it.frequency as ReviewItem['frequency'],
          takenDays: it.takenDays as number,
          ...(it.skippedDays !== undefined ? { skippedDays: it.skippedDays as number } : {}),
          doses,
        });
      }
    });
  }
  return errors.length ? { ok: false, errors } : { ok: true, date: date!, items };
}

// --- Belge ---

const unitTexts: Record<ReviewDose['unit'], string> = { g: 'g', mg: 'mg', ug: 'µg', iu: 'IU', ml: 'mL', mmol: 'mmol' };
const frequencyTexts: Record<ReviewItem['frequency'], string> = {
  daily: 'her gün',
  training_day: 'antrenman günleri',
  match_day: 'maç günleri',
  // Denetçinin öneri kökleriyle çakışmasın ("gerek"): model bu metni aynen aktarır (2026-12-20).
  as_needed: 'ihtiyaç duydukça',
};
const upperTexts: Record<NonNullable<ReviewDose['upper']>['kind'], string> = {
  ul: 'resmi üst sınır',
  safe_level: 'resmi güvenli alım düzeyi',
  observed_safe_level: 'gözlenen güvenli düzey',
  no_concern_level: 'güvenlik kaygısı doğurmayan düzey',
};
const verdictTexts: Record<ReviewDose['verdict'], string> = {
  below: 'kaynaktaki aralığın altında',
  in_range: 'kaynaktaki aralıkta',
  above: 'kaynaktaki aralığın üstünde',
  above_upper: 'üst sınırın üstünde',
  under_upper: 'kaynakta aralık yok, üst sınırın altında',
  no_comparison: 'kıyas yok',
};

/** Ondalık virgülle, en fazla iki basamak (motorun çevirdiği aralık 234,3 gibi gelebilir). */
function amount(v: number): string {
  return String(Math.round(v * 100) / 100).replace('.', ',');
}

/**
 * Motorun kıyası modelin aynen aktaracağı metin. Denetçinin öneri / emir sözcükleriyle çakışmamalı ("önerdiği",
 * "öneri değil", cümle sonunda "için"): çakışan cümle kaynaksız öneri sayılıp düşüyordu (2026-12-20, ilk gerçek
 * yorumda 3 kıyas cümlesi). Bekçi: tests/coach/supplement-review.test.ts ("belge: kıyas metni öneri sayılmaz").
 */
function doseText(d: ReviewDose): string {
  const parts = [`${d.label} ${amount(d.dose)} ${unitTexts[d.unit]}: ${verdictTexts[d.verdict]}`];
  if (d.range) {
    const span = d.range.min === d.range.max ? amount(d.range.min) : `${amount(d.range.min)}-${amount(d.range.max)}`;
    parts.push(
      d.range.basis === 'recommended'
        ? `kaynaktaki doz aralığı ${span} ${unitTexts[d.range.unit]}`
        : `çalışmalarda denenen aralık ${span} ${unitTexts[d.range.unit]}, yalnız çalışma kapsamı`,
    );
  }
  if (d.upper) {
    const scope = d.upper.scope === 'total' ? 'besin ve takviye toplamı' : 'yalnız takviyeden gelen miktar';
    parts.push(`${upperTexts[d.upper.kind]} ${amount(d.upper.value)} ${unitTexts[d.upper.unit]}, ${scope}`);
  }
  return parts.join('; ');
}

/** İşaret günleri: "almadım" sayısı gelmişse ayrı söylenir (eski uygulama yalnız alındı günlerini gönderir). */
function daysText(it: ReviewItem): string {
  const w = supplementReviewWindowDays;
  if (it.skippedDays === undefined) return `Son ${w} günde ${it.takenDays} gün işaretli.`;
  return `Son ${w} günde ${it.takenDays} gün "aldım", ${it.skippedDays} gün "almadım" işaretli; kalan günlerde işaret yok.`;
}

/** Her kalem ayrı blok (`supplement.<sıra>`); alıntı blok indisiyle döner. */
export function reviewBlocks(items: readonly ReviewItem[]): NumbersBlock[] {
  return items.map((it, i) => {
    const head = `${it.name}${it.form ? `, ${it.form}` : ''}`;
    const text =
      it.catalogId === null
        ? `${head}: katalog dışı; kaynaklı yorum ve doz kıyası yok.`
        : [
            `${head}. Sıklık: ${frequencyTexts[it.frequency]}. ${daysText(it)}`,
            it.doses.length > 0 ? `${it.doses.map(doseText).join('. ')}.` : 'Doz girilmedi; doz kıyası yok.',
          ].join(' ');
    return { id: `supplement.${i}`, metric: 'supplement' as const, text, estimate: false };
  });
}

/** Listedeki katalog kalemlerinin ve bileşenlerinin kuralları + her zaman giden kurallar. */
export function reviewRuleIds(items: readonly ReviewItem[], kb: Kb): string[] {
  const ids = items.flatMap((it) => [...(it.catalogId ? [catalogRuleId(it.catalogId)] : []), ...it.doses.map((d) => catalogRuleId(d.catalogId))]);
  return [...new Set([...ids, ...alwaysRules.map((id) => profileRuleId(kb, id))])];
}

/** İstek: seçilen kaynaklar (kural sırasıyla) → "Takviye listen" → yönerge. Tek çağrı; önbellek yok. */
export function buildReviewRequest(
  items: readonly ReviewItem[],
  kb: Kb,
): { params: Anthropic.Beta.Messages.MessageCreateParamsNonStreaming; layout: DocumentEntry[] } {
  const { sources } = selectForRules(kb, reviewRuleIds(items, kb));
  const blocks = reviewBlocks(items);
  const documents: DocumentParam[] = [...sources.map(sourceDocument), numbersDocument(blocks, reviewTitle, reviewContext)];
  const layout: DocumentEntry[] = [...sources.map((s) => ({ kind: 'source' as const, sourceId: s.id })), { kind: 'numbers', blocks }];
  return {
    layout,
    params: {
      model: coachModel,
      max_tokens: coachMaxTokens,
      system: promptForKb(reviewSystemPrompt, kb),
      thinking: { type: 'adaptive' },
      output_config: { effort: coachEffort },
      betas: [fallbackBeta],
      fallbacks: 'default',
      messages: [{ role: 'user', content: [...documents, { type: 'text', text: userInstructionReview }] }],
    },
  };
}

// --- Akış ---

export interface NewReviewRow {
  user_id: string;
  local_date: string;
  status: StoredSupplementReview['status'];
  snapshot: { items: ReviewItem[] };
  content: ResponseBlock[] | null;
  audit: AuditResult | null;
  answer: StoredSupplementReview;
  error: string | null;
  model: string | null;
  fallback: boolean;
  usage: Record<string, unknown> | null;
}

export interface ReviewStore {
  /** Bir yorum hakkı ayırır (atomik, her deneme dahil); son `windowHours` saatte sınır doluysa false. */
  claim(userId: string, limit: number, windowHours: number): Promise<boolean>;
  insert(row: NewReviewRow): Promise<void>;
}

export interface ReviewResult {
  httpStatus: number;
  body: SupplementReviewResponse;
}

/** `kb`: takviye kapsamlı taban (forProfile(..., 'supplement')). */
export async function runReview(
  input: { userId: string; body: unknown; now: Date },
  deps: { store: ReviewStore; messages: MessagesApi; kb: Kb },
): Promise<ReviewResult> {
  const parsed = parseReviewBody(input.body, input.now, deps.kb);
  if (!parsed.ok) return { httpStatus: 400, body: { status: 'invalid', errors: parsed.errors } };
  const { date, items } = parsed;

  if (!(await deps.store.claim(input.userId, supplementReviewDailyLimit, limitWindowHours))) return { httpStatus: 429, body: { status: 'limit' } };

  const base = { user_id: input.userId, local_date: date, snapshot: { items } };
  const save = async (row: Omit<NewReviewRow, keyof typeof base>, httpStatus: number): Promise<ReviewResult> => {
    await deps.store.insert({ ...base, ...row });
    return { httpStatus, body: row.answer };
  };
  const empty = { content: null, audit: null, model: null, fallback: false, usage: null };

  // Katalog kalemi yoksa kaynaklı yorum olamaz: model çağrılmaz.
  if (!items.some((it) => it.catalogId !== null)) {
    return save({ ...empty, status: 'no_source', answer: { status: 'no_source' }, error: null }, 200);
  }

  const { params, layout } = buildReviewRequest(items, deps.kb);
  let message: Anthropic.Beta.Messages.BetaMessage;
  try {
    message = await deps.messages.create(params, reviewTimeout);
  } catch (error) {
    const code = errorCode(error);
    return save({ ...empty, status: 'failed', answer: { status: 'failed', error: code }, error: code }, 502);
  }
  const usage = message.usage as unknown as Record<string, unknown>;
  const fallback =
    message.content.some((b) => b.type === 'fallback') || (message.usage.iterations ?? []).some((it) => it.type === 'fallback_message');
  if (message.stop_reason === 'refusal' || message.stop_reason === 'max_tokens') {
    const code = message.stop_reason === 'refusal' ? `refusal_${message.stop_details?.category ?? 'unknown'}` : 'max_tokens';
    return save({ ...empty, model: message.model, fallback, usage, status: 'failed', answer: { status: 'failed', error: code }, error: code }, 502);
  }

  const content = message.content.flatMap((b): ResponseBlock[] =>
    b.type === 'text' ? [{ type: 'text', text: b.text, citations: (b.citations ?? null) as readonly ResponseCitation[] | null }] : [],
  );
  const checked = auditResponse(content, layout, { sourceNumbers: true });
  const verdict = judgeAnswer(checked, layout);
  const audit: AuditResult = verdict.status === 'answered' ? { ...checked, shown: verdict.shown } : checked;
  const answer: StoredSupplementReview =
    verdict.status === 'answered'
      ? { status: 'answered', sentences: verdict.shown.map((i) => checked.sentences[i]!), omitted: checked.sentences.length - verdict.shown.length }
      : { status: verdict.status };
  return save({ status: verdict.status, content, audit, answer, error: null, model: message.model, fallback, usage }, 200);
}
