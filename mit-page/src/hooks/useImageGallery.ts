import { useCallback, useMemo } from 'react';
import { useAppTranslation } from '../i18n/translate';
import { useCmsContent } from '../context/CmsContext';
import type { ImageGalleryItem } from '../interfaces/image_gallery/imageGallery';
import { STATIC_IMAGES } from '../constants/staticImages';

export const useImageGallery = () => {
  const { t } = useAppTranslation();
  const { mediaItems, refreshCms } = useCmsContent();

  const sourceImages = mediaItems && mediaItems.length > 0 ? mediaItems : STATIC_IMAGES;

  const images = useMemo<ImageGalleryItem[]>(
    () =>
      sourceImages.map((img) => {
        const isLiveRecord = img.id >= 1000;
        return {
          ...img,
          titulo: isLiveRecord
            ? img.titulo
            : t(`projects.items.${img.id}.title`, { defaultValue: img.titulo }),
          descripcion: isLiveRecord
            ? img.descripcion ?? ''
            : t(`projects.items.${img.id}.desc`, {
                defaultValue: img.descripcion ?? '',
              }),
          categoria: img.categoria
            ? {
                ...img.categoria,
                nombre: t(`projects.cat${img.categoria.id}`, {
                  defaultValue: img.categoria.nombre,
                }),
              }
            : undefined,
        };
      }),
    [sourceImages, t],
  );

  const refetch = useCallback(() => {
    void refreshCms();
  }, [refreshCms]);

  return { images, loading: false, error: null as string | null, refetch };
};
