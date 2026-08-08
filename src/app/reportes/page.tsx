'use client';

import { useState } from 'react';
import { Download, FileText, CheckCircle2, Pencil, Lightbulb, ClipboardList, Mail, Newspaper, Link2, type LucideIcon } from 'lucide-react';
import { clientReports, reportSources } from '@/lib/mockData';

const sourceIcons: Record<string, LucideIcon> = {
  ClipboardList, Mail, Newspaper, Link2,
};

export default function ReportesPage() {
  const [activeReport, setActiveReport] = useState(clientReports[0]);
  const [editingSection, setEditingSection] = useState<string | null>(null);

  const statusBadge: Record<string, string> = { draft: 'badge-new', review: 'badge-contacted', approved: 'badge-meeting', sent: 'badge-closed' };
  const statusLabel: Record<string, string> = { draft: 'Borrador', review: 'En revisión', approved: 'Aprobado', sent: 'Enviado' };

  return (
    <div className="p-8 fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-1">Reportes Mensuales</h1>
        <p className="text-text-secondary">Generación automática de reportes por cliente · Agente Reporter</p>
      </div>

      {/* Fuentes de datos */}
      <div className="card-nx mb-6">
        <h3 className="font-bold text-text-primary mb-4">Fuentes de Datos Conectadas</h3>
        <div className="grid grid-cols-4 gap-4">
          {reportSources.map(src => (
            <div key={src.name} className="p-3 bg-bg-elevated rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                {(() => { const Icon = sourceIcons[src.icon] || FileText; return <Icon size={16} className="text-text-secondary shrink-0" />; })()}
                <span className="text-sm font-medium text-text-primary">{src.name}</span>
              </div>
              <div className="text-xs text-text-secondary">
                <div>{src.dataPoints} datos recolectados</div>
                <div className="flex items-center gap-1 mt-1">
                  <span className={`status-dot ${src.status === 'connected' ? 'status-running' : 'status-error'}`} />
                  {src.lastSync}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Selector de cliente */}
      <div className="flex gap-4 mb-6">
        {clientReports.map(r => (
          <button
            key={r.id}
            className={`btn-${activeReport.id === r.id ? 'primary' : 'secondary'} text-sm`}
            onClick={() => { setActiveReport(r); setEditingSection(null); }}
          >
            {r.clientName} · {r.month} {r.year}
          </button>
        ))}
        <button className="btn-secondary text-sm border-dashed">+ Nuevo reporte</button>
      </div>

      {/* Reporte activo */}
      <div className="card-nx mb-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-bold text-text-primary mb-1">
              {activeReport.clientName} — Reporte {activeReport.month} {activeReport.year}
            </h2>
            <div className="flex items-center gap-3 text-sm text-text-secondary">
              <span>Generado por: {activeReport.generatedBy}</span>
              <span>·</span>
              <span>{activeReport.generatedAt}</span>
              <span className={`badge ${statusBadge[activeReport.status]}`}>{statusLabel[activeReport.status]}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="btn-secondary text-sm flex items-center gap-1.5"><Download size={14} /> Exportar PDF</button>
            <button className="btn-secondary text-sm flex items-center gap-1.5"><FileText size={14} /> Exportar Word</button>
            <button className="btn-primary text-sm flex items-center gap-1.5" onClick={() => alert('Simulación: Reporte enviado a revisión de Boris')}><CheckCircle2 size={14} /> Aprobar y enviar</button>
          </div>
        </div>

        {/* Secciones del reporte */}
        <div className="space-y-4">
          {activeReport.sections.map(section => (
            <div key={section.id} className="bg-bg-elevated rounded-lg p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-bold text-text-primary">{section.title}</h4>
                  <div className="text-xs text-text-secondary mt-1">
                    Fuente: {section.source} · Actualizado: {section.lastUpdated}
                  </div>
                </div>
                <button
                  className="btn-secondary text-xs"
                  onClick={() => setEditingSection(editingSection === section.id ? null : section.id)}
                >
                  {editingSection === section.id ? 'Cancelar' : <span className="flex items-center gap-1"><Pencil size={12} /> Editar</span>}
                </button>
              </div>

              {editingSection === section.id ? (
                <textarea
                  className="w-full min-h-[120px] text-sm"
                  defaultValue={section.content}
                />
              ) : (
                <div className="text-sm text-text-secondary leading-relaxed">{section.content}</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Instrucciones */}
      <div className="card-nx border-border bg-bg-elevated">
        <div className="flex items-start gap-3">
          <Lightbulb size={24} className="text-text-secondary shrink-0" />
          <div>
            <div className="font-medium text-text-primary mb-1">Flujo de trabajo</div>
            <ol className="text-sm text-text-secondary space-y-1 list-decimal list-inside">
              <li>El agente <strong>Reporter</strong> consolida automáticamente datos de las 4 fuentes conectadas</li>
              <li>Genera un borrador con todas las secciones (visible arriba)</li>
              <li>El equipo revisa y edita cada sección si es necesario</li>
              <li>Boris aprueba la versión final</li>
              <li>El reporte se exporta en PDF/Word y se envía al cliente</li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
