import { DivisionKey } from '../../theme/tokens';

export interface NavSubItem {
  id: string;
  labelKey: string;
  descKey: string;
  division: DivisionKey;
}

export interface NavItem {
  id: string;
  labelKey: string;
  subItems?: NavSubItem[];
}

export const navItems: NavItem[] = [
  { id: 'inicio', labelKey: 'header.inicio' },
  { id: 'acerca', labelKey: 'header.acerca' },
  {
    id: 'servicios',
    labelKey: 'header.servicios',
    subItems: [
      {
        id: 'refrigeracion',
        labelKey: 'header.refrigeracion',
        descKey: 'header.refrigeracionShort',
        division: 'refrigeracion',
      },
      {
        id: 'electricidad',
        labelKey: 'header.electricidad',
        descKey: 'header.electricidadShort',
        division: 'electricidad',
      },
      {
        id: 'sistemas-informaticos',
        labelKey: 'header.sistemas',
        descKey: 'header.sistemasShort',
        division: 'sistemas',
      },
    ],
  },
  { id: 'proyectos', labelKey: 'header.proyectos' },
];
