import React, { useMemo, useState } from 'react';
import { Box, Drawer, IconButton, Typography, useMediaQuery, useTheme } from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import SidebarMenu from '../sidebar/sidebar';
import { getNavigationGroups } from '../../routers/rutasConfig';
import PageBreadcrumbs from '../navigation/PageBreadcrumbs';
import { useAppTranslation as useTranslation } from '../../i18n/translate';
import { useLogin } from '../../hooks/useLogin';
import { useWorkspace } from '../../hooks/useWorkspace';
import { isSupabaseConfigured } from '../../config/supabase';

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const theme = useTheme();
  const { t } = useTranslation();
  const { isSuperAdmin } = useLogin();
  const { activeProject } = useWorkspace();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [mobileOpen, setMobileOpen] = useState<boolean>(false);

  const navGroups = useMemo(
    () =>
      getNavigationGroups({
        isSuperAdmin,
        activeProject,
        supabaseMode: isSupabaseConfigured,
      }),
    [isSuperAdmin, activeProject],
  );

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
      {isMobile ? (
        <Drawer
          open={mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{
            '& .MuiDrawer-paper': {
              width: 276,
              border: 0,
              backgroundImage: 'none',
            },
          }}
        >
          <SidebarMenu
            agrupadores={navGroups}
            isMobileDrawer
            onCloseMobile={() => setMobileOpen(false)}
          />
        </Drawer>
      ) : (
        <SidebarMenu
          agrupadores={navGroups}
          collapsed={sidebarCollapsed}
          onToggleCollapsed={setSidebarCollapsed}
        />
      )}

      <Box sx={{ flex: 1, minWidth: 0, overflow: 'auto', display: 'flex', flexDirection: 'column' }}>
        {isMobile && (
          <Box
            sx={(tTheme) => ({
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              px: 2,
              height: 56,
              flexShrink: 0,
              bgcolor: 'background.paper',
              borderBottom: `1px solid ${tTheme.palette.divider}`,
              position: 'sticky',
              top: 0,
              zIndex: 1100,
            })}
          >
            <IconButton
              size="small"
              edge="start"
              aria-label={t('common.openMenu')}
              onClick={() => setMobileOpen(true)}
              sx={{ color: 'text.primary', borderRadius: '8px' }}
            >
              <MenuRoundedIcon />
            </IconButton>
            <Box
              component="img"
              src={`${process.env.PUBLIC_URL}/Logo.png`}
              alt={t('common.appName')}
              sx={{ width: 26, height: 26, objectFit: 'contain' }}
            />
            <Typography sx={{ fontSize: '0.9rem', fontWeight: 800, color: 'text.primary' }}>
              {activeProject ? activeProject.nombre : t('common.appName')}
            </Typography>
          </Box>
        )}

        <PageBreadcrumbs />
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>{children}</Box>
      </Box>
    </Box>
  );
};

export default MainLayout;
