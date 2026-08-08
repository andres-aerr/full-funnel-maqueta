'use client';

import { Brain, Bot, Sparkles, AlertTriangle, Newspaper, AtSign, Camera, Globe, Link2, Lightbulb, RotateCcw, Download, History } from 'lucide-react';
import { users, prospects } from '@/lib/mockData';
import { useCriterios, setCriterio, resetCriterios } from '@/lib/criteriosStore';
import { CRITERIOS_DEFAULT, desglosarScore, sumCriterios } from '@/lib/scoreCriterios';
import { useBitacora, exportarBitacora } from '@/lib/bitacoraStore';
import { CriteriosScore } from '@/lib/types';

const CRITERIO_LABELS: { key: keyof CriteriosScore; label: string; desc: string }[] = [
  { key: 'cargo', label: 'Cargo directivo', desc: 'Gerente General / VP / Director' },
  { key: 'industria', label: 'Industria objetivo', desc: 'Minería, energía, retail...' },
  { key: 'tamano', label: 'Tamaño de empresa', desc: '500+ empleados' },
  { key: 'senal', label: 'Señal reciente', desc: 'Noticia, interacción, evento' },
  { key: 'red', label: 'Conexión / red', desc: 'Contacto en común, newsletter' },
];

export default function SettingsPage() {
  const criterios = useCriterios();
  useBitacora();
  const ejemplo = prospects[0];
  const desglose = desglosarScore(ejemplo, criterios);
  const totalPesos = sumCriterios(criterios);

  return (
    <div className="p-8 fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-1">Configuración</h1>
        <p className="text-text-secondary">APIs de IA · Presupuesto · Criterios · Usuarios</p>
      </div>

      {/* API Keys de IA */}
      <div className="card-nx mb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="font-bold text-text-primary">APIs de Inteligencia Artificial</h3>
            <p className="text-sm text-text-secondary mt-1">Conecta tus propias API keys. Tú controlas el gasto.</p>
          </div>
          <span className="badge badge-new text-xs">Gestionado por Full Funnel</span>
        </div>

        <div className="space-y-4">
          {/* Anthropic */}
          <div className="p-4 bg-bg-elevated rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <Brain size={24} className="text-text-secondary" />
                <div>
                  <div className="font-medium text-text-primary">Anthropic (Claude 3.5 Sonnet)</div>
                  <div className="text-xs text-text-secondary">Investigación de prospectos · Scoring · Redacción</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="status-dot status-running" />
                <span className="text-sm text-accent-green">Conectada</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <input type="password" defaultValue="«redacted:sk-…»" className="text-sm" />
              </div>
              <span className="text-xs text-text-secondary whitespace-nowrap">45,230 tokens · $12,500 CLP</span>
            </div>
            <div className="mt-2 text-xs text-text-tertiary flex items-start gap-1.5">
              <Lightbulb size={12} className="mt-0.5 shrink-0" /> Tu propia API key · Los costos se cargan directamente a tu cuenta de Anthropic
            </div>
          </div>

          {/* OpenAI */}
          <div className="p-4 bg-bg-elevated rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <Bot size={24} className="text-text-secondary" />
                <div>
                  <div className="font-medium text-text-primary">OpenAI (GPT-4 Turbo)</div>
                  <div className="text-xs text-text-secondary">Búsqueda web · Análisis de señales</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="status-dot status-running" />
                <span className="text-sm text-accent-green">Conectada</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <input type="password" defaultValue="«redacted:sk-…»" className="text-sm" />
              </div>
              <span className="text-xs text-text-secondary whitespace-nowrap">28,450 tokens · $8,900 CLP</span>
            </div>
            <div className="mt-2 text-xs text-text-tertiary flex items-start gap-1.5">
              <Lightbulb size={12} className="mt-0.5 shrink-0" /> Tu propia API key · Los costos se cargan directamente a tu cuenta de OpenAI
            </div>
          </div>

          {/* Google */}
          <div className="p-4 bg-bg-elevated rounded-lg">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <Sparkles size={24} className="text-text-secondary" />
                <div>
                  <div className="font-medium text-text-primary">Google (Gemini Pro)</div>
                  <div className="text-xs text-text-secondary">Scoring secundario · Búsqueda en Google News</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="status-dot status-running" />
                <span className="text-sm text-accent-green">Conectada</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex-1">
                <input type="password" defaultValue="AIza-xxxxxxxxxxxxxxxx" className="text-sm" />
              </div>
              <span className="text-xs text-text-secondary whitespace-nowrap">67,890 tokens · $15,200 CLP</span>
            </div>
            <div className="mt-2 text-xs text-text-tertiary flex items-start gap-1.5">
              <Lightbulb size={12} className="mt-0.5 shrink-0" /> Tu propia API key · Los costos se cargan directamente a tu cuenta de Google Cloud
            </div>
          </div>
        </div>

        <div className="mt-4 p-3 bg-bg-elevated rounded-lg border border-accent-amber/30">
          <div className="flex items-start gap-2">
            <AlertTriangle size={16} className="text-accent-amber mt-0.5 shrink-0" />
            <div>
              <div className="text-sm font-medium text-text-primary">Recomendación de seguridad</div>
              <div className="text-xs text-text-secondary mt-1">
                Configura límites de gasto en cada plataforma (Anthropic, OpenAI, Google Cloud) para evitar cobros inesperados.
                La plataforma monitorea el consumo y te alerta si se acerca a los límites configurados.
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Control de presupuesto de tokens */}
      <div className="card-nx mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-text-primary">Control de Presupuesto</h3>
          <span className="text-xs text-text-secondary">Monitoreo automático</span>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-4">
          <div className="p-4 bg-bg-elevated rounded-lg">
            <div className="text-sm text-text-secondary mb-1">Presupuesto mensual</div>
            <div className="text-2xl font-bold text-text-primary">$100.000</div>
            <div className="text-xs text-text-tertiary">CLP</div>
          </div>
          <div className="p-4 bg-bg-elevated rounded-lg">
            <div className="text-sm text-text-secondary mb-1">Consumido julio</div>
            <div className="text-2xl font-bold text-accent-amber">$36.600</div>
            <div className="text-xs text-text-tertiary">36.6%</div>
          </div>
          <div className="p-4 bg-bg-elevated rounded-lg">
            <div className="text-sm text-text-secondary mb-1">Alerta temprana</div>
            <div className="text-2xl font-bold text-text-primary">50%</div>
            <div className="text-xs text-text-tertiary">antes del día 15</div>
          </div>
          <div className="p-4 bg-bg-elevated rounded-lg">
            <div className="text-sm text-text-secondary mb-1">Límite estricto</div>
            <div className="text-2xl font-bold text-urgent">90%</div>
            <div className="text-xs text-text-tertiary">pausa automática</div>
          </div>
        </div>

        <div className="bg-bg-elevated p-3 rounded-lg">
          <div className="text-sm text-text-secondary mb-2">Progreso julio 2026</div>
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

        <div className="mt-4 space-y-2 text-sm">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" defaultChecked className="w-auto" />
            <span className="text-text-primary">Notificar cuando se alcance 50% del presupuesto</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" defaultChecked className="w-auto" />
            <span className="text-text-primary">Notificar cuando se alcance 80% del presupuesto</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" defaultChecked className="w-auto" />
            <span className="text-text-primary">Pausar automáticamente al 90%</span>
          </label>
        </div>
      </div>

      {/* Fuentes de búsqueda */}
      <div className="card-nx mb-6">
        <h3 className="font-bold text-text-primary mb-4">Fuentes de Monitoreo Activas</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 bg-bg-elevated rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <Newspaper size={24} className="text-text-secondary" />
                <div>
                  <div className="font-medium text-text-primary">Google News</div>
                  <div className="text-xs text-text-secondary">Noticias sobre empresas y ejecutivos objetivo</div>
                </div>
              </div>
              <span className="status-dot status-running" />
            </div>
          </div>
          <div className="p-4 bg-bg-elevated rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <AtSign size={24} className="text-text-secondary" />
                <div>
                  <div className="font-medium text-text-primary">X / Twitter</div>
                  <div className="text-xs text-text-secondary">Perfiles públicos de empresas y personas</div>
                </div>
              </div>
              <span className="status-dot status-running" />
            </div>
          </div>
          <div className="p-4 bg-bg-elevated rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <Camera size={24} className="text-text-secondary" />
                <div>
                  <div className="font-medium text-text-primary">Instagram</div>
                  <div className="text-xs text-text-secondary">Cuentas públicas: campañas, tono, frecuencia</div>
                </div>
              </div>
              <span className="status-dot status-running" />
            </div>
          </div>
          <div className="p-4 bg-bg-elevated rounded-lg">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <Globe size={24} className="text-text-secondary" />
                <div>
                  <div className="font-medium text-text-primary">Web corporativa</div>
                  <div className="text-xs text-text-secondary">Comunicados, equipo, cambios estratégicos</div>
                </div>
              </div>
              <span className="status-dot status-running" />
            </div>
          </div>
          <div className="p-4 bg-bg-elevated rounded-lg opacity-60">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <Link2 size={24} className="text-text-secondary" />
                <div>
                  <div className="font-medium text-text-primary">LinkedIn (referencia)</div>
                  <div className="text-xs text-text-secondary">Enlaces visibles para consulta manual. Sin automatización.</div>
                </div>
              </div>
              <span className="badge badge-contacted text-xs">Referencia</span>
            </div>
          </div>
        </div>
        <div className="mt-4 p-3 bg-bg-primary rounded border border-border">
          <div className="flex items-start gap-2">
            <Lightbulb size={16} className="text-text-secondary mt-0.5 shrink-0" />
            <div className="text-xs text-text-secondary">
              <span className="font-medium text-text-primary">¿Por qué no automatizamos LinkedIn?</span>
              {' '}LinkedIn detecta y penaliza la automatización. La plataforma monitorea X, Instagram, Google News y webs corporativas — fuentes públicas sin riesgo. Si aparece un perfil de LinkedIn, lo verás como enlace para consulta manual desde tu cuenta real.
            </div>
          </div>
        </div>
      </div>

      {/* Criterios de calificación (ICP) */}
      <div className="card-nx mb-6">
        <div className="flex justify-between items-center mb-1">
          <h3 className="font-bold text-text-primary">Criterios de calificación (ICP)</h3>
          <button className="btn-ghost text-xs flex items-center gap-1" onClick={resetCriterios}>
            <RotateCcw size={12} /> Restablecer
          </button>
        </div>
        <p className="text-sm text-text-secondary mb-5">Define qué pesa más para ti. La IA aplica tus criterios, no los inventa.</p>

        <div className="space-y-5 mb-6">
          {CRITERIO_LABELS.map((c) => (
            <div key={c.key}>
              <div className="flex items-center justify-between mb-1.5">
                <div>
                  <span className="text-sm font-medium text-text-primary">{c.label}</span>
                  <span className="text-xs text-text-tertiary ml-2">{c.desc}</span>
                </div>
                <span className="text-sm font-bold text-accent-blue w-10 text-right">{criterios[c.key]}</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={criterios[c.key]}
                onChange={(e) => setCriterio(c.key, Number(e.target.value))}
                className="w-full"
              />
            </div>
          ))}
        </div>

        {totalPesos !== 100 && (
          <div className="mb-4 p-3 bg-accent-amber/10 border border-accent-amber/30 rounded-lg flex items-center gap-2 text-xs text-accent-amber">
            <AlertTriangle size={13} className="shrink-0" />
            Los pesos suman {totalPesos}. Los scores se normalizan a 100 automáticamente.
          </div>
        )}

        {/* Demo viva */}
        <div className="p-4 bg-bg-elevated rounded-lg border border-border">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent-blue flex items-center justify-center font-bold text-white text-xs">{ejemplo.initials}</div>
              <div>
                <div className="text-sm font-medium text-text-primary">{ejemplo.name}</div>
                <div className="text-xs text-text-secondary">{ejemplo.title} · {ejemplo.company}</div>
              </div>
            </div>
            <div className="text-right">
              <div className={`text-2xl font-bold ${desglose.total >= 80 ? 'text-accent-green' : desglose.total >= 50 ? 'text-accent-amber' : 'text-text-tertiary'}`}>{desglose.total}</div>
              <div className="text-[10px] text-text-tertiary">score con tus criterios (base {ejemplo.score})</div>
            </div>
          </div>
          <div className="text-xs text-text-secondary font-mono bg-bg-primary rounded p-2.5">
            Cargo +{desglose.partes.cargo} · Industria +{desglose.partes.industria} · Tamaño +{desglose.partes.tamano} · Señal +{desglose.partes.senal} · Red +{desglose.partes.red} = {desglose.total}
          </div>
          <div className="mt-2 text-xs text-text-tertiary flex items-center gap-1.5">
            <Lightbulb size={12} className="shrink-0" /> Ajusta hasta que el score calce con tu criterio. Así se calibra el modelo.
          </div>
        </div>
      </div>

      {/* Bitácora de búsquedas (equipo) */}
      <div className="card-nx mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-text-primary flex items-center gap-2"><History size={18} className="text-text-secondary" /> Bitácora de búsquedas</h3>
          <button className="btn-secondary text-sm flex items-center gap-1.5" onClick={exportarBitacora}>
            <Download size={14} /> Exportar JSON
          </button>
        </div>
        <p className="text-sm text-text-secondary mb-4">Registro de las búsquedas realizadas: cómo busca el equipo entrena el modelo de calificación.</p>
        <BitacoraTable />
      </div>

      {/* Usuarios */}
      <div className="card-nx">
        <h3 className="font-bold text-text-primary mb-4">Usuarios</h3>
        <div className="space-y-3 mb-4">
          {users.map((user) => (
            <div key={user.email} className="flex items-center justify-between p-3 bg-bg-elevated rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white ${user.color === 'blue' ? 'bg-accent-blue' : user.color === 'green' ? 'bg-green-500' : 'bg-purple-500'}`}>
                  {user.initials}
                </div>
                <div>
                  <div className="font-medium text-text-primary">{user.name}</div>
                  <div className="text-xs text-text-secondary">{user.email}</div>
                </div>
              </div>
              <span className={`badge ${user.role === 'Admin' ? 'badge-new' : 'badge-contacted'}`}>{user.role}</span>
            </div>
          ))}
        </div>
        <button className="btn-secondary text-sm">+ Invitar usuario</button>
      </div>
    </div>
  );
}

