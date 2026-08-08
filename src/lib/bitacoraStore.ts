import { useSyncExternalStore } from 'react';
import { BitacoraEntry } from './types';

type BitacoraState = BitacoraEntry[];

const EMPTY_STATE: BitacoraState = [];
const STORAGE_KEY = 'nexus-bitacora-v1';
const MAX_ENTRIES = 50;

const loadState = (): BitacoraState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch { /* ignore */ }
  return EMPTY_STATE;
};

const persistState = (s: BitacoraState) => {
  if (s === EMPTY_STATE) return;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch { /* ignore */ }
};

const listeners = new Set<() => void>();
let storeState: BitacoraState = EMPTY_STATE;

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

const mutate = (fn: (prev: BitacoraState) => BitacoraState) => {
  storeState = fn(storeState);
  persistState(storeState);
  listeners.forEach((l) => l());
};

export const useBitacora = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

export const registrarBusqueda = (entry: BitacoraEntry) => {
  mutate((prev) => [entry, ...prev].slice(0, MAX_ENTRIES));
};

export const exportarBitacora = () => {
  if (typeof window === 'undefined') return;
  const blob = new Blob([JSON.stringify(storeState, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `bitacora-busquedas-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
};
