import { Prospect, Competitor, Agent, AIConfig, Connection, User, SystemLogEntry, Evento, PostEventSequence, ClientReport, ReportSource, PreMeetingBrief, CommonConnection, KnowledgeDoc, Simulation, ColaboradorProgress, LearningResource, RoleplayScenario, ChatMessage, ClientIntel, ContactoRed } from './types';

export const prospects: Prospect[] = [
  {
    id: '1', name: 'María Torres', initials: 'MT', color: 'blue',
    title: 'Gerenta de Comunicaciones', company: 'Minera Los Andes',
    industry: 'Minería', employees: 1200, revenue: '$800M USD',
    score: 92, status: 'nuevo',
    sources: ['web'],
    signals: ['Entrevistada en Diario Financiero sobre liderazgo en minería', 'Minera Los Andes anunció expansión $500M (Google News)'],
    lastActivity: 'Hoy, 10:30 AM', lastRefreshed: 'Hoy',
    email: 'maria.torres@mineralosandes.cl',
    linkedin: 'linkedin.com/in/mariatorres',
    socials: { x: 'x.com/mariatorres_min', instagram: 'instagram.com/mariatorres', web: 'mineralosandes.cl' },
    phone: '+56 9 8765 4321', location: 'Santiago, Chile',
    bio: 'Lidera la estrategia de comunicaciones corporativas de Minera Los Andes desde 2021. 15 años de experiencia en el sector minero, con foco en sustentabilidad y relacionamiento comunitario.',
    tags: ['Minería', 'Sustentabilidad', 'Expansión'],
    interests: [{ label: 'Golf', confidence: 'Media' }, { label: 'Sustentabilidad', confidence: 'Alta' }],
  },
  {
    id: '2', name: 'Juan Pérez', initials: 'JP', color: 'green',
    title: 'Director', company: 'Constructora Salfa',
    industry: 'Construcción', employees: 800, revenue: '$450M USD',
    score: 87, status: 'contactado',
    sources: ['newsletter'],
    signals: ['Nuevo suscriptor del newsletter de Boris', 'Cargo directivo — perfil de alto valor'],
    lastActivity: 'Hace 3 días', lastRefreshed: 'Hace 3 días',
    email: 'juan.perez@salfa.cl', location: 'Santiago, Chile',
    bio: 'Director en Constructora Salfa. Responsable de nuevos negocios y expansión regional.',
    tags: ['Construcción', 'Expansión'],
    interests: [{ label: 'Vino', confidence: 'Alta' }, { label: 'Golf', confidence: 'Media' }],
  },
  {
    id: '3', name: 'Ana Gómez', initials: 'AG', color: 'purple',
    title: 'VP Marketing', company: 'Retail Falabella',
    industry: 'Retail', employees: 5000, revenue: '$3.2B USD',
    score: 78, status: 'reunion',
    sources: ['web', 'competencia'],
    signals: ['Cambio de CEO en Falabella (Google News)', 'Falabella identificado como cliente de Edelman (fuentes públicas)'],
    lastActivity: 'Hace 2 días', lastRefreshed: 'Hace 2 días',
    email: 'ana.gomez@falabella.cl',
    socials: { x: 'x.com/anagomez_mkt', instagram: 'instagram.com/anagomez', web: 'falabella.cl' },
    location: 'Santiago, Chile',
    bio: 'VP de Marketing en Falabella Retail. 12 años en la industria, lidera transformación digital y comunicaciones.',
    tags: ['Retail', 'Transformación Digital'],
    interests: [{ label: 'Viajes', confidence: 'Media' }, { label: 'Arte', confidence: 'Baja' }],
  },
  {
    id: '4', name: 'Carlos Muñoz', initials: 'CM', color: 'amber',
    title: 'Gerente General', company: 'BancoEstado',
    industry: 'Banca', employees: 3000, revenue: '$1.5B USD',
    score: 75, status: 'nuevo',
    sources: ['evento'],
    signals: ['Asistió a evento ESE Business School donde Boris fue moderador', 'Red de contacto directa'],
    lastActivity: 'Ayer', lastRefreshed: 'Ayer',
    email: 'carlos.munoz@bancoestado.cl', location: 'Santiago, Chile',
    bio: 'Gerente General en BancoEstado. MBA Universidad de Chile, foco en inclusión financiera y transformación digital.',
    tags: ['Banca', 'Transformación Digital'],
  },
  {
    id: '5', name: 'Laura Rodríguez', initials: 'LR', color: 'red',
    title: 'Directora de Comunicaciones', company: 'ENEL Chile',
    industry: 'Energía', employees: 2500, revenue: '$2B USD',
    score: 71, status: 'nuevo',
    sources: ['competencia', 'web'],
    signals: ['ENEL identificado como cliente de MGA (sitio web MGA)', 'ENEL activo en X sobre energías renovables esta semana'],
    lastActivity: 'Hace 2 días', lastRefreshed: 'Hace 2 días',
    email: 'laura.rodriguez@enel.cl',
    socials: { x: 'x.com/laura_rod', web: 'enel.cl' },
    location: 'Santiago, Chile',
    bio: 'Lidera comunicaciones de ENEL Chile. Experiencia en energías renovables y relacionamiento institucional.',
    tags: ['Energía', 'Renovables'],
  },
  {
    id: '6', name: 'Sandra Vargas', initials: 'SV', color: 'green',
    title: 'Gerente de Asuntos Corporativos', company: 'BCI',
    industry: 'Banca', employees: 2000, revenue: '$1.2B USD',
    score: 85, status: 'propuesta',
    sources: ['web'],
    signals: ['BCI destacado por liderazgo ESG (Google News)', 'Publicó en X sobre banca sostenible esta semana'],
    lastActivity: 'Hoy', lastRefreshed: 'Hoy',
    email: 'sandra.vargas@bci.cl',
    socials: { x: 'x.com/sandrav_bci', instagram: 'instagram.com/sandravargas', web: 'bci.cl' },
    location: 'Santiago, Chile',
    bio: 'Lidera asuntos corporativos en BCI. Experiencia en comunicaciones financieras y ESG.',
    tags: ['Banca', 'ESG'],
    interests: [{ label: 'Nieve', confidence: 'Media' }, { label: 'Tenis', confidence: 'Alta' }],
  },
  {
    id: '7', name: 'Felipe Martínez', initials: 'FM', color: 'blue',
    title: 'Gerente de Comunicaciones', company: 'Cencosud',
    industry: 'Retail', employees: 4000, revenue: '$4B USD',
    score: 72, status: 'reunion',
    sources: ['newsletter'],
    signals: ['Nuevo suscriptor del newsletter de Boris', 'Cencosud reportó resultados Q2 con foco digital (Google News)'],
    lastActivity: 'Hace 5 días', lastRefreshed: 'Hace 5 días',
    socials: { x: 'x.com/cencosud', web: 'cencosud.cl' },
    location: 'Santiago, Chile',
    bio: 'Gerente de Comunicaciones en Cencosud. Responsable de estrategia comunicacional del holding.',
    tags: ['Retail', 'Corporativo'],
  },
  {
    id: '8', name: 'Roberto Silva', initials: 'RS', color: 'purple',
    title: 'VP Corporativo', company: 'Entel',
    industry: 'Telecomunicaciones', employees: 1800, revenue: '$600M USD',
    score: 68, status: 'contactado',
    sources: ['web'],
    signals: ['Entel anunció programa de transformación digital (prensa)', 'Mencionado en web corporativa de Entel'],
    lastActivity: 'Hace 5 días', lastRefreshed: 'Hace 5 días',
    socials: { x: 'x.com/roberto_silva', web: 'entel.cl' },
    location: 'Santiago, Chile',
    bio: 'VP Corporativo en Entel. Lidera estrategia de comunicaciones y asuntos públicos.',
    tags: ['Telecom', 'Corporativo'],
  },
  {
    id: '9', name: 'Patricia López', initials: 'PL', color: 'gray',
    title: 'Gerente de Asuntos Públicos', company: 'CMPC',
    industry: 'Forestal', employees: 6000, revenue: '$5B USD',
    score: 45, status: 'descartado',
    sources: ['manual'],
    signals: ['Sin actividad reciente en los últimos 30 días', 'No calza con criterios de ICP actuales'],
    lastActivity: 'Hace 30 días', lastRefreshed: 'Hace 30 días',
    location: 'Santiago, Chile',
    bio: 'Gerente de Asuntos Públicos en CMPC.',
    tags: ['Forestal'],
  },
  {
    id: '10', name: 'Jorge Ramírez', initials: 'JR', color: 'blue',
    title: 'Gerente de Comunicaciones', company: 'SQM',
    industry: 'Minería', employees: 3500, revenue: '$2.8B USD',
    score: 95, status: 'cerrado',
    sources: ['web'],
    signals: ['SQM destacado en ranking de transparencia corporativa (Google News)', 'Entrevistado en Radio Cooperativa sobre sustentabilidad'],
    lastActivity: 'Hace 1 semana', lastRefreshed: 'Hace 1 semana',
    email: 'jorge.ramirez@sqm.com',
    socials: { x: 'x.com/jorgeramirez_sqm', web: 'sqm.com' },
    location: 'Santiago, Chile',
    bio: 'Gerente de Comunicaciones en SQM. Líder en comunicaciones de sustentabilidad y relacionamiento con comunidades.',
    tags: ['Minería', 'Sustentabilidad', 'Cerrado'],
  },
];

