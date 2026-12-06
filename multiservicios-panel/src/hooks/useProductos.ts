import { useCallback, useEffect, useState } from 'react';
import { translate } from '../i18n/translate';
import { Producto } from '../interfaces/products/product';
import {
  getProductosRequest,
  createProductoRequest,
  updateProductoRequest,
  deleteProductoRequest,
} from '../services/productosService';

export function useProductos() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProductos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getProductosRequest();
      setProductos(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : translate('apiErrors.OPERATION_FAILED');
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchProductos().catch(() => undefined);
  }, [fetchProductos]);

  const createProducto = useCallback(
    async (producto: Partial<Producto>) => {
      const trimmed = typeof producto.nombre === 'string' ? producto.nombre.trim() : '';
      if (!trimmed) {
        throw new Error(translate('products.requiredFields'));
      }
      const created = await createProductoRequest(producto);
      await fetchProductos();
      return created;
    },
    [fetchProductos],
  );

  const updateProducto = useCallback(
    async (id: number, producto: Partial<Producto>) => {
      const trimmed = typeof producto.nombre === 'string' ? producto.nombre.trim() : '';
      if (!trimmed) {
        throw new Error(translate('products.requiredFields'));
      }
      const updated = await updateProductoRequest(id, producto);
      await fetchProductos();
      return updated;
    },
    [fetchProductos],
  );

  const deleteProducto = useCallback(
    async (id: number) => {
      await deleteProductoRequest(id);
      await fetchProductos();
    },
    [fetchProductos],
  );

  return {
    productos,
    loading,
    error,
    createProducto,
    updateProducto,
    deleteProducto,
    fetchProductos,
  };
}
