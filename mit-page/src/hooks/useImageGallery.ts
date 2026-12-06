import { useCallback, useMemo, useState } from 'react';
import { useAppTranslation } from '../i18n/translate';
import type { ImageGalleryItem } from '../interfaces/image_gallery/imageGallery';
import { STATIC_IMAGES } from '../constants/staticImages';

export const useImageGallery = () => {
  const { t, i18n } = useAppTranslation();
  const [rawImages, setRawImages] = useState<ImageGalleryItem[]>(STATIC_IMAGES);

  const images = useMemo<ImageGalleryItem[]>(
    () =>
      rawImages.map((img) => ({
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
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [rawImages, t, i18n.language],
  );

  const refetch = useCallback(() => {
    setRawImages(STATIC_IMAGES);
  }, []);

  return { images, loading: false, error: null as string | null, refetch };
};
