import { useEffect, useState } from 'react';
import { Imagen } from '../interfaces/images/image';
import {
  getImagenesRequest,
  createImagenRequest,
  deleteImagenRequest,
} from '../services/imagenesService';

export function useImagenes(productoId?: number | null, fetchAll: boolean = false) {
  const [imagenes, setImagenes] = useState<Imagen[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchImagenes = async () => {
    if (!productoId && !fetchAll) return;
    setLoading(true);
    try {
      const data = await getImagenesRequest();

      // Filtramos las imágenes del producto específico en el frontend
      const filtered = data.filter((img: Imagen) => img.producto_id === productoId);
      setImagenes(filtered);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchImagenes();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productoId]);

  const createImagen = async (imagen: Partial<Imagen>) => {
    const created = await createImagenRequest(imagen);
    fetchImagenes();
    return created;
  };

  const deleteImagen = async (id: number) => {
    await deleteImagenRequest(id);
    fetchImagenes();
  };

  return { imagenes, loading, error, createImagen, deleteImagen, fetchImagenes };
}
