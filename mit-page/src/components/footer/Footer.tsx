import React from 'react';
import { Box, Container, Grid, IconButton, Link, Tooltip, Typography } from '@mui/material';
import { useAppTranslation } from '../../i18n/translate';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '../icons/SocialIcons';
import { navigateToSection } from '../../utils/navigation';

const Footer: React.FC = () => {
  const { t } = useAppTranslation();

  const footerLinkSx = {
    color: '#94A3B8',
    textDecoration: 'none',
    display: 'block',
    mb: 1,
    fontSize: '0.92rem',
    transition: 'color 0.2s, transform 0.2s',
    '&:hover': {
      color: '#3B82F6',
      transform: 'translateX(3px)',
    },
  };

  const socialBtnSx = {
    width: 40,
    height: 40,
    bgcolor: 'rgba(255, 255, 255, 0.05)',
    color: '#94A3B8',
    transition: 'all 0.25s ease',
    '&:hover': {
      bgcolor: '#2563EB',
      color: '#FFFFFF',
      transform: 'translateY(-3px)',
    },
  };

  return (
    <Box
      component="footer"
      sx={{
        bgcolor: '#0B0F19',
        color: '#94A3B8',
        pt: 8,
        pb: 5,
        px: 2,
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={5} sx={{ mb: 6 }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <Box
                component="img"
                src="/Logo-Transparente-Illustrator.png"
                alt={t('header.logoAlt')}
                sx={{ height: 48, width: 'auto', objectFit: 'contain' }}
              />
              <Box>
                <Typography sx={{ fontSize: '1.2rem', fontWeight: 800, color: '#FFFFFF', lineHeight: 1.2 }}>
                  {t('footer.companyName')}
                </Typography>
                <Typography
                  sx={{
                    color: '#3B82F6',
                    fontSize: '0.78rem',
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                  }}
                >
                  {t('footer.companyCity')}
                </Typography>
              </Box>
            </Box>

            <Typography sx={{ color: '#60A5FA', fontWeight: 600, fontSize: '0.92rem', mb: 1.5 }}>
              {t('footer.tagline')}
            </Typography>

            <Typography sx={{ fontSize: '0.92rem', lineHeight: 1.75, mb: 2 }}>
              <Box component="strong" sx={{ color: '#E2E8F0' }}>
                {t('footer.scheduleLabel')}
              </Box>
              <br />
              {t('footer.scheduleValue')}
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
              <IconButton
                component="a"
                href="https://www.facebook.com/share/1DmuNRLLpr/"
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
                  aria-label="Instagram"
                  sx={socialBtnSx}
                >
                  <InstagramIcon />
                </IconButton>
              </Tooltip>
              <IconButton
                component="a"
                href="https://wa.me/528331474478"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                sx={socialBtnSx}
              >
                <WhatsAppIcon />
              </IconButton>
            </Box>
          </Grid>

          <Grid size={{ xs: 12, sm: 7, md: 4 }}>
            <Typography
              sx={{
                color: '#F8FAFC',
                fontSize: '1.02rem',
                fontWeight: 700,
                mb: 2,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              {t('footer.contactHeading')}
            </Typography>
            <Typography sx={{ fontSize: '0.92rem', lineHeight: 1.75, mb: 1.25 }}>
              <Box component="strong" sx={{ color: '#E2E8F0' }}>
                {t('footer.addressLabel')}
              </Box>{' '}
              {t('footer.addressValue')}
            </Typography>
            <Typography sx={{ fontSize: '0.92rem', lineHeight: 1.75, mb: 1.25 }}>
              <Box component="strong" sx={{ color: '#E2E8F0' }}>
                {t('footer.emailLabel')}
              </Box>{' '}
              serv.integralestampico@outlook.com
            </Typography>
            <Typography sx={{ fontSize: '0.92rem', lineHeight: 1.75 }}>
              <Box component="strong" sx={{ color: '#E2E8F0' }}>
                {t('footer.phoneLabel')}
              </Box>{' '}
              +52 833 147 4478
              <br />
              <Box component="strong" sx={{ color: '#E2E8F0' }}>
                {t('footer.phoneLabel')}
              </Box>{' '}
              +52 833 382 1860
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, sm: 5, md: 3 }}>
            <Typography
              sx={{
                color: '#F8FAFC',
                fontSize: '1.02rem',
                fontWeight: 700,
                mb: 2,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}
            >
              {t('footer.linksHeading')}
            </Typography>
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
          </Grid>
        </Grid>

        <Box
          sx={{
            borderTop: '1px solid rgba(255, 255, 255, 0.06)',
            pt: 3,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
            fontSize: '0.85rem',
            color: '#64748B',
          }}
        >
          <Typography sx={{ fontSize: '0.85rem', color: '#64748B' }}>
            © {new Date().getFullYear()} {t('footer.rights')}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <Link
              href="#privacidad"
              onClick={(e) => navigateToSection(e, 'privacidad')}
              sx={{ color: '#94A3B8', textDecoration: 'none', fontSize: '0.82rem', '&:hover': { color: '#3B82F6' } }}
            >
              {t('footer.privacy')}
            </Link>
            <span>·</span>
            <span>Design by robertobautistamx</span>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Footer;
