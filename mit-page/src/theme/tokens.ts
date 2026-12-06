export const MIT_COLORS = {
  navy: '#061E38',
  navyDeep: '#041427',
  navyElevated: '#0C2949',
  navySoft: 'rgba(6, 30, 56, 0.06)',
  cobalt: '#0057B8',
  cobaltDark: '#00428E',
  cobaltBright: '#3B93FF',
  cobaltSoft: 'rgba(0, 87, 184, 0.08)',
  crimson: '#C8102E',
  crimsonDark: '#9E0B23',
  crimsonBright: '#F04E63',
  crimsonSoft: 'rgba(200, 16, 46, 0.08)',
  mineral: '#F5F7FA',
  white: '#FFFFFF',
  ink: '#0B1A2B',
  slate: '#49586B',
  slateLight: '#6B7C90',
  border: '#D6DFE8',
  borderStrong: '#B7C6D6',
  borderDark: 'rgba(214, 223, 232, 0.14)',
  borderDarkStrong: 'rgba(214, 223, 232, 0.28)',
  textOnDark: '#F4F7FB',
  textOnDarkMuted: '#A8BBD0',
  success: '#15803D',
  whatsapp: '#15803D',
} as const;

export const MIT_FONTS = {
  display: "'Space Grotesk', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  body: "'IBM Plex Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
} as const;

export const MIT_MOTION = {
  ease: 'cubic-bezier(0.22, 1, 0.36, 1)',
  fast: '180ms',
  base: '260ms',
  slow: '480ms',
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
  phone1Display: '+52 833 147 4478',
  phone1Href: 'tel:+528331474478',
  phone1Wa: 'https://wa.me/528331474478',
  phone2Display: '+52 833 382 1860',
  phone2Href: 'tel:+528333821860',
  phone2Wa: 'https://wa.me/528333821860',
  facebookUrl: 'https://www.facebook.com/share/1DmuNRLLpr/',
} as const;
