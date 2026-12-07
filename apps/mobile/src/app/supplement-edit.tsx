// Takviye ekle / düzenle (karar 0062): katalogdan seçim ya da serbest ad; form, doz (etiketteki gibi; minerallerde
// element miktarı), birleşik üründe isteğe bağlı bileşen dozları, sıklık. Tasarım 2026-12-06 (maket
// design/maketler/takviyelerim.html): yazarken doz cetveli canlı; bileşen satırında kısa ad ve küçük cetvel, üst
// sınırı aşan bileşen büyük cetvelle açıklanır. Kilo başına aralık sabah kilosuyla çevrilir.

import {
  catalogItem,
  compareDose,
  searchCatalog,
  supplementFrequencies,
  supplementUnits,
  type CatalogItem,
  type ComponentDose,
  type DoseComparison,
  type SupplementFrequency,
  type SupplementUnit,
} from '@hooplab/engine';
import { layout, size, spacing, type } from '@hooplab/theme';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, TextInput, View } from 'react-native';

import { Chip, ChipSet } from '@/components/chip';
import { FormBlock, FormDock, FormHeader, useDockSpace } from '@/components/form';
import { GestureScrollView } from '@/components/gesture-scroll';
import { ListGroup, ListRow } from '@/components/list';
import { Text } from '@/components/text';
import { TextFieldRow } from '@/components/text-field';
import { DoseRuler } from '@/components/dose-ruler';
import { evidenceLabels, formatDose, formLabel, frequencyLabels, unitLabels, verdictCopy } from '@/copy/supplements';
import { rulerGeometry } from '@/data/dose-ruler';
import { fetchNutrition } from '@/data/nutrition';
import { fetchSupplement, saveSupplement } from '@/data/supplements';
import { toLocalDate } from '@/utils/local-date';
import { usePalette } from '@/theme/appearance';
import { formatDecimalInput, parseDecimal } from '@/utils/decimal';

/** Veritabanı CHECK'iyle aynı (supplements.custom_name, dose); veri girişi sınırı, bilimsel eşik değil. */
const nameMax = 60;
const doseMax = 100000;
/** Form adları ("Glisinat / bisglisinat") etiket sütununa sığsın; görsel seçim. */
const formLabelWidth = 150;
/** "B2 vitamini (riboflavin)" → ana ad ve parantez içi; bileşen satırında iki satır, kırılma yok. */
function splitName(name: string): { main: string; sub: string | null } {
  const m = name.match(/^(.*?)\s*\((.*)\)$/);
  return m ? { main: m[1]!, sub: m[2]! } : { main: name, sub: null };
}
/** Aramada gösterilen en çok satır; görsel seçim. */
const resultLimit = 8;

type Choice = { kind: 'catalog'; item: CatalogItem } | { kind: 'custom'; name: string };

function doseValid(text: string): boolean {
  if (text.trim() === '') return true;
  const n = parseDecimal(text);
  return n !== null && n > 0 && n <= doseMax;
}

