import React, { FC, memo, useCallback, useMemo, useRef, useState } from 'react';
import {
  Box,
  Collapse,
  Divider,
  IconButton,
  List,
  ListItemButton,
  Tooltip,
  Typography,
} from '@mui/material';
import { alpha, styled } from '@mui/material/styles';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import DashboardRoundedIcon from '@mui/icons-material/DashboardRounded';
import NavigateNextRoundedIcon from '@mui/icons-material/NavigateNextRounded';
import LogoutRoundedIcon from '@mui/icons-material/LogoutRounded';
import DarkModeRoundedIcon from '@mui/icons-material/DarkModeRounded';
import LightModeRoundedIcon from '@mui/icons-material/LightModeRounded';
import SearchRoundedIcon from '@mui/icons-material/SearchRounded';
import KeyboardDoubleArrowLeftRoundedIcon from '@mui/icons-material/KeyboardDoubleArrowLeftRounded';
import KeyboardDoubleArrowRightRoundedIcon from '@mui/icons-material/KeyboardDoubleArrowRightRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAppTranslation as useTranslation } from '../../i18n/translate';
import { useLogin } from '../../hooks/useLogin';
import { useWorkspace } from '../../hooks/useWorkspace';
import { useColorMode } from '../../theme/ThemeProvider';
import { Acceso, Agrupador } from '../../interfaces/navigation/rutas';
import { isProjectExpired } from '../../interfaces/cms/cms';
import MenuSearch from './MenuSearch';

export const SIDEBAR_COLLAPSED_W = 74;
export const SIDEBAR_EXPANDED_W = 264;

const SidebarShell = styled('aside', {
  shouldForwardProp: (prop) => prop !== 'isCollapsed' && prop !== 'isDrawer',
})<{ isCollapsed: boolean; isDrawer?: boolean }>(({ isCollapsed, isDrawer, theme }) => {
  const isDark = theme.palette.mode === 'dark';
  return {
    width: isDrawer ? 276 : isCollapsed ? SIDEBAR_COLLAPSED_W : SIDEBAR_EXPANDED_W,
    minWidth: isDrawer ? 276 : isCollapsed ? SIDEBAR_COLLAPSED_W : SIDEBAR_EXPANDED_W,
    height: '100%',
    backgroundColor: isDark ? '#0d1526' : '#ffffff',
    borderRight: isDrawer
      ? 'none'
      : `1px solid ${isDark ? alpha('#94a3b8', 0.12) : alpha('#0f172a', 0.08)}`,
    display: 'flex',
    flexDirection: 'column',
    transition: 'width 240ms cubic-bezier(0.16, 1, 0.3, 1), min-width 240ms cubic-bezier(0.16, 1, 0.3, 1)',
    overflow: 'hidden',
    position: 'relative',
    zIndex: 1200,
    flexShrink: 0,
  };
});

const NavItemBtn = styled(ListItemButton, {
  shouldForwardProp: (prop) => prop !== 'isActive' && prop !== 'isCollapsed',
})<{ isActive: boolean; isCollapsed: boolean }>(({ isActive, isCollapsed, theme }) => {
  const isDark = theme.palette.mode === 'dark';
  return {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    justifyContent: isCollapsed ? 'center' : 'flex-start',
    height: 40,
    padding: isCollapsed ? '0' : '0 12px',
    margin: isCollapsed ? '3px 13px' : '2px 12px',
    borderRadius: '10px',
    color: isActive
      ? isDark
        ? '#93c5fd'
        : theme.palette.primary.main
      : theme.palette.text.secondary,
    backgroundColor: isActive
      ? alpha(theme.palette.primary.main, isDark ? 0.16 : 0.09)
      : 'transparent',
    transition: 'background-color 160ms ease, color 160ms ease, transform 140ms ease',
    overflow: 'hidden',
    whiteSpace: 'nowrap',
    '&::before': {
      content: '""',
      position: 'absolute',
      left: 0,
      top: '50%',
      transform: isActive && !isCollapsed ? 'translateY(-50%) scaleY(1)' : 'translateY(-50%) scaleY(0)',
      width: 3,
      height: 18,
      borderRadius: '0 4px 4px 0',
      backgroundColor: theme.palette.primary.main,
      transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
    },
    '&:hover': {
      backgroundColor: isActive
        ? alpha(theme.palette.primary.main, isDark ? 0.22 : 0.13)
        : alpha(theme.palette.text.primary, isDark ? 0.06 : 0.045),
      color: isActive
        ? isDark
          ? '#bfdbfe'
          : theme.palette.primary.dark
        : theme.palette.text.primary,
    },
  };
});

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
  isMobileDrawer?: boolean;
  onCloseMobile?: () => void;
}

