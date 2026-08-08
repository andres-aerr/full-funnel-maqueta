'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  DndContext, DragOverlay, closestCorners, PointerSensor, useSensor, useSensors,
  useDraggable, useDroppable, type DragStartEvent, type DragEndEvent,
} from '@dnd-kit/core';
import { restrictToWindowEdges } from '@dnd-kit/modifiers';
import {
  X, MessageSquare, MapPin, Mail, Phone, Globe, Building2, Users, DollarSign,
  Sparkles, Trash2, AtSign, Camera, Clock, Briefcase, UserRound, RefreshCw,
  CheckCircle2, AlertCircle, Plus,
} from 'lucide-react';
import { Prospect } from '@/lib/types';
import {
  STATUSES, STATUS_LABELS, usePipelineStore, moveProspectTo, addProspectComment, deleteProspectComment,
} from '@/lib/pipelineStore';
import { useProspectos, getBaseProspects } from '@/lib/prospectosStore';
import { useNotas, addNotaPersonal, deleteNotaPersonal } from '@/lib/notasStore';
import { useCriterios } from '@/lib/criteriosStore';
import { calcularScore } from '@/lib/scoreCriterios';

const sourceMap: Record<string, string> = {
  web: 'Web pública', newsletter: 'Newsletter', evento: 'Evento', competencia: 'Web', manual: 'Manual',
};
const colorMap: Record<string, string> = {
  blue: '#B91C33', green: '#10B981', purple: '#8B5CF6', amber: '#F59E0B', red: '#EF4444', gray: '#64748B',
};

const getScoreClass = (s: number) => (s >= 80 ? 'score-high' : s >= 50 ? 'score-medium' : 'score-low');

const AUTHOR_COLORS: Record<string, string> = { Boris: '#3B82F6', 'Agustín': '#10B981', Rodrigo: '#8B5CF6' };

function AutorAvatar({ author }: { author?: string }) {
  if (!author) return null;
  const initial = author.charAt(0).toUpperCase();
  const bg = AUTHOR_COLORS[author] || '#64748B';
  return (
    <span className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold text-white shrink-0" style={{ background: bg }}>
      {initial}
    </span>
  );
}

function Completitud({ ok }: { ok: boolean }) {
  return ok
    ? <span title="Completo"><CheckCircle2 size={13} className="text-accent-green shrink-0" /></span>
    : <span title="Agregar"><Plus size={13} className="text-text-tertiary shrink-0" /></span>;
}

function PipelineCard({ prospect, commentCount = 0, dragging = false, overlay = false, score }: {
  prospect: Prospect; commentCount?: number; dragging?: boolean; overlay?: boolean; score?: number;
}) {
  const scoreFinal = score ?? prospect.score;
  return (
    <div className={`kanban-card ${dragging ? 'dragging' : ''} ${overlay ? 'shadow-2xl border-accent-muted/60 cursor-grabbing' : ''}`}>
      <div className="flex items-center gap-2.5 mb-2">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0" style={{ background: colorMap[prospect.color] || '#64748B' }}>
          {prospect.initials}
        </div>
        <div className="min-w-0">
          <div className="font-semibold text-[13px] text-text-primary truncate">{prospect.name}</div>
          <div className="text-[11px] text-text-secondary truncate">{prospect.title} · {prospect.company}</div>
        </div>
      </div>

      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className={getScoreClass(scoreFinal)}>{scoreFinal}</span>
          {scoreFinal !== prospect.score && (
            <span className="text-[10px] text-text-tertiary">base {prospect.score}</span>
          )}
        </div>
        <span className={`source-tag source-${prospect.sources[0]}`}>{sourceMap[prospect.sources[0]]}</span>
      </div>

      <div className="flex items-center justify-between text-[10px] text-text-tertiary border-t border-border pt-1.5">
        <span className="flex items-center gap-1">
          <MessageSquare size={10} /> {commentCount} {commentCount === 1 ? 'nota' : 'notas'}
        </span>
        <span className="flex items-center gap-1"><Clock size={10} /> {prospect.lastActivity}</span>
      </div>
    </div>
  );
}

