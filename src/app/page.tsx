'use client';

import { useEffect, useState } from 'react';
import {
  AlertTriangle, ShieldAlert, TrendingUp, ArrowRight, Calendar as CalendarIcon, Flame,
} from 'lucide-react';
import { clientIntel, competitors } from '@/lib/mockData';
import { useProspectos, getBaseProspects } from '@/lib/prospectosStore';
import { useSeguimientos, toggleSeguimiento, resumenSeguimientos } from '@/lib/seguimientosStore';
import { STATUSES, STATUS_LABELS, usePipelineStore, statusOfProspect } from '@/lib/pipelineStore';

const sparkData = [42, 60, 35, 75, 50, 90, 65];
const PRIORITY_ORDER: Record<string, number> = { urgente: 0, alta: 1, normal: 2 };

const formatFecha = () => {
  const d = new Date();
  const s = d.toLocaleDateString('es-CL', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  return s.charAt(0).toUpperCase() + s.slice(1);
};

export default function DashboardPage() {
  usePipelineStore();
  const seguimientos = useSeguimientos();
  const [fecha, setFecha] = useState<string | null>(null);

  useEffect(() => {
    const t = setTimeout(() => setFecha(formatFecha()), 0);
    return () => clearTimeout(t);
  }, []);

  const resumen = resumenSeguimientos(seguimientos);
  const urgenteHoy = resumen.pendientesHoy.find((s) => s.priority === 'urgente');

  const clienteAlerta = clientIntel.find((c) => c.status === 'alert');
  const totalSignals = competitors.reduce((sum, c) => sum + c.signalsThisWeek, 0);

  const baseProspects = getBaseProspects();
  useProspectos();
  const topLeads = [...baseProspects].sort((a, b) => b.score - a.score).slice(0, 3);
  const scoreAlto = baseProspects.filter((p) => p.score >= 80).length;
  const reuniones = baseProspects.filter((p) => statusOfProspect(p) === 'reunion').length;

  const pendientesOrdenados = [...seguimientos]
    .filter((s) => s.status === 'pendiente')
    .sort((a, b) => (PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]) || a.dueISO.localeCompare(b.dueISO))
    .slice(0, 4);

  const funnel = STATUSES.map((s) => ({
    status: s,
    label: STATUS_LABELS[s],
    count: baseProspects.filter((p) => statusOfProspect(p) === s).length,
    color: s === 'nuevo' ? '#3B82F6' : s === 'contactado' ? '#F59E0B' : s === 'reunion' ? '#10B981' : s === 'propuesta' ? '#8B5CF6' : s === 'cerrado' ? '#14B8A6' : '#6B7280',
  }));
  const maxFunnel = Math.max(...funnel.map((f) => f.count), 1);

  const radarSecond = clienteAlerta
    ? clienteAlerta.signals[0]
    : competitors[0].signals[1] || competitors[0].signals[0];
  const radarSecondTitle = clienteAlerta ? `Cliente · ${clienteAlerta.name}` : 'Competencia · Edelman Chile';

  return (
    <div className="p-8 fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-1">Dashboard</h1>
        <p className="text-text-secondary">{fecha ?? '…'} · {baseProspects.length} prospectos activos</p>
      </div>

      {/* Hoy · Próximo movimiento */}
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
                  {resumen.pendientes > 0 ? `${resumen.pendientes} seguimientos pendientes · sin urgencias hoy` : 'Todo al día · sin seguimientos pendientes'}
                </div>
              )}
            </div>
          </div>
          <a href="/seguimientos" className="btn-secondary text-sm shrink-0 flex items-center gap-1.5">
            Ir a Seguimientos <ArrowRight size={14} />
          </a>
        </div>
      </div>

      {/* Alerta crítica */}
      {clienteAlerta && (
        <div className="card-nx mb-6 border-urgent/30 bg-urgent/5 py-3 px-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="status-dot status-error" />
                <span className="text-sm font-medium text-text-primary flex items-center gap-2">
                  <AlertTriangle size={16} className="text-urgent" /> {clienteAlerta.name} — nota crítica en prensa
                </span>
              </div>
              <div className="text-xs text-text-secondary mt-0.5">Sin respuesta pública en 72h · Recomendación: contactar hoy</div>
            </div>
            <a href="/intel" className="text-xs text-text-secondary hover:text-text-primary hover:underline shrink-0">Ver Intel →</a>
          </div>
        </div>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-4 gap-6 mb-8">
        <div className="card-nx">
          <div className="text-sm text-text-secondary mb-2">Nuevos esta semana</div>
          <div className="text-3xl font-bold text-text-primary mb-2">12</div>
          <div className="text-sm text-accent-green flex items-center gap-1"><TrendingUp size={14} /> 5 desde Google News + web</div>
          <div className="flex items-end gap-1 mt-3 h-8">
            {sparkData.map((h, i) => (
              <div key={i} className="flex-1 rounded-t-sm bg-accent-muted/70" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
        <div className="card-nx">
          <div className="text-sm text-text-secondary mb-2">Score alto (+80)</div>
          <div className="text-3xl font-bold text-text-primary mb-2">{scoreAlto}</div>
          <div className="text-sm text-text-secondary">IA: leads prioritarios</div>
          <a href="/pipeline" className="text-xs text-text-secondary hover:text-text-primary hover:underline mt-3 inline-block">Ver en pipeline →</a>
        </div>
        <div className="card-nx">
          <div className="text-sm text-text-secondary mb-2">Reuniones agendadas</div>
          <div className="text-3xl font-bold text-text-primary mb-2">{reuniones}</div>
          <div className="text-sm text-text-secondary">En etapa Reunión</div>
          <a href="/pipeline" className="text-xs text-text-secondary hover:text-text-primary hover:underline mt-3 inline-block">Ver en pipeline →</a>
        </div>
        <div className="card-nx">
          <div className="text-sm text-text-secondary mb-2">Seguimientos pendientes</div>
          <div className={`text-3xl font-bold mb-2 ${resumen.urgentesHoy > 0 ? 'text-urgent' : 'text-text-primary'}`}>{resumen.pendientes}</div>
          <div className="text-sm text-text-secondary">{resumen.urgentesHoy > 0 ? `${resumen.urgentesHoy} urgente hoy` : `${resumen.urgentes} urgentes en total`}</div>
          <a href="/seguimientos" className="text-xs text-text-secondary hover:text-text-primary hover:underline mt-3 inline-block">Ver seguimientos →</a>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 mb-8">
        {/* Top Leads */}
        <div className="card-nx col-span-2">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-text-primary">Top Leads de la Semana</h2>
            <a href="/pipeline" className="btn-secondary text-sm">Ver pipeline</a>
          </div>
          <div className="space-y-3">
            {topLeads.map((lead) => (
              <a key={lead.id} href={`/pipeline?prospecto=${lead.id}`} className="flex items-center justify-between p-4 bg-bg-elevated rounded-lg cursor-pointer hover:bg-[#222222] transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white" style={{ background: lead.color === 'blue' ? '#B91C33' : lead.color === 'green' ? '#10B981' : lead.color === 'purple' ? '#8B5CF6' : '#F59E0B' }}>
                    {lead.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-text-primary">
                      {lead.name}
                      <span className={`source-tag source-${lead.sources[0]} ml-2`}>
                        {lead.sources[0] === 'web' ? 'Web' : lead.sources[0] === 'newsletter' ? 'Newsletter' : lead.sources[0] === 'evento' ? 'Evento' : lead.sources[0] === 'competencia' ? 'Web' : 'Manual'}
                      </span>
                    </div>
                    <div className="text-sm text-text-secondary">{lead.title} · {lead.company}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className={`${lead.score >= 80 ? 'score-high' : lead.score >= 50 ? 'score-medium' : 'score-low'}`}>{lead.score}</span>
                  <div className="text-right text-sm max-w-xs">
                    {lead.signals.map((sig, i) => (
                      <div key={i} className="text-text-secondary truncate">{sig}</div>
                    ))}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Seguimientos */}
        <div className="card-nx">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-text-primary">Seguimientos</h2>
            <a href="/seguimientos" className="text-xs text-text-secondary hover:text-text-primary hover:underline">Ver todos</a>
          </div>
          <div className="space-y-3">
            {pendientesOrdenados.length === 0 && (
              <div className="text-sm text-text-tertiary text-center py-8">Sin pendientes · todo al día</div>
            )}
            {pendientesOrdenados.map((seg) => (
              <div key={seg.id} className={`p-3 rounded-lg ${seg.priority === 'urgente' ? 'bg-urgent/10 border border-urgent/30' : 'bg-bg-elevated'}`}>
                <div className="flex items-center justify-between mb-1">
                  <div className="flex items-center gap-2 min-w-0">
                    <button
                      className="w-4 h-4 rounded border-2 border-text-tertiary hover:border-accent-blue flex items-center justify-center shrink-0 transition-colors"
                      onClick={() => toggleSeguimiento(seg.id)}
                      aria-label="Marcar como completado"
                    />
                    <a href={`/pipeline?prospecto=${seg.prospectId}`} className="font-medium text-sm text-text-primary truncate hover:underline">
                      {seg.prospectName}
                    </a>
                  </div>
                  <span className={`text-xs shrink-0 ${seg.priority === 'urgente' ? 'text-urgent font-medium' : 'text-text-secondary'}`}>{seg.dueLabel}</span>
                </div>
                <div className="text-xs text-text-secondary truncate" style={{ color: seg.actionColor }}>{seg.action}</div>
              </div>
            ))}
          </div>
          <a href="/seguimientos" className="btn-secondary w-full text-sm mt-4 flex items-center justify-center gap-1.5"><CalendarIcon size={14} /> Programar seguimiento</a>
        </div>
      </div>

      {/* Mini-funnel */}
      <div className="card-nx mb-8">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-bold text-text-primary">Embudo del pipeline</h2>
          <span className="text-xs text-text-secondary">{baseProspects.length} prospectos · actualizado en vivo</span>
        </div>
        <div className="space-y-3">
          {funnel.map((f) => (
            <div key={f.status} className="flex items-center gap-4">
              <div className="w-28 shrink-0 text-sm text-text-secondary">{f.label}</div>
              <div className="flex-1 h-6 bg-bg-primary rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{ width: `${(f.count / maxFunnel) * 100}%`, background: f.color }}
                />
              </div>
              <div className="w-8 text-right text-sm font-medium text-text-primary">{f.count}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Conversión por canal */}
      <div className="card-nx mb-8">
        <div className="flex justify-between items-center mb-1">
          <h2 className="text-xl font-bold text-text-primary">Conversión por canal</h2>
          <a href="/reportes" className="text-xs text-text-secondary hover:text-text-primary hover:underline">Ver detalle →</a>
        </div>
        <p className="text-sm text-text-secondary mb-5">¿Dónde rinde más tu tiempo? La IA lo mide por canal.</p>

        <div className="grid grid-cols-2 gap-6">
          {/* Mini embudo */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-text-tertiary mb-3">Embudo del último trimestre</div>
            <div className="space-y-2.5">
              {[
                { label: 'Contactados', value: 20, color: '#3B82F6' },
                { label: 'Agendados', value: 15, color: '#F59E0B' },
                { label: 'Desayunos / reuniones', value: 10, color: '#10B981' },
                { label: 'Cerrados', value: 5, color: '#14B8A6' },
              ].map((f, i) => (
                <div key={f.label} className="flex items-center gap-3">
                  <div className="w-36 shrink-0 text-xs text-text-secondary">{f.label}</div>
                  <div className="flex-1 h-5 bg-bg-primary rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${(f.value / 20) * 100}%`, background: f.color }} />
                  </div>
                  <div className="w-8 text-right text-sm font-medium text-text-primary">{f.value}</div>
                </div>
              ))}
              <div className="flex items-center justify-end gap-2 pt-1">
                <span className="text-xs text-text-tertiary">Tasa de conversión:</span>
                <span className="badge badge-meeting text-xs">25%</span>
              </div>
            </div>
          </div>

          {/* Tabla por canal */}
          <div>
            <div className="text-xs font-semibold uppercase tracking-wide text-text-tertiary mb-3">Tasa por canal de acercamiento</div>
            <table className="w-full">
              <thead>
                <tr>
                  <th className="py-2 text-left">Canal</th>
                  <th className="py-2 text-right">Contactados</th>
                  <th className="py-2 text-right">Cerrados</th>
                  <th className="py-2 text-right">Conversión</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { canal: 'Desayunos', contactados: 10, cerrados: 2, conv: '20%', cls: 'badge-contacted' },
                  { canal: 'Almuerzos', contactados: 12, cerrados: 6, conv: '50%', cls: 'badge-meeting' },
                  { canal: 'Actividad golf', contactados: 8, cerrados: 7, conv: '90%', cls: 'badge-meeting' },
                  { canal: 'Reunión oficina', contactados: 15, cerrados: 4, conv: '30%', cls: 'badge-discarded' },
                ].map((c) => (
                  <tr key={c.canal} className="border-t border-border">
                    <td className="py-3 pr-4 text-sm text-text-primary">{c.canal}</td>
                    <td className="py-3 pr-4 text-right text-sm text-text-secondary">{c.contactados}</td>
                    <td className="py-3 pr-4 text-right text-sm text-text-secondary">{c.cerrados}</td>
                    <td className="py-3 text-right"><span className={`badge ${c.cls} text-xs`}>{c.conv}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="mt-3 text-[11px] text-text-tertiary">
              Los almuerzos y el golf convierten más que los desayunos. La plataforma lo calcula solo desde el pipeline.
            </div>
          </div>
        </div>
      </div>

      {/* Radar de Intel */}
      <div className="card-nx">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-text-primary">Radar de Intel</h2>
          <span className="text-xs text-text-secondary">{totalSignals} señales esta semana</span>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-bg-elevated rounded-lg">
            <div className="text-xs text-text-secondary mb-1 flex items-center gap-1"><ShieldAlert size={12} /> Competencia · Edelman Chile</div>
            <div className="text-sm font-medium text-text-primary mb-1">{competitors[0].signals[0].title}</div>
            <div className="text-xs text-text-secondary">{competitors[0].signals[0].description}</div>
            <div className="text-xs text-text-tertiary mt-2">{competitors[0].signals[0].source} · {competitors[0].signals[0].date}</div>
          </div>
          <div className={`p-4 bg-bg-elevated rounded-lg ${clienteAlerta ? 'border border-urgent/30' : ''}`}>
            <div className="text-xs text-text-secondary mb-1 flex items-center gap-1">
              {clienteAlerta ? <Flame size={12} className="text-urgent" /> : <ShieldAlert size={12} />}
              {radarSecondTitle}
            </div>
            <div className="text-sm font-medium text-text-primary mb-1">{radarSecond.title}</div>
            <div className="text-xs text-text-secondary">{radarSecond.description}</div>
            <div className="text-xs text-text-tertiary mt-2">{radarSecond.source} · {radarSecond.date}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
