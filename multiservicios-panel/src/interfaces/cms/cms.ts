export type ProjectType = 'landing' | 'invitacion';

export type UserRole = 'superadmin' | 'cliente' | 'admin' | 'empleado';

export interface ProjectModules {
  secciones: boolean;
  medios: boolean;
  formularios: boolean;
  catalogo: boolean;
}

export interface ProjectRecord {
  id: string;
  nombre: string;
  slug: string;
  tipo: ProjectType;
  dominio: string | null;
  logo_url: string | null;
  email_destino: string | null;
  activo: boolean;
  fecha_evento: string | null;
  expira_en: string | null;
  modulos: ProjectModules;
  created_at: string;
  updated_at: string;
}

export interface ProfileRecord {
  id: string;
  nombre: string;
  email: string;
  rol: 'superadmin' | 'cliente';
  proyecto_id: string | null;
  activo: boolean;
  created_at: string;
}

export type SectionFields = Record<string, string>;

export interface ContentSectionRecord {
  id: string;
  proyecto_id: string;
  clave_seccion: string;
  titulo: string;
  orden: number;
  visible: boolean;
  campos: SectionFields;
  updated_at: string;
}

export interface MediaRecord {
  id: string;
  proyecto_id: string;
  seccion: string;
  titulo: string;
  alt_text: string;
  url: string;
  storage_path: string | null;
  orden: number;
  created_at: string;
}

export type FormResponseType = 'contacto' | 'rsvp';
export type FormResponseStatus = 'nuevo' | 'atendido' | 'archivado';

export interface FormResponseRecord {
  id: string;
  proyecto_id: string;
  tipo: FormResponseType;
  nombre: string;
  email: string | null;
  telefono: string | null;
  servicio: string | null;
  asiste: boolean | null;
  acompanantes: number;
  mensaje: string | null;
  estado: FormResponseStatus;
  created_at: string;
}

export interface FieldTemplate {
  key: string;
  labelKey: string;
  multiline?: boolean;
  rows?: number;
  sharedAcrossLanguages?: boolean;
}

export interface SectionTemplate {
  clave_seccion: string;
  titulo: string;
  orden: number;
  fields: FieldTemplate[];
  defaultCampos: SectionFields;
}