const SidebarMenu: FC<SidebarMenuProps> = memo(
  ({
    agrupadores,
    collapsed = false,
    onToggleCollapsed,
    isMobileDrawer = false,
    onCloseMobile,
  }) => {
    const { t, i18n } = useTranslation();
    const navigate = useNavigate();
    const location = useLocation();
    const currentPath = location.pathname;
    const { logout, user, isSuperAdmin } = useLogin();
    const { projects, activeProject, selectProject } = useWorkspace();
    const { mode, setMode, toggleColorMode } = useColorMode();
    const isDark = mode === 'dark';
    const isEffectiveCollapsed = isMobileDrawer ? false : collapsed;

    const searchInputRef = useRef<HTMLInputElement>(null);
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
    const displayUserInitials = displayUserName
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join('');
    const displayUserRole =
      user?.rol === 'superadmin'
        ? t('common.superadmin')
        : user?.rol === 'admin'
          ? t('common.admin')
          : user?.rol === 'cliente'
            ? t('common.client')
            : t('common.employee');

    const homeItem: Acceso = useMemo(
      () => ({
        ruta: '/dashboard',
        tag: 'inicio',
        opcion: t('menu.inicio'),
        icono: DashboardRoundedIcon,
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

    const toggleSection = useCallback((key: string) => {
      setExpandedSections((prev) => ({ ...prev, [key]: !prev[key] }));
    }, []);

    const handleItemClick = useCallback(
      (item: Acceso) => {
        if (item.ruta) {
          setSearchQuery('');
          navigate(item.ruta);
          onCloseMobile?.();
        }
      },
      [navigate, onCloseMobile],
    );

    const handleExpandAndSearch = useCallback(() => {
      onToggleCollapsed?.(false);
      window.setTimeout(() => {
        searchInputRef.current?.focus();
      }, 260);
    }, [onToggleCollapsed]);

    const currentLang = i18n.language.startsWith('en') ? 'en' : 'es';

    const renderNavItem = (item: Acceso, index: number, groupLabel?: string) => {
      const isActive = Boolean(item.ruta && item.ruta === currentPath);
      const label = translateTag(item.tag, item.opcion);
      const IconComp = item.icono;

      const button = (
        <NavItemBtn
          key={`${item.tag}-${index}`}
          dense
          isActive={isActive}
          isCollapsed={isEffectiveCollapsed}
          aria-current={isActive ? 'page' : undefined}
          onClick={() => handleItemClick(item)}
        >
          <Box
            component="span"
            aria-hidden="true"
            sx={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: 22,
              height: 22,
              flexShrink: 0,
              color: 'inherit',
            }}
          >
            {IconComp ? (
              <IconComp sx={{ fontSize: '1.18rem' }} />
            ) : (
              <NavigateNextRoundedIcon sx={{ fontSize: '1.18rem' }} />
            )}
          </Box>

          {!isEffectiveCollapsed && (
            <Typography
              component="span"
              sx={{
                ml: 1.4,
                fontSize: '0.86rem',
                fontWeight: isActive ? 700 : 500,
                letterSpacing: '-0.006em',
                color: isActive ? 'inherit' : 'text.primary',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                flex: 1,
              }}
            >
              {label}
            </Typography>
          )}
        </NavItemBtn>
      );

      if (isEffectiveCollapsed) {
        return (
          <Tooltip
            key={`${item.tag}-${index}`}
            title={groupLabel ? `${groupLabel} · ${label}` : label}
            placement="right"
            arrow
          >
            {button}
          </Tooltip>
        );
      }

      return button;
    };

    return (
      <SidebarShell
        isCollapsed={isEffectiveCollapsed}
        isDrawer={isMobileDrawer}
        data-testid="sidebar-menu"
      >
        <Box
          sx={(theme) => ({
            height: 64,
            px: isEffectiveCollapsed ? 1 : 2,
            display: 'flex',
            alignItems: 'center',
            justifyContent: isEffectiveCollapsed ? 'center' : 'space-between',
            borderBottom: `1px solid ${theme.palette.divider}`,
            flexShrink: 0,
            gap: 1,
          })}
        >
          <Box
            component="button"
            type="button"
            onClick={() => {
              navigate('/dashboard');
              onCloseMobile?.();
            }}
            sx={{
              display: 'flex',
              alignItems: 'center',
              gap: 1.25,
              minWidth: 0,
              border: 0,
              p: 0,
              bgcolor: 'transparent',
              cursor: 'pointer',
              textAlign: 'left',
            }}
          >
            <Box
              sx={(theme) => ({
                width: 36,
                height: 36,
                borderRadius: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
                bgcolor: isDark ? alpha('#ffffff', 0.06) : '#f1f5f9',
                border: `1px solid ${theme.palette.divider}`,
                p: 0.45,
              })}
            >
              <Box
                component="img"
                src={`${process.env.PUBLIC_URL}/Logo.png`}
                alt={t('common.appName')}
                sx={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </Box>

            {!isEffectiveCollapsed && (
              <Box sx={{ minWidth: 0 }}>
                <Typography
                  sx={{
                    fontSize: '0.92rem',
                    fontWeight: 800,
                    letterSpacing: '-0.025em',
                    color: 'text.primary',
                    lineHeight: 1.15,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {t('common.appName')}
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    color: 'text.secondary',
                    letterSpacing: '0.01em',
                    whiteSpace: 'nowrap',
                    mt: 0.15,
                  }}
                >
                  {t('common.panelSubtitle')}
                </Typography>
              </Box>
            )}
          </Box>

          {isMobileDrawer ? (
            <IconButton
              size="small"
              onClick={onCloseMobile}
              aria-label={t('common.close')}
              sx={{
                color: 'text.secondary',
                borderRadius: '8px',
                '&:hover': { color: 'text.primary', bgcolor: 'action.hover' },
              }}
            >
              <CloseRoundedIcon fontSize="small" />
            </IconButton>
          ) : (
            !isEffectiveCollapsed &&
            onToggleCollapsed && (
              <Tooltip title={t('common.collapseSidebar')} placement="right" arrow>
                <IconButton
                  size="small"
                  onClick={() => onToggleCollapsed(true)}
                  aria-label={t('common.collapseSidebar')}
                  sx={{
                    width: 30,
                    height: 30,
                    borderRadius: '8px',
                    color: 'text.secondary',
                    '&:hover': { color: 'text.primary', bgcolor: 'action.hover' },
                  }}
                >
                  <KeyboardDoubleArrowLeftRoundedIcon sx={{ fontSize: '1.1rem' }} />
                </IconButton>
              </Tooltip>
            )
          )}
        </Box>

        <Box sx={{ px: isEffectiveCollapsed ? 0 : 1.5, pt: 1.5, pb: 0.75, flexShrink: 0 }}>
          {!isEffectiveCollapsed && activeProject && (
            <Box
              sx={(theme) => ({
                mb: 1.15,
                p: 1,
                borderRadius: '10px',
                bgcolor: alpha(theme.palette.primary.main, isDark ? 0.1 : 0.055),
                border: `1px solid ${alpha(theme.palette.primary.main, isDark ? 0.22 : 0.16)}`,
              })}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 0.5 }}>
                <Typography
                  sx={{
                    fontSize: '0.64rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    color: 'primary.main',
                  }}
                >
                  {activeProject.tipo === 'invitacion'
                    ? t('cms.projectTypeInvitation')
                    : t('cms.projectTypeLanding')}
                </Typography>
                <Box
                  sx={{
                    width: 7,
                    height: 7,
                    borderRadius: '50%',
                    bgcolor:
                      !activeProject.activo || isProjectExpired(activeProject)
                        ? 'error.main'
                        : 'success.main',
                  }}
                />
              </Box>

              {isSuperAdmin && projects.length > 1 ? (
                <Box
                  component="select"
                  aria-label={t('cms.activeProjectLabel')}
                  value={activeProject.id}
                  onChange={(e: React.ChangeEvent<HTMLSelectElement>) => selectProject(e.target.value)}
                  sx={(theme) => ({
                    width: '100%',
                    border: 0,
                    outline: 'none',
                    bgcolor: 'transparent',
                    color: theme.palette.text.primary,
                    fontFamily: 'inherit',
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    p: 0,
                    '& option': {
                      bgcolor: theme.palette.background.paper,
                      color: theme.palette.text.primary,
                    },
                  })}
                >
                  {projects.map((proj) => (
                    <option key={proj.id} value={proj.id}>
                      {proj.nombre}
                    </option>
                  ))}
                </Box>
              ) : (
                <Typography
                  sx={{
                    fontSize: '0.82rem',
                    fontWeight: 700,
                    color: 'text.primary',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {activeProject.nombre}
                </Typography>
              )}
            </Box>
          )}

          {isEffectiveCollapsed ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.75 }}>
              {onToggleCollapsed && (
                <Tooltip title={t('common.expandSidebar')} placement="right" arrow>
                  <IconButton
                    size="small"
                    onClick={() => onToggleCollapsed(false)}
                    aria-label={t('common.expandSidebar')}
                    sx={(theme) => ({
                      width: 40,
                      height: 36,
                      borderRadius: '10px',
                      color: 'text.secondary',
                      border: `1px solid ${theme.palette.divider}`,
                      '&:hover': {
                        color: 'primary.main',
                        borderColor: 'primary.main',
                        bgcolor: alpha(theme.palette.primary.main, 0.08),
                      },
                    })}
                  >
                    <KeyboardDoubleArrowRightRoundedIcon sx={{ fontSize: '1.1rem' }} />
                  </IconButton>
                </Tooltip>
              )}
              <Tooltip title={t('common.search')} placement="right" arrow>
                <IconButton
                  size="small"
                  onClick={handleExpandAndSearch}
                  aria-label={t('common.search')}
                  sx={{
                    width: 40,
                    height: 36,
                    borderRadius: '10px',
                    color: 'text.secondary',
                    '&:hover': { color: 'text.primary', bgcolor: 'action.hover' },
                  }}
                >
                  <SearchRoundedIcon sx={{ fontSize: '1.15rem' }} />
                </IconButton>
              </Tooltip>
            </Box>
          ) : (
            <MenuSearch
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              inputRef={searchInputRef}
            />
          )}
        </Box>

        <List
          component="nav"
          aria-label={t('common.panelSubtitle')}
          dense
          disablePadding
          sx={{
            flex: 1,
            overflowY: 'auto',
            overflowX: 'hidden',
            py: 0.75,
            '&::-webkit-scrollbar': { width: 5 },
            '&::-webkit-scrollbar-thumb': {
              borderRadius: 99,
              bgcolor: (theme) => alpha(theme.palette.text.secondary, 0.2),
            },
          }}
        >
          {searchQuery.trim() && !isEffectiveCollapsed ? (
            filteredItems.length > 0 ? (
              filteredItems.map((item, idx) => renderNavItem(item, idx))
            ) : (
              <Typography
                sx={{
                  px: 2.5,
                  py: 3,
                  textAlign: 'center',
                  color: 'text.secondary',
                  fontSize: '0.82rem',
                }}
              >
                {t('common.noResults')}
              </Typography>
            )
          ) : (
            <>
              {renderNavItem(homeItem, -1)}

              {agrupadores.map((grupo, gi) => {
                const key = grupo.tag || grupo.opcion;
                const isExpanded = expandedSections[key] ?? true;
                const isActiveGroup = key === activeGroupKey;
                const groupLabel = translateTag(grupo.tag, grupo.opcion);

                if (isEffectiveCollapsed) {
                  return (
                    <React.Fragment key={`group-rail-${gi}`}>
                      <Divider sx={{ mx: 2, my: 1, opacity: 0.6 }} />
                      {grupo.categorias.map((cat, ci) => renderNavItem(cat, ci, groupLabel))}
                    </React.Fragment>
                  );
                }

                return (
                  <Box key={`group-${gi}`} sx={{ mt: 1.75 }}>
                    <Box
                      component="button"
                      type="button"
                      onClick={() => toggleSection(key)}
                      aria-expanded={isExpanded}
                      sx={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        px: 2.25,
                        py: 0.65,
                        border: 0,
                        bgcolor: 'transparent',
                        cursor: 'pointer',
                        color: isActiveGroup ? 'primary.main' : 'text.secondary',
                        transition: 'color 160ms ease',
                        '&:hover': {
                          color: isActiveGroup ? 'primary.main' : 'text.primary',
                        },
                      }}
                    >
                      <Typography
                        component="span"
                        sx={{
                          fontSize: '0.67rem',
                          fontWeight: 700,
                          textTransform: 'uppercase',
                          letterSpacing: '0.09em',
                          color: 'inherit',
                        }}
                      >
                        {groupLabel}
                      </Typography>
                      <ExpandMoreRoundedIcon
                        aria-hidden="true"
                        sx={{
                          fontSize: '1rem',
                          opacity: 0.7,
                          transform: isExpanded ? 'rotate(0deg)' : 'rotate(-90deg)',
                          transition: 'transform 180ms ease',
                        }}
                      />
                    </Box>

                    <Collapse in={isExpanded} timeout={180} unmountOnExit>
                      <Box sx={{ mt: 0.25 }}>
                        {grupo.categorias.map((cat, ci) => renderNavItem(cat, ci, groupLabel))}
                      </Box>
                    </Collapse>
                  </Box>
                );
              })}
            </>
          )}
        </List>

        <Box
          sx={(theme) => ({
            mt: 'auto',
            p: isEffectiveCollapsed ? 1.15 : 1.5,
            borderTop: `1px solid ${theme.palette.divider}`,
            display: 'flex',
            flexDirection: 'column',
            gap: 1.15,
            flexShrink: 0,
          })}
        >
          {isEffectiveCollapsed ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.65 }}>
              <Tooltip
                title={currentLang === 'es' ? t('common.english') : t('common.spanish')}
                placement="right"
                arrow
              >
                <IconButton
                  size="small"
                  onClick={() => void i18n.changeLanguage(currentLang === 'es' ? 'en' : 'es')}
                  aria-label={t('common.language')}
                  sx={{
                    width: 40,
                    height: 34,
                    borderRadius: '9px',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    color: 'text.secondary',
                    '&:hover': { color: 'primary.main', bgcolor: 'action.hover' },
                  }}
                >
                  {currentLang.toUpperCase()}
                </IconButton>
              </Tooltip>

              <Tooltip
                title={isDark ? t('common.lightMode') : t('common.darkMode')}
                placement="right"
                arrow
              >
                <IconButton
                  size="small"
                  onClick={toggleColorMode}
                  aria-label={isDark ? t('common.lightMode') : t('common.darkMode')}
                  sx={{
                    width: 40,
                    height: 34,
                    borderRadius: '9px',
                    color: 'text.secondary',
                    '&:hover': { color: 'primary.main', bgcolor: 'action.hover' },
                  }}
                >
                  {isDark ? (
                    <LightModeRoundedIcon sx={{ fontSize: '1.1rem' }} />
                  ) : (
                    <DarkModeRoundedIcon sx={{ fontSize: '1.1rem' }} />
                  )}
                </IconButton>
              </Tooltip>
            </Box>
          ) : (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Box
                role="group"
                aria-label={t('common.language')}
                sx={(theme) => ({
                  flex: 1,
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  p: 0.35,
                  borderRadius: '9px',
                  bgcolor: alpha(theme.palette.text.primary, isDark ? 0.06 : 0.045),
                  border: `1px solid ${theme.palette.divider}`,
                })}
              >
                {(['es', 'en'] as const).map((lng) => {
                  const active = currentLang === lng;
                  return (
                    <Box
                      key={lng}
                      component="button"
                      type="button"
                      aria-pressed={active}
                      onClick={() => void i18n.changeLanguage(lng)}
                      sx={(theme) => ({
                        border: 0,
                        py: 0.55,
                        borderRadius: '7px',
                        cursor: 'pointer',
                        fontSize: '0.73rem',
                        fontWeight: 700,
                        fontFamily: 'inherit',
                        bgcolor: active ? theme.palette.background.paper : 'transparent',
                        color: active ? theme.palette.primary.main : theme.palette.text.secondary,
                        boxShadow: active ? '0 1px 3px rgba(15, 23, 42, 0.12)' : 'none',
                        transition: 'background-color 150ms ease, color 150ms ease',
                      })}
                    >
                      {lng.toUpperCase()}
                    </Box>
                  );
                })}
              </Box>

              <Box
                role="group"
                aria-label={t('common.darkMode')}
                sx={(theme) => ({
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr',
                  p: 0.35,
                  borderRadius: '9px',
                  bgcolor: alpha(theme.palette.text.primary, isDark ? 0.06 : 0.045),
                  border: `1px solid ${theme.palette.divider}`,
                })}
              >
                <Tooltip title={t('common.lightMode')} arrow>
                  <Box
                    component="button"
                    type="button"
                    aria-label={t('common.lightMode')}
                    aria-pressed={!isDark}
                    onClick={() => setMode('light')}
                    sx={(theme) => ({
                      border: 0,
                      width: 34,
                      height: 28,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: '7px',
                      cursor: 'pointer',
                      bgcolor: !isDark ? theme.palette.background.paper : 'transparent',
                      color: !isDark ? '#f59e0b' : theme.palette.text.secondary,
                      boxShadow: !isDark ? '0 1px 3px rgba(15, 23, 42, 0.12)' : 'none',
                      transition: 'background-color 150ms ease, color 150ms ease',
                    })}
                  >
                    <LightModeRoundedIcon sx={{ fontSize: '0.95rem' }} />
                  </Box>
                </Tooltip>
                <Tooltip title={t('common.darkMode')} arrow>
                  <Box
                    component="button"
                    type="button"
                    aria-label={t('common.darkMode')}
                    aria-pressed={isDark}
                    onClick={() => setMode('dark')}
                    sx={(theme) => ({
                      border: 0,
                      width: 34,
                      height: 28,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: '7px',
                      cursor: 'pointer',
                      bgcolor: isDark ? theme.palette.background.paper : 'transparent',
                      color: isDark ? '#60a5fa' : theme.palette.text.secondary,
                      boxShadow: isDark ? '0 1px 3px rgba(15, 23, 42, 0.28)' : 'none',
                      transition: 'background-color 150ms ease, color 150ms ease',
                    })}
                  >
                    <DarkModeRoundedIcon sx={{ fontSize: '0.95rem' }} />
                  </Box>
                </Tooltip>
              </Box>
            </Box>
          )}

          {isEffectiveCollapsed ? (
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 0.75 }}>
              <Tooltip title={`${displayUserName} · ${displayUserRole}`} placement="right" arrow>
                <Box
                  sx={{
                    width: 36,
                    height: 36,
                    borderRadius: '10px',
                    background: 'linear-gradient(135deg, #061e38 0%, #2563eb 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    color: '#ffffff',
                    userSelect: 'none',
                  }}
                >
                  {displayUserInitials}
                </Box>
              </Tooltip>
              <Tooltip title={t('common.logout')} placement="right" arrow>
                <IconButton
                  size="small"
                  aria-label={t('common.logout')}
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  sx={(theme) => ({
                    width: 38,
                    height: 34,
                    borderRadius: '9px',
                    color: 'error.main',
                    '&:hover': { bgcolor: alpha(theme.palette.error.main, 0.1) },
                  })}
                >
                  <LogoutRoundedIcon sx={{ fontSize: '1.1rem' }} />
                </IconButton>
              </Tooltip>
            </Box>
          ) : (
            <Box
              sx={(theme) => ({
                display: 'flex',
                alignItems: 'center',
                gap: 1.25,
                p: 1,
                borderRadius: '11px',
                bgcolor: alpha(theme.palette.text.primary, isDark ? 0.04 : 0.03),
                border: `1px solid ${theme.palette.divider}`,
              })}
            >
              <Box
                sx={{
                  width: 34,
                  height: 34,
                  borderRadius: '9px',
                  flexShrink: 0,
                  background: 'linear-gradient(135deg, #061e38 0%, #2563eb 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  color: '#ffffff',
                  userSelect: 'none',
                }}
              >
                {displayUserInitials}
              </Box>
              <Box sx={{ flex: 1, minWidth: 0 }}>
                <Typography
                  sx={{
                    fontSize: '0.83rem',
                    fontWeight: 700,
                    color: 'text.primary',
                    lineHeight: 1.25,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                  }}
                >
                  {displayUserName}
                </Typography>
                <Typography
                  sx={{
                    fontSize: '0.7rem',
                    fontWeight: 600,
                    color: 'text.secondary',
                    lineHeight: 1.2,
                  }}
                >
                  {displayUserRole}
                </Typography>
              </Box>
              <Tooltip title={t('common.logout')} arrow>
                <IconButton
                  size="small"
                  aria-label={t('common.logout')}
                  onClick={() => {
                    logout();
                    navigate('/');
                    onCloseMobile?.();
                  }}
                  sx={(theme) => ({
                    width: 32,
                    height: 32,
                    borderRadius: '8px',
                    color: 'text.secondary',
                    '&:hover': {
                      color: theme.palette.error.main,
                      bgcolor: alpha(theme.palette.error.main, 0.1),
                    },
                  })}
                >
                  <LogoutRoundedIcon sx={{ fontSize: '1.05rem' }} />
                </IconButton>
              </Tooltip>
            </Box>
          )}
        </Box>
      </SidebarShell>
    );
  },
);

SidebarMenu.displayName = 'SidebarMenu';

export default SidebarMenu;
