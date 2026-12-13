import FolderFilledIcon from '@mui/icons-material/FolderOpen';
import BoxIcon from '@mui/icons-material/Inventory2Outlined';
import PhotoIcon from '@mui/icons-material/PhotoOutlined';
import PeopleIcon from '@mui/icons-material/PeopleOutlined';
import TuneIcon from '@mui/icons-material/TuneOutlined';
import { Acceso, Agrupador } from '../interfaces/navigation/rutas';

export type { Acceso, Agrupador };

export const RUTAS_CONFIG: Agrupador[] = [
  {
    opcion: 'Catálogo',
    tag: 'catalogo',
    categorias: [
      {
        opcion: 'Categorías',
        tag: 'categorias',
        ruta: '/catalogo/categorias',
        icono: FolderFilledIcon,
      },
      {
        opcion: 'Productos',
        tag: 'productos',
        ruta: '/catalogo/productos',
        icono: BoxIcon,
      },
      {
        opcion: 'Imágenes',
        tag: 'imagenes',
        ruta: '/catalogo/imagenes',
        icono: PhotoIcon,
      },
    ],
  },
  {
    opcion: 'Usuarios',
    tag: 'usuarios',
    categorias: [
      {
        opcion: 'Lista de usuarios',
        tag: 'lista_usuarios',
        ruta: '/usuarios',
        icono: PeopleIcon,
      },
    ],
  },
  {
    opcion: 'Configuración',
    tag: 'configuracion',
    categorias: [
      {
        opcion: 'Ajustes generales',
        tag: 'ajustes',
        ruta: '/configuracion',
        icono: TuneIcon,
      },
    ],
  },
];