export const searchFindings: Prospect[] = [
  {
    id: 'f1', name: 'Valentina Herrera', initials: 'VH', color: 'purple',
    title: 'VP Comunicaciones Corporativas', company: 'LATAM Airlines',
    industry: 'Aviación', employees: 15000, revenue: '$10B USD',
    score: 84, status: 'nuevo',
    sources: ['newsletter'],
    signals: ['Nuevo suscriptor del newsletter de Boris', 'LATAM destacó en prensa por liderazgo en sostenibilidad (Google News)'],
    lastActivity: 'Hoy', lastRefreshed: 'Hoy',
    email: 'valentina.herrera@latam.com',
    location: 'Santiago, Chile', region: 'Metropolitana', sizeBand: '1000+',
    gender: 'mujer', experience: ['multinacional', 'extranjero'],
    profileUpdate: 'Valentina Herrera se cambió de empresa — ahora en JetSMART',
    bio: 'VP de Comunicaciones Corporativas en LATAM Airlines. Ex-Directora de Asuntos Públicos en una aerolínea internacional. Foco en reputación y sostenibilidad.',
    tags: ['Aviación', 'Sostenibilidad'],
    interests: [{ label: 'Viajes', confidence: 'Alta' }, { label: 'Sostenibilidad', confidence: 'Alta' }],
  },
  {
    id: 'f2', name: 'Rodrigo Fuentes', initials: 'RF', color: 'amber',
    title: 'Gerente de Comunicaciones', company: 'CMPC',
    industry: 'Forestal', employees: 6000, revenue: '$5B USD',
    score: 76, status: 'nuevo',
    sources: ['evento'],
    signals: ['Asistió a evento de liderazgo empresarial en Santiago (fuente pública)', 'CMPC anunció inversión en planta de energía limpia (Google News)'],
    lastActivity: 'Ayer', lastRefreshed: 'Ayer',
    email: 'rodrigo.fuentes@cmpc.cl',
    location: 'Concepción, Chile', region: 'Biobío', sizeBand: '1000+',
    gender: 'hombre', experience: ['multinacional'],
    bio: 'Gerente de Comunicaciones en CMPC. Experiencia en comunicaciones corporativas y transformación productiva sustentable.',
    tags: ['Forestal', 'Sustentabilidad'],
  },
  {
    id: 'f3', name: 'Camila Rojas', initials: 'CR', color: 'green',
    title: 'Gerente de Asuntos Públicos', company: 'Colbún',
    industry: 'Energía', employees: 1800, revenue: '$1.9B USD',
    score: 68, status: 'nuevo',
    sources: ['web'],
    signals: ['Colbún destacó en ranking de transparencia corporativa (Google News)', 'Perfil actualizado en web corporativa de Colbún'],
    lastActivity: 'Hoy', lastRefreshed: 'Hoy',
    email: 'camila.rojas@colbun.cl',
    location: 'Santiago, Chile',
    bio: 'Gerente de Asuntos Públicos en Colbún. Trayectoria en relacionamiento comunitario y energías renovables.',
    tags: ['Energía', 'Renovables'],
  },
  {
    id: 'f4', name: 'Diego Salazar', initials: 'DS', color: 'blue',
    title: 'Gerente General', company: 'Empresa Portuaria Valparaíso',
    industry: 'Construcción', employees: 1500, revenue: '$400M USD',
    score: 81, status: 'nuevo',
    sources: ['web'],
    signals: ['Empresa Portuaria anunció plan de modernización portuaria (Google News)', 'Asistió a seminario de infraestructura en la Cámara de Comercio de Valparaíso'],
    lastActivity: 'Hoy', lastRefreshed: 'Hoy',
    email: 'diego.salazar@epv.cl',
    location: 'Valparaíso, Chile', region: 'Valparaíso', sizeBand: '1000+',
    gender: 'hombre', experience: ['multinacional', 'extranjero'],
    bio: 'Gerente General en Empresa Portuaria de Valparaíso. MBA con pasantía en Rotterdam. Lidera la modernización de la infraestructura portuaria.',
    tags: ['Infraestructura', 'Puertos'],
  },
  {
    id: 'f5', name: 'Constanza Riquelme', initials: 'CR', color: 'red',
    title: 'Directora de Comunicaciones', company: 'Walmart Chile',
    industry: 'Retail', employees: 12000, revenue: '$4B USD',
    score: 74, status: 'nuevo',
    sources: ['newsletter'],
    signals: ['Nuevo suscriptor del newsletter de Boris', 'Walmart Chile destacó por programa de sostenibilidad (prensa)'],
    lastActivity: 'Hoy', lastRefreshed: 'Hoy',
    email: 'constanza.riquelme@walmart.cl',
    location: 'Santiago, Chile', region: 'Metropolitana', sizeBand: '1000+',
    gender: 'mujer', experience: ['multinacional'],
    bio: 'Directora de Comunicaciones en Walmart Chile. 10 años en retail internacional, foco en reputación y sostenibilidad.',
    tags: ['Retail', 'Sostenibilidad'],
  },
  {
    id: 'f6', name: 'Pablo Undurraga', initials: 'PU', color: 'purple',
    title: 'VP Asuntos Corporativos', company: 'Banco de Chile',
    industry: 'Banca', employees: 8000, revenue: '$2.4B USD',
    score: 88, status: 'nuevo',
    sources: ['evento'],
    signals: ['Asistió a evento de líderes del sector financiero donde participó Boris', 'Banco de Chile lanzó estrategia ESG (Google News)'],
    lastActivity: 'Ayer', lastRefreshed: 'Ayer',
    email: 'pablo.undurraga@bancochile.cl',
    location: 'Santiago, Chile', region: 'Metropolitana', sizeBand: '1000+',
    gender: 'hombre', experience: ['multinacional'],
    bio: 'VP de Asuntos Corporativos en Banco de Chile. Trayectoria en banca y regulación financiera. Foco en ESG y relacionamiento.',
    tags: ['Banca', 'ESG'],
  },
  {
    id: 'f7', name: 'Martina Ossa', initials: 'MO', color: 'green',
    title: 'Gerente de Comunicaciones', company: 'Clínica Las Condes',
    industry: 'Salud', employees: 3500, revenue: '$600M USD',
    score: 71, status: 'nuevo',
    sources: ['web'],
    signals: ['Clínica Las Condes anunció ampliación de infraestructura (prensa)', 'Perfil actualizado en web corporativa'],
    lastActivity: 'Hoy', lastRefreshed: 'Hoy',
    email: 'martina.ossa@clinicalascondes.cl',
    location: 'Santiago, Chile', region: 'Metropolitana', sizeBand: '1000+',
    gender: 'mujer',
    bio: 'Gerente de Comunicaciones en Clínica Las Condes. Experiencia en salud privada y comunicación interna.',
    tags: ['Salud', 'Corporativo'],
  },
  {
    id: 'f8', name: 'Sebastián Carrasco', initials: 'SC', color: 'amber',
    title: 'Gerente General', company: 'Constructora EBCO',
    industry: 'Construcción', employees: 350, revenue: '$120M USD',
    score: 66, status: 'nuevo',
    sources: ['competencia'],
    signals: ['Identificado en listado público de clientes de MGA Comunicaciones', 'Activo en LinkedIn sobre proyectos de infraestructura'],
    lastActivity: 'Ayer', lastRefreshed: 'Ayer',
    email: 'sebastian.carrasco@ebco.cl',
    location: 'Santiago, Chile', region: 'Metropolitana', sizeBand: '100-499',
    gender: 'hombre',
    bio: 'Gerente General de Constructora EBCO. Empresa mediana en expansión, con foco en obra pública y concesiones.',
    tags: ['Construcción', 'Obra Pública'],
  },
  {
    id: 'f9', name: 'Fernanda Ibáñez', initials: 'FI', color: 'blue',
    title: 'Directora de Marketing', company: 'Ripley',
    industry: 'Retail', employees: 6000, revenue: '$1.8B USD',
    score: 79, status: 'nuevo',
    sources: ['newsletter'],
    signals: ['Nuevo suscriptor del newsletter de Boris', 'Ripley anunció foco en omnicanalidad (Google News)'],
    lastActivity: 'Hoy', lastRefreshed: 'Hoy',
    email: 'fernanda.ibanez@ripley.cl',
    location: 'Santiago, Chile', region: 'Metropolitana', sizeBand: '1000+',
    gender: 'mujer', experience: ['multinacional'],
    bio: 'Directora de Marketing en Ripley. Lidera la transformación hacia el comercio omnicanal.',
    tags: ['Retail', 'Omnicanalidad'],
  },
  {
    id: 'f10', name: 'Matías Tagle', initials: 'MT', color: 'purple',
    title: 'VP Comunicaciones', company: 'Movistar Chile',
    industry: 'Telecomunicaciones', employees: 4000, revenue: '$1.1B USD',
    score: 77, status: 'nuevo',
    sources: ['web'],
    signals: ['Movistar anunció inversión en fibra óptica (prensa)', 'Participó en panel sobre transformación digital'],
    lastActivity: 'Ayer', lastRefreshed: 'Ayer',
    email: 'matias.tagle@movistar.cl',
    location: 'Valparaíso, Chile', region: 'Valparaíso', sizeBand: '1000+',
    gender: 'hombre', experience: ['multinacional', 'extranjero'],
    bio: 'VP de Comunicaciones en Movistar Chile. Carrera internacional en telecomunicaciones, estudios en España.',
    tags: ['Telecom', 'Transformación Digital'],
  },
  {
    id: 'f11', name: 'Antonia Reyes', initials: 'AR', color: 'red',
    title: 'Gerente de Asuntos Públicos', company: 'Anglo American',
    industry: 'Minería', employees: 5000, revenue: '$3B USD',
    score: 82, status: 'nuevo',
    sources: ['evento'],
    signals: ['Anglo American destacó por plan de cierre de faenas (Google News)', 'Asistió a evento de sustentabilidad minera'],
    lastActivity: 'Ayer', lastRefreshed: 'Ayer',
    email: 'antonia.reyes@angloamerican.cl',
    location: 'Concepción, Chile', region: 'Biobío', sizeBand: '1000+',
    gender: 'mujer', experience: ['multinacional', 'extranjero'],
    bio: 'Gerente de Asuntos Públicos en Anglo American. Magíster en Políticas Públicas en el extranjero, foco en relacionamiento comunitario.',
    tags: ['Minería', 'Comunidades'],
  },
  {
    id: 'f12', name: 'Gonzalo Pino', initials: 'GP', color: 'green',
    title: 'Gerente de Comunicaciones', company: 'Codelco',
    industry: 'Minería', employees: 14000, revenue: '$8B USD',
    score: 90, status: 'nuevo',
    sources: ['web'],
    signals: ['Codelco anunció acuerdo con comunidades (Google News)', 'Entrevistado en Radio Duna sobre cobre y energía limpia'],
    lastActivity: 'Hoy', lastRefreshed: 'Hoy',
    email: 'gonzalo.pino@codelco.cl',
    location: 'Santiago, Chile', region: 'Metropolitana', sizeBand: '1000+',
    gender: 'hombre',
    bio: 'Gerente de Comunicaciones en Codelco. 18 años en la minería estatal, lidera la estrategia de comunicaciones corporativas.',
    tags: ['Minería', 'Comunidades'],
  },
];

