import { useSyncExternalStore } from 'react';

export const FUENTES_DEFAULT = ['Google News', 'Diario Financiero', 'Revista Minería', 'Portal Proveedores', 'Prensa general'];

interface FuentesState {
  activas: string[];
  personalizadas: string[];
}

const EMPTY_STATE: FuentesState = { activas: FUENTES_DEFAULT, personalizadas: [] };
const STORAGE_KEY = 'nexus-fuentes-v1';

const loadState = (): FuentesState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && Array.isArray(parsed.activas)) return parsed;
    }
  } catch { /* ignore */ }
  return EMPTY_STATE;
};

const persistState = (s: FuentesState) => {
  if (s === EMPTY_STATE) return;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch { /* ignore */ }
};

const listeners = new Set<() => void>();
let storeState: FuentesState = EMPTY_STATE;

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

const mutate = (fn: (prev: FuentesState) => FuentesState) => {
  storeState = fn(storeState);
  persistState(storeState);
  listeners.forEach((l) => l());
};

export const useFuentes = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

export const toggleFuente = (fuente: string) => {
  mutate((prev) => ({
    ...prev,
    activas: prev.activas.includes(fuente)
      ? prev.activas.filter((f) => f !== fuente)
      : [...prev.activas, fuente],
  }));
};

export const addFuentePersonalizada = (fuente: string) => {
  if (!fuente.trim()) return;
  mutate((prev) => ({
    activas: [...prev.activas, fuente.trim()],
    personalizadas: [...prev.personalizadas, fuente.trim()],
  }));
};
