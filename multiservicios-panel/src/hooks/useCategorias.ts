import { useEffect, useState } from 'react';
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

  const fetchCategorias = () => {
    setLoading(true);
    getCategoriasRequest()
      .then(data => setCategorias(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    fetchCategorias();
  }, []);

  const createCategoria = async (categoria: Partial<Categoria>) => {
    if (!categoria.nombre || typeof categoria.nombre !== 'string' || categoria.nombre.trim() === '') {
      throw new Error('Nombre de categoría inválido');
    }

    const created = await createCategoriaRequest(categoria.nombre.trim());
    await fetchCategorias();
    return created;
  };

  const updateCategoria = async (id: number, categoria: Partial<Categoria>) => {
    if (!categoria.nombre || typeof categoria.nombre !== 'string' || categoria.nombre.trim() === '') {
      throw new Error('Nombre de categoría inválido');
    }

    const updated = await updateCategoriaRequest(id, categoria.nombre.trim());
    await fetchCategorias();
    return updated;
  };

  const deleteCategoria = async (id: number) => {
    await deleteCategoriaRequest(id);
    await fetchCategorias();
  };

  return { categorias, loading, error, createCategoria, updateCategoria, deleteCategoria, fetchCategorias };
}
