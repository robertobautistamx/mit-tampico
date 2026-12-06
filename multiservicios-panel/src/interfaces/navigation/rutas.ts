import { SvgIconComponent } from '@mui/icons-material';

export interface Acceso {
  opcion: string;
  tag: string;
  ruta?: string;
  icono?: SvgIconComponent;
  color?: string;
  children?: Acceso[];
}

export interface Agrupador {
  opcion: string;
  tag: string;
  icono?: SvgIconComponent;
  color?: string;
  categorias: Acceso[];
}
