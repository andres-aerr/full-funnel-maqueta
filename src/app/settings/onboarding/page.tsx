'use client';

import { useState } from 'react';
import { BookOpen, BookMarked, FileText, Clapperboard, Target, BarChart3, X, ArrowLeft, type LucideIcon } from 'lucide-react';
import { knowledgeDocs, simulations, colaboradorProgress } from '@/lib/mockData';

const docTypeIcons: Record<string, LucideIcon> = {
  manual: BookOpen, guide: BookMarked, template: FileText, video: Clapperboard,
};
const docTypes: Record<string, string> = {
  manual: 'Manual', guide: 'Guía', template: 'Template', video: 'Video',
};

export default function OnboardingPage() {
  const [activeTab, setActiveTab] = useState<'knowledge' | 'simulations' | 'progress'>('knowledge');
  const [showSimCreator, setShowSimCreator] = useState(false);

  const docTypes: Record<string, string> = {
    manual: 'Manual', guide: 'Guía', template: 'Template', video: 'Video',
  };

  const diffBadges: Record<string, string> = {
    básico: 'score-high', intermedio: 'score-medium', avanzado: 'score-low',
  };

  return (
    <div className="p-8 fade-in">
      <div className="mb-4">
        <a href="/settings" className="text-text-secondary hover:text-text-primary text-sm inline-flex items-center gap-1.5"><ArrowLeft size={14} /> Volver a Configuración</a>
      </div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-1">Onboarding & Entrenamiento</h1>
        <p className="text-text-secondary">Vista Administrador · Gestión de conocimiento y simulaciones</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-6 mb-6 border-b border-border">
        {[
          { id: 'knowledge' as const, label: 'Base de Conocimiento', icon: BookOpen },
          { id: 'simulations' as const, label: 'Simulaciones', icon: Target },
          { id: 'progress' as const, label: 'Progreso del Equipo', icon: BarChart3 },
        ].map(tab => (
          <button key={tab.id} className={`tab-nx ${activeTab === tab.id ? 'active' : ''}`} onClick={() => setActiveTab(tab.id)}>
            <span className="flex items-center gap-2"><tab.icon size={16} /> {tab.label}</span>
          </button>
        ))}
      </div>

      {/* BASE DE CONOCIMIENTO */}
      {activeTab === 'knowledge' && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-text-primary">Documentos y Recursos</h3>
            <button className="btn-primary text-sm">+ Cargar documento</button>
          </div>
          <div className="space-y-3">
            {knowledgeDocs.map(doc => (
              <div key={doc.id} className="card-nx flex items-center justify-between">
                <div className="flex items-center gap-4">
                  {(() => { const Icon = docTypeIcons[doc.type] || FileText; return <Icon size={22} className="text-text-secondary shrink-0" />; })()}
                  <div>
                    <div className="font-bold text-text-primary">{doc.title}</div>
                    <div className="flex items-center gap-3 text-xs text-text-secondary mt-1">
                      <span className={`badge badge-new`}>{doc.category}</span>
                      <span>{docTypes[doc.type]}</span>
                      <span>Subido: {doc.uploadedAt}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <div className="text-xs text-text-secondary">Completado</div>
                    <div className="text-sm font-medium text-text-primary">{doc.completions}/{doc.assignedTo.length} colaboradores</div>
                  </div>
                  <div className="flex gap-2">
                    <button className="btn-secondary text-xs">Asignar</button>
                    <button className="btn-secondary text-xs">Editar</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SIMULACIONES */}
      {activeTab === 'simulations' && (
        <div>
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-bold text-text-primary">Simulaciones de Roleplay</h3>
            <button className="btn-primary text-sm" onClick={() => setShowSimCreator(true)}>+ Crear simulación</button>
          </div>

          {showSimCreator && (
            <div className="card-nx mb-6 border-border">
              <div className="flex justify-between items-center mb-4">
                <h4 className="font-bold text-text-primary">Nueva Simulación</h4>
                <button className="text-text-secondary hover:text-text-primary" onClick={() => setShowSimCreator(false)} aria-label="Cerrar"><X size={18} /></button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-text-primary mb-2 block">Título</label>
                  <input type="text" placeholder="Ej: Cliente furioso por filtración" />
                </div>
                <div>
                  <label className="text-sm font-medium text-text-primary mb-2 block">Escenario</label>
                  <textarea rows={3} placeholder="Describe la situación que enfrentará el colaborador..." />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-text-primary mb-2 block">Dificultad</label>
                    <select><option>Básico</option><option>Intermedio</option><option>Avanzado</option></select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-text-primary mb-2 block">Categoría</label>
                    <select><option>Gestión de Crisis</option><option>Atención al Cliente</option><option>Ventas</option><option>Asuntos Públicos</option></select>
                  </div>
                </div>
                <button className="btn-primary w-full">Crear simulación</button>
              </div>
            </div>
          )}

          <div className="space-y-3">
            {simulations.map(sim => (
              <div key={sim.id} className="card-nx">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-bold text-text-primary mb-1">{sim.title}</div>
                    <div className="text-sm text-text-secondary mb-3">{sim.scenario}</div>
                    <div className="flex items-center gap-3 text-xs">
                      <span className={`${diffBadges[sim.difficulty]} text-xs`}>{sim.difficulty}</span>
                      <span className="text-text-tertiary">{sim.category}</span>
                      <span className="text-text-tertiary">Creado por: {sim.createdBy}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0 ml-4">
                    <div className="text-sm text-text-secondary">Completado</div>
                    <div className="text-xl font-bold text-text-primary">{sim.completions}</div>
                    {sim.avgScore > 0 && (
                      <div className={`text-xs ${sim.avgScore >= 80 ? 'text-accent-green' : sim.avgScore >= 60 ? 'text-accent-amber' : 'text-text-tertiary'}`}>
                        Avg: {sim.avgScore}%
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PROGRESO DEL EQUIPO */}
      {activeTab === 'progress' && (
        <div>
          <h3 className="text-xl font-bold text-text-primary mb-4">Progreso del Equipo</h3>
          <div className="card-nx">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr>
                    <th>Colaborador</th>
                    <th>Documentos</th>
                    <th>Simulaciones</th>
                    <th>Score Promedio</th>
                    <th>Última Actividad</th>
                  </tr>
                </thead>
                <tbody>
                  {colaboradorProgress.map(col => (
                    <tr key={col.userId}>
                      <td>
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-bg-elevated rounded-full flex items-center justify-center font-bold text-sm text-text-primary">{col.initials}</div>
                          <span className="font-medium text-text-primary">{col.name}</span>
                        </div>
                      </td>
                      <td>
                        <div className="text-sm">
                          <span className="text-text-primary">{col.completedDocs}/{col.totalDocs}</span>
                          <div className="w-24 bg-bg-primary rounded-full h-1.5 mt-1">
                            <div className="bg-accent-blue h-1.5 rounded-full" style={{ width: `${(col.completedDocs / col.totalDocs) * 100}%` }} />
                          </div>
                        </div>
                      </td>
                      <td>
                        <div className="text-sm">
                          <span className="text-text-primary">{col.completedSims}/{col.totalSims}</span>
                          <div className="w-24 bg-bg-primary rounded-full h-1.5 mt-1">
                            <div className="bg-accent-green h-1.5 rounded-full" style={{ width: `${(col.completedSims / col.totalSims) * 100}%` }} />
                          </div>
                        </div>
                      </td>
                      <td>
                        {col.avgSimScore > 0 ? (
                          <span className={col.avgSimScore >= 80 ? 'text-accent-green' : col.avgSimScore >= 60 ? 'text-accent-amber' : 'text-text-tertiary'}>
                            {col.avgSimScore}%
                          </span>
                        ) : (
                          <span className="text-text-tertiary">—</span>
                        )}
                      </td>
                      <td className="text-sm text-text-secondary">{col.lastActivity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
