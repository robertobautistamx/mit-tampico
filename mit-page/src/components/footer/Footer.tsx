import React from 'react';
import { Box, Container, Grid, IconButton, Link, Tooltip, Typography } from '@mui/material';
import { useAppTranslation } from '../../i18n/translate';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '../icons/SocialIcons';
import { navigateToSection } from '../../utils/navigation';
import { CONTACT_INFO, MIT_COLORS, MIT_FONTS, MIT_MOTION } from '../../theme/tokens';

const Footer: React.FC = () => {
  const { t } = useAppTranslation();

  const footerLinkSx = {
    color: MIT_COLORS.textOnDarkMuted,
    textDecoration: 'none',
    display: 'inline-block',
    mb: 1.1,
    fontSize: '0.92rem',
    transition: `color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
    '&:hover': {
      color: MIT_COLORS.white,
      transform: 'translateX(3px)',
    },
  };

  const socialBtnSx = {
    width: 40,
    height: 40,
    borderRadius: '4px',
    bgcolor: 'rgba(255, 255, 255, 0.05)',
    border: `1px solid ${MIT_COLORS.borderDark}`,
    color: MIT_COLORS.textOnDarkMuted,
    transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, border-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
    '&:hover': {
      bgcolor: MIT_COLORS.cobalt,
      borderColor: MIT_COLORS.cobalt,
      color: MIT_COLORS.white,
    },
  };

  const headingSx = {
    fontFamily: MIT_FONTS.display,
    color: MIT_COLORS.white,
    fontSize: '0.95rem',
    fontWeight: 700,
    mb: 2.25,
    letterSpacing: '0.02em',
  };

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: MIT_COLORS.navyDeep,
        color: MIT_COLORS.textOnDarkMuted,
        pt: { xs: 7, md: 9 },
        pb: 4.5,
        borderTop: `1px solid ${MIT_COLORS.borderDark}`,
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 2.5, sm: 4, md: 5 } }}>
        <Grid container spacing={{ xs: 4.5, md: 5 }} sx={{ mb: 6 }}>
          {/* Brand Column */}
          <Grid size={{ xs: 12, lg: 4 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <Box
                component="img"
                src="/Logo-Transparente-Illustrator.png"
                alt={t('header.logoAlt')}
                width={42}
                height={48}
                sx={{ height: 46, width: 'auto', objectFit: 'contain' }}
              />
              <Box>
                <Typography
                  sx={{
                    fontFamily: MIT_FONTS.display,
                    fontSize: '1.15rem',
                    fontWeight: 700,
                    color: MIT_COLORS.white,
                    lineHeight: 1.2,
                  }}
                >
                  {t('footer.companyName')}
                </Typography>
                <Typography
                  sx={{
                    color: MIT_COLORS.cobaltBright,
                    fontSize: '0.78rem',
                    fontWeight: 600,
                    letterSpacing: '0.04em',
                    mt: 0.25,
                  }}
                >
                  {t('footer.companyCity')}
                </Typography>
              </Box>
            </Box>

            <Typography sx={{ color: MIT_COLORS.textOnDark, fontWeight: 500, fontSize: '0.92rem', mb: 1.5 }}>
              {t('footer.tagline')}
            </Typography>

            <Typography sx={{ fontSize: '0.88rem', lineHeight: 1.7, mb: 2.5 }}>
              <Box component="strong" sx={{ color: MIT_COLORS.white }}>
                {t('footer.scheduleLabel')}
              </Box>
              <br />
              {t('footer.scheduleValue')}
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton
                component="a"
                href={CONTACT_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                sx={socialBtnSx}
              >
                <FacebookIcon />
              </IconButton>
              <Tooltip title={t('footer.comingSoon')}>
                <IconButton
                  onClick={(e) => e.preventDefault()}
                  aria-label={`Instagram (${t('footer.comingSoon')})`}
                  sx={socialBtnSx}
                >
                  <InstagramIcon />
                </IconButton>
              </Tooltip>
              <IconButton
                component="a"
                href={CONTACT_INFO.phone1Wa}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                sx={socialBtnSx}
              >
                <WhatsAppIcon />
              </IconButton>
            </Box>
          </Grid>

          {/* Services Divisions Column */}
          <Grid size={{ xs: 12, sm: 6, lg: 2.5 }}>
            <Typography component="h2" sx={headingSx}>
              {t('footer.servicesHeading')}
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              {[
                { id: 'servicio-refrigeracion', label: t('header.refrigeracion') },
                { id: 'servicio-electricidad', label: t('header.electricidad') },
                { id: 'servicio-sistemas', label: t('header.sistemas') },
              ].map((lnk) => (
                <Link
                  key={lnk.id}
                  href={`#${lnk.id}`}
                  onClick={(e) => navigateToSection(e, lnk.id)}
                  sx={footerLinkSx}
                >
                  {lnk.label}
                </Link>
              ))}
            </Box>
          </Grid>

          {/* Navigation Column */}
          <Grid size={{ xs: 12, sm: 6, lg: 2 }}>
            <Typography component="h2" sx={headingSx}>
              {t('footer.linksHeading')}
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              {[
                { id: 'inicio', label: t('footer.linkHome') },
                { id: 'acerca', label: t('footer.linkAbout') },
                { id: 'servicios', label: t('footer.linkServices') },
                { id: 'proyectos', label: t('footer.linkProjects') },
                { id: 'contacto', label: t('footer.linkContact') },
              ].map((lnk) => (
                <Link
                  key={lnk.id}
                  href={`#${lnk.id}`}
                  onClick={(e) => navigateToSection(e, lnk.id)}
                  sx={footerLinkSx}
                >
                  {lnk.label}
                </Link>
              ))}
            </Box>
          </Grid>

          {/* Direct Contact Column */}
          <Grid size={{ xs: 12, lg: 3.5 }}>
            <Typography component="h2" sx={headingSx}>
              {t('footer.contactHeading')}
            </Typography>
            <Typography sx={{ fontSize: '0.88rem', lineHeight: 1.7, mb: 1.5 }}>
              <Box component="strong" sx={{ color: MIT_COLORS.white }}>
                {t('footer.addressLabel')}
              </Box>{' '}
              {t('footer.addressValue')}
            </Typography>
            <Typography sx={{ fontSize: '0.88rem', lineHeight: 1.7, mb: 1.5 }}>
              <Box component="strong" sx={{ color: MIT_COLORS.white }}>
                {t('footer.emailLabel')}
              </Box>{' '}
              <Link
                href={`mailto:${CONTACT_INFO.email}`}
                underline="hover"
                sx={{
                  color: MIT_COLORS.textOnDarkMuted,
                  wordBreak: 'break-word',
                  '&:hover': { color: MIT_COLORS.white },
                }}
              >
                {CONTACT_INFO.email}
              </Link>
            </Typography>
            <Typography sx={{ fontSize: '0.88rem', lineHeight: 1.7 }}>
              <Box component="strong" sx={{ color: MIT_COLORS.white }}>
                {t('footer.phoneLabel')}
              </Box>{' '}
              <Link
                href={CONTACT_INFO.phone1Href}
                underline="hover"
                sx={{
                  color: MIT_COLORS.textOnDarkMuted,
                  fontVariantNumeric: 'tabular-nums',
                  '&:hover': { color: MIT_COLORS.white },
                }}
              >
                {CONTACT_INFO.phone1Display}
              </Link>
              <br />
              <Box component="strong" sx={{ color: MIT_COLORS.white }}>
                {t('footer.phoneLabel')}
              </Box>{' '}
              <Link
                href={CONTACT_INFO.phone2Href}
                underline="hover"
                sx={{
                  color: MIT_COLORS.textOnDarkMuted,
                  fontVariantNumeric: 'tabular-nums',
                  '&:hover': { color: MIT_COLORS.white },
                }}
              >
                {CONTACT_INFO.phone2Display}
              </Link>
            </Typography>
          </Grid>
        </Grid>

        <Box
          sx={{
            borderTop: `1px solid ${MIT_COLORS.borderDark}`,
            pt: 3,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
            fontSize: '0.84rem',
          }}
        >
          <Typography sx={{ fontSize: '0.84rem', color: MIT_COLORS.textOnDarkMuted }}>
            © {new Date().getFullYear()} {t('footer.rights')}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, flexWrap: 'wrap' }}>
            <Link
              href="#privacidad"
              onClick={(e) => navigateToSection(e, 'privacidad')}
              sx={{
                color: MIT_COLORS.textOnDarkMuted,
                textDecoration: 'none',
                fontSize: '0.84rem',
                '&:hover': { color: MIT_COLORS.white },
              }}
            >
              {t('footer.privacy')}
            </Link>
            <Box component="span" aria-hidden="true" sx={{ opacity: 0.4 }}>
              |
            </Box>
            <Typography component="span" sx={{ fontSize: '0.82rem', color: MIT_COLORS.textOnDarkMuted }}>
              Design by robertobautistamx
            </Typography>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