export const competitors: Competitor[] = [
  {
    id: '1', name: 'Edelman Chile', type: 'Consultora global PR',
    channels: ['X', 'Instagram', 'Web', 'YouTube'],
    clientsVisible: 23,
    clientsSource: 'Identificados en sitio web, LinkedIn y notas de prensa públicas',
    signalsThisWeek: 3,
    signals: [
      {
        id: '1', type: 'social',
        title: 'Campaña activa en Instagram',
        description: 'Edelman Chile publicó esta semana contenido sobre sustentabilidad corporativa. Frecuencia: 4 posts/semana, tono institucional-formal.',
        confidence: 'Alta', source: 'Instagram (cuenta pública)', date: '30 julio',
      },
      {
        id: '2', type: 'news',
        title: 'Nuevo cliente anunciado',
        description: 'Anunciaron en X la incorporación de un cliente del sector retail. No afecta cartera actual de Full Funnel, pero muestra foco comercial activo.',
        confidence: 'Alta', source: 'X (post público)', date: '28 julio',
      },
      {
        id: '3', type: 'info',
        title: 'Expansión de equipo',
        description: 'Publicaron 3 vacantes en su web corporativa (área comunicaciones). Posible crecimiento de operación en Chile.',
        confidence: 'Media', source: 'Web corporativa', date: '27 julio',
      },
    ],
  },
  {
    id: '2', name: 'MGA Comunicaciones', type: 'Consultora local',
    channels: ['X', 'Instagram', 'Web'],
    clientsVisible: 18,
    clientsSource: 'Identificados en sitio web y publicaciones públicas',
    signalsThisWeek: 2,
    signals: [
      {
        id: '4', type: 'social',
        title: 'Actividad alta en X',
        description: 'MGA publicó 8 posts esta semana sobre asuntos públicos y minería. Tono: informativo-técnico. Interacción moderada.',
        confidence: 'Alta', source: 'X (cuenta pública)', date: '30 julio',
      },
      {
        id: '5', type: 'news',
        title: 'Cliente ENEL en prensa',
        description: 'ENEL Chile (cliente identificado de MGA) destacó en prensa por proyecto de energías renovables. Posible señal de actividad alta en su cuenta.',
        confidence: 'Media', source: 'Google News', date: '29 julio',
      },
    ],
  },
  {
    id: '3', name: 'Ogilvy PR Chile', type: 'Consultora global',
    channels: ['X', 'Instagram', 'YouTube'],
    clientsVisible: 31,
    clientsSource: 'Identificados en sitio web y notas de prensa',
    signalsThisWeek: 2,
    signals: [
      {
        id: '6', type: 'news',
        title: 'Nuevo cliente ganado',
        description: 'Ogilvy Chile anunció en Instagram la cuenta de LATAM Airlines. Foco en campañas integradas de marca.',
        confidence: 'Alta', source: 'Instagram (post público)', date: '15 julio',
      },
      {
        id: '7', type: 'social',
        title: 'Contenido en YouTube',
        description: 'Publicaron un webinar sobre reputación corporativa (2.1K vistas). Muestran liderazgo de pensamiento en el sector.',
        confidence: 'Media', source: 'YouTube (canal público)', date: '22 julio',
      },
    ],
  },
  {
    id: '4', name: 'Burson Chile', type: 'Consultora global',
    channels: ['X', 'Web'],
    clientsVisible: 27,
    clientsSource: 'Identificados en sitio web y notas de prensa',
    signalsThisWeek: 0,
    signals: [
      {
        id: '8', type: 'info',
        title: 'Sin novedades en el período',
        description: 'Sin publicaciones relevantes en X esta semana. Web sin cambios de contenido. Posible período de baja actividad.',
        confidence: 'Alta', source: 'X + Instagram + Web', date: 'Última semana',
      },
    ],
  },
];

