export interface NavSubItem {
  id: string;
  labelKey: string;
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
      { id: 'refrigeracion', labelKey: 'header.refrigeracion' },
      { id: 'sistemas-informaticos', labelKey: 'header.sistemas' },
      { id: 'electricidad', labelKey: 'header.electricidad' },
    ],
  },
  { id: 'proyectos', labelKey: 'header.proyectos' },
];
