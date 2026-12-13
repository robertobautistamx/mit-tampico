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
  const text = `${row.seccion} ${row.titulo} ${row.alt_text}`.toLowerCase();
  if (
    text.includes('electr') ||
    text.includes('tablero') ||
    text.includes('volt') ||
    text.includes('cable')
  ) {
    return { id: 40, nombre: 'Electricidad' };
  }
  if (
    text.includes('sistema') ||
    text.includes('comput') ||
    text.includes('ssd') ||
    text.includes('laptop') ||
    text.includes('web') ||
    text.includes('red')
  ) {
    return { id: 39, nombre: 'Sistemas Informáticos' };
  }
  return { id: 38, nombre: 'Refrigeración' };
}

function buildEsOverrides(sections: SupabaseSectionRow[]): {
  overrides: Record<string, unknown>;
  contactOverrides: LiveContactOverrides;
} {
  const byKey = new Map<string, Record<string, string>>();
  sections.forEach((sec) => {
    if (sec.campos && typeof sec.campos === 'object') {
      byKey.set(sec.clave_seccion, sec.campos);
    }
  });

  const overrides: Record<string, unknown> = {};
  const contactOverrides: LiveContactOverrides = {};

  const hero = byKey.get('hero');
  if (hero) {
    const heroObj: Record<string, string> = {};
    if (nonEmpty(hero.titulo_principal)) heroObj.titleMain = hero.titulo_principal.trim();
    if (nonEmpty(hero.titulo_destacado)) heroObj.titleHighlight = hero.titulo_destacado.trim();
    if (nonEmpty(hero.subtitulo)) heroObj.subtitle = hero.subtitulo.trim();
    if (nonEmpty(hero.boton_primario)) heroObj.servicesBtn = hero.boton_primario.trim();
    if (nonEmpty(hero.boton_secundario)) heroObj.contactBtn = hero.boton_secundario.trim();
    if (Object.keys(heroObj).length > 0) overrides.hero = heroObj;
  }

  const acerca = byKey.get('acerca');
  if (acerca) {
    const aboutObj: Record<string, string> = {};
    if (nonEmpty(acerca.experiencia_cifra)) aboutObj.expFigure = acerca.experiencia_cifra.trim();
    if (nonEmpty(acerca.experiencia_texto)) aboutObj.expRest = acerca.experiencia_texto.trim();
    if (nonEmpty(acerca.descripcion_1)) aboutObj.desc1 = acerca.descripcion_1.trim();
    if (nonEmpty(acerca.descripcion_2)) aboutObj.desc2 = acerca.descripcion_2.trim();
    if (nonEmpty(acerca.mision)) aboutObj.missionText = acerca.mision.trim();
    if (nonEmpty(acerca.vision)) aboutObj.visionText = acerca.vision.trim();
    if (nonEmpty(acerca.valores)) aboutObj.valuesText = acerca.valores.trim();
    if (Object.keys(aboutObj).length > 0) overrides.about = aboutObj;
  }

  const why = byKey.get('por_que_elegirnos');
  if (why) {
    const whyObj: Record<string, string> = {};
    if (nonEmpty(why.subtitulo)) whyObj.subtitle = why.subtitulo.trim();
    if (nonEmpty(why.pilar_1_titulo)) whyObj.f1Title = why.pilar_1_titulo.trim();
    if (nonEmpty(why.pilar_1_desc)) whyObj.f1Desc = why.pilar_1_desc.trim();
    if (nonEmpty(why.pilar_2_titulo)) whyObj.f2Title = why.pilar_2_titulo.trim();
    if (nonEmpty(why.pilar_2_desc)) whyObj.f2Desc = why.pilar_2_desc.trim();
    if (nonEmpty(why.pilar_3_titulo)) whyObj.f3Title = why.pilar_3_titulo.trim();
    if (nonEmpty(why.pilar_3_desc)) whyObj.f3Desc = why.pilar_3_desc.trim();
    if (nonEmpty(why.pilar_4_titulo)) whyObj.f4Title = why.pilar_4_titulo.trim();
    if (nonEmpty(why.pilar_4_desc)) whyObj.f4Desc = why.pilar_4_desc.trim();
    if (Object.keys(whyObj).length > 0) overrides.whyChooseUs = whyObj;
  }

  const servicios = byKey.get('servicios');
  if (servicios) {
    const srvObj: Record<string, string> = {};
    if (nonEmpty(servicios.titulo)) srvObj.title = servicios.titulo.trim();
    if (nonEmpty(servicios.subtitulo)) srvObj.subtitle = servicios.subtitulo.trim();
    if (nonEmpty(servicios.servicio_1_titulo)) srvObj.refTitle = servicios.servicio_1_titulo.trim();
    if (nonEmpty(servicios.servicio_1_desc)) srvObj.refDesc = servicios.servicio_1_desc.trim();
    if (nonEmpty(servicios.servicio_2_titulo)) srvObj.elecTitle = servicios.servicio_2_titulo.trim();
    if (nonEmpty(servicios.servicio_2_desc)) srvObj.elecDesc = servicios.servicio_2_desc.trim();
    if (nonEmpty(servicios.servicio_3_titulo)) srvObj.sisTitle = servicios.servicio_3_titulo.trim();
    if (nonEmpty(servicios.servicio_3_desc)) srvObj.sisDesc = servicios.servicio_3_desc.trim();
    if (Object.keys(srvObj).length > 0) overrides.services = srvObj;
  }

  const proyectos = byKey.get('proyectos');
  if (proyectos) {
    const projObj: Record<string, string> = {};
    if (nonEmpty(proyectos.titulo)) projObj.title = proyectos.titulo.trim();
    if (nonEmpty(proyectos.subtitulo)) projObj.subtitle = proyectos.subtitulo.trim();
    if (Object.keys(projObj).length > 0) overrides.projects = projObj;
  }

  const faq = byKey.get('faq');
  if (faq) {
    const faqObj: Record<string, unknown> = {};
    if (nonEmpty(faq.titulo)) faqObj.title = faq.titulo.trim();
    if (nonEmpty(faq.subtitulo)) faqObj.subtitle = faq.subtitulo.trim();
    const faqItems: Record<string, { q?: string; a?: string }> = {};
    for (let i = 1; i <= 6; i += 1) {
      const q = nonEmpty(faq[`pregunta_${i}`]);
      const a = nonEmpty(faq[`respuesta_${i}`]);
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
    if (nonEmpty(contacto.titulo)) contactObj.title = contacto.titulo.trim();
    if (nonEmpty(contacto.subtitulo)) contactObj.badge = contacto.subtitulo.trim();
    if (nonEmpty(contacto.horario)) footerObj.scheduleValue = contacto.horario.trim();
    if (nonEmpty(contacto.cobertura)) footerObj.addressValue = contacto.cobertura.trim();
    if (Object.keys(contactObj).length > 0) overrides.contact = contactObj;
    if (Object.keys(footerObj).length > 0) overrides.footer = footerObj;

    if (nonEmpty(contacto.telefono_1, 30)) {
      const cleanPhone1 = nonEmpty(contacto.telefono_1, 30)!;
      contactOverrides.phone1Display = cleanPhone1;
      contactOverrides.phone1Href = toPhoneHref(cleanPhone1);
    }
    if (nonEmpty(contacto.telefono_2, 30)) {
      const cleanPhone2 = nonEmpty(contacto.telefono_2, 30)!;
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

  return { overrides, contactOverrides };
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
    const { overrides, contactOverrides } = buildEsOverrides(visibleSections);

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
      esOverrides: overrides,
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
