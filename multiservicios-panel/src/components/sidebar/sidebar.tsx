import React, { FC, memo, useCallback, useMemo, useState } from 'react';
import {
  Box,
  List,
  ListItemButton,
  Typography,
  Collapse,
  Divider,
  Tooltip,
  Switch,
  ButtonGroup,
  Button,
} from '@mui/material';
import { styled, alpha } from '@mui/material/styles';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import HomeIcon from '@mui/icons-material/Home';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import LogoutIcon from '@mui/icons-material/Logout';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAppTranslation as useTranslation } from '../../i18n/translate';
import { useLogin } from '../../hooks/useLogin';
import { useColorMode } from '../../theme/ThemeProvider';
import { Acceso, Agrupador } from '../../interfaces/navigation/rutas';
import MenuSearch from './MenuSearch';

const COLLAPSED_W = 0;
const EXPANDED_W = 248;

const SidebarShell = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'isCollapsed',
})<{ isCollapsed: boolean }>(({ isCollapsed, theme }) => ({
  width: isCollapsed ? COLLAPSED_W : EXPANDED_W,
  minWidth: isCollapsed ? COLLAPSED_W : EXPANDED_W,
  height: '100%',
  background: theme.palette.background.paper,
  borderRight: isCollapsed ? 'none' : `1px solid ${theme.palette.divider}`,
  display: 'flex',
  flexDirection: 'column',
  transition: 'width 0.25s ease, min-width 0.25s ease',
  overflow: 'hidden',
  position: 'relative',
  zIndex: 1200,
  flexShrink: 0,
}));

const SectionBtn = styled(ListItemButton, {
  shouldForwardProp: (prop) => prop !== 'isCollapsed',
})<{ isCollapsed: boolean }>(({ isCollapsed, theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: isCollapsed ? '8px 22px' : '7px 16px',
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  '&:hover': { background: theme.palette.action.hover },
}));

const SectionLabel = styled(Typography)(({ theme }) => ({
  fontSize: '0.65rem',
  fontWeight: 700,
  textTransform: 'uppercase',
  letterSpacing: '0.09em',
  color: theme.palette.text.secondary,
  flex: 1,
  whiteSpace: 'nowrap',
  overflow: 'hidden',
}));

const SectionChevron = styled(ExpandMoreIcon, {
  shouldForwardProp: (prop) => prop !== 'isOpen',
})<{ isOpen: boolean }>(({ isOpen, theme }) => ({
  fontSize: '1rem',
  color: theme.palette.text.secondary,
  transition: 'transform 0.2s ease',
  transform: isOpen ? 'rotate(0deg)' : 'rotate(-90deg)',
  flexShrink: 0,
}));

const ItemBtn = styled(ListItemButton, {
  shouldForwardProp: (prop) => prop !== 'isActive' && prop !== 'isCollapsed',
})<{ isActive: boolean; isCollapsed: boolean }>(({ isActive, isCollapsed, theme }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: isCollapsed ? '6px 18px' : '7px 12px 7px 16px',
  margin: '2px 8px',
  borderRadius: 8,
  borderLeft: isActive ? `2px solid ${theme.palette.primary.main}` : '2px solid transparent',
  background: isActive ? alpha(theme.palette.primary.main, 0.1) : 'transparent',
  overflow: 'hidden',
  whiteSpace: 'nowrap',
  transition: 'background-color 0.16s ease',
  '&:hover': {
    background: isActive ? alpha(theme.palette.primary.main, 0.16) : theme.palette.action.hover,
  },
}));

const ItemIconWrap = styled(Box, {
  shouldForwardProp: (prop) => prop !== 'itemColor',
})<{ itemColor?: string }>(({ itemColor, theme }) => ({
  width: 28,
  height: 28,
  borderRadius: 7,
  flexShrink: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: 13,
  color: itemColor ? theme.palette.getContrastText(itemColor) : theme.palette.text.secondary,
  background: itemColor ?? alpha(theme.palette.text.primary, 0.06),
}));

