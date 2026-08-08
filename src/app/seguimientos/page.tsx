'use client';

import { useState } from 'react';
import {
  ClipboardList, Calendar, X, Clock, CheckCircle2, PartyPopper, Check, Pin, FileText, Pencil, Trash2, Plus,
} from 'lucide-react';
import { prospects } from '@/lib/mockData';
import {
  useSeguimientos, toggleSeguimiento, addSeguimiento, updateSeguimiento, deleteSeguimiento,
  resumenSeguimientos, todayISO, ACTION_PALETTE, type Seguimiento,
} from '@/lib/seguimientosStore';

interface SeguimientoForm {
  prospectId: string;
  action: string;
  dueISO: string;
  priority: 'urgente' | 'alta' | 'normal';
  notes: string;
}

const ANIO = 2026;
const MES = 8;
const DIAS_SEMANA = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

const getDiasMes = () => {
  const total = new Date(ANIO, MES, 0).getDate();
  const offset = (new Date(ANIO, MES - 1, 1).getDay() + 6) % 7;
  const celdas: (number | null)[] = [...Array(offset).fill(null)];
  for (let d = 1; d <= total; d++) celdas.push(d);
  while (celdas.length % 7 !== 0) celdas.push(null);
  return celdas;
};

const formatDue = (iso: string) => {
  if (iso === todayISO()) return 'Hoy';
  const [, m, d] = iso.split('-');
  const meses = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  return `${d} ${meses[Number(m) - 1]}`;
};

const HOY = todayISO();