function DraggableCard({ prospect, commentCount, onOpen, score }: {
  prospect: Prospect; commentCount: number; onOpen: (id: string) => void; score: number;
}) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id: prospect.id });
  return (
    <div
      ref={setNodeRef}
      style={transform ? { transform: `translate3d(${transform.x}px, ${transform.y}px, 0)` } : undefined}
      {...listeners}
      {...attributes}
      onClick={() => onOpen(prospect.id)}
      className={isDragging ? 'relative z-10' : ''}
    >
      <PipelineCard prospect={prospect} commentCount={commentCount} dragging={isDragging} score={score} />
    </div>
  );
}

function Column({ status, label, leads, commentCounts, onOpen, scores }: {
  status: string; label: string; leads: Prospect[]; commentCounts: Record<string, number>; onOpen: (id: string) => void; scores: Record<string, number>;
}) {
  const { setNodeRef, isOver } = useDroppable({ id: status });
  return (
    <div ref={setNodeRef} className={`kanban-column shrink-0 ${isOver ? 'drag-over' : ''}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-text-primary text-sm">{label}</h3>
        <span className="text-xs px-2 py-0.5 rounded-full bg-bg-primary border border-border text-text-secondary">{leads.length}</span>
      </div>
      {leads.length === 0 ? (
        <div className="p-4 rounded-lg border border-dashed border-border text-center text-xs text-text-tertiary">
          Arrastra un contacto aquí
        </div>
      ) : (
        <div className="space-y-2">
          {leads.map((p) => (
            <DraggableCard key={p.id} prospect={p} commentCount={commentCounts[p.id] || 0} onOpen={onOpen} score={scores[p.id] ?? p.score} />
          ))}
        </div>
      )}
    </div>
  );
}

function StaticColumn({ label, leads, commentCounts, onOpen, scores }: {
  label: string; leads: Prospect[]; commentCounts: Record<string, number>; onOpen: (id: string) => void; scores: Record<string, number>;
}) {
  return (
    <div className="kanban-column shrink-0">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-text-primary text-sm">{label}</h3>
        <span className="text-xs px-2 py-0.5 rounded-full bg-bg-primary border border-border text-text-secondary">{leads.length}</span>
      </div>
      {leads.length === 0 ? (
        <div className="p-4 rounded-lg border border-dashed border-border text-center text-xs text-text-tertiary">
          Arrastra un contacto aquí
        </div>
      ) : (
        <div className="space-y-2">
          {leads.map((p) => (
            <div key={p.id} className="cursor-pointer" onClick={() => onOpen(p.id)}>
              <PipelineCard prospect={p} commentCount={commentCounts[p.id] || 0} score={scores[p.id] ?? p.score} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function PipelinePage() {
  const state = usePipelineStore();
  useProspectos();
  const criterios = useCriterios();
  const baseProspects = getBaseProspects();
  const [activeId, setActiveId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [commentDraft, setCommentDraft] = useState('');
  const [notaDraft, setNotaDraft] = useState('');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 0);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const t = setTimeout(() => {
      const id = new URLSearchParams(window.location.search).get('prospecto');
      if (id) setSelectedId(id);
    }, 0);
    return () => clearTimeout(t);
  }, [mounted]);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 6 } }));

  useEffect(() => {
    if (!selectedId) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedId(null);
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [selectedId]);

  const statusOf = (p: Prospect) => state.status[p.id] || p.status;

  const commentCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const [id, items] of Object.entries(state.comments)) counts[id] = items.length;
    return counts;
  }, [state.comments]);

  const columns = STATUSES.map((s) => ({
    status: s,
    label: STATUS_LABELS[s],
    leads: baseProspects.filter((p) => statusOf(p) === s),
  }));

  const scores = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of baseProspects) map[p.id] = calcularScore(p, criterios);
    return map;
  }, [baseProspects, criterios]);

  const activeLeads = baseProspects.filter((p) => !['cerrado', 'descartado'].includes(statusOf(p))).length;
  const totalComments = Object.values(state.comments).reduce((sum, items) => sum + items.length, 0);

  const activeProspect = activeId ? baseProspects.find((p) => p.id === activeId) : null;
  const selectedProspect = selectedId ? baseProspects.find((p) => p.id === selectedId) : null;
  const selectedStatus = selectedProspect ? statusOf(selectedProspect) : '';

  const moveTo = moveProspectTo;

  const handleDragStart = (e: DragStartEvent) => setActiveId(String(e.active.id));
  const handleDragEnd = (e: DragEndEvent) => {
    setActiveId(null);
    if (!e.over) return;
    const id = String(e.active.id);
    const to = String(e.over.id);
    if ((STATUSES as readonly string[]).includes(to)) moveTo(id, to);
  };

  const addComment = () => {
    if (!selectedId || !commentDraft.trim()) return;
    addProspectComment(selectedId, commentDraft.trim());
    setCommentDraft('');
  };

  const addNota = () => {
    if (!selectedId || !notaDraft.trim()) return;
    addNotaPersonal(selectedId, notaDraft.trim());
    setNotaDraft('');
  };

  const deleteComment = deleteProspectComment;

  const notas = useNotas();
  const notasProspecto = selectedId ? notas[selectedId] || [] : [];

  const statusBadgeClass = (s: string) =>
    s === 'nuevo' ? 'badge-new' : s === 'contactado' ? 'badge-contacted' : s === 'reunion' ? 'badge-meeting' : s === 'propuesta' ? 'badge-proposal' : s === 'cerrado' ? 'badge-closed' : 'badge-discarded';

  return (
    <div className="p-8 fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-1">Pipeline</h1>
        <p className="text-text-secondary">{activeLeads} leads activos · {baseProspects.length} en embudo · {totalComments} notas</p>
      </div>

      {mounted ? (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCorners}
          modifiers={[restrictToWindowEdges]}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <div className="flex gap-4 overflow-x-auto pb-6 kanban-scroll">
            {columns.map((col) => (
              <Column key={col.status} status={col.status} label={col.label} leads={col.leads} commentCounts={commentCounts} onOpen={setSelectedId} scores={scores} />
            ))}
          </div>
          <DragOverlay>
            {activeProspect && <PipelineCard prospect={activeProspect} commentCount={commentCounts[activeProspect.id] || 0} overlay score={scores[activeProspect.id] ?? activeProspect.score} />}
          </DragOverlay>
        </DndContext>
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-6 kanban-scroll">
          {columns.map((col) => (
            <StaticColumn key={col.status} label={col.label} leads={col.leads} commentCounts={commentCounts} onOpen={setSelectedId} scores={scores} />
          ))}
        </div>
      )}

      {/* Modal de detalle */}
      {selectedProspect && (
        <div className="modal-overlay" onClick={() => setSelectedId(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="p-6 border-b border-border">
              <div className="flex items-start justify-between mb-5">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-white" style={{ background: colorMap[selectedProspect.color] || '#64748B' }}>
                    {selectedProspect.initials}
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-text-primary">{selectedProspect.name}</h2>
                    <div className="text-sm text-text-secondary">{selectedProspect.title}</div>
                    <div className="text-sm text-text-tertiary">{selectedProspect.company} · {selectedProspect.industry}</div>
                  </div>
                </div>
                <button className="text-text-secondary hover:text-text-primary" onClick={() => setSelectedId(null)} aria-label="Cerrar">
                  <X size={20} />
                </button>
              </div>
              <div className="flex items-center gap-3">
                <span className={getScoreClass(selectedProspect.score)}>{selectedProspect.score}</span>
                <span className={`badge ${statusBadgeClass(selectedStatus)}`}>
                  {STATUS_LABELS[selectedStatus]}
                </span>
                <select
                  className="w-44 ml-auto text-sm"
                  value={selectedStatus}
                  onChange={(e) => moveTo(selectedProspect.id, e.target.value)}
                >
                  {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
                </select>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Aviso de actualización de perfil */}
              {selectedProspect.profileUpdate && (
                <div className="p-3 bg-accent-amber/10 border border-accent-amber/30 rounded-lg flex items-start gap-2">
                  <RefreshCw size={16} className="text-accent-amber mt-0.5 shrink-0" />
                  <div className="text-sm text-text-secondary">
                    <span className="font-medium text-accent-amber">Perfil actualizado</span>
                    {' · '}{selectedProspect.profileUpdate}
                  </div>
                </div>
              )}

              {/* Datos de contacto */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary mb-3">Datos de contacto</h3>
                <div className="grid grid-cols-2 gap-3">
                  {selectedProspect.industry && (
                    <div className="flex items-center gap-2 text-sm text-text-secondary">
                      <Building2 size={14} className="text-text-tertiary shrink-0" /> {selectedProspect.industry}
                    </div>
                  )}
                  {selectedProspect.employees && (
                    <div className="flex items-center gap-2 text-sm text-text-secondary">
                      <Users size={14} className="text-text-tertiary shrink-0" /> {selectedProspect.employees.toLocaleString()} empleados
                    </div>
                  )}
                  {selectedProspect.revenue && (
                    <div className="flex items-center gap-2 text-sm text-text-secondary">
                      <DollarSign size={14} className="text-text-tertiary shrink-0" /> {selectedProspect.revenue}
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <MapPin size={14} className="text-text-tertiary shrink-0" /> {selectedProspect.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <Mail size={14} className="text-text-tertiary shrink-0" />
                    {selectedProspect.email ? selectedProspect.email : <span className="text-text-tertiary italic">Correo no disponible</span>}
                    <Completitud ok={!!selectedProspect.email} />
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <Phone size={14} className="text-text-tertiary shrink-0" />
                    {selectedProspect.phone ? selectedProspect.phone : <span className="text-text-tertiary italic">Teléfono no disponible</span>}
                    <Completitud ok={!!selectedProspect.phone} />
                  </div>
                  <div className="flex items-center gap-2 text-sm text-text-secondary">
                    <Briefcase size={14} className="text-text-tertiary shrink-0" />
                    {selectedProspect.linkedin ? (
                      <a href={`https://${selectedProspect.linkedin}`} target="_blank" rel="noreferrer" className="hover:text-text-primary hover:underline">LinkedIn</a>
                    ) : (
                      <span className="text-text-tertiary italic">LinkedIn no disponible</span>
                    )}
                    <Completitud ok={!!selectedProspect.linkedin} />
                  </div>
                  {selectedProspect.socials && (
                    <div className="flex items-center gap-3 text-sm text-text-secondary">
                      {selectedProspect.socials.x && (
                        <a href={`https://${selectedProspect.socials.x}`} target="_blank" rel="noreferrer" className="hover:text-text-primary transition-colors" title="X / Twitter"><AtSign size={14} /></a>
                      )}
                      {selectedProspect.socials.instagram && (
                        <a href={`https://${selectedProspect.socials.instagram}`} target="_blank" rel="noreferrer" className="hover:text-text-primary transition-colors" title="Instagram"><Camera size={14} /></a>
                      )}
                      {selectedProspect.socials.web && (
                        <a href={`https://${selectedProspect.socials.web}`} target="_blank" rel="noreferrer" className="hover:text-text-primary transition-colors" title="Sitio web"><Globe size={14} /></a>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Señales */}
              {selectedProspect.signals.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary mb-3">Señales detectadas</h3>
                  <ul className="space-y-2">
                    {selectedProspect.signals.map((sig, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                        <Sparkles size={14} className="text-accent-muted mt-0.5 shrink-0" />
                        <span>{sig}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tags */}
              {selectedProspect.tags.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary mb-3">Tags</h3>
                  <div className="flex gap-2 flex-wrap">
                    {selectedProspect.tags.map((t) => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-bg-primary border border-border text-text-secondary">{t}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Bio */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary mb-3">Perfil</h3>
                <p className="text-sm text-text-secondary leading-relaxed">{selectedProspect.bio}</p>
              </div>

              {/* Intereses detectados por IA */}
              {selectedProspect.interests && selectedProspect.interests.length > 0 && (
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary mb-3">Intereses detectados por IA</h3>
                  <div className="flex gap-2 flex-wrap mb-2">
                    {selectedProspect.interests.map((i) => (
                      <span key={i.label} className={`text-xs px-2.5 py-1 rounded-full border border-border ${i.confidence === 'Alta' ? 'bg-accent-green/15 text-accent-green' : i.confidence === 'Media' ? 'bg-accent-amber/10 text-accent-amber' : 'bg-bg-primary text-text-secondary'}`}>
                        {i.label}
                      </span>
                    ))}
                  </div>
                  <div className="text-[11px] text-text-tertiary flex items-center gap-1.5">
                    <Sparkles size={11} className="text-accent-muted" />
                    Detectado desde redes sociales (X, Instagram) · Nivel de confianza Media
                  </div>
                </div>
              )}

              {/* Notas personales */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary flex items-center gap-1.5">
                    <UserRound size={13} className="text-accent-green" /> Notas personales
                  </h3>
                  <span className="text-xs text-text-tertiary">{notasProspecto.length}</span>
                </div>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    placeholder='"Le gusta jugar golf", "su hijo va al colegio X"...'
                    value={notaDraft}
                    onChange={(e) => setNotaDraft(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addNota()}
                  />
                  <button className="btn-secondary whitespace-nowrap text-sm" onClick={addNota}>Agregar</button>
                </div>
                {notasProspecto.length === 0 ? (
                  <div className="text-sm text-text-tertiary bg-bg-primary rounded-lg p-4 text-center">
                    Datos personales que alimentan la relación — no se pierden.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {notasProspecto.map((n) => (
                      <div key={n.id} className="p-3 bg-bg-elevated rounded-lg border-l-2 border-accent-green">
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-sm text-text-primary">{n.author}</span>
                            <span className="text-[11px] text-text-tertiary">{n.at}</span>
                          </div>
                          <button className="text-text-tertiary hover:text-urgent transition-colors" onClick={() => deleteNotaPersonal(selectedProspect.id, n.id)} aria-label="Eliminar nota personal">
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <div className="text-sm text-text-secondary">{n.text}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Comentarios */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary">Comentarios y notas</h3>
                  <span className="text-xs text-text-tertiary">{(state.comments[selectedProspect.id] || []).length}</span>
                </div>
                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    placeholder="Deja una nota útil sobre este contacto..."
                    value={commentDraft}
                    onChange={(e) => setCommentDraft(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addComment()}
                  />
                  <button className="btn-secondary whitespace-nowrap text-sm" onClick={addComment}>Agregar nota</button>
                </div>
                {(state.comments[selectedProspect.id] || []).length === 0 ? (
                  <div className="text-sm text-text-tertiary bg-bg-primary rounded-lg p-4 text-center">
                    Sin notas todavía. Agrega contexto valioso para el equipo.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {(state.comments[selectedProspect.id] || []).map((c) => (
                      <div key={c.id} className="p-3 bg-bg-elevated rounded-lg">
                        <div className="flex items-center justify-between mb-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-sm text-text-primary">{c.author}</span>
                            <span className="text-[11px] text-text-tertiary">{c.at}</span>
                          </div>
                          <button className="text-text-tertiary hover:text-urgent transition-colors" onClick={() => deleteComment(selectedProspect.id, c.id)} aria-label="Eliminar nota">
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <div className="text-sm text-text-secondary">{c.text}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Actividad */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary mb-3">Actividad</h3>
                {(state.activity[selectedProspect.id] || []).length === 0 ? (
                  <div className="text-sm text-text-tertiary">Sin actividad registrada.</div>
                ) : (
                  <div className="space-y-2">
                    {(state.activity[selectedProspect.id] || []).map((a) => (
                      <div key={a.id} className="flex items-center gap-2 text-sm text-text-secondary">
                        <AutorAvatar author={a.author} />
                        <span>{a.text}</span>
                        <span className="text-[11px] text-text-tertiary ml-auto shrink-0">{a.at}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
