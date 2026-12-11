// Bugün'de takviye kartı (karar 0062 eki, 2026-12-06): kararı verilmemiş takviyeler deste olarak gelir. Sağa kaydırmak
// "aldım", sola "almadım" yazar; yukarı / aşağı "sonra sor" (kayıt yok, uygulama yeniden açılınca yine sorulur). Her
// yönün düğmeli eşdeğeri var (ekran okuyucu, tek el). Deste bitince kart tek satıra iner; açılınca kararlar
// değiştirilebilir. "Gerektikçe" olanlar desteye girmez, kapalı satırda. Hedef ve seri yok.
//
// Hareket: kart parmağı izler (UI iş parçacığında paylaşılan değerler), bırakınca hızla birlikte izdüşüm eşiği
// geçerse o yöne uçar ve karar sonra React'e geçer; geçmezse yayla yerine döner. Hareketi Azalt açıksa kart uçmaz,
// solar.

import { catalogItem } from '@hooplab/engine';
import { layout, radius, size, spacing } from '@hooplab/theme';
import { router } from 'expo-router';
import { useEffect, useMemo, useRef, useState, type MutableRefObject } from 'react';
import { Platform, Pressable, StyleSheet, View, type LayoutChangeEvent } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useReducedMotion,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

import { EvidenceDot } from '@/components/evidence-dot';
import { useGestureScrollBlock } from '@/components/gesture-scroll';
import { Icon } from '@/components/icon';
import { GroupFooter, GroupLabel } from '@/components/list';
import { Text } from '@/components/text';
import {
  asNeededLabel,
  deckActions,
  deckAskNow,
  deckHint,
  deckRemaining,
  deckSummary,
  doseSummary,
  formatDose,
  formLabel,
  frequencyLabels,
  servingsLabel,
  supplementCardFooter,
} from '@/copy/supplements';
import { askLater, askNow, useAskLater } from '@/data/supplement-later';
import { supplementDeck, supplementName, type IntakeStatus, type Supplement } from '@/data/supplement-view';
import { usePalette } from '@/theme/appearance';

type Decision = IntakeStatus | 'later';

interface SupplementCardProps {
  date: string;
  due: readonly Supplement[];
  asNeeded: readonly Supplement[];
  status: ReadonlyMap<string, IntakeStatus>;
  /** null kararı kaldırır (takviye desteye döner). */
  onDecide: (id: string, status: IntakeStatus | null) => void;
}

export function SupplementCard({ date, due, asNeeded, status, onDecide }: SupplementCardProps) {
  const palette = usePalette();
  const isLater = useAskLater(date);
  const deck = supplementDeck(due, status, isLater);
  // Gerektikçe olanlardan bugün işaretlenen varsa satır açık gelir.
  const [asNeededOpen, setAsNeededOpen] = useState(() => asNeeded.some((s) => status.has(s.id)));
  const [listOpen, setListOpen] = useState(false);
  if (due.length === 0 && asNeeded.length === 0) return null;

  const decide = (id: string, d: Decision) => {
    if (d === 'later') askLater(date, id);
    else onDecide(id, d);
  };
  const summary = deckSummary(deck.taken, deck.skipped, deck.later);
  const showSummary = deck.queue.length === 0 && due.length > 0;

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

      {deck.queue.length > 0 ? <Deck queue={deck.queue} onDecide={decide} /> : null}

      {showSummary || asNeeded.length > 0 ? (
        <View style={[styles.list, deck.queue.length > 0 && styles.listAfterDeck, { backgroundColor: palette.card, boxShadow: palette.shadow.card }]}>
          <View style={styles.clip}>
            {showSummary ? (
              <Pressable
                onPress={() => setListOpen((o) => !o)}
                accessibilityRole="button"
                accessibilityState={{ expanded: listOpen }}
                style={({ pressed }) => [styles.row, pressed && { backgroundColor: palette.cardMuted }]}>
                <View style={styles.text}>
                  <Text variant="rowLabel">{summary.title}</Text>
                  {summary.detail ? (
                    <Text variant="caption" tone="inkMuted">
                      {summary.detail}
                    </Text>
                  ) : null}
                </View>
                {deck.later > 0 ? (
                  <Pressable
                    onPress={askNow}
                    accessibilityRole="button"
                    hitSlop={spacing[2]}
                    style={({ pressed }) => [styles.askNow, { borderColor: palette.line }, pressed && styles.pressed]}>
                    <Text variant="footnoteMedium">{deckAskNow}</Text>
                  </Pressable>
                ) : null}
                <Icon name={listOpen ? 'chevronDown' : 'chevron'} color={palette.inkMuted} size={16} strokeWidth={2.2} />
              </Pressable>
            ) : null}
            {showSummary && listOpen
              ? due.map((s) => <DecisionRow key={s.id} supplement={s} status={status.get(s.id) ?? null} onDecide={onDecide} />)
              : null}
            {asNeeded.length > 0 ? (
              <Pressable
                onPress={() => setAsNeededOpen((o) => !o)}
                accessibilityRole="button"
                accessibilityState={{ expanded: asNeededOpen }}
                style={({ pressed }) => [
                  styles.row,
                  showSummary && { borderTopColor: palette.line, borderTopWidth: StyleSheet.hairlineWidth },
                  pressed && { backgroundColor: palette.cardMuted },
                ]}>
                <Text variant="rowLabel" tone="inkSecondary">
                  {asNeededLabel(asNeeded.length)}
                </Text>
                <Icon name={asNeededOpen ? 'chevronDown' : 'chevron'} color={palette.inkMuted} size={16} strokeWidth={2.2} />
              </Pressable>
            ) : null}
            {asNeededOpen
              ? asNeeded.map((s) => <DecisionRow key={s.id} supplement={s} status={status.get(s.id) ?? null} onDecide={onDecide} />)
              : null}
          </View>
        </View>
      ) : null}
      <GroupFooter>{supplementCardFooter}</GroupFooter>
    </View>
  );
}

