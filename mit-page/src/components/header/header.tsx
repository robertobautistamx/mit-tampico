import React, { useEffect, useState } from 'react';
import {
  AppBar,
  Box,
  Button as MuiButton,
  ButtonGroup,
  Collapse,
  Container,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemText,
  Paper,
  Toolbar,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import MenuRoundedIcon from '@mui/icons-material/MenuRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import { useAppTranslation } from '../../i18n/translate';
import { navItems, NavItem } from './header.data';
import { isFullPageHash, navigateToSection } from '../../utils/navigation';

const Header: React.FC = () => {
  const { t, i18n } = useAppTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('lg'));

  const [isScrolled, setIsScrolled] = useState(false);
  const [activeItem, setActiveItem] = useState<string>('inicio');
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);

  const currentLang = i18n.language.startsWith('en') ? 'en' : 'es';

  useEffect(() => {
    let ticking = false;

    const updateOnScroll = () => {
      setIsScrolled(window.scrollY > 20);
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
          if (rect.top <= 150 && rect.bottom >= 150) {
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

  const handleLinkClick = (e: React.MouseEvent<HTMLElement>, id: string) => {
    navigateToSection(e, id);
    setHoveredMenu(null);
    setDrawerOpen(false);
  };

  return (
    <>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          bgcolor: isScrolled ? 'rgba(11, 15, 25, 0.92)' : 'rgba(11, 15, 25, 0.72)',
          backdropFilter: 'blur(14px)',
          borderBottom: isScrolled
            ? '1px solid rgba(255, 255, 255, 0.08)'
            : '1px solid rgba(255, 255, 255, 0.04)',
          transition: 'background-color 0.25s ease, border-color 0.25s ease',
        }}
      >
        <Container maxWidth="lg">
          <Toolbar disableGutters sx={{ minHeight: { xs: 70, md: 78 }, justifyContent: 'space-between' }}>
            <Box
              component="a"
              href="#inicio"
              onClick={(e) => handleLinkClick(e, 'inicio')}
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1.5,
                textDecoration: 'none',
              }}
            >
              <Box
                component="img"
                src="/Logo-Transparente-Illustrator.png"
                alt={t('header.logoAlt')}
                sx={{ height: 42, width: 'auto', objectFit: 'contain' }}
              />
              <Typography sx={{ fontSize: '1.15rem', letterSpacing: '0.03em' }}>
                <Box component="span" sx={{ color: '#3B82F6', fontWeight: 800 }}>
                  MIT
                </Box>{' '}
                <Box component="span" sx={{ color: '#F8FAFC', fontWeight: 600 }}>
                  TAMPICO
                </Box>
              </Typography>
            </Box>

            {!isMobile ? (
              <>
                <Box component="nav" sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  {navItems.map((item: NavItem) => {
                    const isActive = activeItem === item.id;
                    const isOpen = hoveredMenu === item.id;

                    return (
                      <Box
                        key={item.id}
                        onMouseEnter={() => item.subItems && setHoveredMenu(item.id)}
                        onMouseLeave={() => item.subItems && setHoveredMenu(null)}
                        sx={{ position: 'relative' }}
                      >
                        <MuiButton
                          component="a"
                          href={`#${item.id}`}
                          onClick={(e) => handleLinkClick(e, item.id)}
                          endIcon={
                            item.subItems ? (
                              <KeyboardArrowDownRoundedIcon
                                sx={{
                                  transition: 'transform 0.2s ease',
                                  transform: isOpen ? 'rotate(180deg)' : 'none',
                                }}
                              />
                            ) : undefined
                          }
                          sx={{
                            color: isActive ? '#60A5FA' : '#E2E8F0',
                            fontWeight: 700,
                            fontSize: '0.84rem',
                            letterSpacing: '0.06em',
                            px: 1.75,
                            py: 1,
                            position: 'relative',
                            '&::after': {
                              content: '""',
                              position: 'absolute',
                              bottom: 4,
                              left: '50%',
                              width: isActive ? '70%' : 0,
                              height: 2,
                              borderRadius: 2,
                              background: 'linear-gradient(90deg, #60A5FA 0%, #2563EB 100%)',
                              transform: 'translateX(-50%)',
                              transition: 'width 0.25s ease',
                            },
                            '&:hover': {
                              color: '#FFFFFF',
                              bgcolor: 'transparent',
                              '&::after': { width: '70%' },
                            },
                          }}
                        >
                          {t(item.labelKey)}
                        </MuiButton>

                        {item.subItems && isOpen && (
                          <Paper
                            elevation={8}
                            sx={{
                              position: 'absolute',
                              top: '100%',
                              left: 0,
                              minWidth: 220,
                              py: 1,
                              borderRadius: 2.5,
                              bgcolor: '#FFFFFF',
                              border: '1px solid #E2E8F0',
                              zIndex: 1400,
                            }}
                          >
                            {item.subItems.map((sub) => (
                              <ListItemButton
                                key={sub.id}
                                component="a"
                                href={`#${sub.id}`}
                                onClick={(e) => handleLinkClick(e, sub.id)}
                                sx={{
                                  py: 1,
                                  px: 2.25,
                                  color: '#1E293B',
                                  fontWeight: 600,
                                  fontSize: '0.9rem',
                                  '&:hover': {
                                    bgcolor: '#EFF6FF',
                                    color: '#2563EB',
                                  },
                                }}
                              >
                                {t(sub.labelKey)}
                              </ListItemButton>
                            ))}
                          </Paper>
                        )}
                      </Box>
                    );
                  })}
                </Box>

                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.75 }}>
                  <ButtonGroup size="small" variant="outlined">
                    <MuiButton
                      onClick={() => void i18n.changeLanguage('es')}
                      sx={{
                        minWidth: 38,
                        py: 0.4,
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: '#F8FAFC',
                        borderColor: 'rgba(148,163,184,0.35)',
                        bgcolor: currentLang === 'es' ? '#2563EB' : 'transparent',
                        '&:hover': {
                          bgcolor: currentLang === 'es' ? '#1D4ED8' : 'rgba(255,255,255,0.08)',
                          borderColor: 'rgba(148,163,184,0.5)',
                        },
                      }}
                    >
                      ES
                    </MuiButton>
                    <MuiButton
                      onClick={() => void i18n.changeLanguage('en')}
                      sx={{
                        minWidth: 38,
                        py: 0.4,
                        fontSize: '0.75rem',
                        fontWeight: 700,
                        color: '#F8FAFC',
                        borderColor: 'rgba(148,163,184,0.35)',
                        bgcolor: currentLang === 'en' ? '#2563EB' : 'transparent',
                        '&:hover': {
                          bgcolor: currentLang === 'en' ? '#1D4ED8' : 'rgba(255,255,255,0.08)',
                          borderColor: 'rgba(148,163,184,0.5)',
                        },
                      }}
                    >
                      EN
                    </MuiButton>
                  </ButtonGroup>

                  <MuiButton
                    component="a"
                    href="#contacto"
                    onClick={(e) => handleLinkClick(e, 'contacto')}
                    sx={{
                      px: 2.5,
                      py: 0.9,
                      borderRadius: 50,
                      fontWeight: 700,
                      fontSize: '0.9rem',
                      color: '#FFFFFF',
                      background:
                        activeItem === 'contacto'
                          ? 'linear-gradient(135deg, #1D4ED8 0%, #1E40AF 100%)'
                          : 'linear-gradient(135deg, #2563EB 0%, #3B82F6 100%)',
                      boxShadow: '0 4px 14px rgba(37, 99, 235, 0.35)',
                      '&:hover': {
                        background: 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 100%)',
                        transform: 'translateY(-1px)',
                      },
                    }}
                  >
                    {t('header.contactCta')}
                  </MuiButton>
                </Box>
              </>
            ) : (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <ButtonGroup size="small" variant="outlined">
                  <MuiButton
                    onClick={() => void i18n.changeLanguage('es')}
                    sx={{
                      minWidth: 34,
                      px: 0.75,
                      py: 0.3,
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: '#F8FAFC',
                      borderColor: 'rgba(148,163,184,0.35)',
                      bgcolor: currentLang === 'es' ? '#2563EB' : 'transparent',
                    }}
                  >
                    ES
                  </MuiButton>
                  <MuiButton
                    onClick={() => void i18n.changeLanguage('en')}
                    sx={{
                      minWidth: 34,
                      px: 0.75,
                      py: 0.3,
                      fontSize: '0.72rem',
                      fontWeight: 700,
                      color: '#F8FAFC',
                      borderColor: 'rgba(148,163,184,0.35)',
                      bgcolor: currentLang === 'en' ? '#2563EB' : 'transparent',
                    }}
                  >
                    EN
                  </MuiButton>
                </ButtonGroup>

                <IconButton
                  onClick={() => setDrawerOpen(true)}
                  aria-label={t('header.toggleMenu')}
                  sx={{ color: '#F8FAFC' }}
                >
                  <MenuRoundedIcon fontSize="medium" />
                </IconButton>
              </Box>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        sx={{
          '& .MuiDrawer-paper': {
            width: 290,
            bgcolor: '#0B0F19',
            color: '#F8FAFC',
            p: 2.5,
          },
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography sx={{ fontWeight: 800, color: '#60A5FA', letterSpacing: '0.05em' }}>
            MIT TAMPICO
          </Typography>
          <IconButton onClick={() => setDrawerOpen(false)} sx={{ color: '#94A3B8' }}>
            <CloseRoundedIcon />
          </IconButton>
        </Box>

        <List disablePadding>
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
                sx={{ borderRadius: 2, mb: 0.5 }}
              >
                <ListItemText
                  primary={t(item.labelKey)}
                  slotProps={{
                    primary: {
                      sx: {
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        color: activeItem === item.id ? '#60A5FA' : '#F8FAFC',
                      },
                    },
                  }}
                />
                {item.subItems && (
                  <KeyboardArrowDownRoundedIcon
                    sx={{
                      color: '#94A3B8',
                      transform: mobileServicesOpen ? 'rotate(180deg)' : 'none',
                      transition: 'transform 0.2s',
                    }}
                  />
                )}
              </ListItemButton>

              {item.subItems && (
                <Collapse in={mobileServicesOpen} timeout="auto" unmountOnExit>
                  <List disablePadding sx={{ pl: 2, mb: 1 }}>
                    {item.subItems.map((sub) => (
                      <ListItemButton
                        key={sub.id}
                        component="a"
                        href={`#${sub.id}`}
                        onClick={(e) => handleLinkClick(e, sub.id)}
                        sx={{ borderRadius: 2, py: 0.75 }}
                      >
                        <ListItemText
                          primary={t(sub.labelKey)}
                          slotProps={{
                            primary: { sx: { fontSize: '0.88rem', color: '#CBD5E1' } },
                          }}
                        />
                      </ListItemButton>
                    ))}
                  </List>
                </Collapse>
              )}
            </React.Fragment>
          ))}
        </List>

        <Box sx={{ mt: 'auto', pt: 2 }}>
          <MuiButton
            fullWidth
            variant="contained"
            component="a"
            href="#contacto"
            onClick={(e) => handleLinkClick(e, 'contacto')}
            sx={{ py: 1.25, borderRadius: 2.5, fontWeight: 700 }}
          >
            {t('header.contactCta')}
          </MuiButton>
        </Box>
      </Drawer>
    </>
  );
};

export default Header;
