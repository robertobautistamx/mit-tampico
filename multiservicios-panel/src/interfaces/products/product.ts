export interface Producto {
  id: number;
  nombre: string;
  descripcion?: string;
  precio: number;
  stock: number;
  activo?: boolean | number;
  categoria_id?: number | null;
  created_at?: string;
}
