'use client';

import { useState } from 'react';
import { Smartphone, Newspaper, Info, AlertTriangle, Lightbulb, type LucideIcon } from 'lucide-react';
import { competitors, clientIntel } from '@/lib/mockData';

const signalConfig: Record<string, { icon: LucideIcon; label: string; className: string }> = {
  social: { icon: Smartphone, label: 'Actividad en redes', className: 'border-border bg-bg-elevated' },
  news: { icon: Newspaper, label: 'Prensa / noticia', className: 'border-accent-green/30 bg-green-500/5' },
  info: { icon: Info, label: 'Información', className: 'border-border bg-transparent' },
  crisis: { icon: AlertTriangle, label: 'Señal de crisis', className: 'border-urgent/25 bg-urgent/5' },
};

const statusConfig: Record<string, { label: string; dot: string; text: string }> = {
  ok: { label: 'Tranquilo', dot: 'status-running', text: 'text-accent-green' },
  attention: { label: 'En seguimiento', dot: 'status-connecting', text: 'text-accent-amber' },
  alert: { label: 'Requiere atención', dot: 'status-error', text: 'text-urgent' },
};

export default function IntelPage() {
  const [activeTab, setActiveTab] = useState<'competencia' | 'clientes'>('competencia');
  const totalSignals = competitors.reduce((sum, c) => sum + c.signalsThisWeek, 0);
  const clientesAlert = clientIntel.filter(c => c.status === 'alert').length;
  const clientesAttention = clientIntel.filter(c => c.status === 'attention').length;

  return (
    <div className="p-8 fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-1">Intel de Mercado</h1>
        <p className="text-text-secondary">
          Monitoreo de comunicación pública · X · Instagram · Google News · Web corporativa
        </p>
      </div>

      {/* Resumen */}
      <div className="grid grid-cols-3 gap-6 mb-6">
        <div className="card-nx">
          <div className="text-sm text-text-secondary mb-2">Señales de competencia</div>
          <div className="text-3xl font-bold text-text-primary mb-2">{totalSignals}</div>
          <div className="text-sm text-text-secondary">4 consultoras monitoreadas</div>
        </div>
        <div className="card-nx">
          <div className="text-sm text-text-secondary mb-2">Clientes en seguimiento</div>
          <div className="text-3xl font-bold text-accent-amber mb-2">{clientesAttention + clientesAlert}</div>
          <div className="text-sm text-text-secondary">{clientesAlert} con señal de alerta</div>
        </div>
        <div className="card-nx">
          <div className="text-sm text-text-secondary mb-2">Fuentes activas</div>
          <div className="text-3xl font-bold text-text-primary mb-2">5</div>
          <div className="text-sm text-text-secondary">X · Instagram · Google News · Web · YouTube</div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 mb-6 border-b border-border">
        <button
          className={`tab-nx ${activeTab === 'competencia' ? 'active' : ''}`}
          onClick={() => setActiveTab('competencia')}
        >
          Competencia ({competitors.length})
        </button>
        <button
          className={`tab-nx ${activeTab === 'clientes' ? 'active' : ''}`}
          onClick={() => setActiveTab('clientes')}
        >
          Clientes ({clientIntel.length})
        </button>
      </div>

      {/* COMPETENCIA */}
      {activeTab === 'competencia' && (
        <div className="grid grid-cols-2 gap-6">
          {competitors.map((comp) => {
            const signalLevel = comp.signalsThisWeek >= 3 ? 'Alta' : comp.signalsThisWeek >= 1 ? 'Media' : 'Baja';
            const signalColor = signalLevel === 'Alta' ? 'text-accent-green' : signalLevel === 'Media' ? 'text-accent-amber' : 'text-text-tertiary';

            return (
              <div key={comp.id} className="card-nx">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-xl font-bold text-text-primary mb-1">{comp.name}</h3>
                    <p className="text-sm text-text-secondary">{comp.type}</p>
                  </div>
                  <div className="text-right">
                    <div className={`text-sm font-medium ${signalColor}`}>Actividad: {signalLevel}</div>
                    <div className="text-xs text-text-secondary">{comp.signalsThisWeek} señales</div>
                  </div>
                </div>

                <div className="space-y-2 mb-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Canales activos:</span>
                    <span className="font-medium text-text-primary">{comp.channels.join(' · ')}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Clientes visibles:</span>
                    <span className="font-medium text-text-primary">{comp.clientsVisible}</span>
                  </div>
                  <div className="text-xs text-text-tertiary mt-1">{comp.clientsSource}</div>
                </div>

                <div className="space-y-3 mb-4">
                  {comp.signals.map((sig) => {
                    const cfg = signalConfig[sig.type];
                    return (
                      <div key={sig.id} className={`p-3 rounded-lg border ${cfg.className}`}>
                        <div className="flex items-start gap-2">
                          <cfg.icon size={16} className="mt-0.5 shrink-0 text-text-tertiary" />
                          <div className="flex-1">
                            <div className="text-sm font-medium text-text-primary">{cfg.label}: {sig.title}</div>
                            <div className="text-xs text-text-secondary mt-1">{sig.description}</div>
                            <div className="flex items-center gap-3 mt-2">
                              <span className="text-xs text-text-tertiary">{sig.source} · {sig.date}</span>
                              <span className={`text-xs ${sig.confidence === 'Alta' ? 'text-accent-green' : sig.confidence === 'Media' ? 'text-accent-amber' : 'text-text-tertiary'}`}>
                                Confianza: {sig.confidence}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button className="btn-secondary w-full text-sm">Ver análisis completo</button>
              </div>
            );
          })}
        </div>
      )}

      {/* CLIENTES */}
      {activeTab === 'clientes' && (
        <div>
          <div className="card-nx mb-6 border-urgent/25 bg-urgent/5">
            <div className="flex items-start gap-3">
              <AlertTriangle size={28} className="text-urgent shrink-0" />
              <div>
                <div className="font-medium text-text-primary mb-1">Alerta: Ventisqueros mencionado en nota crítica</div>
                <div className="text-sm text-text-secondary">
                  Publicación crítica sobre prácticas ambientales en la industria acuícola. Sin respuesta pública del cliente en 72 horas. <span className="text-accent-amber font-medium">Recomendación: contactar hoy.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {clientIntel.map((client) => {
              const st = statusConfig[client.status];
              return (
                <div key={client.id} className={`card-nx ${client.status === 'alert' ? 'border-urgent/25' : client.status === 'attention' ? 'border-accent-amber/30' : ''}`}>
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-text-primary mb-1">{client.name}</h3>
                      <p className="text-sm text-text-secondary">{client.industry}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`status-dot ${st.dot}`} />
                      <span className={`text-sm font-medium ${st.text}`}>{st.label}</span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-4">
                    {client.signals.map((sig) => {
                      const cfg = signalConfig[sig.type];
                      return (
                        <div key={sig.id} className={`p-3 rounded-lg border ${cfg.className}`}>
                          <div className="flex items-start gap-2">
                            <cfg.icon size={16} className="mt-0.5 shrink-0 text-text-tertiary" />
                            <div className="flex-1">
                              <div className="text-sm font-medium text-text-primary">{cfg.label}: {sig.title}</div>
                              <div className="text-xs text-text-secondary mt-1">{sig.description}</div>
                              <div className="flex items-center gap-3 mt-2">
                                <span className="text-xs text-text-tertiary">{sig.source} · {sig.date}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex gap-2">
                    <button className="btn-secondary flex-1 text-sm">Ver detalle</button>
                    {client.status === 'alert' && (
                      <button className="btn-primary flex-1 text-sm">Crear tarea de respuesta</button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="card-nx mt-6 border-border bg-bg-elevated">
            <div className="flex items-start gap-3">
              <Lightbulb size={24} className="text-text-secondary shrink-0" />
              <div>
                <div className="font-medium text-text-primary mb-1">¿Qué monitorea tu plataforma de tus clientes?</div>
                <div className="text-sm text-text-secondary">
                  Menciones en prensa, actividad en X e Instagram, cambios en su web corporativa y señales de crisis. Todo desde fuentes públicas — sin automatizar LinkedIn.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