export const clientIntel: ClientIntel[] = [
  {
    id: 'c1', name: 'Cemento Polpaico', industry: 'Construcción / Cemento',
    status: 'attention',
    signals: [
      {
        id: 'cs1', type: 'news',
        title: 'Cobertura positiva en prensa',
        description: 'Cobertura del Sello de Reducción de GEI en Diario Financiero y La Tercera. Mención destacada en seminario de construcción sustentable.',
        source: 'Google News', date: '30 julio',
      },
      {
        id: 'cs2', type: 'social',
        title: 'Campaña activa en Instagram',
        description: 'Publicaron contenido sobre construcción sustentable. Frecuencia: 2 posts/semana. Tono alineado con su posicionamiento ESG.',
        source: 'Instagram (cuenta pública)', date: '29 julio',
      },
    ],
  },
  {
    id: 'c2', name: 'Spencer Stuart', industry: 'Executive Search',
    status: 'ok',
    signals: [
      {
        id: 'cs3', type: 'news',
        title: 'Lanzamiento del estudio CEO y Directorios',
        description: 'Estudio con 250 líderes empresariales participantes. Evento en alianza con Diario Financiero, cobertura en 12 medios nacionales.',
        source: 'Google News', date: '31 julio',
      },
      {
        id: 'cs4', type: 'social',
        title: 'Ciclo de charlas con C-Level',
        description: 'Anunciaron en X un ciclo de charlas privadas con ejecutivos de alta dirección. Señal de posicionamiento activo.',
        source: 'X (cuenta pública)', date: '28 julio',
      },
    ],
  },
  {
    id: 'c3', name: 'Ventisqueros', industry: 'Alimentos / Acuícola',
    status: 'alert',
    signals: [
      {
        id: 'cs5', type: 'crisis',
        title: 'Nota crítica en prensa',
        description: 'Publicación crítica en medio nacional sobre prácticas ambientales en la industria acuícola. Cliente mencionado en el artículo.',
        source: 'Google News', date: 'Hoy',
      },
      {
        id: 'cs6', type: 'social',
        title: 'Sin respuesta pública',
        description: 'No han publicado contenido de respuesta en X ni Instagram. 72 horas desde la publicación. Recomendación: contactar al cliente.',
        source: 'X + Instagram', date: 'Hoy',
      },
    ],
  },
];

