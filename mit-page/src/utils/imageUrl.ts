import { API_RAW_URL } from '../config/api';

interface ImageUrlOptions {
  width?: number;
}

const CLOUDINARY_UPLOAD_SEGMENT = '/image/upload/';

export const getImageUrl = (url: string, options?: ImageUrlOptions): string => {
  if (!url) return '';

  if (url.startsWith('http://') || url.startsWith('https://')) {
    if (
      url.includes('res.cloudinary.com') &&
      url.includes(CLOUDINARY_UPLOAD_SEGMENT) &&
      !url.includes('/image/upload/f_auto')
    ) {
      const transforms = ['f_auto', 'q_auto'];
      if (options?.width) {
        transforms.push(`w_${options.width}`, 'c_limit');
      }
      return url.replace(
        CLOUDINARY_UPLOAD_SEGMENT,
        `${CLOUDINARY_UPLOAD_SEGMENT}${transforms.join(',')}/`,
      );
    }
    return url;
  }

  const apiBase = API_RAW_URL;
  try {
    const origin = new URL(apiBase).origin;
    const cleanUrl = url.startsWith('/') ? url : `/${url}`;
    return `${origin}${cleanUrl}`;
  } catch {
    return url;
  }
};
