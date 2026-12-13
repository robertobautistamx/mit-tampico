import { supabase } from '../config/supabase';
import {
  ContentSectionRecord,
  FormResponseRecord,
  FormResponseStatus,
  getTemplatesForProjectType,
  MediaRecord,
  ProfileRecord,
  ProjectModules,
  ProjectRecord,
  ProjectType,
  SectionFields,
} from '../interfaces/cms/cms';
import { compressImageFile } from '../utils/imageCompressor';

function requireClient() {
  if (!supabase) {
    throw new Error('SUPABASE_NOT_CONFIGURED');
  }
  return supabase;
}

export function isSafeHttpsImageUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function normalizeSlug(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

export interface ProjectUpsertPayload {
  nombre: string;
  slug: string;
  tipo: ProjectType;
  dominio?: string | null;
  logo_url?: string | null;
  email_destino?: string | null;
  activo: boolean;
  fecha_evento?: string | null;
  expira_en?: string | null;
  modulos: ProjectModules;
}

export async function fetchProjects(): Promise<ProjectRecord[]> {
  const client = requireClient();
  const { data, error } = await client
    .from('proyectos')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return (data as ProjectRecord[]) ?? [];
}

export async function createProject(payload: ProjectUpsertPayload): Promise<ProjectRecord> {
  const client = requireClient();
  const cleanSlug = normalizeSlug(payload.slug || payload.nombre);
  if (!cleanSlug) {
    throw new Error('INVALID_SLUG');
  }

  const { data, error } = await client
    .from('proyectos')
    .insert({
      nombre: payload.nombre.trim(),
      slug: cleanSlug,
      tipo: payload.tipo,
      dominio: payload.dominio?.trim() || null,
      logo_url: payload.logo_url?.trim() || null,
      email_destino: payload.email_destino?.trim() || null,
      activo: payload.activo,
      fecha_evento: payload.fecha_evento || null,
      expira_en: payload.expira_en || null,
      modulos: payload.modulos,
    })
    .select('*')
    .single();

  if (error) throw new Error(error.message);
  const created = data as ProjectRecord;

  const templates = getTemplatesForProjectType(created.tipo);
  const seedRows = templates.map((tpl) => ({
    proyecto_id: created.id,
    clave_seccion: tpl.clave_seccion,
    titulo: tpl.titulo,
    orden: tpl.orden,
    visible: true,
    campos: tpl.defaultCampos,
  }));

  await client.from('secciones_contenido').insert(seedRows);

  return created;
}

export async function updateProject(
  id: string,
  payload: Partial<ProjectUpsertPayload>,
): Promise<ProjectRecord> {
  const client = requireClient();
  const updateBody: Record<string, unknown> = {};

  if (payload.nombre !== undefined) updateBody.nombre = payload.nombre.trim();
  if (payload.slug !== undefined) updateBody.slug = normalizeSlug(payload.slug);
  if (payload.tipo !== undefined) updateBody.tipo = payload.tipo;
  if (payload.dominio !== undefined) updateBody.dominio = payload.dominio?.trim() || null;
  if (payload.logo_url !== undefined) updateBody.logo_url = payload.logo_url?.trim() || null;
  if (payload.email_destino !== undefined) {
    updateBody.email_destino = payload.email_destino?.trim() || null;
  }
  if (payload.activo !== undefined) updateBody.activo = payload.activo;
  if (payload.fecha_evento !== undefined) updateBody.fecha_evento = payload.fecha_evento || null;
  if (payload.expira_en !== undefined) updateBody.expira_en = payload.expira_en || null;
  if (payload.modulos !== undefined) updateBody.modulos = payload.modulos;

  const { data, error } = await client
    .from('proyectos')
    .update(updateBody)
    .eq('id', id)
    .select('*')
    .single();

  if (error) throw new Error(error.message);
  return data as ProjectRecord;
}

export async function deleteProject(id: string): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('proyectos').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function fetchProjectSections(proyectoId: string): Promise<ContentSectionRecord[]> {
  const client = requireClient();
  const { data, error } = await client
    .from('secciones_contenido')
    .select('*')
    .eq('proyecto_id', proyectoId)
    .order('orden', { ascending: true });

  if (error) throw new Error(error.message);
  return (data as ContentSectionRecord[]) ?? [];
}

export async function saveContentSection(params: {
  proyecto_id: string;
  clave_seccion: string;
  titulo: string;
  orden: number;
  visible: boolean;
  campos: SectionFields;
}): Promise<ContentSectionRecord> {
  const client = requireClient();
  const { data, error } = await client
    .from('secciones_contenido')
    .upsert(
      {
        proyecto_id: params.proyecto_id,
        clave_seccion: params.clave_seccion,
        titulo: params.titulo.trim(),
        orden: params.orden,
        visible: params.visible,
        campos: params.campos,
      },
      { onConflict: 'proyecto_id,clave_seccion' },
    )
    .select('*')
    .single();

  if (error) throw new Error(error.message);
  return data as ContentSectionRecord;
}

export async function fetchProjectMedia(proyectoId: string): Promise<MediaRecord[]> {
  const client = requireClient();
  const { data, error } = await client
    .from('medios_proyecto')
    .select('*')
    .eq('proyecto_id', proyectoId)
    .order('orden', { ascending: true })
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return (data as MediaRecord[]) ?? [];
}

export async function uploadProjectMediaFile(
  proyectoId: string,
  file: File,
  meta: { seccion: string; titulo: string; alt_text: string },
): Promise<MediaRecord> {
  const client = requireClient();
  const compressed = await compressImageFile(file);
  const randomSuffix = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  const safeSection = normalizeSlug(meta.seccion) || 'galeria';
  const storagePath = `${proyectoId}/${safeSection}-${randomSuffix}.${compressed.extension}`;

  const { error: uploadError } = await client.storage
    .from('medios')
    .upload(storagePath, compressed.blob, {
      contentType: compressed.mimeType,
      cacheControl: '31536000',
      upsert: false,
    });

  if (uploadError) throw new Error(uploadError.message);

  const { data: publicUrlData } = client.storage.from('medios').getPublicUrl(storagePath);

  const { data, error } = await client
    .from('medios_proyecto')
    .insert({
      proyecto_id: proyectoId,
      seccion: safeSection,
      titulo: meta.titulo.trim(),
      alt_text: meta.alt_text.trim(),
      url: publicUrlData.publicUrl,
      storage_path: storagePath,
      orden: 0,
    })
    .select('*')
    .single();

  if (error) {
    await client.storage.from('medios').remove([storagePath]);
    throw new Error(error.message);
  }

  return data as MediaRecord;
}

export async function createProjectMediaByUrl(
  proyectoId: string,
  meta: { seccion: string; titulo: string; alt_text: string; url: string },
): Promise<MediaRecord> {
  const client = requireClient();
  if (!isSafeHttpsImageUrl(meta.url)) {
    throw new Error('INVALID_IMAGE_URL');
  }

  const { data, error } = await client
    .from('medios_proyecto')
    .insert({
      proyecto_id: proyectoId,
      seccion: normalizeSlug(meta.seccion) || 'galeria',
      titulo: meta.titulo.trim(),
      alt_text: meta.alt_text.trim(),
      url: meta.url.trim(),
      storage_path: null,
      orden: 0,
    })
    .select('*')
    .single();

  if (error) throw new Error(error.message);
  return data as MediaRecord;
}

export async function deleteProjectMedia(record: MediaRecord): Promise<void> {
  const client = requireClient();
  if (record.storage_path) {
    await client.storage.from('medios').remove([record.storage_path]);
  }
  const { error } = await client.from('medios_proyecto').delete().eq('id', record.id);
  if (error) throw new Error(error.message);
}

export async function fetchFormResponses(proyectoId: string): Promise<FormResponseRecord[]> {
  const client = requireClient();
  const { data, error } = await client
    .from('respuestas_formulario')
    .select('*')
    .eq('proyecto_id', proyectoId)
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return (data as FormResponseRecord[]) ?? [];
}

export async function updateFormResponseStatus(
  id: string,
  estado: FormResponseStatus,
): Promise<FormResponseRecord> {
  const client = requireClient();
  const { data, error } = await client
    .from('respuestas_formulario')
    .update({ estado })
    .eq('id', id)
    .select('*')
    .single();

  if (error) throw new Error(error.message);
  return data as FormResponseRecord;
}

export async function deleteFormResponse(id: string): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('respuestas_formulario').delete().eq('id', id);
  if (error) throw new Error(error.message);
}

export async function fetchClientProfiles(): Promise<ProfileRecord[]> {
  const client = requireClient();
  const { data, error } = await client
    .from('perfiles')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return (data as ProfileRecord[]) ?? [];
}

export async function updateClientProfile(
  id: string,
  payload: Partial<Pick<ProfileRecord, 'nombre' | 'rol' | 'proyecto_id' | 'activo'>>,
): Promise<ProfileRecord> {
  const client = requireClient();
  const { data, error } = await client
    .from('perfiles')
    .update(payload)
    .eq('id', id)
    .select('*')
    .single();

  if (error) throw new Error(error.message);
  return data as ProfileRecord;
}
