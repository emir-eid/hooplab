// Takviye ayrıntısı (karar 0062; tasarım 2026-12-06, maket design/maketler/takviyelerim.html): kanıt sınıfı ve sıklık
// etiketi, motorun doz kıyası büyük doz cetveliyle (birleşik üründe girilen bileşenler ayrı), profile göre süzülmüş
// kaynaklı bulgular sekmeli (Özet her gruptan ilk bulgu; Yararı / Sınırları / Güvenlik). Antioksidan kalemlerinde
// uyum notu (kural takviye-antioksidan-adaptasyon). Katalog dışı takviyede yalnız "kaynak yok". Doz önerilmez.

import { catalogItem, compareComponents, compareDose, findingsFor, type DoseComparison } from '@hooplab/engine';
import { layout, radius, spacing } from '@hooplab/theme';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import type { Finding } from '@hooplab/engine';
import { Pressable, StyleSheet, View } from 'react-native';

import { Card } from '@/components/card';
import { ListGroup, ListRow } from '@/components/list';
import { PageHeader } from '@/components/page-header';
import { Screen } from '@/components/screen';
import { SourceLine } from '@/components/source-line';
import { Text } from '@/components/text';
import { DoseRuler } from '@/components/dose-ruler';
import { EvidenceDot } from '@/components/evidence-dot';
import {
  antioxidantNote,
  doseSummary,
  evidenceNotes,
  findingGroups,
  findingTabLabels,
  findingTabOf,
  formLabel,
  frequencyLabels,
  summaryHeads,
  toneLabels,
  verdictCopy,
  type FindingTab,
} from '@/copy/supplements';
import { rulerGeometry } from '@/data/dose-ruler';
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
            <View style={styles.tags}>
              <View style={[styles.tag, { backgroundColor: palette.card, boxShadow: palette.shadow.card }]}>
                <EvidenceDot evidence={item.evidence} long />
              </View>
              <Text variant="footnoteRegular" tone="inkSecondary" style={styles.tagNote}>
                {evidenceNotes[item.evidence]}
              </Text>
            </View>
          ) : null}

          {comparison && (item?.units.length !== 0 || comparison.verdict !== 'no_comparison') ? (
            <ComparisonCard title="Doz kıyası" comparison={comparison} context={{ catalogId: supplement.catalogId, weightKg }} />
          ) : null}
          {components.map((c) => (
            <ComparisonCard key={c.item} title={`Bileşen: ${catalogItem(c.item)?.name ?? c.item}`} comparison={c.comparison} context={{ catalogId: c.item, weightKg }} />
          ))}

          {item ? <Findings findings={findingsFor(item, sport)} /> : null}

          {item && (antioxidantNote.items as readonly string[]).includes(item.id) ? (
            <Card>
              <Text variant="callout">{antioxidantNote.title}</Text>
              <Text variant="footnoteRegular" tone="inkSecondary">
                {antioxidantNote.body}
              </Text>
              <SourceLine ids={antioxidantNote.sources} style={styles.sources} />
            </Card>
          ) : null}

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
  const geometry = rulerGeometry(comparison, context.catalogId);
  const copy = verdictCopy(comparison, { ...context, omitDose: geometry !== null });
  return (
    <Card>
      <Text variant="footnote" tone="inkMuted">
        {title}
      </Text>
      <View style={styles.verdictRow}>
        <Text variant="headline" style={copy.warn ? { color: palette.statusInk.red } : undefined}>
          {copy.short}
        </Text>
      </View>
      {geometry ? <DoseRuler geometry={geometry} size="large" /> : null}
      <Text variant="footnoteRegular" tone="inkSecondary">
        {copy.body}
      </Text>
      <SourceLine ids={comparison.sources} style={styles.sources} />
    </Card>
  );
}

const tabs: FindingTab[] = ['summary', 'benefit', 'limits', 'safety'];

