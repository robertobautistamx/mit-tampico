export const API_RAW_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api/v1';

export function getApiBaseUrl(): string {
  let apiBase = API_RAW_URL.replace(/\/$/, '');
  if (!apiBase.endsWith('/api/v1') && !apiBase.endsWith('/api/v1/')) {
    apiBase = `${apiBase}/api/v1`;
  }
  return apiBase;
}
