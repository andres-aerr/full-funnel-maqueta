import { useSyncExternalStore } from 'react';
import { TrackCorreo, EnvioProgramado } from './types';

interface SecuenciasState {
  tracking: TrackCorreo[];
  programados: EnvioProgramado[];
}

const SEED_TRACKING: TrackCorreo[] = [
  {
    prospectoId: '1', nombre: 'María Torres', enviado: '4 agosto', entregado: '4 agosto',
    abierto: '5 agosto', respondio: '5 agosto', estado: 'interesada',
  },
  {
    prospectoId: '2', nombre: 'Juan Pérez', enviado: '4 agosto', entregado: '4 agosto',
    abierto: undefined, respondio: undefined, estado: 'sin_apertura',
  },
  {
    prospectoId: '6', nombre: 'Sandra Vargas', enviado: '3 agosto', entregado: '3 agosto',
    abierto: '6 agosto', respondio: undefined, estado: 'enviado',
  },
  {
    prospectoId: 'f3', nombre: 'Camila Rojas', enviado: '6 agosto', entregado: '6 agosto',
    abierto: undefined, respondio: undefined, estado: 'pendiente',
  },
];

const EMPTY_STATE: SecuenciasState = { tracking: SEED_TRACKING, programados: [] };
const STORAGE_KEY = 'nexus-secuencias-v1';

const loadState = (): SecuenciasState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && Array.isArray(parsed.programados)) return parsed;
    }
  } catch { /* ignore */ }
  return EMPTY_STATE;
};

const persistState = (s: SecuenciasState) => {
  if (s === EMPTY_STATE) return;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch { /* ignore */ }
};

const listeners = new Set<() => void>();
let storeState: SecuenciasState = EMPTY_STATE;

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

const mutate = (fn: (prev: SecuenciasState) => SecuenciasState) => {
  storeState = fn(storeState);
  persistState(storeState);
  listeners.forEach((l) => l());
};

export const useSecuencias = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

export const addEnvioProgramado = (envio: Omit<EnvioProgramado, 'id' | 'estado'>) => {
  mutate((prev) => ({
    ...prev,
    programados: [{ ...envio, id: `e-${Date.now()}`, estado: 'programado' }, ...prev.programados],
  }));
};