const ActiveDot = styled(Box)({
  width: 6,
  height: 6,
  borderRadius: '50%',
  background: '#22c55e',
  flexShrink: 0,
});

const AvatarBox = styled(Box)({
  width: 36,
  height: 36,
  borderRadius: 9,
  flexShrink: 0,
  background: 'linear-gradient(135deg, #1e3a8a, #2563eb)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '0.88rem',
  fontWeight: 700,
  color: '#ffffff',
});

const ProfileWrap = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: 12,
  padding: '14px 16px',
  minHeight: 60,
  borderBottom: `1px solid ${theme.palette.divider}`,
  flexShrink: 0,
  overflow: 'hidden',
}));

function hasActiveChild(items: Acceso[], path: string): boolean {
  for (const item of items) {
    if (item.ruta === path) return true;
    if (item.children && hasActiveChild(item.children, path)) return true;
  }
  return false;
}

interface SidebarMenuProps {
  agrupadores: Agrupador[];
  collapsed?: boolean;
  onToggleCollapsed?: (v: boolean) => void;
}

const SidebarMenu: FC<SidebarMenuProps> = memo(({
  agrupadores,
  collapsed = false,
  onToggleCollapsed,
}) => {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const currentPath = location.pathname;
  const { logout, user } = useLogin();
  const { mode, toggleColorMode } = useColorMode();
  const isDark = mode === 'dark';

  const [searchQuery, setSearchQuery] = useState('');

  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    for (const group of agrupadores) {
      initial[group.tag || group.opcion] = true;
    }
    return initial;
  });

  const translateTag = useCallback(
    (tag?: string, fallback?: string) => {
      if (!tag) return fallback ?? '';
      return t(`menu.${tag}`, { defaultValue: fallback ?? tag });
    },
    [t],
  );

  const displayUserName = user?.nombre || user?.email || t('common.userFallback');
  const displayUserInitials = displayUserName.charAt(0).toUpperCase();
  const displayUserRole = user?.rol === 'admin' ? t('common.admin') : t('common.employee');

  const homeItem: Acceso = useMemo(
    () => ({
      ruta: '/dashboard',
      tag: 'inicio',
      opcion: t('menu.inicio'),
      icono: HomeIcon,
    }),
    [t],
  );

  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return [];
    const allItems: Acceso[] = [homeItem];
    for (const group of agrupadores) {
      for (const cat of group.categorias) {
        allItems.push(cat);
      }
    }
    return allItems.filter((item) => {
      const label = translateTag(item.tag, item.opcion).toLowerCase();
      return label.includes(query);
    });
  }, [agrupadores, homeItem, searchQuery, translateTag]);

  const activeGroupKey = useMemo(() => {
    for (const group of agrupadores) {
      if (hasActiveChild(group.categorias, currentPath)) {
        return group.tag || group.opcion;
      }
    }
    return null;
  }, [agrupadores, currentPath]);

  const toggleSection = useCallback(
    (key: string) => {
      if (collapsed) {
        onToggleCollapsed?.(false);
        return;
      }
      setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
    },
    [collapsed, onToggleCollapsed],
  );

  const handleItemClick = useCallback(
    (item: Acceso) => {
      if (item.ruta) {
        setSearchQuery('');
        navigate(item.ruta);
      }
    },
    [navigate],
  );

  const currentLang = i18n.language.startsWith('en') ? 'en' : 'es';

  const renderItem = (item: Acceso, index: number) => {
    const isActive = Boolean(item.ruta && item.ruta === currentPath);
    const label = translateTag(item.tag, item.opcion);
    const IconComp = item.icono;

    const btn = (
      <ItemBtn
        key={`${item.tag}-${index}`}
        dense
        isActive={isActive}
        isCollapsed={collapsed}
        onClick={() => handleItemClick(item)}
      >
        <ItemIconWrap itemColor={item.color}>
          {IconComp ? <IconComp sx={{ fontSize: '0.95rem' }} /> : <NavigateNextIcon sx={{ fontSize: '0.95rem' }} />}
        </ItemIconWrap>

        <Box sx={{ flex: 1, minWidth: 0, opacity: collapsed ? 0 : 1, ml: 1.5 }}>
          <Typography
            sx={(theme) => ({
              fontSize: '0.82rem',
              fontWeight: isActive ? 600 : 500,
              color: isActive ? theme.palette.primary.main : theme.palette.text.primary,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            })}
          >
            {label}
          </Typography>
        </Box>

        {!collapsed && isActive && <ActiveDot />}
      </ItemBtn>
    );

    return collapsed ? (
      <Tooltip key={`${item.tag}-${index}`} title={label} placement="right" arrow>
        {btn}
      </Tooltip>
    ) : (
      btn
    );
  };

  return (
    <SidebarShell isCollapsed={collapsed} data-testid="sidebar-menu">
      <ProfileWrap>
        {collapsed ? (
          <Tooltip title={displayUserName} placement="right" arrow>
            <AvatarBox>{displayUserInitials}</AvatarBox>
          </Tooltip>
        ) : (
          <>
            <AvatarBox>{displayUserInitials}</AvatarBox>
            <Box sx={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              <Typography
                sx={{
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  color: 'text.primary',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {displayUserName}
              </Typography>
              <Typography sx={{ fontSize: '0.72rem', color: 'text.secondary' }}>
                {displayUserRole}
              </Typography>
            </Box>
          </>
        )}
      </ProfileWrap>

      <Collapse in={!collapsed} timeout={200} unmountOnExit>
        <Box sx={{ px: 1.25, pt: 1.25, pb: 0.75, width: EXPANDED_W }}>
          <MenuSearch searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
        </Box>
      </Collapse>

      <List
        component="nav"
        dense
        disablePadding
        sx={{
          flex: 1,
          overflowY: 'auto',
          overflowX: 'hidden',
          py: 0.75,
        }}
      >
        {searchQuery.trim() ? (
          filteredItems.length > 0 ? (
            filteredItems.map((item, idx) => renderItem(item, idx))
          ) : (
            <Typography sx={{ p: 2, textAlign: 'center', color: 'text.secondary', fontSize: '0.82rem' }}>
              {t('common.noResults')}
            </Typography>
          )
        ) : (
          <>
            {renderItem(homeItem, -1)}
            {agrupadores.length > 0 && <Divider sx={{ mx: 1.5, my: 1 }} />}
            {agrupadores.map((grupo, gi) => {
              const key = grupo.tag || grupo.opcion;
              const isExpanded = expandedSections[key] ?? false;
              const isActiveGroup = key === activeGroupKey;
              const groupLabel = translateTag(grupo.tag, grupo.opcion);
              const GroupIcon = grupo.icono;

              const sectionHeader = (
                <SectionBtn key={`sec-${gi}`} dense isCollapsed={collapsed} onClick={() => toggleSection(key)}>
                  {GroupIcon && (
                    <GroupIcon
                      sx={(theme) => ({
                        fontSize: '0.95rem',
                        color: grupo.color ?? theme.palette.text.secondary,
                        flexShrink: 0,
                      })}
                    />
                  )}
                  <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', opacity: collapsed ? 0 : 1, ml: GroupIcon ? 1.5 : 0 }}>
                    <SectionLabel sx={isActiveGroup ? { color: 'primary.main', fontWeight: 800 } : undefined}>
                      {groupLabel}
                    </SectionLabel>
                    {isActiveGroup && <ActiveDot sx={{ mr: 0.75 }} />}
                    <SectionChevron isOpen={isExpanded} />
                  </Box>
                </SectionBtn>
              );

              return (
                <React.Fragment key={`group-${gi}`}>
                  {gi > 0 && <Divider sx={{ mx: 1.5, my: 0.5 }} />}
                  {collapsed ? (
                    <Tooltip title={groupLabel} placement="right" arrow>
                      {sectionHeader}
                    </Tooltip>
                  ) : (
                    sectionHeader
                  )}
                  {!collapsed && (
                    <Collapse in={isExpanded} timeout="auto" unmountOnExit>
                      {grupo.categorias.map((cat, ci) => renderItem(cat, ci))}
                    </Collapse>
                  )}
                </React.Fragment>
              );
            })}
          </>
        )}
      </List>

      <Box
        sx={(theme) => ({
          mt: 'auto',
          p: 1.5,
          borderTop: `1px solid ${theme.palette.divider}`,
          display: 'flex',
          flexDirection: 'column',
          gap: 0.75,
        })}
      >
        {!collapsed && (
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 1, py: 0.5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: 'text.secondary' }}>
              <TranslateRoundedIcon sx={{ fontSize: '1.1rem' }} />
              <Typography sx={{ fontSize: '0.82rem', fontWeight: 600 }}>{t('common.language')}</Typography>
            </Box>
            <ButtonGroup size="small" variant="outlined">
              <Button
                variant={currentLang === 'es' ? 'contained' : 'outlined'}
                onClick={() => void i18n.changeLanguage('es')}
                sx={{ minWidth: 38, py: 0.25, px: 1, fontSize: '0.72rem', fontWeight: 700 }}
              >
                ES
              </Button>
              <Button
                variant={currentLang === 'en' ? 'contained' : 'outlined'}
                onClick={() => void i18n.changeLanguage('en')}
                sx={{ minWidth: 38, py: 0.25, px: 1, fontSize: '0.72rem', fontWeight: 700 }}
              >
                EN
              </Button>
            </ButtonGroup>
          </Box>
        )}

        <Tooltip
          title={collapsed ? (isDark ? t('common.lightMode') : t('common.darkMode')) : ''}
          placement="right"
          arrow
          disableHoverListener={!collapsed}
        >
          <ListItemButton
            onClick={toggleColorMode}
            sx={{
              borderRadius: 2,
              color: 'text.secondary',
              justifyContent: collapsed ? 'center' : 'flex-start',
              px: collapsed ? 0 : 1.25,
              py: 0.75,
              '&:hover': { bgcolor: 'action.hover', color: 'primary.main' },
            }}
          >
            {isDark ? (
              <DarkModeRoundedIcon sx={{ fontSize: '1.15rem', mr: collapsed ? 0 : 1.25 }} />
            ) : (
              <LightModeRoundedIcon sx={{ fontSize: '1.15rem', mr: collapsed ? 0 : 1.25 }} />
            )}
            {!collapsed && (
              <Typography sx={{ fontSize: '0.84rem', fontWeight: 600, flex: 1 }}>
                {t('common.darkMode')}
              </Typography>
            )}
            {!collapsed && <Switch size="small" checked={isDark} sx={{ ml: 'auto' }} />}
          </ListItemButton>
        </Tooltip>

        <Tooltip title={collapsed ? t('common.logout') : ''} placement="right" arrow disableHoverListener={!collapsed}>
          <ListItemButton
            onClick={() => {
              logout();
              navigate('/');
            }}
            sx={{
              borderRadius: 2,
              color: 'error.main',
              justifyContent: collapsed ? 'center' : 'flex-start',
              px: collapsed ? 0 : 1.25,
              py: 0.75,
              '&:hover': { bgcolor: (theme) => alpha(theme.palette.error.main, 0.08) },
            }}
          >
            <LogoutIcon sx={{ fontSize: '1.15rem', mr: collapsed ? 0 : 1.25 }} />
            {!collapsed && (
              <Typography sx={{ fontSize: '0.84rem', fontWeight: 600 }}>
                {t('common.logout')}
              </Typography>
            )}
          </ListItemButton>
        </Tooltip>
      </Box>
    </SidebarShell>
  );
});

SidebarMenu.displayName = 'SidebarMenu';
export default SidebarMenu;
