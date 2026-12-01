import { API_BASE } from '../config/api';
import { Producto } from '../interfaces/products/product';

export async function getProductosRequest(): Promise<Producto[]> {
  const res = await fetch(`${API_BASE}/api/v1/productos`, { credentials: 'include' });
  if (!res.ok) throw new Error('Error al obtener productos');
  return res.json();
}

export async function createProductoRequest(producto: Partial<Producto>): Promise<Producto> {
  const res = await fetch(`${API_BASE}/api/v1/productos`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({
      ...producto,
      nombre: producto.nombre?.trim(),
    }),
  });
  if (!res.ok) throw new Error('Error al crear producto');
  return res.json();
}

export async function updateProductoRequest(id: number, producto: Partial<Producto>): Promise<Producto> {
  const res = await fetch(`${API_BASE}/api/v1/productos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({
      ...producto,
      nombre: producto.nombre?.trim(),
    }),
  });
  if (!res.ok) throw new Error('Error al actualizar producto');
  return res.json();
}

export async function deleteProductoRequest(id: number): Promise<void> {
  const res = await fetch(`${API_BASE}/api/v1/productos/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  if (!res.ok) throw new Error('Error al eliminar producto');
}
