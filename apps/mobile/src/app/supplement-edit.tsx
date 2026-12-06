// Takviye ekle / düzenle (karar 0062): katalogdan seçim ya da serbest ad; form, doz (etiketteki gibi; minerallerde
// element miktarı), birleşik üründe isteğe bağlı bileşen dozları, sıklık. Kıyas ayrıntı sayfasında gösterilir.

import {
  catalogItem,
  searchCatalog,
  supplementFrequencies,
  supplementUnits,
  type CatalogItem,
  type ComponentDose,
  type SupplementFrequency,
  type SupplementUnit,
} from '@hooplab/engine';
import { layout, spacing } from '@hooplab/theme';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Chip, ChipSet } from '@/components/chip';
import { FormBlock, FormDock, FormHeader, useDockSpace } from '@/components/form';
import { GestureScrollView } from '@/components/gesture-scroll';
import { ListGroup, ListRow } from '@/components/list';
import { Text } from '@/components/text';
import { TextFieldRow } from '@/components/text-field';
import { evidenceLabels, formLabel, frequencyLabels, unitLabels } from '@/copy/supplements';
import { fetchSupplement, saveSupplement } from '@/data/supplements';
import { usePalette } from '@/theme/appearance';
import { formatDecimalInput, parseDecimal } from '@/utils/decimal';

/** Veritabanı CHECK'iyle aynı (supplements.custom_name, dose); veri girişi sınırı, bilimsel eşik değil. */
const nameMax = 60;
const doseMax = 100000;
/** Bileşen adları (ör. "Nitrat (pancar suyu)") tek satıra sığsın; görsel seçim. */
const componentLabelWidth = 168;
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
  const [form, setForm] = useState<string | null>(null);
  const [doseText, setDoseText] = useState('');
  const [unit, setUnit] = useState<SupplementUnit | null>(null);
  const [componentText, setComponentText] = useState<Record<string, string>>({});
  const [frequency, setFrequency] = useState<SupplementFrequency>('daily');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!editing) return;
    let cancelled = false;
    void fetchSupplement(editing).then((r) => {
      if (cancelled || !r.ok || !r.value) return;
      const s = r.value;
      const item = s.catalogId ? catalogItem(s.catalogId) : null;
      setChoice(item ? { kind: 'catalog', item } : { kind: 'custom', name: s.customName ?? '' });
      setForm(s.form);
      setDoseText(s.dose !== null ? formatDecimalInput(s.dose, 2) : '');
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
    setForm(null);
    setDoseText('');
    setUnit(null);
    setComponentText({});
  }

  const componentItems = (item?.components ?? []).map((id) => catalogItem(id)).filter((c): c is CatalogItem => c !== null);
  const componentsValid = componentItems.every((c) => doseValid(componentText[c.id] ?? ''));
  const nameOk = choice?.kind === 'custom' ? choice.name.trim().length > 0 && choice.name.trim().length <= nameMax : true;
  const valid = choice !== null && nameOk && doseValid(doseText) && componentsValid;

  async function save() {
    if (!valid || !choice || busy) return;
    setBusy(true);
    setError(null);
    const dose = takesDose ? parseDecimal(doseText) : null;
    const components: ComponentDose[] = componentItems.flatMap((c) => {
      const d = parseDecimal(componentText[c.id] ?? '');
      const u = c.units[0];
      return d !== null && u ? [{ item: c.id, dose: d, unit: u }] : [];
    });
    const r = await saveSupplement({
      ...(editing ? { id: editing } : {}),
      catalogId: item ? item.id : null,
      customName: choice.kind === 'custom' ? choice.name.trim() : null,
      form,
      dose,
      unit: dose !== null ? shownUnit : null,
      components: components.length > 0 ? components : null,
      frequency,
    });
    if (r.ok) router.back();
    else {
      setError(r.message);
      setBusy(false);
    }
  }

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
                    <Chip key={f} label={formLabel(f)} selected={form === f} onPress={() => setForm(form === f ? null : f)} />
                  ))}
                </ChipSet>
              </FormBlock>
            ) : null}

            {takesDose ? (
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
                <Text variant="caption" tone="inkMuted" style={styles.note}>
                  {!doseValid(doseText)
                    ? 'Sıfırdan büyük bir sayı gir.'
                    : item?.element
                      ? 'Etiketteki element miktarını gir (tuzun ağırlığını değil); formu ayrıca seç.'
                      : 'Bir kerede aldığın, etikette yazan miktar.'}
                </Text>
              </FormBlock>
            ) : null}

            {componentItems.length > 0 ? (
              <FormBlock title="Bileşenler" note="isteğe bağlı">
                {componentItems.map((c) => (
                  <View key={c.id} style={styles.field}>
                    <TextFieldRow
                      label={c.name}
                      labelWidth={componentLabelWidth}
                      value={componentText[c.id] ?? ''}
                      onChangeText={(t) => setComponentText((prev) => ({ ...prev, [c.id]: t }))}
                      keyboardType="decimal-pad"
                      placeholder={c.units[0] ? unitLabels[c.units[0]] : ''}
                    />
                  </View>
                ))}
                <Text variant="caption" tone="inkMuted" style={styles.note}>
                  {componentsValid
                    ? 'Etikette yazıyorsa gir; her bileşen kendi kaynağıyla kıyaslanır.'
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

const styles = StyleSheet.create({
  root: { flex: 1 },
  field: { marginHorizontal: -layout.cardPadding },
  chosen: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing[3] },
  chosenText: { flex: 1, gap: spacing[0.5] },
  note: { marginTop: spacing[2.5] },
  below: { marginTop: spacing[3] },
  results: { marginTop: layout.cardGap },
});
