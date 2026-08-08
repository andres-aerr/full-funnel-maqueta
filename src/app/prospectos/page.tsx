'use client';

import { useState } from 'react';
import {
  Search, BarChart3, Lightbulb, Calendar, Globe, Mail, AtSign, Camera, Eye, Clock,
  Plus, Check, Pencil, X, MessageSquare, Building2, Users, DollarSign, MapPin, Sparkles, Trash2,
  UserRound, RefreshCw, CheckCircle2, AlertCircle, SlidersHorizontal, Settings2,
  Upload, ImagePlus, Brain, Send,
} from 'lucide-react';
import { prospects, preMeetingBriefs, searchFindings } from '@/lib/mockData';
import { Prospect, FiltrosBusqueda, FILTROS_DEFAULT } from '@/lib/types';
import { useProspectos, getBaseProspects, addProspecto, updateProspecto } from '@/lib/prospectosStore';
import { usePipelineStore, addProspectComment, deleteProspectComment } from '@/lib/pipelineStore';
import { useNotas, addNotaPersonal, deleteNotaPersonal } from '@/lib/notasStore';
import { useFuentes, toggleFuente, addFuentePersonalizada, FUENTES_DEFAULT } from '@/lib/fuentesStore';
import { useBitacora, registrarBusqueda } from '@/lib/bitacoraStore';
import { useCriterios } from '@/lib/criteriosStore';
import { calcularScore } from '@/lib/scoreCriterios';

const sourceMap: Record<string, string> = {
  web: 'Web pública', newsletter: 'Newsletter', evento: 'Evento', competencia: 'Web', manual: 'Manual',
};
const statusLabels: Record<string, string> = {
  nuevo: 'Nuevo', contactado: 'Contactado', reunion: 'Reunión', propuesta: 'Propuesta', cerrado: 'Cerrado', descartado: 'Descartado',
};
const getStatusBadge = (s: string) => {
  const m: Record<string, string> = { nuevo: 'badge-new', contactado: 'badge-contacted', reunion: 'badge-meeting', propuesta: 'badge-proposal', cerrado: 'badge-closed', descartado: 'badge-discarded' };
  return m[s] || 'badge-new';
};
const colorHex = (c: string) => c === 'blue' ? '#B91C33' : c === 'green' ? '#10B981' : c === 'purple' ? '#8B5CF6' : c === 'amber' ? '#F59E0B' : c === 'red' ? '#EF4444' : '#64748B';

const AUTHOR_COLORS: Record<string, string> = { Boris: '#3B82F6', 'Agustín': '#10B981', Rodrigo: '#8B5CF6' };

const RUBROS = ['Minería', 'Energía', 'Retail', 'Aviación', 'Banca', 'Financiero', 'Salud', 'Construcción', 'Telecomunicaciones', 'Forestal'];
const CARGOS = ['Todos', 'Gerente General', 'VP / Director', 'Gerencia Comunicaciones', 'Asuntos Públicos', 'Marketing'];
const REGIONES = ['Todas', 'Metropolitana', 'Valparaíso', 'Biobío'];
const TAMANOS = ['Cualquiera', '100-499', '500-999', '1000+'];

const searchSteps = [
  'Buscando en Google News y fuentes públicas...',
  'Analizando artículos y notas de prensa recientes...',
  'Identificando ejecutivos y empresas mencionadas...',
  'Enriqueciendo perfiles con IA...',
  'Comparando con tu base de prospectos existente...',
];

interface EditForm {
  name: string;
  title: string;
  company: string;
  industry: string;
  score: string;
  tags: string;
  email: string;
  phone: string;
  linkedin: string;
}

const extractSteps = [
  'Leyendo documento...',
  'Identificando nombre, cargo y empresa...',
  'Creando ficha del prospecto...',
];

