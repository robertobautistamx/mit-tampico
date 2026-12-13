import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import es from './locales/es';
import en from './locales/en';

export type SupportedLanguage = 'es' | 'en';

export const LANGUAGE_STORAGE_KEY = 'mit_language';

export interface AppI18nInstance {
  language: string;
  changeLanguage: (lng: string) => Promise<unknown>;
  exists: (key: string) => boolean;
  t: (key: string, options?: Record<string, unknown>) => string;
  on: (event: string, listener: (lng: string) => void) => void;
  addResourceBundle: (
    lng: string,
    ns: string,
    resources: Record<string, unknown>,
    deep?: boolean,
    overwrite?: boolean,
  ) => AppI18nInstance;
  emit: (event: string, ...args: unknown[]) => void;
  use: (plugin: unknown) => AppI18nInstance;
  init: (options: Record<string, unknown>) => Promise<unknown>;
}

const typedI18n = i18n as unknown as AppI18nInstance;

function resolveInitialLanguage(): SupportedLanguage {
  try {
    const stored = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (stored === 'en' || stored === 'es') {
      return stored;
    }
  } catch {
    // Ignore storage errors
  }
  return 'es';
}

const initialLanguage = resolveInitialLanguage();

void typedI18n.use(initReactI18next).init({
  resources: {
    es: { translation: es },
    en: { translation: en },
  },
  lng: initialLanguage,
  fallbackLng: 'es',
  interpolation: {
    escapeValue: false,
  },
});

if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLanguage;
}

typedI18n.on('languageChanged', (lng: string) => {
  const normalized: SupportedLanguage = lng.startsWith('en') ? 'en' : 'es';
  if (typeof document !== 'undefined') {
    document.documentElement.lang = normalized;
    document.title = typedI18n.t('common.siteTitle');
  }
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, normalized);
  } catch {
    // Ignore storage errors
  }
});

export default typedI18n;
