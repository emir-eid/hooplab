// Takviyelerim liste satırı (Takviyelerim tasarımı 2026-12-06; maket design/maketler/takviyelerim.html): ad, kısa doz
// ve kıyas satırı; sağda küçük doz cetveli ve kanıt noktası. Üst sınır aşımı (kalemde ya da bir bileşende) kırmızı
// işaretle. Ekran okuyucu satırı tek öğe olarak okur: ad, doz, kıyas, kanıt.

import { catalogItem, compareComponents, compareDose } from '@hooplab/engine';
import { size, spacing } from '@hooplab/theme';
import { Pressable, StyleSheet, View } from 'react-native';

import { DoseRuler } from '@/components/dose-ruler';
import { EvidenceDot } from '@/components/evidence-dot';
import { Icon } from '@/components/icon';
import { Text } from '@/components/text';
import { evidenceShort, formatDose, formLabel, listVerdict, tabletCount } from '@/copy/supplements';
import { rulerGeometry } from '@/data/dose-ruler';
import { supplementName, type Supplement } from '@/data/supplement-view';
import { usePalette } from '@/theme/appearance';

function shortDose(s: Supplement): string {
  // Listede kısa: adet varsa "2 tablet", yoksa çok formda form sayısı.
  if (s.dose !== null && s.unit) {
    const extra = s.servingsPerDay ? tabletCount(s.servingsPerDay) : s.formDoses ? `${s.formDoses.length} form` : null;
    return extra ? `${formatDose(s.dose, s.unit)} · ${extra}` : formatDose(s.dose, s.unit);
  }
  const n = s.components?.length ?? 0;
  return n > 0 ? `${n} bileşen` : 'Doz yok';
}

export function SupplementRow({ supplement, weightKg, onPress }: { supplement: Supplement; weightKg: number | null; onPress: () => void }) {
  const palette = usePalette();
  const item = supplement.catalogId ? catalogItem(supplement.catalogId) : null;
  const comparison = compareDose({ catalogId: supplement.catalogId, dose: supplement.dose, unit: supplement.unit }, weightKg);
  const geometry = rulerGeometry(comparison, supplement.catalogId);
  const overComponent = compareComponents(supplement.components, weightKg).find((c) => c.comparison.verdict === 'above_upper');
  const warn = comparison.verdict === 'above_upper' || overComponent !== undefined;
  const verdict = item ? listVerdict(supplement, weightKg) : null;
  const detail = [
    shortDose(supplement),
    supplement.form ? formLabel(supplement.form) : null,
    overComponent ? `${catalogItem(overComponent.item)?.name ?? overComponent.item} üst sınırı aşıyor` : null,
    !overComponent && verdict && verdict !== 'Kıyas yok' && !geometry ? verdict.toLocaleLowerCase('tr-TR') : null,
  ]
    .filter(Boolean)
    .join(' · ');
  const name = supplementName(supplement);
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={[name, detail, verdict, item ? evidenceShort[item.evidence] : 'Katalog dışı'].filter(Boolean).join(', ')}
      style={({ pressed }) => [styles.row, pressed && { backgroundColor: palette.cardMuted }]}>
      <View style={styles.text}>
        <Text variant="rowLabel">{name}</Text>
        <Text variant="caption" tone="inkMuted">
          {detail}
        </Text>
      </View>
      <View style={styles.right}>
        {warn ? (
          <View style={styles.flag}>
            <Text variant="caption" style={{ color: palette.statusInk.red }}>
              Üst sınırın üstünde
            </Text>
          </View>
        ) : geometry ? (
          <DoseRuler geometry={geometry} size="mini" />
        ) : null}
        {item ? <EvidenceDot evidence={item.evidence} /> : <Text variant="caption" tone="inkMuted">Katalog dışı</Text>}
      </View>
      <Icon name="chevron" color={palette.inkMuted} size={16} strokeWidth={2.2} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    minHeight: size.row,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[3],
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[3],
  },
  text: { flex: 1, gap: spacing[0.5] },
  right: { alignItems: 'flex-end', gap: spacing[1.5] },
  flag: { minHeight: 14, justifyContent: 'center' },
});
