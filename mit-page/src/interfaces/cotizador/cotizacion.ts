export interface CotizacionItem {
  clave: string;
  concepto: string;
  unidad: string;
  cantidad: number;
  precioUnitario: number;
}

export interface CotizacionData {
  cliente: string;
  obra: string;
  ubicacion: string;
  descripcionTrabajos: string;
  consecutivo: string;
  fecha: string;
  items: CotizacionItem[];
}