export default function SeguimientosPage() {
  const seguimientos = useSeguimientos();
  const [view, setView] = useState<'lista' | 'calendario'>('lista');
  const [filter, setFilter] = useState<'todos' | 'pendiente' | 'completado'>('pendiente');
  const [dateFilter, setDateFilter] = useState<'todos' | 'hoy' | 'semana' | 'mes'>('todos');
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [modal, setModal] = useState<null | { mode: 'add' } | { mode: 'edit'; seg: Seguimiento }>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [form, setForm] = useState<SeguimientoForm>({
    prospectId: '1', action: '', dueISO: todayISO(), priority: 'normal', notes: '',
  });

  const resumen = resumenSeguimientos(seguimientos);
  const urgenteHoy = resumen.pendientesHoy.find((s) => s.priority === 'urgente');

  const toggleStatus = (id: string) => toggleSeguimiento(id);

  const getDayNumber = (iso: string) => parseInt(iso.split('-')[2], 10);

  const filtered = seguimientos.filter((s) => {
    if (filter === 'todos' ? false : s.status !== filter) return false;
    if (selectedDay !== null && view === 'calendario') return getDayNumber(s.dueISO) === selectedDay;
    if (dateFilter === 'hoy') return s.dueISO === HOY;
    if (dateFilter === 'semana') {
      const d = getDayNumber(s.dueISO);
      return d >= 3 && d <= 9;
    }
    if (dateFilter === 'mes') return s.dueISO.startsWith('2026-08');
    return true;
  });

  const listaVisible = view === 'lista'
    ? filtered
    : selectedDay !== null
      ? filtered
      : seguimientos.filter((s) => (filter === 'todos' ? true : s.status === filter));

  const priorityBadge = (p: string) => {
    switch (p) {
      case 'urgente': return <span className="text-xs bg-urgent/20 text-urgent px-2 py-0.5 rounded-full font-medium">Urgente</span>;
      case 'alta': return <span className="text-xs bg-amber-500/20 text-amber-400 px-2 py-0.5 rounded-full font-medium">Alta</span>;
      default: return <span className="text-xs bg-slate-500/20 text-slate-400 px-2 py-0.5 rounded-full">Normal</span>;
    }
  };

  const celdas = getDiasMes();
  const seguimientosPorDia = (dia: number) => seguimientos.filter((s) => s.status === 'pendiente' && getDayNumber(s.dueISO) === dia);

  const openAdd = () => {
    setForm({ prospectId: '1', action: '', dueISO: todayISO(), priority: 'normal', notes: '' });
    setModal({ mode: 'add' });
  };

  const openEdit = (seg: Seguimiento) => {
    setForm({
      prospectId: seg.prospectId || '1',
      action: seg.action,
      dueISO: seg.dueISO,
      priority: seg.priority,
      notes: seg.notes,
    });
    setModal({ mode: 'edit', seg });
  };

  const saveForm = () => {
    if (!form.action.trim()) return;
    const p = prospects.find((x) => x.id === form.prospectId);
    const base = {
      prospectId: p ? p.id : null,
      prospectName: p ? p.name : 'Sin prospecto',
      initials: p ? p.initials : '—',
      color: p ? p.color : 'gray',
      company: p ? p.company : '—',
      title: p ? p.title : '—',
      action: form.action.trim(),
      dueISO: form.dueISO,
      dueLabel: formatDue(form.dueISO),
      priority: form.priority,
      notes: form.notes.trim(),
    };
    if (modal?.mode === 'edit') {
      updateSeguimiento(modal.seg.id, base);
    } else {
      addSeguimiento({ ...base, actionColor: ACTION_PALETTE[seguimientos.length % ACTION_PALETTE.length] });
    }
    setModal(null);
  };

  const handleDelete = (id: string) => {
    if (confirmDelete === id) {
      deleteSeguimiento(id);
      setConfirmDelete(null);
    } else {
      setConfirmDelete(id);
    }
  };

  return (
    <div className="p-8 fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-1">Seguimientos</h1>
        <p className="text-text-secondary">{resumen.pendientes} pendientes · {resumen.urgentes} urgentes · {resumen.completados} completados</p>
      </div>

      {/* Strip: Tu próximo movimiento */}
      <div className={`card-nx mb-6 ${urgenteHoy ? 'border-urgent/40 bg-urgent/5' : 'border-border'}`}>
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3 min-w-0">
            <span className={`status-dot ${urgenteHoy ? 'status-error' : 'status-running'}`} />
            <div className="min-w-0">
              <div className="text-xs font-semibold uppercase tracking-wide text-text-tertiary mb-0.5">Hoy · Tu próximo movimiento</div>
              {urgenteHoy ? (
                <div className="font-semibold text-text-primary truncate">
                  {urgenteHoy.prospectName} → {urgenteHoy.action}
                  <span className="ml-2 text-xs bg-urgent/20 text-urgent px-2 py-0.5 rounded-full font-medium">Urgente</span>
                </div>
              ) : (
                <div className="text-text-secondary">
                  {resumen.pendientesHoy.length > 0
                    ? `${resumen.pendientesHoy.length} pendiente(s) hoy · sin urgencias`
                    : 'Sin pendientes para hoy · planifica desde el calendario'}
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              <span className="text-xs px-2.5 py-1 rounded-full bg-bg-elevated border border-border text-text-secondary">{resumen.pendientes} pendientes</span>
              <span className={`text-xs px-2.5 py-1 rounded-full border ${resumen.urgentes > 0 ? 'bg-urgent/15 border-urgent/30 text-urgent' : 'bg-bg-elevated border-border text-text-secondary'}`}>{resumen.urgentes} urgentes</span>
              <span className="text-xs px-2.5 py-1 rounded-full bg-bg-elevated border border-border text-text-secondary">{resumen.completados} completados</span>
            </div>
            {urgenteHoy && (
              <button className="btn-primary text-sm" onClick={() => toggleStatus(urgenteHoy.id)}>
                <Check size={14} /> Marcar como hecho
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Vista: Lista | Calendario */}
      <div className="flex items-center gap-4 mb-6">
        <div className="flex gap-2">
          <button
            className={`btn-${view === 'lista' ? 'primary' : 'secondary'} text-sm`}
            onClick={() => { setView('lista'); setSelectedDay(null); }}
          >
            <span className="flex items-center gap-1.5"><ClipboardList size={14} /> Lista</span>
          </button>
          <button
            className={`btn-${view === 'calendario' ? 'primary' : 'secondary'} text-sm`}
            onClick={() => setView('calendario')}
          >
            <span className="flex items-center gap-1.5"><Calendar size={14} /> Calendario</span>
          </button>
        </div>
      </div>

      {/* CALENDARIO */}
      {view === 'calendario' && (
        <div className="card-nx mb-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-text-primary">Agosto 2026</h3>
            {selectedDay !== null && (
              <button className="btn-secondary text-xs flex items-center gap-1" onClick={() => setSelectedDay(null)}>
                <X size={12} /> Quitar filtro de día
              </button>
            )}
          </div>

          <div className="grid grid-cols-7 gap-1 mb-2">
            {DIAS_SEMANA.map((d) => (
              <div key={d} className="text-center text-xs font-semibold text-text-tertiary py-1">{d}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {celdas.map((dia, i) => {
              if (dia === null) return <div key={`e-${i}`} className="min-h-[72px] rounded-lg bg-transparent" />;
              const delDia = seguimientosPorDia(dia);
              const esHoy = HOY === `2026-08-${String(dia).padStart(2, '0')}`;
              const seleccionado = selectedDay === dia;
              return (
                <button
                  key={dia}
                  onClick={() => setSelectedDay(selectedDay === dia ? null : dia)}
                  className={`min-h-[72px] rounded-lg p-2 text-left transition-all border ${
                    seleccionado
                      ? 'bg-accent-blue/15 border-accent-blue'
                      : delDia.length > 0
                      ? 'bg-bg-elevated border-border hover:border-accent-blue/50'
                      : 'bg-transparent border-transparent hover:bg-bg-elevated'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-medium ${esHoy ? 'text-accent-blue font-bold' : 'text-text-secondary'}`}>{dia}</span>
                    {esHoy && <span className="text-[9px] text-accent-blue font-bold">HOY</span>}
                  </div>
                  <div className="mt-1.5 space-y-1">
                    {delDia.slice(0, 3).map((s) => (
                      <div key={s.id} className="flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: s.priority === 'urgente' ? '#DC2626' : s.priority === 'alta' ? '#F59E0B' : '#6B7280' }} />
                        <span className="text-[10px] text-text-primary truncate">{s.prospectName}</span>
                      </div>
                    ))}
                    {delDia.length > 3 && <div className="text-[10px] text-text-tertiary">+{delDia.length - 3} más</div>}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Filtros de estado */}
      <div className="flex gap-4 mb-6 flex-wrap">
        {(['pendiente', 'completado', 'todos'] as const).map((f) => (
          <button
            key={f}
            className={`btn-${filter === f ? 'primary' : 'secondary'} text-sm`}
            onClick={() => setFilter(f)}
          >
            {f === 'pendiente' ? (
              <span className="flex items-center gap-1.5"><Clock size={14} /> Pendientes</span>
            ) : f === 'completado' ? (
              <span className="flex items-center gap-1.5"><CheckCircle2 size={14} /> Completados</span>
            ) : (
              <span className="flex items-center gap-1.5"><ClipboardList size={14} /> Todos</span>
            )}
          </button>
        ))}

        {view === 'lista' && (
          <div className="ml-auto flex gap-2">
            {([['todos', 'Todas'], ['hoy', 'Hoy'], ['semana', 'Esta semana'], ['mes', 'Este mes']] as const).map(([val, label]) => (
              <button
                key={val}
                className={`btn-${dateFilter === val ? 'primary' : 'secondary'} text-sm`}
                onClick={() => setDateFilter(val)}
              >
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Subtítulo de lista */}
      {view === 'calendario' && selectedDay !== null && (
        <div className="mb-4">
          <h3 className="font-bold text-text-primary">Seguimientos del {selectedDay} de agosto</h3>
        </div>
      )}

      {/* Lista */}
      <div className="space-y-3">
        {listaVisible.length === 0 && (
          <div className="card-nx text-center py-12">
            <PartyPopper size={40} className="mx-auto mb-3 text-accent-green" />
            <div className="text-lg font-medium text-text-primary mb-1">¡Todo al día!</div>
            <div className="text-sm text-text-secondary">
              {selectedDay !== null ? 'No hay seguimientos para este día.' : 'No tienes seguimientos con este filtro.'}
            </div>
          </div>
        )}

        {listaVisible.map((seg) => (
          <div key={seg.id} className={`card-nx ${seg.priority === 'urgente' && seg.status === 'pendiente' ? 'border-urgent/40 bg-urgent/5' : ''} ${seg.status === 'completado' ? 'opacity-60' : ''}`}>
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4 flex-1">
                <button
                  className={`mt-1 w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${
                    seg.status === 'completado'
                      ? 'bg-accent-green border-accent-green'
                      : 'border-text-tertiary hover:border-accent-blue'
                  }`}
                  onClick={() => toggleStatus(seg.id)}
                  aria-label={seg.status === 'completado' ? 'Marcar como pendiente' : 'Marcar como completado'}
                >
                  {seg.status === 'completado' && <Check size={12} className="text-white" />}
                </button>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs text-white" style={{ background: seg.color === 'blue' ? '#B91C33' : seg.color === 'green' ? '#10B981' : seg.color === 'purple' ? '#8B5CF6' : '#F59E0B' }}>
                      {seg.initials}
                    </div>
                    {seg.prospectId ? (
                      <a
                        href={`/pipeline?prospecto=${seg.prospectId}`}
                        className={`font-medium text-text-primary hover:text-text-primary hover:underline ${seg.status === 'completado' ? 'line-through' : ''}`}
                      >
                        {seg.prospectName}
                      </a>
                    ) : (
                      <span className={`font-medium text-text-primary ${seg.status === 'completado' ? 'line-through' : ''}`}>{seg.prospectName}</span>
                    )}
                    <span className="text-sm text-text-secondary">· {seg.company}</span>
                    <span className="text-sm text-text-secondary">· {seg.title}</span>
                  </div>

                  <div className="ml-9">
                    <div className="flex items-center gap-3 mb-2 flex-wrap">
                      <span
                        className={`text-sm font-medium flex items-center gap-1.5 ${seg.status === 'completado' ? 'text-text-tertiary line-through' : ''}`}
                        style={seg.status === 'completado' ? undefined : { color: seg.actionColor }}
                      >
                        <Pin size={14} /> {seg.action}
                      </span>
                      <span className={`text-xs flex items-center gap-1 ${seg.priority === 'urgente' && seg.status === 'pendiente' ? 'text-urgent font-medium' : 'text-text-secondary'}`}>
                        <Calendar size={12} /> {seg.dueLabel}
                      </span>
                      {priorityBadge(seg.priority)}
                    </div>
                    {seg.notes && (
                      <div className="text-xs text-text-secondary bg-bg-elevated p-2 rounded flex items-start gap-1.5">
                        <FileText size={12} className="mt-0.5 shrink-0" /> {seg.notes}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0 ml-4">
                <button className="btn-secondary text-xs flex items-center gap-1" onClick={() => openEdit(seg)}><Pencil size={12} /> Editar</button>
                <button
                  className={`btn-secondary text-xs flex items-center gap-1 ${confirmDelete === seg.id ? 'border-urgent text-urgent' : ''}`}
                  onClick={() => handleDelete(seg.id)}
                  onMouseLeave={() => confirmDelete === seg.id && setConfirmDelete(null)}
                >
                  <Trash2 size={12} /> {confirmDelete === seg.id ? '¿Eliminar?' : ''}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Agregar seguimiento */}
      <div className="card-nx mt-6 border-dashed border-2 border-border hover:border-accent-blue cursor-pointer" onClick={openAdd}>
        <div className="text-center py-4">
          <div className="font-medium text-text-primary flex items-center justify-center gap-2"><Plus size={16} /> Agregar seguimiento manual</div>
          <div className="text-xs text-text-secondary mt-1">Programa un recordatorio para cualquier prospecto del pipeline</div>
        </div>
      </div>

      {/* Modal agregar/editar */}
      {modal && (
        <div className="modal-overlay" onClick={() => setModal(null)}>
          <div className="modal-card max-w-lg" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h3 className="font-bold text-text-primary">{modal.mode === 'add' ? 'Nuevo seguimiento' : 'Editar seguimiento'}</h3>
              <button className="text-text-secondary hover:text-text-primary" onClick={() => setModal(null)} aria-label="Cerrar"><X size={18} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm font-medium text-text-primary mb-2 block">Prospecto</label>
                <select value={form.prospectId} onChange={(e) => setForm({ ...form, prospectId: e.target.value })}>
                  {prospects.map((p) => (
                    <option key={p.id} value={p.id}>{p.name} · {p.company}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-text-primary mb-2 block">Acción</label>
                <input
                  type="text"
                  placeholder="Ej: Enviar follow-up por LinkedIn"
                  value={form.action}
                  onChange={(e) => setForm({ ...form, action: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-text-primary mb-2 block">Fecha</label>
                  <input
                    type="date"
                    value={form.dueISO}
                    onChange={(e) => setForm({ ...form, dueISO: e.target.value })}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-text-primary mb-2 block">Prioridad</label>
                  <select value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value as 'urgente' | 'alta' | 'normal' })}>
                    <option value="urgente">Urgente</option>
                    <option value="alta">Alta</option>
                    <option value="normal">Normal</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-text-primary mb-2 block">Nota</label>
                <textarea
                  rows={3}
                  placeholder="Contexto de la acción..."
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button className="btn-primary flex-1" onClick={saveForm}>
                  {modal.mode === 'add' ? <><Plus size={14} /> Crear seguimiento</> : <><Check size={14} /> Guardar cambios</>}
                </button>
                <button className="btn-secondary" onClick={() => setModal(null)}>Cancelar</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
