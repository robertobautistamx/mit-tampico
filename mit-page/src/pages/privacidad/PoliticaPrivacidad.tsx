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
  Paper,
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
      { id: 'introduccion', label: t('privacy.navIntro'), icon: <InfoOutlinedIcon fontSize="small" /> },
      { id: 'recopilacion', label: t('privacy.navCollect'), icon: <VisibilityOutlinedIcon fontSize="small" /> },
      { id: 'uso', label: t('privacy.navUse'), icon: <ShieldOutlinedIcon fontSize="small" /> },
      { id: 'proteccion', label: t('privacy.navProtection'), icon: <ShieldOutlinedIcon fontSize="small" /> },
      { id: 'cookies', label: t('privacy.navCookies'), icon: <CookieOutlinedIcon fontSize="small" /> },
      { id: 'enlaces', label: t('privacy.navLinks'), icon: <LinkRoundedIcon fontSize="small" /> },
      { id: 'derechos', label: t('privacy.navRights'), icon: <PersonOutlineRoundedIcon fontSize="small" /> },
      { id: 'cambios', label: t('privacy.navChanges'), icon: <EditNoteRoundedIcon fontSize="small" /> },
      { id: 'privacidad-contacto', label: t('privacy.navContact'), icon: <MailOutlineRoundedIcon fontSize="small" /> },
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
      const offsetPosition = el.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  const sectionCardSx = {
    p: { xs: 3, md: 4.5 },
    borderRadius: 4,
    border: '1px solid #E2E8F0',
    bgcolor: '#FFFFFF',
    scrollMarginTop: '110px',
  };

  const sectionTitleSx = {
    display: 'flex',
    alignItems: 'center',
    gap: 1.25,
    fontSize: { xs: '1.2rem', md: '1.35rem' },
    fontWeight: 800,
    color: '#0F172A',
    pb: 1.5,
    mb: 2,
    borderBottom: '1px solid #F1F5F9',
    '& svg': { color: '#2563EB' },
  };

  const bodyTextSx = {
    color: '#475569',
    fontSize: '0.96rem',
    lineHeight: 1.75,
    mb: 2,
  };

  return (
    <Box sx={{ bgcolor: '#F8FAFC', minHeight: '100vh', pb: 10 }}>
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          minHeight: 240,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          pt: 13,
          pb: 5,
          px: 3,
          overflow: 'hidden',
        }}
      >
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage:
              'linear-gradient(rgba(15,23,42,0.78), rgba(15,23,42,0.92)), url("https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'blur(4px) brightness(0.65)',
            transform: 'scale(1.06)',
            zIndex: 1,
          }}
        />
        <Typography
          component="h1"
          sx={{
            position: 'relative',
            zIndex: 2,
            fontSize: { xs: '1.85rem', md: '2.5rem' },
            fontWeight: 800,
            color: '#FFFFFF',
          }}
        >
          {t('privacy.heroPre')}{' '}
          <Box
            component="span"
            sx={{
              backgroundImage: 'linear-gradient(90deg, #22D3EE 0%, #60A5FA 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            {t('privacy.heroHighlight')}
          </Box>
        </Typography>
      </Box>

      <Container maxWidth="lg" sx={{ pt: 3.5 }}>
        <Breadcrumbs
          separator={<NavigateNextRoundedIcon fontSize="small" />}
          sx={{ mb: 3, fontSize: '0.88rem' }}
        >
          <Link
            href="#inicio"
            underline="hover"
            color="text.secondary"
            onClick={(e) => navigateToSection(e, 'inicio')}
          >
            {t('privacy.breadcrumbHome')}
          </Link>
          <Typography sx={{ color: 'text.primary', fontWeight: 600, fontSize: '0.88rem' }}>
            {t('privacy.breadcrumbCurrent')}
          </Typography>
        </Breadcrumbs>

        <Grid container spacing={4}>
          <Grid size={{ xs: 12, lg: 3.5 }}>
            <Box sx={{ position: { lg: 'sticky' }, top: { lg: 105 } }}>
              <Typography
                sx={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                  color: '#64748B',
                  mb: 1,
                  pl: 1,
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
                  gap: 0.5,
                  pb: { xs: 1, lg: 0 },
                }}
              >
                {sections.map((sec) => {
                  const isActive = activeSection === sec.id;
                  return (
                    <ListItemButton
                      key={sec.id}
                      onClick={(e) => scrollToInternalSection(e, sec.id)}
                      sx={{
                        borderRadius: 2,
                        py: 1,
                        px: 1.5,
                        flexShrink: 0,
                        bgcolor: isActive ? 'rgba(37, 99, 235, 0.08)' : 'transparent',
                        color: isActive ? '#2563EB' : '#64748B',
                        '&:hover': {
                          bgcolor: 'rgba(37, 99, 235, 0.05)',
                          color: '#2563EB',
                        },
                      }}
                    >
                      <ListItemIcon sx={{ minWidth: 32, color: 'inherit' }}>{sec.icon}</ListItemIcon>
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
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <Paper component="section" id="introduccion" elevation={0} sx={sectionCardSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <InfoOutlinedIcon /> {t('privacy.introTitle')}
                </Typography>
                <Typography sx={{ ...bodyTextSx, mb: 0 }}>{t('privacy.introText')}</Typography>
              </Paper>

              <Paper component="section" id="recopilacion" elevation={0} sx={sectionCardSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <VisibilityOutlinedIcon /> {t('privacy.collectTitle')}
                </Typography>
                <Typography sx={bodyTextSx}>{t('privacy.collectIntro')}</Typography>
                <Box component="ul" sx={{ pl: 2.5, mb: 2, color: '#475569', '& li': { mb: 0.75 } }}>
                  <li>{t('privacy.collectChannel1')}</li>
                  <li>{t('privacy.collectChannel2')}</li>
                  <li>{t('privacy.collectChannel3')}</li>
                </Box>
                <Typography sx={bodyTextSx}>{t('privacy.collectFieldsIntro')}</Typography>
                <Box component="ul" sx={{ pl: 2.5, mb: 2, color: '#475569', '& li': { mb: 0.75 } }}>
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
              </Paper>

              <Paper component="section" id="uso" elevation={0} sx={sectionCardSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <ShieldOutlinedIcon /> {t('privacy.useTitle')}
                </Typography>
                <Typography sx={bodyTextSx}>{t('privacy.useIntro')}</Typography>
                <Box component="ul" sx={{ pl: 2.5, mb: 2, color: '#475569', '& li': { mb: 0.75 } }}>
                  <li>{t('privacy.useItem1')}</li>
                  <li>{t('privacy.useItem2')}</li>
                  <li>{t('privacy.useItem3')}</li>
                  <li>{t('privacy.useItem4')}</li>
                </Box>
                <Typography sx={{ ...bodyTextSx, mb: 0 }}>
                  <strong>{t('privacy.useNoteLabel')}</strong> {t('privacy.useNoteText')}
                </Typography>
              </Paper>

              <Paper component="section" id="proteccion" elevation={0} sx={sectionCardSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <ShieldOutlinedIcon /> {t('privacy.protectionTitle')}
                </Typography>
                <Typography sx={bodyTextSx}>{t('privacy.protectionIntro')}</Typography>
                <Box component="ul" sx={{ pl: 2.5, mb: 2, color: '#475569', '& li': { mb: 0.75 } }}>
                  <li>{t('privacy.protectionItem1')}</li>
                  <li>{t('privacy.protectionItem2')}</li>
                  <li>{t('privacy.protectionItem3')}</li>
                </Box>
                <Typography sx={{ ...bodyTextSx, mb: 0 }}>{t('privacy.protectionOutro')}</Typography>
              </Paper>

              <Paper component="section" id="cookies" elevation={0} sx={sectionCardSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <CookieOutlinedIcon /> {t('privacy.cookiesTitle')}
                </Typography>
                <Typography sx={bodyTextSx}>{t('privacy.cookiesP1')}</Typography>
                <Typography sx={{ ...bodyTextSx, mb: 0 }}>{t('privacy.cookiesP2')}</Typography>
              </Paper>

              <Paper component="section" id="enlaces" elevation={0} sx={sectionCardSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <LinkRoundedIcon /> {t('privacy.linksTitle')}
                </Typography>
                <Typography sx={bodyTextSx}>{t('privacy.linksP1')}</Typography>
                <Typography sx={{ ...bodyTextSx, mb: 0 }}>{t('privacy.linksP2')}</Typography>
              </Paper>

              <Paper component="section" id="derechos" elevation={0} sx={sectionCardSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <PersonOutlineRoundedIcon /> {t('privacy.rightsTitle')}
                </Typography>
                <Typography sx={bodyTextSx}>{t('privacy.rightsIntro')}</Typography>
                <Box component="ul" sx={{ pl: 2.5, mb: 2, color: '#475569', '& li': { mb: 0.75 } }}>
                  <li>{t('privacy.rightsItem1')}</li>
                  <li>{t('privacy.rightsItem2')}</li>
                  <li>{t('privacy.rightsItem3')}</li>
                  <li>{t('privacy.rightsItem4')}</li>
                </Box>
                <Typography sx={{ ...bodyTextSx, mb: 0 }}>{t('privacy.rightsOutro')}</Typography>
              </Paper>

              <Paper component="section" id="cambios" elevation={0} sx={sectionCardSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <EditNoteRoundedIcon /> {t('privacy.changesTitle')}
                </Typography>
                <Typography sx={{ ...bodyTextSx, mb: 0 }}>{t('privacy.changesText')}</Typography>
              </Paper>

              <Paper component="section" id="privacidad-contacto" elevation={0} sx={sectionCardSx}>
                <Typography component="h2" sx={sectionTitleSx}>
                  <MailOutlineRoundedIcon /> {t('privacy.contactTitle')}
                </Typography>
                <Typography sx={bodyTextSx}>{t('privacy.contactIntro')}</Typography>

                <Box
                  sx={{
                    bgcolor: 'rgba(37, 99, 235, 0.03)',
                    border: '1px dashed rgba(37, 99, 235, 0.28)',
                    borderRadius: 3,
                    p: 2.5,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 0.75,
                  }}
                >
                  <Typography sx={{ fontWeight: 700, color: '#1E293B', fontSize: '1.05rem' }}>
                    {t('common.siteTitle')}
                  </Typography>
                  <Typography sx={{ fontSize: '0.9rem', color: '#64748B' }}>
                    {t('privacy.contactEmailLabel')}
                  </Typography>
                  <Link
                    href="mailto:serv.integralestampico@outlook.com"
                    sx={{ color: '#2563EB', fontWeight: 600, wordBreak: 'break-all' }}
                  >
                    serv.integralestampico@outlook.com
                  </Link>
                  <Typography sx={{ fontSize: '0.9rem', color: '#64748B', mt: 0.5 }}>
                    {t('privacy.contactPhoneLabel')}
                  </Typography>
                  <Typography sx={{ color: '#1E293B', fontWeight: 600 }}>
                    +52 833 147 4478 / +52 833 382 1860
                  </Typography>
                </Box>

                <Box sx={{ mt: 3.5, display: 'flex', gap: 2, flexWrap: 'wrap' }}>
                  <Button
                    variant="secondary"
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
              </Paper>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};

export default PoliticaPrivacidad;
