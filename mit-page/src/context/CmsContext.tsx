import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import i18n from '../i18n';
import type { ImageGalleryItem } from '../interfaces/image_gallery/imageGallery';
import {
  fetchLiveCmsContent,
  isLiveCmsEnabled,
  LiveContactOverrides,
} from '../services/cmsPublicService';

interface CmsContextValue {
  mediaItems: ImageGalleryItem[] | null;
  hiddenSections: Set<string>;
  contactOverrides: LiveContactOverrides;
  version: number;
  refreshCms: () => Promise<void>;
}

const CmsContext = createContext<CmsContextValue | null>(null);

export const CmsProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mediaItems, setMediaItems] = useState<ImageGalleryItem[] | null>(null);
  const [hiddenSections, setHiddenSections] = useState<Set<string>>(() => new Set());
  const [contactOverrides, setContactOverrides] = useState<LiveContactOverrides>({});
  const [version, setVersion] = useState(0);

  const loadCms = useCallback(async (signal?: AbortSignal) => {
    if (!isLiveCmsEnabled) return;
    const payload = await fetchLiveCmsContent(signal);
    if (!payload) return;

    let hasTranslationUpdates = false;
    if (Object.keys(payload.esOverrides).length > 0) {
      i18n.addResourceBundle('es', 'translation', payload.esOverrides, true, true);
      hasTranslationUpdates = true;
    }
    if (Object.keys(payload.enOverrides).length > 0) {
      i18n.addResourceBundle('en', 'translation', payload.enOverrides, true, true);
      hasTranslationUpdates = true;
    }
    if (hasTranslationUpdates) {
      i18n.emit('languageChanged', i18n.language);
    }

    setMediaItems(payload.mediaItems);
    setHiddenSections(new Set(payload.hiddenSections));
    setContactOverrides(payload.contactOverrides);
    setVersion((v) => v + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadCms(controller.signal);
    return () => controller.abort();
  }, [loadCms]);

  const refreshCms = useCallback(async () => {
    await loadCms();
  }, [loadCms]);

  const value = useMemo(
    () => ({
      mediaItems,
      hiddenSections,
      contactOverrides,
      version,
      refreshCms,
    }),
    [mediaItems, hiddenSections, contactOverrides, version, refreshCms],
  );

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
};

export function useCmsContent(): CmsContextValue {
  const ctx = useContext(CmsContext);
  if (!ctx) {
    return {
      mediaItems: null,
      hiddenSections: new Set<string>(),
      contactOverrides: {},
      version: 0,
      refreshCms: async () => undefined,
    };
  }
  return ctx;
}
