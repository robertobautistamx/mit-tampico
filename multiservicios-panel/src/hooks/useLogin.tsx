import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../config/supabase';
import { translate } from '../i18n/translate';
import { ProfileRecord } from '../interfaces/cms/cms';
import { LoginResponse, LoginState } from '../interfaces/login/login';
import { loginRequest } from '../services/loginService';

interface AuthContextValue extends LoginState {
  login: (email: string, password: string) => Promise<LoginResponse | null>;
  logout: () => void;
  isSuperAdmin: boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function readStoredUser(): LoginResponse | null {
  if (isSupabaseConfigured) return null;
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

async function loadSupabaseProfile(userId: string, fallbackEmail: string): Promise<LoginResponse> {
  if (!supabase) {
    throw new Error(translate('login.connectionError'));
  }

  const { data, error } = await supabase
    .from('perfiles')
    .select('*')
    .eq('id', userId)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  const profile = data as ProfileRecord | null;
  if (profile && !profile.activo) {
    await supabase.auth.signOut();
    throw new Error(translate('login.accountDisabled'));
  }

  return {
    id: userId,
    nombre: profile?.nombre || fallbackEmail.split('@')[0],
    email: profile?.email || fallbackEmail,
    rol: profile?.rol || 'cliente',
    proyecto_id: profile?.proyecto_id ?? null,
    activo: profile?.activo ?? true,
    created_at: profile?.created_at || new Date().toISOString(),
  };
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<LoginState>(() => ({
    loading: isSupabaseConfigured,
    error: null,
    user: readStoredUser(),
  }));

  const logout = useCallback(() => {
    if (isSupabaseConfigured && supabase) {
      void supabase.auth.signOut();
    }
    try {
      localStorage.removeItem('user');
      localStorage.removeItem('mit_active_project_id');
    } catch {
      return;
    }
    setState({ loading: false, error: null, user: null });
  }, []);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;

    let mounted = true;

    const hydrateSession = async () => {
      try {
        const { data } = await supabase!.auth.getSession();
        const sessionUser = data.session?.user;
        if (sessionUser && sessionUser.email) {
          const profile = await loadSupabaseProfile(sessionUser.id, sessionUser.email);
          if (mounted) {
            setState({ loading: false, error: null, user: profile });
          }
        } else if (mounted) {
          setState({ loading: false, error: null, user: null });
        }
      } catch {
        if (mounted) {
          setState({ loading: false, error: null, user: null });
        }
      }
    };

    void hydrateSession();

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (event === 'SIGNED_OUT' || !session?.user) {
        if (mounted) {
          setState({ loading: false, error: null, user: null });
        }
      }
    });

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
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
      if (isSupabaseConfigured && supabase) {
        const { data, error } = await supabase.auth.signInWithPassword({
          email: trimmedEmail,
          password,
        });

        if (error || !data.user) {
          throw new Error(translate('login.invalidCredentials'));
        }

        const profile = await loadSupabaseProfile(data.user.id, data.user.email || trimmedEmail);
        setState({ loading: false, error: null, user: profile });
        return profile;
      }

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
