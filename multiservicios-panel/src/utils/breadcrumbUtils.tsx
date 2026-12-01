import React from 'react';
import HomeRoundedIcon from '@mui/icons-material/HomeRounded';
import { RUTAS_CONFIG } from '../routers/rutasConfig';

export type BreadcrumbEntry = {
  label: string;
  path: string;
  icon?: React.ReactNode;
};

export function resolveBreadcrumb(pathname: string): BreadcrumbEntry[] {
  const home: BreadcrumbEntry = {
    label: 'Inicio',
    path: '/dashboard',
    icon: <HomeRoundedIcon sx={{ fontSize: 16 }} />,
  };

  const exactMatch = RUTAS_CONFIG
    .flatMap((group) => group.categorias.map((item) => ({ group, item })))
    .find(({ item }) => item.ruta === pathname);

  if (!exactMatch) {
    return [home];
  }

  return [
    home,
    {
      label: exactMatch.item.opcion,
      path: exactMatch.item.ruta ?? pathname,
      icon: exactMatch.item.icono ? React.createElement(exactMatch.item.icono, { sx: { fontSize: 16 } }) : undefined,
    },
  ];
}
