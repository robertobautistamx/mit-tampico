import { getApiBaseUrl } from '../config/api';

export interface ContactoPayload {
  nombre: string;
  email: string;
  telefono: string;
  mensaje: string;
}

export async function enviarContacto(payload: ContactoPayload) {
  const apiBase = getApiBaseUrl();
  const response = await fetch(`${apiBase}/contacto`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || (Array.isArray(data.message) ? data.message.join(', ') : 'Error al enviar el mensaje'));
  }

  if (!data.success) {
    throw new Error(data.message || 'Error al enviar el mensaje');
  }

  return data;
}