export const LANDING_SECTION_TEMPLATES: SectionTemplate[] = [
  {
    clave_seccion: 'hero',
    titulo: 'Inicio / Portada',
    orden: 1,
    fields: [
      { key: 'titulo_principal', labelKey: 'cms.fields.mainTitle' },
      { key: 'titulo_destacado', labelKey: 'cms.fields.highlightTitle' },
      { key: 'subtitulo', labelKey: 'cms.fields.subtitle', multiline: true, rows: 3 },
      { key: 'boton_primario', labelKey: 'cms.fields.primaryCta' },
      { key: 'boton_secundario', labelKey: 'cms.fields.secondaryCta' },
    ],
    defaultCampos: {
      titulo_principal: '',
      titulo_destacado: '',
      subtitulo: '',
      boton_primario: 'Nuestros servicios',
      boton_secundario: 'Contactar',
    },
  },
  {
    clave_seccion: 'acerca',
    titulo: 'Acerca de Nosotros',
    orden: 2,
    fields: [
      { key: 'titulo', labelKey: 'cms.fields.title' },
      { key: 'experiencia_cifra', labelKey: 'cms.fields.expFigure' },
      { key: 'experiencia_texto', labelKey: 'cms.fields.expText' },
      { key: 'descripcion_1', labelKey: 'cms.fields.description1', multiline: true, rows: 4 },
      { key: 'descripcion_2', labelKey: 'cms.fields.description2', multiline: true, rows: 4 },
      { key: 'mision', labelKey: 'cms.fields.mission', multiline: true, rows: 3 },
      { key: 'vision', labelKey: 'cms.fields.vision', multiline: true, rows: 3 },
      { key: 'valores', labelKey: 'cms.fields.values', multiline: true, rows: 3 },
    ],
    defaultCampos: {
      titulo: 'Acerca de nosotros',
      experiencia_cifra: '',
      experiencia_texto: '',
      descripcion_1: '',
      descripcion_2: '',
      mision: '',
      vision: '',
      valores: '',
    },
  },
  {
    clave_seccion: 'por_que_elegirnos',
    titulo: '¿Por qué elegirnos?',
    orden: 3,
    fields: [
      { key: 'titulo', labelKey: 'cms.fields.title' },
      { key: 'subtitulo', labelKey: 'cms.fields.subtitle', multiline: true, rows: 2 },
      { key: 'pilar_1_titulo', labelKey: 'cms.fields.pillar1Title' },
      { key: 'pilar_1_desc', labelKey: 'cms.fields.pillar1Desc', multiline: true, rows: 2 },
      { key: 'pilar_2_titulo', labelKey: 'cms.fields.pillar2Title' },
      { key: 'pilar_2_desc', labelKey: 'cms.fields.pillar2Desc', multiline: true, rows: 2 },
      { key: 'pilar_3_titulo', labelKey: 'cms.fields.pillar3Title' },
      { key: 'pilar_3_desc', labelKey: 'cms.fields.pillar3Desc', multiline: true, rows: 2 },
      { key: 'pilar_4_titulo', labelKey: 'cms.fields.pillar4Title' },
      { key: 'pilar_4_desc', labelKey: 'cms.fields.pillar4Desc', multiline: true, rows: 2 },
    ],
    defaultCampos: {
      titulo: '¿Por qué elegirnos?',
      subtitulo: '',
      pilar_1_titulo: '',
      pilar_1_desc: '',
      pilar_2_titulo: '',
      pilar_2_desc: '',
      pilar_3_titulo: '',
      pilar_3_desc: '',
      pilar_4_titulo: '',
      pilar_4_desc: '',
    },
  },
  {
    clave_seccion: 'servicios',
    titulo: 'Servicios',
    orden: 4,
    fields: [
      { key: 'titulo', labelKey: 'cms.fields.title' },
      { key: 'subtitulo', labelKey: 'cms.fields.subtitle', multiline: true, rows: 2 },
      { key: 'servicio_1_titulo', labelKey: 'cms.fields.service1Title' },
      { key: 'servicio_1_desc', labelKey: 'cms.fields.service1Desc', multiline: true, rows: 3 },
      { key: 'servicio_2_titulo', labelKey: 'cms.fields.service2Title' },
      { key: 'servicio_2_desc', labelKey: 'cms.fields.service2Desc', multiline: true, rows: 3 },
      { key: 'servicio_3_titulo', labelKey: 'cms.fields.service3Title' },
      { key: 'servicio_3_desc', labelKey: 'cms.fields.service3Desc', multiline: true, rows: 3 },
    ],
    defaultCampos: {
      titulo: 'Lo que ofrecemos',
      subtitulo: '',
      servicio_1_titulo: '',
      servicio_1_desc: '',
      servicio_2_titulo: '',
      servicio_2_desc: '',
      servicio_3_titulo: '',
      servicio_3_desc: '',
    },
  },
  {
    clave_seccion: 'proyectos',
    titulo: 'Proyectos',
    orden: 5,
    fields: [
      { key: 'titulo', labelKey: 'cms.fields.title' },
      { key: 'subtitulo', labelKey: 'cms.fields.subtitle', multiline: true, rows: 2 },
    ],
    defaultCampos: {
      titulo: 'Proyectos realizados',
      subtitulo: '',
    },
  },
  {
    clave_seccion: 'faq',
    titulo: 'Preguntas Frecuentes',
    orden: 6,
    fields: [
      { key: 'titulo', labelKey: 'cms.fields.title' },
      { key: 'subtitulo', labelKey: 'cms.fields.subtitle', multiline: true, rows: 2 },
      { key: 'pregunta_1', labelKey: 'cms.fields.faqQ1' },
      { key: 'respuesta_1', labelKey: 'cms.fields.faqA1', multiline: true, rows: 2 },
      { key: 'pregunta_2', labelKey: 'cms.fields.faqQ2' },
      { key: 'respuesta_2', labelKey: 'cms.fields.faqA2', multiline: true, rows: 2 },
      { key: 'pregunta_3', labelKey: 'cms.fields.faqQ3' },
      { key: 'respuesta_3', labelKey: 'cms.fields.faqA3', multiline: true, rows: 2 },
      { key: 'pregunta_4', labelKey: 'cms.fields.faqQ4' },
      { key: 'respuesta_4', labelKey: 'cms.fields.faqA4', multiline: true, rows: 2 },
      { key: 'pregunta_5', labelKey: 'cms.fields.faqQ5' },
      { key: 'respuesta_5', labelKey: 'cms.fields.faqA5', multiline: true, rows: 2 },
      { key: 'pregunta_6', labelKey: 'cms.fields.faqQ6' },
      { key: 'respuesta_6', labelKey: 'cms.fields.faqA6', multiline: true, rows: 2 },
    ],
    defaultCampos: {
      titulo: 'Preguntas frecuentes',
      subtitulo: '',
      pregunta_1: '',
      respuesta_1: '',
      pregunta_2: '',
      respuesta_2: '',
      pregunta_3: '',
      respuesta_3: '',
      pregunta_4: '',
      respuesta_4: '',
      pregunta_5: '',
      respuesta_5: '',
      pregunta_6: '',
      respuesta_6: '',
    },
  },
  {
    clave_seccion: 'contacto',
    titulo: 'Contacto y Pie de Página',
    orden: 7,
    fields: [
      { key: 'titulo', labelKey: 'cms.fields.title' },
      { key: 'subtitulo', labelKey: 'cms.fields.subtitle', multiline: true, rows: 2 },
      { key: 'telefono_1', labelKey: 'cms.fields.phone1', sharedAcrossLanguages: true },
      { key: 'telefono_2', labelKey: 'cms.fields.phone2', sharedAcrossLanguages: true },
      { key: 'whatsapp', labelKey: 'cms.fields.whatsapp', sharedAcrossLanguages: true },
      { key: 'correo', labelKey: 'cms.fields.email', sharedAcrossLanguages: true },
      { key: 'horario', labelKey: 'cms.fields.schedule' },
      { key: 'cobertura', labelKey: 'cms.fields.coverage', multiline: true, rows: 2 },
      { key: 'facebook', labelKey: 'cms.fields.facebookUrl', sharedAcrossLanguages: true },
    ],
    defaultCampos: {
      titulo: 'Contáctanos',
      subtitulo: '',
      telefono_1: '',
      telefono_2: '',
      whatsapp: '',
      correo: '',
      horario: '',
      cobertura: '',
      facebook: '',
    },
  },
];

