'use client';

import { useState } from 'react';
import {
  Sparkles, Copy, Pencil, Send, Mail, Clock, CheckCircle2, AlertCircle,
  ShieldCheck, CalendarClock, Users, ChevronRight, BellRing, X,
} from 'lucide-react';
import { useSecuencias, addEnvioProgramado } from '@/lib/secuenciasStore';
import { prospects, searchFindings } from '@/lib/mockData';

const prospectosDisponibles = [
  ...prospects.map((p) => ({ id: p.id, label: `${p.name} · ${p.company}` })),
  ...searchFindings.map((p) => ({ id: p.id, label: `${p.name} · ${p.company}` })),
];

const PLANTILLAS = ['Brochure de servicios', 'Propuesta comercial', 'Follow-up'];

const secuenciaPasos = [
  { id: '1', titulo: 'Correo de presentación', descripcion: 'Enviado el 4 de agosto', estado: 'enviado' as const, fecha: '4 agosto', icono: 'check' as const },
  { id: '2', titulo: 'Follow-up si no abre', descripcion: 'No abrió en 3 días → reenviar automáticamente el martes 11 agosto', estado: 'programado' as const, icono: 'clock' as const },
  { id: '3', titulo: 'Alerta de respuesta', descripcion: 'Si responde → notificar a Boris al tiro', estado: 'alerta' as const, icono: 'alert' as const },
];

const estadoBadge: Record<string, { label: string; cls: string }> = {
  interesada: { label: 'Interesada', cls: 'badge-meeting' },
  sin_apertura: { label: 'Sin apertura · reenviar', cls: 'badge-contacted' },
  enviado: { label: 'Enviado', cls: 'badge-new' },
  pendiente: { label: 'Pendiente', cls: 'badge-discarded' },
};