function detailText(s: Supplement): string {
  return [
    s.dose !== null || s.components ? doseSummary(s) : null,
    s.frequency !== 'daily' && s.frequency !== 'as_needed' ? frequencyLabels[s.frequency] : null,
  ]
    .filter(Boolean)
    .join(' · ');
}

// --- Deste ---

const EASE_OUT = Easing.bezier(0.23, 1, 0.32, 1);
/** Kart yüksekliği: ad, doz satırı ve kalan sayısı iki satırlık adla da sığar. */
const CARD_MIN_HEIGHT = 188;
/** Arkadaki kartın alttan görünen payı. */
const PEEK = spacing[3];
/** Bırakışta izdüşüm bu oranı (kart genişliği) geçerse yatay karar verilir. */
const COMMIT_X = 0.35;
/** Dikeyde izdüşüm bu kadar (pt) geçerse "sonra". */
const COMMIT_Y = 90;
/** Karar için kartın o yönde en az bu kadar (pt) gitmiş olması gerekir. */
const MIN_TRAVEL = 32;
/** Bu kadar (pt) gidince kart hareketi başlar; sayfa kaydırması bekler. */
const ACTIVE_OFFSET = 12;

/** Parmak bırakılınca ivme sönümlenerek nereye giderdi (Apple'ın üstel sönüm biçimi). */
function project(velocity: number) {
  'worklet';
  const rate = 0.998;
  return ((velocity / 1000) * rate) / (1 - rate);
}

function Deck({ queue, onDecide }: { queue: readonly Supplement[]; onDecide: (id: string, d: Decision) => void }) {
  const palette = usePalette();
  const [width, setWidth] = useState(0);
  const top = queue[0]!;
  const next = queue[1];
  // Düğmeler üstteki kartın uçuşunu başlatır (kart kendi paylaşılan değerlerini tutar).
  const fly = useRef<((d: Decision) => void) | null>(null);
  const press = (d: Decision) => (fly.current ? fly.current(d) : onDecide(top.id, d));

  return (
    <View style={styles.deckWrap}>
      <View style={styles.deck} onLayout={(e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)}>
        {next ? (
          <View
            pointerEvents="none"
            importantForAccessibility="no-hide-descendants"
            accessibilityElementsHidden
            style={[styles.card, styles.behind, { backgroundColor: palette.card, boxShadow: palette.shadow.card }]}>
            <CardFace supplement={next} remaining={null} />
          </View>
        ) : null}
        <SwipeCard key={top.id} supplement={top} remaining={queue.length} width={width} fly={fly} onDecide={onDecide} />
      </View>
      <View style={styles.actions}>
        <ActionButton label={deckActions.skipped} icon="close" onPress={() => press('skipped')} />
        <ActionButton label={deckActions.later} icon="chevronDown" onPress={() => press('later')} subtle />
        <ActionButton label={deckActions.taken} icon="check" onPress={() => press('taken')} strong />
      </View>
    </View>
  );
}

