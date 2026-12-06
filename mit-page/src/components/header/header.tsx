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
import ArrowOutwardRoundedIcon from '@mui/icons-material/ArrowOutwardRounded';
import PhoneOutlinedIcon from '@mui/icons-material/PhoneOutlined';
import { useAppTranslation } from '../../i18n/translate';
import { navItems, NavItem } from './header.data';
import { isFullPageHash, navigateToSection } from '../../utils/navigation';
import { MIT_EASE, ScrollProgressBar } from '../motion/Reveal';
import { CONTACT_INFO, DIVISION_THEMES, MIT_COLORS, MIT_FONTS, MIT_MOTION } from '../../theme/tokens';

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
        else if (hash === '#privacidad') setActiveItem('');
        else setActiveItem('servicios');
        ticking = false;
        return;
      }

      const sectionIds = ['inicio', 'acerca', 'servicios', 'proyectos', 'contacto'];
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
          bgcolor: isScrolled ? 'rgba(4, 20, 39, 0.94)' : 'rgba(6, 30, 56, 0.72)',
          backdropFilter: 'blur(14px)',
          borderBottom: `1px solid ${isScrolled ? MIT_COLORS.borderDarkStrong : MIT_COLORS.borderDark}`,
          transition: `background-color ${MIT_MOTION.base} ${MIT_MOTION.ease}, border-color ${MIT_MOTION.base} ${MIT_MOTION.ease}`,
        }}
      >
        <Container maxWidth="xl" sx={{ px: { xs: 1.5, sm: 3, md: 5 } }}>
          <Toolbar
            disableGutters
            sx={{
              minHeight: { xs: 64, md: isScrolled ? 68 : 76 },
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
                gap: { xs: 1, sm: 1.5 },
                textDecoration: 'none',
                flexShrink: 0,
              }}
            >
              <Box
                component="img"
                src="/Logo-Transparente-Illustrator.png"
                alt={t('header.logoAlt')}
                width={38}
                height={42}
                sx={{ height: { xs: 32, sm: 36, md: 40 }, width: 'auto', objectFit: 'contain' }}
              />
              <Typography
                component="span"
                sx={{
                  fontFamily: MIT_FONTS.display,
                  fontSize: { xs: '0.9rem', sm: '1.04rem', md: '1.12rem' },
                  fontWeight: 700,
                  letterSpacing: '0.02em',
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
                            borderRadius: '4px',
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
                              layoutId="mit-nav-active-indicator"
                              transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                              sx={{
                                position: 'absolute',
                                bottom: 2,
                                left: 16,
                                right: 16,
                                height: 2,
                                bgcolor: MIT_COLORS.crimsonBright,
                              }}
                            />
                          )}
                        </MuiButton>

                        <AnimatePresence>
                          {item.subItems && isOpen && (
                            <Box
                              component={motion.div}
                              role="menu"
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 8 }}
                              transition={{ duration: 0.2, ease: MIT_EASE }}
                              sx={{
                                position: 'absolute',
                                top: '100%',
                                left: 0,
                                pt: 1.25,
                                zIndex: 1400,
                              }}
                            >
                              <Box
                                sx={{
                                  minWidth: 315,
                                  bgcolor: MIT_COLORS.white,
                                  border: `1px solid ${MIT_COLORS.border}`,
                                  borderRadius: '4px',
                                  boxShadow: '0 24px 52px rgba(4, 20, 39, 0.34)',
                                  overflow: 'hidden',
                                }}
                              >
                                {item.subItems.map((sub, idx) => {
                                  const divTheme = DIVISION_THEMES[sub.division];
                                  return (
                                    <ListItemButton
                                      key={sub.id}
                                      role="menuitem"
                                      component="a"
                                      href={`#${sub.id}`}
                                      onClick={(e) => handleLinkClick(e, sub.id)}
                                      sx={{
                                        py: 1.6,
                                        px: 2.25,
                                        display: 'flex',
                                        alignItems: 'flex-start',
                                        gap: 1.5,
                                        borderBottom:
                                          idx < item.subItems!.length - 1
                                            ? `1px solid ${MIT_COLORS.border}`
                                            : 'none',
                                        transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                                        '&:hover': {
                                          bgcolor: MIT_COLORS.mineral,
                                          '& .sub-arrow': {
                                            opacity: 1,
                                            transform: 'translate(3px, -3px)',
                                          },
                                        },
                                      }}
                                    >
                                      <Box
                                        aria-hidden="true"
                                        sx={{
                                          width: 4,
                                          height: 36,
                                          bgcolor: divTheme.accent,
                                          flexShrink: 0,
                                          mt: 0.25,
                                        }}
                                      />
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
                                            fontSize: '0.78rem',
                                            color: MIT_COLORS.slate,
                                            mt: 0.25,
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
                                          mt: 0.35,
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
                  <Box
                    role="group"
                    aria-label={t('header.languageGroup')}
                    sx={{
                      display: 'inline-flex',
                      border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                      borderRadius: '4px',
                      overflow: 'hidden',
                    }}
                  >
                    {(['es', 'en'] as const).map((lng) => {
                      const active = currentLang === lng;
                      return (
                        <MuiButton
                          key={lng}
                          size="small"
                          aria-pressed={active}
                          onClick={() => void i18n.changeLanguage(lng)}
                          sx={{
                            minWidth: 38,
                            px: 1.1,
                            py: 0.55,
                            borderRadius: 0,
                            fontSize: '0.74rem',
                            fontWeight: 700,
                            color: active ? MIT_COLORS.white : MIT_COLORS.textOnDarkMuted,
                            bgcolor: active ? MIT_COLORS.cobalt : 'transparent',
                            '&:hover': {
                              bgcolor: active
                                ? MIT_COLORS.cobaltDark
                                : 'rgba(255, 255, 255, 0.08)',
                              color: MIT_COLORS.white,
                            },
                          }}
                        >
                          {lng.toUpperCase()}
                        </MuiButton>
                      );
                    })}
                  </Box>

                  <MuiButton
                    component="a"
                    href="#contacto"
                    onClick={(e) => handleLinkClick(e, 'contacto')}
                    sx={{
                      position: 'relative',
                      overflow: 'hidden',
                      zIndex: 0,
                      px: 2.5,
                      py: 0.9,
                      borderRadius: '4px',
                      fontWeight: 600,
                      fontSize: '0.9rem',
                      color: MIT_COLORS.white,
                      bgcolor: activeItem === 'contacto' ? MIT_COLORS.crimson : MIT_COLORS.cobalt,
                      border: `1px solid ${
                        activeItem === 'contacto' ? MIT_COLORS.crimson : MIT_COLORS.cobalt
                      }`,
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        inset: 0,
                        zIndex: -1,
                        bgcolor:
                          activeItem === 'contacto'
                            ? MIT_COLORS.crimsonDark
                            : MIT_COLORS.cobaltDark,
                        transform: 'scaleX(0)',
                        transformOrigin: 'left center',
                        transition: `transform 280ms ${MIT_MOTION.ease}`,
                      },
                      '&:hover': {
                        transform: 'translateY(-1px)',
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
                <Box
                  role="group"
                  aria-label={t('header.languageGroup')}
                  sx={{
                    display: 'inline-flex',
                    border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                    borderRadius: '4px',
                    overflow: 'hidden',
                  }}
                >
                  {(['es', 'en'] as const).map((lng) => {
                    const active = currentLang === lng;
                    return (
                      <MuiButton
                        key={lng}
                        size="small"
                        aria-pressed={active}
                        onClick={() => void i18n.changeLanguage(lng)}
                        sx={{
                          minWidth: 34,
                          px: 0.85,
                          py: 0.45,
                          borderRadius: 0,
                          fontSize: '0.72rem',
                          fontWeight: 700,
                          color: active ? MIT_COLORS.white : MIT_COLORS.textOnDarkMuted,
                          bgcolor: active ? MIT_COLORS.cobalt : 'transparent',
                        }}
                      >
                        {lng.toUpperCase()}
                      </MuiButton>
                    );
                  })}
                </Box>

                <IconButton
                  onClick={() => setDrawerOpen((prev) => !prev)}
                  aria-label={drawerOpen ? t('header.closeMenu') : t('header.toggleMenu')}
                  aria-expanded={drawerOpen}
                  sx={{
                    color: MIT_COLORS.white,
                    border: `1px solid ${MIT_COLORS.borderDarkStrong}`,
                    borderRadius: '4px',
                    width: 44,
                    height: 44,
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

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sx={{
          '& .MuiDrawer-paper': {
            width: { xs: '100%', sm: 360 },
            maxWidth: '100vw',
            bgcolor: MIT_COLORS.navyDeep,
            color: MIT_COLORS.textOnDark,
            p: 3,
            display: 'flex',
            flexDirection: 'column',
            borderLeft: `1px solid ${MIT_COLORS.borderDark}`,
          },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            pb: 2,
            borderBottom: `1px solid ${MIT_COLORS.borderDark}`,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
            <Box
              component="img"
              src="/Logo-Transparente-Illustrator.png"
              alt={t('header.logoAlt')}
              width={32}
              height={36}
              sx={{ height: 34, width: 'auto' }}
            />
            <Typography
              sx={{
                fontFamily: MIT_FONTS.display,
                fontWeight: 700,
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
              borderRadius: '4px',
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
                  px: 1,
                  borderBottom: `1px solid ${MIT_COLORS.borderDark}`,
                }}
              >
                <ListItemText
                  primary={t(item.labelKey)}
                  slotProps={{
                    primary: {
                      sx: {
                        fontFamily: MIT_FONTS.display,
                        fontWeight: 700,
                        fontSize: '1.15rem',
                        color: activeItem === item.id ? MIT_COLORS.cobaltBright : MIT_COLORS.white,
                      },
                    },
                  }}
                />
                {item.subItems && (
                  <KeyboardArrowDownRoundedIcon
                    aria-hidden="true"
                    sx={{
                      color: MIT_COLORS.textOnDarkMuted,
                      transform: mobileServicesOpen ? 'rotate(180deg)' : 'none',
                      transition: `transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                    }}
                  />
                )}
              </ListItemButton>

              {item.subItems && (
                <Collapse in={mobileServicesOpen} timeout="auto" unmountOnExit>
                  <List
                    disablePadding
                    sx={{
                      pl: 1.5,
                      py: 0.75,
                      borderBottom: `1px solid ${MIT_COLORS.borderDark}`,
                      bgcolor: 'rgba(255,255,255,0.02)',
                    }}
                  >
                    {item.subItems.map((sub) => {
                      const divTheme = DIVISION_THEMES[sub.division];
                      return (
                        <ListItemButton
                          key={sub.id}
                          component="a"
                          href={`#${sub.id}`}
                          onClick={(e) => handleLinkClick(e, sub.id)}
                          sx={{ py: 1.15, px: 1.25, gap: 1.25 }}
                        >
                          <Box
                            aria-hidden="true"
                            sx={{ width: 3, height: 22, bgcolor: divTheme.accentOnDark, flexShrink: 0 }}
                          />
                          <ListItemText
                            primary={t(sub.labelKey)}
                            secondary={t(sub.descKey)}
                            slotProps={{
                              primary: {
                                sx: {
                                  fontFamily: MIT_FONTS.display,
                                  fontSize: '0.96rem',
                                  fontWeight: 600,
                                  color: MIT_COLORS.textOnDark,
                                },
                              },
                              secondary: {
                                sx: {
                                  fontSize: '0.78rem',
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

        <Box sx={{ pt: 2.5, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Box
            sx={{
              p: 1.75,
              border: `1px solid ${MIT_COLORS.borderDark}`,
              borderRadius: '4px',
              bgcolor: MIT_COLORS.navy,
            }}
          >
            <Typography sx={{ fontSize: '0.76rem', color: MIT_COLORS.textOnDarkMuted, mb: 0.75 }}>
              {t('header.directLine')}
            </Typography>
            <Link
              href={CONTACT_INFO.phone1Href}
              underline="none"
              sx={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 1,
                color: MIT_COLORS.white,
                fontFamily: MIT_FONTS.display,
                fontWeight: 600,
                fontSize: '0.98rem',
              }}
            >
              <PhoneOutlinedIcon sx={{ fontSize: 18, color: MIT_COLORS.cobaltBright }} aria-hidden="true" />
              {CONTACT_INFO.phone1Display}
            </Link>
          </Box>

          <MuiButton
            fullWidth
            variant="contained"
            component="a"
            href="#contacto"
            onClick={(e) => handleLinkClick(e, 'contacto')}
            sx={{
              py: 1.4,
              bgcolor: MIT_COLORS.cobalt,
              color: MIT_COLORS.white,
              fontWeight: 700,
              fontSize: '0.98rem',
              '&:hover': { bgcolor: MIT_COLORS.cobaltDark },
            }}
          >
            {t('header.contactCta')}
          </MuiButton>
        </Box>
      </Drawer>
    </>
  );
};

export default Header;
