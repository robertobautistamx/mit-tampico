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
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import CookieOutlinedIcon from '@mui/icons-material/CookieOutlined';
import LinkRoundedIcon from '@mui/icons-material/LinkRounded';
import PersonOutlineRoundedIcon from '@mui/icons-material/PersonOutlineRounded';
import EditNoteRoundedIcon from '@mui/icons-material/EditNoteRounded';
import MailOutlineRoundedIcon from '@mui/icons-material/MailOutlineRounded';
import NavigateNextRoundedIcon from '@mui/icons-material/NavigateNextRounded';
import { useAppTranslation } from '../../i18n/translate';
import Button from '../../components/buttons/Button';
import { navigateToSection } from '../../utils/navigation';
import { CONTACT_INFO, MIT_COLORS, MIT_FONTS, MIT_MOTION } from '../../theme/tokens';

const SECTION_IDS = [
  'introduccion',
  'recopilacion',
  'uso',
  'proteccion',
  'cookies',
  'enlaces',
  'derechos',
  'cambios',
  'privacidad-contacto',
] as const;

const PoliticaPrivacidad: React.FC = () => {
  const { t } = useAppTranslation();
  const [activeSection, setActiveSection] = useState<string>('introduccion');

  const sections = useMemo(
    () => [
      { id: 'introduccion', label: t('privacy.navIntro'), icon: <InfoOutlinedIcon fontSize="small" aria-hidden="true" /> },
      { id: 'recopilacion', label: t('privacy.navCollect'), icon: <VisibilityOutlinedIcon fontSize="small" aria-hidden="true" /> },
      { id: 'uso', label: t('privacy.navUse'), icon: <ShieldOutlinedIcon fontSize="small" aria-hidden="true" /> },
      { id: 'proteccion', label: t('privacy.navProtection'), icon: <ShieldOutlinedIcon fontSize="small" aria-hidden="true" /> },
      { id: 'cookies', label: t('privacy.navCookies'), icon: <CookieOutlinedIcon fontSize="small" aria-hidden="true" /> },
      { id: 'enlaces', label: t('privacy.navLinks'), icon: <LinkRoundedIcon fontSize="small" aria-hidden="true" /> },
      { id: 'derechos', label: t('privacy.navRights'), icon: <PersonOutlineRoundedIcon fontSize="small" aria-hidden="true" /> },
      { id: 'cambios', label: t('privacy.navChanges'), icon: <EditNoteRoundedIcon fontSize="small" aria-hidden="true" /> },
      { id: 'privacidad-contacto', label: t('privacy.navContact'), icon: <MailOutlineRoundedIcon fontSize="small" aria-hidden="true" /> },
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
    <Box sx={{ bgcolor: MIT_COLORS.white, minHeight: '100vh', pb: 10 }}>
      {/* Clean Architectural Dark Header (No blurred stock image) */}
      <Box
        sx={{
          bgcolor: MIT_COLORS.navy,
          color: MIT_COLORS.textOnDark,
          pt: { xs: 13, md: 15 },
          pb: { xs: 5, md: 7 },
          borderBottom: `1px solid ${MIT_COLORS.borderDark}`,
          backgroundImage: 'linear-gradient(160deg, #061E38 0%, #041427 100%)',
        }}
      >
        <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 4, md: 5 } }}>
          <Breadcrumbs
            separator={
              <NavigateNextRoundedIcon
                fontSize="small"
                sx={{ color: MIT_COLORS.textOnDarkMuted }}
                aria-hidden="true"
              />
            }
            sx={{ mb: 3 }}
          >
            <Link
              href="#inicio"
              underline="hover"
              onClick={(e) => navigateToSection(e, 'inicio')}
              sx={{ color: MIT_COLORS.textOnDarkMuted, fontSize: '0.86rem' }}
            >
              {t('privacy.breadcrumbHome')}
            </Link>
            <Typography sx={{ color: MIT_COLORS.white, fontWeight: 600, fontSize: '0.86rem' }}>
              {t('privacy.breadcrumbCurrent')}
            </Typography>
          </Breadcrumbs>

          <Typography
            component="h1"
            sx={{
              fontFamily: MIT_FONTS.display,
              fontSize: { xs: '2rem', md: '3rem' },
              fontWeight: 700,
              color: MIT_COLORS.white,
              lineHeight: 1.1,
            }}
          >
            {t('privacy.heroPre')}{' '}
            <Box component="span" sx={{ color: MIT_COLORS.cobaltBright }}>
              {t('privacy.heroHighlight')}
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
                {t('privacy.sidebarTitle')}
              </Typography>

              <List
                disablePadding
                sx={{
                  display: 'flex',
                  flexDirection: { xs: 'row', lg: 'column' },
                  overflowX: { xs: 'auto', lg: 'visible' },
                  gap: { xs: 0.75, lg: 0.25 },
                  pb: { xs: 1.5, lg: 0 },
                  borderLeft: { lg: `1px solid ${MIT_COLORS.border}` },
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
                        py: 1,
                        px: 1.75,
                        flexShrink: 0,
                        borderLeft: {
                          xs: 'none',
                          lg: `2px solid ${isActive ? MIT_COLORS.cobalt : 'transparent'}`,
                        },
                        borderBottom: {
                          xs: `2px solid ${isActive ? MIT_COLORS.cobalt : 'transparent'}`,
                          lg: 'none',
                        },
                        ml: { lg: '-1px' },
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
              <Box component="section" id="introduccion" sx={sectionBlockSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <InfoOutlinedIcon aria-hidden="true" /> {t('privacy.introTitle')}
                </Typography>
                <Typography sx={{ ...bodyTextSx, mb: 0 }}>{t('privacy.introText')}</Typography>
              </Box>

              <Box component="section" id="recopilacion" sx={sectionBlockSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <VisibilityOutlinedIcon aria-hidden="true" /> {t('privacy.collectTitle')}
                </Typography>
                <Typography sx={bodyTextSx}>{t('privacy.collectIntro')}</Typography>
                <Box
                  component="ul"
                  sx={{ pl: 2.5, mb: 2, color: MIT_COLORS.slate, maxWidth: '72ch', '& li': { mb: 0.75, lineHeight: 1.65 } }}
                >
                  <li>{t('privacy.collectChannel1')}</li>
                  <li>{t('privacy.collectChannel2')}</li>
                  <li>{t('privacy.collectChannel3')}</li>
                </Box>
                <Typography sx={bodyTextSx}>{t('privacy.collectFieldsIntro')}</Typography>
                <Box
                  component="ul"
                  sx={{ pl: 2.5, mb: 2, color: MIT_COLORS.slate, maxWidth: '72ch', '& li': { mb: 0.75, lineHeight: 1.65 } }}
                >
                  <li>
                    <strong>{t('privacy.collectField1Label')}</strong> {t('privacy.collectField1Desc')}
                  </li>
                  <li>
                    <strong>{t('privacy.collectField2Label')}</strong> {t('privacy.collectField2Desc')}
                  </li>
                  <li>
                    <strong>{t('privacy.collectField3Label')}</strong> {t('privacy.collectField3Desc')}
                  </li>
                  <li>
                    <strong>{t('privacy.collectField4Label')}</strong> {t('privacy.collectField4Desc')}
                  </li>
                </Box>
                <Typography sx={{ ...bodyTextSx, mb: 0 }}>
                  <strong>{t('privacy.collectNoteLabel')}</strong> {t('privacy.collectNoteText')}
                </Typography>
              </Box>

              <Box component="section" id="uso" sx={sectionBlockSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <ShieldOutlinedIcon aria-hidden="true" /> {t('privacy.useTitle')}
                </Typography>
                <Typography sx={bodyTextSx}>{t('privacy.useIntro')}</Typography>
                <Box
                  component="ul"
                  sx={{ pl: 2.5, mb: 2, color: MIT_COLORS.slate, maxWidth: '72ch', '& li': { mb: 0.75, lineHeight: 1.65 } }}
                >
                  <li>{t('privacy.useItem1')}</li>
                  <li>{t('privacy.useItem2')}</li>
                  <li>{t('privacy.useItem3')}</li>
                  <li>{t('privacy.useItem4')}</li>
                </Box>
                <Typography sx={{ ...bodyTextSx, mb: 0 }}>
                  <strong>{t('privacy.useNoteLabel')}</strong> {t('privacy.useNoteText')}
                </Typography>
              </Box>

              <Box component="section" id="proteccion" sx={sectionBlockSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <ShieldOutlinedIcon aria-hidden="true" /> {t('privacy.protectionTitle')}
                </Typography>
                <Typography sx={bodyTextSx}>{t('privacy.protectionIntro')}</Typography>
                <Box
                  component="ul"
                  sx={{ pl: 2.5, mb: 2, color: MIT_COLORS.slate, maxWidth: '72ch', '& li': { mb: 0.75, lineHeight: 1.65 } }}
                >
                  <li>{t('privacy.protectionItem1')}</li>
                  <li>{t('privacy.protectionItem2')}</li>
                  <li>{t('privacy.protectionItem3')}</li>
                </Box>
                <Typography sx={{ ...bodyTextSx, mb: 0 }}>{t('privacy.protectionOutro')}</Typography>
              </Box>

              <Box component="section" id="cookies" sx={sectionBlockSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <CookieOutlinedIcon aria-hidden="true" /> {t('privacy.cookiesTitle')}
                </Typography>
                <Typography sx={bodyTextSx}>{t('privacy.cookiesP1')}</Typography>
                <Typography sx={{ ...bodyTextSx, mb: 0 }}>{t('privacy.cookiesP2')}</Typography>
              </Box>

              <Box component="section" id="enlaces" sx={sectionBlockSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <LinkRoundedIcon aria-hidden="true" /> {t('privacy.linksTitle')}
                </Typography>
                <Typography sx={bodyTextSx}>{t('privacy.linksP1')}</Typography>
                <Typography sx={{ ...bodyTextSx, mb: 0 }}>{t('privacy.linksP2')}</Typography>
              </Box>

              <Box component="section" id="derechos" sx={sectionBlockSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <PersonOutlineRoundedIcon aria-hidden="true" /> {t('privacy.rightsTitle')}
                </Typography>
                <Typography sx={bodyTextSx}>{t('privacy.rightsIntro')}</Typography>
                <Box
                  component="ul"
                  sx={{ pl: 2.5, mb: 2, color: MIT_COLORS.slate, maxWidth: '72ch', '& li': { mb: 0.75, lineHeight: 1.65 } }}
                >
                  <li>{t('privacy.rightsItem1')}</li>
                  <li>{t('privacy.rightsItem2')}</li>
                  <li>{t('privacy.rightsItem3')}</li>
                  <li>{t('privacy.rightsItem4')}</li>
                </Box>
                <Typography sx={{ ...bodyTextSx, mb: 0 }}>{t('privacy.rightsOutro')}</Typography>
              </Box>

              <Box component="section" id="cambios" sx={sectionBlockSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <EditNoteRoundedIcon aria-hidden="true" /> {t('privacy.changesTitle')}
                </Typography>
                <Typography sx={{ ...bodyTextSx, mb: 0 }}>{t('privacy.changesText')}</Typography>
              </Box>

              <Box component="section" id="privacidad-contacto" sx={{ ...sectionBlockSx, borderBottom: 'none' }}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <MailOutlineRoundedIcon aria-hidden="true" /> {t('privacy.contactTitle')}
                </Typography>
                <Typography sx={bodyTextSx}>{t('privacy.contactIntro')}</Typography>

                <Box
                  sx={{
                    bgcolor: MIT_COLORS.mineral,
                    border: `1px solid ${MIT_COLORS.border}`,
                    borderLeft: `3px solid ${MIT_COLORS.cobalt}`,
                    borderRadius: '4px',
                    p: 3,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 0.75,
                    maxWidth: 560,
                  }}
                >
                  <Typography
                    sx={{ fontFamily: MIT_FONTS.display, fontWeight: 700, color: MIT_COLORS.ink, fontSize: '1.05rem' }}
                  >
                    {t('common.siteTitle')}
                  </Typography>
                  <Typography sx={{ fontSize: '0.86rem', color: MIT_COLORS.slate }}>
                    {t('privacy.contactEmailLabel')}
                  </Typography>
                  <Link
                    href={`mailto:${CONTACT_INFO.email}`}
                    sx={{ color: MIT_COLORS.cobalt, fontWeight: 600, wordBreak: 'break-all' }}
                  >
                    {CONTACT_INFO.email}
                  </Link>
                  <Typography sx={{ fontSize: '0.86rem', color: MIT_COLORS.slate, mt: 0.75 }}>
                    {t('privacy.contactPhoneLabel')}
                  </Typography>
                  <Typography sx={{ color: MIT_COLORS.ink, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
                    {CONTACT_INFO.phone1Display} / {CONTACT_INFO.phone2Display}
                  </Typography>
                </Box>

                <Box sx={{ mt: 4, display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                  <Button
                    variant="outlineDark"
                    href="#inicio"
                    onClick={(e) => navigateToSection(e, 'inicio')}
                  >
                    {t('common.backHome')}
                  </Button>
                  <Button
                    variant="primary"
                    href="#contacto"
                    onClick={(e) => navigateToSection(e, 'contacto')}
                  >
                    {t('common.goToContact')}
                  </Button>
                </Box>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default PoliticaPrivacidad;