function SwipeCard({
  supplement,
  remaining,
  width,
  fly,
  onDecide,
}: {
  supplement: Supplement;
  remaining: number;
  width: number;
  fly: MutableRefObject<((d: Decision) => void) | null>;
  onDecide: (id: string, d: Decision) => void;
}) {
  const palette = usePalette();
  const reduced = useReducedMotion();
  const scrollGesture = useGestureScrollBlock();
  const x = useSharedValue(0);
  const y = useSharedValue(0);
  const fade = useSharedValue(1);
  // Sıradaki kart öne gelirken arkadaki yerinden büyür (CardFace arkada 0,95 ölçekte).
  const enter = useSharedValue(reduced ? 1 : 0.95);
  const decided = useSharedValue(false);
  const id = supplement.id;

  useEffect(() => {
    enter.set(withTiming(1, { duration: 200, easing: EASE_OUT }));
  }, [enter]);

  // Uçuş: UI iş parçacığında başlar; bitince karar React'e geçer (kart o anda kaldırılır).
  const commit = useMemo(
    () => (d: Decision, vx: number, vy: number) => {
      'worklet';
      if (decided.get()) return;
      decided.set(true);
      const done = (finished?: boolean) => {
        'worklet';
        if (finished) scheduleOnRN(onDecide, id, d);
      };
      if (reduced) {
        fade.set(withTiming(0, { duration: 150, easing: EASE_OUT }, done));
        return;
      }
      if (d === 'later') {
        const dir = vy < 0 || y.get() < 0 ? -1 : 1;
        y.set(withTiming(dir * 220, { duration: 220, easing: EASE_OUT }));
        fade.set(withTiming(0, { duration: 220, easing: EASE_OUT }, done));
        return;
      }
      const dir = d === 'taken' ? 1 : -1;
      x.set(withTiming(dir * Math.max(width, 320) * 1.3, { duration: 220, easing: EASE_OUT }, done));
      y.set(withTiming(y.get() + vy * 0.05, { duration: 220, easing: EASE_OUT }));
    },
    [decided, fade, id, onDecide, reduced, width, x, y],
  );

  useEffect(() => {
    fly.current = (d) => commit(d, 0, 0);
    return () => {
      if (fly.current) fly.current = null;
    };
  }, [commit, fly]);

  const pan = usePanGesture(
    useMemo(
      () => ({
        activeOffsetX: [-ACTIVE_OFFSET, ACTIVE_OFFSET] as [number, number],
        activeOffsetY: [-ACTIVE_OFFSET, ACTIVE_OFFSET] as [number, number],
        // Native: kart hareketi bitene ya da başarısız olana dek sayfa kaymaz (öbür sürüklemeli kontroller gibi). Web'de
        // block kart hareketini hiç etkinleştirmiyor (2026-12-06, sentetik işaretçiyle ölçüldü); orada kartın
        // touch-action: none ayarı tarayıcı kaydırmasını zaten durduruyor.
        block: Platform.OS === 'web' ? undefined : scrollGesture,
        onUpdate: (e: { translationX: number; translationY: number }) => {
          'worklet';
          if (decided.get()) return;
          x.set(e.translationX);
          y.set(e.translationY);
        },
        onDeactivate: (e: { translationX: number; translationY: number; velocityX: number; velocityY: number }) => {
          'worklet';
          if (decided.get()) return;
          const px = e.translationX + project(e.velocityX);
          const py = e.translationY + project(e.velocityY);
          const horizontal = Math.abs(px) >= Math.abs(py);
          // Kart o yönde gerçekten gitmiş olmalı: merkeze geri çekip bırakmak (ters yöne hız) karar değildir.
          const movedX = Math.abs(e.translationX) > MIN_TRAVEL && Math.sign(e.translationX) === Math.sign(px);
          const movedY = Math.abs(e.translationY) > MIN_TRAVEL && Math.sign(e.translationY) === Math.sign(py);
          if (horizontal && movedX && Math.abs(px) > Math.max(width, 1) * COMMIT_X) {
            commit(px > 0 ? 'taken' : 'skipped', e.velocityX, e.velocityY);
          } else if (!horizontal && movedY && Math.abs(py) > COMMIT_Y) {
            commit('later', e.velocityX, e.velocityY);
          } else {
            x.set(withSpring(0, { duration: 400, dampingRatio: 0.8, velocity: e.velocityX }));
            y.set(withSpring(0, { duration: 400, dampingRatio: 0.8, velocity: e.velocityY }));
          }
        },
      }),
      [commit, decided, scrollGesture, width, x, y],
    ),
  );

  const cardStyle = useAnimatedStyle(() => {
    const w = Math.max(width, 1);
    return {
      opacity: fade.get(),
      transform: [
        { translateX: x.get() },
        { translateY: y.get() },
        { rotate: `${interpolate(x.get(), [-w, w], [-8, 8], Extrapolation.CLAMP)}deg` },
        { scale: enter.get() },
      ],
    };
  });
  const stampTaken = useAnimatedStyle(() => ({
    opacity: interpolate(x.get(), [0, Math.max(width, 1) * COMMIT_X], [0, 1], Extrapolation.CLAMP),
  }));
  const stampSkipped = useAnimatedStyle(() => ({
    opacity: interpolate(x.get(), [-Math.max(width, 1) * COMMIT_X, 0], [1, 0], Extrapolation.CLAMP),
  }));
  const stampLater = useAnimatedStyle(() => ({
    opacity: interpolate(Math.abs(y.get()) - Math.abs(x.get()), [0, COMMIT_Y], [0, 1], Extrapolation.CLAMP),
  }));
  // Yön ipuçları kart ilk birkaç noktada oynayınca söner; yerini damga alır.
  const hintsStyle = useAnimatedStyle(() => ({
    opacity: interpolate(Math.abs(x.get()) + Math.abs(y.get()), [0, 24], [1, 0], Extrapolation.CLAMP),
  }));
  // Zemin tonu damgayla aynı eğride, en çok %12: karar kartın her yerinden okunur, metin örtülmez.
  const tintTaken = useAnimatedStyle(() => ({
    opacity: interpolate(x.get(), [0, Math.max(width, 1) * COMMIT_X], [0, 0.12], Extrapolation.CLAMP),
  }));
  const tintSkipped = useAnimatedStyle(() => ({
    opacity: interpolate(x.get(), [-Math.max(width, 1) * COMMIT_X, 0], [0.12, 0], Extrapolation.CLAMP),
  }));
  const tintLater = useAnimatedStyle(() => ({
    opacity: interpolate(Math.abs(y.get()) - Math.abs(x.get()), [0, COMMIT_Y], [0, 0.12], Extrapolation.CLAMP),
  }));

  const name = supplementName(supplement);
  const detail = detailText(supplement);
  return (
    <GestureDetector gesture={pan}>
      <Animated.View
        accessible
        accessibilityRole="adjustable"
        accessibilityLabel={detail ? `${name}, ${detail}` : name}
        accessibilityHint={deckHint}
        accessibilityActions={[
          { name: 'increment', label: deckActions.taken },
          { name: 'decrement', label: deckActions.skipped },
          { name: 'later', label: deckActions.later },
        ]}
        onAccessibilityAction={(e) => {
          const a = e.nativeEvent.actionName;
          commit(a === 'increment' ? 'taken' : a === 'decrement' ? 'skipped' : 'later', 0, 0);
        }}
        style={[styles.card, { backgroundColor: palette.card, boxShadow: palette.shadow.card }, cardStyle]}>
        <Animated.View pointerEvents="none" style={[styles.tint, { backgroundColor: palette.statusInk.green }, tintTaken]} />
        <Animated.View pointerEvents="none" style={[styles.tint, { backgroundColor: palette.inkMuted }, tintSkipped]} />
        <Animated.View pointerEvents="none" style={[styles.tint, { backgroundColor: palette.noticeInk }, tintLater]} />
        <CardFace supplement={supplement} remaining={remaining} hintsStyle={hintsStyle} />
        <Animated.View pointerEvents="none" style={[styles.stamp, styles.stampStart, { borderColor: palette.statusInk.green }, stampTaken]}>
          <Text variant="chip" style={{ color: palette.statusInk.green }}>
            {deckActions.taken}
          </Text>
        </Animated.View>
        <Animated.View pointerEvents="none" style={[styles.stamp, styles.stampEnd, { borderColor: palette.inkSecondary }, stampSkipped]}>
          <Text variant="chip" tone="inkSecondary">
            {deckActions.skipped}
          </Text>
        </Animated.View>
        <Animated.View pointerEvents="none" style={[styles.stamp, styles.stampCenter, { borderColor: palette.noticeInk }, stampLater]}>
          <Text variant="chip" style={{ color: palette.noticeInk }}>
            {deckActions.later}
          </Text>
        </Animated.View>
      </Animated.View>
    </GestureDetector>
  );
}

