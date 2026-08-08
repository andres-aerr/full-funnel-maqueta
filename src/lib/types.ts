// Types for the Nexus Platform

export interface Prospect {
  id: string;
  name: string;
  initials: string;
  color: string;
  title: string;
  company: string;
  industry: string;
  employees?: number;
  revenue?: string;
  score: number;
  status: 'nuevo' | 'contactado' | 'reunion' | 'propuesta' | 'cerrado' | 'descartado';
  sources: Source[];
  signals: string[];
  lastActivity: string;
  email?: string;
  linkedin?: string;
  phone?: string;
  socials?: SocialLinks;
  location: string;
  bio: string;
  tags: string[];
  lastRefreshed?: string;
  // Intereses detectados por IA desde redes sociales
  interests?: { label: string; confidence: 'Alta' | 'Media' | 'Baja' }[];
  // Aviso de actualización de perfil detectada ("Valentina se cambió de empresa")
  profileUpdate?: string;
  // Filtros de búsqueda avanzada
  experience?: string[]; // "multinacional", "extranjero"
  gender?: 'mujer' | 'hombre';
  region?: string;
  sizeBand?: '100-499' | '500-999' | '1000+';
  // Warm intro
  commonConnections?: CommonConnection[];
  // Pre-meeting
  upcomingMeeting?: PreMeetingBrief;
}

export type Source = 'web' | 'newsletter' | 'evento' | 'competencia' | 'manual';

export interface SocialLinks {
  x?: string;
  instagram?: string;
  web?: string;
}

export interface CommonConnection {
  name: string;
  initials: string;
  title: string;
  relationship: string;
}

export interface PreMeetingBrief {
  meetingTime: string;
  actividadReciente: string[];
  hitoReciente: string;
  senalInteres: string;
}

export interface Competitor {
  id: string;
  name: string;
  type: string;
  channels: string[];
  clientsVisible: number;
  clientsSource: string;
  signalsThisWeek: number;
  signals: CompetitorSignal[];
}

export interface CompetitorSignal {
  id: string;
  type: 'social' | 'news' | 'info';
  title: string;
  description: string;
  confidence: 'Alta' | 'Media' | 'Baja';
  source: string;
  date: string;
}

// === MONITOREO DE CLIENTES ===

export interface ClientIntel {
  id: string;
  name: string;
  industry: string;
  status: 'ok' | 'attention' | 'alert';
  signals: ClientSignal[];
}

export interface ClientSignal {
  id: string;
  type: 'news' | 'social' | 'crisis';
  title: string;
  description: string;
  source: string;
  date: string;
}

export interface Agent {
  id: string;
  name: string;
  icon: string;
  description: string;
  status: 'running' | 'completed' | 'error';
  connections: string;
  model: string;
  lastExecution: string;
  nextExecution: string;
  stats: Record<string, string>;
  logLines: string[];
}

export interface AIConfig {
  task: string;
  agent: string;
  executions: string;
  tokens: string;
  selectedModel: 'claude' | 'gpt4' | 'gemini';
}

export interface Connection {
  name: string;
  description: string;
  icon: string;
  status: 'running' | 'completed' | 'error' | 'connecting';
  detail: string;
  warning?: string;
}

export interface User {
  initials: string;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'Viewer';
  color: string;
  team?: string;
}

export interface SystemLogEntry {
  time: string;
  agent: string;
  action: string;
  data?: string;
}

// === EVENTOS ===

export interface Evento {
  id: string;
  name: string;
  date: string;
  time: string;
  location: string;
  theme: string;
  status: 'planning' | 'inviting' | 'confirmed' | 'completed';
  attendees: EventAttendee[];
  targetCount: number;
}

export interface EventAttendee {
  prospectId: string;
  name: string;
  initials: string;
  company: string;
  title: string;
  status: 'invited' | 'confirmed' | 'attended' | 'declined';
  dossierGenerated: boolean;
  postEventFollowup: 'pending' | 'sent' | 'meeting_booked';
}

