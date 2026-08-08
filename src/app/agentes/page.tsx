'use client';

import { Search, BarChart3, PenLine, Eye, TrendingUp, ShieldCheck, type LucideIcon } from 'lucide-react';
import { agents } from '@/lib/mockData';

const agentIcons: Record<string, LucideIcon> = {
  Search, BarChart3, PenLine, Eye, TrendingUp, ShieldCheck,
};

export default function AgentesPage() {
  return (
    <div className="p-8 fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-1">Agentes</h1>
        <p className="text-text-secondary">5 agentes corriendo · Conectados via MCP y APIs</p>
      </div>

      <div className="card-nx mb-6">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="status-dot status-running" />
            <span className="text-sm text-text-primary">5/5 agentes operativos</span>
          </div>
          <div className="text-sm text-text-secondary">|</div>
          <div className="text-sm text-text-secondary">Última ejecución: hace 45 min</div>
          <div className="text-sm text-text-secondary">|</div>
          <div className="text-sm text-text-secondary">Próximo ciclo: en 3h 15min</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {agents.map((agent) => (
          <div key={agent.id} className="card-nx">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-text-primary mb-1 flex items-center gap-2">
                  {(() => { const Icon = agentIcons[agent.icon] || Search; return <Icon size={22} className="text-text-secondary" />; })()}
                  {agent.name}
                </h3>
                <p className="text-sm text-text-secondary">{agent.description}</p>
              </div>
              <span className={`status-dot status-${agent.status}`} />
            </div>
            <div className="text-xs text-text-secondary mb-4">Conecta: {agent.connections}</div>
            <div className="space-y-2 text-sm mb-4">
              <div className="flex justify-between"><span className="text-text-secondary">Última ejecución:</span><span className="text-text-primary">{agent.lastExecution}</span></div>
              <div className="flex justify-between"><span className="text-text-secondary">Próxima:</span><span className="text-text-primary">{agent.nextExecution}</span></div>
              <div className="flex justify-between"><span className="text-text-secondary">Modelo:</span><span className="text-text-primary">{agent.model}</span></div>
              {Object.entries(agent.stats).map(([k, v]) => (
                <div key={k} className="flex justify-between"><span className="text-text-secondary">{k}:</span><span className="text-text-primary">{v}</span></div>
              ))}
            </div>
            {agent.logLines.length > 0 && (
              <div className="bg-bg-primary p-3 rounded mb-4 text-xs space-y-2">
                {agent.logLines.map((line, i) => (
                  <div key={i} className="log-line">
                    <span className="log-action">→ {line}</span>
                  </div>
                ))}
              </div>
            )}
            <button className="btn-secondary w-full text-sm">Configurar</button>
          </div>
        ))}

        <div className="card-nx border-dashed border-2 border-border flex items-center justify-center cursor-pointer hover:border-accent-blue min-h-[200px]">
          <div className="text-center">
            <div className="text-4xl mb-2 text-text-secondary">+</div>
            <div className="font-medium text-text-primary">Crear nuevo agente</div>
            <div className="text-sm text-text-secondary mt-1">Conectar nueva fuente o tarea</div>
          </div>
        </div>
      </div>
    </div>
  );
}
