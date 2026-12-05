// "Listemi yorumla" kartı (karar 0062 Aşama F): yalnız kullanıcı isteyince koç listeyi yorumlar (günde en çok 3).
// Bugünkü son yorum gösterilir; cümleler alıntı rozetleriyle, "Dayanaklar" sayfası koçun öbür kartlarıyla aynı.
// Doping uyarısı sayfada kartın hemen altında her zaman durur (Takviyelerim).

import { addIsoDays } from '@hooplab/engine';
import { radius, spacing } from '@hooplab/theme';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import {
  supplementReviewDailyLimit,
  supplementReviewWindowDays,
  type StoredSupplementReview,
} from '../../../../supabase/functions/_shared/coach/contract.ts';

import { Card } from '@/components/card';
import { CitedSentence, openBasis } from '@/components/coach-card';
import { Text } from '@/components/text';
import { coachBadge, coachBasisAction, coachFailureReason, coachOmittedNote } from '@/copy/coach';
import {
  reviewAction,
  reviewAgainAction,
  reviewCardTitle,
  reviewDemoNote,
  reviewFailedTitle,
  reviewFooter,
  reviewIntro,
  reviewInvalid,
  reviewLimit,
  reviewNoSource,
  reviewRejected,
  reviewRemaining,
  reviewWriting,
} from '@/copy/supplements';
import { buildReviewItems, fetchTodayReviews, reviewSupplements, type ReviewEntry } from '@/data/coach-supplements';
import type { Supplement } from '@/data/supplement-view';
import { fetchIntakeCounts } from '@/data/supplements';
import { usePalette } from '@/theme/appearance';

const basisLabel = 'Uygulamanın doz kıyası';

export function SupplementReviewCard({ list, weightKg, today }: { list: readonly Supplement[]; weightKg: number | null; today: string }) {
  const palette = usePalette();
  const [entries, setEntries] = useState<ReviewEntry[] | null>(null);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    void fetchTodayReviews(today).then((r) => {
      if (!cancelled) setEntries(r.ok ? r.value : []);
    });
    return () => {
      cancelled = true;
    };
  }, [today]);

  async function review() {
    if (busy || list.length === 0) return;
    setBusy(true);
    setNote(null);
    const counts = await fetchIntakeCounts(addIsoDays(today, -(supplementReviewWindowDays - 1)), today);
    if (!counts.ok) {
      setNote(counts.message);
      setBusy(false);
      return;
    }
    const r = await reviewSupplements(today, buildReviewItems(list, weightKg, counts.value));
    if (!r.ok) setNote(r.message);
    else if (r.value.status === 'limit') setNote(reviewLimit);
    else if (r.value.status === 'invalid') setNote(reviewInvalid);
    const fresh = await fetchTodayReviews(today);
    if (fresh.ok) setEntries(fresh.value);
    setBusy(false);
  }

  const latest = entries?.[0] ?? null;
  const used = entries?.length ?? 0;
  const blocked = busy || list.length === 0 || used >= supplementReviewDailyLimit;
  return (
    <Card>
      <View style={styles.header}>
        <Text variant="footnote" tone="inkMuted">
          {reviewCardTitle}
        </Text>
        <View style={[styles.badge, { backgroundColor: palette.track }]}>
          <Text variant="caption2Strong" tone="inkSecondary">
            {coachBadge}
          </Text>
        </View>
      </View>

      {busy ? (
        <View style={styles.writing}>
          <ActivityIndicator color={palette.inkMuted} />
          <Text variant="footnoteRegular" tone="inkSecondary" style={styles.flex}>
            {reviewWriting}
          </Text>
        </View>
      ) : latest ? (
        <ReviewBody entry={latest} />
      ) : (
        <Text variant="footnoteRegular" tone="inkSecondary">
          {reviewIntro}
        </Text>
      )}

      {note ? (
        <Text variant="footnoteMedium" style={{ color: palette.statusInk.red }} accessibilityRole="alert">
          {note}
        </Text>
      ) : null}

      {entries ? (
        <View style={styles.actions}>
          <Pressable
            onPress={() => void review()}
            disabled={blocked}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.button,
              { backgroundColor: palette.strong },
              blocked && styles.disabled,
              pressed && styles.pressed,
            ]}>
            <Text variant="callout" tone="onStrong">
              {latest ? reviewAgainAction : reviewAction}
            </Text>
          </Pressable>
          <Text variant="caption" tone="inkMuted">
            {reviewRemaining(used)}
          </Text>
        </View>
      ) : null}
    </Card>
  );
}

function ReviewBody({ entry }: { entry: ReviewEntry }) {
  const answer: StoredSupplementReview = entry.answer;
  switch (answer.status) {
    case 'answered': {
      let mark = 0;
      return (
        <View style={styles.body}>
          {answer.sentences.map((s, i) => (
            <CitedSentence
              key={i}
              text={s.text}
              mark={s.numbers.length + s.sources.length > 0 ? ++mark : null}
              variant="bodyCompact"
              onPress={() => openBasis(answer.sentences, i, basisLabel)}
            />
          ))}
          <Text variant="caption" tone="inkMuted">
            {entry.demo ? reviewDemoNote : reviewFooter}
            {answer.omitted > 0 ? ` ${coachOmittedNote(answer.omitted)}` : ''}
          </Text>
          <Pressable
            onPress={() => openBasis(answer.sentences, null, basisLabel)}
            hitSlop={12}
            accessibilityRole="button"
            style={({ pressed }) => pressed && styles.pressed}>
            <Text variant="callout" tone="inkSecondary">
              {coachBasisAction}
            </Text>
          </Pressable>
        </View>
      );
    }
    case 'no_source':
      return <Message {...reviewNoSource} />;
    case 'rejected':
      return <Message {...reviewRejected} />;
    case 'failed':
      return <Message title={reviewFailedTitle} body={coachFailureReason(answer.error)} />;
  }
}

function Message({ title, body }: { title: string; body: string }) {
  return (
    <View style={styles.message}>
      <Text variant="callout">{title}</Text>
      <Text variant="footnoteRegular" tone="inkSecondary">
        {body}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing[2] },
  badge: { paddingHorizontal: spacing[2], paddingVertical: spacing[0.5], borderRadius: radius.full },
  writing: { flexDirection: 'row', alignItems: 'center', gap: spacing[3], paddingVertical: spacing[2] },
  flex: { flex: 1 },
  body: { gap: spacing[2], marginTop: spacing[1] },
  message: { gap: spacing[1], marginTop: spacing[1] },
  actions: { marginTop: spacing[3], gap: spacing[2] },
  button: { height: 44, borderRadius: radius.full, alignItems: 'center', justifyContent: 'center' },
  disabled: { opacity: 0.4 },
  pressed: { opacity: 0.85 },
});
