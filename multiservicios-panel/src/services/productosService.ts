import { Producto } from '../interfaces/products/product';
import { apiRequest } from './httpClient';

export async function getProductosRequest(): Promise<Producto[]> {
  return apiRequest<Producto[]>('/api/v1/productos', { method: 'GET' });
}

export async function createProductoRequest(producto: Partial<Producto>): Promise<Producto> {
  return apiRequest<Producto>(
    '/api/v1/productos',
    {
      method: 'POST',
      body: JSON.stringify({
        ...producto,
        nombre: producto.nombre?.trim(),
      }),
    },
    'products.saveError',
  );
}

export async function updateProductoRequest(id: number, producto: Partial<Producto>): Promise<Producto> {
  return apiRequest<Producto>(
    `/api/v1/productos/${id}`,
    {
      method: 'PUT',
      body: JSON.stringify({
        ...producto,
        nombre: producto.nombre?.trim(),
      }),
    },
    'products.saveError',
  );
}

export async function deleteProductoRequest(id: number): Promise<void> {
  await apiRequest<void>(
    `/api/v1/productos/${id}`,
    { method: 'DELETE' },
    'products.deleteError',
  );
}
