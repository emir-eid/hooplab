// Koçun kanıt tabanı ve kaynak seçimi (karar 0032). Vektör araması yok:
// - Günlük özet: motorun o gün kullandığı kuralların kaynakları (selectForRules).
// - Soru-cevap: tabanın tamamı (fullKb), istekte önbelleğe alınır.
// Veri kb-data.ts'te; tools/research/coach-kb.mjs research/'ten üretir.

export type SourceType =
  | 'consensus'
  | 'position-stand'
  | 'systematic-review'
  | 'meta-analysis'
  | 'rct'
  | 'cohort'
  | 'cross-sectional'
  | 'narrative-review'
  | 'expert-opinion';

export interface KbSource {
  id: string;
  title: string;
  authors: readonly string[];
  year: number;
  type: SourceType;
  doi?: string;
  pmid?: string;
  journal?: string;
  /** Çalışmanın kimler üzerinde yapıldığı. */
  population: string;
  /** Kendi özetimiz (markdown): ne söylüyor, kullanılan sayılar, sınırlılıklar. */
  summary: string;
}

export type KbRuleValue = string | number | boolean | null | readonly KbRuleValue[] | { readonly [key: string]: KbRuleValue };

export interface KbRule {
  id: string;
  module: string;
  description: string;
  /** Kuralın sayısal değerleri (research/rules'taki `value`); motor sabitleri rules-sync testiyle bunlara eşit. */
  value?: KbRuleValue;
  appliesTo?: string;
  notes?: string;
  sources: readonly string[];
  /** Karar 0061: kural yalnız bu profillere uygulanır (yoksa herkese). Modele gitmez; forProfile atar. */
  profile?: { readonly [dimension: string]: readonly (string | null)[] };
  /** Kapsamlı kural (karar 0062 Aşama F): yalnız bu kapsamdaki istekte gider (ör. `supplement`). Modele gitmez. */
  scope?: string;
}

/** Kural kapsamları (research/rules `coach_scope`). */
export type KbScope = 'supplement';

/** Kullanıcının profili (`profiles` tablosu, karar 0061). */
export interface KbProfile {
  source: string;
  sport: string;
  sex: string | null;
}

/** `profiles` satırı yoksa veritabanının varsayılanları (sahibinin profili, migration 20261114220538). */
export const DEFAULT_PROFILE: KbProfile = { source: 'google_health', sport: 'basketbol', sex: null };

function ruleApplies(rule: KbRule, profile: KbProfile): boolean {
  if (!rule.profile) return true;
  const values: Record<string, string | null> = { source: profile.source, sport: profile.sport, sex: profile.sex };
  return Object.entries(rule.profile).every(([key, allowed]) => allowed.includes(values[key] ?? null));
}

/**
 * Tabanı kullanıcının profiline göre süzer (karar 0061): profile uymayan kurallar ve yalnız onların kullandığı
 * kaynaklar çıkar; kalan kurallardan `profile` alanı atılır. Sahibinin profilinde çıktı, profil alanı gelmeden
 * önceki tabanla bayt bayt aynıdır (kb.test.ts parmak izi): koçun girdisi değişmez, önbellek öneki bozulmaz.
 * Hiçbir kuralın göstermediği kaynak koça gitmez (2026-12-03): kütüphaneye eklenen ama henüz kurala bağlanmamış
 * kaynak (ör. takviye taraması, karar 0062 öncesi) koçun girdisini ve maliyetini değiştirmez. Kapsamlı kurallar
 * (`scope`) yalnız `scope` verilince girer (karar 0062 Aşama F: takviye sorusu ve 'Listemi yorumla').
 */
export function forProfile(kb: Kb, profile: KbProfile, scope: KbScope | null = null): Kb {
  // Kapsamlı kurallar (takviye kataloğu, karar 0062) yalnız o kapsamdaki istekte; kapsamsız istekte girdi aynı kalır.
  const kept = kb.rules.filter((rule) => ruleApplies(rule, profile) && (!rule.scope || rule.scope === scope));
  const used = new Set(kept.flatMap((r) => r.sources));
  return {
    rules: kept.map(({ profile: _profile, scope: _scope, ...rest }) => rest),
    sources: kb.sources.filter((s) => used.has(s.id)),
  };
}

