import FolderFilledIcon from '@mui/icons-material/FolderOpen';
import BoxIcon from '@mui/icons-material/Inventory2Outlined';
import PhotoIcon from '@mui/icons-material/PhotoOutlined';
import PeopleIcon from '@mui/icons-material/PeopleOutlined';
import TuneIcon from '@mui/icons-material/TuneOutlined';
import LanguageRoundedIcon from '@mui/icons-material/LanguageRounded';
import EditNoteRoundedIcon from '@mui/icons-material/EditNoteRounded';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import EventAvailableRoundedIcon from '@mui/icons-material/EventAvailableRounded';
import { Acceso, Agrupador } from '../interfaces/navigation/rutas';
import { ProjectRecord } from '../interfaces/cms/cms';

export type { Acceso, Agrupador };

export const RUTAS_CONFIG: Agrupador[] = [
  {
    opcion: 'Mi Sitio',
    tag: 'mi_sitio',
    categorias: [
      {
        opcion: 'Secciones y textos',
        tag: 'contenido',
        ruta: '/contenido',
        icono: EditNoteRoundedIcon,
      },
      {
        opcion: 'Imágenes',
        tag: 'medios',
        ruta: '/medios',
        icono: PhotoIcon,
      },
      {
        opcion: 'Mensajes',
        tag: 'respuestas',
        ruta: '/respuestas',
        icono: MailOutlineRoundedIcon,
      },
    ],
  },
  {
    opcion: 'Clientes',
    tag: 'clientes',
    categorias: [
      {
        opcion: 'Sitios y proyectos',
        tag: 'sitios',
        ruta: '/sitios',
        icono: LanguageRoundedIcon,
      },
      {
        opcion: 'Lista de usuarios',
        tag: 'lista_usuarios',
        ruta: '/usuarios',
        icono: PeopleIcon,
      },
    ],
  },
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

export function getNavigationGroups(options: {
  isSuperAdmin: boolean;
  activeProject: ProjectRecord | null;
  supabaseMode: boolean;
}): Agrupador[] {
  const { isSuperAdmin, activeProject, supabaseMode } = options;
  const groups: Agrupador[] = [];

  if (supabaseMode) {
    if (activeProject) {
      const isInvitation = activeProject.tipo === 'invitacion';
      const siteItems: Acceso[] = [
        {
          opcion: 'Secciones y textos',
          tag: 'contenido',
          ruta: '/contenido',
          icono: EditNoteRoundedIcon,
        },
        {
          opcion: 'Imágenes',
          tag: 'medios',
          ruta: '/medios',
          icono: PhotoIcon,
        },
        {
          opcion: isInvitation ? 'Confirmaciones RSVP' : 'Mensajes',
          tag: isInvitation ? 'rsvp' : 'respuestas',
          ruta: '/respuestas',
          icono: isInvitation ? EventAvailableRoundedIcon : MailOutlineRoundedIcon,
        },
      ];

      groups.push({
        opcion: isInvitation ? 'Mi Invitación' : 'Mi Sitio',
        tag: isInvitation ? 'mi_invitacion' : 'mi_sitio',
        categorias: siteItems,
      });
    }

    if (isSuperAdmin) {
      groups.push({
        opcion: 'Clientes',
        tag: 'clientes',
        categorias: [
          {
            opcion: 'Sitios y proyectos',
            tag: 'sitios',
            ruta: '/sitios',
            icono: LanguageRoundedIcon,
          },
          {
            opcion: 'Lista de usuarios',
            tag: 'lista_usuarios',
            ruta: '/usuarios',
            icono: PeopleIcon,
          },
        ],
      });
    }

    if (activeProject?.modulos?.catalogo) {
      groups.push({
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
        ],
      });
    }
  } else {
    groups.push({
      opcion: 'Mi Sitio',
      tag: 'mi_sitio',
      categorias: [
        {
          opcion: 'Secciones y textos',
          tag: 'contenido',
          ruta: '/contenido',
          icono: EditNoteRoundedIcon,
        },
        {
          opcion: 'Imágenes',
          tag: 'medios',
          ruta: '/medios',
          icono: PhotoIcon,
        },
        {
          opcion: 'Mensajes',
          tag: 'respuestas',
          ruta: '/respuestas',
          icono: MailOutlineRoundedIcon,
        },
      ],
    });

    if (isSuperAdmin) {
      groups.push({
        opcion: 'Clientes',
        tag: 'clientes',
        categorias: [
          {
            opcion: 'Sitios y proyectos',
            tag: 'sitios',
            ruta: '/sitios',
            icono: LanguageRoundedIcon,
          },
          {
            opcion: 'Lista de usuarios',
            tag: 'lista_usuarios',
            ruta: '/usuarios',
            icono: PeopleIcon,
          },
        ],
      });
    }
  }

  groups.push({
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
  });

  return groups;
}