/** Kartın doz satırı: birden çok formda toplam ve formlar, birleşik üründe bileşen sayısı. */
function deckDoseLine(s: Supplement): string | null {
  if (s.formDoses && s.dose !== null && s.unit) {
    const parts = [formatDose(s.dose, s.unit), s.formDoses.map((f) => formLabel(f.form)).join(' + ')];
    return (s.servingsPerDay ? [...parts, servingsLabel(s.servingsPerDay)] : parts).join(' · ');
  }
  if (s.dose === null && s.components) return `${s.components.length} bileşen`;
  return detailText(s) || null;
}

// Kart yüzü (2026-12-07): üstte kanıt etiketi ve kalan sayısı, ortada büyük ad ve doz satırı, altta yön ipuçları
// (kaydırınca damga ipucunun üstüne gelir). Boş alan yok; ad kartın ağırlık merkezinde.
function CardFace({
  supplement,
  remaining,
  hintsStyle,
}: {
  supplement: Supplement;
  remaining: number | null;
  /** Üstteki kartta kart oynayınca ipuçları söner (damga yerini alır). */
  hintsStyle?: ReturnType<typeof useAnimatedStyle>;
}) {
  const item = supplement.catalogId ? catalogItem(supplement.catalogId) : null;
  const dose = deckDoseLine(supplement);
  const timing = supplement.frequency === 'training_day' || supplement.frequency === 'match_day' ? frequencyLabels[supplement.frequency] : null;
  return (
    <View style={styles.face}>
      <View style={styles.faceTop}>
        {item ? (
          <EvidenceDot evidence={item.evidence} />
        ) : (
          <Text variant="caption" tone="inkMuted">
            Katalog dışı
          </Text>
        )}
        {remaining !== null ? (
          <Text variant="caption" tone="inkMuted">
            {deckRemaining(remaining)}
          </Text>
        ) : null}
      </View>
      <View style={styles.faceMiddle}>
        <Text variant="title2" numberOfLines={2}>
          {supplementName(supplement)}
        </Text>
        {dose ? (
          <Text variant="callout" tone="inkSecondary" numberOfLines={2}>
            {dose}
          </Text>
        ) : null}
        {timing ? (
          <Text variant="caption" tone="inkMuted">
            {timing}
          </Text>
        ) : null}
      </View>
      <Animated.View style={[styles.hints, hintsStyle]} importantForAccessibility="no-hide-descendants" accessibilityElementsHidden>
        <Text variant="caption" tone="inkMuted">{`← ${deckActions.skipped}`}</Text>
        <Text variant="caption" tone="inkMuted">{`↕ ${deckActions.later}`}</Text>
        <Text variant="caption" tone="inkMuted">{`${deckActions.taken} →`}</Text>
      </Animated.View>
    </View>
  );
}

