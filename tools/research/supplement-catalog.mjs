#!/usr/bin/env node
// Takviye kataloğu (karar 0062): research/rules/takviye-katalog.json → packages/engine/src/supplement-catalog-data.ts.
// Sayılar ve metinler elle iki yerde yazılmaz; kural dosyası değişince betik yeniden çalıştırılır, test eşitliği denetler.
//
// Kullanım:
//   node tools/research/supplement-catalog.mjs            veri dosyasını üret
//   node tools/research/supplement-catalog.mjs --check    veri dosyası kural dosyasıyla aynı mı (çıkış 1 = eski)

import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const RULES_PATH = path.join(repo, 'research/rules/takviye-katalog.json');
export const DATA_PATH = path.join(repo, 'packages/engine/src/supplement-catalog-data.ts');

const UNITS = ['g', 'mg', 'ug', 'iu', 'ml', 'mmol'];
const RANGE_UNITS = [...UNITS, 'g/kg', 'mg/kg'];
const CLASSES = ['performance', 'deficiency', 'limited', 'no_benefit', 'high_risk'];
const TONES = ['positive', 'negative', 'mixed', 'info', 'safety'];
const UPPER_KINDS = ['ul', 'safe_level', 'observed_safe_level', 'no_concern_level'];

/** Kural dosyasını denetler ve motorun biçimine çevirir; hata varsa fırlatır. */
export function buildCatalog(doc) {
  const errors = [];
  const items = [];
  const ids = new Set();
  for (const rule of doc.rules) {
    const v = rule.value ?? {};
    const where = rule.id;
    const need = (cond, msg) => cond || errors.push(`${where}: ${msg}`);
    const ruleSources = new Set(rule.sources ?? []);
    const cites = (list, what) => {
      need(Array.isArray(list) && list.length > 0, `${what}: en az bir kaynak`);
      for (const s of list ?? []) need(ruleSources.has(s), `${what}: '${s}' kuralın sources listesinde yok`);
    };

    need(/^takviye-[a-z0-9-]+$/.test(rule.id), "kimlik 'takviye-' ile başlamalı");
    const id = rule.id.replace(/^takviye-/, '');
    need(/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id) && id.length <= 40, 'katalog kimliği veritabanı biçimine uymuyor');
    need(!ids.has(id), 'katalog kimliği tekrar ediyor');
    ids.add(id);
    need(typeof v.name === 'string' && v.name.length > 0, 'name eksik');
    need(CLASSES.includes(v.evidence), `geçersiz evidence '${v.evidence}'`);
    need(Array.isArray(v.units) && v.units.every((u) => UNITS.includes(u)), 'units geçersiz');

    if (v.range) {
      need(['recommended', 'studied'].includes(v.range.basis), 'range.basis geçersiz');
      need(Array.isArray(v.range.bands) && v.range.bands.length > 0, 'range.bands boş');
      for (const b of v.range.bands ?? []) {
        need(RANGE_UNITS.includes(b.unit), `band birimi geçersiz '${b.unit}'`);
        need(b.min > 0 && b.max >= b.min, 'band min/max geçersiz');
      }
      cites(v.range.sources, 'range');
    }
    if (v.upper) {
      need(UPPER_KINDS.includes(v.upper.kind), 'upper.kind geçersiz');
      need(['total', 'supplement'].includes(v.upper.scope), 'upper.scope geçersiz');
      need(UNITS.includes(v.upper.unit) && v.upper.value > 0, 'upper değer / birim geçersiz');
      cites(v.upper.sources, 'upper');
    }
    if (v.upper_not_set) {
      need(!v.upper, 'upper ve upper_not_set birlikte olmaz');
      cites(v.upper_not_set.sources, 'upper_not_set');
    }
    if (v.iu_per_ug != null) cites(v.iu_per_ug_sources, 'iu_per_ug');
    if (v.mg_per_mmol != null) cites(v.mg_per_mmol_sources, 'mg_per_mmol');
    need(Array.isArray(v.findings) && v.findings.length > 0, 'en az bir bulgu');
    for (const [i, f] of (v.findings ?? []).entries()) {
      need(TONES.includes(f.tone), `bulgu ${i}: tone geçersiz`);
      need(typeof f.text === 'string' && f.text.length > 0, `bulgu ${i}: metin yok`);
      need(!/â/.test(f.text), `bulgu ${i}: "â" kullanılmaz`);
      cites(f.sources, `bulgu ${i}`);
    }

    items.push({
      id,
      ruleId: rule.id,
      name: v.name,
      aliases: v.aliases ?? [],
      evidence: v.evidence,
      units: v.units ?? [],
      element: v.element === true,
      forms: v.forms ?? [],
      range: v.range ? { bands: v.range.bands, basis: v.range.basis, sources: v.range.sources } : null,
      upper: v.upper ?? null,
      upperNotSet: v.upper_not_set ? { sources: v.upper_not_set.sources } : null,
      iuPerUg: v.iu_per_ug ?? null,
      mgPerMmol: v.mg_per_mmol ?? null,
      components: v.components ?? [],
      findings: v.findings.map((f) => ({ tone: f.tone, text: f.text, sources: f.sources, ...(f.sport ? { sport: f.sport } : {}) })),
    });
  }
  for (const item of items) {
    for (const c of item.components) if (!ids.has(c)) errors.push(`${item.ruleId}: bileşen '${c}' katalogda yok`);
  }
  if (errors.length) throw new Error(`takviye-katalog.json geçersiz:\n${errors.join('\n')}`);
  return items;
}

export function renderCatalog(items) {
  return [
    '// OTOMATİK ÜRETİLDİ: node tools/research/supplement-catalog.mjs. Elle değiştirme; kaynak',
    '// research/rules/takviye-katalog.json (karar 0062). Her sayı ve cümle kuraldaki kaynak kimliklerine bağlı.',
    '',
    "import type { CatalogItem } from './supplements.ts';",
    '',
    `export const supplementCatalog: readonly CatalogItem[] = ${JSON.stringify(items, null, 2)};`,
    '',
  ].join('\n');
}

function main(argv) {
  const doc = JSON.parse(readFileSync(RULES_PATH, 'utf8'));
  const text = renderCatalog(buildCatalog(doc));
  if (argv.includes('--check')) {
    const current = existsSync(DATA_PATH) ? readFileSync(DATA_PATH, 'utf8').replace(/\r\n/g, '\n') : '';
    if (current !== text) {
      console.error(`${path.relative(repo, DATA_PATH)} kural dosyasıyla aynı değil; node tools/research/supplement-catalog.mjs ile yeniden üret.`);
      return 1;
    }
    console.log(`${path.relative(repo, DATA_PATH)} güncel.`);
    return 0;
  }
  writeFileSync(DATA_PATH, text);
  console.log(`${doc.rules.length} takviye yazıldı: ${path.relative(repo, DATA_PATH)}`);
  return 0;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  try {
    process.exitCode = main(process.argv.slice(2));
  } catch (e) {
    console.error(e instanceof Error ? e.message : e);
    process.exitCode = 2;
  }
}
