import { useState, useEffect, useCallback } from 'react';
import { translate } from '../i18n/translate';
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
    setLoading(true);
    setError(null);
    try {
      const data = await getUsuariosRequest();
      setUsuarios(data);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : translate('apiErrors.OPERATION_FAILED');
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchUsuarios().catch(() => undefined);
  }, [fetchUsuarios]);

  const createUsuario = useCallback(
    async (usuario: Partial<Usuario>) => {
      await createUsuarioRequest(usuario);
      await fetchUsuarios();
    },
    [fetchUsuarios],
  );

  const updateUsuario = useCallback(
    async (id: number, usuario: Partial<Usuario>) => {
      await updateUsuarioRequest(id, usuario);
      await fetchUsuarios();
    },
    [fetchUsuarios],
  );

  const deleteUsuario = useCallback(
    async (id: number) => {
      await deleteUsuarioRequest(id);
      await fetchUsuarios();
    },
    [fetchUsuarios],
  );

  return {
    usuarios,
    loading,
    error,
    createUsuario,
    updateUsuario,
    deleteUsuario,
    fetchUsuarios,
  };
};
