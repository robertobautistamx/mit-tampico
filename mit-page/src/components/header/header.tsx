import React, { useEffect, useRef, useState } from 'react';
import {
  AppBar,
  Box,
  Button as MuiButton,
  Collapse,
  Container,
  Drawer,
  IconButton,
  Link,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { AnimatePresence, motion } from 'motion/react';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import CheckRoundedIcon from '@mui/icons-material/CheckRounded';
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import AcUnitRoundedIcon from '@mui/icons-material/AcUnitRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import ComputerRoundedIcon from '@mui/icons-material/ComputerRounded';
import { useAppTranslation } from '../../i18n/translate';
import { navItems, NavItem } from './header.data';
import { isFullPageHash, navigateToSection } from '../../utils/navigation';
import { MIT_EASE, ScrollProgressBar } from '../motion/Reveal';
import {
  CONTACT_INFO,
  DIVISION_THEMES,
  DivisionKey,
  MIT_COLORS,
  MIT_FONTS,
  MIT_MOTION,
  MIT_RADII,
  MIT_SHADOWS,
} from '../../theme/tokens';

const DIVISION_MENU_ICONS: Record<DivisionKey, React.ReactNode> = {
  refrigeracion: <AcUnitRoundedIcon sx={{ fontSize: 18 }} aria-hidden="true" />,
  electricidad: <BoltRoundedIcon sx={{ fontSize: 18 }} aria-hidden="true" />,
  sistemas: <ComputerRoundedIcon sx={{ fontSize: 18 }} aria-hidden="true" />,
};

const FlagIcon: React.FC<{
  country: 'mx' | 'us';
  compact?: boolean;
  surface?: 'dark' | 'light';
}> = ({ country, compact = false, surface = 'dark' }) => (
  <Box
    component="span"
    aria-hidden="true"
    sx={{
      display: 'inline-flex',
      width: compact ? 16 : 18,
      height: compact ? 11 : 12,
      borderRadius: '2px',
      overflow: 'hidden',
      flexShrink: 0,
      boxShadow:
        surface === 'light'
          ? '0 0 0 0.5px rgba(6, 30, 56, 0.18)'
          : '0 0 0 0.5px rgba(255, 255, 255, 0.28)',
    }}
  >
    {country === 'mx' ? (
      <svg viewBox="0 0 24 16" width="100%" height="100%" style={{ display: 'block' }}>
        <rect x="0" y="0" width="8" height="16" fill="#006847" />
        <rect x="8" y="0" width="8" height="16" fill="#FFFFFF" />
        <rect x="16" y="0" width="8" height="16" fill="#CE1126" />
        <circle cx="12" cy="7.6" r="1.8" fill="#8C5A2B" />
        <path
          d="M10.2,9.2 C11,10.3 13,10.3 13.8,9.2"
          fill="none"
          stroke="#006847"
          strokeWidth="0.9"
          strokeLinecap="round"
        />
      </svg>
    ) : (
      <svg viewBox="0 0 24 16" width="100%" height="100%" style={{ display: 'block' }}>
        <rect x="0" y="0" width="24" height="16" fill="#FFFFFF" />
        <rect x="0" y="0" width="24" height="1.23" fill="#B22234" />
        <rect x="0" y="2.46" width="24" height="1.23" fill="#B22234" />
        <rect x="0" y="4.92" width="24" height="1.23" fill="#B22234" />
        <rect x="0" y="7.38" width="24" height="1.23" fill="#B22234" />
        <rect x="0" y="9.85" width="24" height="1.23" fill="#B22234" />
        <rect x="0" y="12.31" width="24" height="1.23" fill="#B22234" />
        <rect x="0" y="14.77" width="24" height="1.23" fill="#B22234" />
        <rect x="0" y="0" width="10.6" height="8.62" fill="#3C3B6E" />
        <g fill="#FFFFFF">
          <circle cx="2.1" cy="1.8" r="0.6" />
          <circle cx="4.6" cy="1.8" r="0.6" />
          <circle cx="7.1" cy="1.8" r="0.6" />
          <circle cx="9.2" cy="1.8" r="0.55" />
          <circle cx="3.3" cy="3.6" r="0.6" />
          <circle cx="5.8" cy="3.6" r="0.6" />
          <circle cx="8.2" cy="3.6" r="0.6" />
          <circle cx="2.1" cy="5.4" r="0.6" />
          <circle cx="4.6" cy="5.4" r="0.6" />
          <circle cx="7.1" cy="5.4" r="0.6" />
          <circle cx="9.2" cy="5.4" r="0.55" />
          <circle cx="3.3" cy="7.1" r="0.6" />
          <circle cx="5.8" cy="7.1" r="0.6" />
          <circle cx="8.2" cy="7.1" r="0.6" />
        </g>
      </svg>
    )}
  </Box>
);

const LANGUAGE_OPTIONS = [
  { code: 'es' as const, country: 'mx' as const, nativeName: 'Español', region: 'MX' },
  { code: 'en' as const, country: 'us' as const, nativeName: 'English', region: 'US' },
];

interface LanguageSelectProps {
  currentLang: 'es' | 'en';
  groupLabel: string;
  onSelect: (code: 'es' | 'en') => void;
  compact?: boolean;
}

const LanguageSelect: React.FC<LanguageSelectProps> = ({
  currentLang,
  groupLabel,
  onSelect,
  compact = false,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [open]);

  const activeOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === currentLang) ?? LANGUAGE_OPTIONS[0];

  return (
    <Box ref={containerRef} sx={{ position: 'relative' }}>
      <MuiButton
        type="button"
        size="small"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={groupLabel}
        onClick={() => setOpen((prev) => !prev)}
        sx={{
          minWidth: 0,
          px: compact ? 0.9 : 1.15,
          py: compact ? 0.65 : 0.72,
          gap: 0.7,
          borderRadius: MIT_RADII.xs,
          bgcolor: open ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
          border: `1px solid ${open ? 'rgba(255, 255, 255, 0.2)' : 'transparent'}`,
          color: MIT_COLORS.white,
          fontSize: compact ? '0.78rem' : '0.82rem',
          fontWeight: 700,
          lineHeight: 1,
          transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, border-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
          '&:hover': {
            bgcolor: 'rgba(255, 255, 255, 0.08)',
          },
        }}
      >
        <FlagIcon country={activeOption.country} compact={compact} />
        <span>{activeOption.code.toUpperCase()}</span>
        <KeyboardArrowDownRoundedIcon
          aria-hidden="true"
          sx={{
            fontSize: 16,
            ml: -0.25,
            color: MIT_COLORS.textOnDarkMuted,
            transform: open ? 'rotate(180deg)' : 'none',
            transition: `transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
          }}
        />
      </MuiButton>

      <AnimatePresence>
        {open && (
          <Box
            component={motion.div}
            role="listbox"
            aria-label={groupLabel}
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: MIT_EASE }}
            sx={{
              position: 'absolute',
              top: '100%',
              right: 0,
              pt: 1,
              zIndex: 1450,
            }}
          >
            <Box
              sx={{
                minWidth: 168,
                p: 0.65,
                bgcolor: MIT_COLORS.white,
                border: `1px solid ${MIT_COLORS.border}`,
                borderRadius: MIT_RADII.sm,
                boxShadow: MIT_SHADOWS.elevated,
                display: 'flex',
                flexDirection: 'column',
                gap: 0.35,
              }}
            >
              {LANGUAGE_OPTIONS.map((option) => {
                const isSelected = option.code === currentLang;
                return (
                  <Box
                    key={option.code}
                    component="button"
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onClick={() => {
                      onSelect(option.code);
                      setOpen(false);
                    }}
                    sx={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 1.25,
                      px: 1.25,
                      py: 0.95,
                      border: 0,
                      borderRadius: MIT_RADII.xs,
                      cursor: 'pointer',
                      textAlign: 'left',
                      bgcolor: isSelected ? MIT_COLORS.cobaltSoft : 'transparent',
                      color: isSelected ? MIT_COLORS.navy : MIT_COLORS.ink,
                      fontFamily: MIT_FONTS.display,
                      fontSize: '0.86rem',
                      fontWeight: isSelected ? 700 : 600,
                      transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                      '&:hover': {
                        bgcolor: isSelected ? MIT_COLORS.cobaltSoft : MIT_COLORS.mineral,
                      },
                    }}
                  >
                    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1 }}>
                      <FlagIcon country={option.country} surface="light" />
                      <span>{option.nativeName}</span>
                    </Box>
                    {isSelected ? (
                      <CheckRoundedIcon
                        aria-hidden="true"
                        sx={{ fontSize: 16, color: MIT_COLORS.cobalt }}
                      />
                    ) : (
                      <Typography
                        component="span"
                        sx={{ fontSize: '0.72rem', fontWeight: 600, color: MIT_COLORS.slate }}
                      >
                        {option.region}
                      </Typography>
                    )}
                  </Box>
                );
              })}
            </Box>
          </Box>
        )}
      </AnimatePresence>
    </Box>
  );
};

const Header: React.FC = () => {
  const { t, i18n } = useAppTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeItem, setActiveItem] = useState<string>('inicio');
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = i18n.language.startsWith('en') ? 'en' : 'es';

  useEffect(() => {
    let ticking = false;

    const updateOnScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const hash = window.location.hash;

      if (isFullPageHash(hash)) {
        if (hash === '#acerca') setActiveItem('acerca');
        else if (hash === '#privacidad' || hash === '#terminos') setActiveItem('');
        else setActiveItem('servicios');
        ticking = false;
        return;
      }

      const sectionIds = ['inicio', 'acerca', 'servicios', 'proyectos', 'preguntas', 'contacto'];
      for (const secId of sectionIds) {
        const el = document.getElementById(secId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveItem(secId);
          }
        }
      }

      if (window.innerHeight + Math.round(window.scrollY) >= document.body.offsetHeight - 50) {
        setActiveItem('contacto');
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    };

    updateOnScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('hashchange', updateOnScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('hashchange', updateOnScroll);
    };
  }, []);

  useEffect(() => {
    if (!isMobile && drawerOpen) {
      setDrawerOpen(false);
    }
  }, [isMobile, drawerOpen]);

  useEffect(() => {
    if (!openMenuId) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenMenuId(null);
      }
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpenMenuId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [openMenuId]);

  const handleLinkClick = (e: React.MouseEvent<HTMLElement>, id: string) => {
    navigateToSection(e, id);
    setOpenMenuId(null);
    setDrawerOpen(false);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: isScrolled ? 'rgba(4, 20, 39, 0.94)' : 'rgba(6, 30, 56, 0.5)',
          backdropFilter: 'blur(12px)',
          borderBottom: `1px solid ${isScrolled ? MIT_COLORS.borderDarkStrong : 'rgba(214, 223, 232, 0.08)'}`,
          transition: `background-color ${MIT_MOTION.base} ${MIT_MOTION.ease}, border-color ${MIT_MOTION.base} ${MIT_MOTION.ease}`,
        }}
      >
        <Container maxWidth="xl" sx={{ px: { xs: 2, sm: 3, md: 5 } }}>
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 64, md: isScrolled ? 66 : 78 },
              justifyContent: 'space-between',
              gap: { xs: 1, sm: 2 },
              transition: `min-height ${MIT_MOTION.base} ${MIT_MOTION.ease}`,
            }}
          >
            <Box
              component="a"
              href="#inicio"
              onClick={(e) => handleLinkClick(e, 'inicio')}
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: { xs: 1, sm: 1.4 },
                textDecoration: 'none',
                flexShrink: 0,
              }}
            >
              <Box
                component="img"
                src={`${process.env.PUBLIC_URL}/Logo.png`}
                alt={t('header.logoAlt')}
                width={46}
                height={46}
                sx={{ height: { xs: 38, sm: 42, md: 44 }, width: 'auto', objectFit: 'contain' }}
              />
              <Typography
                component="span"
                sx={{
                  fontFamily: MIT_FONTS.display,
                  fontSize: { xs: '0.94rem', sm: '1.05rem', md: '1.12rem' },
                  fontWeight: 800,
                  letterSpacing: '-0.02em',
                  color: MIT_COLORS.white,
                  whiteSpace: 'nowrap',
                }}
              >
                MIT{' '}
                <Box component="span" sx={{ color: MIT_COLORS.textOnDarkMuted, fontWeight: 500 }}>
                  TAMPICO
                </Box>
              </Typography>
            </Box>

            {!isMobile ? (
              <>
                <Box
                  component="nav"
                  aria-label={t('header.mainNavAria')}
                  sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}
                >
                  {navItems.map((item: NavItem) => {
                    const isActive = activeItem === item.id;
                    const isOpen = openMenuId === item.id;

                    return (
                      <Box
                        key={item.id}
                        ref={item.subItems ? dropdownRef : undefined}
                        onMouseEnter={() => item.subItems && setOpenMenuId(item.id)}
                        onMouseLeave={() => item.subItems && setOpenMenuId(null)}
                        sx={{ position: 'relative' }}
                      >
                        <MuiButton
                          component="a"
                          href={`#${item.id}`}
                          aria-expanded={item.subItems ? isOpen : undefined}
                          aria-haspopup={item.subItems ? 'menu' : undefined}
                          onClick={(e) => handleLinkClick(e, item.id)}
                          onFocus={() => item.subItems && setOpenMenuId(item.id)}
                          endIcon={
                            item.subItems ? (
                              <KeyboardArrowDownRoundedIcon
                                aria-hidden="true"
                                sx={{
                                  fontSize: 18,
                                  transition: `transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                                  transform: isOpen ? 'rotate(180deg)' : 'none',
                                }}
                              />
                            ) : undefined
                          }
                          sx={{
                            color: isActive ? MIT_COLORS.white : MIT_COLORS.textOnDarkMuted,
                            fontFamily: MIT_FONTS.display,
                            fontWeight: isActive ? 700 : 500,
                            fontSize: '0.92rem',
                            px: 2,
                            py: 1,
                            borderRadius: MIT_RADII.xs,
                            position: 'relative',
                            '&:hover': {
                              color: MIT_COLORS.white,
                              bgcolor: 'rgba(255, 255, 255, 0.06)',
                            },
                          }}
                        >
                          {t(item.labelKey)}
                          {isActive && (
                            <Box
                              component={motion.span}
                              layoutId="mit-nav-active-line"
                              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                              aria-hidden="true"
                              sx={{
                                position: 'absolute',
                                bottom: 2,
                                left: 16,
                                right: 16,
                                height: 2,
                                borderRadius: '2px',
                                bgcolor: MIT_COLORS.cobaltBright,
                              }}
                            />
                          )}
                        </MuiButton>

                        <AnimatePresence>
                          {item.subItems && isOpen && (
                            <Box
                              component={motion.div}
                              role="menu"
                              initial={{ opacity: 0, y: 10, scale: 0.98 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              exit={{ opacity: 0, y: 6, scale: 0.98 }}
                              transition={{ duration: 0.2, ease: MIT_EASE }}
                              sx={{
                                position: 'absolute',
                                top: '100%',
                                left: -8,
                                pt: 1.5,
                                zIndex: 1400,
                              }}
                            >
                              <Box
                                sx={{
                                  minWidth: 335,
                                  p: 1,
                                  bgcolor: MIT_COLORS.white,
                                  border: `1px solid ${MIT_COLORS.border}`,
                                  borderRadius: MIT_RADII.md,
                                  boxShadow: MIT_SHADOWS.elevated,
                                  display: 'flex',
                                  flexDirection: 'column',
                                  gap: 0.5,
                                }}
                              >
                                {item.subItems.map((sub) => {
                                  const divTheme = DIVISION_THEMES[sub.division];
                                  return (
                                    <ListItemButton
                                      key={sub.id}
                                      role="menuitem"
                                      component="a"
                                      href={`#${sub.id}`}
                                      onClick={(e) => handleLinkClick(e, sub.id)}
                                      sx={{
                                        py: 1.5,
                                        px: 1.6,
                                        borderRadius: MIT_RADII.sm,
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 1.75,
                                        transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                                        '&:hover': {
                                          bgcolor: MIT_COLORS.mineral,
                                          '& .sub-arrow': {
                                            opacity: 1,
                                            transform: 'translate(2px, -2px)',
                                          },
                                        },
                                      }}
                                    >
                                      <Box
                                        aria-hidden="true"
                                        sx={{
                                          width: 38,
                                          height: 38,
                                          borderRadius: MIT_RADII.xs,
                                          bgcolor: divTheme.softBg,
                                          color: divTheme.accent,
                                          display: 'inline-flex',
                                          alignItems: 'center',
                                          justifyContent: 'center',
                                          flexShrink: 0,
                                        }}
                                      >
                                        {DIVISION_MENU_ICONS[sub.division]}
                                      </Box>
                                      <Box sx={{ flex: 1, minWidth: 0 }}>
                                        <Typography
                                          sx={{
                                            fontFamily: MIT_FONTS.display,
                                            fontWeight: 700,
                                            fontSize: '0.94rem',
                                            color: MIT_COLORS.ink,
                                            lineHeight: 1.3,
                                          }}
                                        >
                                          {t(sub.labelKey)}
                                        </Typography>
                                        <Typography
                                          sx={{
                                            fontSize: '0.8rem',
                                            color: MIT_COLORS.slate,
                                            mt: 0.2,
                                            lineHeight: 1.4,
                                          }}
                                        >
                                          {t(sub.descKey)}
                                        </Typography>
                                      </Box>
                                      <ArrowOutwardRoundedIcon
                                        className="sub-arrow"
                                        aria-hidden="true"
                                        sx={{
                                          fontSize: 16,
                                          color: divTheme.accent,
                                          opacity: 0.45,
                                          transition: `opacity ${MIT_MOTION.fast} ${MIT_MOTION.ease}, transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                                        }}
                                      />
                                    </ListItemButton>
                                  );
                                })}
                              </Box>
                            </Box>
                          )}
                        </AnimatePresence>
                      </Box>
                    );
                  })}
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <LanguageSelect
                    currentLang={currentLang}
                    groupLabel={t('header.languageGroup')}
                    onSelect={(code) => void i18n.changeLanguage(code)}
                  />

                  <MuiButton
                    component="a"
                    href="#contacto"
                    onClick={(e) => handleLinkClick(e, 'contacto')}
                    sx={{
                      position: 'relative',
                      overflow: 'hidden',
                      zIndex: 0,
                      px: 2.6,
                      py: 0.95,
                      borderRadius: MIT_RADII.sm,
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      color: MIT_COLORS.white,
                      bgcolor: activeItem === 'contacto' ? MIT_COLORS.crimson : MIT_COLORS.cobalt,
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        inset: 0,
                        zIndex: -1,
                        borderRadius: MIT_RADII.sm,
                        bgcolor:
                          activeItem === 'contacto'
                            ? MIT_COLORS.crimsonDark
                            : MIT_COLORS.cobaltDark,
                        transform: 'scaleX(0)',
                        transformOrigin: 'left center',
                        transition: `transform 300ms ${MIT_MOTION.ease}`,
                      },
                      '&:hover': {
                        '&::before': { transform: 'scaleX(1)' },
                      },
                    }}
                  >
                    {t('header.contactCta')}
                  </MuiButton>
                </Box>
              </>
            ) : (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <LanguageSelect
                  currentLang={currentLang}
                  groupLabel={t('header.languageGroup')}
                  onSelect={(code) => void i18n.changeLanguage(code)}
                  compact
                />

                <IconButton
                  onClick={() => setDrawerOpen((prev) => !prev)}
                  aria-label={drawerOpen ? t('header.closeMenu') : t('header.toggleMenu')}
                  aria-expanded={drawerOpen}
                  sx={{
                    color: MIT_COLORS.white,
                    bgcolor: drawerOpen ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                    borderRadius: MIT_RADII.sm,
                    width: 44,
                    height: 44,
                    transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                    '&:hover': {
                      bgcolor: 'rgba(255, 255, 255, 0.08)',
                    },
                  }}
                >
                  {drawerOpen ? <CloseRoundedIcon /> : <MenuRoundedIcon />}
                </IconButton>
              </Box>
            )}
          </Toolbar>
        </Container>
        <ScrollProgressBar />
      </AppBar>

      {isMobile && (
        <Drawer
          anchor="right"
          open={drawerOpen}
          onClose={() => setDrawerOpen(false)}
          ModalProps={{ keepMounted: true }}
          transitionDuration={{ enter: 240, exit: 190 }}
          sx={{
            '& .MuiDrawer-paper': {
              width: { xs: '100%', sm: 370 },
              maxWidth: '100vw',
              bgcolor: MIT_COLORS.navyDeep,
              color: MIT_COLORS.textOnDark,
              p: 3,
              display: 'flex',
              flexDirection: 'column',
              borderLeft: `1px solid ${MIT_COLORS.borderDark}`,
              willChange: 'transform',
              contain: 'layout style paint',
            },
          }}
        >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            pb: 2.25,
            borderBottom: `1px solid ${MIT_COLORS.borderDark}`,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
            <Box
              component="img"
              src={`${process.env.PUBLIC_URL}/Logo.png`}
              alt={t('header.logoAlt')}
              width={40}
              height={40}
              decoding="async"
              sx={{ height: 40, width: 'auto', objectFit: 'contain' }}
            />
            <Typography
              sx={{
                fontFamily: MIT_FONTS.display,
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: MIT_COLORS.white,
                fontSize: '1.05rem',
              }}
            >
              MIT TAMPICO
            </Typography>
          </Box>
          <IconButton
            onClick={() => setDrawerOpen(false)}
            aria-label={t('header.closeMenu')}
            sx={{
              color: MIT_COLORS.textOnDark,
              border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
              borderRadius: MIT_RADII.sm,
              width: 44,
              height: 44,
            }}
          >
            <CloseRoundedIcon />
          </IconButton>
        </Box>

        <List disablePadding sx={{ mt: 2, flex: 1 }}>
          {navItems.map((item) => (
            <React.Fragment key={item.id}>
              <ListItemButton
                component="a"
                href={`#${item.id}`}
                onClick={(e) => {
                  if (item.subItems) {
                    e.preventDefault();
                    setMobileServicesOpen((prev) => !prev);
                  } else {
                    handleLinkClick(e, item.id);
                  }
                }}
                sx={{
                  py: 1.5,
                  px: 1.5,
                  borderRadius: MIT_RADII.sm,
                  mb: 0.5,
                  color: activeItem === item.id ? MIT_COLORS.white : MIT_COLORS.textOnDarkMuted,
                  bgcolor:
                    activeItem === item.id ? 'rgba(255, 255, 255, 0.08)' : 'transparent',
                }}
              >
                <ListItemText
                  primary={t(item.labelKey)}
                  slotProps={{
                    primary: {
                      sx: {
                        fontFamily: MIT_FONTS.display,
                        fontWeight: 700,
                        fontSize: '1.08rem',
                      },
                    },
                  }}
                />
                {item.subItems && (
                  <KeyboardArrowDownRoundedIcon
                    aria-hidden="true"
                    sx={{
                      transform: mobileServicesOpen ? 'rotate(180deg)' : 'none',
                      transition: `transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                    }}
                  />
                )}
              </ListItemButton>

              {item.subItems && (
                <Collapse in={mobileServicesOpen} timeout="auto" unmountOnExit>
                  <List disablePadding sx={{ pl: 2, pb: 1.5 }}>
                    {item.subItems.map((sub) => {
                      const divTheme = DIVISION_THEMES[sub.division];
                      return (
                        <ListItemButton
                          key={sub.id}
                          component="a"
                          href={`#${sub.id}`}
                          onClick={(e) => handleLinkClick(e, sub.id)}
                          sx={{
                            py: 1.15,
                            px: 1.5,
                            borderRadius: MIT_RADII.xs,
                            gap: 1.5,
                          }}
                        >
                          <Box
                            aria-hidden="true"
                            sx={{
                              width: 7,
                              height: 7,
                              borderRadius: '50%',
                              bgcolor: divTheme.accentOnDark,
                              flexShrink: 0,
                            }}
                          />
                          <ListItemText
                            primary={t(sub.labelKey)}
                            secondary={t(sub.descKey)}
                            slotProps={{
                              primary: {
                                sx: {
                                  fontFamily: MIT_FONTS.display,
                                  fontWeight: 600,
                                  fontSize: '0.96rem',
                                  color: MIT_COLORS.white,
                                },
                              },
                              secondary: {
                                sx: {
                                  fontSize: '0.8rem',
                                  color: MIT_COLORS.textOnDarkMuted,
                                },
                              },
                            }}
                          />
                        </ListItemButton>
                      );
                    })}
                  </List>
                </Collapse>
              )}
            </React.Fragment>
          ))}
        </List>

        <Box sx={{ pt: 2.5, borderTop: `1px solid ${MIT_COLORS.borderDark}` }}>
          <MuiButton
            component="a"
            href="#contacto"
            fullWidth
            onClick={(e) => handleLinkClick(e, 'contacto')}
            sx={{
              py: 1.4,
              borderRadius: MIT_RADII.sm,
              bgcolor: MIT_COLORS.cobalt,
              color: MIT_COLORS.white,
              fontWeight: 700,
              fontSize: '0.95rem',
              mb: 2.25,
              '&:hover': { bgcolor: MIT_COLORS.cobaltDark },
            }}
          >
            {t('header.contactCta')}
          </MuiButton>

          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.85 }}>
            <Typography
              sx={{
                fontSize: '0.76rem',
                color: MIT_COLORS.textOnDarkMuted,
                fontWeight: 600,
              }}
            >
              {t('header.directLine')}
            </Typography>
            <Link
              href={CONTACT_INFO.phone1Href}
              underline="hover"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                color: MIT_COLORS.white,
                fontSize: '0.92rem',
                fontWeight: 600,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              <PhoneOutlinedIcon sx={{ fontSize: 16 }} aria-hidden="true" />
              {CONTACT_INFO.phone1Display}
            </Link>
            <Link
              href={CONTACT_INFO.phone2Href}
              underline="hover"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                color: MIT_COLORS.textOnDarkMuted,
                fontSize: '0.9rem',
                fontWeight: 500,
                fontVariantNumeric: 'tabular-nums',
              }}
            >
              <PhoneOutlinedIcon sx={{ fontSize: 16 }} aria-hidden="true" />
              {CONTACT_INFO.phone2Display}
            </Link>
          </Box>
        </Box>
      </Drawer>
      )}
    </>
  );
};

export default Header;
