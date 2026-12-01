import { API_BASE } from '../config/api';
import { Imagen } from '../interfaces/images/image';

export async function getImagenesRequest(): Promise<Imagen[]> {
  const res = await fetch(`${API_BASE}/api/v1/imagenes`, { credentials: 'include' });
  if (!res.ok) throw new Error('Error al obtener imágenes');
  return res.json();
}

export async function createImagenRequest(imagen: Partial<Imagen>): Promise<Imagen> {
  const res = await fetch(`${API_BASE}/api/v1/imagenes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(imagen),
  });
  if (!res.ok) throw new Error('Error al crear imagen');
  return res.json();
}

export async function deleteImagenRequest(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/api/v1/imagenes/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Error al eliminar imagen');
}
