import type { ImageGalleryItem } from '../interfaces/image_gallery/imageGallery';

interface SupabaseProjectRow {
  id: string;
  nombre: string;
  slug: string;
  activo: boolean;
  expira_en: string | null;
}

interface SupabaseSectionRow {
  clave_seccion: string;
  titulo: string;
  visible: boolean;
  campos: Record<string, string> | null;
}

interface SupabaseMediaRow {
  id: string;
  seccion: string;
  titulo: string;
  alt_text: string;
  url: string;
  orden: number;
}

export interface LiveContactOverrides {
  phone1Display?: string;
  phone1Href?: string;
  phone2Display?: string;
  phone2Href?: string;
  whatsappUrl?: string;
  email?: string;
  facebookUrl?: string;
}

export interface LiveCmsPayload {
  esOverrides: Record<string, unknown>;
  enOverrides: Record<string, unknown>;
  mediaItems: ImageGalleryItem[] | null;
  hiddenSections: string[];
  contactOverrides: LiveContactOverrides;
}

const SUPABASE_URL = (process.env.REACT_APP_SUPABASE_URL || '').trim().replace(/\/$/, '');
const SUPABASE_ANON_KEY = (process.env.REACT_APP_SUPABASE_ANON_KEY || '').trim();
const SITE_SLUG = (process.env.REACT_APP_SITE_SLUG || 'mit-tampico').trim();
const REQUEST_TIMEOUT_MS = 8000;

function isValidSupabaseConfig(): boolean {
  if (!SUPABASE_URL || SUPABASE_ANON_KEY.length < 20) return false;
  try {
    const parsed = new URL(SUPABASE_URL);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export const isLiveCmsEnabled = isValidSupabaseConfig();

function nonEmpty(value?: string, maxLen = 600): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed.slice(0, maxLen) : undefined;
}

function isSafeHttpsUrl(raw?: string): string | undefined {
  const trimmed = nonEmpty(raw, 2048);
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' ? parsed.toString() : undefined;
  } catch {
    return undefined;
  }
}

