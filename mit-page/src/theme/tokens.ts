export const MIT_COLORS = {
  navy: '#061E38',
  navyDeep: '#041427',
  navyElevated: '#0C2949',
  navySoft: 'rgba(6, 30, 56, 0.06)',
  cobalt: '#0057B8',
  cobaltDeep: '#004494',
  cobaltDark: '#003B7E',
  cobaltBright: '#3B93FF',
  cobaltSoft: 'rgba(0, 87, 184, 0.08)',
  iceTint: '#EFF5FC',
  crimson: '#C8102E',
  crimsonDark: '#9E0B23',
  crimsonBright: '#F04E63',
  crimsonSoft: 'rgba(200, 16, 46, 0.08)',
  mineral: '#F3F6FA',
  surfaceTint: '#EBF1F8',
  white: '#FFFFFF',
  ink: '#0B1A2B',
  slate: '#47576B',
  slateLight: '#687A90',
  border: '#DFE7F0',
  borderStrong: '#C5D3E2',
  borderDark: 'rgba(214, 223, 232, 0.14)',
  borderDarkStrong: 'rgba(214, 223, 232, 0.24)',
  textOnDark: '#F5F8FC',
  textOnDarkMuted: '#B8CBE0',
  success: '#15803D',
  whatsapp: '#15803D',
} as const;

export const MIT_RADII = {
  xs: '6px',
  sm: '10px',
  md: '14px',
  lg: '18px',
  pill: '999px',
} as const;

export const MIT_SHADOWS = {
  surface: '0 2px 6px rgba(6, 30, 56, 0.04), 0 18px 42px -16px rgba(6, 30, 56, 0.11)',
  elevated: '0 6px 18px -6px rgba(6, 30, 56, 0.08), 0 28px 64px -20px rgba(6, 30, 56, 0.18)',
  darkStage: '0 10px 28px -8px rgba(2, 10, 22, 0.42), 0 36px 80px -22px rgba(2, 10, 22, 0.7)',
  floatingNav: '0 10px 34px -10px rgba(2, 10, 22, 0.48), 0 2px 8px rgba(2, 10, 22, 0.24)',
  buttonHover: '0 10px 26px -8px rgba(6, 30, 56, 0.34)',
} as const;

export const MIT_FONTS = {
  display: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  body: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
} as const;

export const MIT_MOTION = {
  ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
  fast: '180ms',
  base: '300ms',
  slow: '560ms',
} as const;

export type DivisionKey = 'refrigeracion' | 'electricidad' | 'sistemas';

export interface DivisionTheme {
  key: DivisionKey;
  accent: string;
  accentDark: string;
  accentOnDark: string;
  softBg: string;
  borderTint: string;
}

export const DIVISION_THEMES: Record<DivisionKey, DivisionTheme> = {
  refrigeracion: {
    key: 'refrigeracion',
    accent: MIT_COLORS.cobalt,
    accentDark: MIT_COLORS.cobaltDark,
    accentOnDark: MIT_COLORS.cobaltBright,
    softBg: MIT_COLORS.cobaltSoft,
    borderTint: 'rgba(0, 87, 184, 0.28)',
  },
  electricidad: {
    key: 'electricidad',
    accent: MIT_COLORS.crimson,
    accentDark: MIT_COLORS.crimsonDark,
    accentOnDark: MIT_COLORS.crimsonBright,
    softBg: MIT_COLORS.crimsonSoft,
    borderTint: 'rgba(200, 16, 46, 0.28)',
  },
  sistemas: {
    key: 'sistemas',
    accent: MIT_COLORS.navy,
    accentDark: MIT_COLORS.navyDeep,
    accentOnDark: '#7EB8F7',
    softBg: MIT_COLORS.navySoft,
    borderTint: 'rgba(6, 30, 56, 0.28)',
  },
};

export const CONTACT_INFO = {
  email: 'serv.integralestampico@outlook.com',
  phone1Display: '+52 833 439 6230',
  phone1Href: 'tel:+528334396230',
  phone1Wa: 'https://wa.me/528334396230',
  phone2Display: '+52 833 382 1860',
  phone2Href: 'tel:+528333821860',
  phone2Wa: 'https://wa.me/528333821860',
  facebookUrl: 'https://www.facebook.com/share/1DmuNRLLpr/',
} as const;