export default function SupplementEditScreen() {
  const palette = usePalette();
  const dockSpace = useDockSpace();
  const params = useLocalSearchParams<{ id?: string }>();
  const editing = typeof params.id === 'string' && params.id.length > 0 ? params.id : null;
  const [choice, setChoice] = useState<Choice | null>(null);
  const [query, setQuery] = useState('');
  // Seçili formlar: biri seçiliyse tek doz alanı, ikisi ve fazlası seçiliyse form başına miktar (2026-12-07).
  const [forms, setForms] = useState<string[]>([]);
  const [formDoseText, setFormDoseText] = useState<Record<string, string>>({});
  // Birleşik üründe içerdiği bileşenler önce seçilir; yalnız onların miktar alanı açılır.
  const [chosenComponents, setChosenComponents] = useState<string[]>([]);
  const [doseText, setDoseText] = useState('');
  const [unit, setUnit] = useState<SupplementUnit | null>(null);
  const [componentText, setComponentText] = useState<Record<string, string>>({});
  const [frequency, setFrequency] = useState<SupplementFrequency>('daily');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [weightKg, setWeightKg] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    void fetchNutrition(toLocalDate(new Date())).then((r) => {
      if (!cancelled) setWeightKg(r.ok ? (r.value.weight?.kg ?? null) : null);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!editing) return;
    let cancelled = false;
    void fetchSupplement(editing).then((r) => {
      if (cancelled || !r.ok || !r.value) return;
      const s = r.value;
      const item = s.catalogId ? catalogItem(s.catalogId) : null;
      setChoice(item ? { kind: 'catalog', item } : { kind: 'custom', name: s.customName ?? '' });
      setForms(s.formDoses ? s.formDoses.map((f) => f.form) : s.form ? [s.form] : []);
      setFormDoseText(Object.fromEntries((s.formDoses ?? []).map((f) => [f.form, formatDecimalInput(f.dose, 2)])));
      setChosenComponents((s.components ?? []).map((c) => c.item));
      setDoseText(s.dose !== null && !s.formDoses ? formatDecimalInput(s.dose, 2) : '');
      setUnit(s.unit);
      setComponentText(Object.fromEntries((s.components ?? []).map((c) => [c.item, formatDecimalInput(c.dose, 2)])));
      setFrequency(s.frequency);
    });
    return () => {
      cancelled = true;
    };
  }, [editing]);

  const item = choice?.kind === 'catalog' ? choice.item : null;
  const units: readonly SupplementUnit[] = item ? item.units : supplementUnits;
  const takesDose = units.length > 0;
  const shownUnit = unit && units.includes(unit) ? unit : (units[0] ?? null);

  function pick(next: Choice) {
    setChoice(next);
    setForms([]);
    setFormDoseText({});
    setChosenComponents([]);
    setDoseText('');
    setUnit(null);
    setComponentText({});
  }

  const allComponents = (item?.components ?? []).map((id) => catalogItem(id)).filter((c): c is CatalogItem => c !== null);
  const componentItems = allComponents.filter((c) => chosenComponents.includes(c.id));
  const componentsValid = componentItems.every((c) => doseValid(componentText[c.id] ?? ''));
  const multiForm = takesDose && forms.length >= 2;
  // Çok formda her seçili formun miktarı girilmeli (toplam ancak böyle doğru olur).
  const formDoses = multiForm
    ? forms.map((f) => ({ form: f, dose: doseValid(formDoseText[f] ?? '') ? parseDecimal(formDoseText[f] ?? '') : null }))
    : [];
  const formDosesValid = !multiForm || formDoses.every((f) => f.dose !== null);
  const formTotal = multiForm && formDosesValid ? formDoses.reduce((s, f) => s + (f.dose ?? 0), 0) : null;
  const nameOk = choice?.kind === 'custom' ? choice.name.trim().length > 0 && choice.name.trim().length <= nameMax : true;
  const valid = choice !== null && nameOk && (multiForm ? formDosesValid : doseValid(doseText)) && componentsValid;

  const toggle = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  async function save() {
    if (!valid || !choice || busy) return;
    setBusy(true);
    setError(null);
    const dose = !takesDose ? null : multiForm ? formTotal : parseDecimal(doseText);
    const components: ComponentDose[] = componentItems.flatMap((c) => {
      const d = parseDecimal(componentText[c.id] ?? '');
      const u = c.units[0];
      return d !== null && u ? [{ item: c.id, dose: d, unit: u }] : [];
    });
    const r = await saveSupplement({
      ...(editing ? { id: editing } : {}),
      catalogId: item ? item.id : null,
      customName: choice.kind === 'custom' ? choice.name.trim() : null,
      form: forms.length === 1 ? forms[0]! : null,
      dose,
      unit: dose !== null ? shownUnit : null,
      formDoses: multiForm ? formDoses.map((f) => ({ form: f.form, dose: f.dose! })) : null,
      components: components.length > 0 ? components : null,
      frequency,
    });
    if (r.ok) router.back();
    else {
      setError(r.message);
      setBusy(false);
    }
  }

  // Canlı kıyas: yazılan doz ve bileşenler motorla kıyaslanır (kayıttan önce, ayrıntıdaki aynı hesap).
  const doseNumber = multiForm ? formTotal : doseValid(doseText) ? parseDecimal(doseText) : null;
  const liveDose = item && takesDose && doseNumber !== null ? compareDose({ catalogId: item.id, dose: doseNumber, unit: shownUnit }, weightKg) : null;
  const liveComponents = componentItems.map((c) => {
    const d = doseValid(componentText[c.id] ?? '') ? parseDecimal(componentText[c.id] ?? '') : null;
    const u = c.units[0] ?? null;
    return { item: c, comparison: d !== null && u ? compareDose({ catalogId: c.id, dose: d, unit: u }, weightKg) : null };
  });
  const overComponent = liveComponents.find((c) => c.comparison?.verdict === 'above_upper');

  const results = choice ? [] : searchCatalog(query).slice(0, resultLimit);
  const trimmed = query.trim();

  return (
    <View style={[styles.root, { backgroundColor: palette.bg }]}>
      <GestureScrollView contentContainerStyle={{ paddingBottom: dockSpace }} keyboardShouldPersistTaps="handled">
        <FormHeader
          title={editing ? 'Takviye' : 'Takviye ekle'}
          subtitle="Katalogdaki takviyeler kaynaklı yorumla gelir; katalogda yoksa adını yaz."
        />

        {!choice ? (
          <>
            <FormBlock title="Ara">
              <View style={styles.field}>
                <TextFieldRow label="Ad" value={query} onChangeText={setQuery} placeholder="ör. kreatin" autoFocus autoCorrect={false} />
              </View>
            </FormBlock>
            <View style={styles.results}>
              <ListGroup>
                {results.map((r) => (
                  <ListRow key={r.id} label={r.name} detail={evidenceLabels[r.evidence]} onPress={() => pick({ kind: 'catalog', item: r })} />
                ))}
                {trimmed.length > 0 && trimmed.length <= nameMax ? (
                  <ListRow
                    label={`"${trimmed}" katalog dışı ekle`}
                    detail="Kaynaklı yorum ve doz kıyası olmaz"
                    onPress={() => pick({ kind: 'custom', name: trimmed })}
                  />
                ) : null}
                {trimmed.length > nameMax ? <ListRow label={`Ad en çok ${nameMax} karakter olabilir`} /> : null}
              </ListGroup>
            </View>
          </>
        ) : (
          <>
            <FormBlock title="Takviye">
              <View style={styles.chosen}>
                {choice.kind === 'catalog' ? (
                  <View style={styles.chosenText}>
                    <Text variant="callout">{choice.item.name}</Text>
                    <Text variant="caption" tone="inkMuted">
                      {evidenceLabels[choice.item.evidence]}
                    </Text>
                  </View>
                ) : (
                  <View style={[styles.chosenText, styles.field]}>
                    <TextFieldRow
                      label="Ad"
                      value={choice.name}
                      onChangeText={(name) => setChoice({ kind: 'custom', name })}
                      maxLength={nameMax}
                    />
                  </View>
                )}
                {!editing ? (
                  <Chip label="Değiştir" selected={false} role="button" onPress={() => setChoice(null)} />
                ) : null}
              </View>
            </FormBlock>

            {item && item.forms.length > 0 ? (
              <FormBlock title="Form" note="isteğe bağlı">
                <ChipSet label="Form">
                  {item.forms.map((f) => (
                    <Chip key={f} label={formLabel(f)} role="checkbox" selected={forms.includes(f)} onPress={() => setForms((prev) => toggle(prev, f))} />
                  ))}
                </ChipSet>
                <Text variant="caption" tone="inkMuted" style={styles.note}>
                  Ürün birden çok form içeriyorsa hepsini seç; her formun miktarını ayrı girersin, kıyas toplamla yapılır.
                </Text>
              </FormBlock>
            ) : null}

            {multiForm ? (
              <FormBlock title="Doz" note={shownUnit ? `${unitLabels[shownUnit]}, form başına` : 'form başına'}>
                {forms.map((f, i) => (
                  <View key={f} style={[styles.field, i > 0 && { borderTopColor: palette.line, borderTopWidth: StyleSheet.hairlineWidth }]}>
                    <TextFieldRow
                      label={formLabel(f)}
                      labelWidth={formLabelWidth}
                      value={formDoseText[f] ?? ''}
                      onChangeText={(t) => setFormDoseText((prev) => ({ ...prev, [f]: t }))}
                      keyboardType="decimal-pad"
                      placeholder={shownUnit ? unitLabels[shownUnit] : ''}
                    />
                  </View>
                ))}
                <View style={[styles.total, { borderTopColor: palette.line }]}>
                  <Text variant="rowLabel">Toplam</Text>
                  <Text variant="rowLabel">{formTotal !== null && shownUnit ? formatDose(formTotal, shownUnit) : '—'}</Text>
                </View>
                {liveDose ? <LiveComparison comparison={liveDose} catalogId={item!.id} weightKg={weightKg} /> : null}
                <Text variant="caption" tone="inkMuted" style={styles.note}>
                  {formDosesValid
                    ? item?.element
                      ? 'Her formun günde aldığın element miktarını gir (tuzun ağırlığını değil). Etikette tablet başına yazıyorsa günde kaç tablet aldığınla çarp.'
                      : 'Her formun günde aldığın miktarını gir. Etikette tablet başına yazıyorsa günde kaç tablet aldığınla çarp.'
                    : 'Seçili her form için sıfırdan büyük bir sayı gir.'}
                </Text>
              </FormBlock>
            ) : takesDose ? (
              <FormBlock title="Doz" note="isteğe bağlı">
                <View style={styles.field}>
                  <TextFieldRow
                    label="Miktar"
                    value={doseText}
                    onChangeText={setDoseText}
                    keyboardType="decimal-pad"
                    placeholder={shownUnit ? unitLabels[shownUnit] : ''}
                  />
                </View>
                {units.length > 1 ? (
                  <View style={styles.below}>
                    <ChipSet label="Birim">
                      {units.map((u) => (
                        <Chip key={u} label={unitLabels[u]} selected={shownUnit === u} onPress={() => setUnit(u)} />
                      ))}
                    </ChipSet>
                  </View>
                ) : null}
                {liveDose ? <LiveComparison comparison={liveDose} catalogId={item!.id} weightKg={weightKg} /> : null}
                <Text variant="caption" tone="inkMuted" style={styles.note}>
                  {!doseValid(doseText)
                    ? 'Sıfırdan büyük bir sayı gir.'
                    : item?.element
                      ? 'Günde aldığın element miktarını gir (tuzun ağırlığını değil); formu ayrıca seç. Etikette tablet başına yazıyorsa tablet sayısıyla çarp.'
                      : 'Günde aldığın toplam miktar. Etikette tablet ya da ölçek başına yazıyorsa günde kaç tane aldığınla çarp.'}
                </Text>
              </FormBlock>
            ) : null}

            {allComponents.length > 0 ? (
              <FormBlock title="Bileşenler" note="isteğe bağlı">
                <ChipSet label="Üründeki bileşenler">
                  {allComponents.map((c) => (
                    <Chip
                      key={c.id}
                      label={splitName(c.name).main}
                      role="checkbox"
                      selected={chosenComponents.includes(c.id)}
                      onPress={() => setChosenComponents((prev) => toggle(prev, c.id))}
                    />
                  ))}
                </ChipSet>
                {componentItems.length > 0 ? <View style={styles.below} /> : null}
                {liveComponents.map(({ item: c, comparison }, i) => (
                  <ComponentField
                    key={c.id}
                    item={c}
                    first={i === 0}
                    value={componentText[c.id] ?? ''}
                    onChange={(t) => setComponentText((prev) => ({ ...prev, [c.id]: t }))}
                    comparison={comparison}
                  />
                ))}
                {overComponent?.comparison ? (
                  <LiveComparison comparison={overComponent.comparison} catalogId={overComponent.item.id} weightKg={weightKg} title={overComponent.item.name} />
                ) : null}
                <Text variant="caption" tone="inkMuted" style={styles.note}>
                  {componentsValid
                    ? componentItems.length === 0
                      ? 'Üründe olanları seç; yalnız onların miktarı sorulur. Her bileşen kendi kaynağıyla kıyaslanır.'
                      : 'Günde aldığın toplamı gir (tablet başına yazıyorsa tablet sayısıyla çarp); her bileşen kendi kaynağıyla kıyaslanır.'
                    : 'Sıfırdan büyük bir sayı gir.'}
                </Text>
              </FormBlock>
            ) : null}

            <FormBlock title="Ne zaman">
              <ChipSet label="Sıklık">
                {supplementFrequencies.map((f) => (
                  <Chip key={f} label={frequencyLabels[f]} selected={frequency === f} onPress={() => setFrequency(f)} />
                ))}
              </ChipSet>
              <Text variant="caption" tone="inkMuted" style={styles.note}>
                Bugün kartında yalnız o gün alınacaklar görünür. Antrenman günü: seans kaydı ya da antrenman gün tipi; maç günü: maç işareti.
              </Text>
            </FormBlock>
          </>
        )}
      </GestureScrollView>
      <FormDock label="Kaydet" onPress={() => void save()} disabled={!valid} loading={busy} error={error} />
    </View>
  );
}

