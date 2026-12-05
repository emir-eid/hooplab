// Bugün'de takviye işareti (karar 0062 "Günlük işaret"): yalnız o gün alınacaklar; "Gerektikçe" olanlar kapalı ayrı
// satırda. Tek dokunuş işaretler ya da kaldırır. Sayı, hedef ya da seri gösterilmez; işaret durum, başarı değil.

import { layout, radius, size, spacing } from '@hooplab/theme';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Icon } from '@/components/icon';
import { GroupFooter, GroupLabel } from '@/components/list';
import { Text } from '@/components/text';
import { asNeededLabel, doseSummary, frequencyLabels, supplementCardFooter } from '@/copy/supplements';
import { supplementName, type Supplement } from '@/data/supplement-view';
import { usePalette } from '@/theme/appearance';

interface SupplementCardProps {
  due: readonly Supplement[];
  asNeeded: readonly Supplement[];
  taken: ReadonlySet<string>;
  onToggle: (id: string, taken: boolean) => void;
}

export function SupplementCard({ due, asNeeded, taken, onToggle }: SupplementCardProps) {
  const palette = usePalette();
  // Gerektikçe olanlardan bugün işaretlenen varsa satır açık gelir.
  const [open, setOpen] = useState(() => asNeeded.some((s) => taken.has(s.id)));
  if (due.length === 0 && asNeeded.length === 0) return null;
  return (
    <View>
      <View style={styles.head}>
        <GroupLabel>Takviyeler</GroupLabel>
        <Pressable
          onPress={() => router.push('/me/supplements')}
          accessibilityRole="link"
          hitSlop={spacing[2]}
          style={({ pressed }) => [styles.link, pressed && styles.pressed]}>
          <Text variant="footnote" tone="inkMuted">
            Liste
          </Text>
        </Pressable>
      </View>
      <View style={[styles.list, { backgroundColor: palette.card, boxShadow: palette.shadow.card }]}>
        <View style={styles.clip}>
          {due.map((s, i) => (
            <IntakeRow key={s.id} supplement={s} taken={taken.has(s.id)} first={i === 0} onToggle={onToggle} />
          ))}
          {asNeeded.length > 0 ? (
            <Pressable
              onPress={() => setOpen((o) => !o)}
              accessibilityRole="button"
              accessibilityState={{ expanded: open }}
              style={({ pressed }) => [
                styles.row,
                due.length > 0 && { borderTopColor: palette.line, borderTopWidth: StyleSheet.hairlineWidth },
                pressed && { backgroundColor: palette.cardMuted },
              ]}>
              <Text variant="rowLabel" tone="inkSecondary">
                {asNeededLabel(asNeeded.length)}
              </Text>
              <Icon name={open ? 'chevronDown' : 'chevron'} color={palette.inkMuted} size={16} strokeWidth={2.2} />
            </Pressable>
          ) : null}
          {open ? asNeeded.map((s) => <IntakeRow key={s.id} supplement={s} taken={taken.has(s.id)} first={false} onToggle={onToggle} />) : null}
        </View>
      </View>
      <GroupFooter>{supplementCardFooter}</GroupFooter>
    </View>
  );
}

function IntakeRow({
  supplement,
  taken,
  first,
  onToggle,
}: {
  supplement: Supplement;
  taken: boolean;
  first: boolean;
  onToggle: (id: string, taken: boolean) => void;
}) {
  const palette = usePalette();
  const name = supplementName(supplement);
  const detail = [
    supplement.dose !== null || supplement.components ? doseSummary(supplement) : null,
    supplement.frequency !== 'daily' && supplement.frequency !== 'as_needed' ? frequencyLabels[supplement.frequency] : null,
  ]
    .filter(Boolean)
    .join(' · ');
  return (
    <Pressable
      onPress={() => onToggle(supplement.id, !taken)}
      accessibilityRole="checkbox"
      aria-checked={taken}
      accessibilityLabel={detail ? `${name}, ${detail}` : name}
      style={({ pressed }) => [
        styles.row,
        !first && { borderTopColor: palette.line, borderTopWidth: StyleSheet.hairlineWidth },
        pressed && { backgroundColor: palette.cardMuted },
      ]}>
      <View style={styles.text}>
        <Text variant="rowLabel">{name}</Text>
        {detail ? (
          <Text variant="caption" tone="inkMuted">
            {detail}
          </Text>
        ) : null}
      </View>
      <View
        style={[
          styles.mark,
          taken ? { backgroundColor: palette.strong, borderColor: palette.strong } : { borderColor: palette.dot },
        ]}>
        {taken ? <Icon name="check" color={palette.onStrong} size={16} strokeWidth={2.6} /> : null}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  link: { marginRight: layout.cardInset + spacing[4], marginBottom: spacing[2] },
  list: { marginHorizontal: layout.cardInset, borderRadius: radius.xl, borderCurve: 'continuous' },
  clip: { borderRadius: radius.xl, borderCurve: 'continuous', overflow: 'hidden' },
  row: {
    minHeight: size.row,
    paddingHorizontal: spacing[4],
    paddingVertical: spacing[2],
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: spacing[3],
  },
  text: { flex: 1, gap: spacing[0.5] },
  mark: {
    width: 26,
    height: 26,
    borderRadius: radius.full,
    borderWidth: 1.5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: { opacity: 0.6 },
});
