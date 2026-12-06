import { getApiBaseUrl } from '../config/api';
import i18n from '../i18n';
import { translate } from '../i18n/translate';

export interface ContactoPayload {
  nombre: string;
  email: string;
  telefono: string;
  mensaje: string;
}

interface ContactoApiResponse {
  success?: boolean;
  code?: string;
  message?: string | string[];
}

function resolveContactoError(code?: string): string {
  if (code) {
    const key = `apiErrors.${code}`;
    if (i18n.exists(key)) {
      return translate(key);
    }
  }
  return translate('contact.errorFallback');
}

export async function enviarContacto(payload: ContactoPayload): Promise<ContactoApiResponse> {
  const apiBase = getApiBaseUrl();
  let response: Response;

  try {
    response = await fetch(`${apiBase}/contacto`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new Error(translate('apiErrors.NETWORK_ERROR'));
  }

  const data = (await response.json().catch(() => ({}))) as ContactoApiResponse;

  if (!response.ok || !data.success) {
    throw new Error(resolveContactoError(data.code));
  }

  return data;
}
