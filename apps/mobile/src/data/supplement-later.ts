// "Sonra sor" (karar 0062 eki, 2026-12-06): destede yukarı / aşağı kaydırılan takviye bu oturumda bir daha sorulmaz.
// Kayıt yok: uygulama arka plandan dönünce (ya da yeniden açılınca) liste boşalır ve kart yeniden sorar.

import { useSyncExternalStore } from 'react';
import { AppState } from 'react-native';

let later: ReadonlySet<string> = new Set();
const listeners = new Set<() => void>();
let lastState: string | null | undefined = AppState.currentState;

function emit() {
  for (const l of listeners) l();
}

AppState.addEventListener('change', (next) => {
  const returning = (lastState === 'background' || lastState === 'inactive') && next === 'active';
  lastState = next;
  if (returning && later.size > 0) {
    later = new Set();
    emit();
  }
});

const key = (date: string, id: string) => `${date}:${id}`;

export function askLater(date: string, id: string) {
  later = new Set(later).add(key(date, id));
  emit();
}

/** "Şimdi sor": ertelenenler desteye geri döner. */
export function askNow() {
  if (later.size === 0) return;
  later = new Set();
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** O gün ertelenen takviye kimlikleri. */
export function useAskLater(date: string): (id: string) => boolean {
  const snapshot = useSyncExternalStore(subscribe, () => later, () => later);
  return (id) => snapshot.has(key(date, id));
}
