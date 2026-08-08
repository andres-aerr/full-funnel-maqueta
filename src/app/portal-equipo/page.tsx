'use client';

import { useState } from 'react';
import { FileText, Clapperboard, BookMarked, BookOpen, Bot, MessageSquare, Clock, CheckCircle2, ClipboardList, AlertTriangle, Lightbulb, ArrowLeft, type LucideIcon } from 'lucide-react';
import { learningResources, roleplayScenarios, copilotChatHistory } from '@/lib/mockData';
import { ChatMessage } from '@/lib/types';

const docIcons: Record<string, LucideIcon> = { document: FileText, video: Clapperboard, guide: BookMarked };

export default function PortalEquipoPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeTab, setActiveTab] = useState<'learning' | 'copilot' | 'roleplay'>('learning');
  const [copilotInput, setCopilotInput] = useState('');
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>(copilotChatHistory);
  const [activeRoleplay, setActiveRoleplay] = useState<typeof roleplayScenarios[0] | null>(null);
  const [roleplayMessages, setRoleplayMessages] = useState<ChatMessage[]>([]);
  const [roleplayInput, setRoleplayInput] = useState('');
  const [feedback, setFeedback] = useState('');

  const startRoleplay = (scenario: typeof roleplayScenarios[0]) => {
    setActiveRoleplay(scenario);
    setRoleplayMessages([{
      id: 'rp-start', role: 'assistant', content: scenario.initialMessage,
      timestamp: new Date().toLocaleTimeString(),
    }]);
    setFeedback('');
    setRoleplayInput('');
  };

  const sendRoleplayMessage = () => {
    if (!roleplayInput.trim() || !activeRoleplay) return;
    const userMsg: ChatMessage = {
      id: `rp-u-${Date.now()}`, role: 'user', content: roleplayInput,
      timestamp: new Date().toLocaleTimeString(),
    };
    setRoleplayMessages(prev => [...prev, userMsg]);
    setRoleplayInput('');

    // Simulate AI response with feedback
    setTimeout(() => {
      const aiMsg: ChatMessage = {
        id: `rp-a-${Date.now()}`, role: 'assistant',
        content: activeRoleplay.id === 'rp1'
          ? 'Entiendo tu frustración. Según el protocolo de crisis, necesito escalar esto inmediatamente. ¿Puedes darme 30 minutos para investigar y volver a contactarte con información precisa?'
          : activeRoleplay.id === 'rp2'
          ? 'Buena pregunta. A diferencia de las consultoras grandes, nosotros operamos como extensión de tu equipo con atención directa de socios. ¿Qué es lo que más valoras de tu proveedor actual?'
          : 'Entiendo la urgencia. Según nuestro protocolo, eventos de esa escala requieren al menos 4 semanas. Pero puedo proponerte una solución intermedia: ¿qué tal si organizamos un formato más íntimo con los 50 stakeholders clave primero?',
        timestamp: new Date().toLocaleTimeString(),
      };
      setRoleplayMessages(prev => [...prev, aiMsg]);

      // Generate feedback
      const responses = roleplayMessages.filter(m => m.role === 'user').length;
      if (responses >= 1) {
        const feedbackOptions = [
          'Citó el manual de operaciones en su respuesta (+10 pts).\nPodría haber mostrado más empatía en el tono inicial.\nSugerencia: Revisar página 8 de la Guía de Crisis para frases de contención emocional.',
          'Identificó correctamente la objeción y preguntó por necesidades (+15 pts).\nNo diferenció claramente el valor de Full Funnel vs. competencia.\nSugerencia: Practicar los 3 diferenciadores clave del Manual página 5.',
          'Ofreció una alternativa viable dentro del protocolo (+10 pts).\nMantuvo un tono profesional y servicial.\nSugerencia: Excelente manejo. Considerar ofrecer un descuento por urgencia para cerrar.',
        ];
        setFeedback(feedbackOptions[responses - 1] || feedbackOptions[0]);
      }
    }, 1000);
  };

  const sendCopilotMessage = () => {
    if (!copilotInput.trim()) return;
    const userMsg: ChatMessage = { id: `c-${Date.now()}`, role: 'user', content: copilotInput, timestamp: new Date().toLocaleTimeString() };
    setChatHistory(prev => [...prev, userMsg]);
    setCopilotInput('');

    setTimeout(() => {
      const aiMsg: ChatMessage = {
        id: `c-a-${Date.now()}`, role: 'assistant',
        content: 'Según el Manual de Operaciones (página 24), el proceso estándar incluye: 1) Documentar la solicitud, 2) Validar con el equipo, 3) Responder en máximo 2 horas. ¿Necesitas más detalle sobre algún paso específico?',
        timestamp: new Date().toLocaleTimeString(),
      };
      setChatHistory(prev => [...prev, aiMsg]);
    }, 1000);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-primary">
        <div className="card-nx max-w-md w-full">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-text-primary mb-2">Full Funnel</h1>
            <p className="text-text-secondary">Portal del Equipo · Full Funnel</p>
          </div>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-text-primary mb-2 block">Usuario</label>
              <input type="text" defaultValue="magdalena.munoz@fullfunnel.cl" />
            </div>
            <div>
              <label className="text-sm font-medium text-text-primary mb-2 block">Contraseña</label>
              <input type="password" defaultValue="••••••••" />
            </div>
            <button className="btn-primary w-full" onClick={() => setIsLoggedIn(true)}>Ingresar</button>
          </div>
          <p className="text-xs text-text-tertiary text-center mt-4">
            Este es un portal independiente para colaboradores. No tiene acceso a datos de prospección ni pipeline.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg-primary flex">
      {/* Sidebar colaborador */}
      <aside className="w-56 bg-bg-secondary border-r border-border p-4 flex flex-col shrink-0">
        <div className="mb-6">
          <h1 className="text-lg font-bold text-text-primary">Full Funnel</h1>
          <p className="text-xs text-text-secondary">Portal Equipo</p>
        </div>
        <nav className="flex-1 space-y-2">
          {[
            { id: 'learning' as const, label: 'Ruta de Aprendizaje', icon: BookOpen },
            { id: 'copilot' as const, label: 'Copiloto Operativo', icon: Bot },
            { id: 'roleplay' as const, label: 'Simulador de Casos', icon: MessageSquare },
          ].map(item => (
            <button
              key={item.id}
              className={`sidebar-item ${activeTab === item.id ? 'active' : ''}`}
              onClick={() => { setActiveTab(item.id); setActiveRoleplay(null); setRoleplayMessages([]); }}
            >
              <item.icon size={16} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
        <div className="pt-4 border-t border-border">
          <div className="text-xs text-text-secondary">Colaborador</div>
          <div className="font-medium text-sm text-text-primary mt-1">Magdalena Muñoz</div>
          <button className="btn-secondary text-xs w-full mt-3" onClick={() => setIsLoggedIn(false)}>Salir</button>
        </div>
      </aside>

      {/* Contenido */}
      <main className="flex-1 overflow-y-auto p-8" style={{ height: '100vh' }}>
        {/* RUTA DE APRENDIZAJE */}
        {activeTab === 'learning' && (
          <div>
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-text-primary mb-1">Ruta de Aprendizaje</h1>
              <p className="text-text-secondary">{learningResources.filter(r => r.completed).length}/{learningResources.length} recursos completados</p>
            </div>
            <div className="space-y-3">
              {learningResources.map(res => (
                <div key={res.id} className={`card-nx flex items-center justify-between ${res.completed ? 'opacity-70' : ''}`}>
                  <div className="flex items-center gap-4">
                    {(() => { const Icon = docIcons[res.type] || FileText; return <Icon size={22} className="text-text-secondary shrink-0" />; })()}
                    <div>
                      <div className="font-bold text-text-primary">{res.title}</div>
                      <div className="flex items-center gap-2 text-xs text-text-secondary mt-1">
                        <span>{res.type}</span>
                        <span>·</span>
                        <span>{res.category}</span>
                        <span>·</span>
                        <span className="flex items-center gap-1"><Clock size={12} /> {res.duration}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {res.completed ? (
                      <span className="text-accent-green text-sm flex items-center gap-1.5"><CheckCircle2 size={16} /> Completado</span>
                    ) : (
                      <button className="btn-primary text-sm">Iniciar</button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* COPILOTO OPERATIVO */}
        {activeTab === 'copilot' && (
          <div className="flex flex-col h-full">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-text-primary mb-1">Copiloto Operativo</h1>
              <p className="text-text-secondary">Haz preguntas sobre procesos internos de Full Funnel</p>
            </div>
            <div className="flex-1 card-nx mb-4 overflow-y-auto space-y-3">
              {chatHistory.map(msg => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[70%] p-3 rounded-lg text-sm ${
                    msg.role === 'user' ? 'bg-accent-blue text-white' : 'bg-bg-elevated text-text-primary'
                  }`}>
                    <div className="text-xs opacity-70 mb-1">{msg.role === 'user' ? 'Tú' : 'Copiloto'} · {msg.timestamp}</div>
                    <div className="whitespace-pre-wrap">{msg.content}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2">
              <input
                type="text" placeholder="Pregunta sobre procesos, manuales, pautas..."
                value={copilotInput} onChange={e => setCopilotInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendCopilotMessage()}
              />
              <button className="btn-primary shrink-0" onClick={sendCopilotMessage}>Enviar</button>
            </div>
          </div>
        )}

        {/* SIMULADOR ROLEPLAY */}
        {activeTab === 'roleplay' && (
          <div className="flex flex-col h-full">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-text-primary mb-1">Simulador de Casos B2B</h1>
              <p className="text-text-secondary">Practica escenarios reales con retroalimentación en tiempo real</p>
            </div>

            {!activeRoleplay ? (
              <div className="space-y-3">
                {roleplayScenarios.map(scenario => (
                  <div key={scenario.id} className="card-nx flex items-center justify-between">
                    <div>
                      <div className="font-bold text-text-primary mb-1">{scenario.title}</div>
                      <div className="text-sm text-text-secondary mb-2">{scenario.description}</div>
                      <div className="flex items-center gap-2 text-xs">
                        <span className={`score-${scenario.difficulty === 'avanzado' ? 'low' : scenario.difficulty === 'intermedio' ? 'medium' : 'high'}`}>{scenario.difficulty}</span>
                      </div>
                    </div>
                    <button className="btn-primary text-sm" onClick={() => startRoleplay(scenario)}>Iniciar</button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col flex-1">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="font-bold text-text-primary">{activeRoleplay.title}</span>
                    <span className="text-xs text-text-secondary ml-3">Persona: {activeRoleplay.persona}</span>
                  </div>
                  <button className="btn-secondary text-sm flex items-center gap-1.5" onClick={() => setActiveRoleplay(null)}><ArrowLeft size={14} /> Salir</button>
                </div>

                <div className="flex-1 card-nx mb-4 overflow-y-auto space-y-3">
                  {roleplayMessages.map(msg => (
                    <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[70%] p-3 rounded-lg text-sm ${
                        msg.role === 'user' ? 'bg-accent-blue text-white' : 'bg-bg-elevated text-text-primary'
                      }`}>
                        <div className="text-xs opacity-70 mb-1">
                          {msg.role === 'user' ? 'Tú' : 'Cliente (IA)'} · {msg.timestamp}
                        </div>
                        {msg.content}
                      </div>
                    </div>
                  ))}
                </div>

                {feedback && (
                  <div className="card-nx mb-4 border-accent-amber/30 bg-accent-amber/5">
                    <div className="text-sm font-bold text-text-primary mb-2 flex items-center gap-2"><ClipboardList size={16} /> Retroalimentación</div>
                    <div className="space-y-2">
                      {feedback.split('\n').map((line, i) => (
                        <div key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                          {line.startsWith('Citó') || line.startsWith('Identificó') || line.startsWith('Ofreció') || line.startsWith('Mantuvo') ? (
                            <CheckCircle2 size={14} className="text-accent-green mt-0.5 shrink-0" />
                          ) : line.startsWith('Podría') || line.startsWith('No diferenció') ? (
                            <AlertTriangle size={14} className="text-accent-amber mt-0.5 shrink-0" />
                          ) : (
                            <Lightbulb size={14} className="text-text-secondary mt-0.5 shrink-0" />
                          )}
                          <span>{line}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  <input
                    type="text" placeholder="Escribe tu respuesta..."
                    value={roleplayInput} onChange={e => setRoleplayInput(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && sendRoleplayMessage()}
                  />
                  <button className="btn-primary shrink-0" onClick={sendRoleplayMessage}>Responder</button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