export default function MensajesPage() {
  const [tab, setTab] = useState<'generador' | 'secuencias'>('generador');
  const [generated, setGenerated] = useState(false);

  const [envioProspecto, setEnvioProspecto] = useState(prospectosDisponibles[0]?.label || '');
  const [envioPlantilla, setEnvioPlantilla] = useState(PLANTILLAS[0]);
  const [envioFecha, setEnvioFecha] = useState('11 agosto 2026');
  const [envioHora, setEnvioHora] = useState('09:00');
  const [confirmando, setConfirmando] = useState(false);

  const [masivosSel, setMasivosSel] = useState<string[]>([]);
  const [confirmandoMasivo, setConfirmandoMasivo] = useState(false);

  const secuencias = useSecuencias();

  const confirmarEnvio = () => {
    addEnvioProgramado({
      prospecto: envioProspecto,
      plantilla: envioPlantilla,
      fecha: envioFecha,
      hora: envioHora,
    });
    setConfirmando(false);
  };

  const confirmarMasivo = () => {
    masivosSel.forEach((p) => {
      addEnvioProgramado({ prospecto: p, plantilla: envioPlantilla, fecha: envioFecha, hora: envioHora });
    });
    setMasivosSel([]);
    setConfirmandoMasivo(false);
  };

  return (
    <div className="p-8 fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-1">Mensajes</h1>
        <p className="text-text-secondary">IA que escribe como tú, basada en datos reales del prospecto</p>
      </div>

      <div className="flex gap-2 border-b border-border mb-8">
        <button className={`tab-nx ${tab === 'generador' ? 'active' : ''}`} onClick={() => setTab('generador')}>Generador</button>
        <button className={`tab-nx ${tab === 'secuencias' ? 'active' : ''}`} onClick={() => setTab('secuencias')}>Secuencias y envíos</button>
      </div>

      {tab === 'generador' && (
        <div className="grid grid-cols-2 gap-6">
          <div className="card-nx">
            <h3 className="font-bold text-text-primary mb-4">Configurar mensaje</h3>
            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-text-primary mb-2 block">Prospecto</label>
                <select>
                  <option>María Torres · Minera Los Andes</option>
                  <option>Juan Pérez · Constructora Salfa</option>
                  <option>Ana Gómez · Retail Falabella</option>
                </select>
              </div>
              <div>
                <label className="text-sm font-medium text-text-primary mb-2 block">Canal</label>
                <div className="flex gap-2">
                  <button className="btn-primary text-sm">LinkedIn</button>
                  <button className="btn-secondary text-sm">Email</button>
                  <button className="btn-secondary text-sm">WhatsApp</button>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-text-primary mb-2 block">Tono</label>
                <select><option>Profesional cercano</option><option>Formal ejecutivo</option></select>
              </div>
              <div>
                <label className="text-sm font-medium text-text-primary mb-2 block">Modelo IA</label>
                <select><option>Claude 3.5 Sonnet (recomendado)</option><option>GPT-4 Turbo</option></select>
              </div>
              <button className="btn-primary w-full flex items-center justify-center gap-2" onClick={() => setGenerated(true)}><Sparkles size={16} /> Generar con IA</button>
            </div>
          </div>

          <div className="card-nx">
            <h3 className="font-bold text-text-primary mb-4">Mensaje generado</h3>
            <div className="min-h-[300px] bg-bg-elevated p-5 rounded-lg mb-4">
              {!generated ? (
                <p className="text-text-secondary italic text-center pt-20">Selecciona un prospecto y haz click en Generar</p>
              ) : (
                <div className="space-y-3 text-sm">
                  <p className="font-medium text-text-secondary mb-4">Para: María Torres · LinkedIn · Claude 3.5 Sonnet</p>
                  <p className="text-text-primary leading-relaxed">Estimada María,</p>
                  <p className="text-text-primary leading-relaxed">Vi tu comentario sobre liderazgo en minería y me hizo sentido con lo que estamos viendo con varios clientes del sector. Con la expansión de $500M que Minera Los Andes acaba de anunciar, imagino que la estrategia de comunicaciones va a necesitar escalar rápido.</p>
                  <p className="text-text-primary leading-relaxed">En Full Funnel trabajamos con empresas como CyD Ingeniería en situaciones similares — expansión con foco en relacionamiento comunitario y stakeholders.</p>
                  <p className="text-text-primary leading-relaxed">¿Te sirve una conversación de 20 min la próxima semana?</p>
                  <p className="text-text-primary leading-relaxed">Saludos,<br />Boris</p>
                </div>
              )}
            </div>
            <div className="flex gap-3">
              <button className="btn-secondary flex-1 text-sm flex items-center justify-center gap-1.5"><Copy size={14} /> Copiar</button>
              <button className="btn-secondary flex-1 text-sm flex items-center justify-center gap-1.5"><Pencil size={14} /> Editar</button>
              <button className="btn-primary flex-1 text-sm flex items-center justify-center gap-1.5"><Send size={14} /> Enviar</button>
            </div>
          </div>

          <div className="card-nx col-span-2">
            <h3 className="font-bold text-text-primary mb-4">Historial de mensajes</h3>
            <div className="text-center py-8 text-text-secondary">No hay mensajes en el historial aún</div>
          </div>
        </div>
      )}

      {tab === 'secuencias' && (
        <div className="space-y-6">
          {/* Secuencia de correo */}
          <div className="card-nx">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-text-primary flex items-center gap-2"><Mail size={18} className="text-text-secondary" /> Secuencia de correo</h3>
              <div className="flex gap-2">
                <button className="btn-secondary text-sm">Pausar secuencia</button>
                <button className="btn-ghost text-sm flex items-center gap-1"><Pencil size={12} /> Editar pasos</button>
              </div>
            </div>
            <div className="space-y-0">
              {secuenciaPasos.map((paso, i) => (
                <div key={paso.id} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${paso.estado === 'enviado' ? 'bg-accent-green/15 text-accent-green' : paso.estado === 'programado' ? 'bg-accent-amber/10 text-accent-amber' : 'bg-accent-blue/10 text-accent-blue'}`}>
                      {paso.icono === 'check' && <CheckCircle2 size={16} />}
                      {paso.icono === 'clock' && <Clock size={16} />}
                      {paso.icono === 'alert' && <AlertCircle size={16} />}
                    </div>
                    {i < secuenciaPasos.length - 1 && <div className="w-px flex-1 bg-border my-1" />}
                  </div>
                  <div className="pb-6">
                    <div className="font-medium text-text-primary">{paso.titulo}</div>
                    <div className="text-sm text-text-secondary">{paso.descripcion}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Tracking por prospecto */}
          <div className="card-nx">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-text-primary">Tracking por prospecto</h3>
              <span className="text-xs text-text-secondary">Sincronizado con Outlook</span>
            </div>
            {secuencias.tracking.length === 0 ? (
              <div className="text-center py-8 text-text-secondary">Aún no hay correos en secuencia</div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr>
                      <th className="py-3">Prospecto</th>
                      <th className="py-3">Enviado</th>
                      <th className="py-3">Entregado</th>
                      <th className="py-3">Abierto</th>
                      <th className="py-3">Respondió</th>
                      <th className="py-3">Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {secuencias.tracking.map((t) => {
                      const badge = estadoBadge[t.estado];
                      const esAlerta = t.estado === 'interesada';
                      return (
                        <tr key={t.prospectoId} className={`border-t border-border ${esAlerta ? 'bg-accent-green/5' : ''}`}>
                          <td className="py-4 pr-4">
                            <div className="font-medium text-text-primary flex items-center gap-2">
                              {t.nombre}
                              {esAlerta && (
                                <span className="text-[10px] bg-accent-green/20 text-accent-green px-2 py-0.5 rounded-full font-semibold flex items-center gap-1">
                                  <BellRing size={10} /> Nueva respuesta — revisar
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-4 pr-4 text-text-secondary whitespace-nowrap">{t.enviado}</td>
                          <td className="py-4 pr-4 text-text-secondary whitespace-nowrap">{t.entregado}</td>
                          <td className="py-4 pr-4 text-text-secondary whitespace-nowrap">{t.abierto || '—'}</td>
                          <td className="py-4 pr-4 text-text-secondary whitespace-nowrap">{t.respondio || '—'}</td>
                          <td className="py-4"><span className={`badge ${badge.cls}`}>{badge.label}</span></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-6">
            {/* Envío programado */}
            <div className="card-nx">
              <h3 className="font-bold text-text-primary mb-4 flex items-center gap-2"><CalendarClock size={18} className="text-text-secondary" /> Programar envío</h3>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-text-primary mb-2 block">Prospecto</label>
                  <select value={envioProspecto} onChange={(e) => setEnvioProspecto(e.target.value)}>
                    {prospectosDisponibles.map((p) => <option key={p.id}>{p.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-text-primary mb-2 block">Plantilla</label>
                  <select value={envioPlantilla} onChange={(e) => setEnvioPlantilla(e.target.value)}>
                    {PLANTILLAS.map((p) => <option key={p}>{p}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium text-text-primary mb-2 block">Fecha</label>
                    <input type="text" value={envioFecha} onChange={(e) => setEnvioFecha(e.target.value)} />
                  </div>
                  <div>
                    <label className="text-sm font-medium text-text-primary mb-2 block">Hora</label>
                    <input type="text" value={envioHora} onChange={(e) => setEnvioHora(e.target.value)} />
                  </div>
                </div>
                <button className="btn-primary w-full flex items-center justify-center gap-2" onClick={() => setConfirmando(true)}>
                  <CalendarClock size={15} /> Programar envío
                </button>
              </div>
            </div>

            {/* Envío masivo */}
            <div className="card-nx">
              <h3 className="font-bold text-text-primary mb-4 flex items-center gap-2"><Users size={18} className="text-text-secondary" /> Envío masivo</h3>
              <div className="text-sm text-text-secondary mb-3">Selecciona prospectos del mismo perfil:</div>
              <div className="space-y-2 mb-4 max-h-48 overflow-y-auto pr-1">
                {secuencias.tracking.map((t) => (
                  <label key={t.prospectoId} className="flex items-center gap-2 text-sm text-text-primary cursor-pointer p-2 bg-bg-elevated rounded-lg">
                    <input type="checkbox" className="w-auto" checked={masivosSel.includes(t.nombre)} onChange={(e) => setMasivosSel(e.target.checked ? [...masivosSel, t.nombre] : masivosSel.filter((n) => n !== t.nombre))} />
                    {t.nombre}
                  </label>
                ))}
              </div>
              <button
                className="btn-primary w-full flex items-center justify-center gap-2"
                onClick={() => setConfirmandoMasivo(true)}
                disabled={masivosSel.length === 0}
                style={masivosSel.length === 0 ? { opacity: 0.5, pointerEvents: 'none' } : undefined}
              >
                <Send size={15} /> Enviar a {masivosSel.length || 0} contactos
              </button>
            </div>
          </div>

          {/* Envíos programados */}
          <div className="card-nx">
            <h3 className="font-bold text-text-primary mb-4">Envíos programados</h3>
            {secuencias.programados.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-sm text-text-secondary mb-1">Sin envíos programados</div>
                <div className="text-xs text-text-tertiary">Programa un envío o usa el envío masivo con aprobación.</div>
              </div>
            ) : (
              <div className="space-y-2">
                {secuencias.programados.map((e) => (
                  <div key={e.id} className="flex items-center justify-between p-3 bg-bg-elevated rounded-lg">
                    <div className="flex items-center gap-3">
                      <Mail size={15} className="text-text-tertiary shrink-0" />
                      <div>
                        <div className="text-sm font-medium text-text-primary">{e.plantilla} → {e.prospecto}</div>
                        <div className="text-xs text-text-secondary">{e.fecha} · {e.hora}</div>
                      </div>
                    </div>
                    <span className="badge badge-contacted text-xs">{e.estado}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="p-4 bg-bg-elevated rounded-lg border border-border flex items-start gap-2">
            <ShieldCheck size={16} className="text-accent-green mt-0.5 shrink-0" />
            <div className="text-sm text-text-secondary">
              <span className="font-medium text-text-primary">Siempre confirmas antes de enviar.</span>
              {' '}Nada sale sin tu aprobación. Los envíos automáticos están desactivados por defecto.
            </div>
          </div>
        </div>
      )}

      {/* Modal confirmación envío programado */}
      {confirmando && (
        <div className="modal-overlay" onClick={() => setConfirmando(false)}>
          <div className="modal-card max-w-md" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h3 className="font-bold text-text-primary">Confirmar envío programado</h3>
              <button className="text-text-secondary hover:text-text-primary" onClick={() => setConfirmando(false)} aria-label="Cerrar"><X size={18} /></button>
            </div>
            <div className="p-6">
              <p className="text-sm text-text-secondary mb-4">
                ¿Programar envío del <span className="font-medium text-text-primary">{envioPlantilla}</span> a <span className="font-medium text-text-primary">{envioProspecto}</span> para el <span className="font-medium text-text-primary">{envioFecha}</span> a las <span className="font-medium text-text-primary">{envioHora}</span>?
              </p>
              <div className="flex gap-2">
                <button className="btn-primary flex-1" onClick={confirmarEnvio}><CheckCircle2 size={14} /> Confirmar</button>
                <button className="btn-secondary" onClick={() => setConfirmando(false)}>Editar</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal confirmación envío masivo */}
      {confirmandoMasivo && (
        <div className="modal-overlay" onClick={() => setConfirmandoMasivo(false)}>
          <div className="modal-card max-w-md" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h3 className="font-bold text-text-primary">Confirmar envío masivo</h3>
              <button className="text-text-secondary hover:text-text-primary" onClick={() => setConfirmandoMasivo(false)} aria-label="Cerrar"><X size={18} /></button>
            </div>
            <div className="p-6">
              <p className="text-sm text-text-secondary mb-3">Se enviará a <span className="font-medium text-text-primary">{masivosSel.length} contactos</span>:</p>
              <div className="space-y-1.5 mb-4">
                {masivosSel.map((n) => (
                  <div key={n} className="text-sm text-text-primary flex items-center gap-2">
                    <ChevronRight size={13} className="text-text-tertiary" /> {n}
                  </div>
                ))}
              </div>
              <div className="p-3 bg-bg-primary rounded-lg border border-accent-green/30 flex items-start gap-2 mb-4">
                <ShieldCheck size={15} className="text-accent-green mt-0.5 shrink-0" />
                <div className="text-xs text-text-secondary">Siempre confirmas antes de enviar. Nada sale sin tu aprobación.</div>
              </div>
              <div className="flex gap-2">
                <button className="btn-primary flex-1" onClick={confirmarMasivo}><Send size={14} /> Confirmar envío</button>
                <button className="btn-secondary" onClick={() => setConfirmandoMasivo(false)}>Revisar</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

