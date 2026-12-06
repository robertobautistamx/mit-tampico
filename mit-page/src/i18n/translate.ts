import { useTranslation as useI18nTranslation } from 'react-i18next';
import i18n, { AppI18nInstance } from './index';

export type TranslateFn = (key: string, options?: Record<string, unknown>) => string;

export const translate: TranslateFn = (key, options) => i18n.t(key, options);

export function useAppTranslation(): { t: TranslateFn; i18n: AppI18nInstance } {
  const raw = useI18nTranslation() as unknown as {
    t: TranslateFn;
    i18n: AppI18nInstance;
  };
  return { t: raw.t, i18n: raw.i18n };
}
