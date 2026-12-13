import { useCallback, useMemo } from 'react';
import { useAppTranslation } from '../i18n/translate';
import type { ImageGalleryItem } from '../interfaces/image_gallery/imageGallery';
import { STATIC_IMAGES } from '../constants/staticImages';

export const useImageGallery = () => {
  const { t } = useAppTranslation();

  const images = useMemo<ImageGalleryItem[]>(
    () =>
      STATIC_IMAGES.map((img) => ({
        ...img,
        titulo: t(`projects.items.${img.id}.title`, { defaultValue: img.titulo }),
        descripcion: t(`projects.items.${img.id}.desc`, {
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
      })),
    [t],
  );

  const refetch = useCallback(() => undefined, []);

  return { images, loading: false, error: null as string | null, refetch };
};
