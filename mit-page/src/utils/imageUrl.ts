import { API_RAW_URL } from '../config/api';

interface ImageUrlOptions {
  width?: number;
}

const CLOUDINARY_HOST = 'res.cloudinary.com';
const CLOUDINARY_UPLOAD_SEGMENT = '/image/upload/';
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1']);

function isSafeHttpUrl(parsed: URL): boolean {
  if (parsed.protocol === 'https:') {
    return true;
  }
  return parsed.protocol === 'http:' && LOCAL_HOSTS.has(parsed.hostname);
}

export const getImageUrl = (url: string, options?: ImageUrlOptions): string => {
  const trimmed = (url || '').trim();
  if (!trimmed) return '';

  if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed)) {
    try {
      const parsed = new URL(trimmed);
      if (!isSafeHttpUrl(parsed)) {
        return '';
      }

      if (
        parsed.hostname === CLOUDINARY_HOST &&
        parsed.pathname.includes(CLOUDINARY_UPLOAD_SEGMENT) &&
        !parsed.pathname.includes('/image/upload/f_auto')
      ) {
        const transforms = ['f_auto', 'q_auto'];
        if (options?.width && Number.isFinite(options.width) && options.width > 0) {
          const safeWidth = Math.min(Math.round(options.width), 2400);
          transforms.push(`w_${safeWidth}`, 'c_limit');
        }
        parsed.pathname = parsed.pathname.replace(
          CLOUDINARY_UPLOAD_SEGMENT,
          `${CLOUDINARY_UPLOAD_SEGMENT}${transforms.join(',')}/`,
        );
      }

      return parsed.toString();
    } catch {
      return '';
    }
  }

  if (trimmed.startsWith('//')) {
    return '';
  }

  try {
    const base =
      API_RAW_URL.startsWith('http://') || API_RAW_URL.startsWith('https://')
        ? new URL(API_RAW_URL).origin
        : window.location.origin;
    const cleanPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
    const resolved = new URL(cleanPath, base);
    return isSafeHttpUrl(resolved) ? resolved.toString() : '';
  } catch {
    return '';
  }
};
