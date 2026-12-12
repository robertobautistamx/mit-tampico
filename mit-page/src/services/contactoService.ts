import { getApiBaseUrl } from '../config/api';
import i18n from '../i18n';
import { translate } from '../i18n/translate';

export interface ContactoPayload {
  nombre: string;
  email: string;
  telefono: string;
  servicio?: string;
  mensaje: string;
  botcheck?: boolean;
}

interface ContactoApiResponse {
  success?: boolean;
  code?: string;
}

const REQUEST_TIMEOUT_MS = 15000;
const SUBMIT_COOLDOWN_MS = 30000;
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

let lastSubmittedAt = 0;

export const CONTACT_LIMITS = {
  nombre: 120,
  email: 254,
  telefono: 30,
  servicio: 80,
  mensaje: 2000,
} as const;

function stripControlChars(value: string, allowNewlines: boolean): string {
  let result = '';
  for (let i = 0; i < value.length; i += 1) {
    const code = value.charCodeAt(i);
    if (allowNewlines && (code === 10 || code === 13 || code === 9)) {
      result += value[i];
    } else if (code >= 32 && code !== 127) {
      result += value[i];
    } else if (!allowNewlines && (code === 10 || code === 13 || code === 9)) {
      result += ' ';
    }
  }
  return result.trim();
}

function isValidApiResponse(value: unknown): value is ContactoApiResponse {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function resolveContactoError(code?: string): string {
  if (typeof code === 'string' && /^[A-Z0-9_]{1,64}$/.test(code)) {
    const key = `apiErrors.${code}`;
    if (i18n.exists(key)) {
      return translate(key);
    }
  }
  return translate('contact.errorFallback');
}

function getWeb3FormsKey(): string | null {
  const raw = (process.env.REACT_APP_WEB3FORMS_KEY || '').trim();
  return UUID_REGEX.test(raw) ? raw : null;
}

function sanitizePayload(payload: ContactoPayload) {
  return {
    nombre: stripControlChars(payload.nombre, false).slice(0, CONTACT_LIMITS.nombre),
    email: stripControlChars(payload.email, false).slice(0, CONTACT_LIMITS.email),
    telefono: stripControlChars(payload.telefono, false).slice(0, CONTACT_LIMITS.telefono),
    servicio: stripControlChars(payload.servicio || '', false).slice(0, CONTACT_LIMITS.servicio),
    mensaje: stripControlChars(payload.mensaje, true).slice(0, CONTACT_LIMITS.mensaje),
    botcheck: Boolean(payload.botcheck),
  };
}

export async function enviarContacto(
  payload: ContactoPayload,
  externalSignal?: AbortSignal,
): Promise<ContactoApiResponse> {
  const sanitized = sanitizePayload(payload);

  // Silent honeypot trap: drop automated bot submissions without consuming quota
  if (sanitized.botcheck) {
    return { success: true };
  }

  const now = Date.now();
  if (now - lastSubmittedAt < SUBMIT_COOLDOWN_MS) {
    throw new Error(resolveContactoError('CONTACT_RATE_LIMIT'));
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  const handleExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      window.clearTimeout(timeoutId);
      throw new DOMException('Aborted', 'AbortError');
    }
    externalSignal.addEventListener('abort', handleExternalAbort, { once: true });
  }

  const web3FormsKey = getWeb3FormsKey();
  const endpoint = web3FormsKey ? WEB3FORMS_ENDPOINT : `${getApiBaseUrl()}/contacto`;

  const requestBody = web3FormsKey
    ? {
        access_key: web3FormsKey,
        from_name: 'MIT Tampico — Sitio Web',
        subject: sanitized.servicio
          ? `Nueva solicitud (${sanitized.servicio}) — ${sanitized.nombre}`
          : `Nueva solicitud de contacto — ${sanitized.nombre}`,
        name: sanitized.nombre,
        email: sanitized.email,
        Telefono: sanitized.telefono,
        Servicio: sanitized.servicio || 'No especificado',
        message: sanitized.mensaje || '(Sin mensaje adicional)',
        botcheck: '',
      }
    : {
        nombre: sanitized.nombre,
        email: sanitized.email,
        telefono: sanitized.telefono,
        mensaje: (sanitized.servicio
          ? `Servicio: ${sanitized.servicio}${sanitized.mensaje ? `\n\n${sanitized.mensaje}` : ''}`
          : sanitized.mensaje
        ).slice(0, CONTACT_LIMITS.mensaje),
      };

  let response: Response;

  try {
    response = await fetch(endpoint, {
      method: 'POST',
      credentials: 'omit',
      referrerPolicy: 'strict-origin-when-cross-origin',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(requestBody),
      signal: controller.signal,
    });
  } catch (error: unknown) {
    if (error instanceof DOMException && error.name === 'AbortError' && externalSignal?.aborted) {
      throw error;
    }
    throw new Error(translate('apiErrors.NETWORK_ERROR'));
  } finally {
    window.clearTimeout(timeoutId);
    externalSignal?.removeEventListener('abort', handleExternalAbort);
  }

  const rawData: unknown = await response.json().catch(() => ({}));
  const data: ContactoApiResponse = isValidApiResponse(rawData) ? rawData : {};

  if (!response.ok || data.success !== true) {
    throw new Error(resolveContactoError(data.code));
  }

  lastSubmittedAt = Date.now();
  return { success: true };
}
