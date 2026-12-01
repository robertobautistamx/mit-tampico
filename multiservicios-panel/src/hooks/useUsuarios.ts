import { useState, useEffect, useCallback } from 'react';
import { Usuario } from '../interfaces/users/user';
import {
  getUsuariosRequest,
  createUsuarioRequest,
  updateUsuarioRequest,
  deleteUsuarioRequest,
} from '../services/usuariosService';

export const useUsuarios = () => {
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchUsuarios = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getUsuariosRequest();
      setUsuarios(data);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsuarios();
  }, [fetchUsuarios]);

  const createUsuario = async (usuario: Partial<Usuario>) => {
    await createUsuarioRequest(usuario);
    await fetchUsuarios();
  };

  const updateUsuario = async (id: number, usuario: Partial<Usuario>) => {
    await updateUsuarioRequest(id, usuario);
    await fetchUsuarios();
  };

  const deleteUsuario = async (id: number) => {
    await deleteUsuarioRequest(id);
    await fetchUsuarios();
  };

  return { usuarios, loading, error, createUsuario, updateUsuario, deleteUsuario, fetchUsuarios };
};