export const INVITATION_SECTION_TEMPLATES: SectionTemplate[] = [
  {
    clave_seccion: 'portada',
    titulo: 'Portada del Evento',
    orden: 1,
    fields: [
      { key: 'etiqueta_evento', labelKey: 'cms.fields.eventTag' },
      { key: 'nombres_anfitriones', labelKey: 'cms.fields.hostNames' },
      { key: 'frase_bienvenida', labelKey: 'cms.fields.welcomeQuote', multiline: true, rows: 3 },
      { key: 'fecha_texto', labelKey: 'cms.fields.eventDateText' },
    ],
    defaultCampos: {
      etiqueta_evento: 'Nuestra Boda',
      nombres_anfitriones: '',
      frase_bienvenida: '',
      fecha_texto: '',
    },
  },
  {
    clave_seccion: 'historia',
    titulo: 'Mensaje / Historia',
    orden: 2,
    fields: [
      { key: 'titulo', labelKey: 'cms.fields.title' },
      { key: 'historia', labelKey: 'cms.fields.story', multiline: true, rows: 4 },
      { key: 'padres_padrinos', labelKey: 'cms.fields.parentsSponsors', multiline: true, rows: 3 },
    ],
    defaultCampos: {
      titulo: 'Nuestra historia',
      historia: '',
      padres_padrinos: '',
    },
  },
  {
    clave_seccion: 'ubicacion',
    titulo: 'Ceremonia y Recepción',
    orden: 3,
    fields: [
      { key: 'ceremonia_lugar', labelKey: 'cms.fields.ceremonyVenue' },
      { key: 'ceremonia_hora', labelKey: 'cms.fields.ceremonyTime' },
      { key: 'ceremonia_mapa', labelKey: 'cms.fields.ceremonyMapUrl', sharedAcrossLanguages: true },
      { key: 'recepcion_lugar', labelKey: 'cms.fields.receptionVenue' },
      { key: 'recepcion_hora', labelKey: 'cms.fields.receptionTime' },
      { key: 'recepcion_mapa', labelKey: 'cms.fields.receptionMapUrl', sharedAcrossLanguages: true },
    ],
    defaultCampos: {
      ceremonia_lugar: '',
      ceremonia_hora: '',
      ceremonia_mapa: '',
      recepcion_lugar: '',
      recepcion_hora: '',
      recepcion_mapa: '',
    },
  },
  {
    clave_seccion: 'detalles',
    titulo: 'Vestimenta, Itinerario y Regalos',
    orden: 4,
    fields: [
      { key: 'codigo_vestimenta', labelKey: 'cms.fields.dressCode' },
      { key: 'itinerario', labelKey: 'cms.fields.itinerary', multiline: true, rows: 4 },
      { key: 'mesa_regalos', labelKey: 'cms.fields.giftRegistry', multiline: true, rows: 3 },
      { key: 'nota_adicional', labelKey: 'cms.fields.additionalNote', multiline: true, rows: 2 },
    ],
    defaultCampos: {
      codigo_vestimenta: 'Formal',
      itinerario: '',
      mesa_regalos: '',
      nota_adicional: '',
    },
  },
];

export const MEDIA_SECTION_OPTIONS: Record<ProjectType, string[]> = {
  landing: ['logo', 'hero', 'acerca', 'servicios', 'proyectos', 'galeria'],
  invitacion: ['portada', 'historia', 'ubicacion', 'galeria'],
};

export function getTemplatesForProjectType(tipo: ProjectType): SectionTemplate[] {
  return tipo === 'invitacion' ? INVITATION_SECTION_TEMPLATES : LANDING_SECTION_TEMPLATES;
}

export function isProjectExpired(project: ProjectRecord | null): boolean {
  if (!project || !project.expira_en) return false;
  return new Date(project.expira_en).getTime() <= Date.now();
}

export function getDaysUntilExpiration(project: ProjectRecord | null): number | null {
  if (!project || !project.expira_en) return null;
  const diffMs = new Date(project.expira_en).getTime() - Date.now();
  return Math.ceil(diffMs / (1000 * 60 * 60 * 24));
}
