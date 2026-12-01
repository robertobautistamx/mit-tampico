import { useState } from 'react';
import { LoginResponse, LoginState } from '../interfaces/login/login';
import { loginRequest } from '../services/loginService';

export function useLogin() {
  const [state, setState] = useState<LoginState>(() => {
    const stored = localStorage.getItem('user');
    return {
      loading: false,
      error: null,
      user: stored ? JSON.parse(stored) : null,
    };
  });

  const login = async (email: string, password: string) => {
    if (!email || !password || typeof email !== 'string' || typeof password !== 'string') {
      setState(s => ({ ...s, loading: false, error: 'Email y contraseña son requeridos' }));
      return null;
    }

    if (!email.includes('@') || email.trim() === '') {
      setState(s => ({ ...s, loading: false, error: 'Email inválido' }));
      return null;
    }

    setState(s => ({ ...s, loading: true, error: null }));

    try {
      const user: LoginResponse = await loginRequest(email, password);
      localStorage.setItem('user', JSON.stringify(user));
      setState({ loading: false, error: null, user });
      return user;
    } catch (err: any) {
      const message = err?.message || 'Error de conexión. Intente nuevamente.';
      setState(s => ({ ...s, loading: false, error: message }));
      return null;
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    setState({ loading: false, error: null, user: null });
  };

  return { ...state, login, logout };
}
