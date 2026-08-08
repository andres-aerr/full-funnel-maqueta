'use client';

import { Mail, Smartphone, MessageCircle, Link2, ShieldCheck, ArrowRight, Plus, Check } from 'lucide-react';
import { contactosRed } from '@/lib/mockData';
import { ContactoRed } from '@/lib/types';
import { useProspectos, getBaseProspects, addProspecto } from '@/lib/prospectosStore';

const fuentesConectadas = [
  { icono: Mail, nombre: 'Outlook', detalle: 'Sincronizado con tu bandeja corporativa' },
  { icono: Smartphone, nombre: 'Teléfono / contactos', detalle: 'Export vCard — solo lectura' },
  { icono: MessageCircle, nombre: 'WhatsApp', detalle: 'Contactos del equipo' },
  { icono: Link2, nombre: 'Red de LinkedIn', detalle: 'Export único, legal — sin automatización' },
];

const CRUCES: { prospectoId: string; nombre: string; owner: string; ownerColor: string; dato: string }[] = [
  { prospectoId: '1', nombre: 'María Torres', owner: 'Boris', ownerColor: '#3B82F6', dato: 'WhatsApp +56 9 8765 4321 · correo' },
  { prospectoId: '3', nombre: 'Ana Gómez', owner: 'Agustín', ownerColor: '#10B981', dato: 'correo ana.gomez@falabella.cl' },
  { prospectoId: '2', nombre: 'Juan Pérez', owner: 'Rodrigo', ownerColor: '#8B5CF6', dato: 'teléfono +56 9 7123 4455' },
];

const sourceMap: Record<ContactoRed['source'], string> = {
  outlook: 'Outlook', telefono: 'Teléfono', whatsapp: 'WhatsApp', linkedin: 'LinkedIn',
};

const colorHex = (c: string) => c === 'blue' ? '#B91C33' : c === 'green' ? '#10B981' : c === 'purple' ? '#8B5CF6' : c === 'amber' ? '#F59E0B' : c === 'red' ? '#EF4444' : '#64748B';

export default function ContactosPage() {
  useProspectos();
  const baseProspects = getBaseProspects();
  const nombresBase = new Set(baseProspects.map((p) => p.name));

  const crearProspecto = (c: ContactoRed) => {
    if (nombresBase.has(c.name)) return;
    addProspecto({
      id: `con-${c.id}`,
      name: c.name,
      initials: c.initials,
      color: c.color,
      title: c.title,
      company: c.company,
      industry: '—',
      employees: undefined,
      revenue: undefined,
      score: 55,
      status: 'nuevo',
      sources: ['manual'],
      signals: ['Contacto importado desde tu red', 'Fuente: ' + sourceMap[c.source]],
      lastActivity: 'Ahora',
      lastRefreshed: 'Ahora',
      email: c.email,
      phone: c.phone,
      linkedin: undefined,
      socials: undefined,
      location: 'Chile',
      bio: `Contacto de la red de Full Funnel, importado desde ${sourceMap[c.source]}.`,
      tags: ['Red existente'],
    });
  };

  return (
    <div className="p-8 fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-1">Contactos</h1>
        <p className="text-text-secondary">Tu red conectada con la plataforma</p>
      </div>

      {/* Fuentes conectadas */}
      <div className="card-nx mb-8">
        <h3 className="font-bold text-text-primary mb-4">Fuentes conectadas</h3>
        <div className="grid grid-cols-2 gap-3 mb-4">
          {fuentesConectadas.map((f) => (
            <div key={f.nombre} className="p-4 bg-bg-elevated rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-3">
                  <f.icono size={22} className="text-text-secondary" />
                  <div>
                    <div className="font-medium text-text-primary">{f.nombre}</div>
                    <div className="text-xs text-text-secondary">{f.detalle}</div>
                  </div>
                </div>
                <span className="status-dot status-running" />
              </div>
            </div>
          ))}
        </div>
        <div className="p-3 bg-bg-primary rounded-lg border border-border flex items-start gap-2">
          <ShieldCheck size={16} className="text-accent-green mt-0.5 shrink-0" />
          <div className="text-xs text-text-secondary">
            <span className="font-medium text-text-primary">Solo usas tus contactos para cruzar con prospectos.</span>
            {' '}Nada se comparte ni se vende.
          </div>
        </div>
      </div>

      {/* Cruce con prospectos */}
      <div className="card-nx mb-8">
        <h3 className="font-bold text-text-primary mb-1">Cruce con prospectos</h3>
        <p className="text-sm text-text-secondary mb-5">Prospectos del pipeline que ya existen en los contactos de alguien del equipo — abordaje natural.</p>
        <div className="space-y-3">
          {CRUCES.map((c) => (
            <div key={c.prospectoId} className="flex items-center justify-between p-4 bg-bg-elevated rounded-lg">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-accent-deep flex items-center justify-center font-bold text-white text-xs shrink-0">
                  {c.nombre.split(' ').map((w) => w[0]).slice(0, 2).join('')}
                </div>
                <div className="min-w-0">
                  <div className="font-medium text-text-primary">{c.nombre}</div>
                  <div className="text-xs text-text-secondary flex items-center gap-1.5 flex-wrap">
                    En contacto de:
                    <span className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full font-medium" style={{ background: `${c.ownerColor}22`, color: c.ownerColor }}>
                      {c.owner}
                    </span>
                    <span className="text-text-tertiary">· {c.dato}</span>
                  </div>
                </div>
              </div>
              <a href={`/pipeline?prospecto=${c.prospectoId}`} className="btn-secondary text-xs shrink-0 flex items-center gap-1">
                Ver prospecto <ArrowRight size={12} />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Contactos sin prospecto aún */}
      <div className="card-nx">
        <h3 className="font-bold text-text-primary mb-4">Contactos sin prospecto aún</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="py-3">Nombre</th>
                <th className="py-3">Empresa</th>
                <th className="py-3">Cargo</th>
                <th className="py-3">Fuente</th>
                <th className="py-3">Contacto</th>
                <th className="py-3"></th>
              </tr>
            </thead>
            <tbody>
              {contactosRed.map((c) => {
                const enBase = nombresBase.has(c.name);
                return (
                  <tr key={c.id} className="border-t border-border">
                    <td className="py-4 pr-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-white text-xs shrink-0" style={{ background: colorHex(c.color) }}>
                          {c.initials}
                        </div>
                        <span className="font-medium text-text-primary">{c.name}</span>
                      </div>
                    </td>
                    <td className="py-4 pr-4 text-text-secondary whitespace-nowrap">{c.company}</td>
                    <td className="py-4 pr-4 text-text-secondary">{c.title}</td>
                    <td className="py-4 pr-4"><span className="text-xs text-text-secondary">{sourceMap[c.source]}</span></td>
                    <td className="py-4 pr-4 text-xs text-text-secondary whitespace-nowrap">{c.phone || c.email || '—'}</td>
                    <td className="py-4">
                      <button
                        className={`btn-secondary text-xs flex items-center gap-1 ${enBase ? 'opacity-50 pointer-events-none' : ''}`}
                        onClick={() => crearProspecto(c)}
                      >
                        {enBase ? <><Check size={12} /> En base</> : <><Plus size={12} /> Crear prospecto</>}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