export const agents: Agent[] = [
  {
    id: '1', name: 'Researcher', icon: 'Search',
    description: 'Enriquece prospectos con datos desde LinkedIn',
    status: 'running',
    connections: 'LinkedIn (cuenta de recolección) · Google News',
    model: 'Claude 3.5 Sonnet',
    lastExecution: '09:45 AM', nextExecution: 'en 4 horas',
    stats: { 'Prospectos enriquecidos': '47', 'Consultas hoy': '8/15' },
    logLines: [
      'Consultando perfil: linkedin.com/in/mariatorres',
      'Extrayendo: cargo actual, historial, empresa',
      'Comparando con snapshot anterior: sin cambios',
      'Datos guardados en caché local (válidos por 7 días)',
    ],
  },
  {
    id: '2', name: 'Scorer', icon: 'BarChart3',
    description: 'Califica leads según ICP y señales',
    status: 'completed',
    connections: 'Claude 3.5 Sonnet · Criterios ICP configurables',
    model: 'Claude 3.5 Sonnet',
    lastExecution: '09:45 AM', nextExecution: 'en 23 horas',
    stats: { 'Leads calificados hoy': '12', 'Skills activas': '3' },
    logLines: [
      'Analizando 47 leads contra ICP Full Funnel',
      'Industria minería + interacciones + timing = +15 pts',
      '7 leads calificados como ALTO (80+)',
    ],
  },
  {
    id: '3', name: 'Copywriter', icon: 'PenLine',
    description: 'Genera mensajes personalizados',
    status: 'completed',
    connections: 'Claude 3.5 Sonnet · Aprende de correcciones',
    model: 'Claude 3.5 Sonnet',
    lastExecution: 'hace 3 días', nextExecution: 'On-demand',
    stats: { 'Mensajes generados': '23', 'Tasa de uso sin editar': '87%' },
    logLines: [],
  },
  {
    id: '4', name: 'Monitor', icon: 'Eye',
    description: 'Detecta señales: posts, noticias, cambios de empleo',
    status: 'running',
    connections: 'Google News · LinkedIn (perfiles competidores) · Actividad posts Boris',
    model: 'GPT-4 Turbo',
    lastExecution: '09:30 AM', nextExecution: 'en 3h 15min',
    stats: { 'Señales detectadas hoy': '8', 'Perfiles monitoreados': '36' },
    logLines: [
      'Google News: "Minera Los Andes expansión $500M"',
      'Comparando snapshots de 12 perfiles Edelman...',
      'Detectado: 2 cambios de empleo en equipo Edelman',
      'Posts Boris: 3 nuevas interacciones detectadas',
    ],
  },
  {
    id: '5', name: 'Reporter', icon: 'TrendingUp',
    description: 'Reportes ejecutivos automáticos',
    status: 'completed',
    connections: 'Email · Telegram',
    model: 'Claude 3.5 Sonnet',
    lastExecution: 'Hoy 9:30 AM', nextExecution: 'Mañana 9:30 AM',
    stats: { 'Reportes generados': '31', 'Formato': 'PDF + Email + Telegram' },
    logLines: [],
  },
  {
    id: '6', name: 'TokenGuard', icon: 'ShieldCheck',
    description: 'Controla y limita consumo de tokens',
    status: 'running',
    connections: 'APIs Anthropic · OpenAI · Google',
    model: 'Claude 3.5 Sonnet',
    lastExecution: '09:00 AM', nextExecution: 'Continuo',
    stats: { 'Presupuesto julio': '$100.000 CLP', 'Usado': '$36.600 CLP' },
    logLines: [
      'Verificando consumo: 36.6% del presupuesto mensual',
      'Todos los agentes dentro de límites configurados',
      'Próxima alerta si se supera 50% antes del día 15',
    ],
  },
];

export const aiConfigs: AIConfig[] = [
  { task: 'Investigación de prospectos', agent: 'Researcher', executions: '12/día', tokens: '~45K', selectedModel: 'claude' },
  { task: 'Scoring de leads', agent: 'Scorer', executions: '4/día', tokens: '~12K', selectedModel: 'gemini' },
  { task: 'Generación de mensajes', agent: 'Copywriter', executions: 'On-demand', tokens: '~8K/msg', selectedModel: 'claude' },
  { task: 'Monitoreo de noticias', agent: 'Monitor', executions: '6/día', tokens: '~8K', selectedModel: 'gpt4' },
];

export const connections: Connection[] = [
  {
    name: 'LinkedIn — Cuenta de recolección',
    description: 'Perfil: Andrés Fuentes · Premium · 87 conexiones · Recolección de datos bajo demanda',
    icon: 'Link2', status: 'running',
    detail: '8/15 consultas hoy',
    warning: 'Cuenta independiente de Boris. Si se bloquea, se reemplaza sin afectar su red.',
  },
  {
    name: 'LinkedIn — Cuenta Boris Pinto',
    description: 'NO conectada para automatización. Solo se usa si Boris quiere monitorear actividad en sus posts.',
    icon: 'User', status: 'completed',
    detail: 'No conectada (recomendado)',
  },
  {
    name: 'Google News',
    description: 'Búsquedas programadas de noticias sobre empresas objetivo',
    icon: 'Newspaper', status: 'running',
    detail: '50+ empresas · Cada 6 horas',
  },
  {
    name: 'Telegram Bot',
    description: 'Controla la plataforma desde el celular',
    icon: 'Smartphone', status: 'completed',
    detail: 'Conectado · t.me/fullfunnel_bot',
  },
  {
    name: 'Hermes Agent',
    description: 'Agentes autónomos con skills que aprenden del uso',
    icon: 'Bot', status: 'running',
    detail: '6 agentes activos',
  },
];