/** Bileşen satırı: kısa ad + açıklama, alan, canlı küçük cetvel (aralık ya da üst sınır yoksa "sınır yok"). */
function ComponentField({
  item,
  first,
  value,
  onChange,
  comparison,
}: {
  item: CatalogItem;
  first: boolean;
  value: string;
  onChange: (t: string) => void;
  comparison: DoseComparison | null;
}) {
  const palette = usePalette();
  const { main, sub } = splitName(item.name);
  const geometry = comparison ? rulerGeometry(comparison, item.id) : null;
  const unit = item.units[0];
  return (
    <View style={[styles.comp, !first && { borderTopColor: palette.line, borderTopWidth: StyleSheet.hairlineWidth }]}>
      <View style={styles.compName} importantForAccessibility="no" accessibilityElementsHidden>
        <Text variant="rowLabel">{main}</Text>
        {sub ? (
          <Text variant="caption" tone="inkMuted">
            {sub}
          </Text>
        ) : null}
      </View>
      <TextInput
        accessibilityLabel={item.name}
        value={value}
        onChangeText={onChange}
        keyboardType="decimal-pad"
        placeholder={unit ? unitLabels[unit] : ''}
        placeholderTextColor={palette.inkMuted}
        selectionColor={palette.ink}
        style={[styles.compInput, { color: palette.ink, fontFamily: type.body.fontFamily, fontSize: type.body.fontSize }]}
      />
      <View style={styles.compRuler}>
        {geometry ? (
          <DoseRuler geometry={geometry} size="mini" />
        ) : comparison?.verdict === 'no_comparison' && comparison.reason === 'upper_not_set' ? (
          <Text variant="caption" tone="inkMuted">
            sınır yok
          </Text>
        ) : null}
      </View>
    </View>
  );
}

