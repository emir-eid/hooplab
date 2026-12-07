// Doz cetveli (karar 0062 eki, Takviyelerim tasarımı 2026-12-06; maket design/maketler/takviyelerim.html): kaynağın
// aralığı yeşil şerit, resmi üst sınır kırmızı çentik, girilen doz işaretçi. Küçük boy liste ve bileşen satırında,
// büyük boy ayrıntıda (uçlar ve doz etiketli). Geometri data/dose-ruler.ts'te; burada yalnız çizim. Ekran okuyucu
// cetveli değil, yanındaki kıyas metnini okur.

import { radius, spacing } from '@hooplab/theme';
import { StyleSheet, View, type DimensionValue } from 'react-native';

import { Text } from '@/components/text';
import { formatDose } from '@/copy/supplements';
import type { RulerGeometry } from '@/data/dose-ruler';
import { usePalette } from '@/theme/appearance';

const pct = (at: number): DimensionValue => `${(at * 100).toFixed(2)}%`;
/** Etiket kutusu; kenara yakın etiket içeri hizalanır ki ekrandan taşmasın (görsel seçim). */
const LABEL_W = 170;

function labelBox(at: number) {
  if (at < 0.18) return { left: pct(at), width: LABEL_W, marginLeft: -6, alignItems: 'flex-start' as const };
  if (at > 0.82) return { left: pct(at), width: LABEL_W, marginLeft: -LABEL_W + 6, alignItems: 'flex-end' as const };
  return { left: pct(at), width: LABEL_W, marginLeft: -LABEL_W / 2, alignItems: 'center' as const };
}

export function DoseRuler({ geometry, size }: { geometry: RulerGeometry; size: 'mini' | 'large' }) {
  const palette = usePalette();
  const s = size === 'mini' ? mini : large;
  const { band, upper, pin, unit } = geometry;
  return (
    <View style={s.root} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
      <View style={[s.track, { backgroundColor: palette.line }]} />
      {band ? (
        <View
          style={[
            s.band,
            { left: pct(band.from), width: pct(Math.max(band.to - band.from, 0.02)), backgroundColor: `${palette.statusInk.green}40` },
          ]}
        />
      ) : null}
      {upper ? <View style={[s.upper, { left: pct(upper.at), backgroundColor: palette.statusInk.red }]} /> : null}
      <View style={[s.pin, { left: pct(pin.at), backgroundColor: palette.strong, borderColor: palette.card }]} />
      {size === 'large' ? (
        <>
          {band ? (
            <>
              <View style={[styles.label, styles.top, labelBox(band.from)]}>
                <Text variant="caption" tone="inkMuted">
                  {formatDose(band.min, unit)}
                </Text>
              </View>
              {band.to - band.from > 0.16 ? (
                <View style={[styles.label, styles.top, labelBox(band.to)]}>
                  <Text variant="caption" tone="inkMuted">
                    {formatDose(band.maxValue, unit)}
                  </Text>
                </View>
              ) : null}
            </>
          ) : null}
          {upper ? (
            <View style={[styles.label, styles.top, labelBox(upper.at)]}>
              <Text variant="caption" numberOfLines={1} style={{ color: palette.statusInk.red }}>
                {`üst sınır ${formatDose(upper.value, unit)}`}
              </Text>
            </View>
          ) : null}
          <View style={[styles.label, styles.bottom, labelBox(pin.at)]}>
            <Text variant="footnote" numberOfLines={1}>{`Senin dozun ${formatDose(pin.value, unit)}`}</Text>
          </View>
        </>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  label: { position: 'absolute' },
  top: { top: 0 },
  bottom: { top: 50 },
});

const mini = StyleSheet.create({
  root: { width: 96, height: 14 },
  track: { position: 'absolute', left: 0, right: 0, top: 6, height: 2, borderRadius: 1 },
  band: { position: 'absolute', top: 3, height: 8, borderRadius: 4 },
  upper: { position: 'absolute', top: 0, width: 2, height: 14, marginLeft: -1, borderRadius: 1 },
  pin: { position: 'absolute', top: 1, width: 12, height: 12, marginLeft: -6, borderRadius: 6, borderWidth: 2 },
});

const large = StyleSheet.create({
  root: { height: 70, marginTop: spacing[3] },
  track: { position: 'absolute', left: 0, right: 0, top: 30, height: 3, borderRadius: 2 },
  band: { position: 'absolute', top: 23, height: 17, borderRadius: radius.full },
  upper: { position: 'absolute', top: 18, width: 3, height: 27, marginLeft: -1.5, borderRadius: 2 },
  pin: { position: 'absolute', top: 21, width: 21, height: 21, marginLeft: -10.5, borderRadius: 11, borderWidth: 3 },
});