export const upcomingConnections = [
  { name: 'LinkedIn Sales Navigator', description: 'API oficial · Búsqueda avanzada legal', icon: 'BarChart3', phase: 'Fase 2' },
  { name: 'Outlook / Email', description: 'Sincronizar bandeja de Boris para tracking', icon: 'Mail', phase: 'Fase 2' },
  { name: 'Asana', description: 'Sincronizar tareas y seguimiento operativo', icon: 'ClipboardList', phase: 'Fase 2' },
];

export const users: User[] = [
  { initials: 'BP', name: 'Boris Pinto', email: 'boris@fullfunnel.cl', role: 'Admin', color: 'blue' },
  { initials: 'AG', name: 'Agustín Grez', email: 'agustin@fullfunnel.cl', role: 'Editor', color: 'green' },
  { initials: 'RA', name: 'Rodrigo Ansaldo', email: 'rodrigo@fullfunnel.cl', role: 'Editor', color: 'purple' },
];

// === EVENTOS DATA ===

export const eventos: Evento[] = [
  {
    id: '1', name: 'Desayuno Ejecutivo: Liderazgo en Minería', date: '12 agosto 2026', time: '8:00 AM',
    location: 'Hotel W Santiago, Las Condes', theme: 'Comunicaciones en sector minero: desafíos 2026-2028',
    status: 'inviting', targetCount: 12,
    attendees: [
      { prospectId: '1', name: 'María Torres', initials: 'MT', company: 'Minera Los Andes', title: 'Gerenta de Comunicaciones', status: 'invited', dossierGenerated: true, postEventFollowup: 'pending' },
      { prospectId: '10', name: 'Pedro González', initials: 'PG', company: 'Antofagasta Minerals', title: 'VP Asuntos Corporativos', status: 'confirmed', dossierGenerated: true, postEventFollowup: 'pending' },
      { prospectId: '11', name: 'Carolina Ruiz', initials: 'CR', company: 'CODELCO', title: 'Directora de Comunicaciones', status: 'invited', dossierGenerated: false, postEventFollowup: 'pending' },
      { prospectId: '12', name: 'Roberto Cáceres', initials: 'RC', company: 'SQM', title: 'Gerente de Comms', status: 'declined', dossierGenerated: false, postEventFollowup: 'pending' },
    ],
  },
  {
    id: '2', name: 'Workshop ESG para Alta Dirección', date: '25 agosto 2026', time: '9:00 AM',
    location: 'ESE Business School, Lo Barnechea', theme: 'Sustentabilidad corporativa como ventaja competitiva',
    status: 'planning', targetCount: 15,
    attendees: [
      { prospectId: '5', name: 'Laura Rodríguez', initials: 'LR', company: 'ENEL Chile', title: 'Directora de Comunicaciones', status: 'invited', dossierGenerated: false, postEventFollowup: 'pending' },
      { prospectId: '6', name: 'Sandra Vargas', initials: 'SV', company: 'BCI', title: 'Gerente de Asuntos Corporativos', status: 'confirmed', dossierGenerated: true, postEventFollowup: 'pending' },
    ],
  },
];

export const postEventSequences: PostEventSequence[] = [
  {
    id: '1', eventId: '1',
    steps: [
      { day: 1, action: 'Email de agradecimiento + resumen del evento', channel: 'email', template: 'Estimado/a [Nombre], gracias por participar en nuestro desayuno ejecutivo...', status: 'pending' },
      { day: 3, action: 'Compartir whitepaper o presentación del evento en LinkedIn', channel: 'linkedin', template: 'Hola [Nombre], te comparto el resumen de los temas que tratamos...', status: 'pending' },
      { day: 7, action: 'Invitación a reunión 1:1', channel: 'email', template: '[Nombre], me encantaría conversar contigo sobre cómo podemos apoyar a [Empresa]...', status: 'pending' },
    ],
  },
];

// === REPORTES DATA ===

export const clientReports: ClientReport[] = [
  {
    id: '1', clientName: 'Cemento Polpaico', month: 'Julio', year: 2026, status: 'review',
    generatedBy: 'Reporter', generatedAt: '30 julio 2026, 09:30 AM',
    sections: [
      { id: 's1', title: 'Cobertura de Prensa', content: '3 notas en Diario Financiero, 1 en La Tercera. Cobertura positiva del Sello de Reducción de GEI. Mención destacada en seminario de construcción sustentable.', source: 'Google News + Monitoreo', lastUpdated: '30 julio' },
      { id: 's2', title: 'Actividad en Redes', content: 'LinkedIn: +15% engagement vs mes anterior. 4 posts publicados, 2,300 impresiones. Newsletter: 45% tasa de apertura.', source: 'LinkedIn Analytics', lastUpdated: '30 julio' },
      { id: 's3', title: 'Gestión de Asuntos Públicos', content: 'Reunión con Subsecretaría de Medio Ambiente (15 julio). Participación en foro de construcción sustentable (22 julio). Carta al director publicada en El Mercurio.', source: 'Asana + Outlook', lastUpdated: '30 julio' },
      { id: 's4', title: 'Métricas de Servicio', content: 'Tiempo de respuesta promedio: 4.2 horas. Satisfacción del cliente: 9.2/10. 3 reuniones presenciales. 12 entregables completados.', source: 'Asana', lastUpdated: '30 julio' },
    ],
  },
  {
    id: '2', clientName: 'Spencer Stuart', month: 'Julio', year: 2026, status: 'draft',
    generatedBy: 'Reporter', generatedAt: '31 julio 2026, 09:30 AM',
    sections: [
      { id: 's5', title: 'Estudio CEO y Directorios', content: 'Lanzamiento del estudio con 250 líderes empresariales participantes. Evento en alianza con Diario Financiero (asistencia: 85%). Cobertura en 12 medios nacionales.', source: 'Google News', lastUpdated: '31 julio' },
      { id: 's6', title: 'Relacionamiento Institucional', content: 'Ciclo de charlas privadas: 3 sesiones con C-Level. Mapa de actores actualizado con 45 stakeholders clave. Avance en relacionamiento con gremios mineros.', source: 'Asana + Outlook', lastUpdated: '31 julio' },
    ],
  },
];

export const reportSources: ReportSource[] = [
  { name: 'Asana', icon: 'ClipboardList', status: 'connected', lastSync: 'Hoy 09:30 AM', dataPoints: 156 },
  { name: 'Outlook / Email', icon: 'Mail', status: 'connected', lastSync: 'Hoy 09:30 AM', dataPoints: 89 },
  { name: 'Cobertura de Prensa', icon: 'Newspaper', status: 'connected', lastSync: 'Hoy 09:00 AM', dataPoints: 34 },
  { name: 'LinkedIn Analytics', icon: 'Link2', status: 'connected', lastSync: 'Ayer 18:00 PM', dataPoints: 42 },
];