/** Bulgular: Özet her gruptan katalog sırasıyla ilk bulguyu gösterir; "Bütün bulgular" hepsini açar. Satır, kart değil. */
function Findings({ findings }: { findings: readonly Finding[] }) {
  const palette = usePalette();
  const [tab, setTab] = useState<FindingTab>('summary');
  const [all, setAll] = useState(false);
  if (findings.length === 0) return null;
  const groups = findingGroups(findings);
  const shown = tab === 'summary' && all ? [...findings] : groups[tab];
  const toneColor = (f: Finding) =>
    f.tone === 'positive' ? palette.statusInk.green : f.tone === 'safety' ? palette.statusInk.red : f.tone === 'info' ? palette.noticeInk : palette.statusInk.yellow;
  return (
    <View style={styles.findings}>
      <View style={[styles.seg, { backgroundColor: palette.cardMuted }]} accessibilityRole="tablist">
        {tabs.map((t) => {
          const on = t === tab;
          const count = t === 'summary' ? null : groups[t].length;
          if (count === 0) return null;
          return (
            <Pressable
              key={t}
              onPress={() => {
                setTab(t);
                setAll(false);
              }}
              accessibilityRole="tab"
              aria-selected={on}
              style={[styles.segItem, on && { backgroundColor: palette.card, boxShadow: palette.shadow.card }]}>
              <Text variant="footnoteMedium" tone={on ? undefined : 'inkSecondary'}>
                {findingTabLabels[t]}
                {count !== null ? <Text variant="footnoteRegular" tone="inkMuted">{` ${count}`}</Text> : null}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <View style={[styles.findCard, { backgroundColor: palette.card, boxShadow: palette.shadow.card }]}>
        {shown.map((f, i) => (
          <View key={i} style={[styles.find, i > 0 && { borderTopColor: palette.line, borderTopWidth: StyleSheet.hairlineWidth }]}>
            <View style={[styles.findBar, { backgroundColor: toneColor(f) }]} />
            <View style={styles.findText}>
              <Text variant="caption" style={{ color: toneColor(f) }}>
                {tab === 'summary' && !all ? summaryHeads[findingTabOf(f)] : toneLabels[f.tone]}
              </Text>
              <Text variant="footnoteRegular">{f.text}</Text>
              <SourceLine ids={f.sources} style={styles.findSources} />
            </View>
          </View>
        ))}
        {tab === 'summary' && findings.length > shown.length ? (
          <Pressable
            onPress={() => setAll(true)}
            accessibilityRole="button"
            style={({ pressed }) => [styles.more, { borderTopColor: palette.line }, pressed && styles.pressed]}>
            <Text variant="footnoteMedium" tone="inkSecondary">{`Bütün bulgular (${findings.length})`}</Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tags: { marginHorizontal: layout.screenInset, marginTop: spacing[3], gap: spacing[2] },
  tag: { alignSelf: 'flex-start', paddingHorizontal: spacing[3], paddingVertical: spacing[1.5], borderRadius: radius.full },
  tagNote: {},
  findings: { marginTop: layout.cardGap, marginHorizontal: layout.cardInset, gap: spacing[3] },
  seg: { flexDirection: 'row', padding: 4, borderRadius: radius.lg, gap: 2 },
  segItem: { flex: 1, minHeight: 36, alignItems: 'center', justifyContent: 'center', borderRadius: radius.md },
  findCard: { borderRadius: radius.xl, borderCurve: 'continuous', overflow: 'hidden' },
  find: { flexDirection: 'row', gap: spacing[3], paddingVertical: spacing[3.5], paddingHorizontal: spacing[4] },
  findBar: { width: 3, borderRadius: 2, alignSelf: 'stretch' },
  findText: { flex: 1, gap: spacing[1] },
  findSources: { marginTop: spacing[0.5] },
  more: { paddingVertical: spacing[3.5], paddingHorizontal: spacing[4], borderTopWidth: StyleSheet.hairlineWidth },
  intro: { marginHorizontal: layout.screenInset, marginTop: spacing[1] },
  error: { marginTop: spacing[3], marginHorizontal: layout.screenInset },
  sources: { marginTop: spacing[2] },
  actions: { marginTop: layout.cardGap },
  verdictRow: { flexDirection: 'row', alignItems: 'center', gap: spacing[2] },
  delete: { marginTop: spacing[4], marginHorizontal: layout.screenInset, alignItems: 'center', paddingVertical: spacing[3] },
  pressed: { opacity: 0.6 },
});