export default function ProspectosPage() {
  const [searching, setSearching] = useState(false);
  const [searchStep, setSearchStep] = useState('');
  const [searchResults, setSearchResults] = useState<Prospect[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [selected, setSelected] = useState<Prospect | null>(null);
  const [noteDraft, setNoteDraft] = useState('');
  const [personalDraft, setPersonalDraft] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [editForm, setEditForm] = useState<EditForm>({ name: '', title: '', company: '', industry: '', score: '50', tags: '', email: '', phone: '', linkedin: '' });

  const [showFiltros, setShowFiltros] = useState(false);
  const [filtros, setFiltros] = useState<FiltrosBusqueda>(FILTROS_DEFAULT);
  const [automatizacion, setAutomatizacion] = useState<'manual' | 'diaria' | 'semanal'>('manual');
  const [showFuentesModal, setShowFuentesModal] = useState(false);
  const [nuevaFuente, setNuevaFuente] = useState('');

  const [extracting, setExtracting] = useState(false);
  const [extractStep, setExtractStep] = useState('');
  const [imagenPreview, setImagenPreview] = useState<string | null>(null);
  const [extracted, setExtracted] = useState<Prospect | null>(null);

  const prospectosState = useProspectos();
  const pipelineState = usePipelineStore();
  const notas = useNotas();
  const fuentes = useFuentes();
  useBitacora();
  const criterios = useCriterios();
  const baseProspects = getBaseProspects();
  const addedIds = new Set(prospectosState.added.map((p) => p.id));

  const aplicarFiltros = (findings: Prospect[]): Prospect[] => {
    return findings.filter((p) => {
      if (filtros.rubro.length > 0 && !filtros.rubro.some((r) => p.industry.includes(r))) return false;
      if (filtros.cargo !== 'Todos') {
        const cargoOk = filtros.cargo === 'Gerente General' ? /gerente general/i.test(p.title)
          : filtros.cargo === 'VP / Director' ? /vp|director|directora/i.test(p.title)
          : filtros.cargo === 'Gerencia Comunicaciones' ? /comunicaciones/i.test(p.title)
          : filtros.cargo === 'Asuntos Públicos' ? /asuntos públicos|asuntos publicos/i.test(p.title)
          : /marketing/i.test(p.title);
        if (!cargoOk) return false;
      }
      if (filtros.empresa.trim() && !p.company.toLowerCase().includes(filtros.empresa.trim().toLowerCase())) return false;
      if (filtros.ubicacion !== 'Todas' && p.region !== filtros.ubicacion) return false;
      if (filtros.tamano !== 'Cualquiera' && p.sizeBand !== filtros.tamano) return false;
      if (filtros.experiencia.length > 0) {
        const exp = p.experience || [];
        for (const e of filtros.experiencia) {
          if (e === 'multinacional' && !exp.includes('multinacional')) return false;
          if (e === 'extranjero' && !exp.includes('extranjero')) return false;
        }
      }
      if (filtros.senales && (p.signals?.length || 0) === 0) return false;
      if (calcularScore(p, criterios) < filtros.scoreMin) return false;
      if (filtros.perfil !== 'Cualquiera' && p.gender !== filtros.perfil) return false;
      return true;
    });
  };

  const simulateSearch = () => {
    setSearching(true);
    setSearchResults([]);
    setExtracted(null);
    let stepIndex = 0;
    setSearchStep(searchSteps[0]);

    registrarBusqueda({
      ts: new Date().toISOString(),
      query: inputValue.trim() || '(búsqueda vacía)',
      filtros,
      fuentes: fuentes.activas,
      resultados: 0,
    });

    const interval = setInterval(() => {
      stepIndex++;
      if (stepIndex < searchSteps.length) {
        setSearchStep(searchSteps[stepIndex]);
      } else {
        clearInterval(interval);
        setSearchStep('');
        const resultados = aplicarFiltros(searchFindings);
        setSearchResults(resultados);
        setSearching(false);
        if (!inputValue) setInputValue('Gerente de Comunicaciones · Minería · Chile');
        registrarBusqueda({
          ts: new Date().toISOString(),
          query: inputValue.trim() || '(búsqueda vacía)',
          filtros,
          fuentes: fuentes.activas,
          resultados: resultados.length,
        });
      }
    }, 900);
  };

  const handleImagen = (file: File | null) => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setImagenPreview(url);
    setExtracted(null);
    setExtracting(true);
    let i = 0;
    setExtractStep(extractSteps[0]);
    const interval = setInterval(() => {
      i++;
      if (i < extractSteps.length) {
        setExtractStep(extractSteps[i]);
      } else {
        clearInterval(interval);
        setExtractStep('');
        setExtracting(false);
        const nuevo: Prospect = {
          id: `img-${Date.now()}`,
          name: 'Natalia Villarroel',
          initials: 'NV',
          color: 'purple',
          title: 'Gerente de Asuntos Públicos',
          company: 'Entel',
          industry: 'Telecomunicaciones',
          employees: 1800,
          score: 73,
          status: 'nuevo',
          sources: ['manual'],
          signals: ['Extraído desde imagen subida por el equipo', 'Actividad reciente en X sobre transformación digital'],
          lastActivity: 'Ahora',
          lastRefreshed: 'Ahora',
          email: 'natalia.villarroel@entel.cl',
          location: 'Santiago, Chile',
          bio: 'Perfil creado a partir de una captura de pantalla: datos extraídos con IA. Revisa y corrige si falta algo.',
          tags: ['Telecom', 'Manual'],
        };
        setExtracted(nuevo);
      }
    }, 800);
  };

  const getScoreClass = (score: number) =>
    score >= 80 ? 'score-high' : score >= 50 ? 'score-medium' : 'score-low';

  const openDetail = (p: Prospect) => {
    setSelected(p);
    setEditMode(false);
    setNoteDraft('');
    setPersonalDraft('');
    setEditForm({
      name: p.name, title: p.title, company: p.company, industry: p.industry,
      score: String(p.score), tags: p.tags.join(', '),
      email: p.email || '', phone: p.phone || '', linkedin: p.linkedin || '',
    });
  };

  const openManualCreate = () => {
    setSelected(null);
    setEditMode(true);
    setNoteDraft('');
    setPersonalDraft('');
    setEditForm({ name: '', title: '', company: '', industry: '', score: '50', tags: '', email: '', phone: '', linkedin: '' });
  };

  const isInBase = (p: Prospect) => prospects.some((x) => x.id === p.id) || addedIds.has(p.id);

  const handleAdd = (p: Prospect) => {
    if (isInBase(p)) return;
    addProspecto(p);
  };

  const saveEdit = () => {
    if (!selected) return;
    if (!editForm.name.trim()) return;
    updateProspecto(selected.id, {
      name: editForm.name.trim(),
      title: editForm.title.trim(),
      company: editForm.company.trim(),
      industry: editForm.industry.trim(),
      score: Math.min(100, Math.max(0, Number(editForm.score) || 0)),
      tags: editForm.tags.split(',').map((t) => t.trim()).filter(Boolean),
      email: editForm.email.trim() || undefined,
      phone: editForm.phone.trim() || undefined,
      linkedin: editForm.linkedin.trim() || undefined,
    });
    setSelected({ ...selected, ...{ name: editForm.name.trim() } });
    setEditMode(false);
  };

  const addNote = () => {
    if (!selected || !noteDraft.trim()) return;
    addProspectComment(selected.id, noteDraft.trim());
    setNoteDraft('');
  };

  const addPersonalNota = () => {
    if (!selected || !personalDraft.trim()) return;
    addNotaPersonal(selected.id, personalDraft.trim());
    setPersonalDraft('');
  };

  const notes = selected ? pipelineState.comments[selected.id] || [] : [];
  const notasPersonales = selected ? notas[selected.id] || [] : [];
  const actividad = selected ? pipelineState.activity[selected.id] || [] : [];

  return (
    <div className="p-8 fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-1">Buscar Prospectos</h1>
        <p className="text-text-secondary">Búsqueda en fuentes públicas + enriquecimiento con IA</p>
      </div>

      {/* Buscador */}
      <div className="card-nx mb-8">
        <div className="flex gap-4 mb-5">
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Ej: gerentes de comunicación de minería en la Región Metropolitana..."
              className="pr-12"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && simulateSearch()}
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary" onClick={simulateSearch} aria-label="Buscar">
              <Search size={18} />
            </button>
          </div>
          <button className="btn-primary whitespace-nowrap" onClick={simulateSearch}>
            <Search size={16} />
            Buscar prospectos
          </button>
          <button className="btn-secondary whitespace-nowrap" onClick={openManualCreate}>
            <Plus size={14} /> Agregar manual
          </button>
        </div>

        {/* Fuentes por rubro */}
        <div className="flex items-center gap-2 flex-wrap mb-4">
          <span className="text-xs text-text-tertiary shrink-0">Fuentes:</span>
          {FUENTES_DEFAULT.map((f) => {
            const activa = fuentes.activas.includes(f);
            return (
              <button
                key={f}
                onClick={() => toggleFuente(f)}
                className={`text-xs px-3 py-1 rounded-full border transition-colors ${activa ? 'bg-accent-blue/10 border-accent-blue/40 text-text-primary' : 'bg-bg-primary border-border text-text-tertiary'}`}
              >
                {f}
              </button>
            );
          })}
          {fuentes.personalizadas.map((f) => (
            <button key={f} onClick={() => toggleFuente(f)} className={`text-xs px-3 py-1 rounded-full border transition-colors ${fuentes.activas.includes(f) ? 'bg-accent-blue/10 border-accent-blue/40 text-text-primary' : 'bg-bg-primary border-border text-text-tertiary'}`}>
              {f}
            </button>
          ))}
          <button className="text-xs text-text-secondary hover:text-text-primary flex items-center gap-1 ml-1" onClick={() => setShowFuentesModal(true)}>
            <Settings2 size={12} /> Editar fuentes
          </button>
        </div>

        {/* Filtros avanzados */}
        <div className="mb-4">
          <button
            className={`text-sm flex items-center gap-1.5 transition-colors ${showFiltros ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'}`}
            onClick={() => setShowFiltros(!showFiltros)}
          >
            <SlidersHorizontal size={15} /> Filtros avanzados
            <span className="text-xs text-text-tertiary">({aplicarFiltros(searchResults.length > 0 || searching ? searchResults : searchFindings).length} coinciden hoy)</span>
          </button>

          {showFiltros && (
            <div className="mt-4 p-4 bg-bg-primary rounded-lg border border-border grid grid-cols-2 md:grid-cols-3 gap-4 fade-in">
              <div>
                <label className="text-xs font-medium text-text-secondary mb-2 block">Rubro</label>
                <div className="flex gap-1.5 flex-wrap">
                  {RUBROS.map((r) => (
                    <button
                      key={r}
                      onClick={() => setFiltros({ ...filtros, rubro: filtros.rubro.includes(r) ? filtros.rubro.filter((x) => x !== r) : [...filtros.rubro, r] })}
                      className={`text-xs px-2.5 py-1 rounded-full border transition-colors ${filtros.rubro.includes(r) ? 'bg-accent-blue/10 border-accent-blue/40 text-text-primary' : 'bg-bg-elevated border-border text-text-secondary'}`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary mb-2 block">Cargo</label>
                <select value={filtros.cargo} onChange={(e) => setFiltros({ ...filtros, cargo: e.target.value })}>
                  {CARGOS.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary mb-2 block">Empresa</label>
                <input type="text" placeholder='"trabaja en Copec"...' value={filtros.empresa} onChange={(e) => setFiltros({ ...filtros, empresa: e.target.value })} />
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary mb-2 block">Ubicación</label>
                <select value={filtros.ubicacion} onChange={(e) => setFiltros({ ...filtros, ubicacion: e.target.value })}>
                  {REGIONES.map((r) => <option key={r}>{r}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary mb-2 block">Tamaño de empresa</label>
                <select value={filtros.tamano} onChange={(e) => setFiltros({ ...filtros, tamano: e.target.value })}>
                  {TAMANOS.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary mb-2 block">Score mínimo</label>
                <div className="flex items-center gap-3">
                  <input type="range" min={0} max={100} step={5} value={filtros.scoreMin} onChange={(e) => setFiltros({ ...filtros, scoreMin: Number(e.target.value) })} className="flex-1" />
                  <span className="text-sm text-text-primary w-8 text-right">{filtros.scoreMin}</span>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary mb-2 block">Experiencia previa</label>
                <div className="space-y-1.5">
                  <label className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer">
                    <input type="checkbox" className="w-auto" checked={filtros.experiencia.includes('multinacional')} onChange={(e) => setFiltros({ ...filtros, experiencia: e.target.checked ? [...filtros.experiencia, 'multinacional'] : filtros.experiencia.filter((x) => x !== 'multinacional') })} />
                    Trabajó en multinacional
                  </label>
                  <label className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer">
                    <input type="checkbox" className="w-auto" checked={filtros.experiencia.includes('extranjero')} onChange={(e) => setFiltros({ ...filtros, experiencia: e.target.checked ? [...filtros.experiencia, 'extranjero'] : filtros.experiencia.filter((x) => x !== 'extranjero') })} />
                    Estudió en el extranjero
                  </label>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary mb-2 block">Señales recientes</label>
                <label className="flex items-center gap-2 text-sm text-text-secondary cursor-pointer">
                  <input type="checkbox" className="w-auto" checked={filtros.senales} onChange={(e) => setFiltros({ ...filtros, senales: e.target.checked })} />
                  Solo con actividad reciente
                </label>
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary mb-2 block">Perfil</label>
                <select value={filtros.perfil} onChange={(e) => setFiltros({ ...filtros, perfil: e.target.value })}>
                  <option>Cualquiera</option>
                  <option>Mujer</option>
                  <option>Hombre</option>
                </select>
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap gap-6 text-sm">
          <div className="flex items-center gap-2">
            <span className="status-dot status-running" />
            <span className="text-text-secondary">Google News · Web pública · IA</span>
          </div>
          <div className="flex items-center gap-2">
            <BarChart3 size={16} className="text-text-tertiary" />
            <span className="text-text-secondary">{baseProspects.length} prospectos en base</span>
          </div>
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <span className="text-text-tertiary">Búsqueda automatizada:</span>
            <select className="w-auto" value={automatizacion} onChange={(e) => setAutomatizacion(e.target.value as 'manual' | 'diaria' | 'semanal')}>
              <option value="manual">Manual</option>
              <option value="diaria">Diaria</option>
              <option value="semanal">Semanal</option>
            </select>
          </label>
          {automatizacion !== 'manual' && (
            <span className="text-xs text-text-secondary flex items-center gap-1.5">
              <Brain size={13} className="text-accent-muted" />
              La plataforma buscará y revisará perfiles automáticamente y te avisará de novedades.
            </span>
          )}
        </div>

        <div className="mt-4 text-xs text-text-tertiary flex items-center gap-1.5">
          <Brain size={13} className="text-accent-muted" />
          Cada búsqueda que haces entrena al modelo: mientras más específico busques, mejor califica.
        </div>
      </div>

      {/* Crear prospecto desde imagen o documento */}
      <div className="card-nx mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-text-primary flex items-center gap-2"><ImagePlus size={18} className="text-text-secondary" /> Crear prospecto desde imagen o documento</h3>
        </div>
        <div className="flex items-start gap-6 flex-wrap">
          <label className={`flex-1 min-w-[280px] border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors hover:border-accent-blue/50 ${extracting ? 'pointer-events-none opacity-60' : 'border-border'}`}>
            <input type="file" accept="image/*,.pdf,.doc,.docx" className="hidden" onChange={(e) => handleImagen(e.target.files?.[0] || null)} />
            <Upload size={22} className="mx-auto text-text-tertiary mb-2" />
            <div className="text-sm text-text-secondary">Sube una captura de pantalla, imagen o documento</div>
            <div className="text-xs text-text-tertiary mt-1">La IA extrae los datos y crea la ficha del prospecto en segundos</div>
          </label>
          <button className="btn-secondary text-sm shrink-0" onClick={() => handleImagen(new File([], 'ejemplo.png'))}>
            <Sparkles size={14} /> Probar con ejemplo
          </button>
        </div>

        {imagenPreview && (
          <div className="mt-4 flex items-start gap-4 p-4 bg-bg-elevated rounded-lg">
            <img src={imagenPreview} alt="Preview" className="w-24 h-24 object-cover rounded border border-border shrink-0" />
            <div className="flex-1 min-w-0">
              {extracting ? (
                <div className="flex items-center gap-3">
                  <div className="spinner" />
                  <span className="font-medium text-text-primary">{extractStep}</span>
                </div>
              ) : extracted ? (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-accent-green">
                    <CheckCircle2 size={16} /> Ficha creada: {extracted.name} · {extracted.title} · {extracted.company}
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    <button className="btn-primary text-xs" onClick={() => { addProspecto(extracted); }}>
                      <Plus size={12} /> Agregar a la base
                    </button>
                    <button className="btn-secondary text-xs" onClick={() => { setImagenPreview(null); setExtracted(null); }}>Descartar</button>
                  </div>
                  <div className="text-[11px] text-text-tertiary flex items-center gap-1.5">
                    <Sparkles size={11} className="text-accent-muted" /> Extraído de imagen · revisa y corrige los datos antes de contactar
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        )}
      </div>

      {/* Modal editar fuentes */}
      {showFuentesModal && (
        <div className="modal-overlay" onClick={() => setShowFuentesModal(false)}>
          <div className="modal-card max-w-md" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-border flex items-center justify-between">
              <h3 className="font-bold text-text-primary">Editar fuentes</h3>
              <button className="text-text-secondary hover:text-text-primary" onClick={() => setShowFuentesModal(false)} aria-label="Cerrar">
                <X size={18} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-xs font-medium text-text-secondary mb-2 block">Fuentes activas</label>
                <div className="space-y-2">
                  {[...FUENTES_DEFAULT, ...fuentes.personalizadas].map((f) => (
                    <label key={f} className="flex items-center gap-2 text-sm text-text-primary cursor-pointer">
                      <input type="checkbox" className="w-auto" checked={fuentes.activas.includes(f)} onChange={() => toggleFuente(f)} />
                      {f}
                    </label>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-text-secondary mb-2 block">Agregar fuente personalizada</label>
                <div className="flex gap-2">
                  <input type="text" placeholder="Ej: Revista de minería, Portal de proveedores..." value={nuevaFuente} onChange={(e) => setNuevaFuente(e.target.value)} />
                  <button className="btn-secondary whitespace-nowrap text-sm" onClick={() => { addFuentePersonalizada(nuevaFuente); setNuevaFuente(''); }}>
                    <Plus size={12} /> Agregar
                  </button>
                </div>
              </div>
              <div className="text-xs text-text-tertiary flex items-start gap-1.5">
                <Lightbulb size={12} className="mt-0.5 shrink-0" />
                Según el rubro que busques, la búsqueda va a los portales que definas: no hay límite de fuentes.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search Results */}
      {(searching || searchResults.length > 0) && (
        <div className="card-nx mb-8">
          {searching && (
            <div className="flex items-center gap-3 mb-5">
              <div className="spinner" />
              <span className="font-medium text-text-primary">{searchStep}</span>
            </div>
          )}
          {searchResults.length > 0 && (
            <div>
              <div className="flex justify-between items-center mb-5">
                <p className="font-medium text-text-primary">{searchResults.length} perfiles coinciden con tus criterios</p>
                <span className="text-xs text-text-secondary">Fuentes: {fuentes.activas.join(' · ')}</span>
              </div>
              <div className="space-y-3">
                {searchResults.map((p) => {
                  const added = isInBase(p);
                  const scoreRecalc = calcularScore(p, criterios);
                  return (
                    <div key={p.id} className="p-4 bg-bg-elevated rounded-lg flex items-center justify-between hover:bg-[#222222]">
                      <button className="flex items-center gap-4 min-w-0 text-left" onClick={() => openDetail(p)}>
                        <div className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm text-white shrink-0" style={{ background: colorHex(p.color) }}>
                          {p.initials}
                        </div>
                        <div className="space-y-0.5 min-w-0">
                          <div className="font-medium text-text-primary hover:underline">{p.name}</div>
                          <div className="text-sm text-text-secondary truncate">{p.title} · {p.company}</div>
                          <div className="text-xs text-text-tertiary flex items-center gap-1"><Calendar size={12} /> Actualizado: {p.lastRefreshed}</div>
                        </div>
                      </button>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className={`source-tag source-${p.sources[0]}`}>{sourceMap[p.sources[0]]}</span>
                        <div className="text-right">
                          <span className={`${getScoreClass(scoreRecalc)} text-xs`}>{scoreRecalc}</span>
                          {scoreRecalc !== p.score && (
                            <div className="text-[10px] text-text-tertiary">base {p.score}</div>
                          )}
                        </div>
                        <button className={`btn-secondary text-xs flex items-center gap-1 ${added ? 'opacity-50 pointer-events-none' : ''}`} onClick={() => handleAdd(p)}>
                          {added ? <><Check size={12} /> Agregado</> : <><Plus size={12} /> Agregar</>}
                        </button>
                        <button className="btn-ghost text-xs flex items-center gap-1" onClick={() => openDetail(p)}>
                          <MessageSquare size={12} /> Notas
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="mt-5 p-4 bg-bg-elevated rounded border border-border">
                <div className="flex items-start gap-2">
                  <Lightbulb size={16} className="text-text-secondary mt-0.5 shrink-0" />
                  <div className="text-sm text-text-secondary">
                    <span className="font-medium text-text-primary">¿Cómo funciona?</span>
                    {' '}La búsqueda analiza Google News, notas de prensa, sitios web corporativos y otras fuentes públicas. El score refleja tus criterios de calificación (los puedes ajustar en Configuración). Haz click en un hallazgo para ver su detalle, dejar notas o editarlo, y agrégale a la base cuando decidas avanzar.
                  </div>
                </div>
              </div>
            </div>
          )}
          {!searching && searchResults.length === 0 && (
            <div className="text-center py-10">
              <div className="text-sm text-text-secondary mb-2">Sin coincidencias — prueba con menos filtros</div>
              <button className="btn-secondary text-sm" onClick={() => { setFiltros(FILTROS_DEFAULT); setSearchResults(aplicarFiltros(searchFindings)); }}>
                Limpiar filtros
              </button>
            </div>
          )}
        </div>
      )}

      {/* Pre-Meeting Brief Widget */}
      {Object.entries(preMeetingBriefs).map(([prospectId, brief]) => {
        const p = prospects.find(pp => pp.id === prospectId);
        if (!p) return null;
        return (
          <div key={prospectId} className="card-nx mb-8 border-border bg-bg-elevated">
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-bold text-text-primary flex items-center gap-2"><Clock size={18} className="text-text-secondary" /> Pre-Meeting Brief — {brief.meetingTime}</h3>
              <span className="text-xs text-text-secondary">Widget automático · 1 hora antes de la reunión</span>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-bg-elevated p-3 rounded">
                <div className="text-xs text-text-secondary mb-2">Actividad pública reciente</div>
                <ul className="text-sm text-text-primary space-y-1">
                  {brief.actividadReciente.map((post, i) => (
                    <li key={i} className="text-text-secondary">• {post}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-bg-elevated p-3 rounded">
                <div className="text-xs text-text-secondary mb-2">Hito empresarial reciente</div>
                <div className="text-sm text-text-primary">{brief.hitoReciente}</div>
              </div>
              <div className="bg-bg-elevated p-3 rounded">
                <div className="text-xs text-text-secondary mb-2">Señal de interés</div>
                <div className={`text-sm font-medium ${brief.senalInteres.includes('Nuevo suscriptor') ? 'text-accent-green' : 'text-accent-amber'}`}>{brief.senalInteres}</div>
                <div className="text-xs text-text-secondary mt-2">Prospecto: {p.name} · {p.company}</div>
              </div>
            </div>
          </div>
        );
      })}

      {/* Filtros */}
      <div className="flex gap-4 mb-6">
        <select className="w-40"><option>Todas las fuentes</option><option>Web pública</option><option>Newsletter</option><option>Eventos</option></select>
        <select className="w-48"><option>Todos los scores</option><option>Alto (80-100)</option><option>Medio (50-79)</option><option>Bajo (0-49)</option></select>
        <select className="w-48"><option>Todos los estados</option><option>Nuevo</option><option>Contactado</option><option>Reunión</option></select>
      </div>

      {/* Tabla */}
      <div className="card-nx">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-bold text-text-primary text-lg">{baseProspects.length} Prospectos en base</h3>
          <span className="text-xs text-text-secondary">Última búsqueda: hoy 09:45 AM</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="py-3">Nombre</th><th className="py-3">Empresa</th><th className="py-3">Fuente</th><th className="py-3">Score</th><th className="py-3">Redes</th><th className="py-3">Estado</th><th className="py-3"></th>
              </tr>
            </thead>
            <tbody>
              {baseProspects.map((p) => (
                <tr key={p.id} className="cursor-pointer border-t border-border" onClick={() => openDetail(p)}>
                  <td className="py-4 pr-4 font-semibold text-[15px] text-text-primary whitespace-nowrap">
                    {p.name}
                    {addedIds.has(p.id) && <span className="badge badge-closed text-[10px] ml-2">Nuevo hallazgo</span>}
                  </td>
                  <td className="py-4 pr-4 text-text-secondary whitespace-nowrap">{p.company}</td>
                  <td className="py-4 pr-4"><div className="flex gap-2 flex-wrap">{p.sources.map((src) => <span key={src} className={`source-tag source-${src}`}>{sourceMap[src]}</span>)}</div></td>
                  <td className="py-4 pr-4"><span className={getScoreClass(p.score)}>{p.score}</span></td>
                  <td className="py-4 pr-4 text-sm">
                    {p.socials ? (
                      <div className="flex items-center gap-3">
                        {p.socials.x && <a href={`https://${p.socials.x}`} target="_blank" rel="noreferrer" className="text-text-secondary hover:text-text-primary transition-colors" title="X / Twitter"><AtSign size={16} /></a>}
                        {p.socials.instagram && <a href={`https://${p.socials.instagram}`} target="_blank" rel="noreferrer" className="text-text-secondary hover:text-text-primary transition-colors" title="Instagram"><Camera size={16} /></a>}
                        {p.socials.web && <a href={`https://${p.socials.web}`} target="_blank" rel="noreferrer" className="text-text-secondary hover:text-text-primary transition-colors" title="Sitio web"><Globe size={16} /></a>}
                      </div>
                    ) : (
                      <span className="text-text-tertiary text-xs">Sin redes públicas</span>
                    )}
                  </td>
                  <td className="py-4 pr-4"><span className={`badge ${getStatusBadge(p.status)}`}>{statusLabels[p.status]}</span></td>
                  <td className="py-4"><button className="btn-ghost text-sm"><Eye size={16} /> Ver</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal detalle / edición / notas */}
      {(selected || editMode) && (
        <div className="modal-overlay" onClick={() => { setSelected(null); setEditMode(false); }}>
          <div className="modal-card max-w-2xl" onClick={(e) => e.stopPropagation()}>
            {selected && !editMode && (
              <>
                {/* Header */}
                <div className="p-6 border-b border-border">
                  <div className="flex items-start justify-between mb-5">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-white" style={{ background: colorHex(selected.color) }}>
                        {selected.initials}
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-text-primary">{selected.name}</h2>
                        <div className="text-sm text-text-secondary">{selected.title}</div>
                        <div className="text-sm text-text-tertiary">{selected.company} · {selected.industry}</div>
                      </div>
                    </div>
                    <button className="text-text-secondary hover:text-text-primary" onClick={() => setSelected(null)} aria-label="Cerrar">
                      <X size={20} />
                    </button>
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className={getScoreClass(selected.score)}>{selected.score}</span>
                    <span className={`source-tag source-${selected.sources[0]}`}>{sourceMap[selected.sources[0]]}</span>
                    <span className={`badge ${getStatusBadge(selected.status)}`}>{statusLabels[selected.status]}</span>
                    <button className="btn-secondary text-xs flex items-center gap-1 ml-auto" onClick={() => setEditMode(true)}>
                      <Pencil size={12} /> Editar
                    </button>
                  </div>
                  {selected.profileUpdate && (
                    <div className="mt-3 p-2.5 bg-accent-amber/10 border border-accent-amber/30 rounded-lg flex items-start gap-2">
                      <RefreshCw size={14} className="text-accent-amber mt-0.5 shrink-0" />
                      <div className="text-xs text-text-secondary">
                        <span className="font-medium text-accent-amber">Perfil actualizado</span>
                        {' · '}{selected.profileUpdate}
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-6 space-y-6">
                  {/* Datos */}
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary mb-3">Datos del prospecto</h3>
                    <div className="grid grid-cols-2 gap-3">
                      {selected.industry && <div className="flex items-center gap-2 text-sm text-text-secondary"><Building2 size={14} className="text-text-tertiary shrink-0" /> {selected.industry}</div>}
                      {selected.employees && <div className="flex items-center gap-2 text-sm text-text-secondary"><Users size={14} className="text-text-tertiary shrink-0" /> {selected.employees.toLocaleString()} empleados</div>}
                      {selected.revenue && <div className="flex items-center gap-2 text-sm text-text-secondary"><DollarSign size={14} className="text-text-tertiary shrink-0" /> {selected.revenue}</div>}
                      <div className="flex items-center gap-2 text-sm text-text-secondary"><MapPin size={14} className="text-text-tertiary shrink-0" /> {selected.location}</div>
                      <div className="flex items-center gap-2 text-sm text-text-secondary">
                        <Mail size={14} className="text-text-tertiary shrink-0" />
                        {selected.email ? selected.email : <span className="text-text-tertiary italic">Correo no disponible</span>}
                        {selected.email ? <CheckCircle2 size={13} className="text-accent-green shrink-0" /> : <Plus size={13} className="text-text-tertiary shrink-0" />}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-text-secondary">
                        <AtSign size={14} className="text-text-tertiary shrink-0" />
                        {selected.linkedin ? <a href={`https://${selected.linkedin}`} target="_blank" rel="noreferrer" className="hover:text-text-primary hover:underline">LinkedIn</a> : <span className="text-text-tertiary italic">LinkedIn no disponible</span>}
                        {selected.linkedin ? <CheckCircle2 size={13} className="text-accent-green shrink-0" /> : <Plus size={13} className="text-text-tertiary shrink-0" />}
                      </div>
                    </div>
                  </div>

                  {/* Intereses detectados por IA */}
                  {selected.interests && selected.interests.length > 0 && (
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary mb-3">Intereses detectados por IA</h3>
                      <div className="flex gap-2 flex-wrap mb-2">
                        {selected.interests.map((i) => (
                          <span key={i.label} className={`text-xs px-2.5 py-1 rounded-full border border-border ${i.confidence === 'Alta' ? 'bg-accent-green/15 text-accent-green' : i.confidence === 'Media' ? 'bg-accent-amber/10 text-accent-amber' : 'bg-bg-primary text-text-secondary'}`}>
                            {i.label}
                          </span>
                        ))}
                      </div>
                      <div className="text-[11px] text-text-tertiary flex items-center gap-1.5">
                        <Sparkles size={11} className="text-accent-muted" />
                        Detectado desde redes sociales (X, Instagram) · Nivel de confianza Media
                      </div>
                    </div>
                  )}

                  {/* Señales */}
                  {selected.signals.length > 0 && (
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary mb-3">Señales detectadas</h3>
                      <ul className="space-y-2">
                        {selected.signals.map((sig, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-text-secondary">
                            <Sparkles size={14} className="text-accent-muted mt-0.5 shrink-0" />
                            <span>{sig}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Tags */}
                  {selected.tags.length > 0 && (
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary mb-3">Tags</h3>
                      <div className="flex gap-2 flex-wrap">
                        {selected.tags.map((t) => (
                          <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-bg-primary border border-border text-text-secondary">{t}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Bio */}
                  {selected.bio && (
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary mb-3">Perfil</h3>
                      <p className="text-sm text-text-secondary leading-relaxed">{selected.bio}</p>
                    </div>
                  )}

                  {/* Notas personales */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary flex items-center gap-1.5">
                        <UserRound size={13} className="text-accent-green" /> Notas personales
                      </h3>
                      <span className="text-xs text-text-tertiary">{notasPersonales.length}</span>
                    </div>
                    <div className="flex gap-2 mb-3">
                      <input
                        type="text"
                        placeholder='"Le gusta jugar golf", "su hijo va al colegio X"...'
                        value={personalDraft}
                        onChange={(e) => setPersonalDraft(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addPersonalNota()}
                      />
                      <button className="btn-secondary whitespace-nowrap text-sm" onClick={addPersonalNota}>Agregar</button>
                    </div>
                    {notasPersonales.length === 0 ? (
                      <div className="text-sm text-text-tertiary bg-bg-primary rounded-lg p-4 text-center">
                        Datos personales que alimentan la relación — no se pierden.
                      </div>
                    ) : (
                      <div className="space-y-2">
                        {notasPersonales.map((n) => (
                          <div key={n.id} className="p-3 bg-bg-elevated rounded-lg border-l-2 border-accent-green">
                            <div className="flex items-center justify-between mb-1">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-sm text-text-primary">{n.author}</span>
                                <span className="text-[11px] text-text-tertiary">{n.at}</span>
                              </div>
                              <button className="text-text-tertiary hover:text-urgent transition-colors" onClick={() => deleteNotaPersonal(selected.id, n.id)} aria-label="Eliminar nota personal">
                                <Trash2 size={14} />
                              </button>
                            </div>
                            <div className="text-sm text-text-secondary">{n.text}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Notas */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary">Notas</h3>
                      <span className="text-xs text-text-tertiary">{notes.length}</span>
                    </div>
                    <div className="flex gap-2 mb-3">
                      <input
                        type="text"
                        placeholder="Agrega una nota sobre este prospecto..."
                        value={noteDraft}
                        onChange={(e) => setNoteDraft(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && addNote()}
                      />
                      <button className="btn-secondary whitespace-nowrap text-sm" onClick={addNote}>Agregar nota</button>
                    </div>
                    {notes.length === 0 ? (
                      <div className="text-sm text-text-tertiary bg-bg-primary rounded-lg p-4 text-center">Sin notas todavía.</div>
                    ) : (
                      <div className="space-y-2">
                        {notes.map((c) => (
                          <div key={c.id} className="p-3 bg-bg-elevated rounded-lg">
                            <div className="flex items-center justify-between mb-1">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-sm text-text-primary">{c.author}</span>
                                <span className="text-[11px] text-text-tertiary">{c.at}</span>
                              </div>
                              <button className="text-text-tertiary hover:text-urgent transition-colors" onClick={() => deleteProspectComment(selected.id, c.id)} aria-label="Eliminar nota">
                                <Trash2 size={14} />
                              </button>
                            </div>
                            <div className="text-sm text-text-secondary">{c.text}</div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Actividad */}
                  {actividad.length > 0 && (
                    <div>
                      <h3 className="text-xs font-semibold uppercase tracking-wide text-text-tertiary mb-3">Actividad</h3>
                      <div className="space-y-2">
                        {actividad.map((a) => (
                          <div key={a.id} className="flex items-center gap-2 text-sm text-text-secondary">
                            {a.author ? (
                              <span className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] font-bold text-white shrink-0" style={{ background: AUTHOR_COLORS[a.author] || '#64748B' }}>
                                {a.author.charAt(0).toUpperCase()}
                              </span>
                            ) : (
                              <Clock size={13} className="text-text-tertiary shrink-0" />
                            )}
                            <span>{a.text}</span>
                            <span className="text-[11px] text-text-tertiary ml-auto shrink-0">{a.at}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Acciones */}
                  <div className="flex gap-2 pt-2 border-t border-border">
                    {!isInBase(selected) ? (
                      <button className="btn-primary flex-1" onClick={() => handleAdd(selected)}>
                        <Plus size={14} /> Agregar a la base
                      </button>
                    ) : (
                      <div className="flex-1 text-sm text-accent-green flex items-center justify-center gap-1.5 bg-accent-green/10 rounded-full py-2">
                        <Check size={14} /> En la base
                      </div>
                    )}
                    <a href={`/pipeline?prospecto=${selected.id}`} className="btn-secondary">Ver en pipeline</a>
                  </div>
                </div>
              </>
            )}

            {/* Edición */}
            {editMode && (
              <>
                <div className="p-6 border-b border-border flex items-center justify-between">
                  <h3 className="font-bold text-text-primary">{selected ? `Editar · ${selected.name}` : 'Nuevo prospecto manual'}</h3>
                  <button className="text-text-secondary hover:text-text-primary" onClick={() => { setSelected(null); setEditMode(false); }} aria-label="Cerrar">
                    <X size={18} />
                  </button>
                </div>
                <div className="p-6 space-y-4">
                  <div>
                    <label className="text-sm font-medium text-text-primary mb-2 block">Nombre</label>
                    <input type="text" value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm font-medium text-text-primary mb-2 block">Cargo</label>
                      <input type="text" value={editForm.title} onChange={(e) => setEditForm({ ...editForm, title: e.target.value })} />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-text-primary mb-2 block">Empresa</label>
                      <input type="text" value={editForm.company} onChange={(e) => setEditForm({ ...editForm, company: e.target.value })} />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-text-primary mb-2 block">Industria</label>
                      <input type="text" value={editForm.industry} onChange={(e) => setEditForm({ ...editForm, industry: e.target.value })} />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-text-primary mb-2 block">Score (0-100)</label>
                      <input type="number" min={0} max={100} value={editForm.score} onChange={(e) => setEditForm({ ...editForm, score: e.target.value })} />
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-text-primary mb-2 block">Tags (separados por coma)</label>
                    <input type="text" value={editForm.tags} onChange={(e) => setEditForm({ ...editForm, tags: e.target.value })} />
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    <div>
                      <label className="text-sm font-medium text-text-primary mb-2 block">Email</label>
                      <input type="email" placeholder="nombre@empresa.cl" value={editForm.email} onChange={(e) => setEditForm({ ...editForm, email: e.target.value })} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-text-primary mb-2 block">Teléfono / WhatsApp</label>
                        <input type="text" placeholder="+56 9 ..." value={editForm.phone} onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })} />
                      </div>
                      <div>
                        <label className="text-sm font-medium text-text-primary mb-2 block">LinkedIn</label>
                        <input type="text" placeholder="linkedin.com/in/..." value={editForm.linkedin} onChange={(e) => setEditForm({ ...editForm, linkedin: e.target.value })} />
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 pt-2">
                    {selected ? (
                      <button className="btn-primary flex-1" onClick={saveEdit}><Check size={14} /> Guardar cambios</button>
                    ) : (
                      <button className="btn-primary flex-1" onClick={() => {
                        if (!editForm.name.trim()) return;
                        const nuevo: Prospect = {
                          id: `m-${Date.now()}`,
                          name: editForm.name.trim(),
                          initials: editForm.name.trim().split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase(),
                          color: 'gray',
                          title: editForm.title.trim(),
                          company: editForm.company.trim(),
                          industry: editForm.industry.trim(),
                          employees: undefined,
                          revenue: undefined,
                          score: Math.min(100, Math.max(0, Number(editForm.score) || 0)),
                          status: 'nuevo',
                          sources: ['manual'],
                          signals: [],
                          lastActivity: 'Ahora',
                          email: editForm.email.trim() || undefined,
                          phone: editForm.phone.trim() || undefined,
                          linkedin: editForm.linkedin.trim() || undefined,
                          socials: undefined,
                          location: 'Santiago, Chile',
                          bio: '',
                          tags: editForm.tags.split(',').map((t) => t.trim()).filter(Boolean),
                          lastRefreshed: 'Ahora',
                        };
                        addProspecto(nuevo);
                        setSelected(nuevo);
                        setEditMode(false);
                      }}>
                        <Plus size={14} /> Crear y agregar a la base
                      </button>
                    )}
                    <button className="btn-secondary" onClick={() => { setSelected(null); setEditMode(false); }}>Cancelar</button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