function isSafeEmail(raw?: string): string | undefined {
  const trimmed = nonEmpty(raw, 254);
  if (!trimmed) return undefined;
  return /^[^\s@<>?&#\r\n]+@[^\s@<>?&#\r\n]+\.[^\s@<>?&#\r\n]+$/.test(trimmed)
    ? trimmed
    : undefined;
}

function toPhoneHref(phone: string): string {
  const digits = phone.replace(/[^\d+]/g, '').slice(0, 24);
  return digits ? `tel:${digits}` : '';
}

function inferCategory(row: SupabaseMediaRow): { id: number; nombre: string } {
  const text = `${row.seccion} ${row.titulo} ${row.alt_text}`
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
  if (
    text.includes('electr') ||
    text.includes('tablero') ||
    text.includes('volt') ||
    text.includes('cable') ||
    text.includes('corriente') ||
    text.includes('iluminacion')
  ) {
    return { id: 40, nombre: 'Electricidad' };
  }
  if (
    text.includes('sistema') ||
    text.includes('comput') ||
    text.includes('informatic') ||
    text.includes('ssd') ||
    text.includes('laptop') ||
    text.includes('web') ||
    text.includes('red') ||
    text.includes('soporte')
  ) {
    return { id: 39, nombre: 'Sistemas Informáticos' };
  }
  return { id: 38, nombre: 'Refrigeración' };
}

function buildLocaleOverrides(
  byKey: Map<string, Record<string, string>>,
  suffix: '' | '_en',
): Record<string, unknown> {
  const pick = (section: Record<string, string>, key: string): string | undefined =>
    nonEmpty(section[`${key}${suffix}`]);

  const overrides: Record<string, unknown> = {};

  const hero = byKey.get('hero');
  if (hero) {
    const heroObj: Record<string, string> = {};
    const titleMain = pick(hero, 'titulo_principal');
    const titleHighlight = pick(hero, 'titulo_destacado');
    const subtitle = pick(hero, 'subtitulo');
    const servicesBtn = pick(hero, 'boton_primario');
    const contactBtn = pick(hero, 'boton_secundario');
    if (titleMain) heroObj.titleMain = titleMain;
    if (titleHighlight) heroObj.titleHighlight = titleHighlight;
    if (subtitle) heroObj.subtitle = subtitle;
    if (servicesBtn) heroObj.servicesBtn = servicesBtn;
    if (contactBtn) heroObj.contactBtn = contactBtn;
    if (Object.keys(heroObj).length > 0) overrides.hero = heroObj;
  }

  const acerca = byKey.get('acerca');
  if (acerca) {
    const aboutObj: Record<string, string> = {};
    const title = pick(acerca, 'titulo');
    const expFigure = pick(acerca, 'experiencia_cifra');
    const expRest = pick(acerca, 'experiencia_texto');
    const desc1 = pick(acerca, 'descripcion_1');
    const desc2 = pick(acerca, 'descripcion_2');
    const missionText = pick(acerca, 'mision');
    const visionText = pick(acerca, 'vision');
    const valuesText = pick(acerca, 'valores');
    if (title) aboutObj.title = title;
    if (expFigure) aboutObj.expFigure = expFigure;
    if (expRest) aboutObj.expRest = expRest;
    if (desc1) aboutObj.desc1 = desc1;
    if (desc2) aboutObj.desc2 = desc2;
    if (missionText) aboutObj.missionText = missionText;
    if (visionText) aboutObj.visionText = visionText;
    if (valuesText) aboutObj.valuesText = valuesText;
    if (Object.keys(aboutObj).length > 0) overrides.about = aboutObj;
  }

  const why = byKey.get('por_que_elegirnos');
  if (why) {
    const whyObj: Record<string, string> = {};
    const title = pick(why, 'titulo');
    const subtitle = pick(why, 'subtitulo');
    const f1Title = pick(why, 'pilar_1_titulo');
    const f1Desc = pick(why, 'pilar_1_desc');
    const f2Title = pick(why, 'pilar_2_titulo');
    const f2Desc = pick(why, 'pilar_2_desc');
    const f3Title = pick(why, 'pilar_3_titulo');
    const f3Desc = pick(why, 'pilar_3_desc');
    const f4Title = pick(why, 'pilar_4_titulo');
    const f4Desc = pick(why, 'pilar_4_desc');
    if (title) whyObj.title = title;
    if (subtitle) whyObj.subtitle = subtitle;
    if (f1Title) whyObj.f1Title = f1Title;
    if (f1Desc) whyObj.f1Desc = f1Desc;
    if (f2Title) whyObj.f2Title = f2Title;
    if (f2Desc) whyObj.f2Desc = f2Desc;
    if (f3Title) whyObj.f3Title = f3Title;
    if (f3Desc) whyObj.f3Desc = f3Desc;
    if (f4Title) whyObj.f4Title = f4Title;
    if (f4Desc) whyObj.f4Desc = f4Desc;
    if (Object.keys(whyObj).length > 0) overrides.whyChooseUs = whyObj;
  }

  const servicios = byKey.get('servicios');
  if (servicios) {
    const srvObj: Record<string, string> = {};
    const title = pick(servicios, 'titulo');
    const subtitle = pick(servicios, 'subtitulo');
    const refTitle = pick(servicios, 'servicio_1_titulo');
    const refDesc = pick(servicios, 'servicio_1_desc');
    const elecTitle = pick(servicios, 'servicio_2_titulo');
    const elecDesc = pick(servicios, 'servicio_2_desc');
    const sisTitle = pick(servicios, 'servicio_3_titulo');
    const sisDesc = pick(servicios, 'servicio_3_desc');
    if (title) srvObj.title = title;
    if (subtitle) srvObj.subtitle = subtitle;
    if (refTitle) srvObj.refTitle = refTitle;
    if (refDesc) srvObj.refDesc = refDesc;
    if (elecTitle) srvObj.elecTitle = elecTitle;
    if (elecDesc) srvObj.elecDesc = elecDesc;
    if (sisTitle) srvObj.sisTitle = sisTitle;
    if (sisDesc) srvObj.sisDesc = sisDesc;
    if (Object.keys(srvObj).length > 0) overrides.services = srvObj;
  }

  const proyectos = byKey.get('proyectos');
  if (proyectos) {
    const projObj: Record<string, string> = {};
    const title = pick(proyectos, 'titulo');
    const subtitle = pick(proyectos, 'subtitulo');
    if (title) projObj.title = title;
    if (subtitle) projObj.subtitle = subtitle;
    if (Object.keys(projObj).length > 0) overrides.projects = projObj;
  }

  const faq = byKey.get('faq');
  if (faq) {
    const faqObj: Record<string, unknown> = {};
    const title = pick(faq, 'titulo');
    const subtitle = pick(faq, 'subtitulo');
    if (title) faqObj.title = title;
    if (subtitle) faqObj.subtitle = subtitle;
    const faqItems: Record<string, { q?: string; a?: string }> = {};
    for (let i = 1; i <= 6; i += 1) {
      const q = pick(faq, `pregunta_${i}`);
      const a = pick(faq, `respuesta_${i}`);
      if (q || a) {
        faqItems[`q${i}`] = {
          ...(q ? { q } : {}),
          ...(a ? { a } : {}),
        };
      }
    }
    if (Object.keys(faqItems).length > 0) faqObj.items = faqItems;
    if (Object.keys(faqObj).length > 0) overrides.faq = faqObj;
  }

  const contacto = byKey.get('contacto');
  if (contacto) {
    const contactObj: Record<string, string> = {};
    const footerObj: Record<string, string> = {};
    const title = pick(contacto, 'titulo');
    const badge = pick(contacto, 'subtitulo');
    const scheduleValue = pick(contacto, 'horario');
    const addressValue = pick(contacto, 'cobertura');
    if (title) contactObj.title = title;
    if (badge) contactObj.badge = badge;
    if (scheduleValue) footerObj.scheduleValue = scheduleValue;
    if (addressValue) footerObj.addressValue = addressValue;
    if (Object.keys(contactObj).length > 0) overrides.contact = contactObj;
    if (Object.keys(footerObj).length > 0) overrides.footer = footerObj;
  }

  return overrides;
}

function buildCmsOverrides(sections: SupabaseSectionRow[]): {
  esOverrides: Record<string, unknown>;
  enOverrides: Record<string, unknown>;
  contactOverrides: LiveContactOverrides;
} {
  const byKey = new Map<string, Record<string, string>>();
  sections.forEach((sec) => {
    if (sec.campos && typeof sec.campos === 'object') {
      byKey.set(sec.clave_seccion, sec.campos);
    }
  });

  const esOverrides = buildLocaleOverrides(byKey, '');
  const enOverrides = buildLocaleOverrides(byKey, '_en');
  const contactOverrides: LiveContactOverrides = {};

  const contacto = byKey.get('contacto');
  if (contacto) {
    const cleanPhone1 = nonEmpty(contacto.telefono_1, 30);
    if (cleanPhone1) {
      contactOverrides.phone1Display = cleanPhone1;
      contactOverrides.phone1Href = toPhoneHref(cleanPhone1);
    }
    const cleanPhone2 = nonEmpty(contacto.telefono_2, 30);
    if (cleanPhone2) {
      contactOverrides.phone2Display = cleanPhone2;
      contactOverrides.phone2Href = toPhoneHref(cleanPhone2);
    }
    const safeWhatsapp = isSafeHttpsUrl(contacto.whatsapp);
    if (safeWhatsapp) contactOverrides.whatsappUrl = safeWhatsapp;
    const safeEmail = isSafeEmail(contacto.correo);
    if (safeEmail) contactOverrides.email = safeEmail;
    const safeFacebook = isSafeHttpsUrl(contacto.facebook);
    if (safeFacebook) contactOverrides.facebookUrl = safeFacebook;
  }

  return { esOverrides, enOverrides, contactOverrides };
}

async function fetchJson<T>(url: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(url, {
    method: 'GET',
    credentials: 'omit',
    headers: {
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
      Accept: 'application/json',
    },
    signal,
  });

  if (!response.ok) {
    throw new Error(`CMS HTTP ${response.status}`);
  }
  return (await response.json()) as T;
}

export async function fetchLiveCmsContent(externalSignal?: AbortSignal): Promise<LiveCmsPayload | null> {
  if (!isLiveCmsEnabled) return null;

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      window.clearTimeout(timeoutId);
      return null;
    }
    externalSignal.addEventListener('abort', onExternalAbort, { once: true });
  }

  try {
    const encodedSlug = encodeURIComponent(SITE_SLUG);
    const projects = await fetchJson<SupabaseProjectRow[]>(
      `${SUPABASE_URL}/rest/v1/proyectos?slug=eq.${encodedSlug}&select=id,nombre,slug,activo,expira_en&limit=1`,
      controller.signal,
    );

    const project = projects[0];
    if (!project || !project.activo) {
      return null;
    }

    const encodedId = encodeURIComponent(project.id);
    const [sections, mediaRows] = await Promise.all([
      fetchJson<SupabaseSectionRow[]>(
        `${SUPABASE_URL}/rest/v1/secciones_contenido?proyecto_id=eq.${encodedId}&select=clave_seccion,titulo,visible,campos&order=orden.asc`,
        controller.signal,
      ),
      fetchJson<SupabaseMediaRow[]>(
        `${SUPABASE_URL}/rest/v1/medios_proyecto?proyecto_id=eq.${encodedId}&select=id,seccion,titulo,alt_text,url,orden&order=orden.asc,created_at.desc`,
        controller.signal,
      ),
    ]);

    const visibleSections = sections.filter((s) => s.visible);
    const hiddenSections = sections.filter((s) => !s.visible).map((s) => s.clave_seccion);
    const { esOverrides, enOverrides, contactOverrides } = buildCmsOverrides(visibleSections);

    const safeMediaRows = mediaRows.filter((row) => Boolean(isSafeHttpsUrl(row.url)));
    const mediaItems: ImageGalleryItem[] | null =
      safeMediaRows.length > 0
        ? safeMediaRows.map((row, idx) => ({
            id: 1000 + idx + 1,
            titulo: nonEmpty(row.titulo, 160) || nonEmpty(row.alt_text, 160) || 'Proyecto MIT Tampico',
            descripcion: nonEmpty(row.alt_text, 400) || '',
            image_url: isSafeHttpsUrl(row.url) || '',
            categoria: inferCategory(row),
          }))
        : null;

    return {
      esOverrides,
      enOverrides,
      mediaItems,
      hiddenSections,
      contactOverrides,
    };
  } catch {
    return null;
  } finally {
    window.clearTimeout(timeoutId);
    externalSignal?.removeEventListener('abort', onExternalAbort);
  }
}