/** Profil sürümlerinin kimlik ekleri (research/rules: `variant_of`); her profile ailenin tam bir üyesi düşer. */
const VARIANT_SUFFIXES = ['apple', 'fitness'] as const;

/**
 * Profil sürümü olan kurallar (karar 0061): taban kullanıcının profiline göre süzüldüğü için ana kural yoksa
 * profile düşen sürüm (`-apple`, `-fitness`) kullanılır. Sahibinin tabanında ana kural vardır; kimlikler ve
 * dolayısıyla istem değişmez.
 */
export function profileRuleId(kb: Kb, baseId: string): string {
  if (kb.rules.some((r) => r.id === baseId)) return baseId;
  for (const suffix of VARIANT_SUFFIXES) {
    const id = `${baseId}-${suffix}`;
    if (kb.rules.some((r) => r.id === id)) return id;
  }
  return baseId;
}

/** Süzülmüş taban Apple Health profiline mi ait (HRV ölçüsü SDNN, tahmin)? */
export function isAppleKb(kb: Kb): boolean {
  return profileRuleId(kb, 'hrv-olcu') === 'hrv-olcu-apple';
}

/** Süzülmüş taban fitness profiline mi ait (maç ve yük artış notu yok; karar 0061 sıra 4)? */
export function isFitnessKb(kb: Kb): boolean {
  return profileRuleId(kb, 'uyku-kisa') === 'uyku-kisa-fitness';
}

/** Kural tabanda var mı (profil süzmesinden sonra; ör. maç kuralları yalnız basketbol profilinde)? */
export function hasRule(kb: Kb, ruleId: string): boolean {
  return kb.rules.some((r) => r.id === ruleId);
}

export interface Kb {
  sources: readonly KbSource[];
  rules: readonly KbRule[];
}

export interface KbSelection {
  rules: readonly KbRule[];
  sources: readonly KbSource[];
}

export class UnknownRuleError extends Error {
  readonly ruleIds: readonly string[];
  constructor(ruleIds: readonly string[]) {
    super(`Kanıt tabanında olmayan kural: ${ruleIds.join(', ')}`);
    this.name = 'UnknownRuleError';
    this.ruleIds = ruleIds;
  }
}

/**
 * Verilen kuralları ve onların kaynaklarını seçer. Kurallar verildiği sırayla, kaynaklar ilk geçtikleri
 * sırayla gelir; tekrarlar atılır. Tabanda olmayan kural kimliği hatadır: anlık değerler doğrulanırken
 * yakalanmış olmalıydı, sessizce düşürülmez.
 */
export function selectForRules(kb: Kb, ruleIds: readonly string[]): KbSelection {
  const ruleById = new Map(kb.rules.map((r) => [r.id, r]));
  const sourceById = new Map(kb.sources.map((s) => [s.id, s]));

  const unknown = [...new Set(ruleIds.filter((id) => !ruleById.has(id)))];
  if (unknown.length) throw new UnknownRuleError(unknown);

  const rules = [...new Set(ruleIds)].map((id) => ruleById.get(id)!);
  const sourceIds = [...new Set(rules.flatMap((r) => r.sources))];
  const sources = sourceIds.map((id) => {
    const source = sourceById.get(id);
    if (!source) throw new Error(`Kural kaynağı tabanda yok: ${id}`);
    return source;
  });
  return { rules, sources };
}

/** Soru-cevap için tabanın tamamı; sıra kimliğe göre sabit (önbellek öneki değişmesin). */
export function fullKb(kb: Kb): KbSelection {
  return { rules: kb.rules, sources: kb.sources };
}

/**
 * Kaynak özetinden "Uygulamada kullanılan sayılar" bölümü çıkarılmış hali (maliyet ölçümü, 2026-10-09; varsayılan
 * değil). Bölüm uygulamanın eşiklerini anlatır; koçun sayıları zaten günün sayıları belgesinden gelir.
 */
export function withoutAppNumbers(source: KbSource): KbSource {
  return { ...source, summary: source.summary.replace(/\n?## Uygulamada kullanılan sayılar[\s\S]*?(?=\n## |$)/, '') };
}
