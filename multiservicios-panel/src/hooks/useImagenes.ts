import { useCallback, useEffect, useState } from 'react';
import { translate } from '../i18n/translate';
import { Imagen } from '../interfaces/images/image';
import {
  getImagenesRequest,
  createImagenRequest,
  deleteImagenRequest,
} from '../services/imagenesService';

export function useImagenes(productoId?: number | null, fetchAll = false) {
  const [imagenes, setImagenes] = useState<Imagen[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchImagenes = useCallback(async () => {
    if (!productoId && !fetchAll) return;
    setLoading(true);
    setError(null);
    try {
      const data = await getImagenesRequest();
      const filtered = fetchAll
        ? data
        : data.filter((img: Imagen) => img.producto_id === productoId);
      setImagenes(filtered);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : translate('apiErrors.OPERATION_FAILED');
      setError(message);
    } finally {
      setLoading(false);
    }
  }, [productoId, fetchAll]);

  useEffect(() => {
    void fetchImagenes();
  }, [fetchImagenes]);

  const createImagen = useCallback(
    async (imagen: Partial<Imagen>) => {
      const created = await createImagenRequest(imagen);
      await fetchImagenes();
      return created;
    },
    [fetchImagenes],
  );

  const deleteImagen = useCallback(
    async (id: number) => {
      await deleteImagenRequest(id);
      await fetchImagenes();
    },
    [fetchImagenes],
  );

  return { imagenes, loading, error, createImagen, deleteImagen, fetchImagenes };
}
