import { API_RAW_URL } from '../config/api';

export const getImageUrl = (url: string) => {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://')) return url;

  const apiBase = API_RAW_URL;
  try {
    const origin = new URL(apiBase).origin;
    const cleanUrl = url.startsWith('/') ? url : `/${url}`;
    return `${origin}${cleanUrl}`;
  } catch (e) {
    return url;
  }
};
