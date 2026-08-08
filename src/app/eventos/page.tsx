'use client';

import { useState } from 'react';
import { Calendar, MapPin, FileText, X, Mail, Link2, Smartphone } from 'lucide-react';
import { eventos, postEventSequences, prospects } from '@/lib/mockData';
import { EventAttendee } from '@/lib/types';

const statusColors: Record<string, string> = {
  invited: 'badge-new', confirmed: 'badge-meeting', attended: 'badge-closed', declined: 'badge-contacted',
};
const statusLabels: Record<string, string> = {
  invited: 'Invitado', confirmed: 'Confirmado', attended: 'Asistió', declined: 'Rechazó',
};
const eventStatusColors: Record<string, string> = {
  planning: 'badge-new', inviting: 'badge-contacted', confirmed: 'badge-meeting', completed: 'badge-closed',
};
const eventStatusLabels: Record<string, string> = {
  planning: 'Planificación', inviting: 'Invitando', confirmed: 'Confirmado', completed: 'Realizado',
};

export default function EventosPage() {
  const [activeEvent, setActiveEvent] = useState(eventos[0]);
  const [showDossier, setShowDossier] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'attendees' | 'dossiers' | 'postevent'>('attendees');

  const availableProspects = prospects.filter(
    p => !activeEvent.attendees.find(a => a.prospectId === p.id)
  ).slice(0, 6);

  const sequence = postEventSequences.find(s => s.eventId === activeEvent.id);

  const generateDossier = (attendee: EventAttendee) => {
    setShowDossier(attendee.prospectId);
  };

  return (
    <div className="p-8 fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-1">Eventos & Desayunos B2B</h1>
        <p className="text-text-secondary">Orquestador de eventos ejecutivos y seguimiento post-evento</p>
      </div>

      {/* Selector de evento */}
      <div className="flex gap-4 mb-6">
        {eventos.map(ev => (
          <button
            key={ev.id}
            className={`btn-${activeEvent.id === ev.id ? 'primary' : 'secondary'} text-sm`}
            onClick={() => { setActiveEvent(ev); setShowDossier(null); }}
          >
            {ev.name}
          </button>
        ))}
        <button className="btn-secondary text-sm border-dashed">+ Nuevo evento</button>
      </div>

      {/* Evento header */}
      <div className="card-nx mb-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-2">{activeEvent.name}</h2>
            <div className="flex items-center gap-4 text-sm text-text-secondary">
              <span className="flex items-center gap-1.5"><Calendar size={14} /> {activeEvent.date} · {activeEvent.time}</span>
              <span className="flex items-center gap-1.5"><MapPin size={14} /> {activeEvent.location}</span>
              <span className={`badge ${eventStatusColors[activeEvent.status]}`}>{eventStatusLabels[activeEvent.status]}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-sm text-text-secondary">Asistentes</div>
            <div className="text-3xl font-bold text-text-primary">{activeEvent.attendees.length}/{activeEvent.targetCount}</div>
          </div>
        </div>
        <div className="text-sm text-text-secondary bg-bg-primary p-3 rounded">
          <span className="font-medium text-text-primary">Tema:</span> {activeEvent.theme}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 mb-6 border-b border-border">
        {[
          { id: 'attendees' as const, label: 'Asistentes', count: activeEvent.attendees.length },
          { id: 'dossiers' as const, label: 'Dossiers Pre-Evento', count: activeEvent.attendees.filter(a => a.dossierGenerated).length },
          { id: 'postevent' as const, label: 'Secuencias Post-Evento', count: sequence?.steps.length || 0 },
        ].map(tab => (
          <button
            key={tab.id}
            className={`tab-nx ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label} ({tab.count})
          </button>
        ))}
      </div>

      {/* Contenido por tab */}
      {activeTab === 'attendees' && (
        <div>
          <div className="card-nx mb-6">
            <h3 className="font-bold text-text-primary mb-4">Asistentes ({activeEvent.attendees.length})</h3>
            <div className="space-y-2">
              {activeEvent.attendees.map(att => (
                <div key={att.prospectId} className="flex items-center justify-between p-3 bg-bg-elevated rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm" style={{ background: '#B91C33' }}>{att.initials}</div>
                    <div>
                      <div className="font-medium text-text-primary">{att.name}</div>
                      <div className="text-xs text-text-secondary">{att.title} · {att.company}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`badge ${statusColors[att.status]} text-xs`}>{statusLabels[att.status]}</span>
                    <button className="btn-secondary text-xs flex items-center gap-1" onClick={() => generateDossier(att)}><FileText size={12} /> Dossier</button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Agregar prospectos */}
          <div className="card-nx">
            <h3 className="font-bold text-text-primary mb-4">Agregar prospectos de la base</h3>
            <div className="space-y-2">
              {availableProspects.map(p => (
                <div key={p.id} className="flex items-center justify-between p-3 bg-bg-elevated rounded-lg opaci'ty-60 hover:opacity-100 cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center font-bold text-white text-xs" style={{ background: p.color === 'blue' ? '#B91C33' : p.color === 'green' ? '#10B981' : '#8B5CF6' }}>{p.initials}</div>
                    <div>
                      <div className="font-medium text-sm text-text-primary">{p.name}</div>
                      <div className="text-xs text-text-secondary">{p.title} · {p.company}</div>
                    </div>
                  </div>
                  <button className="btn-secondary text-xs">+ Invitar</button>
                </div>
              ))}
            </div>
          </div>

          {/* Dossier Modal (simplificado inline) */}
          {showDossier && (
            <div className="card-nx mt-6 border-border">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-text-primary flex items-center gap-2"><FileText size={18} className="text-text-secondary" /> Dossier Pre-Evento (1-Pager)</h3>
                <button className="text-text-secondary hover:text-text-primary" onClick={() => setShowDossier(null)} aria-label="Cerrar"><X size={18} /></button>
              </div>
              {(() => {
                const att = activeEvent.attendees.find(a => a.prospectId === showDossier);
                if (!att) return null;
                const prospect = prospects.find(p => p.id === showDossier);
                return (
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div className="bg-bg-elevated p-4 rounded">
                      <div className="font-bold text-text-primary mb-2">{att.name}</div>
                      <div className="text-text-secondary mb-1">{att.title}</div>
                      <div className="text-text-secondary mb-3">{att.company}</div>
                      <div className="text-xs text-text-tertiary">
                        {prospect?.industry} · {prospect?.employees} empleados · {prospect?.revenue}
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-bg-elevated p-3 rounded">
                        <div className="text-xs text-text-secondary mb-1">Última interacción</div>
                        <div className="text-text-primary">{prospect?.signals[0]}</div>
                      </div>
                      <div className="bg-bg-elevated p-3 rounded">
                        <div className="text-xs text-text-secondary mb-1">Noticias recientes</div>
                        <div className="text-text-primary">{prospect?.signals[1]}</div>
                      </div>
                      <div className="bg-bg-elevated p-3 rounded">
                        <div className="text-xs text-text-secondary mb-1">Score</div>
                        <span className={`score-${prospect && prospect.score >= 80 ? 'high' : prospect && prospect.score >= 50 ? 'medium' : 'low'}`}>{prospect?.score}</span>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </div>
      )}

      {activeTab === 'postevent' && sequence && (
        <div className="card-nx">
          <h3 className="font-bold text-text-primary mb-4">Secuencia Post-Evento · {activeEvent.name}</h3>
          <div className="space-y-3">
            {sequence.steps.map((step, i) => (
              <div key={i} className="p-4 bg-bg-elevated rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-accent-blue rounded-full flex items-center justify-center font-bold text-white text-sm">D+{step.day}</div>
                    <div>
                      <div className="font-medium text-text-primary">{step.action}</div>
                      <div className="text-xs text-text-secondary flex items-center gap-1.5">
                        {step.channel === 'email' ? <><Mail size={12} /> Email</> : step.channel === 'linkedin' ? <><Link2 size={12} /> LinkedIn</> : <><Smartphone size={12} /> WhatsApp</>}
                      </div>
                    </div>
                  </div>
                  <span className={`badge ${step.status === 'pending' ? 'badge-new' : 'badge-closed'}`}>{step.status === 'pending' ? 'Pendiente' : 'Enviado'}</span>
                </div>
                <div className="text-xs text-text-tertiary mt-2 p-2 bg-bg-primary rounded italic">{step.template}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'dossiers' && (
        <div className="card-nx">
          <div className="text-center py-8 text-text-secondary">
            Selecciona la pestaña &quot;Asistentes&quot; y haz click en &quot;Dossier&quot; en cada invitado para generar su ficha pre-evento.
          </div>
        </div>
      )}
    </div>
  );
}
