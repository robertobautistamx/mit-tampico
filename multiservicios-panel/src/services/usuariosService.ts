import { API_BASE } from '../config/api';
import { Usuario } from '../interfaces/users/user';

const API_URL = `${API_BASE}/api/v1/usuarios`;

export async function getUsuariosRequest(): Promise<Usuario[]> {
  const response = await fetch(API_URL, { credentials: 'include' });
  if (!response.ok) throw new Error('Error al cargar los usuarios');
  return response.json();
}

export async function createUsuarioRequest(usuario: Partial<Usuario>): Promise<void> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(usuario),
  });
  if (!response.ok) {
    const errData = await response.json().catch(() => null);
    throw new Error(errData?.message || 'Error al crear usuario');
  }
}

export async function updateUsuarioRequest(id: number, usuario: Partial<Usuario>): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(usuario),
  });
  if (!response.ok) {
    const errData = await response.json().catch(() => null);
    throw new Error(errData?.message || 'Error al actualizar usuario');
  }
}

export async function deleteUsuarioRequest(id: number): Promise<void> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (!response.ok) {
    const errData = await response.json().catch(() => null);
    throw new Error(errData?.message || 'Error al eliminar usuario');
  }
}
