// Ben → Takviyelerim (karar 0062): kullanıcının takviye listesi, her birinin doz kıyası özeti ve her zaman
// görünen doping uyarısı. Satıra dokununca ayrıntı (kanıt, bulgular, kıyas), "Takviye ekle" ile form açılır.
// mg/kg aralıklar beslenme hedefindeki kiloyla (sabah kilosu) çevrilir.

import { layout, spacing } from '@hooplab/theme';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { StyleSheet } from 'react-native';

import { Card } from '@/components/card';
import { ListGroup, ListRow } from '@/components/list';
import { PageHeader } from '@/components/page-header';
import { Screen } from '@/components/screen';
import { SourceLine } from '@/components/source-line';
import { SupplementReviewCard } from '@/components/supplement-review-card';
import { Text } from '@/components/text';
import { doseSummary, frequencyLabels, listVerdict, pageDopingWarning, supplementsIntro } from '@/copy/supplements';
import { fetchNutrition } from '@/data/nutrition';
import { supplementName, type Supplement } from '@/data/supplement-view';
import { fetchSupplements } from '@/data/supplements';
import { useDemoScenario } from '@/demo/demo-mode';
import { usePalette } from '@/theme/appearance';
import { toLocalDate } from '@/utils/local-date';

export default function SupplementsRoute() {
  const demo = useDemoScenario();
  return <SupplementsScreen key={demo ?? 'real'} />;
}

function SupplementsScreen() {
  const palette = usePalette();
  const [list, setList] = useState<Supplement[] | null>(null);
  const [weightKg, setWeightKg] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [today] = useState(() => toLocalDate(new Date()));

  useFocusEffect(
    useCallback(() => {
      let cancelled = false;
      void fetchSupplements().then((r) => {
        if (cancelled) return;
        if (r.ok) {
          setList(r.value);
          setError(null);
        } else setError(r.message);
      });
      void fetchNutrition(today).then((r) => {
        if (!cancelled) setWeightKg(r.ok ? (r.value.weight?.kg ?? null) : null);
      });
      return () => {
        cancelled = true;
      };
    }, [today]),
  );

  return (
    <Screen>
      <PageHeader title="Takviyelerim" backLabel="Ben" />
      <Text variant="subhead" tone="inkSecondary" style={styles.intro}>
        {supplementsIntro}
      </Text>
      {error ? (
        <Text variant="footnoteMedium" style={[styles.error, { color: palette.statusInk.red }]} accessibilityRole="alert">
          {error}
        </Text>
      ) : null}
      {list ? (
        <ListGroup label="Listem">
          {list.length === 0 ? <ListRow label="Listende takviye yok" /> : null}
          {list.map((s) => {
            return (
              <ListRow
                key={s.id}
                label={supplementName(s)}
                detail={`${doseSummary(s)} · ${frequencyLabels[s.frequency]}`}
                value={listVerdict(s, weightKg)}
                onPress={() => router.push({ pathname: '/me/supplement', params: { id: s.id } })}
              />
            );
          })}
          <ListRow label="Takviye ekle" onPress={() => router.push('/supplement-edit')} />
        </ListGroup>
      ) : null}
      {list && list.length > 0 ? <SupplementReviewCard list={list} weightKg={weightKg} today={today} /> : null}
      <Card>
        <Text variant="callout">{pageDopingWarning.title}</Text>
        <Text variant="footnoteRegular" tone="inkSecondary">
          {pageDopingWarning.body}
        </Text>
        <SourceLine ids={pageDopingWarning.sources} style={styles.sources} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  intro: { marginHorizontal: layout.screenInset, marginTop: spacing[1] },
  error: { marginTop: spacing[3], marginHorizontal: layout.screenInset },
  sources: { marginTop: spacing[2] },
});
