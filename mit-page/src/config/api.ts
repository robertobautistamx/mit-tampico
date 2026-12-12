const DEFAULT_LOCAL_API_URL = 'http://localhost:3001/api/v1';

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1']);

function sanitizeApiUrl(rawUrl: string | undefined): string {
  const trimmed = (rawUrl || '').trim();
  if (!trimmed) {
    return DEFAULT_LOCAL_API_URL;
  }

  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    const isAllowedProtocol =
      parsed.protocol === 'https:' ||
      (parsed.protocol === 'http:' && LOCAL_HOSTS.has(parsed.hostname));

    if (!isAllowedProtocol) {
      return '/api/v1';
    }
    return parsed.toString();
  } catch {
    return '/api/v1';
  }
}

export const API_RAW_URL = sanitizeApiUrl(process.env.REACT_APP_API_URL);

export function getApiBaseUrl(): string {
  let apiBase = API_RAW_URL.replace(/\/$/, '');
  if (!apiBase.endsWith('/api/v1')) {
    apiBase = `${apiBase}/api/v1`;
  }
  return apiBase;
}
