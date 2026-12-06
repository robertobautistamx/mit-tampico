import { Categoria } from '../interfaces/category/category';
import { apiRequest } from './httpClient';

export async function getCategoriasRequest(): Promise<Categoria[]> {
  return apiRequest<Categoria[]>('/api/v1/categorias', { method: 'GET' });
}

export async function createCategoriaRequest(nombre: string): Promise<Categoria> {
  return apiRequest<Categoria>(
    '/api/v1/categorias',
    {
      method: 'POST',
      body: JSON.stringify({ nombre: nombre.trim() }),
    },
    'categories.saveError',
  );
}

export async function updateCategoriaRequest(id: number, nombre: string): Promise<Categoria> {
  return apiRequest<Categoria>(
    `/api/v1/categorias/${id}`,
    {
      method: 'PUT',
      body: JSON.stringify({ nombre: nombre.trim() }),
    },
    'categories.saveError',
  );
}

export async function deleteCategoriaRequest(id: number): Promise<void> {
  await apiRequest<void>(
    `/api/v1/categorias/${id}`,
    { method: 'DELETE' },
    'categories.deleteError',
  );
}
