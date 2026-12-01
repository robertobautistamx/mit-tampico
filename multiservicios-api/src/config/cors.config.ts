import { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';

const LOCALHOST_ORIGIN_REGEX = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i;

export function buildCorsOptions(): CorsOptions {
  const rawFrontend = process.env.FRONTEND_URL || '';
  const rawPanel = process.env.PANEL_URL || '';
  const allowedOrigins = [...rawFrontend.split(','), ...rawPanel.split(',')]
    .map((url) => url.trim().replace(/\/$/, ''))
    .filter((url) => Boolean(url) && url !== '*');

  return {
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);

      const cleanOrigin = origin.replace(/\/$/, '');

      if (allowedOrigins.includes(cleanOrigin)) {
        return callback(null, true);
      }

      const isDevelopment =
        (process.env.NODE_ENV || 'development') !== 'production';
      if (isDevelopment && LOCALHOST_ORIGIN_REGEX.test(cleanOrigin)) {
        return callback(null, true);
      }

      return callback(null, false);
    },
    credentials: true,
  };
}