function BitacoraTable() {
  const bitacora = useBitacora();
  if (bitacora.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-sm text-text-secondary mb-1">Sin búsquedas registradas todavía</div>
        <div className="text-xs text-text-tertiary">Cuando se realicen búsquedas en la plataforma, aparecerán acá con sus filtros y resultados.</div>
      </div>
    );
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr>
            <th className="py-3">Fecha</th>
            <th className="py-3">Búsqueda</th>
            <th className="py-3">Filtros</th>
            <th className="py-3">Fuentes</th>
            <th className="py-3">Resultados</th>
          </tr>
        </thead>
        <tbody>
          {bitacora.slice(0, 10).map((b, i) => (
            <tr key={i} className="border-t border-border">
              <td className="py-3 pr-4 text-xs text-text-tertiary whitespace-nowrap">
                {new Date(b.ts).toLocaleString('es-CL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}
              </td>
              <td className="py-3 pr-4 text-sm text-text-primary max-w-[220px] truncate">{b.query}</td>
              <td className="py-3 pr-4 text-xs text-text-secondary max-w-[260px] truncate">
                {b.filtros.rubro.length > 0 ? `Rubro: ${b.filtros.rubro.join(', ')} · ` : ''}
                {b.filtros.cargo !== 'Todos' ? `Cargo: ${b.filtros.cargo} · ` : ''}
                {b.filtros.ubicacion !== 'Todas' ? `Región: ${b.filtros.ubicacion} · ` : ''}
                {b.filtros.tamano !== 'Cualquiera' ? `Tamaño: ${b.filtros.tamano} · ` : ''}
                {b.filtros.experiencia.length > 0 ? `Exp: ${b.filtros.experiencia.join('+')} · ` : ''}
                {b.filtros.senales ? 'Solo señales · ' : ''}
                {b.filtros.scoreMin > 0 ? `Score ≥ ${b.filtros.scoreMin} · ` : ''}
                {b.filtros.perfil !== 'Cualquiera' ? `Perfil: ${b.filtros.perfil} · ` : ''}
                {b.filtros.empresa ? `Empresa: ${b.filtros.empresa}` : ''}
              </td>
              <td className="py-3 pr-4 text-xs text-text-secondary max-w-[180px] truncate">{b.fuentes.join(', ')}</td>
              <td className="py-3 text-sm font-medium text-text-primary">{b.resultados}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