function ActionButton({
  label,
  icon,
  onPress,
  strong,
  subtle,
}: {
  label: string;
  icon: 'check' | 'close' | 'chevronDown';
  onPress: () => void;
  strong?: boolean;
  subtle?: boolean;
}) {
  const palette = usePalette();
  const bg = strong ? palette.strong : palette.card;
  const fg = strong ? palette.onStrong : subtle ? palette.inkSecondary : palette.ink;
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.action,
        { backgroundColor: bg, boxShadow: strong ? undefined : palette.shadow.card },
        pressed && styles.actionPressed,
      ]}>
      <Icon name={icon} color={fg} size={16} strokeWidth={2.4} />
      <Text variant="chip" style={{ color: fg }}>
        {label}
      </Text>
    </Pressable>
  );
}

// --- Liste satırı: kararı değiştirmek (deste bittikten sonra ve "Gerektikçe" olanlar) ---

function DecisionRow({
  supplement,
  status,
  onDecide,
}: {
  supplement: Supplement;
  status: IntakeStatus | null;
  onDecide: (id: string, status: IntakeStatus | null) => void;
}) {
  const palette = usePalette();
  const name = supplementName(supplement);
  const detail = detailText(supplement);
  // Seçili olana yeniden dokunmak kararı kaldırır (takviye desteye döner).
  const choose = (s: IntakeStatus) => onDecide(supplement.id, status === s ? null : s);
  return (
    <View style={[styles.row, { borderTopColor: palette.line, borderTopWidth: StyleSheet.hairlineWidth }]}>
      <View style={styles.text}>
        <Text variant="rowLabel">{name}</Text>
        {detail ? (
          <Text variant="caption" tone="inkMuted">
            {detail}
          </Text>
        ) : null}
      </View>
      <View style={styles.choices} accessibilityRole="radiogroup" accessibilityLabel={name}>
        {(['skipped', 'taken'] as const).map((s) => {
          const on = status === s;
          return (
            <Pressable
              key={s}
              onPress={() => choose(s)}
              accessibilityRole="radio"
              aria-checked={on}
              hitSlop={spacing[1]}
              style={({ pressed }) => [
                styles.choice,
                on ? { backgroundColor: palette.strong, borderColor: palette.strong } : { borderColor: palette.line },
                pressed && styles.pressed,
              ]}>
              <Text variant="footnoteMedium" style={{ color: on ? palette.onStrong : palette.inkSecondary }}>
                {s === 'taken' ? deckActions.taken : deckActions.skipped}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  head: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  link: { marginRight: layout.cardInset + spacing[4], marginBottom: spacing[2] },
  deckWrap: { marginHorizontal: layout.cardInset, gap: spacing[3] },
  deck: { minHeight: CARD_MIN_HEIGHT + PEEK },
  card: {
    minHeight: CARD_MIN_HEIGHT,
    borderRadius: radius.xl,
    borderCurve: 'continuous',
  },
  // Sıradaki kart alttan PEEK kadar görünür; ölçek küçülmesi (%5) bu payı yemesin diye alttan hizalanır.
  behind: { position: 'absolute', left: 0, right: 0, bottom: 0, transform: [{ scale: 0.94 }], opacity: 0.6 },
  face: {
    minHeight: CARD_MIN_HEIGHT,
    padding: spacing[4],
    justifyContent: 'space-between',
    gap: spacing[3],
  },
  faceTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing[3] },
  faceMiddle: { gap: spacing[1] },
  hints: { flexDirection: 'row', justifyContent: 'space-between' },
  tint: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, borderRadius: radius.xl, borderCurve: 'continuous' },
  // Damgalar sağ altta (ad ve doz satırının dışında); aynı anda yalnız biri görünür.
  stamp: {
    position: 'absolute',
    bottom: spacing[4],
    paddingHorizontal: spacing[2],
    paddingVertical: spacing[1],
    borderWidth: 2,
    borderRadius: radius.md,
  },
  // Sağa kayan kartta damga sol altta, sola kayanda sağ altta: ekranda kalan kenarda.
  stampStart: { left: spacing[4] },
  stampEnd: { right: spacing[4] },
  // "Sonra" ortadaki ipucunun üstünde.
  stampCenter: { left: '34%', right: '34%', alignItems: 'center' },
  actions: { flexDirection: 'row', gap: spacing[2] },
  action: {
    flex: 1,
    minHeight: size.row,
    borderRadius: radius.full,
    borderCurve: 'continuous',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[1.5],
    transitionProperty: 'transform',
    transitionDuration: 120,
  },
  actionPressed: { transform: [{ scale: 0.97 }] },
  list: { marginHorizontal: layout.cardInset, borderRadius: radius.xl, borderCurve: 'continuous' },
  listAfterDeck: { marginTop: spacing[3] },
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
  askNow: {
    paddingHorizontal: spacing[3],
    paddingVertical: spacing[1.5],
    borderRadius: radius.full,
    borderWidth: StyleSheet.hairlineWidth,
  },
  choices: { flexDirection: 'row', gap: spacing[1.5] },
  choice: {
    paddingHorizontal: spacing[3],
    minHeight: 32,
    justifyContent: 'center',
    borderRadius: radius.full,
    borderWidth: 1,
  },
  pressed: { opacity: 0.6 },
});
