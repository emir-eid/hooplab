// Kaynak satırı: kural ve bulgulardaki kaynak kimliklerinin kısa künyesi ("Kaynak: Antonio ve ark., 2021").

import type { StyleProp, TextStyle } from 'react-native';

import { Text } from '@/components/text';
import { sources, type SourceId } from '@/copy/sources';

export function sourceCites(ids: readonly string[]): string {
  return ids.map((id) => (id in sources ? sources[id as SourceId].cite : id)).join(' · ');
}

export function SourceLine({ ids, style }: { ids: readonly string[]; style?: StyleProp<TextStyle> }) {
  if (ids.length === 0) return null;
  return (
    <Text variant="caption2" tone="inkMuted" style={style}>
      {`Kaynak: ${sourceCites(ids)}`}
    </Text>
  );
}