// === PRE-MEETING BRIEF (extend prospects) ===

export const preMeetingBriefs: Record<string, PreMeetingBrief> = {
  '3': { // Ana Gómez - reunión agendada 2 agosto
    meetingTime: '2 agosto 2026, 10:00 AM',
    actividadReciente: [
      'Publicó en Instagram sobre el cambio de CEO de Falabella (hace 3 días)',
      'Entrevistada en Diario Financiero sobre transformación digital en retail (hace 5 días)',
      'Activa en X en temas de retail y experiencia de cliente (hace 1 semana)',
    ],
    hitoReciente: 'Falabella anunció cambio de CEO: nuevo foco en transformación digital y experiencia del cliente (28 julio)',
    senalInteres: 'Cambio de CEO en Falabella — foco en transformación digital (Google News)',
  },
  '7': { // Felipe Martínez - reunión agendada 5 agosto
    meetingTime: '5 agosto 2026, 11:30 AM',
    actividadReciente: [
      'Sin actividad pública reciente en X/Instagram',
      'Cencosud publicó resultados Q2 con foco en ventas digitales (Google News)',
    ],
    hitoReciente: 'Cencosud reportó resultados Q2 2026 con crecimiento de 8% en ventas digitales',
    senalInteres: 'Nuevo suscriptor del newsletter de Boris — señal de interés temprana',
  },
};

// === WARM INTRO (extend prospects) ===

export const commonConnectionsMap: Record<string, CommonConnection[]> = {
  '1': [ // María Torres
    { name: 'Carlos González', initials: 'CG', title: 'Socio Wingenroth / MIT CDO', relationship: 'Ex-colega en directorio CGC UC' },
    { name: 'Patricio Villavicencio', initials: 'PV', title: 'Socio Wingenroth', relationship: 'Contacto en evento ESE Business School 2025' },
  ],
  '3': [ // Ana Gómez
    { name: 'Florencia Decurgez', initials: 'FD', title: 'Socia Wingenroth', relationship: 'Misma promoción MBA' },
  ],
  '5': [ // Laura Rodríguez
    { name: 'Carlos González', initials: 'CG', title: 'Socio Wingenroth / MIT CDO', relationship: 'Contacto en cena de energía renovable 2026' },
  ],
};

// === ONBOARDING DATA ===

export const knowledgeDocs: KnowledgeDoc[] = [
  { id: 'kd1', title: 'Manual de Operaciones Full Funnel', type: 'manual', category: 'Procesos Internos', uploadedAt: '15 julio 2026', assignedTo: ['CL', 'SM', 'IB', 'MM'], completions: 2 },
  { id: 'kd2', title: 'Pauta de Estilo Editorial', type: 'guide', category: 'Contenido', uploadedAt: '10 julio 2026', assignedTo: ['CL', 'SM', 'IB', 'MM'], completions: 3 },
  { id: 'kd3', title: 'Guía de Manejo de Crisis Comunicacional', type: 'guide', category: 'Gestión de Crisis', uploadedAt: '1 julio 2026', assignedTo: ['CL', 'SM', 'IB', 'MM'], completions: 1 },
  { id: 'kd4', title: 'Template de Reporte Mensual', type: 'template', category: 'Reportes', uploadedAt: '20 julio 2026', assignedTo: ['CL', 'SM'], completions: 2 },
  { id: 'kd5', title: 'Protocolo de Atención a Clientes', type: 'manual', category: 'Procesos Internos', uploadedAt: '5 julio 2026', assignedTo: ['CL', 'SM', 'IB', 'MM'], completions: 0 },
];

export const simulations: Simulation[] = [
  { id: 'sim1', title: 'Cliente furioso por filtración a la prensa', scenario: 'Un cliente llama furioso porque información confidencial apareció en un medio. Debes manejar la llamada, tranquilizar al cliente y definir próximos pasos.', difficulty: 'avanzado', category: 'Gestión de Crisis', createdBy: 'Boris Pinto', completions: 2, avgScore: 78 },
  { id: 'sim2', title: 'Duda sobre formato de entrega de reporte', scenario: 'Un cliente nuevo pregunta por qué el reporte mensual no incluye ciertas métricas que esperaba. Debes explicar la metodología y ofrecer alternativas.', difficulty: 'básico', category: 'Atención al Cliente', createdBy: 'Rodrigo Ansaldo', completions: 3, avgScore: 85 },
  { id: 'sim3', title: 'Propuesta de nuevo servicio a cliente actual', scenario: 'En una reunión mensual, el cliente menciona un problema. Debes identificar la oportunidad de ofrecer un servicio adicional y presentarlo sin ser agresivo.', difficulty: 'intermedio', category: 'Ventas', createdBy: 'Boris Pinto', completions: 1, avgScore: 72 },
  { id: 'sim4', title: 'Manejo de expectativas con stakeholder gremial', scenario: 'Un representante gremial contacta con demandas poco realistas. Debes manejar la conversación con diplomacia y alinear expectativas.', difficulty: 'avanzado', category: 'Asuntos Públicos', createdBy: 'Agustín Grez', completions: 0, avgScore: 0 },
];

export const colaboradorProgress: ColaboradorProgress[] = [
  { userId: 'cl', name: 'Clara Lussich', initials: 'CL', completedDocs: 2, totalDocs: 5, completedSims: 2, totalSims: 4, avgSimScore: 82, lastActivity: '30 julio 2026' },
  { userId: 'sm', name: 'Sindy Macero', initials: 'SM', completedDocs: 4, totalDocs: 5, completedSims: 3, totalSims: 4, avgSimScore: 88, lastActivity: '31 julio 2026' },
  { userId: 'ib', name: 'Israel Brito', initials: 'IB', completedDocs: 1, totalDocs: 5, completedSims: 1, totalSims: 4, avgSimScore: 70, lastActivity: '28 julio 2026' },
  { userId: 'mm', name: 'Magdalena Muñoz', initials: 'MM', completedDocs: 0, totalDocs: 5, completedSims: 0, totalSims: 4, avgSimScore: 0, lastActivity: '—' },
];

// === PORTAL EQUIPO DATA ===

