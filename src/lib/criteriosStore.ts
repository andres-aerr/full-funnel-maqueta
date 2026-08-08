import { useSyncExternalStore } from 'react';
import { CriteriosScore } from './types';
import { CRITERIOS_DEFAULT } from './scoreCriterios';

const EMPTY_STATE: CriteriosScore = CRITERIOS_DEFAULT;
const STORAGE_KEY = 'nexus-criterios-v1';

const loadState = (): CriteriosScore => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && typeof parsed.cargo === 'number') {
        return { ...CRITERIOS_DEFAULT, ...parsed };
      }
    }
  } catch { /* ignore */ }
  return EMPTY_STATE;
};

const persistState = (s: CriteriosScore) => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch { /* ignore */ }
};

const listeners = new Set<() => void>();
let storeState: CriteriosScore = EMPTY_STATE;

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => { listeners.delete(cb); };
};

const getSnapshot = () => {
  if (storeState === EMPTY_STATE && typeof window !== 'undefined') {
    storeState = loadState();
  }
  return storeState;
};

const getServerSnapshot = () => EMPTY_STATE;

const mutate = (fn: (prev: CriteriosScore) => CriteriosScore) => {
  storeState = fn(storeState);
  persistState(storeState);
  listeners.forEach((l) => l());
};

export const useCriterios = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

export const setCriterio = (key: keyof CriteriosScore, value: number) => {
  mutate((prev) => ({ ...prev, [key]: Math.max(0, Math.min(100, value)) }));
};

export const resetCriterios = () => {
  mutate(() => CRITERIOS_DEFAULT);
};