/** Canlı kıyas: kısa sonuç, büyük cetvel, kıyas metni (ayrıntıdaki ComparisonCard'ın form içi hali). */
function LiveComparison({
  comparison,
  catalogId,
  weightKg,
  title,
}: {
  comparison: DoseComparison;
  catalogId: string;
  weightKg: number | null;
  title?: string;
}) {
  const palette = usePalette();
  const geometry = rulerGeometry(comparison, catalogId);
  const copy = verdictCopy(comparison, { catalogId, weightKg, omitDose: geometry !== null });
  return (
    <View style={[styles.live, { borderTopColor: palette.line }]} accessibilityLiveRegion="polite">
      {title ? (
        <Text variant="caption" tone="inkMuted">
          {title}
        </Text>
      ) : null}
      <Text variant="callout" style={copy.warn ? { color: palette.statusInk.red } : undefined}>
        {copy.short}
      </Text>
      {geometry ? <DoseRuler geometry={geometry} size="large" /> : null}
      <Text variant="caption" tone="inkSecondary">
        {copy.body}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  comp: { marginHorizontal: -layout.cardPadding, paddingHorizontal: spacing[4], minHeight: size.row, flexDirection: 'row', alignItems: 'center', gap: spacing[3] },
  compName: { flex: 1, paddingVertical: spacing[2], gap: spacing[0.5] },
  compInput: { width: 72, minHeight: size.row, textAlign: 'right', paddingVertical: 0 },
  compRuler: { width: 96, alignItems: 'flex-end' },
  total: {
    marginHorizontal: -layout.cardPadding,
    paddingHorizontal: spacing[4],
    minHeight: size.row,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  live: { marginTop: spacing[3], paddingTop: spacing[3], borderTopWidth: StyleSheet.hairlineWidth, gap: spacing[1] },
  field: { marginHorizontal: -layout.cardPadding },
  chosen: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing[3] },
  chosenText: { flex: 1, gap: spacing[0.5] },
  note: { marginTop: spacing[2.5] },
  below: { marginTop: spacing[3] },
  results: { marginTop: layout.cardGap },
});
