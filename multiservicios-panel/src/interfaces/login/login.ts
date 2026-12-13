export type UserRole = 'admin' | 'empleado' | 'superadmin' | 'cliente';

export interface LoginResponse {
  id: string | number;
  nombre: string;
  email: string;
  rol: UserRole;
  activo: boolean;
  created_at: string;
}

export interface LoginState {
  loading: boolean;
  error: string | null;
  user: LoginResponse | null;
}