export interface PostEventSequence {
  id: string;
  eventId: string;
  steps: PostEventStep[];
}

export interface PostEventStep {
  day: number;
  action: string;
  channel: 'email' | 'linkedin' | 'whatsapp';
  template: string;
  status: 'pending' | 'sent';
}

// === REPORTES ===

export interface ClientReport {
  id: string;
  clientName: string;
  month: string;
  year: number;
  status: 'draft' | 'review' | 'approved' | 'sent';
  sections: ReportSection[];
  generatedBy: string;
  generatedAt: string;
}

export interface ReportSection {
  id: string;
  title: string;
  content: string;
  source: string;
  lastUpdated: string;
}

export interface ReportSource {
  name: string;
  icon: string;
  status: 'connected' | 'disconnected';
  lastSync?: string;
  dataPoints: number;
}

// === ONBOARDING ===

export interface KnowledgeDoc {
  id: string;
  title: string;
  type: 'manual' | 'guide' | 'video' | 'template';
  category: string;
  uploadedAt: string;
  assignedTo: string[];
  completions: number;
}

export interface Simulation {
  id: string;
  title: string;
  scenario: string;
  difficulty: 'básico' | 'intermedio' | 'avanzado';
  category: string;
  createdBy: string;
  completions: number;
  avgScore: number;
}

export interface ColaboradorProgress {
  userId: string;
  name: string;
  initials: string;
  completedDocs: number;
  totalDocs: number;
  completedSims: number;
  totalSims: number;
  avgSimScore: number;
  lastActivity: string;
}

// === PORTAL EQUIPO ===

export interface LearningResource {
  id: string;
  title: string;
  type: 'document' | 'video' | 'guide';
  category: string;
  duration: string;
  completed: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: string;
}

export interface RoleplayScenario {
  id: string;
  title: string;
  description: string;
  difficulty: 'básico' | 'intermedio' | 'avanzado';
  persona: string;
  initialMessage: string;
}

// === CONTACTOS (red de Full Funnel) ===

export interface ContactoRed {
  id: string;
  name: string;
  initials: string;
  color: string;
  company: string;
  title: string;
  source: 'outlook' | 'telefono' | 'whatsapp' | 'linkedin';
  phone?: string;
  email?: string;
}

// === BÚSQUEDA AVANZADA ===

export interface FiltrosBusqueda {
  rubro: string[];
  cargo: string;
  empresa: string;
  ubicacion: string;
  tamano: string;
  experiencia: string[];
  senales: boolean;
  scoreMin: number;
  perfil: string;
}

export const FILTROS_DEFAULT: FiltrosBusqueda = {
  rubro: [],
  cargo: 'Todos',
  empresa: '',
  ubicacion: 'Todas',
  tamano: 'Cualquiera',
  experiencia: [],
  senales: false,
  scoreMin: 0,
  perfil: 'Cualquiera',
};

export interface BitacoraEntry {
  ts: string;
  query: string;
  filtros: FiltrosBusqueda;
  fuentes: string[];
  resultados: number;
}

// === SECUENCIAS Y ENVÍOS (mensajes) ===

export interface SecuenciaPaso {
  id: string;
  titulo: string;
  descripcion: string;
  estado: 'enviado' | 'programado' | 'alerta';
  fecha?: string;
  icono: 'mail' | 'clock' | 'check' | 'alert';
}

export interface TrackCorreo {
  prospectoId: string;
  nombre: string;
  enviado: string;
  entregado: string;
  abierto?: string;
  respondio?: string;
  estado: 'interesada' | 'sin_apertura' | 'enviado' | 'pendiente';
}

export interface EnvioProgramado {
  id: string;
  prospecto: string;
  plantilla: string;
  fecha: string;
  hora: string;
  estado: 'programado' | 'enviado';
}

// === CRITERIOS DE CALIFICACIÓN (ICP) ===

export interface CriteriosScore {
  cargo: number;
  industria: number;
  tamano: number;
  senal: number;
  red: number;
}
