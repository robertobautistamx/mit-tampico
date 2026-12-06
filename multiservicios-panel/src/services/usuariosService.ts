import { Usuario } from '../interfaces/users/user';
import { apiRequest } from './httpClient';

export async function getUsuariosRequest(): Promise<Usuario[]> {
  return apiRequest<Usuario[]>('/api/v1/usuarios', { method: 'GET' });
}

export async function createUsuarioRequest(usuario: Partial<Usuario>): Promise<Usuario> {
  return apiRequest<Usuario>(
    '/api/v1/usuarios',
    {
      method: 'POST',
      body: JSON.stringify(usuario),
    },
    'users.saveError',
  );
}

export async function updateUsuarioRequest(id: number, usuario: Partial<Usuario>): Promise<Usuario> {
  return apiRequest<Usuario>(
    `/api/v1/usuarios/${id}`,
    {
      method: 'PUT',
      body: JSON.stringify(usuario),
    },
    'users.saveError',
  );
}

export async function deleteUsuarioRequest(id: number): Promise<void> {
  await apiRequest<void>(
    `/api/v1/usuarios/${id}`,
    { method: 'DELETE' },
    'users.deleteError',
  );
}
