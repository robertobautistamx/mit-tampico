import { Usuario } from '../models/usuarios_entity';

export interface LoginBody {
  email?: string;
  password?: string;
}

export type SafeUsuario = Omit<Usuario, 'password'>;
