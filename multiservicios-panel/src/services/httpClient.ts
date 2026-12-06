import { API_BASE } from '../config/api';
import i18n from '../i18n';
import { translate } from '../i18n/translate';

interface ApiErrorPayload {
  code?: string;
  message?: string | string[];
  error?: string;
}

export class ApiClientError extends Error {
  readonly code?: string;
  readonly status: number;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = 'ApiClientError';
    this.status = status;
    this.code = code;
  }
}

export function translateApiError(code?: string, fallbackKey = 'apiErrors.OPERATION_FAILED'): string {
  if (code) {
    const key = `apiErrors.${code}`;
    if (i18n.exists(key)) {
      return translate(key);
    }
  }
  return translate(fallbackKey);
}

export async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {},
  fallbackErrorKey = 'apiErrors.OPERATION_FAILED',
): Promise<T> {
  let response: Response;

  try {
    response = await fetch(`${API_BASE}${endpoint}`, {
      ...options,
      credentials: 'include',
      headers: {
        ...(options.body ? { 'Content-Type': 'application/json' } : {}),
        ...(options.headers ?? {}),
      },
    });
  } catch {
    throw new ApiClientError(translate('apiErrors.NETWORK_ERROR'), 0, 'NETWORK_ERROR');
  }

  const rawText = await response.text();
  let parsed: ApiErrorPayload | T | null = null;
  if (rawText) {
    try {
      parsed = JSON.parse(rawText) as ApiErrorPayload | T;
    } catch {
      parsed = null;
    }
  }

  if (!response.ok) {
    const errPayload = (parsed ?? {}) as ApiErrorPayload;
    const code = typeof errPayload.code === 'string' ? errPayload.code : undefined;

    if (response.status === 401 && endpoint !== '/api/v1/usuarios/login') {
      window.dispatchEvent(new CustomEvent('mit:unauthorized'));
    }

    const localized = translateApiError(code, fallbackErrorKey);
    throw new ApiClientError(localized, response.status, code);
  }

  return parsed as T;
}
