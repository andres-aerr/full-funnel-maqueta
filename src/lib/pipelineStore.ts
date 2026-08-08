import { useSyncExternalStore } from 'react';
import { Prospect } from './types';
import { getBaseProspects } from './prospectosStore';

export const STATUSES = ['nuevo', 'contactado', 'reunion', 'propuesta', 'cerrado', 'descartado'] as const;
export const STATUS_LABELS: Record<string, string> = {
  nuevo: 'Nuevo', contactado: 'Contactado', reunion: 'Reunión', propuesta: 'Propuesta', cerrado: 'Cerrado', descartado: 'Descartado',
};

export interface CommentItem { id: string; author: string; text: string; at: string }
export interface ActivityItem { id: string; text: string; at: string; author?: string }
export interface PipelineState {
  status: Record<string, string>;
  comments: Record<string, CommentItem[]>;
  activity: Record<string, ActivityItem[]>;
}

const EMPTY_STATE: PipelineState = { status: {}, comments: {}, activity: {} };
const STORAGE_KEY = 'nexus-pipeline-v2';

const nowLabel = () => {
  const d = new Date();
  return `${d.toLocaleDateString('es-CL', { day: 'numeric', month: 'short' })} · ${d.toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit' })}`;
};

const loadState = (): PipelineState => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') return parsed;
    }
  } catch { /* ignore */ }
  return EMPTY_STATE;
};

const persistState = (s: PipelineState) => {
  if (s === EMPTY_STATE) return;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(s)); } catch { /* ignore */ }
};

const listeners = new Set<() => void>();
let storeState: PipelineState = EMPTY_STATE;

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

const mutate = (fn: (prev: PipelineState) => PipelineState) => {
  storeState = fn(storeState);
  persistState(storeState);
  listeners.forEach((l) => l());
};

export const usePipelineStore = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

export const statusOfProspect = (p: Prospect) => storeState.status[p.id] || p.status;

export const moveProspectTo = (id: string, to: string) => {
  mutate((prev) => {
    const prospect = getBaseProspects().find((p) => p.id === id);
    if (!prospect) return prev;
    const from = prev.status[id] || prospect.status;
    if (from === to) return prev;
    return {
      ...prev,
      status: { ...prev.status, [id]: to },
      activity: {
        ...prev.activity,
        [id]: [
          { id: `${Date.now()}`, text: `Movido de ${STATUS_LABELS[from]} a ${STATUS_LABELS[to]}`, at: nowLabel(), author: 'Boris' },
          ...(prev.activity[id] || []),
        ],
      },
    };
  });
};

export const addProspectComment = (prospectId: string, text: string) => {
  mutate((prev) => ({
    ...prev,
    comments: {
      ...prev.comments,
      [prospectId]: [
        { id: `${Date.now()}`, author: 'Boris', text, at: nowLabel() },
        ...(prev.comments[prospectId] || []),
      ],
    },
  }));
};

export const deleteProspectComment = (prospectId: string, commentId: string) => {
  mutate((prev) => ({
    ...prev,
    comments: {
      ...prev.comments,
      [prospectId]: (prev.comments[prospectId] || []).filter((c) => c.id !== commentId),
    },
  }));
};
