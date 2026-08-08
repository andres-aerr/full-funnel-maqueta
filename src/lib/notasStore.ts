import { useSyncExternalStore } from 'react';

export interface NotaPersonal {
  id: string;
  author: string;
  text: string;
  at: string;
}

type NotasState = Record<string, NotaPersonal[]>;

const EMPTY_STATE: NotasState = {};
const STORAGE_KEY = 'nexus-notas-v1';

const nowLabel = () => {
  const d = new Date();
  return `${d.toLocaleDateString('es-CL', { day: 'numeric', month: 'short' })} · ${d.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' })}`;
};

const loadState = (): NotasState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch { /* ignore */ }
  return EMPTY_STATE;
};

const persistState = (s: NotasState) => {
  if (s === EMPTY_STATE) return;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch { /* ignore */ }
};

const listeners = new Set<() => void>();
let storeState: NotasState = EMPTY_STATE;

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

const mutate = (fn: (prev: NotasState) => NotasState) => {
  storeState = fn(storeState);
  persistState(storeState);
  listeners.forEach((l) => l());
};

export const useNotas = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

export const addNotaPersonal = (prospectId: string, text: string, author = 'Boris') => {
  if (!text.trim()) return;
  mutate((prev) => ({
    ...prev,
    [prospectId]: [
      { id: `${Date.now()}`, author, text: text.trim(), at: nowLabel() },
      ...(prev[prospectId] || []),
    ],
  }));
};

export const deleteNotaPersonal = (prospectId: string, notaId: string) => {
  mutate((prev) => ({
    ...prev,
    [prospectId]: (prev[prospectId] || []).filter((n) => n.id !== notaId),
  }));
};
