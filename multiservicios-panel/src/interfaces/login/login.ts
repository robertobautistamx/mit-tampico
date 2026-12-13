import { UserRole } from '../cms/cms';

export interface LoginResponse {
  id: string | number;
  nombre: string;
  email: string;
  rol: UserRole;
  proyecto_id?: string | null;
  activo: boolean;
  created_at: string;
}

export interface LoginState {
  loading: boolean;
  error: string | null;
  user: LoginResponse | null;
}
