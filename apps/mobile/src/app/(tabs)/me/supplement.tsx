// Takviye ayrıntısı (karar 0062): kanıt sınıfı, motorun doz kıyası (birleşik üründe girilen bileşenler ayrı),
// profile göre süzülmüş kaynaklı bulgular. Katalog dışı takviyede yalnız "kaynak yok". Doz önerilmez.

import { catalogItem, compareComponents, compareDose, findingsFor, type DoseComparison } from '@hooplab/engine';
import { layout, spacing } from '@hooplab/theme';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Card } from '@/components/card';
import { ListGroup, ListRow } from '@/components/list';
import { PageHeader } from '@/components/page-header';
import { Screen } from '@/components/screen';
import { SourceLine } from '@/components/source-line';
import { Text } from '@/components/text';
import { doseSummary, evidenceLabels, evidenceNotes, formLabel, frequencyLabels, toneLabels, verdictCopy } from '@/copy/supplements';
import { fetchNutrition } from '@/data/nutrition';
import { useSport } from '@/data/profile';
import { supplementName, type Supplement } from '@/data/supplement-view';
import { archiveSupplement, fetchSupplement } from '@/data/supplements';
import { usePalette } from '@/theme/appearance';
import { toLocalDate } from '@/utils/local-date';

export default function SupplementScreen() {
  const palette = usePalette();
  const sport = useSport();
  const params = useLocalSearchParams<{ id?: string }>();
  const id = typeof params.id === 'string' ? params.id : '';
  const [supplement, setSupplement] = useState<Supplement | null | undefined>(undefined);
  const [weightKg, setWeightKg] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      void fetchSupplement(id).then((r) => {
        if (cancelled) return;
        if (r.ok) setSupplement(r.value);
        else setError(r.message);
      });
      void fetchNutrition(toLocalDate(new Date())).then((r) => {
        if (!cancelled) setWeightKg(r.ok ? (r.value.weight?.kg ?? null) : null);
      });
      return () => {
        cancelled = true;
      };
    }, [id]),
  );

  async function remove() {
    if (busy) return;
    setBusy(true);
    const r = await archiveSupplement(id);
    if (r.ok) router.back();
    else {
      setError(r.message);
      setBusy(false);
    }
  }

  const item = supplement?.catalogId ? catalogItem(supplement.catalogId) : null;
  const comparison = supplement ? compareDose({ catalogId: supplement.catalogId, dose: supplement.dose, unit: supplement.unit }, weightKg) : null;
  const components = supplement ? compareComponents(supplement.components, weightKg) : [];

  return (
    <Screen>
      <PageHeader title={supplement ? supplementName(supplement) : 'Takviye'} backLabel="Takviyelerim" />
      {error ? (
        <Text variant="footnoteMedium" style={[styles.error, { color: palette.statusInk.red }]} accessibilityRole="alert">
          {error}
        </Text>
      ) : null}
      {supplement === null ? (
        <Text variant="subhead" tone="inkSecondary" style={styles.intro}>
          Bu takviye listende yok.
        </Text>
      ) : null}
      {supplement ? (
        <>
          <Text variant="subhead" tone="inkSecondary" style={styles.intro}>
            {[
              doseSummary(supplement),
              supplement.form ? formLabel(supplement.form) : null,
              frequencyLabels[supplement.frequency],
            ]
              .filter(Boolean)
              .join(' · ')}
          </Text>

          {item ? (
            <Card>
              <Text variant="footnote" tone="inkMuted">
                Kanıt
              </Text>
              <Text variant="headline">{evidenceLabels[item.evidence]}</Text>
              <Text variant="footnoteRegular" tone="inkSecondary">
                {evidenceNotes[item.evidence]}
              </Text>
            </Card>
          ) : null}

          {comparison && (item?.units.length !== 0 || comparison.verdict !== 'no_comparison') ? (
            <ComparisonCard title="Doz kıyası" comparison={comparison} context={{ catalogId: supplement.catalogId, weightKg }} />
          ) : null}
          {components.map((c) => (
            <ComparisonCard key={c.item} title={`Bileşen: ${catalogItem(c.item)?.name ?? c.item}`} comparison={c.comparison} context={{ catalogId: c.item, weightKg }} />
          ))}

          {item
            ? findingsFor(item, sport).map((f, i) => (
                <Card key={i}>
                  <Text variant="footnote" style={{ color: f.tone === 'safety' ? palette.statusInk.yellow : palette.inkMuted }}>
                    {toneLabels[f.tone]}
                  </Text>
                  <Text variant="footnoteRegular">{f.text}</Text>
                  <SourceLine ids={f.sources} style={styles.sources} />
                </Card>
              ))
            : null}

          <View style={styles.actions}>
            <ListGroup>
              <ListRow label="Düzenle" onPress={() => router.push({ pathname: '/supplement-edit', params: { id } })} />
            </ListGroup>
          </View>
          <Pressable
            onPress={() => void remove()}
            accessibilityRole="button"
            accessibilityHint="Geçmiş işaretler silinmez"
            disabled={busy}
            style={({ pressed }) => [styles.delete, pressed && styles.pressed]}>
            <Text variant="callout" style={{ color: palette.destructive }}>
              Listeden çıkar
            </Text>
          </Pressable>
        </>
      ) : null}
    </Screen>
  );
}

function ComparisonCard({
  title,
  comparison,
  context,
}: {
  title: string;
  comparison: DoseComparison;
  context: { catalogId: string | null; weightKg: number | null };
}) {
  const palette = usePalette();
  const copy = verdictCopy(comparison, context);
  return (
    <Card>
      <Text variant="footnote" tone="inkMuted">
        {title}
      </Text>
      <View style={styles.verdictRow}>
        <Text variant="headline" style={copy.warn ? { color: palette.statusInk.yellow } : undefined}>
          {copy.short}
        </Text>
      </View>
      <Text variant="footnoteRegular" tone="inkSecondary">
        {copy.body}
      </Text>
      <SourceLine ids={comparison.sources} style={styles.sources} />
    </Card>
  );
}

const styles = StyleSheet.create({
  intro: { marginHorizontal: layout.screenInset, marginTop: spacing[1] },
  error: { marginTop: spacing[3], marginHorizontal: layout.screenInset },
  sources: { marginTop: spacing[2] },
  actions: { marginTop: layout.cardGap },
  verdictRow: { flexDirection: 'row', alignItems: 'center', gap: spacing[2] },
  delete: { marginTop: spacing[4], marginHorizontal: layout.screenInset, alignItems: 'center', paddingVertical: spacing[3] },
  pressed: { opacity: 0.6 },
});
