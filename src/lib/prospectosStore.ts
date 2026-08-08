import { useSyncExternalStore } from 'react';
import { prospects } from './mockData';
import { Prospect } from './types';

interface ProspectosState {
  added: Prospect[];
  edits: Record<string, Partial<Prospect>>;
}

const EMPTY_STATE: ProspectosState = { added: [], edits: {} };
const STORAGE_KEY = 'nexus-prospectos-v2';

const loadState = (): ProspectosState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && Array.isArray(parsed.added)) return parsed;
    }
  } catch { /* ignore */ }
  return EMPTY_STATE;
};

const persistState = (s: ProspectosState) => {
  if (s === EMPTY_STATE) return;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch { /* ignore */ }
};

const listeners = new Set<() => void>();
let storeState: ProspectosState = EMPTY_STATE;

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

const mutate = (fn: (prev: ProspectosState) => ProspectosState) => {
  storeState = fn(storeState);
  persistState(storeState);
  listeners.forEach((l) => l());
};

export const useProspectos = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

export const addProspecto = (p: Prospect) => {
  mutate((prev) => {
    if (prev.added.some((x) => x.id === p.id)) return prev;
    return { ...prev, added: [...prev.added, p] };
  });
};

export const updateProspecto = (id: string, patch: Partial<Prospect>) => {
  mutate((prev) => ({
    ...prev,
    edits: { ...prev.edits, [id]: { ...(prev.edits[id] || {}), ...patch } },
  }));
};

export const getBaseProspects = () => {
  const byId: Record<string, Prospect> = {};
  for (const p of prospects) byId[p.id] = p;
  for (const p of storeState.added) byId[p.id] = p;
  const all = Object.values(byId);
  return all.map((p) => (storeState.edits[p.id] ? { ...p, ...storeState.edits[p.id] } : p));
};
