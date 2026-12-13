import React from 'react';
import { Box, Container, Grid, IconButton, Link, Tooltip, Typography } from '@mui/material';
import { useAppTranslation } from '../../i18n/translate';
import { useCmsContent } from '../../context/CmsContext';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '../icons/SocialIcons';
import Reveal from '../motion/Reveal';
import { navigateToSection } from '../../utils/navigation';
import { CONTACT_INFO, MIT_COLORS, MIT_FONTS, MIT_MOTION, MIT_RADII } from '../../theme/tokens';

const Footer: React.FC = () => {
  const { t } = useAppTranslation();
  const { contactOverrides } = useCmsContent();

  const email = contactOverrides.email || CONTACT_INFO.email;
  const phone1Display = contactOverrides.phone1Display || CONTACT_INFO.phone1Display;
  const phone1Href = contactOverrides.phone1Href || CONTACT_INFO.phone1Href;
  const phone2Display = contactOverrides.phone2Display || CONTACT_INFO.phone2Display;
  const phone2Href = contactOverrides.phone2Href || CONTACT_INFO.phone2Href;
  const whatsappUrl = contactOverrides.whatsappUrl || CONTACT_INFO.phone1Wa;
  const facebookUrl = contactOverrides.facebookUrl || CONTACT_INFO.facebookUrl;

  const footerLinkSx = {
    color: MIT_COLORS.textOnDarkMuted,
    textDecoration: 'none',
    display: 'inline-block',
    mb: 1.15,
    fontSize: '0.92rem',
    letterSpacing: '0.006em',
    transition: `color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
    '&:hover': {
      color: MIT_COLORS.white,
      textDecoration: 'underline',
      textDecorationColor: MIT_COLORS.cobaltBright,
      transform: 'translateX(3px)',
    },
  };

  const socialBtnSx = {
    width: 40,
    height: 40,
    borderRadius: MIT_RADII.xs,
    bgcolor: 'rgba(255, 255, 255, 0.06)',
    border: `1px solid ${MIT_COLORS.borderDark}`,
    color: MIT_COLORS.textOnDarkMuted,
    transition: `background-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, border-color ${MIT_MOTION.fast} ${MIT_MOTION.ease}, transform ${MIT_MOTION.fast} ${MIT_MOTION.ease}`,
    '&:hover': {
      bgcolor: MIT_COLORS.cobalt,
      borderColor: MIT_COLORS.cobalt,
      color: MIT_COLORS.white,
      transform: 'translateY(-2px)',
    },
  };

  const headingSx = {
    fontFamily: MIT_FONTS.display,
    color: MIT_COLORS.white,
    fontSize: '0.98rem',
    fontWeight: 700,
    mb: 2.25,
    letterSpacing: '-0.015em',
  };

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: MIT_COLORS.navyDeep,
        color: MIT_COLORS.textOnDarkMuted,
        pt: { xs: 5.5, md: 9.5 },
        pb: { xs: 3.5, md: 4.5 },
      }}
    >
      <Container maxWidth="xl" sx={{ px: { xs: 2.25, sm: 4, md: 5 } }}>
        <Reveal offsetY={16}>
        <Grid container spacing={{ xs: 3.25, md: 5 }} sx={{ mb: { xs: 4, md: 6 } }}>
          {/* Brand Column */}
          <Grid size={{ xs: 12, lg: 3.8 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <Box
                component="img"
                src={`${process.env.PUBLIC_URL}/Logo.png`}
                alt={t('header.logoAlt')}
                width={54}
                height={54}
                sx={{ height: 54, width: 'auto', objectFit: 'contain' }}
              />
              <Box>
                <Typography
                  sx={{
                    fontFamily: MIT_FONTS.display,
                    fontSize: '1.15rem',
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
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
                    letterSpacing: '0.03em',
                    mt: 0.25,
                  }}
                >
                  {t('footer.companyCity')}
                </Typography>
              </Box>
            </Box>

            <Typography sx={{ color: MIT_COLORS.textOnDark, fontWeight: 500, fontSize: '0.92rem', mb: 1.75 }}>
              {t('footer.tagline')}
            </Typography>

            <Typography sx={{ fontSize: '0.88rem', lineHeight: 1.7, mb: 2.75 }}>
              <Box component="strong" sx={{ color: MIT_COLORS.white }}>
                {t('footer.scheduleLabel')}
              </Box>
              <br />
              {t('footer.scheduleValue')}
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton
                component="a"
                href={facebookUrl}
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
                href={whatsappUrl}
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
          <Grid size={{ xs: 12, sm: 6, lg: 2.3 }}>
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
          <Grid size={{ xs: 12, sm: 6, lg: 2.1 }}>
            <Typography component="h2" sx={headingSx}>
              {t('footer.linksHeading')}
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              {[
                { id: 'inicio', label: t('footer.linkHome') },
                { id: 'acerca', label: t('footer.linkAbout') },
                { id: 'servicios', label: t('footer.linkServices') },
                { id: 'proyectos', label: t('footer.linkProjects') },
                { id: 'preguntas', label: t('footer.linkFaq') },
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

          {/* Direct Institutional Contact Column */}
          <Grid size={{ xs: 12, lg: 3.8 }}>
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
                href={`mailto:${email}`}
                underline="hover"
                sx={{
                  color: MIT_COLORS.textOnDarkMuted,
                  wordBreak: 'break-word',
                  '&:hover': { color: MIT_COLORS.white },
                }}
              >
                {email}
              </Link>
            </Typography>
            <Typography sx={{ fontSize: '0.88rem', lineHeight: 1.75 }}>
              <Box component="strong" sx={{ color: MIT_COLORS.white }}>
                {t('footer.phoneLabel')}
              </Box>{' '}
              <Link
                href={phone1Href}
                underline="hover"
                sx={{
                  color: MIT_COLORS.textOnDarkMuted,
                  fontVariantNumeric: 'tabular-nums',
                  '&:hover': { color: MIT_COLORS.white },
                }}
              >
                {phone1Display}
              </Link>
              <br />
              <Box component="strong" sx={{ color: MIT_COLORS.white }}>
                {t('footer.phoneLabel')}
              </Box>{' '}
              <Link
                href={phone2Href}
                underline="hover"
                sx={{
                  color: MIT_COLORS.textOnDarkMuted,
                  fontVariantNumeric: 'tabular-nums',
                  '&:hover': { color: MIT_COLORS.white },
                }}
              >
                {phone2Display}
              </Link>
            </Typography>
          </Grid>
        </Grid>
        </Reveal>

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
              ·
            </Box>
            <Link
              href="#terminos"
              onClick={(e) => navigateToSection(e, 'terminos')}
              sx={{
                color: MIT_COLORS.textOnDarkMuted,
                textDecoration: 'none',
                fontSize: '0.84rem',
                '&:hover': { color: MIT_COLORS.white },
              }}
            >
              {t('footer.terms')}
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