export const learningResources: LearningResource[] = [
  { id: 'lr1', title: 'Manual de Operaciones Completo', type: 'document', category: 'Procesos', duration: '45 min', completed: false },
  { id: 'lr2', title: 'Pauta de Estilo Editorial', type: 'document', category: 'Contenido', duration: '20 min', completed: true },
  { id: 'lr3', title: 'Video: Cómo funciona el modelo de negocio Full Funnel', type: 'video', category: 'Estrategia', duration: '15 min', completed: true },
  { id: 'lr4', title: 'Guía Rápida de Gestión de Crisis', type: 'guide', category: 'Gestión de Crisis', duration: '10 min', completed: false },
  { id: 'lr5', title: 'Protocolo de Atención a Clientes', type: 'document', category: 'Atención', duration: '30 min', completed: false },
  { id: 'lr6', title: 'Video: Tono y Estilo Full Funnel en LinkedIn', type: 'video', category: 'Contenido', duration: '12 min', completed: true },
];

export const roleplayScenarios: RoleplayScenario[] = [
  {
    id: 'rp1', title: 'Cliente furioso por filtración', description: 'Un cliente llama porque información confidencial de su empresa apareció en prensa.', difficulty: 'avanzado',
    persona: 'Gerente de Comunicaciones de empresa minera, molesto y preocupado por la reputación de su empresa.',
    initialMessage: '¡Esto es inaceptable! Acabo de ver en el Diario Financiero información que era confidencial. ¿Cómo pasó esto? Mi directorio me está pidiendo explicaciones.',
  },
  {
    id: 'rp2', title: 'Presentación de propuesta a cliente nuevo', description: 'Primera reunión con un potencial cliente del sector retail.', difficulty: 'intermedio',
    persona: 'VP de Marketing de empresa retail, escéptico pero abierto a escuchar.',
    initialMessage: 'Mira, ya trabajamos con una consultora grande. ¿Qué pueden ofrecernos ustedes que sea diferente? Porque servicio de comunicaciones ya tenemos.',
  },
  {
    id: 'rp3', title: 'Negociación de alcance de servicios', description: 'Cliente actual pide servicios adicionales fuera del contrato.', difficulty: 'básico',
    persona: 'Gerente General de empresa constructora, cliente de Full Funnel hace 1 año.',
    initialMessage: 'Boris, necesito que me ayuden con la organización de un evento para 200 personas en 3 semanas. ¿Lo pueden hacer? No está en el contrato, pero es urgente.',
  },
];

// === CONTACTOS (red de Full Funnel) ===

export const contactosRed: ContactoRed[] = [
  { id: 'c1', name: 'Carolina Díaz', initials: 'CD', color: 'blue', company: 'BCI', title: 'Gerente de Asuntos Corporativos', source: 'outlook', email: 'carolina.diaz@bci.cl' },
  { id: 'c2', name: 'Andrés Fuentes', initials: 'AF', color: 'amber', company: 'Copec', title: 'Subgerente de Comunicaciones', source: 'telefono', phone: '+56 9 5555 0102' },
  { id: 'c3', name: 'María José Astorga', initials: 'MA', color: 'purple', company: 'Spencer Stuart', title: 'Consultora Senior', source: 'whatsapp', phone: '+56 9 5555 0180' },
  { id: 'c4', name: 'Tomás Reyes', initials: 'TR', color: 'green', company: 'Aguas Andinas', title: 'Gerente de Asuntos Públicos', source: 'linkedin', email: 'tomas.reyes@aguasandinas.cl' },
  { id: 'c5', name: 'Daniela Montt', initials: 'DM', color: 'red', company: 'CMPC', title: 'Directora de Comunicaciones', source: 'outlook', email: 'daniela.montt@cmpc.cl' },
  { id: 'c6', name: 'Felipe Orrego', initials: 'FO', color: 'blue', company: 'ENEL Chile', title: 'Analista de Comunicaciones', source: 'telefono', phone: '+56 9 5555 0224' },
  { id: 'c7', name: 'Javiera Concha', initials: 'JC', color: 'purple', company: 'Cencosud', title: 'Jefa de Marketing', source: 'whatsapp', phone: '+56 9 5555 0310', email: 'javiera.concha@cencosud.cl' },
  { id: 'c8', name: 'Ignacio Larraín', initials: 'IL', color: 'green', company: 'SQM', title: 'Subgerente de Comunicaciones', source: 'linkedin', email: 'ignacio.larrain@sqm.com' },
];

// === CHAT HISTORY FOR COPILOT (portal equipo) ===

export const copilotChatHistory: ChatMessage[] = [
  { id: 'ch1', role: 'user', content: '¿Cómo se estructura un reporte mensual de cliente?', timestamp: '09:15 AM' },
  { id: 'ch2', role: 'assistant', content: 'Según el Manual de Operaciones (página 24), un reporte mensual tiene 4 secciones: 1) Cobertura de Prensa, 2) Actividad en Redes, 3) Gestión de Asuntos Públicos, y 4) Métricas de Servicio. Cada sección debe incluir datos cuantitativos y un análisis cualitativo de máximo 3 párrafos.', timestamp: '09:15 AM' },
  { id: 'ch3', role: 'user', content: '¿Qué hago si un periodista me llama para confirmar un rumor?', timestamp: '10:30 AM' },
  { id: 'ch4', role: 'assistant', content: 'Según la Guía de Manejo de Crisis (página 8): 1) No confirmes ni niegues nada en la primera llamada. 2) Dile que necesitas verificar la información y que le devolverás la llamada en 30 minutos. 3) Escala inmediatamente a Boris o Rodrigo. 4) Prepara un Q&A preliminar mientras ellos deciden la estrategia.', timestamp: '10:30 AM' },
];

export const systemLog: SystemLogEntry[] = [
  { time: '09:45:02', agent: 'IA', action: 'Detectó 3 nuevas interacciones en contenido de Boris' },
  { time: '09:45:05', agent: 'Research', action: 'Buscando información de María Torres en Google News y web pública' },
  { time: '09:45:12', agent: 'Research', action: 'Perfil enriquecido: Minera Los Andes, 1,200 empleados' },
  { time: '09:45:15', agent: 'Scorer', action: 'Calificando 5 nuevos leads (Claude 3.5 Sonnet)' },
  { time: '09:45:20', agent: 'Scorer', action: 'María Torres: Score 92 (Alto) · Señales: interacciones + expansión' },
  { time: '09:45:25', agent: 'IA', action: 'Artículo en Diario Financiero menciona a 2 prospectos del pipeline' },
  { time: '09:45:28', agent: 'IA', action: 'Detectado: nueva nota de prensa sobre empresa del pipeline' },
  { time: '09:45:30', agent: 'Sistema', action: 'Verificación de APIs: 3/3 operativas' },
  { time: '09:45:31', agent: 'Sistema', action: 'Dashboard actualizado. Próximo análisis: 13:45' },
];
