import { API_BASE } from '../config/api';
import { LoginResponse } from '../interfaces/login/login';

export async function loginRequest(email: string, password: string): Promise<LoginResponse> {
  const res = await fetch(`${API_BASE}/api/v1/usuarios/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ email: email.trim(), password }),
  });

  const text = await res.text();
  let jsonBody: any = null;
  try {
    jsonBody = text ? JSON.parse(text) : null;
  } catch (e) {
    jsonBody = null;
  }

  if (!res.ok) {
    const serverMessage = jsonBody?.message || jsonBody?.error || res.statusText || 'Credenciales inválidas';
    throw new Error(serverMessage);
  }

  return jsonBody as LoginResponse;
}
