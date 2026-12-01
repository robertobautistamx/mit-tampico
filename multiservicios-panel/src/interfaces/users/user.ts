export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  password?: string;
  rol: 'admin' | 'empleado';
  activo: boolean | number;
  created_at?: string;
}
