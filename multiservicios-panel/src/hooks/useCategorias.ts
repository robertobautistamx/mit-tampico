import { useCallback, useEffect, useState } from 'react';
import { translate } from '../i18n/translate';
import { Categoria } from '../interfaces/category/category';
import {
  getCategoriasRequest,
  createCategoriaRequest,
  updateCategoriaRequest,
  deleteCategoriaRequest,
} from '../services/categoriasService';

export function useCategorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchCategorias = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getCategoriasRequest();
      setCategorias(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : translate('apiErrors.OPERATION_FAILED');
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchCategorias().catch(() => undefined);
  }, [fetchCategorias]);

  const createCategoria = useCallback(
    async (categoria: Partial<Categoria>) => {
      const trimmed = typeof categoria.nombre === 'string' ? categoria.nombre.trim() : '';
      if (!trimmed) {
        throw new Error(translate('categories.invalidName'));
      }
      const created = await createCategoriaRequest(trimmed);
      await fetchCategorias();
      return created;
    },
    [fetchCategorias],
  );

  const updateCategoria = useCallback(
    async (id: number, categoria: Partial<Categoria>) => {
      const trimmed = typeof categoria.nombre === 'string' ? categoria.nombre.trim() : '';
      if (!trimmed) {
        throw new Error(translate('categories.invalidName'));
      }
      const updated = await updateCategoriaRequest(id, trimmed);
      await fetchCategorias();
      return updated;
    },
    [fetchCategorias],
  );

  const deleteCategoria = useCallback(
    async (id: number) => {
      await deleteCategoriaRequest(id);
      await fetchCategorias();
    },
    [fetchCategorias],
  );

  return {
    categorias,
    loading,
    error,
    createCategoria,
    updateCategoria,
    deleteCategoria,
    fetchCategorias,
  };
}
