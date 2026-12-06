// Kanıt sınıfı noktası ve kısa etiketi (Takviyelerim tasarımı 2026-12-06). Renk yalnız sınıfı ayırt eder; etiket
// her zaman yazılır (renk tek başına bilgi taşımaz).

import type { EvidenceClass } from '@hooplab/engine';
import { spacing } from '@hooplab/theme';
import { StyleSheet, View } from 'react-native';

import { Text } from '@/components/text';
import { evidenceLabels, evidenceShort, evidenceTone } from '@/copy/supplements';
import { usePalette } from '@/theme/appearance';

export function useEvidenceColor(evidence: EvidenceClass): string {
  const palette = usePalette();
  const tone = evidenceTone[evidence];
  if (tone === 'blue') return palette.noticeInk;
  if (tone === 'muted') return palette.inkMuted;
  return palette.statusInk[tone];
}

export function EvidenceDot({ evidence, long }: { evidence: EvidenceClass; long?: boolean }) {
  const color = useEvidenceColor(evidence);
  return (
    <View style={styles.row}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text variant="caption" tone="inkSecondary">
        {long ? evidenceLabels[evidence] : evidenceShort[evidence]}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing[1.5] },
  dot: { width: 8, height: 8, borderRadius: 4 },
});
