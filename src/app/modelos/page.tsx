'use client';

import { Brain, Bot, Sparkles, KeyRound } from 'lucide-react';
import { aiConfigs } from '@/lib/mockData';

const modelOptions = ['Claude 3.5 Sonnet', 'GPT-4 Turbo', 'Gemini Pro'];
const modelKeys: Record<string, string> = {
  'Claude 3.5 Sonnet': 'Anthropic — Tu propia API key',
  'GPT-4 Turbo': 'OpenAI — Tu propia API key',
  'Gemini Pro': 'Google Cloud — Tu propia API key',
};

export default function ModelosPage() {
  return (
    <div className="p-8 fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-1">Modelos de IA</h1>
        <p className="text-text-secondary">Control total sobre qué IA se usa y cuánto se gasta</p>
      </div>

      {/* Resumen de estado */}
      <div className="card-nx mb-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="status-dot status-running" />
            <span className="font-medium text-text-primary">3/3 APIs conectadas con tus propias keys</span>
          </div>
          <span className="text-xs text-text-secondary">Agente TokenGuard activo</span>
        </div>
      </div>

      {/* Asignación por tarea */}
      <div className="card-nx mb-6">
        <h3 className="font-bold text-text-primary mb-4">Asignación de modelo por tarea</h3>
        <div className="space-y-3">
          {aiConfigs.map((cfg) => {
            const currentModel = cfg.selectedModel === 'claude' ? 'Claude 3.5 Sonnet' : cfg.selectedModel === 'gemini' ? 'Gemini Pro' : 'GPT-4 Turbo';
            return (
              <div key={cfg.task} className="p-4 bg-bg-elevated rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className="font-medium text-text-primary">{cfg.task}</div>
                    <div className="text-xs text-text-secondary">{cfg.agent} · {cfg.executions} · {cfg.tokens}</div>
                  </div>
                  <select className="w-56" defaultValue={currentModel}>
                    {modelOptions.map((m) => <option key={m}>{m}</option>)}
                  </select>
                </div>
                <div className="text-xs text-text-tertiary flex items-center gap-1.5"><KeyRound size={12} /> {modelKeys[currentModel]}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Presupuesto */}
      <div className="card-nx mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-text-primary">Presupuesto de Tokens</h3>
          <span className="text-xs text-text-secondary">Julio 2026</span>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-4">
          <div className="p-4 bg-bg-elevated rounded-lg">
            <div className="text-sm text-text-secondary mb-1">Presupuesto</div>
            <div className="text-2xl font-bold text-text-primary">$100.000</div>
            <div className="text-xs text-text-tertiary">CLP / mes</div>
          </div>
          <div className="p-4 bg-bg-elevated rounded-lg">
            <div className="text-sm text-text-secondary mb-1">Consumido</div>
            <div className="text-2xl font-bold text-accent-amber">$36.600</div>
            <div className="text-xs text-text-tertiary">36.6%</div>
          </div>
          <div className="p-4 bg-bg-elevated rounded-lg">
            <div className="text-sm text-text-secondary mb-1">Proyectado</div>
            <div className="text-2xl font-bold text-text-primary">$38.200</div>
            <div className="text-xs text-text-tertiary">al cierre del mes</div>
          </div>
          <div className="p-4 bg-bg-elevated rounded-lg">
            <div className="text-sm text-text-secondary mb-1">Ahorro vs tope</div>
            <div className="text-2xl font-bold text-accent-green">$61.800</div>
            <div className="text-xs text-text-tertiary">proyectado</div>
          </div>
        </div>

        {/* Barra de progreso */}
        <div className="bg-bg-elevated p-3 rounded-lg mb-4">
          <div className="text-sm text-text-secondary mb-2">Progreso del presupuesto</div>
          <div className="w-full bg-bg-primary rounded-full h-3">
            <div className="bg-accent-amber h-3 rounded-full" style={{ width: '36.6%' }} />
          </div>
          <div className="flex justify-between mt-1 text-xs text-text-tertiary">
            <span>$0</span>
            <span>$50.000 (50%)</span>
            <span>$90.000 (90%)</span>
            <span>$100.000</span>
          </div>
        </div>

        {/* Desglose por modelo */}
        <h4 className="font-medium text-text-primary mb-3">Desglose por modelo</h4>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-3 bg-bg-elevated rounded-lg text-sm">
            <div className="flex items-center gap-3">
              <Brain size={20} className="text-text-secondary" />
              <div>
                <div className="font-medium text-text-primary">Claude 3.5 Sonnet</div>
                <div className="text-xs text-text-secondary">Anthropic · Tu API key</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-medium text-text-primary">$12,500 CLP</div>
              <div className="text-xs text-text-secondary">45,230 tokens</div>
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-bg-elevated rounded-lg text-sm">
            <div className="flex items-center gap-3">
              <Bot size={20} className="text-text-secondary" />
              <div>
                <div className="font-medium text-text-primary">GPT-4 Turbo</div>
                <div className="text-xs text-text-secondary">OpenAI · Tu API key</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-medium text-text-primary">$8,900 CLP</div>
              <div className="text-xs text-text-secondary">28,450 tokens</div>
            </div>
          </div>
          <div className="flex items-center justify-between p-3 bg-bg-elevated rounded-lg text-sm">
            <div className="flex items-center gap-3">
              <Sparkles size={20} className="text-text-secondary" />
              <div>
                <div className="font-medium text-text-primary">Gemini Pro</div>
                <div className="text-xs text-text-secondary">Google Cloud · Tu API key</div>
              </div>
            </div>
            <div className="text-right">
              <div className="font-medium text-text-primary">$15,200 CLP</div>
              <div className="text-xs text-text-secondary">67,890 tokens</div>
            </div>
          </div>
        </div>
      </div>

      {/* Notificaciones de presupuesto */}
      <div className="card-nx">
        <h3 className="font-bold text-text-primary mb-4">Configuración de Alertas</h3>
        <div className="space-y-3 text-sm">
          <label className="flex items-center gap-3 cursor-pointer p-3 bg-bg-elevated rounded-lg">
            <input type="checkbox" defaultChecked className="w-auto" />
            <div>
              <div className="font-medium text-text-primary">Alerta temprana (50%)</div>
              <div className="text-xs text-text-secondary">Notificar por Telegram y email cuando el consumo supere el 50% del presupuesto</div>
            </div>
          </label>
          <label className="flex items-center gap-3 cursor-pointer p-3 bg-bg-elevated rounded-lg">
            <input type="checkbox" defaultChecked className="w-auto" />
            <div>
              <div className="font-medium text-text-primary">Alerta de precaución (80%)</div>
              <div className="text-xs text-text-secondary">Notificar cuando el consumo esté cerca del límite configurado</div>
            </div>
          </label>
          <label className="flex items-center gap-3 cursor-pointer p-3 bg-bg-elevated rounded-lg">
            <input type="checkbox" defaultChecked className="w-auto" />
            <div>
              <div className="font-medium text-text-primary">Pausa automática (90%)</div>
              <div className="text-xs text-text-secondary">Detener agentes no críticos automáticamente para evitar sobrecostos</div>
            </div>
          </label>
        </div>
      </div>
    </div>
  );
}
