import { API_BASE } from '../config/api';
import { Categoria } from '../interfaces/category/category';

export async function getCategoriasRequest(): Promise<Categoria[]> {
  const res = await fetch(`${API_BASE}/api/v1/categorias`, { credentials: 'include' });
  if (!res.ok) throw new Error('Error al obtener categorías');
  return res.json();
}

export async function createCategoriaRequest(nombre: string): Promise<Categoria> {
  const res = await fetch(`${API_BASE}/api/v1/categorias`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ nombre }),
  });
  if (!res.ok) throw new Error('Error al crear categoría');
  return res.json();
}

export async function updateCategoriaRequest(id: number, nombre: string): Promise<Categoria> {
  const res = await fetch(`${API_BASE}/api/v1/categorias/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ nombre }),
  });
  if (!res.ok) throw new Error('Error al actualizar categoría');
  return res.json();
}

export async function deleteCategoriaRequest(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/api/v1/categorias/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Error al eliminar categoría');
}
