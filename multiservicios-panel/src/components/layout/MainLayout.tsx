import React, { useState } from 'react';
import { Box, IconButton } from '@mui/material';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import SidebarMenu from '../sidebar/sidebar';
import { RUTAS_CONFIG } from '../../routers/rutasConfig';
import PageBreadcrumbs from '../navigation/PageBreadcrumbs';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);

  return (
    <Box
      sx={{
        display: 'flex',
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
        bgcolor: 'background.default',
        position: 'relative',
      }}
    >
      <SidebarMenu
        agrupadores={RUTAS_CONFIG}
        collapsed={sidebarCollapsed}
        onToggleCollapsed={setSidebarCollapsed}
      />

      <IconButton
        onClick={() => setSidebarCollapsed((prev) => !prev)}
        sx={(theme) => ({
          position: 'absolute',
          top: '50%',
          left: sidebarCollapsed ? 12 : 248 - 14,
          transform: sidebarCollapsed ? 'translateY(-50%) rotate(180deg)' : 'translateY(-50%)',
          zIndex: 1300,
          bgcolor: 'background.paper',
          border: `1px solid ${theme.palette.divider}`,
          boxShadow: '0 4px 10px rgba(0,0,0,0.08)',
          transition: 'left 0.25s ease, transform 0.25s ease',
          width: 28,
          height: 28,
          '&:hover': {
            bgcolor: 'action.hover',
          },
        })}
      >
        <ChevronLeftIcon sx={{ color: 'text.secondary', fontSize: '1.15rem' }} />
      </IconButton>

      <Box sx={{ flex: 1, overflow: 'auto', display: 'flex', flexDirection: 'column' }}>
        <PageBreadcrumbs />
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>{children}</Box>
      </Box>
    </Box>
  );
};

export default MainLayout;
