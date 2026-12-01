import { useEffect, useState } from 'react';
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

  const fetchProductos = () => {
    setLoading(true);
    getProductosRequest()
      .then(data => setProductos(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchProductos();
  }, []);

  const createProducto = async (producto: Partial<Producto>) => {
    if (!producto.nombre || typeof producto.nombre !== 'string' || producto.nombre.trim() === '') {
      throw new Error('Nombre de producto inválido');
    }

    const created = await createProductoRequest(producto);
    await fetchProductos();
    return created;
  };

  const updateProducto = async (id: number, producto: Partial<Producto>) => {
    if (!producto.nombre || typeof producto.nombre !== 'string' || producto.nombre.trim() === '') {
      throw new Error('Nombre de producto inválido');
    }

    const updated = await updateProductoRequest(id, producto);
    await fetchProductos();
    return updated;
  };

  const deleteProducto = async (id: number) => {
    await deleteProductoRequest(id);
    await fetchProductos();
  };

  return { productos, loading, error, createProducto, updateProducto, deleteProducto, fetchProductos };
}
