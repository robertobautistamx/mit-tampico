import React, { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Breadcrumbs,
  Container,
  Grid,
  Link,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
} from '@mui/material';
import GavelRoundedIcon from '@mui/icons-material/GavelRounded';
import BuildOutlinedIcon from '@mui/icons-material/BuildOutlined';
import EventAvailableOutlinedIcon from '@mui/icons-material/EventAvailableOutlined';
import VerifiedUserOutlinedIcon from '@mui/icons-material/VerifiedUserOutlined';
import CopyrightRoundedIcon from '@mui/icons-material/CopyrightRounded';
import LinkRoundedIcon from '@mui/icons-material/LinkRounded';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import NavigateNextRoundedIcon from '@mui/icons-material/NavigateNextRounded';
import { useAppTranslation } from '../../i18n/translate';
import Button from '../../components/buttons/Button';
import { navigateToSection } from '../../utils/navigation';
import { CONTACT_INFO, MIT_COLORS, MIT_FONTS, MIT_MOTION, MIT_RADII } from '../../theme/tokens';

const SECTION_IDS = [
  'aceptacion',
  'alcance',
  'solicitudes',
  'uso-sitio',
  'propiedad',
  'terceros',
  'responsabilidad',
  'terminos-contacto',
] as const;

const TerminosCondiciones: React.FC = () => {
  const { t } = useAppTranslation();
  const [activeSection, setActiveSection] = useState<string>('aceptacion');

  const sections = useMemo(
    () => [
      { id: 'aceptacion', label: t('terms.navAcceptance'), icon: <GavelRoundedIcon fontSize="small" aria-hidden="true" /> },
      { id: 'alcance', label: t('terms.navScope'), icon: <BuildOutlinedIcon fontSize="small" aria-hidden="true" /> },
      { id: 'solicitudes', label: t('terms.navRequests'), icon: <EventAvailableOutlinedIcon fontSize="small" aria-hidden="true" /> },
      { id: 'uso-sitio', label: t('terms.navSiteUse'), icon: <VerifiedUserOutlinedIcon fontSize="small" aria-hidden="true" /> },
      { id: 'propiedad', label: t('terms.navIp'), icon: <CopyrightRoundedIcon fontSize="small" aria-hidden="true" /> },
      { id: 'terceros', label: t('terms.navThirdParty'), icon: <LinkRoundedIcon fontSize="small" aria-hidden="true" /> },
      { id: 'responsabilidad', label: t('terms.navLiability'), icon: <InfoOutlinedIcon fontSize="small" aria-hidden="true" /> },
      { id: 'terminos-contacto', label: t('terms.navContact'), icon: <MailOutlineRoundedIcon fontSize="small" aria-hidden="true" /> },
    ],
    [t],
  );

  useEffect(() => {
    let ticking = false;

    const updateActive = () => {
      const scrollPosition = window.scrollY + 130;
      for (const secId of SECTION_IDS) {
        const el = document.getElementById(secId);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(secId);
            break;
          }
        }
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActive);
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToInternalSection = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const offsetPosition = el.getBoundingClientRect().top + window.scrollY - 96;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  const sectionBlockSx = {
    py: { xs: 3.5, md: 4.5 },
    borderBottom: `1px solid ${MIT_COLORS.border}`,
    scrollMarginTop: '104px',
  };

  const sectionTitleSx = {
    display: 'flex',
    alignItems: 'center',
    gap: 1.25,
    fontFamily: MIT_FONTS.display,
    fontSize: { xs: '1.25rem', md: '1.4rem' },
    fontWeight: 700,
    color: MIT_COLORS.ink,
    mb: 2,
    '& svg': { color: MIT_COLORS.cobalt },
  };

  const bodyTextSx = {
    color: MIT_COLORS.slate,
    fontSize: '0.98rem',
    lineHeight: 1.78,
    mb: 2,
    maxWidth: '72ch',
  };

  return (
    <Box sx={{ bgcolor: MIT_COLORS.white, flex: 1, pb: 10 }}>
      <Box
        sx={{
          bgcolor: MIT_COLORS.navyDeep,
          color: MIT_COLORS.textOnDark,
          pt: { xs: 10.5, md: 12.5 },
          pb: { xs: 4, md: 5.5 },
          backgroundImage:
            'radial-gradient(ellipse 65% 60% at 85% 20%, rgba(0, 87, 184, 0.24) 0%, transparent 65%), linear-gradient(138deg, #041427 0%, #072244 55%, #0C3262 100%)',
        }}
      >
        <Container maxWidth="xl" sx={{ px: { xs: 2.25, sm: 4, md: 5 } }}>
          <Breadcrumbs
            separator={
              <NavigateNextRoundedIcon
                fontSize="small"
                sx={{ color: MIT_COLORS.textOnDarkMuted }}
                aria-hidden="true"
              />
            }
            sx={{ mb: 2 }}
          >
            <Link
              href="#inicio"
              underline="hover"
              onClick={(e) => navigateToSection(e, 'inicio')}
              sx={{ color: MIT_COLORS.textOnDarkMuted, fontSize: '0.88rem' }}
            >
              {t('terms.breadcrumbHome')}
            </Link>
            <Typography sx={{ color: MIT_COLORS.white, fontWeight: 600, fontSize: '0.88rem' }}>
              {t('terms.breadcrumbCurrent')}
            </Typography>
          </Breadcrumbs>

          <Typography
            component="h1"
            sx={{
              fontFamily: MIT_FONTS.display,
              fontSize: { xs: '1.95rem', sm: '2.55rem', md: '3rem' },
              fontWeight: 800,
              letterSpacing: '-0.034em',
              color: MIT_COLORS.white,
              lineHeight: 1.08,
            }}
          >
            {t('terms.heroPre')}{' '}
            <Box component="span" sx={{ color: MIT_COLORS.cobaltBright }}>
              {t('terms.heroHighlight')}
            </Box>
          </Typography>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 4, md: 5 }, pt: { xs: 4, md: 6 } }}>
        <Grid container spacing={{ xs: 4, lg: 6 }}>
          <Grid size={{ xs: 12, lg: 3.5 }}>
            <Box sx={{ position: { lg: 'sticky' }, top: { lg: 100 } }}>
              <Typography
                sx={{
                  fontFamily: MIT_FONTS.display,
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: MIT_COLORS.slate,
                  mb: 1.5,
                }}
              >
                {t('terms.sidebarTitle')}
              </Typography>

              <List
                disablePadding
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'row', lg: 'column' },
                  overflowX: { xs: 'auto', lg: 'visible' },
                  gap: { xs: 0.75, lg: 0.5 },
                  pb: { xs: 1.5, lg: 0 },
                }}
              >
                {sections.map((sec) => {
                  const isActive = activeSection === sec.id;
                  return (
                    <ListItemButton
                      key={sec.id}
                      component="a"
                      href={`#${sec.id}`}
                      onClick={(e) => scrollToInternalSection(e, sec.id)}
                      sx={{
                        py: 1.05,
                        px: 1.75,
                        flexShrink: 0,
                        borderRadius: MIT_RADII.sm,
                        bgcolor: isActive ? MIT_COLORS.cobaltSoft : 'transparent',
                        color: isActive ? MIT_COLORS.cobalt : MIT_COLORS.slate,
                        transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
                        '&:hover': {
                          bgcolor: MIT_COLORS.mineral,
                          color: MIT_COLORS.ink,
                        },
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 30, color: 'inherit' }}>{sec.icon}</ListItemIcon>
                      <ListItemText
                        primary={sec.label}
                        slotProps={{
                          primary: {
                            sx: {
                              fontSize: '0.88rem',
                              fontWeight: isActive ? 700 : 500,
                              whiteSpace: 'nowrap',
                            },
                          },
                        }}
                      />
                    </ListItemButton>
                  );
                })}
              </List>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, lg: 8.5 }}>
            <Box sx={{ borderTop: `1px solid ${MIT_COLORS.border}` }}>
              <Box id="aceptacion" sx={sectionBlockSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <GavelRoundedIcon aria-hidden="true" /> {t('terms.acceptanceTitle')}
                </Typography>
                <Typography sx={bodyTextSx}>{t('terms.acceptanceP1')}</Typography>
                <Typography sx={{ ...bodyTextSx, mb: 0 }}>{t('terms.acceptanceP2')}</Typography>
              </Box>

              <Box id="alcance" sx={sectionBlockSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <BuildOutlinedIcon aria-hidden="true" /> {t('terms.scopeTitle')}
                </Typography>
                <Typography sx={bodyTextSx}>{t('terms.scopeIntro')}</Typography>
                <Box component="ul" sx={{ pl: 2.5, mb: 2, color: MIT_COLORS.slate, lineHeight: 1.85 }}>
                  <li>{t('terms.scopeItem1')}</li>
                  <li>{t('terms.scopeItem2')}</li>
                  <li>{t('terms.scopeItem3')}</li>
                </Box>
                <Typography sx={{ ...bodyTextSx, mb: 0 }}>{t('terms.scopeCoverage')}</Typography>
              </Box>

              <Box id="solicitudes" sx={sectionBlockSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <EventAvailableOutlinedIcon aria-hidden="true" /> {t('terms.requestsTitle')}
                </Typography>
                <Typography sx={bodyTextSx}>{t('terms.requestsP1')}</Typography>
                <Typography sx={{ ...bodyTextSx, mb: 0 }}>{t('terms.requestsP2')}</Typography>
              </Box>

              <Box id="uso-sitio" sx={sectionBlockSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <VerifiedUserOutlinedIcon aria-hidden="true" /> {t('terms.siteUseTitle')}
                </Typography>
                <Typography sx={bodyTextSx}>{t('terms.siteUseIntro')}</Typography>
                <Box component="ul" sx={{ pl: 2.5, mb: 0, color: MIT_COLORS.slate, lineHeight: 1.85 }}>
                  <li>{t('terms.siteUseItem1')}</li>
                  <li>{t('terms.siteUseItem2')}</li>
                  <li>{t('terms.siteUseItem3')}</li>
                </Box>
              </Box>

              <Box id="propiedad" sx={sectionBlockSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <CopyrightRoundedIcon aria-hidden="true" /> {t('terms.ipTitle')}
                </Typography>
                <Typography sx={{ ...bodyTextSx, mb: 0 }}>{t('terms.ipText')}</Typography>
              </Box>

              <Box id="terceros" sx={sectionBlockSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <LinkRoundedIcon aria-hidden="true" /> {t('terms.thirdPartyTitle')}
                </Typography>
                <Typography sx={{ ...bodyTextSx, mb: 0 }}>{t('terms.thirdPartyText')}</Typography>
              </Box>

              <Box id="responsabilidad" sx={sectionBlockSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <InfoOutlinedIcon aria-hidden="true" /> {t('terms.liabilityTitle')}
                </Typography>
                <Typography sx={bodyTextSx}>{t('terms.liabilityP1')}</Typography>
                <Typography sx={{ ...bodyTextSx, mb: 0 }}>{t('terms.liabilityP2')}</Typography>
              </Box>

              <Box id="terminos-contacto" sx={sectionBlockSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <MailOutlineRoundedIcon aria-hidden="true" /> {t('terms.contactTitle')}
                </Typography>
                <Typography sx={bodyTextSx}>{t('terms.contactChanges')}</Typography>
                <Typography sx={bodyTextSx}>{t('terms.contactIntro')}</Typography>
                <Box
                  sx={{
                    p: 2.5,
                    bgcolor: MIT_COLORS.mineral,
                    border: `1px solid ${MIT_COLORS.border}`,
                    borderRadius: MIT_RADII.sm,
                    maxWidth: '72ch',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 1.25,
                  }}
                >
                  <Typography sx={{ fontSize: '0.95rem', color: MIT_COLORS.ink }}>
                    <strong>{t('terms.contactEmailLabel')}</strong>{' '}
                    <Link href={`mailto:${CONTACT_INFO.email}`} sx={{ color: MIT_COLORS.cobalt, fontWeight: 600 }}>
                      {CONTACT_INFO.email}
                    </Link>
                  </Typography>
                  <Typography sx={{ fontSize: '0.95rem', color: MIT_COLORS.ink }}>
                    <strong>{t('terms.contactPhoneLabel')}</strong>{' '}
                    <Link href={CONTACT_INFO.phone1Href} sx={{ color: MIT_COLORS.cobalt, fontWeight: 600 }}>
                      {CONTACT_INFO.phone1Display}
                    </Link>{' '}
                    /{' '}
                    <Link href={CONTACT_INFO.phone2Href} sx={{ color: MIT_COLORS.cobalt, fontWeight: 600 }}>
                      {CONTACT_INFO.phone2Display}
                    </Link>
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Box sx={{ mt: 5, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <Button variant="primary" onClick={() => navigateToSection(null, 'inicio')}>
                {t('common.backHome')}
              </Button>
              <Button variant="outline" onClick={() => navigateToSection(null, 'privacidad')}>
                {t('privacy.breadcrumbCurrent')}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default TerminosCondiciones;
