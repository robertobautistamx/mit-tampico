import { Imagen } from '../interfaces/images/image';
import { apiRequest } from './httpClient';

export async function getImagenesRequest(): Promise<Imagen[]> {
  return apiRequest<Imagen[]>('/api/v1/imagenes', { method: 'GET' });
}

export async function createImagenRequest(imagen: Partial<Imagen>): Promise<Imagen> {
  return apiRequest<Imagen>(
    '/api/v1/imagenes',
    {
      method: 'POST',
      body: JSON.stringify(imagen),
    },
    'images.createError',
  );
}

export async function deleteImagenRequest(id: number): Promise<void> {
  await apiRequest<void>(
    `/api/v1/imagenes/${id}`,
    { method: 'DELETE' },
    'images.deleteError',
  );
}
