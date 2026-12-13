import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { translate } from '../i18n/translate';
import { LoginResponse, LoginState } from '../interfaces/login/login';
import { loginRequest } from '../services/loginService';

interface AuthContextValue extends LoginState {
  login: (email: string, password: string) => Promise<LoginResponse | null>;
  logout: () => void;
  isSuperAdmin: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readStoredUser(): LoginResponse | null {
  try {
    const raw = localStorage.getItem('user');
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === 'object' && 'email' in parsed) {
      return parsed as LoginResponse;
    }
  } catch {
    localStorage.removeItem('user');
  }
  return null;
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<LoginState>(() => ({
    loading: false,
    error: null,
    user: readStoredUser(),
  }));

  const logout = useCallback(() => {
    try {
      localStorage.removeItem('user');
    } catch {
      return;
    }
    setState({ loading: false, error: null, user: null });
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => {
      logout();
    };
    window.addEventListener('mit:unauthorized', handleUnauthorized);
    return () => {
      window.removeEventListener('mit:unauthorized', handleUnauthorized);
    };
  }, [logout]);

  const login = useCallback(async (email: string, password: string): Promise<LoginResponse | null> => {
    const trimmedEmail = email.trim();
    if (!trimmedEmail || !password) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: translate('login.requiredFields'),
      }));
      return null;
    }

    if (!trimmedEmail.includes('@')) {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: translate('login.invalidEmail'),
      }));
      return null;
    }

    setState((prev) => ({ ...prev, loading: true, error: null }));

    try {
      const user = await loginRequest(trimmedEmail, password);
      try {
        localStorage.setItem('user', JSON.stringify(user));
      } catch {
        return user;
      }
      setState({ loading: false, error: null, user });
      return user;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : translate('login.connectionError');
      setState((prev) => ({ ...prev, loading: false, error: message }));
      return null;
    }
  }, []);

  const isSuperAdmin = state.user?.rol === 'superadmin' || state.user?.rol === 'admin';

  const value = useMemo(
    () => ({ ...state, login, logout, isSuperAdmin }),
    [state, login, logout, isSuperAdmin],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export function useLogin(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useLogin must be used within AuthProvider');
  }
  return ctx;
}
