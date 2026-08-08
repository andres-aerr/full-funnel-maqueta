import { useSyncExternalStore } from 'react';

export interface Seguimiento {
  id: string;
  prospectId: string | null;
  prospectName: string;
  initials: string;
  color: string;
  company: string;
  title: string;
  action: string;
  actionColor: string;
  dueLabel: string;
  dueISO: string;
  priority: 'urgente' | 'alta' | 'normal';
  status: 'pendiente' | 'completado';
  notes: string;
}

export const ACTION_PALETTE = ['#3B82F6', '#10B981', '#8B5CF6', '#F59E0B', '#14B8A6', '#38BDF8', '#F472B6', '#A3E635'];

export const todayISO = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const hoy = todayISO();

const seed: Seguimiento[] = [
  {
    id: '1', prospectId: '1', prospectName: 'María Torres', initials: 'MT', color: 'blue',
    company: 'Minera Los Andes', title: 'Gerenta de Comunicaciones',
    action: 'Enviar follow-up por LinkedIn', actionColor: '#3B82F6',
    dueLabel: 'Hoy', dueISO: hoy,
    priority: 'urgente', status: 'pendiente',
    notes: 'Entrevistada en Diario Financiero sobre liderazgo en minería. Toca mover a reunión.',
  },
  {
    id: '2', prospectId: '2', prospectName: 'Juan Pérez', initials: 'JP', color: 'green',
    company: 'Constructora Salfa', title: 'Director',
    action: 'Confirmar reunión para la próxima semana', actionColor: '#10B981',
    dueLabel: 'Mañana', dueISO: '2026-08-04',
    priority: 'alta', status: 'pendiente',
    notes: 'Nuevo suscriptor del newsletter. Señal fuerte de interés.',
  },
  {
    id: '3', prospectId: '6', prospectName: 'Sandra Vargas', initials: 'SV', color: 'green',
    company: 'BCI', title: 'Gerente de Asuntos Corporativos',
    action: 'Enviar propuesta comercial', actionColor: '#8B5CF6',
    dueLabel: 'Vie · 7 ago', dueISO: '2026-08-07',
    priority: 'alta', status: 'pendiente',
    notes: 'Ya tuvimos reunión. Quedó en recibir propuesta. Competidor directo: MGA está intentando entrar.',
  },
  {
    id: '4', prospectId: '3', prospectName: 'Ana Gómez', initials: 'AG', color: 'purple',
    company: 'Retail Falabella', title: 'VP Marketing',
    action: 'Preparar Pre-Meeting Brief', actionColor: '#F59E0B',
    dueLabel: 'Mar · 5 ago', dueISO: '2026-08-05',
    priority: 'normal', status: 'pendiente',
    notes: 'Reunión agendada. Preparar brief con actividad pública reciente y hito del cambio de CEO.',
  },
  {
    id: '5', prospectId: '5', prospectName: 'Laura Rodríguez', initials: 'LR', color: 'red',
    company: 'ENEL Chile', title: 'Directora de Comunicaciones',
    action: 'Primer contacto — mensaje inicial', actionColor: '#14B8A6',
    dueLabel: 'Mié · 12 ago', dueISO: '2026-08-12',
    priority: 'normal', status: 'pendiente',
    notes: 'ENEL activo en X sobre renovables. Cliente identificado de MGA. Ventana si hay insatisfacción.',
  },
  {
    id: '6', prospectId: '4', prospectName: 'Carlos Muñoz', initials: 'CM', color: 'amber',
    company: 'BancoEstado', title: 'Gerente General',
    action: 'Segundo follow-up (han pasado 10 días)', actionColor: '#38BDF8',
    dueLabel: 'Vie · 14 ago', dueISO: '2026-08-14',
    priority: 'normal', status: 'pendiente',
    notes: 'Primer mensaje enviado sin respuesta. Evaluar si vale un segundo intento o pausar.',
  },
  {
    id: '7', prospectId: '8', prospectName: 'Roberto Silva', initials: 'RS', color: 'purple',
    company: 'Entel', title: 'VP Corporativo',
    action: 'Seguimiento de reunión — enviar material', actionColor: '#F472B6',
    dueLabel: 'Mié · 19 ago', dueISO: '2026-08-19',
    priority: 'normal', status: 'pendiente',
    notes: 'Interesado en transformación digital. Enviar caso de éxito del sector telecom.',
  },
  {
    id: '8', prospectId: '7', prospectName: 'Felipe Martínez', initials: 'FM', color: 'blue',
    company: 'Cencosud', title: 'Gerente de Comunicaciones',
    action: 'Confirmar agenda de reunión', actionColor: '#A3E635',
    dueLabel: 'Mié · 26 ago', dueISO: '2026-08-26',
    priority: 'normal', status: 'pendiente',
    notes: 'Nuevo suscriptor del newsletter. Confirmar fecha y preparar brief.',
  },
];

let store: Seguimiento[] = seed;
let hydrated = false;
const listeners = new Set<() => void>();

const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => { listeners.delete(cb); };
};

const getSnapshot = () => {
  if (!hydrated && typeof window !== 'undefined') {
    try {
      const raw = localStorage.getItem('nexus-seguimientos-v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) store = parsed;
      }
    } catch { /* ignore */ }
    hydrated = true;
  }
  return store;
};

const getServerSnapshot = () => seed;

const emit = () => {
  try { localStorage.setItem('nexus-seguimientos-v1', JSON.stringify(store)); } catch { /* ignore */ }
  listeners.forEach((l) => l());
};

export const useSeguimientos = () => useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

export const toggleSeguimiento = (id: string) => {
  store = store.map((s) => (s.id === id ? { ...s, status: s.status === 'pendiente' ? 'completado' : 'pendiente' } : s));
  emit();
};

export const addSeguimiento = (data: Omit<Seguimiento, 'id' | 'status'>) => {
  const nuevo: Seguimiento = { ...data, id: `s-${Date.now()}`, status: 'pendiente' };
  store = [nuevo, ...store];
  emit();
};

export const updateSeguimiento = (id: string, patch: Partial<Seguimiento>) => {
  store = store.map((s) => (s.id === id ? { ...s, ...patch } : s));
  emit();
};

export const deleteSeguimiento = (id: string) => {
  store = store.filter((s) => s.id !== id);
  emit();
};

export const resumenSeguimientos = (list: Seguimiento[]) => {
  const pendientes = list.filter((s) => s.status === 'pendiente');
  const hoy = todayISO();
  return {
    pendientes: pendientes.length,
    urgentes: pendientes.filter((s) => s.priority === 'urgente').length,
    urgentesHoy: pendientes.filter((s) => s.priority === 'urgente' && s.dueISO === hoy).length,
    completados: list.filter((s) => s.status === 'completado').length,
    pendientesHoy: pendientes.filter((s) => s.dueISO === hoy),
  };
};
